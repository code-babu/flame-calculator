import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, HelpCircle, Activity } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { AdSenseDisplay } from "@/components/ads";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "Love Percentage by Name: How Name Matching Algorithms Work";
const pageDescription =
    "Learn how love percentage by name is calculated using letter frequency and numerology. See step-by-step algorithms used by digital love meters and FLAMES.";
const pageUrl = "https://www.flamecalculator.in/flames-percentage-calculator/love-percentage-by-name";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "love percentage by name",
        "love flames by name",
        "name love percentage algorithm",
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
    datePublished: "2026-10-24T00:00:00+00:00",
    dateModified: "2026-10-24T00:00:00+00:00",
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Editorial Team",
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
            name: "How is love percentage by name mathematically calculated?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Love percentage by name is computed by comparing the letter sets of two names. Algorithms either use character-frequency elimination (as in FLAMES), vowel-consonant ratios, ASCII sum hashing, or Pythagorean alphabetical reduction to generate a consistent score between 0% and 100%.",
            },
        },
        {
            "@type": "Question",
            name: "Does changing a nickname affect the love flames by name score?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Since letter matching algorithms analyze exact spelling characters, changing a full name to a pet name or nickname alters the letter count and common letter cancellation, yielding a distinct compatibility score.",
            },
        },
        {
            "@type": "Question",
            name: "Are name love percentage algorithms based on real science?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Name compatibility tests are mathematical novelty algorithms based on linguistic patterns, phonetics, and traditional game rules. While fun and psychologically engaging, real relationship success relies on mutual trust, emotional maturity, and shared values.",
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
            name: "FLAMES Percentage Calculator",
            item: "https://www.flamecalculator.in/flames-percentage-calculator",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "Love Percentage by Name",
            item: pageUrl,
        },
    ],
};

