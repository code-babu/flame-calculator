import type { Metadata } from "next";
import Link from "next/link";
import {
    Sparkles,
    ArrowRight,
    Star,
    Compass,
    Heart,
    Briefcase,
    HelpCircle,
    CheckCircle2,
    BookOpen,
    Eye,
    ShieldCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";

const pageTitle = "Navamsa Chart Meaning: What Is Navamsa Chart in Astrology?";
const pageDescription =
    "Understand the true Navamsa chart meaning in Vedic astrology. Learn what the D9 chart represents, why it activates after marriage, and how to analyze it.";
const pageUrl = "https://www.flamecalculator.in/d9-navamsa-chart-calculator/navamsa-chart-meaning";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "navamsa chart meaning",
        "what is navamsa chart",
        "navamsa chart analysis",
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
        name: "FLAMES Calculator Vedic Astrology Team",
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
            name: "What is a Navamsa chart in Vedic astrology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A Navamsa chart (D9) is the ninth harmonic divisional chart in Vedic astrology. It is created by dividing each 30-degree zodiac sign of the primary Rashi chart into nine equal segments of 3°20'. While the D1 chart portrays your external circumstances and physical body, the Navamsa chart reveals your soul's hidden potential, spiritual dharma, and marital destiny.",
            },
        },
        {
            "@type": "Question",
            name: "Why does the Navamsa chart activate after marriage or age 28?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The Navamsa represents maturity, inner destiny (Bhagya), and sustained partnerships. Before age 28 or prior to marriage, individuals primarily act out their initial Rashi conditioning. Once Saturn matures around age 28–30 or when the legal and emotional bond of marriage takes place, the subconscious planetary forces in D9 begin steering everyday life decisions.",
            },
        },
        {
            "@type": "Question",
            name: "Can an exalted planet in D1 become weak in D9 Navamsa?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. In Vedic astrology, a planet that is exalted in the Rashi chart (D1) but debilitated in Navamsa (D9) is likened to a king who looks powerful externally but suffers internal anxiety and cannot sustain long-term victories. Conversely, a debilitated planet in D1 that gains exaltation in D9 (Neecha Bhanga through Navamsa) produces unexpected triumphs later in life.",
            },
        },
        {
            "@type": "Question",
            name: "How does Navamsa chart analysis predict my spouse?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "By examining the 7th house of the D9 chart, its sign lord, planets residing within it, and aspects cast upon it, astrologers can identify your future spouse's temperament, physical features, moral values, and how your partnership will evolve over decades.",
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
            name: "D9 Navamsa Chart Calculator",
            item: "https://www.flamecalculator.in/d9-navamsa-chart-calculator",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "Navamsa Chart Meaning",
            item: pageUrl,
        },
    ],
};

const D9_HOUSES_GUIDE = [
    { house: "1st House (Lagna)", significance: "Soul identity, true temperament after age 30, physical vitality, spiritual path, and subconscious nature." },
    { house: "2nd House", significance: "Speech after marriage, family wealth accumulation, dietary choices, and values shared with your spouse." },
    { house: "3rd House", significance: "Courage, communication style in intimate partnerships, writing skills, and resilience during relationship struggles." },
    { house: "4th House", significance: "Domestic happiness, inner peace, emotional contentment within the marital home, and maternal relations." },
    { house: "5th House", significance: "Past-life merit (Purva Punya), romance, intelligence, spiritual mantras, and progeny outcomes." },
    { house: "6th House", significance: "Marital conflicts, daily debts, health challenges faced together, and ability to overcome domestic disputes." },
    { house: "7th House", significance: "Spouse's personality, physical appearance, marital harmony, commitment durability, and lifelong partner traits." },
    { house: "8th House", significance: "In-laws' financial standing, longevity of marriage, joint assets, transformational crises, and hidden spiritual depths." },
    { house: "9th House (Bhagya)", significance: "Divine fortune, father-in-law relations, higher philosophy, spiritual pilgrimage, and marital blessing." },
    { house: "10th House", significance: "Dharma fulfillment, public standing earned through joint marital efforts, and post-marriage career trajectory." },
    { house: "11th House", significance: "Realization of marital dreams, financial gains through partnerships, shared social circles, and elder siblings." },
    { house: "12th House", significance: "Subconscious intimacy, bedroom pleasures, spiritual liberation (Moksha), overseas relocation, and charitable giving." },
];

