import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Heart, ArrowRight, CheckCircle2, HelpCircle, Gamepad2, FileText, Bookmark } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "7 Fun Games Like FLAMES to Play on Paper with Friends";
const pageDescription =
    "Discover the best games like FLAMES to play with pen and paper. From MASH and Fortune Teller to Name Match, revisit the most popular nostalgia games.";
const pageUrl = "https://www.flamecalculator.in/flames-percentage-calculator/games-like-flames";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "games like flames",
        "paper love games",
        "nostalgic school paper games",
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
        type: "article",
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

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pageTitle,
    description: pageDescription,
    url: pageUrl,
    image: "https://www.flamecalculator.in/og-image.jpg",
    datePublished: "2026-10-24T00:00:00+00:00",
    dateModified: "2026-10-24T00:00:00+00:00",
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
            name: "What are the best games like FLAMES to play with pen and paper?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The top games like FLAMES include MASH (Mansion, Apartment, Shack, House), Origami Paper Fortune Tellers (Cootie Catchers), the True Love Test on Paper, HOPE (Hate, Order, Passion, Enemy), CAMEL, and SOS/Dots & Boxes.",
            },
        },
        {
            "@type": "Question",
            name: "How does MASH compare to FLAMES as a romance prediction game?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "While FLAMES focuses exclusively on relationship destiny between two names (Friends, Love, Affection, Marriage, Enemies, Soulmates), MASH predicts an entire future life scenario, including who you marry, where you live, what car you drive, and how many kids you have.",
            },
        },
        {
            "@type": "Question",
            name: "Can I play paper love games online?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Our platform offers digital interactive editions of FLAMES, the FLAMES Percentage Meter, and the True Love Test on Paper with instant animated cancellation steps.",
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
            item: "https://www.flamecalculator.in/flames-percentage-calculator",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "Games Like FLAMES",
            item: pageUrl,
        },
    ],
};

const NOSTALGIA_GAMES = [
    {
        rank: 1,
        name: "MASH (Mansion, Apartment, Shack, House)",
        type: "Future Life & Marriage Predictor",
        overview:
            "MASH is the undisputed sibling to FLAMES in 90s school classrooms. Players list prospective spouses, job titles, car models, and children counts, then use a spiral count to eliminate options until their entire future is revealed.",
        link: "/flames-vs-mash",
        linkText: "Read FLAMES vs MASH Guide",
    },
    {
        rank: 2,
        name: "True Love Percentage Game on Paper",
        type: "Handwritten Love Score Calculation",
        overview:
            "A legendary paper compatibility test where players write both names, count how many times the letters in 'TRUE' and 'LOVE' appear, and sum adjacent numbers progressively until a two-digit percentage is reached.",
        link: "/true-love-test-on-paper",
        linkText: "Play True Love Test on Paper",
    },
    {
        rank: 3,
        name: "Origami Paper Fortune Teller (Cootie Catcher)",
        type: "Interactive Folded Paper Game",
        overview:
            "A folded square paper with 4 colored corners and 8 numbered flaps hiding handwritten fortunes, dares, or secret crush predictions operated using thumb-and-finger pinches.",
        link: "/name-compatibility-game",
        linkText: "Explore Retro Paper Games",
    },
    {
        rank: 4,
        name: "HOPE (Hate, Order, Passion, Enemy)",
        type: "4-Letter Modular Romance Test",
        overview:
            "Popular in European and Asian schools during the late 90s, HOPE used a 4-letter elimination cycle similar to FLAMES to test crush compatibility.",
        link: "/flames-calculator-guide",
        linkText: "See 90s School Games History",
    },
    {
        rank: 5,
        name: "CAMEL (Classroom Acronym Romance Game)",
        type: "Classic 90s Classroom Variant",
        overview:
            "Alongside FLAMES and HOPE, CAMEL formed a beloved trio of paper fortune games with its own nostalgic set of relationship categories.",
        link: "/flames-full-form",
        linkText: "Check Acronym Meanings",
    },
    {
        rank: 6,
        name: "Hand Cricket (Odd or Even Finger Game)",
        type: "Nostalgic 2-Player School Desk Game",
        overview:
            "A quick-paced desk game played with finger numbers from 1 to 6 to score runs and take wickets during boring classroom study periods.",
        link: "/friendship-quiz-for-whatsapp",
        linkText: "Try Fun Social Games",
    },
    {
        rank: 7,
        name: "Dots and Boxes (Square Territory Game)",
        type: "Strategic Pencil & Paper Grid Game",
        overview:
            "Players take turns joining two adjacent dots with a line. Closing a 1x1 box claims ownership with your initial, requiring high tactical focus.",
        link: "/name-compatibility-game",
        linkText: "Read Retro Games Guide",
    },
];

