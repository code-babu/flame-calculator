import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import {
    ShieldCheck,
    Calculator,
    Users,
    Award,
    Flame,
    CheckCircle2,
    Lock,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

const pageTitle = "About FLAMES Calculator — Mission, Math & Editorial Team";
const pageDescription =
    "Learn about FLAMES Calculator: our founding story, deterministic mathematical algorithm, strict privacy policy, and the passionate team preserving 90s nostalgia.";
const pageUrl = "https://www.flamecalculator.in/about";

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

const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: pageTitle,
    description: pageDescription,
    url: pageUrl,
    mainEntity: {
        "@type": "Organization",
        name: "FLAMES Calculator",
        url: "https://www.flamecalculator.in",
        logo: "https://www.flamecalculator.in/apple-touch-icon.png",
        description:
            "The web's most authoritative, privacy-respecting platform for the classic 1990s FLAMES love calculator and relationship compatibility game.",
        foundingDate: "2024",
        founder: {
            "@type": "Person",
            name: "Danish Khan",
            jobTitle: "Founder & Lead Computational Engineer",
            image: "https://www.flamecalculator.in/authors/danish-khan.jpg",
            url: "https://www.flamecalculator.in/author/danish-khan",
            description:
                "Software engineer and algorithm designer passionate about nostalgic software, combinatorial mathematics, and delightful privacy-first user experiences.",
        },
        employee: [
            {
                "@type": "Person",
                name: "Priya Sharma",
                jobTitle: "Editorial Director & Relationship Culture Researcher",
                description:
                    "Writer and pop-culture archivist specializing in retro childhood games, social anthropology, and relationship psychology.",
            },
            {
                "@type": "Person",
                name: "Rohan Varma",
                jobTitle: "UI/UX & Interactive Design Lead",
                description:
                    "Product designer specializing in micro-interactions, responsive paper simulators, and accessible web standards.",
            },
        ],
    },
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
            />

            <PageHero
                breadcrumbs={[{ label: "About Us" }]}
                eyebrow="Mission & methodology"
                title="Preserving 90s school romance through transparent math"
                description="FLAMES Calculator brings back 1990s notebook games with fast, deterministic math and zero data collection."
            >
                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-rose-200/15 pt-6 sm:grid-cols-4">
                    <div className="rounded-xl border border-rose-200/15 bg-[#340e21]/90 p-4 text-center">
                        <p className="font-mono text-2xl font-medium tabular-nums text-[#fb7185] sm:text-3xl">100%</p>
                        <p className="mt-1 text-xs text-[#fecdd3]/80">Deterministic math</p>
                    </div>
                    <div className="rounded-xl border border-rose-200/15 bg-[#340e21]/90 p-4 text-center">
                        <p className="font-mono text-2xl font-medium tabular-nums text-[#34d399] sm:text-3xl">0%</p>
                        <p className="mt-1 text-xs text-[#fecdd3]/80">Data tracked</p>
                    </div>
                    <div className="rounded-xl border border-rose-200/15 bg-[#340e21]/90 p-4 text-center">
                        <p className="font-mono text-2xl font-medium tabular-nums text-[#fbbf24] sm:text-3xl">1990s</p>
                        <p className="mt-1 text-xs text-[#fecdd3]/80">Paper heritage</p>
                    </div>
                    <div className="rounded-xl border border-rose-200/15 bg-[#340e21]/90 p-4 text-center">
                        <p className="font-mono text-2xl font-medium tabular-nums text-[#c084fc] sm:text-3xl">6</p>
                        <p className="mt-1 text-xs text-[#fecdd3]/80">Canonical outcomes</p>
                    </div>
                </div>
            </PageHero>

            <div className="mx-auto max-w-4xl px-6">
                <AdSenseDisplay eager variant="top" className="mt-8" />
            </div>

            <div className="mx-auto max-w-4xl px-6 py-14">
                <article className="space-y-12 text-base leading-relaxed text-[#6d283d]">
                    {/* Section 1: Origin Story */}
                    <section className="space-y-4">
                        <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                            <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                            The origin story
                        </p>
                        <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                            From torn notebook pages to modern web engineering
                        </h2>
                        <p>
                            Before smartphones and dating apps existed, students had a simple way to test romance:{" "}
                            <strong className="font-medium text-[#260917]">the paper FLAMES game</strong>. You wrote two names, crossed out matching letters with a pen, and counted what remained.
                        </p>
                        <p>
                            Over time, early websites replaced those rules with random number generators and cluttered popups. In 2024, we built{" "}
                            <strong className="font-medium text-[#260917]">FLAMES Calculator</strong> to restore the exact 90s notebook experience with instant speed and complete privacy.
                        </p>
                    </section>

                    {/* Section 2: Mathematical Rigor */}
                    <section className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 sm:p-8">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#be185d]">
                            <Calculator size={15} strokeWidth={1.5} />
                            <span>Algorithmic methodology</span>
                        </div>
                        <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                            Our deterministic mathematical standard
                        </h2>
                        <p className="text-sm sm:text-base">
                            Generic love testers pick random numbers. Our calculator follows the exact step-by-step rules from 1990s school notebooks:
                        </p>
                        <div className="space-y-3 text-sm text-[#6d283d]">
                            <div className="flex items-start gap-3 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                                <CheckCircle2 className="mt-0.5 shrink-0 text-[#be185d]" size={17} strokeWidth={1.5} />
                                <div>
                                    <strong className="font-medium text-[#260917]">Pairwise letter cancellation:</strong>{" "}
                                    Common characters across both names are stripped pair-by-pair (case-insensitive, whitespace-filtered) so every occurrence matches accurately.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                                <CheckCircle2 className="mt-0.5 shrink-0 text-[#be185d]" size={17} strokeWidth={1.5} />
                                <div>
                                    <strong className="font-medium text-[#260917]">Remainder counting (N):</strong>{" "}
                                    Remaining unmatched characters across both names are summed to define the step interval <code className="font-mono text-[#be185d]">N</code>.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                                <CheckCircle2 className="mt-0.5 shrink-0 text-[#be185d]" size={17} strokeWidth={1.5} />
                                <div>
                                    <strong className="font-medium text-[#260917]">Circular elimination:</strong>{" "}
                                    Counting clockwise through <code className="font-mono text-[#be185d]">F-L-A-M-E-S</code>, eliminating the landed letter, and continuing from the next character until one letter remains.
                                </div>
                            </div>
                        </div>
                        <p className="text-sm text-[#883d52]">
                            Testing the same two names always produces the identical outcome — just like on paper.
                        </p>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 3: Privacy */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#047857]">
                            <Lock size={15} strokeWidth={1.5} />
                            <span>Privacy &amp; data ethics</span>
                        </div>
                        <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                            Zero logging. 100% client-side calculations.
                        </h2>
                        <ul className="space-y-3 text-sm sm:text-base">
                            <li className="flex items-start gap-2.5">
                                <ShieldCheck size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-[#047857]" />
                                <span>
                                    <strong className="font-medium text-[#260917]">No names stored:</strong>{" "}
                                    Names never touch a database or server storage. String cancellation runs locally in browser memory.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <ShieldCheck size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-[#047857]" />
                                <span>
                                    <strong className="font-medium text-[#260917]">No account required:</strong>{" "}
                                    No sign-ups, emails, or social logins needed to run tests or export story cards.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <ShieldCheck size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-[#047857]" />
                                <span>
                                    <strong className="font-medium text-[#260917]">Encrypted transport:</strong>{" "}
                                    Protected via TLS/HTTPS encryption with HSTS.
                                </span>
                            </li>
                        </ul>
                    </section>

                    {/* Section 4: Team */}
                    <section className="space-y-6">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#be185d]">
                            <Users size={15} strokeWidth={1.5} />
                            <span>Editorial &amp; engineering team</span>
                        </div>
                        <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                            The people behind the platform
                        </h2>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="flex flex-col justify-between rounded-xl border border-[#fecdd3] bg-white p-5">
                                <div>
                                    <div className="relative h-14 w-14 overflow-hidden rounded-lg border border-[#fecdd3]">
                                        <Image
                                            src="/authors/danish-khan.jpg"
                                            alt="Danish Khan"
                                            fill
                                            sizes="56px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <h3 className="mt-4 text-base font-medium text-[#260917]">
                                        <Link href="/author/danish-khan" className="hover:text-[#be185d]">
                                            Danish Khan
                                        </Link>
                                    </h3>
                                    <p className="text-xs font-medium text-[#be185d]">Founder &amp; Computational Lead</p>
                                    <p className="mt-2.5 text-xs leading-relaxed text-[#6d283d]">
                                        Software engineer and mathematical algorithm researcher behind the deterministic letter-elimination engine.
                                    </p>
                                </div>
                                <div className="mt-4 border-t border-[#ffe4e6] pt-3">
                                    <Link href="/author/danish-khan" className="text-xs font-medium text-[#be185d] hover:underline">
                                        View profile &amp; bio →
                                    </Link>
                                </div>
                            </div>

                            <div className="rounded-xl border border-[#fecdd3] bg-white p-5">
                                <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#f3e8ff] font-serif-display text-lg font-medium text-[#7e22ce]">
                                    PS
                                </div>
                                <h3 className="mt-4 text-base font-medium text-[#260917]">Priya Sharma</h3>
                                <p className="text-xs font-medium text-[#7e22ce]">Editorial Director</p>
                                <p className="mt-2.5 text-xs leading-relaxed text-[#6d283d]">
                                    Cultural journalist and researcher studying relationship traditions, retro school games, and digital folklore.
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#fecdd3] bg-white p-5">
                                <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#ffe4e6] font-serif-display text-lg font-medium text-[#be185d]">
                                    RV
                                </div>
                                <h3 className="mt-4 text-base font-medium text-[#260917]">Rohan Varma</h3>
                                <p className="text-xs font-medium text-[#be185d]">UX &amp; Creative Designer</p>
                                <p className="mt-2.5 text-xs leading-relaxed text-[#6d283d]">
                                    Product designer focused on paper simulators, canvas rendering, and accessible web interfaces.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 5: Editorial Standards */}
                    <section className="rounded-2xl border border-[#fecdd3] bg-white p-6 sm:p-8">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#be185d]">
                            <Award size={15} strokeWidth={1.5} />
                            <span>Editorial principles &amp; curation</span>
                        </div>
                        <h2 className="mt-2 font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917]">
                            Ongoing curation &amp; mathematical verification
                        </h2>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                                <h3 className="text-sm font-medium text-[#260917]">Deterministic mathematical audits</h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                                    Every algorithm (circular modulo elimination, Chaldean frequencies, Mulank reductions, and D9 harmonic matrices) is tested against edge cases.
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#e9d5ff] bg-[#faf5ff] p-4">
                                <h3 className="text-sm font-medium text-[#260917]">Bi-annual editorial curation</h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                                    Cultural histories, game rules, and technical guides are reviewed regularly for accuracy and accessibility.
                                </p>
                            </div>
                        </div>
                        <p className="mt-4 text-sm text-[#6d283d]">
                            Questions or corrections? Email{" "}
                            <a href="mailto:biosstyle909@gmail.com" className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]">
                                biosstyle909@gmail.com
                            </a>{" "}
                            or visit our{" "}
                            <Link href="/contact" className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]">
                                Contact Us
                            </Link>{" "}
                            page.
                        </p>
                    </section>

                    {/* Interactive CTA */}
                    <div className="velvet-surface flex flex-col items-center justify-between gap-4 rounded-2xl border border-rose-200/15 p-8 text-[#fff5f6] sm:flex-row">
                        <div>
                            <h2 className="font-serif-display text-2xl font-medium text-white">Ready to try the game?</h2>
                            <p className="mt-1 text-sm text-[#fecdd3]/85">
                                Test your compatibility with the classic FLAMES calculator.
                            </p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-[#be185d] px-5 text-sm font-medium text-white transition-colors hover:bg-[#9f1239]"
                        >
                            <Flame size={16} strokeWidth={1.5} />
                            Calculate FLAMES
                        </Link>
                    </div>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
