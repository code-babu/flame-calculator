import type { Metadata } from "next";
import Link from "next/link";
import {
    Sparkles,
    Moon,
    Flame,
    ShieldCheck,
    Calendar,
    User,
    Zap,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AuthorBox } from "@/components/AuthorBox";
import { AdSenseDisplay } from "@/components/ads";
import { TwinFlameClient } from "./TwinFlameClient";

const pageTitle = "Twin Flame Calculator by Date of Birth: Free Moon Phase & Synastry Test";
const pageDescription =
    "Free Twin Flame calculator by date of birth and names! Calculate your twin flame compatibility, viral TikTok moon phase soulmate test, Life Path numerology, and synastry.";
const pageUrl = "https://www.flamecalculator.in/twin-flame-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "twin flame calculator",
        "free twin flame calculator",
        "twin flame birth chart calculator by date of birth",
        "twin flame birthday calculator",
        "twin flame synastry chart calculator",
        "moon phase twin flame calculator",
        "twin flame birthday calculator free",
        "twin flame moon phase calculator",
        "twin flame vs soulmate calculator",
        "karmic or twin flame calculator",
        "twin flame test by date of birth",
        "mirror soul calculator",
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
        type: "website",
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
            name: "Twin Flame Calculator",
            item: pageUrl,
        },
    ],
};

const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Twin Flame Calculator & Moon Phase Soulmate Test",
    operatingSystem: "All (Web Browser, iOS, Android, Desktop)",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    applicationCategory: "EntertainmentApplication",
    url: pageUrl,
    description: pageDescription,
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
    },
    featureList: [
        "Twin Flame synastry calculation by date of birth and names",
        "Viral TikTok moon phase soulmate test and complementary lunar analysis",
        "Life Path numerology compatibility (1-9 and Master Numbers 11, 22, 33)",
        "Western zodiac elemental harmony (Fire, Earth, Air, Water)",
        "Verdict classification: Twin Flame Mirror Soul vs Karmic Partner vs Kindred Soul",
        "100% free and private browser calculation",
    ],
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "What is a Twin Flame calculator?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A Twin Flame calculator is an astrological and numerological tool that evaluates whether two people share a mirror soul connection. By analyzing dates of birth, Life Path numbers, zodiac element synastry, and birth moon phases, the calculator determines if your dynamic represents a Twin Flame, Karmic bond, or Kindred Soulmate.",
            },
        },
        {
            "@type": "Question",
            name: "How does the Twin Flame moon phase calculator work?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The moon phase soulmate test calculates the exact lunar phase on the day each person was born. In the viral TikTok trend, two people are considered complementary soulmates if their birth moons fit together to form a full circle (such as a Waxing Crescent and Waning Gibbous) or share divine lunar illumination.",
            },
        },
        {
            "@type": "Question",
            name: "What is the difference between a Twin Flame and a Soulmate?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A Soulmate is a soul from your cosmic family that brings peace, harmonious companionship, and unconditional emotional comfort. A Twin Flame is your 'mirror soul'—one soul split into two bodies—that triggers intense personal transformation, exposes unresolved shadows, and accelerates spiritual awakening.",
            },
        },
        {
            "@type": "Question",
            name: "What is a Karmic relationship versus a Twin Flame?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A Karmic relationship is brought together to resolve past-life debts, break toxic patterns, and teach critical emotional lessons. While passionate and magnetic, karmic bonds are usually temporary. Twin Flames, by contrast, share an eternal spiritual thread oriented toward spiritual unity and mutual awakening.",
            },
        },
        {
            "@type": "Question",
            name: "Can two people be Twin Flames if their zodiac signs conflict?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes! Twin Flames frequently have opposing or contrasting sun signs (such as Fire and Water, or Leo and Aquarius). The contrast creates the intense friction and polarity necessary to reflect each other's hidden strengths and shadow selves.",
            },
        },
        {
            "@type": "Question",
            name: "Is this Twin Flame birthday calculator free?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, our Twin Flame calculator is 100% free with unlimited tests. It runs instantly in your browser with zero sign-ups, downloads, or payment required.",
            },
        },
    ],
};

