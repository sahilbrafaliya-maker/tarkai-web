'use client';

import { Suspense, useEffect, useSyncExternalStore } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  META_PIXEL_ID,
  flushPendingMetaEvents,
  hasMetaConsent,
  isMetaPixelConfigured,
  trackMetaPageView,
} from '@/lib/metaPixel';

function subscribeToConsent(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener('tarkai-meta-consent-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('tarkai-meta-consent-change', callback);
  };
}

function getConsentSnapshot(): boolean {
  return isMetaPixelConfigured() && hasMetaConsent();
}

function getServerConsentSnapshot(): boolean {
  return false;
}

function MetaPixelRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!isMetaPixelConfigured() || !hasMetaConsent()) return;
    if (typeof window === 'undefined' || !window.__tarkaiMetaPixelInitialized) return;

    const search = searchParams?.toString();
    const currentUrl = search ? `${pathname}?${search}` : pathname;
    trackMetaPageView(currentUrl);
  }, [pathname, searchParams]);

  return null;
}

export default function MetaPixel() {
  const consentAllowed = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getServerConsentSnapshot
  );

  if (!isMetaPixelConfigured() || !consentAllowed) {
    return null;
  }

  const sanitizedPixelId = META_PIXEL_ID.replace(/[^0-9]/g, '');
  if (!sanitizedPixelId) {
    return null;
  }

  return (
    <>
      <Script
        id="meta-pixel-script"
        strategy="afterInteractive"
        onReady={() => {
          if (typeof window === 'undefined') return;
          window.__tarkaiMetaPixelInitialized = true;
          const currentUrl = `${window.location.pathname}${window.location.search || ''}`;
          trackMetaPageView(currentUrl);
          flushPendingMetaEvents();
        }}
      >
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          if(!window.__tarkaiMetaPixelInitialized){
            fbq('init', '${sanitizedPixelId}');
            window.__tarkaiMetaPixelInitialized = true;
          }
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${sanitizedPixelId}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
      <Suspense fallback={null}>
        <MetaPixelRouteTracker />
      </Suspense>
    </>
  );
}
