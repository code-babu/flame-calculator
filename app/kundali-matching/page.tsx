import type { Metadata } from "next";
import { Sparkles, ShieldCheck, Compass, BookOpen, AlertCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { KundaliClient } from "./KundaliClient";

const pageTitle = "Kundali Matching by Name & Date of Birth [Free Online Kundli Milan]";
const pageDescription =
    "Check free Kundali Matching by name and date of birth online. Calculate 36 Guna Ashtakoota compatibility score, Nadi dosha, and marriage horoscope instantly.";
const pageUrl = "https://www.flamecalculator.in/kundali-matching";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "kundali matching by name and date of birth",
        "kundali matching by name",
        "kundli matching by name",
        "kundli milan by name",
        "kundali milan by name",
        "janam kundali matching by name",
        "kundali matching by name free",
        "kundli matching online free",
        "ashtakoota milan 36 gunas",
        "nadi dosha check",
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
            name: "Kundali Matching",
            item: pageUrl,
        },
    ],
};

const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Kundali Matching by Name and Date of Birth Online",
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
        "Instant Ashtakoota 36 Gunas calculation by name and date of birth",
        "Vedic Swar Shastra and Avakahada Chakra initial letter phonetic mapping",
        "Automatic Nadi Dosha, Bhakoot Dosha, and Gana Dosha identification",
        "Detailed 8 Guna breakdown table (Varna, Vasya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, Nadi)",
        "One-click WhatsApp marriage compatibility verdict sharing",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Astrological Research Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "Can Kundali be matched accurately only by name?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. In traditional Vedic astrology (Jyotish), when the exact birth time or horoscope chart is unavailable, matchmaking is performed using Naam Rashi (Name Zodiac) via Swar Shastra and the Avakahada Chakra. The initial phonetic sound of a person's name corresponds to their birth Nakshatra Charan, allowing an authentic Ashtakoota 36 Guna evaluation.",
            },
        },
        {
            "@type": "Question",
            name: "How many Gunas must match for a successful marriage?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Vedic Kundali Milan, 18 out of 36 Gunas is the minimum threshold required for marital approval. A score between 18 and 24 is considered average (Madhyam), 25 to 32 is highly favorable (Uttam), and 33 to 36 represents an extraordinary celestial union.",
            },
        },
        {
            "@type": "Question",
            name: "What happens if Nadi Dosha is present in Kundali matching?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Nadi Koota carries 8 points—the single highest weight in Ashtakoota matching. When both partners share the same Nadi (Aadi, Madhya, or Antya), it indicates Nadi Dosha, which traditionally signifies potential health or progeny challenges. However, Vedic texts specify cancellations (Nadi Dosha Nivaran) when partners have different Nakshatras or different Moon signs.",
            },
        },
        {
            "@type": "Question",
            name: "What is the difference between FLAMES calculator and Kundali matching?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The FLAMES calculator is a nostalgic 90s social recreational game based on letter cancellation to predict relationship dynamics (Friends, Love, Affection, Marriage, Enemy, Sibling). Kundali matching is a millennia-old Vedic astrological methodology based on lunar constellations (Nakshatras), planetary friendships, and psychological compatibility.",
            },
        },
        {
            "@type": "Question",
            name: "Is this online Kundali matching tool completely free?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, our online Kundali matching calculator is 100% free with no registration, subscription, or birth chart unlock fees required. It delivers immediate 36 Guna Ashtakoota calculations directly in your browser.",
            },
        },
    ],
};

