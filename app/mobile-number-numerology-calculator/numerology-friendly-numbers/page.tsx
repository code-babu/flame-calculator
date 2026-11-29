import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HelpCircle, Compass, Calculator } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

const pageTitle = "Numerology Friendly Numbers Chart: 1 to 9 Friend & Enemy Matrix";
const pageDescription =
    "Explore the complete numerology friendly numbers chart. Learn which numbers are friends, enemies, or neutral (1 to 9) for mobile numbers, names, and marriage.";
const pageUrl = "https://www.flamecalculator.in/mobile-number-numerology-calculator/numerology-friendly-numbers";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "numerology friendly numbers",
        "friendly numbers in numerology",
        "numerology friendly number chart",
        "numerology friend enemy chart",
        "friendly number in numerology",
        "friendly and enemy numbers in numerology",
        "numerology number harmony chart",
        "chaldean numerology chart",
        "mulank friendly numbers",
    ],
    alternates: {
        canonical: pageUrl,
        languages: {
            "en-US": pageUrl,
            "en-IN": pageUrl,
            "en-GB": pageUrl,
            "x-default": pageUrl,
        },
    },
    openGraph: {
        title: pageTitle,
        description: pageDescription,
        url: pageUrl,
        type: "article",
        siteName: "FLAMES Calculator",
        locale: "en_US",
        alternateLocale: ["en_IN", "en_GB"],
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
    datePublished: "2026-10-26T00:00:00+00:00",
    dateModified: "2026-10-26T00:00:00+00:00",
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Astrological Team",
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

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "What are numerology friendly numbers?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Numerology friendly numbers are numerical pairs governed by celestial planets that share natural astrological harmony and mutual affinity. When two friendly numbers interact (for example, in mobile phone totals, business partnerships, or marriage), they promote mutual trust, growth, and ease of communication.",
            },
        },
        {
            "@type": "Question",
            name: "Which numbers are considered friendly and enemy numbers in numerology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Every number has specific friends and enemies: For instance, Number 1 (Sun) is friendly with 1, 2, 3, 5, and 9, but in opposition with 8 (Saturn) and 6 (Venus). Number 3 (Guru) and Number 6 (Venus) represent rival teachers (Deva Guru vs Asura Guru) and require cautious handling in business partnerships.",
            },
        },
        {
            "@type": "Question",
            name: "How can I use this numerology number harmony chart for phone numbers and names?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Verify that your phone number's root single digit or your name's single root total (Namaank) belongs to the 'Friendly' category of your birth date Mulank. This ensures that every phone call and email signature reinforces your natural strengths rather than working against them.",
            },
        },
        {
            "@type": "Question",
            name: "Can two people with enemy numbers maintain a successful marriage or partnership?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, but it requires conscious emotional maturity and intentional boundary management. Astrologers often recommend selecting marriage dates, phone numbers, or house numbers that resonate with a neutral, mutually friendly planet (such as Mercury 5) to bridge energetic gaps.",
            },
        },
    ],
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
            name: "Mobile Number Numerology",
            item: "https://www.flamecalculator.in/mobile-number-numerology-calculator",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "Numerology Friendly Numbers",
            item: pageUrl,
        },
    ],
};

const HARMONY_MATRIX_9X9 = [
    { num: 1, planet: "Sun (Surya)", friends: "1, 2, 3, 5, 9", neutral: "4, 7", enemy: "6, 8" },
    { num: 2, planet: "Moon (Chandra)", friends: "1, 2, 5, 7", neutral: "3, 6", enemy: "4, 8, 9" },
    { num: 3, planet: "Jupiter (Guru)", friends: "1, 2, 3, 5, 7, 9", neutral: "6", enemy: "4, 8" },
    { num: 4, planet: "Rahu", friends: "1, 5, 6, 7", neutral: "2, 9", enemy: "4, 8" },
    { num: 5, planet: "Mercury (Budha)", friends: "1, 2, 3, 5, 6", neutral: "7, 8, 9", enemy: "4" },
    { num: 6, planet: "Venus (Shukra)", friends: "1, 5, 6, 7, 8", neutral: "2, 3", enemy: "9" },
    { num: 7, planet: "Ketu", friends: "1, 2, 4, 5, 7", neutral: "3, 6, 8", enemy: "9" },
    { num: 8, planet: "Saturn (Shani)", friends: "3, 5, 6, 7", neutral: "4", enemy: "1, 2, 8, 9" },
    { num: 9, planet: "Mars (Mangal)", friends: "1, 2, 3, 5", neutral: "7", enemy: "4, 8, 9" },
];

export default function NumerologyFriendlyNumbersPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917] antialiased">
            {/* Schema Scripts */}
            <script
                id="article-schema-friendly-matrix"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-friendly-matrix"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-friendly-matrix"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Mobile Number Numerology", href: "/mobile-number-numerology-calculator" },
                    { label: "Friendly Numbers Chart", href: "/mobile-number-numerology-calculator/numerology-friendly-numbers" },
                ]}
                eyebrow="Planetary Relationship & Harmony Science"
                title="Numerology Friendly Numbers: Complete Planetary Compatibility Chart"
                description="Understand the hidden dynamics between friendly and enemy numbers in numerology using the complete 1-to-9 harmony chart for phone numbers, business partners, and marriage dates."
                align="center"
            />

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4">
                <div className="velvet-surface border border-rose-200/15 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="inline-block text-xs font-semibold text-[#fda4af] bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                            Harmony Verification
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold font-serif">
                            Check Your Phone &amp; Birth Harmony Online
                        </h2>
                        <p className="text-sm text-rose-100/80 max-w-md">
                            Verify whether your mobile number total resonates with your birth Mulank using our free real-time calculation engine.
                        </p>
                    </div>

                    <Link
                        href="/mobile-number-numerology-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#260917] font-semibold text-sm shadow-sm hover:bg-[#ffe4e6] transition-colors shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                        <span>Launch Phone Checker</span>
                        <ArrowRight className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                    </Link>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <AdSenseDisplay eager variant="top" className="mt-6" />
            </div>

            {/* GEO / AI Overview Citable Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="bg-[#fff1f2] border border-[#fecdd3] border-l-4 border-l-[#be185d] rounded-2xl p-6 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#be185d] mb-2">
                        <Compass className="w-4 h-4" strokeWidth={1.5} />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-[#4c1026] leading-relaxed">
                        In Vedic and Chaldean numerology, every digit from 1 to 9 is presided over by a celestial planetary body that maintains ancient alliances, neutral connections, and historical rivalries with other planets. Friendly numbers share complementary vibrations—such as the Sun (1) and Moon (2), or Mercury (5) and Venus (6)—fostering ease, mutual respect, and prosperous outcomes in business partnerships, marriage, and mobile telephone lines. Incompatible or enemy pairings (such as Sun 1 versus Saturn 8, or Jupiter 3 versus Venus 6 in commercial rivalry) generate persistent energetic friction or unexpected delays. Aligning your telephone, vehicle, and key dates with friendly digits ensures smooth daily operations.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: Complete 9x9 Compatibility Matrix Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Master 1 to 9 Numerology Number Harmony Matrix
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        Consult the master compatibility matrix below to see the friendly, neutral, and enemy relations for each root number from 1 to 9:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-[#fff1f2] text-[#260917] font-semibold border-b border-[#fecdd3]">
                                <tr>
                                    <th className="p-3.5">Number</th>
                                    <th className="p-3.5">Planetary Ruler</th>
                                    <th className="p-3.5 text-emerald-800">Friendly Numbers</th>
                                    <th className="p-3.5 text-amber-800">Neutral Numbers</th>
                                    <th className="p-3.5 text-[#be185d]">Challenging / Enemy</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#fecdd3]/70">
                                {HARMONY_MATRIX_9X9.map((row) => (
                                    <tr key={row.num} className="hover:bg-[#fff1f2]/60 transition-colors">
                                        <td className="p-3.5 font-bold text-[#be185d] text-base tabular-nums">
                                            {row.num}
                                        </td>
                                        <td className="p-3.5 font-semibold text-[#260917]">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 font-bold text-emerald-700 tabular-nums">
                                            {row.friends}
                                        </td>
                                        <td className="p-3.5 text-amber-800 tabular-nums">
                                            {row.neutral}
                                        </td>
                                        <td className="p-3.5 text-[#be185d] font-medium tabular-nums">
                                            {row.enemy}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 2: Historic Planetary Enmities Explained */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Historic Planetary Clashes Explained
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                Sun (1) vs. Saturn (8)
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                The Father-Son Cosmic Tension
                            </h3>
                            <p className="text-xs sm:text-sm text-[#6d283d] leading-relaxed">
                                In ancient Vedic mythology, Lord Shani is the son of Surya, yet they hold mutual enmity. Pairings between 1 and 8 in business partnerships, phone lines, or marriage dates can generate ego clashes, delays, and friction over authority.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                Jupiter (3) vs. Venus (6)
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                The Two Teachers&apos; Rivalry
                            </h3>
                            <p className="text-xs sm:text-sm text-[#6d283d] leading-relaxed">
                                Jupiter represents spiritual wisdom (Deva Guru), while Venus governs worldly luxury and art (Asura Guru). While they do not destroy each other, their conflicting life priorities can lead to philosophical disagreements.
                            </p>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 3: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-semibold text-[#be185d]">
                            FAQ Guide
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif mt-1">
                            Frequently Asked Questions on Number Compatibility
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqSchema.mainEntity.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white border border-[#fecdd3] rounded-2xl p-5 sm:p-6 shadow-xs hover:border-[#fb7185] transition-colors"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-[#260917] flex items-start gap-2.5">
                                    <HelpCircle className="w-5 h-5 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                    <span>{faq.name}</span>
                                </h3>
                                <p className="mt-2.5 text-xs sm:text-sm text-[#6d283d] leading-relaxed pl-7">
                                    {faq.acceptedAnswer.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Trust Seal */}
                <section className="bg-[#fff1f2] border border-[#fecdd3] rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <ShieldCheck className="w-10 h-10 text-[#be185d] shrink-0" strokeWidth={1.5} />
                    <div>
                        <h4 className="text-sm font-bold text-[#260917]">
                            Calculate Your Birth Mulank &amp; Compatibility
                        </h4>
                        <p className="text-xs text-[#6d283d] mt-1">
                            Want to discover your root birth number and all its friendly companion digits?
                            {" "}
                            <Link
                                href="/lucky-number-calculator"
                                className="text-[#be185d] font-semibold underline underline-offset-2 hover:text-[#9f1239] cursor-pointer"
                            >
                                Open the Lucky Number by Date of Birth Calculator
                            </Link>
                            {" "}or check your telephone line on the{" "}
                            <Link
                                href="/mobile-number-numerology-calculator"
                                className="text-[#be185d] font-semibold underline underline-offset-2 hover:text-[#9f1239] cursor-pointer"
                            >
                                Mobile Numerology Tool
                            </Link>
                            .
                        </p>
                    </div>
                </section>
            </article>

            <RelatedToolsSection
                eyebrow="Related Numerology Tools"
                title="Deepen Your Compatibility Analysis"
                description="Explore our full collection of name spelling meters, birth Mulank guides, and phone compatibility calculators."
                items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/mobile-number-numerology-calculator/numerology-friendly-numbers")}
            />
        </main>
    );
}
