"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Flame,
    Menu,
    X,
    ChevronDown,
    Calculator,
    Percent,
    Hash,
    Phone,
    Compass,
    BookOpen,
    Info,
    Mail,
    Moon,
    Heart,
    MessageCircle,
    Sparkles,
} from "lucide-react";

interface ToolItem {
    label: string;
    description: string;
    href: string;
    icon: typeof Calculator;
    tag?: string;
}

const LOVE_TOOLS: ToolItem[] = [
    {
        label: "Twin Flame Calculator",
        description: "Mirror soul & moon phase test",
        href: "/twin-flame-calculator",
        icon: Moon,
    },
    {
        label: "Love Calculator by Name",
        description: "Love percentage test & meter",
        href: "/love-calculator-by-name",
        icon: Heart,
    },
    {
        label: "FLAMES Calculator",
        description: "Classic 90s name compatibility game",
        href: "/",
        icon: Calculator,
        tag: "Classic",
    },
    {
        label: "Couple Name Combiner",
        description: "Ship names & wedding tags",
        href: "/couple-name-combiner",
        icon: Sparkles,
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
        icon: MessageCircle,
    },
    {
        label: "WhatsApp FLAMES Dare",
        description: "Challenge friends with a custom link",
        href: "/dare",
        icon: Flame,
    },
];

