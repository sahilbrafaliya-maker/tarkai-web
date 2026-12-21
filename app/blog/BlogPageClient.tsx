"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { FaCalendarAlt } from "@react-icons/all-files/fa/FaCalendarAlt";

interface BlogPost {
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
}

interface BlogPageClientProps {
    initialBlogs: BlogPost[];
}

const BLOG_CARD_THEMES = [
    { bg: 'bg-[#EBF7F8] hover:bg-[#DFF2F3]', accentText: 'text-[#20A6A8]' },
    { bg: 'bg-[#F2EEFE] hover:bg-[#EAE3FD]', accentText: 'text-[#7C3AED]' },
    { bg: 'bg-[#FFF4E6] hover:bg-[#FFEBD1]', accentText: 'text-[#D97706]' },
    { bg: 'bg-[#EAF9F0] hover:bg-[#DCF4E6]', accentText: 'text-[#059669]' },
    { bg: 'bg-[#FDF2F8] hover:bg-[#FCE7F3]', accentText: 'text-[#DB2777]' },
    { bg: 'bg-[#EFF6FF] hover:bg-[#DBEAFE]', accentText: 'text-[#2563EB]' },
];

export default function BlogPageClient({ initialBlogs }: BlogPageClientProps) {
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogs);
    const [isLoading, setIsLoading] = useState(initialBlogs.length === 0);
    const [visibleCount, setVisibleCount] = useState(4);

    useEffect(() => {
        if (initialBlogs.length > 0) return;
        let active = true;
        fetch('/api/blogs')
            .then((res) => (res.ok ? res.json() : []))
            .then((data) => {
                if (!active) return;
                const list = Array.isArray(data) ? data : data?.blogs || [];
                const sorted = [...list].sort(
                    (a: BlogPost, b: BlogPost) => new Date(b.date).getTime() - new Date(a.date).getTime()
                );
                setBlogPosts(sorted);
            })
            .catch(() => {})
            .finally(() => {
                if (active) setIsLoading(false);
            });
        return () => {
            active = false;
        };
    }, [initialBlogs.length]);

    return (
        <div className="bg-[#FFFFFF] min-h-screen pb-16 relative overflow-x-clip">
            {/* Editorial Left/Right Magazine Header for /blog */}
            <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-8 sm:pb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8">
                        <motion.h1
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                            className="text-4xl sm:text-[46px] md:text-[54px] lg:text-[58px] font-bold leading-[1.06] tracking-[-0.03em] text-[#071518] text-left"
                        >
                            Insights &amp; <br />
                            <span
                                className="font-normal text-[#071518]"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                AI Perspectives.
                            </span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                            className="text-[14.5px] sm:text-[16px] font-normal leading-[1.6] text-slate-500 max-w-md md:text-right"
                        >
                            Deep dives into Artificial Intelligence, Data Science, Climate Analytics, and career-building insights from our IIIT Lucknow mentors.
                        </motion.p>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
                {/* Articles List (1 Horizontal Rectangle Card per Row) */}
                {isLoading ? (
                    <div className="flex flex-col gap-6 w-full">
                        {[0, 1, 2].map((i) => (
                            <div key={i} className="bg-[#F5F5F7] rounded-4xl p-5 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center animate-pulse">
                                <div className="lg:col-span-5 h-56 sm:h-64 rounded-3xl bg-white/80" />
                                <div className="lg:col-span-7 space-y-3">
                                    <div className="h-5 w-28 bg-white rounded-full" />
                                    <div className="h-7 w-4/5 bg-slate-200 rounded-full" />
                                    <div className="h-4 w-full bg-slate-200/80 rounded-full" />
                                    <div className="h-4 w-2/3 bg-slate-200/80 rounded-full" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : blogPosts.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="bg-[#F5F5F7] rounded-4xl p-10 max-w-2xl mx-auto">
                            <h3 className="text-[22px] sm:text-[24px] font-bold text-[#071518] mb-2">No Articles Yet</h3>
                            <p className="text-[15px] text-slate-500">Stay tuned! Insightful articles are coming soon.</p>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col w-full">
                        <div className="mb-8 w-full">
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#071518] tracking-tight">
                                Latest{" "}
                                <span
                                    className="font-normal text-[#071518]"
                                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                                >
                                    Articles.
                                </span>
                            </h2>
                        </div>

                        <div className="flex flex-col gap-6 w-full">
                            {blogPosts.slice(0, visibleCount).map((post, index) => (
                                <BlogCard key={post.id} post={post} index={index} />
                            ))}
                        </div>

                        {visibleCount < blogPosts.length && (
                            <div className="mt-10 flex justify-center">
                                <button
                                    type="button"
                                    onClick={() => setVisibleCount((prev) => prev + 4)}
                                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#071518] hover:bg-[#20A6A8] text-white text-sm sm:text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer shadow-sm"
                                >
                                    <span>View More Articles</span>
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
    const imageUrl = post.coverImage || post.image || '/Logo.png';
    const displayCategory = post.tag || post.category || 'Insights';
    const theme = BLOG_CARD_THEMES[index % BLOG_CARD_THEMES.length];
    const isReversed = index % 2 === 1;

    return (
        <div className="block w-full">
            <div className={`${theme.bg} rounded-4xl p-5 sm:p-7 lg:p-8 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center lg:min-h-96`}>
                {/* Cover Image */}
                <div className={`lg:col-span-6 flex items-center justify-center order-1 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="rounded-3xl overflow-hidden max-w-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={imageUrl}
                            alt={post.title || "TARK AI Blog Article"}
                            className="block max-h-64 sm:max-h-76 lg:max-h-84 w-auto max-w-full h-auto rounded-3xl"
                            draggable={false}
                        />
                    </div>
                </div>

                {/* Content */}
                <div className={`lg:col-span-6 flex flex-col justify-between gap-4 text-left order-2 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div>
                        <div className="flex flex-wrap items-center gap-3 mb-3.5">
                            <span className={`inline-block px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${theme.accentText} bg-white shadow-2xs`}>
                                {displayCategory}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                                <FaCalendarAlt className={theme.accentText} size={11} />
                                {post.date}
                            </span>
                        </div>

                        <h3 className="text-2xl sm:text-[28px] lg:text-[34px] font-bold text-[#071518] leading-[1.16] tracking-tight mb-3.5">
                            {post.title}
                        </h3>

                        <p className="text-[14px] sm:text-[15.5px] font-normal leading-[1.65] text-slate-600 line-clamp-3">
                            {post.description}
                        </p>
                    </div>

                    <div className="pt-2">
                        <Link
                            href={`/blog/${post.slug || post.id}`}
                            prefetch={false}
                            className="group/btn inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#071518] hover:bg-[#20A6A8] text-white text-xs sm:text-[13.5px] font-semibold transition-colors duration-300"
                        >
                            <span>Read Article</span>
                            <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
