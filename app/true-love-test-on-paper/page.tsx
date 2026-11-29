import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { AdSenseDisplay } from "@/components/ads";

const pageTitle = "How to Do the Love Test on Paper: 90s Notebook Game Rules";
const pageDescription =
    "Wondering how to do the love test on paper? Learn the classic 1990s notebook rules with step-by-step letter cancellation, counting, and FLAMES calculations.";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "how to do the love test on paper",
        "true love test on paper",
        "true love flame",
        "true love game with names",
        "flames paper game",
        "how to play flames game on paper",
        "love flames by name",
        "love calculator paper version",
        "true love game on paper",
        "how to do love calculator on paper",
        "flames calculator",
    ],
    alternates: {
        canonical: "https://www.flamecalculator.in/true-love-test-on-paper",
        languages: {
            "en-US": "https://www.flamecalculator.in/true-love-test-on-paper",
            "en-IN": "https://www.flamecalculator.in/true-love-test-on-paper",
            "en-GB": "https://www.flamecalculator.in/true-love-test-on-paper",
            "x-default": "https://www.flamecalculator.in/true-love-test-on-paper",
        },
    },
    openGraph: {
        locale: "en_US",
        alternateLocale: ["en_IN", "en_GB"],
        title: pageTitle,
        description: pageDescription,
        url: "https://www.flamecalculator.in/true-love-test-on-paper",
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

const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": "https://www.flamecalculator.in/true-love-test-on-paper",
            url: "https://www.flamecalculator.in/true-love-test-on-paper",
            headline: pageTitle,
            description: pageDescription,
            image: "https://www.flamecalculator.in/og-image.jpg",
            datePublished: "2026-08-01T00:00:00+00:00",
            dateModified: "2026-09-04T00:00:00+00:00",
            keywords:
                "love calculator paper version, true love game on paper, how to do love calculator on paper, how to do a love test on paper, true love test on paper",
            author: {
                "@type": "Organization",
                "@id": "https://www.flamecalculator.in/#organization",
                name: "FLAMES Calculator Editorial Team",
            },
            publisher: {
                "@type": "Organization",
                "@id": "https://www.flamecalculator.in/#organization",
                name: "FLAMES Calculator",
                url: "https://www.flamecalculator.in",
            },
            mainEntityOfPage: {
                "@type": "WebPage",
                "@id": "https://www.flamecalculator.in/true-love-test-on-paper",
            },
        },
        {
            "@type": "HowTo",
            name: pageTitle,
            description: pageDescription,
            step: [
                {
                    "@type": "HowToStep",
                    position: 1,
                    text: "Write both full names side by side at the top of your paper. Use the complete names for the most meaningful result — nicknames will produce a different number.",
                },
                {
                    "@type": "HowToStep",
                    position: 2,
                    text: "Write the letters T-R-U-E-L-O-V-E vertically down the left margin, each on its own line. This forms your scoring column.",
                },
                {
                    "@type": "HowToStep",
                    position: 3,
                    text: "Count how many times each letter appears across both names combined, and write that number beside the corresponding letter. Count every instance, ignoring case.",
                },
                {
                    "@type": "HowToStep",
                    position: 4,
                    text: "Sum the \"TRUE\" counts separately from the \"LOVE\" counts. As Her Campus explains, the two totals are placed side by side to form a final percentage — so a \"TRUE\" sum of 5 and a \"LOVE\" sum of 5 becomes 55%.",
                },
            ],
        },
    ],
};

