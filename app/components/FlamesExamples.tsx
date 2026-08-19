import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

interface ExamplePair {
    name1: string;
    name2: string;
    common: string;
    remaining: number;
    result: string;
    resultLabel: string;
    color: string;
    badgeBg: string;
    summary: string;
}

const EXAMPLES: ExamplePair[] = [
    {
        name1: "Romeo",
        name2: "Juliet",
        common: "E (1 pair)",
        remaining: 9,
        result: "L",
        resultLabel: "Love",
        color: "text-pink-600",
        badgeBg: "bg-pink-50 border-pink-200 text-pink-700",
        summary: "Passionate romance with intense emotional resonance.",
    },
    {
        name1: "Harry",
        name2: "Hermione",
        common: "H, R (2 pairs)",
        remaining: 9,
        result: "L",
        resultLabel: "Love",
        color: "text-pink-600",
        badgeBg: "bg-pink-50 border-pink-200 text-pink-700",
        summary: "Strong mutual devotion built across years of shared loyalty.",
    },
    {
        name1: "Ross",
        name2: "Rachel",
        common: "R (1 pair)",
        remaining: 8,
        result: "A",
        resultLabel: "Affection",
        color: "text-amber-600",
        badgeBg: "bg-amber-50 border-amber-200 text-amber-700",
        summary: "Deep affection, emotional warmth, and undeniable fondness.",
    },
    {
        name1: "Barbie",
        name2: "Ken",
        common: "E (1 pair)",
        remaining: 6,
        result: "S",
        resultLabel: "Soulmates",
        color: "text-violet-600",
        badgeBg: "bg-violet-50 border-violet-200 text-violet-700",
        summary: "Iconic cosmic chemistry and unbreakable destined connection.",
    },
    {
        name1: "Jim",
        name2: "Pam",
        common: "M (1 pair)",
        remaining: 4,
        result: "M",
        resultLabel: "Marriage",
        color: "text-purple-600",
        badgeBg: "bg-purple-50 border-purple-200 text-purple-700",
        summary: "Lifelong partnership, harmonious marriage, and best friendship.",
    },
    {
        name1: "Jack",
        name2: "Rose",
        common: "None",
        remaining: 8,
        result: "A",
        resultLabel: "Affection",
        color: "text-amber-600",
        badgeBg: "bg-amber-50 border-amber-200 text-amber-700",
        summary: "A tender, unforgettable bond of heartfelt care and safety.",
    },
];

export const FlamesExamples = () => {
    return (
        <section id="flames-examples" className="bg-white py-20">
            <div className="mx-auto max-w-4xl px-5">
                <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-pink-500" />
                    <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                        Real-World Examples
                    </p>
                </div>

                <h2 className="mt-3 font-poppins text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    Famous Couple Results on the Love Calculator FLAMES
                </h2>

                <div className="mt-4 space-y-3 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    <p>
                        Wondering how the <strong className="font-semibold text-slate-900">love calculator flames</strong> calculates matches for iconic couples? Here are 6 famous pairs decoded through our deterministic letter-cancellation formula:
                    </p>
                </div>

                {/* Results grid */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {EXAMPLES.map((ex) => (
                        <article
                            key={`${ex.name1}-${ex.name2}`}
                            className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-pink-200 hover:shadow-md"
                        >
                            <div>
                                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                                    <div className="font-poppins text-base font-semibold text-slate-900">
                                        <span>{ex.name1}</span>
                                        <span className="mx-1.5 text-pink-400">&amp;</span>
                                        <span>{ex.name2}</span>
                                    </div>
                                    <span className={`rounded-md border px-2 py-0.5 font-poppins text-xs font-bold ${ex.badgeBg}`}>
                                        {ex.resultLabel}
                                    </span>
                                </div>

                                <div className="mt-4 flex items-center gap-3">
                                    <span className={`font-poppins text-4xl font-extrabold ${ex.color}`}>
                                        {ex.result}
                                    </span>
                                    <div className="font-inter text-xs text-slate-500">
                                        <p>Common: <strong className="text-slate-700">{ex.common}</strong></p>
                                        <p>Remainder: <strong className="text-slate-700">{ex.remaining} letters</strong></p>
                                    </div>
                                </div>

                                <p className="mt-3 font-inter text-xs leading-relaxed text-slate-600">
                                    {ex.summary}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-8 rounded-xl border border-pink-100 bg-pink-50/40 p-4 font-inter text-sm text-slate-600 sm:p-5">
                    <p className="flex items-center gap-2">
                        <Sparkles size={16} className="shrink-0 text-pink-500" />
                        <span>
                            Ready to test your own names? Enter them in the{" "}
                            <Link href="/#calculator" className="font-semibold text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                                Love Calculator FLAMES above
                            </Link>{" "}
                            to see your exact step-by-step result!
                        </span>
                    </p>
                </div>
            </div>
        </section>
    );
};
