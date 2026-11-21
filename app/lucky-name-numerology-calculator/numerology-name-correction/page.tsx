import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, Compass, CheckCircle2, Calculator, AlertTriangle, Layers } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";

const pageTitle = "Numerology Name Correction Online Free: Fix Your Spelling";
const pageDescription =
    "Learn how numerology name correction online free works. Adjust your name spelling to eliminate negative planetary vibrations and attract career success.";
const pageUrl = "https://www.flamecalculator.in/lucky-name-numerology-calculator/numerology-name-correction";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "numerology name correction online free",
        "numerology name change calculator",
        "free numerology name correction",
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
            name: "How does numerology name correction online free work?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Numerology name correction online free calculates the Chaldean compound value of your existing name. If your current total produces an inauspicious vibration (such as 12, 16, 18, 26, or 28), small spelling adjustments—like inserting an extra 'A', 'E', or 'R'—are applied to shift the compound total toward highly auspicious numbers like 19, 23, 24, 27, 32, 37, 41, or 46.",
            },
        },
        {
            "@type": "Question",
            name: "Can a numerology name change calculator help without legally changing my passport?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. In numerological practice, your energetic acoustic frequency is established by what you use daily: email signatures, business cards, social media profiles, and written autographs. You do not need to update government identification documents like passports or driver's licenses to experience the benefits.",
            },
        },
        {
            "@type": "Question",
            name: "What are the best compound numbers to target during name correction?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The most powerful compound numbers in Chaldean numerology are 19 (Prince of Heaven - Solar victory), 23 (Royal Star of the Lion - Guaranteed success), 24 (The Benefactor - Financial help), 32 (Magnetic Communication), 37 (Good Companionship & Romance), 41 (Intellectual Ascendancy), and 46 (Crown of Popularity).",
            },
        },
        {
            "@type": "Question",
            name: "How soon do results appear after a free numerology name correction?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Practitioners typically recommend practicing your corrected signature 21 to 108 times daily for at least 45 to 90 days. This rewires subconscious acoustic resonance and allows planetary vibrations to align with your personal energy field.",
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
            name: "Numerology Name Correction",
            item: pageUrl,
        },
    ],
};

const LUCKY_TARGET_COMPOUNDS = [
    { compound: 19, title: "The Prince of Heaven", planet: "Sun (Surya)", benefits: "Great fortune, victory in competitive endeavors, supreme public honor and success." },
    { compound: 23, title: "The Royal Star of the Lion", planet: "Mercury (Budha)", benefits: "The crown jewel of Chaldean numerology; guarantees protection, advancement, and favor from superiors." },
    { compound: 24, title: "The Generous Benefactor", planet: "Venus (Shukra)", benefits: "Assistance from senior leaders, harmonious romance, lucrative creative opportunities, and steady wealth." },
    { compound: 27, title: "The Sceptre of Command", planet: "Mars (Mangal)", benefits: "Intellectual brilliance, executive leadership, decisive courage, and enduring public authority." },
    { compound: 32, title: "The Magnetic Alliance", planet: "Mercury (Budha)", benefits: "Remarkable verbal charm, profitable international business partnerships, and effortless communication." },
    { compound: 37, title: "The Good Companionship", planet: "Sun / Neptune", benefits: "Deep friendships, blissful marriage, sincere love partnerships, and commercial fortune." },
    { compound: 41, title: "Intellectual Ascendancy", planet: "Sun / Mercury", benefits: "Fast mental faculties, groundbreaking startup innovation, and executive commercial prestige." },
    { compound: 46, title: "The Crown of Popularity", planet: "Venus (Shukra)", benefits: "Mass popularity, luxury, enduring social goodwill, and lucrative business standing." },
];