export default function GamesLikeFlamesPage() {
    return (
        <div className="min-h-screen bg-slate-50/50 pb-20 pt-28 sm:pt-32">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
                <Breadcrumbs
                    items={[
                        { label: "Percentage Meter", href: "/flames-percentage-calculator" },
                        { label: "Games Like FLAMES" },
                    ]}
                    className="mb-6"
                />

                <header className="max-w-3xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-pink-700">
                        <Gamepad2 size={14} />
                        90s Nostalgia Collection
                    </span>

                    <h1 className="mt-4 font-poppins text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        7 Fun Games Like FLAMES to Play on Paper with Friends
                    </h1>

                    <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                        If you loved crossing out letters in the 90s, discovering <strong className="font-semibold text-slate-900">games like flames</strong> will
                        take you straight down memory lane. From MASH and Origami Fortune Tellers to classic{" "}
                        <strong className="font-semibold text-pink-600">paper love games</strong>, here are the best{" "}
                        <strong className="font-semibold text-slate-900">nostalgic school paper games</strong> to play with a pen and notebook.
                    </p>

                    {/* GEO Answer Capsule (Top 30% area) */}
                    <aside className="mt-6 rounded-2xl border border-pink-200/80 bg-gradient-to-r from-pink-50/90 via-purple-50/50 to-white p-5 text-left shadow-xs">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-700">
                            <Sparkles size={16} />
                            <span>Quick Answer: What are the Best Alternatives to FLAMES?</span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">
                            The best games like FLAMES are MASH (Mansion, Apartment, Shack, House), the True Love Test on Paper,
                            and Origami Fortune Tellers (Cootie Catchers). While FLAMES specializes in 6-category relationship
                            compatibility (Friends, Love, Affection, Marriage, Enemies, Soulmates) through letter cancellation, MASH
                            offers a broader fortune-telling experience by determining where you will live, whom you will marry, your
                            future career, and how many children you will have. Other popular 90s school paper games include HOPE (Hate,
                            Order, Passion, Enemy), CAMEL, and number-summing paper love meters that require only a pen and notebook.
                        </p>
                    </aside>
                </header>

                {/* Callout Banner to Percentage Meter Tool */}
                <div className="my-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-pink-200 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 p-6 text-white shadow-lg sm:flex-row sm:items-center sm:p-8">
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
                            <Sparkles size={14} />
                            Modern Online Edition
                        </span>
                        <h2 className="mt-2 font-poppins text-xl font-bold text-white sm:text-2xl">
                            Play FLAMES Percentage Meter Online
                        </h2>
                        <p className="mt-1 text-xs text-white/90 sm:text-sm">
                            Enjoy the nostalgic letter cancellation game with modern 0%–100% radial love meter graphics.
                        </p>
                    </div>

                    <Link
                        href="/flames-percentage-calculator"
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-slate-900 shadow-md transition-all hover:bg-slate-100 hover:scale-105 shrink-0"
                    >
                        <span>Launch Percentage Tool</span>
                        <ArrowRight size={14} />
                    </Link>
                </div>

                {/* Ranked Listicle of 7 Games */}
                <div className="space-y-6">
                    {NOSTALGIA_GAMES.map((game) => (
                        <div
                            key={game.rank}
                            className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-2 font-poppins text-lg font-extrabold text-pink-600">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-pink-100 text-xs font-bold text-pink-700">
                                        #{game.rank}
                                    </span>
                                    {game.name}
                                </span>
                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                                    {game.type}
                                </span>
                            </div>

                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                {game.overview}
                            </p>

                            <div className="mt-4 pt-3 border-t border-slate-100">
                                <Link
                                    href={game.link}
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-600 transition-colors hover:text-pink-800"
                                >
                                    <span>{game.linkText}</span>
                                    <ArrowRight size={14} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* FAQ Section */}
                <article className="mt-12 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-10">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Frequently Asked Questions
                    </h2>
                    <div className="mt-6 space-y-4">
                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5">
                            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                                <HelpCircle size={18} className="text-pink-600" />
                                What are the best games like FLAMES to play with pen and paper?
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                MASH, Origami Fortune Tellers (Cootie Catchers), the True Love Test on Paper, HOPE, and CAMEL
                                are the most popular nostalgic pen-and-paper games.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5">
                            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                                <HelpCircle size={18} className="text-pink-600" />
                                How does MASH compare to FLAMES?
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                FLAMES focuses purely on relationship destiny (Friends, Love, Marriage, etc.), while MASH predicts
                                your entire future lifestyle, including home, spouse, career, and vehicle.
                            </p>
                        </div>
                    </div>
                </article>

                {/* Related Tools */}
                <div className="mt-12">
                    <RelatedToolsSection
                        items={[
                            {
                                title: "FLAMES vs MASH: 90s Paper Games",
                                description:
                                    "A detailed comparison of the two greatest 90s childhood games with rules and outcomes.",
                                href: "/flames-vs-mash",
                            },
                            {
                                title: "True Love Test on Paper",
                                description:
                                    "A step-by-step guide to calculating love compatibility using pen and paper.",
                                href: "/true-love-test-on-paper",
                            },
                            {
                                title: "FLAMES Calculator Percentage Meter",
                                description:
                                    "Experience modern FLAMES with an animated radial percentage score and love meter.",
                                href: "/flames-percentage-calculator",
                            },
                            {
                                title: "FLAMES Full Form & Meaning",
                                description:
                                    "Learn what F, L, A, M, E, S stands for with historical origins and meanings.",
                                href: "/flames-full-form",
                            },
                        ]}
                    />
                </div>
            </div>
        </div>
    );
}
