import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        absolute: "Page Not Found | TARK AI",
    },
    description: "The page you requested could not be found. Browse TARK AI EdTech programs, blog guides, events, or contact our Surat campus.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function NotFound() {
    return (
        <section className="min-h-[70vh] bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-20">
            <div className="max-w-xl w-full text-center rounded-4xl bg-[#F5F5F7] p-8 sm:p-12">
                <p className="inline-block px-3.5 py-1 rounded-full bg-white text-[#20A6A8] text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
                    404 Error
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#071518] tracking-[-0.03em] leading-[1.1] mb-4">
                    Page Not{" "}
                    <span
                        className="font-normal"
                        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                    >
                        Found.
                    </span>
                </h1>
                <p className="text-[15px] sm:text-[16px] text-slate-600 leading-[1.65] mb-8">
                    This URL may have moved or no longer exists. Use the links below to explore our AI and Data Science programs or reach our Surat campus.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                    <Link
                        href="/"
                        className="px-6 py-3 rounded-full bg-[#071518] hover:bg-[#20A6A8] text-white text-sm font-semibold transition-colors"
                    >
                        Go to Homepage
                    </Link>
                    <Link
                        href="/programs"
                        className="px-6 py-3 rounded-full bg-white hover:bg-[#EBF7F8] text-[#071518] text-sm font-semibold border border-slate-200 transition-colors"
                    >
                        Explore Programs
                    </Link>
                    <Link
                        href="/blog"
                        className="px-5 py-3 rounded-full bg-white hover:bg-[#EBF7F8] text-[#071518] text-sm font-semibold border border-slate-200 transition-colors"
                    >
                        Read Blog
                    </Link>
                    <Link
                        href="/contact"
                        className="px-5 py-3 rounded-full bg-white hover:bg-[#EBF7F8] text-[#071518] text-sm font-semibold border border-slate-200 transition-colors"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </section>
    );
}
