import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, Calendar, User, Sparkles, CheckCircle2, Compass } from "lucide-react";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "Gun Milan: 36 Guna Matching for Marriage";
const pageDescription =
    "Explore the Vedic Ashtakoota 36 Guna matching system in Kundli matchmaking. Learn scoring thresholds, the 8 Gunas, Nadi Dosha, and how online astrology compares with name compatibility.";
const pageUrl = "https://www.flamecalculator.in/gun-milan";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "gun milan",
        "love flames by astrology",
        "jayshree online marriage and friendship",
        "gun milan for marriage",
        "ashtakoota system",
        "36 gunas matching",
        "kundli matching astrology",
        "horoscope compatibility",
        "nadi dosha meaning",
        "flames calculator true",
    ],
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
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
    datePublished: "2026-08-04T00:00:00+00:00",
    dateModified: new Date().toISOString(),
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Astrological Research Team",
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
            name: "Gun Milan Guide",
            item: pageUrl,
        },
    ],
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "What is a good Gun Milan score out of 36?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A score of 18 points or above (out of 36) is considered the minimum acceptable threshold for marriage compatibility in Vedic astrology. Scores between 25 and 32 are considered very good, while 33+ is rare and exceptional.",
            },
        },
        {
            "@type": "Question",
            name: "What are the 8 Gunas in the Ashtakoota system?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The 8 Gunas are Varna (1 pt), Vashya (2 pts), Tara (3 pts), Yoni (4 pts), Graha Maitri (5 pts), Gana (6 pts), Bhakoot (7 pts), and Nadi (8 pts), totaling 36 points.",
            },
        },
        {
            "@type": "Question",
            name: "How does Gun Milan differ from the FLAMES calculator?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Gun Milan is an ancient Vedic astrological calculation based on lunar birth charts (Kundli) and planetary positions, whereas FLAMES is a playful recreational letter-cancellation game.",
            },
        },
    ],
};

const GUNAS = [
    { name: "Varna", points: 1, focus: "Ego, spiritual compatibility & work capacity" },
    { name: "Vashya", points: 2, focus: "Mutual dominance, control & magnetic attraction" },
    { name: "Tara", points: 3, focus: "Health, destiny & longevity of partnership" },
    { name: "Yoni", points: 4, focus: "Physical intimacy, sexual compatibility & instincts" },
    { name: "Graha Maitri", points: 5, focus: "Mental harmony, intellectual sync & friendship" },
    { name: "Gana", points: 6, focus: "Behavioral temperament (Deva, Manushya, Rakshasa)" },
    { name: "Bhakoot", points: 7, focus: "Emotional love, family welfare & financial prosperity" },
    { name: "Nadi", points: 8, focus: "Genetic health, physiological sync & progeny" },
];

