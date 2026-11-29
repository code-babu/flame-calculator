import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Flame, Users, BookOpen } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { LoveCalculatorClient } from "./LoveCalculatorClient";

const pageTitle = "Love Calculator by Name: Test Real Love Percentage (0% to 100%)";
const pageDescription =
    "Calculate your real love percentage by name online! Enter two names to test love compatibility, relationship chemistry, and true soulmate percentage instantly.";
const pageUrl = "https://www.flamecalculator.in/love-calculator-by-name";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "love calculator by name",
        "calculator love by name",
        "calculate love percentage by name",
        "love calculator by name and date of birth",
        "love percentage calculator by name",
        "calculator by love name",
        "real love calculator by name",
        "true love calculator by name",
        "love meter online",
        "love test by name",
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
            name: "Love Calculator by Name",
            item: pageUrl,
        },
    ],
};

const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Love Calculator by Name & Real Love Percentage Meter",
    operatingSystem: "All (Web Browser, iOS, Android, Desktop)",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    applicationCategory: "EntertainmentApplication",
    url: pageUrl,
    description: pageDescription,
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
    },
    featureList: [
        "Instant numerical love percentage calculation (0% to 100%)",
        "Character frequency and vibrational phonetic analysis",
        "Detailed 4-factor breakdown: Emotional, Romance, Communication, Loyalty",
        "Humorous Roast & Hype relationship verdict quote",
        "One-click WhatsApp sharing and couple ship name integration",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Entertainment Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How does the love calculator by name work?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The love calculator uses an algorithmic formula analyzing shared vowels, consonants, letter repetitions (including the classic L-O-V-E-S frequency), and phonetic resonance between two names to produce an authentic 0% to 100% compatibility score.",
            },
        },
        {
            "@type": "Question",
            name: "Does entering full names or nicknames change the love percentage score?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, because the algorithm analyzes the exact letter frequencies and vibrations of the entered text, using your full formal name versus a pet nickname may produce slightly different romantic percentage scores.",
            },
        },
        {
            "@type": "Question",
            name: "What is considered a high love percentage score?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A score above 75% indicates strong mutual chemistry and romantic attraction. A score of 90% or higher is considered a rare soulmate alignment with deep emotional and communicative harmony.",
            },
        },
        {
            "@type": "Question",
            name: "What is the difference between FLAMES game and this love calculator?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The classic FLAMES game is a categorical school game predicting relationship types (Friends, Love, Affection, Marriage, Enemy, Sibling). This Love Calculator provides a fine-grained numerical percentage meter (0% to 100%) with 4 sub-factor breakdown bars.",
            },
        },
        {
            "@type": "Question",
            name: "Is this love calculator completely free and confidential?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, our love calculator is 100% free with unlimited tests. All name calculations are processed securely in your browser and are never stored or shared without your permission.",
            },
        },
    ],
};

const SCORE_BANDS = [
    {
        range: "90% – 100%: Destined Soulmates",
        desc: "Rare connection built on effortless emotional trust, mutual respect, and strong chemistry.",
        bg: "#fff1f2",
        border: "#fecdd3",
        title: "#be185d",
    },
    {
        range: "78% – 89%: Passionate True Love",
        desc: "Warm, energetic bond filled with shared humor, loyalty, and strong romantic spark.",
        bg: "#faf5ff",
        border: "#e9d5ff",
        title: "#7e22ce",
    },
    {
        range: "62% – 77%: Sweet Chemistry & Affection",
        desc: "Steady foundation for companionship where shared interests and honesty deepen affection.",
        bg: "#fffbeb",
        border: "#fde68a",
        title: "#b45309",
    },
    {
        range: "Below 60%: Opposites Attract",
        desc: "Contrasting personalities that spark curiosity and grow stronger through patience.",
        bg: "#eff6ff",
        border: "#bfdbfe",
        title: "#1d4ed8",
    },
] as const;

