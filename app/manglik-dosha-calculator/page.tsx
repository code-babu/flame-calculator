import type { Metadata } from "next";
import Link from "next/link";
import {
    Flame,
    Compass,
    BookOpen,
    CheckCircle2,
    HelpCircle,
    ShieldCheck,
    Heart,
    ArrowRight,
    Sparkles,
    ShieldAlert,
    AlertCircle
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { ManglikClient } from "./ManglikClient";

const pageTitle = "Manglik Dosha Calculator by Date of Birth [Kuja Dosha Check]";
const pageDescription =
    "Check Manglik Dosha (Kuja Dosha) online by date of birth and name. Find out if you are Anshik Manglik or Purna Manglik with remedies and marriage effects.";
const pageUrl = "https://www.flamecalculator.in/manglik-dosha-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "manglik dosha calculator",
        "manglik calculator",
        "mangal dosha calculator",
        "am i manglik calculator",
        "manglik dosha calculator by date of birth",
        "manglik dosha check",
        "manglik dosha by date of birth",
        "kuja dosha calculator",
        "anshik manglik calculator",
        "manglik dosha cancellation rules",
        "manglik marriage compatibility",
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
        title: "Am I Manglik? Free Manglik Dosha Calculator Online",
        description:
            "Instant Vedic Kuja Dosha check by birth date. Discover planetary Mars placement, severity level, and authentic remedies.",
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
            name: "Manglik Dosha Calculator",
            item: pageUrl,
        },
    ],
};

const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Manglik Dosha Calculator Online",
    operatingSystem: "All (Web Browser, iOS, Android, Desktop)",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    applicationCategory: "LifestyleApplication",
    url: pageUrl,
    description:
        "Free Vedic astrology Kuja Dosha check by date of birth and birth time. Calculates Mars planetary house placement and authentic cancellation factors.",
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "Can a Manglik person marry a Non-Manglik person?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, absolutely. Classical Vedic astrology specifies multiple cancellation conditions (Apavada). When Mars is placed in its own sign (Aries/Scorpio) or exalted sign (Capricorn), or when the overall Guna Milan score exceeds 24 points with healthy Bhakoot and Nadi matching, marriage between a Manglik and Non-Manglik can thrive happily.",
            },
        },
        {
            "@type": "Question",
            name: "Does Manglik Dosha really expire after age 28?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Classical treatises note that the impulsive Martian energy matures over time. For Anshik (mild) Manglik placements in the 1st, 2nd, or 4th houses, the intense psychological friction softens considerably after the native turns 28 years of age.",
            },
        },
        {
            "@type": "Question",
            name: "Which houses in a Kundali cause Manglik Dosha?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Vedic astrology, Manglik Dosha occurs when planet Mars (Mangal) resides in the 1st, 4th, 7th, 8th, or 12th house from the Ascendant (Lagna) or Moon sign. South Indian tradition also considers the 2nd house of family speech and wealth.",
            },
        },
        {
            "@type": "Question",
            name: "What cancels Manglik Dosha automatically in marriage horoscope?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Manglik Dosha is naturally cancelled if: 1) Both partners are Manglik (mutual Mars cancellation); 2) Mars is in Aries, Scorpio, Capricorn, or Leo; 3) A strong Jupiter or Venus aspects the 7th house; or 4) Mars is conjunct the Moon in Kendra houses (Chandra-Mangala yoga).",
            },
        },
        {
            "@type": "Question",
            name: "How accurate is this online Manglik Dosha calculator?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "This calculator calculates the mean sidereal longitude of planet Mars and evaluates house positions relative to your solar-lunar ascendant. It provides a reliable preliminary assessment. For critical marriage determinations, cross-verify with full Ashtakoota Kundali Milan.",
            },
        },
    ],
};

