import crypto from 'crypto';
import { NextResponse } from 'next/server';

export const ADMIN_SESSION_COOKIE = 'tarkai_admin_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
const MAX_RATE_LIMIT_KEYS = 5000;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getAdminPassword(): string {
    return (process.env.ADMIN_PASSWORD || '').trim();
}

function getSigningSecret(): string {
    const explicit = (process.env.SESSION_SECRET || '').trim();
    if (explicit.length >= 16) return explicit;
    const adminPass = getAdminPassword();
    if (!adminPass) return '';
    return crypto.createHash('sha256').update(`tarkai-session-v1:${adminPass}`).digest('hex');
}

export function isAdminConfigured(): boolean {
    return getAdminPassword().length > 0;
}

export function verifyAdminPassword(candidate: unknown): boolean {
    const expected = getAdminPassword();
    if (!expected || typeof candidate !== 'string' || candidate.length === 0 || candidate.length > 256) {
        return false;
    }
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(expected).digest();
    return crypto.timingSafeEqual(a, b);
}

export function createAdminSessionToken(): string {
    const secret = getSigningSecret();
    if (!secret) throw new Error('Admin signing secret unavailable');
    const payload = Buffer.from(
        JSON.stringify({ role: 'admin', exp: Date.now() + SESSION_TTL_MS }),
        'utf8'
    ).toString('base64url');
    const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
    return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
    if (!token || typeof token !== 'string') return false;
    const secret = getSigningSecret();
    if (!secret) return false;

    const parts = token.split('.');
    if (parts.length !== 2) return false;
    const [payloadB64, sigB64] = parts;
    if (!payloadB64 || !sigB64) return false;

    const expectedSig = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
    const a = Buffer.from(sigB64, 'utf8');
    const b = Buffer.from(expectedSig, 'utf8');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return false;
    }

    try {
        const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
            role?: string;
            exp?: number;
        };
        return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
    } catch {
        return false;
    }
}

function readCookie(request: Request, name: string): string | undefined {
    const header = request.headers.get('cookie');
    if (!header) return undefined;
    for (const part of header.split(';')) {
        const idx = part.indexOf('=');
        if (idx === -1) continue;
        const k = part.slice(0, idx).trim();
        if (k === name) {
            return decodeURIComponent(part.slice(idx + 1).trim());
        }
    }
    return undefined;
}

export function isAdminAuthenticated(request: Request): boolean {
    if (!isAdminConfigured()) return false;
    return verifyAdminSessionToken(readCookie(request, ADMIN_SESSION_COOKIE));
}

export function requireAdmin(request: Request): NextResponse | null {
    if (!isAdminConfigured()) {
        return NextResponse.json(
            { error: 'Admin authentication is not configured on the server.' },
            { status: 503 }
        );
    }
    if (!isAdminAuthenticated(request)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return null;
}

function isHttpsRequest(request: Request): boolean {
    const proto = request.headers.get('x-forwarded-proto');
    if (proto) return proto.split(',')[0].trim().toLowerCase() === 'https';
    try {
        return new URL(request.url).protocol === 'https:';
    } catch {
        return process.env.NODE_ENV === 'production';
    }
}

export function setAdminSessionCookie(res: NextResponse, request: Request, token: string): void {
    res.cookies.set(ADMIN_SESSION_COOKIE, token, {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: isHttpsRequest(request),
        maxAge: Math.floor(SESSION_TTL_MS / 1000),
    });
}

export function clearAdminSessionCookie(res: NextResponse, request: Request): void {
    res.cookies.set(ADMIN_SESSION_COOKIE, '', {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: isHttpsRequest(request),
        maxAge: 0,
    });
}

export function getClientIp(request: Request): string {
    const xff = request.headers.get('x-forwarded-for');
    if (xff) {
        return xff.split(',')[0].trim().slice(0, 64) || 'unknown';
    }
    return (request.headers.get('x-real-ip') || 'unknown').trim().slice(0, 64) || 'unknown';
}

export function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
    const now = Date.now();
    const existing = rateLimitStore.get(key);

    if (!existing || now > existing.resetAt) {
        if (rateLimitStore.size >= MAX_RATE_LIMIT_KEYS) {
            for (const [k, v] of rateLimitStore) {
                if (now > v.resetAt) rateLimitStore.delete(k);
                if (rateLimitStore.size < MAX_RATE_LIMIT_KEYS) break;
            }
            if (rateLimitStore.size >= MAX_RATE_LIMIT_KEYS) {
                const oldestKey = rateLimitStore.keys().next().value;
                if (oldestKey !== undefined) rateLimitStore.delete(oldestKey);
            }
        }
        rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
        return true;
    }

    if (existing.count >= maxRequests) {
        return false;
    }
    existing.count += 1;
    return true;
}

