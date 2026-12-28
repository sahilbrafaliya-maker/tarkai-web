import { Metadata } from 'next';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import BlogPageClient from './BlogPageClient';
import { safeJsonLd } from '@/lib/serverSecurity';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    keywords: [
        "AI blog",
        "AI roadmap 2027",
        "machine learning for beginners",
        "generative AI explained",
        "LLM explained",
        "AI agents explained",
        "data science career guide",
    ],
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

export default async function BlogPage() {
    let initialBlogs: Array<{
        id: number;
        slug?: string;
        title: string;
        tag: string;
        category?: string;
        date: string;
        coverImage?: string;
        image?: string;
        description: string;
        color?: string;
    }> = [];

    try {
        await dbConnect();
        const docs = await Blog.find({ noIndex: { $ne: true } }).lean();
        initialBlogs = JSON.parse(JSON.stringify(docs)).sort(
            (a: { date: string }, b: { date: string }) =>
                new Date(b.date).getTime() - new Date(a.date).getTime()
        );
    } catch (error) {
        console.error('Failed to server-render blog listing:', error);
    }

    const blogCollectionJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': 'https://tarkaiedtech.com/blog#webpage',
        url: 'https://tarkaiedtech.com/blog',
        name: 'AI & Data Science Blog & Guides | TARK AI EdTech',
        description:
            'AI/ML roadmaps, transformer guides, neural network explainers, and AI history articles from TARK AI EdTech.',
        inLanguage: 'en-IN',
        isPartOf: { '@id': 'https://tarkaiedtech.com/#website' },
        about: { '@id': 'https://tarkaiedtech.com/#organization' },
        breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tarkaiedtech.com' },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://tarkaiedtech.com/blog' },
            ],
        },
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: initialBlogs.length,
            itemListElement: initialBlogs.map((post, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                url: `https://tarkaiedtech.com/blog/${post.slug || post.id}`,
                name: post.title,
            })),
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: safeJsonLd(blogCollectionJsonLd) }}
            />
            <BlogPageClient initialBlogs={initialBlogs} />
        </>
    );
}
