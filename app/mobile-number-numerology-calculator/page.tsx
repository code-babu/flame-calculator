import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HelpCircle, Compass, Phone, Briefcase, Star } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { MobileNumerologyTool } from "./MobileNumerologyTool";

const pageTitle = "Mobile Number Numerology: Check If Your Phone Is Lucky";
const pageDescription =
    "Check your SIM vibration with our mobile number numerology calculator. Discover if your phone number attracts wealth, career growth, or positive energy.";
const pageUrl = "https://www.flamecalculator.in/mobile-number-numerology-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "mobile number numerology",
        "lucky mobile number numerology",
        "phone number numerology calculator",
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
    name: "Mobile Number Numerology Calculator",
    alternateName: ["Phone Number Numerology Calculator", "Lucky SIM Calculator", "Mobile Numerology Tool"],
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
        "Instant 10-digit telephone sum reduction and root digit identification (1 to 9)",
        "Commercial and business hotline suitability scoring",
        "Personal DOB Mulank alignment check",
        "Internal digit pattern, cluster, and missing frequency detection",
        "VIP fancy number buying recommendations",
        "100% private and confidential client-side calculation",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Astrological & Numerology Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How does mobile number numerology determine if my phone is lucky?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Mobile number numerology sums all 10 digits of your mobile number and reduces the result down to a single root digit between 1 and 9. It evaluates the ruling planet of this root number, examines recurring digit clusters, and verifies compatibility with your date of birth.",
            },
        },
        {
            "@type": "Question",
            name: "What is the luckiest mobile number numerology total for business and sales?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Numbers totaling 5 (ruled by Mercury - planet of trade, commerce, and communication) and 6 (ruled by Venus - planet of luxury, beauty, and client attraction) are universally considered the most lucrative for commercial hotlines, sales reps, and entrepreneurs.",
            },
        },
        {
            "@type": "Question",
            name: "How can I use this phone number numerology calculator before buying a VIP SIM card?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Before purchasing a fancy or VIP number, run the full 10-digit combination through our phone number numerology calculator. Verify that the sum reduces to a fortunate root digit (such as 1, 3, 5, or 6) and does not conflict with your birth Mulank.",
            },
        },
        {
            "@type": "Question",
            name: "Are numbers containing multiple 4s and 8s bad in phone numerology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In classical Indian Ank Shastra, clusters of 4 (Rahu) and 8 (Saturn) can introduce delays, sudden communication hurdles, or heavy bureaucratic negotiations. While they suit construction or cybersecurity, numbers with 1, 5, or 6 offer smoother day-to-day communication.",
            },
        },
        {
            "@type": "Question",
            name: "Does my country code (+91, +1, etc.) get counted in mobile numerology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "No. Country codes are territorial telephone routing prefixes. Only the core 10 digits of your personal mobile subscription (the specific SIM number dialed by callers) are analyzed in personal numerology.",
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
            item: pageUrl,
        },
    ],
};

const PHONE_TOTALS_TABLE = [
    { root: 1, planet: "Sun (Surya)", nature: "Leadership & Executive Command", businessFit: "Very Good (CEOs & Directors)", bestFor: "Founders, Govt Officials, Senior Executives" },
    { root: 2, planet: "Moon (Chandra)", nature: "Diplomacy, Intuition & Care", businessFit: "Good (Customer Relations)", bestFor: "Counselors, Therapists, HR, Creatives" },
    { root: 3, planet: "Jupiter (Guru)", nature: "Wisdom, Teaching & Expansion", businessFit: "Very Good (Advisory)", bestFor: "Lawyers, Professors, Consultants, Finance" },
    { root: 4, planet: "Rahu", nature: "Tech Innovation & Sudden Breaks", businessFit: "Moderate (High Volatility)", bestFor: "Coders, Growth Hackers, Speculators" },
    { root: 5, planet: "Mercury (Budha)", nature: "Trade, Commerce & Rapid Sales", businessFit: "Outstanding (#1 for Business)", bestFor: "Sales Executives, E-commerce, Marketing, PR" },
    { root: 6, planet: "Venus (Shukra)", nature: "Luxury, Charm & Customer Magnetism", businessFit: "Outstanding (#1 for Luxury)", bestFor: "Fashion, Hospitality, Jewelry, Lifestyle" },
    { root: 7, planet: "Ketu", nature: "Research, Depth & Solitude", businessFit: "Moderate (Private Line)", bestFor: "Analysts, Astrologers, Investigators" },
    { root: 8, planet: "Saturn (Shani)", nature: "Discipline, Endurance & Heavy Labor", businessFit: "Caution (Heavy Workload)", bestFor: "Heavy Industry, Real Estate Law, Mining" },
    { root: 9, planet: "Mars (Mangal)", nature: "Courage, Protective Energy & Speed", businessFit: "Good (Urgent Fields)", bestFor: "Defense, Doctors, Contractors, Athletes" },
];

