import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, Compass, Phone, Calculator, CheckCircle2, Calendar } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";

const pageTitle = "Lucky Mobile Number by Date of Birth: Complete Match Guide";
const pageDescription =
    "Learn how to select a lucky mobile number by date of birth. Discover which phone number sum harmonizes with your Mulank and supports your personal goals.";
const pageUrl = "https://www.flamecalculator.in/mobile-number-numerology-calculator/lucky-mobile-number-by-date-of-birth";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "lucky mobile number by date of birth",
        "mobile number compatibility with dob",
        "how to choose lucky phone number",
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
        name: "FLAMES Calculator Astrological Team",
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
            name: "How do I choose a lucky mobile number by date of birth?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "To choose a lucky mobile number by date of birth, first find your Mulank (birth day reduced to a single digit 1–9). Then ensure your 10-digit mobile number's total sum reduces to a digit ruled by a friendly planet. For example, individuals with Mulank 1 (Sun) thrive with phone numbers totaling 1, 2, 3, 5, or 9.",
            },
        },
        {
            "@type": "Question",
            name: "What happens if my phone number conflicts with my birth date?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "When your phone number reduces to an enemy number of your birth Mulank (such as a 1 and 8 clash between Sun and Saturn), practitioners note frequent communication misunderstandings, missed opportunities, and subconscious stress when answering business calls.",
            },
        },
        {
            "@type": "Question",
            name: "Which phone totals are safe for almost every birth date?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Phone numbers reducing to 5 (Mercury) and 6 (Venus) are considered universally versatile and compatible with almost all birth dates, making them the safest choices for shared family SIM cards or commercial business lines.",
            },
        },
        {
            "@type": "Question",
            name: "Can I keep my existing phone number if the compatibility score is moderate?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. If your phone number sum is neutral to your Mulank, you do not need to discard your SIM. Maintaining positive communication boundaries, keeping the phone clean, and choosing lucky phone accessories in auspicious colors can balance the frequency.",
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
            name: "Mobile Number Numerology",
            item: "https://www.flamecalculator.in/mobile-number-numerology-calculator",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "Lucky Mobile Number by Date of Birth",
            item: pageUrl,
        },
    ],
};

const MULANK_PHONE_TABLE = [
    { mulank: 1, dates: "1st, 10th, 19th, 28th", planet: "Sun (Surya)", bestPhoneTotals: "1, 2, 3, 5, 9", avoidTotals: "6, 8", keyVibe: "Leadership, Ambition & Executive Authority" },
    { mulank: 2, dates: "2nd, 11th, 20th, 29th", planet: "Moon (Chandra)", bestPhoneTotals: "1, 2, 5, 7", avoidTotals: "4, 8, 9", keyVibe: "Diplomacy, Counseling, Artistic Collaboration" },
    { mulank: 3, dates: "3rd, 12th, 21st, 30th", planet: "Jupiter (Guru)", bestPhoneTotals: "1, 2, 3, 5, 7, 9", avoidTotals: "4, 8", keyVibe: "Advisory, Academic Growth & Wealth Expansion" },
    { mulank: 4, dates: "4th, 13th, 22nd, 31st", planet: "Rahu", bestPhoneTotals: "1, 5, 6, 7", avoidTotals: "4, 8", keyVibe: "Digital Tech, Breakthrough Strategy, Innovation" },
    { mulank: 5, dates: "5th, 14th, 23rd", planet: "Mercury (Budha)", bestPhoneTotals: "1, 2, 3, 5, 6", avoidTotals: "4", keyVibe: "Rapid Sales, Commercial Trade, Versatile Marketing" },
    { mulank: 6, dates: "6th, 15th, 24th", planet: "Venus (Shukra)", bestPhoneTotals: "1, 5, 6, 7, 8", avoidTotals: "9", keyVibe: "Luxury, Hospitality, Charm & Client Retention" },
    { mulank: 7, dates: "7th, 16th, 25th", planet: "Ketu", bestPhoneTotals: "1, 2, 4, 5, 7", avoidTotals: "9", keyVibe: "Research, Depth, Intuition & Independent Analysis" },
    { mulank: 8, dates: "8th, 17th, 26th", planet: "Saturn (Shani)", bestPhoneTotals: "3, 5, 6, 7", avoidTotals: "1, 2, 8, 9", keyVibe: "Discipline, Endurance & High Organizational Work" },
    { mulank: 9, dates: "9th, 18th, 27th", planet: "Mars (Mangal)", bestPhoneTotals: "1, 2, 3, 5", avoidTotals: "4, 8, 9", keyVibe: "Courage, Protective Speed & Emergency Decisiveness" },
];

