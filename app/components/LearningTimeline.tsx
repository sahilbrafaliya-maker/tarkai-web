"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

export default function LearningTimeline() {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [maxScroll, setMaxScroll] = useState(0);

    useEffect(() => {
        const update = () => {
            if (containerRef.current && trackRef.current) {
                const diff = trackRef.current.scrollWidth - containerRef.current.clientWidth;
                setMaxScroll(Math.max(0, diff));
            }
        };
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, []);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    // Slides exact pixel distance so start margin and end margin are identical on any screen size
    const x = useTransform(scrollYProgress, [0, 1], [0, -maxScroll]);

    const cardsTrack = (
        <>
            {/* Column 1: Tall Card — STAGE 01 */}
            <div
                className="group relative w-[290px] sm:w-[340px] lg:w-[350px] h-[390px] sm:h-[400px] shrink-0 snap-start rounded-[28px] bg-[#FEC5BB] p-6 flex flex-col justify-between overflow-hidden shadow-[0_8px_28px_rgba(15,28,30,0.06)] transition-all duration-300"
            >
                <div className="relative z-10">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2 text-[#7F1D1D]">
                        STAGE 01
                    </p>
                    <h3 className="text-xl sm:text-[24px] font-bold tracking-tight leading-[1.2] mb-2.5 text-[#3B0A0A]">
                        Discover Your Potential.
                    </h3>
                    <p className="text-[13.5px] sm:text-[14.5px] leading-[1.55] font-medium text-[#5C1D1D]">
                        Explore Artificial Intelligence, understand its possibilities across industries, and map your personal career goals.
                    </p>
                </div>

                <div className="relative w-full h-36 sm:h-40 mt-3 rounded-2xl overflow-hidden shadow-md transition-transform duration-500 group-hover:scale-[1.03]">
                    <Image
                        src="/images/timeline/stage-1.jpg"
                        alt="Discover Your Potential"
                        fill
                        sizes="350px"
                        className="object-cover"
                        draggable={false}
                    />
                </div>
            </div>

            {/* Column 2: Tall Card — STAGE 02 */}
            <div
                className="group relative w-[290px] sm:w-[340px] lg:w-[350px] h-[390px] sm:h-[400px] shrink-0 snap-start rounded-[28px] bg-[#B2ECEC] p-6 flex flex-col justify-between overflow-hidden shadow-[0_8px_28px_rgba(15,28,30,0.06)] transition-all duration-300"
            >
                <div className="relative z-10">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2 text-[#115E59]">
                        STAGE 02
                    </p>
                    <h3 className="text-xl sm:text-[24px] font-bold tracking-tight leading-[1.2] mb-2.5 text-[#082F30]">
                        Build Your Foundations.
                    </h3>
                    <p className="text-[13.5px] sm:text-[14.5px] leading-[1.55] font-medium text-[#134E4A]">
                        Develop strong fundamentals in Python, core math, data, and the intuition behind intelligent systems.
                    </p>
                </div>

                <div className="relative w-full h-36 sm:h-40 mt-3 transition-transform duration-500 group-hover:scale-[1.03]">
                    <Image
                        src="/images/bento/bento-pedagogy.png"
                        alt="Build Your Foundations"
                        fill
                        sizes="350px"
                        className="object-contain drop-shadow-[0_14px_24px_rgba(5,35,56,0.2)]"
                        draggable={false}
                    />
                </div>
            </div>

            {/* Column 3: 2 Stacked Compact Cards — STAGE 03 & STAGE 04 */}
            <div className="w-[290px] sm:w-[320px] h-[390px] sm:h-[400px] shrink-0 snap-start flex flex-col gap-4">
                {/* Top Compact Card: STAGE 03 (Deep Emerald Teal) */}
                <div
                    className="group relative flex-1 rounded-[28px] bg-[#0F3D3E] p-6 flex flex-col justify-between overflow-hidden shadow-[0_8px_28px_rgba(15,61,62,0.2)] transition-all duration-300"
                >
                    <div className="pr-8">
                        <div className="text-[#9FEFFF] mb-3">
                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </div>
                        <h3 className="text-lg sm:text-[20px] font-bold tracking-tight leading-snug text-white mb-1.5">
                            Stage 03. Master Through Practice &amp; Live Case Studies.
                        </h3>
                        <p className="text-[12.5px] sm:text-[13px] leading-[1.5] text-teal-100/90">
                            Solve guided coding labs and real industry datasets to build applied problem-solving confidence.
                        </p>
                    </div>
                </div>

                {/* Bottom Compact Card: STAGE 04 (Soft Periwinkle Ice) */}
                <div
                    className="group relative flex-1 rounded-[28px] bg-[#DBEAFE] p-6 flex flex-col justify-between overflow-hidden shadow-[0_8px_28px_rgba(30,58,138,0.08)] transition-all duration-300"
                >
                    <div className="pr-8">
                        <div className="text-[#1D4ED8] mb-3">
                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="text-lg sm:text-[20px] font-bold tracking-tight leading-snug text-[#1E3A8A] mb-1.5">
                            Stage 04. Create Real-World Solutions &amp; Deploy AI Apps.
                        </h3>
                        <p className="text-[12.5px] sm:text-[13px] leading-[1.5] text-[#1E40AF]/85">
                            Ship portfolio-ready ML pipelines, RAG apps, and AI agents with mentor code reviews.
                        </p>
                    </div>
                </div>
            </div>

            {/* Column 4: Tall Card — STAGE 05 (Soft Rose Blush) */}
            <div
                className="group relative w-[290px] sm:w-[340px] lg:w-[350px] h-[390px] sm:h-[400px] shrink-0 snap-start rounded-[28px] bg-[#FAD2E1] p-6 flex flex-col justify-between overflow-hidden shadow-[0_8px_28px_rgba(15,28,30,0.06)] transition-all duration-300"
            >
                <div className="relative z-10">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2 text-[#831843]">
                        STAGE 05
                    </p>
                    <h3 className="text-xl sm:text-[24px] font-bold tracking-tight leading-[1.2] mb-2.5 text-[#4C0519]">
                        Prepare for What&apos;s Next.
                    </h3>
                    <p className="text-[13.5px] sm:text-[14.5px] leading-[1.55] font-medium text-[#6B1230]">
                        Strengthen your resume, ace technical &amp; HR mock interviews, and launch into high-growth AI roles.
                    </p>
                </div>

                <div className="relative w-full h-36 sm:h-40 mt-3 transition-transform duration-500 group-hover:scale-[1.03]">
                    <Image
                        src="/images/bento/bento-placement.png"
                        alt="Prepare for What's Next"
                        fill
                        sizes="350px"
                        className="object-contain drop-shadow-[0_14px_24px_rgba(76,5,25,0.22)]"
                        unoptimized
                        draggable={false}
                    />
                </div>
            </div>

            {/* Column 5: 2 Stacked Compact Cards — Faculty & Small Batches */}
            <div className="w-[290px] sm:w-[320px] h-[390px] sm:h-[400px] shrink-0 snap-start flex flex-col gap-4">
                {/* Top Compact Card: Soft Mint Green */}
                <div
                    className="group relative flex-1 rounded-[28px] bg-[#D1FAE5] p-6 flex flex-col justify-between overflow-hidden shadow-[0_8px_28px_rgba(6,78,59,0.08)] transition-all duration-300"
                >
                    <div className="pr-8">
                        <div className="text-[#047857] mb-3">
                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <h3 className="text-lg sm:text-[20px] font-bold tracking-tight leading-snug text-[#064E3B]">
                            Learn directly from IIIT Lucknow M.Sc. AI &amp; ML Founders.
                        </h3>
                    </div>
                </div>

                {/* Bottom Compact Card: Rich Charcoal Ink */}
                <div
                    className="group relative flex-1 rounded-[28px] bg-[#111827] p-6 flex flex-col justify-between overflow-hidden shadow-[0_8px_28px_rgba(17,24,39,0.22)] transition-all duration-300"
                >
                    <div className="pr-8">
                        <div className="text-[#BAE6FD] mb-3">
                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="text-lg sm:text-[20px] font-bold tracking-tight leading-snug text-white">
                            Small batches in Surat with 1-on-1 code reviews &amp; career support.
                        </h3>
                    </div>
                </div>
            </div>
        </>
    );

    return (
        <section
            ref={sectionRef}
            id="timeline"
            className="relative bg-[#F5F5F7] lg:h-[260vh]"
        >
            <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center lg:justify-start py-12 sm:py-16 lg:pt-24 lg:pb-6 overflow-hidden">
                {/* Top Editorial Title (Left) + 2-Line Description (Right) */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-6 sm:mb-8 gsap-fade-up">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8">
                        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518] text-left">
                            Your Path From <br />
                            <span
                                className="font-normal text-[#071518]"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                Curiosity to Career.
                            </span>
                        </h2>
                        <p className="text-[14px] sm:text-[15.5px] font-normal leading-[1.6] text-slate-500 max-w-md md:text-right">
                            A structured 5-stage learning roadmap taking you from core AI curiosity to production-ready projects and career placement.
                        </p>
                    </div>
                </div>

                {/* Desktop: Vertical Scroll Automatically Drives Horizontal Cards */}
                <div ref={containerRef} className="hidden lg:block w-full overflow-hidden">
                    <motion.div
                        ref={trackRef}
                        style={{ x }}
                        className="flex items-stretch gap-6 px-8 w-max"
                    >
                        <div className="shrink-0 w-4 xl:w-[max(1rem,calc((100vw-80rem)/2))]" aria-hidden="true" />
                        {cardsTrack}
                        <div className="shrink-0 w-4 xl:w-[max(1rem,calc((100vw-80rem)/2))]" aria-hidden="true" />
                    </motion.div>
                </div>

                {/* Mobile & Tablet: Touch Horizontal Snap Scroll */}
                <div
                    aria-hidden="true"
                    className="lg:hidden flex items-stretch gap-5 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 pb-4 [&::-webkit-scrollbar]:hidden"
                    style={{ scrollbarWidth: "none" }}
                >
                    {cardsTrack}
                </div>
            </div>
        </section>
    );
}
