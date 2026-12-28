import { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: 'AI & Data Science Blog & Guides | TARK AI EdTech',
    },
    description:
        'Read AI/ML roadmaps, transformer guides, neural network explainers, and AI history articles from TARK AI EdTech in Surat, Gujarat.',
    alternates: {
        canonical: 'https://tarkaiedtech.com/blog',
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        siteName: 'TARK AI EdTech',
        title: 'AI & Data Science Blog & Guides | TARK AI EdTech',
        description:
            'Read AI/ML roadmaps, transformer guides, neural network explainers, and AI history articles from TARK AI EdTech in Surat, Gujarat.',
        url: 'https://tarkaiedtech.com/blog',
        images: [
            {
                url: '/images/blog/ai-ml-roadmap-2027.jpg',
                width: 1344,
                height: 756,
                alt: 'TARK AI EdTech Blog — AI & ML Learning Guides',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'AI & Data Science Blog & Guides | TARK AI EdTech',
        description:
            'Read AI/ML roadmaps, transformer guides, neural network explainers, and AI history articles from TARK AI EdTech in Surat, Gujarat.',
        images: ['/images/blog/ai-ml-roadmap-2027.jpg'],
    },
};

export default function BlogLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
