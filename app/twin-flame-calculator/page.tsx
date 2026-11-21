import type { Metadata } from "next";
import Link from "next/link";
import {
    Sparkles,
    Moon,
    Flame,
    Heart,
    Users,
    CheckCircle2,
    BookOpen,
    HelpCircle,
    Compass,
    ShieldCheck,
    Calendar,
    User,
    Clock,
    Zap
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AuthorBox } from "@/components/AuthorBox";
import { AdSenseDisplay, AdSenseMultiplex } from "@/components/ads";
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

export default function TwinFlameCalculatorPage() {
    return (
        <main className="min-h-screen bg-slate-50/50 text-slate-800">
            {/* Structured Data */}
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

            {/* Header */}
            <header className="border-b border-purple-100/60 bg-gradient-to-b from-purple-50/70 via-pink-50/30 to-transparent px-5 pb-12 pt-32 sm:pt-36">
                <div className="mx-auto max-w-4xl text-center">
                    <Breadcrumbs items={[{ label: "Twin Flame Calculator" }]} className="mb-6 justify-center" />

                    <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-purple-700 shadow-2xs">
                        <Moon size={14} className="text-purple-600" /> Free Astrology &amp; Moon Phase Synastry Tool
                    </div>

                    <h1 className="mt-4 font-poppins text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Twin Flame Calculator by Date of Birth
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl font-inter text-base sm:text-lg leading-relaxed text-slate-600">
                        Discover if you and your crush or partner share a divine mirror soul connection. Calculate your
                        cosmic harmony score, viral TikTok moon phase match, Life Path numerology, and elemental synastry.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-6 border-t border-purple-100/60 pt-4 font-inter text-xs text-slate-500">
                        <Link href="/author/danish-khan" className="flex items-center gap-1.5 font-medium text-slate-700 hover:text-purple-600 transition">
                            <User size={14} className="text-purple-500" /> By Danish Khan (Astrology &amp; Math Researcher)
                        </Link>
                        <span className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-purple-500" /> Updated November 2026
                        </span>
                        <span className="flex items-center gap-1.5">
                            <ShieldCheck size={14} className="text-emerald-500" /> 100% Free &amp; Private
                        </span>
                    </div>
                </div>
            </header>

            {/* Main Interactive Tool Container */}
            <div className="mx-auto max-w-4xl px-5 py-10 sm:px-6">
                <TwinFlameClient />

                {/* Display Ad Unit (Responsive Container, Min-height guaranteed) */}
                <AdSenseDisplay className="my-10" />

                {/* In-depth Editorial Authority Guide */}
                <article className="mt-12 space-y-12 font-inter text-base leading-relaxed text-slate-700 sm:text-lg">
                    {/* Section 1: How it Works */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            How the Twin Flame Calculator by Date of Birth Works
                        </h2>
                        <p>
                            A <strong>Twin Flame</strong> (often described as your <em>mirror soul</em>) is based on the ancient
                            spiritual belief that one consciousness splits into two halves—one embodying divine masculine energy
                            and the other divine feminine energy—journeying through lifetimes to reunite.
                        </p>
                        <p>
                            Unlike basic random name generators, our free Twin Flame calculator combines four distinct metaphysical
                            disciplines to evaluate your synastry chart:
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2 pt-2">
                            <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-xs">
                                <div className="flex items-center gap-2 font-poppins text-base font-bold text-purple-900">
                                    <Moon size={18} className="text-purple-600" /> 1. Birth Moon Phase Resonance
                                </div>
                                <p className="mt-2 font-inter text-sm text-slate-600">
                                    Evaluates the lunar cycle on your exact days of birth. Checks for complementary phases (e.g.,
                                    Waxing Crescent and Waning Gibbous) that fit together to form a complete celestial sphere.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-pink-100 bg-white p-5 shadow-xs">
                                <div className="flex items-center gap-2 font-poppins text-base font-bold text-pink-900">
                                    <Zap size={18} className="text-pink-600" /> 2. Life Path Numerology Harmony
                                </div>
                                <p className="mt-2 font-inter text-sm text-slate-600">
                                    Calculates your single-digit Life Path numbers and Master Numbers (11, 22, 33) from birth dates
                                    to analyze core soul vibrations and mission alignment.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-xs">
                                <div className="flex items-center gap-2 font-poppins text-base font-bold text-amber-900">
                                    <Flame size={18} className="text-amber-600" /> 3. Western Zodiac Elemental Synastry
                                </div>
                                <p className="mt-2 font-inter text-sm text-slate-600">
                                    Compares Fire, Earth, Air, and Water elements to determine whether your natural chemistry fuels
                                    divine inspiration, deep emotional grounding, or transformative steam.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-xs">
                                <div className="flex items-center gap-2 font-poppins text-base font-bold text-blue-900">
                                    <Sparkles size={18} className="text-blue-600" /> 4. Phonetic Name Vibration
                                </div>
                                <p className="mt-2 font-inter text-sm text-slate-600">
                                    Integrates subtle name character frequencies and acoustic resonance to calculate unique personal
                                    synchronicities.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Viral TikTok Moon Phase Test */}
                    <section className="space-y-4 rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50/70 via-white to-pink-50/50 p-6 sm:p-8 shadow-xs">
                        <div className="flex items-center gap-2.5 font-poppins text-xl font-bold text-purple-950">
                            <Moon className="text-purple-600 fill-purple-600" size={22} />
                            <h2>The Viral TikTok Moon Phase Soulmate Connection Explained</h2>
                        </div>
                        <p className="font-inter text-sm sm:text-base text-slate-700 leading-relaxed">
                            If you have spent time on TikTok or Instagram Reels, you have likely seen couples putting their
                            birth moons side by side to see if they create a full, glowing moon.
                        </p>
                        <p className="font-inter text-sm sm:text-base text-slate-700 leading-relaxed">
                            This phenomenon—known as the <strong>Moon Phase Twin Flame test</strong>—is grounded in lunar synastry.
                            When one partner is born under an expanding <em>Waxing phase</em> (bringing outward energy and initiative)
                            and the other under a reflective <em>Waning phase</em> (bringing wisdom, contemplation, and emotional depth),
                            their spirits balance each other&apos;s blind spots like yin and yang.
                        </p>
                        <div className="rounded-2xl bg-white p-4 font-inter text-xs sm:text-sm text-slate-600 space-y-2 border border-purple-100">
                            <p>
                                <strong>• Complementary Match:</strong> Waxing Crescent (25%) + Waning Gibbous (75%) = 100% Full Moon Union.
                            </p>
                            <p>
                                <strong>• Mirror Match:</strong> Both born under a Full Moon or New Moon = Uncanny telepathic understanding and emotional synchronization.
                            </p>
                        </div>
                    </section>

                    {/* Section 3: Twin Flame vs Soulmate vs Karmic Table */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Twin Flame vs Soulmate vs Karmic: Key Differences
                        </h2>
                        <p>
                            Many people confuse these three distinct soul connections. Here is how relationship psychologists
                            and spiritual astrologers distinguish them:
                        </p>
                        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
                            <table className="w-full text-left font-inter text-xs sm:text-sm">
                                <thead className="bg-slate-50 text-slate-900 border-b border-slate-200 font-poppins font-bold">
                                    <tr>
                                        <th className="p-3.5 sm:p-4">Trait</th>
                                        <th className="p-3.5 sm:p-4 text-purple-700">Twin Flame</th>
                                        <th className="p-3.5 sm:p-4 text-pink-700">Soulmate</th>
                                        <th className="p-3.5 sm:p-4 text-amber-700">Karmic Partner</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-slate-700">
                                    <tr>
                                        <td className="p-3.5 sm:p-4 font-semibold text-slate-900">Soul Origin</td>
                                        <td className="p-3.5 sm:p-4">One soul split in two bodies (Mirror)</td>
                                        <td className="p-3.5 sm:p-4">Compatible souls from same soul tribe</td>
                                        <td className="p-3.5 sm:p-4">Unfinished business from past lives</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3.5 sm:p-4 font-semibold text-slate-900">Core Purpose</td>
                                        <td className="p-3.5 sm:p-4">Spiritual awakening &amp; ego dissolution</td>
                                        <td className="p-3.5 sm:p-4">Loving companionship &amp; mutual support</td>
                                        <td className="p-3.5 sm:p-4">Clearing karmic debts &amp; growth through pain</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3.5 sm:p-4 font-semibold text-slate-900">Emotional Tone</td>
                                        <td className="p-3.5 sm:p-4">Intense, electrifying, challenging</td>
                                        <td className="p-3.5 sm:p-4">Peaceful, secure, soothing</td>
                                        <td className="p-3.5 sm:p-4">Addictive, volatile, stormy</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3.5 sm:p-4 font-semibold text-slate-900">Longevity</td>
                                        <td className="p-3.5 sm:p-4">Eternal soul thread (intermittent union)</td>
                                        <td className="p-3.5 sm:p-4">Lifelong harmonious partnership</td>
                                        <td className="p-3.5 sm:p-4">Ends once the soul lesson is learned</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Section 4: 8 Stages of a Twin Flame Relationship */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            The 8 Stages of a Twin Flame Relationship
                        </h2>
                        <ol className="space-y-3 font-inter text-sm sm:text-base text-slate-700">
                            <li className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white p-4 shadow-2xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-100 font-poppins text-xs font-bold text-purple-700">1</span>
                                <div>
                                    <strong className="text-slate-900">Yearning &amp; Intuition:</strong> Before meeting, both feel an intense longing for a connection they have never experienced.
                                </div>
                            </li>
                            <li className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white p-4 shadow-2xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-100 font-poppins text-xs font-bold text-purple-700">2</span>
                                <div>
                                    <strong className="text-slate-900">The Meeting (Awakening):</strong> An instant shock of recognition, uncanny eye contact, and déjà vu when your paths cross.
                                </div>
                            </li>
                            <li className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white p-4 shadow-2xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-100 font-poppins text-xs font-bold text-purple-700">3</span>
                                <div>
                                    <strong className="text-slate-900">The Honeymoon Bubble:</strong> An intoxicating period of emotional safety, psychic synchronicities, and timeless love.
                                </div>
                            </li>
                            <li className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white p-4 shadow-2xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-100 font-poppins text-xs font-bold text-purple-700">4</span>
                                <div>
                                    <strong className="text-slate-900">The Mirror Crisis:</strong> Deep childhood wounds, fears of abandonment, and ego insecurities bubble up to be healed.
                                </div>
                            </li>
                            <li className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white p-4 shadow-2xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-100 font-poppins text-xs font-bold text-purple-700">5</span>
                                <div>
                                    <strong className="text-slate-900">The Runner and Chaser Phase:</strong> One partner retreats due to overwhelming vulnerability while the other pursues.
                                </div>
                            </li>
                            <li className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white p-4 shadow-2xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-100 font-poppins text-xs font-bold text-purple-700">6</span>
                                <div>
                                    <strong className="text-slate-900">Surrender &amp; Inner Healing:</strong> Letting go of control and codependency; realizing that healing yourself heals the mirror.
                                </div>
                            </li>
                            <li className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white p-4 shadow-2xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-100 font-poppins text-xs font-bold text-purple-700">7</span>
                                <div>
                                    <strong className="text-slate-900">Radiant Self-Actualization:</strong> Reaching emotional maturity, inner peace, and unconditional self-love.
                                </div>
                            </li>
                            <li className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white p-4 shadow-2xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-100 font-poppins text-xs font-bold text-purple-700">8</span>
                                <div>
                                    <strong className="text-slate-900">Harmonious Union:</strong> Physical and spiritual reunion based on mature mutual respect, purpose, and unconditional love.
                                </div>
                            </li>
                        </ol>
                    </section>

                    {/* Section 5: FAQ Accordion */}
                    <section className="space-y-6 pt-4">
                        <div className="text-center">
                            <span className="text-xs font-bold uppercase tracking-wider text-purple-600">Got Questions?</span>
                            <h2 className="mt-1 font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                Frequently Asked Questions
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {faqSchema.mainEntity.map((faq, idx) => (
                                <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                                    <h3 className="font-poppins text-base font-bold text-slate-900 sm:text-lg">
                                        {faq.name}
                                    </h3>
                                    <p className="mt-2 font-inter text-sm text-slate-600 leading-relaxed">
                                        {faq.acceptedAnswer.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Autorelaxed Multiplex Ad Unit */}
                    <AdSenseMultiplex className="my-12" />

                    {/* Author Box */}
                    <AuthorBox className="mt-10" />
                </article>
            </div>

            {/* Cross-linking Related Tools */}
            <RelatedToolsSection />
        </main>
    );
}