export default function MobileNumberNumerologyPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917] antialiased">
            {/* Schema Scripts */}
            <script
                id="webapp-schema-mobile-numerology"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
            />
            <script
                id="faq-schema-mobile-numerology"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-mobile-numerology"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Mobile Number Numerology", href: "/mobile-number-numerology-calculator" },
                ]}
                eyebrow="Free Phone & SIM Frequency Analyzer"
                title="Mobile Number Numerology & Lucky Phone Number Calculator"
                description="Evaluate your phone vibration instantly with our free mobile number numerology calculator. Check if your SIM card carries a lucky frequency, business rating, and DOB match."
                align="center"
            />

            {/* Interactive Tool Component */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-4">
                <MobileNumerologyTool />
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
                        Mobile number numerology calculates the vibrational frequency of a 10-digit mobile number by summing all ten digits and reducing them to a single root digit between 1 and 9, alongside analyzing internal repeating pairs. In modern numerology, your telephone number represents your communication conduit to career clients, friends, and family. A total reducing to 1, 5, or 6 is traditionally considered auspicious for business, networking, and luxury, while a total matching your personal Mulank (birth date number) fosters harmony and reduced stress. Numbers containing conflicting combinations (such as recurring 4s and 8s) may cause delays or misunderstandings according to practitioners. Enter your 10-digit mobile number in the calculator above to check its root score and suitability.
                    </p>
                </div>
            </section>

            {/* Spoke Cluster Quick Navigation */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-12">
                <div className="text-center mb-6">
                    <span className="text-xs font-semibold text-[#883d52]">
                        Comprehensive Mobile Guides
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#260917] font-serif mt-1">
                        Explore Our In-Depth Phone Numerology Guides
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        href="/mobile-number-numerology-calculator/lucky-mobile-number-by-date-of-birth"
                        className="group bg-white hover:bg-[#fff1f2] border border-[#fecdd3] hover:border-[#fb7185] rounded-2xl p-5 transition-colors shadow-xs flex flex-col justify-between cursor-pointer"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-[#fff1f2] border border-[#fecdd3] text-[#be185d] flex items-center justify-center mb-3">
                                <Phone className="w-5 h-5" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-bold text-[#260917] text-base group-hover:text-[#be185d] transition-colors">
                                Mobile Number by DOB
                            </h3>
                            <p className="text-xs text-[#6d283d] mt-1.5 leading-relaxed">
                                Complete 1-to-9 match guide showing which phone totals harmonize with your birth Mulank and zodiac sign.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#be185d] mt-4">
                            Read DOB Match Guide <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </span>
                    </Link>

                    <Link
                        href="/mobile-number-numerology-calculator/business-phone-number-numerology"
                        className="group bg-white hover:bg-[#fff1f2] border border-[#fecdd3] hover:border-[#fb7185] rounded-2xl p-5 transition-colors shadow-xs flex flex-col justify-between cursor-pointer"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-[#fff1f2] border border-[#fecdd3] text-[#be185d] flex items-center justify-center mb-3">
                                <Briefcase className="w-5 h-5" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-bold text-[#260917] text-base group-hover:text-[#be185d] transition-colors">
                                Business Phone Numbers
                            </h3>
                            <p className="text-xs text-[#6d283d] mt-1.5 leading-relaxed">
                                Why numbers totaling 5 and 6 close more deals and attract high-paying clients for sales and entrepreneurship.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#be185d] mt-4">
                            Read Business Guide <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </span>
                    </Link>

                    <Link
                        href="/mobile-number-numerology-calculator/numerology-friendly-numbers"
                        className="group bg-white hover:bg-[#fff1f2] border border-[#fecdd3] hover:border-[#fb7185] rounded-2xl p-5 transition-colors shadow-xs flex flex-col justify-between cursor-pointer"
                    >
                        <div>
                            <div className="w-9 h-9 rounded-xl bg-[#fff1f2] border border-[#fecdd3] text-[#be185d] flex items-center justify-center mb-3">
                                <Star className="w-5 h-5" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-bold text-[#260917] text-base group-hover:text-[#be185d] transition-colors">
                                Friendly Numbers Chart
                            </h3>
                            <p className="text-xs text-[#6d283d] mt-1.5 leading-relaxed">
                                Complete 9x9 compatibility matrix showing friends, neutrals, and enemy numbers for phone lines and partners.
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#be185d] mt-4">
                            View Harmony Chart <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </span>
                    </Link>
                </div>
            </section>

            {/* Authoritative Content Sections */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
                {/* H2 Section 1 */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        How to Calculate Your Mobile Number Numerology Total
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        Calculating your mobile phone number&apos;s frequency requires adding all ten individual digits together until you reach a root single digit from 1 to 9:
                    </p>

                    <div className="bg-white border border-[#fecdd3] rounded-2xl p-6 shadow-xs space-y-4">
                        <h3 className="text-base font-bold text-[#260917]">
                            The 2-Step Phone Calculation Formula:
                        </h3>
                        <ol className="list-decimal list-inside space-y-2 text-sm text-[#6d283d]">
                            <li>
                                <strong className="text-[#260917]">Add all 10 digits:</strong> Sum each digit from left to right (e.g. 9 + 8 + 1 + 5 + 5 + 5 + 2 + 2 + 1 + 0 = 38).
                            </li>
                            <li>
                                <strong className="text-[#260917]">Reduce to a single digit:</strong> Add the digits of the sum together (3 + 8 = 11 &rarr; 1 + 1 = <strong>2</strong>). Your phone root number is 2, governed by the Moon.
                            </li>
                        </ol>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                            <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-xl p-3.5 text-xs font-mono text-[#260917] tabular-nums">
                                <span className="font-bold text-[#be185d] block mb-1">Example 1 (Sales Hotline):</span>
                                Number: 98155 52210<br />
                                Sum: 9+8+1+5+5+5+2+2+1+0 = 38 &rarr; 3+8 = 11 &rarr; 1+1 = <strong>2</strong>
                            </div>
                            <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-xl p-3.5 text-xs font-mono text-[#260917] tabular-nums">
                                <span className="font-bold text-[#be185d] block mb-1">Example 2 (Commercial Total):</span>
                                Number: 98450 12345<br />
                                Sum: 9+8+4+5+0+1+2+3+4+5 = 41 &rarr; 4+1 = <strong>5</strong> (Mercury)
                            </div>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* H2 Section 2: Best Numbers for Business, Career & Love */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Best Mobile Number Totals for Business, Career &amp; Love
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        Different planetary totals serve different life goals. Review the master phone compatibility table below:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-[#fff1f2] text-[#260917] font-semibold border-b border-[#fecdd3]">
                                <tr>
                                    <th className="p-3 sm:p-3.5">Total</th>
                                    <th className="p-3 sm:p-3.5">Ruling Planet</th>
                                    <th className="p-3 sm:p-3.5">Commercial Suitability</th>
                                    <th className="p-3 sm:p-3.5">Best Career Fit</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#fecdd3]/70">
                                {PHONE_TOTALS_TABLE.map((row) => (
                                    <tr key={row.root} className="hover:bg-[#fff1f2]/60 transition-colors">
                                        <td className="p-3 sm:p-3.5 font-bold text-[#be185d] text-base tabular-nums">
                                            {row.root}
                                        </td>
                                        <td className="p-3 sm:p-3.5 font-semibold text-[#260917]">
                                            {row.planet}
                                        </td>
                                        <td className="p-3 sm:p-3.5 font-medium text-[#260917]">
                                            {row.businessFit}
                                        </td>
                                        <td className="p-3 sm:p-3.5 text-[#6d283d]">
                                            {row.bestFor}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* H2 Section 3: Combinations to Avoid */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Number Combinations to Avoid in Your Phone Number
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        While individual digits all possess unique attributes, certain internal pairings can generate friction or communication hurdles:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="bg-white border border-[#fecdd3] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#260917] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#be185d]" />
                                1. Dense 4 &amp; 8 Clusters (Rahu-Saturn)
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                Numbers containing multiple 4s and 8s (e.g. 4848 or 8844) are associated with heavy bureaucratic delays, billing disputes, and unexpected cancellations.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#260917] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#be185d]" />
                                2. Ending with Zero (0)
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                While zero amplifies adjacent numbers, having a phone number that concludes with multiple zeros (e.g. XXXX-000) can symbolize outcomes dissolving back to void or stalled payments.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#260917] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                                3. Wealth Magnets: 5 &amp; 6 Combinations
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                Pairs containing 5s and 6s (e.g. 56, 65, 55, 66) combine Mercury&apos;s commercial speed with Venus&apos;s luxury charm, making them the most requested VIP sequences by top entrepreneurs.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-xl p-5 space-y-1.5 shadow-xs">
                            <h4 className="font-bold text-sm text-[#260917] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-amber-600" />
                                4. Ascending Sequences (e.g. 5678)
                            </h4>
                            <p className="text-xs text-[#6d283d] leading-relaxed">
                                Digits in rising sequential order represent upward career momentum, consistent financial progress, and smooth business transitions.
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
                            Frequently Asked Questions on Mobile Numerology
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
                            100% Confidential Phone Number Analysis
                        </h4>
                        <p className="text-xs text-[#6d283d] mt-1">
                            Your phone numbers are computed strictly inside your browser. No phone numbers, personal records, or device identifiers are ever tracked, logged, or shared.
                        </p>
                    </div>
                </section>
            </article>

            <RelatedToolsSection
                eyebrow="Complementary Calculators & Guides"
                title="Explore More Astrological & Relationship Tools"
                description="Deepen your numerology insights with our complete collection of name calculators, birth Mulank meters, and compatibility tests."
                items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/mobile-number-numerology-calculator")}
            />
        </main>
    );
}
