import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, User, BookOpen, CheckCircle2 } from "lucide-react";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "FLAMES Full Form: Letter Meanings & Acronym Guide";
const pageDescription =
    "What is the full form of FLAMES? FLAMES stands for Friends, Love, Affection, Marriage, Enemies, and Soulmates (or Siblings). Explore the complete acronym guide and meaning of each letter!";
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
    traits: string[];
}

const LETTERS: LetterDetail[] = [
    {
        letter: "F",
        label: "Friends",
        color: "text-blue-700",
        borderColor: "border-blue-100",
        bgColor: "bg-blue-50/50",
        description:
            "A warm, loyal bond built on trust, shared humor, and mutual respect. The friendship outcome suggests the two people have a natural, comfortable rapport.",
        traits: ["Trust & loyalty", "Shared humor", "Emotional support", "Long-lasting bond"],
    },
    {
        letter: "L",
        label: "Love",
        color: "text-pink-700",
        borderColor: "border-pink-100",
        bgColor: "bg-pink-50/50",
        description:
            "Deep romantic chemistry with butterflies, magnetic attraction, and passionate devotion. This is the outcome most people hope to see.",
        traits: ["Romantic chemistry", "Butterflies", "Passionate devotion", "Deep connection"],
    },
    {
        letter: "A",
        label: "Affection",
        color: "text-orange-700",
        borderColor: "border-orange-100",
        bgColor: "bg-orange-50/50",
        description:
            "A gentle, caring bond characterized by warmth and emotional safety. Affection sits between friendship and love — tender closeness expressed through care.",
        traits: ["Emotional warmth", "Tender fondness", "Genuine closeness", "Caring nature"],
    },
    {
        letter: "M",
        label: "Marriage",
        color: "text-purple-700",
        borderColor: "border-purple-100",
        bgColor: "bg-purple-50/50",
        description:
            "A harmonious, long-term commitment built on aligned life visions, maturity, and lifelong resilience. The ultimate partnership outcome.",
        traits: ["Lifelong commitment", "Shared vision", "Maturity", "Deep partnership"],
    },
    {
        letter: "E",
        label: "Enemies",
        color: "text-red-700",
        borderColor: "border-red-100",
        bgColor: "bg-red-50/50",
        description:
            "Opposing energies and passionate friction. While the name sounds negative, it often represents strong underlying tension and curiosity.",
        traits: ["Contrasting energies", "Passionate friction", "Hidden curiosity", "Strong tension"],
    },
    {
        letter: "S",
        label: "Soulmates / Siblings",
        color: "text-violet-700",
        borderColor: "border-violet-100",
        bgColor: "bg-violet-50/50",
        description:
            "In modern versions, S stands for Soulmates — an intuitive cosmic connection. In classic 90s school editions, it represented Siblings (familial camaraderie).",
        traits: ["Cosmic connection", "Intuitive bond", "Once-in-a-lifetime", "Natural harmony"],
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

                    {/* Each letter in detail */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Meaning of each letter in FLAMES
                        </h2>
                        <p>
                            Each letter carries a distinct emotional meaning. Here is a detailed breakdown of what every FLAMES letter represents:
                        </p>

                        <div className="space-y-4">
                            {LETTERS.map((l) => (
                                <div
                                    key={l.letter}
                                    className={`rounded-2xl border ${l.borderColor} ${l.bgColor} p-5 sm:p-6`}
                                >
                                    <h3 className={`font-poppins text-xl font-bold ${l.color}`}>
                                        {l.letter} &mdash; {l.label}
                                    </h3>
                                    <p className="mt-2 font-inter text-sm text-slate-600 sm:text-base">
                                        {l.description}
                                    </p>
                                    <div className="mt-3 flex flex-wrap gap-2">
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
