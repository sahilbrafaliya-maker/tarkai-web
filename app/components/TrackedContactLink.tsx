'use client';

import React from 'react';
import { trackMetaEvent, type MetaEventParams, type MetaStandardEvent } from '@/lib/metaPixel';

interface TrackedContactLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName?: MetaStandardEvent;
  trackingLabel: string;
  trackingCategory: 'WhatsApp' | 'Phone Call' | 'Email' | 'Location' | 'Direct Contact';
  trackingParams?: MetaEventParams;
}

export default function TrackedContactLink({
  eventName = 'Contact',
  trackingLabel,
  trackingCategory,
  trackingParams,
  onClick,
  children,
  ...rest
}: TrackedContactLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackMetaEvent(eventName, {
      content_name: trackingLabel,
      content_category: trackingCategory,
      ...trackingParams,
    });
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <a onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
