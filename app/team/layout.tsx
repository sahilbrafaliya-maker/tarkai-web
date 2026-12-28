import { Metadata } from "next";

export const metadata: Metadata = {
  keywords: [
      "TARK AI team",
      "AI mentors in Surat",
      "IIIT Lucknow AI faculty",
      "machine learning trainers Surat",
      "data science mentors Surat",
  ],
  title: {
    absolute: "Leadership Team & AI Mentors | TARK AI EdTech Surat",
  },
  description:
    "Meet the founders and operations leadership at TARK AI EdTech Surat, including IIIT Lucknow M.Sc. alumni in AI/ML, Data Science, and Climate Analytics.",
  alternates: {
    canonical: "https://tarkaiedtech.com/team",
  },
  openGraph: {
    title: "Leadership Team & AI Mentors | TARK AI EdTech Surat",
    description:
      "Meet the founders and operations leadership at TARK AI EdTech Surat, including IIIT Lucknow M.Sc. alumni in AI/ML, Data Science, and Climate Analytics.",
    url: "https://tarkaiedtech.com/team",
    siteName: "TARK AI EdTech",
    images: [
      {
        url: "/images/about/company-about.jpg",
        width: 1024,
        height: 768,
        alt: "TARK AI EdTech Leadership Team in Surat",
      },
    ],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leadership Team & AI Mentors | TARK AI EdTech Surat",
    description:
      "Meet the founders and operations leadership at TARK AI EdTech Surat, including IIIT Lucknow M.Sc. alumni in AI/ML, Data Science, and Climate Analytics.",
    images: ["/images/about/company-about.jpg"],
  },
};

const teamJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://tarkaiedtech.com/team#webpage",
      "url": "https://tarkaiedtech.com/team",
      "name": "Leadership Team & AI Mentors | TARK AI EdTech Surat",
      "description":
        "Meet the founders and operations leadership at TARK AI EdTech Private Limited in Surat, Gujarat.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://tarkaiedtech.com/#website",
      },
      "about": {
        "@id": "https://tarkaiedtech.com/#organization",
      },
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://tarkaiedtech.com",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Team",
            "item": "https://tarkaiedtech.com/team",
          },
        ],
      },
      "mainEntity": {
        "@type": "ItemList",
        "name": "TARK AI EdTech Leadership Team",
        "numberOfItems": 6,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "Person",
              "name": "Sahil Rafaliya",
              "jobTitle": "Founder & CEO",
              "worksFor": { "@id": "https://tarkaiedtech.com/#organization" },
              "alumniOf": {
                "@type": "EducationalOrganization",
                "name": "Indian Institute of Information Technology, Lucknow",
                "alternateName": "IIIT Lucknow",
                "url": "https://iiitl.ac.in",
              },
              "knowsAbout": ["Data Science", "Climate Analytics", "AI/ML", "Entrepreneurship"],
            },
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@type": "Person",
              "name": "Kashish Nagar",
              "jobTitle": "Co-Founder & President",
              "worksFor": { "@id": "https://tarkaiedtech.com/#organization" },
              "alumniOf": {
                "@type": "EducationalOrganization",
                "name": "Indian Institute of Information Technology, Lucknow",
                "alternateName": "IIIT Lucknow",
                "url": "https://iiitl.ac.in",
              },
              "knowsAbout": ["Artificial Intelligence", "Machine Learning", "MLOps", "Data Science", "Mentorship"],
            },
          },
          {
            "@type": "ListItem",
            "position": 3,
            "item": {
              "@type": "Person",
              "name": "Smit Bokha",
              "jobTitle": "Co-Founder",
              "worksFor": { "@id": "https://tarkaiedtech.com/#organization" },
              "knowsAbout": ["Strategic Finance", "Compliance", "Data-driven Insights", "Web Development"],
            },
          },
          {
            "@type": "ListItem",
            "position": 4,
            "item": {
              "@type": "Person",
              "name": "Gautam Hadiya",
              "jobTitle": "Co-Founder",
              "worksFor": { "@id": "https://tarkaiedtech.com/#organization" },
              "knowsAbout": ["Technology Leadership", "Product Architecture", "AI Systems", "Web Development"],
            },
          },
          {
            "@type": "ListItem",
            "position": 5,
            "item": {
              "@type": "Person",
              "name": "Harshil Mangroliya",
              "jobTitle": "Co-Founder",
              "worksFor": { "@id": "https://tarkaiedtech.com/#organization" },
              "knowsAbout": ["Operations Leadership", "Process Optimization", "Web Development"],
            },
          },
          {
            "@type": "ListItem",
            "position": 6,
            "item": {
              "@type": "Person",
              "name": "Sneh Anghan",
              "jobTitle": "Operations Leadership",
              "worksFor": { "@id": "https://tarkaiedtech.com/#organization" },
              "knowsAbout": ["Process Optimization", "Execution Efficiency", "Web Solutions"],
            },
          },
        ],
      },
    },
  ],
};

export default function TeamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamJsonLd) }}
      />
      {children}
    </>
  );
}
