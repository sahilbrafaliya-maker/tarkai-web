import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Events & Workshops | TARK AI EdTech Surat',
  description:
    'Explore TARK AI EdTech events, university MoUs, AI workshops, and hands-on bootcamps in Surat, Gujarat.',
  alternates: {
    canonical: 'https://tarkaiedtech.com/events',
  },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

