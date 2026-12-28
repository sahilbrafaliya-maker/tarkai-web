import { MetadataRoute } from 'next';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import { programs } from '@/data/programsData';

export const dynamic = 'force-dynamic';

// Page nu content badlo tyare aa date pan badlo
const SITE_LAST_MODIFIED = '2026-12-28';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://tarkaiedtech.com';

    // ── Static core pages ────────────────────────────────────────────────
    const coreRoutes: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: SITE_LAST_MODIFIED,
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/programs`,
            lastModified: SITE_LAST_MODIFIED,
            changeFrequency: 'weekly',
            priority: 0.95,
        },
        {
            url: `${baseUrl}/events`,
            lastModified: SITE_LAST_MODIFIED,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: SITE_LAST_MODIFIED,
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: SITE_LAST_MODIFIED,
            changeFrequency: 'monthly',
            priority: 0.90,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: SITE_LAST_MODIFIED,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/team`,
            lastModified: SITE_LAST_MODIFIED,
            changeFrequency: 'monthly',
            priority: 0.75,
        },
        {
            url: `${baseUrl}/ai-career-guider`,
            lastModified: SITE_LAST_MODIFIED,
            changeFrequency: 'monthly',
            priority: 0.65,
        },
    ];

    // ── Legal pages ──────────────────────────────────────────────────────
    const legalRoutes: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/privacy`,
            lastModified: '2026-07-02',
            changeFrequency: 'yearly',
            priority: 0.30,
        },
        {
            url: `${baseUrl}/terms`,
            lastModified: '2026-07-02',
            changeFrequency: 'yearly',
            priority: 0.30,
        },
        {
            url: `${baseUrl}/cookies`,
            lastModified: '2026-07-02',
            changeFrequency: 'yearly',
            priority: 0.20,
        },
    ];

    // ── All program detail pages (generated dynamically from data) ───────
    const programRoutes: MetadataRoute.Sitemap = programs.map((program) => ({
        url: `${baseUrl}/programs/${program.slug}`,
        lastModified: SITE_LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: program.duration === '9 Months' ? 0.95 : 0.85,
    }));

    // ── Indexable blog posts from MongoDB ────────────────────────────────
    let blogRoutes: MetadataRoute.Sitemap = [];
    try {
        await dbConnect();
        const blogs = await Blog.find(
            { noIndex: { $ne: true } },
            'slug id date updatedAt canonicalUrl'
        ).lean();

        blogRoutes = blogs
            .filter((post: { slug?: string; id?: number; canonicalUrl?: string }) => {
                const key = post.slug || post.id;
                if (!key) return false;
                const canonical = post.canonicalUrl?.trim().replace(/\/$/, '');
                return !canonical || canonical === `${baseUrl}/blog/${key}`;
            })
            .map((post: { slug?: string; id?: number; updatedAt?: Date | string; date?: Date | string }) => {
                const rawDate = post.updatedAt || post.date;
                const parsed = rawDate ? new Date(rawDate) : null;
                const lastMod =
                    parsed && !Number.isNaN(parsed.getTime())
                        ? parsed.toISOString().split('T')[0]
                        : SITE_LAST_MODIFIED;
                return {
                    url: `${baseUrl}/blog/${post.slug || post.id}`,
                    lastModified: lastMod,
                    changeFrequency: 'monthly' as const,
                    priority: 0.70,
                };
            });
    } catch (error) {
        console.error('Sitemap generation error:', error);
    }

    return [...coreRoutes, ...programRoutes, ...blogRoutes, ...legalRoutes];
}
