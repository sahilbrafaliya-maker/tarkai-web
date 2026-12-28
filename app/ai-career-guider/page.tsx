import { Metadata } from "next";
import Link from "next/link";
import { FaBrain } from "@react-icons/all-files/fa/FaBrain";
import { FaChartLine } from "@react-icons/all-files/fa/FaChartLine";
import { FaMapMarkedAlt } from "@react-icons/all-files/fa/FaMapMarkedAlt";

export const metadata: Metadata = {
    keywords: [
        "AI career guidance",
        "AI career roadmap",
        "how to become an AI engineer",
        "data science roadmap",
        "AI skills 2027",
        "career after 12th in AI",
    ],
    title: {
        absolute: "AI Career Guidance & Learning Roadmaps | TARK AI",
    },
    description:
        "Get practical AI, Machine Learning, and Data Science career guidance, skill mapping, and step-by-step learning roadmaps from TARK AI EdTech mentors in Surat.",
    alternates: {
        canonical: "https://tarkaiedtech.com/ai-career-guider",
    },
    openGraph: {
        title: "AI Career Guidance & Learning Roadmaps | TARK AI",
        description:
            "Get practical AI, Machine Learning, and Data Science career guidance, skill mapping, and step-by-step learning roadmaps from TARK AI EdTech mentors in Surat.",
        url: "https://tarkaiedtech.com/ai-career-guider",
        siteName: "TARK AI EdTech",
        locale: "en_IN",
        type: "website",
        images: [
            {
                url: "/images/about/company-about.jpg",
                width: 1024,
                height: 768,
                alt: "TARK AI Career Guidance in Surat",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AI Career Guidance & Learning Roadmaps | TARK AI",
        description:
            "Get practical AI, Machine Learning, and Data Science career guidance, skill mapping, and step-by-step learning roadmaps from TARK AI EdTech mentors in Surat.",
        images: ["/images/about/company-about.jpg"],
    },
};

const guiderJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://tarkaiedtech.com/ai-career-guider#webpage",
    "url": "https://tarkaiedtech.com/ai-career-guider",
    "name": "AI Career Guidance & Learning Roadmaps | TARK AI",
    "inLanguage": "en-IN",
    "isPartOf": { "@id": "https://tarkaiedtech.com/#website" },
    "about": { "@id": "https://tarkaiedtech.com/#organization" },
    "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tarkaiedtech.com" },
            { "@type": "ListItem", "position": 2, "name": "AI Career Guidance", "item": "https://tarkaiedtech.com/ai-career-guider" },
        ],
    },
};

export default function AICareerGuiderPage() {
    return (
        <div className="min-h-screen bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(guiderJsonLd) }}
            />
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-brand-lightest overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-[42px] sm:text-[48px] lg:text-[60px] font-bold leading-[1.15] tracking-[-0.03em] text-brand-darkest mb-6 animate-fade-in-up">
                        AI Career Guidance Portal <br />
                        <span className="text-brand-accent">for Your Future</span>
                    </h1>
                    <p className="text-[18px] sm:text-[20px] font-normal leading-[1.65] text-gray-700 max-w-3xl mx-auto mb-10 animate-fade-in-up delay-100">
                        Speak with TARK AI mentors in Surat to map your current background, compare AI &amp; Data Science tracks, and plan a step-by-step learning roadmap.
                    </p>
                    <div className="animate-fade-in-up delay-200 flex flex-wrap justify-center gap-4">
                        <Link
                            href="/contact"
                            className="inline-block px-8 py-4 bg-brand-accent text-white font-bold text-[16px] sm:text-[18px] rounded-full shadow-teal-glow hover:bg-brand-dark transition-all duration-300 transform hover:scale-105 active:scale-[0.97]"
                        >
                            Book Career Counseling
                        </Link>
                        <Link
                            href="/blog/ai-ml-roadmap-2027-for-beginners"
                            className="inline-block px-8 py-4 bg-white text-brand-darkest font-bold text-[16px] sm:text-[18px] rounded-full border border-slate-200 hover:border-brand-accent transition-all duration-300"
                        >
                            Read AI/ML Roadmap
                        </Link>
                    </div>
                </div>

                {/* Background blobs */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-brand-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="absolute top-10 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-12 text-center">
                        <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 group">
                            <div className="w-16 h-16 mx-auto bg-brand-lightest text-brand-accent rounded-full flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                                <FaBrain />
                            </div>
                            <h2 className="text-[22px] sm:text-[24px] lg:text-[26px] font-bold text-brand-darkest mb-4">Skill &amp; Goal Mapping</h2>
                            <p className="text-[15px] sm:text-[16px] font-normal leading-[1.65] text-gray-600">
                                Review your academic background, coding comfort, and career goals to shortlist the right AI, Data Science, Python, or SQL track.
                            </p>
                        </div>
                        <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 group">
                            <div className="w-16 h-16 mx-auto bg-brand-lightest text-brand-accent rounded-full flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                                <FaMapMarkedAlt />
                            </div>
                            <h2 className="text-[22px] sm:text-[24px] lg:text-[26px] font-bold text-brand-darkest mb-4">Structured Roadmap</h2>
                            <p className="text-[15px] sm:text-[16px] font-normal leading-[1.65] text-gray-600">
                                Follow a clear Concept to Code to Case Studies progression tailored for school students, graduates, and working professionals.
                            </p>
                        </div>
                        <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 group">
                            <div className="w-16 h-16 mx-auto bg-brand-lightest text-brand-accent rounded-full flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                                <FaChartLine />
                            </div>
                            <h2 className="text-[22px] sm:text-[24px] lg:text-[26px] font-bold text-brand-darkest mb-4">Mentor Feedback</h2>
                            <p className="text-[15px] sm:text-[16px] font-normal leading-[1.65] text-gray-600">
                                Discuss project portfolios, GitHub structure, and role expectations directly with IIIT Lucknow M.Sc. alumni mentors.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-brand-dark text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-bold leading-[1.15] tracking-[-0.03em] mb-6">Ready to Plan Your Next Step?</h2>
                    <p className="text-[18px] sm:text-[20px] font-normal leading-[1.65] text-brand-light/80 mb-10">
                        Book a free 3-day demo or explore our 11 programs in Surat, Gujarat to see which track fits your goals.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/contact"
                            className="inline-block px-10 py-4 bg-brand-accent text-white font-bold text-[16px] sm:text-[18px] rounded-full hover:bg-white hover:text-brand-accent transition-all duration-300 shadow-lg"
                        >
                            Book Free Demo
                        </Link>
                        <Link
                            href="/programs"
                            className="inline-block px-10 py-4 bg-white/10 text-white font-bold text-[16px] sm:text-[18px] rounded-full border border-white/25 hover:bg-white hover:text-brand-dark transition-all duration-300"
                        >
                            Explore Programs
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
