import type { Metadata } from "next";
import Link from "next/link";
import {
    Sparkles,
    ArrowRight,
    Compass,
    Heart,
    Star,
    ShieldCheck,
    HelpCircle,
    Award,
    Eye,
    Briefcase,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { NavamsaChartTool } from "./NavamsaChartTool";

const pageTitle = "D9 Chart Calculator: Free Navamsa Chart & Spouse Prediction";
const pageDescription =
    "Generate your free D9 chart calculator and Navamsa analysis. Discover spouse appearance, marriage timing, planetary placements, and soul purpose accurately.";
const pageUrl = "https://www.flamecalculator.in/d9-navamsa-chart-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "d9 chart calculator",
        "navamsa chart calculator",
        "navamsa calculator",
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
    name: "D9 Navamsa Chart Calculator & Spouse Predictor",
    alternateName: [
        "D9 Chart Calculator",
        "Navamsa Chart Calculator",
        "Navamsa Calculator",
        "D9 Kundali Generator",
    ],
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
        "Instant 9th harmonic Parashari Navamsa sign and house calculation",
        "Authentic North Indian diamond Kundali SVG visualization",
        "Comprehensive 7th house spouse appearance and nature profiling",
        "Automatic Vargottama planetary detection and strength scoring",
        "Full 9 planetary placements across Navamsa signs and Nakshatra padas",
        "Direct compatibility cross-check with Gun Milan marriage matching",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Vedic Astrology Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How does a D9 chart calculator derive your Navamsa sign?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A D9 chart calculator divides each 30-degree zodiac sign into nine equal segments of 3°20' (one Nakshatra Pada). Movable signs (Aries, Cancer, Libra, Capricorn) calculate Navamsa starting from themselves; Fixed signs (Taurus, Leo, Scorpio, Aquarius) begin from the 9th sign; and Dual signs (Gemini, Virgo, Sagittarius, Pisces) calculate from the 5th sign.",
            },
        },
        {
            "@type": "Question",
            name: "Why is the Navamsa chart calculator considered essential for marriage prediction?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "While the primary D1 birth chart shows external life potential, the D9 Navamsa chart specifically governs marital destiny, your partner's core personality, and your subconscious spiritual evolution after marriage. The 7th house in Navamsa provides an accurate preview of your future spouse's demeanor and physical appearance.",
            },
        },
        {
            "@type": "Question",
            name: "What does it mean when a planet is Vargottama in D9 Kundali?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A planet is Vargottama when it occupies the identical zodiac sign in both the main birth chart (D1) and the Navamsa chart (D9). This imparts exceptional dignity, clarity, and auspicious strength to that planet, ensuring steady positive results even if the planet experiences minor malefic aspects in D1.",
            },
        },
        {
            "@type": "Question",
            name: "At what age does the D9 Navamsa chart activate in life?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Classical Vedic texts state that the Navamsa chart operates subtly throughout life but activates significantly after marriage or around age 28 to 32, when the native's inner soul purpose and mature psychological traits crystallize.",
            },
        },
        {
            "@type": "Question",
            name: "How does D9 Navamsa complement Gun Milan marriage compatibility?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Gun Milan calculates Ashtakoot compatibility (36 Gunas) based solely on the Moon nakshatras of both partners. Navamsa analysis examines whether both charts have strong marital houses (7th, 2nd, and 8th), absence of major Manglik afflictions, and high Vargottama planetary strength for longevity.",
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
            item: pageUrl,
        },
    ],
};

