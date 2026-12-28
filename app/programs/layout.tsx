import { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        absolute: "AI, Data Science & Python Courses in Surat | TARK AI",
    },
    description:
        "Browse 11 AI/ML, Data Science, Python, SQL, Generative AI, AI Agents & Climate Analytics courses in Surat. Small batches, live projects & free 3-day demo.",
    alternates: {
        canonical: "https://tarkaiedtech.com/programs",
    },
    openGraph: {
        title: "AI, Data Science & Python Courses in Surat | TARK AI",
        description:
            "Browse 11 AI/ML, Data Science, Python, SQL, Generative AI, AI Agents & Climate Analytics courses in Surat. Small batches, live projects & free 3-day demo.",
        url: "https://tarkaiedtech.com/programs",
        siteName: "TARK AI EdTech",
        locale: "en_IN",
        type: "website",
        images: [
            {
                url: "/images/about/company-about.jpg",
                width: 1024,
                height: 768,
                alt: "TARK AI EdTech Programs in Surat",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AI, Data Science & Python Courses in Surat | TARK AI",
        description:
            "Browse 11 AI/ML, Data Science, Python, SQL, Generative AI, AI Agents & Climate Analytics courses in Surat. Small batches, live projects & free 3-day demo.",
        images: ["/images/about/company-about.jpg"],
    },
};

export default function ProgramsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
