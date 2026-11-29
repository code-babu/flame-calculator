import { AuthorBox } from "@/components/AuthorBox";
import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Calendar, User, CheckCircle2, Flame, Sparkles, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay, AdSenseVertical } from "@/components/ads";

const pageTitle = "How to Do FLAMES (or How to Play Flame): Step-by-Step 90s Rules";
const pageDescription =
    "Learn how to do the FLAMES game on paper! Step-by-step letter strikeout rules, counting examples, and how to put FLAMES between two names in 4 easy steps.";
const pageUrl = "https://www.flamecalculator.in/how-to-play-flames";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "how to do flames",
        "how to do flames game",
        "how to put flames between two names",
        "how to do flames love calculator",
        "how to calculate flames",
        "how to check flames",
        "how to play flames",
        "how to play flame",
        "how to play flames game on paper",
        "flames calculation method",
        "how to do the love test on paper",
        "flames paper game",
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
        "@type": "Person",
        name: "Danish Khan",
        url: "https://www.flamecalculator.in/author/danish-khan",
        image: "https://www.flamecalculator.in/authors/danish-khan.jpg",
        jobTitle: "Founder & Lead Algorithm Developer",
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

const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Play FLAMES with Names",
    description: "Step-by-step instructions to play the FLAMES game using two names.",
    step: [
        {
            "@type": "HowToStep",
            position: 1,
            name: "Write Both Names",
            text: "Write down your name and your partner's or crush's name side by side on paper or an input field.",
        },
        {
            "@type": "HowToStep",
            position: 2,
            name: "Strike Out Shared Letters",
            text: "Cross out matching pairs of letters between both names. One matching letter in Name 1 cancels one matching letter in Name 2.",
        },
        {
            "@type": "HowToStep",
            position: 3,
            name: "Count Leftover Letters",
            text: "Count total leftover characters remaining across both names. This number is your elimination count (N).",
        },
        {
            "@type": "HowToStep",
            position: 4,
            name: "Eliminate Letters from F-L-A-M-E-S",
            text: "Count circularly up to N through F-L-A-M-E-S and eliminate the letter where count lands. Repeat from the next letter until 1 remains.",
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
            name: "How to Play FLAMES",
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
            name: "How do you play the FLAMES (or Flame) game on paper?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Write down two names side by side on notebook paper. Strike out matching letters between both names. Count the total leftover letters (let's say 5). Write F-L-A-M-E-S and count around circularly, eliminating the 5th letter each round until only one letter remains.",
            },
        },
        {
            "@type": "Question",
            name: "What is the difference between playing FLAME vs FLAMES?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "FLAME uses 5 outcomes (Friends, Love, Affection, Marriage, Enemies). FLAMES adds the 6th letter 'S' for Siblings (classic 90s rule) or Soulmates (modern rule). The elimination counting mechanics are otherwise identical.",
            },
        },
        {
            "@type": "Question",
            name: "How do you count circularly in FLAMES?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "When counting through the letters F-L-A-M-E-S, you wrap back to the start if your count exceeds the remaining letters. When a letter is struck out, you start counting the next round from the immediate next letter.",
            },
        },
        {
            "@type": "Question",
            name: "Should I use full names or just first names in FLAMES?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "You can use either first names (e.g., 'EMMA' and 'LIAM') or full names with surnames. First names give quick results, while full names increase letter count and add suspense to the elimination rounds.",
            },
        },
    ],
};

