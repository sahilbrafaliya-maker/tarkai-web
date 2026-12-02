import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import dbConnect from '@/lib/mongodb';
import EnquiryLead from '@/models/EnquiryLead';
import { validateFullName, validateEmailAddress } from '@/lib/securityValidation';
import {
    generateServerMetaEventId,
    isValidMetaEventId,
    sendMetaCapiEvent,
    splitFullName,
} from '@/lib/metaCapi';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            name,
            email,
            message,
            eventId: rawEventId,
            fbp,
            fbc,
            eventSourceUrl,
            trackingConsent,
        } = body;

        if (rawEventId !== undefined && rawEventId !== null && !isValidMetaEventId(rawEventId)) {
            return NextResponse.json({ error: 'Invalid tracking event identifier.' }, { status: 400 });
        }
        const eventId = isValidMetaEventId(rawEventId)
            ? rawEventId.trim()
            : generateServerMetaEventId();

        // Validation
        if (!name || !email || !message) {
            return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
        }

        const nameVal = validateFullName(name);
        if (!nameVal.isValid) {
            return NextResponse.json({ error: nameVal.error || 'Please enter a valid name.' }, { status: 400 });
        }

        const emailVal = validateEmailAddress(email);
        if (!emailVal.isValid) {
            return NextResponse.json({ error: emailVal.error || 'Please enter a valid email address.' }, { status: 400 });
        }

        // Persist in MongoDB with eventId idempotency
        let savedLeadId: unknown = null;
        try {
            await dbConnect();
            const existing = await EnquiryLead.findOne({ eventId }).lean();
            if (existing) {
                return NextResponse.json(
                    { success: true, duplicate: true, message: 'Message already recorded!', eventId },
                    { status: 200 }
                );
            }

            const created = await EnquiryLead.create({
                eventId,
                source: 'home_contact',
                name: String(name).trim(),
                email: String(email).trim().toLowerCase(),
                message: String(message).trim(),
                capiStatus: 'pending',
                emailStatus: 'pending',
            });
            savedLeadId = created._id;
        } catch (dbErr: unknown) {
            const mongoErr = dbErr as { code?: number };
            if (mongoErr?.code === 11000) {
                return NextResponse.json(
                    { success: true, duplicate: true, message: 'Message already recorded!', eventId },
                    { status: 200 }
                );
            }
            console.error('[Home Contact API] MongoDB persistence failed');
            return NextResponse.json(
                { error: 'Failed to save your message. Please try again later.' },
                { status: 500 }
            );
        }

        // Configure Nodemailer Transporter
        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: parseInt(process.env.EMAIL_PORT || '587'),
            secure: false, 
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // 1. Send Email to Admin
        const adminEmail = process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER || 'info@tarkaiedtech.com';
        const adminMailOptions = {
            from: process.env.EMAIL_USER,
            to: adminEmail,
            replyTo: email,
            subject: 'New Contact Request',
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
                    <div style="background-color: #20A6A8; color: white; padding: 20px; text-align: center;">
                        <h2 style="margin: 0;">New Contact Request</h2>
                    </div>
                    <div style="padding: 20px;">
                        <p><strong>Name:</strong> ${name}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Message:</strong></p>
                        <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 10px;">
                            ${message.replace(/\n/g, '<br>')}
                        </div>
                    </div>
                </div>
            `,
        };

        // 2. Send Auto-Reply to User
        const userMailOptions = {
            from: `"TarkAI Team" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: `Thank you for contacting TarkAI, ${name}!`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; overflow: hidden;">
                    <div style="background-color: #20A6A8; padding: 30px; text-align: center;">
                        <h1 style="color: white; margin: 0; font-size: 24px;">Message Received!</h1>
                    </div>
                    <div style="padding: 30px; background-color: #ffffff;">
                        <p style="font-size: 16px; color: #333; line-height: 1.6;">Hi ${name},</p>
                        <p style="font-size: 16px; color: #555; line-height: 1.6;">
                            Thank you for reaching out to us. We have received your message and our team will get back to you within 24 hours.
                        </p>
                        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #20A6A8;">
                            <p style="margin: 0; color: #64748b; font-size: 14px;"><strong>Your Message:</strong></p>
                            <p style="margin: 10px 0 0 0; color: #334155; font-size: 15px; font-style: italic;">"${message}"</p>
                        </div>
                        <p style="font-size: 16px; color: #555; line-height: 1.6;">
                            If you need immediate assistance, feel free to reply directly to this email or call us.
                        </p>
                        <p style="font-size: 16px; color: #333; margin-top: 30px;">Best regards,<br/><strong style="color: #20A6A8;">TarkAI Team</strong></p>
                    </div>
                </div>
            `,
        };

        let emailStatus: 'sent' | 'failed' = 'failed';
        try {
            await transporter.sendMail(adminMailOptions);
            await transporter.sendMail(userMailOptions);
            emailStatus = 'sent';
        } catch {
            console.error('[Home Contact API] Email delivery failed (enquiry remains saved)');
        }

        const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
            request.headers.get('x-real-ip') || undefined;
        const { firstName, lastName } = splitFullName(String(name));
        const capiResult = await sendMetaCapiEvent({
            eventName: 'Lead',
            eventId,
            eventSourceUrl: eventSourceUrl || request.headers.get('referer') || 'https://tarkaiedtech.com/',
            trackingConsent,
            userData: {
                email: String(email).trim().toLowerCase(),
                firstName,
                lastName,
                clientIpAddress: ip,
                clientUserAgent: request.headers.get('user-agent') || undefined,
                fbp: fbp || undefined,
                fbc: fbc || undefined,
            },
            customData: {
                content_name: 'Home Contact Form',
                content_category: 'Contact Inquiry',
            },
        });

        if (savedLeadId) {
            await EnquiryLead.updateOne(
                { _id: savedLeadId },
                { emailStatus, capiStatus: capiResult.status }
            ).catch(() => {});
        }

        return NextResponse.json(
            {
                success: true,
                message: 'Message sent successfully!',
                eventId,
                capiStatus: capiResult.status,
                emailStatus,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error('Email send error:', error);
        return NextResponse.json(
            { error: 'Failed to send email. Please try again later.' },
            { status: 500 }
        );
    }
}
