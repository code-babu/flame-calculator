import Link from "next/link";
import { ArrowRight, BookOpen, Clock, FileText, CheckCircle2, Compass } from "lucide-react";

export interface GuideItem {
    title: string;
    description: string;
    href: string;
    category: string;
    readTime: string;
}

export const SUPPORTING_GUIDES: GuideItem[] = [
    {
        title: "FLAMES Full Form & Acronym Guide",
        description:
            "Understand what every letter in F-L-A-M-E-S represents, the psychological meaning behind each outcome, and classic vs modern interpretations.",
        href: "/flames-full-form",
        category: "Meaning & Acronym",
        readTime: "4 min read",
    },
    {
        title: "How to Play FLAMES with Names on Paper",
        description:
            "A complete step-by-step tutorial on cancelling common letters, counting remainder steps on paper, and circular elimination rules.",
        href: "/how-to-play-flames",
        category: "Step-by-Step Tutorial",
        readTime: "5 min read",
    },
    {
        title: "FLAMES vs MASH: 90s Paper Games Battle",
        description:
            "Compare the two iconic 1990s school notebook games: spiral fortune-telling mechanics, rule differences, and relationship prediction accuracy.",
        href: "/flames-vs-mash",
        category: "Game Comparison",
        readTime: "6 min read",
    },
    {
        title: "FLAMES Rules & Math Algorithm Guide",
        description:
            "Dive into the mathematical logic behind FLAMES: modular arithmetic, circular array index elimination, and edge-case calculation proofs.",
        href: "/flames-calculator-guide",
        category: "Math & Logic",
        readTime: "7 min read",
    },
    {
        title: "Name Matching for Marriage Compatibility",
        description:
            "Explore how name phonetics, sound vibrations, and cultural naming traditions shape romantic relationships and marital harmony.",
        href: "/name-matching-for-marriage",
        category: "Relationship Astrology",
        readTime: "5 min read",
    },
    {
        title: "What Is My Mulank? Meaning & Formula",
        description:
            "Find your root psychic number (1 to 9) using the 1–31 lookup table, discover your ruling planet, and decode subconscious instincts.",
        href: "/lucky-number-calculator/what-is-my-mulank",
        category: "Vedic Numerology",
        readTime: "5 min read",
    },
    {
        title: "Bhagyank Calculation: Life Path Destiny Number",
        description:
            "Master the step-by-step arithmetic to calculate your destiny number from your complete birth date and uncover your vocational path.",
        href: "/lucky-number-calculator/bhagyank-calculation-by-dob",
        category: "Vedic Numerology",
        readTime: "5 min read",
    },
    {
        title: "Best Friend Test Questions Curated List",
        description:
            "The ultimate curated list of 50+ funny, deep, and creative questions to test how well your best friends know your personality.",
        href: "/best-friend-test-questions",
        category: "Curated Questions",
        readTime: "4 min read",
    },
];

export const SupportingGuidesSection = () => {
    return (
        <section
            id="supporting-guides"
            aria-labelledby="supporting-guides-title"
            className="border-t border-slate-100 bg-slate-50/60 px-5 py-24 sm:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <div className="max-w-3xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-purple-700">
                        <Compass size={14} />
                        Editorial Library
                    </span>
                    <h2
                        id="supporting-guides-title"
                        className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
                    >
                        FLAMES Rules, Math &amp; Relationship Guides
                    </h2>
                    <p className="mt-4 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                        Dive into our comprehensive guides to master the circular elimination algorithm, explore acronym definitions,
                        and rediscover nostalgic 90s classroom paper games.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {SUPPORTING_GUIDES.map((guide) => (
                        <article
                            key={guide.href}
                            className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-500/5"
                        >
                            <div>
                                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
                                        <BookOpen size={12} className="text-purple-600" />
                                        {guide.category}
                                    </span>
                                    <span className="flex items-center gap-1 text-slate-400">
                                        <Clock size={12} />
                                        {guide.readTime}
                                    </span>
                                </div>

                                <h3 className="mt-5 font-poppins text-xl font-bold text-slate-900 transition-colors group-hover:text-purple-600">
                                    <Link href={guide.href}>
                                        {guide.title}
                                    </Link>
                                </h3>

                                <p className="mt-3 font-inter text-sm leading-relaxed text-slate-600">
                                    {guide.description}
                                </p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-slate-100">
                                <Link
                                    href={guide.href}
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 transition-all hover:text-purple-900 group-hover:translate-x-1"
                                >
                                    <span>Read Full Guide</span>
                                    <ArrowRight size={14} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};
