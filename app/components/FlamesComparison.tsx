import Link from "next/link";
import { Check, X, Shield, Zap, Sparkles } from "lucide-react";

export const FlamesComparison = () => {
    return (
        <section id="flames-vs-others" className="bg-gradient-to-b from-white to-pink-50/60 py-20">
            <div className="mx-auto max-w-4xl px-5">
                <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-pink-500" />
                    <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                        Method Comparison
                    </p>
                </div>

                <h2 className="mt-3 font-poppins text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    FLAMES Calculator Percentage vs Astrology &amp; Love Meters
                </h2>

                <div className="mt-6 space-y-4 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    <p>
                        How does the <strong className="font-semibold text-slate-900">love calculator flames</strong> compare to a <strong className="font-semibold text-pink-600">flames percentage calculator</strong>, numerology, or <strong className="font-semibold text-slate-900">love flames by astrology</strong>? While astrology requires exact birth times, FLAMES uses pure alphanumeric letter cancellation.
                    </p>
                </div>

                {/* Percentage Score Mapping Table */}
                <div className="mt-8 rounded-2xl border border-pink-200/80 bg-gradient-to-r from-pink-50/70 via-white to-purple-50/70 p-5 sm:p-6 shadow-xs">
                    <h3 className="font-poppins text-base font-bold text-slate-900 sm:text-lg">
                        📊 FLAMES Calculator Percentage Conversion Score
                    </h3>
                    <p className="mt-1 font-inter text-xs text-slate-600 sm:text-sm">
                        Wondering how to convert qualitative FLAMES outcomes into percentage compatibility? Here is the standard score benchmark:
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                        {[
                            { letter: "S", label: "Soulmates", pct: "100%", color: "text-violet-700 bg-violet-50 border-violet-200" },
                            { letter: "L", label: "Love", pct: "90%", color: "text-pink-700 bg-pink-50 border-pink-200" },
                            { letter: "M", label: "Marriage", pct: "85%", color: "text-purple-700 bg-purple-50 border-purple-200" },
                            { letter: "A", label: "Affection", pct: "75%", color: "text-amber-700 bg-amber-50 border-amber-200" },
                            { letter: "F", label: "Friends", pct: "65%", color: "text-blue-700 bg-blue-50 border-blue-200" },
                            { letter: "E", label: "Enemies", pct: "35%", color: "text-red-700 bg-red-50 border-red-200" },
                        ].map((score) => (
                            <div key={score.letter} className={`flex flex-col items-center rounded-xl border p-3 text-center ${score.color}`}>
                                <span className="font-poppins text-xl font-bold">{score.letter}</span>
                                <span className="text-xs font-semibold">{score.label}</span>
                                <span className="mt-1 font-poppins text-sm font-extrabold">{score.pct}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Comparison table */}
                <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left font-inter text-xs sm:text-sm">
                            <thead>
                                <tr className="bg-gradient-to-r from-pink-50 to-purple-50">
                                    <th className="px-4 py-3.5 font-poppins font-semibold text-slate-900 sm:px-5">Feature</th>
                                    <th className="px-4 py-3.5 font-poppins font-bold text-pink-600 sm:px-5">FLAMES Calculator</th>
                                    <th className="px-4 py-3.5 font-poppins font-semibold text-slate-800 sm:px-5">Love % Meters</th>
                                    <th className="px-4 py-3.5 font-poppins font-semibold text-slate-800 sm:px-5">Numerology</th>
                                    <th className="hidden px-4 py-3.5 font-poppins font-semibold text-slate-800 sm:table-cell sm:px-5">Astrology Kundli</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                <tr className="hover:bg-pink-50/30 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-slate-800 sm:px-5">Input Needed</td>
                                    <td className="px-4 py-3 text-pink-600 font-bold sm:px-5">2 Names only</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">2 Names</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Names + DOB</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">Birth time &amp; place</td>
                                </tr>
                                <tr className="hover:bg-pink-50/30 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-slate-800 sm:px-5">Outcome Type</td>
                                    <td className="px-4 py-3 text-pink-600 font-bold sm:px-5">6 Specific Bonds</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">0-100% Score</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Life path #</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">36 Gunas Score</td>
                                </tr>
                                <tr className="hover:bg-pink-50/30 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-slate-800 sm:px-5">Speed</td>
                                    <td className="px-4 py-3 text-pink-600 font-bold sm:px-5">⚡ Instant</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">⚡ Instant</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">1-2 mins</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">5-10 mins</td>
                                </tr>
                                <tr className="hover:bg-pink-50/30 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-slate-800 sm:px-5">Calculation Logic</td>
                                    <td className="px-4 py-3 text-pink-600 font-bold sm:px-5">Letter Elimination</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Random / Hash</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Digit Reduction</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">Planetary Charts</td>
                                </tr>
                                <tr className="hover:bg-pink-50/30 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-slate-800 sm:px-5">Repeatable Consistency</td>
                                    <td className="px-4 py-3 text-emerald-600 font-bold sm:px-5">✓ 100% Deterministic</td>
                                    <td className="px-4 py-3 text-red-500 sm:px-5">✗ Often Random</td>
                                    <td className="px-4 py-3 text-emerald-600 sm:px-5">✓ Consistent</td>
                                    <td className="hidden px-4 py-3 text-emerald-600 sm:table-cell sm:px-5">✓ Consistent</td>
                                </tr>
                                <tr className="hover:bg-pink-50/30 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-slate-800 sm:px-5">Is It True / Scientific?</td>
                                    <td className="px-4 py-3 text-slate-700 font-semibold sm:px-5">Mathematical Fun Game</td>
                                    <td className="px-4 py-3 text-slate-500 sm:px-5">Casual Novelty</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Numerology Symbolism</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">Astrological System</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 3 Readability Takeaways */}
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs">
                        <div className="flex items-center gap-2 text-pink-600 font-poppins text-sm font-semibold">
                            <Zap size={16} />
                            <span>100% Deterministic</span>
                        </div>
                        <p className="mt-1 font-inter text-xs leading-relaxed text-slate-600">
                            Same names always yield the exact same outcome. Zero random pseudo-logic.
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs">
                        <div className="flex items-center gap-2 text-purple-600 font-poppins text-sm font-semibold">
                            <Sparkles size={16} />
                            <span>Transparent Math</span>
                        </div>
                        <p className="mt-1 font-inter text-xs leading-relaxed text-slate-600">
                            Watch every common letter get crossed out with instant live visual feedback.
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs">
                        <div className="flex items-center gap-2 text-emerald-600 font-poppins text-sm font-semibold">
                            <Shield size={16} />
                            <span>Zero Data Logging</span>
                        </div>
                        <p className="mt-1 font-inter text-xs leading-relaxed text-slate-600">
                            No emails, birthdates, phone numbers, or cookies required to calculate.
                        </p>
                    </div>
                </div>

                <div className="mt-8 font-inter text-sm text-slate-600 sm:text-base">
                    <p>
                        For traditional astrological compatibility, explore our{" "}
                        <Link href="/gun-milan" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                            Gun Milan horoscope matching
                        </Link>{" "}
                        or check out our guide on{" "}
                        <Link href="/name-matching-for-marriage" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                            name matching for marriage
                        </Link>.
                    </p>
                </div>
            </div>
        </section>
    );
};