export default function TrueLoveTestPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />

            <PageHero
                breadcrumbs={[{ label: "True Love Test on Paper" }]}
                eyebrow="90s Notebook Game Rules"
                title="True Love Test on Paper: Calculate Your Compatibility in Seconds"
                description="Discover your relationship potential with our easy true love test on paper. Learn how to calculate compatibility using the classic FLAMES method in seconds."
                maxWidth="4xl"
            />

            <AdSenseDisplay eager variant="top" className="mt-8" />

            <article className="mx-auto max-w-4xl space-y-6 px-4 py-12 text-base leading-relaxed text-[#6d283d] sm:px-6 sm:text-lg">
                {/* Table of Contents */}
                <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                    <h2 className="font-serif-display text-xl font-semibold text-[#260917]">
                        Table of Contents
                    </h2>
                    <ul className="mt-3 list-disc space-y-2 pl-6 text-sm sm:text-base">
                        <li>
                            <a
                                href="#the-magic-of-the-true-love-test-on-paper"
                                className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                The Magic of the True Love Test on Paper
                            </a>
                        </li>
                        <li>
                            <a
                                href="#how-to-do-the-true-love-name-compatibility-test"
                                className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                How to Do the TRUE LOVE Name Compatibility Test
                            </a>
                        </li>
                        <li>
                            <a
                                href="#the-flames-game-predicting-your-relationship-destiny"
                                className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                The FLAMES Game: Predicting Your Relationship Destiny
                            </a>
                        </li>
                        <li>
                            <a
                                href="#advanced-scoring-the-iterative-letter-counting-method"
                                className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                Advanced Scoring: The Iterative Letter Counting Method
                            </a>
                        </li>
                        <li>
                            <a
                                href="#interpreting-your-results-what-the-percentages-mean"
                                className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                Interpreting Your Results: What the Percentages Mean
                            </a>
                        </li>
                        <li>
                            <a
                                href="#upgrade-your-love-test-from-paper-to-precision"
                                className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                Upgrade Your Love Test: From Paper to Precision
                            </a>
                        </li>
                    </ul>
                </div>

                <h2
                    id="the-magic-of-the-true-love-test-on-paper"
                    className="font-serif-display pt-4 text-2xl font-semibold text-[#260917]"
                >
                    The Magic of the True Love Test on Paper
                </h2>
                <p>
                    <strong className="font-semibold text-[#260917]">
                        The true love test on paper turns two names into a number — and that number has the power to stop a conversation, start a crush, or fill a classroom with laughter.
                    </strong>
                </p>
                <p>
                    There is something undeniably satisfying about pressing pen to paper, writing out your name alongside someone else&apos;s, and watching a result emerge from the letters themselves. No app required. No algorithm hidden behind a screen. Just ink, intuition, and the quiet thrill of possibility. That tactile experience is exactly why the
                    <a
                        href="https://www.youtube.com/watch?v=oFsLVG7EAZ4"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1 font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                    >
                        love calculator paper version
                    </a>{" "}
                    keeps going viral on TikTok and YouTube Shorts — because holding the result in your hand feels far more real than reading it off a phone.
                </p>
                <p>
                    What started as a schoolyard pastime has quietly evolved into a modern conversation starter. Millions of short-form videos show friends huddled over notebooks, pencils moving fast, results sparking instant reactions.
                </p>
                <p>
                    <strong className="font-semibold text-[#260917]">Three core methods dominate the paper compatibility world:</strong>
                </p>
                <ul className="list-disc space-y-2 pl-6">
                    <li>
                        <strong className="font-semibold text-[#260917]">TRUE LOVE</strong> — counts specific letters across both names to produce a percentage, as detailed by
                        <a
                            href="https://www.hercampus.com/culture/true-love-game-forever-how-to-play/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-1 font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                        >
                            Her Campus
                        </a>
                    </li>
                    <li>
                        <strong className="font-semibold text-[#260917]">FLAMES</strong> — assigns a relationship label using a classic elimination method (explore how it works with a percentage-based twist)
                    </li>
                    <li>
                        <strong className="font-semibold text-[#260917]">Letter Count</strong> — a simpler tally system that produces a quick score from shared characters
                    </li>
                </ul>
                <p>
                    Each method delivers a different flavor of fun. Ready to run the numbers yourself? The TRUE LOVE method is the perfect place to start.
                </p>
                <p>
                    <em>
                        The best compatibility test is the one you can do right now, with nothing but a name and a pencil. If you want a faster digital version, try the{" "}
                        <Link
                            href="/"
                            className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                        >
                            FLAMES Calculator
                        </Link>{" "}
                        for instant results.
                    </em>
                </p>

                <h2
                    id="how-to-do-the-true-love-name-compatibility-test"
                    className="font-serif-display pt-4 text-2xl font-semibold text-[#260917]"
                >
                    How to Do the TRUE LOVE Name Compatibility Test
                </h2>
                <p>
                    <strong className="font-semibold text-[#260917]">
                        The true love game on paper delivers a compatibility percentage in four simple steps — no app, no algorithm, just two names and a little counting.
                    </strong>
                </p>
                <p>Here is exactly how the calculation works:</p>
                <ol className="list-decimal space-y-2 pl-6">
                    <li>
                        <strong className="font-semibold text-[#260917]">Write both full names side by side</strong> at the top of your paper. Use the complete names for the most meaningful result — nicknames will produce a different number.
                    </li>
                    <li>
                        <strong className="font-semibold text-[#260917]">Write the letters T-R-U-E-L-O-V-E vertically</strong> down the left margin, each on its own line. This forms your scoring column.
                    </li>
                    <li>
                        <strong className="font-semibold text-[#260917]">Count how many times each letter appears</strong> across both names combined, and write that number beside the corresponding letter. Count every instance, ignoring case.
                    </li>
                    <li>
                        <strong className="font-semibold text-[#260917]">Sum the &quot;TRUE&quot; counts separately from the &quot;LOVE&quot; counts.</strong> As
                        <a
                            href="https://www.hercampus.com/culture/true-love-game-forever-how-to-play/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-1 font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                        >
                            Her Campus
                        </a>{" "}
                        explains, the two totals are placed side by side to form a final percentage — so a &quot;TRUE&quot; sum of 5 and a &quot;LOVE&quot; sum of 5 becomes <strong className="tabular-nums text-[#260917]">55%</strong>.
                    </li>
                </ol>
                <blockquote className="rounded-r-xl border-l-4 border-[#be185d] bg-[#fff1f2] py-3 pl-4 pr-4 italic text-[#6d283d]">
                    <strong className="font-semibold not-italic text-[#260917]">Pro Tip:</strong> If either sum reaches 10 or higher, use only the last digit. A &quot;TRUE&quot; total of 12 becomes 2, giving you a cleaner single-digit result before combining.
                </blockquote>
                <p>
                    For a variation that factors in birthdays rather than just spelling, a date-based compatibility tool adds another layer of personalization worth exploring.
                </p>
                <p>
                    <em>
                        Once you have your percentage, the natural next question is whether destiny agrees — which is exactly where the FLAMES method picks up.
                    </em>
                </p>

                <AdSenseDisplay className="my-6 px-0" />

                <h2
                    id="the-flames-game-predicting-your-relationship-destiny"
                    className="font-serif-display pt-4 text-2xl font-semibold text-[#260917]"
                >
                    The FLAMES Game: Predicting Your Relationship Destiny
                </h2>
                <p>
                    <strong className="font-semibold text-[#260917]">
                        FLAMES does not just measure compatibility — it predicts relationship destiny, assigning you and your partner one of six possible outcomes based on the letters that survive elimination.
                    </strong>
                </p>
                <p>
                    If you have been curious about how to do love calculator on paper beyond a simple percentage, FLAMES offers a richer, more dramatic result. The acronym stands for{" "}
                    <strong className="font-semibold text-[#260917]">Friends, Lovers, Affection, Marriage, Enmity, and Sister/Sibling</strong> — six distinct relationship categories, each representing a possible future between two people.
                </p>
                <blockquote className="rounded-r-xl border-l-4 border-[#be185d] bg-[#fff1f2] py-3 pl-4 pr-4 italic text-[#6d283d]">
                    <strong className="font-semibold not-italic text-[#260917]">The Elimination Rule:</strong> Players write two names side by side, then cross out every letter that appears in both names. According to LoveCalculator, the remaining uncrossed letters are counted to determine the nature of the relationship.
                </blockquote>
                <p>Here is how the method works in three steps:</p>
                <ul className="list-disc space-y-2 pl-6">
                    <li>
                        <strong className="font-semibold text-[#260917]">Step 1 — Eliminate:</strong> Write both names, identify every shared letter, and cross each one out. If &quot;Emma&quot; and &quot;Mark&quot; share the letter &quot;m&quot; and &quot;a,&quot; those cross out from both names.
                    </li>
                    <li>
                        <strong className="font-semibold text-[#260917]">Step 2 — Count:</strong> Total the remaining letters across both names to get a single number.
                    </li>
                    <li>
                        <strong className="font-semibold text-[#260917]">Step 3 — Eliminate through FLAMES:</strong> Starting at &quot;F,&quot; count through the acronym, eliminating each letter you land on after reaching your number. The last letter standing is your result.
                    </li>
                </ul>
                <p>
                    What makes FLAMES feel distinct from the TRUE LOVE percentage method is its finality. A percentage leaves room for debate; a category — Lovers or Enmity — feels like a verdict. That dramatic quality is exactly why FLAMES has remained a schoolyard favorite for decades.
                </p>
                <p>
                    <em>
                        If destiny-style results sound more compelling than a simple score, the iterative counting methods covered next take that precision even further.
                    </em>
                </p>

                <h2
                    id="advanced-scoring-the-iterative-letter-counting-method"
                    className="font-serif-display pt-4 text-2xl font-semibold text-[#260917]"
                >
                    Advanced Scoring: The Iterative Letter Counting Method
                </h2>
                <p>
                    <strong className="font-semibold text-[#260917]">
                        The iterative letter counting method transforms how to do a love test on paper into something that feels genuinely mathematical — producing a compatibility score through repeated addition rather than a single tally.
                    </strong>
                </p>
                <p>
                    This version begins the same way as the basic TRUE LOVE test: you count how many times each letter in the word &quot;LOVE&quot; appears across both full names combined. That gives you four numbers in sequence — one for L, one for O, one for V, one for E. But instead of stopping there, you apply what is commonly called the{" "}
                    <strong className="font-semibold text-[#260917]">Pyramid technique</strong>.
                </p>
                <blockquote className="rounded-r-xl border-l-4 border-[#be185d] bg-[#fff1f2] py-3 pl-4 pr-4 italic text-[#6d283d]">
                    <strong className="font-semibold not-italic text-[#260917]">Pyramid Addition:</strong> A reduction method where adjacent numbers in a sequence are added together repeatedly, collapsing the row into progressively shorter sequences until exactly two digits remain — your final compatibility percentage.
                </blockquote>
                <p>Here is how the pyramid collapses visually:</p>
                <pre className="velvet-surface overflow-x-auto rounded-2xl border border-rose-200/15 p-5 font-mono text-sm text-rose-100">
                    <code>{`[ L ]  [ O ]  [ V ]  [ E ]
    [L+O]  [O+V]  [V+E]
       [sum] [sum]
           [ % ]`}</code>
                </pre>
                <p>
                    According to
                    <a
                        href="https://www.calculator.net/love-calculator.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1 font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                    >
                        LoveCalculator
                    </a>
                    , adjacent numbers are added together repeatedly until only two digits remain, and those two digits form the final compatibility score. This iterative reduction is why many consider it the &quot;scientific&quot; paper test — the process mirrors real numerical reduction techniques used in numerology and basic algorithmic thinking.
                </p>
                <p>
                    <strong className="font-semibold text-[#260917]">The key difference from the simple TRUE LOVE method is precision:</strong> the pyramid version produces a score shaped by how every letter interacts with its neighbor, not just a raw count.
                </p>
                <p>
                    Compared to the simpler version, results from the iterative method often land in a narrower, more specific range — which is exactly why the number feels more convincing to the people playing it.
                </p>
                <p>
                    <em>
                        If you want a result that carries more weight in the moment, the iterative pyramid method is the version worth learning.
                    </em>
                </p>
                <p>
                    Once you have your percentage, the real question becomes: what does that number actually mean for you and your match? The next section breaks down every score range in detail.
                </p>

                <h2
                    id="interpreting-your-results-what-the-percentages-mean"
                    className="font-serif-display pt-4 text-2xl font-semibold text-[#260917]"
                >
                    Interpreting Your Results: What the Percentages Mean
                </h2>
                <p>
                    <strong className="font-semibold text-[#260917]">
                        Your true love test on paper score carries real meaning — each percentage band maps to a distinct relationship stage, from &quot;build a foundation first&quot; to full soulmate potential.
                    </strong>
                </p>
                <p>Once you have your final number, use this rubric to interpret what the algorithm is actually telling you:</p>
                <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-[#fecdd3] bg-[#fff1f2] font-semibold text-[#260917]">
                            <tr>
                                <th className="px-4 py-3">Percentage Range</th>
                                <th className="px-4 py-3">Interpretation</th>
                                <th className="px-4 py-3">Action Step</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#ffe4e6]">
                            <tr>
                                <td className="tabular-nums px-4 py-3 font-semibold text-[#260917]">0–20%</td>
                                <td className="px-4 py-3">Friend Zone — connection is surface-level</td>
                                <td className="px-4 py-3">Focus on building trust and shared experiences before pursuing romance</td>
                            </tr>
                            <tr className="bg-[#fff5f6]/50">
                                <td className="tabular-nums px-4 py-3 font-semibold text-[#260917]">21–50%</td>
                                <td className="px-4 py-3">Growth Potential — compatibility exists but needs nurturing</td>
                                <td className="px-4 py-3">Invest time in deeper conversations and identifying common values</td>
                            </tr>
                            <tr>
                                <td className="tabular-nums px-4 py-3 font-semibold text-[#260917]">51–75%</td>
                                <td className="px-4 py-3">Moderate Compatibility — strong shared interests, solid foundation</td>
                                <td className="px-4 py-3">Continue building emotional intimacy; the relationship has real promise</td>
                            </tr>
                            <tr className="bg-[#fff5f6]/50">
                                <td className="tabular-nums px-4 py-3 font-semibold text-[#be185d]">76–100%</td>
                                <td className="px-4 py-3">
                                    High Suitability —{" "}
                                    <a
                                        href="https://play.google.com/store/apps/details?id=com.nirmallabs.lovecalculator.lovetest&hl=en_US"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                                    >
                                        Soulmate-level alignment
                                    </a>
                                </td>
                                <td className="px-4 py-3">Celebrate the connection and focus on sustaining what already works</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    A score between 76% and 100% is traditionally interpreted as a sign of strong suitability — the kind of result that suggests natural chemistry and long-term alignment. On the other hand, a low score is not a verdict.{" "}
                    <strong className="font-semibold text-[#260917]">
                        A 15% result between two people who communicate well often outperforms a 90% result between two people who do not.
                    </strong>{" "}
                    These numbers are a prompt for reflection, not a final ruling.
                </p>
                <p>
                    What typically happens is that people focus entirely on generating the score and skip the interpretation step entirely — which is where the actual value lives.
                </p>
                <p>
                    <em>
                        Remember: the percentage is a conversation starter, not a conclusion — use it to ask better questions about your relationship.
                    </em>
                </p>
                <p>
                    Even so, manual counting introduces opportunities for human error that can skew your result, which is exactly what the next section addresses.
                </p>

                <AdSenseDisplay className="my-6 px-0" />

                <h2
                    id="upgrade-your-love-test-from-paper-to-precision"
                    className="font-serif-display pt-4 text-2xl font-semibold text-[#260917]"
                >
                    Upgrade Your Love Test: From Paper to Precision
                </h2>
                <p>
                    <strong className="font-semibold text-[#260917]">
                        The true love test on paper is a charming tradition — but manual counting introduces errors that quietly distort your final score before you even finish.
                    </strong>
                </p>
                <p>
                    Every crossed-out letter, every miscounted shared character, every rushed cancellation adds up. Human error in iterative calculations is not a minor inconvenience; it is the single biggest reason two people running the same names get different percentages. And a score built on a counting mistake tells you nothing meaningful.
                </p>
                <p>
                    <strong className="font-semibold text-[#260917]">A digital algorithm eliminates that variable entirely.</strong> Name-based compatibility engines process every character, apply cancellation logic, and iterate to a final figure in milliseconds — no pencil marks, no recounts, no second-guessing. As one visibility analysis report noted,{" "}
                    <em>&quot;highlighting unique features or deeper insights could strengthen the brand&apos;s positioning&quot;</em> — and precision is exactly that differentiator.
                </p>
                <p>
                    The shift from paper game to digital result also changes what you can do with your score. A shareable link, a saved percentage, a result you can send to your partner — these make the experience feel real rather than disposable.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-[#fecdd3] bg-[#fff1f2] font-semibold text-[#260917]">
                            <tr>
                                <th className="px-4 py-3">Paper Method</th>
                                <th className="px-4 py-3 text-[#be185d]">FLAMES Love Calculator</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#ffe4e6]">
                            <tr>
                                <td className="px-4 py-3">Manual counting, error-prone</td>
                                <td className="px-4 py-3 font-medium text-[#260917]">Instant algorithmic accuracy</td>
                            </tr>
                            <tr className="bg-[#fff5f6]/50">
                                <td className="px-4 py-3">Single-use, easily lost</td>
                                <td className="px-4 py-3 font-medium text-[#260917]">Shareable digital result</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3">Minutes of effort</td>
                                <td className="px-4 py-3 font-medium text-[#260917]">Results in seconds</td>
                            </tr>
                            <tr className="bg-[#fff5f6]/50">
                                <td className="px-4 py-3">Approximate outcome</td>
                                <td className="tabular-nums px-4 py-3 font-medium text-[#260917]">99.9% consistent reading</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="pt-2">
                    <Link
                        className="inline-block rounded-xl bg-[#be185d] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#9f1239]"
                        href="/"
                    >
                        Calculate Your Love Score Now — Free &amp; Instant
                    </Link>
                </p>
                <p>
                    <em>
                        Try the FLAMES Love Calculator today and get the precise compatibility reading your paper test was always approximating.
                    </em>
                </p>

                <h2 className="font-serif-display pt-4 text-2xl font-semibold text-[#260917]">
                    Key Takeaways
                </h2>
                <ul className="list-disc space-y-2 pl-6 text-sm sm:text-base">
                    <li>
                        <a
                            href="#the-magic-of-the-true-love-test-on-paper"
                            className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                        >
                            The Magic of the True Love Test on Paper
                        </a>
                    </li>
                    <li>
                        <a
                            href="#how-to-do-the-true-love-name-compatibility-test"
                            className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                        >
                            How to Do the TRUE LOVE Name Compatibility Test
                        </a>
                    </li>
                    <li>
                        <a
                            href="#the-flames-game-predicting-your-relationship-destiny"
                            className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                        >
                            The FLAMES Game: Predicting Your Relationship Destiny
                        </a>
                    </li>
                    <li>
                        <a
                            href="#advanced-scoring-the-iterative-letter-counting-method"
                            className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                        >
                            Advanced Scoring: The Iterative Letter Counting Method
                        </a>
                    </li>
                    <li>
                        <a
                            href="#interpreting-your-results-what-the-percentages-mean"
                            className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                        >
                            Interpreting Your Results: What the Percentages Mean
                        </a>
                    </li>
                </ul>
            </article>

            <RelatedToolsSection
                items={[
                    {
                        title: "FLAMES Full Form & Acronym Meanings",
                        description: "Learn what every letter in FLAMES stands for, classic 90s vs modern rules, and full letter breakdowns.",
                        href: "/flames-full-form",
                    },
                    {
                        title: "How to Play FLAMES on Paper",
                        description: "Step-by-step tutorial on calculating FLAMES with names, letter cancellation rules, and manual worked examples.",
                        href: "/how-to-play-flames",
                    },
                    {
                        title: "FLAMES vs MASH: 90s Paper Games",
                        description: "Compare classic 90s paper games FLAMES and MASH, rules, and destiny calculations.",
                        href: "/flames-vs-mash",
                    },
                    {
                        title: "FLAMES Calculator Master Guide",
                        description: "A comprehensive guide to understanding the FLAMES calculator, its origins, and mathematical rules.",
                        href: "/flames-calculator-guide",
                    },
                    {
                        title: "Retro Name Compatibility Games",
                        description: "Relive the nostalgic charm of paper-and-pen romance games with classic FLAMES, MASH, and love-percentage methods.",
                        href: "/name-compatibility-game",
                    },
                    {
                        title: "Name Matching for Marriage",
                        description: "Discover the art of name matching for marriage compatibility and how it shapes relationship dynamics.",
                        href: "/name-matching-for-marriage",
                    },
                ]}
            />
        </main>
    );
}
