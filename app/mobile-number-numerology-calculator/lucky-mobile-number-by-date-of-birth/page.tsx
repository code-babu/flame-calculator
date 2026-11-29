import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HelpCircle, Compass, Calculator } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

const pageTitle = "Lucky Mobile Number by Date of Birth: Complete Match Guide";
const pageDescription =
    "Learn how to select a lucky mobile number by date of birth. Discover which phone number sum harmonizes with your Mulank and supports your personal goals.";
const pageUrl = "https://www.flamecalculator.in/mobile-number-numerology-calculator/lucky-mobile-number-by-date-of-birth";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "lucky mobile number by date of birth",
        "mobile number compatibility with dob",
        "how to choose lucky phone number",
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
        type: "article",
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

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pageTitle,
    description: pageDescription,
    url: pageUrl,
    image: "https://www.flamecalculator.in/og-image.jpg",
    datePublished: "2026-10-26T00:00:00+00:00",
    dateModified: "2026-10-26T00:00:00+00:00",
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Astrological Team",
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

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How do I choose a lucky mobile number by date of birth?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "To choose a lucky mobile number by date of birth, first find your Mulank (birth day reduced to a single digit 1–9). Then ensure your 10-digit mobile number's total sum reduces to a digit ruled by a friendly planet. For example, individuals with Mulank 1 (Sun) thrive with phone numbers totaling 1, 2, 3, 5, or 9.",
            },
        },
        {
            "@type": "Question",
            name: "What happens if my phone number conflicts with my birth date?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "When your phone number reduces to an enemy number of your birth Mulank (such as a 1 and 8 clash between Sun and Saturn), practitioners note frequent communication misunderstandings, missed opportunities, and subconscious stress when answering business calls.",
            },
        },
        {
            "@type": "Question",
            name: "Which phone totals are safe for almost every birth date?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Phone numbers reducing to 5 (Mercury) and 6 (Venus) are considered universally versatile and compatible with almost all birth dates, making them the safest choices for shared family SIM cards or commercial business lines.",
            },
        },
        {
            "@type": "Question",
            name: "Can I keep my existing phone number if the compatibility score is moderate?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. If your phone number sum is neutral to your Mulank, you do not need to discard your SIM. Maintaining positive communication boundaries, keeping the phone clean, and choosing lucky phone accessories in auspicious colors can balance the frequency.",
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
            name: "Mobile Number Numerology",
            item: "https://www.flamecalculator.in/mobile-number-numerology-calculator",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "Lucky Mobile Number by Date of Birth",
            item: pageUrl,
        },
    ],
};

const MULANK_PHONE_TABLE = [
    { mulank: 1, dates: "1st, 10th, 19th, 28th", planet: "Sun (Surya)", bestPhoneTotals: "1, 2, 3, 5, 9", avoidTotals: "6, 8", keyVibe: "Leadership, Ambition & Executive Authority" },
    { mulank: 2, dates: "2nd, 11th, 20th, 29th", planet: "Moon (Chandra)", bestPhoneTotals: "1, 2, 5, 7", avoidTotals: "4, 8, 9", keyVibe: "Diplomacy, Counseling, Artistic Collaboration" },
    { mulank: 3, dates: "3rd, 12th, 21st, 30th", planet: "Jupiter (Guru)", bestPhoneTotals: "1, 2, 3, 5, 7, 9", avoidTotals: "4, 8", keyVibe: "Advisory, Academic Growth & Wealth Expansion" },
    { mulank: 4, dates: "4th, 13th, 22nd, 31st", planet: "Rahu", bestPhoneTotals: "1, 5, 6, 7", avoidTotals: "4, 8", keyVibe: "Digital Tech, Breakthrough Strategy, Innovation" },
    { mulank: 5, dates: "5th, 14th, 23rd", planet: "Mercury (Budha)", bestPhoneTotals: "1, 2, 3, 5, 6", avoidTotals: "4", keyVibe: "Rapid Sales, Commercial Trade, Versatile Marketing" },
    { mulank: 6, dates: "6th, 15th, 24th", planet: "Venus (Shukra)", bestPhoneTotals: "1, 5, 6, 7, 8", avoidTotals: "9", keyVibe: "Luxury, Hospitality, Charm & Client Retention" },
    { mulank: 7, dates: "7th, 16th, 25th", planet: "Ketu", bestPhoneTotals: "1, 2, 4, 5, 7", avoidTotals: "9", keyVibe: "Research, Depth, Intuition & Independent Analysis" },
    { mulank: 8, dates: "8th, 17th, 26th", planet: "Saturn (Shani)", bestPhoneTotals: "3, 5, 6, 7", avoidTotals: "1, 2, 8, 9", keyVibe: "Discipline, Endurance & High Organizational Work" },
    { mulank: 9, dates: "9th, 18th, 27th", planet: "Mars (Mangal)", bestPhoneTotals: "1, 2, 3, 5", avoidTotals: "4, 8, 9", keyVibe: "Courage, Protective Speed & Emergency Decisiveness" },
];

export default function LuckyMobileNumberByDobPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917] antialiased">
            {/* Schema Scripts */}
            <script
                id="article-schema-dob-phone"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-dob-phone"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-dob-phone"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Mobile Number Numerology", href: "/mobile-number-numerology-calculator" },
                    { label: "Lucky Mobile Number by DOB", href: "/mobile-number-numerology-calculator/lucky-mobile-number-by-date-of-birth" },
                ]}
                eyebrow="Birthdate & Phone Line Compatibility Guide"
                title="Lucky Mobile Number by Date of Birth: Complete Compatibility Guide"
                description="Verify mobile number compatibility with your date of birth and discover how to choose a lucky phone number that resonates with your Mulank for career and peace."
                align="center"
            />

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4">
                <div className="velvet-surface border border-rose-200/15 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="inline-block text-xs font-semibold text-[#fda4af] bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                            Instant Phone Checker
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold font-serif">
                            Check Your Phone Number Compatibility Now
                        </h2>
                        <p className="text-sm text-rose-100/80 max-w-md">
                            Enter your phone number and birth day to see if your SIM frequency harmonizes with your ruling planet and career goals.
                        </p>
                    </div>

                    <Link
                        href="/mobile-number-numerology-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#260917] font-semibold text-sm shadow-sm hover:bg-[#ffe4e6] transition-colors shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                        <span>Open Phone Calculator</span>
                        <ArrowRight className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                    </Link>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <AdSenseDisplay eager variant="top" className="mt-6" />
            </div>

            {/* GEO / AI Overview Citable Answer Capsule */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-6">
                <div className="bg-[#fff1f2] border border-[#fecdd3] border-l-4 border-l-[#be185d] rounded-2xl p-6 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#be185d] mb-2">
                        <Compass className="w-4 h-4" strokeWidth={1.5} />
                        Quick Summary &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-[#4c1026] leading-relaxed">
                        To match a lucky mobile number with your date of birth, first identify your Vedic Mulank (the day of the month you were born reduced to a single digit 1 to 9). Your telephone number is then summed across all 10 digits and reduced to its root total. A harmonious match occurs when your phone number&apos;s root planet shares astrological friendship with your Mulank&apos;s planetary ruler. For example, individuals with Mulank 1 (Sun) thrive with phone numbers totaling 1, 2, 3, 5, or 9, while numbers totaling 8 (Saturn) or 6 (Venus) can produce energetic friction or delayed communication.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: The 1 to 9 Mulank-to-Phone Compatibility Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Master Birth Date to Phone Number Compatibility Table (1 to 9)
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        Find your calendar birth day below to see which phone number root totals produce harmonious fortunes, and which totals should be avoided:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-[#fff1f2] text-[#260917] font-semibold border-b border-[#fecdd3]">
                                <tr>
                                    <th className="p-3.5">Mulank</th>
                                    <th className="p-3.5">Calendar Dates</th>
                                    <th className="p-3.5">Ruling Planet</th>
                                    <th className="p-3.5">Best Phone Totals</th>
                                    <th className="p-3.5">Totals to Avoid</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#fecdd3]/70">
                                {MULANK_PHONE_TABLE.map((row) => (
                                    <tr key={row.mulank} className="hover:bg-[#fff1f2]/60 transition-colors">
                                        <td className="p-3.5 font-bold text-[#be185d] text-base tabular-nums">
                                            {row.mulank}
                                        </td>
                                        <td className="p-3.5 font-medium text-[#260917] tabular-nums">
                                            {row.dates}
                                        </td>
                                        <td className="p-3.5 text-[#6d283d]">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 font-bold text-emerald-700 tabular-nums">
                                            {row.bestPhoneTotals}
                                        </td>
                                        <td className="p-3.5 text-[#be185d] font-medium tabular-nums">
                                            {row.avoidTotals}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 2: How to Choose a New SIM Number */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        3 Rules for Selecting an Auspicious New Mobile SIM
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                Rule 1: Prioritize 5 or 6 Totals
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                Versatile Commercial Energy
                            </h3>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                When in doubt, select numbers totaling 5 (Mercury) or 6 (Venus). These two vibrations carry minimal astrological hostility across all nine birth digits and naturally support commerce, luxury, and networking.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                Rule 2: Inspect Ending Digits
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                Auspicious Concluding Pairs
                            </h3>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                The concluding 2 to 4 digits leave the strongest lingering acoustic impression. Opt for concluding pairs like 15, 24, 33, 55, 66, or 99 rather than ending in 00 or 48.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                Rule 3: Balance Missing Numbers
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                Harmonize Your Numerology Grid
                            </h3>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                If your birth date lacks numbers like 3 or 5, selecting a phone number that contains multiple 3s or 5s replenishes that planetary vibration in your daily communications.
                            </p>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 3: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-semibold text-[#be185d]">
                            Common Questions
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif mt-1">
                            Frequently Asked Questions on Mobile Number Matching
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
                            Test Your Mobile Number Compatibility Online
                        </h4>
                        <p className="text-xs text-[#6d283d] mt-1">
                            Ready to check your exact phone root digit and commercial rating?
                            {" "}
                            <Link
                                href="/mobile-number-numerology-calculator"
                                className="text-[#be185d] font-semibold underline underline-offset-2 hover:text-[#9f1239] cursor-pointer"
                            >
                                Open the Mobile Number Numerology Calculator
                            </Link>
                            .
                        </p>
                    </div>
                </section>
            </article>

            <RelatedToolsSection
                eyebrow="Related Numerology Tools & Guides"
                title="Deepen Your Astrological Analysis"
                description="Explore more tools to evaluate your birth Mulank, name spelling vibrations, and marriage compatibility charts."
                items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/mobile-number-numerology-calculator/lucky-mobile-number-by-date-of-birth")}
            />
        </main>
    );
}
