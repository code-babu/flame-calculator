import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Compass, HelpCircle, Heart } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { D10CareerTool } from "./D10CareerTool";

const pageTitle = "D10 Chart Calculator: Free Dashamsha Career Kundali Tool";
const pageDescription =
    "Calculate your D10 chart instantly with our free Dashamsha calculator. Uncover career potential, professional achievements, and public recognition paths.";
const pageUrl = "https://www.flamecalculator.in/d9-navamsa-chart-calculator/d10-chart-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "d10 chart calculator",
        "dashamsha chart",
        "free d10 chart calculator",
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
    name: "D10 Dashamsha Career Chart Calculator",
    alternateName: [
        "D10 Chart Calculator",
        "Dashamsha Chart Calculator",
        "Career Kundali Calculator",
        "Free D10 Chart Calculator",
    ],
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
        "Parashari 10th harmonic Dashamsha division (3°00' per part)",
        "Odd and even sign calculation mechanics according to Brihat Parashara Hora Shastra",
        "Vocational theme, key professions, and leadership style profiling",
        "Long-term professional wealth potential analysis",
        "Bi-directional integration with D9 Navamsa marital destiny chart",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Vedic Astrology Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "What is a D10 chart calculator in Vedic astrology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A D10 chart calculator computes the Dashamsha (10th divisional chart) by dividing each 30-degree zodiac sign into ten equal segments of 3 degrees each. While D1 maps general life and D9 maps soul and marriage, D10 specifically governs your professional achievements, public status, authority, and career legacy.",
            },
        },
        {
            "@type": "Question",
            name: "How does the Dashamsha chart differ from the 10th house of the D1 chart?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The 10th house of your primary birth chart (D1) shows the general sector where you earn a living and work environment. The Dashamsha (D10) acts as a microscopic lens, revealing your exact level of executive authority, public honors, promotions, and whether your career leaves an enduring legacy.",
            },
        },
        {
            "@type": "Question",
            name: "How is the Dashamsha mathematically calculated?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Each sign is divided into 10 segments of 3°00'. For odd signs (Aries, Gemini, Leo, Libra, Sagittarius, Aquarius), counting begins from the sign itself. For even signs (Taurus, Cancer, Virgo, Scorpio, Capricorn, Pisces), counting begins from the 9th sign from itself.",
            },
        },
        {
            "@type": "Question",
            name: "How do D9 Navamsa and D10 Dashamsha connect in life?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Vedic philosophy, Purushartha balances Dharma (D9 - duty, inner soul, and spiritual marriage) with Artha (D10 - worldly accomplishments and profession). A harmonious D9 gives emotional peace that powers D10 career triumphs.",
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
            name: "D9 Navamsa Chart Calculator",
            item: "https://www.flamecalculator.in/d9-navamsa-chart-calculator",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "D10 Chart Calculator",
            item: pageUrl,
        },
    ],
};

const D10_HOUSES_GUIDE = [
    { house: "1st House (D10 Lagna)", significance: "Overall professional reputation, personal executive presence, and stamina for high office." },
    { house: "2nd House", significance: "Corporate financial remuneration, speaking authority in meetings, and corporate treasury." },
    { house: "3rd House", significance: "Marketing enterprise, courage in taking business risks, writing, and commercial negotiations." },
    { house: "4th House", significance: "Workplace culture, corporate office environment, real estate assets, and mental job satisfaction." },
    { house: "5th House", significance: "Professional intellect, strategic foresight, mentorship, and creative innovations." },
    { house: "6th House", significance: "Overcoming corporate rivals, daily office workload, service orientation, and litigation handling." },
    { house: "7th House", significance: "Public relations, international client contracts, joint ventures, and high-value partnerships." },
    { house: "8th House", significance: "Sudden career transformations, retirement transitions, research breakthroughs, and crisis leadership." },
    { house: "9th House", significance: "Corporate mentorship, guidance from visionary bosses, ethics, and overseas career assignments." },
    { house: "10th House", significance: "Apex of career recognition, highest corporate titles, government awards, and indelible legacy." },
    { house: "11th House", significance: "Massive financial bonuses, professional networking circles, and realizing grand business goals." },
    { house: "12th House", significance: "Multinational overseas postings, work in foreign subsidiaries, charities, and quiet retirement." },
];

