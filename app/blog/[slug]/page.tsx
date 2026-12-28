import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogDetailClient from './BlogDetailClient';
import { safeJsonLd } from '@/lib/serverSecurity';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type Params = Promise<{ slug: string }>;

const blogSeoTitles: Record<string, string> = {
    'tark-ai-edtech-signs-mou-with-vnsgu-department-of-statistics-to-advance-ai-data-science-machine-learning-education':
        'TARK AI Signs MoU with VNSGU for AI & Data Science',
    'ai-course-fees-duration-surat-gujarat':
        'AI Course Fees & Duration in Surat | TARK AI',
    'how-to-become-ai-engineer-surat':
        'How to Become an AI Engineer in Surat | TARK AI',
    'best-ai-institute-in-surat-checklist':
        'AI Institute in Surat: 8 Things to Check | TARK AI',
    'the-tech-reality-check-career-current-market-ai-future':
        'The Tech Reality Check: Careers & AI | TARK AI',
    'how-ai-ml-engineers-will-be-hired-in-the-next-3-years':
        'How AI & ML Engineers Will Be Hired | TARK AI',
    'green-data-revolution-ai-statistics-carbon-markets':
        'Green Data Revolution: AI & Carbon | TARK AI',
    'ai-ml-roadmap-2027-for-beginners':
        'AI/ML Roadmap 2027 for Beginners | TARK AI',
    'gpt-vs-bert-differences-explained':
        'GPT vs BERT: Differences & Which to Learn | TARK AI',
    'what-is-image-classification-in-ai':
        'Image Classification in AI Explained | TARK AI',
    'history-of-ai-part-3-transformers-chatgpt-generative-ai':
        'History of AI Part 3: Transformers & LLMs | TARK AI',
    'history-of-ai-part-2-expert-systems-to-machine-learning':
        'History of AI Part 2: ML & Deep Learning | TARK AI',
    'history-of-ai-part-1-how-thinking-machines-began':
        'History of AI Part 1: Thinking Machines | TARK AI',
    'what-is-ci-cd-pipeline-for-beginners':
        'CI/CD Pipeline Explained for Beginners | TARK AI',
    'what-are-ai-agents-and-how-they-work':
        'What Are AI Agents & How Do They Work? | TARK AI',
    'what-is-a-neural-network-for-beginners':
        'What Is a Neural Network? Beginner Guide | TARK AI',
    'what-are-transformers-in-ai-explained':
        'What Are Transformers in AI? Explained | TARK AI',
    'what-is-decoder-in-ai-how-it-works':
        'Decoder in AI: How LLMs Generate Text | TARK AI',
    'what-is-encoder-in-ai-how-it-works':
        'What Is an Encoder in AI? Explained | TARK AI',
};

function clampTitle(raw: string): string {
    const cleaned = raw.replace(/\s*\|\s*(?:TarkAI EdTech|TARK AI EdTech|TARK AI)\s*$/i, '').trim();
    if (cleaned.length <= 50) return `${cleaned} | TARK AI`;
    const cut = cleaned.slice(0, 48).replace(/\s+\S*$/, '');
    return `${cut} | TARK AI`;
}

function clampDescription(raw: string): string {
    const cleaned = raw.replace(/\s+/g, ' ').trim();
    if (cleaned.length <= 160) return cleaned;
    return `${cleaned.slice(0, 157).replace(/\s+\S*$/, '')}...`;
}

function getOptimizedBlogTitle(title: string, slug?: string, dbSeoTitle?: string): string {
    if (slug && blogSeoTitles[slug]) {
        return blogSeoTitles[slug];
    }
    if (dbSeoTitle?.trim()) {
        return dbSeoTitle.trim().length <= 60 ? dbSeoTitle.trim() : clampTitle(dbSeoTitle.trim());
    }
    return clampTitle(title);
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params;
    try {
        await dbConnect();
        const blog = await Blog.findOne({ slug });
        if (!blog) return {};

        const imageUrl = blog.coverImage || blog.image || '/images/blog/ai-ml-roadmap-2027.jpg';
        const fullImageUrl = imageUrl.startsWith('http') ? imageUrl : `https://tarkaiedtech.com${imageUrl}`;
        const pageUrl = `https://tarkaiedtech.com/blog/${slug}`;
        const seoTitle = getOptimizedBlogTitle(blog.title, slug, blog.seoTitle);
        const rawDesc =
            blog.seoDescription?.trim() ||
            blog.description ||
            `Read "${blog.title}" from TARK AI EdTech.`;
        const seoDescription = clampDescription(rawDesc);
        const canonical = blog.canonicalUrl?.trim() || pageUrl;
        const imageAlt = blog.coverImageAlt?.trim() || blog.title;

        return {
            title: {
                absolute: seoTitle,
            },
            description: seoDescription,
            keywords: blog.seoKeywords?.length ? [...blog.seoKeywords] : [blog.title, blog.tag, 'AI blog', 'TARK AI'].filter(Boolean),
            alternates: {
                canonical,
            },
            ...(blog.noIndex ? { robots: { index: false, follow: false } } : {}),
            openGraph: {
                title: seoTitle,
                description: seoDescription,
                url: pageUrl,
                siteName: 'TARK AI EdTech',
                locale: 'en_IN',
                images: [
                    {
                        url: fullImageUrl,
                        alt: imageAlt,
                    },
                ],
                type: 'article',
                publishedTime: blog.date ? new Date(blog.date).toISOString() : undefined,
                modifiedTime: blog.updatedAt ? new Date(blog.updatedAt).toISOString() : undefined,
            },
            twitter: {
                card: 'summary_large_image',
                title: seoTitle,
                description: seoDescription,
                images: [fullImageUrl],
            },
        };
    } catch (e) {
        console.error('Error generating blog metadata:', e);
        return {};
    }
}

