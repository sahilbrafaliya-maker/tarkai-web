"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FaBuilding } from "@react-icons/all-files/fa/FaBuilding";
import { FaMapMarkerAlt } from "@react-icons/all-files/fa/FaMapMarkerAlt";
import { FaLinkedinIn } from "@react-icons/all-files/fa/FaLinkedinIn";
import { FaInstagram } from "@react-icons/all-files/fa/FaInstagram";
import { FaYoutube } from "@react-icons/all-files/fa/FaYoutube";
import { FaWhatsapp } from "@react-icons/all-files/fa/FaWhatsapp";
import { trackMetaEvent } from "@/lib/metaPixel";

export default function ContactPage() {
    const [iframeLoaded, setIframeLoaded] = useState(false);
    const [showZoomMessage, setShowZoomMessage] = useState(false);
    const [isCtrlPressed, setIsCtrlPressed] = useState(false);
    const [isMapActive, setIsMapActive] = useState(false);
    const zoomTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Control' || e.ctrlKey) setIsCtrlPressed(true);
        };
        const handleKeyUp = (e: KeyboardEvent) => {
            if (e.key === 'Control' || !e.ctrlKey) setIsCtrlPressed(false);
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    const handleMapWheel = (e: React.WheelEvent) => {
        if (!e.ctrlKey && !isMapActive) {
            setShowZoomMessage(true);
            if (zoomTimeoutRef.current) clearTimeout(zoomTimeoutRef.current);
            zoomTimeoutRef.current = setTimeout(() => {
                setShowZoomMessage(false);
            }, 1200);
        }
    };

    const socialLinks = [
        {
            label: "LinkedIn",
            href: "https://www.linkedin.com/company/tarkai-edtech-private-limited",
            icon: <FaLinkedinIn className="w-3.5 h-3.5" />,
        },
        {
            label: "Instagram",
            href: "https://www.instagram.com/tarkaiedtech/",
            icon: <FaInstagram className="w-3.5 h-3.5" />,
        },
        {
            label: "YouTube",
            href: "https://www.youtube.com/@TarkAIEdTech",
            icon: <FaYoutube className="w-3.5 h-3.5" />,
        },
        {
            label: "WhatsApp",
            href: "https://wa.me/919712358689?text=Hi%20TarkAI!%20I%27d%20like%20to%20book%20a%20free%20demo%20class.",
            icon: <FaWhatsapp className="w-3.5 h-3.5" />,
        },
    ];

    return (
        <div className="bg-[#FFFFFF] min-h-screen pb-16 relative overflow-x-clip">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36">
                {/* Editorial Split Header: Title (Left) + Description (Right) */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 mb-10 sm:mb-12">
                    <h1 className="text-4xl sm:text-[46px] md:text-[52px] lg:text-[56px] font-bold leading-[1.06] tracking-[-0.03em] text-[#071518] text-left">
                        Visit Our <br />
                        <span
                            className="font-normal text-[#071518]"
                            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                        >
                            Headquarters.
                        </span>
                    </h1>
                    <p className="text-[14.5px] sm:text-[16px] font-normal leading-[1.6] text-slate-500 max-w-md md:text-right">
                        Drop by for a comprehensive campus tour or a face-to-face career consultation with our IIIT Lucknow mentors.
                    </p>
                </div>

                {/* Main 2-Column Layout: Map Left + "Come find us." Card Right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                    {/* Left: Interactive Google Map */}
                    <div
                        className="lg:col-span-7 bg-[#F5F5F7] rounded-4xl overflow-hidden h-96 lg:h-auto min-h-105 w-full relative shadow-ios"
                        onMouseLeave={() => setIsMapActive(false)}
                    >
                        <div
                            className={`absolute inset-0 z-20 transition-colors duration-300 flex items-center justify-center rounded-4xl ${
                                showZoomMessage ? 'bg-black/60' : 'bg-transparent'
                            } ${isCtrlPressed || isMapActive ? 'pointer-events-none' : 'pointer-events-auto'}`}
                            onWheel={handleMapWheel}
                            onClick={() => setIsMapActive(true)}
                        >
                            <div className={`text-white text-[15px] font-medium tracking-wide transition-opacity duration-300 ${showZoomMessage ? 'opacity-100' : 'opacity-0'}`}>
                                Use ctrl + scroll to zoom the map
                            </div>
                        </div>

                        {!iframeLoaded && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 font-medium z-0 bg-[#F5F5F7] rounded-4xl">
                                <div className="w-8 h-8 border-3 border-slate-200 border-t-[#20A6A8] rounded-full animate-spin mb-3" />
                                Loading Map...
                            </div>
                        )}

                        <iframe
                            title="TARK AI EdTech Surat Campus Location Map"
                            src="https://maps.google.com/maps?q=TarkAI+Edtech+Pvt.+Ltd.+Surat&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            style={{ border: 0, width: '100%', height: '100%' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className={`relative z-10 transition-opacity duration-500 rounded-4xl ${iframeLoaded ? 'opacity-100' : 'opacity-0'}`}
                            onLoad={() => setIframeLoaded(true)}
                        />
                    </div>

                    {/* Right: "Come find us." Card */}
                    <div className="lg:col-span-5 rounded-4xl bg-[#F5F5F7] p-7 sm:p-9 flex flex-col justify-between">
                        <div>
                            <div className="w-11 h-11 rounded-2xl bg-[#EBF7F8] text-[#20A6A8] flex items-center justify-center mb-6">
                                <FaBuilding className="text-lg" aria-hidden="true" />
                            </div>

                            <h2
                                className="text-2xl sm:text-[28px] font-normal text-[#071518] mb-3 tracking-tight"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                Come find us.
                            </h2>

                            <p className="text-[14.5px] sm:text-[15px] leading-[1.65] text-slate-600 mb-4">
                                Kyros Business Center, 404 &amp; 405, beside Ashirwad Society, Sarthana Jakat Naka, Surat, Gujarat 395013
                            </p>

                            <div className="space-y-1 text-[13.5px] sm:text-[14px] text-slate-500 mb-5">
                                <p>Mon–Sat: <span className="font-semibold text-[#071518]">10:00 AM – 6:00 PM</span></p>
                                <p>
                                    Phone:{" "}
                                    <a
                                        href="tel:+919712358689"
                                        onClick={() => trackMetaEvent('Contact', { content_name: 'Contact Page Phone', content_category: 'Phone Call' })}
                                        className="font-semibold text-[#071518] hover:text-[#20A6A8] transition-colors"
                                    >
                                        +91 97123 58689
                                    </a>
                                </p>
                                <p>
                                    Email:{" "}
                                    <a
                                        href="mailto:info@tarkaiedtech.com"
                                        onClick={() => trackMetaEvent('Contact', { content_name: 'Contact Page Email', content_category: 'Email' })}
                                        className="font-semibold text-[#071518] hover:text-[#20A6A8] transition-colors"
                                    >
                                        info@tarkaiedtech.com
                                    </a>
                                </p>
                            </div>

                            <a
                                href="https://maps.app.goo.gl/HPFQeGcfNR1dZpMT8"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-[#071518] hover:text-[#20A6A8] border-b border-[#071518] hover:border-[#20A6A8] pb-0.5 transition-colors"
                            >
                                <span>Get directions</span>
                                <FaMapMarkerAlt className="text-xs text-[#20A6A8]" aria-hidden="true" />
                            </a>
                        </div>

                        <div className="pt-6 mt-7 border-t border-slate-200/80">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-3">
                                Connect With Us
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {socialLinks.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => trackMetaEvent('Contact', { content_name: `Contact Page ${item.label}`, content_category: item.label })}
                                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white hover:bg-[#071518] text-[#071518] hover:text-white text-xs font-semibold shadow-2xs transition-all duration-200"
                                    >
                                        {item.icon}
                                        <span>{item.label}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Quick Support Banner with Generated 3D Illustration */}
                <div className="mt-10 sm:mt-12 rounded-4xl bg-[#071518] p-6 sm:p-9 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 text-left">
                        <h2 className="text-3xl sm:text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white mb-3">
                            Ready to Start Your <br />
                            <span
                                className="font-normal text-[#6EE7DF]"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                            >
                                AI Career in Surat?
                            </span>
                        </h2>
                        <p className="text-[14.5px] sm:text-[16px] text-slate-300 max-w-xl mb-6 leading-[1.65]">
                            Message us directly on WhatsApp or call our Surat campus to book your free 3-day demo class and meet our IIIT Lucknow mentors.
                        </p>
                        <a
                            href="https://wa.me/919712358689?text=Hi%20TarkAI!%20I%27d%20like%20to%20book%20a%20free%20demo%20class."
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackMetaEvent('Contact', { content_name: 'Contact Page Book Free Demo WhatsApp', content_category: 'WhatsApp' })}
                            className="inline-flex items-center gap-2.5 bg-white hover:bg-[#20A6A8] text-[#071518] hover:text-white px-7 py-3.5 rounded-full font-semibold text-sm sm:text-[15px] transition-all duration-300 hover:-translate-y-0.5"
                        >
                            <FaWhatsapp className="text-[19px]" />
                            <span>Book a Free Demo Class</span>
                        </a>
                    </div>

                    <div className="lg:col-span-5 relative h-52 sm:h-60 w-full">
                        <Image
                            src="/images/contact/contact-support-3d.png"
                            alt="TARK AI Counseling and Support"
                            fill
                            sizes="(max-width: 1024px) 100vw, 400px"
                            className="object-contain drop-shadow-[0_20px_34px_rgba(32,166,168,0.22)]"
                            unoptimized
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
