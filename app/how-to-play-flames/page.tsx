import { AuthorBox } from "@/components/AuthorBox";
import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Calendar, User, BookOpen, CheckCircle2, Flame, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseVertical } from "@/components/ads";

const pageTitle = "How to Play FLAMES (or Flame): 90s Paper Rules & Step-by-Step Math";
const pageDescription =
    "Learn how to play the classic FLAMES game on paper! Step-by-step letter strikeout rules, counting examples, and how to test any two crush names in 2 minutes.";
const pageUrl = "https://www.flamecalculator.in/how-to-play-flames";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
        keywords: [
        "how to play flame",
        "how to play flames",
        "how do you play flame",
        "how to play flames game on paper",
        "how to do the love test on paper",
        "how to do flames",
        "how to use flames",
        "how to do flames game",
        "how to play the flames game",
        "how to play the game flames",
        "flames game rules",
        "flame rules",
        "how to find flames between two names",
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
            "name": "How do you play the FLAMES (or Flame) game on paper?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Write down two names side by side on notebook paper. Strike out matching letters between both names. Count the total leftover letters (let's say 5). Write F-L-A-M-E-S and count around circularly, eliminating the 5th letter each round until only one letter remains.",
            },
        },
        {
            "@type": "Question",
            "name": "What is the difference between playing FLAME vs FLAMES?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "FLAME uses 5 outcomes (Friends, Love, Affection, Marriage, Enemies). FLAMES adds the 6th letter 'S' for Siblings (classic 90s rule) or Soulmates (modern rule). The elimination counting mechanics are otherwise identical.",
            },
        },
        {
            "@type": "Question",
            "name": "How do you count circularly in FLAMES?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "When counting through the letters F-L-A-M-E-S, you wrap back to the start if your count exceeds the remaining letters. When a letter is struck out, you start counting the next round from the immediate next letter.",
            },
        },
        {
            "@type": "Question",
            "name": "Should I use full names or just first names in FLAMES?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You can use either first names (e.g., 'EMMA' and 'LIAM') or full names with surnames. First names give quick results, while full names increase letter count and add suspense to the elimination rounds.",
            },
        },
    ],
};

