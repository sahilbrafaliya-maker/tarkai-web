import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/serverSecurity';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    return NextResponse.json(
        { authenticated: isAdminAuthenticated(request) },
        { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
}