const NAVAMSA_SIGNS_TABLE = [
    { sign: "Aries (Mesha)", element: "Fire", lord: "Mars", spouseProfile: "Energetic, direct, ambitious, athletic physique with an entrepreneurial spirit." },
    { sign: "Taurus (Vrishabha)", element: "Earth", lord: "Venus", spouseProfile: "Artistic, stable, loyal, lovers of comfort, culinary talent, and lasting wealth." },
    { sign: "Gemini (Mithuna)", element: "Air", lord: "Mercury", spouseProfile: "Intellectual, witty, youthful communicator, curious learner with vibrant energy." },
    { sign: "Cancer (Karka)", element: "Water", lord: "Moon", spouseProfile: "Nurturing, empathetic, devoted, family-focused, deeply attuned to emotional warmth." },
    { sign: "Leo (Simha)", element: "Fire", lord: "Sun", spouseProfile: "Charismatic, noble, dignified, natural leader with strong presence and generosity." },
    { sign: "Virgo (Kanya)", element: "Earth", lord: "Mercury", spouseProfile: "Detail-oriented, analytical, practical, health-conscious, thoughtful and organized." },
    { sign: "Libra (Tula)", element: "Air", lord: "Venus", spouseProfile: "Refined, diplomatic, balanced, charming aesthetic sense, seeks deep relational harmony." },
    { sign: "Scorpio (Vrischika)", element: "Water", lord: "Mars / Ketu", spouseProfile: "Intense, deeply loyal, transformative, perceptive with an enigmatic magnetic aura." },
    { sign: "Sagittarius (Dhanu)", element: "Fire", lord: "Jupiter", spouseProfile: "Philosophical, adventurous, honest, optimistic guide with high spiritual morals." },
    { sign: "Capricorn (Makara)", element: "Earth", lord: "Saturn", spouseProfile: "Disciplined, hardworking, mature, patient builder focused on enduring legacy." },
    { sign: "Aquarius (Kumbha)", element: "Air", lord: "Saturn / Rahu", spouseProfile: "Visionary, humanitarian, independent, progressive thinker with genuine uniqueness." },
    { sign: "Pisces (Meena)", element: "Water", lord: "Jupiter", spouseProfile: "Compassionate, poetic, intuitive, romantic dreamer connected to spiritual wisdom." },
];

