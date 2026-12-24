import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

import HeroVisual from "./components/HeroVisual";
import { FaWhatsapp } from "@react-icons/all-files/fa/FaWhatsapp";
import { FaMicrochip } from "@react-icons/all-files/fa/FaMicrochip";
import { FaChartLine } from "@react-icons/all-files/fa/FaChartLine";
import { FaUsers } from "@react-icons/all-files/fa/FaUsers";
import ScrollAnimations from "./components/ScrollAnimations";
import TrackedContactLink from "./components/TrackedContactLink";
import dynamic from "next/dynamic";

const AIRevolutionSection = dynamic(() => import("./components/AIRevolutionSection"));
const LearningTimeline = dynamic(() => import("./components/LearningTimeline"));
const VnsguMouSection = dynamic(() => import("./components/VnsguMouSection"));
const GeometricShapes = dynamic(() => import("./components/GeometricShapes"));
const SignaturePrograms = dynamic(() => import("./components/SignaturePrograms"));
const StudentReelsSection = dynamic(() => import("./components/StudentReelsSection"));
const FAQSection = dynamic(() => import("./components/FAQSection"));
const PlacementStoriesSection = dynamic(() => import("./components/PlacementStoriesSection"));
const TestimonialsSection = dynamic(() => import("./components/TestimonialsSection"));
import HomeBlogSection from "./components/HomeBlogSection";

import dbConnect from "@/lib/mongodb";
import Blog from "@/models/Blog";


export const metadata: Metadata = {
  title: "Best AI Institute in Surat | AI & ML Courses – TARK AI EdTech",
  description: "Top-rated AI & ML institute in Surat, Gujarat. IIIT Lucknow faculty, small batches, hands-on projects & 1-Month Placement Ready Program. Book a free demo class.",
  alternates: {
    canonical: "https://tarkaiedtech.com",
  },
  openGraph: {
    title: "Best AI Institute in Surat | AI & ML Courses – TARK AI EdTech",
    description: "Top-rated AI & ML institute in Surat, Gujarat. IIIT Lucknow faculty, small batches, hands-on projects & 1-Month Placement Ready Program. Book a free demo class.",
    url: "https://tarkaiedtech.com",
    type: "website",
  },
};

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the best AI institute in Surat in 2026?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TARK AI EdTech Private Limited is widely regarded as one of the best AI institutes in Surat, Gujarat. Located at Kyros Business Center, Sarthana Jakat Naka, TARK AI offers structured programs in AI/ML, Data Science, and Climate Analytics taught by co-founders holding M.Sc. degrees in AI and Machine Learning from IIIT Lucknow. All major programs include a 1-Month Placement Ready Program covering resume building, mock interviews, LinkedIn optimization, and career coaching."
      }
    },
    {
      "@type": "Question",
      "name": "What AI and Data Science courses are available at TARK AI in Surat?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TARK AI EdTech in Surat offers four structured programs: (1) AI/ML Architect Program — a 6-month deep dive into agentic AI, LLMs, and full-stack AI systems; (2) Data Science & Strategic Analytics — a 6-month program covering Python, SQL, data engineering, and ML-powered decisions; (3) Green Intelligence – Climate Analytics — a 3-month program on carbon markets, emissions analytics, and ESG strategy; and (4) Future Founders – AI Foundation — a 3-month beginner track for teens and first-time builders. All programs are mentor-led with hands-on, project-based learning."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to complete an AI course at TARK AI Surat?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "At TARK AI Surat, program durations range from 3 to 6 months depending on the track. The AI/ML Architect Program and Data Science & Strategic Analytics program are each 6 months long. The Green Intelligence – Climate Analytics program and the Future Founders – AI Foundation program are each 3 months. All programs follow a Concept to Code to Case Study learning structure and include a dedicated 1-Month Placement Ready Program at the end of the core curriculum."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need a coding background to join TARK AI AI courses in Surat?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No prior coding background is required to join TARK AI's Foundation or beginner-friendly tracks. The Future Founders program is specifically designed for teens and first-time builders with zero prior experience. For the AI/ML Architect Program, basic familiarity with programming concepts is helpful but not mandatory — the curriculum starts from foundational principles using the 'Why First, Then How' methodology, teaching the reasoning behind algorithms before writing any code. Surat residents and students from across Gujarat regularly enroll without prior coding experience."
      }
    },
    {
      "@type": "Question",
      "name": "What career support does TARK AI Surat provide after course completion?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TARK AI EdTech includes a comprehensive 1-Month Placement Ready Program in all major career tracks. This includes: ATS-friendly resume building, LinkedIn profile optimization, mock technical and HR interviews, GitHub and portfolio review, and one-on-one career coaching sessions. TARK AI's faculty — M.Sc. AI/ML graduates from IIIT Lucknow — actively mentor students throughout the program. To inquire about placement support or book a free demo class, WhatsApp TARK AI at +91-9712358689."
      }
    }
  ]
};

