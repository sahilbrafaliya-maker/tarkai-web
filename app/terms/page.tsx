import React from 'react';
import type { Metadata } from 'next';
import TrackedContactLink from '../components/TrackedContactLink';

export const metadata: Metadata = {
    title: 'Terms of Service',
    description: 'Read the Terms of Service for TARK AI EdTech Private Limited, outlining the guidelines, admissions policies, and acceptable use of our platform.',
    alternates: {
        canonical: 'https://tarkaiedtech.com/terms',
    },
    openGraph: {
        title: 'Terms of Service | TARK AI',
        description: 'Read the Terms of Service for TARK AI EdTech Private Limited.',
        url: 'https://tarkaiedtech.com/terms',
        siteName: 'TARK AI EdTech',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: '/images/about/company-about.jpg', width: 1024, height: 768, alt: 'TARK AI EdTech Private Limited' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Terms of Service | TARK AI',
        description: 'Read the Terms of Service for TARK AI EdTech Private Limited.',
        images: ['/images/about/company-about.jpg'],
    },
};

const termsBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tarkaiedtech.com' },
        { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: 'https://tarkaiedtech.com/terms' },
    ],
};

export default function TermsPage() {
    return (
        <main className="bg-[#FFFFFF] min-h-screen flex flex-col">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(termsBreadcrumb) }} />
            <div className="grow pt-28 sm:pt-32 lg:pt-36 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
                {/* Editorial Header */}
                <div className="mb-8 sm:mb-10">
                    <h1 className="text-4xl sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[#071518] mb-3">
                        Terms of{" "}
                        <span
                            className="font-normal text-[#071518]"
                            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                        >
                            Service.
                        </span>
                    </h1>
                    <p className="text-sm text-slate-500">Last Updated: July 2, 2026</p>
                </div>

                {/* Clean Borderless iOS Content Card */}
                <div className="bg-[#F5F5F7] p-6 sm:p-9 lg:p-10 rounded-4xl space-y-6 text-[15px] sm:text-[16px] font-normal leading-[1.7] text-slate-600">
                    <p>
                        Welcome to <strong className="text-[#071518] font-semibold">TARK AI EdTech Private Limited</strong> (&quot;TARK AI&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;).
                        By accessing our website ({" "}
                        <a href="https://tarkaiedtech.com" className="text-[#20A6A8] hover:underline font-semibold">
                            https://tarkaiedtech.com
                        </a>
                        ), booking a free demo class, or enrolling in our AI, Data Science, and Climate Analytics programs, you agree to comply with and be bound by the following Terms of Service.
                    </p>
                    <p>
                        Please read these terms carefully. If you do not agree to these terms, you must not access our website or enroll in our training programs.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">1. Acceptable Use and Age Limits</h2>
                    <p>
                        By accepting these Terms, you represent that you are at least 18 years of age and are fully competent to enter into binding agreements.
                        If you are under 18, you may only access our site and enroll in our programs (like our Future Founders track) with the explicit involvement, consent, and supervision of a parent or legal guardian.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">2. Admissions, Batch Allocations &amp; Registrations</h2>
                    <p>
                        To enroll in a program, you must provide complete, accurate, and truthful contact and academic details.
                        Batch slots are limited by design to ensure quality student-to-mentor interaction ratios.
                        TARK AI reserves the right to deny admission or cancel registrations in the event of fraudulent documentation or computational integrity breaches.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">3. Fee Structures, Refund &amp; Cancellation Policy</h2>
                    <p>
                        All program fee structures are communicated explicitly by our admissions team before enrollment.
                        Fees must be paid according to the selected schedule (lump sum or installment plans).
                        TARK AI offers a free demo class so students can experience our instructional quality before making financial commitments.
                        Refunds and cancellations are subject to our specific refund window timelines which are provided during the enrollment validation phase.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">4. Code of Conduct &amp; Classroom Ethics</h2>
                    <p>
                        TARK AI cultivates a supportive, professional, and concept-driven learning environment. All students are expected to:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Maintain academic honesty. Copy-pasting model code or project code from third-party repos without understanding or credits is discouraged.</li>
                        <li>Respect fellow cohort members and academic mentors during live virtual sessions, offline lab classes, and group chats.</li>
                        <li>Refrain from copying, scraping, recording, or distributing TARK AI curriculum videos, slides, or custom codebase templates without written permission.</li>
                    </ul>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">5. Intellectual Property Rights</h2>
                    <p>
                        The curriculum, design system, illustrations, code snippets, project briefs, slides, video recordings, and trademark logos displayed on this site and throughout our training portals are the sole property of <strong className="text-[#071518] font-semibold">TARK AI EdTech Private Limited</strong>.
                        You are granted a limited, personal, non-transferable license to access these resources for your own educational upskilling. You may not repurpose them for commercial training uses.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">6. Educational Outcomes &amp; Placement Disclaimer</h2>
                    <p>
                        We teach concepts systematically from Concept to Code to Case Study, led by IIIT Lucknow M.Sc. graduates, and provide a 1-Month Placement Ready Program.
                        However, career transitions and employment outcomes depend heavily on the student&apos;s individual project performance, portfolio preparation, and interview delivery.
                        TARK AI does not guarantee a specific salary, employment offer, or job landing as a condition of enrollment.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">7. Governing Law and Jurisdiction</h2>
                    <p>
                        These Terms of Service shall be governed by and construed in accordance with the laws of India.
                        Any disputes arising out of or in connection with these terms, website access, or educational service delivery shall be subject to the exclusive jurisdiction of the competent courts in <strong className="text-[#071518] font-semibold">Surat, Gujarat, India</strong>.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">8. Contact Information</h2>
                    <p>
                        For inquiries, complaints, or policy clarifications regarding our Terms of Service, please write to:
                    </p>
                    <div className="bg-[#EBF7F8] p-5 sm:p-6 rounded-3xl mt-4 space-y-1.5 text-[14px] text-[#071518]">
                        <p className="font-bold">TARK AI EdTech Private Limited</p>
                        <p className="text-slate-600">Kyros Business Center, 404 &amp; 405, beside Ashirwad Society, Sarthana Jakat Naka, Surat, Gujarat 395013</p>
                        <p>
                            Email:{" "}
                            <TrackedContactLink href="mailto:info@tarkaiedtech.com" trackingLabel="Terms of Service Email" trackingCategory="Email" className="text-[#20A6A8] hover:underline font-semibold">
                                info@tarkaiedtech.com
                            </TrackedContactLink>
                        </p>
                        <p className="text-slate-600">Phone: +91 97123 58689</p>
                    </div>
                </div>
            </div>
        </main>
    );
}
