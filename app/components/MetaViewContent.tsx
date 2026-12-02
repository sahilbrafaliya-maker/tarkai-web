'use client';

import { useEffect, useRef } from 'react';
import { trackMetaEvent } from '@/lib/metaPixel';

interface MetaViewContentProps {
  slug: string;
  title: string;
  subtitle?: string;
  duration?: string;
  level?: string;
}

export default function MetaViewContent({
  slug,
  title,
  subtitle,
  duration,
  level,
}: MetaViewContentProps) {
  const lastTrackedSlugRef = useRef<string | null>(null);

  useEffect(() => {
    if (!slug || lastTrackedSlugRef.current === slug) return;
    lastTrackedSlugRef.current = slug;

    trackMetaEvent('ViewContent', {
      content_name: title,
      content_ids: [slug],
      content_category: level || 'AI & Data Science Program',
      ...(subtitle ? { program_subtitle: subtitle } : {}),
      ...(duration ? { program_duration: duration } : {}),
    });
  }, [slug, title, subtitle, duration, level]);

  return null;
}