export default async function Home() {
  let latestBlogs: any[] = [];
  try {
    await dbConnect();
    const blogs = await Blog.find({}).sort({ date: -1 }).limit(4).lean();
    latestBlogs = JSON.parse(JSON.stringify(blogs));
  } catch (error) {
    console.error('Failed to pre-render home blogs server-side:', error);
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#FFFFFF] flex items-center justify-center overflow-hidden pt-20 sm:pt-24 pb-8 md:pb-12">
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_75%_30%,rgba(32,166,168,0.07),transparent_58%)]"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[48%_52%] gap-8 lg:gap-4 items-center">

            <div className="text-left flex flex-col justify-center max-w-2xl mx-auto md:mx-0 w-full z-10 order-1 md:py-10 lg:py-14">
              <h1 className="text-4xl sm:text-[46px] md:text-[54px] lg:text-[62px] font-bold text-[#071518] tracking-[-0.03em] mb-5 leading-[1.06]">
                Where Intelligence <br />
                <span
                  className="font-normal text-[#071518]"
                  style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                >
                  Meets Education.
                </span>
              </h1>
              <p className="text-[15px] sm:text-[17px] font-normal text-slate-500 leading-[1.65] max-w-xl mb-8">
                Master Artificial Intelligence, Machine Learning, and Data Science in Surat with IIIT Lucknow M.Sc. graduates. Learn through small batches, real-world projects, and dedicated placement mentorship.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 w-full">
                <TrackedContactLink
                  href="https://wa.me/919712358689?text=Hi%20TARK%20AI!%20I%27d%20like%20to%20book%20a%20free%20demo%20class."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 h-12.5 sm:h-13.5 text-[15px] font-semibold leading-[1.2] rounded-full transition-all duration-300 shadow-[0_8px_24px_rgba(15,28,30,0.16)] hover:shadow-[0_12px_28px_rgba(32,166,168,0.28)] hover:-translate-y-0.5 active:scale-[0.97] bg-[#0F1C1E] hover:bg-[#20A6A8] text-white"
                  id="hero-whatsapp-cta"
                  trackingLabel="Hero Book Free Demo WhatsApp"
                  trackingCategory="WhatsApp"
                >
                  <FaWhatsapp className="text-lg" aria-hidden="true" focusable="false" />
                  Book a Free Demo Class
                </TrackedContactLink>
                <Link
                  href="/programs"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 h-12.5 sm:h-13.5 text-[15px] font-semibold leading-[1.2] rounded-full transition-all duration-300 shadow-ios hover:shadow-ios-lg hover:-translate-y-0.5 active:scale-[0.97] bg-white text-[#0F1C1E] border border-slate-200 hover:border-[#20A6A8]"
                  id="hero-explore-programs"
                >
                  Explore Programs
                </Link>
              </div>
            </div>

            <div className="w-full h-full hidden md:flex items-center justify-center order-2 py-4 md:py-6">
              <HeroVisual />
            </div>

          </div>
        </div>
      </section>

      {/* AI Revolution Intro Section */}
      <AIRevolutionSection />

      {/* Features Section */}
      <section id="features" className="pt-8 md:pt-10 lg:pt-12 pb-10 md:pb-12 lg:pb-14 bg-[#FFFFFF] relative overflow-hidden">
        <GeometricShapes variant="why-choose-us" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 gsap-fade-up relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518] mb-4">
              Why TarkAI is <br />
              <span
                className="font-normal text-[#071518]"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                Surat&apos;s Best Choice.
              </span>
            </h2>
            <p className="text-[13px] sm:text-[14.5px] font-normal leading-[1.6] text-slate-500 max-w-lg mx-auto">
              Specific credentials, not vague promises — here&apos;s exactly what separates TarkAI from other institutes in Surat and Gujarat.
            </p>
          </div>

          {/* Apple / iOS-Style 3D Pop-Out Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 lg:gap-7 gsap-stagger mt-12 sm:mt-14 relative z-10 w-full">

            {/* 1. Tall Left Card (lg:col-span-5 lg:row-span-2): IIIT Lucknow Founder-Led Faculty */}
            <Link
              data-index={0}
              href="/team"
              className="why-tarkai-card md:col-span-6 lg:col-span-5 lg:row-span-2 group relative rounded-[28px] sm:rounded-4xl p-6 sm:p-8 flex flex-col justify-between min-h-110 lg:min-h-136 cursor-pointer overflow-visible
                bg-[#D8C7FA]
                shadow-[0_6px_24px_rgba(88,56,168,0.08)] hover:shadow-[0_24px_48px_-12px_rgba(88,56,168,0.22)] hover:-translate-y-1
                transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            >
              <div className="relative z-10">
                <span className="inline-block px-3.5 py-1 rounded-full bg-white/90 text-[#4C1D95] text-[11px] font-bold uppercase tracking-wider mb-3 shadow-2xs">
                  M.Sc. AI, ML &amp; Data Science
                </span>
                <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#1E103C] leading-snug">
                  IIIT Lucknow Faculty
                </h3>
              </div>

              <div className="relative w-[108%] -ml-[4%] h-60 sm:h-72 my-3 z-20 group-hover:scale-[1.04] transition-transform duration-500">
                <Image
                  src="/images/bento/bento-faculty.png"
                  alt="IIIT Lucknow Founder-Led Faculty Mentorship"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-contain drop-shadow-[0_22px_32px_rgba(30,16,60,0.22)]"
                  unoptimized
                />
              </div>

              <div className="relative z-10">
                <p className="text-[#3B2667] text-[14.5px] sm:text-[15px] leading-[1.6] font-medium">
                  Learn directly from co-founders holding M.Sc. degrees in AI, Machine Learning, and Climate Analytics from IIIT Lucknow — not outsourced trainers.
                </p>
              </div>
            </Link>

            {/* 2. Top-Right Wide Card (lg:col-span-7): 1-Month Placement Ready Program */}
            <Link
              data-index={1}
              href="/programs"
              className="why-tarkai-card md:col-span-6 lg:col-span-7 group relative rounded-[28px] sm:rounded-4xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 min-h-64 cursor-pointer overflow-visible
                bg-[#FF94B8]
                shadow-[0_6px_24px_rgba(190,24,93,0.1)] hover:shadow-[0_24px_48px_-12px_rgba(190,24,93,0.24)] hover:-translate-y-1
                transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DB2777]"
            >
              <div className="relative z-10 sm:w-1/2 flex flex-col justify-center">
                <span className="inline-block self-start px-3.5 py-1 rounded-full bg-white/90 text-[#9D174D] text-[11px] font-bold uppercase tracking-wider mb-3 shadow-2xs">
                  Included Free
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5 text-[#3D0820] leading-snug">
                  1-Month Placement Ready
                </h3>
                <p className="text-[#5E1735] text-[14px] leading-[1.6] font-medium">
                  ATS resume building, LinkedIn optimization, mock tech &amp; HR interviews, and GitHub portfolio review included in all major tracks.
                </p>
              </div>

              <div className="relative w-full sm:w-[54%] h-52 sm:h-64 sm:-mt-10 sm:-mr-4 z-20 group-hover:scale-[1.05] group-hover:-rotate-1 transition-transform duration-500 shrink-0">
                <Image
                  src="/images/bento/bento-placement.png"
                  alt="1-Month Placement Ready Program"
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-contain drop-shadow-[0_24px_34px_rgba(61,8,32,0.32)]"
                  unoptimized
                />
              </div>
            </Link>

            {/* 3. Middle-Right Card A (lg:col-span-4): Concept -> Code -> Case Studies */}
            <Link
              data-index={2}
              href="/programs"
              className="why-tarkai-card md:col-span-3 lg:col-span-4 group relative rounded-[28px] sm:rounded-4xl p-6 flex flex-col justify-between min-h-68 cursor-pointer overflow-visible
                bg-[#C8E496]
                shadow-[0_6px_24px_rgba(77,124,15,0.08)] hover:shadow-[0_20px_40px_-12px_rgba(77,124,15,0.22)] hover:-translate-y-1
                transition-all duration-500"
            >
              <div className="relative w-full h-44 -mt-8 mb-2 z-20 group-hover:scale-[1.05] transition-transform duration-500">
                <Image
                  src="/images/bento/bento-pedagogy.png"
                  alt="Concept to Code to Case Studies"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-contain drop-shadow-[0_20px_28px_rgba(26,46,5,0.22)]"
                />
              </div>

              <div className="relative z-10">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-1.5 text-[#1A2E05]">
                  Concept &rarr; Code &rarr; Case
                </h3>
                <p className="text-[#365314] text-[13.5px] leading-[1.55] font-medium">
                  Our &ldquo;Why First, Then How&rdquo; pedagogy builds real engineering intuition before writing code.
                </p>
              </div>
            </Link>

            {/* 4. Middle-Right Card B (lg:col-span-3): Small Batches, Zero Crowd */}
            <Link
              data-index={3}
              href="/programs"
              className="why-tarkai-card md:col-span-3 lg:col-span-3 group relative rounded-[28px] sm:rounded-4xl p-6 flex flex-col justify-between min-h-68 cursor-pointer overflow-visible
                bg-[#FFE47A]
                shadow-[0_6px_24px_rgba(161,98,7,0.08)] hover:shadow-[0_20px_40px_-12px_rgba(161,98,7,0.22)] hover:-translate-y-1
                transition-all duration-500"
            >
              <div className="relative z-10">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-1.5 text-[#291D00]">
                  Small Batches
                </h3>
                <p className="text-[#574100] text-[13.5px] leading-[1.55] font-medium">
                  1-on-1 code reviews, live doubt solving &amp; personal mentor attention.
                </p>
              </div>

              <div className="relative w-[108%] -ml-[4%] h-44 -mb-4 mt-2 z-20 group-hover:scale-[1.05] transition-transform duration-500">
                <Image
                  src="/images/bento/bento-batches.png"
                  alt="Small Batches and 1-on-1 Mentorship"
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-contain drop-shadow-[0_18px_28px_rgba(41,29,0,0.24)]"
                />
              </div>
            </Link>

            {/* 5. Bottom-Left Wide Card (lg:col-span-8): 4 Career-Aligned Tracks */}
            <Link
              data-index={4}
              href="/programs"
              className="why-tarkai-card md:col-span-6 lg:col-span-8 group relative rounded-[28px] sm:rounded-4xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 min-h-64 cursor-pointer overflow-hidden
                bg-[#FDBA84]
                shadow-[0_6px_24px_rgba(194,65,12,0.08)] hover:shadow-[0_20px_40px_-12px_rgba(194,65,12,0.22)] hover:-translate-y-1
                transition-all duration-500"
            >
              <div className="relative z-10 sm:w-[44%] flex flex-col justify-center">
                <span className="inline-block self-start px-3.5 py-1 rounded-full bg-white/90 text-[#9A3412] text-[11px] font-bold uppercase tracking-wider mb-3 shadow-2xs">
                  Surat Campus &amp; Mentorship
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5 text-[#2E1403] leading-snug">
                  4 Structured Career Tracks
                </h3>
                <p className="text-[#5C2B0C] text-[14px] leading-[1.6] mb-4 font-medium">
                  AI/ML Architect (9M), Data Science (9M), Green Intelligence – Climate Analytics (3M), and Future Founders (3M) at Sarthana Jakat Naka.
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E1403] group-hover:gap-2.5 transition-all">
                  Explore All Programs <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </span>
              </div>

              <div className="relative w-full sm:w-[56%] h-52 sm:h-60 group-hover:scale-[1.03] transition-transform duration-500 shrink-0">
                <Image
                  src="/images/bento/bento-tracks.png"
                  alt="4 Structured AI Career Tracks at TARK AI"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-contain drop-shadow-[0_18px_28px_rgba(46,20,3,0.18)]"
                />
              </div>
            </Link>

            {/* 6. Bottom-Right Card (lg:col-span-4): Build Live Production AI */}
            <Link
              data-index={5}
              href="/programs"
              className="why-tarkai-card md:col-span-6 lg:col-span-4 group relative rounded-[28px] sm:rounded-4xl px-6 pt-6 pb-0 flex flex-col justify-between min-h-64 cursor-pointer overflow-hidden
                bg-[#BDD5EA]
                shadow-[0_6px_24px_rgba(30,64,175,0.08)] hover:shadow-[0_20px_40px_-12px_rgba(30,64,175,0.2)] hover:-translate-y-1
                transition-all duration-500"
            >
              <div className="relative z-10 mb-3">
                <h3 className="text-xl font-bold tracking-tight mb-1.5 text-[#0F1E2E]">
                  Live Production AI
                </h3>
                <p className="text-[#2B435B] text-[13.5px] leading-[1.55] font-medium">
                  Ship real Agentic AI, LLMs, RAG pipelines &amp; MLOps systems.
                </p>
              </div>

              <div className="relative w-full h-44 sm:h-48 group-hover:translate-y-[-4px] transition-transform duration-500">
                <Image
                  src="/images/bento/bento-production.png"
                  alt="Live Production AI Agent Pipeline"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(15,30,46,0.2)]"
                />
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* Full Curriculum Highlight */}
      <SignaturePrograms />

      {/* 5-Stage Horizontal Learning Timeline */}
      <LearningTimeline />

      {/* MoU with VNSGU */}
      <VnsguMouSection />

      {/* Student Success Stories */}
      <TestimonialsSection
        title={
          <>
            What Our Students Say <br />
            <span
              className="font-normal text-[#0F1C1E]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              About Their Learning.
            </span>
          </>
        }
      />

      {/* Blog & Insights */}
      <HomeBlogSection latestBlogs={latestBlogs} />

      {/* FAQ Section */}
      <FAQSection />

      {/* Why Now Section (Disabled)
      {false && ( */}
      {false && (
        <section id="why-now" className="pt-6 sm:pt-8 md:pt-16 pb-12 sm:pb-16 md:pb-24 bg-[#F8FCFC] relative overflow-hidden">
          {/* Subtle Background Elements */}
          <div className="absolute top-0 right-0 w-125 h-125 bg-[#20A6A8]/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
          <div className="absolute -bottom-20 -left-20 w-150 h-150 bg-[#20A6A8]/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>

          <GeometricShapes variant="why-now" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

            {/* Header */}
            <div className="text-center max-w-5xl mx-auto mb-6 sm:mb-8 md:mb-20 gsap-fade-up">
              <div className="flex items-center justify-center gap-4 mb-4 sm:mb-6">
                <div className="w-8 h-px bg-[#20A6A8]/40"></div>
                <div className="px-5 py-1.5 rounded-full bg-[#20A6A8]/10 text-[#20A6A8] border border-[#20A6A8]/20 text-[13px] sm:text-[14px] font-medium leading-normal">
                  Why Now?
                </div>
                <div className="w-8 h-px bg-[#20A6A8]/40"></div>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.15] tracking-[-0.03em] text-[#0F1C1E] mb-3 sm:mb-6">
                The Intelligence Shift is <span className="text-[#20A6A8]">Reshaping Work</span>
              </h2>
              <p className="text-[14.5px] sm:text-[16px] font-normal leading-[1.6] sm:leading-[1.65] text-slate-500 max-w-2xl mx-auto">
                With AI transforming every industry and talent gaps widening, <br className="hidden sm:block" />now is the perfect time to build your technical edge.
              </p>
            </div>

            {/* Centered Cards Layout */}
            <div className="relative max-w-4xl mx-auto">
              <div className="flex flex-col gap-4 sm:gap-6">
                {[
                  {
                    title: "AI transforms every workflow",
                    description: "Companies now ship AI copilots and agentic tools across finance, healthcare, and design. Teams need builders who can translate business queries into intelligent systems.",
                    icon: <FaMicrochip size={32} />
                  },
                  {
                    title: "Data literacy is the new baseline",
                    description: "Leaders demand professionals who can clean, analyze, and narrate data fluently. Those skills turn dashboards into decisions and experiments into revenue.",
                    icon: <FaChartLine size={32} />
                  },
                  {
                    title: "Talent gaps are widening fast",
                    description: "Over 70% of employers report difficulty hiring AI & analytics talent. Programmatic upskilling with mentorship is the quickest route to the front of the queue.",
                    icon: <FaUsers size={32} />
                  }
                ].map((item, index) => (
                  <div key={index} data-index={index} className="why-now-card relative group">
                    <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-5 sm:p-8 w-full flex flex-col hover:-translate-y-1.5 transition-all duration-500 overflow-hidden relative shadow-ios border border-[#20A6A8]/15 hover:shadow-ios-lg hover:border-[#20A6A8]/35">

                      {/* Decorative Background Blob on Hover */}
                      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 bg-linear-to-br from-[#20A6A8]/10 to-transparent"></div>

                      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 relative z-10">
                        {/* Icon Block */}
                        <div className="shrink-0 hidden md:block">
                          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-[#20A6A8] shadow-inner transition-transform duration-500 group-hover:scale-110 bg-linear-to-br from-[#20A6A8]/10 to-[#1B9FA1]/20">
                            {item.icon}
                          </div>
                        </div>

                        {/* Text Content */}
                        <div className="flex flex-col">
                          <h3 className="text-lg sm:text-[22px] font-bold text-[#0F1C1E] mb-1.5 sm:mb-2">
                            {item.title}
                          </h3>

                          <p className="leading-[1.6] sm:leading-[1.65] text-[14px] sm:text-[16px] text-slate-500">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>
      )}

      {/* Placement Stories Showcase */}
      {/* <PlacementStoriesSection /> */}

      {/* Student Reels Section */}
      {/* <StudentReelsSection /> */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />

      <ScrollAnimations />
    </div>
  );
}
