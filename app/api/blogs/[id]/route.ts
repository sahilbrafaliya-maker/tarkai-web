import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import cloudinary from '@/lib/cloudinary';
import { revalidatePath } from 'next/cache';
import {
    isCloudinaryUrl,
    normalizeSlug,
    parsePositiveIntId,
    pickAllowedBlogFields,
    requireAdmin,
} from '@/lib/serverSecurity';

const getPublicIdFromUrl = (url: string) => {
    try {
        const regex = /\/upload\/(?:v\d+\/)?(.+)\.[a-zA-Z0-9]+$/;
        const match = url.match(regex);
        return match ? match[1] : null;
    } catch {
        return null;
    }
};

const deleteCloudinaryImage = async (url: string) => {
    if (url && isCloudinaryUrl(url)) {
        const publicId = getPublicIdFromUrl(url);
        if (publicId) {
            try {
                await cloudinary.uploader.destroy(publicId);
            } catch (err) {
                console.error(`Failed to delete Cloudinary image: ${publicId}`, err);
            }
        }
    }
};

type Params = Promise<{ id: string }>;

export async function PUT(request: Request, { params }: { params: Params }) {
    const authError = requireAdmin(request);
    if (authError) return authError;

    try {
        const { id } = await params;
        const numericId = parsePositiveIntId(id);
        if (numericId === null) {
            return NextResponse.json({ error: 'Invalid blog ID' }, { status: 400 });
        }

        const rawBody = await request.json();
        const updatedData = pickAllowedBlogFields(rawBody);

        await dbConnect();

        const existingBlog = await Blog.findOne({ id: numericId });
        if (!existingBlog) {
            return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
        }

        if (typeof updatedData.slug === 'string') {
            const normalizedSlug = normalizeSlug(updatedData.slug);
            if (normalizedSlug) {
                const duplicate = await Blog.findOne({ slug: normalizedSlug, id: { $ne: numericId } });
                if (duplicate) {
                    return NextResponse.json(
                        { error: 'A blog post with this URL slug already exists. Please use a different slug.' },
                        { status: 400 }
                    );
                }
                updatedData.slug = normalizedSlug;
            } else {
                delete updatedData.slug;
            }
        }

        if (
            typeof updatedData.coverImage === 'string' &&
            updatedData.coverImage !== existingBlog.coverImage
        ) {
            await deleteCloudinaryImage(existingBlog.coverImage);
        }

        const blog = await Blog.findOneAndUpdate(
            { id: numericId },
            { $set: updatedData },
            { new: true, runValidators: true }
        );

        revalidatePath('/blog');
        if (existingBlog.slug) revalidatePath(`/blog/${existingBlog.slug}`);
        if (blog?.slug && blog.slug !== existingBlog.slug) revalidatePath(`/blog/${blog.slug}`);

        return NextResponse.json(blog);
    } catch (error) {
        console.error("Error updating blog:", error);
        return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: Params }) {
    const authError = requireAdmin(request);
    if (authError) return authError;

    try {
        const { id } = await params;
        const numericId = parsePositiveIntId(id);
        if (numericId === null) {
            return NextResponse.json({ error: 'Invalid blog ID' }, { status: 400 });
        }

        await dbConnect();

        const deletedBlog = await Blog.findOneAndDelete({ id: numericId });
        if (!deletedBlog) {
            return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
        }

        if (deletedBlog.coverImage) {
            await deleteCloudinaryImage(deletedBlog.coverImage);
        }
        if (Array.isArray(deletedBlog.images) && deletedBlog.images.length > 0) {
            for (const imgUrl of deletedBlog.images) {
                await deleteCloudinaryImage(imgUrl);
            }
        }

        revalidatePath('/blog');
        if (deletedBlog.slug) revalidatePath(`/blog/${deletedBlog.slug}`);

        return NextResponse.json({ message: 'Blog deleted successfully' });
    } catch (error) {
        console.error("Error deleting blog:", error);
        return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
    }
}
