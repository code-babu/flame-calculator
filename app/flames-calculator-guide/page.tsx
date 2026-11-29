import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Calendar, User, Sparkles, CheckCircle2, Flame, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay, AdSenseVertical } from "@/components/ads";

const pageTitle = "FLAMES Calculator Guide: Rules, Math Algorithm & Accuracy";
const pageDescription =
    "Is the FLAMES calculator real or fake? Discover the authentic 90s modulo math algorithm, letter elimination formula, and full relationship accuracy guide.";
const pageUrl = "https://www.flamecalculator.in/flames-calculator-guide";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "flames calculator is real or fake",
        "is flames game true",
        "flames is real or fake",
        "is flames true",
        "flames calculator guide",
        "how to play flames game",
        "flames algorithm formula",
        "flames math rules",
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
    datePublished: "2026-08-01T00:00:00+00:00",
    dateModified: "2026-09-04T00:00:00+00:00",
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Editorial Team",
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
            name: "FLAMES Calculator Guide",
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
            name: "What does the acronym FLAMES stand for?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "FLAMES stands for Friends, Love, Affection, Marriage, Enemies, and Soulmates (or Siblings in the 1990s retro paper version).",
            },
        },
        {
            "@type": "Question",
            name: "Can FLAMES predict real-life relationship success?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "No, FLAMES is a nostalgic, recreational game based on alphanumeric counting. Real relationship harmony depends on communication, shared values, and mutual emotional respect.",
            },
        },
        {
            "@type": "Question",
            name: "What happens if all letters in both names cancel out?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "When two names share identical letters and the remaining letter count is zero, the result is traditionally classified as a perfect harmonic match (Soulmates).",
            },
        },
    ],
};

