import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Calendar, Sun, Moon, HelpCircle, ArrowRight, ShieldCheck, Compass, Award } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { LuckyNumberTool } from "./LuckyNumberTool";

const pageTitle = "Lucky Number by Date of Birth Calculator: Find Your Mulank";
const pageDescription =
    "Calculate your lucky number by date of birth instantly. Discover your root Mulank, destiny Bhagyank, ruling planet, and lucky colors with our free tool.";
const pageUrl = "https://www.flamecalculator.in/lucky-number-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "lucky number by date of birth",
        "how to find lucky number",
        "dob lucky number calculator",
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
        type: "website",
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

const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Lucky Number by Date of Birth Calculator",
    alternateName: ["Mulank Calculator", "Bhagyank Calculator", "DOB Lucky Number Calculator"],
    url: pageUrl,
    description: pageDescription,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "All (Web Browser, iOS, Android, Desktop)",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
    },
    featureList: [
        "Instant Mulank (Birth Number) single-digit reduction (1 to 9)",
        "Accurate Bhagyank (Destiny Number) full birth date calculation",
        "Vedic planetary ruler associations and element profiling",
        "Auspicious lucky colors, days of the week, and gemstones",
        "Friendly and challenging number compatibility breakdown",
        "100% private, client-side real-time calculation",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Astrological & Numerology Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How do I calculate my lucky number by date of birth?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "To calculate your lucky number by date of birth, sum the digits of the calendar day you were born until you obtain a single digit from 1 to 9. This is your Mulank (birth number). For example, if you were born on the 28th, add 2 + 8 = 10, then 1 + 0 = 1. Your Mulank is 1, ruled by the Sun.",
            },
        },
        {
            "@type": "Question",
            name: "What is the difference between Mulank and Bhagyank?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Mulank (Birth / Psychic Number) is derived solely from your birth day (1 to 31) and governs your inner psychology, personality traits, and desires. Bhagyank (Destiny / Life Path Number) sums your entire birth day, month, and four-digit year, governing your life path, career direction, and karmic destiny after age 30.",
            },
        },
        {
            "@type": "Question",
            name: "How to find lucky number if my birth date reduces to a master number?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In classical Vedic numerology (Ank Jyotish), all numbers are systematically reduced to root single digits between 1 and 9 to identify their presiding planetary ruler. If your full date sums to 11 or 22, it is reduced further (11 becomes 2 ruled by the Moon; 22 becomes 4 ruled by Rahu).",
            },
        },
        {
            "@type": "Question",
            name: "Can I use this dob lucky number calculator for lottery or house numbers?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Numerologists recommend aligning important milestones, vehicle plates, house numbers, and key transaction dates with your Mulank, Bhagyank, and compatible friendly numbers to foster energetic resonance and positive outcomes.",
            },
        },
        {
            "@type": "Question",
            name: "Does changing my name change my lucky number by date of birth?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "No. Your date of birth is fixed at the moment of your birth and your Mulank and Bhagyank remain constant throughout your life. Changing your name alters your Name Number (Namaank), which can be tuned to align with your fixed birth numbers.",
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
            name: "Lucky Number Calculator",
            item: pageUrl,
        },
    ],
};

