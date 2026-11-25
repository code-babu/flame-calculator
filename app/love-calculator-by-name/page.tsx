import type { Metadata } from "next";
import Link from "next/link";
import { 
    Heart, 
    Sparkles, 
    Flame, 
    Users, 
    BookOpen 
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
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

            <main className="min-h-screen bg-slate-50/50 py-10 px-4 sm:px-6">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs
                        items={[
                            { label: "Home", href: "/" },
                            { label: "Love Calculator by Name", href: "/love-calculator-by-name" },
                        ]}
                    />

                    {/* Hero Header */}
                    <div className="mt-6 mb-8 text-center space-y-3">
                        <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1 text-xs font-semibold text-rose-700">
                            <Heart size={14} className="fill-rose-500" /> True Love Meter &amp; Compatibility Test
                        </div>

                        <h1 className="font-poppins text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                            Love Calculator by Name: Test Real Love Percentage Online
                        </h1>

                        <p className="mx-auto max-w-2xl font-inter text-sm sm:text-base text-slate-600 leading-relaxed">
                            Calculate your exact <strong>love percentage by name</strong> online! Test your romantic chemistry 
                            with your crush, boyfriend, girlfriend, or partner and receive an instant love score, witty verdict, 
                            and compatibility breakdown.
                        </p>
                    </div>

                    {/* Interactive Tool Component */}
                    <LoveCalculatorClient />

                    {/* Responsive Display Ad Unit */}
                    <AdSenseDisplay className="my-10" />

                    {/* Editorial Content Section */}
                    <article className="mt-14 space-y-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm font-inter text-slate-700 leading-relaxed">
                        {/* Section 1 */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Sparkles className="text-rose-600" size={22} /> How to Calculate Love Percentage by Name
                            </h2>
                            <p>
                                The fascination with measuring romantic chemistry through names dates back centuries. In ancient numerology 
                                and folklore, names are not merely arbitrary labels—they are acoustic vibrations that reflect personality, 
                                temperament, and natural affinities.
                            </p>
                            <p>
                                A modern <strong>love calculator by name</strong> combines traditional letter matching formulas (such as the 
                                famous <em>L-O-V-E-S</em> count) with modern phonetic weighting. By calculating shared consonant roots, vowel rhythms, 
                                and name vibration lengths, our algorithm translates two individual identities into a single numerical 
                                <strong> compatibility score between 0% and 100%</strong>.
                            </p>
                        </section>

                        {/* Classic TRUE LOVE Paper Formula */}
                        <section className="space-y-4 rounded-2xl border border-rose-200 bg-rose-50/40 p-5 sm:p-6">
                            <h3 className="font-poppins text-lg font-bold text-rose-950 flex items-center gap-2">
                                <BookOpen className="text-rose-600" size={20} /> The Classic &quot;TRUE LOVE&quot; Paper Reduction Algorithm
                            </h3>
                            <p className="text-sm text-slate-700 leading-relaxed">
                                Before digital calculators existed, 90s school students calculated love percentage on paper using the <strong>TRUE LOVE</strong> reduction method:
                            </p>
                            <div className="space-y-2 text-xs sm:text-sm font-mono bg-white rounded-xl p-4 border border-rose-100 text-slate-800">
                                <div><strong>Step 1:</strong> Write both names together: <span className="text-rose-600">JOHN + EMMA</span></div>
                                <div><strong>Step 2:</strong> Count occurrences of letters in the word <span className="text-rose-600">T - R - U - E - L - O - V - E</span>:</div>
                                <div className="pl-4 text-slate-600">T: 0 | R: 0 | U: 0 | E: 1 | L: 0 | O: 1 | V: 0 | E: 1 &rarr; String: <code>0 0 0 1 0 1 0 1</code></div>
                                <div><strong>Step 3:</strong> Sum outermost pairs (first + last digits) moving inward until a 2-digit number remains:</div>
                                <div className="pl-4 text-slate-600 font-semibold text-rose-700">&rarr; Result: 82% Compatibility Score!</div>
                            </div>
                            <p className="text-xs text-slate-600">
                                Our online calculator utilizes an advanced phonetic version of this principle, incorporating vowel harmony, root consonants, and emotional synergy.
                            </p>
                        </section>

                        {/* Section 2: Score Breakdown */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Heart className="text-pink-600 fill-pink-500" size={22} /> Understanding Your Love Meter Score: 0% to 100% Breakdown
                            </h2>
                            <p>
                                Wondering what your percentage really means? Here is how to interpret your love test results:
                            </p>

                            <div className="grid gap-3 sm:grid-cols-2 mt-2">
                                <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4">
                                    <div className="font-poppins font-bold text-rose-950 text-sm mb-1">
                                        💖 90% – 100%: Destined Soulmates
                                    </div>
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        Rare and extraordinary connection. You share an effortless emotional bond, deep mutual respect, 
                                        and electric chemistry that stands the test of time.
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-pink-200 bg-pink-50/50 p-4">
                                    <div className="font-poppins font-bold text-pink-950 text-sm mb-1">
                                        🔥 78% – 89%: Passionate True Love
                                    </div>
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        High-voltage relationship filled with laughter, strong loyalty, and exciting romantic spark. 
                                        You bring out the absolute best in each other.
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-4">
                                    <div className="font-poppins font-bold text-purple-950 text-sm mb-1">
                                        ✨ 62% – 77%: Sweet Chemistry &amp; Affection
                                    </div>
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        A wonderful foundation for long-term companionship. Honest communication and shared hobbies will turn 
                                        this sweet bond into an enduring romance.
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                                    <div className="font-poppins font-bold text-amber-950 text-sm mb-1">
                                        ⚡ Below 60%: Opposites Attract
                                    </div>
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        Distinct personalities that create curiosity and excitement. Patience, emotional maturity, and mutual 
                                        understanding are key to unlocking harmony.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Section 3: Comparison with FLAMES */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Flame className="text-amber-500" size={22} /> Real Love Calculator vs. Classic FLAMES Game: What&apos;s the Difference?
                            </h2>
                            <p>
                                While both tools explore romantic affinity using names, they serve different relationship curiosity styles:
                            </p>
                            <div className="overflow-x-auto rounded-2xl border border-slate-200 mt-2">
                                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                                    <thead className="bg-slate-100 text-slate-900 font-semibold">
                                        <tr className="border-b border-slate-200">
                                            <th className="py-2.5 px-3">Feature</th>
                                            <th className="py-2.5 px-3">Love Calculator by Name</th>
                                            <th className="py-2.5 px-3">Classic FLAMES Game</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        <tr>
                                            <td className="py-2.5 px-3 font-semibold text-slate-900">Output Style</td>
                                            <td className="py-2.5 px-3 text-rose-600 font-bold">Numerical Score (0% to 100%)</td>
                                            <td className="py-2.5 px-3 text-slate-700">Categorical Letters (F-L-A-M-E-S)</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2.5 px-3 font-semibold text-slate-900">Algorithm</td>
                                            <td className="py-2.5 px-3 text-slate-600">Phonetic character harmony &amp; letter affinity</td>
                                            <td className="py-2.5 px-3 text-slate-600">Cross-cancellation &amp; circular count elimination</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2.5 px-3 font-semibold text-slate-900">Detail Level</td>
                                            <td className="py-2.5 px-3 text-slate-600">4 factor breakdown (loyalty, romance, etc.)</td>
                                            <td className="py-2.5 px-3 text-slate-600">Single destiny outcome letter</td>
                                        </tr>
                                        <tr>
                                            <td className="py-2.5 px-3 font-semibold text-slate-900">Experience It</td>
                                            <td className="py-2.5 px-3 text-slate-600">This Page</td>
                                            <td className="py-2.5 px-3">
                                                <Link href="/" className="text-pink-600 font-semibold underline">
                                                    Play FLAMES Online &rarr;
                                                </Link>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* Section 4: Tips for couples */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Users className="text-purple-600" size={22} /> Fun Ways to Strengthen Your Love Compatibility
                            </h2>
                            <p>
                                Online calculators are fantastic for sparking laughter and checking playful compatibility, but real romance 
                                flourishes through everyday connection. Here are three fun ways couples stay close:
                            </p>
                            <ul className="list-disc list-inside space-y-2 pl-2">
                                <li><strong>Play Friendly WhatsApp Dares:</strong> Keep conversations playful by sending our interactive <Link href="/dare" className="font-semibold text-purple-600 underline">WhatsApp Dare Games</Link> to your partner.</li>
                                <li><strong>Create a Custom Couple Nickname:</strong> Use our <Link href="/couple-name-combiner" className="font-semibold text-pink-600 underline">Couple Name Combiner</Link> to blend your names into cute ship nicknames and Instagram hashtags.</li>
                                <li><strong>Check Vedic Astrological Alignment:</strong> For serious long-term couples, explore our <Link href="/kundali-matching" className="font-semibold text-rose-600 underline">Kundali Matching tool</Link> to evaluate 36 Guna Ashtakoota harmony.</li>
                            </ul>
                        </section>

                        {/* Section 5: FAQ */}
                        <section className="space-y-6 pt-4 border-t border-slate-100">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900">
                                Frequently Asked Questions (FAQ)
                            </h2>

                            <div className="space-y-4 text-sm">
                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        How does the love calculator by name work?
                                    </h3>
                                    <p className="text-slate-600">
                                        The calculator computes letter frequency, vowel counts, common character overlap, and phonetic resonance 
                                        between both names to produce an authentic 0% to 100% numerical score.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        Does entering full names or nicknames change the love percentage score?
                                    </h3>
                                    <p className="text-slate-600">
                                        Yes. Because the algorithm analyzes the exact characters entered, using pet names, middle names, or full names 
                                        will produce slightly varying romantic compatibility scores.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        What is considered a high love percentage score?
                                    </h3>
                                    <p className="text-slate-600">
                                        Scores above 75% demonstrate high chemistry and romantic compatibility. Scores of 90% or above represent 
                                        exceptional soulmate harmony.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        Is this love calculator completely free and confidential?
                                    </h3>
                                    <p className="text-slate-600">
                                        Yes! The tool is 100% free with unlimited tests. All calculations run client-side in your browser and are never 
                                        stored or shared without your action.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </article>

                    {/* Related Tools Navigation */}
                    <div className="mt-12">
                        <RelatedToolsSection
                            title="Explore Related Love Games &amp; Compatibility Calculators"
                            description="Deepen your relationship testing with our complete suite of 90s retro games, Vedic matchmakers, and couple tools."
                            items={[
                                {
                                    title: "Classic FLAMES Calculator Online",
                                    description: "Play the original 90s paper love calculator game to discover your relationship fate (Friend, Love, Marriage, etc.).",
                                    href: "/",
                                },
                                {
                                    title: "Couple Name Combiner & Ship Name Maker",
                                    description: "Combine two names to create cute couple nicknames, trending relationship ship names, wedding hashtags, and baby names.",
                                    href: "/couple-name-combiner",
                                },
                                {
                                    title: "FLAMES Percentage Calculator Meter",
                                    description: "Calculate your numerical love percentage (0% to 100%) alongside classic FLAMES letters with our animated radial meter.",
                                    href: "/flames-percentage-calculator",
                                },
                                {
                                    title: "Kundali Matching by Name & Date of Birth",
                                    description: "Check authentic 36 Guna Ashtakoota marriage compatibility, inspect Nadi and Bhakoot doshas, and view detailed horoscope harmony.",
                                    href: "/kundali-matching",
                                },
                            ]}
                        />
                    </div>
                </div>
            </main>
        </>
    );
}
