import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HelpCircle, Compass, Calculator, AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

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
        <main className="min-h-screen bg-[#fff5f6] text-[#260917] antialiased">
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

            <PageHero
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Name Numerology Calculator", href: "/lucky-name-numerology-calculator" },
                    { label: "Name Correction", href: "/lucky-name-numerology-calculator/numerology-name-correction" },
                ]}
                eyebrow="Spelling Optimization & Compound Tuning Guide"
                title="Numerology Name Correction Online Free: How to Fix Your Spelling"
                description="Learn how subtle letter adjustments help you obtain a harmonious free numerology name correction that aligns your spelling vibration with your birth date."
                align="center"
            />

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4">
                <div className="velvet-surface border border-rose-200/15 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="inline-block text-xs font-semibold text-[#fda4af] bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                            Interactive Sandbox
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold font-serif">
                            Test Your Corrected Name Spelling Here
                        </h2>
                        <p className="text-sm text-rose-100/80 max-w-md">
                            Test live spelling tweaks in real time. Our calculator evaluates your compound number and gives instant alignment feedback with your birth Mulank.
                        </p>
                    </div>

                    <Link
                        href="/lucky-name-numerology-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#260917] font-semibold text-sm shadow-sm hover:bg-[#ffe4e6] transition-colors shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                        <span>Launch Name Calculator</span>
                        <ArrowRight className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                    </Link>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <AdSenseDisplay eager variant="top" className="mt-6" />
            </div>

            {/* GEO / AI Overview Citable Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="bg-[#fff1f2] border border-[#fecdd3] border-l-4 border-l-[#be185d] rounded-2xl p-6 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#be185d] mb-2">
                        <Compass className="w-4 h-4" strokeWidth={1.5} />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-[#4c1026] leading-relaxed">
                        Numerology name correction is the specialized practice of fine-tuning the letters in an individual&apos;s or business&apos;s name so that its Chaldean compound total aligns with auspicious planetary frequencies. When an existing name produces a challenging compound total (such as 12, 16, 18, 26, 28, or 29), experienced numerologists recommend subtle modifications—such as adding an &apos;A&apos;, doubling an &apos;R&apos;, or replacing an &apos;I&apos; with &apos;EE&apos;—to elevate the vibration toward supremely fortunate compound numbers like 19, 23, 24, 27, 32, 37, 41, or 46. This shift creates acoustic resonance with the individual&apos;s birth Mulank and removes subconscious energetic blockages in career, romance, and finance.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: How Name Correction Works */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        How Numerology Name Correction Works (Step-by-Step)
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        Name correction is not about reinventing who you are—it is about refining the phonetic acoustics of your name. Here is the exact methodology followed by professional numerologists:
                    </p>

                    <div className="space-y-4">
                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                Step 1: Calculate Your Current Compound Number
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                Identify the Baseline Vibration
                            </h3>
                            <p className="text-xs sm:text-sm text-[#6d283d] leading-relaxed">
                                Using the Chaldean alphabet chart (where letters are valued from 1 to 8), calculate the total value of each word in your name. If your compound total results in numbers like 12, 16, 18, 26, or 28, energetic correction is strongly indicated.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                Step 2: Determine Your Birth Mulank &amp; Ruling Planet
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                Match Name Number with Birth Number
                            </h3>
                            <p className="text-xs sm:text-sm text-[#6d283d] leading-relaxed">
                                Your birth date cannot be changed. If you were born on the 8th (Saturn), your name must never reduce to 1 (Sun), because Sun and Saturn are astrological arch-rivals. The corrected name should reduce to a friendly number like 3, 5, or 6.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                Step 3: Introduce Subtle Single-Letter Adjustments
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                The Mathematical Tweak
                            </h3>
                            <p className="text-xs sm:text-sm text-[#6d283d] leading-relaxed">
                                By inserting a single letter (for instance, adding &apos;A&apos; = +1, &apos;R&apos; = +2, &apos;E&apos; = +5), you steer the compound total into an auspicious harbor without drastically changing pronunciation.
                            </p>
                            <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-xl p-3 font-mono text-xs text-[#260917] mt-2 tabular-nums">
                                <strong>Real-World Case Example:</strong><br />
                                Original: &ldquo;ROHIT&rdquo; = 2 + 7 + 5 + 1 + 4 = <strong>19</strong> (Already Auspicious!)<br />
                                If someone has an inauspicious 18 (e.g. &ldquo;ANITA&rdquo; = 1+5+1+4+1 = 12), changing to &ldquo;ANITTA&rdquo; (+4) shifts total to <strong>16</strong> (still challenging), but changing to &ldquo;ANEETA&rdquo; (+5-1 = +4) or &ldquo;AANITA&rdquo; (+1) moves it to <strong>13</strong> or <strong>14</strong> (Magnetic Flow).
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Highly Auspicious Target Compound Numbers Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Top Auspicious Compound Numbers to Target in Name Correction
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        When optimizing your name spelling, aim to land on one of these celebrated Chaldean compound frequencies:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-[#fff1f2] text-[#260917] font-semibold border-b border-[#fecdd3]">
                                <tr>
                                    <th className="p-3.5">Compound</th>
                                    <th className="p-3.5">Chaldean Title</th>
                                    <th className="p-3.5">Ruling Planet</th>
                                    <th className="p-3.5">Key Blessings &amp; Influence</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#fecdd3]/70">
                                {LUCKY_TARGET_COMPOUNDS.map((row) => (
                                    <tr key={row.compound} className="hover:bg-[#fff1f2]/60 transition-colors">
                                        <td className="p-3.5 font-bold text-[#be185d] text-base tabular-nums">
                                            {row.compound}
                                        </td>
                                        <td className="p-3.5 font-semibold text-[#260917]">
                                            {row.title}
                                        </td>
                                        <td className="p-3.5 text-[#6d283d]">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 text-[#6d283d]">
                                            {row.benefits}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 3: Challenging Numbers to Avoid */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Challenging Numbers That Warrant Spelling Correction
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        If your current name sums to any of the following compound numbers, ancient texts advise adjusting the spelling to dissolve obstacle currents:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="bg-[#fff1f2] border border-[#fda4af] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#881337] flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                Compound 12 (The Sacrificial Lamb)
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                Individuals frequently find themselves taken advantage of by colleagues, friends, or family. Anxious over-giving and self-doubt.
                            </p>
                        </div>

                        <div className="bg-[#fff1f2] border border-[#fda4af] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#881337] flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                Compound 16 (The Shattered Citadel)
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                Associated with abrupt downfalls from high positions, sudden speculative disasters, and relationship shocks. Strongly advised for correction.
                            </p>
                        </div>

                        <div className="bg-[#fff1f2] border border-[#fda4af] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#881337] flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                Compound 18 (Spiritual Deception)
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                Internal friction, family disputes, backstabbing from trusted allies, and recurring litigation or tax disputes.
                            </p>
                        </div>

                        <div className="bg-[#fff1f2] border border-[#fda4af] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#881337] flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                Compound 26 &amp; 28 (Partnership Traps)
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                Disastrous business partnerships, betrayal by commercial associates, and heavy unearned debts through misplaced trust.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 4: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-semibold text-[#be185d]">
                            Common Questions
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif mt-1">
                            Frequently Asked Questions on Name Correction
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqSchema.mainEntity.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white border border-[#fecdd3] rounded-2xl p-5 sm:p-6 shadow-xs hover:border-[#fb7185] transition-colors"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-[#260917] flex items-start gap-2.5">
                                    <HelpCircle className="w-5 h-5 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                    <span>{faq.name}</span>
                                </h3>
                                <p className="mt-2.5 text-xs sm:text-sm text-[#6d283d] leading-relaxed pl-7">
                                    {faq.acceptedAnswer.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Trust Seal */}
                <section className="bg-[#fff1f2] border border-[#fecdd3] rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <ShieldCheck className="w-10 h-10 text-[#be185d] shrink-0" strokeWidth={1.5} />
                    <div>
                        <h4 className="text-sm font-bold text-[#260917]">
                            Try the Live Spelling Correction Sandbox Now
                        </h4>
                        <p className="text-xs text-[#6d283d] mt-1">
                            Ready to see how adding or removing a letter changes your compound number?
                            {" "}
                            <Link
                                href="/lucky-name-numerology-calculator"
                                className="text-[#be185d] font-semibold underline underline-offset-2 hover:text-[#9f1239] cursor-pointer"
                            >
                                Open the Lucky Name Numerology Calculator
                            </Link>
                            .
                        </p>
                    </div>
                </section>
            </article>

            <RelatedToolsSection
                eyebrow="Related Numerology & Name Tools"
                title="Deepen Your Name Vibration Analysis"
                description="Explore more tools to evaluate your birth Mulank, classic FLAMES love predictions, and regional astrology charts."
                items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-name-numerology-calculator/numerology-name-correction")}
            />
        </main>
    );
}
