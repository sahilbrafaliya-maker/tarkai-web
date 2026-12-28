import { NextResponse } from 'next/server';
import { clearAdminSessionCookie } from '@/lib/serverSecurity';

export async function POST(request: Request) {
    const res = NextResponse.json({ authenticated: false }, { status: 200 });
    clearAdminSessionCookie(res, request);
    return res;
}
