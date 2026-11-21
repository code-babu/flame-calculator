import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, Compass, Calculator, BookOpen, Globe } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";

const pageTitle = "Numerology Calculator Tamil: Lucky Name & Number Guide";
const pageDescription =
    "Find your lucky name and birth numbers with numerology calculator Tamil. Complete Tamil numerology chart, planetary rulers, and auspicious name letters.";
const pageUrl = "https://www.flamecalculator.in/lucky-name-numerology-calculator/numerology-calculator-tamil";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "numerology calculator tamil",
        "numerology numbers in tamil",
        "tamil name numerology chart",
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
        locale: "en_US",
        alternateLocale: ["en_IN", "en_GB", "ta_IN"],
        title: pageTitle,
        description: pageDescription,
        url: pageUrl,
        type: "article",
        siteName: "FLAMES Calculator",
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
        name: "FLAMES Calculator Astrological & Tamil Numerology Team",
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
            name: "How does numerology calculator tamil (எண் கணிதம்) calculate lucky name numbers?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A numerology calculator tamil converts the letters of a person's English or transliterated Tamil name into numerical sound frequencies according to traditional Chaldean principles. It sums the letter values to generate the Peyar Enn (பெயர் எண் - Name Number) and checks compatibility with the individual's Pirandha Enn (பிறந்த எண் - Birth Number / Mulank).",
            },
        },
        {
            "@type": "Question",
            name: "What are the core numerology numbers in tamil astrology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Tamil astrology (ஜோதிடம் மற்றும் எண் கணிதம்), the three fundamental numbers are: 1) Pirandha Enn (பிறந்த எண் / Birth Number derived from the calendar birth date 1–31), 2) Vidhi Enn (விதி எண் / Destiny Number derived from full DOB), and 3) Peyar Enn (பெயர் எண் / Name Number derived from name letters).",
            },
        },
        {
            "@type": "Question",
            name: "Which letters in the tamil name numerology chart are ruled by which planets?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The letters correspond to planetary rulers: 1 (சூரியன் - Sun) = A, I, J, Q, Y; 2 (சந்திரன் - Moon) = B, K, R; 3 (குரு - Jupiter) = C, G, L, S; 4 (ராகு - Rahu) = D, M, T; 5 (புதன் - Mercury) = E, H, N, X; 6 (சுக்கிரன் - Venus) = U, V, W; 7 (கேது - Ketu) = O, Z; and 8 (சனி - Saturn) = F, P.",
            },
        },
        {
            "@type": "Question",
            name: "How to choose a lucky baby name using tamil numerology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Tamil tradition, selecting an auspicious baby name requires aligning the child's Nakshatra initial sound with a Name Number (Peyar Enn) that resonates with the child's Pirandha Enn. Auspicious compound totals like 19, 23, 24, 27, 32, and 46 are favored for longevity, educational excellence, and prosperity.",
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
            name: "Numerology Calculator Tamil",
            item: pageUrl,
        },
    ],
};

const TAMIL_NUMEROLOGY_TABLE = [
    { number: 1, tamilPlanet: "சூரியன் (Sun)", letters: "A, I, J, Q, Y", luckyColors: "தங்கம், மஞ்சள், ஆரஞ்சு (Gold, Yellow)", friendly: "1, 2, 3, 5, 9" },
    { number: 2, tamilPlanet: "சந்திரன் (Moon)", letters: "B, K, R", luckyColors: "வெள்ளை, வெள்ளி (White, Silver)", friendly: "1, 2, 5, 7" },
    { number: 3, tamilPlanet: "குரு / வியாழன் (Jupiter)", letters: "C, G, L, S", luckyColors: "மஞ்சள், தங்க நிறம் (Golden Yellow)", friendly: "1, 2, 3, 5, 7, 9" },
    { number: 4, tamilPlanet: "ராகு (Rahu)", letters: "D, M, T", luckyColors: "நீலம், சாம்பல் (Blue, Grey)", friendly: "1, 5, 6, 7" },
    { number: 5, tamilPlanet: "புதன் (Mercury)", letters: "E, H, N, X", luckyColors: "பச்சை, மரகதப்பச்சை (Emerald Green)", friendly: "1, 2, 3, 5, 6" },
    { number: 6, tamilPlanet: "சுக்கிரன் (Venus)", letters: "U, V, W", luckyColors: "வெண்மை, ரோஸ், நீலம் (Royal Blue, Pink)", friendly: "1, 5, 6, 7, 8" },
    { number: 7, tamilPlanet: "கேது (Ketu)", letters: "O, Z", luckyColors: "வெளிர் பச்சை, வெண்மை (Sea Green, White)", friendly: "1, 2, 4, 5, 7" },
    { number: 8, tamilPlanet: "சனி (Saturn)", letters: "F, P", luckyColors: "கருநீலம், கருப்பு (Navy Blue, Black)", friendly: "3, 5, 6, 7" },
    { number: 9, tamilPlanet: "செவ்வாய் (Mars)", letters: "கூட்டு எண் மட்டும் (Sum Only)", luckyColors: "சிவப்பு, பவள நிறம் (Red, Coral)", friendly: "1, 2, 3, 5" },
];