export default function NavamsaChartMeaningPage() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-purple-500/20">
            {/* Structured Data Schemas */}
            <script
                id="article-schema-navamsa-meaning"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-navamsa-meaning"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-navamsa-meaning"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "D9 Navamsa Chart Calculator", href: "/d9-navamsa-chart-calculator" },
                        { label: "Navamsa Chart Meaning", href: "/d9-navamsa-chart-calculator/navamsa-chart-meaning" },
                    ]}
                />
            </div>

            {/* Header / Hero */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-700 dark:text-purple-300 text-xs sm:text-sm font-semibold mb-4">
                    <BookOpen className="w-4 h-4 text-purple-500" />
                    <span>Vedic Astrological Guide</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    Navamsa Chart Meaning in Vedic Astrology: The Complete Beginner&apos;s Guide
                </h1>

                {/* First 80 Words targeting primary and secondary keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Exploring the profound <strong className="text-foreground">navamsa chart meaning</strong> is vital for anyone seeking authentic astrological clarity. If you are asking <strong className="text-foreground">what is navamsa chart</strong> and why classical scholars deem it second only to the birth chart, rigorous <strong className="text-foreground">navamsa chart analysis</strong> unlocks your marital destiny, spiritual strengths, and hidden soul potentials.
                </p>

                {/* Primary CTA to parent tool */}
                <div className="mt-6 flex justify-center">
                    <Link
                        href="/d9-navamsa-chart-calculator"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm sm:text-base shadow-lg shadow-purple-500/20 transition-all hover:scale-[1.02]"
                    >
                        <Sparkles className="w-4 h-4" />
                        Calculate your personal D9 chart for free
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </header>

            {/* GEO / AI Overview Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-4">
                <div className="bg-gradient-to-br from-purple-500/10 via-card to-pink-500/10 border-2 border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-md">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 mb-2">
                        <Compass className="w-4 h-4 text-purple-500" />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        The Navamsa chart (D9) is the ninth harmonic divisional chart in Vedic astrology, formed by dividing each 30-degree zodiac sign into nine equal segments of 3°20&apos;. In Parashari astrology, the birth chart (D1) represents the seed and outward body, whereas the Navamsa represents the blooming fruit, revealing soul evolution, internal fortitude, and marital compatibility. Navamsa activates predominantly after marriage or past age 28, acting as the ultimate test of planetary strength. A planet dignified in D9 will unfailingly produce positive results despite obstacles in D1. Understanding your D9 chart clarifies spouse appearance, relationship longevity, and life dharma.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 mt-12 space-y-12">
                {/* Section 1: What is Navamsa Chart */}
                <section className="bg-card border border-border rounded-3xl p-6 sm:p-8 space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        What Is Navamsa Chart and How Is It Derived?
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                        In Sanskrit, <em>Nava</em> means nine and <em>Amsa</em> means portion or division. Therefore, Navamsa translates directly to the &quot;ninth division.&quot; In the Vedic framework of 16 divisional charts (Shodashvarga), the D9 holds supreme authority.
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                        Every zodiac sign encompasses 30 degrees of the ecliptic. When divided by 9, each Navamsa segment equals exactly <strong>3 degrees and 20 minutes (3°20&apos;)</strong>. This mathematical duration corresponds identically to the span of one single <em>Nakshatra Pada</em> (quarter of a lunar mansion). With 27 Nakshatras each having 4 padas, there are precisely 108 padas in the entire zodiac—matching the sacred 108 beads of the Japa Mala.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        <div className="p-4 rounded-xl border border-border bg-secondary/30">
                            <span className="font-bold text-foreground text-sm block">1 Sign = 30°</span>
                            <span className="text-xs text-muted-foreground">Contains 9 equal segments of 3°20&apos;</span>
                        </div>
                        <div className="p-4 rounded-xl border border-border bg-secondary/30">
                            <span className="font-bold text-foreground text-sm block">108 Navamsas</span>
                            <span className="text-xs text-muted-foreground">Matches 108 Nakshatra Padas in the cosmos</span>
                        </div>
                        <div className="p-4 rounded-xl border border-border bg-secondary/30">
                            <span className="font-bold text-foreground text-sm block">9th Harmonic</span>
                            <span className="text-xs text-muted-foreground">Governs Dharma, fortune, and marital longevity</span>
                        </div>
                    </div>
                </section>

                {/* Section 2: Why it activates after marriage / 28 */}
                <section className="bg-card border border-border rounded-3xl p-6 sm:p-8 space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Why the Navamsa Chart Activates After Age 28 &amp; Marriage
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                        A recurring question in Vedic astrology is why the Navamsa chart is considered the &quot;second half of life&quot; chart. There are two primary cosmological reasons:
                    </p>
                    <div className="space-y-4 pt-2">
                        <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 font-bold text-sm">
                                1
                            </div>
                            <div>
                                <h3 className="font-bold text-foreground text-base">Planetary Maturation (Ages 28–32)</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                                    During early adulthood, individuals operate predominantly on instincts and external conditioning represented by the D1 chart. Around age 28 to 30, Saturn completes its first full transit (Saturn return) and Rahu/Ketu complete their nodal cycle. This crystallizes true maturity, shifting mental focus toward long-term destiny and spiritual purpose governed by D9.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center shrink-0 font-bold text-sm">
                                2
                            </div>
                            <div>
                                <h3 className="font-bold text-foreground text-base">The Alchemical Blend of Marriage</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                                    Marriage in Vedic thought is not merely a social ceremony; it is an energetic merger of karmic destinies. Your spouse becomes your primary life partner and mirror. The 7th house and its planetary vibrations in the Navamsa chart awaken directly through intimate cohabitation and shared life responsibilities.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 3: House-by-House Guide */}
                <section className="space-y-6">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                            Significance of All 12 Houses in Navamsa Chart Analysis
                        </h2>
                        <p className="mt-2 text-muted-foreground text-sm sm:text-base">
                            Each house in the D9 chart provides subtle spiritual and relationship nuances distinct from the primary birth chart:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {D9_HOUSES_GUIDE.map((item) => (
                            <div
                                key={item.house}
                                className="bg-card border border-border rounded-2xl p-4 hover:border-purple-500/30 transition-colors shadow-sm"
                            >
                                <span className="font-bold text-foreground text-sm text-purple-600 dark:text-purple-400 block mb-1">
                                    {item.house}
                                </span>
                                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                    {item.significance}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 4: D1 vs D9 Comparison Table */}
                <section className="bg-card border border-border rounded-3xl p-6 sm:p-8 space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        D1 Rashi Chart vs D9 Navamsa Chart: Core Differences
                    </h2>
                    <div className="overflow-x-auto mt-4">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-secondary/40 text-muted-foreground border-b border-border">
                                <tr>
                                    <th className="py-3 px-4 font-semibold">Attribute</th>
                                    <th className="py-3 px-4 font-semibold">D1 Rashi (Birth Chart)</th>
                                    <th className="py-3 px-4 font-semibold">D9 Navamsa Chart</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                <tr>
                                    <td className="py-3 px-4 font-bold text-foreground">Metaphor</td>
                                    <td className="py-3 px-4 text-muted-foreground">The tree and the seed</td>
                                    <td className="py-3 px-4 text-muted-foreground">The fruit and the blossom</td>
                                </tr>
                                <tr>
                                    <td className="py-3 px-4 font-bold text-foreground">Primary Domain</td>
                                    <td className="py-3 px-4 text-muted-foreground">Physical body, external events, career start</td>
                                    <td className="py-3 px-4 text-muted-foreground">Subconscious soul, marriage, spiritual dharma</td>
                                </tr>
                                <tr>
                                    <td className="py-3 px-4 font-bold text-foreground">Activation Period</td>
                                    <td className="py-3 px-4 text-muted-foreground">Active from birth and youth</td>
                                    <td className="py-3 px-4 text-muted-foreground">Peaks after age 28 or solemnization of marriage</td>
                                </tr>
                                <tr>
                                    <td className="py-3 px-4 font-bold text-foreground">Marriage Indicator</td>
                                    <td className="py-3 px-4 text-muted-foreground">Shows whether marriage occurs &amp; timing</td>
                                    <td className="py-3 px-4 text-muted-foreground">Reveals partner&apos;s true nature &amp; relationship durability</td>
                                </tr>
                                <tr>
                                    <td className="py-3 px-4 font-bold text-foreground">Planetary Strength</td>
                                    <td className="py-3 px-4 text-muted-foreground">Visible dignity and external status</td>
                                    <td className="py-3 px-4 text-muted-foreground">Internal stamina and unshakeable resilience</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 5: Next Steps / Internal Links */}
                <section className="bg-gradient-to-br from-purple-500/10 via-card to-pink-500/10 border border-purple-500/30 rounded-3xl p-6 sm:p-8 text-center space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground font-serif">
                        Ready to Explore Your Navamsa Chart?
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
                        Generate your comprehensive Navamsa chart with our free online calculator, or explore our dedicated spouse prediction guide.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <Link
                            href="/d9-navamsa-chart-calculator"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                        >
                            Open D9 Chart Calculator <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/d9-navamsa-chart-calculator/d9-chart-spouse-prediction"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs sm:text-sm font-semibold hover:bg-secondary transition-colors"
                        >
                            Read Spouse Prediction Guide <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </section>

                {/* Section 6: FAQs */}
                <section>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
                        <HelpCircle className="w-3.5 h-3.5" />
                        Common Questions
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Frequently Asked Questions on Navamsa Chart Meaning
                    </h2>
                    <div className="mt-6 space-y-4">
                        {faqSchema.mainEntity.map((faq, idx) => (
                            <details
                                key={idx}
                                className="group bg-card border border-border rounded-2xl p-5 open:bg-secondary/20 transition-colors"
                            >
                                <summary className="font-bold text-foreground text-base sm:text-lg cursor-pointer flex items-center justify-between list-none">
                                    <span>{faq.name}</span>
                                    <span className="text-muted-foreground group-open:rotate-180 transition-transform text-xl">
                                        &darr;
                                    </span>
                                </summary>
                                <p className="mt-3 text-muted-foreground text-sm sm:text-base leading-relaxed">
                                    {faq.acceptedAnswer.text}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>
            </article>

            {/* Related Tools Cross-Linking */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 mb-16">
                <RelatedToolsSection
                    eyebrow="Explore Astrology &amp; Relationship Tools"
                    title="Complementary Compatibility Calculators"
                    description="Deepen your relationship insights with our suite of authentic Vedic astrology and numerology calculators."
                    items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/d9-navamsa-chart-calculator")}
                />
            </div>
        </main>
    );
}
