import ProgramsClient from "./ProgramsClient";
import { programs } from "@/data/programsData";
import { getIsoDuration } from "@/data/programSeo";

export default function ProgramsPage() {
    const programsJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": "https://tarkaiedtech.com/programs/#webpage",
                "url": "https://tarkaiedtech.com/programs",
                "name": "AI, Data Science & Python Courses in Surat | TARK AI",
                "description":
                    "Explore all 11 AI/ML, Data Science, Python, SQL, Generative AI, AI Agents, and Climate Analytics programs offered by TARK AI EdTech in Surat, Gujarat.",
                "inLanguage": "en-IN",
                "isPartOf": { "@id": "https://tarkaiedtech.com/#website" },
                "about": { "@id": "https://tarkaiedtech.com/#organization" },
                "breadcrumb": {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tarkaiedtech.com" },
                        { "@type": "ListItem", "position": 2, "name": "Programs", "item": "https://tarkaiedtech.com/programs" },
                    ],
                },
            },
            {
                "@type": "ItemList",
                "@id": "https://tarkaiedtech.com/programs/#itemlist",
                "name": "TARK AI EdTech Programs — Surat, Gujarat",
                "description":
                    "11 structured AI, Machine Learning, Data Science, Python, SQL, and Climate Analytics programs taught in Surat, Gujarat by IIIT Lucknow M.Sc. alumni.",
                "numberOfItems": programs.length,
                "itemListElement": programs.map((program, idx) => ({
                    "@type": "ListItem",
                    "position": idx + 1,
                    "item": {
                        "@type": "Course",
                        "name": program.title,
                        "description": program.description[0],
                        "url": `https://tarkaiedtech.com/programs/${program.slug}`,
                        "inLanguage": "en-IN",
                        "timeRequired": getIsoDuration(program.duration),
                        "provider": { "@id": "https://tarkaiedtech.com/#organization" },
                        "hasCourseInstance": {
                            "@type": "CourseInstance",
                            "courseMode": "Blended",
                            "courseWorkload": program.duration,
                            "location": {
                                "@type": "Place",
                                "name": "TARK AI EdTech — Kyros Business Center",
                                "address": {
                                    "@type": "PostalAddress",
                                    "streetAddress": "Kyros Business Center, 404 & 405, beside Ashirwad Society, Sarthana Jakat Naka",
                                    "addressLocality": "Surat",
                                    "addressRegion": "Gujarat",
                                    "postalCode": "395013",
                                    "addressCountry": "IN",
                                },
                            },
                        },
                    },
                })),
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(programsJsonLd) }}
            />
            <ProgramsClient />
        </>
    );
}
