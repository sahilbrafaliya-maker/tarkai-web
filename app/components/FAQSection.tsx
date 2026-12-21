"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";

interface FAQItem {
    question: string;
    answer: string;
}

const faqs: FAQItem[] = [
    {
        question: "What AI and Data Science courses does TarkAI offer?",
        answer: "We offer 11 programs ranging from 1.5-month skill modules (Python, SQL, GenAI, AI Agents) to 9-month flagship AI/ML Architect and Data Science tracks."
    },
    {
        question: "Do I need a coding background to join?",
        answer: "No. Our foundation and beginner tracks start from scratch, making them suitable for students from technical as well as non-technical backgrounds."
    },
    {
        question: "Can I attend a free demo class before enrolling?",
        answer: "Yes, you can book a free 3-day demo class at our Surat campus to experience our teaching style and meet our mentors."
    },
    {
        question: "What placement support does TarkAI provide?",
        answer: "Major career tracks include a 1-Month Placement Ready Program covering ATS resumes, LinkedIn optimization, GitHub reviews, and mock interviews."
    },
    {
        question: "How long does it take to complete a program?",
        answer: "Focused modules run 1.5 to 3 months, while full career tracks run 9 months with hands-on projects and mentorship."
    }
];

export default function FAQSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-60px" });
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    const toggleAccordion = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-12 sm:py-16 lg:py-20 bg-[#FFFFFF] relative overflow-hidden">
            <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Left Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-5"
                    >
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 mb-3">
                            Quick Answers
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518] mb-3">
                            Frequently asked <br />
                            <span
                                className="font-normal text-[#20A6A8]"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                questions.
                            </span>
                        </h2>
                        <p className="text-[14px] sm:text-[15px] leading-[1.6] text-slate-500 mb-7 max-w-sm">
                            The things students ask most before they get in touch.
                        </p>

                        {/* Compact Contact Box */}
                        <div className="rounded-2xl bg-[#F5F9FA] border border-[#20A6A8]/12 p-5 sm:p-6 max-w-sm">
                            <p
                                className="text-[18px] text-[#071518] mb-1"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                Still have a question?
                            </p>
                            <p className="text-[13px] text-slate-500 mb-3.5">
                                Call our direct line for urgent matters.
                            </p>
                            <a
                                href="tel:+919712358689"
                                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#071518] border-b border-[#071518] pb-0.5 hover:text-[#20A6A8] hover:border-[#20A6A8] transition-colors"
                            >
                                <span>+91 97123 58689</span>
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Column: Clean Divided List */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-7 border-t border-slate-200 divide-y divide-slate-200"
                    >
                        {faqs.map((faq, index) => {
                            const isOpen = activeIndex === index;
                            return (
                                <div key={index}>
                                    <button
                                        type="button"
                                        suppressHydrationWarning
                                        onClick={() => toggleAccordion(index)}
                                        className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left focus:outline-none cursor-pointer group"
                                        aria-expanded={isOpen}
                                    >
                                        <span className="text-[15px] sm:text-[16.5px] font-semibold leading-[1.4] text-[#071518] group-hover:text-[#20A6A8] transition-colors">
                                            {faq.question}
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                                                isOpen
                                                    ? "border-[#20A6A8] text-[#20A6A8] rotate-45"
                                                    : "border-slate-300 text-slate-500 group-hover:border-[#071518] group-hover:text-[#071518]"
                                            }`}
                                        >
                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                                            </svg>
                                        </span>
                                    </button>

                                    <div
                                        className={`grid transition-all duration-300 ease-out ${
                                            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="pb-5 text-[14px] sm:text-[14.5px] leading-[1.6] text-slate-600 pr-10">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
