import Link from "next/link";

export const FlamesComparison = () => {
    return (
        <section id="flames-vs-others" className="bg-gradient-to-b from-white to-pink-50/60 py-24">
            <div className="mx-auto max-w-4xl px-5">
                <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                    Comparison
                </p>

                <h2 className="mt-4 font-poppins text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                    FLAMES vs other love calculators
                </h2>

                <div className="mt-8 space-y-5 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    <p>
                        There are many ways to test <strong className="font-semibold text-slate-800">name compatibility</strong> online,
                        from numerology-based love calculators to horoscope matching systems.
                        Here is how the <strong className="font-semibold text-slate-800">FLAMES game</strong> compares
                        to other popular compatibility methods.
                    </p>
                </div>

                {/* Comparison table */}
                <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left font-inter text-sm">
                            <thead>
                                <tr className="bg-gradient-to-r from-pink-50 to-purple-50">
                                    <th className="px-4 py-3.5 font-poppins font-semibold text-slate-900 sm:px-5">Feature</th>
                                    <th className="px-4 py-3.5 font-poppins font-semibold text-pink-600 sm:px-5">FLAMES</th>
                                    <th className="px-4 py-3.5 font-poppins font-semibold text-slate-900 sm:px-5">Love %</th>
                                    <th className="px-4 py-3.5 font-poppins font-semibold text-slate-900 sm:px-5">Numerology</th>
                                    <th className="hidden px-4 py-3.5 font-poppins font-semibold text-slate-900 sm:table-cell sm:px-5">Horoscope</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                <tr className="hover:bg-pink-50/40 transition-colors">
                                    <td className="px-4 py-3 font-medium text-slate-800 sm:px-5">Input needed</td>
                                    <td className="px-4 py-3 text-pink-600 font-medium sm:px-5">Two names</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Two names</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Full name + DOB</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">Birth date/time/place</td>
                                </tr>
                                <tr className="hover:bg-pink-50/40 transition-colors">
                                    <td className="px-4 py-3 font-medium text-slate-800 sm:px-5">Result type</td>
                                    <td className="px-4 py-3 text-pink-600 font-medium sm:px-5">6 outcomes</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">0-100%</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Life path match</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">36 Gunas</td>
                                </tr>
                                <tr className="hover:bg-pink-50/40 transition-colors">
                                    <td className="px-4 py-3 font-medium text-slate-800 sm:px-5">Calculation time</td>
                                    <td className="px-4 py-3 text-pink-600 font-medium sm:px-5">Instant</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Instant</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">1-2 minutes</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">5-10 minutes</td>
                                </tr>
                                <tr className="hover:bg-pink-50/40 transition-colors">
                                    <td className="px-4 py-3 font-medium text-slate-800 sm:px-5">Algorithm</td>
                                    <td className="px-4 py-3 text-pink-600 font-medium sm:px-5">Letter cancellation</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Random/hash</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Number reduction</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">Planetary positions</td>
                                </tr>
                                <tr className="hover:bg-pink-50/40 transition-colors">
                                    <td className="px-4 py-3 font-medium text-slate-800 sm:px-5">Consistency</td>
                                    <td className="px-4 py-3 text-pink-600 font-medium sm:px-5">✓ Always same</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">✗ Often random</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">✓ Always same</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">✓ Always same</td>
                                </tr>
                                <tr className="hover:bg-pink-50/40 transition-colors">
                                    <td className="px-4 py-3 font-medium text-slate-800 sm:px-5">Privacy</td>
                                    <td className="px-4 py-3 text-pink-600 font-medium sm:px-5">✓ Names only</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">✓ Names only</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">✗ Personal data</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">✗ Personal data</td>
                                </tr>
                                <tr className="hover:bg-pink-50/40 transition-colors">
                                    <td className="px-4 py-3 font-medium text-slate-800 sm:px-5">Sign-up required</td>
                                    <td className="px-4 py-3 text-pink-600 font-medium sm:px-5">✓ No</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Varies</td>
                                    <td className="px-4 py-3 text-slate-600 sm:px-5">Often yes</td>
                                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell sm:px-5">Often yes</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-8 space-y-4 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    <p>
                        The FLAMES calculator stands out for its <strong className="font-semibold text-slate-800">simplicity
                        and transparency</strong>. Unlike percentage-based love calculators
                        that often use random number generators, the FLAMES algorithm is
                        deterministic — the same two names will always produce the same
                        result. This mathematical consistency is what makes the game feel
                        fair and trustworthy, even though it&apos;s designed purely for
                        entertainment.
                    </p>

                    <p>
                        For traditional compatibility testing, explore our{" "}
                        <Link href="/gun-milan" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                            Gun Milan horoscope matching
                        </Link>{" "}
                        tool or{" "}
                        <Link href="/name-matching-for-marriage" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                            name matching for marriage
                        </Link>{" "}
                        guide.
                    </p>
                </div>
            </div>
        </section>
    );
};
