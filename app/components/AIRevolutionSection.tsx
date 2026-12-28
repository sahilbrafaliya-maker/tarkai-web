"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";

const industries = [
    {
        number: "01",
        badge: "01 • HEALTHCARE",
        title: "Transform Healthcare",
        desc: "AI helps doctors analyze medical data, support early disease detection and improve healthcare decisions.",
        industry: "Healthcare",
        bg: "bg-[#DCEBFF]",
        icon: "/images/domains/icon-healthcare.png",
    },
    {
        number: "02",
        badge: "02 • FINANCE",
        title: "Revolutionize Finance",
        desc: "From fraud detection to predictive analytics, AI is transforming how financial systems operate.",
        industry: "Finance & Banking",
        bg: "bg-[#FDE2E4]",
        icon: "/images/domains/icon-finance.png",
    },
    {
        number: "03",
        badge: "03 • EDUCATION",
        title: "Reimagine Education",
        desc: "AI enables personalized learning experiences, intelligent tutoring and smarter educational tools.",
        industry: "Education",
        bg: "bg-[#FEF7C3]",
        icon: "/images/domains/icon-education.png",
    },
    {
        number: "04",
        badge: "04 • AUTOMATION",
        title: "Power Intelligent Automation",
        desc: "AI-powered systems streamline workflows, automate repetitive tasks and improve operational efficiency.",
        industry: "Manufacturing & Tech",
        bg: "bg-[#EEF2F7]",
        icon: "/images/domains/icon-automation.png",
    },
    {
        number: "05",
        badge: "05 • CREATIVITY",
        title: "Unlock Creativity",
        desc: "Generative AI helps people explore new ideas, create digital experiences and bring imagination to life.",
        industry: "Design & Creative Tech",
        bg: "bg-[#EAE4FD]",
        icon: "/images/domains/icon-creativity.png",
    },
    {
        number: "06",
        badge: "06 • SUSTAINABILITY",
        title: "Solve Global Challenges",
        desc: "AI supports climate research, environmental monitoring and data-driven sustainability solutions.",
        industry: "Climate & Sustainability",
        bg: "bg-[#DCFCE7]",
        icon: "/images/domains/icon-climate.png",
    },
];

export default function AIRevolutionSection() {
    return (
        <section className="pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 lg:pb-12 bg-[#FFFFFF] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Left-Aligned Editorial Section Header */}
                <div className="max-w-3xl mb-10 sm:mb-12 text-left gsap-fade-up">
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 mb-3">
                        AI ACROSS INDUSTRIES
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518]">
                        Where AI Is <br />
                        <span
                            className="font-normal text-[#071518]"
                            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                        >
                            reshaping every industry.
                        </span>
                    </h2>
                </div>

                {/* 3x2 Pastel Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 sm:gap-y-11 pt-4">
                    {industries.map((item, index) => (
                        <motion.div
                            key={item.number}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.45, delay: index * 0.06 }}
                            className="h-full"
                        >
                            <div
                                className={`group relative h-full rounded-3xl ${item.bg} p-6 sm:p-7 min-h-60 flex flex-col justify-between overflow-visible shadow-[0_4px_20px_rgba(15,28,30,0.04)] hover:shadow-[0_18px_36px_-10px_rgba(15,28,30,0.12)] hover:-translate-y-1 transition-all duration-300`}
                            >
                                {/* Top-Right 3D Clay Image (Popping Out) */}
                                <div className="absolute -top-7 -right-3 sm:-top-8 sm:-right-4 w-24 h-24 sm:w-28 sm:h-28 z-20 pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                                    <Image
                                        src={item.icon}
                                        alt={item.title}
                                        fill
                                        sizes="112px"
                                        className="object-contain drop-shadow-[0_14px_24px_rgba(15,28,30,0.16)]"
                                        draggable={false}
                                    />
                                </div>

                                {/* Top Pill Badge */}
                                <div className="relative z-10">
                                    <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#0F1C1E] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shadow-2xs mb-5">
                                        {item.badge}
                                    </span>

                                    {/* Heading & Description */}
                                    <h3 className="text-xl sm:text-[22px] font-bold text-[#0F1C1E] tracking-tight mb-2 pr-16 leading-snug">
                                        {item.title}
                                    </h3>
                                    <p className="text-[#334155] text-[13.5px] sm:text-[14px] leading-[1.6] max-w-[92%]">
                                        {item.desc}
                                    </p>
                                </div>

                                {/* Bottom Row: Industry */}
                                <div className="relative z-10 flex items-end justify-end gap-3 mt-7 pt-2">
                                    <div className="text-right">
                                        <div className="text-[12.5px] sm:text-[13px] font-bold text-[#059669] leading-tight">
                                            {item.industry}
                                        </div>
                                        <div className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                                            INDUSTRY
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Trusted Global AI Impact Line */}
                <div className="mt-10 sm:mt-12 rounded-2xl bg-[#F5F9FA] border border-[#20A6A8]/15 px-5 py-4 sm:px-7 sm:py-5 text-center">
                    <p className="text-[13.5px] sm:text-[15px] text-slate-700 leading-relaxed">
                        Global benchmarks:{" "}
                        <span className="font-bold text-[#071518]">78% of organizations</span>{" "}
                        report using AI in at least one business function{" "}
                        <a
                            href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-[#20A6A8] hover:decoration-[#20A6A8] transition-colors"
                        >
                            (McKinsey, 2025)
                        </a>,{" "}
                        <span className="font-bold text-[#20A6A8]">nearly 40% of global jobs</span>{" "}
                        are exposed to AI{" "}
                        <a
                            href="https://www.imf.org/en/blogs/articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-[#20A6A8] hover:decoration-[#20A6A8] transition-colors"
                        >
                            (IMF, Jan 2024)
                        </a>, and{" "}
                        <span className="font-bold text-[#071518]">170M new roles</span>{" "}
                        are projected to be created while{" "}
                        <span className="font-bold text-[#071518]">92M are displaced</span>{" "}
                        (net +78M) by{" "}
                        <span className="font-bold text-[#20A6A8]">2030</span>{" "}
                        <a
                            href="https://www.weforum.org/publications/the-future-of-jobs-report-2025"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-[#20A6A8] hover:decoration-[#20A6A8] transition-colors"
                        >
                            (WEF, 2025)
                        </a>.
                    </p>
                </div>
            </div>
        </section>
    );
}
