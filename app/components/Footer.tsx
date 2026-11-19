import Link from "next/link";
import { Heart, Mail, Sparkles, BookOpen, ShieldCheck } from "lucide-react";
export const Footer = () => {
    return (
        <footer className="border-t border-slate-100 bg-white px-5 py-14">
            <div className="mx-auto max-w-6xl">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand & About */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 text-white shadow-md">
                                <Heart size={18} fill="white" />
                            </span>
                            <span className="font-poppins text-lg font-bold text-slate-800">
                                FLAMES Calculator
                            </span>
                        </Link>
                        <p className="font-inter text-sm leading-relaxed text-slate-500">
                            The definitive free FLAMES relationship and love compatibility calculator by name. Relive the classic 90s notebook game with instant, transparent step-by-step calculations.
                        </p>
                        <div className="pt-2 text-xs text-slate-400">
                            <p>For entertainment and novelty purposes only.</p>
                        </div>
                    </div>
                    {/* Column 1: Games & Calculators */}
                    <div>
                        <h3 className="flex items-center gap-1.5 font-poppins text-sm font-semibold uppercase tracking-wider text-slate-900">
                            <Sparkles size={14} className="text-pink-500" /> Games &amp; Tools
                        </h3>
                        <ul className="mt-4 space-y-2.5 font-inter text-sm text-slate-600">
                            <li>
                                <Link href="/" className="transition-colors hover:text-pink-600">
                                    FLAMES Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/love-calculator-by-name" className="font-semibold text-rose-600 transition-colors hover:text-rose-700">
                                    Love Calculator by Name
                                </Link>
                            </li>
                            <li>
                                <Link href="/couple-name-combiner" className="font-semibold text-pink-600 transition-colors hover:text-pink-700">
                                    Couple Name Combiner
                                </Link>
                            </li>
                            <li>
                                <Link href="/nakshatra-calculator" className="font-semibold text-indigo-600 transition-colors hover:text-indigo-700">
                                    Nakshatra Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/kundali-matching" className="font-semibold text-rose-600 transition-colors hover:text-rose-700">
                                    Kundali Matching (36 Gunas)
                                </Link>
                            </li>
                            <li>
                                <Link href="/manglik-dosha-calculator" className="font-semibold text-red-600 transition-colors hover:text-red-700">
                                    Manglik Dosha Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/flames-percentage-calculator" className="font-semibold text-pink-600 transition-colors hover:text-pink-700">
                                    FLAMES Percentage Meter
                                </Link>
                            </li>
                            <li>
                                <Link href="/lucky-number-calculator" className="font-semibold text-amber-600 transition-colors hover:text-amber-700">
                                    Lucky Number &amp; Mulank
                                </Link>
                            </li>
                            <li>
                                <Link href="/lucky-name-numerology-calculator" className="font-semibold text-blue-600 transition-colors hover:text-blue-700">
                                    Lucky Name Numerology
                                </Link>
                            </li>
                            <li>
                                <Link href="/mobile-number-numerology-calculator" className="font-semibold text-emerald-600 transition-colors hover:text-emerald-700">
                                    Mobile Numerology
                                </Link>
                            </li>
                            <li>
                                <Link href="/d9-navamsa-chart-calculator" className="font-semibold text-purple-600 transition-colors hover:text-purple-700">
                                    D9 Navamsa Chart
                                </Link>
                            </li>
                            <li>
                                <Link href="/#calculator" className="transition-colors hover:text-pink-600">
                                    FLAMES Game Online
                                </Link>
                            </li>
                            <li>
                                <Link href="/name-matching-for-marriage" className="transition-colors hover:text-pink-600">
                                    Name Matching for Marriage
                                </Link>
                            </li>
                            <li>
                                <Link href="/gun-milan" className="transition-colors hover:text-pink-600">
                                    Gun Milan Horoscope Matching
                                </Link>
                            </li>
                            <li>
                                <Link href="/whatsapp-dare-games" className="font-semibold text-purple-600 transition-colors hover:text-purple-700">
                                    WhatsApp Dare Games with Answers
                                </Link>
                            </li>
                            <li>
                                <Link href="/best-friend-test-questions" className="transition-colors hover:text-pink-600">
                                    Best Friend Test Questions
                                </Link>
                            </li>
                        </ul>
                    </div>
                    {/* Column 2: Guides & Rules */}
                    <div>
                        <h3 className="flex items-center gap-1.5 font-poppins text-sm font-semibold uppercase tracking-wider text-slate-900">
                            <BookOpen size={14} className="text-pink-500" /> Guides &amp; Tutorials
                        </h3>
                        <ul className="mt-4 space-y-2.5 font-inter text-sm text-slate-600">
                            <li>
                                <Link href="/guides" className="font-semibold text-purple-600 transition-colors hover:text-purple-700">
                                    All Guides &amp; Resources Library
                                </Link>
                            </li>
                            <li>
                                <Link href="/flames-full-form" className="transition-colors hover:text-pink-600">
                                    FLAMES Full Form &amp; Meaning
                                </Link>
                            </li>
                            <li>
                                <Link href="/how-to-play-flames" className="transition-colors hover:text-pink-600">
                                    How to Play FLAMES with Names
                                </Link>
                            </li>
                            <li>
                                <Link href="/flames-calculator-guide" className="transition-colors hover:text-pink-600">
                                    FLAMES Rules &amp; Math Guide
                                </Link>
                            </li>
                            <li>
                                <Link href="/true-love-test-on-paper" className="transition-colors hover:text-pink-600">
                                    True Love Test on Paper
                                </Link>
                            </li>
                            <li>
                                <Link href="/name-compatibility-game" className="transition-colors hover:text-pink-600">
                                    Retro Name Compatibility Games
                                </Link>
                            </li>
                        </ul>
                    </div>
                    {/* Column 3: Quizzes & Legal */}
                    <div>
                        <h3 className="flex items-center gap-1.5 font-poppins text-sm font-semibold uppercase tracking-wider text-slate-900">
                            <ShieldCheck size={14} className="text-pink-500" /> Information &amp; Legal
                        </h3>
                        <ul className="mt-4 space-y-2.5 font-inter text-sm text-slate-600">
                                                        <li>
                                <Link href="/about" className="transition-colors hover:text-pink-600">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/author/danish-khan" className="transition-colors hover:text-pink-600">
                                    Author (Danish Khan)
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy-policy" className="transition-colors hover:text-pink-600">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/disclaimer" className="transition-colors hover:text-pink-600">
                                    Disclaimer
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms-and-conditions" className="transition-colors hover:text-pink-600">
                                    Terms &amp; Conditions
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="inline-flex items-center gap-1 transition-colors hover:text-pink-600">
                                    <Mail size={13} /> Contact Support
                                </Link>
                            </li>
                            <li className="pt-1 text-xs text-slate-500">
                                <span>Email: </span>
                                <a href="mailto:contact@flamecalculator.in" className="text-pink-600 hover:underline">
                                    contact@flamecalculator.in
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-100 pt-6 text-center">
                    <p className="font-inter text-sm text-slate-400">
                        © {new Date().getFullYear()} <Link href="/" className="hover:text-pink-600">FLAMES Calculator</Link>. Made with{" "}
                        <Heart
                            size={12}
                            className="inline text-pink-500"
                            fill="#ff2e93"
                        />{" "}
                        for love &amp; compatibility calculations.
                    </p>
                </div>
            </div>
        </footer>
    );
};