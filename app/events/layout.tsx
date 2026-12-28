import type { Metadata } from 'next';

export const metadata: Metadata = {
  keywords: [
      "AI workshop in Surat",
      "AI seminar in Surat",
      "college AI workshop Gujarat",
      "VNSGU AI MoU",
      "TARK AI events",
  ],
  title: {
    absolute: 'AI Seminars & Workshops in Surat | TARK AI EdTech',
  },
  description:
    'Photos and highlights from TARK AI EdTech seminars, college workshops, VNSGU MoU signing, and student guidance sessions across Surat, Gujarat.',
  alternates: {
    canonical: 'https://tarkaiedtech.com/events',
  },
  openGraph: {
    title: 'AI Seminars & Workshops in Surat | TARK AI EdTech',
    description:
      'Photos and highlights from TARK AI EdTech seminars, college workshops, VNSGU MoU signing, and student guidance sessions across Surat, Gujarat.',
    url: 'https://tarkaiedtech.com/events',
    siteName: 'TARK AI EdTech',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/vnsgu-mou.jpg',
        width: 1024,
        height: 682,
        alt: 'TARK AI EdTech MoU Signing Ceremony with Dept. of Statistics, VNSGU, Surat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Seminars & Workshops in Surat | TARK AI EdTech',
    description:
      'Photos and highlights from TARK AI EdTech seminars, college workshops, VNSGU MoU signing, and student guidance sessions across Surat, Gujarat.',
    images: ['/images/vnsgu-mou.jpg'],
  },
};

const eventsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': 'https://tarkaiedtech.com/events#webpage',
  url: 'https://tarkaiedtech.com/events',
  name: 'AI Seminars & Workshops in Surat | TARK AI EdTech',
  description:
    'Past AI seminars, college workshops, guest lectures, and academic MoU ceremonies hosted by TARK AI EdTech in Surat, Gujarat.',
  inLanguage: 'en-IN',
  isPartOf: { '@id': 'https://tarkaiedtech.com/#website' },
  about: { '@id': 'https://tarkaiedtech.com/#organization' },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tarkaiedtech.com' },
      { '@type': 'ListItem', position: 2, name: 'Events', item: 'https://tarkaiedtech.com/events' },
    ],
  },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
      />
      {children}
    </>
  );
}
