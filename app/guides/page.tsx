import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight, Sparkles, Compass, Flame, Heart, Users, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const pageTitle = "FLAMES Guides & Rules: Complete Love Calculator Library";
const pageDescription =
    "Explore our complete library of FLAMES guides, game rules, math formulas, 90s nostalgia games, and relationship compatibility tutorials.";
const pageUrl = "https://www.flamecalculator.in/guides";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "flames guide",
        "flames rules",
        "flames game guide",
        "how to play flames guide",
        "flames full form guide",
        "love calculator guides",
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

const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "FLAMES Guides & Relationship Resources Library",
    url: pageUrl,
    description: pageDescription,
    publisher: {
        "@type": "Organization",
        name: "FLAMES Calculator Editorial Team",
        url: "https://www.flamecalculator.in",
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
            name: "Guides",
            item: pageUrl,
        },
    ],
};

interface GuideArticle {
    title: string;
    description: string;
    href: string;
    category: "FLAMES Essentials" | "90s Paper Games" | "Relationship Astrology" | "Quizzes & Dares";
    readTime: string;
    badgeColor: string;
}

const ALL_GUIDES: GuideArticle[] = [
    {
        title: "Love Calculator FLAMES: Meaning & Formula",
        description:
            "Understand the mathematical steps behind name compatibility, letter elimination, and romantic prediction tiers.",
        href: "/flames-percentage-calculator/love-calculator-flames",
        category: "FLAMES Essentials",
        readTime: "5 min read",
        badgeColor: "bg-pink-100 text-pink-700",
    },
    {
        title: "Love Percentage by Name: Algorithm Guide",
        description:
            "Learn how love percentage by name is calculated using letter frequency, ASCII hashing, and phonetic harmony.",
        href: "/flames-percentage-calculator/love-percentage-by-name",
        category: "FLAMES Essentials",
        readTime: "5 min read",
        badgeColor: "bg-pink-100 text-pink-700",
    },
    {
        title: "7 Fun Games Like FLAMES to Play on Paper",
        description:
            "Discover the top nostalgic school paper games like FLAMES: MASH, Origami Fortune Tellers, and paper love meters.",
        href: "/flames-percentage-calculator/games-like-flames",
        category: "90s Paper Games",
        readTime: "6 min read",
        badgeColor: "bg-purple-100 text-purple-700",
    },
    {
        title: "FLAMES Full Form & Acronym Meaning",
        description:
            "Understand the complete history and psychological meaning of F-L-A-M-E-S, classic 90s sibling rules vs modern soulmate interpretations.",
        href: "/flames-full-form",
        category: "FLAMES Essentials",
        readTime: "4 min read",
        badgeColor: "bg-pink-100 text-pink-700",
    },
    {
        title: "How to Play FLAMES with Names on Paper",
        description:
            "The classic pen-and-paper tutorial: step-by-step letter strikethrough, counting remainder cycles, and calculating results by hand.",
        href: "/how-to-play-flames",
        category: "FLAMES Essentials",
        readTime: "5 min read",
        badgeColor: "bg-pink-100 text-pink-700",
    },
    {
        title: "FLAMES Rules & Mathematical Algorithm Guide",
        description:
            "Deep-dive into the circular modular arithmetic formula behind the FLAMES elimination algorithm, edge cases, and code implementation.",
        href: "/flames-calculator-guide",
        category: "FLAMES Essentials",
        readTime: "7 min read",
        badgeColor: "bg-pink-100 text-pink-700",
    },
    {
        title: "FLAMES vs MASH: 90s Paper Games Battle",
        description:
            "A comprehensive retrospective comparing the two greatest 1990s school notebook games: Mansion/Apartment/Shack/House vs FLAMES.",
        href: "/flames-vs-mash",
        category: "90s Paper Games",
        readTime: "6 min read",
        badgeColor: "bg-purple-100 text-purple-700",
    },
    {
        title: "Retro Name Compatibility Games on Paper",
        description:
            "Relive nostalgic paper-and-pen romance games: Fortune Tellers (Cootie Catchers), Hand Cricket, MASH, and classic love percentages.",
        href: "/name-compatibility-game",
        category: "90s Paper Games",
        readTime: "5 min read",
        badgeColor: "bg-purple-100 text-purple-700",
    },
    {
        title: "True Love Test on Paper & Flame",
        description:
            "Learn how the original pen-and-paper true love percentage formula worked in 90s school classrooms before digital love calculators.",
        href: "/true-love-test-on-paper",
        category: "90s Paper Games",
        readTime: "5 min read",
        badgeColor: "bg-purple-100 text-purple-700",
    },
    {
        title: "Name Matching for Marriage Compatibility",
        description:
            "Discover how naming traditions, phonetic vibrations, and linguistic harmony influence long-term relationship success and marital bonding.",
        href: "/name-matching-for-marriage",
        category: "Relationship Astrology",
        readTime: "5 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "What Is My Mulank? Complete Vedic Guide",
        description:
            "Find your root birth number (1 to 9) using the 1–31 lookup table, understand its ruling planet, and decode your core subconscious traits.",
        href: "/lucky-number-calculator/what-is-my-mulank",
        category: "Relationship Astrology",
        readTime: "5 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "Bhagyank Calculation: Life Path Destiny Number",
        description:
            "Master step-by-step arithmetic to calculate your destiny number from your complete birth date and uncover your adult career blueprint.",
        href: "/lucky-number-calculator/bhagyank-calculation-by-dob",
        category: "Relationship Astrology",
        readTime: "5 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "How to Find My Lucky Number in Astrology",
        description:
            "Discover 3 proven methods to find your daily and lifetime lucky numbers using birth date reduction, zodiac signs, and planetary rulers.",
        href: "/lucky-number-calculator/how-to-find-lucky-number",
        category: "Relationship Astrology",
        readTime: "6 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "Numerology Name Correction Online Free Guide",
        description:
            "Learn how subtle spelling tweaks eliminate inauspicious vibrations and elevate your compound name number toward fortune and career success.",
        href: "/lucky-name-numerology-calculator/numerology-name-correction",
        category: "Relationship Astrology",
        readTime: "5 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "Chaldean Chart: Alphabet Numbers & Values",
        description:
            "Master the ancient Babylonian Chaldean sound frequency chart (1 to 8), sacred number 9 rule, and compound vibrations.",
        href: "/lucky-name-numerology-calculator/chaldean-numerology-chart",
        category: "Relationship Astrology",
        readTime: "5 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "Numerology Calculator Tamil (எண் கணிதம்)",
        description:
            "Complete guide to Tamil numerology, Pirandha Enn, Vidhi Enn, and Peyar Enn calculations with auspicious baby naming tips.",
        href: "/lucky-name-numerology-calculator/numerology-calculator-tamil",
        category: "Relationship Astrology",
        readTime: "6 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "Lucky Mobile Number by Date of Birth Match Guide",
        description:
            "Find which 10-digit phone number totals harmonize with your birth Mulank and eliminate communication stress.",
        href: "/mobile-number-numerology-calculator/lucky-mobile-number-by-date-of-birth",
        category: "Relationship Astrology",
        readTime: "5 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "Business Phone Number Numerology for Sales",
        description:
            "Why commercial hotlines totaling 5 (Mercury) and 6 (Venus) attract more leads, accelerate negotiations, and boost cash flow.",
        href: "/mobile-number-numerology-calculator/business-phone-number-numerology",
        category: "Relationship Astrology",
        readTime: "5 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "Numerology Friendly Numbers Complete 9x9 Chart",
        description:
            "Master the complete planetary friendship, neutrality, and enmity matrix for phone lines, names, and relationship harmony.",
        href: "/mobile-number-numerology-calculator/numerology-friendly-numbers",
        category: "Relationship Astrology",
        readTime: "6 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "Navamsa Chart Meaning & Beginner's Analysis Guide",
        description:
            "Understand what the D9 chart represents in Vedic astrology, why it activates after 28, and how to analyze houses.",
        href: "/d9-navamsa-chart-calculator/navamsa-chart-meaning",
        category: "Relationship Astrology",
        readTime: "6 min read",
        badgeColor: "bg-purple-100 text-purple-700",
    },
    {
        title: "D9 Chart Spouse Prediction: 7th House Analysis",
        description:
            "Decode your future partner's temperament, physical traits, and relational harmony through 7th house Navamsa placements.",
        href: "/d9-navamsa-chart-calculator/d9-chart-spouse-prediction",
        category: "Relationship Astrology",
        readTime: "5 min read",
        badgeColor: "bg-pink-100 text-pink-700",
    },
    {
        title: "D10 Dashamsha Career Kundali Calculator Guide",
        description:
            "Move from marriage (D9) to professional prestige (D10) with the authentic Parashara 10th harmonic divisional chart.",
        href: "/d9-navamsa-chart-calculator/d10-chart-calculator",
        category: "Relationship Astrology",
        readTime: "5 min read",
        badgeColor: "bg-blue-100 text-blue-700",
    },
    {
        title: "Gun Milan 36 Gunas Vedic Astrology Matching",
        description:
            "An introduction to Ashtakoota horoscope matching: how the 36 Gunas assess temperament, health, and spiritual harmony between partners.",
        href: "/gun-milan",
        category: "Relationship Astrology",
        readTime: "6 min read",
        badgeColor: "bg-amber-100 text-amber-800",
    },
    {
        title: "Best Friend Test Questions Curated List",
        description:
            "Curated collection of 50+ funny, deep, and creative questions to challenge your closest friends on WhatsApp, social media, or in person.",
        href: "/best-friend-test-questions",
        category: "Quizzes & Dares",
        readTime: "4 min read",
        badgeColor: "bg-blue-100 text-blue-700",
    },
    {
        title: "Friendship Quiz for WhatsApp Generator Guide",
        description:
            "Learn how to create customized BFF dare quizzes, challenge your friends on WhatsApp, and review who knows your secrets best.",
        href: "/friendship-quiz-for-whatsapp",
        category: "Quizzes & Dares",
        readTime: "4 min read",
        badgeColor: "bg-blue-100 text-blue-700",
    },
];

