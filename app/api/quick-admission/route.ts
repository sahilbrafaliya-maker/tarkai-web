import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import dbConnect from '@/lib/mongodb';
import EnquiryLead from '@/models/EnquiryLead';
import { validateFullName, validateMobileNumber } from '@/lib/securityValidation';
import {
  generateServerMetaEventId,
  isValidMetaEventId,
  sendMetaCapiEvent,
  splitFullName,
} from '@/lib/metaCapi';
import { checkRateLimit, getClientIp, stripCrlf } from '@/lib/serverSecurity';

function sanitize(str: string, maxLen = 500): string {
  return str.replace(/[<>"'&\r\n\0]/g, '').trim().slice(0, maxLen);
}

export async function POST(request: NextRequest) {
  try {
    const clientIpHeader = getClientIp(request);
    if (!checkRateLimit(`quick-admission:${clientIpHeader}`, 5, 5 * 60 * 1000)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes and try again.' },
        { status: 429 }
      );
    }
    const body = await request.json();
    const {
      name,
      phone,
      course,
      details,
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

    const nameVal = validateFullName(String(name || ''));
    if (!nameVal.isValid) {
      return NextResponse.json({ error: nameVal.error || 'Please enter a valid name' }, { status: 400 });
    }

    const phoneVal = validateMobileNumber(String(phone || ''));
    if (!phoneVal.isValid) {
      return NextResponse.json({ error: phoneVal.error || 'Please enter a valid 10-digit mobile number' }, { status: 400 });
    }

    const cleanCourse = sanitize(String(course || ''), 120);
    if (!cleanCourse) {
      return NextResponse.json({ error: 'Please select a course' }, { status: 400 });
    }

    const cleanName = sanitize(String(name), 60);
    const cleanPhone = String(phone).replace(/\D/g, '').slice(0, 15);
    const cleanDetails = sanitize(String(details || ''), 1500);

    // Persist in MongoDB
    try {
      await dbConnect();
      const existing = await EnquiryLead.findOne({ eventId }).lean();
      if (existing) {
        return NextResponse.json({ message: 'Request already received', duplicate: true, eventId }, { status: 200 });
      }

      await EnquiryLead.create({
        eventId,
        source: 'program_enroll',
        name: cleanName,
        phone: cleanPhone,
        program: cleanCourse,
        message: cleanDetails || undefined,
        capiStatus: 'pending',
        emailStatus: 'pending',
      });
    } catch {
      console.error('[Quick Admission API] MongoDB persistence failed');
      return NextResponse.json({ error: 'Unable to save request right now. Please try again.' }, { status: 500 });
    }

    // Send admin notification email if SMTP configured
    const smtpUser = (process.env.EMAIL_USER || process.env.SMTP_USER || '').trim();
    const smtpPass = (process.env.EMAIL_PASS || process.env.SMTP_PASS || '').trim();
    let emailStatus: 'sent' | 'failed' = 'failed';

    if (smtpUser && smtpPass) {
      try {
        const smtpPort = parseInt((process.env.SMTP_PORT || '587').trim(), 10);
        const transporter = nodemailer.createTransport({
          host: (process.env.SMTP_HOST || 'smtp.gmail.com').trim(),
          port: smtpPort,
          secure: smtpPort === 465,
          auth: { user: smtpUser, pass: smtpPass },
          connectionTimeout: 10000,
          greetingTimeout: 10000,
          socketTimeout: 20000,
        });

        await transporter.sendMail({
          from: `"TarkAI Admissions" <${smtpUser}>`,
          to: (process.env.EMAIL_TO || 'info@tarkaiedtech.com').trim(),
          subject: stripCrlf(`New Admission Inquiry: ${cleanName} — ${cleanCourse}`, 180),
          text: `Name: ${cleanName}\nPhone: ${cleanPhone}\nCourse: ${cleanCourse}\nDetails: ${cleanDetails || 'N/A'}`,
        });
        emailStatus = 'sent';
      } catch {
        console.error('[Quick Admission API] Email notification failed');
      }
    }

    // Fire Meta CAPI Lead event
    const { firstName, lastName } = splitFullName(cleanName);
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      undefined;

    const capiResult = await sendMetaCapiEvent({
      eventName: 'Lead',
      eventId,
      eventSourceUrl: eventSourceUrl || request.headers.get('referer') || 'https://tarkaiedtech.com',
      trackingConsent: trackingConsent !== false,
      userData: {
        phone: cleanPhone,
        firstName,
        lastName,
        clientIpAddress: clientIp,
        clientUserAgent: request.headers.get('user-agent') || undefined,
        fbp: fbp || undefined,
        fbc: fbc || undefined,
      },
      customData: {
        content_name: cleanCourse,
        content_category: 'Quick Admission Popup',
      },
    });

    try {
      await EnquiryLead.updateOne({ eventId }, { capiStatus: capiResult.status, emailStatus });
    } catch {
      // Non-blocking status update
    }

    return NextResponse.json({ message: 'Application submitted successfully', eventId }, { status: 201 });
  } catch (error) {
    console.error('Quick Admission API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

