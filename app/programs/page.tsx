"use client";

import { useState, useEffect } from 'react';
import { useLenis } from 'lenis/react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { programs } from '@/data/programsData';

const CARD_THEMES = [
    { bg: "bg-[#EBF7F8]", accent: "text-[#20A6A8]" },
    { bg: "bg-[#F2EEFE]", accent: "text-[#7C3AED]" },
    { bg: "bg-[#FFF4E6]", accent: "text-[#D97706]" },
    { bg: "bg-[#EAF9F0]", accent: "text-[#059669]" },
    { bg: "bg-[#FDF2F8]", accent: "text-[#DB2777]" },
    { bg: "bg-[#EFF6FF]", accent: "text-[#2563EB]" },
];

type CategoryKey = 'all' | 'career' | 'ai' | 'data' | 'python';

const CATEGORIES: { key: CategoryKey; label: string }[] = [
    { key: 'all', label: 'All Courses' },
    { key: 'career', label: 'Career Programs' },
    { key: 'ai', label: 'AI & GenAI' },
    { key: 'data', label: 'Data & SQL' },
    { key: 'python', label: 'Python & Foundation' },
];

function getProgramCategory(slug: string): CategoryKey {
    if (slug === 'ai-ml-architect-program' || slug === 'data-science-strategic-analytics') return 'career';
    if (slug === 'generative-ai-llms' || slug === 'ai-agents-automation' || slug === 'future-founders-ai-foundation') return 'ai';
    if (slug === 'python-foundation' || slug === 'advanced-python') return 'python';
    return 'data';
}

function getCourseStamp(slug: string): { label: string; src: string } | null {
    if (slug === 'ai-ml-architect-program' || slug === 'data-science-strategic-analytics') {
        return { label: 'Recommended', src: '/images/stamps/recommended.png' };
    }
    if (slug === 'ai-agents-automation') {
        return { label: 'Demanding', src: '/images/stamps/demanding.png' };
    }
    if (slug === 'green-intelligence-climate-analytics') {
        return { label: 'Advanced', src: '/images/stamps/advanced.png' };
    }
    if (slug === 'future-founders-ai-foundation') {
        return { label: 'Beginner', src: '/images/stamps/beginner.png' };
    }
    return null;
}

function getShortId(slug: string): string {
    return slug
        .replace(/-program$/, '')
        .replace(/-strategic-analytics$/, '')
        .replace(/-climate-analytics$/, '')
        .replace(/-ai-foundation$/, '');
}

