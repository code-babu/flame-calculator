import Link from "next/link";
import { ArrowUpRight, Flame, Heart, Users, Moon, Layers } from "lucide-react";

export interface ToolItem {
    title: string;
    description: string;
    href: string;
    badge: string;
    actionLabel: string;
    icon: "flame" | "quiz" | "retro" | "astro" | "paper";
    highlight?: boolean;
}

export const TOOLS_ITEMS: ToolItem[] = [
    {
        title: "Twin Flame Calculator by Date of Birth",
        description:
            "Calculate mirror soul harmony, moon phase soulmate test, Life Path numerology, and elemental synastry.",
        href: "/twin-flame-calculator",
        badge: "Moon Phase",
        actionLabel: "Calculate Twin Flame",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Kundali Matching by Name & Date of Birth",
        description:
            "Calculate 36 Guna Ashtakoota marriage compatibility, inspect Nadi and Bhakoot doshas, and view horoscope harmony.",
        href: "/kundali-matching",
        badge: "Vedic Milan",
        actionLabel: "Match Kundali Online",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Manglik Dosha Calculator by Date of Birth",
        description:
            "Vedic Kuja Dosha check by date of birth. Discover Mars house placement, Anshik vs Purna severity, and cancellations.",
        href: "/manglik-dosha-calculator",
        badge: "Kuja Dosha",
        actionLabel: "Check Manglik Dosha",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Nakshatra Calculator by Date of Birth",
        description:
            "Find your Janma Nakshatra (birth star), Rashi, Pada, ruling planetary lord, and Vedic personality notes.",
        href: "/nakshatra-calculator",
        badge: "Birth Star",
        actionLabel: "Find My Nakshatra",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Couple Name Combiner & Ship Name Maker",
        description:
            "Combine two names into couple nicknames, relationship ship names, wedding hashtags, and blended names.",
        href: "/couple-name-combiner",
        badge: "Name Blend",
        actionLabel: "Combine Names",
        icon: "flame",
        highlight: true,
    },
    {
        title: "Love Calculator by Name (Love Meter)",
        description:
            "Calculate love compatibility percentage between two names with a 4-factor relationship breakdown.",
        href: "/love-calculator-by-name",
        badge: "Love Meter",
        actionLabel: "Calculate Love %",
        icon: "flame",
        highlight: true,
    },
    {
        title: "FLAMES Calculator Percentage Meter",
        description:
            "Calculate numerical love percentage (0% to 100%) alongside the classic letter outcome.",
        href: "/flames-percentage-calculator",
        badge: "Percentage",
        actionLabel: "Launch Percentage Meter",
        icon: "flame",
        highlight: true,
    },
    {
        title: "Lucky Number by Date of Birth (Mulank)",
        description:
            "Calculate your Vedic birth number (Mulank) and destiny number (Bhagyank) with ruling planets.",
        href: "/lucky-number-calculator",
        badge: "Vedic Numerology",
        actionLabel: "Find My Lucky Number",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Lucky Name Numerology & Name Correction",
        description:
            "Decode your name vibration using Chaldean and Pythagorean systems and test spelling corrections.",
        href: "/lucky-name-numerology-calculator",
        badge: "Name Vibrations",
        actionLabel: "Calculate Name Score",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Mobile Number Numerology & Lucky SIM",
        description:
            "Evaluate your 10-digit phone number frequency, ruling planet, and repeating digit clusters.",
        href: "/mobile-number-numerology-calculator",
        badge: "Phone Digits",
        actionLabel: "Analyze Mobile Number",
        icon: "astro",
        highlight: true,
    },
    {
        title: "D9 Navamsa Chart & Spouse Prediction",
        description:
            "Generate your Vedic 9th harmonic divisional Kundali to inspect marital harmony and Vargottama strength.",
        href: "/d9-navamsa-chart-calculator",
        badge: "Vedic D9 Kundali",
        actionLabel: "Calculate D9 Navamsa",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Friendship Quiz for WhatsApp",
        description:
            "Create BFF dare challenges, customized questions, and shareable WhatsApp quizzes.",
        href: "/friendship-quiz-for-whatsapp",
        badge: "Challenge",
        actionLabel: "Create WhatsApp Quiz",
        icon: "quiz",
    },
    {
        title: "WhatsApp Dare Games with Answers",
        description:
            "Curated collection of crush dares, friendship challenges, and 1-to-5 number dares for WhatsApp status.",
        href: "/whatsapp-dare-games",
        badge: "Dares",
        actionLabel: "Explore WhatsApp Dares",
        icon: "quiz",
    },
    {
        title: "Retro Name Compatibility Game",
        description:
            "Step into the 90s notebook simulator to calculate phonetic compatibility and letter harmony.",
        href: "/name-compatibility-game",
        badge: "90s Retro",
        actionLabel: "Play Name Match",
        icon: "retro",
    },
    {
        title: "Gun Milan 36 Gunas Horoscope Matching",
        description:
            "Evaluate traditional Vedic Kundali matching score based on Ashtakoota principles.",
        href: "/gun-milan",
        badge: "Vedic Astrology",
        actionLabel: "Calculate Gun Milan",
        icon: "astro",
    },
    {
        title: "True Love Test on Paper",
        description:
            "Simulate classroom pen-and-paper elimination tests with letter count algorithms.",
        href: "/true-love-test-on-paper",
        badge: "Paper Test",
        actionLabel: "Run Paper Love Test",
        icon: "paper",
    },
];

