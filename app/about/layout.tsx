import { Metadata } from "next";
import { programs } from "@/data/programsData";

export const metadata: Metadata = {
    title: {
        absolute: "About TARK AI EdTech | AI Training Institute in Surat",
    },
    description:
        "About TARK AI EdTech Private Limited in Surat, Gujarat — co-founded by IIIT Lucknow M.Sc. alumni delivering mentor-led AI, Data Science & Climate Analytics training.",
    alternates: {
        canonical: "https://tarkaiedtech.com/about",
    },
    openGraph: {
        title: "About TARK AI EdTech | AI Training Institute in Surat",
        description:
            "About TARK AI EdTech Private Limited in Surat, Gujarat — co-founded by IIIT Lucknow M.Sc. alumni delivering mentor-led AI, Data Science & Climate Analytics training.",
        url: "https://tarkaiedtech.com/about",
        siteName: "TARK AI EdTech",
        locale: "en_IN",
        type: "website",
        images: [
            {
                url: "/images/about/company-about.jpg",
                width: 1024,
                height: 768,
                alt: "About TARK AI EdTech Private Limited in Surat",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "About TARK AI EdTech | AI Training Institute in Surat",
        description:
            "About TARK AI EdTech Private Limited in Surat, Gujarat — co-founded by IIIT Lucknow M.Sc. alumni delivering mentor-led AI, Data Science & Climate Analytics training.",
        images: ["/images/about/company-about.jpg"],
    },
};

export default function AboutLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const aboutJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "AboutPage",
                "@id": "https://tarkaiedtech.com/about/#webpage",
                "name": "About TARK AI EdTech Private Limited",
                "description":
                    "TARK AI EdTech Private Limited provides mentor-led AI, Machine Learning, Data Science, and Climate Analytics training in Surat, Gujarat.",
                "url": "https://tarkaiedtech.com/about",
                "inLanguage": "en-IN",
                "isPartOf": { "@id": "https://tarkaiedtech.com/#website" },
                "about": { "@id": "https://tarkaiedtech.com/#organization" },
                "breadcrumb": {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tarkaiedtech.com" },
                        { "@type": "ListItem", "position": 2, "name": "About", "item": "https://tarkaiedtech.com/about" },
                    ],
                },
            },
            {
                "@type": "EducationalOrganization",
                "@id": "https://tarkaiedtech.com/#organization",
                "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "AI & Data Science Programs in Surat",
                    "itemListElement": programs.map((p) => ({
                        "@type": "Offer",
                        "itemOffered": {
                            "@type": "Course",
                            "name": p.title,
                            "url": `https://tarkaiedtech.com/programs/${p.slug}`,
                        },
                    })),
                },
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
            />
            {children}
        </>
    );
}
