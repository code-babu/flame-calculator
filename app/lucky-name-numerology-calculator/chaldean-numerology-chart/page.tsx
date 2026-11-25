import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HelpCircle, Compass, Layers, Calculator, Star } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";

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
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-purple-500/20">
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

            {/* Breadcrumb Navigation */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Name Numerology Calculator", href: "/lucky-name-numerology-calculator" },
                        { label: "Chaldean Chart", href: "/lucky-name-numerology-calculator/chaldean-numerology-chart" },
                    ]}
                />
            </div>

            {/* Header / Hero */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-700 dark:text-purple-300 text-xs sm:text-sm font-semibold mb-4">
                    <Layers className="w-4 h-4 text-purple-500" />
                    <span>Ancient Babylonian &amp; Vedic Sound Science</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    Chaldean Chart: Alphabet Numbers, Meanings &amp; Values
                </h1>

                {/* Opening paragraph with primary, secondary, and semantic keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Master the sacred <strong className="text-foreground">chaldean chart</strong> to decode your name vibration. Understand how ancient <strong className="text-foreground">chaldean numerology numbers</strong> shape destiny, and reference our complete <strong className="text-foreground">chaldean alphabet values table</strong> from 1 to 8.
                </p>
            </header>

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
                <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                            Free Calculation Tool
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold">
                            Calculate Your Chaldean Name Number
                        </h2>
                        <p className="text-sm text-white/90 max-w-md">
                            Input your name to see letter-by-letter Chaldean numerical values, compound totals, and planetary rulers in seconds.
                        </p>
                    </div>

                    <Link
                        href="/lucky-name-numerology-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-bold text-sm shadow-md hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-purple-600" />
                        <span>Open Chaldean Calculator</span>
                        <ArrowRight className="w-4 h-4 text-slate-700" />
                    </Link>
                </div>
            </div>

            {/* GEO / AI Overview Citable Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="bg-secondary/40 border border-border rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-2">
                        <Compass className="w-4 h-4" />
                        Historical Overview &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        The Chaldean numerology chart is an ancient metaphysical system originating in ancient Mesopotamia (Babylonia) and closely aligned with Indian Vedic astrology. It assigns numerical values from 1 to 8 to letters based on acoustic sound frequencies and planetary vibrations rather than arbitrary alphabet order. The number 9 is deliberately excluded from individual letters because it was considered sacred, divine, and complete in itself; however, 9 can appear as the total compound sum of a name. The Chaldean system is widely regarded by professional numerologists as the most accurate framework for analyzing personal names, baby names, and commercial brand identities.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: Complete Chaldean Alphabet Values Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Complete Chaldean Alphabet Values Table (1 to 8)
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        Reference the official Chaldean sound chart below to determine the numerical weight of any English alphabet letter:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border">
                                <tr>
                                    <th className="p-3.5">Value</th>
                                    <th className="p-3.5">Assigned Letters</th>
                                    <th className="p-3.5">Governing Celestial Planet</th>
                                    <th className="p-3.5">Core Energetic Nature</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60 bg-card">
                                {CHALDEAN_FULL_TABLE.map((row) => (
                                    <tr key={row.number} className="hover:bg-secondary/20 transition-colors">
                                        <td className="p-3.5 font-bold text-purple-600 dark:text-purple-400 text-base">
                                            {row.number}
                                        </td>
                                        <td className="p-3.5 font-bold text-foreground">
                                            {row.letters}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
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
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Why the Number 9 is Sacred in the Chaldean Chart
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        One of the most frequent questions beginners ask is: <em>&ldquo;Why is there no letter assigned to the number 9 in the Chaldean system?&rdquo;</em>
                    </p>

                    <div className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
                        <div className="flex items-start gap-3">
                            <Star className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-bold text-sm text-foreground">
                                    The Divine Unattainable Vibration
                                </h3>
                                <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                                    Ancient Chaldean priests believed that the number 9 represented the ultimate supreme reality and divine perfection. In esoteric mathematics, any number multiplied by 9 reduces back to 9 (e.g., 9 × 7 = 63 ➔ 6+3 = 9), symbolizing an immortal, unchangeable divine force.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <Star className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-bold text-sm text-foreground">
                                    Can a Name Still Equal 9?
                                </h3>
                                <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                                    Yes! While no individual alphabet letter carries a base value of 9, the <strong>sum total</strong> of all letters in a name can certainly reduce to 9 (e.g., Compound 18 = 1+8 = 9, or Compound 27 = 2+7 = 9). When this occurs, the name is ruled by fiery Mars (Mangal), bestowing courage, humanitarian leadership, and defensive valor.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 3: Chaldean vs Pythagorean Comparison */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Chaldean vs Pythagorean: Which System Should You Use?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                                The Chaldean System
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Best for Personal &amp; Baby Names
                            </h3>
                            <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 list-disc list-inside">
                                <li>Rooted in ancient acoustic sound vibrations</li>
                                <li>Recognizes profound occult compound numbers (10 to 52)</li>
                                <li>Considers the name as commonly spoken, not just legal certificate</li>
                                <li>Preferred across India, Asia, and modern predictive astrology</li>
                            </ul>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                The Pythagorean System
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Best for Modern Western Psychological Profiles
                            </h3>
                            <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 list-disc list-inside">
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
                        <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                            FAQ Guide
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif mt-1">
                            Frequently Asked Questions About the Chaldean Chart
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqSchema.mainEntity.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-card border border-border rounded-2xl p-5 sm:p-6 shadow-sm hover:border-purple-500/30 transition-colors"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-foreground flex items-start gap-2.5">
                                    <HelpCircle className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                                    <span>{faq.name}</span>
                                </h3>
                                <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed pl-7">
                                    {faq.acceptedAnswer.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Trust Seal */}
                <section className="bg-secondary/30 border border-border rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <ShieldCheck className="w-10 h-10 text-purple-500 shrink-0" />
                    <div>
                        <h4 className="text-sm font-bold text-foreground">
                            Decode Your Chaldean Vibration Automatically
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                            Skip manual letter addition. Put your name through our free
                            {" "}
                            <Link
                                href="/lucky-name-numerology-calculator"
                                className="text-purple-600 dark:text-purple-400 font-semibold underline underline-offset-2 hover:text-purple-700"
                            >
                                Lucky Name Numerology Calculator
                            </Link>
                            {" "}to view compound insights and planetary alignments in seconds.
                        </p>
                    </div>
                </section>
            </article>

            {/* Related Tools Suite */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
                <RelatedToolsSection
                    eyebrow="Related Numerology & Astrological Tools"
                    title="Continue Your Metaphysical Exploration"
                    description="Deepen your numerical insights with our complete collection of birth Mulank calculators, destiny Bhagyank guides, and 90s name compatibility tests."
                    items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-name-numerology-calculator/chaldean-numerology-chart")}
                />
            </div>
        </main>
    );
}
