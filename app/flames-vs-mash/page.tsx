import type { Metadata } from "next";
import Link from "next/link";
import { 
    Flame, 
    Home, 
    Clock, 
    Calendar, 
    User, 
    Sparkles, 
    CheckCircle2, 
    ArrowRight, 
    Gamepad2,
    HelpCircle
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "FLAMES vs MASH: Which 90s Paper Game Was Better? (Rules & Differences)";
const pageDescription =
    "FLAMES vs MASH: Compare rules, predictions, and nostalgia! Learn how both 90s paper games work, why FLAMES predicts love and MASH predicts life, and who won.";
const pageUrl = "https://www.flamecalculator.in/flames-vs-mash";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "flames vs mash",
        "mash game",
        "flames paper game",
        "90s paper games",
        "mash game rules",
        "games like flames",
        "retro school games",
        "mash vs flames difference",
        "future fortune paper game",
        "childhood notebook games",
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
    datePublished: "2026-08-10T00:00:00+00:00",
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

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "What is the primary difference between FLAMES and MASH?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "FLAMES is a deterministic love compatibility game that analyzes two names through letter elimination to predict relationship dynamic (Friends, Love, Affection, Marriage, Enemies, Soulmates). MASH (Mansion, Apartment, Shack, House) is a broader life-fortune simulation that predicts your future house, spouse, career, car, and number of kids using a spiral counting method.",
            },
        },
        {
            "@type": "Question",
            name: "Can you combine FLAMES and MASH into one game?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes! A beloved 90s school tradition was using FLAMES to test potential crush compatibility first, and then entering the highest-scoring crush into the spouse category of your MASH game board.",
            },
        },
        {
            "@type": "Question",
            name: "Is FLAMES or MASH more mathematically accurate?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "FLAMES is 100% deterministic because the same two names always yield the exact same letter count and result. MASH involves player-drawn spirals or random tally counts, making it a variable, luck-based game.",
            },
        },
    ],
};

