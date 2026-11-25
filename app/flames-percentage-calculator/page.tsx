import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, CheckCircle2, HelpCircle, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { FlamesPercentageTool } from "./FlamesPercentageTool";

const pageTitle = "FLAMES Love Calculator: Percentage Score & Compatibility by Name";
const pageDescription =
    "Calculate your exact FLAMES love percentage online! Enter two names to see compatibility percentage score (0% to 100%), letter elimination math & destiny.";
const pageUrl = "https://www.flamecalculator.in/flames-percentage-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
        keywords: [
        "flames love calculator",
        "love calculator flames",
        "flames calculator percentage",
        "flames love calculator percentage",
        "love calculator - flames game",
        "flames percentage meter",
        "love flames by astrology",
        "flames marriage calculator",
        "love flames by date of birth",
        "flames calculator by date of birth",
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
        type: "website",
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

const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FLAMES Calculator Percentage",
    alternateName: ["FLAMES Love Meter", "Love Calculator FLAMES", "FLAMES Percentage Tool"],
    url: pageUrl,
    description: pageDescription,
    applicationCategory: "EntertainmentApplication",
    operatingSystem: "All (Web Browser, iOS, Android, Desktop)",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
    },
    featureList: [
        "Instant FLAMES numerical love score calculation (0% to 100%)",
        "Real-time letter cancellation algorithm trace",
        "Modern Soulmate and retro 90s Sibling modes",
        "Downloadable and shareable compatibility score cards",
        "100% private and client-side processing",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Editorial Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How does the FLAMES calculator percentage determine compatibility?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The FLAMES calculator percentage converts the traditional 6-letter elimination result into an accurate 0% to 100% love score. It combines the core FLAMES outcome (such as Love or Marriage) with common letter harmony and vowel frequency between both names.",
            },
        },
        {
            "@type": "Question",
            name: "What love percentage corresponds to each letter in FLAMES?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Each letter has an established affinity benchmark: Soulmates ranges from 92% to 100%, Marriage from 88% to 98%, Love from 85% to 95%, Affection from 78% to 88%, Friends from 65% to 75%, and Enemies from 35% to 55%.",
            },
        },
        {
            "@type": "Question",
            name: "How does this differ from the standard love calculator flames?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A standard love calculator flames only provides a single categorical word (e.g., 'Marriage' or 'Love'). Our percentage tool adds a granular numerical love score, showing the exact intensity and letter breakdown.",
            },
        },
        {
            "@type": "Question",
            name: "Can two people get 100% on the FLAMES percentage meter?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. When two names share harmonious letter ratios and resolve to the 'Soulmates' category with zero conflicting remainders, the calculator awards a top-tier 99% to 100% affinity rating.",
            },
        },
        {
            "@type": "Question",
            name: "Is my name and relationship data stored or shared?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "No. All calculations are executed privately within your web browser. No names, search queries, or relationship results are stored on our servers.",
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
            name: "FLAMES Percentage Calculator",
            item: pageUrl,
        },
    ],
};

