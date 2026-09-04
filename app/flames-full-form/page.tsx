import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, User, BookOpen, CheckCircle2 } from "lucide-react";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "FLAMES Full Form: Letter Meanings & Acronym Guide";
const pageDescription =
    "What is FLAMES full form? F=Friends, L=Love, A=Affection, M=Marriage, E=Enemies, S=Soulmates (or Siblings). Complete 90s guide with letter meanings & rules!";
const pageUrl = "https://www.flamecalculator.in/flames-full-form";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "flames full form",
        "flames game full form",
        "what is the full form of flames",
        "what is a in flames",
        "a in flames",
        "flames full form game",
        "full form of flames game",
        "flames abbreviation",
        "what is flames in love",
        "flame full form",
        "what does flames stand for",
        "flames acronym meaning",
        "sister calculator",
        "hate calculator",
    ],
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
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
    dateModified: new Date().toISOString(),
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
            name: "FLAMES Full Form",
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
            name: "What is the full form of FLAMES?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "FLAMES stands for Friends, Love, Affection, Marriage, Enemies, and Soulmates. In the classic 90s school version, S stood for Siblings.",
            },
        },
        {
            "@type": "Question",
            name: "What does S mean in FLAMES?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In modern versions, S stands for Soulmates — a cosmic connection. In the original 1990s school version, S stood for Siblings, representing a familial bond.",
            },
        },
        {
            "@type": "Question",
            name: "What does A mean in FLAMES?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A stands for Affection — a gentle, caring bond characterized by emotional warmth, tender fondness, and genuine closeness.",
            },
        },
    ],
};

interface LetterDetail {
    letter: string;
    label: string;
    color: string;
    borderColor: string;
    bgColor: string;
    description: string;
    citableAnswer: string;
    traits: string[];
}

const LETTERS: LetterDetail[] = [
    {
        letter: "F",
        label: "Friends",
        color: "text-blue-700",
        borderColor: "border-blue-200",
        bgColor: "bg-blue-50/50",
        description:
            "A warm, loyal bond built on trust, shared humor, and mutual respect.",
        citableAnswer:
            "In FLAMES, F stands for Friends, representing a strong platonic relationship grounded in mutual trust, camaraderie, shared humor, and emotional safety. It signifies a long-lasting bond where two individuals understand each other deeply without romantic pressure, making it one of the most stable and supportive outcomes in the compatibility test.",
        traits: ["Platonic trust", "Shared humor", "Zero judgment", "Lifelong camaraderie"],
    },
    {
        letter: "L",
        label: "Love",
        color: "text-pink-700",
        borderColor: "border-pink-200",
        bgColor: "bg-pink-50/50",
        description:
            "Deep romantic chemistry with butterflies, magnetic attraction, and passionate devotion.",
        citableAnswer:
            "In FLAMES, L stands for Love, signifying profound romantic attraction, emotional vulnerability, passionate chemistry, and deep mutual devotion. This outcome indicates intense magnetic resonance between two partners, characterized by butterflies, romantic compatibility, and a shared desire to build an intimate romantic partnership together.",
        traits: ["Romantic chemistry", "Magnetic attraction", "Passionate devotion", "Emotional safety"],
    },
    {
        letter: "A",
        label: "Affection",
        color: "text-amber-700",
        borderColor: "border-amber-200",
        bgColor: "bg-amber-50/50",
        description:
            "A gentle, caring bond characterized by warmth, emotional safety, and sweet caring fondness.",
        citableAnswer:
            "In FLAMES, A stands for Affection, designating a warm, tender, and caring connection characterized by emotional intimacy, gentle devotion, and genuine fondness. Unlike overwhelming romantic obsession, affection reflects comforting safety, sweet gestures, unconditional kindness, and a peaceful emotional rhythm that often blossoms into lasting love.",
        traits: ["Tender care", "Emotional safety", "Supportive fondness", "Gentle devotion"],
    },
    {
        letter: "M",
        label: "Marriage",
        color: "text-purple-700",
        borderColor: "border-purple-200",
        bgColor: "bg-purple-50/50",
        description:
            "A harmonious, long-term commitment built on aligned life visions, maturity, and lifelong resilience.",
        citableAnswer:
            "In FLAMES, M stands for Marriage, denoting the highest level of long-term compatibility, domestic harmony, and shared life commitment. This outcome indicates aligned values, deep maturity, mutual loyalty, and emotional stability, predicting a successful life partnership capable of weathering challenges and building a resilient family future.",
        traits: ["Lifelong commitment", "Aligned vision", "Domestic harmony", "Unwavering loyalty"],
    },
    {
        letter: "E",
        label: "Enemies",
        color: "text-rose-700",
        borderColor: "border-rose-200",
        bgColor: "bg-rose-50/50",
        description:
            "Opposing energies and passionate friction, often representing strong underlying fascination.",
        citableAnswer:
            "In FLAMES, E stands for Enemies, representing conflicting personalities, strong friction, spirited rivalry, or electric polar tension. While traditionally viewed as unfavorable, relationship psychologists note that the intense friction between enemies in FLAMES often conceals passionate fascination, lively banter, and strong unspoken curiosity between opposites.",
        traits: ["Electric friction", "Spirited rivalry", "Passionate dynamic", "Opposites attract"],
    },
    {
        letter: "S",
        label: "Soulmates / Siblings",
        color: "text-violet-700",
        borderColor: "border-violet-200",
        bgColor: "bg-violet-50/50",
        description:
            "In modern versions, S stands for Soulmates. In classic 90s school editions, S represented Siblings.",
        citableAnswer:
            "In FLAMES, S stands for Siblings in the classic 1990s paper game, indicating protective familial camaraderie and platonic loyalty. In modern digital calculators, S stands for Soulmates, representing a rare cosmic bond, effortless spiritual harmony, and profound psychological understanding that transcends ordinary romantic relationships.",
        traits: ["Cosmic soulmates", "Intuitive connection", "Protective kinship", "Effortless harmony"],
    },
];

