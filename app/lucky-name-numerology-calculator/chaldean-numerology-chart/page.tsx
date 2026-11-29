import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HelpCircle, Compass, Calculator, Star } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

const pageTitle = "Chaldean Numerology Chart: 1 to 8 Letter Values & Alphabet Table";
const pageDescription =
    "Explore the ancient Chaldean numerology chart. Letter values from 1 to 8, sacred number 9, compound name vibrations, and how to calculate your destiny name.";
const pageUrl = "https://www.flamecalculator.in/lucky-name-numerology-calculator/chaldean-numerology-chart";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "chaldean numerology chart",
        "chaldean chart",
        "chaldean numerology numbers",
        "chaldean alphabet values table",
        "chaldean numerology table",
        "chaldean number values for alphabet",
        "name numerology chaldean system",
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
        name: "FLAMES Calculator Editorial & Numerology Team",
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
            name: "What is the Chaldean chart in numerology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The Chaldean chart is an ancient Babylonian alphabet-to-number mapping system. Unlike the Western Pythagorean system which assigns letters 1 to 9 in alphabetical order, the Chaldean chart assigns numbers from 1 to 8 based purely on acoustic sound frequencies and planetary vibrations.",
            },
        },
        {
            "@type": "Question",
            name: "Why is number 9 omitted from individual letters in the Chaldean chart?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Chaldean mysticism, the number 9 represents the divine, highest spiritual perfection, and sacred completion. Because it is considered holy, no single mortal alphabet letter is assigned the value 9. However, if the total sum of all letters in a name adds up to 9, it is retained as an auspicious root outcome ruled by Mars.",
            },
        },
        {
            "@type": "Question",
            name: "Which letters belong to which numbers in the Chaldean numerology chart?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In the Chaldean chart: 1 = A, I, J, Q, Y; 2 = B, K, R; 3 = C, G, L, S; 4 = D, M, T; 5 = E, H, N, X; 6 = U, V, W; 7 = O, Z; and 8 = F, P. Number 9 has no single letter assigned.",
            },
        },
        {
            "@type": "Question",
            name: "What is the difference between single and compound Chaldean numerology numbers?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Single numbers (1 to 9) represent the outer physical persona and ruling planetary temperament. Compound numbers (such as 14, 19, 23, 27, 32, 46) reveal the occult, karmic, and destiny forces operating beneath the surface.",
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
            name: "Name Numerology Calculator",
            item: "https://www.flamecalculator.in/lucky-name-numerology-calculator",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "Chaldean Numerology Chart",
            item: pageUrl,
        },
    ],
};

const CHALDEAN_FULL_TABLE = [
    { number: 1, letters: "A, I, J, Q, Y", planet: "Sun (Surya)", nature: "Independence, Authority, Initiative" },
    { number: 2, letters: "B, K, R", planet: "Moon (Chandra)", nature: "Intuition, Diplomacy, Sensitivity" },
    { number: 3, letters: "C, G, L, S", planet: "Jupiter (Guru)", nature: "Wisdom, Creative Expression, Ambition" },
    { number: 4, letters: "D, M, T", planet: "Rahu / Uranus", nature: "Practicality, System Building, Innovation" },
    { number: 5, letters: "E, H, N, X", planet: "Mercury (Budha)", nature: "Commerce, Adaptability, Rapid Thought" },
    { number: 6, letters: "U, V, W", planet: "Venus (Shukra)", nature: "Harmony, Luxury, Artistic Magnetism" },
    { number: 7, letters: "O, Z", planet: "Ketu / Neptune", nature: "Spirituality, Mysticism, Deep Analysis" },
    { number: 8, letters: "F, P", planet: "Saturn (Shani)", nature: "Discipline, Endurance, Karmic Authority" },
    { number: 9, letters: "Excluded from Single Letters", planet: "Mars (Mangal)", nature: "Sacred Divine Number (Appears as Sum Total)" },
];

export default function ChaldeanNumerologyChartPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917] antialiased">
            {/* Schema Scripts */}
            <script
                id="article-schema-chaldean"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-chaldean"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-chaldean"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Name Numerology Calculator", href: "/lucky-name-numerology-calculator" },
                    { label: "Chaldean Chart", href: "/lucky-name-numerology-calculator/chaldean-numerology-chart" },
                ]}
                eyebrow="Ancient Babylonian & Vedic Sound Science"
                title="Chaldean Chart: Alphabet Numbers, Meanings & Values"
                description="Master the sacred chaldean chart to decode your name vibration. Understand how ancient chaldean numerology numbers shape destiny using the 1 to 8 alphabet values table."
                align="center"
            />

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4">
                <div className="velvet-surface border border-rose-200/15 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="inline-block text-xs font-semibold text-[#fda4af] bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                            Free Calculation Tool
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold font-serif">
                            Calculate Your Chaldean Name Number
                        </h2>
                        <p className="text-sm text-rose-100/80 max-w-md">
                            Input your name to see letter-by-letter Chaldean numerical values, compound totals, and planetary rulers in seconds.
                        </p>
                    </div>

                    <Link
                        href="/lucky-name-numerology-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#260917] font-semibold text-sm shadow-sm hover:bg-[#ffe4e6] transition-colors shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                        <span>Open Chaldean Calculator</span>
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
                        Historical Overview &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-[#4c1026] leading-relaxed">
                        The Chaldean numerology chart is an ancient metaphysical system originating in ancient Mesopotamia (Babylonia) and closely aligned with Indian Vedic astrology. It assigns numerical values from 1 to 8 to letters based on acoustic sound frequencies and planetary vibrations rather than arbitrary alphabet order. The number 9 is deliberately excluded from individual letters because it was considered sacred, divine, and complete in itself; however, 9 can appear as the total compound sum of a name. The Chaldean system is widely regarded by professional numerologists as the most accurate framework for analyzing personal names, baby names, and commercial brand identities.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: Complete Chaldean Alphabet Values Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Complete Chaldean Alphabet Values Table (1 to 8)
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        Reference the official Chaldean sound chart below to determine the numerical weight of any English alphabet letter:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-[#fff1f2] text-[#260917] font-semibold border-b border-[#fecdd3]">
                                <tr>
                                    <th className="p-3.5">Value</th>
                                    <th className="p-3.5">Assigned Letters</th>
                                    <th className="p-3.5">Governing Celestial Planet</th>
                                    <th className="p-3.5">Core Energetic Nature</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#fecdd3]/70">
                                {CHALDEAN_FULL_TABLE.map((row) => (
                                    <tr key={row.number} className="hover:bg-[#fff1f2]/60 transition-colors">
                                        <td className="p-3.5 font-bold text-[#be185d] text-base tabular-nums">
                                            {row.number}
                                        </td>
                                        <td className="p-3.5 font-bold text-[#260917]">
                                            {row.letters}
                                        </td>
                                        <td className="p-3.5 text-[#6d283d]">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 text-[#6d283d]">
                                            {row.nature}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 2: Why Number 9 is Sacred */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Why the Number 9 is Sacred in the Chaldean Chart
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        One of the most frequent questions beginners ask is: <em>&ldquo;Why is there no letter assigned to the number 9 in the Chaldean system?&rdquo;</em>
                    </p>

                    <div className="bg-white border border-[#fecdd3] rounded-2xl p-6 space-y-4 shadow-xs">
                        <div className="flex items-start gap-3">
                            <Star className="w-5 h-5 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                            <div>
                                <h3 className="font-bold text-sm text-[#260917]">
                                    The Divine Unattainable Vibration
                                </h3>
                                <p className="text-xs sm:text-sm text-[#6d283d] mt-1 leading-relaxed">
                                    Ancient Chaldean priests believed that the number 9 represented the ultimate supreme reality and divine perfection. In esoteric mathematics, any number multiplied by 9 reduces back to 9 (e.g., 9 &times; 7 = 63 &rarr; 6+3 = 9), symbolizing an immortal, unchangeable divine force.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <Star className="w-5 h-5 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                            <div>
                                <h3 className="font-bold text-sm text-[#260917]">
                                    Can a Name Still Equal 9?
                                </h3>
                                <p className="text-xs sm:text-sm text-[#6d283d] mt-1 leading-relaxed">
                                    Yes! While no individual alphabet letter carries a base value of 9, the <strong className="text-[#260917]">sum total</strong> of all letters in a name can certainly reduce to 9 (e.g., Compound 18 = 1+8 = 9, or Compound 27 = 2+7 = 9). When this occurs, the name is ruled by fiery Mars (Mangal), bestowing courage, humanitarian leadership, and defensive valor.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 3: Chaldean vs Pythagorean Comparison */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Chaldean vs Pythagorean: Which System Should You Use?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                The Chaldean System
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                Best for Personal &amp; Baby Names
                            </h3>
                            <ul className="text-xs sm:text-sm text-[#6d283d] space-y-1.5 list-disc list-inside">
                                <li>Rooted in ancient acoustic sound vibrations</li>
                                <li>Recognizes profound occult compound numbers (10 to 52)</li>
                                <li>Considers the name as commonly spoken, not just legal certificate</li>
                                <li>Preferred across India, Asia, and modern predictive astrology</li>
                            </ul>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                The Pythagorean System
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                Best for Modern Western Psychological Profiles
                            </h3>
                            <ul className="text-xs sm:text-sm text-[#6d283d] space-y-1.5 list-disc list-inside">
                                <li>Assigns letters in straightforward alphabetical order (1 to 9)</li>
                                <li>Focuses heavily on Soul Urge and Personality Number subsets</li>
                                <li>Requires exact full legal birth certificate name</li>
                                <li>Widely used in contemporary Western self-help literature</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Section 4: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-semibold text-[#be185d]">
                            FAQ Guide
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif mt-1">
                            Frequently Asked Questions About the Chaldean Chart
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
                            Decode Your Chaldean Vibration Automatically
                        </h4>
                        <p className="text-xs text-[#6d283d] mt-1">
                            Skip manual letter addition. Put your name through our free
                            {" "}
                            <Link
                                href="/lucky-name-numerology-calculator"
                                className="text-[#be185d] font-semibold underline underline-offset-2 hover:text-[#9f1239] cursor-pointer"
                            >
                                Lucky Name Numerology Calculator
                            </Link>
                            {" "}to view compound insights and planetary alignments in seconds.
                        </p>
                    </div>
                </section>
            </article>

            <RelatedToolsSection
                eyebrow="Related Numerology & Astrological Tools"
                title="Continue Your Metaphysical Exploration"
                description="Deepen your numerical insights with our complete collection of birth Mulank calculators, destiny Bhagyank guides, and 90s name compatibility tests."
                items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-name-numerology-calculator/chaldean-numerology-chart")}
            />
        </main>
    );
}
