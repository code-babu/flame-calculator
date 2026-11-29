import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Calendar, User, Sparkles, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { GunMilanClient } from "./GunMilanClient";

const pageTitle = "Gun Milan by Name: Free 36 Guna Matching Calculator Online";
const pageDescription =
    "Check free Gun Milan by name and date of birth online. Calculate your 36 Guna Ashtakoota score, check Nadi & Bhakoot Dosha, and get marriage compatibility!";
const pageUrl = "https://www.flamecalculator.in/gun-milan";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "gun milan by name",
        "gun milan",
        "gun milan calculator",
        "guna milan",
        "gun milan by name and date of birth",
        "ashtakoota milan",
        "gun milan chart",
        "gun milan calculator by name",
        "guna milan by name",
        "36 gunas matching",
        "kundli matching astrology",
        "nadi dosha meaning",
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
        locale: "en_US",
        alternateLocale: ["en_IN", "en_GB"],
        title: pageTitle,
        description: pageDescription,
        url: pageUrl,
        type: "article",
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

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pageTitle,
    description: pageDescription,
    url: pageUrl,
    image: "https://www.flamecalculator.in/og-image.jpg",
    datePublished: "2026-08-04T00:00:00+00:00",
    dateModified: "2026-11-19T00:00:00+00:00",
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Astrological Research Team",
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
            name: "Gun Milan Calculator",
            item: pageUrl,
        },
    ],
};

const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Gun Milan Calculator: 36 Guna Matching Online",
    operatingSystem: "All (Web Browser, iOS, Android, Desktop)",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    applicationCategory: "LifestyleApplication",
    url: pageUrl,
    description: pageDescription,
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
    },
    featureList: [
        "Instant Ashtakoota 36 Gunas calculation by name and birth date",
        "Vedic phonetic Swar Shastra and Nakshatra matching",
        "Automated Nadi Dosha and Bhakoot Dosha detection",
        "Full 8 Gunas breakdown (Varna, Vasya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, Nadi)",
        "One-click WhatsApp marriage compatibility verdict sharing",
    ],
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "What is Gun Milan in Indian matchmaking?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Gun Milan (also called Ashtakoota Milan) is a traditional Vedic astrology system used to evaluate the compatibility of a prospective bride and groom. It assesses 8 distinct behavioral and biological dimensions (Kootas) totaling 36 points (Gunas) based on the birth Moon placements.",
            },
        },
        {
            "@type": "Question",
            name: "How many Gunas are needed for a successful marriage?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Vedic matchmaking, 18 out of 36 Gunas is the minimum threshold for approval. A score of 18-24 is average, 25-32 is very good, and 33-36 is considered an exceptional, auspicious celestial match.",
            },
        },
        {
            "@type": "Question",
            name: "Can Gun Milan be calculated by name only?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, when birth times are unavailable, traditional Vedic astrology uses Naam Rashi (Name Zodiac) based on Swar Shastra phonetics to evaluate the 36 Gunas between two names.",
            },
        },
        {
            "@type": "Question",
            name: "What is Nadi Dosha in Gun Milan?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Nadi Koota carries 8 points (the highest weight). If both individuals share the same Nadi (Aadi, Madhya, or Antya), it results in Nadi Dosha, which traditionally signifies potential health or progeny challenges unless astrologically cancelled.",
            },
        },
        {
            "@type": "Question",
            name: "What happens if the Gun Milan score is below 18 points?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "A score below 18 is classified as Varjya (not recommended) in traditional Jyotish. However, experienced astrologers look deeper into Lagna Lord friendship, Jupiter's benefic aspect, and Navamsha (D9) charts, which can cancel minor doshas and indicate a healthy marriage.",
            },
        },
        {
            "@type": "Question",
            name: "Is Gun Milan by name accurate compared to Janma Kundali?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Gun Milan by name utilizes Swar Shastra phonetics to infer Naam Rashi and Nakshatra charan. While highly accurate for initial compatibility when birth times are unknown, a full Janma Kundali with exact birth time and place provides the most precise astronomical planetary chart.",
            },
        },
    ],
};

const GUNAS = [
    { name: "Varna", points: 1, focus: "Ego, spiritual compatibility & work capacity" },
    { name: "Vashya", points: 2, focus: "Mutual dominance, control & magnetic attraction" },
    { name: "Tara", points: 3, focus: "Health, destiny & longevity of partnership" },
    { name: "Yoni", points: 4, focus: "Physical intimacy, sexual compatibility & instincts" },
    { name: "Graha Maitri", points: 5, focus: "Mental harmony, intellectual sync & friendship" },
    { name: "Gana", points: 6, focus: "Behavioral temperament (Deva, Manushya, Rakshasa)" },
    { name: "Bhakoot", points: 7, focus: "Emotional love, family welfare & financial prosperity" },
    { name: "Nadi", points: 8, focus: "Genetic health, physiological sync & progeny" },
];