export default function GunMilanPage() {
    return (
        <main className="min-h-screen bg-slate-50/50 text-slate-800">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            {/* Header Hero */}
            <header className="border-b border-pink-100/60 bg-gradient-to-b from-purple-50/70 via-white to-transparent px-5 pb-14 pt-32 sm:pt-36">
                <div className="mx-auto max-w-4xl">
                    <nav className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1 text-pink-600 transition hover:text-pink-700"
                        >
                            <ArrowLeft size={16} /> Home
                        </Link>
                        <span>/</span>
                        <span className="text-slate-700">Gun Milan</span>
                    </nav>

                    <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-purple-700 shadow-2xs">
                        <Compass size={14} /> Vedic Astrology Guide
                    </div>

                    <h1 className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        {pageTitle}
                    </h1>

                    <p className="mt-5 font-inter text-lg leading-relaxed text-slate-600">
                        {pageDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200/60 pt-4 font-inter text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                            <User size={14} className="text-purple-500" /> Vedic Editorial Team
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-purple-500" /> Updated August 2026
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={14} className="text-purple-500" /> 7 min read
                        </span>
                    </div>
                </div>
            </header>

            {/* Main Article Content */}
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6">
                <article className="space-y-10 font-inter text-base leading-relaxed text-slate-700 sm:text-lg">
                    {/* Key Takeaways */}
                    <div className="rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50/80 via-white to-pink-50/50 p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-lg font-bold text-slate-900">
                            <Sparkles className="text-purple-600" size={20} />
                            Key Takeaways
                        </div>
                        <ul className="mt-4 space-y-2.5 font-inter text-sm sm:text-base text-slate-700">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-purple-600" />
                                <span><strong>Gun Milan</strong> evaluates 8 distinct astrological categories (Ashtakoota) based on the Moon&apos;s placement in birth charts.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-purple-600" />
                                <span>A minimum threshold of <strong>18 out of 36 points</strong> is recommended for marriage approval in traditional Vedic astrology.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-purple-600" />
                                <span>For lighthearted, instant name-based romance testing, you can use the modern <Link href="/" className="font-semibold text-pink-600 underline underline-offset-4">FLAMES Calculator</Link>.</span>
                            </li>
                        </ul>
                    </div>

                    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
                        <Image
                            src="/media/gun-milan/gun-milan-1.webp"
                            alt="Astrological chart calculation for Gun Milan horoscope matching"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Understanding Gun Milan in Vedic Astrology
                        </h2>
                        <p>
                            In traditional Indian culture, marriage is viewed not merely as a union of two individuals, but as the coming together of two families, karmic paths, and emotional destinies. <strong>Gun Milan</strong> (also known as <em>Kundli Milan</em> or <em>Horoscope Matching</em>) is the Vedic astrological process of assessing compatibility between prospective partners using their birth charts.
                        </p>
                        <p>
                            The core premise rests on the position of the Moon (<em>Chandra</em>) at the exact moment of birth. Because the Moon governs the subconscious mind, emotional temperaments, and psychological inclinations, comparing the couple&apos;s lunar constellations (<em>Nakshatras</em>) provides deep insight into how they will interact over decades of married life.
                        </p>
                    </section>

                    {/* Section 2: The 8 Gunas Table */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            The Ashtakoota System: 8 Pillars of Compatibility
                        </h2>
                        <p>
                            The Sanskrit term <em>Ashta</em> means &ldquo;eight&rdquo; and <em>Koota</em> means &ldquo;category&rdquo;. Each Koota is assigned a weighted score from 1 to 8, summing to a maximum possible score of <strong>36 Gunas</strong>:
                        </p>

                        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
                            <table className="w-full border-collapse text-left font-inter text-sm">
                                <thead>
                                    <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-900">
                                        <th className="p-3.5">Koota (Guna)</th>
                                        <th className="p-3.5">Maximum Points</th>
                                        <th className="p-3.5">Compatibility Dimension</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-slate-700">
                                    {GUNAS.map((g) => (
                                        <tr key={g.name} className="hover:bg-slate-50/50">
                                            <td className="p-3.5 font-semibold text-slate-900">{g.name}</td>
                                            <td className="p-3.5 font-mono font-bold text-purple-700">{g.points} pts</td>
                                            <td className="p-3.5 text-slate-600">{g.focus}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Section 3: Scoring Interpretation */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            How to Interpret Gun Milan Scores
                        </h2>
                        <p>
                            Astrologers interpret total Guna scores according to four traditional tiers:
                        </p>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
                                <h3 className="font-poppins text-lg font-bold text-rose-700">Less than 18 Points &mdash; Inauspicious</h3>
                                <p className="mt-1.5 font-inter text-sm text-slate-600">
                                    High probability of frequent disagreements, emotional disconnect, or physiological incompatibility. Marriage is generally not recommended under traditional rules.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
                                <h3 className="font-poppins text-lg font-bold text-amber-700">18 to 24 Points &mdash; Average Match</h3>
                                <p className="mt-1.5 font-inter text-sm text-slate-600">
                                    Acceptable for marital alliance. Success depends on mutual patience, compromise, and constructive communication.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
                                <h3 className="font-poppins text-lg font-bold text-blue-700">25 to 32 Points &mdash; Very Good Match</h3>
                                <p className="mt-1.5 font-inter text-sm text-slate-600">
                                    Strong natural harmony, financial alignment, and mutual respect. Highly favorable for enduring happiness.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
                                <h3 className="font-poppins text-lg font-bold text-emerald-700">33 to 36 Points &mdash; Excellent &amp; Rare</h3>
                                <p className="mt-1.5 font-inter text-sm text-slate-600">
                                    An extraordinary match representing near-flawless karmic alignment and effortless companionship.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 4: Modern Perspective & FLAMES comparison */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Modern Astrology vs. Playful Name Compatibility
                        </h2>
                        <p>
                            While Kundli matching remains an important cultural tradition for millions of families globally, modern relationship psychologists emphasize that love, emotional maturity, mutual trust, and shared values are the true foundation of long-term partnership.
                        </p>
                        <p>
                            If you want a fun, lighthearted way to explore compatibility with your partner or crush without needing birth times and star charts, try our free online <Link href="/" className="font-semibold text-pink-600 underline underline-offset-4">FLAMES Calculator</Link> for instant results!
                        </p>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
