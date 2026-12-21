"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { FaPhoneAlt } from "@react-icons/all-files/fa/FaPhoneAlt";
import { FaMapMarkerAlt } from "@react-icons/all-files/fa/FaMapMarkerAlt";
import { FaBuilding } from "@react-icons/all-files/fa/FaBuilding";
import TrackedContactLink from "./TrackedContactLink";

export default function HomeContactSection() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin") || pathname === "/contact" || pathname?.startsWith("/blog")) {
    return null;
  }

  return (
    <section id="contact" className="py-10 sm:py-12 lg:py-14 bg-[#FFFFFF] relative overflow-hidden">
      {/* Subtle Transparent 3D Accents in Open Side Margins */}
      <div className="hidden xl:block absolute top-10 left-8 w-24 h-24 pointer-events-none select-none opacity-80 -rotate-12 z-0" aria-hidden="true">
        <Image
          src="/images/accents/accent-spark-prism.png"
          alt=""
          fill
          sizes="96px"
          className="object-contain drop-shadow-[0_14px_24px_rgba(32,166,168,0.14)]"
          unoptimized
        />
      </div>
      <div className="hidden xl:block absolute bottom-8 right-8 w-28 h-20 pointer-events-none select-none opacity-80 rotate-6 z-0" aria-hidden="true">
        <Image
          src="/images/accents/accent-chat-bubble.png"
          alt=""
          fill
          sizes="112px"
          className="object-contain drop-shadow-[0_14px_24px_rgba(32,166,168,0.14)]"
          unoptimized
        />
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* Left Column: Editorial CTA */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[#071518] mb-5">
              Future-proof <br />
              <span
                className="font-normal text-[#071518]"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                Your Career.
              </span>
            </h2>

            <p className="text-[15px] sm:text-[16.5px] leading-[1.65] text-[#4D666D] max-w-md mb-8">
              Join students and professionals across Surat navigating the AI-native landscape with TarkAI EdTech. Let&apos;s find your perfect trajectory.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0F1C1E] hover:bg-[#20A6A8] text-white text-sm sm:text-[15px] font-semibold shadow-sm hover:shadow-teal-glow hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300"
              >
                <span>Get Started Free</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </Link>

              <TrackedContactLink
                href="tel:+919712358689"
                id="bottom-cta-phone"
                trackingLabel="Bottom CTA Phone Call"
                trackingCategory="Phone Call"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white border border-[#20A6A8]/25 hover:border-[#20A6A8] text-[#0F1C1E] hover:text-[#20A6A8] text-sm sm:text-[15px] font-semibold shadow-2xs hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300"
              >
                <FaPhoneAlt className="text-[#20A6A8] text-xs" aria-hidden="true" />
                <span>Call +91 97123 58689</span>
              </TrackedContactLink>
            </div>
          </div>

          {/* Right Column: Campus Card */}
          <div className="lg:col-span-5">
            <div className="rounded-4xl bg-[#EAF7F7]/80 border border-[#20A6A8]/15 p-7 sm:p-9 shadow-ios">
              <div className="w-11 h-11 rounded-2xl bg-[#20A6A8]/15 text-[#186474] flex items-center justify-center mb-6">
                <FaBuilding className="text-lg" aria-hidden="true" />
              </div>

              <h3
                className="text-2xl sm:text-[26px] font-normal text-[#0F1C1E] mb-3 tracking-tight"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                Come find us.
              </h3>

              <p className="text-[14px] sm:text-[14.5px] leading-[1.65] text-[#4D666D] mb-4">
                Kyros Business Center, 404 &amp; 405, <br />
                Sarthana Jakat Naka, <br />
                Surat, Gujarat 395013
              </p>

              <p className="text-[13.5px] font-medium text-[#186474] mb-6">
                info@tarkaiedtech.com
              </p>

              <TrackedContactLink
                href="https://maps.app.goo.gl/HPFQeGcfNR1dZpMT8"
                target="_blank"
                rel="noopener noreferrer"
                id="bottom-cta-maps"
                eventName="FindLocation"
                trackingLabel="Bottom CTA Google Maps"
                trackingCategory="Location"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F1C1E] hover:text-[#20A6A8] border-b border-[#0F1C1E] hover:border-[#20A6A8] pb-0.5 transition-colors"
              >
                <span>Google Maps</span>
                <FaMapMarkerAlt className="text-xs text-[#20A6A8]" aria-hidden="true" />
              </TrackedContactLink>
            </div>
          </div>
        </motion.div>

        {/* Subtle Bottom Divider & Local Serving Note */}
        <div className="mt-12 sm:mt-16 pt-6 border-t border-slate-200/80">
          <p className="text-xs sm:text-[13px] text-slate-500">
            Serving students &amp; professionals across Sarthana, Adajan, Vesu, City Light &amp; across Surat, Gujarat.
          </p>
        </div>
      </div>
    </section>
  );
}
