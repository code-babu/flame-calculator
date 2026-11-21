import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Compass, Star, ArrowRight, HelpCircle, Calculator, Award, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";

const pageTitle = "How to Find My Lucky Number in Astrology: 3 Easy Methods";
const pageDescription =
    "Discover how to find my lucky number using date of birth and astrology signs. Learn which numbers bring good fortune, career success, and financial luck.";
const pageUrl = "https://www.flamecalculator.in/lucky-number-calculator/how-to-find-lucky-number";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "how to find my lucky number",
        "what is my lucky number astrology",
        "how to know your lucky number",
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
    datePublished: "2026-10-24T00:00:00+00:00",
    dateModified: "2026-10-24T00:00:00+00:00",
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Astrological & Numerology Team",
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
            name: "How to find my lucky number in astrology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "To find your lucky number in astrology, you can use three proven methods: 1) Your Date of Birth (Mulank and Bhagyank reduction), 2) Your Zodiac Sun Sign's ruling planet vibration (e.g., Aries ruled by Mars gives lucky number 9), or 3) Numerological name frequency analysis.",
            },
        },
        {
            "@type": "Question",
            name: "What is my lucky number astrology for my zodiac sign?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Western and Vedic astrology, each zodiac sign has primary lucky numbers: Aries (9), Taurus (6), Gemini (5), Cancer (2), Leo (1), Virgo (5), Libra (6), Scorpio (9), Sagittarius (3), Capricorn (8), Aquarius (8, 4), and Pisces (3, 7).",
            },
        },
        {
            "@type": "Question",
            name: "How to know your lucky number for daily life and important decisions?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "For daily activities, vehicle registration, or signing contracts, prioritize dates that resonate with your Mulank or friendly numbers. For example, if your Mulank is 1, scheduling key events on the 1st, 10th, 19th, or 28th enhances success and cosmic alignment.",
            },
        },
        {
            "@type": "Question",
            name: "Are lucky numbers based on date of birth permanent?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Numbers derived from your birth date remain fixed for your entire lifetime because your celestial birth coordinates never change. Transits and planetary years activate different cycles, but your core root numbers stay constant.",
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
            name: "Lucky Number Calculator",
            item: "https://www.flamecalculator.in/lucky-number-calculator",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "How to Find Lucky Numbers",
            item: pageUrl,
        },
    ],
};

const ZODIAC_TABLE = [
    { sign: "Aries (Mesha)", dates: "Mar 21 – Apr 19", planet: "Mars (Mangal)", luckyNums: "9, 18, 27", element: "Fire", day: "Tuesday" },
    { sign: "Taurus (Vrishabha)", dates: "Apr 20 – May 20", planet: "Venus (Shukra)", luckyNums: "6, 15, 24", element: "Earth", day: "Friday" },
    { sign: "Gemini (Mithuna)", dates: "May 21 – Jun 20", planet: "Mercury (Budha)", luckyNums: "5, 14, 23", element: "Air", day: "Wednesday" },
    { sign: "Cancer (Karka)", dates: "Jun 21 – Jul 22", planet: "Moon (Chandra)", luckyNums: "2, 11, 20", element: "Water", day: "Monday" },
    { sign: "Leo (Simha)", dates: "Jul 23 – Aug 22", planet: "Sun (Surya)", luckyNums: "1, 10, 19, 28", element: "Fire", day: "Sunday" },
    { sign: "Virgo (Kanya)", dates: "Aug 23 – Sep 22", planet: "Mercury (Budha)", luckyNums: "5, 14, 23", element: "Earth", day: "Wednesday" },
    { sign: "Libra (Tula)", dates: "Sep 23 – Oct 22", planet: "Venus (Shukra)", luckyNums: "6, 15, 24", element: "Air", day: "Friday" },
    { sign: "Scorpio (Vrishchika)", dates: "Oct 23 – Nov 21", planet: "Mars / Ketu", luckyNums: "9, 18, 27", element: "Water", day: "Tuesday" },
    { sign: "Sagittarius (Dhanu)", dates: "Nov 22 – Dec 21", planet: "Jupiter (Guru)", luckyNums: "3, 12, 21, 30", element: "Fire", day: "Thursday" },
    { sign: "Capricorn (Makara)", dates: "Dec 22 – Jan 19", planet: "Saturn (Shani)", luckyNums: "8, 17, 26", element: "Earth", day: "Saturday" },
    { sign: "Aquarius (Kumbha)", dates: "Jan 20 – Feb 18", planet: "Saturn / Rahu", luckyNums: "4, 8, 13, 22", element: "Air", day: "Saturday" },
    { sign: "Pisces (Meena)", dates: "Feb 19 – Mar 20", planet: "Jupiter (Guru)", luckyNums: "3, 7, 12, 21", element: "Water", day: "Thursday" },
];

