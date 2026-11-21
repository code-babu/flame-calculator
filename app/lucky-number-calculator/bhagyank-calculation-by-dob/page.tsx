import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Moon, Sun, ArrowRight, HelpCircle, Compass, Calculator, Briefcase, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";

const pageTitle = "Bhagyank Calculation: Find Your Life Path Destiny Number";
const pageDescription =
    "Master Bhagyank calculation using your complete date of birth. Learn step-by-step how to find your destiny number, career path, and favorable life timings.";
const pageUrl = "https://www.flamecalculator.in/lucky-number-calculator/bhagyank-calculation-by-dob";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "bhagyank calculation",
        "how to calculate bhagyank",
        "destiny number calculation by date of birth",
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
            name: "What is Bhagyank calculation in Vedic numerology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Bhagyank calculation (also known as Destiny Number or Life Path Number calculation) is the process of adding all the digits of your complete date of birth—including the birth day, birth month, and four-digit birth year—and reducing the sum down to a single digit between 1 and 9.",
            },
        },
        {
            "@type": "Question",
            name: "How to calculate bhagyank step-by-step with an example?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "To calculate Bhagyank, write down your full birth date: for example, 15 August 1995 (15-08-1995). Sum each digit individually: 1 + 5 + 0 + 8 + 1 + 9 + 9 + 5 = 38. Then reduce the resulting number: 3 + 8 = 11, and 1 + 1 = 2. The Bhagyank is 2, ruled by the Moon.",
            },
        },
        {
            "@type": "Question",
            name: "At what age does Bhagyank become active?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Vedic Ank Jyotish, your Mulank (birth number) governs your youth and early adulthood (ages 1 to 30–35). As you mature past age 30, your Bhagyank gradually assumes dominant control over your career direction, life milestones, and karmic destiny.",
            },
        },
        {
            "@type": "Question",
            name: "What if my Bhagyank and Mulank are incompatible?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "If your Mulank and Bhagyank are ruled by conflicting planets (such as Sun vs Saturn, or 1 and 8), you may experience internal conflict between what you feel like doing and what your life path demands. Numerologists often balance this by tuning your Name Number (Namaank) to an auspicious friendly vibration.",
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
            name: "Bhagyank Calculation",
            item: pageUrl,
        },
    ],
};

const BHAGYANK_CAREER_TABLE = [
    { num: 1, planet: "Sun (Surya)", career: "CEO, Entrepreneur, Politician, Civil Services (IAS/IPS), Founder", lesson: "Balancing authority with humility and listening to trusted advisors." },
    { num: 2, planet: "Moon (Chandra)", career: "Psychologist, Diplomat, Writer, Healthcare, Creative Arts, Counselor", lesson: "Overcoming self-doubt and emotional hypersensitivity in decision-making." },
    { num: 3, planet: "Jupiter (Guru)", career: "Professor, Judge, Spiritual Mentor, Publisher, Legal Advisor, Speaker", lesson: "Channeling diverse knowledge into focused, structured execution." },
    { num: 4, planet: "Rahu", career: "Software Engineer, Architect, Data Scientist, Tech Founder, Pilot", lesson: "Avoiding abrupt shortcuts and building stable, sustainable systems." },
    { num: 5, planet: "Mercury (Budha)", career: "Stock Broker, Marketing Director, Journalist, Public Relations, Sales", lesson: "Cultivating patience and finishing projects before chasing the next trend." },
    { num: 6, planet: "Venus (Shukra)", career: "Fashion Designer, Luxury Brand Manager, Interior Decorator, Film & Media", lesson: "Setting healthy financial boundaries and avoiding excessive indulgence." },
    { num: 7, planet: "Ketu", career: "Research Scientist, Astrologer, Philosopher, Forensic Analyst, Mystic", lesson: "Connecting with the practical world without isolating into solitude." },
    { num: 8, planet: "Saturn (Shani)", career: "Corporate Executive, Banker, Heavy Industries, Real Estate, Mining, Law", lesson: "Embracing early struggle as master training for enduring leadership." },
    { num: 9, planet: "Mars (Mangal)", career: "Defense Officer, Surgeon, Athlete, Social Activist, Construction Head", lesson: "Controlling fiery impulsiveness and directing passion into humanitarian causes." },
];