export default function NumerologyNameCorrectionPage() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-blue-500/20">
            {/* Schema Scripts */}
            <script
                id="article-schema-correction"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-correction"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-correction"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Name Numerology Calculator", href: "/lucky-name-numerology-calculator" },
                        { label: "Name Correction", href: "/lucky-name-numerology-calculator/numerology-name-correction" },
                    ]}
                />
            </div>

            {/* Header / Hero */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-4">
                    <Sparkles className="w-4 h-4 text-blue-500" />
                    <span>Spelling Optimization &amp; Compound Tuning Guide</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    Numerology Name Correction Online Free: How to Fix Your Spelling
                </h1>

                {/* Opening paragraph with primary and secondary keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Learn how <strong className="text-foreground">numerology name correction online free</strong> can transform your daily luck and career trajectory. Using our interactive <strong className="text-foreground">numerology name change calculator</strong>, discover how subtle letter adjustments help you obtain a <strong className="text-foreground">free numerology name correction</strong> that harmonizes perfectly with your birth date.
                </p>
            </header>

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                            Interactive Sandbox
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold">
                            Test Your Corrected Name Spelling Here
                        </h2>
                        <p className="text-sm text-white/90 max-w-md">
                            Test live spelling tweaks in real time. Our calculator evaluates your compound number and gives instant alignment feedback with your birth Mulank.
                        </p>
                    </div>

                    <Link
                        href="/lucky-name-numerology-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-bold text-sm shadow-md hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-blue-600" />
                        <span>Launch Name Calculator</span>
                        <ArrowRight className="w-4 h-4 text-slate-700" />
                    </Link>
                </div>
            </div>

            {/* GEO / AI Overview Citable Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="bg-secondary/40 border border-border rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
                        <Compass className="w-4 h-4" />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        Numerology name correction is the specialized practice of fine-tuning the letters in an individual&apos;s or business&apos;s name so that its Chaldean compound total aligns with auspicious planetary frequencies. When an existing name produces a challenging compound total (such as 12, 16, 18, 26, 28, or 29), experienced numerologists recommend subtle modifications—such as adding an &apos;A&apos;, doubling an &apos;R&apos;, or replacing an &apos;I&apos; with &apos;EE&apos;—to elevate the vibration toward supremely fortunate compound numbers like 19, 23, 24, 27, 32, 37, 41, or 46. This shift creates acoustic resonance with the individual&apos;s birth Mulank and removes subconscious energetic blockages in career, romance, and finance.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: How Name Correction Works */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        How Numerology Name Correction Works (Step-by-Step)
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        Name correction is not about reinventing who you are—it is about refining the phonetic acoustics of your name. Here is the exact methodology followed by professional numerologists:
                    </p>

                    <div className="space-y-4">
                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                                Step 1: Calculate Your Current Compound Number
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Identify the Baseline Vibration
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Using the Chaldean alphabet chart (where letters are valued from 1 to 8), calculate the total value of each word in your name. If your compound total results in numbers like 12, 16, 18, 26, or 28, energetic correction is strongly indicated.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                                Step 2: Determine Your Birth Mulank &amp; Ruling Planet
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Match Name Number with Birth Number
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Your birth date cannot be changed. If you were born on the 8th (Saturn), your name must never reduce to 1 (Sun), because Sun and Saturn are astrological arch-rivals. The corrected name should reduce to a friendly number like 3, 5, or 6.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                                Step 3: Introduce Subtle Single-Letter Adjustments
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                The Mathematical Tweak
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                By inserting a single letter (for instance, adding &apos;A&apos; = +1, &apos;R&apos; = +2, &apos;E&apos; = +5), you steer the compound total into an auspicious harbor without drastically changing pronunciation.
                            </p>
                            <div className="bg-secondary/50 rounded-xl p-3 font-mono text-xs text-foreground mt-2">
                                <strong>Real-World Case Example:</strong><br />
                                Original: &ldquo;ROHIT&rdquo; = 2 + 7 + 5 + 1 + 4 = <strong>19</strong> (Already Auspicious!)<br />
                                If someone has an inauspicious 18 (e.g. &ldquo;ANITA&rdquo; = 1+5+1+4+1 = 12), changing to &ldquo;ANITTA&rdquo; (+4) shifts total to <strong>16</strong> (still challenging), but changing to &ldquo;ANEETA&rdquo; (+5-1 = +4) or &ldquo;AANITA&rdquo; (+1) moves it to <strong>13</strong> or <strong>14</strong> (Magnetic Flow).
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Highly Auspicious Target Compound Numbers Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Top Auspicious Compound Numbers to Target in Name Correction
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        When optimizing your name spelling, aim to land on one of these celebrated Chaldean compound frequencies:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border">
                                <tr>
                                    <th className="p-3.5">Compound</th>
                                    <th className="p-3.5">Chaldean Title</th>
                                    <th className="p-3.5">Ruling Planet</th>
                                    <th className="p-3.5">Key Blessings &amp; Influence</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60 bg-card">
                                {LUCKY_TARGET_COMPOUNDS.map((row) => (
                                    <tr key={row.compound} className="hover:bg-secondary/20 transition-colors">
                                        <td className="p-3.5 font-bold text-blue-600 dark:text-blue-400 text-base">
                                            {row.compound}
                                        </td>
                                        <td className="p-3.5 font-semibold text-foreground">
                                            {row.title}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
                                            {row.benefits}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 3: Challenging Numbers to Avoid */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Challenging Numbers That Warrant Spelling Correction
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        If your current name sums to any of the following compound numbers, ancient texts advise adjusting the spelling to dissolve obstacle currents:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="bg-rose-500/10 border border-rose-500/25 rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-rose-800 dark:text-rose-300 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-rose-600" />
                                Compound 12 (The Sacrificial Lamb)
                            </h4>
                            <p className="text-xs text-muted-foreground">
                                Individuals frequently find themselves taken advantage of by colleagues, friends, or family. Anxious over-giving and self-doubt.
                            </p>
                        </div>

                        <div className="bg-rose-500/10 border border-rose-500/25 rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-rose-800 dark:text-rose-300 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-rose-600" />
                                Compound 16 (The Shattered Citadel)
                            </h4>
                            <p className="text-xs text-muted-foreground">
                                Associated with abrupt downfalls from high positions, sudden speculative disasters, and relationship shocks. Strongly advised for correction.
                            </p>
                        </div>

                        <div className="bg-rose-500/10 border border-rose-500/25 rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-rose-800 dark:text-rose-300 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-rose-600" />
                                Compound 18 (Spiritual Deception)
                            </h4>
                            <p className="text-xs text-muted-foreground">
                                Internal friction, family disputes, backstabbing from trusted allies, and recurring litigation or tax disputes.
                            </p>
                        </div>

                        <div className="bg-rose-500/10 border border-rose-500/25 rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-rose-800 dark:text-rose-300 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-rose-600" />
                                Compound 26 &amp; 28 (Partnership Traps)
                            </h4>
                            <p className="text-xs text-muted-foreground">
                                Disastrous business partnerships, betrayal by commercial associates, and heavy unearned debts through misplaced trust.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 4: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                            Common Questions
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif mt-1">
                            Frequently Asked Questions on Name Correction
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
                            Try the Live Spelling Correction Sandbox Now
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                            Ready to see how adding or removing a letter changes your compound number?
                            {" "}
                            <Link
                                href="/lucky-name-numerology-calculator"
                                className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2 hover:text-blue-700"
                            >
                                Open the Lucky Name Numerology Calculator
                            </Link>
                            .
                        </p>
                    </div>
                </section>
            </article>

            {/* Related Tools Suite */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
                <RelatedToolsSection
                    eyebrow="Related Numerology & Name Tools"
                    title="Deepen Your Name Vibration Analysis"
                    description="Explore more tools to evaluate your birth Mulank, classic FLAMES love predictions, and regional astrology charts."
                    items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-name-numerology-calculator/numerology-name-correction")}
                />
            </div>
        </main>
    );
}
