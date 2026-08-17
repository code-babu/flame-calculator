import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, Calendar, User, Sparkles, CheckCircle2, HeartHandshake } from "lucide-react";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "Name Matching for Marriage: Numerology, Compatibility & Traditions";
const pageDescription =
    "Discover how name matching for marriage uses Chaldean and Pythagorean numerology to analyze compatibility, communication harmony, and long-term marital alignment.";
const pageUrl = "https://www.flamecalculator.in/name-matching-for-marriage";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "name matching for marriage",
        "marriage compatibility by name",
        "numerology for couples",
        "name compatibility calculator",
        "destiny number compatibility",
        "pythagorean name matching",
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
        name: "FLAMES Calculator Relationship Research",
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
            name: "Name Matching for Marriage",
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
            name: "How does name matching for marriage work?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Name matching translates each letter of both partners' full names into numerical vibrations using numerology systems (Pythagorean or Chaldean), summing the numbers into single-digit Destiny Numbers to evaluate energetic compatibility.",
            },
        },
        {
            "@type": "Question",
            name: "Does changing a surname after marriage alter numerology compatibility?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In numerology, the birth name represents your innate life blueprint, while a married name alters your outer social expression and minor harmonic resonance.",
            },
        },
        {
            "@type": "Question",
            name: "What is the fastest way to test name compatibility online?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "You can use our free FLAMES Calculator for instant name compatibility results with full mathematical trace visualization.",
            },
        },
    ],
};

export default function NameMatchingForMarriagePage() {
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
            <header className="border-b border-pink-100/60 bg-gradient-to-b from-rose-50/70 via-white to-transparent px-5 pb-14 pt-32 sm:pt-36">
                <div className="mx-auto max-w-4xl">
                    <nav className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1 text-pink-600 transition hover:text-pink-700"
                        >
                            <ArrowLeft size={16} /> Home
                        </Link>
                        <span>/</span>
                        <span className="text-slate-700">Name Matching</span>
                    </nav>

                    <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-pink-600 shadow-2xs">
                        <HeartHandshake size={14} /> Marriage &amp; Numerology
                    </div>

                    <h1 className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        {pageTitle}
                    </h1>

                    <p className="mt-5 font-inter text-lg leading-relaxed text-slate-600">
                        {pageDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200/60 pt-4 font-inter text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                            <User size={14} className="text-pink-500" /> Numerology Research Team
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-pink-500" /> Updated August 2026
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={14} className="text-pink-500" /> 6 min read
                        </span>
                    </div>
                </div>
            </header>

            {/* Article Content */}
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6">
                <article className="space-y-10 font-inter text-base leading-relaxed text-slate-700 sm:text-lg">
                    {/* Key Takeaways */}
                    <div className="rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-50/80 via-white to-rose-50/50 p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-lg font-bold text-slate-900">
                            <Sparkles className="text-pink-600" size={20} />
                            Key Takeaways
                        </div>
                        <ul className="mt-4 space-y-2.5 font-inter text-sm sm:text-base text-slate-700">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-pink-600" />
                                <span><strong>Name Matching</strong> assigns numerical vibrational frequencies to the alphabet to determine relational harmony.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-pink-600" />
                                <span>The method can reveal natural communication alignments, shared life ambitions, and potential conflict zones.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-pink-600" />
                                <span>Try our free <Link href="/#calculator" className="font-semibold text-pink-600 underline underline-offset-4">FLAMES Calculator</Link> to check your relationship destiny instantly.</span>
                            </li>
                        </ul>
                    </div>

                    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
                        <Image
                            src="/media/name-matching/name-matching-1.webp"
                            alt="Couples exploring name matching numerology for marriage"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            The Science and Philosophy of Name Compatibility
                        </h2>
                        <p>
                            Names carry unique emotional resonance, acoustic frequencies, and personal identity. Across civilizations&mdash;from ancient Greek Pythagorean schools to Indian Vedic traditions&mdash;names have been studied as energetic blueprints that influence how two individuals connect on an intellectual, spiritual, and emotional plane.
                        </p>
                        <p>
                            In marriage matchmaking, name analysis offers couples a fun, structured way to reflect on their communicative styles, mutual expectations, and compatibility dynamics before taking lifelong vows.
                        </p>
                    </section>

                    {/* Section 2 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            The Pythagorean Numerology System for Couples
                        </h2>
                        <p>
                            Under the standard Pythagorean method, every letter in the Latin alphabet is mapped to a single-digit integer from 1 to 9:
                        </p>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                            <div className="grid grid-cols-3 gap-3 text-center sm:grid-cols-9">
                                {[
                                    { num: 1, letters: "A, J, S" },
                                    { num: 2, letters: "B, K, T" },
                                    { num: 3, letters: "C, L, U" },
                                    { num: 4, letters: "D, M, V" },
                                    { num: 5, letters: "E, N, W" },
                                    { num: 6, letters: "F, O, X" },
                                    { num: 7, letters: "G, P, Y" },
                                    { num: 8, letters: "H, Q, Z" },
                                    { num: 9, letters: "I, R" },
                                ].map((item) => (
                                    <div key={item.num} className="rounded-xl bg-slate-50 p-2.5">
                                        <span className="block font-poppins text-lg font-bold text-pink-600">
                                            {item.num}
                                        </span>
                                        <span className="block font-mono text-xs text-slate-600">
                                            {item.letters}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <p>
                            By adding the numerical values of all letters in your first and last name and reducing the sum to a single digit (e.g. 38 &rarr; 3 + 8 = 11 &rarr; 1 + 1 = 2), you determine your <strong>Destiny Expression Number</strong>. Comparing this number with your partner&apos;s number reveals whether your relationship dynamic is complementary (e.g., 2 and 6), adventurous (e.g., 3 and 5), or intensely driven (e.g., 1 and 8).
                        </p>
                    </section>

                    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
                        <Image
                            src="/media/name-matching/name-matching-2.webp"
                            alt="Name analysis calculations for marriage compatibility"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 3 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Online Calculators vs. Deep Relationship Compatibility
                        </h2>
                        <p>
                            While name matching tools provide an engaging conversation starter, successful marriages are built on everyday choices: active listening, mutual respect, shared financial values, and empathetic communication during life&apos;s trials.
                        </p>
                        <p>
                            Use these tools as an enjoyable way to bond with your partner. If you want to check your name compatibility right now without any manual math, try our interactive <Link href="/#calculator" className="font-semibold text-pink-600 underline underline-offset-4">FLAMES Calculator</Link> for free!
                        </p>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
