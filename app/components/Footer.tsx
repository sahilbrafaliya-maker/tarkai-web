"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaLinkedin } from "@react-icons/all-files/fa/FaLinkedin";
import { FaInstagram } from "@react-icons/all-files/fa/FaInstagram";
import { FaWhatsapp } from "@react-icons/all-files/fa/FaWhatsapp";
import { FaYoutube } from "@react-icons/all-files/fa/FaYoutube";
import { FaFacebook } from "@react-icons/all-files/fa/FaFacebook";
import { FaPhoneAlt } from "@react-icons/all-files/fa/FaPhoneAlt";
import { trackMetaEvent } from "@/lib/metaPixel";
import { openAdmissionPopup } from "./AdmissionPopup";

export default function Footer() {
    const pathname = usePathname();
    const isContactPage = pathname === "/contact";

    const scrollToTop = () => {
        if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <footer className="bg-white p-4 sm:p-6">
            <div className="w-full rounded-4xl bg-[#071518] text-white px-6 sm:px-10 lg:px-16 pt-12 sm:pt-16 pb-8 relative overflow-hidden border border-[#20A6A8]/15">
                {/* Subtle Ambient Glow */}
                <div className="absolute -top-28 right-0 w-96 h-96 bg-[#20A6A8]/10 rounded-full blur-[120px] pointer-events-none" />

                {/* Top Statement + Pill CTA Row */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
                    <div className="max-w-2xl">
                        <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold leading-[1.15] tracking-[-0.03em] text-white mb-3">
                            Empowering the next generation of AI leaders with world-class education and career support.
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-400">
                            Structured AI/ML, Data Science, Climate Analytics &amp; Foundation programs in Surat, Gujarat.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        {isContactPage ? (
                            <button
                                type="button"
                                onClick={() => openAdmissionPopup()}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#EAF7F7] text-[#071518] text-sm font-semibold transition-all duration-300 active:scale-[0.97] cursor-pointer"
                            >
                                <span>Inquire Now</span>
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                            </button>
                        ) : (
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#EAF7F7] text-[#071518] text-sm font-semibold transition-all duration-300 active:scale-[0.97]"
                            >
                                <span>Contact Us</span>
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                            </Link>
                        )}
                        <a
                            href="tel:+919712358689"
                            onClick={() => trackMetaEvent("Contact", { content_name: "Footer Phone", content_category: "Phone Call" })}
                            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-white/25 hover:border-[#20A6A8] text-white hover:text-[#9FEFFF] text-sm font-semibold transition-all duration-300 active:scale-[0.97]"
                        >
                            <FaPhoneAlt className="text-xs text-[#20A6A8]" aria-hidden="true" />
                            <span>+91 97123 58689</span>
                        </a>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 my-10 sm:my-12 relative z-10" />

                {/* 5-Column Directory Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
                    {/* Col 1: VISIT */}
                    <div className="col-span-2 sm:col-span-1 space-y-3.5">
                        <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400">
                            VISIT
                        </h3>
                        <a
                            href="https://maps.app.goo.gl/HPFQeGcfNR1dZpMT8"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-[15px] leading-[1.65] text-slate-200 hover:text-[#9FEFFF] transition-colors"
                        >
                            Kyros Business Center, 404 &amp; 405, Sarthana Jakat Naka, Surat, Gujarat 395013 &#8599;
                        </a>
                        <p className="text-[13.5px] text-slate-400 leading-[1.6]">
                            IIIT Lucknow M.Sc. Alumni Mentors &bull; Mon&ndash;Sat, 10:00 AM&ndash;6:00 PM IST.
                        </p>
                    </div>

                    {/* Col 2: PROGRAMS */}
                    <div className="space-y-3.5">
                        <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400">
                            PROGRAMS
                        </h3>
                        <ul className="space-y-2 text-[14px] text-slate-200">
                            <li><Link href="/programs/ai-ml-architect-program" className="hover:text-[#9FEFFF] transition-colors">AI / ML Architect</Link></li>
                            <li><Link href="/programs/data-science-strategic-analytics" className="hover:text-[#9FEFFF] transition-colors">Data Science &amp; Analytics</Link></li>
                            <li><Link href="/programs/green-intelligence-climate-analytics" className="hover:text-[#9FEFFF] transition-colors">Green Intelligence</Link></li>
                            <li><Link href="/programs/future-founders-ai-foundation" className="hover:text-[#9FEFFF] transition-colors">Future Founders</Link></li>
                            <li><Link href="/programs/generative-ai-llms" className="hover:text-[#9FEFFF] transition-colors">Generative AI &amp; LLMs</Link></li>
                            <li><Link href="/programs/ai-agents-automation" className="hover:text-[#9FEFFF] transition-colors">AI Agents &amp; Automation</Link></li>
                            <li><Link href="/programs/python-foundation" className="hover:text-[#9FEFFF] transition-colors">Python Foundation</Link></li>
                            <li><Link href="/programs/advanced-python" className="hover:text-[#9FEFFF] transition-colors">Advanced Python</Link></li>
                            <li><Link href="/programs/sql-dbms" className="hover:text-[#9FEFFF] transition-colors">SQL + DBMS</Link></li>
                            <li><Link href="/programs/advanced-sql-dbms" className="hover:text-[#9FEFFF] transition-colors">Advanced SQL + DBMS</Link></li>
                            <li><Link href="/programs/professional-data-analytics" className="hover:text-[#9FEFFF] transition-colors">Professional Data Analytics</Link></li>
                            <li><Link href="/programs" className="text-[#6EE7DF] hover:text-[#9FEFFF] font-semibold transition-colors">View All 11 Programs</Link></li>
                        </ul>
                    </div>

                    {/* Col 3: INSTITUTE */}
                    <div className="space-y-3.5">
                        <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400">
                            INSTITUTE
                        </h3>
                        <ul className="space-y-2.5 text-[15px] text-slate-200">
                            <li><Link href="/about" className="hover:text-[#9FEFFF] transition-colors">About Us</Link></li>
                            <li><Link href="/team" className="hover:text-[#9FEFFF] transition-colors">Our Team</Link></li>
                            <li><Link href="/events" className="hover:text-[#9FEFFF] transition-colors">Events</Link></li>
                            <li><Link href="/blog" className="hover:text-[#9FEFFF] transition-colors">Blogs &amp; Insights</Link></li>
                            <li><Link href="/ai-career-guider" className="hover:text-[#9FEFFF] transition-colors">AI Career Guidance</Link></li>
                            <li><Link href="/contact" className="hover:text-[#9FEFFF] transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Col 4: CONNECT */}
                    <div className="space-y-3.5">
                        <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400">
                            CONNECT
                        </h3>
                        <ul className="space-y-2.5 text-[15px] text-slate-200">
                            <li>
                                <a href="https://www.linkedin.com/company/tarkai-edtech-private-limited" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-[#9FEFFF] transition-colors">
                                    <FaLinkedin className="text-base text-[#20A6A8]" /> LinkedIn
                                </a>
                            </li>
                            <li>
                                <a href="https://www.instagram.com/tarkaiedtech/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-[#9FEFFF] transition-colors">
                                    <FaInstagram className="text-base text-[#20A6A8]" /> Instagram
                                </a>
                            </li>
                            <li>
                                <a href="https://www.youtube.com/@TarkAIEdTech" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-[#9FEFFF] transition-colors">
                                    <FaYoutube className="text-base text-[#20A6A8]" /> YouTube
                                </a>
                            </li>
                            <li>
                                <a href="https://www.facebook.com/tarkaiedtech" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-[#9FEFFF] transition-colors">
                                    <FaFacebook className="text-base text-[#20A6A8]" /> Facebook
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Col 5: SAY HELLO */}
                    <div className="space-y-3.5">
                        <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400">
                            SAY HELLO
                        </h3>
                        <ul className="space-y-2.5 text-[15px] text-slate-200">
                            <li>
                                <a href="mailto:info@tarkaiedtech.com" className="hover:text-[#9FEFFF] transition-colors break-all">
                                    info@tarkaiedtech.com
                                </a>
                            </li>
                            <li>
                                <a href="tel:+919712358689" className="inline-flex items-center gap-2.5 hover:text-[#9FEFFF] transition-colors">
                                    <FaPhoneAlt className="text-sm text-[#20A6A8]" /> +91 97123 58689
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://wa.me/919712358689?text=Hi%20TARK%20AI!%20I%27d%20like%20to%20book%20a%20free%20demo%20class."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackMetaEvent("Contact", { content_name: "Footer WhatsApp", content_category: "WhatsApp" })}
                                    className="inline-flex items-center gap-2.5 hover:text-[#9FEFFF] transition-colors"
                                >
                                    <FaWhatsapp className="text-base text-[#20A6A8]" /> WhatsApp &#8599;
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Giant Brand Wordmark */}
                <div className="mt-12 sm:mt-16 pt-2 relative z-10 overflow-hidden">
                    <div className="text-[clamp(2.8rem,12vw,9.25rem)] font-bold tracking-[-0.04em] leading-[0.9] text-[#EAF7F7] select-none whitespace-nowrap">
                        TarkAI EdTech
                    </div>
                </div>

                {/* Bottom Legal Bar */}
                <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-slate-400 relative z-10">
                    <p>&copy; {new Date().getFullYear()} TARK AI EdTech Private Limited. All rights reserved.</p>
                    <div className="flex items-center gap-5 flex-wrap justify-center">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