export default function LoveCalculatorByNamePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
                <PageHero
                    breadcrumbs={[{ label: "Love Calculator by Name" }]}
                    eyebrow="True love meter & compatibility test"
                    title="Love calculator by name: test real love percentage"
                    description="Calculate your love percentage by name online. Test romantic chemistry with your crush or partner and get a 4-factor compatibility breakdown."
                    align="center"
                />

                <div className="mx-auto max-w-4xl px-6 py-10">
                    <LoveCalculatorClient />

                    <AdSenseDisplay eager variant="top" className="my-10" />

                    {/* Editorial Content */}
                    <article className="mt-10 space-y-10 rounded-2xl border border-[#fecdd3] bg-white p-6 leading-relaxed text-[#6d283d] sm:p-10">
                        <section className="space-y-4">
                            <h2 className="flex items-center gap-2 font-serif-display text-2xl font-medium text-[#260917]">
                                <Heart className="text-[#be185d]" size={20} strokeWidth={1.5} />
                                How to calculate love percentage by name
                            </h2>
                            <p>
                                Measuring romantic chemistry through names dates back centuries. In numerology and classroom folklore, names carry acoustic rhythms that reflect personality and natural affinities.
                            </p>
                            <p>
                                This <strong className="font-medium text-[#260917]">love calculator by name</strong> combines traditional letter-matching formulas (such as the classic <span className="font-mono text-sm text-[#be185d]">L-O-V-E-S</span> count) with phonetic weighting to output a deterministic{" "}
                                <strong className="font-medium text-[#260917]">compatibility score from 0% to 100%</strong>.
                            </p>
                        </section>

                        <section className="space-y-4 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-5 sm:p-6">
                            <h3 className="flex items-center gap-2 text-lg font-medium text-[#260917]">
                                <BookOpen className="text-[#be185d]" size={18} strokeWidth={1.5} />
                                The classic &ldquo;TRUE LOVE&rdquo; paper reduction algorithm
                            </h3>
                            <p className="text-sm text-[#6d283d]">
                                Before digital calculators existed, 90s students computed love percentages on paper using the <strong className="font-medium text-[#260917]">TRUE LOVE</strong> reduction method:
                            </p>
                            <div className="space-y-2 rounded-lg border border-[#fecdd3] bg-white p-4 font-mono text-xs text-[#260917] sm:text-sm">
                                <div><strong className="font-medium">Step 1:</strong> Write both names together: <span className="text-[#be185d]">JOHN + EMMA</span></div>
                                <div><strong className="font-medium">Step 2:</strong> Count letter occurrences in <span className="text-[#be185d]">T - R - U - E - L - O - V - E</span>:</div>
                                <div className="pl-4 text-[#6d283d]">T: 0 | R: 0 | U: 0 | E: 1 | L: 0 | O: 1 | V: 0 | E: 1 → <code>0 0 0 1 0 1 0 1</code></div>
                                <div><strong className="font-medium">Step 3:</strong> Sum outer digit pairs inward until a 2-digit percentage remains:</div>
                                <div className="pl-4 font-medium tabular-nums text-[#be185d]">→ Result: 82% compatibility score</div>
                            </div>
                        </section>

                        <AdSenseDisplay className="my-6 px-0" />

                        <section className="space-y-4">
                            <h2 className="flex items-center gap-2 font-serif-display text-2xl font-medium text-[#260917]">
                                <Flame className="text-[#be185d]" size={20} strokeWidth={1.5} />
                                Understanding your score: 0% to 100% breakdown
                            </h2>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {SCORE_BANDS.map((band) => (
                                    <div
                                        key={band.range}
                                        className="rounded-xl border p-4"
                                        style={{ backgroundColor: band.bg, borderColor: band.border }}
                                    >
                                        <div className="text-sm font-medium tabular-nums" style={{ color: band.title }}>
                                            {band.range}
                                        </div>
                                        <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">{band.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-4">
                            <h2 className="font-serif-display text-2xl font-medium text-[#260917]">
                                Love calculator vs classic FLAMES game
                            </h2>
                            <div className="overflow-x-auto rounded-xl border border-[#fecdd3]">
                                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                                    <thead className="bg-[#fff1f2] font-medium text-[#260917]">
                                        <tr className="border-b border-[#fecdd3]">
                                            <th className="px-4 py-3">Feature</th>
                                            <th className="px-4 py-3 text-[#be185d]">Love Calculator by Name</th>
                                            <th className="px-4 py-3">Classic FLAMES Game</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#ffe4e6] tabular-nums">
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-[#260917]">Output style</td>
                                            <td className="px-4 py-3 font-medium text-[#be185d]">Numerical score (0%–100%)</td>
                                            <td className="px-4 py-3">6 categories (F-L-A-M-E-S)</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-[#260917]">Algorithm</td>
                                            <td className="px-4 py-3">Phonetic harmony &amp; letter affinity</td>
                                            <td className="px-4 py-3">Cross-cancellation &amp; circular count</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-[#260917]">Breakdown</td>
                                            <td className="px-4 py-3">4 sub-scores (Emotional, Romance, Comm, Loyalty)</td>
                                            <td className="px-4 py-3">Single destiny letter</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-[#260917]">Try it</td>
                                            <td className="px-4 py-3">This page</td>
                                            <td className="px-4 py-3">
                                                <Link href="/" className="font-medium text-[#be185d] underline underline-offset-4">
                                                    Play FLAMES Online →
                                                </Link>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <AdSenseDisplay className="my-6 px-0" />

                        <section className="space-y-4">
                            <h2 className="flex items-center gap-2 font-serif-display text-2xl font-medium text-[#260917]">
                                <Users className="text-[#be185d]" size={20} strokeWidth={1.5} />
                                More ways to test compatibility
                            </h2>
                            <ul className="list-disc space-y-2 pl-5 text-sm sm:text-base">
                                <li>
                                    <strong className="font-medium text-[#260917]">Play WhatsApp Dares:</strong>{" "}
                                    Send interactive <Link href="/dare" className="font-medium text-[#be185d] underline underline-offset-4">WhatsApp Dare links</Link> to friends or your crush.
                                </li>
                                <li>
                                    <strong className="font-medium text-[#260917]">Create a Ship Name:</strong>{" "}
                                    Use the <Link href="/couple-name-combiner" className="font-medium text-[#be185d] underline underline-offset-4">Couple Name Combiner</Link> to blend two names into nicknames and wedding hashtags.
                                </li>
                                <li>
                                    <strong className="font-medium text-[#260917]">Check Vedic Alignment:</strong>{" "}
                                    Try <Link href="/kundali-matching" className="font-medium text-[#be185d] underline underline-offset-4">Kundali Matching</Link> to evaluate 36 Guna Ashtakoota harmony.
                                </li>
                            </ul>
                        </section>

                        <AdSenseDisplay className="my-6 px-0" />

                        <section className="space-y-4 border-t border-[#ffe4e6] pt-6">
                            <h2 className="font-serif-display text-2xl font-medium text-[#260917]">
                                Frequently asked questions
                            </h2>
                            <div className="space-y-3 text-sm">
                                {faqSchema.mainEntity.map((faq) => (
                                    <div key={faq.name} className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                                        <h3 className="font-medium text-[#260917]">{faq.name}</h3>
                                        <p className="mt-1 text-[#6d283d]">{faq.acceptedAnswer.text}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </article>
                </div>

                <RelatedToolsSection
                    title="Explore related love games & compatibility calculators"
                    description="Test your relationship dynamics with our suite of 90s retro games, Vedic matchmakers, and couple tools."
                    items={[
                        {
                            title: "Classic FLAMES Calculator Online",
                            description: "Play the original 90s paper love calculator game to discover your relationship fate.",
                            href: "/",
                        },
                        {
                            title: "Couple Name Combiner & Ship Name Maker",
                            description: "Combine two names to create couple nicknames, ship names, and wedding hashtags.",
                            href: "/couple-name-combiner",
                        },
                        {
                            title: "FLAMES Calculator Percentage Meter",
                            description: "Calculate your numerical love percentage alongside classic FLAMES letters.",
                            href: "/flames-percentage-calculator",
                        },
                        {
                            title: "Kundali Matching by Name & Date of Birth",
                            description: "Check 36 Guna Ashtakoota marriage compatibility and horoscope harmony.",
                            href: "/kundali-matching",
                        },
                    ]}
                />
            </main>
        </>
    );
}