export default async function BlogDetailPage({ params }: { params: Params }) {
    const { slug } = await params;
    let blogData: {
        _id: string;
        id: number;
        slug: string;
        title: string;
        description: string;
        date: string;
        updatedAt?: string;
        tag: string;
        coverImage: string;
        coverImageAlt?: string;
        seoDescription?: string;
        seoKeywords?: string[];
        paragraph: string;
        instagram: string;
        linkedin: string;
        twitter: string;
        images: string[];
        image?: string;
        category?: string;
        color?: string;
    } | null = null;
    let otherPostsData: typeof blogData[] = [];

    try {
        await dbConnect();
        const blog = await Blog.findOne({ slug });
        if (!blog) {
            return notFound();
        }
        blogData = JSON.parse(JSON.stringify(blog));

        const otherPosts = await Blog.find({ slug: { $ne: slug }, noIndex: { $ne: true } }).limit(3);
        otherPostsData = JSON.parse(JSON.stringify(otherPosts)).sort(
            (a: { date: string }, b: { date: string }) =>
                new Date(b.date).getTime() - new Date(a.date).getTime()
        );
    } catch (error) {
        console.error('Error fetching blog detail data:', error);
        return notFound();
    }

    if (!blogData) {
        return notFound();
    }

    const imageUrl = blogData.coverImage || blogData.image || '/images/blog/ai-ml-roadmap-2027.jpg';
    const fullImageUrl = imageUrl.startsWith('http') ? imageUrl : `https://tarkaiedtech.com${imageUrl}`;
    const wordCount = (blogData.paragraph || '').trim().split(/\s+/).filter(Boolean).length;
    const publishedIso = blogData.date ? new Date(blogData.date).toISOString() : undefined;
    const modifiedIso = blogData.updatedAt ? new Date(blogData.updatedAt).toISOString() : publishedIso;

    const blogJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                '@id': `https://tarkaiedtech.com/blog/${slug}#breadcrumb`,
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tarkaiedtech.com' },
                    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://tarkaiedtech.com/blog' },
                    { '@type': 'ListItem', position: 3, name: blogData.title, item: `https://tarkaiedtech.com/blog/${slug}` },
                ],
            },
            {
                '@type': 'BlogPosting',
                '@id': `https://tarkaiedtech.com/blog/${slug}#article`,
                headline: blogData.title,
                description: clampDescription(
                    blogData.seoDescription?.trim() || blogData.description || `Read "${blogData.title}" from TARK AI EdTech.`
                ),
                url: `https://tarkaiedtech.com/blog/${slug}`,
                inLanguage: 'en-IN',
                ...(wordCount > 0 ? { wordCount } : {}),
                ...(blogData.tag ? { articleSection: blogData.tag } : {}),
                ...(publishedIso ? { datePublished: publishedIso } : {}),
                ...(modifiedIso ? { dateModified: modifiedIso } : {}),
                image: {
                    '@type': 'ImageObject',
                    url: fullImageUrl,
                    caption: blogData.coverImageAlt?.trim() || blogData.title,
                },
                author: {
                    '@type': 'Organization',
                    '@id': 'https://tarkaiedtech.com/#organization',
                    name: 'TARK AI EdTech Private Limited',
                    url: 'https://tarkaiedtech.com',
                },
                publisher: {
                    '@type': 'Organization',
                    '@id': 'https://tarkaiedtech.com/#organization',
                    name: 'TARK AI EdTech Private Limited',
                    url: 'https://tarkaiedtech.com',
                    logo: {
                        '@type': 'ImageObject',
                        url: 'https://tarkaiedtech.com/Logo.png',
                        width: 446,
                        height: 246,
                    },
                },
                isPartOf: { '@id': 'https://tarkaiedtech.com/#website' },
                mainEntityOfPage: {
                    '@type': 'WebPage',
                    '@id': `https://tarkaiedtech.com/blog/${slug}`,
                },
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: safeJsonLd(blogJsonLd) }}
            />
            <BlogDetailClient
                blog={blogData}
                otherPosts={otherPostsData.filter((p): p is NonNullable<typeof p> => Boolean(p))}
            />
        </>
    );
}
