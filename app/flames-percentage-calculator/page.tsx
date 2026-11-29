import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, CheckCircle2, HelpCircle, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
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
        <div className="min-h-screen bg-[#fff5f6] text-[#260917]">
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

            <PageHero
                breadcrumbs={[{ label: "FLAMES Percentage Calculator" }]}
                eyebrow="Interactive Relationship Meter"
                title="FLAMES Calculator Percentage & Relationship Meter"
                description="Use our free flames calculator percentage to discover your precise relationship compatibility score. While traditional love calculator flames games reveal a single word destiny, our enhanced flames percentage meter translates name letter elimination into an authentic 0% to 100% romantic affinity score."
                maxWidth="4xl"
            />

            <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
                {/* GEO & AI Search Citable Answer Capsule */}
                <aside className="rounded-2xl border border-[#fecdd3] border-l-4 border-l-[#be185d] bg-[#fff1f2] p-5 text-left">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#9f1239]">
                        <Sparkles size={15} strokeWidth={1.5} />
                        <span>Quick Definition &amp; Formula Summary</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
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

                {/* Interactive Tool Component */}
                <section aria-label="FLAMES Percentage Calculator Tool">
                    <FlamesPercentageTool />
                </section>

                {/* Contextual Link to Homepage */}
                <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 text-center shadow-xs sm:flex sm:items-center sm:justify-between sm:text-left">
                    <div>
                        <h3 className="text-sm font-semibold text-[#260917]">
                            Prefer the nostalgic notebook edition?
                        </h3>
                        <p className="mt-0.5 text-xs text-[#883d52]">
                            Play the original letter cancellation game with pen-and-paper animations.
                        </p>
                    </div>
                    <Link
                        href="/"
                        className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#be185d] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#9f1239] sm:mt-0"
                    >
                        Try our classic FLAMES calculator
                        <ArrowRight size={14} strokeWidth={1.5} />
                    </Link>
                </div>

                {/* Responsive Display Ad Unit */}
                <AdSenseDisplay eager variant="top" className="my-4 px-0" />

                {/* Educational SEO & Informational Content */}
                <article className="space-y-8 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs sm:p-10">
                    <div>
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            How the FLAMES Love Percentage Formula Works
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[#6d283d]">
                            The modern <strong className="font-semibold text-[#260917]">flames calculator percentage</strong> bridges
                            classic 1990s classroom nostalgia with quantitative name matching. The calculation follows a strict three-phase
                            deterministic methodology:
                        </p>

                        <div className="mt-6 grid gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4">
                                <span className="tabular-nums flex h-7 w-7 items-center justify-center rounded-lg bg-[#ffe4e6] text-xs font-semibold text-[#be185d]">
                                    1
                                </span>
                                <h3 className="mt-2.5 text-sm font-semibold text-[#260917]">Letter Cancellation</h3>
                                <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">
                                    Both names are normalized into lowercase alphabets. Matching character pairs are crossed out one-by-one.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4">
                                <span className="tabular-nums flex h-7 w-7 items-center justify-center rounded-lg bg-[#f5f3ff] text-xs font-semibold text-[#6d28d9]">
                                    2
                                </span>
                                <h3 className="mt-2.5 text-sm font-semibold text-[#260917]">Modular Elimination</h3>
                                <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">
                                    The total leftover letter count cycles through F-L-A-M-E-S until a single outcome letter remains.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4">
                                <span className="tabular-nums flex h-7 w-7 items-center justify-center rounded-lg bg-[#eff6ff] text-xs font-semibold text-[#1d4ed8]">
                                    3
                                </span>
                                <h3 className="mt-2.5 text-sm font-semibold text-[#260917]">Percentage Weighting</h3>
                                <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">
                                    The outcome category sets the baseline percentage, with letter harmony providing the exact final score.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Letter Categories and Their Percentage Breakdown
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[#6d283d]">
                            To help users understand their score on the <strong className="font-semibold text-[#260917]">flames percentage meter</strong>,
                            our algorithm calibrates baseline percentage tiers mapped directly to relationship psychology:
                        </p>

                        {/* Percentage Breakdown Table */}
                        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#fecdd3]">
                            <table className="w-full text-left text-sm text-[#6d283d]">
                                <thead className="bg-[#fff1f2] text-xs font-semibold text-[#260917]">
                                    <tr>
                                        <th className="px-4 py-3">Letter</th>
                                        <th className="px-4 py-3">Outcome</th>
                                        <th className="px-4 py-3">Percentage Range</th>
                                        <th className="px-4 py-3">Romantic Affinity</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#ffe4e6] bg-white">
                                    <tr>
                                        <td className="px-4 py-3 font-semibold text-[#be185d]">L</td>
                                        <td className="px-4 py-3 font-semibold text-[#260917]">Love</td>
                                        <td className="tabular-nums px-4 py-3 font-semibold text-[#260917]">85% – 95%</td>
                                        <td className="px-4 py-3 text-xs">Passionate chemistry, deep attraction, electric romance</td>
                                    </tr>
                                    <tr className="bg-[#fff5f6]/60">
                                        <td className="px-4 py-3 font-semibold text-[#7e22ce]">M</td>
                                        <td className="px-4 py-3 font-semibold text-[#260917]">Marriage</td>
                                        <td className="tabular-nums px-4 py-3 font-semibold text-[#260917]">88% – 98%</td>
                                        <td className="px-4 py-3 text-xs">Long-term harmony, shared vision, marital stability</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-semibold text-[#6d28d9]">S</td>
                                        <td className="px-4 py-3 font-semibold text-[#260917]">Soulmates (Modern)</td>
                                        <td className="tabular-nums px-4 py-3 font-semibold text-[#260917]">92% – 100%</td>
                                        <td className="px-4 py-3 text-xs">Cosmic synchronicity, telepathic emotional bond</td>
                                    </tr>
                                    <tr className="bg-[#fff5f6]/60">
                                        <td className="px-4 py-3 font-semibold text-[#b45309]">A</td>
                                        <td className="px-4 py-3 font-semibold text-[#260917]">Affection</td>
                                        <td className="tabular-nums px-4 py-3 font-semibold text-[#260917]">78% – 88%</td>
                                        <td className="px-4 py-3 text-xs">Tender protective fondness, comfort, mutual caring</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-semibold text-[#1d4ed8]">F</td>
                                        <td className="px-4 py-3 font-semibold text-[#260917]">Friends</td>
                                        <td className="tabular-nums px-4 py-3 font-semibold text-[#260917]">65% – 75%</td>
                                        <td className="px-4 py-3 text-xs">Enduring loyalty, easy laughter, transparent trust</td>
                                    </tr>
                                    <tr className="bg-[#fff5f6]/60">
                                        <td className="px-4 py-3 font-semibold text-[#dc2626]">E</td>
                                        <td className="px-4 py-3 font-semibold text-[#260917]">Enemies</td>
                                        <td className="tabular-nums px-4 py-3 font-semibold text-[#260917]">35% – 55%</td>
                                        <td className="px-4 py-3 text-xs">Intense friction, push-pull curiosity, contrasting energies</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <AdSenseDisplay className="my-6 px-0" />

                    <div>
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Why Combine FLAMES with a Numerical Love Meter?
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[#6d283d]">
                            Traditional 1990s paper games offered a categorical answer, but modern couples prefer nuanced details.
                            When utilizing a <strong className="font-semibold text-[#260917]">love calculator flames</strong> system with
                            percentage metrics, users gain three distinct advantages:
                        </p>
                        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#6d283d]">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-emerald-600" />
                                <span>
                                    <strong className="font-semibold text-[#260917]">Deeper Relationship Insights:</strong> A 94% Love score feels significantly more descriptive than an isolated word.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-emerald-600" />
                                <span>
                                    <strong className="font-semibold text-[#260917]">Social Media Sharing:</strong> Precise percentages make for memorable Instagram stories, TikTok comparisons, and WhatsApp status updates.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-emerald-600" />
                                <span>
                                    <strong className="font-semibold text-[#260917]">Playful Mathematical Precision:</strong> Every name combination consistently yields the exact same percentage whenever tested.
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Crossover Guide: FLAMES by Date of Birth & Astrology */}
                    <section className="velvet-surface space-y-4 rounded-2xl border border-rose-200/15 p-6 text-white sm:p-8">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#fda4af]">
                            <Sparkles size={15} strokeWidth={1.5} />
                            <span>Astrology &amp; Date of Birth Crossover</span>
                        </div>
                        <h2 className="font-serif-display text-2xl font-semibold text-white">
                            Can You Calculate FLAMES by Date of Birth or Astrology?
                        </h2>
                        <p className="text-sm leading-relaxed text-rose-100/90 sm:text-base">
                            Many people ask: <em>&quot;Can I calculate love flames by date of birth or astrological kundali?&quot;</em>
                        </p>
                        <p className="text-sm leading-relaxed text-rose-100/85 sm:text-base">
                            The authentic, classic 1990s <strong className="font-semibold text-white">FLAMES game is strictly name-based</strong>—it evaluates the mathematical elimination of common characters between two partners&apos; written names.
                        </p>
                        <p className="text-sm leading-relaxed text-rose-100/85 sm:text-base">
                            However, if you have both partners&apos; birthdates and times, you can unlock far deeper spiritual and astrological compatibility that goes beyond simple paper name games:
                        </p>
                        <div className="grid gap-4 pt-2 sm:grid-cols-3">
                            <div className="rounded-2xl border border-rose-200/15 bg-[#340e21]/90 p-5">
                                <h3 className="font-serif-display text-base font-semibold text-white">
                                    Twin Flame Calculator
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-rose-100/80">
                                    Match both dates of birth against exact synodic lunar cycles (moon phases) and Life Path numerology.
                                </p>
                                <Link
                                    href="/twin-flame-calculator"
                                    className="mt-3 inline-block text-xs font-semibold text-[#fda4af] underline underline-offset-4 hover:text-white"
                                >
                                    Test Twin Flames &rarr;
                                </Link>
                            </div>
                            <div className="rounded-2xl border border-rose-200/15 bg-[#340e21]/90 p-5">
                                <h3 className="font-serif-display text-base font-semibold text-white">
                                    Kundali Matching
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-rose-100/80">
                                    Authentic 36 Guna Ashtakoota marriage horoscope matching based on Vedic birth Nakshatras.
                                </p>
                                <Link
                                    href="/kundali-matching"
                                    className="mt-3 inline-block text-xs font-semibold text-[#fda4af] underline underline-offset-4 hover:text-white"
                                >
                                    Match Kundali Free &rarr;
                                </Link>
                            </div>
                            <div className="rounded-2xl border border-rose-200/15 bg-[#340e21]/90 p-5">
                                <h3 className="font-serif-display text-base font-semibold text-white">
                                    Gun Milan (36 Points)
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-rose-100/80">
                                    Calculate 8 marital compatibility kootas (Varna, Vashya, Tara, Yoni, Maitri, Gana, Bhakoot, Nadi).
                                </p>
                                <Link
                                    href="/gun-milan"
                                    className="mt-3 inline-block text-xs font-semibold text-[#fda4af] underline underline-offset-4 hover:text-white"
                                >
                                    Calculate Gun Milan &rarr;
                                </Link>
                            </div>
                        </div>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* FAQ Section */}
                    <div>
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Frequently Asked Questions About FLAMES Percentage
                        </h2>
                        <div className="mt-6 space-y-4">
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="flex items-center gap-2 text-base font-semibold text-[#260917]">
                                    <HelpCircle size={18} strokeWidth={1.5} className="shrink-0 text-[#be185d]" />
                                    How does the FLAMES calculator percentage determine compatibility?
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                    The tool calculates letter overlap, determines the modular remainder across the FLAMES acronym,
                                    and applies a harmonic affinity formula to output a precise 0% to 100% score.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="flex items-center gap-2 text-base font-semibold text-[#260917]">
                                    <HelpCircle size={18} strokeWidth={1.5} className="shrink-0 text-[#be185d]" />
                                    What does an &ldquo;Enemies&rdquo; percentage mean?
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                    An Enemies score (typically 35% to 55%) does not indicate real-world hostility. In game folklore,
                                    it represents strong opposing personalities with high friction and intense sparks.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="flex items-center gap-2 text-base font-semibold text-[#260917]">
                                    <HelpCircle size={18} strokeWidth={1.5} className="shrink-0 text-[#be185d]" />
                                    Can nicknames be used instead of official legal names?
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                    Yes. Since FLAMES is based on name phonetics and letter frequencies, testing both your official names
                                    and your everyday pet names offers fun, varying perspectives.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="flex items-center gap-2 text-base font-semibold text-[#260917]">
                                    <HelpCircle size={18} strokeWidth={1.5} className="shrink-0 text-[#be185d]" />
                                    Is this love percentage test completely free?
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                    Yes. Our tool is 100% free with unlimited tests and zero account registration required.
                                </p>
                            </div>
                        </div>
                    </div>
                </article>
            </div>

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
    );
}
