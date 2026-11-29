import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, Star, Compass, HelpCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

const pageTitle = "D9 Chart Spouse Prediction: 7th House Navamsa Analysis";
const pageDescription =
    "Discover your future spouse traits using D9 chart spouse prediction. Read what planets in the 7th house of Navamsa reveal about your partner's nature.";
const pageUrl = "https://www.flamecalculator.in/d9-navamsa-chart-calculator/d9-chart-spouse-prediction";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "free navamsa chart prediction",
        "d9 chart in astrology",
        "navamsa 7th house spouse prediction",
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
            name: "How does the 7th house in Navamsa predict your future spouse?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The 7th house of the D9 Navamsa chart portrays the soul essence of your life partner. The zodiac sign on the 7th house cusp indicates their core demeanor, while any occupying planets or aspects reveal physical features, profession, communication tone, and marital dynamics.",
            },
        },
        {
            "@type": "Question",
            name: "What happens if Jupiter sits in the 7th house of Navamsa?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Jupiter in the 7th house of Navamsa is considered one of the most auspicious placements in Vedic astrology. It predicts a wise, noble, educated, and supportive spouse with high moral ethics, spiritual inclinations, and enduring fidelity.",
            },
        },
        {
            "@type": "Question",
            name: "What if there are no planets in the 7th house of my D9 chart?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "An empty 7th house is completely normal and common. When no planets occupy the 7th house, astrologers analyze the 7th house sign (Rashi) and the placement and dignity of its sign ruler (Navamsa 7th Lord) across the D9 chart.",
            },
        },
        {
            "@type": "Question",
            name: "Can Rahu or Ketu in the 7th house of Navamsa cause relationship friction?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Rahu in the 7th house of D9 often indicates an unconventional marriage, cross-cultural partner, or an intensely ambitious spouse. Ketu indicates a detached, spiritual, or contemplative partner. While both can create misunderstandings if unmitigated, strong benefic aspects turn them into catalysts for spiritual growth.",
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
            name: "Spouse Prediction",
            item: pageUrl,
        },
    ],
};

const PLANET_SPOUSE_GUIDE = [
    {
        planet: "Sun (Surya)",
        temperament: "Authoritative, dignified, ambitious, proud",
        appearance: "Regal posture, radiant complexion, sharp vision, medium stature",
        traits: "Natural executive, holds leadership responsibilities or government ties. High self-respect; desires admiration and mutual loyalty.",
        tag: "Royal & Executive",
    },
    {
        planet: "Moon (Chandra)",
        temperament: "Gentle, compassionate, emotionally intuitive, family-oriented",
        appearance: "Pleasant rounded face, attractive eyes, fair or luminous skin",
        traits: "Deeply caring, artistic, sensitive to mood shifts. Seeks emotional security, home sanctuary, and nurturing shared dinners.",
        tag: "Nurturing & Soulful",
    },
    {
        planet: "Mars (Mangal)",
        temperament: "Direct, courageous, dynamic, passionate, occasional quick temper",
        appearance: "Athletic or muscular build, sharp jawline, energetic walk",
        traits: "Pioneering spirit, protective of loved ones, decisive in action. Thrives with physical fitness, sports, defense, or entrepreneurship.",
        tag: "Dynamic & Courageous",
    },
    {
        planet: "Mercury (Budha)",
        temperament: "Witty, intellectual, adaptable, communicative, curious",
        appearance: "Youthful appearance regardless of age, expressive hands, bright eyes",
        traits: "Loves debating, reading, and technology. Keeps the marriage vibrant through humor, continuous conversation, and shared adventures.",
        tag: "Intellectual & Youthful",
    },
    {
        planet: "Jupiter (Guru)",
        temperament: "Wise, ethical, forgiving, optimistic, philosophically inclined",
        appearance: "Commanding dignified presence, graceful smile, magnetic aura",
        traits: "Acts as a spiritual counselor and mentor in the relationship. Highly educated, generous, and brings immense good fortune into the home.",
        tag: "Wise & Auspicious",
    },
    {
        planet: "Venus (Shukra)",
        temperament: "Romantic, artistic, diplomatic, refined, lovers of beauty",
        appearance: "Strikingly attractive, elegant dress sense, enchanting smile",
        traits: "Brings luxury, aesthetic harmony, and romantic charm into the union. Drawn to arts, music, interior design, and gracious living.",
        tag: "Charming & Aesthetic",
    },
    {
        planet: "Saturn (Shani)",
        temperament: "Mature, disciplined, practical, patient, duty-conscious",
        appearance: "Tall or lean frame, serious expression, mature features",
        traits: "May be older in age or deeply pragmatic. Brings unshakeable commitment, financial prudence, and lifelong loyalty that deepens over time.",
        tag: "Steadfast & Mature",
    },
    {
        planet: "Rahu",
        temperament: "Unconventional, innovative, intensely driven, worldly",
        appearance: "Distinctive modern styling, tall or prominent features, magnetic glance",
        traits: "Often from a different cultural, linguistic, or religious background. Highly tech-savvy or media-focused, breaking traditional boundaries.",
        tag: "Unconventional & Modern",
    },
    {
        planet: "Ketu",
        temperament: "Introspective, spiritual, detached from worldly drama, perceptive",
        appearance: "Slender build, mystical subtle eyes, minimalist personal style",
        traits: "Deeply interested in yoga, meditation, occult wisdom, or research. Values quiet personal space and profound soulful connection.",
        tag: "Spiritual & Minimalist",
    },
];

