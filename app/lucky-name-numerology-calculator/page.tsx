import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, Compass, Layers, CheckCircle2, Star, BookOpen } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { NameNumerologyTool } from "./NameNumerologyTool";

const pageTitle = "Lucky Name Numerology Calculator: Free Name Check & Score";
const pageDescription =
    "Check your name vibration with our lucky name numerology calculator. Free Chaldean and Pythagorean analysis with instant name spelling correction tips.";
const pageUrl = "https://www.flamecalculator.in/lucky-name-numerology-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "lucky name numerology calculator",
        "numerology name calculator",
        "name correction numerology online",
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
    name: "Lucky Name Numerology Calculator",
    alternateName: ["Numerology Name Calculator", "Chaldean Name Calculator", "Name Correction Tool"],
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
        "Instant Chaldean (1 to 8) and Pythagorean (1 to 9) name alphabet calculation",
        "Detailed compound number meanings and auspiciousness ratings",
        "Single-digit root Namaank and planetary ruler identification",
        "Optional birthdate Mulank harmony check",
        "Interactive live spelling correction sandbox with instant score preview",
        "100% private, client-side calculation",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Numerology & Astrological Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How does the lucky name numerology calculator determine my name number?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The lucky name numerology calculator assigns a specific numerical frequency to each letter of your name using the ancient Chaldean system (values 1 to 8) or Pythagorean system (values 1 to 9). It adds all letter values together to generate your compound number, then reduces that total to a single-digit root Namaank (1 to 9) to determine your planetary ruler.",
            },
        },
        {
            "@type": "Question",
            name: "Why is the Chaldean numerology name calculator considered more accurate than Pythagorean?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The Chaldean system originated in ancient Babylon and Vedic astrology, assigning values based on sound vibrations and planetary resonances rather than sequential alphabet order. In Chaldean numerology, the number 9 is considered holy and sacred, so no single alphabet is assigned a value of 9, making it especially respected for personal name analysis and baby naming.",
            },
        },
        {
            "@type": "Question",
            name: "How does name correction numerology online help my career and health?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "When a person's compound name total equals a challenging vibration (such as 12, 16, 18, 26, or 28), it can generate internal conflict with their birth Mulank. Name correction numerology online suggests subtle spelling tweaks—such as adding an 'A', 'E', or 'R'—to elevate the total toward highly auspicious numbers like 19, 23, 24, 27, 32, 37, 41, or 46.",
            },
        },
        {
            "@type": "Question",
            name: "Which compound name numbers are considered the most fortunate in Chaldean numerology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The most fortunate compound numbers include 10 (Wheel of Fortune), 15 (Artistic Magnetism), 19 (Prince of Heaven), 23 (Royal Star of the Lion), 24 (The Benefactor), 27 (The Sceptre), 32 (Magnetic Alliance), 37 (Good Companionship), 41 (Intellectual Ascendancy), and 46 (Crown of Popularity).",
            },
        },
        {
            "@type": "Question",
            name: "Do I have to change my legal documents after doing a numerology name correction?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "No. Ancient numerologists and modern practitioners agree that adopting your corrected spelling in everyday signatures, social media handles, email display names, and personal correspondence is sufficient to shift your energetic vibration without altering official legal passports or certificates.",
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
            item: pageUrl,
        },
    ],
};

const CHALDEAN_VS_PYTHAGOREAN_TABLE = [
    { number: 1, chaldean: "A, I, J, Q, Y", pythagorean: "A, J, S", planet: "Sun (Surya)" },
    { number: 2, chaldean: "B, K, R", pythagorean: "B, K, T", planet: "Moon (Chandra)" },
    { number: 3, chaldean: "C, G, L, S", pythagorean: "C, L, U", planet: "Jupiter (Guru)" },
    { number: 4, chaldean: "D, M, T", pythagorean: "D, M, V", planet: "Rahu / Uranus" },
    { number: 5, chaldean: "E, H, N, X", pythagorean: "E, N, W", planet: "Mercury (Budha)" },
    { number: 6, chaldean: "U, V, W", pythagorean: "F, O, X", planet: "Venus (Shukra)" },
    { number: 7, chaldean: "O, Z", pythagorean: "G, P, Y", planet: "Ketu / Neptune" },
    { number: 8, chaldean: "F, P", pythagorean: "H, Q, Z", planet: "Saturn (Shani)" },
    { number: 9, chaldean: "Excluded (Sacred Number)", pythagorean: "I, R", planet: "Mars (Mangal)" },
];

