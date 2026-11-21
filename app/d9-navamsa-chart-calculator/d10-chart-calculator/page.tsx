import type { Metadata } from "next";
import Link from "next/link";
import {
    Sparkles,
    ArrowRight,
    Briefcase,
    Compass,
    TrendingUp,
    ShieldCheck,
    HelpCircle,
    Star,
    Award,
    Heart,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { D10CareerTool } from "./D10CareerTool";

const pageTitle = "D10 Chart Calculator: Free Dashamsha Career Kundali Tool";
const pageDescription =
    "Calculate your D10 chart instantly with our free Dashamsha calculator. Uncover career potential, professional achievements, and public recognition paths.";
const pageUrl = "https://www.flamecalculator.in/d9-navamsa-chart-calculator/d10-chart-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "d10 chart calculator",
        "dashamsha chart",
        "free d10 chart calculator",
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
    name: "D10 Dashamsha Career Chart Calculator",
    alternateName: [
        "D10 Chart Calculator",
        "Dashamsha Chart Calculator",
        "Career Kundali Calculator",
        "Free D10 Chart Calculator",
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
        "Parashari 10th harmonic Dashamsha division (3°00' per part)",
        "Odd and even sign calculation mechanics according to Brihat Parashara Hora Shastra",
        "Vocational theme, key professions, and leadership style profiling",
        "Long-term professional wealth potential analysis",
        "Bi-directional integration with D9 Navamsa marital destiny chart",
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
            name: "What is a D10 chart calculator in Vedic astrology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A D10 chart calculator computes the Dashamsha (10th divisional chart) by dividing each 30-degree zodiac sign into ten equal segments of 3 degrees each. While D1 maps general life and D9 maps soul and marriage, D10 specifically governs your professional achievements, public status, authority, and career legacy.",
            },
        },
        {
            "@type": "Question",
            name: "How does the Dashamsha chart differ from the 10th house of the D1 chart?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The 10th house of your primary birth chart (D1) shows the general sector where you earn a living and work environment. The Dashamsha (D10) acts as a microscopic lens, revealing your exact level of executive authority, public honors, promotions, and whether your career leaves an enduring legacy.",
            },
        },
        {
            "@type": "Question",
            name: "How is the Dashamsha mathematically calculated?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Each sign is divided into 10 segments of 3°00'. For odd signs (Aries, Gemini, Leo, Libra, Sagittarius, Aquarius), counting begins from the sign itself. For even signs (Taurus, Cancer, Virgo, Scorpio, Capricorn, Pisces), counting begins from the 9th sign from itself.",
            },
        },
        {
            "@type": "Question",
            name: "How do D9 Navamsa and D10 Dashamsha connect in life?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Vedic philosophy, Purushartha balances Dharma (D9 - duty, inner soul, and spiritual marriage) with Artha (D10 - worldly accomplishments and profession). A harmonious D9 gives emotional peace that powers D10 career triumphs.",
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
            name: "D10 Chart Calculator",
            item: pageUrl,
        },
    ],
};

const D10_HOUSES_GUIDE = [
    { house: "1st House (D10 Lagna)", significance: "Overall professional reputation, personal executive presence, and stamina for high office." },
    { house: "2nd House", significance: "Corporate financial remuneration, speaking authority in meetings, and corporate treasury." },
    { house: "3rd House", significance: "Marketing enterprise, courage in taking business risks, writing, and commercial negotiations." },
    { house: "4th House", significance: "Workplace culture, corporate office environment, real estate assets, and mental job satisfaction." },
    { house: "5th House", significance: "Professional intellect, strategic foresight, mentorship, and creative innovations." },
    { house: "6th House", significance: "Overcoming corporate rivals, daily office workload, service orientation, and litigation handling." },
    { house: "7th House", significance: "Public relations, international client contracts, joint ventures, and high-value partnerships." },
    { house: "8th House", significance: "Sudden career transformations, retirement transitions, research breakthroughs, and crisis leadership." },
    { house: "9th House", significance: "Corporate mentorship, guidance from visionary bosses, ethics, and overseas career assignments." },
    { house: "10th House", significance: "Apex of career recognition, highest corporate titles, government awards, and indelible legacy." },
    { house: "11th House", significance: "Massive financial bonuses, professional networking circles, and realizing grand business goals." },
    { house: "12th House", significance: "Multinational overseas postings, work in foreign subsidiaries, charities, and quiet retirement." },
];

