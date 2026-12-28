"use client";

import { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import MarkdownRenderer from '@/app/components/MarkdownRenderer';
import { motion, AnimatePresence } from 'motion/react';
import { FaArrowLeft } from "@react-icons/all-files/fa/FaArrowLeft";
import { FaArrowRight } from "@react-icons/all-files/fa/FaArrowRight";
import { FaInstagram } from "@react-icons/all-files/fa/FaInstagram";
import { FaLinkedin } from "@react-icons/all-files/fa/FaLinkedin";
import { FaTwitter } from "@react-icons/all-files/fa/FaTwitter";
import { FaTimes } from "@react-icons/all-files/fa/FaTimes";
import { getBlogRelatedPrograms } from '@/data/programSeo';

interface Blog {
    _id: string;
    id: number;
    slug: string;
    title: string;
    description: string;
    date: string;
    tag: string;
    coverImage: string;
    paragraph: string;
    instagram: string;
    linkedin: string;
    twitter: string;
    images: string[];
    image?: string;
    category?: string;
    color?: string;
}

interface BlogDetailClientProps {
    blog: Blog;
    otherPosts: Blog[];
}

function formatDate(dateStr: string) {
    try {
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return dateStr;
        return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
        return dateStr;
    }
}

export default function BlogDetailClient({ blog, otherPosts }: BlogDetailClientProps) {
    const [lightboxImg, setLightboxImg] = useState<string | null>(null);
    const [slideIndex, setSlideIndex] = useState(0);

    const displayTag = blog.tag || blog.category || '';
    const wordCount = (blog.paragraph || '').trim().split(/\s+/).filter(Boolean).length;
    const readMinutes = Math.max(2, Math.ceil(wordCount / 200));
    const totalSlides = blog.images?.length ?? 0;
    const prevSlide = useCallback(() => setSlideIndex(i => (i - 1 + totalSlides) % totalSlides), [totalSlides]);
    const nextSlide = useCallback(() => setSlideIndex(i => (i + 1) % totalSlides), [totalSlides]);

    const socialLinks = [
        { key: 'instagram', url: blog.instagram, label: 'Instagram', icon: <FaInstagram />, style: 'hover:bg-pink-50 hover:border-pink-300 hover:text-pink-600 text-gray-500' },
        { key: 'linkedin', url: blog.linkedin, label: 'LinkedIn', icon: <FaLinkedin />, style: 'hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 text-gray-500' },
        { key: 'twitter', url: blog.twitter, label: 'Twitter / X', icon: <FaTwitter />, style: 'hover:bg-sky-50 hover:border-sky-300 hover:text-sky-600 text-gray-500' },
    ].filter(s => s.url && s.url.trim() !== '');

    const relatedPrograms = getBlogRelatedPrograms(blog.slug || '');

    return (
        <div className="min-h-screen bg-white relative overflow-hidden">

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        role="dialog" aria-modal="true" aria-label="Image lightbox" className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setLightboxImg(null)}
                    >
                        <button
                            className="absolute top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full text-white flex items-center justify-center transition"
                            onClick={() => setLightboxImg(null)}
                        >
                            <FaTimes />
                        </button>
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="relative max-w-5xl max-h-[88vh] w-full"
                            onClick={e => e.stopPropagation()}
                        >
                            <Image
                                src={lightboxImg}
                                alt={blog.title ? `${blog.title} - Enlarged View` : "Enlarged Blog Image"}
                                width={1400}
                                height={900}
                                className="object-contain rounded-2xl max-h-[85vh] w-auto mx-auto shadow-2xl"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 pb-20 relative z-10">

                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-slate-500 mb-5 flex-wrap">
                    <Link href="/" className="hover:text-[#20A6A8] transition-colors">
                        Home
                    </Link>
                    <svg className="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    <Link href="/blog" className="hover:text-[#20A6A8] transition-colors">
                        Blog
                    </Link>
                    {displayTag && (
                        <>
                            <svg className="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                            <span className="text-slate-700 font-medium">{displayTag}</span>
                        </>
                    )}
                </nav>

                {/* Category Pills */}
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-[11px] font-bold uppercase tracking-wider">
                        Blogs
                    </span>
                    {displayTag && (
                        <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-[11px] font-bold uppercase tracking-wider">
                            {displayTag}
                        </span>
                    )}
                </div>

                {/* Editorial Headline */}
                <h1 className="text-[30px] sm:text-[40px] md:text-[46px] font-bold text-[#071518] leading-[1.12] tracking-[-0.03em] mb-4">
                    {blog.title}
                </h1>

                {/* Subtitle */}
                {blog.description && (
                    <p className="text-slate-500 text-[16px] sm:text-[18px] font-normal leading-[1.6] mb-6 max-w-4xl">
                        {blog.description}
                    </p>
                )}

                {/* Author, Date & Reading Time Meta Row */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-slate-500 pb-8 mb-8 border-b border-slate-200/80">
                    <span className="inline-flex items-center gap-2 text-[#071518] font-semibold">
                        <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        TarkAI Editorial
                        <span className="font-normal text-slate-400">&middot; IIIT Lucknow Alumni Team</span>
                    </span>
                    {blog.date && (
                        <span>{formatDate(blog.date)}</span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {readMinutes} min read
                    </span>
                </div>

                {/* Cover Image / Slider */}
                {blog.images && blog.images.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-10"
                    >
                        <div className="relative rounded-sm overflow-hidden border border-slate-200/80 bg-white w-fit max-w-full mx-auto">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={slideIndex}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="flex justify-center"
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={blog.images[slideIndex]}
                                        alt={`${blog.title} - Image ${slideIndex + 1}`}
                                        className="block max-w-full max-h-[520px] w-auto h-auto rounded-sm cursor-zoom-in"
                                        draggable={false}
                                        onClick={() => setLightboxImg(blog.images[slideIndex])}
                                    />
                                </motion.div>
                            </AnimatePresence>

                            {blog.images.length > 1 && (
                                <>
                                    <button onClick={prevSlide} className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white/90 hover:bg-white rounded-full shadow flex items-center justify-center text-[#071518] transition hover:scale-105 cursor-pointer" aria-label="Previous image">
                                        <FaArrowLeft size={13} />
                                    </button>
                                    <button onClick={nextSlide} className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white/90 hover:bg-white rounded-full shadow flex items-center justify-center text-[#071518] transition hover:scale-105 cursor-pointer" aria-label="Next image">
                                        <FaArrowRight size={13} />
                                    </button>
                                    <div className="absolute top-4 left-4 z-10">
                                        <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                                            {slideIndex + 1} / {blog.images.length}
                                        </span>
                                    </div>
                                </>
                            )}
                        </div>

                        {blog.images.length > 1 && (
                            <div className="flex justify-center gap-2 mt-4">
                                {blog.images.map((_, i) => (
                                    <button key={i} onClick={() => setSlideIndex(i)}
                                        className={`rounded-full transition-all duration-300 cursor-pointer ${i === slideIndex ? 'w-5 h-2 bg-[#20A6A8]' : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'}`}
                                    />
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}

                {/* Article Body */}
                {blog.paragraph && (
                    <div className="mb-12 w-full">
                        <MarkdownRenderer
                            content={blog.paragraph}
                            imageAltFallback={blog.title || "Blog illustration"}
                        />
                    </div>
                )}

                {/* Social Links */}
                {socialLinks.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="mb-10"
                    >
                        <p className="text-[13px] font-bold text-gray-400 uppercase tracking-[0.12em] mb-4">Follow &amp; Connect</p>
                        <div className="flex flex-wrap gap-2 md:gap-3">
                            {socialLinks.map(social => (
                                <a
                                    key={social.key}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 px-3.5 py-2 md:px-4 md:py-2.5 rounded-xl border border-gray-200 bg-white text-[13px] md:text-[14px] font-semibold shadow-sm transition-all duration-200 ${social.style}`}
                                >
                                    <span className="text-sm md:text-base">{social.icon}</span>
                                    {social.label}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Related Programs & Free Demo CTA (contextual internal links) */}
                <div className="rounded-3xl bg-[#F5F9FA] border border-[#20A6A8]/15 p-6 sm:p-7 mb-10">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#20A6A8] mb-2">
                        Learn This Hands-On in Surat
                    </p>
                    <h2 className="text-lg sm:text-xl font-bold text-[#071518] mb-3">
                        Related TARK AI Programs
                    </h2>
                    <div className="flex flex-wrap gap-2.5">
                        {relatedPrograms.map((prog) => (
                            <Link
                                key={prog.slug}
                                href={`/programs/${prog.slug}`}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#071518] text-[#071518] hover:text-white border border-slate-200 text-xs sm:text-sm font-semibold transition-colors"
                            >
                                <span>{prog.title}</span>
                                <span className="text-[11px] opacity-70">({prog.label})</span>
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071518] hover:bg-[#20A6A8] text-white text-xs sm:text-sm font-semibold transition-colors"
                        >
                            Book Free 3-Day Demo
                        </Link>
                    </div>
                </div>

            </article>

            {/* More Posts */}
            {otherPosts.length > 0 && (
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 relative z-10">
                    <div className="border-t border-neutral-200 pt-12 mb-8 flex items-center justify-between gap-4">
                        <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-neutral-950">
                            More{" "}
                            <span
                                className="font-normal text-[#20A6A8]"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                Posts.
                            </span>
                        </h2>
                        <Link href="/blog" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#071518] hover:text-[#20A6A8] transition-colors">
                            <span>View all</span>
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {otherPosts.map((post, index) => {
                            const imageUrl = post.coverImage || post.image || '/Logo.png';
                            const postTag = post.tag || post.category || 'Insights';
                            return (
                                <motion.div
                                    key={post._id}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.08 }}
                                    className="h-full"
                                >
                                    <div className="h-full rounded-2xl border border-neutral-200 bg-white overflow-hidden flex flex-col justify-between hover:border-neutral-300 transition-colors">
                                        <div>
                                            <div className="aspect-video w-full bg-neutral-50 border-b border-neutral-100 overflow-hidden flex items-center justify-center">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={imageUrl}
                                                    alt={post.title || "TARK AI Related Article"}
                                                    className="w-full h-full object-cover"
                                                    draggable={false}
                                                />
                                            </div>
                                            <div className="p-5">
                                                <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px] text-neutral-500">
                                                    <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700 font-bold uppercase tracking-wider">
                                                        {postTag}
                                                    </span>
                                                    {post.date && <span>{formatDate(post.date)}</span>}
                                                </div>
                                                <h3 className="text-[17px] font-bold text-neutral-950 leading-snug line-clamp-2 mb-2">
                                                    {post.title}
                                                </h3>
                                                {post.description && (
                                                    <p className="text-[13.5px] text-neutral-600 leading-relaxed line-clamp-2">
                                                        {post.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="px-5 pb-5 pt-1">
                                            <Link
                                                href={`/blog/${post.slug || post.id}`}
                                                className="group/btn inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#071518] hover:text-[#20A6A8] transition-colors"
                                            >
                                                <span>Read Article</span>
                                                <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>
            )}
        </div>
    );
}
