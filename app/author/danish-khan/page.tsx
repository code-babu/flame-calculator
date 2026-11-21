import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
    CheckCircle2,
    Calculator,
    ShieldCheck,
    Sparkles,
    BookOpen,
    Code2,
    HeartHandshake,
    Flame,
    ArrowRight,
    Mail,
    Award
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "Danish Khan — Founder, Lead Algorithm Developer & Author | FLAMES Calculator";
const pageDescription =
    "Meet Danish Khan, founder and lead algorithm developer at FLAMES Calculator. Discover his background in combinatorial mathematics, privacy-first web architecture, and retro 90s games.";
const pageUrl = "https://www.flamecalculator.in/author/danish-khan";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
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
        type: "profile",
        siteName: "FLAMES Calculator",
        images: [
            {
                url: "/authors/danish-khan.jpg",
                width: 1024,
                height: 1024,
                alt: "Danish Khan - Founder & Lead Algorithm Developer",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: pageTitle,
        description: pageDescription,
        images: ["/authors/danish-khan.jpg"],
    },
};

const authorSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: pageTitle,
    description: pageDescription,
    url: pageUrl,
    mainEntity: {
        "@type": "Person",
        name: "Danish Khan",
        jobTitle: "Founder & Lead Algorithm Developer",
        image: "https://www.flamecalculator.in/authors/danish-khan.jpg",
        url: pageUrl,
        worksFor: {
            "@type": "Organization",
            name: "FLAMES Calculator",
            url: "https://www.flamecalculator.in",
            logo: "https://www.flamecalculator.in/apple-touch-icon.png",
        },
        description:
            "Software engineer, mathematical algorithm researcher, and creator of the deterministic FLAMES calculation engine and Vedic numerology tools on flamecalculator.in.",
        knowsAbout: [
            "Combinatorial Algorithms",
            "Discrete Probability",
            "FLAMES Game Mechanics",
            "Vedic Numerology & Astrological Harmonics",
            "Next.js Turbopack Performance",
            "Zero-Log Client-Side Privacy",
        ],
    },
};

