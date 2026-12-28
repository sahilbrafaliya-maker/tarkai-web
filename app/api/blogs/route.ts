import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import { revalidatePath } from 'next/cache';
import { normalizeSlug, pickAllowedBlogFields, requireAdmin } from '@/lib/serverSecurity';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        await dbConnect();
        const blogs = await Blog.find({});
        const sortedBlogs = blogs.sort(
            (a: { date?: string }, b: { date?: string }) =>
                new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime()
        );
        return NextResponse.json(sortedBlogs);
    } catch (error) {
        console.error("Error fetching blogs:", error);
        return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const authError = requireAdmin(request);
    if (authError) return authError;

    try {
        await dbConnect();
        const rawBody = await request.json();
        const blogFields = pickAllowedBlogFields(rawBody);

        if (typeof blogFields.title !== 'string' || !blogFields.title) {
            return NextResponse.json({ error: 'Blog title is required.' }, { status: 400 });
        }

        const lastBlog = await Blog.findOne().sort({ id: -1 });
        const newId = lastBlog ? lastBlog.id + 1 : 1;

        const slug = normalizeSlug(
            (typeof blogFields.slug === 'string' && blogFields.slug) || blogFields.title
        );

        if (slug) {
            const existingSlug = await Blog.findOne({ slug });
            if (existingSlug) {
                return NextResponse.json(
                    { error: 'A blog post with this URL slug already exists. Please use a different slug.' },
                    { status: 400 }
                );
            }
        }

        const createdBlog = await Blog.create({ ...blogFields, id: newId, slug });

        revalidatePath('/blog');
        if (slug) revalidatePath(`/blog/${slug}`);

        return NextResponse.json(createdBlog, { status: 201 });
    } catch (error) {
        console.error("Error creating blog:", error);
        return NextResponse.json({ error: 'Failed to create blog' }, { status: 500 });
    }
}
