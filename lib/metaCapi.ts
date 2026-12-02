import crypto from 'crypto';

export type MetaCapiStatus =
  | 'sent'
  | 'failed'
  | 'skipped_unconfigured'
  | 'skipped_consent';

export interface MetaCapiUserDataInput {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  clientIpAddress?: string;
  clientUserAgent?: string;
  fbp?: string;
  fbc?: string;
}

export interface SendMetaCapiEventInput {
  eventName: 'Lead' | 'Contact' | 'Subscribe' | 'Schedule' | 'SubmitApplication' | 'ViewContent';
  eventId: string;
  eventSourceUrl?: string;
  trackingConsent?: boolean;
  userData?: MetaCapiUserDataInput;
  customData?: {
    content_name?: string;
    content_category?: string;
    content_ids?: string[];
    content_type?: string;
    currency?: string;
    value?: number;
  };
}

export interface SendMetaCapiEventResult {
  status: MetaCapiStatus;
  error?: string;
}

const DEFAULT_GRAPH_API_VERSION = 'v27.0';
const CAPI_TIMEOUT_MS = 4500;
let loggedMissingTokenWarning = false;

/**
 * Validates a client-generated or server-generated Meta event_id.
 */
export function isValidMetaEventId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-zA-Z0-9_-]{8,128}$/.test(value.trim());
}

/**
 * Generates a fallback server-side event_id if needed.
 */
export function generateServerMetaEventId(): string {
  return `trk_${crypto.randomUUID()}`;
}

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function normalizeEmail(email?: string): string | undefined {
  if (!email) return undefined;
  const normalized = email.trim().toLowerCase();
  return normalized.length > 0 ? normalized : undefined;
}

function normalizePhone(phone?: string): string | undefined {
  if (!phone) return undefined;
  const digits = phone.replace(/\D/g, '');
  if (!digits) return undefined;
  // Normalize 10-digit Indian mobile numbers to E.164 digits without '+'
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function normalizeName(name?: string): string | undefined {
  if (!name) return undefined;
  const normalized = name.trim().toLowerCase().replace(/[^a-z]/g, '');
  return normalized.length > 0 ? normalized : undefined;
}

/**
 * Splits a full name into first and last name tokens for Meta user_data hashing.
 */
export function splitFullName(fullName?: string): { firstName?: string; lastName?: string } {
  if (!fullName) return {};
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return {};
  if (parts.length === 1) return { firstName: parts[0] };
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  };
}

/**
 * Sends a single server-side event to the Meta Conversions API with bounded timeout.
 * Never throws, never logs access tokens or unmasked PII.
 */
export async function sendMetaCapiEvent(
  input: SendMetaCapiEventInput
): Promise<SendMetaCapiEventResult> {
  if (input.trackingConsent === false) {
    return { status: 'skipped_consent' };
  }

  const pixelId = (
    process.env.META_PIXEL_ID ||
    process.env.NEXT_PUBLIC_META_PIXEL_ID ||
    ''
  ).trim();
  const accessToken = (process.env.META_CAPI_ACCESS_TOKEN || '').trim();

  if (!pixelId || !accessToken) {
    if (!loggedMissingTokenWarning) {
      loggedMissingTokenWarning = true;
      console.warn(
        '[Meta CAPI] Server-side delivery disabled: META_CAPI_ACCESS_TOKEN or Pixel ID is not configured.'
      );
    }
    return { status: 'skipped_unconfigured' };
  }

  const graphVersion = (
    process.env.META_GRAPH_API_VERSION || DEFAULT_GRAPH_API_VERSION
  ).trim();
  const testEventCode = (process.env.META_TEST_EVENT_CODE || '').trim();

  const userData: Record<string, unknown> = {};
  const em = normalizeEmail(input.userData?.email);
  const ph = normalizePhone(input.userData?.phone);
  const fn = normalizeName(input.userData?.firstName);
  const ln = normalizeName(input.userData?.lastName);

  if (em) userData.em = [sha256Hex(em)];
  if (ph) userData.ph = [sha256Hex(ph)];
  if (fn) userData.fn = [sha256Hex(fn)];
  if (ln) userData.ln = [sha256Hex(ln)];

  if (input.userData?.clientIpAddress && input.userData.clientIpAddress !== 'unknown') {
    userData.client_ip_address = input.userData.clientIpAddress;
  }
  if (input.userData?.clientUserAgent) {
    userData.client_user_agent = input.userData.clientUserAgent;
  }
  if (input.userData?.fbp) {
    userData.fbp = input.userData.fbp;
  }
  if (input.userData?.fbc) {
    userData.fbc = input.userData.fbc;
  }

  const eventPayload: Record<string, unknown> = {
    event_name: input.eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: input.eventId,
    action_source: 'website',
    user_data: userData,
  };

  if (input.eventSourceUrl) {
    eventPayload.event_source_url = input.eventSourceUrl;
  }
  if (input.customData && Object.keys(input.customData).length > 0) {
    eventPayload.custom_data = input.customData;
  }

  const requestBody: Record<string, unknown> = {
    data: [eventPayload],
  };
  if (testEventCode) {
    requestBody.test_event_code = testEventCode;
  }

  const endpoint = `https://graph.facebook.com/${graphVersion}/${encodeURIComponent(pixelId)}/events`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(requestBody),
      signal: AbortSignal.timeout(CAPI_TIMEOUT_MS),
    });

    if (!response.ok) {
      let metaError = `HTTP ${response.status}`;
      try {
        const errJson = (await response.json()) as {
          error?: { message?: string; code?: number };
        };
        if (errJson?.error?.code) {
          metaError = `HTTP ${response.status} (code ${errJson.error.code})`;
        }
      } catch {
        // Ignore JSON parse failure
      }
      console.error(`[Meta CAPI] Failed to deliver ${input.eventName}: ${metaError}`);
      return { status: 'failed', error: metaError };
    }

    return { status: 'sent' };
  } catch (err) {
    const msg = err instanceof Error ? err.name : 'NetworkError';
    console.error(`[Meta CAPI] Request error for ${input.eventName}: ${msg}`);
    return { status: 'failed', error: msg };
  }
}
