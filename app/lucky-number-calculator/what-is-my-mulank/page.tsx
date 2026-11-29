import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle, Compass, Calculator, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

const pageTitle = "What Is My Mulank? How to Find Your Mulank Number Fast";
const pageDescription =
    "Wondering what is my Mulank? Learn the exact formula to calculate your Mulank number from 1 to 9, discover your ruling planet, and uncover hidden traits.";
const pageUrl = "https://www.flamecalculator.in/lucky-number-calculator/what-is-my-mulank";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "what is my mulank",
        "how to find mulank number",
        "mulank in numerology meaning",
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
        name: "FLAMES Calculator Astrological & Numerology Team",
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
            name: "What is my Mulank in Vedic numerology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Your Mulank (also called Root Number or Psychic Number) is the single digit obtained by summing the digits of the calendar day you were born (from 1 to 31). It governs your innate nature, subconscious inclinations, and primary strengths.",
            },
        },
        {
            "@type": "Question",
            name: "How to find mulank number if I was born on a double-digit date?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "If you were born on a date between the 10th and 31st, simply add the two digits together. For example, if you were born on the 24th, calculate 2 + 4 = 6. If the sum is still double digits, add again: 29th becomes 2 + 9 = 11, then 1 + 1 = 2.",
            },
        },
        {
            "@type": "Question",
            name: "Does Mulank change after marriage or legal name changes?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "No. Your Mulank is permanently anchored to the solar day you were born. Name changes only influence your Name Number (Namaank), while your Mulank remains eternal throughout your life.",
            },
        },
        {
            "@type": "Question",
            name: "Which planet rules my Mulank?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Each Mulank from 1 to 9 is governed by a specific celestial planet: 1 is Sun, 2 is Moon, 3 is Jupiter, 4 is Rahu, 5 is Mercury, 6 is Venus, 7 is Ketu, 8 is Saturn, and 9 is Mars.",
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
            item: "https://www.flamecalculator.in/lucky-number-calculator",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "What Is My Mulank?",
            item: pageUrl,
        },
    ],
};

const MULANK_LOOKUP_TABLE = [
    { day: "1st, 10th, 19th, 28th", mulank: 1, planet: "Sun (Surya)", element: "Fire", keyTrait: "Leadership, Ambition & Executive Will" },
    { day: "2nd, 11th, 20th, 29th", mulank: 2, planet: "Moon (Chandra)", element: "Water", keyTrait: "Intuition, Diplomacy & Compassion" },
    { day: "3rd, 12th, 21st, 30th", mulank: 3, planet: "Jupiter (Guru)", element: "Ether / Fire", keyTrait: "Wisdom, Teaching & Creative Expression" },
    { day: "4th, 13th, 22nd, 31st", mulank: 4, planet: "Rahu", element: "Earth / Air", keyTrait: "Innovation, Strategic Thinking & Resilience" },
    { day: "5th, 14th, 23rd", mulank: 5, planet: "Mercury (Budha)", element: "Earth", keyTrait: "Communication, Adaptability & Commercial Flair" },
    { day: "6th, 15th, 24th", mulank: 6, planet: "Venus (Shukra)", element: "Water / Earth", keyTrait: "Charm, Harmony, Luxury & Artistic Taste" },
    { day: "7th, 16th, 25th", mulank: 7, planet: "Ketu", element: "Ether / Water", keyTrait: "Mysticism, Research & Analytical Depth" },
    { day: "8th, 17th, 26th", mulank: 8, planet: "Saturn (Shani)", element: "Air / Earth", keyTrait: "Discipline, Endurance & Karmic Mastery" },
    { day: "9th, 18th, 27th", mulank: 9, planet: "Mars (Mangal)", element: "Fire", keyTrait: "Courage, Passion & Humanitarian Leadership" },
];

