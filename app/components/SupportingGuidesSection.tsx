import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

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
            "Understand what every letter in F-L-A-M-E-S represents and classic vs modern interpretations.",
        href: "/flames-full-form",
        category: "Meaning & Acronym",
        readTime: "4 min read",
    },
    {
        title: "How to Play FLAMES with Names on Paper",
        description:
            "Step-by-step tutorial on cancelling common letters, counting remainder steps, and circular elimination.",
        href: "/how-to-play-flames",
        category: "Tutorial",
        readTime: "5 min read",
    },
    {
        title: "FLAMES vs MASH: 90s Paper Games",
        description:
            "Compare the two 1990s school notebook games: spiral elimination mechanics and rule differences.",
        href: "/flames-vs-mash",
        category: "Comparison",
        readTime: "6 min read",
    },
    {
        title: "FLAMES Rules & Math Algorithm Guide",
        description:
            "Dive into modular arithmetic, circular array index elimination, and edge-case proofs.",
        href: "/flames-calculator-guide",
        category: "Math & Logic",
        readTime: "7 min read",
    },
    {
        title: "Name Matching for Marriage Compatibility",
        description:
            "Explore how name phonetics, sound vibrations, and cultural naming traditions shape compatibility.",
        href: "/name-matching-for-marriage",
        category: "Astrology",
        readTime: "5 min read",
    },
    {
        title: "What Is My Mulank? Meaning & Formula",
        description:
            "Find your root psychic number (1 to 9) using the 1–31 lookup table and ruling planet.",
        href: "/lucky-number-calculator/what-is-my-mulank",
        category: "Vedic Numerology",
        readTime: "5 min read",
    },
    {
        title: "Bhagyank Calculation: Life Path Number",
        description:
            "Step-by-step arithmetic to calculate your destiny number from your birth date.",
        href: "/lucky-number-calculator/bhagyank-calculation-by-dob",
        category: "Vedic Numerology",
        readTime: "5 min read",
    },
    {
        title: "Best Friend Test Questions List",
        description:
            "Curated list of 50+ funny, deep, and creative questions to test how well friends know you.",
        href: "/best-friend-test-questions",
        category: "Questions",
        readTime: "4 min read",
    },
];

export const SupportingGuidesSection = () => {
    return (
        <section
            id="supporting-guides"
            aria-labelledby="supporting-guides-title"
            className="border-t border-[#fecdd3] bg-white px-6 py-20"
        >
            <div className="mx-auto max-w-6xl">
                <div className="max-w-3xl">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                        Editorial library
                    </p>
                    <h2
                        id="supporting-guides-title"
                        className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl"
                    >
                        FLAMES rules, math &amp; relationship guides
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#6d283d]">
                        Read step-by-step walkthroughs on the circular elimination algorithm, acronym definitions, and 90s classroom paper games.
                    </p>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {SUPPORTING_GUIDES.map((guide) => (
                        <article
                            key={guide.href}
                            className="flex flex-col justify-between rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-6 transition-colors duration-150 hover:border-[#fb7185]"
                        >
                            <div>
                                <div className="flex items-center justify-between text-xs text-[#883d52]">
                                    <span className="inline-flex items-center gap-1.5 font-medium text-[#be185d]">
                                        <BookOpen size={14} strokeWidth={1.5} />
                                        {guide.category}
                                    </span>
                                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                                        <Clock size={13} strokeWidth={1.5} />
                                        {guide.readTime}
                                    </span>
                                </div>

                                <h3 className="mt-4 text-base font-medium text-[#260917]">
                                    <Link href={guide.href} className="hover:text-[#be185d]">
                                        {guide.title}
                                    </Link>
                                </h3>

                                <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                    {guide.description}
                                </p>
                            </div>

                            <div className="mt-6 border-t border-[#ffe4e6] pt-4">
                                <Link
                                    href={guide.href}
                                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#be185d] transition-colors hover:text-[#9f1239]"
                                >
                                    <span>Read guide</span>
                                    <ArrowRight size={14} strokeWidth={1.5} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};
