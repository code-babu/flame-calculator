import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { 
    HeartHandshake, 
    ShieldCheck, 
    Calculator, 
    Sparkles, 
    Users, 
    Award, 
    Flame, 
    CheckCircle2, 
    Lock
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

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
            description: "Software engineer and algorithm designer passionate about nostalgic software, combinatorial mathematics, and delightful privacy-first user experiences.",
        },
        employee: [
            {
                "@type": "Person",
                name: "Priya Sharma",
                jobTitle: "Editorial Director & Relationship Culture Researcher",
                description: "Writer and pop-culture archivist specializing in retro childhood games, social anthropology, and relationship psychology.",
            },
            {
                "@type": "Person",
                name: "Rohan Varma",
                jobTitle: "UI/UX & Interactive Design Lead",
                description: "Product designer specializing in micro-interactions, responsive paper simulators, and accessible web standards.",
            },
        ],
    },
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-slate-50/50 text-slate-800">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
            />

            {/* Header Hero */}
            <header className="border-b border-pink-100/60 bg-gradient-to-b from-pink-50/70 via-white to-transparent px-5 pb-14 pt-32 sm:pt-36">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs items={[{ label: "About Us" }]} className="mb-6" />

                    <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-pink-600 shadow-2xs">
                        <HeartHandshake size={14} /> Our Mission &amp; Methodology
                    </div>

                    <h1 className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Preserving 90s School Romance Through Transparent Math
                    </h1>

                    <p className="mt-5 font-inter text-lg leading-relaxed text-slate-600">
                        FLAMES Calculator was created for millions of students and nostalgia lovers who remember secretly scribbling names in the margins of school notebooks. We built the web&apos;s most accurate, transparent, and private platform to bring that timeless classroom ritual into the modern digital era.
                    </p>

                    {/* Stats Grid */}
                    <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200/60 pt-6 sm:grid-cols-4">
                        <div className="rounded-2xl border border-pink-100 bg-white/70 p-4 text-center">
                            <p className="font-poppins text-2xl font-bold text-pink-600 sm:text-3xl">100%</p>
                            <p className="mt-1 font-inter text-xs text-slate-500">Deterministic Math</p>
                        </div>
                        <div className="rounded-2xl border border-purple-100 bg-white/70 p-4 text-center">
                            <p className="font-poppins text-2xl font-bold text-purple-600 sm:text-3xl">0%</p>
                            <p className="mt-1 font-inter text-xs text-slate-500">Data Tracked / Stored</p>
                        </div>
                        <div className="rounded-2xl border border-rose-100 bg-white/70 p-4 text-center">
                            <p className="font-poppins text-2xl font-bold text-rose-600 sm:text-3xl">1990s</p>
                            <p className="mt-1 font-inter text-xs text-slate-500">Authentic Heritage</p>
                        </div>
                        <div className="rounded-2xl border border-amber-100 bg-white/70 p-4 text-center">
                            <p className="font-poppins text-2xl font-bold text-amber-600 sm:text-3xl">6</p>
                            <p className="mt-1 font-inter text-xs text-slate-500">Canonical Outcomes</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content Sections */}
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6">
                <article className="space-y-12 font-inter text-base leading-relaxed text-slate-700 sm:text-lg">
                    
                    {/* Section 1: The Origin Story */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-pink-600">
                            <Sparkles size={16} />
                            <span>The Origin Story</span>
                        </div>
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            From Torn Notebook Pages to Modern Web Engineering
                        </h2>
                        <p>
                            Before smartphones, instant messaging, and algorithmic dating apps existed, youth across the world had a playful, universal language for romance: <strong>the paper FLAMES game</strong>. Written down during lunch breaks, study halls, or whispered late-night sleepovers, two names were compared by meticulously crossing off identical letters with blue and red ballpoint pens.
                        </p>
                        <p>
                            As the internet evolved, early online love calculators often replaced this beloved paper game with pseudo-random number generators or spam-laden ad traps. In 2024, our founders noticed that nobody had built a truly premium, mathematically authentic, and ad-respectful home for FLAMES.
                        </p>
                        <p>
                            We launched <strong>FLAMES Calculator</strong> with a singular mission: to provide the exact nostalgia, transparency, and charm of the original pencil-and-paper game with the convenience, speed, and responsiveness of modern web technology.
                        </p>
                    </section>

                    {/* Section 2: Mathematical Rigor & Methodology */}
                    <section className="space-y-4 rounded-3xl border border-pink-100 bg-gradient-to-br from-pink-50/50 via-white to-purple-50/30 p-6 sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-purple-600">
                            <Calculator size={16} />
                            <span>Algorithmic Methodology</span>
                        </div>
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Our 100% Deterministic Mathematical Standard
                        </h2>
                        <p>
                            Unlike generic love calculators that return arbitrary percentages or random outcomes, our engine implements the strict, deterministic <strong>Josephus-variant circular modulo elimination algorithm</strong>:
                        </p>
                        <div className="space-y-3 font-inter text-sm text-slate-700">
                            <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-2xs border border-slate-200/60">
                                <CheckCircle2 className="mt-0.5 shrink-0 text-pink-600" size={18} />
                                <div>
                                    <strong className="text-slate-900">Pairwise Letter Cancellation:</strong> Common characters across both names are stripped pair-by-pair (case-insensitive, whitespace-filtered) so that every occurrence is accurately matched.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-2xs border border-slate-200/60">
                                <CheckCircle2 className="mt-0.5 shrink-0 text-pink-600" size={18} />
                                <div>
                                    <strong className="text-slate-900">Remainder Counting (N):</strong> Total remaining unmatched characters across both names are summed to define the step interval <code>N</code>.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-2xs border border-slate-200/60">
                                <CheckCircle2 className="mt-0.5 shrink-0 text-pink-600" size={18} />
                                <div>
                                    <strong className="text-slate-900">Circular Elimination:</strong> Counting steps clockwise through <code>F-L-A-M-E-S</code>, eliminating the landed letter, and beginning the next round immediately from the succeeding character until exactly 1 letter remains.
                                </div>
                            </div>
                        </div>
                        <p className="text-sm italic text-slate-600">
                            This guarantees that testing the exact same two names will produce the identical result every single time — just like doing it on physical paper.
                        </p>
                    </section>

                    {/* Section 3: Privacy & Zero-Retention Commitment */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-emerald-600">
                            <Lock size={16} />
                            <span>Privacy &amp; Data Ethics</span>
                        </div>
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Zero Logging. 100% Client-Side Calculations.
                        </h2>
                        <p>
                            We know that testing names is an intimate, personal activity. That is why we adhere to an uncompromising privacy-first architecture:
                        </p>
                        <ul className="space-y-2.5 font-inter text-base text-slate-700">
                            <li className="flex items-start gap-2.5">
                                <ShieldCheck size={20} className="mt-1 shrink-0 text-emerald-600" />
                                <span><strong>No Names Are Stored:</strong> Your names never touch a database or persistent server storage. All string cancellation happens live in your device&apos;s browser memory.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <ShieldCheck size={20} className="mt-1 shrink-0 text-emerald-600" />
                                <span><strong>No Account or Login Required:</strong> You never have to provide an email, phone number, or social login to calculate compatibility or generate shareable story cards.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <ShieldCheck size={20} className="mt-1 shrink-0 text-emerald-600" />
                                <span><strong>Encrypted Transport:</strong> All site assets and interactions are protected via 256-bit TLS/HTTPS encryption with HTTP Strict Transport Security (HSTS).</span>
                            </li>
                        </ul>
                    </section>

                    {/* Section 4: Editorial & Engineering Team */}
                    <section className="space-y-6">
                        <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-pink-600">
                            <Users size={16} />
                            <span>Editorial &amp; Engineering Team</span>
                        </div>
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            The People Behind the Platform
                        </h2>
                        <p>
                            Our multidisciplinary team combines software engineering, combinatorics research, and pop-culture archiving to ensure every article, tool, and game is accurate, educational, and fun:
                        </p>

                        <div className="grid gap-6 sm:grid-cols-3">
                            {/* Team Member 1 */}
                            <div className="rounded-2xl border border-pink-200/80 bg-white p-5 shadow-xs flex flex-col justify-between">
                                <div>
                                    <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-pink-200 shadow-xs">
                                        <Image
                                            src="/authors/danish-khan.jpg"
                                            alt="Danish Khan"
                                            fill
                                            sizes="56px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <h3 className="mt-4 font-poppins text-lg font-bold text-slate-900">
                                        <Link href="/author/danish-khan" className="hover:text-pink-600 transition">
                                            Danish Khan
                                        </Link>
                                    </h3>
                                    <p className="font-inter text-xs font-semibold text-pink-600">Founder &amp; Computational Lead</p>
                                    <p className="mt-3 font-inter text-xs leading-relaxed text-slate-600">
                                        Software engineer and mathematical algorithm researcher. Designed the platform&apos;s deterministic circular modulo letter elimination engine and privacy-first architecture.
                                    </p>
                                </div>
                                <div className="mt-4 pt-3 border-t border-slate-100">
                                    <Link href="/author/danish-khan" className="font-poppins text-xs font-semibold text-pink-600 hover:text-pink-700 inline-flex items-center gap-1">
                                        View Full Profile &amp; Bio &rarr;
                                    </Link>
                                </div>
                            </div>

                            {/* Team Member 2 */}
                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                                <div className="grid h-12 w-12 place-items-center rounded-xl bg-purple-100 text-purple-600 font-poppins font-bold text-lg">
                                    PS
                                </div>
                                <h3 className="mt-4 font-poppins text-lg font-bold text-slate-900">Priya Sharma</h3>
                                <p className="font-inter text-xs font-semibold text-purple-600">Editorial Director</p>
                                <p className="mt-3 font-inter text-xs leading-relaxed text-slate-600">
                                    Cultural journalist and researcher studying relationship traditions, retro school games, and digital folklore across South Asia and beyond.
                                </p>
                            </div>

                            {/* Team Member 3 */}
                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                                <div className="grid h-12 w-12 place-items-center rounded-xl bg-rose-100 text-rose-600 font-poppins font-bold text-lg">
                                    RV
                                </div>
                                <h3 className="mt-4 font-poppins text-lg font-bold text-slate-900">Rohan Varma</h3>
                                <p className="font-inter text-xs font-semibold text-rose-600">UX &amp; Creative Designer</p>
                                <p className="mt-3 font-inter text-xs leading-relaxed text-slate-600">
                                    UI/UX specialist focused on tactile animations, SVG graphics, responsive canvas rendering, and accessible web standards.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 5: Editorial Standards, Ongoing Curation & Contact */}
                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-pink-600">
                            <Award size={16} />
                            <span>Editorial Principles &amp; Curation Standards</span>
                        </div>
                        <h2 className="mt-2 font-poppins text-2xl font-bold tracking-tight text-slate-900">
                            Ongoing Curation, Mathematical Verification &amp; Maintenance
                        </h2>
                        <p className="mt-3 text-base text-slate-600">
                            Every interactive calculator, analytical model, and reference guide published on FLAMES Calculator undergoes structured review:
                        </p>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-pink-100 bg-pink-50/40 p-4">
                                <h3 className="font-poppins text-sm font-bold text-slate-900">Deterministic Mathematical Audits</h3>
                                <p className="mt-1 font-inter text-xs leading-relaxed text-slate-600">
                                    Our computational algorithms (circular modulo string elimination, Chaldean sound frequencies, Mulank DOB reductions, and Parashara D9 harmonic matrices) are systematically tested against edge cases to prevent calculation drift.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-purple-100 bg-purple-50/40 p-4">
                                <h3 className="font-poppins text-sm font-bold text-slate-900">Bi-Annual Editorial Curation</h3>
                                <p className="mt-1 font-inter text-xs leading-relaxed text-slate-600">
                                    All cultural histories, game rules, and technical guides are reviewed and refreshed bi-annually to ensure accuracy, mobile accessibility, and user-centric clarity.
                                </p>
                            </div>
                        </div>
                        <p className="mt-4 text-sm text-slate-600">
                            Found a discrepancy or want to suggest an algorithmic refinement? Contact our editorial team directly at <a href="mailto:contact@flamecalculator.in" className="font-semibold text-pink-600 underline hover:text-pink-700">contact@flamecalculator.in</a> or visit our <Link href="/contact" className="font-semibold text-pink-600 underline hover:text-pink-700">Contact Us</Link> portal. All genuine inquiries receive a response within 24–48 hours.
                        </p>
                    </section>

                    {/* Interactive CTA */}
                    <div className="flex flex-col items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 p-8 text-white shadow-lg sm:flex-row">
                        <div>
                            <h2 className="font-poppins text-xl font-bold">Ready to try the game?</h2>
                            <p className="mt-1 font-inter text-sm text-pink-100">Test your compatibility with our authentic, instant FLAMES calculator.</p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-poppins text-sm font-bold text-pink-600 shadow-md transition hover:scale-105"
                        >
                            <Flame size={18} className="fill-pink-600 text-pink-600" />
                            Calculate FLAMES Now
                        </Link>
                    </div>

                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
