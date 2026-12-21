"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";

export default function VnsguMouSection() {
    return (
        <section id="vnsgu-mou" className="py-10 sm:py-12 lg:py-14 bg-[#FFFFFF] relative overflow-hidden">
            {/* Subtle Transparent 3D Accents in Open Side Margins */}
            <div className="hidden xl:block absolute top-10 left-8 w-24 h-24 pointer-events-none select-none opacity-80 -rotate-12 z-0" aria-hidden="true">
                <Image
                    src="/images/accents/accent-neural-orb.png"
                    alt=""
                    fill
                    sizes="96px"
                    className="object-contain drop-shadow-[0_14px_24px_rgba(32,166,168,0.14)]"
                    unoptimized
                />
            </div>
            <div className="hidden xl:block absolute bottom-10 right-8 w-24 h-24 pointer-events-none select-none opacity-75 rotate-12 z-0" aria-hidden="true">
                <Image
                    src="/images/accents/accent-spark-prism.png"
                    alt=""
                    fill
                    sizes="96px"
                    className="object-contain drop-shadow-[0_14px_24px_rgba(32,166,168,0.14)]"
                    unoptimized
                />
            </div>
            {/* Subtle Ambient Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#9FEFFF]/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#20A6A8]/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Editorial Section Header: Description (Left) + Title (Right) */}
                <div className="mb-10 sm:mb-12 gsap-fade-up">
                    <div className="flex flex-col-reverse md:flex-row md:items-end justify-between gap-4 md:gap-8">
                        <p className="text-[14px] sm:text-[15.5px] font-normal leading-[1.6] text-slate-500 max-w-md text-left">
                            Bridging university academics and real-world AI industry practice in Surat through our official partnership with VNSGU.
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518] md:text-right">
                            Building the Future of <br />
                            <span
                                className="font-normal text-[#071518]"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                AI Education Together.
                            </span>
                        </h2>
                    </div>
                </div>

                {/* Main iOS Frosted Showcase Card */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-4xl bg-[#071518] shadow-ios-lg p-6 sm:p-9 lg:p-10"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        {/* Left Column: MoU Details */}
                        <div className="lg:col-span-6 flex flex-col items-start">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#6EE7DF] text-xs font-bold uppercase tracking-wider mb-5">
                                <span className="w-2 h-2 rounded-full bg-[#20A6A8]" />
                                Official MoU • Surat, Gujarat
                            </span>

                            <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-white tracking-tight leading-[1.25] mb-4">
                                Empowering Students Through Academic Excellence &amp; Industry Expertise.
                            </h3>

                            <div className="space-y-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-slate-300 mb-7">
                                <p>
                                    <strong className="text-white font-semibold">TARK AI EdTech Pvt. Ltd.</strong> has signed a Memorandum of Understanding (MoU) with the{" "}
                                    <strong className="text-white font-semibold">Department of Statistics, Veer Narmad South Gujarat University (VNSGU), Surat</strong>.
                                </p>
                                <p>
                                    This collaboration aims to bridge the gap between academic knowledge and industry requirements through practical training, expert mentorship, internships and real-world projects in Artificial Intelligence, Data Science and Machine Learning.
                                </p>
                            </div>

                            {/* Official VNSGU eNews Link */}
                            <div className="mt-2">
                                <a
                                    href="https://enews.vnsgu.ac.in/news-details.php?nid=2628"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white hover:bg-[#20A6A8] text-[#071518] hover:text-white text-sm font-semibold shadow-sm hover:shadow-teal-glow hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300"
                                >
                                    <span>Read Official VNSGU News</span>
                                    <svg
                                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2.2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Right Column: Official VNSGU MoU Photo + Overlapping Big VNSGU Logo */}
                        <div className="lg:col-span-6 relative pb-6 sm:pb-8">
                            <div className="relative rounded-3xl overflow-hidden shadow-ios-lg bg-white group">
                                <div className="relative w-full aspect-4/3 lg:min-h-96">
                                    <Image
                                        src="/images/vnsgu-mou.jpg"
                                        alt="TARK AI EdTech MoU with Department of Statistics, Veer Narmad South Gujarat University (VNSGU), Surat"
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                        draggable={false}
                                    />
                                </div>
                            </div>

                            {/* Big Overlapping Circular VNSGU Seal */}
                            <div className="absolute -bottom-2 -left-3 sm:-left-6 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-1.5 shadow-[0_14px_34px_rgba(15,28,30,0.22)] border-2 border-white z-20">
                                <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
                                    <Image
                                        src="/images/vnsgu-seal.png"
                                        alt="Veer Narmad South Gujarat University (VNSGU) Logo"
                                        fill
                                        sizes="112px"
                                        className="object-contain"
                                        unoptimized
                                        draggable={false}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

