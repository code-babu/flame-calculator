import Link from "next/link";
import { Flame, Mail } from "lucide-react";
import { AdSenseMultiplex } from "@/components/ads";

export const Footer = () => {
    return (
        <>
            <div className="border-t border-[#fecdd3] bg-[#fff5f6] py-6">
                <AdSenseMultiplex className="my-0" />
            </div>
            <footer className="border-t border-rose-200/15 bg-[#1c0610] px-6 py-16 text-[#fecdd3]">
            <div className="mx-auto max-w-6xl">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand & Mission */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2.5">
                            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#be185d] text-white">
                                <Flame size={16} strokeWidth={1.75} />
                            </span>
                            <span className="text-base font-medium text-[#fff5f6]">
                                FLAMES Calculator
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed text-[#fda4af]/85">
                            The free FLAMES relationship, love compatibility, and astrology calculation suite.
                            Relive 90s notebook paper games with transparent, instant step-by-step results.
                        </p>
                        <div className="space-y-1 text-xs text-[#fda4af]/70">
                            <p>For entertainment and curiosity only.</p>
                            <p>
                                Support:{" "}
                                <a href="mailto:biosstyle909@gmail.com" className="text-[#fb7185] hover:underline">
                                    biosstyle909@gmail.com
                                </a>
                            </p>
                        </div>
                    </div>

                    {/* Column 2: Love & Relationship Games */}
                    <div>
                        <h3 className="text-sm font-medium text-[#fff5f6]">
                            Love &amp; relationship tools
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#fda4af]/85">
                            <li>
                                <Link href="/twin-flame-calculator" className="transition-colors hover:text-[#fff5f6]">
                                    Twin Flame &amp; Moon Phase
                                </Link>
                            </li>
                            <li>
                                <Link href="/love-calculator-by-name" className="transition-colors hover:text-[#fff5f6]">
                                    Love Calculator by Name
                                </Link>
                            </li>
                            <li>
                                <Link href="/" className="transition-colors hover:text-[#fff5f6]">
                                    FLAMES Calculator Online
                                </Link>
                            </li>
                            <li>
                                <Link href="/couple-name-combiner" className="transition-colors hover:text-[#fff5f6]">
                                    Couple Name Combiner
                                </Link>
                            </li>
                            <li>
                                <Link href="/flames-percentage-calculator" className="transition-colors hover:text-[#fff5f6]">
                                    FLAMES Percentage Meter
                                </Link>
                            </li>
                            <li>
                                <Link href="/name-matching-for-marriage" className="transition-colors hover:text-[#fff5f6]">
                                    Name Matching for Marriage
                                </Link>
                            </li>
                            <li>
                                <Link href="/whatsapp-dare-games" className="transition-colors hover:text-[#fff5f6]">
                                    WhatsApp Dare Games
                                </Link>
                            </li>
                            <li>
                                <Link href="/best-friend-test-questions" className="transition-colors hover:text-[#fff5f6]">
                                    Best Friend Test Questions
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Astrology & Numerology Tools */}
                    <div>
                        <h3 className="text-sm font-medium text-[#fff5f6]">
                            Astrology &amp; numbers
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#fda4af]/85">
                            <li>
                                <Link href="/kundali-matching" className="transition-colors hover:text-[#fff5f6]">
                                    Kundali Matching (36 Gunas)
                                </Link>
                            </li>
                            <li>
                                <Link href="/manglik-dosha-calculator" className="transition-colors hover:text-[#fff5f6]">
                                    Manglik Dosha Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/nakshatra-calculator" className="transition-colors hover:text-[#fff5f6]">
                                    Nakshatra Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/d9-navamsa-chart-calculator" className="transition-colors hover:text-[#fff5f6]">
                                    D9 Navamsa Chart
                                </Link>
                            </li>
                            <li>
                                <Link href="/lucky-number-calculator" className="transition-colors hover:text-[#fff5f6]">
                                    Lucky Number &amp; Mulank
                                </Link>
                            </li>
                            <li>
                                <Link href="/lucky-name-numerology-calculator" className="transition-colors hover:text-[#fff5f6]">
                                    Lucky Name Numerology
                                </Link>
                            </li>
                            <li>
                                <Link href="/mobile-number-numerology-calculator" className="transition-colors hover:text-[#fff5f6]">
                                    Mobile Numerology
                                </Link>
                            </li>
                            <li>
                                <Link href="/gun-milan" className="transition-colors hover:text-[#fff5f6]">
                                    Gun Milan Horoscope Match
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Guides, Resources & Legal */}
                    <div>
                        <h3 className="text-sm font-medium text-[#fff5f6]">
                            Guides &amp; company
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#fda4af]/85">
                            <li>
                                <Link href="/guides" className="transition-colors hover:text-[#fff5f6]">
                                    All Guides Library
                                </Link>
                            </li>
                            <li>
                                <Link href="/flames-full-form" className="transition-colors hover:text-[#fff5f6]">
                                    FLAMES Full Form &amp; Meaning
                                </Link>
                            </li>
                            <li>
                                <Link href="/how-to-play-flames" className="transition-colors hover:text-[#fff5f6]">
                                    How to Play FLAMES on Paper
                                </Link>
                            </li>
                            <li>
                                <Link href="/flames-vs-mash" className="transition-colors hover:text-[#fff5f6]">
                                    FLAMES vs MASH 90s Games
                                </Link>
                            </li>
                            <li>
                                <Link href="/author/danish-khan" className="transition-colors hover:text-[#fff5f6]">
                                    Author: Danish Khan
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="transition-colors hover:text-[#fff5f6]">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy-policy" className="transition-colors hover:text-[#fff5f6]">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#fff5f6]">
                                    <Mail size={14} strokeWidth={1.5} /> Contact Support
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="mt-12 border-t border-rose-200/10 pt-6 text-center">
                    <p className="text-xs text-[#fda4af]/65">
                        © {new Date().getFullYear()}{" "}
                        <Link href="/" className="hover:text-[#fff5f6]">
                            FLAMES Calculator
                        </Link>
                        . Deterministic name compatibility and 90s paper game tools.
                    </p>
                </div>
            </div>
        </footer>
        </>
    );
};
