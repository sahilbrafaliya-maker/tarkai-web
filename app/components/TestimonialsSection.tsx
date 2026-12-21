'use client';

import React from 'react';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Garvi Savaliya',
    role: 'AI / ML Architect Student',
    initials: 'GS',
    rating: 5,
    location: 'Surat',
    text: 'TarkAI completely transformed how I understand Machine Learning and AI. Learning directly from IIIT Lucknow mentors gave me hands-on experience in fine-tuning LLMs, building Agentic AI systems, and working on live production projects.',
    tag: 'AI / ML Architect',
  },
  {
    name: 'Denisha Rafaliya',
    role: 'AI / ML Architect Student',
    initials: 'DR',
    rating: 5,
    location: 'Surat',
    text: 'The practical exposure at TarkAI is incredible. We don\'t just learn theoretical concepts — we build real-world ML pipelines and deployment workflows from day one. The mentorship in Surat has helped me build a solid portfolio.',
    tag: 'AI / ML Architect',
  },
  {
    name: 'Riya Vaishnav',
    role: 'AI / ML Architect Student',
    initials: 'RV',
    rating: 5,
    location: 'Surat',
    text: 'Starting with AI was intimidating, but TarkAI\'s structured curriculum made complex topics like Neural Networks, MLOps, and RAG architectures crystal clear. Small batch sizes mean every question gets answered personally.',
    tag: 'AI / ML Architect',
  },
  {
    name: 'Bansari Rafaliya',
    role: 'AI / ML Architect Student',
    initials: 'BR',
    rating: 5,
    location: 'Surat',
    text: 'TarkAI is by far Surat\'s most advanced AI institute. The focus on live project building and career readiness gave me immense confidence. The faculty goes above and beyond to ensure we master generative AI tools.',
    tag: 'AI / ML Architect',
  },
  {
    name: 'Rudram Nakarani',
    role: 'AI / ML Foundation Student',
    initials: 'RN',
    rating: 5,
    location: 'Surat',
    text: 'What I liked most about TarkAI is that we don’t just sit and study theory. We actually work on projects and understand how AI is used in real applications. The mentors are always there when we get stuck.',
    tag: 'AI / ML Foundation',
  },
  {
    name: 'Yash Ribadiya',
    role: 'AI / ML Foundation Student',
    initials: 'YR',
    rating: 5,
    location: 'Surat',
    text: 'The learning experience has been really practical. Topics that initially looked difficult became much easier once we started implementing them ourselves. The project work has also helped me become more confident with AI tools.',
    tag: 'AI / ML Foundation',
  },
  {
    name: 'Nency Rana',
    role: 'AI / ML Foundation Student',
    initials: 'NR',
    rating: 5,
    location: 'Surat',
    text: 'I was a little confused about where to start with AI and Machine Learning. The structured learning path at TarkAI made things much clearer for me. I especially enjoy the hands-on sessions and working on real projects.',
    tag: 'AI / ML Foundation',
  },
  {
    name: 'Khenil Rafaliya',
    role: 'AI / ML Foundation Student',
    initials: 'KR',
    rating: 5,
    location: 'Surat',
    text: 'The best part for me is the practical approach. We learn a concept and then actually build something with it. The mentors explain things patiently and help whenever we have doubts.',
    tag: 'AI / ML Foundation',
  },
  {
    name: 'Meet Korat',
    role: 'AI / ML Architect Student',
    initials: 'MK',
    rating: 5,
    location: 'Surat',
    text: 'Before joining TarkAI, I mostly knew AI from a theoretical perspective. Here, I’ve learned how to turn those concepts into working projects. The regular guidance and project-based learning have made a big difference.',
    tag: 'AI / ML Architect',
  },
  {
    name: 'Aadi Sonani',
    role: 'AI / ML Architect Student',
    initials: 'AS',
    rating: 5,
    location: 'Surat',
    text: 'TarkAI has given me a much better understanding of AI and Machine Learning. I really like that the sessions are focused on practical skills instead of only presentations. Building projects has made learning much more interesting.',
    tag: 'AI / ML Architect',
  }
];

interface TestimonialsSectionProps {
  badge?: string;
  title?: React.ReactNode;
  subtitle?: string;
  limit?: number;
}

