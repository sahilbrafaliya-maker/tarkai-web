import { Metadata } from "next";

export const metadata: Metadata = {
    keywords: [
        "AI classes in Sarthana",
        "AI classes in Varachha",
        "AI institute near me",
        "computer classes in Sarthana Surat",
        "free AI demo class Surat",
        "TARK AI contact",
    ],
    title: {
        absolute: "AI Classes in Sarthana, Surat | Contact TARK AI",
    },
    description:
        "Visit TARK AI EdTech at Kyros Business Center, Sarthana Jakat Naka, Surat or book a free 3-day AI demo class. Call or WhatsApp +91 97123 58689. Mon–Sat 10 AM–6 PM.",
    alternates: {
        canonical: "https://tarkaiedtech.com/contact",
    },
    openGraph: {
        title: "AI Classes in Sarthana, Surat | Contact TARK AI",
        description:
            "Visit TARK AI EdTech at Kyros Business Center, Sarthana Jakat Naka, Surat or book a free 3-day AI demo class. Call or WhatsApp +91 97123 58689. Mon–Sat 10 AM–6 PM.",
        url: "https://tarkaiedtech.com/contact",
        siteName: "TARK AI EdTech",
        locale: "en_IN",
        type: "website",
        images: [
            {
                url: "/images/about/company-about.jpg",
                width: 1024,
                height: 768,
                alt: "TARK AI EdTech Campus in Surat, Gujarat",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AI Classes in Sarthana, Surat | Contact TARK AI",
        description:
            "Visit TARK AI EdTech at Kyros Business Center, Sarthana Jakat Naka, Surat or book a free 3-day AI demo class. Call or WhatsApp +91 97123 58689. Mon–Sat 10 AM–6 PM.",
        images: ["/images/about/company-about.jpg"],
    },
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const contactJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ContactPage",
                "@id": "https://tarkaiedtech.com/contact#webpage",
                "name": "Contact TARK AI EdTech Surat — Book a Free 3-Day Demo Class",
                "description":
                    "Contact TARK AI EdTech Private Limited in Surat to book a free 3-day demo class, ask about programs, or visit Kyros Business Center, Sarthana Jakat Naka.",
                "url": "https://tarkaiedtech.com/contact",
                "inLanguage": "en-IN",
                "isPartOf": { "@id": "https://tarkaiedtech.com/#website" },
                "about": { "@id": "https://tarkaiedtech.com/#organization" },
                "breadcrumb": {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tarkaiedtech.com" },
                        { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://tarkaiedtech.com/contact" },
                    ],
                },
            },
            {
                "@type": ["LocalBusiness", "EducationalOrganization"],
                "@id": "https://tarkaiedtech.com/#organization",
                "name": "TARK AI EdTech Private Limited",
                "url": "https://tarkaiedtech.com",
                "telephone": "+91-9712358689",
                "email": "info@tarkaiedtech.com",
                "hasMap": "https://maps.app.goo.gl/HPFQeGcfNR1dZpMT8",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress":
                        "Kyros Business Center, 404 & 405, beside Ashirwad Society, Sarthana Jakat Naka",
                    "addressLocality": "Surat",
                    "addressRegion": "Gujarat",
                    "postalCode": "395013",
                    "addressCountry": "IN",
                },
                "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": "21.2095",
                    "longitude": "72.8398",
                },
                "openingHoursSpecification": [
                    {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": [
                            "Monday",
                            "Tuesday",
                            "Wednesday",
                            "Thursday",
                            "Friday",
                            "Saturday",
                        ],
                        "opens": "10:00",
                        "closes": "18:00",
                    },
                ],
                "sameAs": [
                    "https://www.linkedin.com/company/tarkai-edtech-private-limited",
                    "https://www.instagram.com/tarkaiedtech/",
                    "https://www.youtube.com/@TarkAIEdTech",
                    "https://www.facebook.com/tarkaiedtech/",
                ],
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
            />
            {children}
        </>
    );
}
