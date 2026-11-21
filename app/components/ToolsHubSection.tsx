import Link from "next/link";
import { ArrowUpRight, Flame, Heart, Users, Sparkles, Moon, BookOpen, Layers } from "lucide-react";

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
            "Calculate your mirror soul harmony, viral TikTok moon phase soulmate test, Life Path numerology, and elemental synastry.",
        href: "/twin-flame-calculator",
        badge: "Viral Trend 🌙",
        actionLabel: "Calculate Twin Flame",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Kundali Matching by Name & Date of Birth",
        description:
            "Calculate authentic 36 Guna Ashtakoota marriage compatibility, inspect Nadi and Bhakoot doshas, and view detailed horoscope harmony.",
        href: "/kundali-matching",
        badge: "Vedic Milan",
        actionLabel: "Match Kundali Online",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Manglik Dosha Calculator by Date of Birth",
        description:
            "Instant Vedic Kuja Dosha check by date of birth. Discover Mars house placement, Anshik vs Purna severity, and cancellation factors.",
        href: "/manglik-dosha-calculator",
        badge: "Kuja Dosha 🛡️",
        actionLabel: "Check Manglik Dosha",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Nakshatra Calculator by Date of Birth",
        description:
            "Find your Janma Nakshatra (birth star), Rashi, Pada, ruling planetary lord, lucky gemstone, and Vedic personality insights.",
        href: "/nakshatra-calculator",
        badge: "Birth Star",
        actionLabel: "Find My Nakshatra",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Couple Name Combiner & Ship Name Maker",
        description:
            "Combine two names into cute couple nicknames, viral relationship ship names, wedding hashtags, and blended baby names.",
        href: "/couple-name-combiner",
        badge: "Trending 💕",
        actionLabel: "Combine Names",
        icon: "flame",
        highlight: true,
    },
    {
        title: "Love Calculator by Name (Love Meter)",
        description:
            "Calculate real love compatibility percentage between two names with full 4-factor relationship breakdown and roast verdict.",
        href: "/love-calculator-by-name",
        badge: "49K Viral 🔥",
        actionLabel: "Calculate Love %",
        icon: "flame",
        highlight: true,
    },
    {
        title: "FLAMES Calculator Percentage Meter",
        description:
            "Calculate your exact numerical love percentage (0% to 100%) alongside the classic letter outcome with an interactive animated radial meter.",
        href: "/flames-percentage-calculator",
        badge: "New Tool",
        actionLabel: "Launch Percentage Meter",
        icon: "flame",
        highlight: true,
    },
    {
        title: "Lucky Number by Date of Birth (Mulank)",
        description:
            "Calculate your core Vedic birth number (Mulank) and destiny number (Bhagyank) with ruling planets, lucky colors, and gemstone insights.",
        href: "/lucky-number-calculator",
        badge: "Vedic Numerology",
        actionLabel: "Find My Lucky Number",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Lucky Name Numerology & Name Correction",
        description:
            "Decode your name vibration using Chaldean and Pythagorean systems. Discover your compound number and test live spelling corrections.",
        href: "/lucky-name-numerology-calculator",
        badge: "Name Vibrations",
        actionLabel: "Calculate Name Score",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Mobile Number Numerology & Lucky SIM",
        description:
            "Evaluate your 10-digit phone number's frequency, ruling planet, sales suitability, and repeating digit clusters.",
        href: "/mobile-number-numerology-calculator",
        badge: "Phone Vibrations",
        actionLabel: "Analyze Mobile Number",
        icon: "astro",
        highlight: true,
    },
    {
        title: "D9 Navamsa Chart & Spouse Prediction",
        description:
            "Generate your free Vedic 9th harmonic divisional Kundali to predict spouse appearance, marital destiny, and Vargottama planetary strength.",
        href: "/d9-navamsa-chart-calculator",
        badge: "Vedic D9 Kundali",
        actionLabel: "Calculate D9 Navamsa",
        icon: "astro",
        highlight: true,
    },
    {
        title: "Friendship Quiz for WhatsApp",
        description:
            "Create interactive BFF dare challenges, customized questions, and shareable WhatsApp quizzes to test how well your friends really know you.",
        href: "/friendship-quiz-for-whatsapp",
        badge: "Viral Challenge",
        actionLabel: "Create WhatsApp Quiz",
        icon: "quiz",
    },
    {
        title: "WhatsApp Dare Games with Answers",
        description:
            "Curated collection of romantic crush dares, friendship challenges, and 1-to-5 number dares with instant answers for WhatsApp status.",
        href: "/whatsapp-dare-games",
        badge: "Viral Dares 🔥",
        actionLabel: "Explore WhatsApp Dares",
        icon: "quiz",
    },
    {
        title: "Retro Name Compatibility Game",
        description:
            "Step into our nostalgic 90s notebook simulator to calculate phonetic compatibility, letter harmony, and relationship fate.",
        href: "/name-compatibility-game",
        badge: "90s Retro",
        actionLabel: "Play Name Match",
        icon: "retro",
    },
    {
        title: "Gun Milan 36 Gunas Horoscope Matching",
        description:
            "Evaluate traditional Vedic Kundali matching score based on Ashtakoota principles to assess long-term marriage harmony.",
        href: "/gun-milan",
        badge: "Vedic Astrology",
        actionLabel: "Calculate Gun Milan",
        icon: "astro",
    },
    {
        title: "True Love Test on Paper",
        description:
            "Simulate authentic classroom pen-and-paper elimination tests with letter count algorithms to uncover genuine romantic chemistry.",
        href: "/true-love-test-on-paper",
        badge: "Nostalgic Paper Test",
        actionLabel: "Run Paper Love Test",
        icon: "paper",
    },
];

