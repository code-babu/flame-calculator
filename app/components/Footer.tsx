import { Heart, Mail } from "lucide-react";

interface FooterLinkProps {
    label: string;
    href: string;
    testid: string;
}

const FooterLink = ({ label, href, testid }: FooterLinkProps) => (
    <a
        href={href}
        data-testid={testid}
        className="font-inter text-sm text-slate-500 transition-colors hover:text-pink-600"
    >
        {label}
    </a>
);

export const Footer = () => {
    return (
        <footer className="border-t border-slate-100 bg-white px-5 py-14">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
                    <div className="max-w-sm text-center md:text-left">
                        <div className="flex items-center justify-center gap-2 md:justify-start">
                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 text-white">
                                <Heart size={18} fill="white" />
                            </span>

                            <span className="font-poppins text-lg font-semibold text-slate-800">
                                Flames Calculator
                            </span>
                        </div>

                        <p className="mt-4 font-inter text-sm leading-relaxed text-slate-500">
                            The definitive free flames calculator by name. A modern take on
                            the classic love game — fun, fast and endlessly shareable.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                        <FooterLink label="About" href="/about" testid="footer-about" />
                        <FooterLink label="Privacy Policy" href="/privacy-policy" testid="footer-privacy" />
                        <FooterLink label="Disclaimer" href="/disclaimer" testid="footer-disclaimer" />
                        <FooterLink label="Terms" href="/terms-and-conditions" testid="footer-terms" />

                        <a
                            href="/contact"
                            data-testid="footer-contact"
                            className="flex items-center gap-1.5 font-inter text-sm text-slate-500 transition-colors hover:text-pink-600"
                        >
                            <Mail size={14} />
                            Contact
                        </a>
                    </div>
                </div>

                <div className="mt-12 border-t border-slate-100 pt-6 text-center">
                    <p className="font-inter text-sm text-slate-400">
                        © {new Date().getFullYear()} Flames Calculator. Made with{" "}
                        <Heart
                            size={12}
                            className="inline text-pink-500"
                            fill="#ff2e93"
                        />{" "}
                        for the classic FLAMES game.
                    </p>
                </div>
            </div>
        </footer>
    );
};