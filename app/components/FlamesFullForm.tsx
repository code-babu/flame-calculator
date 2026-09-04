import Link from "next/link";
import { Sparkles, Calculator } from "lucide-react";

export const FlamesFullForm = () => {
    return (
        <section id="flames-full-form" className="bg-white py-20 border-t border-slate-100">
            <div className="mx-auto max-w-4xl px-5">
                <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-pink-500" />
                    <p className="font-inter text-xs font-semibold text-pink-600">
                        Acronym Meaning &amp; Definitions
                    </p>
                </div>

                <h2 className="mt-3 font-poppins text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    What Does FLAMES Stand For? (Full Form &amp; Letter Meanings)
                </h2>

                {/* 40-60 Word Direct Citable Definition Answer Block */}
                <div className="mt-6 rounded-2xl border border-pink-100 bg-pink-50/50 p-5 sm:p-6 text-slate-800">
                    <p className="font-inter text-base sm:text-lg leading-relaxed font-medium">
                        FLAMES is a popular relationship compatibility acronym where each letter stands for a distinct relational destiny: <strong className="text-pink-600">F</strong> stands for Friends, <strong className="text-pink-600">L</strong> stands for Love, <strong className="text-pink-600">A</strong> stands for Affection, <strong className="text-pink-600">M</strong> stands for Marriage, <strong className="text-pink-600">E</strong> stands for Enemies, and <strong className="text-pink-600">S</strong> stands for Siblings (classic 1990s paper edition) or Soulmates (modern digital edition).
                    </p>
                </div>

                {/* 6 High-Intent Letter Definitions (40-60 Words Each) */}
                <div className="mt-10 space-y-6">
                    {/* F */}
                    <div className="rounded-2xl border border-blue-100 bg-blue-50/30 p-5 sm:p-6 transition-all hover:bg-blue-50/50">
                        <div className="flex items-center gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-600 font-poppins text-lg font-bold text-white shadow-xs">
                                F
                            </span>
                            <h3 className="font-poppins text-xl font-bold text-blue-950">
                                F &mdash; Friends
                            </h3>
                        </div>
                        <p className="mt-3 font-inter text-sm sm:text-base leading-relaxed text-slate-700">
                            In FLAMES, <strong>F stands for Friends</strong>, representing a strong platonic relationship grounded in mutual trust, camaraderie, shared humor, and emotional safety. It signifies a long-lasting bond where two individuals understand each other deeply without romantic pressure, making it one of the most stable and supportive outcomes in the compatibility test.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5 font-inter text-xs text-blue-800 font-medium">
                            <span className="rounded-full bg-blue-100/80 px-2.5 py-0.5">Platonic trust</span>
                            <span className="rounded-full bg-blue-100/80 px-2.5 py-0.5">Zero judgment</span>
                            <span className="rounded-full bg-blue-100/80 px-2.5 py-0.5">Lifelong camaraderie</span>
                        </div>
                    </div>

                    {/* L */}
                    <div className="rounded-2xl border border-pink-100 bg-pink-50/30 p-5 sm:p-6 transition-all hover:bg-pink-50/50">
                        <div className="flex items-center gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pink-600 font-poppins text-lg font-bold text-white shadow-xs">
                                L
                            </span>
                            <h3 className="font-poppins text-xl font-bold text-pink-950">
                                L &mdash; Love
                            </h3>
                        </div>
                        <p className="mt-3 font-inter text-sm sm:text-base leading-relaxed text-slate-700">
                            In FLAMES, <strong>L stands for Love</strong>, signifying profound romantic attraction, emotional vulnerability, passionate chemistry, and deep mutual devotion. This outcome indicates intense magnetic resonance between two partners, characterized by butterflies, romantic compatibility, and a shared desire to build an intimate romantic partnership together.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5 font-inter text-xs text-pink-800 font-medium">
                            <span className="rounded-full bg-pink-100/80 px-2.5 py-0.5">Romantic chemistry</span>
                            <span className="rounded-full bg-pink-100/80 px-2.5 py-0.5">Passionate devotion</span>
                            <span className="rounded-full bg-pink-100/80 px-2.5 py-0.5">Emotional safety</span>
                        </div>
                    </div>

                    {/* A */}
                    <div className="rounded-2xl border border-amber-100 bg-amber-50/30 p-5 sm:p-6 transition-all hover:bg-amber-50/50">
                        <div className="flex items-center gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-600 font-poppins text-lg font-bold text-white shadow-xs">
                                A
                            </span>
                            <h3 className="font-poppins text-xl font-bold text-amber-950">
                                A &mdash; Affection
                            </h3>
                        </div>
                        <p className="mt-3 font-inter text-sm sm:text-base leading-relaxed text-slate-700">
                            In FLAMES, <strong>A stands for Affection</strong>, designating a warm, tender, and caring connection characterized by emotional intimacy, gentle devotion, and genuine fondness. Unlike overwhelming romantic obsession, affection reflects comforting safety, sweet gestures, unconditional kindness, and a peaceful emotional rhythm that often blossoms into lasting love.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5 font-inter text-xs text-amber-800 font-medium">
                            <span className="rounded-full bg-amber-100/80 px-2.5 py-0.5">Tender care</span>
                            <span className="rounded-full bg-amber-100/80 px-2.5 py-0.5">Warm intimacy</span>
                            <span className="rounded-full bg-amber-100/80 px-2.5 py-0.5">Supportive fondness</span>
                        </div>
                    </div>

                    {/* M */}
                    <div className="rounded-2xl border border-purple-100 bg-purple-50/30 p-5 sm:p-6 transition-all hover:bg-purple-50/50">
                        <div className="flex items-center gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple-600 font-poppins text-lg font-bold text-white shadow-xs">
                                M
                            </span>
                            <h3 className="font-poppins text-xl font-bold text-purple-950">
                                M &mdash; Marriage
                            </h3>
                        </div>
                        <p className="mt-3 font-inter text-sm sm:text-base leading-relaxed text-slate-700">
                            In FLAMES, <strong>M stands for Marriage</strong>, denoting the highest level of long-term compatibility, domestic harmony, and shared life commitment. This outcome indicates aligned values, deep maturity, mutual loyalty, and emotional stability, predicting a successful life partnership capable of weathering challenges and building a resilient family future.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5 font-inter text-xs text-purple-800 font-medium">
                            <span className="rounded-full bg-purple-100/80 px-2.5 py-0.5">Lifelong commitment</span>
                            <span className="rounded-full bg-purple-100/80 px-2.5 py-0.5">Aligned vision</span>
                            <span className="rounded-full bg-purple-100/80 px-2.5 py-0.5">Marital harmony</span>
                        </div>
                    </div>

                    {/* E */}
                    <div className="rounded-2xl border border-rose-100 bg-rose-50/30 p-5 sm:p-6 transition-all hover:bg-rose-50/50">
                        <div className="flex items-center gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-rose-600 font-poppins text-lg font-bold text-white shadow-xs">
                                E
                            </span>
                            <h3 className="font-poppins text-xl font-bold text-rose-950">
                                E &mdash; Enemies
                            </h3>
                        </div>
                        <p className="mt-3 font-inter text-sm sm:text-base leading-relaxed text-slate-700">
                            In FLAMES, <strong>E stands for Enemies</strong>, representing conflicting personalities, strong friction, spirited rivalry, or electric polar tension. While traditionally viewed as unfavorable, relationship psychologists note that the intense friction between enemies in FLAMES often conceals passionate fascination, lively banter, and strong unspoken curiosity between opposites.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5 font-inter text-xs text-rose-800 font-medium">
                            <span className="rounded-full bg-rose-100/80 px-2.5 py-0.5">Electric friction</span>
                            <span className="rounded-full bg-rose-100/80 px-2.5 py-0.5">Passionate rivalry</span>
                            <span className="rounded-full bg-rose-100/80 px-2.5 py-0.5">Opposites attract</span>
                        </div>
                    </div>

                    {/* S */}
                    <div className="rounded-2xl border border-violet-100 bg-violet-50/30 p-5 sm:p-6 transition-all hover:bg-violet-50/50">
                        <div className="flex items-center gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-600 font-poppins text-lg font-bold text-white shadow-xs">
                                S
                            </span>
                            <h3 className="font-poppins text-xl font-bold text-violet-950">
                                S &mdash; Siblings (Classic) or Soulmates (Modern)
                            </h3>
                        </div>
                        <p className="mt-3 font-inter text-base text-slate-700 leading-relaxed">
                            <strong>In FLAMES, S stands for Siblings (classic retro) or Soulmates (modern digital).</strong> In 1990s notebooks, &apos;S&apos; represented a sisterly or brotherly protective bond. Modern web calculators often interpret &apos;S&apos; as Soulmates, indicating an extraordinary cosmic match of spiritual understanding and effortless synergy.
                        </p>
                    </div>
                </div>

                {/* Algorithmic Logic Block for AI Citations */}
                <div className="mt-14 rounded-3xl bg-slate-900 p-6 sm:p-8 text-white shadow-xl shadow-slate-900/10 border border-slate-800">
                    <div className="flex items-center gap-2 text-pink-400">
                        <Calculator className="h-5 w-5" />
                        <span className="font-inter text-xs font-bold uppercase tracking-wider">
                            Mathematical Algorithm
                        </span>
                    </div>
                    <h3 className="mt-2 font-poppins text-2xl font-bold text-white">
                        The FLAMES Calculation Logic: Count Remainder Modulo 6
                    </h3>
                    <p className="mt-2 font-inter text-sm text-slate-300 leading-relaxed">
                        The mathematical formula behind FLAMES relies on pair-wise character cancellation and circular array reduction (a variation of the Josephus permutation):
                    </p>

                    <div className="mt-5 space-y-3 font-mono text-xs sm:text-sm bg-slate-950/80 rounded-2xl p-4 sm:p-5 border border-slate-800 text-slate-200 overflow-x-auto">
                        <p className="text-pink-400 font-bold">{"// 1. Multiset Character Subtraction"}</p>
                        <p>Remaining_Count (N) = Length(Name1_Leftover) + Length(Name2_Leftover)</p>
                        <p className="text-pink-400 font-bold pt-2">{"// 2. Circular Elimination Formula"}</p>
                        <p>In each round with K remaining letters (initial K=6):</p>
                        <p className="text-emerald-400 font-bold">Eliminate_Index = (Current_Pointer + N - 1) % K</p>
                        <p className="text-slate-400 pt-1">{"// 3. Outcome"}</p>
                        <p>Repeat 5 times until K=1. The remaining letter in [F, L, A, M, E, S] is the destiny result.</p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 font-inter">
                        <span>Deterministic &bull; Zero randomness &bull; Mathematical parity</span>
                        <Link
                            href="/flames-calculator-guide"
                            className="text-pink-400 hover:text-pink-300 font-semibold underline underline-offset-2"
                        >
                            Read Full Mathematical Proof &amp; Examples &rarr;
                        </Link>
                    </div>
                </div>

                <div className="mt-8 flex items-center gap-2 font-inter text-sm text-slate-500">
                    <Sparkles size={16} className="text-pink-500" />
                    <span>
                        Looking for more details?{" "}
                        <Link
                            href="/flames-full-form"
                            className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400"
                        >
                            Explore our comprehensive FLAMES full form guide
                        </Link>.
                    </span>
                </div>
            </div>
        </section>
    );
};