export default function AuthorProfilePage() {
    return (
        <main className="min-h-screen bg-slate-50/50 text-slate-800">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }}
            />

            {/* Profile Header Hero */}
            <header className="border-b border-pink-100/60 bg-gradient-to-b from-pink-50/70 via-white to-transparent px-5 pb-14 pt-32 sm:pt-36">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs
                        items={[
                            { label: "About Us", href: "/about" },
                            { label: "Danish Khan" },
                        ]}
                        className="mb-6"
                    />

                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                        {/* Author Photo */}
                        <div className="relative shrink-0">
                            <div className="relative h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-3xl border-4 border-white shadow-xl ring-2 ring-pink-200">
                                <Image
                                    src="/authors/danish-khan.jpg"
                                    alt="Danish Khan - Founder & Lead Algorithm Developer"
                                    fill
                                    priority
                                    sizes="(max-width: 640px) 176px, 208px"
                                    className="object-cover"
                                />
                            </div>
                            <span
                                title="Verified Author & Engineer"
                                className="absolute -bottom-2 -right-2 flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white shadow-md border-2 border-white"
                            >
                                <CheckCircle2 size={14} /> Verified Author
                            </span>
                        </div>

                        {/* Author Info & Badges */}
                        <div className="flex-1 text-center md:text-left space-y-4">
                            <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/90 px-3.5 py-1 text-xs font-semibold text-pink-600 shadow-2xs">
                                <Award size={14} /> Founder &amp; Chief Engineer
                            </div>

                            <h1 className="font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                                Danish Khan
                            </h1>

                            <p className="font-inter text-base sm:text-lg font-medium text-pink-600">
                                Lead Algorithm Developer &amp; Nostalgia Computing Architect
                            </p>

                            <p className="font-inter text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                                Danish Khan is the founder and lead computational engineer behind FLAMES Calculator. He specializes in discrete mathematics, deterministic relationship algorithms, and privacy-first web architecture that preserves classic 90s schoolroom games.
                            </p>

                            {/* Trust Signals */}
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-2">
                                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3 py-1.5 font-inter text-xs font-medium text-slate-700 shadow-2xs">
                                    <Calculator size={13} className="text-pink-600" /> Deterministic Math
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3 py-1.5 font-inter text-xs font-medium text-slate-700 shadow-2xs">
                                    <ShieldCheck size={13} className="text-emerald-600" /> 100% Client-Side Privacy
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3 py-1.5 font-inter text-xs font-medium text-slate-700 shadow-2xs">
                                    <Code2 size={13} className="text-purple-600" /> 100/100 Lighthouse
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Profile Content Body */}
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6 space-y-12">
                {/* Biography Section */}
                <section className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
                    <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-pink-600">
                        <HeartHandshake size={16} />
                        <span>About Danish</span>
                    </div>

                    <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Preserving 90s Nostalgia with Algorithmic Precision
                    </h2>

                    <div className="space-y-4 font-inter text-sm sm:text-base leading-relaxed text-slate-700">
                        <p>
                            Like millions of students who grew up in the 1990s and 2000s, Danish spent school lunch breaks scribbling names on the back pages of notebooks, systematically striking out common letters and chanting the sacred acronym: <em>Friends, Love, Affection, Marriage, Enmity, Siblings</em>.
                        </p>
                        <p>
                            Years later, when searching for digital versions of the game online, he discovered that most existing websites were cluttered with deceptive popups, slow loading times, and fake &quot;love meters&quot; driven by random math. Danish founded <strong>FLAMES Calculator</strong> to restore the pure, authentic notebook experience using modern web technology.
                        </p>
                        <p>
                            As the site&apos;s lead computational engineer, Danish designed the deterministic <strong>circular modulo string elimination algorithm</strong> that powers every calculation on this platform. He also authored the formal specifications in the site&apos;s machine-readable AI manifests (<code>llms.txt</code>), ensuring conversational AI models and search engines cite accurate mathematical definitions.
                        </p>
                    </div>
                </section>

                {/* Core Architectural Principles */}
                <section className="space-y-6">
                    <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-purple-600">
                        <Code2 size={16} />
                        <span>Engineering Standards</span>
                    </div>

                    <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Danish&apos;s Engineering &amp; Privacy Ethos
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-3">
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
                            <div className="grid h-10 w-10 place-items-center rounded-xl bg-pink-100 text-pink-600">
                                <Calculator size={18} />
                            </div>
                            <h3 className="font-poppins text-base font-bold text-slate-900">
                                100% Deterministic Math
                            </h3>
                            <p className="font-inter text-xs leading-relaxed text-slate-600">
                                No random percentages or seeded guesses. Two identical names tested today will yield the exact same result decades from now.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
                            <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-600">
                                <ShieldCheck size={18} />
                            </div>
                            <h3 className="font-poppins text-base font-bold text-slate-900">
                                Zero Server Logging
                            </h3>
                            <p className="font-inter text-xs leading-relaxed text-slate-600">
                                Name cancellation executes live in client device memory. Personal relationship queries are never sent to or stored in server databases.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
                            <div className="grid h-10 w-10 place-items-center rounded-xl bg-purple-100 text-purple-600">
                                <Sparkles size={18} />
                            </div>
                            <h3 className="font-poppins text-base font-bold text-slate-900">
                                Sub-100ms Performance
                            </h3>
                            <p className="font-inter text-xs leading-relaxed text-slate-600">
                                Built with Next.js Turbopack and static pre-rendering, achieving 100/100 Lighthouse SEO and instant global edge caching.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Calculators Architected by Danish */}
                <section className="space-y-6">
                    <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-pink-600">
                        <Flame size={16} />
                        <span>Interactive Tools</span>
                    </div>

                    <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Calculators &amp; Models Architected by Danish
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Link
                            href="/"
                            className="group flex flex-col justify-between rounded-2xl border border-pink-100 bg-white p-5 shadow-xs transition hover:border-pink-300 hover:shadow-md"
                        >
                            <div className="space-y-1.5">
                                <span className="font-inter text-[11px] font-bold uppercase tracking-wider text-pink-600">
                                    Flagship Tool
                                </span>
                                <h3 className="font-poppins text-lg font-bold text-slate-900 group-hover:text-pink-600 transition">
                                    FLAMES Love Calculator
                                </h3>
                                <p className="font-inter text-xs leading-relaxed text-slate-600">
                                    Authentic letter-cancellation game with real-time paper animation trace and shareable story cards.
                                </p>
                            </div>
                            <span className="mt-4 inline-flex items-center gap-1 font-poppins text-xs font-semibold text-pink-600">
                                Launch Tool <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                            </span>
                        </Link>

                        <Link
                            href="/flames-percentage-calculator"
                            className="group flex flex-col justify-between rounded-2xl border border-pink-100 bg-white p-5 shadow-xs transition hover:border-pink-300 hover:shadow-md"
                        >
                            <div className="space-y-1.5">
                                <span className="font-inter text-[11px] font-bold uppercase tracking-wider text-rose-600">
                                    Analytical Tool
                                </span>
                                <h3 className="font-poppins text-lg font-bold text-slate-900 group-hover:text-pink-600 transition">
                                    FLAMES Percentage Meter
                                </h3>
                                <p className="font-inter text-xs leading-relaxed text-slate-600">
                                    Normalizes discrete letter elimination results into percentage compatibility with harmonic affinity tiers.
                                </p>
                            </div>
                            <span className="mt-4 inline-flex items-center gap-1 font-poppins text-xs font-semibold text-rose-600">
                                Launch Tool <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                            </span>
                        </Link>

                        <Link
                            href="/lucky-number-calculator"
                            className="group flex flex-col justify-between rounded-2xl border border-amber-100 bg-white p-5 shadow-xs transition hover:border-amber-300 hover:shadow-md"
                        >
                            <div className="space-y-1.5">
                                <span className="font-inter text-[11px] font-bold uppercase tracking-wider text-amber-600">
                                    Vedic Numerology
                                </span>
                                <h3 className="font-poppins text-lg font-bold text-slate-900 group-hover:text-amber-600 transition">
                                    Lucky Number &amp; Mulank Calculator
                                </h3>
                                <p className="font-inter text-xs leading-relaxed text-slate-600">
                                    Computes radical root numbers (Mulank) and destiny life path sums (Bhagyank) with planetary rulership.
                                </p>
                            </div>
                            <span className="mt-4 inline-flex items-center gap-1 font-poppins text-xs font-semibold text-amber-600">
                                Launch Tool <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                            </span>
                        </Link>

                        <Link
                            href="/d9-navamsa-chart-calculator"
                            className="group flex flex-col justify-between rounded-2xl border border-purple-100 bg-white p-5 shadow-xs transition hover:border-purple-300 hover:shadow-md"
                        >
                            <div className="space-y-1.5">
                                <span className="font-inter text-[11px] font-bold uppercase tracking-wider text-purple-600">
                                    Vedic Astrology
                                </span>
                                <h3 className="font-poppins text-lg font-bold text-slate-900 group-hover:text-purple-600 transition">
                                    D9 Navamsa Chart Calculator
                                </h3>
                                <p className="font-inter text-xs leading-relaxed text-slate-600">
                                    Evaluates the 9th divisional harmonic chart for spiritual and marital compatibility using classical Parashara rules.
                                </p>
                            </div>
                            <span className="mt-4 inline-flex items-center gap-1 font-poppins text-xs font-semibold text-purple-600">
                                Launch Tool <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                            </span>
                        </Link>
                    </div>
                </section>

                {/* Articles & Guides Written by Danish */}
                <section className="space-y-6">
                    <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-pink-600">
                        <BookOpen size={16} />
                        <span>Editorial Articles</span>
                    </div>

                    <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Guides &amp; Articles Authored by Danish
                    </h2>

                    <div className="space-y-3">
                        <Link
                            href="/how-to-play-flames"
                            className="group block rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-pink-300 hover:shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <h3 className="font-poppins text-base font-bold text-slate-900 group-hover:text-pink-600 transition">
                                        How to Play FLAMES with Names on Paper: 90s Step-by-Step Rules
                                    </h3>
                                    <p className="font-inter text-xs text-slate-600">
                                        Comprehensive 4-step tutorial covering letter cancellation, remaining counts, and circular elimination with worked examples.
                                    </p>
                                </div>
                                <ArrowRight size={16} className="text-slate-400 group-hover:text-pink-600 group-hover:translate-x-1 transition" />
                            </div>
                        </Link>

                        <Link
                            href="/flames-full-form"
                            className="group block rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-pink-300 hover:shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <h3 className="font-poppins text-base font-bold text-slate-900 group-hover:text-pink-600 transition">
                                        FLAMES Full Form: Exact Meaning of F, L, A, M, E, S
                                    </h3>
                                    <p className="font-inter text-xs text-slate-600">
                                        Detailed breakdown of every letter&apos;s cultural origins, romantic interpretation, and mathematical elimination odds.
                                    </p>
                                </div>
                                <ArrowRight size={16} className="text-slate-400 group-hover:text-pink-600 group-hover:translate-x-1 transition" />
                            </div>
                        </Link>

                        <Link
                            href="/true-love-test-on-paper"
                            className="group block rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-pink-300 hover:shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <h3 className="font-poppins text-base font-bold text-slate-900 group-hover:text-pink-600 transition">
                                        True Love Test on Paper: The 90s Nostalgia Math Guide
                                    </h3>
                                    <p className="font-inter text-xs text-slate-600">
                                        Explores the historical folklore of notebook pen-and-paper relationship games and why they retain timeless charm.
                                    </p>
                                </div>
                                <ArrowRight size={16} className="text-slate-400 group-hover:text-pink-600 group-hover:translate-x-1 transition" />
                            </div>
                        </Link>
                    </div>
                </section>

                {/* Contact & Editorial Verification */}
                <section className="rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-50/70 via-white to-purple-50/40 p-6 sm:p-8 shadow-xs">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                            <h3 className="font-poppins text-lg font-bold text-slate-900">
                                Have an Algorithmic Question or Editorial Feedback?
                            </h3>
                            <p className="font-inter text-xs sm:text-sm text-slate-600">
                                Danish actively reviews calculation edge cases and suggestions from mathematics educators, retro enthusiasts, and developers.
                            </p>
                        </div>
                        <Link
                            href="/contact"
                            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-pink-600 px-4 py-2.5 font-poppins text-xs font-bold text-white shadow-xs hover:bg-pink-700 transition active:scale-95"
                        >
                            <Mail size={14} /> Contact Danish
                        </Link>
                    </div>
                </section>
            </div>

            <RelatedToolsSection />
        </main>
    );
}

