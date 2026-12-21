"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { FaCalendarAlt } from "@react-icons/all-files/fa/FaCalendarAlt";
import { FaChevronLeft } from "@react-icons/all-files/fa/FaChevronLeft";
import { FaChevronRight } from "@react-icons/all-files/fa/FaChevronRight";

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

const BLOG_CARD_THEMES = [
    { bg: "bg-[#EBF7F8]", accentText: "text-[#20A6A8]" },
    { bg: "bg-[#F2EEFE]", accentText: "text-[#7C3AED]" },
    { bg: "bg-[#FFF5EC]", accentText: "text-[#D97706]" },
    { bg: "bg-[#ECFDF5]", accentText: "text-[#059669]" },
];

interface HomeBlogSectionProps {
    latestBlogs?: BlogPost[];
}

export default function HomeBlogSection({ latestBlogs }: HomeBlogSectionProps) {
    const [fetchedBlogs, setFetchedBlogs] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(!latestBlogs || latestBlogs.length === 0);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(1);

    useEffect(() => {
        if (!latestBlogs || latestBlogs.length === 0) {
            fetch("/api/blogs")
                .then((res) => res.json())
                .then((data) => {
                    const sorted = Array.isArray(data)
                        ? data
                              .sort((a: BlogPost, b: BlogPost) => new Date(b.date).getTime() - new Date(a.date).getTime())
                              .slice(0, 6)
                        : [];
                    setFetchedBlogs(sorted);
                    setLoading(false);
                })
                .catch((err) => {
                    console.error(err);
                    setLoading(false);
                });
        }
    }, [latestBlogs]);

    const displayBlogs = latestBlogs && latestBlogs.length > 0 ? latestBlogs : fetchedBlogs;

    if (!loading && displayBlogs.length === 0) return null;

    const total = displayBlogs.length;
    const safeIndex = total > 0 ? currentIndex % total : 0;
    const post = displayBlogs[safeIndex];

    const handlePrev = () => {
        if (total <= 1) return;
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + total) % total);
    };

    const handleNext = () => {
        if (total <= 1) return;
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % total);
    };

    if (loading || !post) {
        return (
            <section className="py-10 sm:py-12 lg:py-14 bg-[#F8FCFC]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="h-80 rounded-4xl bg-white/80 animate-pulse border border-[#20A6A8]/15" />
                </div>
            </section>
        );
    }

    const imageUrl = post.coverImage || post.image || "/Logo.png";
    const displayCategory = post.tag || post.category || "Insights";
    const theme = BLOG_CARD_THEMES[safeIndex % BLOG_CARD_THEMES.length];

    return (
        <section id="blog" className="py-10 sm:py-12 lg:py-14 bg-[#F8FCFC] relative overflow-hidden">
            {/* Subtle Ambient Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#9FEFFF]/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#20A6A8]/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Subtle 3D Glass Accent Graphic in Open Side Margin */}
            <div className="hidden lg:block absolute top-12 left-8 xl:left-16 w-28 h-20 pointer-events-none select-none opacity-80 -rotate-6 z-0" aria-hidden="true">
                <Image
                    src="/images/accents/accent-chat-bubble.png"
                    alt=""
                    fill
                    sizes="112px"
                    className="object-contain drop-shadow-[0_14px_24px_rgba(32,166,168,0.14)]"
                    unoptimized
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Editorial Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 gsap-fade-up">
                    <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518] mb-3.5">
                        Discover Latest <br />
                        <span
                            className="font-normal text-[#071518]"
                            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                        >
                            Insights &amp; News.
                        </span>
                    </h2>
                    <p className="text-[13px] sm:text-[14.5px] font-normal leading-[1.6] text-slate-500 max-w-lg mx-auto">
                        Stay up-to-date with the latest AI trends, technical tutorials, and career insights from our mentors.
                    </p>
                </div>

                {/* Single Rectangle iOS Blog Card */}
                <div className="relative">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={post.slug || post.id}
                            initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="block w-full">
                                <div className={`${theme.bg} rounded-4xl p-5 sm:p-7 lg:p-8 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center lg:min-h-96`}>
                                    {/* Left: Full Uncropped Image */}
                                    <div className="lg:col-span-6 flex items-center justify-center">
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

                                    {/* Right: Content */}
                                    <div className="lg:col-span-6 flex flex-col justify-between gap-4 text-left">
                                        <div>
                                            {/* Category Pill + Date */}
                                            <div className="flex flex-wrap items-center gap-3 mb-3.5">
                                                <span className={`inline-block px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${theme.accentText} bg-white shadow-2xs`}>
                                                    {displayCategory}
                                                </span>
                                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                                                    <FaCalendarAlt className={theme.accentText} size={11} />
                                                    {post.date}
                                                </span>
                                            </div>

                                            {/* Title */}
                                            <h3 className="text-2xl sm:text-[28px] lg:text-[34px] font-bold text-[#071518] leading-[1.16] tracking-tight mb-3.5">
                                                {post.title}
                                            </h3>

                                            {/* Excerpt */}
                                            <p className="text-[14px] sm:text-[15.5px] font-normal leading-[1.65] text-slate-600 line-clamp-3">
                                                {post.description}
                                            </p>
                                        </div>

                                        {/* Card Footer Action */}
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
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Under-Card Apple-Style Circular < > Controls (Right Aligned) */}
                <div className="mt-5 flex items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={handlePrev}
                        disabled={total <= 1}
                        aria-label="Previous blog"
                        className="w-9 h-9 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-600 hover:text-slate-800 flex items-center justify-center transition-colors active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                        <FaChevronLeft className="text-xs -ml-0.5" />
                    </button>

                    <button
                        type="button"
                        onClick={handleNext}
                        disabled={total <= 1}
                        aria-label="Next blog"
                        className="w-9 h-9 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-colors active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                        <FaChevronRight className="text-xs -mr-0.5" />
                    </button>
                </div>
            </div>
        </section>
    );
}