const STAGES = [
    ["Yearning & intuition", "Before meeting, both feel a pull toward a connection they have never experienced."],
    ["The meeting (awakening)", "An instant jolt of recognition, strong eye contact, and déjà vu when paths cross."],
    ["The honeymoon bubble", "An intense period of emotional safety, synchronicities, and effortless closeness."],
    ["The mirror crisis", "Old wounds, abandonment fears, and insecurities surface to be confronted."],
    ["Runner and chaser phase", "One partner pulls back from vulnerability while the other pursues clarity."],
    ["Surrender & inner healing", "Letting go of control and focusing on personal growth rather than forcing the bond."],
    ["Self-actualization", "Reaching emotional balance, steadiness, and grounded self-respect."],
    ["Harmonious union", "Mature reunion built on mutual respect, shared purpose, and steady affection."],
] as const;

export default function TwinFlameCalculatorPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <PageHero
                breadcrumbs={[{ label: "Twin Flame Calculator" }]}
                eyebrow="Astrology & moon phase synastry"
                title="Twin Flame calculator by date of birth"
                description="Calculate your cosmic harmony score, birth moon phase match, Life Path numerology, and zodiac elemental synastry."
                align="center"
            >
                <div className="mt-6 flex flex-wrap items-center justify-center gap-6 border-t border-rose-200/15 pt-4 text-xs text-[#fecdd3]/80">
                    <Link href="/author/danish-khan" className="flex items-center gap-1.5 font-medium text-white hover:text-[#fb7185]">
                        <User size={14} strokeWidth={1.5} className="text-[#fb7185]" /> By Danish Khan
                    </Link>
                    <span className="flex items-center gap-1.5">
                        <Calendar size={14} strokeWidth={1.5} className="text-[#fb7185]" /> Updated November 2026
                    </span>
                    <span className="flex items-center gap-1.5">
                        <ShieldCheck size={14} strokeWidth={1.5} className="text-[#34d399]" /> Free &amp; Private
                    </span>
                </div>
            </PageHero>

            <div className="mx-auto max-w-4xl px-6 py-10">
                <TwinFlameClient />

                <AdSenseDisplay eager variant="top" className="my-10" />

                <article className="mt-10 space-y-12 text-base leading-relaxed text-[#6d283d]">
                    {/* Section 1: How it works */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                            How the Twin Flame calculator by date of birth works
                        </h2>
                        <p>
                            A <strong className="font-medium text-[#260917]">Twin Flame</strong> (mirror soul) reflects complementary masculine and feminine energies across four astrological and numerological checks:
                        </p>
                        <div className="grid gap-4 pt-2 sm:grid-cols-2">
                            <div className="rounded-xl border border-[#e9d5ff] bg-white p-5">
                                <div className="flex items-center gap-2 text-base font-medium text-[#7e22ce]">
                                    <Moon size={17} strokeWidth={1.5} /> 1. Birth moon phase resonance
                                </div>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    Checks lunar cycles on your exact birth dates for complementary phases (such as Waxing Crescent and Waning Gibbous).
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-5">
                                <div className="flex items-center gap-2 text-base font-medium text-[#be185d]">
                                    <Zap size={17} strokeWidth={1.5} /> 2. Life Path numerology
                                </div>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    Computes single-digit Life Path numbers and Master Numbers (11, 22, 33) from birth dates to compare soul alignment.
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#fde68a] bg-white p-5">
                                <div className="flex items-center gap-2 text-base font-medium text-[#b45309]">
                                    <Flame size={17} strokeWidth={1.5} /> 3. Zodiac elemental synastry
                                </div>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    Compares Fire, Earth, Air, and Water elements to measure grounding, drive, and contrast.
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#bfdbfe] bg-white p-5">
                                <div className="flex items-center gap-2 text-base font-medium text-[#1d4ed8]">
                                    <Sparkles size={17} strokeWidth={1.5} /> 4. Phonetic name vibration
                                </div>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    Evaluates character frequencies and acoustic resonance between both names.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Moon Phase */}
                    <section className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 sm:p-8">
                        <div className="flex items-center gap-2.5 text-[#7e22ce]">
                            <Moon size={20} strokeWidth={1.5} />
                            <h2 className="font-serif-display text-2xl font-medium text-[#260917]">
                                The moon phase soulmate connection explained
                            </h2>
                        </div>
                        <p className="text-sm leading-relaxed sm:text-base">
                            In lunar synastry, pairing a partner born under an expanding <em>Waxing phase</em> with one born under a reflective <em>Waning phase</em> balances initiative and emotional depth:
                        </p>
                        <div className="space-y-2 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4 text-xs text-[#6d283d] sm:text-sm">
                            <p>
                                <strong className="font-medium text-[#260917]">Complementary match:</strong> Waxing Crescent (25%) + Waning Gibbous (75%) = 100% Full Moon union.
                            </p>
                            <p>
                                <strong className="font-medium text-[#260917]">Mirror match:</strong> Both born under a Full Moon or New Moon = synchronized temperament.
                            </p>
                        </div>
                    </section>

                    <AdSenseDisplay className="my-8 px-0" />

                    {/* Section 3: Comparison Table */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                            Twin Flame vs Soulmate vs Karmic partner
                        </h2>
                        <div className="overflow-x-auto rounded-xl border border-[#fecdd3] bg-white">
                            <table className="w-full text-left text-xs sm:text-sm">
                                <thead className="border-b border-[#fecdd3] bg-[#fff1f2] font-medium text-[#260917]">
                                    <tr>
                                        <th className="px-4 py-3">Trait</th>
                                        <th className="px-4 py-3 text-[#7e22ce]">Twin Flame</th>
                                        <th className="px-4 py-3 text-[#be185d]">Soulmate</th>
                                        <th className="px-4 py-3 text-[#b45309]">Karmic Partner</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#ffe4e6] text-[#6d283d]">
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-[#260917]">Soul origin</td>
                                        <td className="px-4 py-3">One soul split in two bodies</td>
                                        <td className="px-4 py-3">Compatible souls from same tribe</td>
                                        <td className="px-4 py-3">Unfinished past-life lessons</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-[#260917]">Core purpose</td>
                                        <td className="px-4 py-3">Awakening &amp; ego growth</td>
                                        <td className="px-4 py-3">Companionship &amp; mutual support</td>
                                        <td className="px-4 py-3">Clearing karmic patterns</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-[#260917]">Emotional tone</td>
                                        <td className="px-4 py-3">Intense, electrifying, challenging</td>
                                        <td className="px-4 py-3">Peaceful, secure, soothing</td>
                                        <td className="px-4 py-3">Volatile, intense, temporary</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-[#260917]">Longevity</td>
                                        <td className="px-4 py-3">Eternal thread (intermittent union)</td>
                                        <td className="px-4 py-3">Lifelong partnership</td>
                                        <td className="px-4 py-3">Ends once lesson completes</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Section 4: 8 Stages */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                            The 8 stages of a Twin Flame relationship
                        </h2>
                        <ol className="space-y-3 text-sm sm:text-base">
                            {STAGES.map(([title, desc], idx) => (
                                <li
                                    key={title}
                                    className="flex items-start gap-3 rounded-xl border border-[#fecdd3] bg-white p-4"
                                >
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#ffe4e6] font-mono text-xs font-medium tabular-nums text-[#be185d]">
                                        {idx + 1}
                                    </span>
                                    <div>
                                        <strong className="font-medium text-[#260917]">{title}:</strong> {desc}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </section>

                    <AdSenseDisplay className="my-8 px-0" />

                    {/* Section 5: FAQ */}
                    <section className="space-y-5 pt-4">
                        <div>
                            <p className="text-xs font-medium text-[#be185d]">Questions &amp; answers</p>
                            <h2 className="mt-1 font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#260917] sm:text-3xl">
                                Frequently asked questions
                            </h2>
                        </div>
                        <div className="space-y-3">
                            {faqSchema.mainEntity.map((faq, idx) => (
                                <div key={idx} className="rounded-xl border border-[#fecdd3] bg-white p-5">
                                    <h3 className="text-base font-medium text-[#260917]">{faq.name}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                        {faq.acceptedAnswer.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <AuthorBox className="mt-10" />
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
