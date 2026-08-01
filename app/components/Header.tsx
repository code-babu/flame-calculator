"use client";

import { useEffect, useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavItem {
    label: string;
    href: string;
}

const NAV: NavItem[] = [
    { label: "Calculator", href: "#calculator" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Meaning", href: "#meaning" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "/contact" },
];

export const Header = () => {
    const [scrolled, setScrolled] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);

    useEffect(() => {
        const onScroll = (): void => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    const go = (href: string): void => {
        setOpen(false);
        if (href.startsWith("/")) {
            window.location.assign(href);
            return;
        }
        document.querySelector(href)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <header
            data-testid="site-header"
            className={`fixed left-0 right-0 top-0 z-50 transition-[background,box-shadow,border] duration-300 ${scrolled
                    ? "glass shadow-sm"
                    : "bg-white/70 backdrop-blur-md"
                }`}
        >
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
                <a
                    href="#top"
                    data-testid="logo"
                    className="flex items-center gap-2 font-poppins text-lg font-semibold text-foreground"
                >
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 text-white shadow-md">
                        <Heart size={18} fill="white" />
                    </span>
                    Flames Calculator
                </a>

                <nav className="hidden items-center gap-8 md:flex">
                    {NAV.map((n) => (
                        <button
                            key={n.href}
                            data-testid={`nav-${n.href.slice(1)}`}
                            onClick={() => go(n.href)}
                            className="font-inter text-sm font-medium text-slate-600 transition-colors hover:text-pink-600"
                        >
                            {n.label}
                        </button>
                    ))}

                    <Button
                        data-testid="header-cta"
                        onClick={() => go("#calculator")}
                        className="rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-5 font-poppins font-medium text-white shadow-md transition-transform hover:scale-[1.03] hover:shadow-lg"
                    >
                        Calculate Now
                    </Button>
                </nav>

                <button
                    data-testid="mobile-menu-toggle"
                    className="text-slate-700 md:hidden"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
                    {open ? <X /> : <Menu />}
                </button>
            </div>

            {open && (
                <div className="glass border-t border-white/50 px-5 pb-5 md:hidden">
                    <div className="flex flex-col gap-1 pt-2">
                        {NAV.map((n) => (
                            <button
                                key={n.href}
                                data-testid={`mobile-nav-${n.href.slice(1)}`}
                                onClick={() => go(n.href)}
                                className="rounded-lg px-2 py-3 text-left font-inter text-sm font-medium text-slate-700 hover:bg-pink-50"
                            >
                                {n.label}
                            </button>
                        ))}

                        <Button
                            data-testid="mobile-header-cta"
                            onClick={() => go("#calculator")}
                            className="mt-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 font-poppins text-white"
                        >
                            Calculate Now
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
};