export default function D9NavamsaChartCalculatorPage() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-purple-500/20">
            {/* Schema Scripts */}
            <script
                id="webapp-schema-d9-calculator"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
            />
            <script
                id="faq-schema-d9-calculator"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-d9-calculator"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "D9 Navamsa Chart Calculator", href: "/d9-navamsa-chart-calculator" },
                    ]}
                />
            </div>

            {/* Header / Hero Section */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-700 dark:text-purple-300 text-xs sm:text-sm font-semibold mb-4">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                    <span>Free Vedic 9th Harmonic Kundali Generator</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    D9 Chart Calculator (Free Vedic Navamsa Kundali &amp; Analysis)
                </h1>

                {/* First 80 Words targeting primary and secondary keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Generate your accurate Vedic divisional Kundali with our free <strong className="text-foreground">d9 chart calculator</strong>. While your primary birth chart maps worldly circumstances, an authentic <strong className="text-foreground">navamsa chart calculator</strong> reveals marriage destiny, soul growth, and spouse characteristics. Use our online <strong className="text-foreground">navamsa calculator</strong> to plot your North Indian diamond chart and identify auspicious Vargottama placements.
                </p>
            </header>

            {/* Interactive Tool Component */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
                <NavamsaChartTool />
            </section>

            {/* GEO / AI Overview Answer Capsule (Positioned in Top 30% Area) */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
                <div className="bg-gradient-to-br from-purple-500/10 via-card to-pink-500/10 border-2 border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 mb-2">
                        <Compass className="w-4 h-4 text-purple-500" />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        A D9 chart calculator generates the Navamsa (ninth harmonic) divisional chart from a person&apos;s exact date, time, and city of birth. In Vedic astrology, while the primary D1 birth chart represents the physical body and external life events, the D9 Navamsa chart reveals the fruit of the tree—specifically your soul&apos;s true nature, spiritual evolution, and your spouse&apos;s character and appearance. Each zodiac sign of 30 degrees is divided into nine equal segments of 3 degrees and 20 minutes (one Nakshatra Pada). Planetary strengths in Navamsa determine whether relationships thrive after marriage and identify whether planets are Vargottama (occupying identical signs in both D1 and D9). Enter your birth details above to instantly generate your interactive North or South Indian style Navamsa chart.
                    </p>
                </div>
            </section>

            {/* Spoke Cluster Quick Navigation */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-12">
                <div className="text-center mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Navamsa Knowledge Cluster
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground mt-1">
                        Deepen Your Vedic Navamsa Knowledge
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        href="/d9-navamsa-chart-calculator/navamsa-chart-meaning"
                        className="group bg-card hover:bg-secondary/40 border border-border hover:border-purple-500/40 rounded-2xl p-5 transition-all shadow-sm flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 transition-transform">
                                <Star className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-foreground text-base group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                Navamsa Chart Meaning
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                                Complete beginner&apos;s guide explaining what the D9 chart represents, why it activates after 28, and how to read it.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-400 mt-4">
                            Read Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>

                    <Link
                        href="/d9-navamsa-chart-calculator/d9-chart-spouse-prediction"
                        className="group bg-card hover:bg-secondary/40 border border-border hover:border-purple-500/40 rounded-2xl p-5 transition-all shadow-sm flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 transition-transform">
                                <Heart className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-foreground text-base group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                                Spouse Prediction
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                                Decode your future partner&apos;s physical traits, temper, and marital dynamics using the 7th house in Navamsa.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-pink-600 dark:text-pink-400 mt-4">
                            Decode Spouse <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>

                    <Link
                        href="/d9-navamsa-chart-calculator/d10-chart-calculator"
                        className="group bg-card hover:bg-secondary/40 border border-border hover:border-purple-500/40 rounded-2xl p-5 transition-all shadow-sm flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 transition-transform">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-foreground text-base group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                D10 Career Calculator
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                                Move from marriage (D9) to professional prestige (D10). Discover your vocational strengths and leadership potential.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 mt-4">
                            Explore D10 Chart <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>
                </div>
            </section>

            {/* Core Educational Content Sections */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 mt-16 space-y-16">
                {/* Section 1: Calculation Mechanics */}
                <section>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-300 text-xs font-bold uppercase tracking-wider mb-3">
                        <Award className="w-3.5 h-3.5" />
                        Classical Parashari Derivation
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        How the D9 Navamsa Calculation Works
                    </h2>
                    <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
                        <p>
                            In classical Vedic Jyotish codified by Maharishi Parashara in the <em>Brihat Parashara Hora Shastra</em>, the Navamsa chart is considered the most vital divisional chart (Shodashvarga). While the Rashi (D1) chart serves as the seed, the Navamsa (D9) chart reveals whether that seed will blossom into sweet fruit.
                        </p>
                        <p>
                            Mathematically, every 30-degree zodiac sign is segmented into nine equal divisions of <strong>3 degrees and 20 minutes (3°20&apos;)</strong>, which exactly mirrors one Nakshatra Pada. The starting sign for each segment is strictly determined by sign modality:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                            <div className="bg-card border border-border rounded-xl p-4">
                                <div className="font-bold text-foreground text-sm">Movable Signs (Chara)</div>
                                <div className="text-xs text-purple-600 dark:text-purple-400 font-semibold mb-2">Aries, Cancer, Libra, Capricorn</div>
                                <p className="text-xs text-muted-foreground">
                                    Navamsa starts from the sign itself and proceeds sequentially through 9 zodiac signs.
                                </p>
                            </div>
                            <div className="bg-card border border-border rounded-xl p-4">
                                <div className="font-bold text-foreground text-sm">Fixed Signs (Sthira)</div>
                                <div className="text-xs text-purple-600 dark:text-purple-400 font-semibold mb-2">Taurus, Leo, Scorpio, Aquarius</div>
                                <p className="text-xs text-muted-foreground">
                                    Navamsa starts from the 9th sign from itself, establishing stability through the dharma trine.
                                </p>
                            </div>
                            <div className="bg-card border border-border rounded-xl p-4">
                                <div className="font-bold text-foreground text-sm">Dual Signs (Dwiswabhava)</div>
                                <div className="text-xs text-purple-600 dark:text-purple-400 font-semibold mb-2">Gemini, Virgo, Sagittarius, Pisces</div>
                                <p className="text-xs text-muted-foreground">
                                    Navamsa starts from the 5th sign from itself, reflecting intellectual and creative transformation.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: 7th House Spouse Analysis */}
                <section>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-700 dark:text-pink-300 text-xs font-bold uppercase tracking-wider mb-3">
                        <Heart className="w-3.5 h-3.5" />
                        Marital Destiny &amp; Partner Qualities
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Reading the 7th House in Navamsa for Spouse Prediction
                    </h2>
                    <p className="mt-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
                        In Vedic chart analysis, the 7th house of your Rashi (D1) chart indicates the societal circumstances of marriage and initial attraction. However, the <strong>7th house of the D9 Navamsa chart</strong> reveals the authentic soul traits, physical appearance, temper, and moral disposition of your lifelong companion.
                    </p>

                    {/* Table of 12 signs in 7th house */}
                    <div className="mt-6 border border-border rounded-2xl overflow-hidden shadow-sm bg-card">
                        <div className="p-4 bg-muted/40 border-b border-border font-bold text-foreground text-sm sm:text-base flex items-center justify-between">
                            <span>7th House Sign in D9 Chart</span>
                            <span className="text-xs font-normal text-muted-foreground hidden sm:inline">Vedic Astrological Indicators</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs sm:text-sm">
                                <thead className="bg-secondary/40 text-muted-foreground border-b border-border">
                                    <tr>
                                        <th className="py-3 px-4 font-semibold">Navamsa Sign</th>
                                        <th className="py-3 px-4 font-semibold">Element &amp; Lord</th>
                                        <th className="py-3 px-4 font-semibold">Predicted Spouse Characteristics</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {NAVAMSA_SIGNS_TABLE.map((row) => (
                                        <tr key={row.sign} className="hover:bg-muted/20 transition-colors">
                                            <td className="py-3 px-4 font-bold text-foreground whitespace-nowrap">{row.sign}</td>
                                            <td className="py-3 px-4 text-muted-foreground whitespace-nowrap">
                                                <span className="px-2 py-0.5 rounded-md bg-secondary text-foreground text-xs font-medium mr-1.5">
                                                    {row.element}
                                                </span>
                                                {row.lord}
                                            </td>
                                            <td className="py-3 px-4 text-muted-foreground leading-relaxed">{row.spouseProfile}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* Section 3: Vargottama Significance */}
                <section>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Planetary Fortitude
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        The Meaning of Vargottama Planets in D9 Kundali
                    </h2>
                    <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
                        <p>
                            When a celestial body occupies the identical zodiac sign in both your primary birth chart (D1) and your Navamsa chart (D9), that planet is officially designated as <strong>Vargottama</strong>. In Vedic Sanskrit, <em>Varga-Uttama</em> translates to &quot;supreme within the divisions.&quot;
                        </p>
                        <p>
                            Vargottama status imparts deep structural stability. Even if a planet sits in an enemy sign or suffers from minor combustions in D1, being Vargottama grants it the internal stamina to withstand tribulations and reliably deliver its promised life results during its Vimshottari Dasha or Antardasha periods.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            <div className="p-4 rounded-xl border border-border bg-card">
                                <div className="flex items-center gap-2 text-foreground font-bold text-sm mb-1">
                                    <Eye className="w-4 h-4 text-purple-500" />
                                    Vargottama Lagna (Ascendant)
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Produces unwavering physical vitality, strong willpower, natural leadership, and high psychological immunity against life crises.
                                </p>
                            </div>
                            <div className="p-4 rounded-xl border border-border bg-card">
                                <div className="flex items-center gap-2 text-foreground font-bold text-sm mb-1">
                                    <Star className="w-4 h-4 text-pink-500" />
                                    Vargottama Venus or Jupiter
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Blessed with lifelong financial stability, refined cultural pursuits, deep marital contentment, and elevated moral integrity.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 4: Relationship with Gun Milan */}
                <section className="bg-secondary/30 border border-border rounded-3xl p-6 sm:p-8">
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground font-serif">
                        Bridging D9 Navamsa with Gun Milan Compatibility
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                        While our popular{" "}
                        <Link href="/gun-milan" className="text-primary font-semibold underline underline-offset-4 hover:text-primary/80">
                            Gun Milan Kundali Matching tool
                        </Link>{" "}
                        evaluates the 36-point Ashtakoot score based purely on Janma Nakshatras, expert astrologers always cross-verify the D9 Navamsa chart before finalizing marital alliances. A high Gun Milan score accompanied by an afflicted 7th house in Navamsa can produce domestic friction, whereas an average Gun Milan score supported by strong Vargottama benefic placements in D9 yields unbreakable lifelong devotion.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                        <Link
                            href="/gun-milan"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
                        >
                            Check Gun Milan Score (36 Gunas) <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/d9-navamsa-chart-calculator/d9-chart-spouse-prediction"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-card border border-border text-foreground text-xs sm:text-sm font-semibold hover:bg-secondary transition-colors"
                        >
                            Read Full Spouse Prediction Guide <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </section>

                {/* Section 5: FAQ Section */}
                <section>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
                        <HelpCircle className="w-3.5 h-3.5" />
                        Frequently Asked Questions
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Frequently Asked Questions on Navamsa Chart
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
