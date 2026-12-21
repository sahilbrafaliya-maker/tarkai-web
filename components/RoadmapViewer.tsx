"use client";

import { motion } from 'framer-motion';

export interface RoadmapViewerProps {
    roadmap: {
        time: string;
        phase: string;
        desc: string;
        topics: string[];
    }[];
    benefits?: {
        title: string;
        list: string[];
    };
}

function getBenefitIcon(title: string, index: number) {
    const lower = title.toLowerCase();

    // 1. Resume / ATS
    if (lower.includes('resume') || lower.includes('cv') || index === 0) {
        return (
            <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        );
    }

    // 2. Mock Interviews
    if (lower.includes('interview') || index === 1) {
        return (
            <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
        );
    }

    // 3. Mentorship
    if (lower.includes('mentor') || lower.includes('guidance') || index === 2) {
        return (
            <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
        );
    }

    // 4. Portfolio Building
    if (lower.includes('portfolio') || lower.includes('project') || index === 3) {
        return (
            <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        );
    }

    // 5. LinkedIn Profile Optimization
    if (lower.includes('linkedin') || lower.includes('profile') || index === 4) {
        return (
            <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        );
    }

    // 6. Placement Readiness Support / Career Launch
    return (
        <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
    );
}

export function CompleteJourney({ benefits }: { benefits?: RoadmapViewerProps['benefits'] }) {
    if (!benefits) return null;

    return (
        <section className="py-8 sm:py-12 lg:py-14 bg-white relative overflow-hidden mt-6 sm:mt-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
                    <div className="flex items-center justify-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-3">
                        <div className="w-5 sm:w-8 h-px bg-[#20A6A8]/40"></div>
                        <div className="px-3.5 sm:px-4 py-0.5 sm:py-1 rounded-full bg-[#20A6A8]/10 text-[#20A6A8] border border-[#20A6A8]/20 text-[10.5px] sm:text-[11.5px] font-bold tracking-widest uppercase">
                            The Complete Journey
                        </div>
                        <div className="w-5 sm:w-8 h-px bg-[#20A6A8]/40"></div>
                    </div>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight tracking-tight text-[#0F1C1E] mb-2 sm:mb-3">
                        From Learning to Production
                    </h3>
                    <p className="text-[13px] sm:text-[15px] text-[#4D666D] leading-relaxed max-w-2xl mx-auto">
                        {benefits.title || "Gain hands-on experience across the full AI lifecycle and build systems that solve real-world industry problems."}
                    </p>
                </div>

                {/* Cards Grid - 4 Cards in a single row on desktop */}
                {benefits.list && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5 max-w-7xl mx-auto items-stretch">
                        {benefits.list.map((benefit: string, b: number) => {
                            const colonIndex = benefit.indexOf(':');
                            const hasColon = colonIndex !== -1;
                            const title = hasColon ? benefit.substring(0, colonIndex).trim() : benefit;
                            const desc = hasColon ? benefit.substring(colonIndex + 1).trim() : '';
                            return (
                                <div
                                    key={b}
                                    className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-[#20A6A8]/15 shadow-xs hover:shadow-md hover:border-[#20A6A8]/35 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between group h-full"
                                >
                                    <div>
                                        {/* Distinct Icon badge */}
                                        <div className="mb-3">
                                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-linear-to-br from-[#20A6A8]/15 to-[#20A6A8]/5 text-[#20A6A8] border border-[#20A6A8]/20 flex items-center justify-center shrink-0 group-hover:bg-[#20A6A8] group-hover:text-white transition-all duration-300 shadow-xs">
                                                {getBenefitIcon(title, b)}
                                            </div>
                                        </div>

                                        {/* Title */}
                                        <h4 className="text-[14px] sm:text-[15px] font-bold text-[#0F1C1E] leading-snug group-hover:text-[#186474] transition-colors">
                                            {title}
                                        </h4>

                                        {/* Description */}
                                        {desc && (
                                            <p className="text-[12px] sm:text-[13px] text-slate-600 mt-1.5 leading-relaxed font-normal">
                                                {desc}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}

const CARD_THEMES = [
    {
        // 1. Bold Sky Blue
        card: "bg-linear-to-br from-[#D6EEFF] via-[#E8F5FF] to-[#BAE0FF] border-[#0284C7]/20 text-[#071518] shadow-[0_12px_32px_-12px_rgba(2,132,199,0.22)]",
        iconBox: "bg-[#0284C7] text-white shadow-[0_6px_16px_rgba(2,132,199,0.3)]",
        title: "text-[#071518]",
        desc: "text-slate-700",
        divider: "divide-[#071518]/12 border-[#071518]/12",
        topicText: "text-slate-800",
        topicNum: "text-[#0369A1]",
        watermark: "text-[#071518]/[0.06]",
    },
    {
        // 2. Bold Violet
        card: "bg-linear-to-br from-[#E6DBFF] via-[#F0E9FF] to-[#D4C0FF] border-[#7C3AED]/20 text-[#071518] shadow-[0_12px_32px_-12px_rgba(124,58,237,0.22)]",
        iconBox: "bg-[#7C3AED] text-white shadow-[0_6px_16px_rgba(124,58,237,0.3)]",
        title: "text-[#071518]",
        desc: "text-slate-700",
        divider: "divide-[#071518]/12 border-[#071518]/12",
        topicText: "text-slate-800",
        topicNum: "text-[#6D28D9]",
        watermark: "text-[#071518]/[0.06]",
    },
    {
        // 3. Bold Warm Amber
        card: "bg-linear-to-br from-[#FFE5BA] via-[#FFF0D6] to-[#FFD28A] border-[#D97706]/20 text-[#071518] shadow-[0_12px_32px_-12px_rgba(217,119,6,0.22)]",
        iconBox: "bg-[#D97706] text-white shadow-[0_6px_16px_rgba(217,119,6,0.3)]",
        title: "text-[#071518]",
        desc: "text-slate-700",
        divider: "divide-[#071518]/12 border-[#071518]/12",
        topicText: "text-slate-800",
        topicNum: "text-[#B45309]",
        watermark: "text-[#071518]/[0.06]",
    },
    {
        // 4. Bold Teal
        card: "bg-linear-to-br from-[#CCF1F4] via-[#E1F7F9] to-[#B2E8ED] border-[#20A6A8]/25 text-[#071518] shadow-[0_12px_32px_-12px_rgba(32,166,168,0.25)]",
        iconBox: "bg-[#20A6A8] text-white shadow-[0_6px_16px_rgba(32,166,168,0.3)]",
        title: "text-[#071518]",
        desc: "text-slate-700",
        divider: "divide-[#071518]/12 border-[#071518]/12",
        topicText: "text-slate-800",
        topicNum: "text-[#147A7C]",
        watermark: "text-[#071518]/[0.06]",
    },
    {
        // 5. Bold Emerald
        card: "bg-linear-to-br from-[#C9F5DF] via-[#E0FAED] to-[#A7ECCA] border-[#059669]/20 text-[#071518] shadow-[0_12px_32px_-12px_rgba(5,150,105,0.22)]",
        iconBox: "bg-[#059669] text-white shadow-[0_6px_16px_rgba(5,150,105,0.3)]",
        title: "text-[#071518]",
        desc: "text-slate-700",
        divider: "divide-[#071518]/12 border-[#071518]/12",
        topicText: "text-slate-800",
        topicNum: "text-[#047857]",
        watermark: "text-[#071518]/[0.06]",
    },
    {
        // 6. Bold Rose
        card: "bg-linear-to-br from-[#FFD6E1] via-[#FFE8EE] to-[#FFB8CC] border-[#E11D48]/20 text-[#071518] shadow-[0_12px_32px_-12px_rgba(225,29,72,0.2)]",
        iconBox: "bg-[#E11D48] text-white shadow-[0_6px_16px_rgba(225,29,72,0.3)]",
        title: "text-[#071518]",
        desc: "text-slate-700",
        divider: "divide-[#071518]/12 border-[#071518]/12",
        topicText: "text-slate-800",
        topicNum: "text-[#BE123C]",
        watermark: "text-[#071518]/[0.06]",
    },
];

function getModuleIcon(index: number) {
    const icons = [
        <svg key="0" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>,
        <svg key="1" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>,
        <svg key="2" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>,
        <svg key="3" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>,
        <svg key="4" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>,
        <svg key="5" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>,
    ];
    return icons[index % icons.length];
}

function RoadmapCard({
    step,
    index,
}: {
    step: RoadmapViewerProps["roadmap"][number];
    index: number;
}) {
    const theme = CARD_THEMES[index % CARD_THEMES.length];
    const moduleNum = String(index + 1).padStart(2, "0");

    return (
        <div
            className={`${theme.card} relative overflow-hidden rounded-3xl sm:rounded-4xl p-6 sm:p-8 lg:p-9 border transition-transform duration-300 hover:-translate-y-1`}
        >
            {/* Subtle Oversized Module Watermark */}
            <span
                aria-hidden="true"
                className={`pointer-events-none select-none absolute -top-3 right-5 text-[84px] sm:text-[96px] font-black leading-none tracking-tighter ${theme.watermark}`}
            >
                {moduleNum}
            </span>

            <div className="relative z-10">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${theme.iconBox}`}>
                    {getModuleIcon(index)}
                </div>

                <h3 className={`text-xl sm:text-[23px] font-bold leading-snug tracking-tight mt-5 ${theme.title}`}>
                    {step.phase}
                </h3>

                {step.desc && (
                    <p className={`text-[14px] sm:text-[15px] leading-relaxed mt-2 ${theme.desc}`}>
                        {step.desc}
                    </p>
                )}

                {step.topics && step.topics.length > 0 && (
                    <ul className="mt-4 space-y-2">
                        {step.topics.map((topic: string, k: number) => (
                            <li
                                key={k}
                                className={`flex items-start gap-2.5 text-[13.5px] sm:text-[14.5px] leading-snug ${theme.topicText}`}
                            >
                                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-current shrink-0 ${theme.topicNum}`} />
                                <span>{topic}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default function RoadmapViewer({ roadmap, benefits }: RoadmapViewerProps) {
    const leftColumn = roadmap
        .map((step, index) => ({ step, index }))
        .filter(({ index }) => index % 2 === 1);
    const rightColumn = roadmap
        .map((step, index) => ({ step, index }))
        .filter(({ index }) => index % 2 === 0);

    const heading = (
        <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EBF7F8] text-[#20A6A8] text-xs font-bold uppercase tracking-wider mb-3">
                Curriculum Blueprint
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[#071518]">
                Program{" "}
                <span
                    className="font-normal text-[#20A6A8]"
                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                >
                    Roadmap.
                </span>
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] text-slate-500 leading-relaxed mt-3 max-w-md">
                Step-by-step hands-on modules taking you from core foundations to production-ready deployment.
            </p>
        </div>
    );

    return (
        <div className="w-full py-4 sm:py-8">
            {/* Mobile Linear Layout */}
            <div className="md:hidden space-y-5">
                <div className="mb-6">{heading}</div>
                {roadmap.map((step, index) => (
                    <RoadmapCard key={index} step={step} index={index} />
                ))}
            </div>

            {/* Desktop Staggered 2-Column Layout */}
            <div className="hidden md:grid md:grid-cols-2 gap-7 lg:gap-8 items-start">
                <div className="space-y-7 lg:space-y-8">
                    <div className="pt-2 pb-4">{heading}</div>
                    {leftColumn.map(({ step, index }) => (
                        <RoadmapCard key={index} step={step} index={index} />
                    ))}
                </div>

                <div className="space-y-7 lg:space-y-8">
                    {rightColumn.map(({ step, index }) => (
                        <RoadmapCard key={index} step={step} index={index} />
                    ))}
                </div>
            </div>

            {/* Unified Footer/Benefits (Fallback if passed directly to RoadmapViewer) */}
            {benefits && (
                <CompleteJourney benefits={benefits} />
            )}
        </div>
    );
}
