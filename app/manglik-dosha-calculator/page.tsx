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
    AlertCircle,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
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
                breadcrumbs={[{ label: "Manglik Dosha Calculator" }]}
                eyebrow="Vedic Kuja & Mangal Dosha Checker"
                title="Manglik Dosha Calculator by Date of Birth"
                description="Check whether you have Anshik or Purna Kuja Dosha. Calculate your planetary Mars house placement, cancellation yogas (Apavada), and Vedic remedies instantly."
                maxWidth="4xl"
            />

            <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
                {/* Interactive Tool Widget */}
                <ManglikClient />

                {/* Responsive Display Ad Unit */}
                <AdSenseDisplay eager variant="top" className="my-10" />

                {/* Editorial Content */}
                <article className="mt-12 space-y-12 text-[#6d283d]">
                    {/* Section 1: What is Manglik Dosha */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2.5">
                            <Compass className="h-6 w-6 shrink-0 text-[#be185d]" strokeWidth={1.5} />
                            <h2 className="font-serif-display text-2xl font-semibold text-[#260917]">
                                What is Manglik Dosha (Mangal Dosha / Kuja Dosha)?
                            </h2>
                        </div>
                        <p className="text-base leading-relaxed">
                            In Vedic astrology (Jyotish Shastra), <strong className="font-semibold text-[#260917]">Manglik Dosha</strong> (also known as <em>Kuja Dosha</em>, <em>Bhauma Dosha</em>, or <em>Angarakha Dosha</em>) is an astrological condition that occurs when the planet Mars (Mangal) sits in specific sensitive houses of a person&apos;s birth horoscope (Janam Kundli).
                        </p>
                        <p className="text-base leading-relaxed">
                            Mars represents vitality, courage, fiery drive, and ambition. However, when placed in houses governing self-expression, marital happiness, spouse compatibility, or lifespan, its intense heating energy can manifest as impatience, fiery temperament, or marital discord if not properly understood and harmonized.
                        </p>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#260917]">
                                    <Flame size={16} strokeWidth={1.5} className="text-[#be185d]" />
                                    The 6 Sensitive Mars Houses
                                </h3>
                                <ul className="mt-2.5 space-y-1.5 text-xs text-[#6d283d]">
                                    <li>&bull; <strong className="text-[#260917]">1st House (Lagna):</strong> Affects ego, temperament, and personal assertiveness.</li>
                                    <li>&bull; <strong className="text-[#260917]">2nd House (Kutumba):</strong> Affects family harmony and speech (South Indian tradition).</li>
                                    <li>&bull; <strong className="text-[#260917]">4th House (Sukha):</strong> Affects domestic peace and home happiness.</li>
                                    <li>&bull; <strong className="text-[#260917]">7th House (Kalatra):</strong> Directly influences the spouse and marriage partnership.</li>
                                    <li>&bull; <strong className="text-[#260917]">8th House (Ayur):</strong> Influences marital longevity and in-law relationships.</li>
                                    <li>&bull; <strong className="text-[#260917]">12th House (Vyaya):</strong> Governs bedroom harmony, expenses, and secret emotions.</li>
                                </ul>
                            </div>

                            <div className="rounded-2xl border border-[#ddd6fe] bg-white p-5 shadow-xs">
                                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#260917]">
                                    <Heart size={16} strokeWidth={1.5} className="text-[#6d28d9]" />
                                    The Core Matrimonial Objective
                                </h3>
                                <p className="mt-2.5 text-xs leading-relaxed text-[#6d283d]">
                                    The purpose of checking Manglik Dosha is not to inspire fear, but to ensure emotional and energetic compatibility between partners. When two individuals share equal passion and drive, Martian energy transforms into mutual determination and life-long loyalty.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Types of Manglik Dosha */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2.5">
                            <BookOpen className="h-6 w-6 shrink-0 text-[#be185d]" strokeWidth={1.5} />
                            <h2 className="font-serif-display text-2xl font-semibold text-[#260917]">
                                Types of Manglik Dosha: Anshik vs Purna Manglik
                            </h2>
                        </div>
                        <p className="text-base leading-relaxed">
                            Not all Manglik placements are identical. Vedic treatises categorize Kuja Dosha by severity based on the specific house involved:
                        </p>

                        <div className="mt-3 grid gap-5 sm:grid-cols-2">
                            <div className="rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-5">
                                <div className="flex items-center gap-2 text-sm font-semibold text-[#92400e]">
                                    <AlertCircle size={18} strokeWidth={1.5} className="text-[#b45309]" />
                                    Anshik (Chhoti / Mild) Manglik
                                </div>
                                <p className="mt-2 text-xs leading-relaxed text-[#6d283d]">
                                    Occurs when Mars is in the <strong className="text-[#260917]">1st, 2nd, or 4th house</strong>. The effects are mild and primarily manifest as strong opinions or short temper during youth. In most horoscopes, Anshik Manglik Dosha naturally softens after age 28 as emotional maturity develops.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-5">
                                <div className="flex items-center gap-2 text-sm font-semibold text-[#9f1239]">
                                    <ShieldAlert size={18} strokeWidth={1.5} className="text-[#dc2626]" />
                                    Purna (Badi / Strong) Manglik
                                </div>
                                <p className="mt-2 text-xs leading-relaxed text-[#6d283d]">
                                    Occurs when Mars resides in the <strong className="text-[#260917]">7th or 8th house</strong> without beneficial aspects. This placement creates high relationship intensity. Traditional astrologers recommend marrying another Manglik or observing simple Vedic remedies to balance the energies.
                                </p>
                            </div>
                        </div>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 3: Cancellation Rules */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2.5">
                            <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-600" strokeWidth={1.5} />
                            <h2 className="font-serif-display text-2xl font-semibold text-[#260917]">
                                Manglik Dosha Cancellation Rules (Apavada / Nivaran Factors)
                            </h2>
                        </div>
                        <p className="text-base leading-relaxed">
                            Nearly <strong className="tabular-nums font-semibold text-[#260917]">70% of apparent Manglik charts have active cancellation factors</strong> in classical astrology. Even if Mars is in a sensitive house, the dosha is neutralized under these authentic conditions:
                        </p>

                        <div className="space-y-3 rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                            <div className="flex items-start gap-3 text-sm">
                                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" strokeWidth={1.5} />
                                <div>
                                    <strong className="text-[#260917]">1. Mutual Manglik Marriage:</strong> If both partners are Manglik, the two Martian energies neutralize each other completely, creating harmony and balance.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-sm">
                                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" strokeWidth={1.5} />
                                <div>
                                    <strong className="text-[#260917]">2. Mars in Own or Exalted Sign:</strong> If Mars is in Aries (Mesha), Scorpio (Vrishchika), or Capricorn (Makara), its dignity is strong and honorable, negating harmful effects.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-sm">
                                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" strokeWidth={1.5} />
                                <div>
                                    <strong className="text-[#260917]">3. Jupiter&apos;s Beneficent Aspect:</strong> A strong Guru (Jupiter) or Shukra (Venus) aspecting Mars or the 7th house protects matrimonial bliss.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-sm">
                                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" strokeWidth={1.5} />
                                <div>
                                    <strong className="text-[#260917]">4. High Guna Milan Score:</strong> If your{" "}
                                    <Link href="/kundali-matching" className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]">
                                        Kundali Matching score
                                    </Link>{" "}
                                    exceeds 24 Gunas with sound Nadi compatibility, minor Kuja Dosha is superseded.
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 4: Authentic Vedic Remedies */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2.5">
                            <Sparkles className="h-6 w-6 shrink-0 text-[#be185d]" strokeWidth={1.5} />
                            <h2 className="font-serif-display text-2xl font-semibold text-[#260917]">
                                Simple Vedic Remedies for Manglik Dosha
                            </h2>
                        </div>
                        <p className="text-base leading-relaxed">
                            If your chart shows active Kuja Dosha without cancellation, Vedic astrology offers peaceful spiritual and practical remedies:
                        </p>

                        <div className="mt-3 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="text-sm font-semibold text-[#260917]">Chanting &amp; Meditation</h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                                    Chant the <em>Hanuman Chalisa</em> or <em>Mangal Beej Mantra</em> (Om Kraam Kreem Kroum Sah Bhaumaya Namah) 108 times on Tuesdays to channel courage and pacify anger.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="text-sm font-semibold text-[#260917]">Tuesday Charity (Daan)</h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                                    Donating red lentils (masoor dal), jaggery, or red clothing to the underprivileged on Tuesdays helps balance Martian planetary energy.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="text-sm font-semibold text-[#260917]">Kumbh Vivah (Ritual Remedy)</h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                                    In traditional families, a symbolic preliminary ceremony with a banana tree or silver Vishnu idol is conducted before the wedding to absorb harsh celestial aspects.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                                <h3 className="text-sm font-semibold text-[#260917]">Mindful Communication</h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                                    The greatest remedy for Mars is patience. Taking 5 deep breaths during arguments and practicing empathetic listening naturally cures relationship friction.
                                </p>
                            </div>
                        </div>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 5: FAQ */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2.5">
                            <HelpCircle className="h-6 w-6 shrink-0 text-[#be185d]" strokeWidth={1.5} />
                            <h2 className="font-serif-display text-2xl font-semibold text-[#260917]">
                                Frequently Asked Questions (FAQ)
                            </h2>
                        </div>
                        <div className="divide-y divide-[#ffe4e6] rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                            <div className="py-4 first:pt-0 last:pb-0">
                                <h3 className="text-base font-semibold text-[#260917]">
                                    Can a Manglik person marry a Non-Manglik person?
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-[#6d283d]">
                                    Yes, absolutely. Classical Vedic astrology specifies multiple cancellation conditions (Apavada). When Mars is placed in its own sign (Aries/Scorpio) or exalted sign (Capricorn), or when the overall Guna Milan score exceeds 24 points with healthy Bhakoot and Nadi matching, marriage between a Manglik and Non-Manglik can thrive happily.
                                </p>
                            </div>

                            <div className="py-4 first:pt-0 last:pb-0">
                                <h3 className="text-base font-semibold text-[#260917]">
                                    Does Manglik Dosha really expire after age 28?
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-[#6d283d]">
                                    Classical treatises note that the impulsive Martian energy matures over time. For Anshik (mild) Manglik placements in the 1st, 2nd, or 4th houses, the intense psychological friction softens considerably after the native turns 28 years of age.
                                </p>
                            </div>

                            <div className="py-4 first:pt-0 last:pb-0">
                                <h3 className="text-base font-semibold text-[#260917]">
                                    Which houses in a Kundali cause Manglik Dosha?
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-[#6d283d]">
                                    In Vedic astrology, Manglik Dosha occurs when planet Mars (Mangal) resides in the 1st, 4th, 7th, 8th, or 12th house from the Ascendant (Lagna) or Moon sign. South Indian tradition also considers the 2nd house of family speech and wealth.
                                </p>
                            </div>

                            <div className="py-4 first:pt-0 last:pb-0">
                                <h3 className="text-base font-semibold text-[#260917]">
                                    What cancels Manglik Dosha automatically in marriage horoscope?
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-[#6d283d]">
                                    Manglik Dosha is naturally cancelled if: 1) Both partners are Manglik (mutual Mars cancellation); 2) Mars is in Aries, Scorpio, Capricorn, or Leo; 3) A strong Jupiter or Venus aspects the 7th house; or 4) Mars is conjunct the Moon in Kendra houses (Chandra-Mangala yoga).
                                </p>
                            </div>

                            <div className="py-4 first:pt-0 last:pb-0">
                                <h3 className="text-base font-semibold text-[#260917]">
                                    How accurate is this online Manglik Dosha calculator?
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-[#6d283d]">
                                    This calculator calculates the mean sidereal longitude of planet Mars and evaluates house positions relative to your solar-lunar ascendant. It provides a reliable preliminary assessment. For critical marriage determinations, cross-verify with full Ashtakoota Kundali Milan.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* CTA Banner */}
                    <div className="velvet-surface rounded-2xl border border-rose-200/15 p-8 text-center text-white">
                        <h2 className="font-serif-display text-2xl font-semibold sm:text-3xl">
                            Ready to Check Total Marriage Compatibility?
                        </h2>
                        <p className="mx-auto mt-2 max-w-xl text-sm text-rose-100/85 sm:text-base">
                            Match 36 Gunas across Varna, Vasya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi with our free online Kundali Milan tool.
                        </p>
                        <div className="mt-6 flex flex-wrap justify-center gap-4">
                            <Link
                                href="/kundali-matching"
                                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#ffe4e6]"
                            >
                                <Heart size={16} strokeWidth={1.5} className="text-[#be185d]" />
                                <span>Try Kundali Matching (36 Gunas)</span>
                                <ArrowRight size={16} strokeWidth={1.5} />
                            </Link>
                            <Link
                                href="/gun-milan"
                                className="inline-flex items-center gap-2 rounded-xl border border-rose-200/25 bg-[#340e21] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#4c1630]"
                            >
                                <span>Check Gun Milan by Name</span>
                            </Link>
                        </div>
                    </div>
                </article>
            </div>

            <RelatedToolsSection title="Explore More Astrological & Compatibility Tools" />
        </main>
    );
}
