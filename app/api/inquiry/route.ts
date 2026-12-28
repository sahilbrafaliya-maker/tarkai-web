import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import dbConnect from '@/lib/mongodb';
import EnquiryLead from '@/models/EnquiryLead';
import { validateFullName, validateEmailAddress, validateMobileNumber } from '@/lib/securityValidation';
import {
    generateServerMetaEventId,
    isValidMetaEventId,
    sendMetaCapiEvent,
    splitFullName,
} from '@/lib/metaCapi';
import { checkRateLimit, escapeHtml, getClientIp, stripCrlf } from '@/lib/serverSecurity';

const ALLOWED_BROCHURES = new Set([
    '/brochures/Python Course Brochure.pdf',
    '/brochures/Data Analystics Brochure.pdf',
    '/brochures/TarkAI Edtech Brochure.pdf',
]);

function sanitize(str: string, maxLen = 200): string {
  return str.replace(/[<>"'&\r\n\0]/g, '').trim().slice(0, maxLen);
}

export async function POST(request: Request) {
    try {
        const ip = getClientIp(request);

        if (!checkRateLimit(`inquiry:${ip}`, 5, 5 * 60 * 1000)) {
          return NextResponse.json(
            { error: 'Too many brochure/inquiry requests. Please wait a few minutes.' },
            { status: 429 }
          );
        }

        const data = await request.json();
        const {
            name,
            email,
            phone,
            branch,
            program,
            type,
            brochureUrl,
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

        // Basic presence validation
        if (!name || !email || !phone || !program || !type) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Security Validations against random/fake entries
        const nameVal = validateFullName(name);
        if (!nameVal.isValid) {
            return NextResponse.json({ error: nameVal.error }, { status: 400 });
        }

        const emailVal = validateEmailAddress(email);
        if (!emailVal.isValid) {
            return NextResponse.json({ error: emailVal.error }, { status: 400 });
        }

        const phoneVal = validateMobileNumber(phone);
        if (!phoneVal.isValid) {
            return NextResponse.json({ error: phoneVal.error }, { status: 400 });
        }

        const cleanName = sanitize(String(name), 60);
        const cleanEmail = sanitize(String(email), 160).toLowerCase();
        const cleanPhone = sanitize(String(phone), 20).replace(/\D/g, '');
        const cleanProgram = sanitize(String(program), 120);
        const cleanBranch = sanitize(String(branch || 'N/A'), 80);

        // Resolve brochure strictly from server-side allowlist (blocks phishing URL injection)
        const brochureMap: Record<string, string> = {
            'Python Foundation': '/brochures/Python Course Brochure.pdf',
            'Advanced Python': '/brochures/Python Course Brochure.pdf',
            'Professional Data Analytics': '/brochures/Data Analystics Brochure.pdf',
            'Data Science & Strategic Analytics': '/brochures/Data Analystics Brochure.pdf',
        };
        const candidateBrochure = typeof brochureUrl === 'string' ? brochureUrl.trim() : '';
        const resolvedBrochurePath = ALLOWED_BROCHURES.has(candidateBrochure)
            ? candidateBrochure
            : (brochureMap[cleanProgram] || '/brochures/TarkAI Edtech Brochure.pdf');
        const brochureDownloadUrl = `https://tarkaiedtech.com${encodeURI(resolvedBrochurePath)}`;
        const safeNameHtml = escapeHtml(cleanName);
        const safeEmailHtml = escapeHtml(cleanEmail);
        const safePhoneHtml = escapeHtml(cleanPhone);
        const safeProgramHtml = escapeHtml(cleanProgram);
        const safeBranchHtml = escapeHtml(cleanBranch);
        const safeBrochurePathHtml = escapeHtml(resolvedBrochurePath);

        // Persist in MongoDB with eventId idempotency
        const source = type === 'brochure' ? 'program_brochure' : 'program_enroll';
        let savedLeadId: unknown = null;
        try {
            await dbConnect();
            const existing = await EnquiryLead.findOne({ eventId }).lean();
            if (existing) {
                return NextResponse.json(
                    {
                        message: 'Inquiry already recorded',
                        duplicate: true,
                        eventId,
                        brochureUrl: type === 'brochure' ? resolvedBrochurePath : undefined,
                    },
                    { status: 200 }
                );
            }

            const created = await EnquiryLead.create({
                eventId,
                source,
                name: cleanName,
                email: cleanEmail,
                phone: cleanPhone,
                program: cleanProgram,
                capiStatus: 'pending',
                emailStatus: 'pending',
            });
            savedLeadId = created._id;
        } catch (dbErr: unknown) {
            const mongoErr = dbErr as { code?: number };
            if (mongoErr?.code === 11000) {
                return NextResponse.json(
                    {
                        message: 'Inquiry already recorded',
                        duplicate: true,
                        eventId,
                        brochureUrl: type === 'brochure' ? resolvedBrochurePath : undefined,
                    },
                    { status: 200 }
                );
            }
            console.error('[Inquiry API] MongoDB persistence failed');
            return NextResponse.json(
                { error: 'Failed to save your enquiry. Please try again later.' },
                { status: 500 }
            );
        }

        // Configure Nodemailer Transporter
        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 587,
            secure: false,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const inquiryLabel = type === 'brochure' ? 'Brochure Download Request' : 'Course Enrollment Inquiry';

        // Email Content    
        const mailOptions = {
            from: process.env.EMAIL_USER, 
            to: process.env.EMAIL_USER,
            replyTo: cleanEmail,
            subject: stripCrlf(`[${inquiryLabel}] ${cleanProgram} - ${cleanName}`, 180),
            text: `
New Program Inquiry Submission:
----------------------------------------
Inquiry Type: ${inquiryLabel}
Program: ${cleanProgram}
Name: ${cleanName}
Email: ${cleanEmail}
Phone Number: ${cleanPhone}
Branch: ${cleanBranch}
Brochure: ${resolvedBrochurePath}
            `,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 30px; color: #333; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
                    <h2 style="color: #186474; border-bottom: 2px solid #186474; padding-bottom: 10px; margin-top: 0;">New Program Inquiry</h2>
                    <p style="font-size: 16px; margin: 15px 0;"><strong>Inquiry Type:</strong> <span style="background-color: #e2f2f5; color: #186474; padding: 4px 10px; border-radius: 20px; font-weight: bold; font-size: 14px;">${inquiryLabel}</span></p>
                    <p style="font-size: 15px; margin: 10px 0;"><strong>Program:</strong> ${safeProgramHtml}</p>
                    <p style="font-size: 15px; margin: 10px 0;"><strong>Name:</strong> ${safeNameHtml}</p>
                    <p style="font-size: 15px; margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${safeEmailHtml}" style="color: #186474; text-decoration: none;">${safeEmailHtml}</a></p>
                    <p style="font-size: 15px; margin: 10px 0;"><strong>Phone Number:</strong> <a href="tel:${safePhoneHtml}" style="color: #186474; text-decoration: none;">${safePhoneHtml}</a></p>
                    <p style="font-size: 15px; margin: 10px 0;"><strong>Selected Branch:</strong> ${safeBranchHtml}</p>
                    <p style="font-size: 15px; margin: 10px 0;"><strong>Brochure File:</strong> ${safeBrochurePathHtml}</p>
                    <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 25px 0;" />
                    <p style="font-size: 12px; color: #64748b; text-align: center; margin-bottom: 0;">This inquiry was sent automatically from TarkAI EdTech programs page.</p>
                </div>
            `,
        };

        let emailStatus: 'sent' | 'failed' = 'failed';
        try {
            await transporter.sendMail(mailOptions);

            // If it's a brochure request, send the brochure to the user
            if (type === 'brochure') {
                const userMailOptions = {
                    from: `"TarkAI EdTech" <${process.env.EMAIL_USER}>`,
                    to: cleanEmail,
                    subject: `Your TarkAI EdTech Brochure - ${cleanProgram}`,
                    text: `
Hi ${cleanName},

Thank you for your interest in TarkAI EdTech!

You can download the official brochure for ${cleanProgram} using the link below:
${brochureDownloadUrl}

If you have any questions, feel free to reply to this email or contact us at +91 97123 58689.

Best regards,
TarkAI EdTech Team
                `,
                    html: `
                    <div style="font-family: Arial, sans-serif; padding: 30px; color: #333; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; text-align: center;">
                        <h2 style="color: #186474; margin-top: 0;">Hi ${cleanName},</h2>
                        <p style="font-size: 16px; margin: 15px 0;">Thank you for your interest in the <strong>${cleanProgram}</strong> program at TarkAI EdTech!</p>
                        <p style="font-size: 15px; margin: 20px 0;">Click the button below to download your comprehensive program brochure:</p>
                        <a href="${brochureDownloadUrl}" style="display: inline-block; padding: 12px 25px; background-color: #20A6A8; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; margin: 10px 0;">Download Brochure PDF</a>
                        <p style="font-size: 14px; color: #666; margin-top: 25px;">If you have any questions, feel free to reply to this email or contact our admission team at <strong>+91 97123 58689</strong>.</p>
                        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 25px 0;" />
                        <p style="font-size: 12px; color: #64748b; margin-bottom: 0;">Best regards,<br>TarkAI EdTech Team</p>
                    </div>
                `,
                };
                await transporter.sendMail(userMailOptions);
            } else if (type === 'enroll') {
                const enrollMailOptions = {
                    from: `"TarkAI EdTech" <${process.env.EMAIL_USER}>`,
                    to: cleanEmail,
                    subject: `Application Received - ${cleanProgram} at TarkAI EdTech`,
                    text: `
Hi ${cleanName},

Thank you for applying to the ${cleanProgram} program at TarkAI EdTech!

We have successfully received your enrollment request. Our admissions team will review your details and contact you shortly to guide you through the next steps.

If you have any immediate questions, feel free to reply to this email or call us at +91 97123 58689.

Best regards,
TarkAI EdTech Team
                `,
                    html: `
                    <div style="font-family: Arial, sans-serif; padding: 30px; color: #333; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; text-align: center;">
                        <h2 style="color: #186474; margin-top: 0;">Hi ${cleanName},</h2>
                        <p style="font-size: 16px; margin: 15px 0;">Thank you for applying to the <strong>${cleanProgram}</strong> program at TarkAI EdTech!</p>
                        <p style="font-size: 15px; margin: 20px 0;">We have successfully received your enrollment request. Our admissions team will review your application and contact you shortly to guide you through the next steps.</p>
                        <p style="font-size: 14px; color: #666; margin-top: 25px;">If you have any immediate questions, feel free to reply to this email or call us at <strong>+91 97123 58689</strong>.</p>
                        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 25px 0;" />
                        <p style="font-size: 12px; color: #64748b; margin-bottom: 0;">Best regards,<br>TarkAI EdTech Team</p>
                    </div>
                `,
                };
                await transporter.sendMail(enrollMailOptions);
            }
            emailStatus = 'sent';
        } catch {
            console.error('[Inquiry API] Email delivery failed (enquiry remains saved)');
        }

        const { firstName, lastName } = splitFullName(cleanName);
        const capiResult = await sendMetaCapiEvent({
            eventName: 'Lead',
            eventId,
            eventSourceUrl: eventSourceUrl || request.headers.get('referer') || 'https://tarkaiedtech.com/programs',
            trackingConsent,
            userData: {
                email: cleanEmail,
                phone: cleanPhone,
                firstName,
                lastName,
                clientIpAddress: ip,
                clientUserAgent: request.headers.get('user-agent') || undefined,
                fbp: fbp || undefined,
                fbc: fbc || undefined,
            },
            customData: {
                content_name: cleanProgram,
                content_category: type === 'brochure' ? 'Brochure Request' : 'Program Enrollment Inquiry',
            },
        });

        if (savedLeadId) {
            await EnquiryLead.updateOne(
                { _id: savedLeadId },
                { emailStatus, capiStatus: capiResult.status }
            ).catch(() => {});
        }

        return NextResponse.json({
            message: 'Inquiry processed successfully',
            brochureUrl: type === 'brochure' ? resolvedBrochurePath : undefined,
            eventId,
            capiStatus: capiResult.status,
            emailStatus,
        }, { status: 200 });
    } catch (error) {
        console.error('Inquiry send error:', error);
        return NextResponse.json(
            { error: 'Failed to submit inquiry. Please try again later.' },
            { status: 500 }
        );
    }
}
