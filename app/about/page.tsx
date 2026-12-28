import Image from 'next/image';
import Link from 'next/link';
import CompanyPhilosophy from './components/CompanyPhilosophy';

const focusAreas = [
    {
        num: "01",
        bg: "bg-[#EBF7F8]",
        title: "Artificial Intelligence & Machine Learning",
        desc: "Deep-dive training into neural networks, LLMs, Agentic AI workflows, and production MLOps pipelines.",
    },
    {
        num: "02",
        bg: "bg-[#F2EEFE]",
        title: "Data Science & Strategic Analytics",
        desc: "From Python & SQL data engineering to statistical modeling and executive BI storytelling.",
    },
    {
        num: "03",
        bg: "bg-[#EAF9F0]",
        title: "Climate Technology (Green Intelligence)",
        desc: "Carbon market decoding, ESG analytics, emissions modeling, and sustainability-driven data science.",
    },
    {
        num: "04",
        bg: "bg-[#FFF4E6]",
        title: "Foundation Learning for Future Founders",
        desc: "Beginner-friendly coding, computational thinking, and AI prototyping for school students and first-time builders.",
    },
];

export default function AboutPage() {
    return (
        <div className="bg-[#FFFFFF] min-h-screen pb-16 relative overflow-x-clip">
            {/* Soft Lavender Editorial Header Card for /about */}
            <section className="pt-26 sm:pt-28 lg:pt-32 pb-8 sm:pb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="rounded-4xl bg-[#F2EEFE] px-6 py-10 sm:px-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-8 text-left">
                            <h1 className="text-4xl sm:text-[46px] md:text-[54px] lg:text-[58px] font-bold leading-[1.06] tracking-[-0.03em] text-[#071518] mb-4">
                                About <br />
                                <span
                                    className="font-normal text-[#071518]"
                                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                                >
                                    TarkAI EdTech.
                                </span>
                            </h1>
                            <p className="text-[14.5px] sm:text-[17px] font-normal leading-[1.65] text-slate-600 max-w-2xl">
                                Democratizing practical AI, Data Science, and Climate Technology education in Surat through founder-led mentorship.
                            </p>
                        </div>
                        <div className="lg:col-span-4 hidden lg:flex justify-end">
                            <div className="relative w-36 h-36">
                                <Image
                                    src="/images/accents/accent-spark-prism.png"
                                    alt=""
                                    fill
                                    sizes="144px"
                                    className="object-contain drop-shadow-[0_16px_28px_rgba(124,58,237,0.16)]"
                                    unoptimized
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
                {/* Who We Are Showcase Card */}
                <div className="rounded-4xl bg-[#F5F5F7] p-6 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div className="lg:col-span-6 text-left">
                        <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#20A6A8] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
                            Who We Are
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.12] tracking-[-0.02em] text-[#071518] mb-4">
                            Bridging Academics &amp;{" "}
                            <span
                                className="font-normal"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                Real Industry.
                            </span>
                        </h2>
                        <p className="text-[14.5px] sm:text-[15.5px] font-normal leading-[1.7] text-slate-600 mb-4">
                            TarkAI EdTech Private Limited is an education technology company dedicated to democratizing intelligent career guidance and future-ready skills in Surat and across Gujarat.
                        </p>
                        <p className="text-[14.5px] sm:text-[15.5px] font-normal leading-[1.7] text-slate-600 mb-4">
                            Through our founder-led, mentor-driven approach led by IIIT Lucknow M.Sc. alumni, we equip students, professionals, and career switchers with practical expertise across AI, Data Science, and Climate Technology.
                        </p>
                        <div className="flex flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/team" className="text-[#20A6A8] hover:underline">Meet Our Leadership &amp; Mentors</Link>
                            <span className="text-slate-300" aria-hidden="true">|</span>
                            <Link href="/events" className="text-[#20A6A8] hover:underline">View Campus Events &amp; MoU</Link>
                            <span className="text-slate-300" aria-hidden="true">|</span>
                            <a href="https://enews.vnsgu.ac.in/news-details.php?nid=2628" target="_blank" rel="noopener noreferrer" className="text-[#20A6A8] hover:underline">VNSGU MoU Notice</a>
                        </div>
                    </div>
                    <div className="lg:col-span-6 relative aspect-video w-full rounded-3xl overflow-hidden bg-white shadow-ios">
                        <Image
                            src="/images/about/company-about.jpg"
                            alt="About TARK AI EdTech"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Vision & Mission Card with Generated 3D Illustration */}
                <div className="rounded-4xl bg-[#EBF7F8] p-6 sm:p-9 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div className="lg:col-span-5 relative h-60 sm:h-72 w-full">
                        <Image
                            src="/images/about/about-vision-3d.png"
                            alt="TARK AI Vision & Mission"
                            fill
                            sizes="(max-width: 1024px) 100vw, 420px"
                            className="object-contain drop-shadow-[0_20px_34px_rgba(7,21,24,0.18)]"
                            unoptimized
                        />
                    </div>

                    <div className="lg:col-span-7 space-y-6 text-left">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#071518] tracking-tight mb-2.5">
                                Our{" "}
                                <span
                                    className="font-normal"
                                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                                >
                                    Vision.
                                </span>
                            </h2>
                            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-slate-600">
                                To build a future-focused EdTech ecosystem that nurtures curiosity, critical thinking, and real-world problem solving — empowering learners to become confident engineers and ethical innovators beyond traditional certificates.
                            </p>
                        </div>

                        <div className="pt-5 border-t border-black/5">
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#071518] tracking-tight mb-2.5">
                                Our{" "}
                                <span
                                    className="font-normal"
                                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                                >
                                    Mission.
                                </span>
                            </h2>
                            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-slate-600">
                                To deliver concept-driven, industry-relevant AI education that moves beyond rote memorization — bridging academic theory and production engineering through small-batch, founder-led mentorship.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Core Focus Areas */}
                <div>
                    <div className="text-center max-w-3xl mx-auto mb-10">
                        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-[#071518] mb-3">
                            Core Focus <br />
                            <span
                                className="font-normal text-[#071518]"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                Areas.
                            </span>
                        </h2>
                        <p className="text-slate-500 text-[14px] sm:text-[15.5px] max-w-xl mx-auto">
                            Four structured pillars engineered for modern technology careers.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                        {focusAreas.map((area) => (
                            <div
                                key={area.num}
                                className={`rounded-3xl ${area.bg} p-6 sm:p-8 hover:-translate-y-1 transition-all duration-300`}
                            >
                                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#071518] font-bold text-xs shadow-2xs mb-4">
                                    {area.num}
                                </span>
                                <h3 className="text-lg sm:text-[21px] font-bold text-[#071518] tracking-tight mb-2">
                                    {area.title}
                                </h3>
                                <p className="text-[13.5px] sm:text-[14.5px] text-slate-600 leading-[1.6]">
                                    {area.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Interactive Company Philosophy Half-Circle Ring */}
                <CompanyPhilosophy />

                {/* Our Philosophy Dark Showcase Card with Generated 3D Illustration */}
                <div className="rounded-4xl bg-[#071518] p-6 sm:p-9 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div className="lg:col-span-7 text-left">
                        <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-[#6EE7DF] text-xs font-bold uppercase tracking-wider mb-4">
                            Our Philosophy
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.08] tracking-[-0.03em] text-white mb-4">
                            Why First, <br />
                            <span
                                className="font-normal text-[#6EE7DF]"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                Then How.
                            </span>
                        </h2>
                        <p className="text-slate-300 text-[14.5px] sm:text-[16px] leading-[1.7] mb-7 max-w-xl">
                            Every TarkAI track follows a structured <strong className="text-white font-semibold">Concept → Code → Case Studies</strong> progression — building deep engineering intuition before writing production code, in small batches with hands-on projects.
                        </p>
                        <Link
                            href="/programs"
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#20A6A8] text-[#071518] hover:text-white font-semibold text-sm sm:text-[15px] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                        >
                            <span>Explore Our Programs</span>
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                        </Link>
                    </div>

                    <div className="lg:col-span-5 relative h-60 sm:h-72 w-full">
                        <Image
                            src="/images/about/about-philosophy-3d.png"
                            alt="Concept to Code to Case Studies Philosophy"
                            fill
                            sizes="(max-width: 1024px) 100vw, 420px"
                            className="object-contain drop-shadow-[0_20px_36px_rgba(32,166,168,0.22)]"
                            unoptimized
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