export default function HowToFindLuckyNumberPage() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-purple-500/20">
            {/* Schema Scripts */}
            <script
                id="article-schema-find-lucky"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-find-lucky"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-find-lucky"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Lucky Number Calculator", href: "/lucky-number-calculator" },
                        { label: "How to Find Lucky Numbers", href: "/lucky-number-calculator/how-to-find-lucky-number" },
                    ]}
                />
            </div>

            {/* Header / Hero */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-700 dark:text-purple-300 text-xs sm:text-sm font-semibold mb-4">
                    <Star className="w-4 h-4 text-purple-500" />
                    <span>Astrology &amp; Fortune Guide</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    How to Find My Lucky Number: 3 Proven Astrological Methods
                </h1>

                {/* Opening paragraph with primary, secondary, and semantic keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    If you are searching for <strong className="text-foreground">how to find my lucky number</strong>, understanding <strong className="text-foreground">what is my lucky number astrology</strong> resonance is the most reliable path. Learn <strong className="text-foreground">how to know your lucky number</strong> through date of birth mathematics, zodiac planetary rulers, and daily cosmic cycles.
                </p>
            </header>

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
                <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                            Instant Computation
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold">
                            Run Your Birth Date Through Our Lucky Number Calculator
                        </h2>
                        <p className="text-sm text-white/90 max-w-md">
                            Skip manual calculations. Our interactive tool reduces your birth day and full date to reveal your Mulank, Bhagyank, ruling planets, and auspicious colors instantly.
                        </p>
                    </div>

                    <Link
                        href="/lucky-number-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-bold text-sm shadow-md hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-purple-600" />
                        <span>Run Lucky Number Calculator</span>
                        <ArrowRight className="w-4 h-4 text-slate-700" />
                    </Link>
                </div>
            </div>

            {/* GEO / AI Overview Citable Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="bg-secondary/40 border border-border rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-2">
                        <Compass className="w-4 h-4" />
                        Quick Answer &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        To find your authentic lucky number in astrology, the most accurate method is calculating your Vedic <strong>Mulank (Root Birth Number)</strong> by adding the digits of your calendar day of birth until you obtain a single digit (1 to 9). The second method calculates your <strong>Bhagyank (Destiny Number)</strong> by adding your complete date, month, and four-digit year. The third method uses your <strong>Zodiac Sun Sign</strong> to determine the number associated with your sign&apos;s ruling celestial body (e.g., Leo ruled by the Sun aligns with 1; Taurus ruled by Venus aligns with 6).
                    </p>
                </div>
            </section>

            {/* Article Sections */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: The 3 Core Methods */}
                <section className="space-y-6">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        The 3 Reliable Ways to Find Your Lucky Numbers
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-base flex items-center justify-center">
                                1
                            </div>
                            <h3 className="text-base font-bold text-foreground">
                                Method 1: The Birth Date (Mulank)
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Most powerful for daily decisions, phone numbers, and personal habits. Sum the digits of your birth day (e.g., 23rd = 2 + 3 = 5). Ruled by Mercury.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-3">
                            <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold text-base flex items-center justify-center">
                                2
                            </div>
                            <h3 className="text-base font-bold text-foreground">
                                Method 2: Full Life Path (Bhagyank)
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Essential for long-term career choices, house purchases, and major investments. Sum every digit of Day + Month + Year to a single root digit.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-3">
                            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold text-base flex items-center justify-center">
                                3
                            </div>
                            <h3 className="text-base font-bold text-foreground">
                                Method 3: Zodiac Planetary Ruler
                            </h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Aligns your astrological solar archetype with celestial ruling digits (e.g., Cancer ruled by Moon = 2; Scorpio ruled by Mars = 9).
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 2: Zodiac Sun Signs Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Zodiac Signs, Planetary Rulers &amp; Lucky Numbers Reference Table
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        Find your astrological zodiac sign below to see its ruling planet, lucky numerical series, elemental harmony, and most favorable day of the week:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border">
                                <tr>
                                    <th className="p-3.5">Zodiac Sign</th>
                                    <th className="p-3.5">Calendar Dates</th>
                                    <th className="p-3.5">Ruling Planet</th>
                                    <th className="p-3.5">Lucky Numbers</th>
                                    <th className="p-3.5">Auspicious Day</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60 bg-card">
                                {ZODIAC_TABLE.map((row) => (
                                    <tr key={row.sign} className="hover:bg-secondary/20 transition-colors">
                                        <td className="p-3.5 font-bold text-foreground">
                                            {row.sign}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
                                            {row.dates}
                                        </td>
                                        <td className="p-3.5 text-purple-600 dark:text-purple-400 font-medium">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 font-bold text-amber-600 dark:text-amber-400">
                                            {row.luckyNums}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
                                            {row.day}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 3: How to Apply Lucky Numbers */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Practical Ways to Apply Your Lucky Numbers for Success
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        Knowing your lucky numbers is only the first step. Here is how modern practitioners apply these vibrations in daily life:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground">1. Vehicle &amp; Flat Numbers</h4>
                            <p className="text-xs text-muted-foreground">
                                Choose vehicle license plates and apartment numbers whose digits sum to your Mulank or Bhagyank to invite harmonious travel and peaceful dwelling.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground">2. Important Meetings &amp; Launch Dates</h4>
                            <p className="text-xs text-muted-foreground">
                                Schedule job interviews, business launches, or contract signings on calendar dates that match your primary lucky numbers (e.g., 5th, 14th, 23rd for 5).
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground">3. Bank Accounts &amp; PINs</h4>
                            <p className="text-xs text-muted-foreground">
                                Many entrepreneurs configure business phone numbers and bank account preferences with endings that resonate with their prosperity numbers.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5 shadow-sm">
                            <h4 className="font-bold text-sm text-foreground">4. Relationship &amp; Wedding Timing</h4>
                            <p className="text-xs text-muted-foreground">
                                Select engagement and wedding dates that are friendly to both partners&apos; Mulank numbers to foster long-term marital concord.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 4: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                            Knowledge Base
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif mt-1">
                            Frequently Asked Questions on Lucky Numbers in Astrology
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqSchema.mainEntity.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-card border border-border rounded-2xl p-5 sm:p-6 shadow-sm hover:border-purple-500/30 transition-colors"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-foreground flex items-start gap-2.5">
                                    <HelpCircle className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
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
                    <ShieldCheck className="w-10 h-10 text-purple-500 shrink-0" />
                    <div>
                        <h4 className="text-sm font-bold text-foreground">
                            Calculate Your Personal Lucky Numbers in Real Time
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                            Ready to see your exact Mulank, Bhagyank, and compatibility matrix?
                            {" "}
                            <Link
                                href="/lucky-number-calculator"
                                className="text-purple-600 dark:text-purple-400 font-semibold underline underline-offset-2 hover:text-purple-700"
                            >
                                Open the Lucky Number by Date of Birth Calculator
                            </Link>
                            .
                        </p>
                    </div>
                </section>
            </article>

            {/* Related Tools Suite */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
                <RelatedToolsSection
                    eyebrow="Related Astrological & Love Tools"
                    title="Explore More Compatibility Quizzes & Tools"
                    description="Complement your lucky numbers with our full range of 90s name games, percentage meters, and marriage horoscope tools."
                    items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-number-calculator/how-to-find-lucky-number")}
                />
            </div>
        </main>
    );
}
