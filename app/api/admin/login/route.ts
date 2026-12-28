import { NextResponse } from 'next/server';
import {
    checkRateLimit,
    createAdminSessionToken,
    getClientIp,
    isAdminConfigured,
    setAdminSessionCookie,
    verifyAdminPassword,
} from '@/lib/serverSecurity';

export async function POST(request: Request) {
    if (!isAdminConfigured()) {
        return NextResponse.json(
            { error: 'Admin login is not configured. Set ADMIN_PASSWORD on the server.' },
            { status: 503 }
        );
    }

    const ip = getClientIp(request);
    if (!checkRateLimit(`admin-login:${ip}`, 5, 15 * 60 * 1000)) {
        return NextResponse.json(
            { error: 'Too many login attempts. Please wait 15 minutes and try again.' },
            { status: 429 }
        );
    }

    let password: unknown;
    try {
        const body = await request.json();
        password = body?.password;
    } catch {
        return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
    }

    if (!verifyAdminPassword(password)) {
        return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
    }

    const token = createAdminSessionToken();
    const res = NextResponse.json({ authenticated: true }, { status: 200 });
    setAdminSessionCookie(res, request, token);
    return res;
}