export default function FlamesPercentagePage() {
    return (
        <div className="min-h-screen bg-slate-50/50 pb-20 pt-28 sm:pt-32">
            {/* JSON-LD Schemas */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <div className="mx-auto max-w-4xl px-4 sm:px-6">
                {/* Breadcrumbs */}
                <Breadcrumbs
                    items={[
                        { label: "FLAMES Percentage Calculator" },
                    ]}
                    className="mb-6"
                />

                {/* Hero Header */}
                <header className="mb-8 text-center sm:text-left">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50/80 px-3.5 py-1 text-xs font-bold text-pink-700">
                        <Sparkles size={14} />
                        Interactive Relationship Meter
                    </span>

                    <h1 className="mt-3 font-poppins text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
                        FLAMES Calculator Percentage &amp; Relationship Meter
                    </h1>

                    <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                        Use our free <strong className="font-semibold text-slate-900">flames calculator percentage</strong> to
                        discover your precise relationship compatibility score. While traditional{" "}
                        <strong className="font-semibold text-pink-600">love calculator flames</strong> games reveal a
                        single word destiny, our enhanced <strong className="font-semibold text-slate-900">flames percentage meter</strong>{" "}
                        translates name letter elimination into an authentic 0% to 100% romantic affinity score.
                    </p>

                    {/* GEO & AI Search Citable Answer Capsule (Top 30% area) */}
                    <aside className="mt-6 rounded-2xl border border-pink-200/80 bg-gradient-to-r from-pink-50/90 via-purple-50/50 to-white p-5 text-left shadow-xs">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-700">
                            <Sparkles size={16} />
                            <span>Quick Definition &amp; Formula Summary</span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">
                            A FLAMES calculator percentage converts the traditional schoolhood FLAMES acronym—Friendship,
                            Love, Affection, Marriage, Enmity, and Sisterhood—into a numerical compatibility score between
                            0% and 100%. While traditional FLAMES relies on crossed-out common letters and counting remainders
                            on six letters, the percentage model evaluates the ratio of matching letters, character harmony,
                            and vowel distribution between two names. A result under the Love or Marriage category typically
                            translates to an 80% to 98% affinity rating, whereas Friendship or Sisterhood yields a warm 65% to
                            75% bond. To use this calculator, enter both partners&apos; full names, click calculate, and view both
                            the letter result and the exact love meter.
                        </p>
                    </aside>
                </header>

                {/* Interactive Tool Component */}
                <section aria-label="FLAMES Percentage Calculator Tool" className="my-8">
                    <FlamesPercentageTool />
                </section>

                {/* Contextual Link to Homepage */}
                <div className="my-8 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs sm:flex sm:items-center sm:justify-between sm:text-left">
                    <div>
                        <h3 className="text-sm font-bold text-slate-800">Prefer the nostalgic notebook edition?</h3>
                        <p className="text-xs text-slate-500">Play the original letter cancellation game with pen-and-paper animations.</p>
                    </div>
                    <Link
                        href="/"
                        className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-pink-600 sm:mt-0"
                    >
                        Try our classic FLAMES calculator
                        <ArrowRight size={14} />
                    </Link>
                </div>

                {/* Responsive Display Ad Unit */}
                <AdSenseDisplay className="my-8" />

                {/* Educational SEO & Informational Content */}
                <article className="prose prose-slate max-w-none rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-10">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        How the FLAMES Love Percentage Formula Works
                    </h2>
                    <p className="text-slate-600 leading-relaxed">
                        The modern <strong className="text-slate-800 font-semibold">flames calculator percentage</strong> bridges
                        classic 1990s classroom nostalgia with quantitative name matching. The calculation follows a strict three-phase
                        deterministic methodology:
                    </p>

                    <div className="my-6 grid gap-4 sm:grid-cols-3">
                        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-pink-100 font-bold text-xs text-pink-700">1</span>
                            <h3 className="mt-2 text-sm font-bold text-slate-800">Letter Cancellation</h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                Both names are normalized into lowercase alphabets. Matching character pairs are crossed out one-by-one.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-100 font-bold text-xs text-purple-700">2</span>
                            <h3 className="mt-2 text-sm font-bold text-slate-800">Modular Elimination</h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                The total leftover letter count cycles through F-L-A-M-E-S until a single outcome letter remains.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 font-bold text-xs text-blue-700">3</span>
                            <h3 className="mt-2 text-sm font-bold text-slate-800">Percentage Weighting</h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                The outcome category sets the baseline percentage, with letter harmony providing the exact final score.
                            </p>
                        </div>
                    </div>

                    <h2 className="mt-10 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Letter Categories and Their Percentage Breakdown
                    </h2>
                    <p className="text-slate-600 leading-relaxed">
                        To help users understand their score on the <strong className="text-slate-800 font-semibold">flames percentage meter</strong>,
                        our algorithm calibrates baseline percentage tiers mapped directly to relationship psychology:
                    </p>

                    {/* Percentage Breakdown Table */}
                    <div className="my-6 overflow-hidden rounded-2xl border border-slate-200">
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead className="bg-slate-100 text-xs font-bold uppercase tracking-wider text-slate-700">
                                <tr>
                                    <th className="px-4 py-3">Letter</th>
                                    <th className="px-4 py-3">Outcome</th>
                                    <th className="px-4 py-3">Percentage Range</th>
                                    <th className="px-4 py-3">Romantic Affinity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 bg-white">
                                <tr>
                                    <td className="px-4 py-3 font-bold text-pink-600">L</td>
                                    <td className="px-4 py-3 font-semibold text-slate-900">Love</td>
                                    <td className="px-4 py-3 font-bold text-slate-800">85% – 95%</td>
                                    <td className="px-4 py-3 text-xs">Passionate chemistry, deep attraction, electric romance</td>
                                </tr>
                                <tr className="bg-slate-50/50">
                                    <td className="px-4 py-3 font-bold text-purple-600">M</td>
                                    <td className="px-4 py-3 font-semibold text-slate-900">Marriage</td>
                                    <td className="px-4 py-3 font-bold text-slate-800">88% – 98%</td>
                                    <td className="px-4 py-3 text-xs">Long-term harmony, shared vision, marital stability</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-bold text-violet-600">S</td>
                                    <td className="px-4 py-3 font-semibold text-slate-900">Soulmates (Modern)</td>
                                    <td className="px-4 py-3 font-bold text-slate-800">92% – 100%</td>
                                    <td className="px-4 py-3 text-xs">Cosmic synchronicity, telepathic emotional bond</td>
                                </tr>
                                <tr className="bg-slate-50/50">
                                    <td className="px-4 py-3 font-bold text-amber-600">A</td>
                                    <td className="px-4 py-3 font-semibold text-slate-900">Affection</td>
                                    <td className="px-4 py-3 font-bold text-slate-800">78% – 88%</td>
                                    <td className="px-4 py-3 text-xs">Tender protective fondness, comfort, mutual caring</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-bold text-blue-600">F</td>
                                    <td className="px-4 py-3 font-semibold text-slate-900">Friends</td>
                                    <td className="px-4 py-3 font-bold text-slate-800">65% – 75%</td>
                                    <td className="px-4 py-3 text-xs">Enduring loyalty, easy laughter, transparent trust</td>
                                </tr>
                                <tr className="bg-slate-50/50">
                                    <td className="px-4 py-3 font-bold text-rose-600">E</td>
                                    <td className="px-4 py-3 font-semibold text-slate-900">Enemies</td>
                                    <td className="px-4 py-3 font-bold text-slate-800">35% – 55%</td>
                                    <td className="px-4 py-3 text-xs">Intense friction, push-pull curiosity, contrasting energies</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 className="mt-10 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Why Combine FLAMES with a Numerical Love Meter?
                    </h2>
                    <p className="text-slate-600 leading-relaxed">
                        Traditional 1990s paper games offered a categorical answer, but modern couples prefer nuanced details.
                        When utilizing a <strong className="text-slate-800 font-semibold">love calculator flames</strong> system with
                        percentage metrics, users gain three distinct advantages:
                    </p>
                    <ul className="space-y-2 text-slate-600">
                        <li className="flex items-start gap-2">
                            <CheckCircle2 size={18} className="mt-1 text-emerald-500 shrink-0" />
                            <span><strong>Deeper Relationship Insights:</strong> A 94% Love score feels significantly more descriptive than an isolated word.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle2 size={18} className="mt-1 text-emerald-500 shrink-0" />
                            <span><strong>Social Media Sharing:</strong> Precise percentages make for memorable Instagram stories, TikTok comparisons, and WhatsApp status updates.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle2 size={18} className="mt-1 text-emerald-500 shrink-0" />
                            <span><strong>Playful Mathematical Precision:</strong> Every name combination consistently yields the exact same percentage whenever tested.</span>
                        </li>
                    </ul>

                    {/* Crossover Guide: FLAMES by Date of Birth & Astrology */}
                <section className="rounded-3xl border-2 border-purple-300/60 bg-gradient-to-br from-purple-50/70 via-white to-pink-50/50 p-6 sm:p-8 shadow-sm space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-700">
                        <Sparkles size={16} className="text-purple-600" />
                        Astrology &amp; Date of Birth Crossover
                    </div>
                    <h2 className="font-poppins text-2xl font-bold text-slate-900">
                        Can You Calculate FLAMES by Date of Birth or Astrology?
                    </h2>
                    <p className="font-inter text-base text-slate-700 leading-relaxed">
                        Many people ask: <em>&quot;Can I calculate love flames by date of birth or astrological kundali?&quot;</em>
                    </p>
                    <p className="font-inter text-sm sm:text-base text-slate-700 leading-relaxed">
                        The authentic, classic 1990s <strong>FLAMES game is strictly name-based</strong>—it evaluates the mathematical elimination of common characters between two partners&apos; written names.
                    </p>
                    <p className="font-inter text-sm sm:text-base text-slate-700 leading-relaxed">
                        However, if you have both partners&apos; birthdates and times, you can unlock far deeper spiritual and astrological compatibility that goes beyond simple paper name games:
                    </p>
                    <div className="grid gap-4 sm:grid-cols-3 pt-2">
                        <div className="rounded-2xl border border-pink-200 bg-white p-5 shadow-xs">
                            <h3 className="font-poppins text-base font-bold text-pink-700">
                                Twin Flame Calculator
                            </h3>
                            <p className="mt-1 font-inter text-xs text-slate-600">
                                Match both dates of birth against exact synodic lunar cycles (moon phases) and Life Path numerology.
                            </p>
                            <Link href="/twin-flame-calculator" className="mt-3 inline-block font-inter text-xs font-semibold text-pink-600 underline">
                                Test Twin Flames &rarr;
                            </Link>
                        </div>
                        <div className="rounded-2xl border border-purple-200 bg-white p-5 shadow-xs">
                            <h3 className="font-poppins text-base font-bold text-purple-700">
                                Kundali Matching
                            </h3>
                            <p className="mt-1 font-inter text-xs text-slate-600">
                                Authentic 36 Guna Ashtakoota marriage horoscope matching based on Vedic birth Nakshatras.
                            </p>
                            <Link href="/kundali-matching" className="mt-3 inline-block font-inter text-xs font-semibold text-purple-600 underline">
                                Match Kundali Free &rarr;
                            </Link>
                        </div>
                        <div className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs">
                            <h3 className="font-poppins text-base font-bold text-indigo-700">
                                Gun Milan (36 Points)
                            </h3>
                            <p className="mt-1 font-inter text-xs text-slate-600">
                                Calculate 8 marital compatibility kootas (Varna, Vashya, Tara, Yoni, Maitri, Gana, Bhakoot, Nadi).
                            </p>
                            <Link href="/gun-milan" className="mt-3 inline-block font-inter text-xs font-semibold text-indigo-600 underline">
                                Calculate Gun Milan &rarr;
                            </Link>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                    <h2 className="mt-12 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Frequently Asked Questions About FLAMES Percentage
                    </h2>
                    <div className="mt-6 space-y-4">
                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5">
                            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                                <HelpCircle size={18} className="text-pink-600" />
                                How does the FLAMES calculator percentage determine compatibility?
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                The tool calculates letter overlap, determines the modular remainder across the FLAMES acronym,
                                and applies a harmonic affinity formula to output a precise 0% to 100% score.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5">
                            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                                <HelpCircle size={18} className="text-pink-600" />
                                What does an &ldquo;Enemies&rdquo; percentage mean?
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                An Enemies score (typically 35% to 55%) does not indicate real-world hostility. In game folklore,
                                it represents strong opposing personalities with high friction and intense sparks.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5">
                            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                                <HelpCircle size={18} className="text-pink-600" />
                                Can nicknames be used instead of official legal names?
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                Yes. Since FLAMES is based on name phonetics and letter frequencies, testing both your official names
                                and your everyday pet names offers fun, varying perspectives.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5">
                            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                                <HelpCircle size={18} className="text-pink-600" />
                                Is this love percentage test completely free?
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                Yes. Our tool is 100% free with unlimited tests and zero account registration required.
                            </p>
                        </div>
                    </div>
                </article>

                {/* Related Tools Hub */}
                <div className="mt-12">
                    <RelatedToolsSection
                        title="Supporting Guides & Relationship Articles"
                        description="Explore in-depth mathematical guides, algorithm breakdowns, and nostalgic paper games related to the FLAMES percentage meter."
                        items={[
                            {
                                title: "Love Calculator FLAMES: Meaning & Formula",
                                description:
                                    "Learn how the love calculator FLAMES works, step-by-step mathematical examples, and romantic outcome tiers.",
                                href: "/flames-percentage-calculator/love-calculator-flames",
                            },
                            {
                                title: "Love Percentage by Name: Algorithm Guide",
                                description:
                                    "Discover how name love percentage algorithms operate, comparing letter elimination against ASCII hashing.",
                                href: "/flames-percentage-calculator/love-percentage-by-name",
                            },
                            {
                                title: "7 Fun Games Like FLAMES to Play on Paper",
                                description:
                                    "Discover the top nostalgic school paper games like FLAMES: MASH, Fortune Tellers, and paper love tests.",
                                href: "/flames-percentage-calculator/games-like-flames",
                            },
                            {
                                title: "FLAMES Full Form & Acronym Guide",
                                description:
                                    "Learn what F, L, A, M, E, S stands for with historical origins and classic vs modern definitions.",
                                href: "/flames-full-form",
                            },
                            {
                                title: "How to Play FLAMES with Names on Paper",
                                description:
                                    "Step-by-step tutorial on calculating FLAMES on notebook paper, cancelling common letters manually.",
                                href: "/how-to-play-flames",
                            },
                        ]}
                    />
                </div>
            </div>
        </div>
    );
}
