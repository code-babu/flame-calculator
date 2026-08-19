import Link from "next/link";
import { Info, Sparkles } from "lucide-react";

export const FlamesFullForm = () => {
    return (
        <section id="flames-full-form" className="bg-white py-20">
            <div className="mx-auto max-w-4xl px-5">
                <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-pink-500" />
                    <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                        Acronym Meaning
                    </p>
                </div>

                <h2 className="mt-3 font-poppins text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    What is the Full Form of FLAMES in Love Calculator?
                </h2>

                <div className="mt-6 space-y-4 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    <p>
                        In the <strong className="font-semibold text-slate-900">love calculator flames</strong> system, each letter of the acronym <strong className="text-pink-600">F-L-A-M-E-S</strong> stands for a unique relationship dimension:
                    </p>
                </div>

                {/* Highly readable letter cards / table */}
                <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="grid divide-y divide-slate-100">
                        {[
                            {
                                letter: "F",
                                word: "Friends",
                                color: "bg-blue-50 text-blue-700 border-blue-200",
                                desc: "A dependable bond built on trust, laughter, shared loyalty, and mutual support.",
                                tag: "Trust & Companionship",
                            },
                            {
                                letter: "L",
                                word: "Love",
                                color: "bg-pink-50 text-pink-700 border-pink-200",
                                desc: "Deep romantic attraction, emotional passion, butterflies, and strong devotion.",
                                tag: "Passionate Romance",
                            },
                            {
                                letter: "A",
                                word: "Affection",
                                color: "bg-amber-50 text-amber-700 border-amber-200",
                                desc: "Tender warmth, fondness, and gentle care — a sweet bond deeper than platonic friendship.",
                                tag: "Tenderness & Warmth",
                            },
                            {
                                letter: "M",
                                word: "Marriage",
                                color: "bg-purple-50 text-purple-700 border-purple-200",
                                desc: "Long-term commitment, harmonious partnership, and building a shared future together.",
                                tag: "Lifelong Union",
                            },
                            {
                                letter: "E",
                                word: "Enemies",
                                color: "bg-red-50 text-red-700 border-red-200",
                                desc: "Fiery friction, clashing personalities, intense rivalry, or secret undeniable curiosity.",
                                tag: "Electric Tension",
                            },
                            {
                                letter: "S",
                                word: "Soulmates (or Siblings)",
                                color: "bg-violet-50 text-violet-700 border-violet-200",
                                desc: "Cosmic resonance where two people feel destined to meet (modern) or family-like kinship (classic).",
                                tag: "Cosmic Connection",
                            },
                        ].map((item) => (
                            <div
                                key={item.letter}
                                className="flex flex-col gap-3 p-4 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                            >
                                <div className="flex items-center gap-4">
                                    <span
                                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-poppins text-xl font-bold shadow-xs ${item.color}`}
                                    >
                                        {item.letter}
                                    </span>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-poppins text-base font-semibold text-slate-900 sm:text-lg">
                                                {item.word}
                                            </h3>
                                            <span className="hidden rounded-md bg-slate-100 px-2 py-0.5 font-inter text-xs font-medium text-slate-600 sm:inline-block">
                                                {item.tag}
                                            </span>
                                        </div>
                                        <p className="mt-0.5 font-inter text-xs leading-relaxed text-slate-600 sm:text-sm">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Classic vs Modern Callout Box */}
                <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/50 p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                        <Info className="mt-1 h-5 w-5 shrink-0 text-blue-600" />
                        <div>
                            <h4 className="font-poppins text-sm font-semibold text-blue-950 sm:text-base">
                                Classic School Version vs Modern Love Calculator FLAMES
                            </h4>
                            <p className="mt-1 font-inter text-xs leading-relaxed text-blue-900 sm:text-sm">
                                In 1990s school notebooks, <strong className="font-semibold text-blue-950">S</strong> traditionally stood for <em className="italic">Siblings</em>. Modern online love calculator flames tools commonly replace Siblings with <strong className="font-semibold text-blue-950">Soulmates</strong> for a more romantic 6-way outcome. Our calculator allows you to toggle both modes at any time!
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex items-center gap-2 font-inter text-sm text-slate-500">
                    <Sparkles size={16} className="text-pink-500" />
                    <span>
                        Want deeper details?{" "}
                        <Link
                            href="/flames-full-form"
                            className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400"
                        >
                            Read our complete FLAMES full form guide
                        </Link>.
                    </span>
                </div>
            </div>
        </section>
    );
};