export default function ProgramsPage() {
    const lenis = useLenis();

    useEffect(() => {
        if (!lenis) return;
        const t1 = setTimeout(() => lenis.resize(), 100);
        const t2 = setTimeout(() => lenis.resize(), 500);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, [lenis]);

    const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');

    const filteredPrograms = activeCategory === 'all'
        ? programs
        : programs.filter((p) => getProgramCategory(p.slug) === activeCategory);

    const flagshipPrograms = activeCategory === 'all' ? filteredPrograms.slice(0, 2) : [];
    const modularPrograms = activeCategory === 'all' ? filteredPrograms.slice(2) : filteredPrograms;

    return (
        <div className="bg-[#FFFFFF] min-h-screen relative overflow-x-clip pb-16">
            {/* Subtle Top Editorial Hero matching Home Page */}
            <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-6 sm:pb-10 overflow-hidden">
                <div
                    className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(32,166,168,0.08),transparent_60%)]"
                    aria-hidden="true"
                />

                {/* Subtle 3D Glass Accent Graphics in Open Side Margins */}
                <div className="hidden xl:block absolute top-24 left-12 w-24 h-24 pointer-events-none select-none opacity-80 -rotate-12" aria-hidden="true">
                    <Image
                        src="/images/accents/accent-spark-prism.png"
                        alt=""
                        fill
                        sizes="96px"
                        className="object-contain drop-shadow-[0_14px_24px_rgba(32,166,168,0.14)]"
                        unoptimized
                    />
                </div>
                <div className="hidden xl:block absolute top-24 right-12 w-28 h-28 pointer-events-none select-none opacity-85 rotate-6" aria-hidden="true">
                    <Image
                        src="/images/accents/accent-neural-orb.png"
                        alt=""
                        fill
                        sizes="112px"
                        className="object-contain drop-shadow-[0_16px_28px_rgba(32,166,168,0.16)]"
                        unoptimized
                    />
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        className="text-4xl sm:text-[46px] md:text-[54px] lg:text-[60px] font-bold leading-[1.06] tracking-[-0.03em] text-[#071518] mb-4"
                    >
                        AI Education Programs <br />
                        <span
                            className="font-normal text-[#071518]"
                            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                        >
                            for Career Growth.
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[14.5px] sm:text-[17px] font-normal leading-[1.65] text-slate-500 max-w-2xl mx-auto"
                    >
                        Explore all {programs.length} industry-aligned tracks taught by IIIT Lucknow M.Sc. graduates — built for real-world mastery and placement.
                    </motion.p>
                </div>
            </section>

            {/* Main Programs Showcase */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 relative z-20 space-y-14">
                {/* Category Filter Tabs */}
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                    {CATEGORIES.map((cat) => {
                        const count = cat.key === 'all'
                            ? programs.length
                            : programs.filter((p) => getProgramCategory(p.slug) === cat.key).length;
                        const isActive = activeCategory === cat.key;
                        return (
                            <button
                                key={cat.key}
                                type="button"
                                onClick={() => setActiveCategory(cat.key)}
                                className={`px-4.5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                                    isActive
                                        ? 'bg-[#071518] text-white shadow-sm'
                                        : 'bg-[#F5F5F7] text-slate-600 hover:bg-[#EBF7F8] hover:text-[#071518]'
                                }`}
                            >
                                {cat.label} ({count})
                            </button>
                        );
                    })}
                </div>

                {/* Flagship Career Programs (2-Column Showcase when 'All' is active) */}
                {flagshipPrograms.length > 0 && (
                    <div>
                        <div className="mb-8">
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#071518] tracking-tight">
                                Comprehensive{" "}
                                <span
                                    className="font-normal"
                                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                                >
                                    Career Programs.
                                </span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                            {flagshipPrograms.map((program, idx) => {
                                const theme = CARD_THEMES[idx % CARD_THEMES.length];
                                const slantClass = idx % 2 === 0 ? 'lg:-rotate-[1.2deg]' : 'lg:rotate-[1.2deg]';
                                const stamp = getCourseStamp(program.slug);
                                return (
                                    <Link
                                        key={program.slug}
                                        href={`/programs/${program.slug}`}
                                        id={program.slug}
                                        data-anchor={getShortId(program.slug)}
                                        className={`group relative ${theme.bg} rounded-4xl p-5 sm:p-6 transition-all duration-500 ${slantClass} hover:rotate-0 hover:-translate-y-1 hover:shadow-ios-lg flex flex-col justify-between scroll-mt-24 cursor-pointer`}
                                    >
                                        {stamp && (
                                            <div className="absolute -top-4 -right-4 z-20 w-24 h-24 rounded-full bg-white p-1 shadow-md pointer-events-none select-none">
                                                <div className="relative w-full h-full">
                                                    <Image
                                                        src={stamp.src}
                                                        alt={stamp.label}
                                                        fill
                                                        sizes="96px"
                                                        className="object-contain"
                                                        draggable={false}
                                                        unoptimized
                                                    />
                                                </div>
                                            </div>
                                        )}
                                        <div>
                                            {/* Large Cover Image */}
                                            <div className="relative w-full aspect-16/10 bg-white rounded-3xl overflow-hidden">
                                                {typeof (program as any).image === 'string' && (
                                                    <Image
                                                        src={(program as any).image}
                                                        alt={program.title}
                                                        fill
                                                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                                        draggable={false}
                                                        sizes="(max-width: 1024px) 100vw, 48vw"
                                                    />
                                                )}
                                                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />

                                                {/* Duration Pill (top-left if stamp present, top-right otherwise) */}
                                                <div className={`absolute top-3.5 ${stamp ? 'left-3.5' : 'right-3.5'} z-10`}>
                                                    <div className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#071518] shadow-sm flex items-center gap-1.5">
                                                        <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Duration:</span>
                                                        <span className={`text-xs sm:text-sm font-bold ${theme.accent}`}>{program.duration}</span>
                                                    </div>
                                                </div>

                                                {/* Bottom Subtitle on Image */}
                                                <div className="absolute bottom-3.5 left-4 right-4 z-10">
                                                    <p className="text-xs sm:text-sm font-semibold text-white/95 drop-shadow-md line-clamp-1">
                                                        {program.subtitle}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Text Content */}
                                            <div className="px-1 pt-5">
                                                <h3 className="text-2xl sm:text-[26px] font-bold text-[#071518] leading-snug tracking-tight mb-3">
                                                    {program.title}
                                                </h3>

                                                <div className="space-y-2.5 my-3">
                                                    {program.description.slice(0, 3).map((desc, dIdx) => (
                                                        <div key={dIdx} className="flex items-start gap-2.5 text-slate-600 text-[13.5px] sm:text-[14.5px] leading-relaxed">
                                                            <div className="mt-1 w-4.5 h-4.5 rounded-full bg-[#20A6A8]/15 flex items-center justify-center shrink-0 text-[#20A6A8]">
                                                                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            </div>
                                                            <span className="font-medium text-slate-700">{desc}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* All Specialized & Modular Courses (3-Column Slanted Grid) */}
                {modularPrograms.length > 0 && (
                    <div>
                        <div className="mb-8">
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#071518] tracking-tight">
                                {activeCategory === 'all' ? 'Specialized & ' : ''}
                                <span
                                    className="font-normal"
                                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                                >
                                    {activeCategory === 'all'
                                        ? 'Modular Tracks.'
                                        : CATEGORIES.find((c) => c.key === activeCategory)?.label}
                                </span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
                            {modularPrograms.map((program, idx) => {
                                const theme = CARD_THEMES[(idx + 2) % CARD_THEMES.length];
                                const slantClass = idx % 2 === 0 ? 'lg:-rotate-[1.2deg]' : 'lg:rotate-[1.2deg]';
                                const stamp = getCourseStamp(program.slug);

                                return (
                                    <Link
                                        key={program.slug}
                                        href={`/programs/${program.slug}`}
                                        id={program.slug}
                                        data-anchor={getShortId(program.slug)}
                                        className={`group relative ${theme.bg} rounded-4xl p-4 sm:p-5 transition-all duration-500 ${slantClass} hover:rotate-0 hover:-translate-y-1 hover:shadow-ios-lg flex flex-col justify-between scroll-mt-24 cursor-pointer`}
                                    >
                                        {stamp && (
                                            <div className="absolute -top-4 -right-4 z-20 w-24 h-24 rounded-full bg-white p-1 shadow-md pointer-events-none select-none">
                                                <div className="relative w-full h-full">
                                                    <Image
                                                        src={stamp.src}
                                                        alt={stamp.label}
                                                        fill
                                                        sizes="96px"
                                                        className="object-contain"
                                                        draggable={false}
                                                        unoptimized
                                                    />
                                                </div>
                                            </div>
                                        )}
                                        <div>
                                            {/* Cover Image */}
                                            <div className="relative w-full aspect-16/10 bg-white rounded-3xl overflow-hidden mb-4">
                                                {typeof (program as any).image === 'string' && (
                                                    <Image
                                                        src={(program as any).image}
                                                        alt={program.title}
                                                        fill
                                                        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                                        draggable={false}
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                    />
                                                )}
                                                <div className={`absolute top-3 ${stamp ? 'left-3' : 'right-3'} z-10`}>
                                                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#071518] shadow-2xs">
                                                        {program.duration}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Meta Tags */}
                                            <div className="px-1">
                                                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                                                    <span className={`px-2.5 py-0.5 rounded-full bg-white text-[11px] font-bold ${theme.accent}`}>
                                                        {program.roadmap?.length ? `${program.roadmap.length} Modules` : 'Specialized Track'}
                                                    </span>
                                                </div>

                                                <h3 className="text-lg sm:text-[20px] font-bold text-[#071518] leading-snug">
                                                    {program.title}
                                                </h3>

                                                <p className={`text-[12.5px] sm:text-[13px] ${theme.accent} font-semibold leading-snug mt-1 mb-2`}>
                                                    {program.subtitle}
                                                </p>

                                                {program.description && program.description[0] && (
                                                    <p className="text-[13px] text-slate-600 line-clamp-3 leading-relaxed font-normal">
                                                        {program.description[0]}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}