export default function D10ChartCalculatorPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
            <script
                id="webapp-schema-d10-calculator"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
            />
            <script
                id="faq-schema-d10-calculator"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-d10-calculator"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                breadcrumbs={[
                    { label: "D9 Navamsa Chart Calculator", href: "/d9-navamsa-chart-calculator" },
                    { label: "D10 Chart Calculator" },
                ]}
                eyebrow="Free Vedic Career & Professional Kundali"
                title="D10 Chart Calculator (Free Vedic Dashamsha Career Kundali)"
                description="Evaluate your vocational destiny with our authentic d10 chart calculator. While the birth chart maps initial talents, the classical dashamsha chart reveals leadership authority, public recognition, and business triumphs."
                maxWidth="4xl"
            />

            {/* Interactive Tool Component */}
            <section className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
                <D10CareerTool />
            </section>

            <div className="mx-auto max-w-4xl px-4 sm:px-6">
                <AdSenseDisplay eager variant="top" className="mt-8" />
            </div>

            {/* GEO / AI Overview Answer Capsule */}
            <section className="mx-auto mt-10 max-w-4xl px-4 sm:px-6">
                <div className="rounded-2xl border border-[#fecdd3] border-l-4 border-l-[#be185d] bg-[#fff1f2] p-6 sm:p-8">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#9f1239]">
                        <Compass className="h-4 w-4 text-[#be185d]" strokeWidth={1.5} />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        The D10 Dashamsha chart is the career chart in Vedic astrology. It divides each 30-degree zodiac sign into ten equal 3-degree parts. While the main chart shows general work, the D10 reveals professional rank, authority, leadership, and public success. Well-placed planets in D10 bring promotions and business growth during their planetary periods.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="mx-auto mt-12 max-w-4xl space-y-12 px-4 pb-14 sm:px-6">
                {/* Section 1 */}
                <section className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs sm:p-8">
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        How the D10 Dashamsha Chart Is Calculated
                    </h2>
                    <p className="text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        According to Maharishi Parashara in the <em>Brihat Parashara Hora Shastra</em>, the Dashamsha chart is derived by dividing every sign into ten equal 3-degree zones (3°00&apos;):
                    </p>
                    <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-2">
                        <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                            <h3 className="text-sm font-semibold text-[#260917]">For Odd Signs (Aries, Gemini, Leo, etc.)</h3>
                            <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">
                                Calculation begins from the sign itself. For example, if your ascendant is Aries at 7°, it falls in the 3rd part (6° to 9°), which yields Gemini in D10.
                            </p>
                        </div>
                        <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                            <h3 className="text-sm font-semibold text-[#260917]">For Even Signs (Taurus, Cancer, Virgo, etc.)</h3>
                            <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">
                                Calculation begins from the 9th sign from itself. For example, if Taurus at 4°, it falls in the 2nd part (3° to 6°), starting from Capricorn (9th from Taurus) to Aquarius in D10.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 2 */}
                <section className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs sm:p-8">
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        Harmonizing D9 Navamsa (Marriage) with D10 Dashamsha (Career)
                    </h2>
                    <p className="text-sm leading-relaxed text-[#6d283d] sm:text-base">
                        In classical Indian thought, human existence revolves around four Purusharthas: Dharma (righteous duty), Artha (material prosperity), Kama (relational love), and Moksha (spiritual liberation).
                    </p>
                    <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                        <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-5">
                            <div className="mb-1.5 flex items-center gap-2 text-base font-semibold text-[#9f1239]">
                                <Heart className="h-4 w-4 text-[#be185d]" strokeWidth={1.5} />
                                D9 Navamsa Chart (Dharma &amp; Spouse)
                            </div>
                            <p className="text-xs leading-relaxed text-[#6d283d] sm:text-sm">
                                Provides emotional sanctuary, moral balance, and matrimonial devotion. When the D9 is strong, the native returns to a harmonious home that replenishes mental energy.
                            </p>
                            <Link
                                href="/d9-navamsa-chart-calculator"
                                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                Calculate D9 Chart <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </Link>
                        </div>

                        <div className="rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-5">
                            <div className="mb-1.5 flex items-center gap-2 text-base font-semibold text-[#1e3a8a]">
                                <Briefcase className="h-4 w-4 text-[#1d4ed8]" strokeWidth={1.5} />
                                D10 Dashamsha Chart (Artha &amp; Career)
                            </div>
                            <p className="text-xs leading-relaxed text-[#6d283d] sm:text-sm">
                                Directs outward ambitions, executive authority, enterprise, and societal legacy. When the D10 is strong, professional achievements manifest smoothly without bureaucratic sabotage.
                            </p>
                            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1d4ed8]">
                                Currently Viewing D10 Career Tool
                            </span>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 3 */}
                <section className="space-y-6">
                    <div>
                        <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                            Significance of All 12 Houses in D10 Dashamsha
                        </h2>
                        <p className="mt-2 text-sm text-[#6d283d] sm:text-base">
                            Each house in the Dashamsha chart represents a critical dimension of your professional ecosystem:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {D10_HOUSES_GUIDE.map((item) => (
                            <div
                                key={item.house}
                                className="rounded-2xl border border-[#fecdd3] bg-white p-4 shadow-xs transition-colors duration-200 hover:border-[#fb7185]"
                            >
                                <span className="mb-1 block text-sm font-semibold text-[#be185d]">
                                    {item.house}
                                </span>
                                <p className="text-xs leading-relaxed text-[#6d283d] sm:text-sm">
                                    {item.significance}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 4: FAQs */}
                <section>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-semibold text-[#9f1239]">
                        <HelpCircle className="h-3.5 w-3.5 text-[#be185d]" strokeWidth={1.5} />
                        Common Questions
                    </div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#260917] sm:text-3xl">
                        Frequently Asked Questions on D10 Chart
                    </h2>
                    <div className="mt-6 space-y-4">
                        {faqSchema.mainEntity.map((faq, idx) => (
                            <details
                                key={idx}
                                className="group rounded-2xl border border-[#fecdd3] bg-white p-5 transition-colors duration-200 open:bg-[#fff1f2]/60"
                            >
                                <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-[#260917] sm:text-lg">
                                    <span>{faq.name}</span>
                                    <span className="text-xl text-[#883d52] transition-transform group-open:rotate-180">
                                        &darr;
                                    </span>
                                </summary>
                                <p className="mt-3 text-sm leading-relaxed text-[#6d283d] sm:text-base">
                                    {faq.acceptedAnswer.text}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>
            </article>

            <RelatedToolsSection
                eyebrow="Explore Astrology & Relationship Tools"
                title="Complementary Compatibility Calculators"
                description="Deepen your relationship insights with our suite of authentic Vedic astrology and numerology calculators."
                items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/d9-navamsa-chart-calculator")}
            />
        </main>
    );
}