const CATEGORIES = [
    "All Guides",
    "FLAMES Essentials",
    "90s Paper Games",
    "Relationship Astrology",
    "Quizzes & Dares",
] as const;

export default function GuidesHubPage() {
    return (
        <div className="min-h-screen bg-slate-50/50 pb-24 pt-28 sm:pt-32">
            {/* Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <Breadcrumbs items={[{ label: "Guides & Resources" }]} className="mb-6" />

                {/* Hero Header */}
                <header className="max-w-3xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-purple-700">
                        <Compass size={14} />
                        Editorial Knowledge Hub
                    </span>

                    <h1 className="mt-4 font-poppins text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        FLAMES Guides, Game Rules &amp; Relationship Library
                    </h1>

                    <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                        Welcome to our official resource center. Whether you want to master the mathematical formula behind
                        circular letter cancellation, explore 1990s classroom paper games, or learn relationship compatibility
                        secrets, our guides break it down simply.
                    </p>
                </header>

                {/* Interactive Tools Highlight Banner */}
                <aside className="my-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-pink-200 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 p-6 text-white shadow-lg sm:flex-row sm:items-center sm:p-8">
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
                            <Sparkles size={14} />
                            Interactive Tools
                        </span>
                        <h2 className="mt-2 font-poppins text-xl font-bold text-white sm:text-2xl">
                            Ready to test your compatibility right now?
                        </h2>
                        <p className="mt-1 text-xs text-white/90 sm:text-sm">
                            Try our classic FLAMES calculator or get a granular 0%–100% affinity score with our Percentage Meter.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        <Link
                            href="/"
                            className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-900 shadow-xs transition-colors hover:bg-slate-100"
                        >
                            Classic FLAMES
                        </Link>
                        <Link
                            href="/flames-percentage-calculator"
                            className="rounded-xl border border-white/40 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur transition-colors hover:bg-white/20"
                        >
                            Percentage Meter
                        </Link>
                    </div>
                </aside>

                {/* Grid of All Supporting Guides */}
                <section aria-label="Guides Directory" className="mt-12">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {ALL_GUIDES.map((guide) => (
                            <article
                                key={guide.href}
                                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-500/5"
                            >
                                <div>
                                    <div className="flex items-center justify-between text-xs font-semibold">
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-1 ${guide.badgeColor}`}>
                                            {guide.category}
                                        </span>
                                        <span className="flex items-center gap-1 text-slate-400">
                                            <Clock size={12} />
                                            {guide.readTime}
                                        </span>
                                    </div>

                                    <h3 className="mt-5 font-poppins text-xl font-bold text-slate-900 transition-colors group-hover:text-purple-600">
                                        <Link href={guide.href}>
                                            {guide.title}
                                        </Link>
                                    </h3>

                                    <p className="mt-3 font-inter text-sm leading-relaxed text-slate-600">
                                        {guide.description}
                                    </p>
                                </div>

                                <div className="mt-6 pt-4 border-t border-slate-100">
                                    <Link
                                        href={guide.href}
                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 transition-all hover:text-purple-900 group-hover:translate-x-1"
                                    >
                                        <span>Read Full Guide</span>
                                        <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
