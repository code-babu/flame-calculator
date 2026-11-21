import type { Metadata } from "next";
import Link from "next/link";
import {
    Sparkles,
    ArrowRight,
    Heart,
    Star,
    Compass,
    Eye,
    HelpCircle,
    User,
    CheckCircle2,
    ShieldAlert,
    Briefcase,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";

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
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-pink-500/20">
            {/* Structured Data Schemas */}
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

            {/* Breadcrumb Navigation */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "D9 Navamsa Chart Calculator", href: "/d9-navamsa-chart-calculator" },
                        { label: "Spouse Prediction", href: "/d9-navamsa-chart-calculator/d9-chart-spouse-prediction" },
                    ]}
                />
            </div>

            {/* Header / Hero */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/25 text-pink-700 dark:text-pink-300 text-xs sm:text-sm font-semibold mb-4">
                    <Heart className="w-4 h-4 text-pink-500" />
                    <span>Spouse Appearance &amp; Marital Traits</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    D9 Chart Spouse Prediction (7th House Navamsa Analysis &amp; Traits)
                </h1>

                {/* First 80 Words targeting primary and secondary keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Unlock accurate future insights with our <strong className="text-foreground">free navamsa chart prediction</strong> guide. Understanding the role of the <strong className="text-foreground">d9 chart in astrology</strong> is essential for marriage, as detailed <strong className="text-foreground">navamsa 7th house spouse prediction</strong> reveals your partner&apos;s physical appearance, temperament, and relational harmony.
                </p>

                {/* Primary CTA to parent tool */}
                <div className="mt-6 flex justify-center">
                    <Link
                        href="/d9-navamsa-chart-calculator"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-pink-600 hover:bg-pink-700 text-white font-semibold text-sm sm:text-base shadow-lg shadow-pink-500/20 transition-all hover:scale-[1.02]"
                    >
                        <Sparkles className="w-4 h-4" />
                        Generate your Navamsa chart to see your 7th house
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </header>

            {/* GEO / AI Overview Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-4">
                <div className="bg-gradient-to-br from-pink-500/10 via-card to-purple-500/10 border-2 border-pink-500/30 rounded-3xl p-6 sm:p-8 shadow-md">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-700 dark:text-pink-300 mb-2">
                        <Compass className="w-4 h-4 text-pink-500" />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        In Vedic astrology, the 7th house of the D9 Navamsa chart governs the physical appearance, psychological temperament, and socio-economic background of your future spouse. While the D1 birth chart reveals the timing and societal arrangements of marriage, the D9 7th house outlines the authentic soul qualities that emerge during long-term cohabitation. Benefics like Jupiter and Venus in the 7th house grant a generous, supportive, and attractive partner. Malefics or node placements introduce dynamic, mature, or cross-cultural themes that catalyze spiritual growth. Calculate your D9 Navamsa chart above to inspect your 7th house sign and planetary occupants.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 mt-12 space-y-12">
                {/* Section 1: Planet-by-Planet 7th House Occupants */}
                <section className="space-y-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-700 dark:text-pink-300 text-xs font-bold uppercase tracking-wider mb-2">
                            <Star className="w-3.5 h-3.5" />
                            Planetary Placements in 7th House
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                            Planets in the 7th House of Navamsa: Appearance &amp; Nature Guide
                        </h2>
                        <p className="mt-2 text-muted-foreground text-sm sm:text-base">
                            Inspect which planet occupies the 7th house of your D9 Kundali to decode your partner&apos;s defining traits:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {PLANET_SPOUSE_GUIDE.map((item) => (
                            <div
                                key={item.planet}
                                className="bg-card border border-border rounded-2xl p-5 hover:border-pink-500/30 transition-all flex flex-col justify-between shadow-sm"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="font-bold text-foreground text-base sm:text-lg">
                                            {item.planet}
                                        </h3>
                                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400">
                                            {item.tag}
                                        </span>
                                    </div>
                                    <div className="space-y-2 text-xs sm:text-sm">
                                        <div>
                                            <span className="font-semibold text-foreground">Temperament: </span>
                                            <span className="text-muted-foreground">{item.temperament}</span>
                                        </div>
                                        <div>
                                            <span className="font-semibold text-foreground">Appearance: </span>
                                            <span className="text-muted-foreground">{item.appearance}</span>
                                        </div>
                                        <div className="pt-1 text-xs text-muted-foreground leading-relaxed border-t border-border/60">
                                            {item.traits}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 2: What If 7th House Is Empty? */}
                <section className="bg-card border border-border rounded-3xl p-6 sm:p-8 space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        What If You Have an Empty 7th House in Navamsa?
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                        Over 60% of birth charts feature an empty 7th house in the Navamsa chart. This is completely natural and does <strong>not</strong> mean absence of marriage. In classical Parashari Jyotish, an empty house is analyzed through a three-step formula:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        <div className="p-4 rounded-xl border border-border bg-secondary/30">
                            <span className="font-bold text-foreground text-sm block">1. 7th House Sign (Rashi)</span>
                            <span className="text-xs text-muted-foreground mt-1 block">
                                The element (Fire, Earth, Air, Water) reveals the core emotional atmosphere of your married life.
                            </span>
                        </div>
                        <div className="p-4 rounded-xl border border-border bg-secondary/30">
                            <span className="font-bold text-foreground text-sm block">2. Navamsa 7th Lord Position</span>
                            <span className="text-xs text-muted-foreground mt-1 block">
                                The house where the 7th lord resides in D9 reveals the primary setting where you meet or build life.
                            </span>
                        </div>
                        <div className="p-4 rounded-xl border border-border bg-secondary/30">
                            <span className="font-bold text-foreground text-sm block">3. Aspects on the 7th House</span>
                            <span className="text-xs text-muted-foreground mt-1 block">
                                Benefic aspects from Jupiter, Venus, or Mercury safeguard marital stability even without resident planets.
                            </span>
                        </div>
                    </div>
                </section>

                {/* Section 3: Upapada Lagna & Karakamsha Connection */}
                <section className="bg-card border border-border rounded-3xl p-6 sm:p-8 space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Integrating Upapada Lagna (UL) &amp; D9 Spouse Profiling
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                        In Jaimini astrology, the <strong>Upapada Lagna (UL)</strong> calculates the arudha of the 12th house, representing the tangible institution of marriage. When the lord of Upapada Lagna is well-placed in the D9 Navamsa chart, the marriage enjoys high societal prestige and mutual loyalty.
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                        Similarly, the <strong>Darakaraka (DK)</strong>—the planet with the lowest degree in your birth chart—is the soul significator of your spouse. If your Darakaraka sits happily in its own sign, exaltation, or friendly house in Navamsa, your partner brings peace, wisdom, and financial growth to your life.
                    </p>
                </section>

                {/* Section 4: Cross links & CTA */}
                <section className="bg-gradient-to-br from-pink-500/10 via-card to-purple-500/10 border border-pink-500/30 rounded-3xl p-6 sm:p-8 text-center space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground font-serif">
                        Test Your Marriage Compatibility
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
                        Cross-check your Navamsa insights with our comprehensive Vedic compatibility tools.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <Link
                            href="/d9-navamsa-chart-calculator"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                        >
                            Plot D9 Navamsa Chart <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/gun-milan"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs sm:text-sm font-semibold hover:bg-secondary transition-colors"
                        >
                            Check Gun Milan (36 Gunas) <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </section>

                {/* Section 5: FAQs */}
                <section>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
                        <HelpCircle className="w-3.5 h-3.5" />
                        Common Questions
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Frequently Asked Questions on Spouse Prediction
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
