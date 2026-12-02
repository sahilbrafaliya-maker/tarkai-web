'use client';

import { useEffect } from 'react';
import { trackMetaEvent } from '@/lib/metaPixel';

interface MetaViewContentProps {
  slug: string;
  title: string;
  category?: string;
  subtitle?: string;
  duration?: string;
  level?: string;
}

let lastViewSlug = '';
let lastViewTimestamp = 0;

export default function MetaViewContent({
  slug,
  title,
  category,
  subtitle,
  duration,
  level,
}: MetaViewContentProps) {
  useEffect(() => {
    if (!slug) return;
    const now = Date.now();
    // Prevent duplicate ViewContent from React Strict Mode double-mount
    if (lastViewSlug === slug && now - lastViewTimestamp < 1500) {
      return;
    }
    lastViewSlug = slug;
    lastViewTimestamp = now;

    trackMetaEvent('ViewContent', {
      content_name: title,
      content_ids: [slug],
      content_category: category || level || 'AI & Data Science Program',
      ...(subtitle ? { program_subtitle: subtitle } : {}),
      ...(duration ? { program_duration: duration } : {}),
    });
  }, [slug, title, category, subtitle, duration, level]);

  return null;
}