const MULANK_CARDS = [
    { label: "Mulank 1 · Sun", title: "The Born Leader", body: "Independent, bold, and ambitious. Mulank 1 individuals demand autonomy and excel when leading organizations and initiating pioneering projects." },
    { label: "Mulank 2 · Moon", title: "The Diplomat", body: "Emotionally intuitive, peaceful, and empathetic. They excel in partnerships, mediation, arts, and resolving complex emotional disputes." },
    { label: "Mulank 3 · Jupiter", title: "The Wise Counselor", body: "Expressive, optimistic, and knowledge-oriented. Born under Guru's blessing, they are natural teachers, advisors, speakers, and authors." },
    { label: "Mulank 4 · Rahu", title: "The Rebel Strategist", body: "Unconventional, analytical, and relentless. They question dogma, engineer breakthrough technologies, and thrive where structure meets disruption." },
    { label: "Mulank 5 · Mercury", title: "The Master Trader", body: "Fast, witty, adaptable, and commercially brilliant. They crave freedom, travel, and excel in marketing, business, and quick networking." },
    { label: "Mulank 6 · Venus", title: "The Aesthetic Charmer", body: "Magnetic, loving, and fond of luxury and harmony. They uplift aesthetics in fashion, design, hospitality, relationships, and the home." },
    { label: "Mulank 7 · Ketu", title: "The Mystic Researcher", body: "Deeply introspective, spiritual, and analytical. They possess psychic intuition and excel in philosophy, occult sciences, and research." },
    { label: "Mulank 8 · Saturn", title: "The Karmic Titan", body: "Stoic, disciplined, and hardworking. Governed by Lord Shani, their early struggles yield monumental authority and long-term executive success." },
    { label: "Mulank 9 · Mars", title: "The Fearless Warrior", body: "Energetic, courageous, and protective. Ruled by Mangal, they fight fiercely for justice, protect the vulnerable, and achieve heroic triumphs." },
];