export default function HowToPlayFlamesPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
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
                breadcrumbs={[{ label: "How to Play FLAMES" }]}
                eyebrow="Step-by-Step Tutorial"
                title={pageTitle}
                description={pageDescription}
                maxWidth="4xl"
            >
                <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-rose-200/15 pt-4 text-xs text-rose-200/80">
                    <Link
                        href="/author/danish-khan"
                        className="flex items-center gap-1.5 font-medium text-rose-100 transition-colors duration-200 hover:text-white"
                    >
                        <User size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        By Danish Khan (Verified Author)
                    </Link>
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

            {/* Content */}
            <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
                <article className="space-y-10 text-base leading-relaxed text-[#6d283d] sm:text-lg">
                    {/* Quick Summary Card */}
                    <div className="rounded-2xl border border-[#fecdd3] border-l-4 border-l-[#be185d] bg-[#fff1f2] p-6 sm:p-8">
                        <div className="font-serif-display flex items-center gap-2 text-lg font-semibold text-[#260917]">
                            <Sparkles className="text-[#be185d]" size={18} strokeWidth={1.5} />
                            <h2>How to Play FLAMES Step by Step (Notebook Rules)</h2>
                        </div>
                        <p className="mt-2 text-xs text-[#6d283d] sm:text-sm">
                            Follow these 4 simple steps to calculate the FLAMES relationship score between two names on paper:
                        </p>
                        <ol className="mt-4 space-y-2.5 text-sm text-[#6d283d] sm:text-base">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    <strong className="font-semibold text-[#260917]">Step 1 (Write Names):</strong> Write your name and your partner&apos;s name side by side. Remove spaces and punctuation marks.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    <strong className="font-semibold text-[#260917]">Step 2 (Strike Common Letters):</strong> Cross out common letters pairwise. One letter in Name 1 strikes out only one matching letter in Name 2.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    <strong className="font-semibold text-[#260917]">Step 3 (Count Leftover Letters):</strong> Count all remaining uncrossed letters across both names together. This total is your count number (N).
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    <strong className="font-semibold text-[#260917]">Step 4 (Circular Elimination):</strong> Count 1 to N circularly through{" "}
                                    <strong className="font-semibold text-[#260917]">F-L-A-M-E-S</strong>. Strike out the letter where N lands. Continue counting from the next letter until only 1 letter remains.
                                </span>
                            </li>
                        </ol>
                    </div>

                    {/* Interactive CTA Banner */}
                    <div className="velvet-surface flex flex-col items-center justify-between gap-4 rounded-2xl border border-rose-200/15 p-6 text-white sm:flex-row sm:p-8">
                        <div>
                            <h2 className="font-serif-display text-xl font-semibold">Skip the manual math?</h2>
                            <p className="mt-1 text-sm text-rose-100/85">Use our instant FLAMES calculator with step-by-step visual animation.</p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#ffe4e6]"
                        >
                            <Flame size={17} strokeWidth={1.5} className="text-[#be185d]" />
                            Calculate Online Now
                        </Link>
                    </div>

                    {/* Differentiating Cross-Link Card */}
                    <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs sm:flex-row sm:items-center">
                        <div>
                            <p className="text-sm font-semibold text-[#260917]">
                                Looking for the mathematical algorithm &amp; computer formula?
                            </p>
                            <p className="mt-0.5 text-xs text-[#883d52]">
                                Explore our full breakdown of modulo-6 counting logic, pseudocode, and 90s game history.
                            </p>
                        </div>
                        <Link
                            href="/flames-calculator-guide"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#fecdd3] bg-[#fff5f6] px-4 py-2 text-xs font-semibold text-[#be185d] transition-colors duration-200 hover:bg-[#ffe4e6]"
                        >
                            Read Math Guide
                            <ArrowRight size={14} strokeWidth={1.5} />
                        </Link>
                    </div>

                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            What you need to play FLAMES
                        </h2>
                        <p>To play FLAMES manually, you only need three simple things:</p>
                        <ul className="list-disc space-y-2 pl-6">
                            <li>A sheet of paper (or a school notebook margin)</li>
                            <li>A pen or pencil</li>
                            <li>Your name and your partner&apos;s or crush&apos;s name</li>
                        </ul>
                        <p>
                            Alternatively, if you are using an online tool like our{" "}
                            <Link
                                href="/#calculator"
                                className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                FLAMES game online
                            </Link>
                            , you only need to type both names into the input fields to see every step computed in real-time.
                        </p>

                        {/* 90s Childhood Paper Games Callout */}
                        <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-5">
                            <h3 className="font-serif-display text-base font-semibold text-[#260917]">
                                90s Childhood Paper Games: Why FLAMES Blew Up in Classrooms
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                Much like the American classroom classic <strong className="font-semibold text-[#260917]">MASH</strong> (Mansion, Apartment, Shack, House) or fortune-teller cootie catchers, the <strong className="font-semibold text-[#260917]">FLAMES game on paper</strong> became an international sensation during the 1990s. Popularized in school desks, lunchrooms, and notebooks across the globe (and frequently rediscovered by short-form video trends), this classic paper game requires nothing more than a sheet of lined paper, a pen, and two crushes&apos; names to calculate pairwise cancellation destiny.
                            </p>
                        </div>
                    </section>

                    {/* Worked Example: ALEX & EMMA */}
                    <div className="rounded-2xl border border-[#ddd6fe] bg-[#f5f3ff] p-6 shadow-xs sm:p-8">
                        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#6d28d9]">
                            <CheckCircle2 size={15} strokeWidth={1.5} className="text-[#6d28d9]" />
                            Complete Worked Example
                        </div>
                        <h2 className="font-serif-display mb-3 text-xl font-semibold text-[#260917]">
                            Worked Example: How to Put FLAMES Between ALEX and EMMA
                        </h2>
                        <div className="space-y-3 text-sm text-[#6d283d] sm:text-base">
                            <div className="rounded-xl border border-[#ddd6fe] bg-white p-4">
                                <strong className="font-semibold text-[#260917]">Step 1: Write both names</strong>
                                <p className="mt-1 font-mono text-[#260917]">A L E X &nbsp;&bull;&nbsp; E M M A</p>
                            </div>
                            <div className="rounded-xl border border-[#ddd6fe] bg-white p-4">
                                <strong className="font-semibold text-[#260917]">Step 2: Strike matching letter pairs</strong>
                                <p className="mt-1">&bull; &apos;A&apos; in Alex cancels &apos;A&apos; in Emma.</p>
                                <p>&bull; &apos;E&apos; in Alex cancels &apos;E&apos; in Emma.</p>
                                <p className="tabular-nums mt-1 font-mono text-[#be185d]">Alex has: L, X (2) | Emma has: M, M (2)</p>
                            </div>
                            <div className="rounded-xl border border-[#ddd6fe] bg-white p-4">
                                <strong className="font-semibold text-[#260917]">Step 3: Count total leftover letters (N)</strong>
                                <p className="tabular-nums mt-1 text-[#260917]">
                                    2 + 2 = <strong>4 uncrossed letters</strong> (Count N = 4).
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#ddd6fe] bg-white p-4">
                                <strong className="font-semibold text-[#260917]">Step 4: Circular count on F - L - A - M - E - S by 4</strong>
                                <ul className="tabular-nums mt-1.5 list-disc space-y-1 pl-5 text-xs sm:text-sm">
                                    <li>Round 1: 1=F, 2=L, 3=A, <strong>4=M</strong> &rarr; Eliminate <strong>M</strong> (F, L, A, E, S remain).</li>
                                    <li>Round 2: 1=E, 2=S, 3=F, <strong>4=L</strong> &rarr; Eliminate <strong>L</strong> (F, A, E, S remain).</li>
                                    <li>Round 3: 1=A, 2=E, 3=S, <strong>4=F</strong> &rarr; Eliminate <strong>F</strong> (A, E, S remain).</li>
                                    <li>Round 4: 1=A, 2=E, 3=S, <strong>4=A</strong> &rarr; Eliminate <strong>A</strong> (E, S remain).</li>
                                    <li>Round 5: 1=E, 2=S, 3=E, <strong>4=S</strong> &rarr; Eliminate <strong>S</strong>.</li>
                                </ul>
                                <p className="mt-3 font-semibold text-[#dc2626]">
                                    Final Remaining Letter: E &rarr; Enemies (Spicy Chemistry / Opposites Attract!)
                                </p>
                            </div>
                        </div>
                    </div>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 2: Step by Step */}
                    <section className="space-y-5">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Detailed step-by-step instructions
                        </h2>

                        <div className="space-y-4">
                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                                <h3 className="font-serif-display text-xl font-semibold text-[#260917]">
                                    Step 1: Write down both names
                                </h3>
                                <p className="mt-2 text-sm text-[#6d283d] sm:text-base">
                                    Write the two names clearly. You can use first names (e.g., &quot;ALEX&quot; and &quot;EMMA&quot;) or full names with last names. Make sure each letter is distinct so you can cancel matching pairs cleanly.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                                <h3 className="font-serif-display text-xl font-semibold text-[#260917]">
                                    Step 2: Cross out matching common letters
                                </h3>
                                <p className="mt-2 text-sm text-[#6d283d] sm:text-base">
                                    Compare the two names letter by letter. Whenever a letter appears in both names, strike it out in both places.
                                </p>
                                <div className="mt-3 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-3 font-mono text-sm text-[#260917]">
                                    Example: JOHN &amp; JANE &rarr; strike &apos;J&apos; and &apos;N&apos; from both &rarr; John has &apos;OH&apos; (2), Jane has &apos;AE&apos; (2).
                                </div>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                                <h3 className="font-serif-display text-xl font-semibold text-[#260917]">
                                    Step 3: Count remaining uncancelled letters
                                </h3>
                                <p className="tabular-nums mt-2 text-sm text-[#6d283d] sm:text-base">
                                    Add up all the letters that were NOT crossed out. In the John &amp; Jane example, 2 + 2 ={" "}
                                    <strong className="font-semibold text-[#260917]">4 leftover letters</strong>. This number is your counting key.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                                <h3 className="font-serif-display text-xl font-semibold text-[#260917]">
                                    Step 4: Eliminate letters through FLAMES circularly
                                </h3>
                                <p className="mt-2 text-sm text-[#6d283d] sm:text-base">
                                    Write the word <strong className="font-semibold text-[#260917]">FLAMES</strong>. Start counting from &apos;F&apos; up to your count (e.g., 4). The letter you land on is struck out. In the next round, resume counting immediately from the letter after the eliminated one. Repeat until exactly one letter remains.
                                </p>
                            </div>
                        </div>
                    </section>

                    <AdSenseVertical className="my-10" />

                    {/* Full Worked Example: David & Sarah */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Complete worked example: David &amp; Sarah
                        </h2>
                        <div className="tabular-nums space-y-2.5 rounded-2xl border border-[#fecdd3] bg-white p-6 text-sm text-[#6d283d] shadow-xs sm:p-8 sm:text-base">
                            <p><strong className="font-semibold text-[#260917]">Name 1:</strong> DAVID</p>
                            <p><strong className="font-semibold text-[#260917]">Name 2:</strong> SARAH</p>
                            <p><strong className="font-semibold text-[#260917]">Common Letters:</strong> &apos;A&apos; (1 pair cancelled)</p>
                            <p><strong className="font-semibold text-[#260917]">Leftover in David:</strong> D, V, I, D (4 letters)</p>
                            <p><strong className="font-semibold text-[#260917]">Leftover in Sarah:</strong> S, R, A, H (4 letters)</p>
                            <p><strong className="font-semibold text-[#260917]">Total Count:</strong> 4 + 4 = <strong className="text-[#260917]">8</strong></p>

                            <div className="mt-4 space-y-1.5 rounded-2xl border border-[#fecdd3] bg-[#fff5f6] p-4 font-mono text-xs text-[#260917] sm:text-sm">
                                <p>&bull; Round 1: [F, L, A, M, E, S] &rarr; Count 8 &rarr; eliminates &apos;L&apos; (Remaining: F, A, M, E, S)</p>
                                <p>&bull; Round 2: Count 8 starting from A &rarr; eliminates &apos;E&apos; (Remaining: F, A, M, S)</p>
                                <p>&bull; Round 3: Count 8 starting from S &rarr; eliminates &apos;A&apos; (Remaining: F, M, S)</p>
                                <p>&bull; Round 4: Count 8 starting from M &rarr; eliminates &apos;M&apos; (Remaining: F, S)</p>
                                <p>&bull; Round 5: Count 8 starting from S &rarr; eliminates &apos;S&apos; (Remaining: <strong>F</strong>)</p>
                            </div>

                            <div className="mt-4 rounded-xl border border-[#bfdbfe] bg-[#eff6ff] p-3 text-center text-sm font-semibold text-[#1d4ed8]">
                                Final Result: David &amp; Sarah = F (Friends)
                            </div>
                        </div>
                    </section>

                    {/* Acronym Ref */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            What the letters mean
                        </h2>
                        <p>
                            Curious about the full acronym breakdown? Check out our dedicated guide on{" "}
                            <Link
                                href="/flames-full-form"
                                className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                FLAMES Full Form &amp; Letter Meanings
                            </Link>{" "}
                            to explore Friends, Love, Affection, Marriage, Enemies, and Soulmates in depth.
                        </p>
                    </section>

                    <AuthorBox className="mt-12" />
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
