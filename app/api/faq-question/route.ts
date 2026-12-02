import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import dbConnect from '@/lib/mongodb';
import EnquiryLead from '@/models/EnquiryLead';
import { validateMobileNumber } from '@/lib/securityValidation';
import { generateServerMetaEventId, isValidMetaEventId } from '@/lib/metaCapi';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { question, mobile, eventId: rawEventId } = body;

        if (rawEventId !== undefined && rawEventId !== null && !isValidMetaEventId(rawEventId)) {
            return NextResponse.json({ error: 'Invalid tracking event identifier.' }, { status: 400 });
        }
        const eventId = isValidMetaEventId(rawEventId)
            ? rawEventId.trim()
            : generateServerMetaEventId();

        // Validation
        if (!question || !mobile || !String(question).trim()) {
            return NextResponse.json({ error: 'Question and Mobile number are required.' }, { status: 400 });
        }

        const phoneVal = validateMobileNumber(String(mobile));
        if (!phoneVal.isValid) {
            return NextResponse.json({ error: phoneVal.error || 'Please enter a valid mobile number.' }, { status: 400 });
        }

        // Persist in MongoDB with eventId idempotency
        let savedLeadId: unknown = null;
        try {
            await dbConnect();
            const existing = await EnquiryLead.findOne({ eventId }).lean();
            if (existing) {
                return NextResponse.json(
                    { success: true, duplicate: true, message: 'Question already recorded!', eventId },
                    { status: 200 }
                );
            }

            const created = await EnquiryLead.create({
                eventId,
                source: 'faq_question',
                phone: String(mobile).trim(),
                message: String(question).trim(),
                capiStatus: 'skipped_consent',
                emailStatus: 'pending',
            });
            savedLeadId = created._id;
        } catch (dbErr: unknown) {
            const mongoErr = dbErr as { code?: number };
            if (mongoErr?.code === 11000) {
                return NextResponse.json(
                    { success: true, duplicate: true, message: 'Question already recorded!', eventId },
                    { status: 200 }
                );
            }
            console.error('[FAQ API] MongoDB persistence failed');
            return NextResponse.json(
                { error: 'Failed to save your question. Please try again later.' },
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

        // Setup Email Data
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: `New FAQ Question Submitted`,
            text: `Mobile: ${mobile}\nQuestion:\n${question}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
                    <div style="background-color: #1B9FA1; color: white; padding: 20px; text-align: center;">
                        <h2 style="margin: 0;">New FAQ Question</h2>
                    </div>
                    <div style="padding: 20px;">
                        <p><strong>Mobile Number:</strong> ${mobile}</p>
                        <p><strong>Question:</strong></p>
                        <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 10px; font-size: 16px;">
                            ${question.replace(/\n/g, '<br>')}
                        </div>
                    </div>
                </div>
            `,
        };

        // Send Email (non-fatal if SMTP fails after DB persistence)
        let emailStatus: 'sent' | 'failed' = 'failed';
        try {
            await transporter.sendMail(mailOptions);
            emailStatus = 'sent';
        } catch {
            console.error('[FAQ API] Email delivery failed (question remains saved)');
        }

        if (savedLeadId) {
            await EnquiryLead.updateOne({ _id: savedLeadId }, { emailStatus }).catch(() => {});
        }

        return NextResponse.json({ success: true, message: 'Question sent successfully!', eventId, emailStatus }, { status: 200 });

    } catch (error) {
        console.error('Email send error:', error);
        return NextResponse.json(
            { error: 'Failed to send question. Please try again later.' },
            { status: 500 }
        );
    }
}
