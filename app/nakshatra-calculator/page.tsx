import type { Metadata } from "next";
import Link from "next/link";
import { 
    Sparkles, 
    Moon, 
    Compass, 
    BookOpen, 
    CheckCircle2, 
    HelpCircle, 
    ShieldCheck, 
    Heart, 
    ArrowRight 
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { NakshatraClient } from "./NakshatraClient";

const pageTitle = "Nakshatra Calculator by Date of Birth & Time [Birth Star Finder]";
const pageDescription =
    "Find your Janma Nakshatra (birth star), Rashi, Pada, and ruling planet online. Free Vedic Nakshatra calculator by date of birth, time, and name.";
const pageUrl = "https://www.flamecalculator.in/nakshatra-calculator";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "nakshatra calculator by date of birth",
        "nakshatra calculator",
        "nakshatra by date of birth",
        "janma nakshatra calculator",
        "birth nakshatra calculator",
        "nakshatra matching",
        "nakshatra calculator by date of birth and time",
        "janma nakshatra by date of birth",
        "nakshatra compatibility calculator",
        "find nakshatra by date of birth",
        "birth star calculator",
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
            name: "Nakshatra Calculator",
            item: pageUrl,
        },
    ],
};

const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Janma Nakshatra Calculator & Birth Star Finder",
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
        "Instant Janma Nakshatra calculation by date of birth and time",
        "Accurate Moon sign (Rashi), Pada (quarter 1 to 4), and ruling planetary lord",
        "Complete 27 Nakshatras astrological traits, deity, and lucky gemstone database",
        "Phonetic name syllable fallback via traditional Avakahada Chakra",
        "One-click WhatsApp sharing and marriage compatibility recommendations",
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
            name: "Can I find my Nakshatra without exact birth time?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. While exact birth time gives precise Pada (quarter) accuracy, the Moon remains in a single Nakshatra for approximately 24 hours. If your birth time is unknown, our calculator evaluates noon local time or falls back to your Naam Nakshatra based on your first name's initial sound.",
            },
        },
        {
            "@type": "Question",
            name: "What is the difference between Rashi and Nakshatra?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Rashi (Moon Sign) divides the 360-degree zodiac into 12 equal signs of 30 degrees each (Aries to Pisces). Nakshatras (lunar mansions) divide the zodiac into 27 smaller, more refined constellations of 13 degrees 20 minutes each. Nakshatras provide far deeper psychological and karmic precision than Sun or Moon signs alone.",
            },
        },
        {
            "@type": "Question",
            name: "Which is the most auspicious Nakshatra in Vedic astrology?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Pushya Nakshatra (ruled by Saturn and deity Brihaspati) is considered the most auspicious of all 27 lunar mansions for starting new ventures, spiritual initiations, and financial investments. Rohini, Shravana, and Uttara Bhadrapada are also considered supremely gentle and blessed stars.",
            },
        },
        {
            "@type": "Question",
            name: "How does Nakshatra affect marriage compatibility?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "In Vedic Kundali Milan, 5 out of the 8 Ashtakoota categories (Tara, Yoni, Gana, Bhakoot, and Nadi) are calculated directly from the birth Nakshatras of the bride and groom. Your birth star determines sexual compatibility, emotional empathy, and genetic harmony.",
            },
        },
        {
            "@type": "Question",
            name: "Is this Nakshatra calculator free to use?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, our Vedic Janma Nakshatra calculator is 100% free with no registration or payment required. You receive immediate astrological insights directly in your browser.",
            },
        },
    ],
};