const renderIcon = (type: ToolItem["icon"]) => {
    switch (type) {
        case "flame":
            return <Flame size={20} className="text-white" />;
        case "quiz":
            return <Users size={20} className="text-white" />;
        case "retro":
            return <Layers size={20} className="text-white" />;
        case "astro":
            return <Moon size={20} className="text-white" />;
        case "paper":
            return <Heart size={20} className="text-white" />;
        default:
            return <Sparkles size={20} className="text-white" />;
    }
};

export const ToolsHubSection = () => {
    return (
        <section
            id="interactive-tools"
            aria-labelledby="tools-hub-title"
            className="relative overflow-hidden bg-gradient-to-b from-white via-pink-50/30 to-white px-5 py-24 sm:py-28"
        >
            {/* Background decorative glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-gradient-to-tr from-pink-300/20 via-purple-300/20 to-amber-200/20 blur-3xl" />

            <div className="mx-auto max-w-6xl">
                <div className="max-w-3xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-pink-700">
                        <Sparkles size={14} />
                        Interactive Suite
                    </span>
                    <h2
                        id="tools-hub-title"
                        className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
                    >
                        Free Love Calculators, Quizzes &amp; Games
                    </h2>
                    <p className="mt-4 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                        Explore our suite of interactive relationship tools. Test love percentages, craft viral WhatsApp friendship dares,
                        and check horoscope marriage compatibility with instant results and zero sign-ups.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {TOOLS_ITEMS.map((tool, index) => (
                        <div
                            key={tool.href}
                            className={`group relative flex flex-col justify-between rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
                                tool.highlight
                                    ? "border-pink-300 bg-gradient-to-br from-pink-50/80 via-white to-purple-50/60 shadow-lg shadow-pink-500/10 hover:shadow-xl hover:shadow-pink-500/15"
                                    : "border-slate-200/90 bg-white/90 shadow-xs hover:border-pink-200 hover:shadow-md hover:shadow-pink-500/5"
                            }`}
                        >
                            <div>
                                <div className="flex items-start justify-between gap-3">
                                    <span
                                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-md ${
                                            tool.highlight
                                                ? "bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 shadow-pink-500/30"
                                                : "bg-gradient-to-br from-slate-800 to-slate-950 shadow-slate-900/20"
                                        }`}
                                    >
                                        {renderIcon(tool.icon)}
                                    </span>
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                                            tool.highlight
                                                ? "bg-pink-100 text-pink-700"
                                                : "bg-slate-100 text-slate-700"
                                        }`}
                                    >
                                        {tool.badge}
                                    </span>
                                </div>

                                <h3 className="mt-6 font-poppins text-xl font-bold text-slate-900 transition-colors group-hover:text-pink-600">
                                    {tool.title}
                                </h3>

                                <p className="mt-3 font-inter text-sm leading-relaxed text-slate-600">
                                    {tool.description}
                                </p>
                            </div>

                            <div className="mt-8 pt-4 border-t border-slate-100">
                                <Link
                                    href={tool.href}
                                    className={`inline-flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                                        tool.highlight
                                            ? "bg-pink-600 text-white shadow-xs hover:bg-pink-700"
                                            : "bg-slate-100 text-slate-800 hover:bg-pink-50 hover:text-pink-700"
                                    }`}
                                >
                                    <span>{tool.actionLabel}</span>
                                    <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
