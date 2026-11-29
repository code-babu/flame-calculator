import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
    CheckCircle2,
    Calculator,
    ShieldCheck,
    BookOpen,
    Code2,
    HeartHandshake,
    Flame,
    ArrowRight,
    Mail,
    Award,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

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
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }}
            />

            {/* Velvet Claret Profile Header */}
            <header className="velvet-surface border-b border-rose-200/15 px-6 pb-14 pt-28 text-[#fff5f6] sm:pt-32">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs
                        items={[
                            { label: "About Us", href: "/about" },
                            { label: "Danish Khan" },
                        ]}
                        tone="dark"
                        className="mb-8"
                    />

                    <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
                        <div className="relative shrink-0">
                            <div className="relative h-44 w-44 overflow-hidden rounded-2xl border-2 border-rose-200/25 sm:h-48 sm:w-48">
                                <Image
                                    src="/authors/danish-khan.jpg"
                                    alt="Danish Khan - Founder & Lead Algorithm Developer"
                                    fill
                                    priority
                                    sizes="(max-width: 640px) 176px, 192px"
                                    className="object-cover"
                                />
                            </div>
                            <span
                                title="Verified Author & Engineer"
                                className="absolute -bottom-2 -right-2 flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#16a34a] px-2.5 py-1 text-xs font-medium text-white"
                            >
                                <CheckCircle2 size={13} strokeWidth={1.75} /> Verified Author
                            </span>
                        </div>

                        <div className="flex-1 space-y-3 text-center md:text-left">
                            <p className="inline-flex items-center gap-2 text-xs font-medium text-[#fb7185]">
                                <Award size={14} strokeWidth={1.5} />
                                <span>Founder &amp; Chief Engineer</span>
                            </p>

                            <h1 className="font-serif-display text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
                                Danish Khan
                            </h1>

                            <p className="text-base font-medium text-[#fb7185] sm:text-lg">
                                Lead Algorithm Developer &amp; Nostalgia Computing Architect
                            </p>

                            <p className="max-w-2xl text-sm leading-relaxed text-[#fecdd3]/85 sm:text-base">
                                Danish Khan is the founder and lead computational engineer behind FLAMES Calculator, specializing in discrete mathematics, deterministic relationship algorithms, and client-side privacy architecture.
                            </p>

                            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 md:justify-start">
                                <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200/15 bg-[#340e21]/90 px-3 py-1.5 text-xs text-[#fecdd3]">
                                    <Calculator size={13} strokeWidth={1.5} className="text-[#fb7185]" /> Deterministic math
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200/15 bg-[#340e21]/90 px-3 py-1.5 text-xs text-[#fecdd3]">
                                    <ShieldCheck size={13} strokeWidth={1.5} className="text-[#34d399]" /> Client-side privacy
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200/15 bg-[#340e21]/90 px-3 py-1.5 text-xs font-mono tabular-nums text-[#fecdd3]">
                                    <Code2 size={13} strokeWidth={1.5} className="text-[#fbbf24]" /> 100/100 Lighthouse
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="mx-auto max-w-4xl px-6">
                <AdSenseDisplay eager variant="top" className="mt-8" />
            </div>

            <div className="mx-auto max-w-4xl space-y-12 px-6 py-14">
                {/* Biography */}
                <section className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 sm:p-8">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <HeartHandshake size={15} strokeWidth={1.5} />
                        <span>About Danish</span>
                    </div>

                    <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                        Preserving 90s nostalgia with algorithmic precision
                    </h2>

                    <div className="space-y-4 text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        <p>
                            Like millions of students growing up in the 1990s and 2000s, Danish spent school breaks scribbling names on notebook back pages, crossing out common letters and chanting{" "}
                            <strong className="font-medium text-[#260917]">Friends, Love, Affection, Marriage, Enemies, Siblings</strong>.
                        </p>
                        <p>
                            When looking for digital versions years later, most sites were cluttered with popups and random number generators. Danish founded{" "}
                            <strong className="font-medium text-[#260917]">FLAMES Calculator</strong> to restore the authentic paper game with transparent math.
                        </p>
                        <p>
                            He designed the deterministic circular modulo string-elimination engine powering every tool on the site and authored the formal specifications in{" "}
                            <code className="font-mono text-[#be185d]">llms.txt</code>.
                        </p>
                    </div>
                </section>

                {/* Engineering Principles */}
                <section className="space-y-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <Code2 size={15} strokeWidth={1.5} />
                        <span>Engineering standards</span>
                    </div>

                    <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                        Engineering &amp; privacy ethos
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="space-y-2.5 rounded-xl border border-[#fecdd3] bg-white p-5">
                            <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#ffe4e6] text-[#be185d]">
                                <Calculator size={17} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-base font-medium text-[#260917]">Deterministic math</h3>
                            <p className="text-xs leading-relaxed text-[#6d283d]">
                                No random percentages. Two identical names tested today yield the exact same result years from now.
                            </p>
                        </div>

                        <div className="space-y-2.5 rounded-xl border border-[#fecdd3] bg-white p-5">
                            <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#d1fae5] text-[#047857]">
                                <ShieldCheck size={17} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-base font-medium text-[#260917]">Zero server logging</h3>
                            <p className="text-xs leading-relaxed text-[#6d283d]">
                                Calculations execute in browser memory — queries are never sent to or stored in server databases.
                            </p>
                        </div>

                        <div className="space-y-2.5 rounded-xl border border-[#fecdd3] bg-white p-5">
                            <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#f3e8ff] text-[#7e22ce]">
                                <Code2 size={17} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-base font-medium text-[#260917]">Sub-100ms performance</h3>
                            <p className="text-xs leading-relaxed text-[#6d283d]">
                                Built with Next.js static pre-rendering for instant page loads across desktop and mobile.
                            </p>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Calculators Architected */}
                <section className="space-y-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <Flame size={15} strokeWidth={1.5} />
                        <span>Interactive tools</span>
                    </div>

                    <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                        Calculators &amp; models architected by Danish
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {[
                            {
                                href: "/",
                                tag: "Flagship tool",
                                title: "FLAMES Love Calculator",
                                desc: "Authentic letter-cancellation game with real-time paper animation trace and shareable story cards.",
                            },
                            {
                                href: "/flames-percentage-calculator",
                                tag: "Analytical tool",
                                title: "FLAMES Percentage Meter",
                                desc: "Normalizes discrete letter elimination results into percentage compatibility with harmonic affinity tiers.",
                            },
                            {
                                href: "/lucky-number-calculator",
                                tag: "Vedic numerology",
                                title: "Lucky Number & Mulank Calculator",
                                desc: "Computes radical root numbers (Mulank) and destiny life path sums (Bhagyank) with planetary rulership.",
                            },
                            {
                                href: "/d9-navamsa-chart-calculator",
                                tag: "Vedic astrology",
                                title: "D9 Navamsa Chart Calculator",
                                desc: "Evaluates the 9th divisional harmonic chart for spiritual and marital compatibility using classical Parashara rules.",
                            },
                        ].map((tool) => (
                            <Link
                                key={tool.href}
                                href={tool.href}
                                className="group flex flex-col justify-between rounded-xl border border-[#fecdd3] bg-white p-5 transition-colors hover:border-[#fb7185]"
                            >
                                <div className="space-y-1.5">
                                    <span className="font-mono text-xs text-[#be185d]">{tool.tag}</span>
                                    <h3 className="text-base font-medium text-[#260917] group-hover:text-[#be185d]">
                                        {tool.title}
                                    </h3>
                                    <p className="text-xs leading-relaxed text-[#6d283d]">{tool.desc}</p>
                                </div>
                                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#be185d]">
                                    Launch tool <ArrowRight size={13} strokeWidth={1.5} />
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Articles Authored */}
                <section className="space-y-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <BookOpen size={15} strokeWidth={1.5} />
                        <span>Editorial articles</span>
                    </div>

                    <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                        Guides &amp; articles authored by Danish
                    </h2>

                    <div className="space-y-3">
                        {[
                            {
                                href: "/how-to-play-flames",
                                title: "How to Play FLAMES with Names on Paper: 90s Step-by-Step Rules",
                                desc: "Four-step tutorial covering letter cancellation, remaining counts, and circular elimination with worked examples.",
                            },
                            {
                                href: "/flames-full-form",
                                title: "FLAMES Full Form: Exact Meaning of F, L, A, M, E, S",
                                desc: "Detailed breakdown of every letter's cultural origins, romantic interpretation, and elimination odds.",
                            },
                            {
                                href: "/true-love-test-on-paper",
                                title: "True Love Test on Paper: The 90s Nostalgia Math Guide",
                                desc: "Explores the folklore of notebook pen-and-paper relationship games and why they remain popular.",
                            },
                        ].map((article) => (
                            <Link
                                key={article.href}
                                href={article.href}
                                className="group block rounded-xl border border-[#fecdd3] bg-white p-5 transition-colors hover:border-[#fb7185]"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <div className="space-y-1">
                                        <h3 className="text-base font-medium text-[#260917] group-hover:text-[#be185d]">
                                            {article.title}
                                        </h3>
                                        <p className="text-xs text-[#6d283d]">{article.desc}</p>
                                    </div>
                                    <ArrowRight size={16} strokeWidth={1.5} className="shrink-0 text-[#883d52] group-hover:text-[#be185d]" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Contact Callout */}
                <section className="rounded-2xl border border-[#fecdd3] bg-white p-6 sm:p-8">
                    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="space-y-1">
                            <h3 className="font-serif-display text-xl font-medium text-[#260917]">
                                Algorithmic question or editorial feedback?
                            </h3>
                            <p className="text-sm text-[#6d283d]">
                                Danish reviews calculation edge cases and suggestions from educators, retro enthusiasts, and developers.
                            </p>
                        </div>
                        <Link
                            href="/contact"
                            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#be185d] px-4 text-xs font-medium text-white transition-colors hover:bg-[#9f1239]"
                        >
                            <Mail size={14} strokeWidth={1.5} /> Contact Danish
                        </Link>
                    </div>
                </section>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