const ASTRO_TOOLS: ToolItem[] = [
    {
        label: "Kundali Matching",
        description: "36 Guna Ashtakoota marriage match",
        href: "/kundali-matching",
        icon: Compass,
        tag: "36 Gunas",
    },
    {
        label: "Manglik Dosha Check",
        description: "Vedic Kuja Dosha test & severity",
        href: "/manglik-dosha-calculator",
        icon: Compass,
    },
    {
        label: "Nakshatra Calculator",
        description: "Birth star, rashi, and pada",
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
        icon: BookOpen,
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
            setScrolled(window.scrollY > 16);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setToolsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const [prevPathname, setPrevPathname] = useState(pathname);
    if (prevPathname !== pathname) {
        setPrevPathname(pathname);
        setOpen(false);
        setToolsOpen(false);
    }

    return (
        <header
            data-testid="site-header"
            className={`fixed left-0 right-0 top-0 z-50 border-b transition-[background-color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled
                    ? "border-rose-200/15 bg-[#260917]/95 backdrop-blur-md"
                    : "border-rose-200/10 bg-[#260917]/90 backdrop-blur-sm"
            }`}
        >
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
                <Link
                    href="/"
                    data-testid="logo"
                    className="flex items-center gap-2.5 text-base font-medium tracking-tight text-[#fff5f6] transition-opacity duration-150 hover:opacity-85"
                >
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#be185d] text-white">
                        <Flame size={16} strokeWidth={1.75} />
                    </span>
                    <span>FLAMES Calculator</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-6 lg:flex" aria-label="Main Navigation">
                    <Link
                        href="/"
                        className={`text-sm font-medium transition-colors duration-150 ${
                            pathname === "/" ? "text-[#fff5f6]" : "text-[#fda4af] hover:text-[#fff5f6]"
                        }`}
                    >
                        Home
                    </Link>

                    {/* Tools 2-Column Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                        <button
                            type="button"
                            onClick={() => setToolsOpen((prev) => !prev)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium transition-colors duration-150 ${
                                ALL_TOOLS.some((t) => t.href !== "/" && pathname.startsWith(t.href))
                                    ? "text-[#fff5f6]"
                                    : "text-[#fda4af] hover:text-[#fff5f6]"
                            }`}
                            aria-expanded={toolsOpen}
                        >
                            <span>Calculators &amp; Tools</span>
                            <ChevronDown
                                size={14}
                                strokeWidth={1.5}
                                className={`transition-transform duration-150 ${toolsOpen ? "rotate-180 text-[#fb7185]" : ""}`}
                            />
                        </button>

                        {toolsOpen && (
                            <div className="absolute -left-32 top-full mt-2 w-[576px] rounded-2xl border border-[#fecdd3] bg-white p-4 shadow-[0_12px_32px_rgba(38,9,23,0.18)]">
                                <div className="grid grid-cols-2 gap-4 divide-x divide-[#ffe4e6]">
                                    {/* Column 1: Love & Relationship Tools */}
                                    <div className="space-y-1">
                                        <div className="mb-2 px-2 text-xs font-medium text-[#be185d]">
                                            Love &amp; relationship games
                                        </div>
                                        {LOVE_TOOLS.map((t) => {
                                            const Icon = t.icon;
                                            const isActive = pathname === t.href;
                                            return (
                                                <Link
                                                    key={t.href}
                                                    href={t.href}
                                                    onClick={() => setToolsOpen(false)}
                                                    className={`group flex items-start gap-2.5 rounded-lg p-2 transition-colors duration-150 ${
                                                        isActive ? "bg-[#fff1f2]" : "hover:bg-[#fff5f6]"
                                                    }`}
                                                >
                                                    <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[#ffe4e6] text-[#be185d]">
                                                        <Icon size={15} strokeWidth={1.5} />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <span
                                                                className={`truncate text-xs font-medium ${
                                                                    isActive ? "text-[#be185d]" : "text-[#260917]"
                                                                }`}
                                                            >
                                                                {t.label}
                                                            </span>
                                                            {t.tag && (
                                                                <span className="shrink-0 font-mono text-[11px] text-[#883d52]">
                                                                    {t.tag}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="mt-0.5 line-clamp-1 text-xs text-[#6d283d]">
                                                            {t.description}
                                                        </p>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                    </div>

                                    {/* Column 2: Astrology & Numerology */}
                                    <div className="space-y-1 pl-4">
                                        <div className="mb-2 px-2 text-xs font-medium text-[#7e22ce]">
                                            Astrology &amp; numerology
                                        </div>
                                        {ASTRO_TOOLS.map((t) => {
                                            const Icon = t.icon;
                                            const isActive = pathname === t.href;
                                            return (
                                                <Link
                                                    key={t.href}
                                                    href={t.href}
                                                    onClick={() => setToolsOpen(false)}
                                                    className={`group flex items-start gap-2.5 rounded-lg p-2 transition-colors duration-150 ${
                                                        isActive ? "bg-[#faf5ff]" : "hover:bg-[#fff5f6]"
                                                    }`}
                                                >
                                                    <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[#f3e8ff] text-[#7e22ce]">
                                                        <Icon size={15} strokeWidth={1.5} />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <span
                                                                className={`truncate text-xs font-medium ${
                                                                    isActive ? "text-[#7e22ce]" : "text-[#260917]"
                                                                }`}
                                                            >
                                                                {t.label}
                                                            </span>
                                                            {t.tag && (
                                                                <span className="shrink-0 font-mono text-[11px] text-[#883d52]">
                                                                    {t.tag}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="mt-0.5 line-clamp-1 text-xs text-[#6d283d]">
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
                        className={`text-sm font-medium transition-colors duration-150 ${
                            pathname === "/guides" ? "text-[#fff5f6]" : "text-[#fda4af] hover:text-[#fff5f6]"
                        }`}
                    >
                        Guides
                    </Link>

                    <Link
                        href="/about"
                        className={`text-sm font-medium transition-colors duration-150 ${
                            pathname === "/about" ? "text-[#fff5f6]" : "text-[#fda4af] hover:text-[#fff5f6]"
                        }`}
                    >
                        About
                    </Link>

                    <Link
                        href="/contact"
                        className={`text-sm font-medium transition-colors duration-150 ${
                            pathname === "/contact" ? "text-[#fff5f6]" : "text-[#fda4af] hover:text-[#fff5f6]"
                        }`}
                    >
                        Contact
                    </Link>

                    <Link
                        href="/#calculator"
                        className="inline-flex h-9 items-center rounded-lg bg-[#be185d] px-4 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors duration-150 hover:bg-[#9f1239]"
                    >
                        Play FLAMES
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    data-testid="mobile-menu-toggle"
                    className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-rose-200/20 bg-[#340e21] text-[#fff5f6] transition-colors duration-150 hover:bg-[#4a1530] lg:hidden"
                    onClick={() => setOpen((v) => !v)}
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                >
                    {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
                </button>
            </div>

            {/* Mobile Dropdown Drawer */}
            {open && (
                <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-rose-200/15 bg-[#260917] px-6 py-5 shadow-xl lg:hidden">
                    <nav className="flex flex-col gap-1">
                        <Link
                            href="/"
                            onClick={() => setOpen(false)}
                            className="rounded-lg px-3 py-2 text-sm font-medium text-[#fff5f6] transition-colors hover:bg-[#340e21]"
                        >
                            Home
                        </Link>

                        <div className="my-2 border-t border-rose-200/15 pt-3">
                            <span className="px-2 text-xs font-medium text-[#fda4af]">
                                Calculators &amp; tools (14)
                            </span>
                            <div className="mt-2 grid grid-cols-2 gap-2">
                                {ALL_TOOLS.map((t) => {
                                    const Icon = t.icon;
                                    return (
                                        <Link
                                            key={t.href}
                                            href={t.href}
                                            onClick={() => setOpen(false)}
                                            className="flex items-center gap-2 rounded-lg border border-rose-200/15 bg-[#340e21] p-2 text-xs font-medium text-[#fff5f6] transition-colors hover:bg-[#4a1530]"
                                        >
                                            <Icon size={14} strokeWidth={1.5} className="shrink-0 text-[#fb7185]" />
                                            <span className="truncate">{t.label}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="my-2 border-t border-rose-200/15 pt-3">
                            <span className="px-2 text-xs font-medium text-[#fda4af]">
                                Information &amp; support
                            </span>
                            <div className="mt-1 space-y-1">
                                <Link
                                    href="/guides"
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#fecdd3] transition-colors hover:bg-[#340e21] hover:text-white"
                                >
                                    <BookOpen size={16} strokeWidth={1.5} />
                                    <span>Guides &amp; Rules</span>
                                </Link>
                                <Link
                                    href="/about"
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#fecdd3] transition-colors hover:bg-[#340e21] hover:text-white"
                                >
                                    <Info size={16} strokeWidth={1.5} />
                                    <span>About Us</span>
                                </Link>
                                <Link
                                    href="/contact"
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#fecdd3] transition-colors hover:bg-[#340e21] hover:text-white"
                                >
                                    <Mail size={16} strokeWidth={1.5} />
                                    <span>Contact Us</span>
                                </Link>
                            </div>
                        </div>

                        <Link
                            href="/#calculator"
                            onClick={() => setOpen(false)}
                            className="mt-3 flex h-10 items-center justify-center rounded-lg bg-[#be185d] text-sm font-medium text-white transition-colors hover:bg-[#9f1239]"
                        >
                            Play FLAMES
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
};
