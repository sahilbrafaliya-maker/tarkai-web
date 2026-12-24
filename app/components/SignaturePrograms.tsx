"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaRocket } from "@react-icons/all-files/fa/FaRocket";
import { FaChalkboardTeacher } from "@react-icons/all-files/fa/FaChalkboardTeacher";
import { FaLightbulb } from "@react-icons/all-files/fa/FaLightbulb";
import { FaLeaf } from "@react-icons/all-files/fa/FaLeaf";
import { FaArrowRight } from "@react-icons/all-files/fa/FaArrowRight";
import { FaCheckCircle } from "@react-icons/all-files/fa/FaCheckCircle";

import GeometricShapes from "./GeometricShapes";

// --- Data ---
const programs = [
  {
    id: "ai-architect",
    slug: "ai-ml-architect-program",
    title: "AI / ML Architect Program",
    subtitle: "Architect the Future",
    duration: "9 Months",
    description: "From intelligent databases to agentic systems—craft full-stack AI experiences that are production ready. Master the art of building scalable, efficient, and ethical AI solutions driving the next generation of software.",
    highlights: ["Full-stack ML systems", "LLM fine-tuning", "Agent orchestration", "Production Deployment"],
    icon: <FaRocket />,
    color: "bg-[#EBF7F8]",
    image: "/images/courses/AI_ML.png",
    featured: true
  },
  {
    id: "data-science",
    slug: "data-science-strategic-analytics",
    title: "Data Science & Strategic Analytics",
    subtitle: "Decipher the Data",
    duration: "9 Months",
    description: "Transform noisy data into boardroom narratives and predictive models leaders can act on instantly. Learn advanced statistical analysis, machine learning pipelines, and the art of data storytelling.",
    highlights: ["Analytics storytelling", "Spark-powered ML pipelines", "Big Data Visualization", "Business Intelligence"],
    icon: <FaChalkboardTeacher />,
    color: "bg-[#F2EEFE]",
    image: "/images/courses/Data_Science.png"
  },
  {
    id: "future-founders",
    slug: "future-founders-ai-foundation",
    title: "Future Founders – AI Foundation",
    subtitle: "Build Your Vision",
    duration: "3 Months",
    description: "A playful launchpad for teens and first-time builders to code, analyze, and present their first AI ideas. We nurture the entrepreneurial spirit combined with technical prowess to create the founders of tomorrow.",
    highlights: ["Creative coding sprints", "Responsible AI mindset", "Prototype Development", "Pitching & Strategy"],
    icon: <FaLightbulb />,
    color: "bg-[#FFF4E6]",
    image: "/images/courses/Future_Founder.png"
  },
  {
    id: "green-intel",
    slug: "green-intelligence-climate-analytics",
    title: "Green Intelligence – Climate Analytics",
    subtitle: "Sustain the Planet",
    duration: "3 Months",
    description: "Decode carbon markets, architect ESG dashboards, and advise on climate-positive strategies with data. Use technology to solve the most pressing challenges of our time.",
    highlights: ["Emission analytics", "Carbon market storytelling", "ESG Reporting", "Climate Modeling"],
    icon: <FaLeaf />,
    color: "bg-[#EAF9F0]",
    image: "/images/courses/Climate_Analytics.png"
  }
];

import { motion } from "motion/react";

