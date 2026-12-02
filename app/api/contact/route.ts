import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import dbConnect from '@/lib/mongodb';
import EnquiryLead from '@/models/EnquiryLead';
import { validateFullName, validateEmailAddress, validateMobileNumber } from '@/lib/securityValidation';
import {
    generateServerMetaEventId,
    isValidMetaEventId,
    sendMetaCapiEvent,
} from '@/lib/metaCapi';

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const {
            firstName,
            lastName,
            email,
            mobile,
            program,
            message,
            eventId: rawEventId,
            fbp,
            fbc,
            eventSourceUrl,
            trackingConsent,
        } = data;

        if (rawEventId !== undefined && rawEventId !== null && !isValidMetaEventId(rawEventId)) {
            return NextResponse.json(
                { error: 'Invalid tracking event identifier.' },
                { status: 400 }
            );
        }
        const eventId = isValidMetaEventId(rawEventId)
            ? rawEventId.trim()
            : generateServerMetaEventId();

        // Validation
        if (!email || !mobile || !message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const fullName = `${firstName || ''} ${lastName || ''}`.trim();
        if (fullName) {
            const nameVal = validateFullName(fullName);
            if (!nameVal.isValid) {
                return NextResponse.json({ error: nameVal.error }, { status: 400 });
            }
        }

        const emailVal = validateEmailAddress(email);
        if (!emailVal.isValid) {
            return NextResponse.json({ error: emailVal.error }, { status: 400 });
        }

        const phoneVal = validateMobileNumber(mobile);
        if (!phoneVal.isValid) {
            return NextResponse.json({ error: phoneVal.error }, { status: 400 });
        }

        // Persist in MongoDB with eventId idempotency
        let savedLeadId: unknown = null;
        try {
            await dbConnect();
            const existing = await EnquiryLead.findOne({ eventId }).lean();
            if (existing) {
                return NextResponse.json(
                    {
                        message: 'Enquiry already recorded',
                        duplicate: true,
                        eventId,
                    },
                    { status: 200 }
                );
            }

            const created = await EnquiryLead.create({
                eventId,
                source: 'contact_page',
                name: fullName || undefined,
                email: String(email).trim().toLowerCase(),
                phone: String(mobile).trim(),
                program: program ? String(program).trim() : undefined,
                message: String(message).trim(),
                capiStatus: 'pending',
                emailStatus: 'pending',
            });
            savedLeadId = created._id;
        } catch (dbErr: unknown) {
            const mongoErr = dbErr as { code?: number };
            if (mongoErr?.code === 11000) {
                return NextResponse.json(
                    { message: 'Enquiry already recorded', duplicate: true, eventId },
                    { status: 200 }
                );
            }
            console.error('[Contact API] MongoDB persistence failed');
            return NextResponse.json(
                { error: 'Failed to save your enquiry. Please try again later.' },
                { status: 500 }
            );
        }

        // Configure Transporter (User's Gmail)
        const smtpPort = parseInt((process.env.SMTP_PORT || '587').trim(), 10);
        const transporter = nodemailer.createTransport({
            host: (process.env.SMTP_HOST || 'smtp.gmail.com').trim(),
            port: smtpPort,
            secure: smtpPort === 465, // Use true for 465, false for 587
            auth: {
                user: (process.env.EMAIL_USER || process.env.SMTP_USER || '').trim(),
                pass: (process.env.EMAIL_PASS || process.env.SMTP_PASS || '').trim(),
            },
        });

        // 1. Send Email to Admin
        const adminEmail = process.env.NOTIFICATION_EMAIL || 'info@tarkaiedtech.com';
        const adminMailOptions = {
            from: process.env.EMAIL_USER || process.env.SMTP_USER,
            to: adminEmail,
            replyTo: email,
            subject: `New Contact Form Submission: ${firstName} ${lastName}`,
            text: `
Name: ${firstName} ${lastName}
Email: ${email}
Mobile: ${mobile}
Program: ${program || 'Not selected'}

Message:
${message}
            `,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
                    <h2 style="color: #0d9488;">New Contact Form Submission</h2>
                    <p><strong>Name:</strong> ${firstName} ${lastName}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Mobile:</strong> ${mobile}</p>
                    <p><strong>Program:</strong> ${program || 'Not selected'}</p>
                    <hr style="border: 1px solid #eee; margin: 20px 0;" />
                    <h3 style="color: #555;">Message:</h3>
                    <p style="background-color: #f9f9f9; padding: 15px; border-radius: 5px;">${message}</p>
                </div>
            `,
        };

        // 2. Send Auto-Reply to User
        const userMailOptions = {
            from: `"TarkAI Team" <${process.env.EMAIL_USER || process.env.SMTP_USER}>`,
            to: email,
            subject: `Thank you for contacting TarkAI, ${firstName}!`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; overflow: hidden;">
                    <div style="background-color: #20A6A8; padding: 30px; text-align: center;">
                        <h1 style="color: white; margin: 0; font-size: 24px;">Message Received!</h1>
                    </div>
                    <div style="padding: 30px; background-color: #ffffff;">
                        <p style="font-size: 16px; color: #333; line-height: 1.6;">Hi ${firstName},</p>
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
            console.error('[Contact API] Email delivery failed (enquiry remains saved)');
        }

        const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
            request.headers.get('x-real-ip') || undefined;
        const capiResult = await sendMetaCapiEvent({
            eventName: 'Lead',
            eventId,
            eventSourceUrl: eventSourceUrl || request.headers.get('referer') || 'https://tarkaiedtech.com/contact',
            trackingConsent,
            userData: {
                email: String(email).trim().toLowerCase(),
                phone: String(mobile).trim(),
                firstName: firstName ? String(firstName).trim() : undefined,
                lastName: lastName ? String(lastName).trim() : undefined,
                clientIpAddress: ip,
                clientUserAgent: request.headers.get('user-agent') || undefined,
                fbp: fbp || undefined,
                fbc: fbc || undefined,
            },
            customData: {
                content_name: program ? String(program).trim() : 'General Inquiry',
                content_category: 'Contact Page Inquiry',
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
                message: 'Enquiry recorded successfully',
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
