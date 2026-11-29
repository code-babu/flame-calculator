import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, Compass, Layers, BookOpen } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { NameNumerologyTool } from "./NameNumerologyTool";

const pageTitle = "Lucky Name Numerology Calculator: Free Name Check & Score";
const pageDescription =
    "Check your name vibration with our lucky name numerology calculator. Free Chaldean and Pythagorean analysis with instant name spelling correction tips.";
const pageUrl = "https://www.flamecalculator.in/lucky-name-numerology-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "lucky name numerology calculator",
        "numerology name calculator",
        "name correction numerology online",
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

const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Lucky Name Numerology Calculator",
    alternateName: ["Numerology Name Calculator", "Chaldean Name Calculator", "Name Correction Tool"],
    url: pageUrl,
    description: pageDescription,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "All (Web Browser, iOS, Android, Desktop)",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
    },
    featureList: [
        "Instant Chaldean (1 to 8) and Pythagorean (1 to 9) name alphabet calculation",
        "Detailed compound number meanings and auspiciousness ratings",
        "Single-digit root Namaank and planetary ruler identification",
        "Optional birthdate Mulank harmony check",
        "Interactive live spelling correction sandbox with instant score preview",
        "100% private, client-side calculation",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Numerology & Astrological Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How does the lucky name numerology calculator determine my name number?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The lucky name numerology calculator assigns a specific numerical frequency to each letter of your name using the ancient Chaldean system (values 1 to 8) or Pythagorean system (values 1 to 9). It adds all letter values together to generate your compound number, then reduces that total to a single-digit root Namaank (1 to 9) to determine your planetary ruler.",
            },
        },
        {
            "@type": "Question",
            name: "Why is the Chaldean numerology name calculator considered more accurate than Pythagorean?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The Chaldean system originated in ancient Babylon and Vedic astrology, assigning values based on sound vibrations and planetary resonances rather than sequential alphabet order. In Chaldean numerology, the number 9 is considered holy and sacred, so no single alphabet is assigned a value of 9, making it especially respected for personal name analysis and baby naming.",
            },
        },
        {
            "@type": "Question",
            name: "How does name correction numerology online help my career and health?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "When a person's compound name total equals a challenging vibration (such as 12, 16, 18, 26, or 28), it can generate internal conflict with their birth Mulank. Name correction numerology online suggests subtle spelling tweaks—such as adding an 'A', 'E', or 'R'—to elevate the total toward highly auspicious numbers like 19, 23, 24, 27, 32, 37, 41, or 46.",
            },
        },
        {
            "@type": "Question",
            name: "Which compound name numbers are considered the most fortunate in Chaldean numerology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The most fortunate compound numbers include 10 (Wheel of Fortune), 15 (Artistic Magnetism), 19 (Prince of Heaven), 23 (Royal Star of the Lion), 24 (The Benefactor), 27 (The Sceptre), 32 (Magnetic Alliance), 37 (Good Companionship), 41 (Intellectual Ascendancy), and 46 (Crown of Popularity).",
            },
        },
        {
            "@type": "Question",
            name: "Do I have to change my legal documents after doing a numerology name correction?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "No. Ancient numerologists and modern practitioners agree that adopting your corrected spelling in everyday signatures, social media handles, email display names, and personal correspondence is sufficient to shift your energetic vibration without altering official legal passports or certificates.",
            },
        },
    ],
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
            name: "Name Numerology Calculator",
            item: pageUrl,
        },
    ],
};

