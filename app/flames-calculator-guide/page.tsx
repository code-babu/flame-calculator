import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Calendar, User, Sparkles, CheckCircle2, Flame, BookOpen } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseVertical } from "@/components/ads";

const pageTitle = "FLAMES Calculator Rules & Math Algorithm Guide";
const pageDescription =
    "Master the FLAMES love game algorithm! Learn the letter cancellation math formula, modulo 6 counting rules, and 90s school paper history. Step-by-step guide!";
const pageUrl = "https://www.flamecalculator.in/flames-calculator-guide";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "flames calculator guide",
        "how to play flames game",
        "flames acronym meaning",
        "flames calculation method",
        "flames percentage calculator",
        "how to find flames between two names",
        "love flames by name",
        "is flames game true",
        "flames rules",
        "flames love calculator math",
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
            <header className="border-b border-pink-100/60 bg-gradient-to-b from-pink-50/70 via-white to-transparent px-5 pb-14 pt-32 sm:pt-36">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs items={[{ label: "Rules & Math Guide" }]} className="mb-6" />

                    <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-pink-600 shadow-2xs">
                        <BookOpen size={14} /> Complete Master Guide
                    </div>

                    <h1 className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        {pageTitle}
                    </h1>

                    <p className="mt-5 font-inter text-lg leading-relaxed text-slate-600">
                        {pageDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200/60 pt-4 font-inter text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                            <User size={14} className="text-pink-500" /> FLAMES Editorial Team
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
                    {/* Key Takeaways Card */}
                    <div className="rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-50/80 via-white to-purple-50/50 p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-lg font-bold text-slate-900">
                            <Sparkles className="text-pink-600" size={20} />
                            Key Takeaways
                        </div>
                        <ul className="mt-4 space-y-2.5 font-inter text-sm sm:text-base text-slate-700">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-pink-600" />
                                <span><strong>FLAMES</strong> is a 6-letter acronym representing <em>Friends, Love, Affection, Marriage, Enemies, and Soulmates (or Siblings)</em>.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-pink-600" />
                                <span>The method eliminates matching letter pairs across two names, sums the remaining count, and cycles through circular modular subtraction.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-pink-600" />
                                <span>Modern digital calculators have revived the game with rich compatibility scoring, instant trace visualization, and mobile sharing.</span>
                            </li>
                        </ul>
                    </div>

                    {/* Interactive CTA Banner */}
                    <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 p-6 text-white shadow-lg sm:flex-row sm:p-8">
                        <div>
                            <h2 className="font-poppins text-xl font-bold">Ready to test your compatibility?</h2>
                            <p className="mt-1 font-inter text-sm text-pink-100">Try our free online FLAMES calculator with instant step-by-step breakdown.</p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-poppins text-sm font-bold text-pink-600 shadow-md transition hover:scale-105"
                        >
                            <Flame size={18} className="fill-pink-600 text-pink-600" />
                            Calculate FLAMES by Name
                        </Link>
                    </div>

                    {/* Differentiating Cross-Link Card to Paper Tutorial */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-pink-200 bg-pink-50/60 p-5 shadow-2xs">
                        <div>
                            <p className="font-poppins text-sm font-bold text-slate-900">Looking for the pen-and-paper school notebook method?</p>
                            <p className="font-inter text-xs text-slate-600">See our visual step-by-step paper cancellation tutorial with handwritten examples.</p>
                        </div>
                        <Link
                            href="/how-to-play-flames"
                            className="inline-flex items-center gap-1.5 shrink-0 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-pink-600 shadow-xs border border-pink-200 hover:bg-pink-100/60 transition"
                        >
                            Read Paper Tutorial →
                        </Link>
                    </div>

                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            What Is the FLAMES Game?
                        </h2>
                        <p>
                            The <Link href="/" className="font-semibold text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">online FLAMES calculator</Link> is one of the most beloved paper-and-pen relationship games in modern history. Originating in school classrooms across the globe during the late 20th century, the game provided an exciting, secretive, and lighthearted way for friends and secret admirers to test compatibility using nothing more than two handwritten names.
                        </p>
                        <p>
                            Despite the advent of advanced matchmaking algorithms and artificial intelligence, the nostalgic charm of FLAMES remains undefeated. Today, you can play the <Link href="/#calculator" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">FLAMES game online</Link> with instant calculations, learn <Link href="/how-to-play-flames" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">how to play FLAMES on paper</Link>, or explore the full meaning behind every letter in our <Link href="/flames-full-form" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">FLAMES full form guide</Link>.
                        </p>
                    </section>

                    {/* Section 2 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            The Meaning Behind Each FLAMES Letter
                        </h2>
                        <p>
                            Each letter in the word <strong>FLAMES</strong> corresponds to a distinct interpersonal outcome (see our <Link href="/flames-full-form" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">full form reference</Link>):
                        </p>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
                                <h3 className="font-poppins text-lg font-bold text-blue-700">F &mdash; Friends</h3>
                                <p className="mt-1.5 font-inter text-sm text-slate-600">
                                    Signifies a foundation of mutual trust, great conversations, shared humor, and enduring loyalty.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-pink-100 bg-pink-50/50 p-5">
                                <h3 className="font-poppins text-lg font-bold text-pink-700">L &mdash; Love</h3>
                                <p className="mt-1.5 font-inter text-sm text-slate-600">
                                    Represents deep romantic chemistry, magnetic attraction, butterflies, and passionate devotion.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-5">
                                <h3 className="font-poppins text-lg font-bold text-orange-700">A &mdash; Affection</h3>
                                <p className="mt-1.5 font-inter text-sm text-slate-600">
                                    A gentle, caring bond characterized by emotional safety, tender warmth, and supportive fondness.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-5">
                                <h3 className="font-poppins text-lg font-bold text-purple-700">M &mdash; Marriage</h3>
                                <p className="mt-1.5 font-inter text-sm text-slate-600">
                                    A harmonious, long-term commitment built on aligned life visions, maturity, and lifelong resilience.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-red-100 bg-red-50/50 p-5">
                                <h3 className="font-poppins text-lg font-bold text-red-700">E &mdash; Enemies</h3>
                                <p className="mt-1.5 font-inter text-sm text-slate-600">
                                    Opposing energies and passionate friction. While tempestuous, it often hides strong underlying curiosity.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-violet-100 bg-violet-50/50 p-5">
                                <h3 className="font-poppins text-lg font-bold text-violet-700">S &mdash; Soulmates (or Siblings)</h3>
                                <p className="mt-1.5 font-inter text-sm text-slate-600">
                                    In modern digital editions, <strong>S</strong> stands for Soulmates (an intuitive cosmic connection). In traditional 90s school editions, it represented Siblings (familial camaraderie).
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Responsive Vertical Ad Unit (Carefully Contained) */}
                    <AdSenseVertical className="my-10" />

                    {/* Section 3 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            How the FLAMES Mathematical Algorithm Works
                        </h2>
                        <p>
                            The calculation follows four disciplined algorithmic steps:
                        </p>

                        <div className="space-y-4">
                            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                                <h3 className="font-poppins text-lg font-bold text-slate-900">Step 1: Normalize &amp; Cancel Shared Letters</h3>
                                <p className="mt-1 font-inter text-sm text-slate-600">
                                    Both names are cleaned of special characters, spaces, and diacritics. For every occurrence of a letter present in both names, that pair is struck out.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                                <h3 className="font-poppins text-lg font-bold text-slate-900">Step 2: Calculate the Leftover Letter Count</h3>
                                <p className="mt-1 font-inter text-sm text-slate-600">
                                    Add together all the remaining unmatched characters from Name 1 and Name 2. This integer is designated as the <strong>Count Number (N)</strong>.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                                <h3 className="font-poppins text-lg font-bold text-slate-900">Step 3: Circular Modular Elimination</h3>
                                <p className="mt-1 font-inter text-sm text-slate-600">
                                    Starting at &apos;F&apos; in the sequence [F, L, A, M, E, S], count up to N in a circle. The letter where the count terminates is eliminated. In the next round, counting resumes immediately from the subsequent position.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                                <h3 className="font-poppins text-lg font-bold text-slate-900">Step 4: Final Letter Destiny</h3>
                                <p className="mt-1 font-inter text-sm text-slate-600">
                                    After 5 elimination rounds, exactly one letter survives. That final letter determines the FLAMES outcome.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Worked Example: Romeo &amp; Juliet
                        </h2>
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
                            <ul className="space-y-3 font-inter text-sm text-slate-700">
                                <li>
                                    <strong>Name 1:</strong> ROMEO &nbsp;|&nbsp; <strong>Name 2:</strong> JULIET
                                </li>
                                <li>
                                    <strong>Common Letters:</strong> &apos;E&apos; (1 pair), &apos;O&apos; (none in Juliet), &apos;R&apos;, &apos;M&apos;.
                                </li>
                                <li>
                                    <strong>Remaining in Romeo:</strong> R, O, M, O (4 letters)
                                </li>
                                <li>
                                    <strong>Remaining in Juliet:</strong> J, U, L, I, T (5 letters)
                                </li>
                                <li>
                                    <strong>Total Remaining Count:</strong> 4 + 5 = <strong>9</strong>
                                </li>
                                <li>
                                    <strong>Circular Elimination with Count = 9:</strong>
                                    <ul className="mt-2 list-disc pl-5 space-y-1 text-slate-600">
                                        <li>Round 1: [F, L, A, M, E, S] &rarr; Strike &apos;A&apos; (3rd index) &rarr; Remaining: [F, L, M, E, S]</li>
                                        <li>Round 2: Count 9 from M &rarr; Strike &apos;M&apos; &rarr; Remaining: [F, L, E, S]</li>
                                        <li>Round 3: Count 9 from E &rarr; Strike &apos;F&apos; &rarr; Remaining: [L, E, S]</li>
                                        <li>Round 4: Count 9 from L &rarr; Strike &apos;S&apos; &rarr; Remaining: [L, E]</li>
                                        <li>Round 5: Count 9 from L &rarr; Strike &apos;E&apos; &rarr; Remaining: <strong>&apos;L&apos; (LOVE)</strong></li>
                                    </ul>
                                </li>
                            </ul>
                            <div className="mt-4 rounded-xl bg-pink-50 p-3 text-center font-poppins text-sm font-bold text-pink-700">
                                Result: Romeo &amp; Juliet = L (Love) ❤️
                            </div>
                        </div>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