export default function HowToPlayFlamesPage() {
    return (
        <main className="min-h-screen bg-slate-50/50 text-slate-800">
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

            {/* Header */}
            <header className="border-b border-pink-100/60 bg-gradient-to-b from-pink-50/70 via-white to-transparent px-5 pb-14 pt-32 sm:pt-36">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs items={[{ label: "How to Play FLAMES" }]} className="mb-6" />

                    <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-pink-600 shadow-2xs">
                        <BookOpen size={14} /> Step-by-Step Tutorial
                    </div>

                    <h1 className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        {pageTitle}
                    </h1>

                    <p className="mt-5 font-inter text-lg leading-relaxed text-slate-600">
                        {pageDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200/60 pt-4 font-inter text-xs text-slate-500">
                        <Link href="/author/danish-khan" className="flex items-center gap-1.5 font-medium text-slate-700 hover:text-pink-600 transition">
                            <User size={14} className="text-pink-500" /> By Danish Khan (Verified Author)
                        </Link>
                        <span className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-pink-500" /> Updated August 2026
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={14} className="text-pink-500" /> 6 min read
                        </span>
                    </div>
                </div>
            </header>

            {/* Content */}
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6">
                <article className="space-y-10 font-inter text-base leading-relaxed text-slate-700 sm:text-lg">
                    {/* Quick Summary Card / Step by Step Definition */}
                    <div className="rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-50/80 via-white to-purple-50/50 p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-lg font-bold text-slate-900">
                            <Sparkles className="text-pink-600" size={20} />
                            <h2 className="text-lg font-bold text-slate-900">How to Play FLAMES Step by Step (Notebook Rules)</h2>
                        </div>
                        <p className="mt-2 text-xs sm:text-sm text-slate-600">
                            Follow these 4 simple steps to calculate the FLAMES relationship score between two names on paper:
                        </p>
                        <ol className="mt-4 space-y-2.5 font-inter text-sm sm:text-base text-slate-700">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-pink-600" />
                                <span><strong>Step 1 (Write Names):</strong> Write your name and your partner&apos;s name side by side. Remove spaces and punctuation marks.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-pink-600" />
                                <span><strong>Step 2 (Strike Common Letters):</strong> Cross out common letters pairwise. One letter in Name 1 strikes out only one matching letter in Name 2.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-pink-600" />
                                <span><strong>Step 3 (Count Leftover Letters):</strong> Count all remaining uncrossed letters across both names together. This total is your count number (N).</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-pink-600" />
                                <span><strong>Step 4 (Circular Elimination):</strong> Count 1 to N circularly through <strong>F-L-A-M-E-S</strong>. Strike out the letter where N lands. Continue counting from the next letter until only 1 letter remains.</span>
                            </li>
                        </ol>
                    </div>

                    {/* Interactive CTA Banner */}
                    <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 p-6 text-white shadow-lg sm:flex-row sm:p-8">
                        <div>
                            <h2 className="font-poppins text-xl font-bold">Skip the manual math?</h2>
                            <p className="mt-1 font-inter text-sm text-pink-100">Use our instant FLAMES calculator with step-by-step visual animation.</p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-poppins text-sm font-bold text-pink-600 shadow-md transition hover:scale-105"
                        >
                            <Flame size={18} className="fill-pink-600 text-pink-600" />
                            Calculate Online Now
                        </Link>
                    </div>

                    {/* Differentiating Cross-Link Card to Math Algorithm Guide */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-pink-200 bg-pink-50/60 p-5 shadow-2xs">
                        <div>
                            <p className="font-poppins text-sm font-bold text-slate-900">Looking for the mathematical algorithm & computer formula?</p>
                            <p className="font-inter text-xs text-slate-600">Explore our full breakdown of modulo-6 counting logic, pseudocode, and 90s game history.</p>
                        </div>
                        <Link
                            href="/flames-calculator-guide"
                            className="inline-flex items-center gap-1.5 shrink-0 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-pink-600 shadow-xs border border-pink-200 hover:bg-pink-100/60 transition"
                        >
                            Read Math Guide →
                        </Link>
                    </div>

                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            What you need to play FLAMES
                        </h2>
                        <p>
                            To play FLAMES manually, you only need three simple things:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>A sheet of paper (or a school notebook margin)</li>
                            <li>A pen or pencil</li>
                            <li>Your name and your partner&apos;s or crush&apos;s name</li>
                        </ul>
                        <p>
                            Alternatively, if you are using an online tool like our{" "}
                            <Link href="/#calculator" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                                FLAMES game online
                            </Link>
                            , you only need to type both names into the input fields to see every step computed in real-time.
                        </p>

                        {/* 90s Childhood Paper Games Callout: US Classrooms & MASH Connection */}
                        <div className="rounded-2xl border border-pink-200 bg-pink-50/70 p-5 shadow-2xs">
                            <h3 className="font-poppins text-base font-bold text-slate-900">
                                90s Childhood Paper Games: Why FLAMES Blew Up in Classrooms
                            </h3>
                            <p className="mt-2 font-inter text-sm text-slate-600 leading-relaxed">
                                Much like the American classroom classic <strong>MASH</strong> (Mansion, Apartment, Shack, House) or fortune-teller cootie catchers, the <strong>FLAMES game on paper</strong> became an international sensation during the 1990s. Popularized in school desks, lunchrooms, and notebooks across the globe (and frequently rediscovered by viral trends on TikTok), this classic paper game requires nothing more than a sheet of lined paper, a pen, and two crushes&apos; names to calculate pairwise cancellation destiny.
                            </p>
                        </div>
                    </section>

                    {/* Section 2: Step by Step */}
                    <section className="space-y-6">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Detailed step-by-step instructions
                        </h2>

                        <div className="space-y-5">
                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                                <h3 className="font-poppins text-xl font-bold text-slate-900">
                                    Step 1: Write down both names
                                </h3>
                                <p className="mt-2 text-slate-600 text-sm sm:text-base">
                                    Write the two names clearly. You can use first names (e.g., &quot;ALEX&quot; and &quot;EMMA&quot;) or full names with last names. Make sure each letter is distinct so you can cancel matching pairs cleanly.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                                <h3 className="font-poppins text-xl font-bold text-slate-900">
                                    Step 2: Cross out matching common letters
                                </h3>
                                <p className="mt-2 text-slate-600 text-sm sm:text-base">
                                    Compare the two names letter by letter. Whenever a letter appears in both names, strike it out in both places.
                                </p>
                                <div className="mt-3 rounded-xl bg-pink-50/70 p-3 font-mono text-sm text-slate-700">
                                    Example: JOHN &amp; JANE &rarr; strike &apos;J&apos; and &apos;N&apos; from both &rarr; John has &apos;OH&apos; (2), Jane has &apos;AE&apos; (2).
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                                <h3 className="font-poppins text-xl font-bold text-slate-900">
                                    Step 3: Count remaining uncancelled letters
                                </h3>
                                <p className="mt-2 text-slate-600 text-sm sm:text-base">
                                    Add up all the letters that were NOT crossed out. In the John &amp; Jane example, 2 + 2 = <strong>4 leftover letters</strong>. This number is your counting key.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                                <h3 className="font-poppins text-xl font-bold text-slate-900">
                                    Step 4: Eliminate letters through FLAMES circularly
                                </h3>
                                <p className="mt-2 text-slate-600 text-sm sm:text-base">
                                    Write the word <strong>FLAMES</strong>. Start counting from &apos;F&apos; up to your count (e.g., 4). The letter you land on is struck out. In the next round, resume counting immediately from the letter after the eliminated one. Repeat until exactly one letter remains.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Responsive Vertical Ad Unit (Carefully Contained) */}
                    <AdSenseVertical className="my-10" />

                    {/* Full Worked Example */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Complete worked example: David &amp; Sarah
                        </h2>
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-3 text-sm sm:text-base text-slate-700">
                            <p><strong>Name 1:</strong> DAVID</p>
                            <p><strong>Name 2:</strong> SARAH</p>
                            <p><strong>Common Letters:</strong> &apos;A&apos; (1 pair cancelled)</p>
                            <p><strong>Leftover in David:</strong> D, V, I, D (4 letters)</p>
                            <p><strong>Leftover in Sarah:</strong> S, R, A, H (4 letters)</p>
                            <p><strong>Total Count:</strong> 4 + 4 = <strong>8</strong></p>

                            <div className="mt-4 rounded-2xl bg-slate-50 p-4 font-mono text-xs sm:text-sm space-y-1.5 text-slate-700">
                                <p>&bull; Round 1: [F, L, A, M, E, S] &rarr; Count 8 &rarr; eliminates &apos;L&apos; (Remaining: F, A, M, E, S)</p>
                                <p>&bull; Round 2: Count 8 starting from A &rarr; eliminates &apos;E&apos; (Remaining: F, A, M, S)</p>
                                <p>&bull; Round 3: Count 8 starting from S &rarr; eliminates &apos;A&apos; (Remaining: F, M, S)</p>
                                <p>&bull; Round 4: Count 8 starting from M &rarr; eliminates &apos;M&apos; (Remaining: F, S)</p>
                                <p>&bull; Round 5: Count 8 starting from S &rarr; eliminates &apos;S&apos; (Remaining: <strong>F</strong>)</p>
                            </div>

                            <div className="mt-4 rounded-xl bg-blue-50 p-3 text-center font-poppins text-sm font-bold text-blue-700">
                                Final Result: David &amp; Sarah = F (Friends) 🤝
                            </div>
                        </div>
                    </section>

                    {/* Acronym Ref */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            What the letters mean
                        </h2>
                        <p>
                            Curious about the full acronym breakdown? Check out our dedicated guide on{" "}
                            <Link href="/flames-full-form" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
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