export default function GunMilanPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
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
                breadcrumbs={[{ label: "Gun Milan" }]}
                eyebrow="Vedic Horoscope Calculator"
                title={pageTitle}
                description={pageDescription}
                maxWidth="4xl"
            >
                <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-rose-200/15 pt-4 text-xs text-rose-200/80">
                    <span className="flex items-center gap-1.5">
                        <User size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        Vedic Editorial Team
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Calendar size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        Updated November 2026
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Clock size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        Instant Calculator + 7 min guide
                    </span>
                </div>
            </PageHero>

            <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
                {/* Interactive Calculator Tool */}
                <GunMilanClient />

                {/* Responsive Display Ad Unit */}
                <AdSenseDisplay eager variant="top" className="my-8" />
            </div>

            {/* Main Article Content */}
            <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
                <article className="space-y-10 text-base leading-relaxed text-[#6d283d] sm:text-lg">
                    {/* Key Takeaways */}
                    <div className="rounded-2xl border border-[#fecdd3] border-l-4 border-l-[#be185d] bg-[#fff1f2] p-6 sm:p-8">
                        <div className="font-serif-display flex items-center gap-2 text-lg font-semibold text-[#260917]">
                            <Sparkles className="text-[#be185d]" size={18} strokeWidth={1.5} />
                            Key Takeaways
                        </div>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#6d283d] sm:text-base">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    <strong className="font-semibold text-[#260917]">Gun Milan</strong> evaluates 8 distinct astrological categories (Ashtakoota) based on the Moon&apos;s placement in birth charts.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    A minimum threshold of <strong className="font-semibold text-[#260917]">18 out of 36 points</strong> is recommended for marriage approval in traditional Vedic astrology.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#be185d]" />
                                <span>
                                    For lighthearted, instant name-based romance testing, you can also use our modern{" "}
                                    <Link href="/" className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]">
                                        FLAMES Calculator
                                    </Link>{" "}
                                    or{" "}
                                    <Link href="/kundali-matching" className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]">
                                        Kundali Matching Tool
                                    </Link>.
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Section 1: What is Gun Milan */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            What is Gun Milan in Vedic Astrology?
                        </h2>
                        <p>
                            In classical Indian matchmaking, <strong className="font-semibold text-[#260917]">Gun Milan</strong> (also referred to as <em>Kundli Milan</em> or <em>Ashtakoota matching</em>) is an ancient analytical method used to predict the longevity, mental compatibility, physical attraction, and financial harmony of an arranged or love marriage.
                        </p>
                        <p>
                            Unlike Western sun-sign horoscopes, Vedic astrology focuses heavily on the position of the{" "}
                            <strong className="font-semibold text-[#260917]">Moon (Chandra)</strong> at the exact moment of birth. The Moon rules the subconscious mind, emotional instinct, and behavioral reactions. Gun Milan analyzes how the Moon signs (Rashis) and lunar constellations (Nakshatras) of the prospective partners harmonize across eight essential areas of life.
                        </p>
                    </section>

                    {/* Section 2: 8 Gunas Table */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            The 8 Gunas of Ashtakoota Milan (36 Points Breakdown)
                        </h2>
                        <p>
                            The total compatibility score is calculated out of <strong className="font-semibold text-[#260917]">36 Gunas</strong>. Each of the eight categories (Kootas) carries an increasing point weight from 1 to 8:
                        </p>

                        <div className="overflow-x-auto rounded-2xl border border-[#fecdd3] bg-white shadow-xs">
                            <table className="w-full text-left text-sm text-[#6d283d]">
                                <thead className="border-b border-[#fecdd3] bg-[#fff1f2] text-xs font-semibold text-[#260917]">
                                    <tr>
                                        <th className="px-4 py-3">Guna (Koota)</th>
                                        <th className="px-4 py-3">Max Points</th>
                                        <th className="px-4 py-3">Core Meaning &amp; Relationship Area</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#ffe4e6]">
                                    {GUNAS.map((guna) => (
                                        <tr key={guna.name} className="hover:bg-[#fff5f6]">
                                            <td className="px-4 py-3 font-semibold text-[#260917]">{guna.name}</td>
                                            <td className="tabular-nums px-4 py-3 font-semibold text-[#be185d]">{guna.points}</td>
                                            <td className="px-4 py-3">{guna.focus}</td>
                                        </tr>
                                    ))}
                                    <tr className="bg-[#fff1f2] font-semibold text-[#260917]">
                                        <td className="px-4 py-3">Total Maximum Score</td>
                                        <td className="tabular-nums px-4 py-3 text-[#be185d]">36 Points</td>
                                        <td className="px-4 py-3">100% Comprehensive Ashtakoota System</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 3: Scoring Thresholds */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            How Many Points Are Good for Marriage?
                        </h2>
                        <p>Traditionally, astrologers classify marriage prospects into four scoring bands:</p>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                                <div className="tabular-nums font-semibold text-emerald-900">28 to 36 Points</div>
                                <div className="text-xs font-semibold text-emerald-700">Uttam (Excellent Match)</div>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    Extremely rare and highly auspicious. High mutual respect, enduring peace, and mutual prosperity.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-5">
                                <div className="tabular-nums font-semibold text-[#1e3a8a]">21 to 27 Points</div>
                                <div className="text-xs font-semibold text-[#1d4ed8]">Madhyam (Very Good Match)</div>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    Strong overall compatibility. Recommended for marriage with minor compromises in daily habits.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-5">
                                <div className="tabular-nums font-semibold text-[#92400e]">18 to 20 Points</div>
                                <div className="text-xs font-semibold text-[#b45309]">Sadharan (Average Match)</div>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    Acceptable threshold. Marriage is permitted, provided critical doshas (like Nadi or Bhakoot) are absent.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-5">
                                <div className="tabular-nums font-semibold text-[#9f1239]">Below 18 Points</div>
                                <div className="text-xs font-semibold text-[#be185d]">Varjya (Not Recommended)</div>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    Traditional Jyotish generally advises caution unless mitigated by strong planetary alignments in Lagna charts.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 4: Gun Milan by Name Only */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            How Gun Milan by Name Only Works (Naam Rashi &amp; Swar Shastra)
                        </h2>
                        <p>
                            Many prospective brides and grooms do not possess their accurate birth time or an official Janma Kundali. In classical Vedic Jyotish, ancient sages developed <strong className="font-semibold text-[#260917]">Swar Shastra</strong>—the science of acoustic phonetic vibrations—to match couples through their spoken given names (<em>Prachalit Naam</em>).
                        </p>
                        <p>
                            Every Sanskrit and modern Indian vowel or consonant sound corresponds to one of the 27 Nakshatras (lunar mansions) and 12 Zodiac Rashis. When you enter both partners&apos; names in our calculator:
                        </p>
                        <div className="grid gap-3 sm:grid-cols-3">
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                                <div className="text-xs font-semibold text-[#be185d]">1. Phonetic Splicing</div>
                                <p className="mt-1 text-xs text-[#6d283d]">
                                    The first syllable of each name is extracted to determine the native&apos;s Swara and ruling sound vibration.
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                                <div className="text-xs font-semibold text-[#be185d]">2. Naam Rashi Mapping</div>
                                <p className="mt-1 text-xs text-[#6d283d]">
                                    The initial syllable maps directly to an astrological Moon Sign (e.g. &apos;A&apos;, &apos;L&apos;, &apos;E&apos; align with Aries / Mesha).
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                                <div className="text-xs font-semibold text-[#be185d]">3. Ashtakoota Scoring</div>
                                <p className="mt-1 text-xs text-[#6d283d]">
                                    The 8 Kootas are calculated systematically across both mapped signs to calculate the final 36 Guna total.
                                </p>
                            </div>
                        </div>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 5: Modern Perspective */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Modern Astrology vs. Playful Name Compatibility
                        </h2>
                        <p>
                            While Kundli matching remains an important cultural tradition for millions of families globally, modern relationship psychologists emphasize that love, emotional maturity, mutual trust, and shared values are the true foundation of long-term partnership.
                        </p>
                        <p>
                            Looking for a comprehensive horoscope analysis? Try our dedicated{" "}
                            <Link href="/kundali-matching" className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]">
                                Kundali Matching by Name &amp; Date of Birth
                            </Link>{" "}
                            tool to check your exact 36 Gunas score and Nadi Dosha live.
                        </p>
                        <p>
                            If you want a fun, lighthearted way to explore compatibility with your partner or crush without needing birth times and star charts, try our free online{" "}
                            <Link href="/" className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]">
                                FLAMES Calculator
                            </Link>{" "}
                            for instant results!
                        </p>
                    </section>

                    {/* Section 6: Frequently Asked Questions */}
                    <section className="space-y-5 border-t border-[#ffe4e6] pt-6">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Frequently Asked Questions About Gun Milan
                        </h2>
                        <div className="space-y-4 text-sm">
                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="font-semibold text-[#260917]">
                                    What is Gun Milan in Indian matchmaking?
                                </h3>
                                <p className="mt-2 text-[#6d283d]">
                                    Gun Milan (also called Ashtakoota Milan) is a traditional Vedic astrology system used to evaluate the compatibility of a prospective bride and groom across 8 behavioral dimensions totaling 36 points.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="font-semibold text-[#260917]">
                                    How many Gunas are needed for marriage approval?
                                </h3>
                                <p className="mt-2 text-[#6d283d]">
                                    In Vedic matchmaking, 18 out of 36 Gunas is the minimum threshold. 18-24 is average, 25-32 is very good, and 33-36 is considered an exceptional celestial match.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="font-semibold text-[#260917]">
                                    What happens if Gun Milan score is below 18?
                                </h3>
                                <p className="mt-2 text-[#6d283d]">
                                    A score below 18 is classified as Varjya (not recommended) in traditional Jyotish. However, astrologers inspect Lagna Lord friendships and Jupiter&apos;s benefic aspects which can neutralize technical doshas.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="font-semibold text-[#260917]">
                                    Can Gun Milan be calculated by name only?
                                </h3>
                                <p className="mt-2 text-[#6d283d]">
                                    Yes! When birth times are unavailable, traditional Vedic astrology uses Naam Rashi (Name Zodiac) based on Swar Shastra phonetics to evaluate the 36 Gunas between two names.
                                </p>
                            </div>
                        </div>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
