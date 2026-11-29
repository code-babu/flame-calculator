import Link from "next/link";
import { ArrowUpRight, Flame } from "lucide-react";
import { AdSenseMultiplex } from "@/components/ads";

export interface InternalLinkItem {
    title: string;
    description: string;
    href: string;
}

export const DEFAULT_RELATED_ITEMS: InternalLinkItem[] = [
    {
        title: "Twin Flame Calculator by Date of Birth (Moon Phase)",
        description:
            "Find if you and your crush share a mirror soul connection, test the viral TikTok moon phase match, and calculate synastry.",
        href: "/twin-flame-calculator",
    },
    {
        title: "WhatsApp Dare Games Link with Answers",
        description:
            "Explore 25+ romantic crush dares, friendship challenges, and 1-to-5 number dares with instant answers ready to copy.",
        href: "/whatsapp-dare-games",
    },
    {
        title: "Love Calculator by Name (Love Percentage Meter)",
        description:
            "Calculate real love percentage by name online with animated heart score, compatibility factors, and roast verdict.",
        href: "/love-calculator-by-name",
    },
    {
        title: "Nakshatra Calculator by Date of Birth",
        description:
            "Find your Janma Nakshatra (birth star), Rashi, Pada, and ruling planet with full Vedic astrological traits.",
        href: "/nakshatra-calculator",
    },
    {
        title: "Couple Name Combiner & Ship Name Maker",
        description:
            "Combine two names to create cute couple nicknames, trending relationship ship names, wedding hashtags, and baby names.",
        href: "/couple-name-combiner",
    },
    {
        title: "Kundali Matching by Name & Date of Birth",
        description:
            "Check free 36 Guna Ashtakoota marriage compatibility, inspect Nadi and Bhakoot doshas, and get your horoscope score online.",
        href: "/kundali-matching",
    },
    {
        title: "Manglik Dosha Calculator by Date of Birth",
        description:
            "Check whether you have Anshik or Purna Kuja Dosha. Calculate your planetary Mars house placement and authentic cancellation factors.",
        href: "/manglik-dosha-calculator",
    },
    {
        title: "FLAMES Full Form & Acronym Guide",
        description:
            "What is the full form of FLAMES? Understand every letter in F-L-A-M-E-S, classic vs modern interpretations, and relationship outcomes.",
        href: "/flames-full-form",
    },
    {
        title: "How to Play FLAMES Game on Paper",
        description:
            "Learn how to do FLAMES between two names with our step-by-step tutorial on cancelling common letters and circular counting rules.",
        href: "/how-to-play-flames",
    },
    {
        title: "FLAMES vs MASH: 90s Paper Games",
        description:
            "Compare the iconic 90s childhood games FLAMES and MASH. Discover how their rules, mechanics, and relationship predictions differ.",
        href: "/flames-vs-mash",
    },
    {
        title: "FLAMES Calculator Complete Guide",
        description:
            "Master the FLAMES love calculator math algorithm, history of 90s school games (FLAMES HOPE CAMEL), and compatibility insights.",
        href: "/flames-calculator-guide",
    },
    {
        title: "Name Compatibility Game on Paper",
        description:
            "Relive nostalgic 90s childhood romance games on paper including classic FLAMES, MASH, and love-percentage calculators.",
        href: "/name-compatibility-game",
    },
    {
        title: "True Love Test on Paper & Flame",
        description:
            "Discover your relationship potential with our step-by-step true love game with names on paper and online.",
        href: "/true-love-test-on-paper",
    },
    {
        title: "Name Matching for Marriage",
        description:
            "Discover the art of name matching for marriage compatibility, sound vibrations, and relationship harmony.",
        href: "/name-matching-for-marriage",
    },
    {
        title: "Gun Milan 36 Gunas Horoscope Matching",
        description:
            "Explore Vedic Ashtakoota 36 Guna matchmaking and see how astrology compatibility compares with name matching.",
        href: "/gun-milan",
    },
    {
        title: "Friendship Quiz for WhatsApp",
        description:
            "Create fun and engaging friendship dares and quizzes for WhatsApp to challenge your best friends.",
        href: "/friendship-quiz-for-whatsapp",
    },
    {
        title: "FLAMES Calculator Percentage Meter",
        description:
            "Calculate your numerical love percentage (0% to 100%) alongside the classic letter elimination outcome.",
        href: "/flames-percentage-calculator",
    },
    {
        title: "Lucky Number by Date of Birth (Mulank)",
        description:
            "Calculate your Vedic Mulank (psychic number) and Bhagyank (destiny number) from your birth date.",
        href: "/lucky-number-calculator",
    },
    {
        title: "Lucky Name Numerology & Name Correction",
        description:
            "Evaluate your name compound vibration and test spelling adjustments using Chaldean and Pythagorean numerology.",
        href: "/lucky-name-numerology-calculator",
    },
    {
        title: "Mobile Number Numerology & Lucky SIM",
        description:
            "Calculate your 10-digit phone number root frequency and check business suitability.",
        href: "/mobile-number-numerology-calculator",
    },
    {
        title: "D9 Navamsa Chart & Spouse Prediction",
        description:
            "Generate your free Vedic 9th harmonic divisional Kundali to predict spouse appearance, marital destiny, and Vargottama strength.",
        href: "/d9-navamsa-chart-calculator",
    },
];

interface RelatedToolsSectionProps {
    id?: string;
    eyebrow?: string;
    title?: string;
    description?: string;
    items?: InternalLinkItem[];
    showMultiplexAd?: boolean;
}

export const RelatedToolsSection = ({
    id = "related-tools",
    eyebrow = "Related articles & tools",
    title = "Explore more relationship & compatibility guides",
    description = "Dive into our curated guides and calculators on name compatibility, friendship quizzes, and relationship dynamics.",
    items = DEFAULT_RELATED_ITEMS,
    showMultiplexAd = false,
}: RelatedToolsSectionProps) => {
    return (
        <section
            id={id}
            className="border-t border-[#fecdd3] bg-[#fff1f2] px-6 py-20"
        >
            <div className="mx-auto max-w-6xl">
                <div className="max-w-3xl">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                        <span>{eyebrow}</span>
                    </p>
                    <h2 className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl">
                        {title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#6d283d]">
                        {description}
                    </p>
                </div>

                {showMultiplexAd && (
                    <div className="mt-8">
                        <AdSenseMultiplex className="my-0 px-0" />
                    </div>
                )}

                <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {items.map((item, index) => (
                        <Link
                            key={`${item.href}-${index}`}
                            href={item.href}
                            data-testid={`related-tool-${index}`}
                            className="group flex flex-col justify-between rounded-xl border border-[#fecdd3] bg-white p-6 transition-colors duration-150 hover:border-[#fb7185]"
                        >
                            <div>
                                <div className="flex items-start justify-between gap-4">
                                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#ffe4e6] text-[#be185d]">
                                        <Flame size={17} strokeWidth={1.5} />
                                    </span>
                                    <ArrowUpRight
                                        size={17}
                                        strokeWidth={1.5}
                                        className="mt-1 shrink-0 text-[#883d52] transition-colors group-hover:text-[#be185d]"
                                    />
                                </div>

                                <h3 className="mt-4 text-base font-medium text-[#260917] group-hover:text-[#be185d]">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                    {item.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};
