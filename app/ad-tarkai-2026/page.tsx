"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FaEdit } from "@react-icons/all-files/fa/FaEdit";
import { FaTrash } from "@react-icons/all-files/fa/FaTrash";
import { FaPlus } from "@react-icons/all-files/fa/FaPlus";
import { FaLock } from "@react-icons/all-files/fa/FaLock";
import { FaCalendarAlt } from "@react-icons/all-files/fa/FaCalendarAlt";
import { FaInstagram } from "@react-icons/all-files/fa/FaInstagram";
import { FaLinkedin } from "@react-icons/all-files/fa/FaLinkedin";
import { FaTwitter } from "@react-icons/all-files/fa/FaTwitter";
import { FaList } from "@react-icons/all-files/fa/FaList";
import { FaPen } from "@react-icons/all-files/fa/FaPen";
import NextImage from 'next/image';
import MarkdownRenderer from '@/app/components/MarkdownRenderer';

interface BlogPost {
    _id?: string;
    id: number;
    slug?: string;
    title: string;
    tag: string;
    date: string;
    coverImage: string;
    coverImageAlt?: string;
    description: string;
    paragraph: string;
    instagram: string;
    linkedin: string;
    twitter: string;
    images: string[];
    seoTitle?: string;
    seoDescription?: string;
    seoKeywords?: string[];
    canonicalUrl?: string;
    noIndex?: boolean;
    // legacy
    category?: string;
    image?: string;
    color?: string;
}

const toSlug = (value: string) =>
    value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

const normalizeUrl = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return '';
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

const emptyForm = {
    title: '',
    slug: '',
    tag: '',
    date: new Date().toISOString().split('T')[0],
    coverImage: '',
    coverImageAlt: '',
    description: '',
    paragraph: '',
    instagram: '',
    linkedin: '',
    twitter: '',
    images: [] as string[],
    seoTitle: '',
    seoDescription: '',
    seoKeywords: '',
    canonicalUrl: '',
    noIndex: false,
};

