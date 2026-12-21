import { programs } from "@/data/programsData";
import { programJobRoles } from "@/data/programJobRoles";
import RoadmapViewer, { CompleteJourney } from "@/components/RoadmapViewer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { FaBook } from "@react-icons/all-files/fa/FaBook";
import { FaUserTie } from "@react-icons/all-files/fa/FaUserTie";
import { FaCode } from "@react-icons/all-files/fa/FaCode";
import { FaBullseye } from "@react-icons/all-files/fa/FaBullseye";
import { FaCalendarAlt } from "@react-icons/all-files/fa/FaCalendarAlt";
import { FaLayerGroup } from "@react-icons/all-files/fa/FaLayerGroup";
import MetaViewContent from "@/app/components/MetaViewContent";
import ApplyButton from "./ApplyButton";

export async function generateStaticParams() {
    return programs.map((program) => ({
        slug: program.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const program = programs.find(p => p.slug === slug);
    
    if (!program) {
        return {
            title: 'Program Not Found | TARK AI',
            description: 'The requested program could not be found.',
        };
    }

    const pageUrl = `https://tarkaiedtech.com/programs/${program.slug}`;
    const imageUrl = program.image
        ? (program.image.startsWith('http') ? program.image : `https://tarkaiedtech.com${program.image}`)
        : 'https://tarkaiedtech.com/Logo.png';
    const pageTitle = `${program.title} | TARK AI EdTech`;
    const pageDescription = program.description[0];

    return {
        title: pageTitle,
        description: pageDescription,
        keywords: [
            program.title,
            `${program.title} Surat`,
            `${program.title} Gujarat`,
            program.subtitle,
            "AI Course Surat",
            "Data Science Program Surat",
            "Machine Learning Course Gujarat",
            "TARK AI Programs"
        ],
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            title: pageTitle,
            description: pageDescription,
            url: pageUrl,
            siteName: "TARK AI EdTech",
            type: "website",
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: program.title,
                }
            ],
            locale: "en_IN",
        },
        twitter: {
            card: "summary_large_image",
            title: pageTitle,
            description: pageDescription,
            images: [imageUrl],
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
    };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const program = programs.find(p => p.slug === slug);

    if (!program) {
        notFound();
    }

    // JSON-LD structured data for the course
    const courseJsonLd = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": program.title,
      "description": program.description[0],
      "url": `https://tarkaiedtech.com/programs/${program.slug}`,
      "provider": {
        "@type": "EducationalOrganization",
        "name": "TARK AI EdTech Private Limited",
        "sameAs": "https://tarkaiedtech.com"
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Blended",
        "courseWorkload": program.duration
      }
    };

    const breadcrumbJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tarkaiedtech.com" },
        { "@type": "ListItem", "position": 2, "name": "Programs", "item": "https://tarkaiedtech.com/programs" },
        { "@type": "ListItem", "position": 3, "name": program.title, "item": `https://tarkaiedtech.com/programs/${program.slug}` }
      ]
    };

    return (
        <div className="bg-white min-h-screen">
            <MetaViewContent
                slug={program.slug}
                title={program.title}
                subtitle={program.subtitle}
                duration={program.duration}
                level={(program as { level?: string }).level}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />

            {/* Clean Light Hero Section matching Home Page */}
            <div className="relative pt-24 pb-10 sm:pt-30 sm:pb-14 lg:pt-34 lg:pb-16 overflow-hidden bg-[#FFFFFF]">
                <div
                    className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(32,166,168,0.08),transparent_60%)]"
                    aria-hidden="true"
                />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Back Link */}
                    <div className="mb-6 sm:mb-10">
                        <Link
                            href="/programs"
                            className="inline-flex items-center text-[13px] sm:text-[14px] font-semibold text-[#071518] hover:text-[#20A6A8] transition-colors bg-[#F5F5F7] hover:bg-[#EBF7F8] px-4 py-2 sm:px-5 sm:py-2.5 rounded-full"
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M15 19l-7-7 7-7" />
                            </svg>
                            Back to Programs
                        </Link>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start lg:items-center justify-between">
                        {/* Left Side Content */}
                        <div className="flex-1 max-w-3xl">
                            {(program as any).level && (
                                <div className="flex flex-wrap items-center gap-2.5 mb-4 sm:mb-5">
                                    <span className="inline-block px-4 py-1.5 rounded-full text-[#7C3AED] text-xs font-bold tracking-wider uppercase bg-[#F2EEFE]">
                                        Level: {(program as any).level}
                                    </span>
                                </div>
                            )}

                            <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518] mb-3">
                                {program.title}
                            </h1>
                            <h2
                                className="text-lg sm:text-xl lg:text-[26px] font-normal leading-snug text-[#20A6A8] mb-5 max-w-2xl"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                {program.subtitle}
                            </h2>

                            <div className="space-y-3 max-w-2xl mb-7">
                                {program.description.map((desc, i) => (
                                    <p key={i} className="text-[14.5px] sm:text-[16px] leading-[1.7] text-slate-600">
                                        {desc}
                                    </p>
                                ))}
                            </div>

                            {/* 4 Feature Pills */}
                            <div className="flex flex-wrap gap-2.5 sm:gap-3">
                                {[
                                    { icon: <FaBook className="text-[#20A6A8] text-sm sm:text-base" />, text: `${program.roadmap.length} Modules` },
                                    { icon: <FaUserTie className="text-[#20A6A8] text-sm sm:text-base" />, text: "Live Mentorship" },
                                    { icon: <FaCode className="text-[#20A6A8] text-sm sm:text-base" />, text: "Real Projects" },
                                    { icon: <FaBullseye className="text-[#20A6A8] text-sm sm:text-base" />, text: "Industry Ready" },
                                ].map((pill, idx) => (
                                    <div key={idx} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F5F5F7] text-[#071518]">
                                        {pill.icon}
                                        <span className="text-xs sm:text-[13.5px] font-semibold">{pill.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Side Program Details Card (#071518 iOS Dark Card) */}
                        <div className="w-full max-w-md mx-auto lg:mx-0 lg:w-92 shrink-0">
                            <div className="bg-[#071518] rounded-4xl p-6 sm:p-8 text-white shadow-[0_20px_50px_rgba(7,21,24,0.18)]">
                                <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-lg text-[#6EE7DF] bg-white/10 mb-4">
                                    {program.icon}
                                </div>

                                <h3 className="text-xl sm:text-[22px] font-bold leading-tight tracking-tight text-white mb-5">
                                    Program Details
                                </h3>

                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                                        <div className="flex items-center gap-2.5 text-slate-400">
                                            <FaCalendarAlt className="text-sm" />
                                            <span className="text-[13.5px] font-medium">Duration</span>
                                        </div>
                                        <span className="text-[13.5px] font-bold text-white">{program.duration}</span>
                                    </div>
                                    <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                                        <div className="flex items-center gap-2.5 text-slate-400">
                                            <FaBook className="text-sm" />
                                            <span className="text-[13.5px] font-medium">Modules</span>
                                        </div>
                                        <span className="text-[13.5px] font-bold text-white">{program.roadmap.length} Modules</span>
                                    </div>
                                    <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                                        <div className="flex items-center gap-2.5 text-slate-400">
                                            <FaUserTie className="text-sm" />
                                            <span className="text-[13.5px] font-medium">Mentorship</span>
                                        </div>
                                        <span className="text-[13.5px] font-bold text-white">Included</span>
                                    </div>
                                    <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                                        <div className="flex items-center gap-2.5 text-slate-400">
                                            <FaCode className="text-sm" />
                                            <span className="text-[13.5px] font-medium">Real-world Projects</span>
                                        </div>
                                        <span className="text-[13.5px] font-bold text-white">Yes</span>
                                    </div>
                                    {(program as any).level && (
                                        <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                                            <div className="flex items-center gap-2.5 text-slate-400">
                                                <FaLayerGroup className="text-sm" />
                                                <span className="text-[13.5px] font-medium">Level</span>
                                            </div>
                                            <span className="text-[13.5px] font-bold text-white">{(program as any).level}</span>
                                        </div>
                                    )}
                                </div>

                                <ApplyButton programTitle={program.title} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Body */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-8 space-y-10">
                {/* Content Side (Full Width) */}
                <div className="w-full">
                    <RoadmapViewer roadmap={program.roadmap} />
                </div>

                {/* Target Job Roles & Salary Scope */}
                {programJobRoles[program.slug] && (
                    <section className="py-4">
                        <div className="mb-8">
                            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EBF7F8] text-[#20A6A8] text-xs font-bold uppercase tracking-wider mb-3">
                                Career Outcomes
                            </span>
                            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold leading-[1.1] tracking-[-0.02em] text-[#071518]">
                                Roles You&apos;re{" "}
                                <span
                                    className="font-normal text-[#071518]"
                                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                                >
                                    Prepared For.
                                </span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {programJobRoles[program.slug].map((role, rIdx) => (
                                <div
                                    key={rIdx}
                                    className="rounded-3xl bg-white border border-slate-200/80 p-6 shadow-2xs hover:shadow-ios transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
                                >
                                    <div>
                                        <span className={`inline-block px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider mb-4 ${role.badgeStyle}`}>
                                            {role.badge}
                                        </span>
                                        <h3 className="text-lg sm:text-[19px] font-bold text-[#071518] tracking-tight mb-1.5">
                                            {role.title}
                                        </h3>
                                        <p className="text-[13.5px] text-slate-500 leading-[1.55] mb-5">
                                            {role.subtitle}
                                        </p>
                                    </div>

                                    <div className="pt-3.5 border-t border-slate-100 flex items-baseline gap-2">
                                        <span className="text-base sm:text-[17px] font-extrabold text-emerald-600">
                                            {role.salary}
                                        </span>
                                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                                            Avg Salary
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* The Complete Journey Section */}
            {program.benefits && (
                <CompleteJourney benefits={program.benefits} />
            )}
        </div>
    );
}