const PLANET_TABLE = [
    {
        num: 1,
        planet: "Sun (Surya)",
        element: "Fire",
        ruler: "Leadership & Vitality",
        colors: "Gold, Sun Yellow, Orange",
        friendly: "1, 2, 3, 5, 9",
        dates: "1st, 10th, 19th, 28th",
    },
    {
        num: 2,
        planet: "Moon (Chandra)",
        element: "Water",
        ruler: "Intuition & Diplomacy",
        colors: "White, Silver, Cream",
        friendly: "1, 2, 5, 7",
        dates: "2nd, 11th, 20th, 29th",
    },
    {
        num: 3,
        planet: "Jupiter (Guru)",
        element: "Ether / Fire",
        ruler: "Wisdom & Self-Expression",
        colors: "Yellow, Saffron, Amber",
        friendly: "1, 2, 3, 5, 7, 9",
        dates: "3rd, 12th, 21st, 30th",
    },
    {
        num: 4,
        planet: "Rahu (North Node)",
        element: "Earth / Air",
        ruler: "Innovation & Strategy",
        colors: "Electric Blue, Slate Grey",
        friendly: "1, 5, 6, 7",
        dates: "4th, 13th, 22nd, 31st",
    },
    {
        num: 5,
        planet: "Mercury (Budha)",
        element: "Earth",
        ruler: "Commerce & Communication",
        colors: "Emerald Green, Mint",
        friendly: "1, 2, 3, 5, 6",
        dates: "5th, 14th, 23rd",
    },
    {
        num: 6,
        planet: "Venus (Shukra)",
        element: "Water / Earth",
        ruler: "Love, Art & Luxury",
        colors: "Royal Blue, Rose Pink",
        friendly: "1, 5, 6, 7, 8",
        dates: "6th, 15th, 24th",
    },
    {
        num: 7,
        planet: "Ketu (South Node)",
        element: "Ether / Water",
        ruler: "Mysticism & Research",
        colors: "Sea Green, Smoke Grey",
        friendly: "1, 2, 4, 5, 7",
        dates: "7th, 16th, 25th",
    },
    {
        num: 8,
        planet: "Saturn (Shani)",
        element: "Air / Earth",
        ruler: "Discipline & High Karma",
        colors: "Navy Blue, Charcoal, Black",
        friendly: "3, 5, 6, 7",
        dates: "8th, 17th, 26th",
    },
    {
        num: 9,
        planet: "Mars (Mangal)",
        element: "Fire",
        ruler: "Courage & Protection",
        colors: "Crimson Red, Scarlet, Coral",
        friendly: "1, 2, 3, 5",
        dates: "9th, 18th, 27th",
    },
];

