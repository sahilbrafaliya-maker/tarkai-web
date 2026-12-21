"use client";

import React from "react";
import { motion } from "motion/react";

const steps = [
    {
        number: "01",
        title: "Discover",
        desc: "We audit your current skills, goals, and industry demands to identify the AI career path that creates the most measurable impact for your future.",
    },
    {
        number: "02",
        title: "Learn",
        desc: "Our IIIT Lucknow mentors teach through Concept → Code → Case Studies—hands-on Python, cloud tools, and real AI systems.",
    },
    {
        number: "03",
        title: "Connect",
        desc: "Build your network by collaborating in small cohorts, getting 1-on-1 code reviews, and simulating real engineering workflows.",
    },
    {
        number: "04",
        title: "Launch",
        desc: "Enter the industry with our 1-Month Placement Ready Program—ATS resume polish, LinkedIn optimization, and mock interviews.",
    },
];

export default function HomeWaypoints() {
    return (
        <section className="py-14 sm:py-20 lg:py-24 bg-[#EAF7F7] relative overflow-hidden" id="journey">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
                    <div className="flex items-center justify-center gap-4 mb-5">
                        <div className="w-8 h-px bg-[#20A6A8]/40" />
                        <div className="px-5 py-1.5 rounded-full bg-[#20A6A8]/10 text-[#20A6A8] border border-[#20A6A8]/20 text-[13px] sm:text-[14px] font-medium leading-normal">
                            Your Journey
                        </div>
                        <div className="w-8 h-px bg-[#20A6A8]/40" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.15] tracking-[-0.03em] text-[#0F1C1E] mb-4">
                        Your Journey with <span className="text-[#20A6A8]">TarkAI EdTech</span>
                    </h2>
                    <p className="text-[15px] sm:text-[16px] font-normal leading-[1.65] text-slate-600 max-w-2xl mx-auto">
                        A clear path from curiosity to mastery. Discover how our structured curriculum takes you from fundamentals to advanced AI applications.
                    </p>
                </div>

                {/* Simple 4-Card Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.45, delay: index * 0.08 }}
                            className="bg-white rounded-3xl p-6 sm:p-7 border border-[#20A6A8]/15 shadow-[0_6px_24px_rgba(24,100,116,0.06)] hover:shadow-[0_18px_40px_-10px_rgba(32,166,168,0.18)] hover:border-[#20A6A8]/40 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                        >
                            <div className="w-11 h-11 rounded-2xl bg-[#EAF7F7] text-[#20A6A8] font-mono font-bold text-sm flex items-center justify-center mb-5 border border-[#20A6A8]/15">
                                {step.number}
                            </div>

                            <h3 className="text-xl font-bold text-[#0F1C1E] mb-2.5">
                                {step.title}
                            </h3>

                            <p className="text-[#4D666D] text-[14px] sm:text-[14.5px] leading-[1.65]">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