export default function LuckyMobileNumberByDobPage() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-emerald-500/20">
            {/* Schema Scripts */}
            <script
                id="article-schema-dob-phone"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-dob-phone"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-dob-phone"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Mobile Number Numerology", href: "/mobile-number-numerology-calculator" },
                        { label: "Lucky Mobile Number by DOB", href: "/mobile-number-numerology-calculator/lucky-mobile-number-by-date-of-birth" },
                    ]}
                />
            </div>

            {/* Header / Hero */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-semibold mb-4">
                    <Calendar className="w-4 h-4 text-emerald-500" />
                    <span>Birthdate &amp; Phone Line Compatibility Guide</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    Lucky Mobile Number by Date of Birth: Complete Compatibility Guide
                </h1>

                {/* Opening paragraph with primary and secondary keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Selecting a <strong className="text-foreground">lucky mobile number by date of birth</strong> ensures that every phone call and digital transaction resonates with your cosmic blueprint. Learn how to verify <strong className="text-foreground">mobile number compatibility with dob</strong> and discover <strong className="text-foreground">how to choose lucky phone number</strong> combinations for career and personal peace.
                </p>
            </header>

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
                <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                            Instant Phone Checker
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold">
                            Check Your Phone Number Compatibility Now
                        </h2>
                        <p className="text-sm text-white/90 max-w-md">
                            Enter your phone number and birth day to see if your SIM frequency harmonizes with your ruling planet and career goals.
                        </p>
                    </div>

                    <Link
                        href="/mobile-number-numerology-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-bold text-sm shadow-md hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-emerald-600" />
                        <span>Open Phone Calculator</span>
                        <ArrowRight className="w-4 h-4 text-slate-700" />
                    </Link>
                </div>
            </div>

            {/* GEO / AI Overview Citable Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="bg-secondary/40 border border-border rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                        <Compass className="w-4 h-4" />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        To match a lucky mobile number with your date of birth, first identify your Vedic Mulank (the day of the month you were born reduced to a single digit 1 to 9). Your telephone number is then summed across all 10 digits and reduced to its root total. A harmonious match occurs when your phone number&apos;s root planet shares astrological friendship with your Mulank&apos;s planetary ruler. For example, individuals with Mulank 1 (Sun) thrive with phone numbers totaling 1, 2, 3, 5, or 9, while numbers totaling 8 (Saturn) or 6 (Venus) can produce energetic friction or delayed communication.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: The 1 to 9 Mulank-to-Phone Compatibility Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Master Birth Date to Phone Number Compatibility Table (1 to 9)
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        Find your calendar birth day below to see which phone number root totals produce harmonious fortunes, and which totals should be avoided:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border">
                                <tr>
                                    <th className="p-3.5">Mulank</th>
                                    <th className="p-3.5">Calendar Dates</th>
                                    <th className="p-3.5">Ruling Planet</th>
                                    <th className="p-3.5">Best Phone Totals</th>
                                    <th className="p-3.5">Totals to Avoid</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60 bg-card">
                                {MULANK_PHONE_TABLE.map((row) => (
                                    <tr key={row.mulank} className="hover:bg-secondary/20 transition-colors">
                                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400 text-base">
                                            {row.mulank}
                                        </td>
                                        <td className="p-3.5 font-medium text-foreground">
                                            {row.dates}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 font-bold text-emerald-700 dark:text-emerald-300">
                                            {row.bestPhoneTotals}
                                        </td>
                                        <td className="p-3.5 text-rose-600 dark:text-rose-400 font-medium">
                                            {row.avoidTotals}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 2: How to Choose a New SIM Number */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        3 Rules for Selecting an Auspicious New Mobile SIM
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                Rule 1: Prioritize 5 or 6 Totals
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Versatile Commercial Energy
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                When in doubt, select numbers totaling 5 (Mercury) or 6 (Venus). These two vibrations carry minimal astrological hostility across all nine birth digits and naturally support commerce, luxury, and networking.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                Rule 2: Inspect Ending Digits
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Auspicious Concluding Pairs
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                The concluding 2 to 4 digits leave the strongest lingering acoustic impression. Opt for concluding pairs like 15, 24, 33, 55, 66, or 99 rather than ending in 00 or 48.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                                Rule 3: Balance Missing Numbers
                            </span>
                            <h3 className="text-base font-bold text-foreground">
                                Harmonize Your Numerology Grid
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                If your birth date lacks numbers like 3 or 5, selecting a phone number that contains multiple 3s or 5s replenishes that planetary vibration in your daily communications.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 3: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                            Common Questions
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif mt-1">
                            Frequently Asked Questions on Mobile Number Matching
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqSchema.mainEntity.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-card border border-border rounded-2xl p-5 sm:p-6 shadow-sm hover:border-emerald-500/30 transition-colors"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-foreground flex items-start gap-2.5">
                                    <HelpCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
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
                    <ShieldCheck className="w-10 h-10 text-emerald-500 shrink-0" />
                    <div>
                        <h4 className="text-sm font-bold text-foreground">
                            Test Your Mobile Number Compatibility Online
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                            Ready to check your exact phone root digit and commercial rating?
                            {" "}
                            <Link
                                href="/mobile-number-numerology-calculator"
                                className="text-emerald-600 dark:text-emerald-400 font-semibold underline underline-offset-2 hover:text-emerald-700"
                            >
                                Open the Mobile Number Numerology Calculator
                            </Link>
                            .
                        </p>
                    </div>
                </section>
            </article>

            {/* Related Tools Suite */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
                <RelatedToolsSection
                    eyebrow="Related Numerology Tools & Guides"
                    title="Deepen Your Astrological Analysis"
                    description="Explore more tools to evaluate your birth Mulank, name spelling vibrations, and marriage compatibility charts."
                    items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/mobile-number-numerology-calculator/lucky-mobile-number-by-date-of-birth")}
                />
            </div>
        </main>
    );
}