export default function KundaliMatchingPage() {
    return (
        <div className="min-h-screen bg-[#fff5f6] text-[#260917]">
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
                breadcrumbs={[{ label: "Kundali Matching" }]}
                eyebrow="Vedic Horoscope Matchmaking"
                title="Kundali Matching by Name and Date of Birth Online"
                description="Check authentic Kundali matching by name and date of birth using the Vedic 36 Guna Ashtakoota system. Calculate marriage compatibility, inspect Nadi and Bhakoot doshas, and discover marital harmony instantly."
                maxWidth="4xl"
            />

            <main className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
                {/* Interactive Tool Component */}
                <KundaliClient />

                {/* Responsive Display Ad Unit */}
                <AdSenseDisplay eager variant="top" className="my-4" />

                {/* Comprehensive SEO Content Section */}
                <article className="space-y-10 rounded-2xl border border-[#fecdd3] bg-white p-6 leading-relaxed text-[#6d283d] shadow-xs sm:p-10">
                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display flex items-center gap-2 text-xl font-semibold text-[#260917] sm:text-2xl">
                            <Compass className="shrink-0 text-[#be185d]" size={20} strokeWidth={1.5} />
                            <span>Free Online Kundali Milan for Marriage Compatibility</span>
                        </h2>
                        <p>
                            In Vedic astrology, marriage unites two souls across lifetimes.{" "}
                            <strong className="font-semibold text-[#260917]">Kundali Matching</strong> (or Kundli Milan) compares the birth charts of prospective partners. It helps check emotional, mental, and spiritual compatibility.
                        </p>
                        <p>
                            The foundation of Vedic matchmaking is{" "}
                            <strong className="font-semibold text-[#260917]">Ashtakoota 36 Guna Milan</strong>. Our free calculator lets you check compatibility using either names alone or dates of birth for deeper planetary accuracy.
                        </p>
                    </section>

                    {/* Section 2: 36 Guna Table */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display flex items-center gap-2 text-xl font-semibold text-[#260917] sm:text-2xl">
                            <Sparkles className="shrink-0 text-[#b45309]" size={20} strokeWidth={1.5} />
                            <span>Understanding the 36 Guna Ashtakoota Scoring System</span>
                        </h2>
                        <p>
                            The term <em>Ashta-Koota</em> literally translates to &quot;eight categories&quot;. Each Koota governs a specific dimension
                            of human life, psychological temperament, and marital health. Together, they carry a cumulative weight of 36 points:
                        </p>

                        <div className="mt-4 overflow-x-auto rounded-2xl border border-[#fecdd3]">
                            <table className="w-full border-collapse text-left text-xs sm:text-sm">
                                <thead className="bg-[#fff1f2] font-semibold text-[#260917]">
                                    <tr className="border-b border-[#fecdd3]">
                                        <th className="px-4 py-3">Koota</th>
                                        <th className="px-3 py-3">Max Gunas</th>
                                        <th className="px-4 py-3">Governing Life Dimension</th>
                                        <th className="px-4 py-3">Astrological Core</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#ffe4e6]">
                                    <tr className="hover:bg-[#fff5f6]">
                                        <td className="px-4 py-2.5 font-semibold text-[#260917]">1. Varna (वर्ण)</td>
                                        <td className="tabular-nums px-3 py-2.5 font-semibold text-[#be185d]">1 Point</td>
                                        <td className="px-4 py-2.5">Spiritual Compatibility &amp; Ego Alignment</td>
                                        <td className="px-4 py-2.5 text-[#883d52]">Brahmin, Kshatriya, Vaishya, Shudra</td>
                                    </tr>
                                    <tr className="hover:bg-[#fff5f6]">
                                        <td className="px-4 py-2.5 font-semibold text-[#260917]">2. Vasya (वश्य)</td>
                                        <td className="tabular-nums px-3 py-2.5 font-semibold text-[#be185d]">2 Points</td>
                                        <td className="px-4 py-2.5">Mutual Attraction, Power Dynamics &amp; Dominance</td>
                                        <td className="px-4 py-2.5 text-[#883d52]">Sign nature (Quadruped, Human, Water)</td>
                                    </tr>
                                    <tr className="hover:bg-[#fff5f6]">
                                        <td className="px-4 py-2.5 font-semibold text-[#260917]">3. Tara (तारा)</td>
                                        <td className="tabular-nums px-3 py-2.5 font-semibold text-[#be185d]">3 Points</td>
                                        <td className="px-4 py-2.5">Destiny, Karmic Fate, Health &amp; Well-Being</td>
                                        <td className="px-4 py-2.5 text-[#883d52]">Birth star distance mod 9</td>
                                    </tr>
                                    <tr className="hover:bg-[#fff5f6]">
                                        <td className="px-4 py-2.5 font-semibold text-[#260917]">4. Yoni (योनि)</td>
                                        <td className="tabular-nums px-3 py-2.5 font-semibold text-[#be185d]">4 Points</td>
                                        <td className="px-4 py-2.5">Physical Chemistry &amp; Sexual Compatibility</td>
                                        <td className="px-4 py-2.5 text-[#883d52]">14 Animal archetypes &amp; biological affinity</td>
                                    </tr>
                                    <tr className="hover:bg-[#fff5f6]">
                                        <td className="px-4 py-2.5 font-semibold text-[#260917]">5. Graha Maitri (ग्रह मैत्री)</td>
                                        <td className="tabular-nums px-3 py-2.5 font-semibold text-[#be185d]">5 Points</td>
                                        <td className="px-4 py-2.5">Mental Outlook, Friendship &amp; Worldview</td>
                                        <td className="px-4 py-2.5 text-[#883d52]">Planetary friendships of Moon lords</td>
                                    </tr>
                                    <tr className="hover:bg-[#fff5f6]">
                                        <td className="px-4 py-2.5 font-semibold text-[#260917]">6. Gana (गण)</td>
                                        <td className="tabular-nums px-3 py-2.5 font-semibold text-[#be185d]">6 Points</td>
                                        <td className="px-4 py-2.5">Temperament &amp; Behavioral Chemistry</td>
                                        <td className="px-4 py-2.5 text-[#883d52]">Deva (Divine), Manushya, Rakshasa</td>
                                    </tr>
                                    <tr className="hover:bg-[#fff5f6]">
                                        <td className="px-4 py-2.5 font-semibold text-[#260917]">7. Bhakoot (भकूट)</td>
                                        <td className="tabular-nums px-3 py-2.5 font-semibold text-[#be185d]">7 Points</td>
                                        <td className="px-4 py-2.5">Emotional Closeness, Prosperity &amp; Family Welfare</td>
                                        <td className="px-4 py-2.5 text-[#883d52]">Relative Moon sign distance</td>
                                    </tr>
                                    <tr className="bg-[#fff1f2]/60 hover:bg-[#fff1f2]">
                                        <td className="px-4 py-2.5 font-semibold text-[#9f1239]">8. Nadi (नाड़ी)</td>
                                        <td className="tabular-nums px-3 py-2.5 font-semibold text-[#be185d]">8 Points</td>
                                        <td className="px-4 py-2.5 font-medium text-[#9f1239]">Genetic Compatibility, Progeny &amp; Nervous Energy</td>
                                        <td className="px-4 py-2.5 text-[#883d52]">Aadi (Vata), Madhya (Pitta), Antya (Kapha)</td>
                                    </tr>
                                    <tr className="bg-[#fff1f2] font-semibold text-[#260917]">
                                        <td className="px-4 py-3">Total Gunas</td>
                                        <td className="tabular-nums px-3 py-3 text-[#be185d]">36 Gunas</td>
                                        <td className="px-4 py-3" colSpan={2}>100% Comprehensive Vedic Ashtakoota Coverage</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 3: Scoring Thresholds */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display flex items-center gap-2 text-xl font-semibold text-[#260917] sm:text-2xl">
                            <ShieldCheck className="shrink-0 text-emerald-600" size={20} strokeWidth={1.5} />
                            <span>Score Interpretations: How Many Gunas Match for Marriage?</span>
                        </h2>
                        <p>
                            Classical astrological treatises, including <em>Brihat Parashara Hora Shastra</em> and <em>Muhurta Chintamani</em>,
                            provide specific benchmarks for evaluating marriage matchmaking scores:
                        </p>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                                <div className="tabular-nums mb-1 text-sm font-semibold text-emerald-900">
                                    28 to 36 Gunas — Uttam (Exceptional Match)
                                </div>
                                <p className="text-xs leading-relaxed text-[#6d283d]">
                                    Considered a harmonious union. Mental, emotional, intellectual, and physical energies align naturally.
                                    Couples enjoy long-lasting mutual respect, financial growth, and peace.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-4">
                                <div className="tabular-nums mb-1 text-sm font-semibold text-[#1e3a8a]">
                                    21 to 27 Gunas — Madhyam (Very Good Match)
                                </div>
                                <p className="text-xs leading-relaxed text-[#6d283d]">
                                    Highly favorable marriage compatibility. The foundation for enduring companionship is strong, and minor
                                    temperamental differences are balanced naturally.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-4">
                                <div className="tabular-nums mb-1 text-sm font-semibold text-[#92400e]">
                                    18 to 20 Gunas — Sadharan (Average Match)
                                </div>
                                <p className="text-xs leading-relaxed text-[#6d283d]">
                                    Passes the minimum traditional Vedic threshold for marriage approval. Astrological remedies and conscious
                                    communication ensure a stable relationship.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-4">
                                <div className="tabular-nums mb-1 text-sm font-semibold text-[#9f1239]">
                                    Below 18 Gunas — Varjya (Not Recommended)
                                </div>
                                <p className="text-xs leading-relaxed text-[#6d283d]">
                                    Falls below the threshold. Potential friction in temperament or major doshas (such as Nadi or Bhakoot Dosha)
                                    may cause strain unless mitigated by favorable Navamsa (D9) positions.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 4: Matching by Name Only */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display flex items-center gap-2 text-xl font-semibold text-[#260917] sm:text-2xl">
                            <BookOpen className="shrink-0 text-[#6d28d9]" size={20} strokeWidth={1.5} />
                            <span>How to Match Kundali by Name Only (Naam Rashi &amp; Swar Shastra)</span>
                        </h2>
                        <p>
                            A very common question among modern couples is: <em>&quot;Can I match Kundali if I do not know my exact birth time or date of birth?&quot;</em>
                        </p>
                        <p>
                            In authentic Vedic traditions, the answer is <strong className="font-semibold text-[#260917]">yes</strong>. When birth charts are not preserved, astrologers rely on{" "}
                            <strong className="font-semibold text-[#260917]">Naam Rashi (Name Zodiac)</strong> through the classical <em>Avakahada Chakra</em>. Under this system, the 27 Nakshatras
                            are divided into 108 quarters (Padas), each assigned a unique Sanskrit phonetic syllable (such as <em>Chu, Che, Cho, La</em> for Ashwini,
                            or <em>A, Ee, U, E</em> for Krittika).
                        </p>
                        <p>
                            Because Indian naming ceremonies (<em>Namakarana</em>) historically assigned baby names strictly according to the rising Moon Nakshatra
                            pada at birth, a person&apos;s given name carries the identical vibrational frequency as their planetary Moon placement.
                            Our tool maps first-letter phonetics to compute authentic Guna scores even without birth timestamps.
                        </p>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 5: Critical Doshas */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display flex items-center gap-2 text-xl font-semibold text-[#260917] sm:text-2xl">
                            <AlertCircle className="shrink-0 text-[#be185d]" size={20} strokeWidth={1.5} />
                            <span>Critical Kundli Doshas and Vedic Remedies</span>
                        </h2>
                        <div className="space-y-4">
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 text-base font-semibold text-[#260917]">
                                    1. Nadi Dosha (नाड़ी दोष)
                                </h3>
                                <p className="text-sm leading-relaxed text-[#6d283d]">
                                    Nadi represents the physiological and Ayurvedic dosha temperament (Vata, Pitta, Kapha). When both partners share the same
                                    Nadi, 0 out of 8 points are awarded. In ancient texts, this indicated genetic vulnerability for future progeny.{" "}
                                    <strong className="font-semibold text-[#260917]">Remedies:</strong> Reciting the Maha Mrityunjaya mantra, performing Nadi Dosha Nivaran puja, and gifting sesame/brass
                                    to needy persons helps appease this affliction.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 text-base font-semibold text-[#260917]">
                                    2. Bhakoot Dosha (भकूट दोष)
                                </h3>
                                <p className="text-sm leading-relaxed text-[#6d283d]">
                                    Bhakoot carries 7 points and measures the angular distance between the two Moon signs. If the Moon signs stand in
                                    a 2/12 (Dwirdwadash) or 6/8 (Shadashtak) relationship, 0 points are assigned. This suggests emotional misalignments
                                    or financial fluctuations.{" "}
                                    <strong className="font-semibold text-[#260917]">Remedies:</strong> Lord Shiva worship on Mondays and joint charity neutralize Bhakoot influences.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 6: FAQ */}
                    <section className="space-y-4 border-t border-[#ffe4e6] pt-6">
                        <h2 className="font-serif-display text-xl font-semibold text-[#260917] sm:text-2xl">
                            Frequently Asked Questions (FAQ)
                        </h2>

                        <div className="space-y-4 text-sm">
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 font-semibold text-[#260917]">
                                    Can Kundali be matched accurately only by name?
                                </h3>
                                <p className="text-[#6d283d]">
                                    Yes. When birth time or horoscope charts are unavailable, Vedic astrology employs Naam Rashi (Name Zodiac)
                                    derived from Swar Shastra phonetics. It allows an authentic Ashtakoota 36 Guna calculation based on the
                                    sound vibrations of each partner&apos;s name.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 font-semibold text-[#260917]">
                                    How many Gunas must match for a successful marriage?
                                </h3>
                                <p className="text-[#6d283d]">
                                    Vedic astrology requires a minimum of 18 out of 36 Gunas. A score of 18 to 24 is acceptable, 25 to 32 is
                                    highly auspicious, and 33 or higher is an exceptional celestial union.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 font-semibold text-[#260917]">
                                    What happens if Nadi Dosha is present in Kundali matching?
                                </h3>
                                <p className="text-[#6d283d]">
                                    Nadi Koota carries 8 points. Having the same Nadi leads to Nadi Dosha. However, classical texts state that if both partners
                                    have the same Nakshatra but different Rashis, or different Nakshatras within the same Rashi, the dosha is neutralized.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 font-semibold text-[#260917]">
                                    What is the difference between FLAMES calculator and Kundali matching?
                                </h3>
                                <p className="text-[#6d283d]">
                                    FLAMES is a nostalgic 90s social school game based on recreational letter cancellation. Kundali matching is an authentic
                                    astrological framework based on lunar constellations (Nakshatras), planetary lords, and marital harmony principles.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 font-semibold text-[#260917]">
                                    Is this online Kundali matching tool completely free?
                                </h3>
                                <p className="text-[#6d283d]">
                                    Yes, our tool is 100% free with no hidden fees, subscriptions, or login walls. You receive an instant 36 Guna score
                                    and dosha analysis in real time.
                                </p>
                            </div>
                        </div>
                    </section>
                </article>
            </main>

            <RelatedToolsSection
                title="Explore Related Vedic & Love Compatibility Calculators"
                description="Deepen your relationship analysis with our complete suite of Vedic horoscope tools and love compatibility games."
                items={[
                    {
                        title: "Gun Milan 36 Gunas Horoscope Matching",
                        description: "Explore the comprehensive Ashtakoota 36 Guna matching system for marriage compatibility and scoring thresholds.",
                        href: "/gun-milan",
                    },
                    {
                        title: "D9 Navamsa Chart & Spouse Prediction",
                        description: "Calculate your 9th harmonic divisional Kundali to predict spouse appearance, nature, and marital destiny.",
                        href: "/d9-navamsa-chart-calculator",
                    },
                    {
                        title: "Name Matching for Marriage Compatibility",
                        description: "Learn how phonetic name matching and sound vibrations influence relationship harmony and mutual attraction.",
                        href: "/name-matching-for-marriage",
                    },
                    {
                        title: "FLAMES Percentage Calculator Meter",
                        description: "Calculate your numerical love percentage (0% to 100%) alongside classic FLAMES letters with our animated radial meter.",
                        href: "/flames-percentage-calculator",
                    },
                ]}
            />
        </div>
    );
}