export default function BhagyankCalculationPage() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased selection:bg-rose-500/20">
            {/* Schema Scripts */}
            <script
                id="article-schema-bhagyank"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-bhagyank"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-bhagyank"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Lucky Number Calculator", href: "/lucky-number-calculator" },
                        { label: "Bhagyank Calculation", href: "/lucky-number-calculator/bhagyank-calculation-by-dob" },
                    ]}
                />
            </div>

            {/* Header / Hero */}
            <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6 text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-300 text-xs sm:text-sm font-semibold mb-4">
                    <Moon className="w-4 h-4 text-rose-500" />
                    <span>Destiny &amp; Life Path Numerology</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground font-serif">
                    Bhagyank Calculation: How to Find Your Destiny Number by Date of Birth
                </h1>

                {/* Opening paragraph with primary and secondary keywords */}
                <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Master precise <strong className="text-foreground">bhagyank calculation</strong> to uncover your true life purpose and vocational blueprint. Learn step-by-step <strong className="text-foreground">how to calculate bhagyank</strong> using our worked examples, and understand how <strong className="text-foreground">destiny number calculation by date of birth</strong> dictates your adult success.
                </p>
            </header>

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
                <div className="bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                            Free Automated Calculation
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold">
                            Find Your Bhagyank Using Our Free Calculator
                        </h2>
                        <p className="text-sm text-white/90 max-w-md">
                            Eliminate manual math errors. Select your exact day, month, and year of birth to reveal your Bhagyank, Mulank, and planetary alignments instantly.
                        </p>
                    </div>

                    <Link
                        href="/lucky-number-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-bold text-sm shadow-md hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-rose-600" />
                        <span>Launch Calculator</span>
                        <ArrowRight className="w-4 h-4 text-slate-700" />
                    </Link>
                </div>
            </div>

            {/* GEO / AI Overview Citable Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="bg-secondary/40 border border-border rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-2">
                        <Compass className="w-4 h-4" />
                        Quick Definition &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                        Bhagyank (often called Destiny Number, Fate Number, or Life Path Number in Western numerology) is calculated by adding every single digit of an individual&apos;s complete date of birth (Day + Month + Year) and continuously reducing the sum until a single root digit from 1 to 9 is achieved. While your Mulank governs your inherent nature in youth, Bhagyank activates with full force after age 30 to 35, dictating your overarching life mission, professional peaks, karmic debts, and legacy.
                    </p>
                </div>
            </section>

            {/* Article Sections */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: Step-by-Step Worked Examples */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Step-by-Step Bhagyank Calculation with Worked Examples
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        Follow this simple 3-stage mathematical procedure to compute the Bhagyank for any calendar date:
                    </p>

                    <div className="space-y-4">
                        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                                Worked Example 1: Full Standard Birthdate
                            </span>
                            <h3 className="text-lg font-bold text-foreground">
                                Date of Birth: 15 August 1995 (15-08-1995)
                            </h3>
                            <div className="space-y-2 text-xs sm:text-sm font-mono text-muted-foreground bg-secondary/40 rounded-xl p-4">
                                <p><strong>Step 1 (Sum all digits):</strong> 1 + 5 + 0 + 8 + 1 + 9 + 9 + 5 = 38</p>
                                <p><strong>Step 2 (Reduce first sum):</strong> 3 + 8 = 11</p>
                                <p><strong>Step 3 (Reduce to single digit):</strong> 1 + 1 = <strong>2</strong></p>
                                <p className="text-foreground font-sans font-semibold pt-1">
                                    Result: Bhagyank is <strong>2</strong> (Ruled by Moon &bull; Chandra).
                                </p>
                            </div>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                                Worked Example 2: Landmark Historic Date
                            </span>
                            <h3 className="text-lg font-bold text-foreground">
                                Date of Birth: 15 August 1947 (15-08-1947)
                            </h3>
                            <div className="space-y-2 text-xs sm:text-sm font-mono text-muted-foreground bg-secondary/40 rounded-xl p-4">
                                <p><strong>Step 1 (Sum all digits):</strong> 1 + 5 + 0 + 8 + 1 + 9 + 4 + 7 = 35</p>
                                <p><strong>Step 2 (Reduce sum):</strong> 3 + 5 = <strong>8</strong></p>
                                <p className="text-foreground font-sans font-semibold pt-1">
                                    Result: Bhagyank is <strong>8</strong> (Ruled by Saturn &bull; Shani).
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Bhagyank vs Mulank Role Transition */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        The Age 30 Shift: Why Bhagyank Takes Command
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        In classical Indian Ank Shastra, your life is divided into two major astrological epochs:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-sm">
                                <Sun className="w-4 h-4" />
                                <span>Ages 0 to 30: The Mulank Phase</span>
                            </div>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                                During childhood, schooling, and early romantic pursuits, you operate predominantly through your Mulank (birth number). Your temperament, impulses, and day-to-day reactions are steered by the planet ruling the day you were born.
                            </p>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2">
                            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-sm">
                                <Moon className="w-4 h-4" />
                                <span>Ages 30+: The Bhagyank Phase</span>
                            </div>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                                As you take on corporate responsibilities, marriage, parenthood, and major financial commitments, your Bhagyank takes the driver&apos;s seat. The universe aligns circumstances to fulfill your overarching destiny.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 3: Bhagyank Numbers 1 to 9 Career Matrix */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif">
                        Bhagyank Career &amp; Karmic Path Matrix (Numbers 1 to 9)
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        Review the table below to see which professional sectors and karmic lessons align with your destiny number:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border">
                                <tr>
                                    <th className="p-3.5">Bhagyank</th>
                                    <th className="p-3.5">Ruling Planet</th>
                                    <th className="p-3.5">Optimal Careers &amp; Industries</th>
                                    <th className="p-3.5">Key Karmic Lesson</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/60 bg-card">
                                {BHAGYANK_CAREER_TABLE.map((row) => (
                                    <tr key={row.num} className="hover:bg-secondary/20 transition-colors">
                                        <td className="p-3.5 font-bold text-rose-600 dark:text-rose-400 text-base">
                                            {row.num}
                                        </td>
                                        <td className="p-3.5 font-semibold text-foreground">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
                                            {row.career}
                                        </td>
                                        <td className="p-3.5 text-muted-foreground">
                                            {row.lesson}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 4: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                            FAQ Guide
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-serif mt-1">
                            Frequently Asked Questions on Bhagyank
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqSchema.mainEntity.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-card border border-border rounded-2xl p-5 sm:p-6 shadow-sm hover:border-rose-500/30 transition-colors"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-foreground flex items-start gap-2.5">
                                    <HelpCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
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
                    <ShieldCheck className="w-10 h-10 text-rose-500 shrink-0" />
                    <div>
                        <h4 className="text-sm font-bold text-foreground">
                            Calculate Your Complete Destiny Profile Today
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                            Discover your Mulank, Bhagyank, auspicious colors, and compatible partner numbers simultaneously on our
                            {" "}
                            <Link
                                href="/lucky-number-calculator"
                                className="text-rose-600 dark:text-rose-400 font-semibold underline underline-offset-2 hover:text-rose-700"
                            >
                                Lucky Number by Date of Birth Calculator
                            </Link>
                            .
                        </p>
                    </div>
                </section>
            </article>

            {/* Related Tools Suite */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
                <RelatedToolsSection
                    eyebrow="Related Destiny & Compatibility Tools"
                    title="Deepen Your Cosmic Analysis"
                    description="Compare your life path with our complete collection of relationship compatibility tests, percentage meters, and horoscope tools."
                    items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-number-calculator/bhagyank-calculation-by-dob")}
                />
            </div>
        </main>
    );
}
