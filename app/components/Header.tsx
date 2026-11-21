"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
    Heart, 
    Menu, 
    X, 
    Sparkles, 
    ChevronDown, 
    Calculator, 
    Percent, 
    Hash, 
    Phone, 
    Compass, 
    BookOpen, 
    Info, 
    Mail,
    Moon
} from "lucide-react";

interface ToolItem {
    label: string;
    description: string;
    href: string;
    icon: typeof Calculator;
    badge?: string;
}

const LOVE_TOOLS: ToolItem[] = [
    {
        label: "Twin Flame Calculator",
        description: "Mirror soul & viral moon phase test",
        href: "/twin-flame-calculator",
        icon: Moon,
        badge: "Viral 🌙",
    },
    {
        label: "Love Calculator by Name",
        description: "Real love percentage test & meter",
        href: "/love-calculator-by-name",
        icon: Heart,
        badge: "Hot 🔥",
    },
    {
        label: "FLAMES Calculator",
        description: "Classic 90s name compatibility game",
        href: "/",
        icon: Calculator,
        badge: "Classic",
    },
    {
        label: "Couple Name Combiner",
        description: "Cute ship names & wedding tags",
        href: "/couple-name-combiner",
        icon: Sparkles,
        badge: "Trending",
    },
    {
        label: "Percentage Meter",
        description: "Affinity score & probability test",
        href: "/flames-percentage-calculator",
        icon: Percent,
    },
    {
        label: "WhatsApp Dare Games",
        description: "50+ crush dares with answers",
        href: "/whatsapp-dare-games",
        icon: Sparkles,
        badge: "Viral",
    },
    {
        label: "WhatsApp FLAMES Dare",
        description: "Challenge friends on status link",
        href: "/dare",
        icon: Sparkles,
    },
];

const ASTRO_TOOLS: ToolItem[] = [
    {
        label: "Kundali Matching",
        description: "36 Guna Ashtakoota marriage match",
        href: "/kundali-matching",
        icon: Compass,
        badge: "36 Gunas",
    },
    {
        label: "Manglik Dosha Check",
        description: "Vedic Kuja Dosha test & severity",
        href: "/manglik-dosha-calculator",
        icon: Compass,
        badge: "Shield 🛡️",
    },
    {
        label: "Nakshatra Calculator",
        description: "Find birth star, rashi, and pada",
        href: "/nakshatra-calculator",
        icon: Compass,
    },
    {
        label: "Lucky Number & Mulank",
        description: "Vedic DOB root & destiny numbers",
        href: "/lucky-number-calculator",
        icon: Hash,
    },
    {
        label: "Lucky Name Numerology",
        description: "Chaldean & Pythagorean vibrations",
        href: "/lucky-name-numerology-calculator",
        icon: Sparkles,
    },
    {
        label: "Mobile Numerology",
        description: "10-digit phone number frequency",
        href: "/mobile-number-numerology-calculator",
        icon: Phone,
    },
    {
        label: "D9 Navamsa Chart",
        description: "Spouse & marriage destiny chart",
        href: "/d9-navamsa-chart-calculator",
        icon: Compass,
    },
];

const ALL_TOOLS: ToolItem[] = [...LOVE_TOOLS, ...ASTRO_TOOLS];