export default function FlamesCalculatorGuidePage() {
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
                breadcrumbs={[{ label: "Rules & Math Guide" }]}
                eyebrow="Complete Master Guide"
                title={pageTitle}
                description={pageDescription}
                maxWidth="4xl"
            >
                <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-rose-200/15 pt-4 text-xs text-rose-200/80">
                    <span className="flex items-center gap-1.5">
                        <User size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        FLAMES Editorial Team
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

            <div className="mx-auto max-w-4xl px-4 sm:px-6">
                <AdSenseDisplay eager variant="top" className="mt-8" />
            </div>

            {/* Article Content */}
            <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
                <article className="space-y-10 text-base leading-relaxed text-[#6d283d] sm:text-lg">
                    {/* Key Takeaways Card */}
                    <div className="rounded-2xl border border-[#fecdd3] border-l-4 border-l-[#be185d] bg-[#fff1f2] p-6 sm:p-8">
                        <div className="font-serif-display flex items-center gap-2 text-lg font-semibold text-[#260917]">
                            <Sparkles className="text-[#be185d]" size={18} strokeWidth={1.5} />
                            Key Takeaways
                        </div>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#6d283d] sm:text-base">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    <strong className="font-semibold text-[#260917]">FLAMES</strong> is a 6-letter acronym representing{" "}
                                    <em>Friends, Love, Affection, Marriage, Enemies, and Soulmates (or Siblings)</em>.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    The method eliminates matching letter pairs across two names, sums the remaining count, and cycles through circular modular subtraction.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    Modern digital calculators have revived the game with compatibility scoring, instant trace visualization, and mobile sharing.
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Interactive CTA Banner */}
                    <div className="velvet-surface flex flex-col items-center justify-between gap-4 rounded-2xl border border-rose-200/15 p-6 text-white sm:flex-row sm:p-8">
                        <div>
                            <h2 className="font-serif-display text-xl font-semibold">Ready to test your compatibility?</h2>
                            <p className="mt-1 text-sm text-rose-100/85">Try our free online FLAMES calculator with instant step-by-step breakdown.</p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#ffe4e6]"
                        >
                            <Flame size={17} strokeWidth={1.5} className="text-[#be185d]" />
                            Calculate FLAMES by Name
                        </Link>
                    </div>

                    {/* Cross-Link Card to Paper Tutorial */}
                    <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs sm:flex-row sm:items-center">
                        <div>
                            <p className="text-sm font-semibold text-[#260917]">
                                Looking for the pen-and-paper school notebook method?
                            </p>
                            <p className="mt-0.5 text-xs text-[#883d52]">
                                See our visual step-by-step paper cancellation tutorial with handwritten examples.
                            </p>
                        </div>
                        <Link
                            href="/how-to-play-flames"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#fecdd3] bg-[#fff5f6] px-4 py-2 text-xs font-semibold text-[#be185d] transition-colors duration-200 hover:bg-[#ffe4e6]"
                        >
                            Read Paper Tutorial
                            <ArrowRight size={14} strokeWidth={1.5} />
                        </Link>
                    </div>

                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            What Is the FLAMES Game?
                        </h2>
                        <p>
                            The{" "}
                            <Link
                                href="/"
                                className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                online FLAMES calculator
                            </Link>{" "}
                            is one of the most beloved paper-and-pen relationship games in modern history. Originating in school classrooms across the globe during the late 20th century, the game provided an exciting, secretive, and lighthearted way for friends and secret admirers to test compatibility using nothing more than two handwritten names.
                        </p>
                        <p>
                            Despite the advent of advanced matchmaking algorithms and artificial intelligence, the nostalgic charm of FLAMES remains undefeated. Today, you can play the{" "}
                            <Link
                                href="/#calculator"
                                className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                FLAMES game online
                            </Link>{" "}
                            with instant calculations, learn{" "}
                            <Link
                                href="/how-to-play-flames"
                                className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                how to play FLAMES on paper
                            </Link>
                            , or explore the full meaning behind every letter in our{" "}
                            <Link
                                href="/flames-full-form"
                                className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                FLAMES full form guide
                            </Link>.
                        </p>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 2 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            The Meaning Behind Each FLAMES Letter
                        </h2>
                        <p>
                            Each letter in the word <strong className="font-semibold text-[#260917]">FLAMES</strong> corresponds to a distinct interpersonal outcome (see our{" "}
                            <Link
                                href="/flames-full-form"
                                className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                full form reference
                            </Link>
                            ):
                        </p>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-5">
                                <h3 className="font-serif-display text-lg font-semibold text-[#1d4ed8]">F &mdash; Friends</h3>
                                <p className="mt-1.5 text-sm text-[#6d283d]">
                                    Signifies a foundation of mutual trust, great conversations, shared humor, and enduring loyalty.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-5">
                                <h3 className="font-serif-display text-lg font-semibold text-[#be185d]">L &mdash; Love</h3>
                                <p className="mt-1.5 text-sm text-[#6d283d]">
                                    Represents deep romantic chemistry, magnetic attraction, butterflies, and passionate devotion.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-5">
                                <h3 className="font-serif-display text-lg font-semibold text-[#b45309]">A &mdash; Affection</h3>
                                <p className="mt-1.5 text-sm text-[#6d283d]">
                                    A gentle, caring bond characterized by emotional safety, tender warmth, and supportive fondness.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#e9d5ff] bg-[#faf5ff] p-5">
                                <h3 className="font-serif-display text-lg font-semibold text-[#7e22ce]">M &mdash; Marriage</h3>
                                <p className="mt-1.5 text-sm text-[#6d283d]">
                                    A harmonious, long-term commitment built on aligned life visions, maturity, and lifelong resilience.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecaca] bg-[#fef2f2] p-5">
                                <h3 className="font-serif-display text-lg font-semibold text-[#dc2626]">E &mdash; Enemies</h3>
                                <p className="mt-1.5 text-sm text-[#6d283d]">
                                    Opposing energies and passionate friction. While tempestuous, it often hides strong underlying curiosity.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#ddd6fe] bg-[#f5f3ff] p-5">
                                <h3 className="font-serif-display text-lg font-semibold text-[#6d28d9]">S &mdash; Soulmates (or Siblings)</h3>
                                <p className="mt-1.5 text-sm text-[#6d283d]">
                                    In modern digital editions, <strong>S</strong> stands for Soulmates (an intuitive cosmic connection). In traditional 90s school editions, it represented Siblings (familial camaraderie).
                                </p>
                            </div>
                        </div>
                    </section>

                    <AdSenseVertical className="my-10" />

                    {/* Section 3 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            How the FLAMES Mathematical Algorithm Works
                        </h2>
                        <p>The calculation follows four disciplined algorithmic steps:</p>

                        <div className="space-y-4">
                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="font-serif-display text-lg font-semibold text-[#260917]">
                                    Step 1: Normalize &amp; Cancel Shared Letters
                                </h3>
                                <p className="mt-1.5 text-sm text-[#6d283d]">
                                    Both names are cleaned of special characters, spaces, and diacritics. For every occurrence of a letter present in both names, that pair is struck out.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="font-serif-display text-lg font-semibold text-[#260917]">
                                    Step 2: Calculate the Leftover Letter Count
                                </h3>
                                <p className="mt-1.5 text-sm text-[#6d283d]">
                                    Add together all the remaining unmatched characters from Name 1 and Name 2. This integer is designated as the{" "}
                                    <strong className="font-semibold text-[#260917]">Count Number (N)</strong>.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="font-serif-display text-lg font-semibold text-[#260917]">
                                    Step 3: Circular Modular Elimination
                                </h3>
                                <p className="mt-1.5 text-sm text-[#6d283d]">
                                    Starting at &apos;F&apos; in the sequence [F, L, A, M, E, S], count up to N in a circle. The letter where the count terminates is eliminated. In the next round, counting resumes immediately from the subsequent position.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="font-serif-display text-lg font-semibold text-[#260917]">
                                    Step 4: Final Letter Destiny
                                </h3>
                                <p className="mt-1.5 text-sm text-[#6d283d]">
                                    After 5 elimination rounds, exactly one letter survives. That final letter determines the FLAMES outcome.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Worked Example: Romeo &amp; Juliet
                        </h2>
                        <div className="tabular-nums rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs sm:p-7">
                            <ul className="space-y-2.5 text-sm text-[#6d283d]">
                                <li>
                                    <strong className="font-semibold text-[#260917]">Name 1:</strong> ROMEO &nbsp;|&nbsp;{" "}
                                    <strong className="font-semibold text-[#260917]">Name 2:</strong> JULIET
                                </li>
                                <li>
                                    <strong className="font-semibold text-[#260917]">Common Letters:</strong> &apos;E&apos; (1 pair), &apos;O&apos; (none in Juliet), &apos;R&apos;, &apos;M&apos;.
                                </li>
                                <li>
                                    <strong className="font-semibold text-[#260917]">Remaining in Romeo:</strong> R, O, M, O (4 letters)
                                </li>
                                <li>
                                    <strong className="font-semibold text-[#260917]">Remaining in Juliet:</strong> J, U, L, I, T (5 letters)
                                </li>
                                <li>
                                    <strong className="font-semibold text-[#260917]">Total Remaining Count:</strong> 4 + 5 = <strong className="text-[#260917]">9</strong>
                                </li>
                                <li>
                                    <strong className="font-semibold text-[#260917]">Circular Elimination with Count = 9:</strong>
                                    <ul className="mt-2 list-disc space-y-1 pl-5 text-[#6d283d]">
                                        <li>Round 1: [F, L, A, M, E, S] &rarr; Strike &apos;A&apos; (3rd index) &rarr; Remaining: [F, L, M, E, S]</li>
                                        <li>Round 2: Count 9 from M &rarr; Strike &apos;M&apos; &rarr; Remaining: [F, L, E, S]</li>
                                        <li>Round 3: Count 9 from E &rarr; Strike &apos;F&apos; &rarr; Remaining: [L, E, S]</li>
                                        <li>Round 4: Count 9 from L &rarr; Strike &apos;S&apos; &rarr; Remaining: [L, E]</li>
                                        <li>Round 5: Count 9 from L &rarr; Strike &apos;E&apos; &rarr; Remaining: <strong className="text-[#260917]">&apos;L&apos; (LOVE)</strong></li>
                                    </ul>
                                </li>
                            </ul>
                            <div className="mt-4 rounded-xl border border-[#fecdd3] bg-[#fff1f2] p-3 text-center text-sm font-semibold text-[#be185d]">
                                Result: Romeo &amp; Juliet = L (Love)
                            </div>
                        </div>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
