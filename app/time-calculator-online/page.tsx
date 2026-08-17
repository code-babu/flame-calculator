import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, Calendar, User, Sparkles, CheckCircle2, Timer } from "lucide-react";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "Online Time Calculator: Calculate Time Differences & Durations";
const pageDescription =
    "Master time calculations with our comprehensive guide. Learn how to calculate time differences, add or subtract hours and minutes, and convert time zones with ease.";
const pageUrl = "https://www.flamecalculator.in/time-calculator-online";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "time calculator online",
        "calculate time difference",
        "duration calculator",
        "time zone difference",
        "hours and minutes calculator",
    ],
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
        title: pageTitle,
        description: pageDescription,
        url: pageUrl,
        type: "article",
        siteName: "FLAMES Calculator",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: pageTitle }],
    },
    twitter: {
        card: "summary_large_image",
        title: pageTitle,
        description: pageDescription,
        images: ["/og-image.jpg"],
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pageTitle,
    description: pageDescription,
    url: pageUrl,
    image: "https://www.flamecalculator.in/og-image.jpg",
    datePublished: "2026-08-02T00:00:00+00:00",
    dateModified: new Date().toISOString(),
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Utility Research",
        url: "https://www.flamecalculator.in",
    },
    publisher: {
        "@type": "Organization",
        name: "FLAMES Calculator",
        url: "https://www.flamecalculator.in",
        logo: {
            "@type": "ImageObject",
            url: "https://www.flamecalculator.in/apple-touch-icon.png",
        },
    },
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.flamecalculator.in",
        },
        {
            "@type": "ListItem",
            position: 2,
            name: "Time Calculator Online",
            item: pageUrl,
        },
    ],
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How do you calculate the difference between two times?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Convert both times to minutes from midnight (Hours × 60 + Minutes). Subtract the start time from the end time. If the end time is past midnight, add 1,440 minutes (24 hours) before subtracting.",
            },
        },
        {
            "@type": "Question",
            name: "How many seconds are in a 24-hour day?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "There are exactly 86,400 seconds in a standard 24-hour day (24 hours × 60 minutes × 60 seconds).",
            },
        },
    ],
};

export default function TimeCalculatorPage() {
    return (
        <main className="min-h-screen bg-slate-50/50 text-slate-800">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            {/* Header Hero */}
            <header className="border-b border-pink-100/60 bg-gradient-to-b from-blue-50/70 via-white to-transparent px-5 pb-14 pt-32 sm:pt-36">
                <div className="mx-auto max-w-4xl">
                    <nav className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1 text-pink-600 transition hover:text-pink-700"
                        >
                            <ArrowLeft size={16} /> Home
                        </Link>
                        <span>/</span>
                        <span className="text-slate-700">Time Calculator</span>
                    </nav>

                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-blue-700 shadow-2xs">
                        <Timer size={14} /> Productivity &amp; Utilities
                    </div>

                    <h1 className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        {pageTitle}
                    </h1>

                    <p className="mt-5 font-inter text-lg leading-relaxed text-slate-600">
                        {pageDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200/60 pt-4 font-inter text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                            <User size={14} className="text-blue-600" /> Utility Team
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-blue-600" /> Updated August 2026
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={14} className="text-blue-600" /> 6 min read
                        </span>
                    </div>
                </div>
            </header>

            {/* Article Content */}
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6">
                <article className="space-y-10 font-inter text-base leading-relaxed text-slate-700 sm:text-lg">
                    {/* Key Takeaways */}
                    <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/50 p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-lg font-bold text-slate-900">
                            <Sparkles className="text-blue-600" size={20} />
                            Key Highlights
                        </div>
                        <ul className="mt-4 space-y-2.5 font-inter text-sm sm:text-base text-slate-700">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-blue-600" />
                                <span>Time calculators eliminate manual arithmetic errors when computing work hours, flight durations, and global timezone shifts.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-blue-600" />
                                <span>Understanding the 60-base sexagesimal numeral system simplifies manual calculations of minutes and seconds.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-blue-600" />
                                <span>Looking for relationship calculators? Try our free <Link href="/#calculator" className="font-semibold text-pink-600 underline underline-offset-4">FLAMES Calculator</Link>.</span>
                            </li>
                        </ul>
                    </div>

                    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
                        <Image
                            src="/media/time-calculator/time-calculator-1.webp"
                            alt="Calculating time differences and scheduling durations on a calendar"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Why Time Calculations Can Be Tricky
                        </h2>
                        <p>
                            Unlike decimal numbers based on powers of 10, time is measured using the ancient Babylonian sexagesimal (base 60) system: 60 seconds in a minute, 60 minutes in an hour, and 24 hours in a day. Adding or subtracting durations (for example: 3 hours and 45 minutes + 2 hours and 50 minutes = 6 hours and 35 minutes) requires regrouping whenever minutes exceed 59.
                        </p>
                    </section>

                    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
                        <Image
                            src="/media/time-calculator/time-calculator-2.webp"
                            alt="Digital clock and time management calculations"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 2 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Practical Applications in Daily Life
                        </h2>
                        <p>
                            Accurate time math is essential for timesheet tracking, payroll computation, project milestone estimation, athletic interval pacing, and flight itineraries.
                        </p>
                        <p>
                            When planning your romantic date nights or scheduling time with someone special, you can also explore how well your names align using our free <Link href="/#calculator" className="font-semibold text-pink-600 underline underline-offset-4">FLAMES Calculator</Link>!
                        </p>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
