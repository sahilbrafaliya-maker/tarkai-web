import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Manrope, Sora } from "next/font/google";
import Navbar from "./components/Navbar";
import ScrollProgressBar from "./components/ScrollProgressBar";
import ChunkLoadHandler from "./components/ChunkLoadHandler";
import SmoothScrolling from "./components/SmoothScrolling";
import KeyboardNavigation from "./components/KeyboardNavigation";
import MetaPixel from "./components/MetaPixel";

const HomeContactSection = dynamic(() => import("./components/HomeContactSection"));
const Footer = dynamic(() => import("./components/Footer"));
const WhatsAppButton = dynamic(() => import("./components/WhatsAppButton"));

import "lenis/dist/lenis.css";
import "./globals.css";
import { programs } from "@/data/programsData";

const DEFAULT_OG_IMAGE = {
  url: "/images/about/company-about.jpg",
  width: 1024,
  height: 768,
  alt: "TARK AI EdTech Private Limited — Surat, Gujarat",
};

export const metadata: Metadata = {
  keywords: [
      "TARK AI",
      "TarkAI EdTech",
      "AI institute in Surat",
      "AI courses in Surat",
      "machine learning course in Surat",
      "data science course in Surat",
  ],
  metadataBase: new URL("https://tarkaiedtech.com"),
  title: {
    default: "AI, ML & Data Science Courses in Surat | TARK AI",
    template: "%s | TARK AI",
  },
  description:
    "TARK AI EdTech Private Limited offers AI, Machine Learning, Data Science & Climate Analytics courses in Surat, Gujarat with IIIT Lucknow M.Sc. alumni mentorship.",
  authors: [{ name: "TARK AI EdTech Private Limited" }],
  creator: "TARK AI EdTech Private Limited",
  publisher: "TARK AI EdTech Private Limited",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://tarkaiedtech.com",
    siteName: "TARK AI EdTech",
    title: "AI, ML & Data Science Courses in Surat | TARK AI",
    description:
      "TARK AI EdTech Private Limited offers AI, Machine Learning, Data Science & Climate Analytics courses in Surat, Gujarat with IIIT Lucknow M.Sc. alumni mentorship.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI, ML & Data Science Courses in Surat | TARK AI",
    description:
      "TARK AI EdTech Private Limited offers AI, Machine Learning, Data Science & Climate Analytics courses in Surat, Gujarat with IIIT Lucknow M.Sc. alumni mentorship.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://tarkaiedtech.com/#organization",
      name: "TARK AI EdTech Private Limited",
      alternateName: "TARK AI",
      legalName: "TARK AI EdTech Private Limited",
      url: "https://tarkaiedtech.com",
      logo: {
        "@type": "ImageObject",
        "@id": "https://tarkaiedtech.com/#logo",
        url: "https://tarkaiedtech.com/Logo.png",
        width: 446,
        height: 246,
        caption: "TARK AI EdTech Private Limited",
      },
      image: "https://tarkaiedtech.com/images/about/company-about.jpg",
      foundingDate: "2026",
      telephone: "+91-9712358689",
      email: "info@tarkaiedtech.com",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, Credit Card, Bank Transfer, UPI",
      hasMap: "https://maps.app.goo.gl/HPFQeGcfNR1dZpMT8",
      founder: [
        {
          "@type": "Person",
          name: "Sahil Rafaliya",
          jobTitle: "Founder & CEO",
          url: "https://tarkaiedtech.com/team",
        },
        {
          "@type": "Person",
          name: "Kashish Nagar",
          jobTitle: "Co-Founder & President",
          url: "https://tarkaiedtech.com/team",
        },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-9712358689",
          email: "info@tarkaiedtech.com",
          contactType: "admissions",
          availableLanguage: ["English", "Gujarati", "Hindi"],
          areaServed: ["Surat", "Gujarat", "India"],
        },
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          url: "https://wa.me/919712358689",
          availableLanguage: ["English", "Gujarati", "Hindi"],
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Kyros Business Center, 404 & 405, beside Ashirwad Society, Sarthana Jakat Naka",
        addressLocality: "Surat",
        addressRegion: "Gujarat",
        postalCode: "395013",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "21.2095",
        longitude: "72.8398",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "10:00",
          closes: "18:00",
        },
      ],
      knowsAbout: [
        "Artificial Intelligence",
        "Machine Learning",
        "Agentic AI Systems",
        "Large Language Models",
        "Data Science",
        "Python Programming",
        "SQL and Database Management",
        "Climate Analytics",
        "Carbon Markets",
        "ESG Analytics",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI, Machine Learning & Data Science Programs — Surat",
        itemListElement: programs.map((p) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Course",
            name: p.title,
            url: `https://tarkaiedtech.com/programs/${p.slug}`,
          },
        })),
      },
      sameAs: [
        "https://www.linkedin.com/company/tarkai-edtech-private-limited",
        "https://www.instagram.com/tarkaiedtech/",
        "https://www.youtube.com/@TarkAIEdTech",
        "https://www.facebook.com/tarkaiedtech/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://tarkaiedtech.com/#website",
      name: "TARK AI EdTech",
      alternateName: "TARK AI",
      url: "https://tarkaiedtech.com",
      inLanguage: "en-IN",
      publisher: {
        "@id": "https://tarkaiedtech.com/#organization",
      },
    },
  ],
};


const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  weight: ["400", "500", "600"],
});

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
  weight: ["600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
      </head>
      <body
        suppressHydrationWarning
        className={`antialiased bg-background text-foreground ${manrope.variable} ${sora.variable}`}
      >
        <KeyboardNavigation />
        <SmoothScrolling>
          <ChunkLoadHandler />
          <Navbar />
          <ScrollProgressBar />
          <main id="main-content">
            {children}
          </main>
          <HomeContactSection />
          <Footer />
          <WhatsAppButton />
        </SmoothScrolling>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MetaPixel />
      </body>
    </html>
  );
}