const CHALDEAN_VS_PYTHAGOREAN_TABLE = [
    { number: 1, chaldean: "A, I, J, Q, Y", pythagorean: "A, J, S", planet: "Sun (Surya)" },
    { number: 2, chaldean: "B, K, R", pythagorean: "B, K, T", planet: "Moon (Chandra)" },
    { number: 3, chaldean: "C, G, L, S", pythagorean: "C, L, U", planet: "Jupiter (Guru)" },
    { number: 4, chaldean: "D, M, T", pythagorean: "D, M, V", planet: "Rahu / Uranus" },
    { number: 5, chaldean: "E, H, N, X", pythagorean: "E, N, W", planet: "Mercury (Budha)" },
    { number: 6, chaldean: "U, V, W", pythagorean: "F, O, X", planet: "Venus (Shukra)" },
    { number: 7, chaldean: "O, Z", pythagorean: "G, P, Y", planet: "Ketu / Neptune" },
    { number: 8, chaldean: "F, P", pythagorean: "H, Q, Z", planet: "Saturn (Shani)" },
    { number: 9, chaldean: "Excluded (Sacred Number)", pythagorean: "I, R", planet: "Mars (Mangal)" },
];

export default function LuckyNameNumerologyPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917] antialiased">
            {/* Schema Scripts */}
            <script
                id="webapp-schema-name-numerology"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
            />
            <script
                id="faq-schema-name-numerology"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-name-numerology"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Name Numerology Calculator", href: "/lucky-name-numerology-calculator" },
                ]}
                eyebrow="Chaldean & Pythagorean Name Vibration Engine"
                title="Lucky Name Numerology Calculator (Chaldean & Pythagorean)"
                description="Evaluate your name frequency instantly with our free lucky name numerology calculator. Check your compound vibration and test name correction numerology online in real time."
                align="center"
            />

            {/* Interactive Tool Component */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-4">
                <NameNumerologyTool />
            </section>

            <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <AdSenseDisplay eager variant="top" className="mt-6" />
            </div>

            {/* GEO / AI Overview Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
                <div className="bg-[#fff1f2] border border-[#fecdd3] border-l-4 border-l-[#be185d] rounded-2xl p-6 sm:p-8 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#be185d] mb-2">
                        <Compass className="w-4 h-4" strokeWidth={1.5} />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-[#4c1026] leading-relaxed">
                        A lucky name numerology calculator assesses whether your name&apos;s numerical total harmonizes with your date of birth, Mulank, and life destiny numbers. Utilizing both ancient Chaldean and Pythagorean alphabet systems, the tool assigns numerical values from 1 to 8 (Chaldean) or 1 to 9 (Pythagorean) to each letter in your name, then computes compound and single-digit root totals. When a name number clashes with a person&apos;s ruling planet, ancient numerologists recommend subtle spelling adjustments—such as adding or eliminating an extra letter—to shift the compound vibration toward fortune, health, and prosperity. Enter your full name and date of birth in the inputs above to view your name compound number, compatibility rating, and correction recommendations.
                    </p>
                </div>
            </section>

            {/* Spoke Cluster Quick Navigation */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-12">
                <div className="text-center mb-6">
                    <span className="text-xs font-semibold text-[#883d52]">
                        Comprehensive Name Guides
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#260917] font-serif mt-1">
                        Explore Our In-Depth Name Numerology Guides
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        href="/lucky-name-numerology-calculator/numerology-name-correction"
                        className="group bg-white hover:bg-[#fff1f2] border border-[#fecdd3] hover:border-[#fb7185] rounded-2xl p-5 transition-colors shadow-xs flex flex-col justify-between cursor-pointer"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-[#fff1f2] border border-[#fecdd3] text-[#be185d] flex items-center justify-center mb-3">
                                <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-bold text-[#260917] text-base group-hover:text-[#be185d] transition-colors">
                                Name Correction Online
                            </h3>
                            <p className="text-xs text-[#6d283d] mt-1.5 leading-relaxed">
                                Step-by-step spelling optimization guide to eliminate negative compound numbers and unlock career luck.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#be185d] mt-4">
                            Read Correction Guide <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </span>
                    </Link>

                    <Link
                        href="/lucky-name-numerology-calculator/chaldean-numerology-chart"
                        className="group bg-white hover:bg-[#fff1f2] border border-[#fecdd3] hover:border-[#fb7185] rounded-2xl p-5 transition-colors shadow-xs flex flex-col justify-between cursor-pointer"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-[#fff1f2] border border-[#fecdd3] text-[#be185d] flex items-center justify-center mb-3">
                                <Layers className="w-5 h-5" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-bold text-[#260917] text-base group-hover:text-[#be185d] transition-colors">
                                Chaldean Alphabet Chart
                            </h3>
                            <p className="text-xs text-[#6d283d] mt-1.5 leading-relaxed">
                                Complete 1 to 8 alphabet values table, sacred number 9 rule, and compound vibration meanings.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#be185d] mt-4">
                            View Chaldean Chart <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </span>
                    </Link>

                    <Link
                        href="/lucky-name-numerology-calculator/numerology-calculator-tamil"
                        className="group bg-white hover:bg-[#fff1f2] border border-[#fecdd3] hover:border-[#fb7185] rounded-2xl p-5 transition-colors shadow-xs flex flex-col justify-between cursor-pointer"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-[#fff1f2] border border-[#fecdd3] text-[#be185d] flex items-center justify-center mb-3">
                                <BookOpen className="w-5 h-5" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-bold text-[#260917] text-base group-hover:text-[#be185d] transition-colors">
                                Numerology Calculator Tamil
                            </h3>
                            <p className="text-xs text-[#6d283d] mt-1.5 leading-relaxed">
                                Complete Tamil numerology chart (எண் கணிதம்), birth number (பிறந்த எண்), and auspicious baby letters.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#be185d] mt-4">
                            Read Tamil Guide <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </span>
                    </Link>
                </div>
            </section>

            {/* Authoritative Content Sections */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
                {/* H2 Section 1 */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        How the Lucky Name Numerology Calculation Works
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        In linguistic numerology, names are not merely arbitrary labels—they are acoustic waveforms that produce distinct numerical frequencies whenever spoken or thought. Evaluating your name involves two essential stages:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2.5">
                            <span className="text-xs font-semibold text-[#be185d] block">
                                Stage 1: The Compound Name Total
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                Letter-by-Letter Summation
                            </h3>
                            <p className="text-xs sm:text-sm text-[#6d283d] leading-relaxed">
                                Each letter in every word of your name is converted into its assigned sound frequency. The sum of all letters forms your <strong className="text-[#260917]">Compound Number</strong> (ranging from 10 to 60+). In Chaldean numerology, the compound number reveals hidden karmic currents and spiritual fortunes.
                            </p>
                            <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-xl p-3 font-mono text-xs text-[#260917] tabular-nums">
                                Example: S-A-C-H-I-N (3+1+3+5+1+5 = 18)<br />
                                T-E-N-D-U-L-K-A-R (4+5+5+4+6+3+2+1+2 = 32)<br />
                                Total Compound: 18 + 32 = <strong>50</strong>
                            </div>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2.5">
                            <span className="text-xs font-semibold text-[#be185d] block">
                                Stage 2: The Root Single Digit
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                Namaank &amp; Ruling Planet
                            </h3>
                            <p className="text-xs sm:text-sm text-[#6d283d] leading-relaxed">
                                The compound number is systematically reduced until a single digit between 1 and 9 is obtained. This root digit—called <strong className="text-[#260917]">Namaank</strong> in Vedic numerology—identifies your name&apos;s presiding planet and indicates compatibility with your birth date (Mulank).
                            </p>
                            <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-xl p-3 font-mono text-xs text-[#260917] tabular-nums">
                                Compound 50 &rarr; 5 + 0 = <strong>5</strong><br />
                                Ruling Planet: <strong>Mercury (Budha)</strong><br />
                                Attributes: Commercial acumen, agility &amp; rapid fame
                            </div>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* H2 Section 2: Chaldean vs Pythagorean Chart */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Chaldean Alphabet Chart vs Pythagorean Chart
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        The primary distinction between the Chaldean and Pythagorean systems lies in how letter values are assigned. While the Western Pythagorean model assigns numbers sequentially from A (1) to Z (8), the ancient Chaldean model maps letters based on sound vibration:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-[#fff1f2] text-[#260917] font-semibold border-b border-[#fecdd3]">
                                <tr>
                                    <th className="p-3 sm:p-3.5">Number</th>
                                    <th className="p-3 sm:p-3.5">Chaldean Letters (Acoustic)</th>
                                    <th className="p-3 sm:p-3.5">Pythagorean Letters (Sequential)</th>
                                    <th className="p-3 sm:p-3.5">Ruling Planet</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#fecdd3]/70">
                                {CHALDEAN_VS_PYTHAGOREAN_TABLE.map((row) => (
                                    <tr key={row.number} className="hover:bg-[#fff1f2]/60 transition-colors">
                                        <td className="p-3 sm:p-3.5 font-bold text-[#be185d] text-base tabular-nums">
                                            {row.number}
                                        </td>
                                        <td className="p-3 sm:p-3.5 font-semibold text-[#260917]">
                                            {row.chaldean}
                                        </td>
                                        <td className="p-3 sm:p-3.5 text-[#6d283d]">
                                            {row.pythagorean}
                                        </td>
                                        <td className="p-3 sm:p-3.5 text-[#6d283d]">
                                            {row.planet}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* H2 Section 3: Signs Your Name Needs Correction */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Signs Your Current Name Number Needs Correction
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        According to ancient Indian and Babylonian practitioners, a name that clashes with your birth vibration can act as energetic friction in daily pursuits. Look for these classic indicators:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="bg-white border border-[#fecdd3] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#260917] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#be185d]" />
                                1. Challenging Compound Numbers
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                If your name totals 12 (victimization), 16 (sudden collapse), 18 (conflict), 26 (partnership losses), or 28 (trust paradoxes), subtle spelling correction can redirect your frequency toward auspicious numbers like 19 or 23.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#260917] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#be185d]" />
                                2. Planetary Friction with Birth Mulank
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                If you were born on the 8th, 17th, or 26th (ruled by Saturn), but your Name Number reduces to 1 (ruled by Sun), the mutual planetary opposition can create persistent career stalls.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#260917] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#be185d]" />
                                3. Frequent Last-Minute Obstacles
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                If major deals, exam results, or job offers repeatedly collapse at the finish line despite hard work, your acoustic name resonance may be dampening your personal vitality.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#260917] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                                4. The Power of Subtle Spelling Tweaks
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                Adding an extra vowel or doubling an auspicious consonant shifts the compound sum without changing how your name is pronounced by family and friends.
                            </p>
                        </div>
                    </div>
                </section>

                {/* H2 Section 4: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-semibold text-[#be185d]">
                            Knowledge Base
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif mt-1">
                            Frequently Asked Questions on Name Numerology
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqSchema.mainEntity.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white border border-[#fecdd3] rounded-2xl p-5 sm:p-6 shadow-xs hover:border-[#fb7185] transition-colors"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-[#260917] flex items-start gap-2.5">
                                    <HelpCircle className="w-5 h-5 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                    <span>{faq.name}</span>
                                </h3>
                                <p className="mt-2.5 text-xs sm:text-sm text-[#6d283d] leading-relaxed pl-7">
                                    {faq.acceptedAnswer.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Trust Seal */}
                <section className="bg-[#fff1f2] border border-[#fecdd3] rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <ShieldCheck className="w-10 h-10 text-[#be185d] shrink-0" strokeWidth={1.5} />
                    <div>
                        <h4 className="text-sm font-bold text-[#260917]">
                            100% Client-Side Name Evaluation
                        </h4>
                        <p className="text-xs text-[#6d283d] mt-1">
                            Your names and spelling modifications are analyzed locally in your web browser. No names or personal identity data are ever recorded or stored on external servers.
                        </p>
                    </div>
                </section>
            </article>

            <RelatedToolsSection
                eyebrow="Complementary Calculators & Guides"
                title="Explore More Astrological & Relationship Tools"
                description="Deepen your compatibility insights with our complete collection of love percentage meters, Gun Milan horoscope matching, and lucky birth calculators."
                items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/lucky-name-numerology-calculator")}
            />
        </main>
    );
}
