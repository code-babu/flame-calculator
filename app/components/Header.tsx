"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X, Sparkles } from "lucide-react";

interface NavItem {
    label: string;
    href: string;
    isAnchor?: boolean;
}

const NAV: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "Calculator", href: "/#calculator", isAnchor: true },
    { label: "Full Form", href: "/flames-full-form" },
    { label: "How to Play", href: "/how-to-play-flames" },
    { label: "Game Online", href: "/flames-game-online" },
    { label: "Guide", href: "/flames-calculator-guide" },
    { label: "Contact", href: "/contact" },
];

export const Header = () => {
    const [scrolled, setScrolled] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = (): void => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href.startsWith("/#") && pathname === "/") {
            e.preventDefault();
            setOpen(false);
            const targetId = href.replace("/#", "");
            const element = document.getElementById(targetId);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        } else {
            setOpen(false);
        }
    };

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
                <nav className="hidden items-center gap-7 lg:flex" aria-label="Main Navigation">
                    {NAV.map((n) => (
                        <Link
                            key={n.href}
                            href={n.href}
                            onClick={(e) => handleAnchorClick(e, n.href)}
                            data-testid={`nav-${n.label.toLowerCase().replace(/\s+/g, "-")}`}
                            className={`font-inter text-sm font-medium transition-colors ${
                                pathname === n.href
                                    ? "font-semibold text-pink-600"
                                    : "text-slate-600 hover:text-pink-600"
                            }`}
                        >
                            {n.label}
                        </Link>
                    ))}

                    <Link
                        href="/#calculator"
                        onClick={(e) => handleAnchorClick(e, "/#calculator")}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 px-5 py-2 font-poppins text-sm font-semibold text-white shadow-[0_8px_20px_-4px_rgba(255,46,147,0.45)] transition-all hover:scale-[1.03] hover:shadow-[0_12px_24px_-4px_rgba(255,46,147,0.6)]"
                    >
                        <Sparkles size={15} />
                        Calculate Now
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    data-testid="mobile-menu-toggle"
                    className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
                    onClick={() => setOpen((v) => !v)}
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Dropdown Drawer */}
            {open && (
                <div className="border-b border-pink-100/60 bg-white/95 px-5 py-5 shadow-xl backdrop-blur-2xl lg:hidden">
                    <nav className="flex flex-col gap-2">
                        {NAV.map((n) => (
                            <Link
                                key={n.href}
                                href={n.href}
                                onClick={(e) => handleAnchorClick(e, n.href)}
                                data-testid={`mobile-nav-${n.label.toLowerCase().replace(/\s+/g, "-")}`}
                                className="rounded-xl px-4 py-3 font-inter text-base font-medium text-slate-700 transition-colors hover:bg-pink-50 hover:text-pink-600"
                            >
                                {n.label}
                            </Link>
                        ))}

                        <Link
                            href="/#calculator"
                            onClick={(e) => handleAnchorClick(e, "/#calculator")}
                            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 py-3.5 font-poppins text-base font-semibold text-white shadow-md"
                        >
                            <Sparkles size={18} />
                            Calculate FLAMES Now
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
};