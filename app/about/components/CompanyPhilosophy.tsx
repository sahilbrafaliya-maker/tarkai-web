'use client';

import React from 'react';
import Image from 'next/image';

interface PhilosophyPoint {
  num: string;
  title: string;
  description: string;
  iconBg: string;
  icon: React.ReactNode;
}

const PHILOSOPHY_POINTS: PhilosophyPoint[] = [
  {
    num: '01',
    title: 'Why First, Then How',
    description:
      'Master the intuition, math, and system design behind every AI model before writing a single line of code.',
    iconBg: 'bg-[#20A6A8]',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Concept → Code → Case Studies',
    description:
      'Every module turns foundational theory into clean Python/SQL code and real industry problem solving.',
    iconBg: 'bg-[#0F1C1E]',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Small-Batch Mentorship',
    description:
      'Focused 10–15 learner cohorts led directly by IIIT Lucknow M.Sc. alumni with live code reviews.',
    iconBg: 'bg-[#20A6A8]',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Placement & Career Readiness',
    description:
      'Dedicated 1-month career sprint covering GitHub portfolios, ATS resumes, and mock technical interviews.',
    iconBg: 'bg-[#0F1C1E]',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const ARC_ANGLES = [-54, -18, 18, 54];

export default function CompanyPhilosophy() {
  const radius = 178;
  const centerY = 230;

  return (
    <section className="rounded-4xl overflow-hidden border border-slate-100 shadow-ios-sm bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
        {/* Left Dark Theme Panel */}
        <div className="lg:col-span-4 bg-[#071518] text-white p-8 sm:p-10 lg:pr-28 flex flex-col justify-between gap-8 relative z-10">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-[#6EE7DF] text-[11px] font-bold uppercase tracking-wider mb-4">
              How We Teach
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Company <br />
              <span
                className="font-normal text-[#6EE7DF]"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                Philosophy.
              </span>
            </h2>
          </div>

          {/* Minimalist Line Illustration matching Dark Panel */}
          <div className="my-2 text-[#6EE7DF]" aria-hidden="true">
            <svg className="w-20 h-20 opacity-90" fill="none" stroke="currentColor" viewBox="0 0 64 64" strokeWidth={1.6}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 54h48M14 54V24l14-8v38M28 54V12l16 8v34M44 54V28l8 4v22" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 28h2m-2 8h2m-2 8h2M34 22h4m-4 8h4m-4 8h4m-4 8h4" />
            </svg>
          </div>

          <p className="text-slate-300 text-[14px] sm:text-[15px] leading-[1.65]">
            Every TARK AI cohort is built on four non-negotiable pillars — turning curiosity into production-ready AI engineering.
          </p>
        </div>

        {/* Right White Panel with Overlapping Half-Circle Ring & 4 Points */}
        <div className="lg:col-span-8 bg-white relative py-10 px-6 sm:px-10 lg:px-0 flex items-center">
          {/* Desktop Half-Circle Ring + Overlapping Hub */}
          <div className="hidden lg:block relative w-full h-[460px]">
            {/* Outer Circular Ring centered on left boundary */}
            <div
              className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#CBD5E1] pointer-events-none"
              style={{ width: `${radius * 2}px`, height: `${radius * 2}px` }}
              aria-hidden="true"
            />

            {/* Center Overlapping Hub Circle */}
            <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-44 h-44 rounded-full bg-white border-[8px] border-white shadow-[0_12px_36px_rgba(7,21,24,0.14)] overflow-hidden flex items-center justify-center">
              <Image
                src="/images/about/tarkai-circle-logo.png"
                alt="TarkAI EdTech Logo"
                fill
                sizes="176px"
                className="object-cover"
                draggable={false}
                unoptimized
              />
            </div>

            {/* 4 Points Positioned Along the Right Arc */}
            {PHILOSOPHY_POINTS.map((point, idx) => {
              const rad = (ARC_ANGLES[idx] * Math.PI) / 180;
              const x = Math.round(Math.cos(rad) * radius);
              const y = Math.round(centerY + Math.sin(rad) * radius);

              return (
                <div
                  key={point.num}
                  style={{ left: `${x}px`, top: `${y}px` }}
                  className="absolute -translate-y-1/2 -translate-x-[26px] flex items-center gap-5 right-8 group"
                >
                  {/* Circular Icon Node on the Ring */}
                  <div
                    className={`w-[52px] h-[52px] rounded-full ${point.iconBg} text-white ring-4 ring-white shadow-md flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110`}
                  >
                    {point.icon}
                  </div>

                  {/* Title & Details Beside the Node */}
                  <div className="max-w-md">
                    <h3 className="text-[16px] xl:text-[17px] font-bold text-[#071518] leading-snug group-hover:text-[#20A6A8] transition-colors">
                      {point.title}
                    </h3>
                    <p className="text-[13px] xl:text-[13.5px] text-slate-500 leading-[1.5] mt-0.5">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet Stacked View */}
          <div className="w-full space-y-5 lg:hidden">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF7F8] text-[#20A6A8] text-xs font-bold uppercase tracking-wider mb-2">
              4 Core Pillars
            </div>
            {PHILOSOPHY_POINTS.map((point) => (
              <div
                key={point.num}
                className="flex items-start gap-4 p-4 rounded-2xl bg-[#F5F5F7]"
              >
                <div
                  className={`w-11 h-11 rounded-full ${point.iconBg} text-white flex items-center justify-center shrink-0 shadow-sm`}
                >
                  {point.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#071518] leading-snug">
                    {point.title}
                  </h3>
                  <p className="text-[13.5px] text-slate-600 leading-[1.55] mt-1">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
