export type MetaStandardEvent =
  | 'PageView'
  | 'ViewContent'
  | 'Lead'
  | 'Contact'
  | 'Schedule'
  | 'SubmitApplication'
  | 'Subscribe'
  | 'FindLocation'
  | 'Search'
  | 'CompleteRegistration';

export interface MetaEventParams {
  content_name?: string;
  content_category?: string;
  content_ids?: string[];
  content_type?: string;
  [key: string]: string | number | boolean | string[] | undefined;
}

export interface MetaTrackOptions {
  eventID?: string;
}

type FbqFunction = {
  (command: 'init', pixelId: string): void;
  (command: 'track', eventName: MetaStandardEvent | string, params?: MetaEventParams, options?: MetaTrackOptions): void;
  (command: 'trackCustom', eventName: string, params?: MetaEventParams, options?: MetaTrackOptions): void;
  (command: 'consent', action: 'grant' | 'revoke'): void;
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: (...args: unknown[]) => void;
};

declare global {
  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
    __tarkaiMetaPixelInitialized?: boolean;
    __tarkaiMetaPixelLastPageView?: string;
  }
}

export const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || '1163525376386481').trim();

const CONSENT_STORAGE_KEY = 'tarkai_cookie_consent';
const pendingEvents: Array<{
  eventName: MetaStandardEvent;
  params?: MetaEventParams;
  options?: MetaTrackOptions;
}> = [];

/**
 * Generates a unique event_id for browser/server Meta event deduplication.
 */
export function generateMetaEventId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `trk_${crypto.randomUUID()}`;
  }
  return `trk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
}

/**
 * Reads Meta _fbp and _fbc cookies (if present and consent granted) for CAPI matching.
 */
export function getMetaBrowserCookies(): { fbp?: string; fbc?: string } {
  if (typeof document === 'undefined' || !hasMetaConsent()) {
    return {};
  }
  try {
    const cookies = document.cookie.split(';').map((c) => c.trim());
    const fbpCookie = cookies.find((c) => c.startsWith('_fbp='));
    const fbcCookie = cookies.find((c) => c.startsWith('_fbc='));
    return {
      ...(fbpCookie ? { fbp: decodeURIComponent(fbpCookie.slice(5)) } : {}),
      ...(fbcCookie ? { fbc: decodeURIComponent(fbcCookie.slice(5)) } : {}),
    };
  } catch {
    return {};
  }
}

export function isMetaPixelConfigured(): boolean {
  return META_PIXEL_ID.length > 0;
}

/**
 * Checks whether tracking is allowed under any stored privacy/cookie preference.
 * Defaults to true when no explicit rejection preference has been recorded.
 */
export function hasMetaConsent(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const storedConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (storedConsent === 'denied' || storedConsent === 'rejected' || storedConsent === 'false') {
      return false;
    }

    if (typeof document !== 'undefined' && document.cookie) {
      const cookies = document.cookie.split(';').map((c) => c.trim());
      const consentCookie = cookies.find((c) => c.startsWith(`${CONSENT_STORAGE_KEY}=`));
      if (consentCookie) {
        const value = consentCookie.split('=')[1];
        if (value === 'denied' || value === 'rejected' || value === 'false') {
          return false;
        }
      }
    }
  } catch {
    // Ignore storage access restrictions (e.g., private browsing)
  }

  return true;
}

export function grantMetaConsent(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, 'granted');
    if (typeof window.fbq === 'function') {
      window.fbq('consent', 'grant');
    }
    window.dispatchEvent(new Event('tarkai-meta-consent-change'));
  } catch {
    // Fail silently if blocked
  }
}

export function revokeMetaConsent(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, 'denied');
    pendingEvents.length = 0;
    if (typeof window.fbq === 'function') {
      window.fbq('consent', 'revoke');
    }
    window.dispatchEvent(new Event('tarkai-meta-consent-change'));
  } catch {
    // Fail silently if blocked
  }
}

/**
 * Dispatches any events triggered before the Meta Pixel script finished initializing.
 */
export function flushPendingMetaEvents(): void {
  if (typeof window === 'undefined' || !isMetaPixelConfigured() || !hasMetaConsent()) {
    return;
  }
  if (typeof window.fbq !== 'function' || !window.__tarkaiMetaPixelInitialized) {
    return;
  }

  while (pendingEvents.length > 0) {
    const item = pendingEvents.shift();
    if (!item) continue;
    try {
      if (item.options?.eventID) {
        window.fbq('track', item.eventName, item.params || {}, item.options);
      } else if (item.params) {
        window.fbq('track', item.eventName, item.params);
      } else {
        window.fbq('track', item.eventName);
      }
    } catch {
      // Fail silently if blocked
    }
  }
}

/**
 * Reusable Meta Pixel standard event helper.
 * Safe when Pixel ID is missing, blocked by ad-blockers, or called during SSR.
 */
export function trackMetaEvent(
  eventName: MetaStandardEvent,
  params?: MetaEventParams,
  options?: MetaTrackOptions
): void {
  if (typeof window === 'undefined' || !isMetaPixelConfigured() || !hasMetaConsent()) {
    return;
  }

  try {
    if (typeof window.fbq === 'function' && window.__tarkaiMetaPixelInitialized) {
      if (options?.eventID) {
        window.fbq('track', eventName, params || {}, options);
      } else if (params) {
        window.fbq('track', eventName, params);
      } else {
        window.fbq('track', eventName);
      }
    } else {
      pendingEvents.push({ eventName, params, options });
    }
  } catch {
    // Never break application flow if tracking fails or is blocked
  }
}

/**
 * Tracks a Meta PageView once per URL to prevent duplicates on initial load,
 * React Strict Mode double-mounts, or redundant route updates.
 */
export function trackMetaPageView(url: string): void {
  if (typeof window === 'undefined' || !isMetaPixelConfigured() || !hasMetaConsent()) {
    return;
  }
  if (typeof window.fbq !== 'function' || !window.__tarkaiMetaPixelInitialized) {
    return;
  }
  if (window.__tarkaiMetaPixelLastPageView === url) {
    return;
  }

  window.__tarkaiMetaPixelLastPageView = url;
  try {
    window.fbq('track', 'PageView');
  } catch {
    // Fail silently if blocked
  }
}