export default function LuckyNumberCalculatorPage() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-amber-500/20">
            {/* Structured Data Script Tags */}
            <script
                id="webapp-schema-lucky-number"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
            />
            <script
                id="faq-schema-lucky-number"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-lucky-number"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Lucky Number Calculator", href: "/lucky-number-calculator" },
                    ]}
                />
            </div>

            {/* Hero Section */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-xs sm:text-sm font-semibold mb-4">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Free Vedic Numerology Engine</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    Lucky Number by Date of Birth Calculator (Mulank &amp; Bhagyank)
                </h1>

                {/* Opening 80 Words targeting primary and secondary keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Calculate your authentic <strong className="text-foreground">lucky number by date of birth</strong> instantly to discover your root psychic Mulank and lifetime destiny Bhagyank. If you have been searching for <strong className="text-foreground">how to find lucky number</strong> coordinates without complicated astrological charts, our free <strong className="text-foreground">dob lucky number calculator</strong> decodes your celestial birth vibration in seconds.
                </p>
            </header>

            {/* Interactive Calculator Component */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
                <LuckyNumberTool />
            </section>

            {/* GEO / AI Overview Answer Capsule (Strictly within top 30% area) */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
                <div className="bg-gradient-to-br from-amber-500/10 via-card to-orange-500/10 border-2 border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-2">
                        <Compass className="w-4 h-4 text-amber-500" />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        Your lucky number by date of birth is calculated through Vedic numerology by reducing your birth day and full birth date into single root digits (1 to 9). In this system, your primary ruling number—known as Mulank or Psychic Number—is determined solely by the day of the month you were born (for example, born on the 28th: 2 + 8 = 10 -&gt; 1 + 0 = 1, ruled by the Sun). Your secondary destiny number—Bhagyank—sums the entire date, month, and year. Each number is governed by a celestial planetary body that dictates your natural strengths, compatible partners, lucky days, and favorable colors. To find yours, select your day, month, and year of birth in the calculator above and click Calculate.
                    </p>
                </div>
            </section>

            {/* Spoke Cluster Quick Navigation */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-12">
                <div className="text-center mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        In-Depth Vedic Guides
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground mt-1">
                        Explore Our Detailed Numerology Learning Guides
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        href="/lucky-number-calculator/what-is-my-mulank"
                        className="group bg-card hover:bg-secondary/40 border border-border hover:border-amber-500/40 rounded-2xl p-5 transition-all shadow-sm flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 transition-transform">
                                <Sun className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-foreground text-base group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                                What Is My Mulank?
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                                Complete 1 to 9 birth number reference guide with quick lookup table for every calendar date.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 mt-4">
                            Read Mulank Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>

                    <Link
                        href="/lucky-number-calculator/bhagyank-calculation-by-dob"
                        className="group bg-card hover:bg-secondary/40 border border-border hover:border-rose-500/40 rounded-2xl p-5 transition-all shadow-sm flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 transition-transform">
                                <Moon className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-foreground text-base group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                                Bhagyank Calculation
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                                Master the step-by-step arithmetic to calculate your destiny life path number from your full birth date.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400 mt-4">
                            Read Bhagyank Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>

                    <Link
                        href="/lucky-number-calculator/how-to-find-lucky-number"
                        className="group bg-card hover:bg-secondary/40 border border-border hover:border-purple-500/40 rounded-2xl p-5 transition-all shadow-sm flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 transition-transform">
                                <Compass className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-foreground text-base group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                How to Find Lucky Numbers
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                                Discover 3 proven astrological and numerological methods to identify your daily and lifetime auspicious numbers.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-400 mt-4">
                            Read Astrology Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>
                </div>
            </section>

            {/* Authoritative Content Sections */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
                {/* H2 Section 1 */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        How to Calculate Your Lucky Number from Date of Birth
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        In classical Indian Ank Jyotish (Vedic numerology), your birth date is not random—it holds a specific mathematical frequency governed by nine celestial bodies. There are two primary numbers calculated from your date of birth:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2.5">
                            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-sm">
                                <Sun className="w-4 h-4" />
                                <span>1. Mulank (Root / Birth Number)</span>
                            </div>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                                Calculated strictly by adding the digits of your <strong>day of birth</strong> (1 to 31) until you reach a single number from 1 to 9.
                            </p>
                            <div className="bg-secondary/50 rounded-xl p-3 font-mono text-xs text-foreground">
                                <strong>Example:</strong> Born on 29th<br />
                                2 + 9 = 11 ➔ 1 + 1 = <strong>2</strong> (Mulank: 2, Ruled by Moon)
                            </div>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2.5">
                            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-sm">
                                <Moon className="w-4 h-4" />
                                <span>2. Bhagyank (Destiny / Life Path Number)</span>
                            </div>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                                Calculated by adding <strong>every digit</strong> of your entire birth date: Day + Month + Year, reduced to a single digit.
                            </p>
                            <div className="bg-secondary/50 rounded-xl p-3 font-mono text-xs text-foreground">
                                <strong>Example:</strong> Born 15-08-1995<br />
                                (1+5) + (0+8) + (1+9+9+5) = 6 + 8 + 24 = 38 ➔ 3+8 = 11 ➔ 1+1 = <strong>2</strong>
                            </div>
                        </div>
                    </div>
                </section>

                {/* H2 Section 2 */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Mulank vs Bhagyank: What is the Key Difference?
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        While both numbers are derived from your date of birth, they govern different chapters and layers of your life. Understanding the harmony or friction between your Mulank and Bhagyank explains why your personality may sometimes feel at odds with your professional life path.
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border">
                                <tr>
                                    <th className="p-3.5 sm:p-4">Attribute</th>
                                    <th className="p-3.5 sm:p-4">Mulank (Birth / Psychic Number)</th>
                                    <th className="p-3.5 sm:p-4">Bhagyank (Destiny / Life Path Number)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60 bg-card">
                                <tr>
                                    <td className="p-3.5 sm:p-4 font-semibold text-foreground">Source of Calculation</td>
                                    <td className="p-3.5 sm:p-4 text-muted-foreground">Day of birth only (1 to 31)</td>
                                    <td className="p-3.5 sm:p-4 text-muted-foreground">Complete date: Day + Month + Year</td>
                                </tr>
                                <tr>
                                    <td className="p-3.5 sm:p-4 font-semibold text-foreground">Core Representation</td>
                                    <td className="p-3.5 sm:p-4 text-muted-foreground">Inner personality, emotional instincts, desires</td>
                                    <td className="p-3.5 sm:p-4 text-muted-foreground">Life purpose, career progression, ultimate fate</td>
                                </tr>
                                <tr>
                                    <td className="p-3.5 sm:p-4 font-semibold text-foreground">Dominant Age Phase</td>
                                    <td className="p-3.5 sm:p-4 text-muted-foreground">Most influential from birth to age 30–35</td>
                                    <td className="p-3.5 sm:p-4 text-muted-foreground">Takes dominant command after age 35</td>
                                </tr>
                                <tr>
                                    <td className="p-3.5 sm:p-4 font-semibold text-foreground">Can It Be Changed?</td>
                                    <td className="p-3.5 sm:p-4 text-muted-foreground">Permanent and fixed at birth</td>
                                    <td className="p-3.5 sm:p-4 text-muted-foreground">Permanent and fixed at birth</td>
                                </tr>
                                <tr>
                                    <td className="p-3.5 sm:p-4 font-semibold text-foreground">Best Used For</td>
                                    <td className="p-3.5 sm:p-4 text-muted-foreground">Daily habits, lucky colors, personal choices</td>
                                    <td className="p-3.5 sm:p-4 text-muted-foreground">Career choice, major investments, marriage timing</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* H2 Section 3: Comprehensive Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Ruling Planets and Characteristics for Numbers 1 to 9
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        Every single-digit number corresponds to an ancient planetary force. Review the master reference table below to see your planetary ruler, primary element, favorable colors, and compatible partner numbers:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border">
                                <tr>
                                    <th className="p-3 sm:p-3.5">No.</th>
                                    <th className="p-3 sm:p-3.5">Ruling Planet</th>
                                    <th className="p-3 sm:p-3.5">Birth Days of Month</th>
                                    <th className="p-3 sm:p-3.5">Element</th>
                                    <th className="p-3 sm:p-3.5">Auspicious Colors</th>
                                    <th className="p-3 sm:p-3.5">Compatible Numbers</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60 bg-card">
                                {PLANET_TABLE.map((row) => (
                                    <tr key={row.num} className="hover:bg-secondary/20 transition-colors">
                                        <td className="p-3 sm:p-3.5 font-bold text-amber-600 dark:text-amber-400">
                                            {row.num}
                                        </td>
                                        <td className="p-3 sm:p-3.5 font-semibold text-foreground">
                                            {row.planet}
                                        </td>
                                        <td className="p-3 sm:p-3.5 text-muted-foreground">
                                            {row.dates}
                                        </td>
                                        <td className="p-3 sm:p-3.5 text-muted-foreground">
                                            {row.element}
                                        </td>
                                        <td className="p-3 sm:p-3.5 text-muted-foreground">
                                            {row.colors}
                                        </td>
                                        <td className="p-3 sm:p-3.5 font-medium text-foreground">
                                            {row.friendly}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* H2 Section 4: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                            Knowledge Base
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif mt-1">
                            Frequently Asked Questions on Lucky Numbers
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqSchema.mainEntity.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-card border border-border rounded-2xl p-5 sm:p-6 shadow-sm hover:border-amber-500/30 transition-colors"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-foreground flex items-start gap-2.5">
                                    <HelpCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                    <span>{faq.name}</span>
                                </h3>
                                <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed pl-7">
                                    {faq.acceptedAnswer.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Editorial Trust & Methodology Capsule */}
                <section className="bg-secondary/30 border border-border/80 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <ShieldCheck className="w-10 h-10 text-amber-500 shrink-0" />
                    <div>
                        <h4 className="text-sm font-bold text-foreground">
                            100% Private, Authentic Vedic Numerology Arithmetic
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                            All birthdate calculations execute entirely within your browser. No birth records or personal data are ever uploaded, tracked, or stored on external servers.
                        </p>
                    </div>
                </section>
            </article>

            {/* Related Tools Suite */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
                <RelatedToolsSection
                    eyebrow="Complementary Calculators & Guides"
                    title="Explore More Astrological & Relationship Tools"
                    description="Deepen your compatibility insights with our complete collection of love percentage meters, Gun Milan horoscope matching, and 90s name games."
                    items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-number-calculator")}
                />
            </div>
        </main>
    );
}
