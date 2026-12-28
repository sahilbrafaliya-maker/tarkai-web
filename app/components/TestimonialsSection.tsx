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
  },
  {
    name: 'Nital Baldaniya',
    role: 'Verified Student',
    initials: 'NB',
    rating: 5,
    location: 'Surat',
    text: 'Fantastic AI & ML course! The concepts are explained clearly from scratch, and the hands-on projects really help solidify what you learn. Supportive instructors and a very practical, industry-relevant syllabus. Worth every bit of time and effort!',
    tag: 'Google Review',
  },
  {
    name: 'Dipesh Pardhi',
    role: 'Verified Student',
    initials: 'DP',
    rating: 5,
    location: 'Surat',
    text: 'My experience with Tark AI Edtech Pvt. Ltd. has been good. The company provides a positive learning environment, with a focus on innovation, technology, and skill development. The team is supportive and the overall approach is professional.',
    tag: 'Google Review',
  },
  {
    name: 'Abhishek Mangroliya',
    role: 'Verified Student',
    initials: 'AM',
    rating: 5,
    location: 'Surat',
    text: 'I had a great experience with Tarkai EdTech. The learning environment is good, the team is supportive, and the guidance is helpful. They provide valuable knowledge and focus on students\' learning and development. Overall, a good place to learn new skills and improve your career. Highly recommended!',
    tag: 'Google Review',
  },
  {
    name: 'Aadi Sonani',
    role: 'AI / ML Architect Student',
    initials: 'AS',
    rating: 5,
    location: 'Surat',
    text: 'I\'m currently learning AI/ML Architecture at Tark AI EdTech, and my experience has been really great. The teaching is good, Sahil Sir and Kashish Ma\'am are supportive, and we get to work on practical projects related to AI, ML, Deep Learning...',
    tag: 'Google Review',
  },
  {
    name: 'Dharmesh Hadiya',
    role: 'Verified Student',
    initials: 'DH',
    rating: 5,
    location: 'Surat',
    text: 'Really glad to see TarkAI bringing something new to the learning space. It\'s nice to see the focus on AI and practical skills. All the best to the team for what they\'re building. Keep growing!',
    tag: 'Google Review',
  },
  {
    name: 'Shailesh Hadiya',
    role: 'Verified Student',
    initials: 'SH',
    rating: 5,
    location: 'Surat',
    text: 'I completed a course at Tark AI EdTech Pvt. Ltd. The knowledge and skills I gained from the course have been very helpful in my college studies, strengthening my understanding of key concepts and supporting my overall academic development.',
    tag: 'Google Review',
  },
  {
    name: 'Pari Gupta',
    role: 'Verified Student',
    initials: 'PG',
    rating: 5,
    location: 'Surat',
    text: 'Had a great experience with TarkAI Edtech Pvt. Ltd. The learning environment is excellent, and the teaching approach is very helpful and easy to understand. Overall, a wonderful experience. Highly recommended!',
    tag: 'Google Review',
  },
  {
    name: 'Krisha Hirpara',
    role: 'Verified Student',
    initials: 'KH',
    rating: 5,
    location: 'Surat',
    text: 'I am student of Tark AI EdTech and Sahil bhai and Kashish Ma\'am is so helpful for future advice. Well-structured lessons, regular practice, and helpful feedback whenever you get stuck.',
    tag: 'Google Review',
  },
  {
    name: 'Nikita Keshan',
    role: 'Verified Student',
    initials: 'NK',
    rating: 5,
    location: 'Surat',
    text: 'Where AI meets education and innovation meets excellence! A promising platform with great potential. Keep growing, Tark AI!',
    tag: 'Google Review',
  },
  {
    name: 'Abhishek Mangroliya',
    role: 'Verified Student',
    initials: 'AM',
    rating: 5,
    location: 'Surat',
    text: 'Very good learning experience. I really liked the practical sessions and supportive teaching staff.',
    tag: 'Google Review',
  },
  {
    name: 'Suraj Katiyare',
    role: 'Verified Student',
    initials: 'SK',
    rating: 5,
    location: 'Surat',
    text: 'TarkAI EdTech provides quality education in AI and technology. A good choice for students who want to build their technical skills.',
    tag: 'Google Review',
  },
  {
    name: 'Anurag Baghel',
    role: 'Verified Student',
    initials: 'AB',
    rating: 5,
    location: 'Surat',
    text: 'TarkAI EdTech provides quality education in AI and emerging technologies. Worth learning here!',
    tag: 'Google Review',
  },
  {
    name: 'Abhishek Mangroliya',
    role: 'Verified Student',
    initials: 'AM',
    rating: 5,
    location: 'Surat',
    text: 'Great institute for learning Artificial Intelligence and Machine Learning. The teaching approach is practical and easy to understand.',
    tag: 'Google Review',
  },
  {
    name: 'Namrata Rakholiya',
    role: 'Verified Student',
    initials: 'NR',
    rating: 5,
    location: 'Surat',
    text: 'Excellent institute for students interested in Artificial Intelligence. Highly recommended!',
    tag: 'Google Review',
  },
  {
    name: 'Katariya Umesh',
    role: 'Verified Student',
    initials: 'KU',
    rating: 5,
    location: 'Surat',
    text: 'Great initiative! Looking forward to seeing what TarkAI brings to the AI education space. Best wishes to the team.',
    tag: 'Google Review',
  },
  {
    name: 'Netra Desai',
    role: 'Verified Student',
    initials: 'ND',
    rating: 5,
    location: 'Surat',
    text: 'Really good experience at TarkAI. The teaching style is simple, and concepts are explained properly.',
    tag: 'Google Review',
  },
  {
    name: 'Prince Vaghasiya',
    role: 'Verified Student',
    initials: 'PV',
    rating: 5,
    location: 'Surat',
    text: 'Best place to learn AI and Machine Learning in Surat. Good teaching and hands-on projects.',
    tag: 'Google Review',
  },
  {
    name: 'Akash Ranpariya',
    role: 'Verified Student',
    initials: 'AR',
    rating: 5,
    location: 'Surat',
    text: 'Great learning experience at TarkAI EdTech. The concepts are explained clearly, and practical learning is excellent.',
    tag: 'Google Review',
  },
  {
    name: 'Abhi',
    role: 'Verified Student',
    initials: 'AB',
    rating: 5,
    location: 'Surat',
    text: 'One of the best places in Surat to learn AI. The trainers explain concepts clearly with real-world examples.',
    tag: 'Google Review',
  },
  {
    name: 'Sangeeta Dwivedi',
    role: 'Verified Student',
    initials: 'SD',
    rating: 5,
    location: 'Surat',
    text: 'This is a very good foundation. If you want to learn something for your eyes, you can learn it.',
    tag: 'Google Review',
  },
  {
    name: 'Tarun Rajpara',
    role: 'Verified Student',
    initials: 'TR',
    rating: 5,
    location: 'Surat',
    text: 'Excellent learning experience with practical knowledge, project-based learning, and helpful guidance.',
    tag: 'Google Review',
  },
  {
    name: 'Roshan Kathrotiya',
    role: 'Verified Student',
    initials: 'RK',
    rating: 5,
    location: 'Surat',
    text: 'A great platform to develop technical skills and work on real-world projects.',
    tag: 'Google Review',
  },
  {
    name: 'Mr Manav Ghevariya',
    role: 'Verified Student',
    initials: 'MG',
    rating: 5,
    location: 'Surat',
    text: 'Excellent interview preparation, resume building, and placement support. Helped me gain huge confidence in my career path.',
    tag: 'Google Review',
  },
  {
    name: 'Dharmesh Kalathiya',
    role: 'Verified Student',
    initials: 'DK',
    rating: 5,
    location: 'Surat',
    text: 'Delivering real value in modern tech education. Thank you to the entire TARKAI team!',
    tag: 'Google Review',
  },
  {
    name: 'Pinal Patel',
    role: 'Verified Student',
    initials: 'PP',
    rating: 5,
    location: 'Surat',
    text: 'Perfect platform for beginners as well as advanced learners.',
    tag: 'Google Review',
  },
  {
    name: 'Deni Rafaliya',
    role: 'AI / ML Architect Student',
    initials: 'DR',
    rating: 5,
    location: 'Surat',
    text: 'I am the student of AI/ML architect program at Tark AI. I am genuinely says that the course is very good and I am satisfied with the course structure and it\'s explanation by faculty of the Tark AI.',
    tag: 'Google Review',
  },
  {
    name: 'Gj Savaliya',
    role: 'AI / ML Architect Student',
    initials: 'GS',
    rating: 5,
    location: 'Surat',
    text: 'I am student of ai/ml architecture program, content is very good, I am satisfied to tarkai journey',
    tag: 'Google Review',
  },
  {
    name: 'Khenil Rafaliya',
    role: 'Verified Student',
    initials: 'KR',
    rating: 5,
    location: 'Surat',
    text: 'I completed a course at Tark AI EdTech Pvt. Ltd., which proved to be highly beneficial for my academic journey after Class 12. The knowledge and skills I gained from the course have been very helpful in my college studies, strengthening my understanding of key concepts and supporting my overall academic development.',
    tag: 'Google Review',
  },
  {
    name: 'Bhanderi Prince H.',
    role: 'AI Driven Statistical Analysis Student',
    initials: 'BP',
    rating: 5,
    location: 'Surat',
    text: 'Completely Fantastic learning journey as a part of "AI Driven Statistical Analysis course".',
    tag: 'Google Review',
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

  const renderCard = (t: typeof testimonials[number], key: string, ariaHidden?: boolean) => (
    <div
      key={key}
      aria-hidden={ariaHidden || undefined}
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
          <p className="font-bold text-[#0F1C1E] text-sm leading-tight">{t.name}</p>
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
          <div className="flex gap-5 shrink-0 animate-[testimonial-left_135s_linear_infinite] group-hover:[animation-play-state:paused] px-2.5">
            {rowOne.map((t, i) => renderCard(t, `r1-a-${i}-${t.name}`))}
            {rowOne.map((t, i) => renderCard(t, `r1-b-${i}-${t.name}`, true))}
          </div>
        </div>

        {/* Row 2 (Scroll Right) */}
        {rowTwo.length > 0 && (
          <div className="flex overflow-hidden group">
            <div className="flex gap-5 shrink-0 animate-[testimonial-right_145s_linear_infinite] group-hover:[animation-play-state:paused] px-2.5">
              {rowTwo.map((t, i) => renderCard(t, `r2-a-${i}-${t.name}`))}
              {rowTwo.map((t, i) => renderCard(t, `r2-b-${i}-${t.name}`, true))}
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