export default function LovePercentageByNamePage() {
    return (
        <div className="min-h-screen bg-[#fff5f6] text-[#260917]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                breadcrumbs={[
                    { label: "Percentage Meter", href: "/flames-percentage-calculator" },
                    { label: "Love Percentage by Name" },
                ]}
                eyebrow="Algorithm Breakdown"
                title="Love Percentage by Name: How Name Matching Algorithms Work"
                description="Calculating a love percentage by name has been a beloved digital tradition since the early days of the web. Whether you play the classic love flames by name game or analyze letter frequency, understanding the name love percentage algorithm reveals how linguistic harmony translates into romantic scores."
                maxWidth="4xl"
            />

            <AdSenseDisplay eager variant="top" className="mt-8" />

            <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
                {/* GEO Answer Capsule */}
                <aside className="rounded-2xl border border-[#fecdd3] border-l-4 border-l-[#be185d] bg-[#fff1f2] p-5 text-left">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#9f1239]">
                        <Sparkles size={15} strokeWidth={1.5} />
                        <span>Quick Summary: The 3 Core Love Percentage Methods</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                        A love percentage by name is calculated through three primary methods: letter elimination, numeric
                        hashing, or vowel-consonant harmony. In the FLAMES algorithm, common letters between two partners&apos; names
                        are cancelled out, and the remaining letters dictate the relationship outcome across six categories
                        (Friendship, Love, Affection, Marriage, Enemies, Soulmates), converted into a percentage between 35% and 100%.
                        Digital love meters often supplement this by summing ASCII character codes and calculating modular
                        remainders, ensuring the score remains deterministic—producing identical results whenever the exact same two
                        names are tested.
                    </p>
                </aside>

                {/* Callout Banner to Interactive Tool */}
                <div className="velvet-surface flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-200/15 p-6 text-white sm:flex-row sm:items-center sm:p-8">
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/20 bg-[#340e21]/90 px-3 py-1 text-xs font-medium text-[#fda4af]">
                            <Activity size={14} strokeWidth={1.5} />
                            Live Calculation
                        </span>
                        <h2 className="font-serif-display mt-2.5 text-xl font-semibold text-white sm:text-2xl">
                            Want to test your names right now?
                        </h2>
                        <p className="mt-1 text-xs text-rose-100/85 sm:text-sm">
                            Run your names through our real-time percentage algorithm with animated radial visualization.
                        </p>
                    </div>

                    <Link
                        href="/flames-percentage-calculator"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-[#260917] shadow-xs transition-colors duration-200 hover:bg-[#ffe4e6]"
                    >
                        <span>Test your love percentage by name</span>
                        <ArrowRight size={14} strokeWidth={1.5} />
                    </Link>
                </div>

                {/* Educational Body */}
                <article className="space-y-8 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs sm:p-10">
                    <div>
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Comparing the 3 Popular Name Love Percentage Algorithms
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[#6d283d]">
                            Different digital platforms use varying mathematical models to calculate romance scores. Here is an architectural
                            comparison of the three standard algorithms found across the web:
                        </p>

                        <div className="mt-6 grid gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <span className="tabular-nums inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#ffe4e6] text-xs font-semibold text-[#be185d]">
                                    1
                                </span>
                                <h3 className="mt-3 text-base font-semibold text-[#260917]">FLAMES Letter Cancellation</h3>
                                <p className="mt-2 text-xs leading-relaxed text-[#6d283d]">
                                    Eliminates shared letters, calculates remaining letter count, and cycles modularly around 6 categories. Highly nostalgic, transparent, and repeatable.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <span className="tabular-nums inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#f5f3ff] text-xs font-semibold text-[#6d28d9]">
                                    2
                                </span>
                                <h3 className="mt-3 text-base font-semibold text-[#260917]">ASCII Code Hash Sum</h3>
                                <p className="mt-2 text-xs leading-relaxed text-[#6d283d]">
                                    Converts each character into its ASCII numeric equivalent, sums both strings, and applies a modulus 100 operation. Used by classic JavaScript love meters.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <span className="tabular-nums inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#eff6ff] text-xs font-semibold text-[#1d4ed8]">
                                    3
                                </span>
                                <h3 className="mt-3 text-base font-semibold text-[#260917]">Vowel-Consonant Harmony</h3>
                                <p className="mt-2 text-xs leading-relaxed text-[#6d283d]">
                                    Evaluates vowel balance (A, E, I, O, U) between names. Names with complementary phonetic cadences earn higher affinity points.
                                </p>
                            </div>
                        </div>
                    </div>

                    <AdSenseDisplay className="my-6 px-0" />

                    <div>
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Why Letter Elimination Remains the Gold Standard
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[#6d283d]">
                            While basic hashing algorithms act as a black box where users cannot see the math, testing{" "}
                            <strong className="font-semibold text-[#260917]">love flames by name</strong> offers visual transparency.
                            Users can cross out letters with a pencil on a sheet of paper or watch the digital cancellation animation live,
                            validating the authenticity of the result.
                        </p>
                    </div>

                    <AdSenseDisplay className="my-6 px-0" />

                    <div>
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Frequently Asked Questions
                        </h2>
                        <div className="mt-6 space-y-4">
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="flex items-center gap-2 text-base font-semibold text-[#260917]">
                                    <HelpCircle size={18} strokeWidth={1.5} className="shrink-0 text-[#be185d]" />
                                    How is love percentage by name mathematically calculated?
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                    It compares characters from both names using letter cancellation, character harmony, and modular arithmetic
                                    to deliver a repeatable percentage score.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="flex items-center gap-2 text-base font-semibold text-[#260917]">
                                    <HelpCircle size={18} strokeWidth={1.5} className="shrink-0 text-[#be185d]" />
                                    Does changing a nickname affect the score?
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                    Yes. Because letter matching operates on exact alphabets, modifying a name spelling or using a nickname changes
                                    the remainder count and generates a fresh compatibility score.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="flex items-center gap-2 text-base font-semibold text-[#260917]">
                                    <HelpCircle size={18} strokeWidth={1.5} className="shrink-0 text-[#be185d]" />
                                    Are name love percentage algorithms based on real science?
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                    They are entertaining mathematical novelty games rooted in linguistics and schoolroom traditions. Real relationship success
                                    relies on communication, shared values, and mutual respect.
                                </p>
                            </div>
                        </div>
                    </div>
                </article>
            </div>

            <RelatedToolsSection
                items={[
                    {
                        title: "FLAMES Calculator Percentage Meter",
                        description:
                            "Test your love percentage by name using our interactive animated radial love score meter.",
                        href: "/flames-percentage-calculator",
                    },
                    {
                        title: "Love Calculator FLAMES Guide",
                        description:
                            "Explore how the love calculator FLAMES works, step-by-step mathematical examples, and outcome tiers.",
                        href: "/flames-percentage-calculator/love-calculator-flames",
                    },
                    {
                        title: "FLAMES Rules & Mathematical Guide",
                        description:
                            "Dive into modular arithmetic and circular array indexing proofs behind the letter elimination game.",
                        href: "/flames-calculator-guide",
                    },
                    {
                        title: "Retro Name Compatibility Games",
                        description:
                            "Explore 90s nostalgia paper games like MASH, Fortune Tellers, and classic pen-and-paper tests.",
                        href: "/name-compatibility-game",
                    },
                ]}
            />
        </div>
    );
}