export default function SignaturePrograms() {
  return (
    <section className="bg-[#FFFFFF] pb-8 lg:pb-16 z-30 relative overflow-x-clip">
      <GeometricShapes variant="curriculum" />

      {/* Subtle 3D Glass Accent Graphics in Open Side Margins */}
      <div className="hidden xl:block absolute top-14 right-10 w-28 h-28 pointer-events-none select-none opacity-85 rotate-6 z-10" aria-hidden="true">
        <Image
          src="/images/accents/accent-neural-orb.png"
          alt=""
          fill
          sizes="112px"
          className="object-contain drop-shadow-[0_16px_28px_rgba(32,166,168,0.16)]"
          unoptimized
        />
      </div>
      <div className="hidden xl:block absolute bottom-32 left-10 w-24 h-24 pointer-events-none select-none opacity-75 -rotate-12 z-10" aria-hidden="true">
        <Image
          src="/images/accents/accent-spark-prism.png"
          alt=""
          fill
          sizes="96px"
          className="object-contain drop-shadow-[0_14px_24px_rgba(32,166,168,0.14)]"
          unoptimized
        />
      </div>
      
      <div className="relative">
        {/* Absolute wrapper that ends earlier, so the sticky header gets pushed up at the same time as the last card */}
        <div className="absolute inset-x-0 top-0 z-40 pointer-events-none" style={{ bottom: '500px' }}>
          <div className="relative top-0 pt-4 md:pt-6 lg:pt-8 pb-3 md:pb-4 bg-[#FFFFFF] w-full pointer-events-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center max-w-3xl mx-auto gsap-fade-up">
                <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518] mb-3.5">
                  Master the Skills That <br />
                  <span
                    className="font-normal text-[#071518]"
                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                  >
                    Shape the Future of Tech.
                  </span>
                </h2>
                <p className="text-[13px] sm:text-[14.5px] font-normal leading-[1.6] text-slate-500 max-w-lg mx-auto mb-5">
                  Build real-world expertise in AI, emerging technologies, and modern digital skills designed to prepare you for the future of technology.
                </p>
                <div className="flex justify-center">
                  <Link
                    href="/programs"
                    className="inline-flex items-center justify-center gap-2 bg-[#0D1C2E] hover:bg-[#20A6A8] text-white font-bold text-[13.5px] sm:text-[14.5px] leading-[1.2] rounded-full px-6 py-3 transition-all duration-300 shadow-md hover:shadow-teal-glow hover:-translate-y-0.5 active:scale-[0.97] group"
                  >
                    View All Programs
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative pt-68 md:pt-72 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {programs.map((program, idx) => (
            <div 
              key={program.id}
              className="sticky w-full mb-8 md:mb-10 flex justify-center [--card-top:20px] sm:[--card-top:40px] md:[--card-top:40px] lg:[--card-top:40px]"
              style={{ top: `calc(var(--card-top) + ${idx * 16}px)`, zIndex: 20 + idx }}
            >
              <ProgramCard program={program} idx={idx} />
            </div>
          ))}
          {/* Spacer to allow the last card to stick for a while before the section scrolls away */}
          <div className="h-[5vh] md:h-[10vh] w-full pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
}

// Sub-component to handle card rendering
const ProgramCard = ({ program, idx }: any) => {
  return (
    <div
      className={`w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center ${program.color} p-6 md:p-8 lg:p-10 rounded-4xl overflow-hidden group transition-all duration-500 origin-center h-auto md:h-128 ${
        idx % 2 === 0
          ? "lg:-rotate-[1.2deg] lg:-translate-x-3"
          : "lg:rotate-[1.2deg] lg:translate-x-3"
      }`}
    >
      {/* Text Content */}
      <div className={`space-y-4 md:space-y-5 relative z-10 flex flex-col justify-center h-full ${idx % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}>
        <div>
          <p className="text-[13px] sm:text-[14px] font-semibold tracking-wide text-[#20A6A8] mb-2">
            {program.subtitle}
          </p>
          <h3 className="text-[26px] sm:text-[30px] lg:text-[34px] font-bold leading-[1.15] tracking-tight text-[#071518] mb-3">
            {program.title}
          </h3>
          <p className="text-[14px] sm:text-[15px] lg:text-[16px] font-medium leading-[1.6] text-slate-500">
            {program.description}
          </p>
        </div>
        
        <div className="space-y-2.5 pt-1">
          {program.highlights.map((highlight: string, hIdx: number) => (
            <div key={hIdx} className="flex items-center gap-3 text-[#0D1C2E]/80">
              <FaCheckCircle className="text-[#20A6A8] text-lg shrink-0" />
              <span className="text-[13px] sm:text-[14px] font-semibold leading-normal">{highlight}</span>
            </div>
          ))}
        </div>
        
        <div className="pt-3">
          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex items-center justify-center gap-2 bg-[#0D1C2E] hover:bg-[#20A6A8] text-white font-bold text-[14px] sm:text-[15px] leading-[1.2] rounded-full px-7 py-3.5 transition-all duration-300 shadow-lg hover:shadow-teal-glow hover:-translate-y-0.5 active:scale-[0.97] group"
          >
            Explore Program
            <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </Link>
        </div>
      </div>

      {/* Image - 50% split with 4/3 aspect ratio */}
      <div className={`hidden md:flex relative group z-10 w-full items-center justify-center ${idx % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
        <Link href={`/programs/${program.slug}`} className="block w-full overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5 transform transition-all duration-700 hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(32,166,168,0.2)] aspect-4/3 relative">
          <Image
            src={program.image}
            alt={program.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            draggable="false"
          />
        </Link>
      </div>
    </div>
  );
}
