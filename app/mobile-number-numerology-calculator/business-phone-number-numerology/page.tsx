import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HelpCircle, Compass, Calculator } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection, DEFAULT_RELATED_ITEMS } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

const pageTitle = "Business Phone Number Numerology: Best Numbers for Sales";
const pageDescription =
    "Select the best phone number for business success with numerology. Discover which digit sums attract clients, boost deal closures, and improve cash flow.";
const pageUrl = "https://www.flamecalculator.in/mobile-number-numerology-calculator/business-phone-number-numerology";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "best numerology number for business name",
        "business mobile number numerology",
        "lucky phone numbers for sales and business",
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
        name: "FLAMES Calculator Commercial Astrological Team",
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
            name: "What is the best numerology number for business name and phone numbers?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The best numerology numbers for commercial operations are 5 (Mercury) and 6 (Venus). Number 5 governs rapid trade, commercial transactions, quick cash flow, and public communication. Number 6 governs luxury, customer hospitality, high-end branding, and long-term client retention.",
            },
        },
        {
            "@type": "Question",
            name: "Why is business mobile number numerology critical for sales hotlines?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Your business mobile number is the primary inbound channel for customer inquiries, contracts, and deal closures. When the phone's digit total resonates with commercial planets like Mercury or Jupiter, customers subconsciously perceive clarity, promptness, and professional reliability.",
            },
        },
        {
            "@type": "Question",
            name: "Should a corporate CEO and a retail customer support line use the same number total?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Not necessarily. A corporate founder or CEO thrives on a number totaling 1 (Sun - supreme authority and executive command) or 3 (Jupiter - advisory and large-scale expansion), while retail sales hotlines and client care lines convert best on 5 (Mercury) or 6 (Venus).",
            },
        },
        {
            "@type": "Question",
            name: "Why should retail businesses avoid phone numbers totaling 8?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Number 8 is governed by Saturn (Shani), which represents heavy endurance, strict karma, and delayed justice. While excellent for heavy machinery, labor law, or mining, retail businesses with an 8 hotline frequently report customer disputes, billing complaints, and delayed payment collections.",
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
            name: "Business Phone Number Numerology",
            item: pageUrl,
        },
    ],
};

const COMMERCIAL_TOTALS_TABLE = [
    { total: 5, planet: "Mercury (Budha)", status: "Top Commercial Choice (#1)", idealSectors: "E-Commerce, Sales Closers, Stock Trading, Digital Marketing, PR", businessAdvantage: "Accelerates deal velocity, incoming lead volume, and fast negotiations." },
    { total: 6, planet: "Venus (Shukra)", status: "Top Luxury Choice (#1)", idealSectors: "Fashion, Hospitality, Jewelry, Luxury Real Estate, Interior Design", businessAdvantage: "Attracts high-net-worth clients, repeat referrals, and brand loyalty." },
    { total: 1, planet: "Sun (Surya)", status: "Executive Leader", idealSectors: "Corporate Head Offices, Founder Direct Lines, Venture Capital", businessAdvantage: "Establishes uncontested market dominance and command over negotiations." },
    { total: 3, planet: "Jupiter (Guru)", status: "Advisory & Growth", idealSectors: "Legal Firms, Financial Advisory, EdTech, Consulting, Mentorship", businessAdvantage: "Builds unshakeable credibility, long-term trust, and institutional scale." },
    { total: 9, planet: "Mars (Mangal)", status: "Fast Action", idealSectors: "Construction, Emergency Services, Sports, Logistics, Defense", businessAdvantage: "Enforces rapid execution, decisive dispatching, and physical protection." },
];

export default function BusinessPhoneNumberNumerologyPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917] antialiased">
            {/* Schema Scripts */}
            <script
                id="article-schema-business-phone"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                id="faq-schema-business-phone"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                id="breadcrumb-schema-business-phone"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Mobile Number Numerology", href: "/mobile-number-numerology-calculator" },
                    { label: "Business Phone Numerology", href: "/mobile-number-numerology-calculator/business-phone-number-numerology" },
                ]}
                eyebrow="Commercial Telephony & Sales Numerology"
                title="Business Phone Number Numerology: Best Lucky Numbers for Sales & Deals"
                description="Choosing a lucky phone number helps modern entrepreneurs attract leads, build client trust, and close deals faster through aligned planetary frequencies."
                align="center"
            />

            {/* High-Converting Parent CTA Banner */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4">
                <div className="velvet-surface border border-rose-200/15 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left space-y-2">
                        <span className="inline-block text-xs font-semibold text-[#fda4af] bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                            Commercial Hotlines
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold font-serif">
                            Analyze Your Business Hotline Number
                        </h2>
                        <p className="text-sm text-rose-100/80 max-w-md">
                            Evaluate whether your company phone or sales SIM possesses a lucrative commercial frequency before printing business cards or launching ads.
                        </p>
                    </div>

                    <Link
                        href="/mobile-number-numerology-calculator"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#260917] font-semibold text-sm shadow-sm hover:bg-[#ffe4e6] transition-colors shrink-0 cursor-pointer"
                    >
                        <Calculator className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                        <span>Run Business Phone Audit</span>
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
                        Commercial Overview &bull; AI Overview Capsule
                    </div>
                    <p className="text-sm sm:text-base text-[#4c1026] leading-relaxed">
                        In commercial numerology, the most prosperous mobile number totals for sales, client retention, and business growth are 5 and 6. Number 5 is governed by Mercury (Budha), the celestial ruler of commerce, negotiation, and swift financial transactions, making it the supreme choice for trading, marketing agencies, and high-volume customer service desks. Number 6 is governed by Venus (Shukra), representing luxury, elegance, and customer affection, making it the premier choice for premium hospitality, fashion, jewelry, and real estate. Numbers reducing to 1 project executive authority for corporate founders, while businesses are advised to exercise caution with totals reducing to 8, which can introduce bureaucratic delays and billing disputes.
                    </p>
                </div>
            </section>

            {/* Article Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
                {/* Section 1: Top Commercial Number Totals Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Ranking the Top Phone Number Totals for Business Success
                    </h2>
                    <p className="text-sm sm:text-base text-[#6d283d] leading-relaxed">
                        Reference the commercial ranking table below to identify which planetary digit sum aligns with your company&apos;s industry model:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-[#fff1f2] text-[#260917] font-semibold border-b border-[#fecdd3]">
                                <tr>
                                    <th className="p-3.5">Total</th>
                                    <th className="p-3.5">Governing Planet</th>
                                    <th className="p-3.5">Industry Alignment</th>
                                    <th className="p-3.5">Commercial Advantage</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#fecdd3]/70">
                                {COMMERCIAL_TOTALS_TABLE.map((row) => (
                                    <tr key={row.total} className="hover:bg-[#fff1f2]/60 transition-colors">
                                        <td className="p-3.5 font-bold text-[#be185d] text-base tabular-nums">
                                            {row.total}
                                        </td>
                                        <td className="p-3.5 font-semibold text-[#260917]">
                                            {row.planet}
                                        </td>
                                        <td className="p-3.5 text-[#6d283d]">
                                            {row.idealSectors}
                                        </td>
                                        <td className="p-3.5 text-[#6d283d]">
                                            {row.businessAdvantage}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 2: Why 5 & 6 Dominate Corporate Sales */}
                <section className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif">
                        Why Totals 5 and 6 Dominate Corporate Sales Hotlines
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                Number 5 &bull; The Mercury Trader
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                Rapid Speed &amp; High Transaction Volume
                            </h3>
                            <p className="text-xs sm:text-sm text-[#6d283d] leading-relaxed">
                                Mercury governs verbal articulation, digital commerce, quick agreements, and networking agility. Sales teams using phone numbers that sum to 5 experience shorter sales cycles and reduced customer hesitation.
                            </p>
                        </div>

                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 shadow-xs space-y-2">
                            <span className="text-xs font-semibold text-[#be185d]">
                                Number 6 &bull; The Venusian Magnet
                            </span>
                            <h3 className="text-base font-bold text-[#260917]">
                                High Customer Retention &amp; Luxury Premium
                            </h3>
                            <p className="text-xs sm:text-sm text-[#6d283d] leading-relaxed">
                                Venus radiates aesthetic warmth, comfort, and luxury appeal. Businesses with a 6 hotline naturally attract high-ticket clients who value quality over low price, securing lucrative referral networks.
                            </p>
                        </div>
                    </div>
                </section>

                <AdSenseDisplay className="my-6 px-0" />

                {/* Section 3: FAQs */}
                <section className="space-y-6">
                    <div className="text-center sm:text-left">
                        <span className="text-xs font-semibold text-[#be185d]">
                            FAQ Guide
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#260917] font-serif mt-1">
                            Frequently Asked Questions on Business Phone Numerology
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
                            Audit Your Existing Business Line Today
                        </h4>
                        <p className="text-xs text-[#6d283d] mt-1">
                            Check if your company telephone number attracts rapid deals and commercial growth on our
                            {" "}
                            <Link
                                href="/mobile-number-numerology-calculator"
                                className="text-[#be185d] font-semibold underline underline-offset-2 hover:text-[#9f1239] cursor-pointer"
                            >
                                Free Mobile Number Numerology Calculator
                            </Link>
                            .
                        </p>
                    </div>
                </section>
            </article>

            <RelatedToolsSection
                eyebrow="Related Business & Numerology Tools"
                title="Explore More Commercial Frequency Guides"
                description="Deepen your business acumen with our name correction calculators, birth Mulank guides, and phone compatibility charts."
                items={DEFAULT_RELATED_ITEMS.filter((item) => item.href !== "/mobile-number-numerology-calculator/business-phone-number-numerology")}
            />
        </main>
    );
}