export default function LuckyNameNumerologyPage() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-blue-500/20">
            {/* Schema Scripts */}
            <script
                id="webapp-schema-name-numerology"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
            />
            <script
                id="faq-schema-name-numerology"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-name-numerology"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Name Numerology Calculator", href: "/lucky-name-numerology-calculator" },
                    ]}
                />
            </div>

            {/* Header / Hero Section */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-4">
                    <Sparkles className="w-4 h-4 text-blue-500" />
                    <span>Chaldean &amp; Pythagorean Name Vibration Engine</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    Lucky Name Numerology Calculator (Chaldean &amp; Pythagorean)
                </h1>

                {/* First 80 Words targeting primary and secondary keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Evaluate your name frequency instantly with our free <strong className="text-foreground">lucky name numerology calculator</strong>. Whether you need a comprehensive <strong className="text-foreground">numerology name calculator</strong> to check your compound vibration or test <strong className="text-foreground">name correction numerology online</strong>, our tool decodes both Chaldean and Pythagorean sound values in real time.
                </p>
            </header>

            {/* Interactive Tool Component */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
                <NameNumerologyTool />
            </section>

            {/* GEO / AI Overview Answer Capsule (Positioned in Top 30% Area) */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
                <div className="bg-gradient-to-br from-blue-500/10 via-card to-purple-500/10 border-2 border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-2">
                        <Compass className="w-4 h-4 text-blue-500" />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        A lucky name numerology calculator assesses whether your name&apos;s numerical total harmonizes with your date of birth, Mulank, and life destiny numbers. Utilizing both ancient Chaldean and Pythagorean alphabet systems, the tool assigns numerical values from 1 to 8 (Chaldean) or 1 to 9 (Pythagorean) to each letter in your name, then computes compound and single-digit root totals. When a name number clashes with a person&apos;s ruling planet, ancient numerologists recommend subtle spelling adjustments—such as adding or eliminating an extra letter—to shift the compound vibration toward fortune, health, and prosperity. Enter your full name and date of birth in the inputs above to view your name compound number, compatibility rating, and correction recommendations.
                    </p>
                </div>
            </section>

            {/* Spoke Cluster Quick Navigation */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-12">
                <div className="text-center mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Comprehensive Name Guides
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground mt-1">
                        Explore Our In-Depth Name Numerology Guides
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        href="/lucky-name-numerology-calculator/numerology-name-correction"
                        className="group bg-card hover:bg-secondary/40 border border-border hover:border-blue-500/40 rounded-2xl p-5 transition-all shadow-sm flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 transition-transform">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-foreground text-base group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                Name Correction Online
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                                Step-by-step spelling optimization guide to eliminate negative compound numbers and unlock career luck.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 mt-4">
                            Read Correction Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>

                    <Link
                        href="/lucky-name-numerology-calculator/chaldean-numerology-chart"
                        className="group bg-card hover:bg-secondary/40 border border-border hover:border-purple-500/40 rounded-2xl p-5 transition-all shadow-sm flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 transition-transform">
                                <Layers className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-foreground text-base group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                Chaldean Alphabet Chart
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                                Complete 1 to 8 alphabet values table, sacred number 9 rule, and compound vibration meanings.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-400 mt-4">
                            View Chaldean Chart <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>

                    <Link
                        href="/lucky-name-numerology-calculator/numerology-calculator-tamil"
                        className="group bg-card hover:bg-secondary/40 border border-border hover:border-amber-500/40 rounded-2xl p-5 transition-all shadow-sm flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 transition-transform">
                                <BookOpen className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-foreground text-base group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                                Numerology Calculator Tamil
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                                Complete Tamil numerology chart (எண் கணிதம்), birth number (பிறந்த எண்), and auspicious baby letters.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 mt-4">
                            Read Tamil Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>
                </div>
            </section>

            {/* Authoritative Content Sections */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
                {/* H2 Section 1 */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        How the Lucky Name Numerology Calculation Works
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        In linguistic numerology, names are not merely arbitrary labels—they are acoustic waveforms that produce distinct numerical frequencies whenever spoken or thought. Evaluating your name involves two essential stages:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2.5">
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block">
                                Stage 1: The Compound Name Total
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Letter-by-Letter Summation
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Each letter in every word of your name is converted into its assigned sound frequency. The sum of all letters forms your <strong>Compound Number</strong> (ranging from 10 to 60+). In Chaldean numerology, the compound number reveals hidden karmic currents and spiritual fortunes.
                            </p>
                            <div className="bg-secondary/50 rounded-xl p-3 font-mono text-xs text-foreground">
                                Example: S-A-C-H-I-N (3+1+3+5+1+5 = 18)<br />
                                T-E-N-D-U-L-K-A-R (4+5+5+4+6+3+2+1+2 = 32)<br />
                                Total Compound: 18 + 32 = <strong>50</strong>
                            </div>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2.5">
                            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 block">
                                Stage 2: The Root Single Digit
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Namaank &amp; Ruling Planet
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                The compound number is systematically reduced until a single digit between 1 and 9 is obtained. This root digit—called <strong>Namaank</strong> in Vedic numerology—identifies your name&apos;s presiding planet and indicates compatibility with your birth date (Mulank).
                            </p>
                            <div className="bg-secondary/50 rounded-xl p-3 font-mono text-xs text-foreground">
                                Compound 50 ➔ 5 + 0 = <strong>5</strong><br />
                                Ruling Planet: <strong>Mercury (Budha)</strong><br />
                                Attributes: Commercial acumen, agility &amp; rapid fame
                            </div>
                        </div>
                    </div>
                </section>

                {/* H2 Section 2: Chaldean vs Pythagorean Chart */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Chaldean Alphabet Chart vs Pythagorean Chart
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        The primary distinction between the Chaldean and Pythagorean systems lies in how letter values are assigned. While the Western Pythagorean model assigns numbers sequentially from A (1) to Z (8), the ancient Chaldean model maps letters based on sound vibration:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border">
                                <tr>
                                    <th className="p-3 sm:p-3.5">Number</th>
                                    <th className="p-3 sm:p-3.5">Chaldean Letters (Acoustic)</th>
                                    <th className="p-3 sm:p-3.5">Pythagorean Letters (Sequential)</th>
                                    <th className="p-3 sm:p-3.5">Ruling Planet</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60 bg-card">
                                {CHALDEAN_VS_PYTHAGOREAN_TABLE.map((row) => (
                                    <tr key={row.number} className="hover:bg-secondary/20 transition-colors">
                                        <td className="p-3 sm:p-3.5 font-bold text-blue-600 dark:text-blue-400 text-base">
                                            {row.number}
                                        </td>
                                        <td className="p-3 sm:p-3.5 font-semibold text-foreground">
                                            {row.chaldean}
                                        </td>
                                        <td className="p-3 sm:p-3.5 text-muted-foreground">
                                            {row.pythagorean}
                                        </td>
                                        <td className="p-3 sm:p-3.5 text-muted-foreground">
                                            {row.planet}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* H2 Section 3: Signs Your Name Needs Correction */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Signs Your Current Name Number Needs Correction
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        According to ancient Indian and Babylonian practitioners, a name that clashes with your birth vibration can act as energetic friction in daily pursuits. Look for these classic indicators:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-rose-500" />
                                1. Challenging Compound Numbers
                            </h4>
                            <p className="text-xs text-muted-foreground">
                                If your name totals 12 (victimization), 16 (sudden collapse), 18 (conflict), 26 (partnership losses), or 28 (trust paradoxes), subtle spelling correction can redirect your frequency toward auspicious numbers like 19 or 23.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-rose-500" />
                                2. Planetary Friction with Birth Mulank
                            </h4>
                            <p className="text-xs text-muted-foreground">
                                If you were born on the 8th, 17th, or 26th (ruled by Saturn), but your Name Number reduces to 1 (ruled by Sun), the mutual planetary opposition can create persistent career stalls.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-rose-500" />
                                3. Frequent Last-Minute Obstacles
                            </h4>
                            <p className="text-xs text-muted-foreground">
                                If major deals, exam results, or job offers repeatedly collapse at the finish line despite hard work, your acoustic name resonance may be dampening your personal vitality.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                4. The Power of Subtle Spelling Tweaks
                            </h4>
                            <p className="text-xs text-muted-foreground">
                                Adding an extra vowel or doubling an auspicious consonant shifts the compound sum without changing how your name is pronounced by family and friends.
                            </p>
                        </div>
                    </div>
                </section>

                {/* H2 Section 4: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                            Knowledge Base
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif mt-1">
                            Frequently Asked Questions on Name Numerology
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqSchema.mainEntity.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-card border border-border rounded-2xl p-5 sm:p-6 shadow-sm hover:border-blue-500/30 transition-colors"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-foreground flex items-start gap-2.5">
                                    <HelpCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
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
                    <ShieldCheck className="w-10 h-10 text-blue-500 shrink-0" />
                    <div>
                        <h4 className="text-sm font-bold text-foreground">
                            100% Client-Side Name Evaluation
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                            Your names and spelling modifications are analyzed locally in your web browser. No names or personal identity data are ever recorded or stored on external servers.
                        </p>
                    </div>
                </section>
            </article>

            {/* Related Tools Suite */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
                <RelatedToolsSection
                    eyebrow="Complementary Calculators & Guides"
                    title="Explore More Astrological & Relationship Tools"
                    description="Deepen your compatibility insights with our complete collection of love percentage meters, Gun Milan horoscope matching, and lucky birth calculators."
                    items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-name-numerology-calculator")}
                />
            </div>
        </main>
    );
}