export function escapeHtml(value: unknown): string {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export function stripCrlf(value: unknown, maxLen = 200): string {
    return String(value ?? '')
        .replace(/[\r\n\0]+/g, ' ')
        .trim()
        .slice(0, maxLen);
}

export function safeUrlOrEmpty(value: unknown): string {
    if (typeof value !== 'string') return '';
    const trimmed = value.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
        return trimmed.slice(0, 500);
    }
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            return parsed.toString().slice(0, 500);
        }
    } catch {
        return '';
    }
    return '';
}

export function isCloudinaryUrl(url: string): boolean {
    try {
        const parsed = new URL(url);
        return parsed.protocol === 'https:' && parsed.hostname === 'res.cloudinary.com';
    } catch {
        return false;
    }
}

export function parsePositiveIntId(raw: string): number | null {
    if (!/^\d{1,12}$/.test(raw)) return null;
    const n = Number(raw);
    return Number.isSafeInteger(n) && n > 0 ? n : null;
}

export function safeJsonLd(data: unknown): string {
    return JSON.stringify(data)
        .replace(/</g, '\\u003c')
        .replace(/>/g, '\\u003e')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');
}

export function normalizeSlug(raw: string): string {
    return raw
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')
        .slice(0, 140);
}

export function pickAllowedBlogFields(raw: unknown): Record<string, unknown> {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const input = raw as Record<string, unknown>;
    const out: Record<string, unknown> = {};

    const stringLimits: Record<string, number> = {
        title: 240,
        description: 1000,
        date: 40,
        tag: 80,
        coverImageAlt: 240,
        paragraph: 150000,
        seoTitle: 160,
        seoDescription: 400,
    };

    for (const [field, maxLen] of Object.entries(stringLimits)) {
        if (typeof input[field] === 'string') {
            out[field] = input[field].trim().slice(0, maxLen);
        }
    }

    if (typeof input.slug === 'string') {
        const s = normalizeSlug(input.slug);
        if (s) out.slug = s;
    }

    for (const urlField of ['coverImage', 'instagram', 'linkedin', 'twitter', 'canonicalUrl']) {
        if (typeof input[urlField] === 'string') {
            out[urlField] = safeUrlOrEmpty(input[urlField]);
        }
    }

    if (Array.isArray(input.images)) {
        out.images = input.images
            .filter((item): item is string => typeof item === 'string')
            .map((item) => safeUrlOrEmpty(item))
            .filter(Boolean)
            .slice(0, 30);
    }

    if (Array.isArray(input.seoKeywords)) {
        out.seoKeywords = input.seoKeywords
            .filter((item): item is string => typeof item === 'string')
            .map((item) => item.trim().slice(0, 80))
            .filter(Boolean)
            .slice(0, 25);
    }

    if (typeof input.noIndex === 'boolean') {
        out.noIndex = input.noIndex;
    }

    return out;
}

const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateImageBuffer(file: File, buffer: Buffer): { valid: boolean; error?: string } {
    if (file.size <= 0 || buffer.length <= 0) {
        return { valid: false, error: 'Empty file uploaded.' };
    }
    if (buffer.length > MAX_UPLOAD_BYTES) {
        return { valid: false, error: 'File exceeds the 5 MB upload limit.' };
    }
    if (!ALLOWED_IMAGE_MIMES.has(file.type)) {
        return { valid: false, error: 'Only JPEG, PNG, WebP, and GIF images are allowed.' };
    }

    // Verify magic bytes match a real raster image (blocks SVG/HTML/JS disguised as image)
    const isJpeg = buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    const isPng =
        buffer.length >= 8 &&
        buffer[0] === 0x89 &&
        buffer[1] === 0x50 &&
        buffer[2] === 0x4e &&
        buffer[3] === 0x47 &&
        buffer[4] === 0x0d &&
        buffer[5] === 0x0a &&
        buffer[6] === 0x1a &&
        buffer[7] === 0x0a;
    const isGif =
        buffer.length >= 6 &&
        buffer.subarray(0, 6).toString('ascii').startsWith('GIF8');
    const isWebp =
        buffer.length >= 12 &&
        buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buffer.subarray(8, 12).toString('ascii') === 'WEBP';

    if (!isJpeg && !isPng && !isGif && !isWebp) {
        return { valid: false, error: 'File content does not match a valid image format.' };
    }
    return { valid: true };
}