export default function NumerologyCalculatorTamilPage() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-amber-500/20">
            {/* Schema Scripts */}
            <script
                id="article-schema-tamil"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-tamil"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-tamil"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Name Numerology Calculator", href: "/lucky-name-numerology-calculator" },
                        { label: "Numerology Calculator Tamil", href: "/lucky-name-numerology-calculator/numerology-calculator-tamil" },
                    ]}
                />
            </div>

            {/* Header / Hero */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-xs sm:text-sm font-semibold mb-4">
                    <Globe className="w-4 h-4 text-amber-500" />
                    <span>தமிழ் எண் கணித சாஸ்திரம் &bull; Tamil Numerology Guide</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    Numerology Calculator Tamil: Lucky Name Numbers &amp; Chart (எண் கணிதம்)
                </h1>

                {/* Opening paragraph with primary and secondary keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Looking for a reliable <strong className="text-foreground">numerology calculator tamil</strong>? Discover your core <strong className="text-foreground">numerology numbers in tamil</strong> (எண் கணிதம்) and reference the complete <strong className="text-foreground">tamil name numerology chart</strong> to find your lucky planetary letters, birth numbers, and baby name vibrations.
                </p>
            </header>

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
                <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                            Online Name Calculator
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold">
                            Use Our Free Lucky Name Numerology Calculator
                        </h2>
                        <p className="text-sm text-white/90 max-w-md">
                            Decode your English or Tamil name spelling in seconds. Check compatibility with your birth date and discover your ruling planet.
                        </p>
                    </div>

                    <Link
                        href="/lucky-name-numerology-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-bold text-sm shadow-md hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-amber-600" />
                        <span>Launch Calculator</span>
                        <ArrowRight className="w-4 h-4 text-slate-700" />
                    </Link>
                </div>
            </div>

            {/* GEO / AI Overview Citable Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="bg-secondary/40 border border-border rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">
                        <Compass className="w-4 h-4" />
                        Regional Overview &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        In Tamil culture, numerology—known as <strong>எண் கணிதம் (Enn Kaniyam)</strong>—is deeply intertwined with classical Vedic astrology (ஜோதிடம்). It evaluates an individual&apos;s destiny through three primary numbers: <strong>பிறந்த எண் (Pirandha Enn / Birth Number)</strong> derived from the calendar day of birth (1 to 31), <strong>விதி எண் (Vidhi Enn / Destiny Number)</strong> derived from the entire birth date, and <strong>பெயர் எண் (Peyar Enn / Name Number)</strong> calculated by adding the numerical values of each alphabet letter in the person&apos;s name. Ensuring harmony between the Peyar Enn and Pirandha Enn is considered vital for prosperous marriage, business success, and naming newborns.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: The Three Core Numbers in Tamil Tradition */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        The Three Essential Numbers in Tamil Numerology (எண் கணிதம்)
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        Tamil numerology categorizes human life and destiny into three distinct vibrational layers:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                                1. பிறந்த எண் (Pirandha Enn)
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Birth Number / Mulank
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Calculated from the day of your birth (1–31) reduced to a single digit (1–9). Dictates your psychological persona, core talents, and emotional nature.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                                2. விதி எண் (Vidhi Enn)
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Destiny / Life Path Number
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Calculated by adding Day + Month + Year to a single root digit. Governs your life career path, fortune after age 30, and overarching karmic fate.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                3. பெயர் எண் (Peyar Enn)
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Name Number / Namaank
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Calculated from your name letters using the Chaldean chart. When aligned with your Pirandha Enn, it attracts continuous good fortune and social respect.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 2: Complete Tamil Numerology Chart Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Tamil Name Numerology Chart &amp; Planetary Correspondences
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        Reference the bilingual table below to identify your Tamil planetary ruler, assigned English alphabets, lucky colors, and compatible partner numbers:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border">
                                <tr>
                                    <th className="p-3.5">எண் (No.)</th>
                                    <th className="p-3.5">ஆளும் கிரகம் (Planetary Ruler)</th>
                                    <th className="p-3.5">எழுத்துக்கள் (Letters)</th>
                                    <th className="p-3.5">அதிர்ஷ்ட நிறங்கள் (Lucky Colors)</th>
                                    <th className="p-3.5">நட்பு எண்கள் (Friendly Numbers)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60 bg-card">
                                {TAMIL_NUMEROLOGY_TABLE.map((row) => (
                                    <tr key={row.number} className="hover:bg-secondary/20 transition-colors">
                                        <td className="p-3.5 font-bold text-amber-600 dark:text-amber-400 text-base">
                                            {row.number}
                                        </td>
                                        <td className="p-3.5 font-semibold text-foreground">
                                            {row.tamilPlanet}
                                        </td>
                                        <td className="p-3.5 font-medium text-foreground">
                                            {row.letters}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
                                            {row.luckyColors}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
                                            {row.friendly}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 3: Auspicious Baby Naming Guide */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Guidelines for Baby Naming in Tamil Numerology
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        In Tamil families, naming ceremonies (பெயர் சூட்டு விழா - Peyar Soottu Vizha) follow strict astrological guidelines:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground">1. Nakshatra Initial Matching</h4>
                            <p className="text-xs text-muted-foreground">
                                The first syllable of the child&apos;s name is chosen according to the Moon&apos;s birth star (Jenma Nakshatram), ensuring traditional celestial blessings.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground">2. Highly Fortunate Compound Sums</h4>
                            <p className="text-xs text-muted-foreground">
                                The full English spelling of the baby&apos;s name is tuned to equal prestigious Chaldean compounds like 19 (Prince of Heaven), 23 (Lion of Success), or 32 (Magnetic Alliance).
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground">3. Avoiding Planetary Enmity</h4>
                            <p className="text-xs text-muted-foreground">
                                If the child is born on an 8th (Saturn), the name total should never be reduced to 1 (Sun), avoiding generational friction between father and child.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground">4. Meaning &amp; Cultural Resonance</h4>
                            <p className="text-xs text-muted-foreground">
                                Beyond numbers, the name must convey noble Tamil meanings—such as courage (வீரம்), wisdom (அறிவு), or beauty (அழகு).
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 4: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                            Knowledge Base
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif mt-1">
                            Frequently Asked Questions on Tamil Numerology
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqSchema.mainEntity.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-card border border-border rounded-2xl p-5 sm:p-6 shadow-sm hover:border-amber-500/30 transition-colors"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-foreground flex items-start gap-2.5">
                                    <HelpCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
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
                    <ShieldCheck className="w-10 h-10 text-amber-500 shrink-0" />
                    <div>
                        <h4 className="text-sm font-bold text-foreground">
                            Calculate Your Peyar Enn in Seconds
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                            Evaluate your name vibration and test live spelling adjustments right now on our
                            {" "}
                            <Link
                                href="/lucky-name-numerology-calculator"
                                className="text-amber-600 dark:text-amber-400 font-semibold underline underline-offset-2 hover:text-amber-700"
                            >
                                Lucky Name Numerology Calculator
                            </Link>
                            .
                        </p>
                    </div>
                </section>
            </article>

            {/* Related Tools Suite */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
                <RelatedToolsSection
                    eyebrow="Related Tamil & Astrological Tools"
                    title="Explore More Relationship & Destiny Guides"
                    description="Deepen your compatibility insights with our full range of Gun Milan horoscope tools, birth Mulank calculators, and relationship tests."
                    items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-name-numerology-calculator/numerology-calculator-tamil")}
                />
            </div>
        </main>
    );
}