export default function WhatIsMyMulankPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917] antialiased">
            {/* Schema Scripts */}
            <script
                id="article-schema-mulank"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-mulank"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-mulank"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Lucky Number Calculator", href: "/lucky-number-calculator" },
                    { label: "What Is My Mulank?", href: "/lucky-number-calculator/what-is-my-mulank" },
                ]}
                eyebrow="Complete Vedic Numerology Reference"
                title="What Is My Mulank? Meaning, Formula & Calculation Guide"
                description="Learn how to find your Mulank number coordinates in Vedic numerology, governing your inner psychology, personality traits, and ruling planet."
                align="center"
            />

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4">
                <div className="velvet-surface border border-rose-200/15 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="inline-block text-xs font-semibold text-[#fda4af] bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                            Interactive Calculator
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold font-serif">
                            Calculate Your Mulank &amp; Lucky Numbers Automatically
                        </h2>
                        <p className="text-sm text-rose-100/80 max-w-md">
                            Skip manual additions. Enter your birth day, month, and year to unlock your complete planetary profile, lucky days, and friendly numbers in seconds.
                        </p>
                    </div>

                    <Link
                        href="/lucky-number-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#260917] font-semibold text-sm shadow-sm hover:bg-[#ffe4e6] transition-colors shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                        <span>Open Lucky Number Calculator</span>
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
                        Definition &bull; AI Overview Summary
                    </div>
                    <p className="text-sm sm:text-base text-[#4c1026] leading-relaxed">
                        In Vedic numerology (Ank Jyotish), your <strong>Mulank</strong> (also known as Root Number or Psychic Number) is a single-digit integer from 1 to 9 derived strictly from the day of the month on which you were born. If born between the 1st and 9th, your Mulank equals your date directly. If born on a double-digit date (10th to 31st), the two digits are summed until reduced to a single digit (e.g., 28th = 2 + 8 = 10 &rarr; 1 + 0 = 1). Your Mulank dictates your subconscious personality, instinctual behavior, natural creative strengths, and ruling planetary energy.
                    </p>
                </div>
            </section>

            {/* Main Content Article */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: The Exact Mathematical Formula */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        How to Find Mulank Number: The Exact Step-by-Step Formula
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        Finding your Mulank requires no astrological birth chart or complex software. The mathematical rule is straightforward: only the calendar date of your birth is used, completely ignoring the birth month and year.
                    </p>

                    <div className="bg-white border border-[#fecdd3] rounded-2xl p-6 space-y-4 shadow-xs">
                        <h3 className="text-base font-bold text-[#260917]">
                            The 2-Step Reduction Formula:
                        </h3>
                        <ol className="list-decimal list-inside space-y-2 text-sm text-[#6d283d]">
                            <li>
                                <strong className="text-[#260917]">Identify your birth date:</strong> Note the calendar day (1 to 31) when you were born.
                            </li>
                            <li>
                                <strong className="text-[#260917]">Reduce to a single digit:</strong> If your date is already 1 through 9, that is your Mulank. If it is 10 or greater, add the two digits together. If the sum is still double digits (such as 29), repeat the process once more until you reach a number between 1 and 9.
                            </li>
                        </ol>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                            <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-xl p-3 text-xs text-[#260917] tabular-nums">
                                <span className="font-bold text-[#be185d] block mb-1">Single Digit Born:</span>
                                Born on the <strong>7th</strong><br />
                                Mulank = <strong>7</strong> (Ketu)
                            </div>
                            <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-xl p-3 text-xs text-[#260917] tabular-nums">
                                <span className="font-bold text-[#be185d] block mb-1">Standard Double Digit:</span>
                                Born on the <strong>15th</strong><br />
                                1 + 5 = <strong>6</strong> (Venus)
                            </div>
                            <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-xl p-3 text-xs text-[#260917] tabular-nums">
                                <span className="font-bold text-[#be185d] block mb-1">Two-Stage Reduction:</span>
                                Born on the <strong>29th</strong><br />
                                2 + 9 = 11 &rarr; 1 + 1 = <strong>2</strong> (Moon)
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Quick Lookup Table 1 to 31 */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Complete 1 to 31 Birthdate-to-Mulank Quick Lookup Table
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        Find your calendar birth day in the table below to immediately verify your root Mulank, ruling planet, elemental force, and defining life trait:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-[#fff1f2] text-[#260917] font-semibold border-b border-[#fecdd3]">
                                <tr>
                                    <th className="p-3.5">Mulank</th>
                                    <th className="p-3.5">Birth Days of Month</th>
                                    <th className="p-3.5">Ruling Planet</th>
                                    <th className="p-3.5">Element</th>
                                    <th className="p-3.5">Core Archetype</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#fecdd3]/70">
                                {MULANK_LOOKUP_TABLE.map((row) => (
                                    <tr key={row.mulank} className="hover:bg-[#fff1f2]/60 transition-colors">
                                        <td className="p-3.5 font-bold text-[#be185d] text-base tabular-nums">
                                            {row.mulank}
                                        </td>
                                        <td className="p-3.5 font-medium text-[#260917] tabular-nums">
                                            {row.day}
                                        </td>
                                        <td className="p-3.5 text-[#6d283d]">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 text-[#6d283d]">
                                            {row.element}
                                        </td>
                                        <td className="p-3.5 text-[#6d283d]">
                                            {row.keyTrait}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 3: Detailed Breakdown of Mulank 1 to 9 */}
                <section className="space-y-6">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Mulank in Numerology Meaning: Numbers 1 through 9 Explained
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {MULANK_CARDS.map((card) => (
                            <div key={card.label} className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                                <span className="text-xs font-semibold text-[#be185d] tabular-nums">
                                    {card.label}
                                </span>
                                <h3 className="font-bold text-base text-[#260917]">{card.title}</h3>
                                <p className="text-xs text-[#6d283d] leading-relaxed">
                                    {card.body}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 4: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-semibold text-[#be185d]">
                            Common Questions
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif mt-1">
                            Frequently Asked Questions About Mulank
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
                            Explore Your Full Planetary Coordinates
                        </h4>
                        <p className="text-xs text-[#6d283d] mt-1">
                            Ready to see your Bhagyank, lucky colors, auspicious days, and gemstone pairings alongside your Mulank?
                            {" "}
                            <Link
                                href="/lucky-number-calculator"
                                className="text-[#be185d] font-semibold underline underline-offset-2 hover:text-[#9f1239] cursor-pointer"
                            >
                                Launch the Lucky Number by Date of Birth Calculator
                            </Link>
                            .
                        </p>
                    </div>
                </section>
            </article>

            <RelatedToolsSection
                eyebrow="Related Vedic & Compatibility Guides"
                title="Continue Your Numerology Journey"
                description="Deepen your astrological understanding with our complete suite of destiny calculations and classic relationship tests."
                items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-number-calculator/what-is-my-mulank")}
            />
        </main>
    );
}