const compressImage = async (file: File, maxWidth = 1200, maxHeight = 675, quality = 0.8): Promise<File> => {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target?.result as string;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > maxWidth || height > maxHeight) {
                    if (width > height) {
                        height = Math.round((height * maxWidth) / width);
                        width = maxWidth;
                    } else {
                        width = Math.round((width * maxHeight) / height);
                        height = maxHeight;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx?.drawImage(img, 0, 0, width, height);

                canvas.toBlob(
                    (blob) => {
                        if (blob) {
                            resolve(new File([blob], file.name.replace(/\.[^/.]+$/, "") + ".jpg", { type: 'image/jpeg', lastModified: Date.now() }));
                        } else {
                            resolve(file);
                        }
                    },
                    'image/jpeg',
                    quality
                );
            };
        };
    });
};

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [blogs, setBlogs] = useState<BlogPost[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [activeTab, setActiveTab] = useState<'manager' | 'form'>('manager');

    const [form, setForm] = useState<typeof emptyForm>(emptyForm);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [markdownPreview, setMarkdownPreview] = useState(false);

    // Cover image
    const [coverFile, setCoverFile] = useState<File | null>(null);
    const [coverPreview, setCoverPreview] = useState('');
    const coverInputRef = useRef<HTMLInputElement>(null);

    // Gallery images
    const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
    const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const galleryInputRef = useRef<HTMLInputElement>(null);

    const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

    const showToast = (msg: string, type: 'success' | 'error') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3500);
    };

    useEffect(() => {
        fetch('/api/admin/session', { cache: 'no-store' })
            .then((r) => (r.ok ? r.json() : { authenticated: false }))
            .then((d) => {
                if (d?.authenticated) setIsAuthenticated(true);
            })
            .catch(() => {});
    }, []);

    useEffect(() => {
        if (isAuthenticated) fetchBlogs();
    }, [isAuthenticated]);

    const fetchBlogs = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/blogs');
            const data = await res.json();
            setBlogs(Array.isArray(data) ? data : []);
        } catch {
            console.error('Error fetching blogs');
        }
        setIsLoading(false);
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });
            if (res.ok) {
                setIsAuthenticated(true);
                setPassword('');
            } else {
                const err = await res.json().catch(() => ({}));
                alert(err.error || 'Invalid Password');
            }
        } catch {
            alert('Unable to verify credentials right now.');
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Delete this blog post?')) return;
        try {
            const res = await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
            if (res.status === 401) {
                setIsAuthenticated(false);
                showToast('Session expired. Please sign in again.', 'error');
                return;
            }
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                showToast(err.error || 'Failed to delete blog', 'error');
                return;
            }
            showToast('Deleted!', 'success');
            fetchBlogs();
        } catch {
            console.error('Error deleting');
            showToast('Failed to delete blog', 'error');
        }
    };

    const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setCoverFile(file);
        setCoverPreview(URL.createObjectURL(file));
    };

    const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        setGalleryFiles(prev => [...prev, ...files]);
        setGalleryPreviews(prev => [...prev, ...files.map(f => URL.createObjectURL(f))]);
    };

    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);
        setIsSlugManuallyEdited(false);
        setCoverFile(null);
        setCoverPreview('');
        setGalleryFiles([]);
        setGalleryPreviews([]);
        setExistingImages([]);
        setMarkdownPreview(false);
    };

    const startEdit = (blog: BlogPost) => {
        const existingSlug = blog.slug || toSlug(blog.title || '');
        setForm({
            title: blog.title || '',
            slug: existingSlug,
            tag: blog.tag || blog.category || '',
            date: blog.date || '',
            coverImage: blog.coverImage || blog.image || '',
            coverImageAlt: blog.coverImageAlt || '',
            description: blog.description || '',
            paragraph: blog.paragraph || '',
            instagram: blog.instagram || '',
            linkedin: blog.linkedin || '',
            twitter: blog.twitter || '',
            images: [],
            seoTitle: blog.seoTitle || '',
            seoDescription: blog.seoDescription || '',
            seoKeywords: Array.isArray(blog.seoKeywords) ? blog.seoKeywords.join(', ') : '',
            canonicalUrl: blog.canonicalUrl || '',
            noIndex: Boolean(blog.noIndex),
        });
        setEditingId(blog.id);
        setIsSlugManuallyEdited(true);
        setCoverFile(null);
        setCoverPreview('');
        setExistingImages(blog.images || []);
        setGalleryFiles([]);
        setGalleryPreviews([]);
        setActiveTab('form');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.title.trim()) { showToast('Title is required', 'error'); return; }
        setSubmitting(true);

        try {
            // Upload cover if new
            let coverImageUrl = form.coverImage;
            if (coverFile) {
                const compressedCover = await compressImage(coverFile);
                const fd = new FormData();
                fd.append('file', compressedCover);
                const res = await fetch('/api/upload', { method: 'POST', body: fd });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Cover upload failed');
                coverImageUrl = data.url;
            }

            // Upload gallery if new
            let newGalleryUrls: string[] = [];
            if (galleryFiles.length > 0) {
                const fd = new FormData();
                for (const file of galleryFiles) {
                    const compressedFile = await compressImage(file);
                    fd.append('file', compressedFile);
                }
                const res = await fetch('/api/upload-multiple', { method: 'POST', body: fd });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Gallery upload failed');
                newGalleryUrls = data.urls || [];
            }

            const allImages = [...existingImages, ...newGalleryUrls];
            const slug = toSlug(form.slug || form.title);
            const parsedKeywords = form.seoKeywords
                .split(',')
                .map(k => k.trim())
                .filter(Boolean);

            const payload = {
                ...form,
                instagram: normalizeUrl(form.instagram),
                linkedin: normalizeUrl(form.linkedin),
                twitter: normalizeUrl(form.twitter),
                canonicalUrl: normalizeUrl(form.canonicalUrl),
                coverImage: coverImageUrl,
                images: allImages,
                slug,
                seoKeywords: parsedKeywords,
            };
            const method = editingId !== null ? 'PUT' : 'POST';
            const url = editingId !== null ? `/api/blogs/${editingId}` : '/api/blogs';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                showToast(editingId !== null ? 'Updated!' : 'Published!', 'success');
                resetForm();
                fetchBlogs();
                setActiveTab('manager');
            } else {
                const err = await res.json();
                showToast(err.error || 'Save failed', 'error');
            }
        } catch (err: any) {
            showToast(err.message || 'Something went wrong', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    // ─── Auth Gate ───────────────────────────────────────────────────────────────
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-brand-lightest">
                <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
                    <div className="flex justify-center mb-6 text-brand-accent">
                        <FaLock size={40} />
                    </div>
                    <h1 className="text-[22px] sm:text-[24px] lg:text-[26px] font-bold text-center text-brand-darkest mb-6">Admin Access</h1>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter Password"
                        className="w-full p-4 border border-gray-200 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                    />
                    <button type="submit" className="w-full py-4 bg-brand-dark text-white font-bold rounded-xl hover:bg-brand-accent transition-colors">
                        Unlock Dashboard
                    </button>
                </form>
            </div>
        );
    }

    // ─── Dashboard ───────────────────────────────────────────────────────────────
    return (
        <div className="min-h-screen bg-gray-50 pt-28 pb-16 px-4">
            {/* Toast */}
            {toast && (
                <div className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-semibold text-white ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
                    {toast.msg}
                </div>
            )}

            <div className="max-w-5xl mx-auto">
                <h1 className="text-[28px] sm:text-[32px] font-bold text-brand-darkest mb-8">Content Manager</h1>

                {/* ── Tabs ── */}
                <div className="flex gap-2 mb-8 bg-white border border-gray-200 rounded-2xl p-1.5 w-fit shadow-sm">
                    <button
                        onClick={() => { setActiveTab('manager'); }}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'manager'
                            ? 'bg-brand-dark text-white shadow-md'
                            : 'text-gray-500 hover:text-brand-darkest'
                            }`}
                    >
                        <FaList size={12} /> Content Manager
                    </button>
                    <button
                        onClick={() => { resetForm(); setActiveTab('form'); }}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'form'
                            ? 'bg-brand-accent text-white shadow-md'
                            : 'text-gray-500 hover:text-brand-darkest'
                            }`}
                    >
                        <FaPen size={12} /> {editingId !== null ? 'Edit Post' : 'Add Post'}
                    </button>
                </div>

                <AnimatePresence mode="wait">
                    {/* ── Tab 1: Content Manager ── */}
                    {activeTab === 'manager' && (
                        <motion.div
                            key="manager"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className="flex justify-end mb-6">
                                <button
                                    onClick={() => { resetForm(); setActiveTab('form'); }}
                                    className="flex items-center gap-2 px-6 py-3 bg-brand-accent text-white rounded-xl shadow-lg hover:bg-brand-dark transition-all hover:scale-105 font-bold"
                                >
                                    <FaPlus /> New Post
                                </button>
                            </div>

                            {isLoading ? (
                                <div className="text-center py-20 text-gray-500">Loading content...</div>
                            ) : blogs.length === 0 ? (
                                <div className="text-center py-20">
                                    <div className="bg-white rounded-3xl p-10 max-w-2xl mx-auto border border-gray-200 border-dashed">
                                        <h3 className="text-[22px] sm:text-[24px] lg:text-[26px] font-bold text-gray-400 mb-2">No Posts Yet</h3>
                                        <p className="text-gray-500 mb-6">Create your first blog post to get started.</p>
                                        <button
                                            onClick={() => { resetForm(); setActiveTab('form'); }}
                                            className="px-6 py-2 bg-brand-accent text-white font-bold rounded-xl shadow-lg hover:bg-brand-dark transition-all flex items-center gap-2 mx-auto"
                                        >
                                            <FaPlus /> Create Post
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <AnimatePresence>
                                        {blogs.map((blog) => (
                                            <AdminBlogCard
                                                key={blog.id}
                                                blog={blog}
                                                onEdit={startEdit}
                                                onDelete={handleDelete}
                                            />
                                        ))}
                                    </AnimatePresence>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* ── Tab 2: Add / Edit Post ── */}
                    {activeTab === 'form' && (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <form onSubmit={handleSave} className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 flex flex-col gap-6">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-[20px] font-bold text-brand-darkest">
                                        {editingId !== null ? 'Edit Post' : 'New Post'}
                                    </h2>
                                    {editingId !== null && (
                                        <button type="button" onClick={() => { resetForm(); setActiveTab('manager'); }} className="text-[14px] text-gray-400 hover:text-gray-600 transition">
                                            ✕ Cancel Edit
                                        </button>
                                    )}
                                </div>

                                {/* Cover Image */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Cover Image</label>
                                    <div
                                        onClick={() => coverInputRef.current?.click()}
                                        className="border-2 border-dashed border-gray-200 hover:border-brand-accent/50 rounded-2xl cursor-pointer transition overflow-hidden"
                                        style={{ minHeight: '140px' }}
                                    >
                                        {(coverPreview || form.coverImage) ? (
                                            <div className="relative w-full" style={{ height: '200px' }}>
                                                <NextImage src={coverPreview || form.coverImage} alt="Cover" fill className="object-cover" />
                                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                                                    <span className="text-white text-sm font-semibold">Click to change</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center py-10 text-gray-400">
                                                <span className="text-4xl mb-2">🖼</span>
                                                <span className="text-sm">Click to upload cover image</span>
                                            </div>
                                        )}
                                    </div>
                                    <input ref={coverInputRef} type="file" accept="image/*" onChange={handleCoverChange} className="hidden" />
                                </div>

                                {/* Title */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Title *</label>
                                    <input
                                        required
                                        value={form.title}
                                        onChange={e => {
                                            const title = e.target.value;
                                            setForm(f => ({
                                                ...f,
                                                title,
                                                slug: !isSlugManuallyEdited ? toSlug(title) : f.slug,
                                            }));
                                        }}
                                        placeholder="Blog post title"
                                        className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/50 outline-none"
                                    />
                                </div>

                                {/* URL Slug */}
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="block text-sm font-bold text-gray-700">URL Slug</label>
                                        {isSlugManuallyEdited && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setIsSlugManuallyEdited(false);
                                                    setForm(f => ({ ...f, slug: toSlug(f.title) }));
                                                }}
                                                className="text-xs text-brand-accent hover:text-brand-dark font-medium transition"
                                            >
                                                ↻ Auto-generate from title
                                            </button>
                                        )}
                                    </div>
                                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-brand-accent/50 bg-white">
                                        <span className="px-3 py-3 bg-gray-50 border-r border-gray-200 text-xs sm:text-sm text-gray-400 font-mono shrink-0">
                                            /blog/
                                        </span>
                                        <input
                                            value={form.slug}
                                            onChange={e => {
                                                setIsSlugManuallyEdited(true);
                                                setForm(f => ({
                                                    ...f,
                                                    slug: e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
                                                }));
                                            }}
                                            onBlur={() => setForm(f => ({ ...f, slug: toSlug(f.slug) }))}
                                            placeholder="how-to-become-ai-engineer-2027"
                                            className="w-full p-3 outline-none font-mono text-sm text-gray-700"
                                        />
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1.5 font-mono truncate">
                                        Preview: https://tarkaiedtech.com/blog/{toSlug(form.slug || form.title) || 'your-post-slug'}
                                    </p>
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                                    <textarea
                                        rows={3}
                                        value={form.description}
                                        onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                                        placeholder="Short summary shown on the blog card"
                                        className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/50 outline-none resize-none"
                                    />
                                    <p className="text-xs mt-1 text-right font-medium text-gray-400">
                                        {form.description.length} characters
                                    </p>
                                </div>

                                {/* Date & Tag */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Date</label>
                                        <input
                                            type="date"
                                            value={form.date}
                                            onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                                            className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/50 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Tag</label>
                                        <input
                                            value={form.tag}
                                            onChange={e => setForm(f => ({ ...f, tag: e.target.value }))}
                                            placeholder="e.g. AI Trends"
                                            className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/50 outline-none"
                                        />
                                    </div>
                                </div>

                                {/* Paragraph – Markdown */}
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="text-sm font-bold text-gray-700">Paragraph (Markdown)</label>
                                        <button
                                            type="button"
                                            onClick={() => setMarkdownPreview(p => !p)}
                                            className="text-xs text-brand-accent hover:text-brand-dark transition font-medium"
                                        >
                                            {markdownPreview ? '✏️ Edit' : '👁 Preview'}
                                        </button>
                                    </div>
                                    {markdownPreview ? (
                                        <div className="w-full p-5 sm:p-6 border border-gray-200 rounded-xl bg-white min-h-45 overflow-x-auto">
                                            <MarkdownRenderer
                                                content={form.paragraph}
                                                imageAltFallback={form.coverImageAlt || form.title || "Blog illustration"}
                                            />
                                        </div>
                                    ) : (
                                        <textarea
                                            rows={9}
                                            value={form.paragraph}
                                            onChange={e => setForm(f => ({ ...f, paragraph: e.target.value }))}
                                            placeholder={"# Heading\n\nWrite your **markdown** content here...\n\n- List item 1\n- List item 2"}
                                            className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/50 outline-none resize-none font-mono text-sm"
                                        />
                                    )}
                                    <p className="text-gray-400 text-xs mt-1.5">Supports full GitHub-Flavored Markdown: headings, bold, italic, lists, blockquotes, tables, links, code blocks</p>
                                </div>

                                {/* Social URLs */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-3">Social URLs <span className="text-gray-400 font-normal">(optional)</span></label>
                                    <div className="flex flex-col gap-3">
                                        <div className="flex items-center gap-3">
                                            <FaInstagram className="text-pink-500 text-xl shrink-0" />
                                            <input
                                                type="text"
                                                inputMode="url"
                                                value={form.instagram}
                                                onChange={e => setForm(f => ({ ...f, instagram: e.target.value }))}
                                                placeholder="Instagram URL (e.g. https://instagram.com/...)"
                                                className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-200 outline-none text-sm"
                                            />
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <FaLinkedin className="text-blue-600 text-xl shrink-0" />
                                            <input
                                                type="text"
                                                inputMode="url"
                                                value={form.linkedin}
                                                onChange={e => setForm(f => ({ ...f, linkedin: e.target.value }))}
                                                placeholder="LinkedIn URL (e.g. https://linkedin.com/...)"
                                                className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-200 outline-none text-sm"
                                            />
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <FaTwitter className="text-sky-500 text-xl shrink-0" />
                                            <input
                                                type="text"
                                                inputMode="url"
                                                value={form.twitter}
                                                onChange={e => setForm(f => ({ ...f, twitter: e.target.value }))}
                                                placeholder="Twitter / X URL (e.g. https://x.com/...)"
                                                className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-sky-200 outline-none text-sm"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Gallery Images */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Images <span className="text-gray-400 font-normal">(multiple)</span></label>

                                    {existingImages.length > 0 && (
                                        <div className="mb-3">
                                            <p className="text-xs text-gray-400 mb-2">Existing (click × to remove)</p>
                                            <div className="flex flex-wrap gap-2">
                                                {existingImages.map((url, i) => (
                                                    <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden group">
                                                        <NextImage src={url} alt={`Gallery image thumbnail ${i + 1}`} fill className="object-cover" />
                                                        <button
                                                            type="button"
                                                            onClick={() => setExistingImages(p => p.filter((_, idx) => idx !== i))}
                                                            className="absolute top-1 right-1 bg-black/60 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                                                        >×</button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {galleryPreviews.length > 0 && (
                                        <div className="mb-3 flex flex-wrap gap-2">
                                            {galleryPreviews.map((url, i) => (
                                                <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden group">
                                                    <NextImage src={url} alt={`Upload preview thumbnail ${i + 1}`} fill className="object-cover" />
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setGalleryFiles(p => p.filter((_, idx) => idx !== i));
                                                            setGalleryPreviews(p => p.filter((_, idx) => idx !== i));
                                                        }}
                                                        className="absolute top-1 right-1 bg-black/60 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                                                    >×</button>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <button
                                        type="button"
                                        onClick={() => galleryInputRef.current?.click()}
                                        className="w-full py-3 border-2 border-dashed border-gray-200 hover:border-brand-accent/50 rounded-xl text-gray-400 hover:text-brand-dark transition text-sm font-medium"
                                    >
                                        + Add Images
                                    </button>
                                    <input ref={galleryInputRef} type="file" accept="image/*" multiple onChange={handleGalleryChange} className="hidden" />
                                </div>

                                {/* SEO & Search Settings */}
                                <div className="border border-gray-200 rounded-2xl p-6 bg-gray-50/60 flex flex-col gap-5">
                                    <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                                        <div>
                                            <h3 className="text-base font-bold text-brand-darkest">SEO &amp; Search Settings</h3>
                                            <p className="text-xs text-gray-400 mt-0.5">Optional overrides — defaults to post title, description &amp; tag if left blank.</p>
                                        </div>
                                        <label className="flex items-center gap-2 text-xs font-medium text-gray-600 cursor-pointer select-none">
                                            <input
                                                type="checkbox"
                                                checked={form.noIndex}
                                                onChange={e => setForm(f => ({ ...f, noIndex: e.target.checked }))}
                                                className="rounded border-gray-300 text-brand-accent focus:ring-brand-accent"
                                            />
                                            Hide from Google (noindex)
                                        </label>
                                    </div>

                                    {/* Meta Title */}
                                    <div>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <label className="text-sm font-bold text-gray-700">SEO Meta Title</label>
                                            <span className={`text-xs font-medium ${form.seoTitle.length > 60 ? 'text-amber-600' : 'text-gray-400'}`}>
                                                {form.seoTitle.length} / 60 recommended
                                            </span>
                                        </div>
                                        <input
                                            value={form.seoTitle}
                                            onChange={e => setForm(f => ({ ...f, seoTitle: e.target.value }))}
                                            placeholder={form.title ? `${form.title.slice(0, 48)} | TARK AI` : 'Custom title for Google search results'}
                                            className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-brand-accent/50 outline-none text-sm"
                                        />
                                    </div>

                                    {/* Meta Description */}
                                    <div>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <label className="text-sm font-bold text-gray-700">SEO Meta Description</label>
                                            <span className={`text-xs font-medium ${form.seoDescription.length > 160 ? 'text-amber-600' : 'text-gray-400'}`}>
                                                {form.seoDescription.length} / 160 recommended
                                            </span>
                                        </div>
                                        <textarea
                                            rows={2}
                                            value={form.seoDescription}
                                            onChange={e => setForm(f => ({ ...f, seoDescription: e.target.value }))}
                                            placeholder={form.description || 'Compelling summary for Google search snippet (120–160 characters)'}
                                            className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-brand-accent/50 outline-none resize-none text-sm"
                                        />
                                    </div>

                                    {/* SEO Keywords / Tags */}
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                            SEO Keywords / Tags <span className="text-gray-400 font-normal">(comma-separated)</span>
                                        </label>
                                        <input
                                            value={form.seoKeywords}
                                            onChange={e => setForm(f => ({ ...f, seoKeywords: e.target.value }))}
                                            placeholder="e.g. AI engineer roadmap, AI career India, machine learning 2027"
                                            className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-brand-accent/50 outline-none text-sm"
                                        />
                                        {form.seoKeywords.trim() && (
                                            <div className="flex flex-wrap gap-1.5 mt-2">
                                                {form.seoKeywords.split(',').map(k => k.trim()).filter(Boolean).map((kw, idx) => (
                                                    <span key={idx} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-accent/10 text-brand-dark border border-brand-accent/20">
                                                        {kw}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Cover Image Alt & Canonical URL */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Cover Image Alt Text</label>
                                            <input
                                                value={form.coverImageAlt}
                                                onChange={e => setForm(f => ({ ...f, coverImageAlt: e.target.value }))}
                                                placeholder={form.title || 'Descriptive alt text for cover image'}
                                                className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-brand-accent/50 outline-none text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Canonical URL <span className="text-gray-400 font-normal">(optional)</span></label>
                                            <input
                                                type="text"
                                                inputMode="url"
                                                value={form.canonicalUrl}
                                                onChange={e => setForm(f => ({ ...f, canonicalUrl: e.target.value }))}
                                                placeholder={`https://tarkaiedtech.com/blog/${toSlug(form.slug || form.title) || 'your-slug'}`}
                                                className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-brand-accent/50 outline-none text-sm font-mono"
                                            />
                                        </div>
                                    </div>

                                    {/* Live Google SERP Preview */}
                                    <div className="bg-white border border-gray-200 rounded-xl p-4">
                                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Google Search Preview</p>
                                        <p className="text-xs text-[#202124] truncate font-mono">
                                            {form.canonicalUrl.trim() || `https://tarkaiedtech.com/blog/${toSlug(form.slug || form.title) || 'your-post-slug'}`}
                                        </p>
                                        <p className="text-[#1a0dab] text-base font-medium leading-snug truncate mt-0.5">
                                            {form.seoTitle.trim() || (form.title ? `${form.title} | TARK AI` : 'Your Blog Post Title | TARK AI')}
                                        </p>
                                        <p className="text-xs text-[#4d5156] line-clamp-2 mt-1">
                                            {form.seoDescription.trim() || form.description.trim() || 'Your blog meta description will appear here in Google search results.'}
                                        </p>
                                    </div>
                                </div>

                                {/* Submit */}
                                <div className="flex justify-end gap-4 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => { resetForm(); setActiveTab('manager'); }}
                                        className="px-6 py-3 font-bold text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="px-8 py-3 bg-brand-accent text-white font-bold rounded-xl shadow-lg hover:bg-brand-dark transition-all hover:scale-105 disabled:opacity-50"
                                    >
                                        {submitting ? 'Saving...' : (editingId !== null ? 'Save Changes' : 'Publish Post')}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

// ─── Admin Blog Card ─────────────────────────────────────────────────────────
function AdminBlogCard({ blog, onEdit, onDelete }: { blog: BlogPost, onEdit: (b: BlogPost) => void, onDelete: (id: number) => void }) {
    const imgSrc = blog.coverImage || blog.image || '/Logo.png';
    const displayTag = blog.tag || blog.category || '';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="group w-full"
        >
            <div className="bg-white/60 backdrop-blur-md rounded-xl border border-white/60 shadow-sm overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 group-hover:border-brand-accent/30 flex flex-col relative h-full">

                {/* Image */}
                <div className="relative h-52 overflow-hidden shrink-0">
                    <NextImage src={imgSrc} alt={blog.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" unoptimized />

                    {/* Tag on image top-right */}
                    {displayTag && (
                        <div className="absolute top-3 right-3 z-10">
                            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-brand-accent shadow-md">
                                {displayTag}
                            </span>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col gap-2 flex-1">
                    {/* Date between image and title */}
                    <span className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
                        <FaCalendarAlt className="text-brand-accent" size={10} />
                        {blog.date}
                    </span>
                    <div className="border-t border-gray-100" />
                    <h3 className="text-lg font-bold text-brand-darkest leading-snug group-hover:text-brand-accent transition-colors">
                        {blog.title}
                    </h3>

                    {/* Socials & Info */}
                    <div className="flex gap-2 items-center mb-1">
                        {blog.instagram && <FaInstagram className="text-pink-500 text-sm" />}
                        {blog.linkedin && <FaLinkedin className="text-blue-600 text-sm" />}
                        {blog.twitter && <FaTwitter className="text-sky-500 text-sm" />}
                        {blog.images?.length > 0 && (
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{blog.images.length} Gallery Item{blog.images.length > 1 ? 's' : ''}</span>
                        )}
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed grow line-clamp-3">
                        {blog.description}
                    </p>

                    <div className="mt-auto pt-3 border-t border-gray-100 flex items-center gap-2">
                        <button
                            onClick={() => onEdit(blog)}
                            className="flex-1 py-2 bg-brand-lightest text-brand-dark text-sm font-bold rounded-lg hover:bg-brand-dark hover:text-white transition-colors flex items-center justify-center gap-2"
                        >
                            <FaEdit size={12} /> Edit
                        </button>
                        <button
                            onClick={() => onDelete(blog.id)}
                            className="flex-1 py-2 bg-red-50 text-red-500 text-sm font-bold rounded-lg hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center gap-2"
                        >
                            <FaTrash size={12} /> Delete
                        </button>
                    </div>
                </div>

                {/* Glow */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-accent opacity-10 blur-3xl rounded-full group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
            </div>
        </motion.div>
    );
}
