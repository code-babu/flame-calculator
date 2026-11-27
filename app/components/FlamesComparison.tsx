import Link from "next/link";
import { Shield, Zap, Sparkles } from "lucide-react";

const PERCENTAGES = [
    { letter: "S", label: "Soulmates", pct: "100%", accent: "#6d28d9", tint: "#f5f3ff", border: "#ddd6fe" },
    { letter: "L", label: "Love", pct: "90%", accent: "#be185d", tint: "#fff1f2", border: "#fecdd3" },
    { letter: "M", label: "Marriage", pct: "85%", accent: "#7e22ce", tint: "#faf5ff", border: "#e9d5ff" },
    { letter: "A", label: "Affection", pct: "75%", accent: "#b45309", tint: "#fffbeb", border: "#fde68a" },
    { letter: "F", label: "Friends", pct: "65%", accent: "#1d4ed8", tint: "#eff6ff", border: "#bfdbfe" },
    { letter: "E", label: "Enemies", pct: "35%", accent: "#dc2626", tint: "#fef2f2", border: "#fecaca" },
] as const;

export const FlamesComparison = () => {
    return (
        <section id="flames-vs-others" className="border-t border-[#fecdd3] bg-white py-20">
            <div className="mx-auto max-w-5xl px-6">
                <div className="max-w-3xl">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                        Method comparison
                    </p>

                    <h2 className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl">
                        FLAMES percentage vs astrology &amp; love meters
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#6d283d]">
                        While Vedic astrology requires birth dates and times, FLAMES uses pure letter cancellation between two names.
                    </p>
                </div>

                {/* Percentage Score Mapping */}
                <div className="mt-8 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-6">
                    <h3 className="text-base font-medium text-[#260917]">
                        FLAMES percentage conversion benchmark
                    </h3>
                    <p className="mt-1 text-sm text-[#6d283d]">
                        Standard score equivalents for each qualitative FLAMES outcome:
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                        {PERCENTAGES.map((score) => (
                            <div
                                key={score.letter}
                                className="flex flex-col items-center rounded-lg border p-3 text-center"
                                style={{
                                    backgroundColor: score.tint,
                                    borderColor: score.border,
                                }}
                            >
                                <span
                                    className="font-serif-display text-2xl font-medium"
                                    style={{ color: score.accent }}
                                >
                                    {score.letter}
                                </span>
                                <span className="mt-0.5 text-xs text-[#6d283d]">{score.label}</span>
                                <span
                                    className="mt-1 font-mono text-sm font-medium tabular-nums"
                                    style={{ color: score.accent }}
                                >
                                    {score.pct}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Comparison table */}
                <div className="mt-8 overflow-hidden rounded-xl border border-[#fecdd3] bg-white">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead>
                                <tr className="border-b border-[#fecdd3] bg-[#fff1f2]">
                                    <th className="px-5 py-3.5 font-medium text-[#260917]">Feature</th>
                                    <th className="bg-[#ffe4e6] px-5 py-3.5 font-medium text-[#be185d]">FLAMES Calculator</th>
                                    <th className="px-5 py-3.5 font-medium text-[#260917]">Love % meters</th>
                                    <th className="px-5 py-3.5 font-medium text-[#260917]">Numerology</th>
                                    <th className="hidden px-5 py-3.5 font-medium text-[#260917] sm:table-cell">Astrology Kundli</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#ffe4e6] tabular-nums">
                                <tr className="hover:bg-[#fff5f6]">
                                    <td className="px-5 py-3.5 font-medium text-[#260917]">Input needed</td>
                                    <td className="bg-[#fff1f2]/60 px-5 py-3.5 font-medium text-[#be185d]">2 names only</td>
                                    <td className="px-5 py-3.5 text-[#6d283d]">2 names</td>
                                    <td className="px-5 py-3.5 text-[#6d283d]">Names + DOB</td>
                                    <td className="hidden px-5 py-3.5 text-[#6d283d] sm:table-cell">Birth time &amp; place</td>
                                </tr>
                                <tr className="hover:bg-[#fff5f6]">
                                    <td className="px-5 py-3.5 font-medium text-[#260917]">Outcome type</td>
                                    <td className="bg-[#fff1f2]/60 px-5 py-3.5 font-medium text-[#be185d]">6 specific bonds</td>
                                    <td className="px-5 py-3.5 text-[#6d283d]">0–100% score</td>
                                    <td className="px-5 py-3.5 text-[#6d283d]">Life path number</td>
                                    <td className="hidden px-5 py-3.5 text-[#6d283d] sm:table-cell">36 Gunas score</td>
                                </tr>
                                <tr className="hover:bg-[#fff5f6]">
                                    <td className="px-5 py-3.5 font-medium text-[#260917]">Speed</td>
                                    <td className="bg-[#fff1f2]/60 px-5 py-3.5 font-medium text-[#260917]">Instant</td>
                                    <td className="px-5 py-3.5 text-[#6d283d]">Instant</td>
                                    <td className="px-5 py-3.5 text-[#6d283d]">1–2 mins</td>
                                    <td className="hidden px-5 py-3.5 text-[#6d283d] sm:table-cell">5–10 mins</td>
                                </tr>
                                <tr className="hover:bg-[#fff5f6]">
                                    <td className="px-5 py-3.5 font-medium text-[#260917]">Calculation logic</td>
                                    <td className="bg-[#fff1f2]/60 px-5 py-3.5 font-medium text-[#260917]">Letter elimination</td>
                                    <td className="px-5 py-3.5 text-[#6d283d]">Random / hash</td>
                                    <td className="px-5 py-3.5 text-[#6d283d]">Digit reduction</td>
                                    <td className="hidden px-5 py-3.5 text-[#6d283d] sm:table-cell">Planetary charts</td>
                                </tr>
                                <tr className="hover:bg-[#fff5f6]">
                                    <td className="px-5 py-3.5 font-medium text-[#260917]">Repeatability</td>
                                    <td className="bg-[#fff1f2]/60 px-5 py-3.5 font-medium text-[#16a34a]">100% deterministic</td>
                                    <td className="px-5 py-3.5 text-[#dc2626]">Often random</td>
                                    <td className="px-5 py-3.5 text-[#16a34a]">Consistent</td>
                                    <td className="hidden px-5 py-3.5 text-[#16a34a] sm:table-cell">Consistent</td>
                                </tr>
                                <tr className="hover:bg-[#fff5f6]">
                                    <td className="px-5 py-3.5 font-medium text-[#260917]">Purpose</td>
                                    <td className="bg-[#fff1f2]/60 px-5 py-3.5 text-[#260917]">Nostalgic paper game</td>
                                    <td className="px-5 py-3.5 text-[#6d283d]">Casual novelty</td>
                                    <td className="px-5 py-3.5 text-[#6d283d]">Numerology symbolism</td>
                                    <td className="hidden px-5 py-3.5 text-[#6d283d] sm:table-cell">Astrological system</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Takeaways */}
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-5">
                        <div className="flex items-center gap-2 text-sm font-medium text-[#260917]">
                            <Zap size={16} strokeWidth={1.5} className="text-[#be185d]" />
                            <span>Deterministic</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                            Identical names always return the exact same result without randomness.
                        </p>
                    </div>

                    <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-5">
                        <div className="flex items-center gap-2 text-sm font-medium text-[#260917]">
                            <Sparkles size={16} strokeWidth={1.5} className="text-[#7e22ce]" />
                            <span>Transparent math</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                            Watch every common letter crossed out and inspect the modulo trace.
                        </p>
                    </div>

                    <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-5">
                        <div className="flex items-center gap-2 text-sm font-medium text-[#260917]">
                            <Shield size={16} strokeWidth={1.5} className="text-[#047857]" />
                            <span>Zero data logging</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#6d283d]">
                            No emails, accounts, or server storage required to run calculations.
                        </p>
                    </div>
                </div>

                <p className="mt-8 text-sm text-[#6d283d]">
                    For traditional astrological compatibility, explore{" "}
                    <Link href="/gun-milan" className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]">
                        Gun Milan horoscope matching
                    </Link>{" "}
                    or read our guide on{" "}
                    <Link href="/name-matching-for-marriage" className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]">
                        name matching for marriage
                    </Link>
                </p>
            </div>
        </section>
    );
};