export default function ManglikDoshaPage() {
    return (
        <main className="min-h-screen bg-slate-50 py-10">
            {/* JSON-LD Schemas */}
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

            <div className="mx-auto max-w-4xl px-4 sm:px-6">
                <Breadcrumbs
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Manglik Dosha Calculator", href: "/manglik-dosha-calculator" },
                    ]}
                />

                {/* Hero Header */}
                <div className="mt-6 text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold text-rose-800">
                        <Flame size={14} className="text-rose-600" />
                        Vedic Kuja & Mangal Dosha Checker
                    </span>
                    <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Manglik Dosha Calculator by Date of Birth
                    </h1>
                    <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
                        Check whether you have Anshik or Purna Kuja Dosha. Calculate your planetary Mars house placement, cancellation yogas (Apavada), and Vedic remedies instantly.
                    </p>
                </div>

                {/* Interactive Tool Widget */}
                <div className="mt-8">
                    <ManglikClient />
                </div>

                {/* Responsive Display Ad Unit */}
                <AdSenseDisplay className="my-10" />

                {/* Editorial Content */}
                <article className="mt-16 space-y-12 text-slate-800">
                    {/* Section 1: What is Manglik Dosha */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Compass className="h-6 w-6 text-rose-600 flex-shrink-0" />
                            <h2 className="text-2xl font-bold text-slate-900">
                                What is Manglik Dosha (Mangal Dosha / Kuja Dosha)?
                            </h2>
                        </div>
                        <p className="leading-relaxed text-slate-600 text-base">
                            In Vedic astrology (Jyotish Shastra), <strong>Manglik Dosha</strong> (also known as <em>Kuja Dosha</em>, <em>Bhauma Dosha</em>, or <em>Angarakha Dosha</em>) is an astrological condition that occurs when the planet Mars (Mangal) sits in specific sensitive houses of a person&apos;s birth horoscope (Janam Kundli).
                        </p>
                        <p className="leading-relaxed text-slate-600 text-base">
                            Mars represents vitality, courage, fiery drive, and ambition. However, when placed in houses governing self-expression, marital happiness, spouse compatibility, or lifespan, its intense heating energy can manifest as impatience, fiery temperament, or marital discord if not properly understood and harmonized.
                        </p>

                        <div className="grid gap-4 sm:grid-cols-2 mt-4">
                            <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
                                <h3 className="font-semibold text-slate-900 text-sm flex items-center gap-2">
                                    <Flame size={16} className="text-rose-500" />
                                    The 6 Sensitive Mars Houses
                                </h3>
                                <ul className="mt-2 text-xs text-slate-600 space-y-1.5">
                                    <li>• <strong>1st House (Lagna):</strong> Affects ego, temperament, and personal assertiveness.</li>
                                    <li>• <strong>2nd House (Kutumba):</strong> Affects family harmony and speech (South Indian tradition).</li>
                                    <li>• <strong>4th House (Sukha):</strong> Affects domestic peace and home happiness.</li>
                                    <li>• <strong>7th House (Kalatra):</strong> Directly influences the spouse and marriage partnership.</li>
                                    <li>• <strong>8th House (Ayur):</strong> Influences marital longevity and in-law relationships.</li>
                                    <li>• <strong>12th House (Vyaya):</strong> Governs bedroom harmony, expenses, and secret emotions.</li>
                                </ul>
                            </div>

                            <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
                                <h3 className="font-semibold text-slate-900 text-sm flex items-center gap-2">
                                    <Heart size={16} className="text-indigo-500" />
                                    The Core Matrimonial Objective
                                </h3>
                                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                                    The purpose of checking Manglik Dosha is not to inspire fear, but to ensure emotional and energetic compatibility between partners. When two individuals share equal passion and drive, Martian energy transforms into mutual determination and life-long loyalty.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Types of Manglik Dosha */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2">
                            <BookOpen className="h-6 w-6 text-rose-600 flex-shrink-0" />
                            <h2 className="text-2xl font-bold text-slate-900">
                                Types of Manglik Dosha: Anshik vs Purna Manglik
                            </h2>
                        </div>
                        <p className="leading-relaxed text-slate-600 text-base">
                            Not all Manglik placements are identical. Vedic treatises categorize Kuja Dosha by severity based on the specific house involved:
                        </p>

                        <div className="grid gap-5 sm:grid-cols-2 mt-3">
                            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
                                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                                    <AlertCircle size={18} className="text-amber-600" />
                                    Anshik (Chhoti / Mild) Manglik
                                </div>
                                <p className="mt-2 text-xs leading-relaxed text-amber-950">
                                    Occurs when Mars is in the <strong>1st, 2nd, or 4th house</strong>. The effects are mild and primarily manifest as strong opinions or short temper during youth. In most horoscopes, Anshik Manglik Dosha naturally softens after age 28 as emotional maturity develops.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-5">
                                <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
                                    <ShieldAlert size={18} className="text-rose-600" />
                                    Purna (Badi / Strong) Manglik
                                </div>
                                <p className="mt-2 text-xs leading-relaxed text-rose-950">
                                    Occurs when Mars resides in the <strong>7th or 8th house</strong> without beneficial aspects. This placement creates high relationship intensity. Traditional astrologers recommend marrying another Manglik or observing simple Vedic remedies to balance the energies.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 3: Cancellation Rules */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-6 w-6 text-emerald-600 flex-shrink-0" />
                            <h2 className="text-2xl font-bold text-slate-900">
                                Manglik Dosha Cancellation Rules (Apavada / Nivaran Factors)
                            </h2>
                        </div>
                        <p className="leading-relaxed text-slate-600 text-base">
                            Nearly <strong>70% of apparent Manglik charts have active cancellation factors</strong> in classical astrology. Even if Mars is in a sensitive house, the dosha is neutralized under these authentic conditions:
                        </p>

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                            <div className="flex items-start gap-3 text-sm">
                                <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-slate-900">1. Mutual Manglik Marriage:</strong> If both partners are Manglik, the two Martian energies neutralize each other completely, creating harmony and balance.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-sm">
                                <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-slate-900">2. Mars in Own or Exalted Sign:</strong> If Mars is in Aries (Mesha), Scorpio (Vrishchika), or Capricorn (Makara), its dignity is strong and honorable, negating harmful effects.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-sm">
                                <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-slate-900">3. Jupiter&apos;s Beneficent Aspect:</strong> A strong Guru (Jupiter) or Shukra (Venus) aspecting Mars or the 7th house protects matrimonial bliss.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-sm">
                                <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-slate-900">4. High Guna Milan Score:</strong> If your <Link href="/kundali-matching" className="text-rose-600 hover:underline font-semibold">Kundali Matching score</Link> exceeds 24 Gunas with sound Nadi compatibility, minor Kuja Dosha is superseded.
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 4: Authentic Vedic Remedies */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Sparkles className="h-6 w-6 text-rose-600 flex-shrink-0" />
                            <h2 className="text-2xl font-bold text-slate-900">
                                Simple Vedic Remedies for Manglik Dosha
                            </h2>
                        </div>
                        <p className="leading-relaxed text-slate-600 text-base">
                            If your chart shows active Kuja Dosha without cancellation, Vedic astrology offers peaceful spiritual and practical remedies:
                        </p>

                        <div className="grid gap-4 sm:grid-cols-2 mt-3">
                            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                                <h3 className="font-semibold text-slate-900 text-sm">Chanting & Meditation</h3>
                                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                                    Chant the <em>Hanuman Chalisa</em> or <em>Mangal Beej Mantra</em> (Om Kraam Kreem Kroum Sah Bhaumaya Namah) 108 times on Tuesdays to channel courage and pacify anger.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                                <h3 className="font-semibold text-slate-900 text-sm">Tuesday Charity (Daan)</h3>
                                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                                    Donating red lentils (masoor dal), jaggery, or red clothing to the underprivileged on Tuesdays helps balance Martian planetary energy.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                                <h3 className="font-semibold text-slate-900 text-sm">Kumbh Vivah (Ritual Remedy)</h3>
                                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                                    In traditional families, a symbolic preliminary ceremony with a banana tree or silver Vishnu idol is conducted before the wedding to absorb harsh celestial aspects.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                                <h3 className="font-semibold text-slate-900 text-sm">Mindful Communication</h3>
                                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                                    The greatest remedy for Mars is patience. Taking 5 deep breaths during arguments and practicing empathetic listening naturally cures relationship friction.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 5: FAQ */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2">
                            <HelpCircle className="h-6 w-6 text-rose-600 flex-shrink-0" />
                            <h2 className="text-2xl font-bold text-slate-900">
                                Frequently Asked Questions (FAQ)
                            </h2>
                        </div>
                        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="py-4 first:pt-0 last:pb-0">
                                <h3 className="text-base font-semibold text-slate-900">
                                    Can a Manglik person marry a Non-Manglik person?
                                </h3>
                                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                                    Yes, absolutely. Classical Vedic astrology specifies multiple cancellation conditions (Apavada). When Mars is placed in its own sign (Aries/Scorpio) or exalted sign (Capricorn), or when the overall Guna Milan score exceeds 24 points with healthy Bhakoot and Nadi matching, marriage between a Manglik and Non-Manglik can thrive happily.
                                </p>
                            </div>

                            <div className="py-4 first:pt-0 last:pb-0">
                                <h3 className="text-base font-semibold text-slate-900">
                                    Does Manglik Dosha really expire after age 28?
                                </h3>
                                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                                    Classical treatises note that the impulsive Martian energy matures over time. For Anshik (mild) Manglik placements in the 1st, 2nd, or 4th houses, the intense psychological friction softens considerably after the native turns 28 years of age.
                                </p>
                            </div>

                            <div className="py-4 first:pt-0 last:pb-0">
                                <h3 className="text-base font-semibold text-slate-900">
                                    Which houses in a Kundali cause Manglik Dosha?
                                </h3>
                                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                                    In Vedic astrology, Manglik Dosha occurs when planet Mars (Mangal) resides in the 1st, 4th, 7th, 8th, or 12th house from the Ascendant (Lagna) or Moon sign. South Indian tradition also considers the 2nd house of family speech and wealth.
                                </p>
                            </div>

                            <div className="py-4 first:pt-0 last:pb-0">
                                <h3 className="text-base font-semibold text-slate-900">
                                    What cancels Manglik Dosha automatically in marriage horoscope?
                                </h3>
                                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                                    Manglik Dosha is naturally cancelled if: 1) Both partners are Manglik (mutual Mars cancellation); 2) Mars is in Aries, Scorpio, Capricorn, or Leo; 3) A strong Jupiter or Venus aspects the 7th house; or 4) Mars is conjunct the Moon in Kendra houses (Chandra-Mangala yoga).
                                </p>
                            </div>

                            <div className="py-4 first:pt-0 last:pb-0">
                                <h3 className="text-base font-semibold text-slate-900">
                                    How accurate is this online Manglik Dosha calculator?
                                </h3>
                                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                                    This calculator calculates the mean sidereal longitude of planet Mars and evaluates house positions relative to your solar-lunar ascendant. It provides a reliable preliminary assessment. For critical marriage determinations, cross-verify with full Ashtakoota Kundali Milan.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* CTA Banner */}
                    <div className="rounded-3xl bg-gradient-to-r from-rose-600 via-red-600 to-indigo-700 p-8 text-center text-white shadow-xl">
                        <h2 className="text-2xl font-bold sm:text-3xl">
                            Ready to Check Total Marriage Compatibility?
                        </h2>
                        <p className="mx-auto mt-2 max-w-xl text-rose-100 text-sm sm:text-base">
                            Match 36 Gunas across Varna, Vasya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi with our free online Kundali Milan tool.
                        </p>
                        <div className="mt-6 flex flex-wrap justify-center gap-4">
                            <Link
                                href="/kundali-matching"
                                className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-rose-700 shadow-md transition-all hover:bg-rose-50"
                            >
                                <Heart size={16} />
                                <span>Try Kundali Matching (36 Gunas)</span>
                                <ArrowRight size={16} />
                            </Link>
                            <Link
                                href="/gun-milan"
                                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                            >
                                <span>Check Gun Milan by Name</span>
                            </Link>
                        </div>
                    </div>
                </article>

                {/* Related Tools Section */}
                <div className="mt-16">
                    <RelatedToolsSection
                        title="Explore More Astrological & Compatibility Tools"
                    />
                </div>
            </div>
        </main>
    );
}
