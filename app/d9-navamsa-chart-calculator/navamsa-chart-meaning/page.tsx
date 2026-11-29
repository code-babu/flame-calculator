import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, Compass, HelpCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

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
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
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

            <PageHero
                breadcrumbs={[
                    { label: "D9 Navamsa Chart Calculator", href: "/d9-navamsa-chart-calculator" },
                    { label: "Navamsa Chart Meaning" },
                ]}
                eyebrow="Vedic Astrological Guide"
                title="Navamsa Chart Meaning in Vedic Astrology: The Complete Beginner's Guide"
                description="Exploring the profound navamsa chart meaning is vital for anyone seeking astrological clarity. If you are asking what is navamsa chart and why classical scholars deem it second only to the birth chart, navamsa chart analysis unlocks marital destiny, spiritual strengths, and soul potential."
                maxWidth="4xl"
            >
                <div className="mt-6">
                    <Link
                        href="/d9-navamsa-chart-calculator"
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#ffe4e6]"
                    >
                        <Sparkles className="h-4 w-4 text-[#be185d]" strokeWidth={1.5} />
                        Calculate your personal D9 chart for free
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                </div>
            </PageHero>

            <div className="mx-auto max-w-4xl px-4 sm:px-6">
                <AdSenseDisplay eager variant="top" className="mt-8" />
            </div>

            {/* GEO / AI Overview Answer Capsule */}
            <section className="mx-auto mt-10 max-w-4xl px-4 sm:px-6">
                <div className="rounded-2xl border border-[#fecdd3] border-l-4 border-l-[#be185d] bg-[#fff1f2] p-6 sm:p-8">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#9f1239]">
                        <Compass className="h-4 w-4 text-[#be185d]" strokeWidth={1.5} />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        The Navamsa chart (D9) is the ninth divisional chart in Vedic astrology. Each 30-degree zodiac sign is split into nine parts of 3°20&apos;. In Vedic tradition, your birth chart is the seed, while Navamsa is the blooming fruit. It shows your soul growth, inner courage, and marriage harmony. It activates strongly after age 28 and after marriage.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="mx-auto mt-12 max-w-4xl space-y-12 px-4 pb-14 sm:px-6">
                {/* Section 1 */}
                <section className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs sm:p-8">
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        What Is Navamsa Chart and How Is It Derived?
                    </h2>
                    <p className="text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        In Sanskrit, <em>Nava</em> means nine and <em>Amsa</em> means portion or division. Therefore, Navamsa translates directly to the &quot;ninth division.&quot; In the Vedic framework of 16 divisional charts (Shodashvarga), the D9 holds supreme authority.
                    </p>
                    <p className="text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        Every zodiac sign encompasses 30 degrees of the ecliptic. When divided by 9, each Navamsa segment equals exactly <strong className="tabular-nums text-[#260917]">3 degrees and 20 minutes (3°20&apos;)</strong>. This mathematical duration corresponds identically to the span of one single <em>Nakshatra Pada</em> (quarter of a lunar mansion). With 27 Nakshatras each having 4 padas, there are precisely 108 padas in the entire zodiac—matching the sacred 108 beads of the Japa Mala.
                    </p>
                    <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                        <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                            <span className="tabular-nums block text-sm font-semibold text-[#260917]">1 Sign = 30°</span>
                            <span className="text-xs text-[#6d283d]">Contains 9 equal segments of 3°20&apos;</span>
                        </div>
                        <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                            <span className="tabular-nums block text-sm font-semibold text-[#260917]">108 Navamsas</span>
                            <span className="text-xs text-[#6d283d]">Matches 108 Nakshatra Padas in the cosmos</span>
                        </div>
                        <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                            <span className="tabular-nums block text-sm font-semibold text-[#260917]">9th Harmonic</span>
                            <span className="text-xs text-[#6d283d]">Governs Dharma, fortune, and marital longevity</span>
                        </div>
                    </div>
                </section>

                {/* Section 2 */}
                <section className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs sm:p-8">
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        Why the Navamsa Chart Activates After Age 28 &amp; Marriage
                    </h2>
                    <p className="text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        A recurring question in Vedic astrology is why the Navamsa chart is considered the &quot;second half of life&quot; chart. There are two primary cosmological reasons:
                    </p>
                    <div className="space-y-4 pt-2">
                        <div className="flex items-start gap-3">
                            <div className="tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f5f3ff] text-sm font-semibold text-[#6d28d9]">
                                1
                            </div>
                            <div>
                                <h3 className="text-base font-semibold text-[#260917]">Planetary Maturation (Ages 28–32)</h3>
                                <p className="mt-1 text-xs leading-relaxed text-[#6d283d] sm:text-sm">
                                    During early adulthood, individuals operate predominantly on instincts and external conditioning represented by the D1 chart. Around age 28 to 30, Saturn completes its first full transit (Saturn return) and Rahu/Ketu complete their nodal cycle. This crystallizes true maturity, shifting mental focus toward long-term destiny and spiritual purpose governed by D9.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ffe4e6] text-sm font-semibold text-[#be185d]">
                                2
                            </div>
                            <div>
                                <h3 className="text-base font-semibold text-[#260917]">The Alchemical Blend of Marriage</h3>
                                <p className="mt-1 text-xs leading-relaxed text-[#6d283d] sm:text-sm">
                                    Marriage in Vedic thought is not merely a social ceremony; it is an energetic merger of karmic destinies. Your spouse becomes your primary life partner and mirror. The 7th house and its planetary vibrations in the Navamsa chart awaken directly through intimate cohabitation and shared life responsibilities.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 3 */}
                <section className="space-y-6">
                    <div>
                        <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                            Significance of All 12 Houses in Navamsa Chart Analysis
                        </h2>
                        <p className="mt-2 text-sm text-[#6d283d] sm:text-base">
                            Each house in the D9 chart provides subtle spiritual and relationship nuances distinct from the primary birth chart:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {D9_HOUSES_GUIDE.map((item) => (
                            <div
                                key={item.house}
                                className="rounded-2xl border border-[#fecdd3] bg-white p-4 shadow-xs transition-colors duration-200 hover:border-[#fb7185]"
                            >
                                <span className="mb-1 block text-sm font-semibold text-[#be185d]">
                                    {item.house}
                                </span>
                                <p className="text-xs leading-relaxed text-[#6d283d] sm:text-sm">
                                    {item.significance}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 4 */}
                <section className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs sm:p-8">
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        D1 Rashi Chart vs D9 Navamsa Chart: Core Differences
                    </h2>
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="border-b border-[#fecdd3] bg-[#fff1f2] text-[#260917]">
                                <tr>
                                    <th className="px-4 py-3 font-semibold">Attribute</th>
                                    <th className="px-4 py-3 font-semibold">D1 Rashi (Birth Chart)</th>
                                    <th className="px-4 py-3 font-semibold">D9 Navamsa Chart</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#ffe4e6]">
                                <tr>
                                    <td className="px-4 py-3 font-semibold text-[#260917]">Metaphor</td>
                                    <td className="px-4 py-3 text-[#6d283d]">The tree and the seed</td>
                                    <td className="px-4 py-3 text-[#6d283d]">The fruit and the blossom</td>
                                </tr>
                                <tr className="bg-[#fff5f6]/50">
                                    <td className="px-4 py-3 font-semibold text-[#260917]">Primary Domain</td>
                                    <td className="px-4 py-3 text-[#6d283d]">Physical body, external events, career start</td>
                                    <td className="px-4 py-3 text-[#6d283d]">Subconscious soul, marriage, spiritual dharma</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-semibold text-[#260917]">Activation Period</td>
                                    <td className="px-4 py-3 text-[#6d283d]">Active from birth and youth</td>
                                    <td className="px-4 py-3 text-[#6d283d]">Peaks after age 28 or solemnization of marriage</td>
                                </tr>
                                <tr className="bg-[#fff5f6]/50">
                                    <td className="px-4 py-3 font-semibold text-[#260917]">Marriage Indicator</td>
                                    <td className="px-4 py-3 text-[#6d283d]">Shows whether marriage occurs &amp; timing</td>
                                    <td className="px-4 py-3 text-[#6d283d]">Reveals partner&apos;s true nature &amp; relationship durability</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-semibold text-[#260917]">Planetary Strength</td>
                                    <td className="px-4 py-3 text-[#6d283d]">Visible dignity and external status</td>
                                    <td className="px-4 py-3 text-[#6d283d]">Internal stamina and unshakeable resilience</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 5: CTA */}
                <section className="velvet-surface space-y-4 rounded-2xl border border-rose-200/15 p-6 text-center text-white sm:p-8">
                    <h2 className="font-serif-display text-xl font-semibold text-white sm:text-2xl">
                        Ready to Explore Your Navamsa Chart?
                    </h2>
                    <p className="mx-auto max-w-xl text-sm text-rose-100/85 sm:text-base">
                        Generate your comprehensive Navamsa chart with our free online calculator, or explore our dedicated spouse prediction guide.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <Link
                            href="/d9-navamsa-chart-calculator"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#ffe4e6] sm:text-sm"
                        >
                            Open D9 Chart Calculator <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                        </Link>
                        <Link
                            href="/d9-navamsa-chart-calculator/d9-chart-spouse-prediction"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200/25 bg-[#340e21] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#4c1630] sm:text-sm"
                        >
                            Read Spouse Prediction Guide <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                        </Link>
                    </div>
                </section>

                {/* Section 6: FAQs */}
                <section>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-semibold text-[#9f1239]">
                        <HelpCircle className="h-3.5 w-3.5 text-[#be185d]" strokeWidth={1.5} />
                        Common Questions
                    </div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        Frequently Asked Questions on Navamsa Chart Meaning
                    </h2>
                    <div className="mt-6 space-y-4">
                        {faqSchema.mainEntity.map((faq, idx) => (
                            <details
                                key={idx}
                                className="group rounded-2xl border border-[#fecdd3] bg-white p-5 transition-colors duration-200 open:bg-[#fff1f2]/60"
                            >
                                <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-[#260917] sm:text-lg">
                                    <span>{faq.name}</span>
                                    <span className="text-xl text-[#883d52] transition-transform group-open:rotate-180">
                                        &darr;
                                    </span>
                                </summary>
                                <p className="mt-3 text-sm leading-relaxed text-[#6d283d] sm:text-base">
                                    {faq.acceptedAnswer.text}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>
            </article>

            <RelatedToolsSection
                eyebrow="Explore Astrology & Relationship Tools"
                title="Complementary Compatibility Calculators"
                description="Deepen your relationship insights with our suite of authentic Vedic astrology and numerology calculators."
                items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/d9-navamsa-chart-calculator")}
            />
        </main>
    );
}
