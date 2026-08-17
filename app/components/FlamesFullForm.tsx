import Link from "next/link";

export const FlamesFullForm = () => {
    return (
        <section id="flames-full-form" className="bg-white py-24">
            <div className="mx-auto max-w-4xl px-5">
                <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                    Full form explained
                </p>

                <h2 className="mt-4 font-poppins text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                    What is the full form of FLAMES?
                </h2>

                <div className="mt-8 space-y-5 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    <p>
                        The <strong className="font-semibold text-slate-800">full form of FLAMES</strong> is
                        an acronym where each letter represents a possible relationship
                        outcome between two people. The six letters stand
                        for: <strong className="font-semibold text-slate-800">F</strong> — Friends,{" "}
                        <strong className="font-semibold text-slate-800">L</strong> — Love,{" "}
                        <strong className="font-semibold text-slate-800">A</strong> — Affection,{" "}
                        <strong className="font-semibold text-slate-800">M</strong> — Marriage,{" "}
                        <strong className="font-semibold text-slate-800">E</strong> — Enemies, and{" "}
                        <strong className="font-semibold text-slate-800">S</strong> — Soulmates.
                    </p>

                    <p>
                        In the original 1990s classroom version of the game that spread
                        through schools in India, the Philippines, and Southeast Asia, the
                        letter <strong className="font-semibold text-slate-800">S stood for Siblings</strong> instead
                        of Soulmates. Modern online calculators, including ours, typically
                        use Soulmates because it provides a more meaningful sixth outcome
                        for people testing romantic compatibility. Some versions allow you
                        to switch between the classic and modern interpretations.
                    </p>

                    <p>
                        Understanding the{" "}
                        <strong className="font-semibold text-slate-800">FLAMES acronym meaning</strong> is
                        the first step to playing the game correctly. Each outcome carries
                        a distinct emotional weight — from the loyal warmth of Friendship
                        to the cosmic, once-in-a-lifetime energy of Soulmates. The result
                        depends entirely on the mathematical letter-counting algorithm, not
                        on personal opinions or external factors.
                    </p>
                </div>

                {/* Quick-reference table */}
                <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200">
                    <table className="w-full text-left font-inter text-sm sm:text-base">
                        <thead>
                            <tr className="bg-gradient-to-r from-pink-50 to-purple-50">
                                <th className="px-5 py-3.5 font-poppins font-semibold text-slate-900">Letter</th>
                                <th className="px-5 py-3.5 font-poppins font-semibold text-slate-900">Full Form</th>
                                <th className="hidden px-5 py-3.5 font-poppins font-semibold text-slate-900 sm:table-cell">What It Means</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-pink-50/40 transition-colors">
                                <td className="px-5 py-3 font-bold text-blue-600">F</td>
                                <td className="px-5 py-3 font-medium text-slate-800">Friends</td>
                                <td className="hidden px-5 py-3 text-slate-600 sm:table-cell">A warm bond of trust, shared humor, and loyalty</td>
                            </tr>
                            <tr className="hover:bg-pink-50/40 transition-colors">
                                <td className="px-5 py-3 font-bold text-pink-600">L</td>
                                <td className="px-5 py-3 font-medium text-slate-800">Love</td>
                                <td className="hidden px-5 py-3 text-slate-600 sm:table-cell">Deep romantic chemistry and passionate devotion</td>
                            </tr>
                            <tr className="hover:bg-pink-50/40 transition-colors">
                                <td className="px-5 py-3 font-bold text-orange-600">A</td>
                                <td className="px-5 py-3 font-medium text-slate-800">Affection</td>
                                <td className="hidden px-5 py-3 text-slate-600 sm:table-cell">Gentle caring warmth and tender emotional safety</td>
                            </tr>
                            <tr className="hover:bg-pink-50/40 transition-colors">
                                <td className="px-5 py-3 font-bold text-purple-600">M</td>
                                <td className="px-5 py-3 font-medium text-slate-800">Marriage</td>
                                <td className="hidden px-5 py-3 text-slate-600 sm:table-cell">A harmonious, lifelong commitment and partnership</td>
                            </tr>
                            <tr className="hover:bg-pink-50/40 transition-colors">
                                <td className="px-5 py-3 font-bold text-red-600">E</td>
                                <td className="px-5 py-3 font-medium text-slate-800">Enemies</td>
                                <td className="hidden px-5 py-3 text-slate-600 sm:table-cell">Fiery friction, contrasting energies, hidden curiosity</td>
                            </tr>
                            <tr className="hover:bg-pink-50/40 transition-colors">
                                <td className="px-5 py-3 font-bold text-violet-600">S</td>
                                <td className="px-5 py-3 font-medium text-slate-800">Soulmates / Siblings</td>
                                <td className="hidden px-5 py-3 text-slate-600 sm:table-cell">Cosmic connection (modern) or familial bond (classic)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <p className="mt-6 font-inter text-sm text-slate-500">
                    Want the full mathematical breakdown?{" "}
                    <Link href="/flames-calculator-guide" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                        Read our complete FLAMES calculator guide
                    </Link>.
                </p>
            </div>
        </section>
    );
};
