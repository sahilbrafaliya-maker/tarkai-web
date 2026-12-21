import { Metadata } from 'next';
import BlogPageClient from './BlogPageClient';

export const metadata: Metadata = {
    title: 'Insights & Blog | TARK AI EdTech',
    description: 'Explore the latest insights on Artificial Intelligence, Data Science, and Career Development from TARK AI Industry Experts.',
    keywords: ['AI Blog', 'Data Science Blog', 'Climate Technology Insights', 'TARK AI Blog', 'AI Career Insights'],
    alternates: {
        canonical: 'https://tarkaiedtech.com/blog',
    },
    openGraph: {
        type: 'website',
        title: 'TARK AI Insights & Blog',
        description: 'Expert articles on AI, ML, Data Science, and the future of work.',
        url: 'https://tarkaiedtech.com/blog',
        siteName: 'TARK AI EdTech',
        images: [
            {
                url: 'https://tarkaiedtech.com/Logo.png',
                alt: 'TARK AI EdTech Logo',
            }
        ]
    }
};

export default function BlogPage() {
    return <BlogPageClient initialBlogs={[]} />;
}
