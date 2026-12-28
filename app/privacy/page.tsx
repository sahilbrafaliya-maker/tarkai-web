import React from 'react';
import type { Metadata } from 'next';
import TrackedContactLink from '../components/TrackedContactLink';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'Read the privacy policy of TARK AI EdTech Private Limited. Understand how we collect, use, and protect your personal information.',
    alternates: {
        canonical: 'https://tarkaiedtech.com/privacy',
    },
    openGraph: {
        title: 'Privacy Policy | TARK AI',
        description: 'Read the privacy policy of TARK AI EdTech Private Limited.',
        url: 'https://tarkaiedtech.com/privacy',
        siteName: 'TARK AI EdTech',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: '/images/about/company-about.jpg', width: 1024, height: 768, alt: 'TARK AI EdTech Private Limited' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Privacy Policy | TARK AI',
        description: 'Read the privacy policy of TARK AI EdTech Private Limited.',
        images: ['/images/about/company-about.jpg'],
    },
};

const privacyBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tarkaiedtech.com' },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://tarkaiedtech.com/privacy' },
    ],
};

export default function PrivacyPage() {
    return (
        <main className="bg-[#FFFFFF] min-h-screen flex flex-col">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyBreadcrumb) }} />
            <div className="grow pt-28 sm:pt-32 lg:pt-36 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
                {/* Editorial Header */}
                <div className="mb-8 sm:mb-10">
                    <h1 className="text-4xl sm:text-[46px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[#071518] mb-3">
                        Privacy{" "}
                        <span
                            className="font-normal text-[#071518]"
                            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                        >
                            Policy.
                        </span>
                    </h1>
                    <p className="text-sm text-slate-500">Last Updated: July 2, 2026</p>
                </div>

                {/* Clean Borderless iOS Content Card */}
                <div className="bg-[#F5F5F7] p-6 sm:p-9 lg:p-10 rounded-4xl space-y-6 text-[15px] sm:text-[16px] font-normal leading-[1.7] text-slate-600">
                    <p>
                        Welcome to <strong className="text-[#071518] font-semibold">TARK AI EdTech Private Limited</strong> (&quot;TARK AI&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;).
                        We operate the website{" "}
                        <a href="https://tarkaiedtech.com" className="text-[#20A6A8] hover:underline font-semibold">
                            https://tarkaiedtech.com
                        </a>{" "}
                        and provide industry-aligned educational programs in Artificial Intelligence, Machine Learning, Data Science, and Climate Analytics.
                    </p>
                    <p>
                        We take your privacy seriously and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, store, and protect your information when you interact with our website, enroll in our programs, or communicate with our team.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">1. Information We Collect</h2>
                    <p>
                        We collect personal and technical information to deliver our services, process inquiries, and improve user experiences. This includes:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong className="text-[#071518] font-semibold">Identity &amp; Contact Data:</strong> Name, email address, mobile number, educational background, professional status, and selected course preferences.</li>
                        <li><strong className="text-[#071518] font-semibold">Inquiry Data:</strong> Information you submit when booking a free demo class, requesting a brochure, or using our AI Career Guidance Portal.</li>
                        <li><strong className="text-[#071518] font-semibold">Usage Data:</strong> Technical logs, IP address, browser type, device information, and pages visited, collected automatically through analytics tools.</li>
                        <li><strong className="text-[#071518] font-semibold">Communication Records:</strong> Chats, emails, or WhatsApp message logs when you consult with our academic mentors.</li>
                    </ul>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">2. How We Use Your Information</h2>
                    <p>
                        We process your personal information based on legitimate educational and business interests, including:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Processing your course enrollment requests and facilitating batch coordination.</li>
                        <li>Sending requested information, such as program brochures or free trial materials.</li>
                        <li>Answering inquiries via email, phone call, or WhatsApp, and conducting mentor counseling.</li>
                        <li>Delivering and personalizing curriculum content through our Career Navigator systems.</li>
                        <li>Managing job placement support, including resume reviews, mock interviews, and portfolio audits.</li>
                        <li>Analyzing website performance to optimize loading speeds, navigation layouts, and technical reliability.</li>
                    </ul>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">3. Data Sharing and Disclosures</h2>
                    <p>
                        We do not sell, rent, or trade your personal data to third parties. We only share information under the following circumstances:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong className="text-[#071518] font-semibold">Service Providers:</strong> With trusted platforms assisting in server hosting, database connectivity, email dispatch, or learning management distribution.</li>
                        <li><strong className="text-[#071518] font-semibold">Corporate Partners &amp; Employers:</strong> With your prior consent, sharing placement portfolios, GitHub links, and resumes with recruiters during our Placement Ready program.</li>
                        <li><strong className="text-[#071518] font-semibold">Legal Requirements:</strong> When compelled by law, court order, or regulatory authorities in Gujarat or India.</li>
                    </ul>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">4. Children&apos;s Privacy</h2>
                    <p>
                        TARK AI offers foundational educational programs (such as Future Founders) that may be attended by teens.
                        We require verified parental or guardian consent before enrolling any student under the age of 18.
                        If we discover that a minor has submitted personal data without guardian consent, we will delete it immediately.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">5. Data Security &amp; Retention</h2>
                    <p>
                        We employ appropriate security measures (such as SSL encryption, database access firewalls, and restricted administrative privileges) to prevent unauthorized access, alteration, or distribution of your personal data.
                        We retain your data only as long as necessary to fulfill the purposes for which it was collected or to comply with administrative requirements.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">6. Your Rights</h2>
                    <p>
                        Depending on location, you have the right to access, correct, restrict, or delete your personal data. You may also opt out of promotional newsletters or WhatsApp broadcasts at any time by replying with &quot;STOP&quot; or sending an email request to our compliance desk.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold text-[#071518] pt-3">7. Contact Us</h2>
                    <p>
                        For questions, corrections, or requests regarding this Privacy Policy, please contact our data administrator at:
                    </p>
                    <div className="bg-[#EBF7F8] p-5 sm:p-6 rounded-3xl mt-4 space-y-1.5 text-[14px] text-[#071518]">
                        <p className="font-bold">TARK AI EdTech Private Limited</p>
                        <p className="text-slate-600">Kyros Business Center, 404 &amp; 405, Sarthana Jakat Naka, Surat, Gujarat 395013</p>
                        <p>
                            Email:{" "}
                            <TrackedContactLink href="mailto:info@tarkaiedtech.com" trackingLabel="Privacy Policy Email" trackingCategory="Email" className="text-[#20A6A8] hover:underline font-semibold">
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