const iconStyle = (type: ToolItem["icon"]) => {
    switch (type) {
        case "flame":
            return { bg: "#ffe4e6", fg: "#be185d", Icon: Flame };
        case "quiz":
            return { bg: "#fef3c7", fg: "#b45309", Icon: Users };
        case "retro":
            return { bg: "#eff6ff", fg: "#1d4ed8", Icon: Layers };
        case "astro":
            return { bg: "#f3e8ff", fg: "#7e22ce", Icon: Moon };
        case "paper":
        default:
            return { bg: "#ffe4e6", fg: "#be185d", Icon: Heart };
    }
};

export const ToolsHubSection = () => {
    return (
        <section
            id="interactive-tools"
            aria-labelledby="tools-hub-title"
            className="border-t border-[#fecdd3] bg-[#fff1f2] px-6 py-20"
        >
            <div className="mx-auto max-w-6xl">
                <div className="max-w-3xl">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                        Interactive suite
                    </p>
                    <h2
                        id="tools-hub-title"
                        className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl"
                    >
                        Love calculators, quizzes &amp; astrology tools
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#6d283d]">
                        Explore all 16 compatibility calculators, WhatsApp quizzes, and Vedic numerology tools — all running locally with no sign-up.
                    </p>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {TOOLS_ITEMS.map((tool) => {
                        const { bg, fg, Icon } = iconStyle(tool.icon);
                        return (
                            <article
                                key={tool.href}
                                className="group flex flex-col justify-between rounded-xl border border-[#fecdd3] bg-white p-6 transition-colors duration-150 hover:border-[#fb7185]"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-3">
                                        <span
                                            className="grid h-9 w-9 place-items-center rounded-lg"
                                            style={{ backgroundColor: bg, color: fg }}
                                        >
                                            <Icon size={18} strokeWidth={1.5} />
                                        </span>
                                        <span className="rounded-md bg-[#fff5f6] px-2 py-0.5 font-mono text-xs text-[#883d52]">
                                            {tool.badge}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-base font-medium text-[#260917]">
                                        <Link href={tool.href} className="hover:text-[#be185d]">
                                            {tool.title}
                                        </Link>
                                    </h3>

                                    <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                        {tool.description}
                                    </p>
                                </div>

                                <div className="mt-6 border-t border-[#ffe4e6] pt-4">
                                    <Link
                                        href={tool.href}
                                        className="inline-flex w-full items-center justify-between text-xs font-medium text-[#be185d] transition-colors hover:text-[#9f1239]"
                                    >
                                        <span>{tool.actionLabel}</span>
                                        <ArrowUpRight size={15} strokeWidth={1.5} />
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