const NAKSHATRA_TABLE = [
    { no: 1, name: "Ashwini (अश्विनी)", lord: "Ketu", rashi: "Aries", deity: "Ashwini Kumaras", symbol: "Horse Head" },
    { no: 2, name: "Bharani (भरणी)", lord: "Venus", rashi: "Aries", deity: "Yama", symbol: "Yoni" },
    { no: 3, name: "Krittika (कृत्तिका)", lord: "Sun", rashi: "Aries / Taurus", deity: "Agni", symbol: "Razor / Flame" },
    { no: 4, name: "Rohini (रोहिणी)", lord: "Moon", rashi: "Taurus", deity: "Brahma", symbol: "Cart / Chariot" },
    { no: 5, name: "Mrigashira (मृगशिरा)", lord: "Mars", rashi: "Taurus / Gemini", deity: "Soma", symbol: "Deer Head" },
    { no: 6, name: "Ardra (आर्द्रा)", lord: "Rahu", rashi: "Gemini", deity: "Rudra", symbol: "Teardrop" },
    { no: 7, name: "Punarvasu (पुनर्वसु)", lord: "Jupiter", rashi: "Gemini / Cancer", deity: "Aditi", symbol: "Bow & Quiver" },
    { no: 8, name: "Pushya (पुष्य)", lord: "Saturn", rashi: "Cancer", deity: "Brihaspati", symbol: "Cow Udder / Lotus" },
    { no: 9, name: "Ashlesha (आश्लेषा)", lord: "Mercury", rashi: "Cancer", deity: "Nagas", symbol: "Coiled Serpent" },
    { no: 10, name: "Magha (मघा)", lord: "Ketu", rashi: "Leo", deity: "Pitris", symbol: "Royal Throne" },
    { no: 11, name: "Purva Phalguni (पूर्वा फाल्गुनी)", lord: "Venus", rashi: "Leo", deity: "Bhaga", symbol: "Front of Bed" },
    { no: 12, name: "Uttara Phalguni (उत्तरा फाल्गुनी)", lord: "Sun", rashi: "Leo / Virgo", deity: "Aryaman", symbol: "Back of Bed" },
    { no: 13, name: "Hasta (हस्त)", lord: "Moon", rashi: "Virgo", deity: "Savitr", symbol: "Open Hand" },
    { no: 14, name: "Chitra (चित्रा)", lord: "Mars", rashi: "Virgo / Libra", deity: "Vishwakarma", symbol: "Bright Jewel" },
    { no: 15, name: "Swati (स्वाती)", lord: "Rahu", rashi: "Libra", deity: "Vayu", symbol: "Young Plant Shoot" },
    { no: 16, name: "Vishakha (विशाखा)", lord: "Jupiter", rashi: "Libra / Scorpio", deity: "Indragni", symbol: "Triumphal Arch" },
    { no: 17, name: "Anuradha (अनुराधा)", lord: "Saturn", rashi: "Scorpio", deity: "Mitra", symbol: "Lotus / Archway" },
    { no: 18, name: "Jyeshtha (ज्येष्ठा)", lord: "Mercury", rashi: "Scorpio", deity: "Indra", symbol: "Round Amulet" },
    { no: 19, name: "Mula (मूल)", lord: "Ketu", rashi: "Sagittarius", deity: "Nirriti", symbol: "Tied Bunch of Roots" },
    { no: 20, name: "Purva Ashadha (पूर्वाषाढ़ा)", lord: "Venus", rashi: "Sagittarius", deity: "Apas", symbol: "Winnowing Fan" },
    { no: 21, name: "Uttara Ashadha (उत्तराषाढ़ा)", lord: "Sun", rashi: "Sagittarius / Capricorn", deity: "Vishwa Devas", symbol: "Elephant Tusk" },
    { no: 22, name: "Shravana (श्रवण)", lord: "Moon", rashi: "Capricorn", deity: "Vishnu", symbol: "Ear / Three Steps" },
    { no: 23, name: "Dhanishta (धनिष्ठा)", lord: "Mars", rashi: "Capricorn / Aquarius", deity: "Ashta Vasus", symbol: "Drum (Damru)" },
    { no: 24, name: "Shatabhisha (शतभिषा)", lord: "Rahu", rashi: "Aquarius", deity: "Varuna", symbol: "Empty Circle" },
    { no: 25, name: "Purva Bhadrapada (पूर्वा भाद्रपद)", lord: "Jupiter", rashi: "Aquarius / Pisces", deity: "Aja Ekapada", symbol: "Two Swords" },
    { no: 26, name: "Uttara Bhadrapada (उत्तरा भाद्रपद)", lord: "Saturn", rashi: "Pisces", deity: "Ahirbudhnya", symbol: "Snake in Water" },
    { no: 27, name: "Revati (रेवती)", lord: "Mercury", rashi: "Pisces", deity: "Pushan", symbol: "Fish Pair" },
];