export const Header = () => {
    const [scrolled, setScrolled] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);
    const [toolsOpen, setToolsOpen] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = (): void => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setToolsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Close drawer & dropdown on route change
    const [prevPathname, setPrevPathname] = useState(pathname);
    if (prevPathname !== pathname) {
        setPrevPathname(pathname);
        setOpen(false);
        setToolsOpen(false);
    }

    return (
        <header
            data-testid="site-header"
            className={`fixed left-0 right-0 top-0 z-50 transition-[background,box-shadow,backdrop-filter] duration-300 ${
                scrolled
                    ? "border-b border-pink-100/60 bg-white/80 shadow-xs backdrop-blur-xl"
                    : "bg-white/60 backdrop-blur-md"
            }`}
        >
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-6">
                <Link
                    href="/"
                    data-testid="logo"
                    className="group flex items-center gap-2.5 font-poppins text-lg font-bold tracking-tight text-slate-900 transition-opacity hover:opacity-90"
                >
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-pink-500 via-rose-500 to-purple-500 text-white shadow-[0_4px_12px_rgba(255,46,147,0.35)] transition-transform group-hover:scale-105">
                        <Heart size={18} fill="white" />
                    </span>
                    <span className="flex items-center gap-1.5">
                        FLAMES <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">Calculator</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-6 lg:flex" aria-label="Main Navigation">
                    <Link
                        href="/"
                        className={`font-inter text-sm font-medium transition-colors ${
                            pathname === "/" ? "font-semibold text-pink-600" : "text-slate-600 hover:text-pink-600"
                        }`}
                    >
                        Home
                    </Link>

                    {/* Tools 2-Column Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                        <button
                            type="button"
                            onClick={() => setToolsOpen((prev) => !prev)}
                            className={`inline-flex items-center gap-1.5 font-inter text-sm font-medium transition-colors cursor-pointer ${
                                ALL_TOOLS.some((t) => t.href !== "/" && pathname.startsWith(t.href))
                                    ? "font-semibold text-pink-600"
                                    : "text-slate-600 hover:text-pink-600"
                            }`}
                            aria-expanded={toolsOpen}
                        >
                            <span>Calculators &amp; Tools</span>
                            <ChevronDown
                                size={14}
                                className={`transition-transform duration-200 ${toolsOpen ? "rotate-180 text-pink-600" : ""}`}
                            />
                        </button>

                        {toolsOpen && (
                            <div className="absolute -left-28 sm:-left-36 top-full mt-2.5 w-[590px] lg:w-[630px] rounded-3xl border border-pink-100/90 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-150">
                                <div className="grid grid-cols-2 gap-4 divide-x divide-slate-100">
                                    {/* Column 1: Love & Viral Tools */}
                                    <div className="space-y-1">
                                        <div className="mb-2 flex items-center gap-1.5 px-2">
                                            <span className="h-2 w-2 rounded-full bg-pink-500" />
                                            <span className="text-[11px] font-bold uppercase tracking-wider text-pink-600">
                                                Love &amp; Viral Games
                                            </span>
                                        </div>
                                        {LOVE_TOOLS.map((t) => {
                                            const Icon = t.icon;
                                            const isActive = pathname === t.href;
                                            return (
                                                <Link
                                                    key={t.href}
                                                    href={t.href}
                                                    onClick={() => setToolsOpen(false)}
                                                    className={`group flex items-start gap-2.5 rounded-xl p-2 transition-colors ${
                                                        isActive ? "bg-pink-50/80" : "hover:bg-slate-50"
                                                    }`}
                                                >
                                                    <div className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg ${
                                                        isActive ? "bg-pink-500 text-white" : "bg-pink-100/70 text-pink-600 group-hover:bg-pink-500 group-hover:text-white"
                                                    } transition-colors`}>
                                                        <Icon size={14} />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-center gap-1.5">
                                                            <span className={`font-poppins text-xs font-semibold truncate ${
                                                                isActive ? "text-pink-600" : "text-slate-900 group-hover:text-pink-600"
                                                            }`}>
                                                                {t.label}
                                                            </span>
                                                            {t.badge && (
                                                                <span className="shrink-0 rounded-full bg-pink-100 px-1.5 py-0.2 text-[9px] font-semibold text-pink-600">
                                                                    {t.badge}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="mt-0.5 font-inter text-[11px] text-slate-500 line-clamp-1">
                                                            {t.description}
                                                        </p>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                    </div>

                                    {/* Column 2: Vedic Astrology & Numerology */}
                                    <div className="space-y-1 pl-4">
                                        <div className="mb-2 flex items-center gap-1.5 px-2">
                                            <span className="h-2 w-2 rounded-full bg-purple-600" />
                                            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700">
                                                Astrology &amp; Numerology
                                            </span>
                                        </div>
                                        {ASTRO_TOOLS.map((t) => {
                                            const Icon = t.icon;
                                            const isActive = pathname === t.href;
                                            return (
                                                <Link
                                                    key={t.href}
                                                    href={t.href}
                                                    onClick={() => setToolsOpen(false)}
                                                    className={`group flex items-start gap-2.5 rounded-xl p-2 transition-colors ${
                                                        isActive ? "bg-purple-50/80" : "hover:bg-slate-50"
                                                    }`}
                                                >
                                                    <div className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg ${
                                                        isActive ? "bg-purple-600 text-white" : "bg-purple-100/70 text-purple-600 group-hover:bg-purple-600 group-hover:text-white"
                                                    } transition-colors`}>
                                                        <Icon size={14} />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-center gap-1.5">
                                                            <span className={`font-poppins text-xs font-semibold truncate ${
                                                                isActive ? "text-purple-600" : "text-slate-900 group-hover:text-purple-600"
                                                            }`}>
                                                                {t.label}
                                                            </span>
                                                            {t.badge && (
                                                                <span className="shrink-0 rounded-full bg-purple-100 px-1.5 py-0.2 text-[9px] font-semibold text-purple-600">
                                                                    {t.badge}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="mt-0.5 font-inter text-[11px] text-slate-500 line-clamp-1">
                                                            {t.description}
                                                        </p>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <Link
                        href="/guides"
                        className={`font-inter text-sm font-medium transition-colors ${
                            pathname === "/guides" ? "font-semibold text-pink-600" : "text-slate-600 hover:text-pink-600"
                        }`}
                    >
                        Guides
                    </Link>

                    <Link
                        href="/about"
                        className={`font-inter text-sm font-medium transition-colors ${
                            pathname === "/about" ? "font-semibold text-pink-600" : "text-slate-600 hover:text-pink-600"
                        }`}
                    >
                        About Us
                    </Link>

                    <Link
                        href="/contact"
                        className={`font-inter text-sm font-medium transition-colors ${
                            pathname === "/contact" ? "font-semibold text-pink-600" : "text-slate-600 hover:text-pink-600"
                        }`}
                    >
                        Contact
                    </Link>

                    <Link
                        href="/#calculator"
                        className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50/60 px-4 py-1.5 font-poppins text-sm font-semibold text-pink-600 transition-all hover:bg-pink-100 hover:border-pink-300"
                    >
                        <Sparkles size={14} />
                        Calculate Now
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    data-testid="mobile-menu-toggle"
                    className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden cursor-pointer"
                    onClick={() => setOpen((v) => !v)}
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Dropdown Drawer */}
            {open && (
                <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-pink-100/60 bg-white/95 px-5 py-5 shadow-xl backdrop-blur-2xl lg:hidden">
                    <nav className="flex flex-col gap-1">
                        <Link
                            href="/"
                            onClick={() => setOpen(false)}
                            className="rounded-xl px-4 py-2.5 font-inter text-base font-medium text-slate-800 transition-colors hover:bg-pink-50 hover:text-pink-600"
                        >
                            Home
                        </Link>

                        {/* Mobile 2-Column Calculators Grid */}
                        <div className="my-2 border-t border-slate-100 pt-2">
                            <span className="px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                                Calculators &amp; Tools (14)
                            </span>
                            <div className="mt-2 grid grid-cols-2 gap-1.5">
                                {ALL_TOOLS.map((t) => {
                                    const Icon = t.icon;
                                    return (
                                        <Link
                                            key={t.href}
                                            href={t.href}
                                            onClick={() => setOpen(false)}
                                            className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/60 p-2 text-xs font-medium text-slate-700 transition-colors hover:bg-pink-50 hover:text-pink-600"
                                        >
                                            <Icon size={14} className="shrink-0 text-pink-500" />
                                            <span className="truncate">{t.label}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="my-2 border-t border-slate-100 pt-2">
                            <span className="px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                                Information &amp; Support
                            </span>
                            <div className="mt-1 space-y-1">
                                <Link
                                    href="/guides"
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-pink-50 hover:text-pink-600"
                                >
                                    <BookOpen size={16} className="text-pink-500" />
                                    <span>Guides &amp; Rules</span>
                                </Link>
                                <Link
                                    href="/about"
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-pink-50 hover:text-pink-600"
                                >
                                    <Info size={16} className="text-pink-500" />
                                    <span>About Us</span>
                                </Link>
                                <Link
                                    href="/contact"
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-pink-50 hover:text-pink-600"
                                >
                                    <Mail size={16} className="text-pink-500" />
                                    <span>Contact Us</span>
                                </Link>
                            </div>
                        </div>

                        <Link
                            href="/#calculator"
                            onClick={() => setOpen(false)}
                            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 py-3 font-poppins text-sm font-semibold text-white shadow-md"
                        >
                            <Sparkles size={16} />
                            Calculate FLAMES Now
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
};
