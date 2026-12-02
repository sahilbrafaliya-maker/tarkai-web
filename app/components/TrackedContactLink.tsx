'use client';

import React from 'react';
import { trackMetaEvent, type MetaEventParams } from '@/lib/metaPixel';

interface TrackedContactLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  trackingLabel: string;
  trackingCategory: 'WhatsApp' | 'Phone Call' | 'Email' | 'Direct Contact';
  trackingParams?: MetaEventParams;
}

export default function TrackedContactLink({
  trackingLabel,
  trackingCategory,
  trackingParams,
  onClick,
  children,
  ...rest
}: TrackedContactLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackMetaEvent('Contact', {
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
