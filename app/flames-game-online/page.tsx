import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Gamepad2, Sparkles, CheckCircle2 } from "lucide-react";
import { Calculator } from "@/components/Calculator";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { ClientShell } from "@/components/ClientShell";

const pageTitle = "Play FLAMES Game Online — Free Love & Match Generator";
const pageDescription =
    "Play the FLAMES game online for free! Enter two names in our instant love game generator to reveal matching letters, circular elimination, and relationship compatibility results.";
const pageUrl = "https://www.flamecalculator.in/flames-game-online";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "flames game online",
        "play flames game online",
        "flames online match",
        "flames love game",
        "flame app",
        "flames game",
        "flames name game",
        "love name game",
        "true love game with names",
        "flames generator",
        "flames online",
        "flames game calculator",
        "flames website",
    ],
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
        title: pageTitle,
        description: pageDescription,
        url: pageUrl,
        type: "website",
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

const gameSchema = {
    "@context": "https://schema.org",
    "@type": "Game",
    name: "FLAMES Game Online",
    description: pageDescription,
    url: pageUrl,
    genre: ["Casual Game", "Word Game", "Relationship Game"],
    gamePlatform: ["Web Browser"],
    playMode: "SinglePlayer",
    inLanguage: "en",
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator",
        url: "https://www.flamecalculator.in",
    },
    isAccessibleForFree: true,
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
            name: "FLAMES Game Online",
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
            name: "Is this FLAMES game online 100% free to play?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, this online FLAMES game is completely free with no registration, no app downloads, and unlimited compatibility tests.",
            },
        },
        {
            "@type": "Question",
            name: "Can I play the classic 90s Siblings version of FLAMES?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes! Our online game features a toggle at the top of the calculator allowing you to switch between the modern 'Soulmates' mode and the retro 90s 'Siblings' mode.",
            },
        },
        {
            "@type": "Question",
            name: "Can I share my FLAMES game result with friends?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, you can copy your result text or generate a beautiful story card graphic directly from the result screen to share on WhatsApp, Instagram, or TikTok.",
            },
        },
    ],
};

export default function FlamesGameOnlinePage() {
    return (
        <ClientShell>
            <main className="min-h-screen bg-slate-50/50 text-slate-800">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(gameSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />

                {/* Hero with interactive calculator */}
                <header className="border-b border-pink-100/60 bg-gradient-to-b from-pink-50/70 via-white to-transparent px-5 pb-16 pt-32 sm:pt-36">
                    <div className="mx-auto max-w-5xl">
                        <nav className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-1 text-pink-600 transition hover:text-pink-700"
                            >
                                <ArrowLeft size={16} /> Home
                            </Link>
                            <span>/</span>
                            <span className="text-slate-700">FLAMES Game Online</span>
                        </nav>

                        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-pink-600 shadow-2xs">
                                    <Gamepad2 size={14} /> Interactive Online Game
                                </div>

                                <h1 className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                                    FLAMES Game Online
                                </h1>

                                <p className="mt-4 font-inter text-base sm:text-lg leading-relaxed text-slate-600">
                                    Experience the beloved retro notebook game reimagined for modern web. Enter two names, eliminate matching letters, and unlock your true relationship outcome.
                                </p>

                                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
                                    <span className="flex items-center gap-1">
                                        <CheckCircle2 size={14} className="text-pink-500" /> Instant Calculations
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <CheckCircle2 size={14} className="text-pink-500" /> Modern &amp; Classic Modes
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <CheckCircle2 size={14} className="text-pink-500" /> Shareable Story Cards
                                    </span>
                                </div>
                            </div>

                            <div className="w-full">
                                <Calculator />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content section */}
                <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6">
                    <article className="space-y-10 font-inter text-base leading-relaxed text-slate-700 sm:text-lg">
                        <section className="space-y-4">
                            <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                About the online FLAMES game
                            </h2>
                            <p>
                                The <strong>FLAMES game online</strong> brings the classic 1990s pen-and-paper school game straight to your browser. By automating the traditional circular elimination algorithm, our tool lets you test romantic compatibility between any two names in seconds.
                            </p>
                            <p>
                                Whether you are curious about a new crush, testing a lifelong friend, or seeing what destiny predicts for your favorite fictional pair, the online FLAMES game provides full algorithmic transparency with interactive step-by-step animations.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                Game features &amp; modes
                            </h2>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-2xl border border-pink-100 bg-white p-5 shadow-xs">
                                    <h3 className="font-poppins text-lg font-bold text-pink-600 flex items-center gap-2">
                                        <Sparkles size={18} /> Modern Mode (Soulmates)
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-600">
                                        Tailored for romance and dating curiosity. The letter &apos;S&apos; resolves as Soulmates — cosmic, once-in-a-lifetime harmony.
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                                    <h3 className="font-poppins text-lg font-bold text-slate-800 flex items-center gap-2">
                                        <Gamepad2 size={18} /> Classic 90s Mode (Siblings)
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-600">
                                        The authentic 90s schoolroom experience. The letter &apos;S&apos; stands for Siblings, perfect for nostalgia and friendly banter.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-4">
                            <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                Useful guides &amp; resources
                            </h2>
                            <p>
                                Want to learn more about the mathematics and history behind the game?
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-pink-600 font-medium">
                                <li>
                                    <Link href="/" className="hover:underline">
                                        FLAMES Calculator Online — Full Compatibility Calculator
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/how-to-play-flames" className="hover:underline">
                                        How to play FLAMES manually on paper
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/flames-full-form" className="hover:underline">
                                        Full form and meanings of F-L-A-M-E-S
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/flames-calculator-guide" className="hover:underline">
                                        Complete FLAMES calculator master guide
                                    </Link>
                                </li>
                            </ul>
                        </section>
                    </article>
                </div>

                <RelatedToolsSection />
            </main>
        </ClientShell>
    );
}