export default function NakshatraCalculatorPage() {
    return (
        <>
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

            <main className="min-h-screen bg-slate-50/50 py-10 px-4 sm:px-6">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs
                        items={[
                            { label: "Home", href: "/" },
                            { label: "Nakshatra Calculator", href: "/nakshatra-calculator" },
                        ]}
                    />

                    {/* Hero Header */}
                    <div className="mt-6 mb-8 text-center space-y-3">
                        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
                            <Moon size={14} /> Vedic Birth Star Finder
                        </div>

                        <h1 className="font-poppins text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                            Nakshatra Calculator: Find Your Janma Nakshatra by Date of Birth
                        </h1>

                        <p className="mx-auto max-w-2xl font-inter text-sm sm:text-base text-slate-600 leading-relaxed">
                            Discover your authentic <strong>Janma Nakshatra (birth star)</strong>, Moon Sign (Rashi), 
                            Pada (quarter), ruling deity, lucky gemstone, and innate personality traits using traditional 
                            Vedic astronomical calculations.
                        </p>
                    </div>

                    {/* Interactive Tool Component */}
                    <NakshatraClient />

                    {/* Responsive Display Ad Unit */}
                    <AdSenseDisplay className="my-10" />

                    {/* Comprehensive SEO Content Section */}
                    <article className="mt-14 space-y-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm font-inter text-slate-700 leading-relaxed">
                        {/* Section 1 */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Compass className="text-indigo-600" size={22} /> What is a Janma Nakshatra in Vedic Astrology?
                            </h2>
                            <p>
                                In Vedic astrology (Jyotish), the sky is viewed through the lunar journey. While the Sun takes approximately 30 days 
                                to traverse a single zodiac sign, the <strong>Moon (Chandra)</strong> completes its orbit around the Earth every 
                                27.3 days, residing in a different stellar constellation—known as a <strong>Nakshatra</strong>—each day.
                            </p>
                            <p>
                                Your <strong>Janma Nakshatra</strong> (Birth Star) is the specific lunar constellation the Moon was occupying 
                                at the precise moment you took your first breath. In Vedic philosophy, your Nakshatra reveals your subconscious mind, 
                                karmic blueprint, instinctual reactions, and primary life lessons far more accurately than your general Sun sign.
                            </p>
                        </section>

                        {/* Section 2: Complete 27 Nakshatras Table */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Sparkles className="text-amber-500" size={22} /> Complete List of 27 Nakshatras and Their Ruling Lords
                            </h2>
                            <p>
                                The 360-degree celestial zodiac is divided into 27 equal segments of <strong>13° 20&apos; (13 degrees and 20 minutes)</strong> each. 
                                Below is the authoritative roster of all 27 Nakshatras, their planetary rulers, corresponding Rashis, and sacred symbols:
                            </p>

                            <div className="overflow-x-auto rounded-2xl border border-slate-200 mt-4">
                                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                                    <thead className="bg-slate-100 text-slate-900 font-semibold">
                                        <tr className="border-b border-slate-200">
                                            <th className="py-2.5 px-3">#</th>
                                            <th className="py-2.5 px-3">Nakshatra Name</th>
                                            <th className="py-2.5 px-3">Ruling Lord</th>
                                            <th className="py-2.5 px-3">Zodiac (Rashi)</th>
                                            <th className="py-2.5 px-3">Symbol</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {NAKSHATRA_TABLE.map((n) => (
                                            <tr key={n.no} className="hover:bg-slate-50 transition-colors">
                                                <td className="py-2 px-3 font-semibold text-slate-400">{n.no}</td>
                                                <td className="py-2 px-3 font-bold text-slate-900">{n.name}</td>
                                                <td className="py-2 px-3 text-indigo-600 font-medium">{n.lord}</td>
                                                <td className="py-2 px-3 text-slate-600">{n.rashi}</td>
                                                <td className="py-2 px-3 text-slate-500">{n.symbol}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* Section 3: Name-Based Method */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <BookOpen className="text-purple-600" size={22} /> How to Find Your Nakshatra by Name (Naam Nakshatra)
                            </h2>
                            <p>
                                If your exact birth time or date of birth is not known, Vedic tradition allows you to determine your 
                                <strong> Naam Nakshatra (Name Star)</strong> using the <em>Avakahada Chakra</em>. 
                            </p>
                            <p>
                                Each of the 27 Nakshatras is divided into 4 quarters (Padas), creating 108 Padas corresponding to the sacred 
                                count of Vedic prayer beads. Each Pada possesses a designated Sanskrit starting sound. In traditional Hindu families, 
                                newborn naming ceremonies (<em>Namakarana Sanskar</em>) select names starting with the exact phonetic sound of the birth Pada. 
                                Thus, if your name is <em>Rohan</em>, the sound &quot;Ro&quot; corresponds to the sacred Swati Nakshatra.
                            </p>
                        </section>

                        {/* Section 4: Marriage Compatibility */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Heart className="text-rose-600" size={22} /> Nakshatra Compatibility for Marriage (Koota Matching)
                            </h2>
                            <p>
                                In marriage matchmaking (Kundali Milan), Nakshatras play the central operational role. Five of the eight critical 
                                Kootas in the 36 Guna Ashtakoota system depend entirely on the relative interaction between the bride&apos;s and groom&apos;s Nakshatras:
                            </p>
                            <ul className="list-disc list-inside space-y-2 pl-2">
                                <li><strong>Tara Koota (3 Points):</strong> Measures whether the partner&apos;s star brings health, wealth, or karmic obstacles.</li>
                                <li><strong>Yoni Koota (4 Points):</strong> Evaluates animal archetypes to measure physical and biological harmony.</li>
                                <li><strong>Gana Koota (6 Points):</strong> Classifies temperament into Deva (divine), Manushya (human), or Rakshasa (demonic).</li>
                                <li><strong>Nadi Koota (8 Points):</strong> Assesses genetic and physiological health to prevent hereditary complications in progeny.</li>
                            </ul>
                            <p className="pt-1">
                                Ready to test your Nakshatra compatibility? Use our free{" "}
                                <Link href="/kundali-matching" className="font-semibold text-rose-600 underline underline-offset-4">
                                    Kundali Matching by Name &amp; Date of Birth
                                </Link>{" "}
                                tool to see your full 36 Gunas breakdown.
                            </p>
                        </section>

                        {/* Section 5: FAQ */}
                        <section className="space-y-6 pt-4 border-t border-slate-100">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900">
                                Frequently Asked Questions (FAQ)
                            </h2>

                            <div className="space-y-4 text-sm">
                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        Can I find my Nakshatra without exact birth time?
                                    </h3>
                                    <p className="text-slate-600">
                                        Yes. The Moon takes roughly 24 hours to pass through a single Nakshatra. If your birth time is unknown, 
                                        entering noon on your date of birth gives high accuracy, or you can use your name initial sound via Naam Nakshatra.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        What is the difference between Rashi and Nakshatra?
                                    </h3>
                                    <p className="text-slate-600">
                                        Rashi divides the zodiac into 12 signs of 30 degrees each, whereas Nakshatras divide it into 27 refined lunar mansions 
                                        of 13 degrees 20 minutes each. Nakshatras reveal your detailed karmic, subconscious, and psychological tendencies.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        Which is the most auspicious Nakshatra?
                                    </h3>
                                    <p className="text-slate-600">
                                        Pushya Nakshatra (ruled by Saturn and guided by Brihaspati) is considered the supreme star for beginnings, spiritual pursuits, 
                                        and prosperity. Rohini and Shravana are also traditionally praised for auspiciousness.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        What does a Nakshatra Pada mean?
                                    </h3>
                                    <p className="text-slate-600">
                                        Each Nakshatra is divided into 4 equal quarters called Padas (spanning 3° 20&apos; each). Your Pada determines your 
                                        Navamsa (D9) sign, fine-tuning your personality traits and marital destiny.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        Is this Vedic Nakshatra calculator completely free?
                                    </h3>
                                    <p className="text-slate-600">
                                        Yes, our calculator is 100% free with instant calculations and no registration or paywalls required.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </article>

                    {/* Related Tools Navigation */}
                    <div className="mt-12">
                        <RelatedToolsSection
                            title="Explore Related Vedic Horoscope &amp; Compatibility Calculators"
                            description="Expand your astrological knowledge with our complete suite of divisional charts, 36 Guna matchmaking, and numerology tools."
                            items={[
                                {
                                    title: "Kundali Matching by Name & Date of Birth",
                                    description: "Check authentic 36 Guna Ashtakoota marriage compatibility, inspect Nadi and Bhakoot doshas, and view detailed horoscope harmony.",
                                    href: "/kundali-matching",
                                },
                                {
                                    title: "Gun Milan 36 Gunas Horoscope Matching",
                                    description: "Explore the comprehensive Ashtakoota 36 Guna matching system for marriage compatibility and scoring thresholds.",
                                    href: "/gun-milan",
                                },
                                {
                                    title: "D9 Navamsa Chart & Spouse Prediction",
                                    description: "Generate your 9th harmonic divisional Kundali to predict spouse appearance, nature, and marital destiny.",
                                    href: "/d9-navamsa-chart-calculator",
                                },
                                {
                                    title: "Lucky Number by Date of Birth (Mulank)",
                                    description: "Calculate your core Vedic psychic number (Mulank) and destiny number (Bhagyank) with lucky colors and gemstone recommendations.",
                                    href: "/lucky-number-calculator",
                                },
                            ]}
                        />
                    </div>
                </div>
            </main>
        </>
    );
}