export default function FlamesVsMashPage() {
    return (
        <main className="min-h-screen bg-slate-50/50 text-slate-800">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            {/* Header Hero */}
            <header className="border-b border-pink-100/60 bg-gradient-to-b from-purple-50/70 via-white to-transparent px-5 pb-14 pt-32 sm:pt-36">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs items={[{ label: "FLAMES vs MASH Guide" }]} className="mb-6" />

                    <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-purple-700 shadow-2xs">
                        <Gamepad2 size={14} /> 90s Paper Games Battle
                    </div>

                    <h1 className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        FLAMES vs MASH: The Two Giants of 90s School Paper Nostalgia
                    </h1>

                    <p className="mt-5 font-inter text-lg leading-relaxed text-slate-600">
                        In the golden era of classroom paper games, two titans ruled school notebooks: <strong>FLAMES</strong> and <strong>MASH</strong>. While both captured the hearts of teenagers worldwide, they served completely different purposes. Here is the definitive breakdown of how both games work, their rules, mathematics, and cultural legacy.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200/60 pt-4 font-inter text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                            <User size={14} className="text-pink-500" /> FLAMES Editorial Team
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-pink-500" /> Updated September 2026
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={14} className="text-pink-500" /> 6 min read
                        </span>
                    </div>
                </div>
            </header>

            {/* Content Article */}
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6">
                <article className="space-y-12 font-inter text-base leading-relaxed text-slate-700 sm:text-lg">

                    {/* Quick Comparison Card */}
                    <div className="rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-50/70 via-white to-purple-50/60 p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-lg font-bold text-slate-900">
                            <Sparkles className="text-pink-600" size={20} />
                            <span>Quick Verdict: Which Game Should You Play?</span>
                        </div>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-pink-200/80 bg-white p-5 shadow-2xs">
                                <div className="flex items-center gap-2 font-poppins font-bold text-pink-600">
                                    <Flame size={18} />
                                    <span>Play FLAMES if:</span>
                                </div>
                                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                    You have a specific crush or partner in mind and want an authentic, mathematically deterministic relationship outcome (Love, Marriage, Friends, etc.) derived purely from your names.
                                </p>
                                <Link
                                    href="/"
                                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-pink-600 hover:underline"
                                >
                                    Try Online FLAMES Calculator <ArrowRight size={14} />
                                </Link>
                            </div>

                            <div className="rounded-2xl border border-purple-200/80 bg-white p-5 shadow-2xs">
                                <div className="flex items-center gap-2 font-poppins font-bold text-purple-600">
                                    <Home size={18} />
                                    <span>Play MASH if:</span>
                                </div>
                                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                    You want an entertaining story simulation predicting your entire future life: your future home, dream job, luxury car, pet, and how many children you will have with your spouse.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Section 1: Comparison Matrix */}
                    <section className="space-y-6">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Head-to-Head Comparison Matrix
                        </h2>
                        <p>
                            To understand why both games became worldwide school phenomena, let&apos;s compare their foundational mechanics side-by-side:
                        </p>

                        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-slate-200 bg-slate-50 font-poppins font-semibold text-slate-900">
                                    <tr>
                                        <th className="px-5 py-3.5">Feature</th>
                                        <th className="px-5 py-3.5 text-pink-600">FLAMES Game</th>
                                        <th className="px-5 py-3.5 text-purple-600">MASH Game</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 font-inter text-slate-700">
                                    <tr>
                                        <td className="px-5 py-3.5 font-semibold text-slate-900">Full Form</td>
                                        <td className="px-5 py-3.5">Friends, Love, Affection, Marriage, Enemies, Soulmates</td>
                                        <td className="px-5 py-3.5">Mansion, Apartment, Shack, House</td>
                                    </tr>
                                    <tr className="bg-slate-50/40">
                                        <td className="px-5 py-3.5 font-semibold text-slate-900">Primary Goal</td>
                                        <td className="px-5 py-3.5">Couple Name Compatibility</td>
                                        <td className="px-5 py-3.5">Complete Life Fortune Telling</td>
                                    </tr>
                                    <tr>
                                        <td className="px-5 py-3.5 font-semibold text-slate-900">Algorithm Type</td>
                                        <td className="px-5 py-3.5">100% Deterministic (Letter Count)</td>
                                        <td className="px-5 py-3.5">Semi-Random (Spiral Swirl Count)</td>
                                    </tr>
                                    <tr className="bg-slate-50/40">
                                        <td className="px-5 py-3.5 font-semibold text-slate-900">Input Required</td>
                                        <td className="px-5 py-3.5">Two Partner/Crush Names</td>
                                        <td className="px-5 py-3.5">4 categories of 4 choices each</td>
                                    </tr>
                                    <tr>
                                        <td className="px-5 py-3.5 font-semibold text-slate-900">Elimination Rule</td>
                                        <td className="px-5 py-3.5">Circular modulo subtraction (Josephus)</td>
                                        <td className="px-5 py-3.5">Category-by-category circular tally</td>
                                    </tr>
                                    <tr className="bg-slate-50/40">
                                        <td className="px-5 py-3.5 font-semibold text-slate-900">Average Play Time</td>
                                        <td className="px-5 py-3.5">1–2 Minutes</td>
                                        <td className="px-5 py-3.5">5–8 Minutes</td>
                                    </tr>
                                    <tr>
                                        <td className="px-5 py-3.5 font-semibold text-slate-900">Global Origin</td>
                                        <td className="px-5 py-3.5">South Asia, UK, Philippines, Global</td>
                                        <td className="px-5 py-3.5">United States &amp; North America</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Section 2: What is MASH? */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            What is MASH? (Mansion, Apartment, Shack, House)
                        </h2>
                        <p>
                            <strong>MASH</strong> is a paper-and-pencil fortune-telling game that originated in North American schools during the 1970s and exploded in popularity during the 1990s. The name is an acronym for the four core housing types:
                        </p>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 font-poppins text-center font-semibold text-sm">
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-emerald-800">
                                🏰 M - Mansion
                            </div>
                            <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3 text-blue-800">
                                🏢 A - Apartment
                            </div>
                            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-amber-800">
                                🏚️ S - Shack
                            </div>
                            <div className="rounded-xl border border-purple-200 bg-purple-50/60 p-3 text-purple-800">
                                🏡 H - House
                            </div>
                        </div>
                        <p>
                            In MASH, players list 4 categories on paper—usually <strong>Spouse</strong>, <strong>Car</strong>, <strong>Job/Salary</strong>, and <strong>Kids</strong>. In each category, they write 4 options (often including 3 dream picks and 1 hilarious joke pick added by a friend). The host then draws a spiral until the player says &quot;STOP!&quot; Counting the rings of the spiral gives the magic number used to eliminate items until only one remains in each category.
                        </p>

                        {/* Step-by-Step How to Play MASH on Paper */}
                        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-3 font-inter text-sm">
                            <h3 className="font-poppins font-bold text-slate-900 text-base">
                                How to Play MASH on Paper (Step-by-Step):
                            </h3>
                            <ol className="space-y-2 list-decimal list-inside text-slate-700">
                                <li><strong>Write M-A-S-H</strong> at the top of a lined notebook page.</li>
                                <li><strong>Pick 4 or 5 Life Categories:</strong> Classic categories include <em>Spouse</em>, <em>Career</em>, <em>Car/Vehicle</em>, <em>Honeymoon Destination</em>, and <em>Number of Kids</em>.</li>
                                <li><strong>List 4 Options Per Category:</strong> 2 good choices, 1 dream choice, and 1 terrible prank choice provided by your friend (e.g., Car: Ferrari, Honda, Skateboard, Garbage Truck).</li>
                                <li><strong>Draw the Magic Spiral:</strong> Close your eyes while your friend draws a swirl. Yell &quot;STOP!&quot; Count how many lines cross through the center (e.g., 5 rings).</li>
                                <li><strong>Count &amp; Eliminate:</strong> Count through all options by your magic number (5), crossing out each item landed on. When a category has only 1 item remaining, circle it—that is your destiny!</li>
                            </ol>
                        </div>
                    </section>

                    {/* Section 3: What is FLAMES? */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            What is FLAMES? (Friends, Love, Affection, Marriage, Enemies, Soulmates)
                        </h2>
                        <p>
                            Unlike MASH&apos;s open-ended fortune generator, <strong>FLAMES</strong> is laser-focused on <strong>two specific people</strong>. Its brilliance lies in its deterministic mathematics:
                        </p>
                        <ul className="space-y-2.5 font-inter text-base text-slate-700">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-1 shrink-0 text-pink-600" />
                                <span>Write both names on paper.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-1 shrink-0 text-pink-600" />
                                <span>Cancel every common character pair between both names.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-1 shrink-0 text-pink-600" />
                                <span>Count the remaining unmatched letters to find count <code>N</code>.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-1 shrink-0 text-pink-600" />
                                <span>Eliminate letters sequentially through <code>F-L-A-M-E-S</code> until one ultimate bond survives.</span>
                            </li>
                        </ul>
                        <p>
                            For a comprehensive, illustrated tutorial with step-by-step examples, read our dedicated guide: <Link href="/how-to-play-flames" className="font-semibold text-pink-600 underline hover:text-pink-700">How to Play FLAMES Game on Paper</Link>.
                        </p>
                    </section>

                    {/* Section 4: The 90s Hybrid — Combining FLAMES + MASH */}
                    <section className="rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50/50 via-white to-pink-50/50 p-6 sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-purple-600">
                            <Sparkles size={16} />
                            <span>Classroom Secret</span>
                        </div>
                        <h2 className="mt-2 font-poppins text-2xl font-bold tracking-tight text-slate-900">
                            The Ultimate 90s Hack: Combining FLAMES and MASH
                        </h2>
                        <p className="mt-3 text-base text-slate-600 leading-relaxed">
                            Experienced 90s paper gamers often merged both games for maximum drama! Here is how the classic combo worked:
                        </p>
                        <ol className="mt-4 space-y-3 font-inter text-sm text-slate-700">
                            <li className="flex items-start gap-2.5">
                                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pink-100 font-bold text-xs text-pink-600">1</span>
                                <span><strong>Round 1 (FLAMES Qualifier):</strong> Test your name against 4 different crushes using the <Link href="/" className="text-pink-600 font-semibold underline">FLAMES calculator</Link>.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pink-100 font-bold text-xs text-pink-600">2</span>
                                <span><strong>Round 2 (Enter MASH):</strong> Place the top two matches that resulted in <em>L (Love)</em> or <em>M (Marriage)</em> directly into the Spouse category on your MASH sheet.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pink-100 font-bold text-xs text-pink-600">3</span>
                                <span><strong>Round 3 (Destiny Check):</strong> Let your friend count your MASH spiral to reveal if your FLAMES soulmate also ends up living with you in the Mansion!</span>
                            </li>
                        </ol>
                    </section>

                    {/* Section 5: FAQ */}
                    <section className="space-y-6">
                        <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-pink-600">
                            <HelpCircle size={16} />
                            <span>Frequently Asked Questions</span>
                        </div>
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Common Questions on 90s Paper Games
                        </h2>

                        <div className="space-y-4">
                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                                <h3 className="font-poppins text-base font-bold text-slate-900">
                                    Which game came first, FLAMES or MASH?
                                </h3>
                                <p className="mt-2 font-inter text-sm text-slate-600 leading-relaxed">
                                    MASH emerged in US high schools in the late 1970s and 1980s, while FLAMES developed in parallel in British, Commonwealth, and South Asian schools in the late 1980s and 1990s as a derivative of mathematical counting rhymes. Both peaked simultaneously in popularity during the 1990s before digital smartphones.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                                <h3 className="font-poppins text-base font-bold text-slate-900">
                                    Are there other games like FLAMES and MASH?
                                </h3>
                                <p className="mt-2 font-inter text-sm text-slate-600 leading-relaxed">
                                    Yes! Other popular nostalgic paper games include <strong>HOPE</strong>, <strong>CAMEL</strong>, the origami Paper Fortune Teller (cootie catcher), and the classic <Link href="/true-love-test-on-paper" className="text-pink-600 font-semibold underline">True Love Test on Paper</Link>.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Interactive CTA */}
                    <div className="flex flex-col items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 p-8 text-white shadow-lg sm:flex-row">
                        <div>
                            <h2 className="font-poppins text-xl font-bold">Ready to test your FLAMES?</h2>
                            <p className="mt-1 font-inter text-sm text-pink-100">Calculate instant love compatibility with our step-by-step simulator.</p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-poppins text-sm font-bold text-pink-600 shadow-md transition hover:scale-105"
                        >
                            <Flame size={18} className="fill-pink-600 text-pink-600" />
                            Calculate FLAMES Online
                        </Link>
                    </div>

                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
