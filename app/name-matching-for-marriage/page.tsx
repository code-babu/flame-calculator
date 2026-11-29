import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar, User, Sparkles, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { AdSenseDisplay } from "@/components/ads";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "Name Matching for Marriage: Check Love Compatibility by Name";
const pageDescription =
    "Check free name matching for marriage compatibility! Compare partners by name, calculate 36 Guna Ashtakoota harmony, and test your marriage destiny instantly.";
const pageUrl = "https://www.flamecalculator.in/name-matching-for-marriage";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "name matching for marriage",
        "marriage compatibility by name",
        "flames marriage calculator",
        "flames name matching",
        "kundali name matching",
        "name compatibility calculator",
        "marriage destiny number",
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
        alternateLocale: ["en_IN", "en_GB"],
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
    dateModified: "2026-09-04T00:00:00+00:00",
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
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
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

            <PageHero
                breadcrumbs={[{ label: "Name Matching for Marriage" }]}
                eyebrow="Numerology Guide"
                title="Name Matching for Marriage: Compatibility, Numerology & Kundali"
                description={pageDescription}
                maxWidth="4xl"
            >
                <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-rose-200/15 pt-4 text-xs text-rose-200/80">
                    <span className="flex items-center gap-1.5">
                        <User size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        Numerology Research Team
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Calendar size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        Updated August 2026
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Clock size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        6 min read
                    </span>
                </div>
            </PageHero>

            <AdSenseDisplay eager variant="top" className="mt-8" />

            {/* Article Content */}
            <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
                <article className="space-y-10 text-base leading-relaxed text-[#6d283d] sm:text-lg">
                    {/* Key Takeaways */}
                    <div className="rounded-2xl border border-[#fecdd3] border-l-4 border-l-[#be185d] bg-[#fff1f2] p-6 sm:p-8">
                        <div className="font-serif-display flex items-center gap-2 text-lg font-semibold text-[#260917]">
                            <Sparkles className="text-[#be185d]" size={18} strokeWidth={1.5} />
                            Key Takeaways
                        </div>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#6d283d] sm:text-base">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    <strong className="font-semibold text-[#260917]">Name Matching</strong> assigns numerical vibrational frequencies to the alphabet to determine relational harmony.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    The method can reveal natural communication alignments, shared life ambitions, and potential conflict zones.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    Try our free{" "}
                                    <Link
                                        href="/"
                                        className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                                    >
                                        FLAMES Calculator
                                    </Link>{" "}
                                    to check your relationship destiny instantly.
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-[#fecdd3] shadow-xs">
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
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            The Science and Philosophy of Name Compatibility
                        </h2>
                        <p>
                            Names carry unique emotional resonance, acoustic frequencies, and personal identity. Across civilizations&mdash;from ancient Greek Pythagorean schools to Indian Vedic traditions&mdash;names have been studied as energetic blueprints that influence how two individuals connect on an intellectual, spiritual, and emotional plane.
                        </p>
                        <p>
                            In marriage matchmaking, name analysis offers couples a fun, structured way to reflect on their communicative styles, mutual expectations, and compatibility dynamics before taking lifelong vows.
                        </p>
                    </section>

                    <AdSenseDisplay className="my-8 px-0" />

                    {/* Section 2 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            The Pythagorean Numerology System for Couples
                        </h2>
                        <p>
                            Under the standard Pythagorean method, every letter in the Latin alphabet is mapped to a single-digit integer from 1 to 9:
                        </p>

                        <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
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
                                    <div key={item.num} className="rounded-xl border border-[#ffe4e6] bg-[#fff5f6] p-2.5">
                                        <span className="font-serif-display tabular-nums block text-xl font-semibold text-[#be185d]">
                                            {item.num}
                                        </span>
                                        <span className="block font-mono text-xs text-[#6d283d]">
                                            {item.letters}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <p>
                            By adding the numerical values of all letters in your first and last name and reducing the sum to a single digit (e.g. 38 &rarr; 3 + 8 = 11 &rarr; 1 + 1 = 2), you determine your{" "}
                            <strong className="font-semibold text-[#260917]">Destiny Expression Number</strong>. Comparing this number with your partner&apos;s number reveals whether your relationship dynamic is complementary (e.g., 2 and 6), adventurous (e.g., 3 and 5), or intensely driven (e.g., 1 and 8).
                        </p>
                    </section>

                    <AdSenseDisplay className="my-8 px-0" />

                    <div className="overflow-hidden rounded-2xl border border-[#fecdd3] shadow-xs">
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
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Online Calculators vs. Deep Relationship Compatibility
                        </h2>
                        <p>
                            While name matching tools provide an engaging conversation starter, successful marriages are built on everyday choices: active listening, mutual respect, shared financial values, and empathetic communication during life&apos;s trials.
                        </p>
                        <p>
                            Use these tools as an enjoyable way to bond with your partner. If you want to check your name compatibility right now without any manual math, try our interactive{" "}
                            <Link
                                href="/"
                                className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                FLAMES Calculator
                            </Link>{" "}
                            for free!
                        </p>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