export default function FlamesFullFormPage() {
    return (
        <main className="min-h-screen bg-slate-50/50 text-slate-800">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
                    <nav className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1 text-pink-600 transition hover:text-pink-700"
                        >
                            <ArrowLeft size={16} /> Home
                        </Link>
                        <span>/</span>
                        <span className="text-slate-700">FLAMES Full Form</span>
                    </nav>

                    <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-pink-600 shadow-2xs">
                        <BookOpen size={14} /> Complete Reference
                    </div>

                    <h1 className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        {pageTitle}
                    </h1>

                    <p className="mt-5 font-inter text-lg leading-relaxed text-slate-600">
                        {pageDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200/60 pt-4 font-inter text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                            <User size={14} className="text-pink-500" /> FLAMES Editorial Team
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-pink-500" /> Updated August 2026
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={14} className="text-pink-500" /> 5 min read
                        </span>
                    </div>
                </div>
            </header>

            {/* Content */}
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6">
                <article className="space-y-10 font-inter text-base leading-relaxed text-slate-700 sm:text-lg">
                    {/* Key Takeaways */}
                    <div className="rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-50/80 via-white to-purple-50/50 p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-lg font-bold text-slate-900">
                            <CheckCircle2 className="text-pink-600" size={20} />
                            Quick Answer
                        </div>
                        <p className="mt-3 font-inter text-sm sm:text-base text-slate-700">
                            <strong>FLAMES</strong> stands for <strong>F</strong>riends, <strong>L</strong>ove, <strong>A</strong>ffection, <strong>M</strong>arriage, <strong>E</strong>nemies, and <strong>S</strong>oulmates (or <strong>S</strong>iblings in the classic 90s version). Each letter represents one of six possible relationship outcomes in the popular name-based compatibility game.
                        </p>
                    </div>

                    {/* CTA */}
                    <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 p-6 text-white shadow-lg sm:flex-row sm:p-8">
                        <div>
                            <h2 className="font-poppins text-xl font-bold">Want to find your FLAMES result?</h2>
                            <p className="mt-1 font-inter text-sm text-pink-100">Try our free calculator — just enter two names for an instant result.</p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-poppins text-sm font-bold text-pink-600 shadow-md transition hover:scale-105"
                        >
                            Calculate FLAMES Now
                        </Link>
                    </div>

                    {/* Introduction */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            What is the FLAMES acronym?
                        </h2>
                        <p>
                            The word <strong>FLAMES</strong> is an acronym where each of the six letters stands for a different type of relationship between two people. The game uses a mathematical letter-cancellation algorithm to determine which of these six outcomes applies to any given pair of names.
                        </p>
                        <p>
                            Originally created as a pen-and-paper game in school classrooms during the 1990s, the FLAMES acronym has become one of the most recognizable relationship games worldwide. It is played across India, the Philippines, Malaysia, and many other countries. Today, online FLAMES calculators automate the process and deliver instant results.
                        </p>
                    </section>

                    {/* Each letter in detail with question-based H2 headings and 40-60 word quotable passages */}
                    <section className="space-y-6">
                        <div className="space-y-6">
                            {LETTERS.map((l) => (
                                <div
                                    key={l.letter}
                                    id={`letter-${l.letter.toLowerCase()}`}
                                    className={`rounded-2xl border ${l.borderColor} ${l.bgColor} p-5 sm:p-6 shadow-xs`}
                                >
                                    <h2 className={`font-poppins text-xl sm:text-2xl font-bold ${l.color}`}>
                                        What Does {l.letter} Stand for in FLAMES? ({l.label})
                                    </h2>
                                    <p className="mt-3 font-inter text-sm sm:text-base leading-relaxed text-slate-700 font-medium">
                                        {l.citableAnswer}
                                    </p>
                                    <div className="mt-3.5 flex flex-wrap gap-2">
                                        {l.traits.map((t) => (
                                            <span
                                                key={t}
                                                className="rounded-full border border-slate-200 bg-white px-3 py-1 font-inter text-xs font-medium text-slate-600"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Step-by-Step Mathematical Logic Block (Modulo 6) */}
                    <section className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950 p-6 sm:p-8 text-white shadow-xl">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-white sm:text-3xl">
                            FLAMES Mathematical Logic: Count Total Remaining Letters Modulo 6
                        </h2>
                        <p className="font-inter text-sm sm:text-base text-slate-300 leading-relaxed">
                            The calculation algorithm determining which acronym letter survives is a formal Josephus-style circular modular reduction:
                        </p>

                        <div className="space-y-3 font-mono text-xs sm:text-sm bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-800 text-slate-200 overflow-x-auto">
                            <p className="text-pink-400 font-bold">{"// Step 1: Normalize & Cancel Shared Letters"}</p>
                            <p>Leftover_Letters_1 = Name1.strip().subtract(CommonLetters)</p>
                            <p>Leftover_Letters_2 = Name2.strip().subtract(CommonLetters)</p>
                            
                            <p className="text-pink-400 font-bold pt-2">{"// Step 2: Sum of Unmatched Remainder (N)"}</p>
                            <p className="text-emerald-400 font-bold">N = Length(Leftover_Letters_1) + Length(Leftover_Letters_2)</p>
                            
                            <p className="text-pink-400 font-bold pt-2">{"// Step 3: Circular Modular Elimination (Modulo K)"}</p>
                            <p>Initial Array: L = [&apos;F&apos;, &apos;L&apos;, &apos;A&apos;, &apos;M&apos;, &apos;E&apos;, &apos;S&apos;], Current Pointer: p = 0</p>
                            <p>Repeat 5 times (for K = 6 down to 2):</p>
                            <p className="pl-4 text-emerald-400 font-bold">Elimination_Index = (p + N - 1) % K</p>
                            <p className="pl-4">Remove L[Elimination_Index]</p>
                            <p className="pl-4">p = Elimination_Index % (K - 1)</p>
                            
                            <p className="text-pink-400 font-bold pt-2">{"// Step 4: Surviving Letter"}</p>
                            <p>The single remaining letter L[0] in [F, L, A, M, E, S] is the final compatibility result.</p>
                        </div>
                    </section>

                    {/* Classic vs Modern */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Classic vs modern FLAMES: Siblings or Soulmates?
                        </h2>
                        <p>
                            The most notable difference between the classic and modern versions of the FLAMES game is the letter <strong>S</strong>. In the original 1990s classroom version, <strong>S stood for Siblings</strong>, representing a familial, brother-sister type of bond. This made sense in the context of school friendships where romance was not always the focus.
                        </p>
                        <p>
                            Modern online calculators, including ours, have updated <strong>S to mean Soulmates</strong> — a cosmic, once-in-a-lifetime connection that represents the deepest possible compatibility. This change reflects how the game is now primarily used by adults and teenagers exploring romantic relationships rather than just childhood friendships.
                        </p>
                        <p>
                            Our <Link href="/" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">FLAMES calculator</Link> lets you switch between both interpretations, so you can play the game in whichever style you prefer.
                        </p>
                    </section>

                    {/* How it connects to the game */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            How the FLAMES acronym powers the game
                        </h2>
                        <p>
                            The six letters of FLAMES are not just labels — they form the core of the game&apos;s elimination algorithm. After cancelling common letters between two names and counting the remainder, that number is used to cycle through <strong>F-L-A-M-E-S</strong> in a circle, eliminating one letter per round.
                        </p>
                        <p>
                            After five rounds of elimination, exactly one letter survives. That final letter — and the relationship it represents — becomes the result. The mathematical nature of the algorithm ensures that the same two names will always produce the same outcome, making the game feel consistent and trustworthy.
                        </p>
                        <p>
                            For a full step-by-step walkthrough of the calculation process, read our{" "}
                            <Link href="/flames-calculator-guide" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                                complete FLAMES calculator guide
                            </Link>
                            , or learn{" "}
                            <Link href="/how-to-play-flames" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                                how to play FLAMES with names
                            </Link>.
                        </p>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