export default function D10ChartCalculatorPage() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-blue-500/20">
            {/* Structured Data Schemas */}
            <script
                id="webapp-schema-d10-calculator"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
            />
            <script
                id="faq-schema-d10-calculator"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-d10-calculator"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "D9 Navamsa Chart Calculator", href: "/d9-navamsa-chart-calculator" },
                        { label: "D10 Chart Calculator", href: "/d9-navamsa-chart-calculator/d10-chart-calculator" },
                    ]}
                />
            </div>

            {/* Header / Hero */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-4">
                    <Briefcase className="w-4 h-4 text-blue-500" />
                    <span>Free Vedic Career &amp; Professional Kundali</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    D10 Chart Calculator (Free Vedic Dashamsha Career Kundali)
                </h1>

                {/* First 80 Words targeting primary and secondary keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Evaluate your vocational destiny with our authentic <strong className="text-foreground">d10 chart calculator</strong>. While the birth chart maps initial talents, the classical <strong className="text-foreground">dashamsha chart</strong> reveals leadership authority, public recognition, and business triumphs. Use this <strong className="text-foreground">free d10 chart calculator</strong> to analyze your professional harmonic and discover your optimal career path.
                </p>
            </header>

            {/* Interactive Tool Component */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
                <D10CareerTool />
            </section>

            {/* GEO / AI Overview Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
                <div className="bg-gradient-to-br from-blue-500/10 via-card to-indigo-500/10 border-2 border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-md">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-2">
                        <Compass className="w-4 h-4 text-blue-500" />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        A D10 chart calculator computes the Dashamsha (10th harmonic divisional chart) in Vedic astrology by dividing each 30-degree zodiac sign into ten equal segments of 3 degrees each. While the D1 chart portrays general livelihood and the D9 Navamsa charts soul growth and marital companionship, the D10 Dashamsha serves as the ultimate diagnostic tool for professional achievements, government status, corporate executive power, and public legacy. Planets dignified in Dashamsha grant sustained recognition, promotions, and entrepreneurial success during their planetary dasha periods. Select your birth ascendant above to compute your D10 Dashamsha sign instantly.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 mt-12 space-y-12">
                {/* Section 1: Mathematics of D10 */}
                <section className="bg-card border border-border rounded-3xl p-6 sm:p-8 space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        How the D10 Dashamsha Chart Is Calculated
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                        According to Maharishi Parashara in the <em>Brihat Parashara Hora Shastra</em>, the Dashamsha chart is derived by dividing every sign into ten equal 3-degree zones (3°00&apos;):
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div className="p-4 rounded-xl border border-border bg-secondary/30">
                            <h3 className="font-bold text-foreground text-sm">For Odd Signs (Aries, Gemini, Leo, etc.)</h3>
                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                Calculation begins from the sign itself. For example, if your ascendant is Aries at 7°, it falls in the 3rd part (6° to 9°), which yields Gemini in D10.
                            </p>
                        </div>
                        <div className="p-4 rounded-xl border border-border bg-secondary/30">
                            <h3 className="font-bold text-foreground text-sm">For Even Signs (Taurus, Cancer, Virgo, etc.)</h3>
                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                Calculation begins from the 9th sign from itself. For example, if Taurus at 4°, it falls in the 2nd part (3° to 6°), starting from Capricorn (9th from Taurus) to Aquarius in D10.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 2: D9 vs D10 Complementary Synergy */}
                <section className="bg-card border border-border rounded-3xl p-6 sm:p-8 space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Harmonizing D9 Navamsa (Marriage) with D10 Dashamsha (Career)
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                        In classical Indian thought, human existence revolves around four Purusharthas: Dharma (righteous duty), Artha (material prosperity), Kama (relational love), and Moksha (spiritual liberation).
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div className="p-4 rounded-2xl border border-purple-500/30 bg-purple-500/5">
                            <div className="flex items-center gap-2 font-bold text-foreground text-base mb-1">
                                <Heart className="w-4 h-4 text-purple-500" />
                                D9 Navamsa Chart (Dharma &amp; Spouse)
                            </div>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Provides emotional sanctuary, moral balance, and matrimonial devotion. When the D9 is strong, the native returns to a harmonious home that replenishes mental energy.
                            </p>
                            <Link
                                href="/d9-navamsa-chart-calculator"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-400 mt-3"
                            >
                                Calculate D9 Chart <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>

                        <div className="p-4 rounded-2xl border border-blue-500/30 bg-blue-500/5">
                            <div className="flex items-center gap-2 font-bold text-foreground text-base mb-1">
                                <Briefcase className="w-4 h-4 text-blue-500" />
                                D10 Dashamsha Chart (Artha &amp; Career)
                            </div>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Directs outward ambitions, executive authority, enterprise, and societal legacy. When the D10 is strong, professional achievements manifest smoothly without bureaucratic sabotage.
                            </p>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 mt-3">
                                Currently Viewing D10 Career Tool
                            </span>
                        </div>
                    </div>
                </section>

                {/* Section 3: House-by-House D10 Significance */}
                <section className="space-y-6">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                            Significance of All 12 Houses in D10 Dashamsha
                        </h2>
                        <p className="mt-2 text-muted-foreground text-sm sm:text-base">
                            Each house in the Dashamsha chart represents a critical dimension of your professional ecosystem:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {D10_HOUSES_GUIDE.map((item) => (
                            <div
                                key={item.house}
                                className="bg-card border border-border rounded-2xl p-4 hover:border-blue-500/30 transition-colors shadow-sm"
                            >
                                <span className="font-bold text-foreground text-sm text-blue-600 dark:text-blue-400 block mb-1">
                                    {item.house}
                                </span>
                                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                    {item.significance}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 4: FAQs */}
                <section>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
                        <HelpCircle className="w-3.5 h-3.5" />
                        Common Questions
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Frequently Asked Questions on D10 Chart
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
