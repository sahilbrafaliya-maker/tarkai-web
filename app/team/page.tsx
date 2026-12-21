"use client";

import Image from 'next/image';
import { motion } from 'motion/react';

export default function TeamPage() {
    const members = [
        {
            name: "Smit Bokha",
            role: "Co-founder",
            focus: "Strategic Finance",
            subFocus: "Compliance & Data-driven Insights",
            bio: "An IT specialist with strong expertise in modern web development and scalable digital solutions.",
            imageSrc: "/images/team/smit.png",
            bg: "bg-[#EBF7F8]",
            roleColor: "text-[#20A6A8]",
        },
        {
            name: "Gautam Hadiya",
            role: "Co-founder",
            focus: "Technology Leadership",
            subFocus: "Product Architecture & AI Systems",
            bio: "A versatile IT professional experienced in building robust and adaptable web-based systems.",
            imageSrc: "/images/team/gautam.png",
            bg: "bg-[#F2EEFE]",
            roleColor: "text-[#7C3AED]",
        },
        {
            name: "Harshil Mangroliya",
            role: "Co-founder",
            focus: "Operations Leadership",
            subFocus: "Process Optimization",
            bio: "A dynamic IT specialist with hands-on experience in full-cycle web development.",
            imageSrc: "/images/team/harshil.png",
            bg: "bg-[#FFF4E6]",
            roleColor: "text-[#D97706]",
        },
        {
            name: "Sneh Anghan",
            role: "Operations Leadership",
            focus: "Process Optimization",
            subFocus: "Execution Efficiency",
            bio: "A dedicated IT professional skilled in developing reliable and user-centric web solutions.",
            imageSrc: "/images/team/sneh.png",
            bg: "bg-[#EAF9F0]",
            roleColor: "text-[#059669]",
        }
    ];

    return (
        <div className="bg-[#FFFFFF] min-h-screen pb-16 relative overflow-x-clip">
            {/* Unique Editorial Hero with Team Avatar Stack for /team */}
            <section className="pt-28 sm:pt-32 lg:pt-36 pb-8 sm:pb-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    {/* Eyebrow Pill */}
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#FFF4E6] mb-6">
                        <span className="text-xs font-bold text-[#071518]">
                            IIIT Lucknow Alumni &amp; Builders
                        </span>
                    </div>

                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        className="text-4xl sm:text-[46px] md:text-[54px] lg:text-[60px] font-bold leading-[1.06] tracking-[-0.03em] text-[#071518] mb-4"
                    >
                        Visionaries Behind <br />
                        <span
                            className="font-normal text-[#071518]"
                            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                        >
                            AI &amp; Education.
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[14.5px] sm:text-[17px] font-normal leading-[1.65] text-slate-500 max-w-2xl mx-auto"
                    >
                        The IIIT Lucknow alumni and engineering minds shaping practical AI education in Surat.
                    </motion.p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
                {/* Leaders Section - 3D Pop-Out Pastel iOS Cards */}
                <div className="space-y-14 sm:space-y-16 pt-6">
                    {/* Sahil Rafaliya - Profile 01 */}
                    <div className="rounded-4xl bg-[#EBF7F8] px-6 pb-6 pt-4 sm:px-8 sm:pb-8 sm:pt-6 lg:px-10 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center overflow-visible">
                        <div className="lg:col-span-5 flex justify-center">
                            <div className="relative w-64 h-72 sm:w-76 sm:h-84 lg:-my-14 z-10">
                                <Image
                                    src="/images/team/sahil.png"
                                    alt="Sahil Rafaliya"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 320px"
                                    className="object-contain object-bottom drop-shadow-[0_20px_30px_rgba(7,21,24,0.18)]"
                                    unoptimized
                                />
                            </div>
                        </div>

                        <div className="lg:col-span-7 text-left">
                            <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#20A6A8] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
                                Founder &amp; CEO
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-bold text-[#071518] tracking-tight mb-4">
                                Sahil Rafaliya
                            </h2>
                            <p className="text-slate-600 text-[15px] sm:text-[16px] leading-[1.7] mb-4">
                                Sahil Rafaliya is a <strong className="text-[#071518] font-semibold">Data Science professional</strong> specializing in <strong className="text-[#071518] font-semibold">Climate Technology</strong> and <strong className="text-[#071518] font-semibold">AI-driven analytics</strong>. He holds an <strong className="text-[#071518] font-semibold">M.Sc. in Data Science (Climate Data Analytics)</strong> from the <strong className="text-[#071518] font-semibold">Indian Institute of Information Technology, Lucknow</strong>.
                            </p>
                            <p className="text-slate-600 text-[15px] sm:text-[16px] leading-[1.7]">
                                With core expertise in Data Science, AI/ML, and Climate Tech, he brings a rare blend of engineering rigor and sustainability-focused insight to education — and is also the founder of <strong className="text-[#071518] font-semibold">TrustCarbon</strong> and <strong className="text-[#071518] font-semibold">ForITus Solutions</strong>.
                            </p>
                        </div>
                    </div>

                    {/* Kashish Nagar - Profile 02 */}
                    <div className="rounded-4xl bg-[#F2EEFE] px-6 pb-6 pt-4 sm:px-8 sm:pb-8 sm:pt-6 lg:px-10 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center overflow-visible">
                        <div className="lg:col-span-7 text-left order-2 lg:order-1">
                            <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#7C3AED] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
                                Co-Founder &amp; President
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-bold text-[#071518] tracking-tight mb-4">
                                Kashish Nagar
                            </h2>
                            <p className="text-slate-600 text-[15px] sm:text-[16px] leading-[1.7] mb-4">
                                Kashish Nagar is an <strong className="text-[#071518] font-semibold">AI and Machine Learning specialist</strong> with a strong academic and mentoring background. She holds an <strong className="text-[#071518] font-semibold">M.Sc. in Artificial Intelligence &amp; Machine Learning</strong> from the <strong className="text-[#071518] font-semibold">Indian Institute of Information Technology, Lucknow</strong>.
                            </p>
                            <p className="text-slate-600 text-[15px] sm:text-[16px] leading-[1.7]">
                                Her core expertise spans Data Science, AI/ML, MLOps, and Teaching &amp; Mentorship, focused on building industry-aligned, production-ready skillsets. She is also a Co-Founder of <strong className="text-[#071518] font-semibold">ForITus Solutions</strong>, contributing to product architecture and academic direction.
                            </p>
                        </div>

                        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
                            <div className="relative w-64 h-72 sm:w-76 sm:h-84 lg:-my-14 z-10">
                                <Image
                                    src="/images/team/kashish.png"
                                    alt="Kashish Nagar"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 320px"
                                    className="object-contain object-bottom drop-shadow-[0_20px_30px_rgba(7,21,24,0.18)]"
                                    unoptimized
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Core Experts Section - Interactive Grid */}
                <div className="pt-4">
                    <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
                        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518] mb-3.5">
                            Meet Our <br />
                            <span
                                className="font-normal text-[#071518]"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                Core Experts.
                            </span>
                        </h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-[14px] sm:text-[15.5px] leading-[1.65]">
                            A dedicated leadership team bringing practical engineering, operations, and strategy to build scalable AI education.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-20 lg:gap-6 pt-16 sm:pt-20">
                        {members.map((member, index) => (
                            <div
                                key={index}
                                className={`rounded-4xl ${member.bg} px-5 pb-6 pt-0 flex flex-col overflow-visible`}
                            >
                                {/* 3D Pop-Out Transparent Portrait */}
                                <div className="relative w-full h-76 sm:h-80 lg:h-84 -mt-20 sm:-mt-24 mb-4 shrink-0 z-10">
                                    <Image
                                        src={member.imageSrc}
                                        alt={member.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                        className="object-contain object-bottom scale-110 origin-bottom drop-shadow-[0_18px_28px_rgba(7,21,24,0.18)]"
                                        unoptimized
                                    />
                                </div>

                                {/* Details */}
                                <div className="px-1 flex flex-col flex-1">
                                    <span className={`inline-block self-start px-3 py-1 rounded-full bg-white text-[10.5px] font-bold uppercase tracking-wider mb-2.5 shadow-2xs ${member.roleColor}`}>
                                        {member.role}
                                    </span>

                                    <h3 className="text-xl font-bold text-[#071518] tracking-tight mb-1">
                                        {member.name}
                                    </h3>

                                    <p className="text-[13px] font-semibold text-[#071518]/80 leading-snug">
                                        {member.focus} &middot; <span className="font-normal text-slate-600">{member.subFocus}</span>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