export default function D9ChartSpousePredictionPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
            <script
                id="article-schema-spouse-prediction"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-spouse-prediction"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-spouse-prediction"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                breadcrumbs={[
                    { label: "D9 Navamsa Chart Calculator", href: "/d9-navamsa-chart-calculator" },
                    { label: "Spouse Prediction" },
                ]}
                eyebrow="Spouse Appearance & Marital Traits"
                title="D9 Chart Spouse Prediction (7th House Navamsa Analysis & Traits)"
                description="Unlock future insights with our free navamsa chart prediction guide. Understanding the role of the d9 chart in astrology is essential for marriage, as navamsa 7th house spouse prediction reveals your partner's physical appearance, temperament, and relational harmony."
                maxWidth="4xl"
            >
                <div className="mt-6">
                    <Link
                        href="/d9-navamsa-chart-calculator"
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#ffe4e6]"
                    >
                        <Sparkles className="h-4 w-4 text-[#be185d]" strokeWidth={1.5} />
                        Generate your Navamsa chart to see your 7th house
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
                        In Vedic astrology, the 7th house of the D9 Navamsa chart governs the physical appearance, psychological temperament, and socio-economic background of your future spouse. While the D1 birth chart reveals the timing and societal arrangements of marriage, the D9 7th house outlines the authentic soul qualities that emerge during long-term cohabitation. Benefics like Jupiter and Venus in the 7th house grant a generous, supportive, and attractive partner. Malefics or node placements introduce dynamic, mature, or cross-cultural themes that catalyze spiritual growth.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="mx-auto mt-12 max-w-4xl space-y-12 px-4 pb-14 sm:px-6">
                {/* Section 1 */}
                <section className="space-y-6">
                    <div>
                        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-semibold text-[#9f1239]">
                            <Star className="h-3.5 w-3.5 text-[#be185d]" strokeWidth={1.5} />
                            Planetary Placements in 7th House
                        </div>
                        <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                            Planets in the 7th House of Navamsa: Appearance &amp; Nature Guide
                        </h2>
                        <p className="mt-2 text-sm text-[#6d283d] sm:text-base">
                            Inspect which planet occupies the 7th house of your D9 Kundali to decode your partner&apos;s defining traits:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {PLANET_SPOUSE_GUIDE.map((item) => (
                            <div
                                key={item.planet}
                                className="flex flex-col justify-between rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs transition-colors duration-200 hover:border-[#fb7185]"
                            >
                                <div>
                                    <div className="mb-3 flex items-center justify-between gap-2">
                                        <h3 className="font-serif-display text-base font-semibold text-[#260917] sm:text-lg">
                                            {item.planet}
                                        </h3>
                                        <span className="rounded-full border border-[#fecdd3] bg-[#fff1f2] px-2.5 py-0.5 text-[11px] font-medium text-[#9f1239]">
                                            {item.tag}
                                        </span>
                                    </div>
                                    <div className="space-y-2 text-xs sm:text-sm">
                                        <div>
                                            <span className="font-semibold text-[#260917]">Temperament: </span>
                                            <span className="text-[#6d283d]">{item.temperament}</span>
                                        </div>
                                        <div>
                                            <span className="font-semibold text-[#260917]">Appearance: </span>
                                            <span className="text-[#6d283d]">{item.appearance}</span>
                                        </div>
                                        <div className="border-t border-[#ffe4e6] pt-2 text-xs leading-relaxed text-[#6d283d]">
                                            {item.traits}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 2 */}
                <section className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs sm:p-8">
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        What If You Have an Empty 7th House in Navamsa?
                    </h2>
                    <p className="text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        Over 60% of birth charts feature an empty 7th house in the Navamsa chart. This is completely natural and does <strong className="text-[#260917]">not</strong> mean absence of marriage. In classical Parashari Jyotish, an empty house is analyzed through a three-step formula:
                    </p>
                    <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                        <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                            <span className="tabular-nums block text-sm font-semibold text-[#260917]">1. 7th House Sign (Rashi)</span>
                            <span className="mt-1 block text-xs text-[#6d283d]">
                                The element (Fire, Earth, Air, Water) reveals the core emotional atmosphere of your married life.
                            </span>
                        </div>
                        <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                            <span className="tabular-nums block text-sm font-semibold text-[#260917]">2. Navamsa 7th Lord Position</span>
                            <span className="mt-1 block text-xs text-[#6d283d]">
                                The house where the 7th lord resides in D9 reveals the primary setting where you meet or build life.
                            </span>
                        </div>
                        <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                            <span className="tabular-nums block text-sm font-semibold text-[#260917]">3. Aspects on the 7th House</span>
                            <span className="mt-1 block text-xs text-[#6d283d]">
                                Benefic aspects from Jupiter, Venus, or Mercury safeguard marital stability even without resident planets.
                            </span>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 3 */}
                <section className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs sm:p-8">
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        Integrating Upapada Lagna (UL) &amp; D9 Spouse Profiling
                    </h2>
                    <p className="text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        In Jaimini astrology, the <strong className="text-[#260917]">Upapada Lagna (UL)</strong> calculates the arudha of the 12th house, representing the tangible institution of marriage. When the lord of Upapada Lagna is well-placed in the D9 Navamsa chart, the marriage enjoys high societal prestige and mutual loyalty.
                    </p>
                    <p className="text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        Similarly, the <strong className="text-[#260917]">Darakaraka (DK)</strong>—the planet with the lowest degree in your birth chart—is the soul significator of your spouse. If your Darakaraka sits happily in its own sign, exaltation, or friendly house in Navamsa, your partner brings peace, wisdom, and financial growth to your life.
                    </p>
                </section>

                {/* Section 4: CTA */}
                <section className="velvet-surface space-y-4 rounded-2xl border border-rose-200/15 p-6 text-center text-white sm:p-8">
                    <h2 className="font-serif-display text-xl font-semibold text-white sm:text-2xl">
                        Test Your Marriage Compatibility
                    </h2>
                    <p className="mx-auto max-w-xl text-sm text-rose-100/85 sm:text-base">
                        Cross-check your Navamsa insights with our comprehensive Vedic compatibility tools.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <Link
                            href="/d9-navamsa-chart-calculator"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#ffe4e6] sm:text-sm"
                        >
                            Plot D9 Navamsa Chart <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                        </Link>
                        <Link
                            href="/gun-milan"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200/25 bg-[#340e21] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#4c1630] sm:text-sm"
                        >
                            Check Gun Milan (36 Gunas) <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                        </Link>
                    </div>
                </section>

                {/* Section 5: FAQs */}
                <section>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-semibold text-[#9f1239]">
                        <HelpCircle className="h-3.5 w-3.5 text-[#be185d]" strokeWidth={1.5} />
                        Common Questions
                    </div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        Frequently Asked Questions on Spouse Prediction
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