export default function TestimonialsSection({ title, subtitle, limit }: TestimonialsSectionProps) {
  const displayTestimonials = limit ? testimonials.slice(0, limit) : testimonials;
  const half = Math.ceil(displayTestimonials.length / 2);
  const rowOne = displayTestimonials.slice(0, half);
  const rowTwo = displayTestimonials.slice(half);

  const renderCard = (t: typeof testimonials[number], key: string) => (
    <div
      key={key}
      className="w-[320px] sm:w-[380px] shrink-0 rounded-3xl bg-[#F8FCFC] border border-[#20A6A8]/15 p-6 shadow-ios hover:shadow-ios-lg hover:border-[#20A6A8]/35 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Top Row: Tag + Stars */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="px-3 py-1 rounded-full bg-white text-[#186474] border border-[#20A6A8]/20 text-[10px] font-bold uppercase tracking-wider">
            {t.tag}
          </span>
          <div className="flex gap-0.5">
            {Array.from({ length: t.rating }).map((_, i) => (
              <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>

        {/* Quote */}
        <p className="text-[13.5px] sm:text-[14.5px] text-[#334155] leading-[1.65] font-normal">
          &ldquo;{t.text}&rdquo;
        </p>
      </div>

      {/* Author Footer */}
      <div className="mt-5 pt-4 border-t border-[#20A6A8]/12 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#0F1C1E] text-white flex items-center justify-center font-bold text-xs shrink-0">
          {t.initials}
        </div>
        <div>
          <h4 className="font-bold text-[#0F1C1E] text-sm leading-tight">{t.name}</h4>
          <p className="text-slate-500 text-[11.5px] font-medium mt-0.5">
            {t.role} • {t.location}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-10 sm:py-12 lg:py-14 bg-white relative overflow-hidden" aria-label="Student Success Stories">
      {/* Subtle Transparent 3D Accents in Open Header Side Spaces */}
      <div className="hidden lg:block absolute top-10 left-8 xl:left-20 w-24 h-20 pointer-events-none select-none opacity-80 -rotate-6 z-0" aria-hidden="true">
        <Image
          src="/images/accents/accent-chat-bubble.png"
          alt=""
          fill
          sizes="96px"
          className="object-contain drop-shadow-[0_14px_24px_rgba(32,166,168,0.14)]"
          unoptimized
        />
      </div>
      <div className="hidden lg:block absolute top-10 right-8 xl:right-20 w-24 h-24 pointer-events-none select-none opacity-80 rotate-6 z-0" aria-hidden="true">
        <Image
          src="/images/accents/accent-neural-orb.png"
          alt=""
          fill
          sizes="96px"
          className="object-contain drop-shadow-[0_14px_24px_rgba(32,166,168,0.14)]"
          unoptimized
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 gsap-fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518] mb-3.5">
            {title || (
              <>
                Proven Outcomes from <br />
                <span
                  className="font-normal text-[#071518]"
                  style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                >
                  TarkAI Alumni.
                </span>
              </>
            )}
          </h2>
          <p className="text-[13px] sm:text-[14.5px] font-normal leading-[1.6] text-slate-500 max-w-lg mx-auto">
            {subtitle || 'Discover how our students transformed their skills and launched high-growth tech careers.'}
          </p>
        </div>
      </div>

      {/* Dual-Row Marquee with Edge Fades */}
      <div className="relative w-full overflow-hidden space-y-5">
        <div className="hidden sm:block absolute inset-y-0 left-0 w-16 md:w-28 bg-linear-to-r from-white to-transparent z-20 pointer-events-none" />
        <div className="hidden sm:block absolute inset-y-0 right-0 w-16 md:w-28 bg-linear-to-l from-white to-transparent z-20 pointer-events-none" />

        {/* Row 1 (Scroll Left) */}
        <div className="flex overflow-hidden group">
          <div className="flex gap-5 shrink-0 animate-[testimonial-left_38s_linear_infinite] group-hover:[animation-play-state:paused] px-2.5">
            {[...rowOne, ...rowOne].map((t, i) => renderCard(t, `r1-${i}-${t.name}`))}
          </div>
        </div>

        {/* Row 2 (Scroll Right) */}
        {rowTwo.length > 0 && (
          <div className="flex overflow-hidden group">
            <div className="flex gap-5 shrink-0 animate-[testimonial-right_42s_linear_infinite] group-hover:[animation-play-state:paused] px-2.5">
              {[...rowTwo, ...rowTwo].map((t, i) => renderCard(t, `r2-${i}-${t.name}`))}
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes testimonial-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes testimonial-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
        `
      }} />
    </section>
  );
}
