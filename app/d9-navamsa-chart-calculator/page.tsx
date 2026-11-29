import type { Metadata } from "next";
import Link from "next/link";
import {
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
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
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
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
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

            <PageHero
                breadcrumbs={[{ label: "D9 Navamsa Chart Calculator" }]}
                eyebrow="Free Vedic 9th Harmonic Kundali Generator"
                title="D9 Chart Calculator (Free Vedic Navamsa Kundali & Analysis)"
                description="Generate your accurate Vedic divisional Kundali with our free d9 chart calculator. While your primary birth chart maps worldly circumstances, an authentic navamsa chart calculator reveals marriage destiny, soul growth, and spouse characteristics."
                maxWidth="4xl"
            />

            {/* Interactive Tool Component */}
            <section className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
                <NavamsaChartTool />
            </section>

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
                        A D9 chart calculator generates the Navamsa (ninth harmonic) divisional chart from a person&apos;s exact date, time, and city of birth. In Vedic astrology, while the primary D1 birth chart represents the physical body and external life events, the D9 Navamsa chart reveals the fruit of the tree—specifically your soul&apos;s true nature, spiritual evolution, and your spouse&apos;s character and appearance. Each zodiac sign of 30 degrees is divided into nine equal segments of 3 degrees and 20 minutes (one Nakshatra Pada). Planetary strengths in Navamsa determine whether relationships thrive after marriage and identify whether planets are Vargottama (occupying identical signs in both D1 and D9).
                    </p>
                </div>
            </section>

            {/* Spoke Cluster Quick Navigation */}
            <section className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
                <div className="mb-6 text-center">
                    <span className="text-xs font-semibold text-[#883d52]">
                        Navamsa Knowledge Cluster
                    </span>
                    <h2 className="font-serif-display mt-1 text-xl font-semibold text-[#260917] sm:text-2xl">
                        Deepen Your Vedic Navamsa Knowledge
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Link
                        href="/d9-navamsa-chart-calculator/navamsa-chart-meaning"
                        className="group flex flex-col justify-between rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs transition-colors duration-200 hover:border-[#fb7185]"
                    >
                        <div>
                            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#f5f3ff] text-[#6d28d9]">
                                <Star className="h-5 w-5" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-serif-display text-base font-semibold text-[#260917] transition-colors group-hover:text-[#be185d]">
                                Navamsa Chart Meaning
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                                Complete beginner&apos;s guide explaining what the D9 chart represents, why it activates after 28, and how to read it.
                            </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#be185d]">
                            Read Guide <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </span>
                    </Link>

                    <Link
                        href="/d9-navamsa-chart-calculator/d9-chart-spouse-prediction"
                        className="group flex flex-col justify-between rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs transition-colors duration-200 hover:border-[#fb7185]"
                    >
                        <div>
                            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1f2] text-[#be185d]">
                                <Heart className="h-5 w-5" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-serif-display text-base font-semibold text-[#260917] transition-colors group-hover:text-[#be185d]">
                                Spouse Prediction
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                                Decode your future partner&apos;s physical traits, temper, and marital dynamics using the 7th house in Navamsa.
                            </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#be185d]">
                            Decode Spouse <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </span>
                    </Link>

                    <Link
                        href="/d9-navamsa-chart-calculator/d10-chart-calculator"
                        className="group flex flex-col justify-between rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs transition-colors duration-200 hover:border-[#fb7185]"
                    >
                        <div>
                            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#1d4ed8]">
                                <Briefcase className="h-5 w-5" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-serif-display text-base font-semibold text-[#260917] transition-colors group-hover:text-[#be185d]">
                                D10 Career Calculator
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                                Move from marriage (D9) to professional prestige (D10). Discover your vocational strengths and leadership potential.
                            </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#be185d]">
                            Explore D10 Chart <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </span>
                    </Link>
                </div>
            </section>

            {/* Core Educational Content Sections */}
            <article className="mx-auto mt-14 max-w-4xl space-y-14 px-4 pb-14 sm:px-6">
                {/* Section 1 */}
                <section>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-semibold text-[#9f1239]">
                        <Award className="h-3.5 w-3.5 text-[#be185d]" strokeWidth={1.5} />
                        Classical Parashari Derivation
                    </div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        How the D9 Navamsa Calculation Works
                    </h2>
                    <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        <p>
                            In Vedic astrology, the Navamsa (D9) chart is the most vital divisional chart. While your birth chart (D1) shows your outer life, the D9 chart reveals your soul purpose, inner strength, and marital harmony.
                        </p>
                        <p>
                            Mathematically, every 30-degree zodiac sign is segmented into nine equal divisions of <strong className="tabular-nums text-[#260917]">3 degrees and 20 minutes (3°20&apos;)</strong>, which mirrors one Nakshatra Pada. The starting sign for each segment is determined by sign modality:
                        </p>
                        <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                                <div className="text-sm font-semibold text-[#260917]">Movable Signs (Chara)</div>
                                <div className="mb-2 text-xs font-semibold text-[#be185d]">Aries, Cancer, Libra, Capricorn</div>
                                <p className="text-xs text-[#6d283d]">
                                    Navamsa starts from the sign itself and proceeds sequentially through 9 zodiac signs.
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                                <div className="text-sm font-semibold text-[#260917]">Fixed Signs (Sthira)</div>
                                <div className="mb-2 text-xs font-semibold text-[#6d28d9]">Taurus, Leo, Scorpio, Aquarius</div>
                                <p className="text-xs text-[#6d283d]">
                                    Navamsa starts from the 9th sign from itself, establishing stability through the dharma trine.
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                                <div className="text-sm font-semibold text-[#260917]">Dual Signs (Dwiswabhava)</div>
                                <div className="mb-2 text-xs font-semibold text-[#1d4ed8]">Gemini, Virgo, Sagittarius, Pisces</div>
                                <p className="text-xs text-[#6d283d]">
                                    Navamsa starts from the 5th sign from itself, reflecting intellectual and creative transformation.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2 */}
                <section>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-semibold text-[#9f1239]">
                        <Heart className="h-3.5 w-3.5 text-[#be185d]" strokeWidth={1.5} />
                        Marital Destiny &amp; Partner Qualities
                    </div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        Reading the 7th House in Navamsa for Spouse Prediction
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        In Vedic chart analysis, the 7th house of your Rashi (D1) chart indicates the societal circumstances of marriage and initial attraction. However, the <strong className="text-[#260917]">7th house of the D9 Navamsa chart</strong> reveals the authentic soul traits, physical appearance, temper, and moral disposition of your lifelong companion.
                    </p>

                    <div className="mt-6 overflow-hidden rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                        <div className="flex items-center justify-between border-b border-[#fecdd3] bg-[#fff1f2] p-4 text-sm font-semibold text-[#260917] sm:text-base">
                            <span>7th House Sign in D9 Chart</span>
                            <span className="hidden text-xs font-normal text-[#883d52] sm:inline">Vedic Astrological Indicators</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs sm:text-sm">
                                <thead className="border-b border-[#fecdd3] bg-[#fff5f6] text-[#6d283d]">
                                    <tr>
                                        <th className="px-4 py-3 font-semibold">Navamsa Sign</th>
                                        <th className="px-4 py-3 font-semibold">Element &amp; Lord</th>
                                        <th className="px-4 py-3 font-semibold">Predicted Spouse Characteristics</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#ffe4e6]">
                                    {NAVAMSA_SIGNS_TABLE.map((row) => (
                                        <tr key={row.sign} className="hover:bg-[#fff5f6]">
                                            <td className="whitespace-nowrap px-4 py-3 font-semibold text-[#260917]">{row.sign}</td>
                                            <td className="whitespace-nowrap px-4 py-3 text-[#6d283d]">
                                                <span className="mr-1.5 rounded-md border border-[#fecdd3] bg-[#fff1f2] px-2 py-0.5 text-xs font-medium text-[#9f1239]">
                                                    {row.element}
                                                </span>
                                                {row.lord}
                                            </td>
                                            <td className="px-4 py-3 leading-relaxed text-[#6d283d]">{row.spouseProfile}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 3 */}
                <section>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" strokeWidth={1.5} />
                        Planetary Fortitude
                    </div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        The Meaning of Vargottama Planets in D9 Kundali
                    </h2>
                    <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        <p>
                            When a celestial body occupies the identical zodiac sign in both your primary birth chart (D1) and your Navamsa chart (D9), that planet is officially designated as <strong className="text-[#260917]">Vargottama</strong>. In Vedic Sanskrit, <em>Varga-Uttama</em> translates to &quot;supreme within the divisions.&quot;
                        </p>
                        <p>
                            Vargottama status imparts deep structural stability. Even if a planet sits in an enemy sign or suffers from minor combustions in D1, being Vargottama grants it the internal stamina to withstand tribulations and reliably deliver its promised life results during its Vimshottari Dasha or Antardasha periods.
                        </p>
                        <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                                <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-[#260917]">
                                    <Eye className="h-4 w-4 text-[#6d28d9]" strokeWidth={1.5} />
                                    Vargottama Lagna (Ascendant)
                                </div>
                                <p className="text-xs leading-relaxed text-[#6d283d]">
                                    Produces unwavering physical vitality, strong willpower, natural leadership, and high psychological immunity against life crises.
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                                <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-[#260917]">
                                    <Star className="h-4 w-4 text-[#be185d]" strokeWidth={1.5} />
                                    Vargottama Venus or Jupiter
                                </div>
                                <p className="text-xs leading-relaxed text-[#6d283d]">
                                    Blessed with lifelong financial stability, refined cultural pursuits, deep marital contentment, and elevated moral integrity.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 4 */}
                <section className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-white sm:p-8">
                    <h2 className="font-serif-display text-xl font-semibold text-white sm:text-2xl">
                        Bridging D9 Navamsa with Gun Milan Compatibility
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-rose-100/85 sm:text-base">
                        While our popular{" "}
                        <Link href="/gun-milan" className="font-semibold text-[#fda4af] underline underline-offset-4 hover:text-white">
                            Gun Milan Kundali Matching tool
                        </Link>{" "}
                        evaluates the 36-point Ashtakoot score based purely on Janma Nakshatras, expert astrologers always cross-verify the D9 Navamsa chart before finalizing marital alliances. A high Gun Milan score accompanied by an afflicted 7th house in Navamsa can produce domestic friction, whereas an average Gun Milan score supported by strong Vargottama benefic placements in D9 yields unbreakable lifelong devotion.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                        <Link
                            href="/gun-milan"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#ffe4e6] sm:text-sm"
                        >
                            Check Gun Milan Score (36 Gunas) <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                        </Link>
                        <Link
                            href="/d9-navamsa-chart-calculator/d9-chart-spouse-prediction"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200/25 bg-[#340e21] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#4c1630] sm:text-sm"
                        >
                            Read Full Spouse Prediction Guide <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                        </Link>
                    </div>
                </section>

                {/* Section 5: FAQ */}
                <section>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-semibold text-[#9f1239]">
                        <HelpCircle className="h-3.5 w-3.5 text-[#be185d]" strokeWidth={1.5} />
                        Frequently Asked Questions
                    </div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        Frequently Asked Questions on Navamsa Chart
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
