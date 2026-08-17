import Link from "next/link";

interface ExamplePair {
    name1: string;
    name2: string;
    common: string;
    remaining: number;
    result: string;
    resultLabel: string;
    color: string;
}

const EXAMPLES: ExamplePair[] = [
    {
        name1: "Romeo",
        name2: "Juliet",
        common: "E",
        remaining: 9,
        result: "L",
        resultLabel: "Love",
        color: "text-pink-600",
    },
    {
        name1: "Harry",
        name2: "Hermione",
        common: "H, R",
        remaining: 9,
        result: "L",
        resultLabel: "Love",
        color: "text-pink-600",
    },
    {
        name1: "Ross",
        name2: "Rachel",
        common: "R",
        remaining: 8,
        result: "A",
        resultLabel: "Affection",
        color: "text-orange-600",
    },
    {
        name1: "Barbie",
        name2: "Ken",
        common: "E",
        remaining: 6,
        result: "S",
        resultLabel: "Soulmates",
        color: "text-violet-600",
    },
    {
        name1: "Jim",
        name2: "Pam",
        common: "M",
        remaining: 4,
        result: "M",
        resultLabel: "Marriage",
        color: "text-purple-600",
    },
    {
        name1: "Jack",
        name2: "Rose",
        common: "—",
        remaining: 8,
        result: "A",
        resultLabel: "Affection",
        color: "text-orange-600",
    },
];

export const FlamesExamples = () => {
    return (
        <section id="flames-examples" className="bg-white py-24">
            <div className="mx-auto max-w-4xl px-5">
                <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                    Popular examples
                </p>

                <h2 className="mt-4 font-poppins text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                    FLAMES results for famous couples
                </h2>

                <div className="mt-6 space-y-4 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    <p>
                        Curious how the <strong className="font-semibold text-slate-800">FLAMES calculator</strong> works
                        with well-known names? Here are the results for some of the most
                        iconic couples from movies, TV shows, and pop culture. Try entering
                        these names in the{" "}
                        <Link href="/#calculator" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                            calculator above
                        </Link>{" "}
                        to verify the step-by-step breakdown yourself.
                    </p>
                </div>

                {/* Results grid */}
                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {EXAMPLES.map((ex) => (
                        <article
                            key={`${ex.name1}-${ex.name2}`}
                            className="group rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-slate-50/80 p-5 shadow-sm transition-shadow hover:shadow-[0_16px_40px_-16px_rgba(255,105,180,0.3)]"
                        >
                            <div className="flex items-center gap-2 font-inter text-sm text-slate-500">
                                <span className="font-semibold text-slate-800">{ex.name1}</span>
                                <span className="text-pink-400">&amp;</span>
                                <span className="font-semibold text-slate-800">{ex.name2}</span>
                            </div>

                            <div className="mt-3 flex items-baseline gap-2">
                                <span className={`font-poppins text-3xl font-bold ${ex.color}`}>
                                    {ex.result}
                                </span>
                                <span className="font-poppins text-lg font-semibold text-slate-800">
                                    {ex.resultLabel}
                                </span>
                            </div>

                            <div className="mt-3 space-y-1 font-inter text-xs text-slate-500">
                                <p>Common letters: <span className="font-medium text-slate-700">{ex.common}</span></p>
                                <p>Remaining count: <span className="font-medium text-slate-700">{ex.remaining}</span></p>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="mt-8 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    These examples show how different name combinations produce
                    different outcomes. The result is determined purely by the
                    mathematical letter-cancellation algorithm — the same names will
                    always produce the same result, making the game consistent and
                    repeatable. Try your own name with your crush, best friend, or
                    partner using the free{" "}
                    <Link href="/#calculator" className="font-medium text-pink-600 underline decoration-pink-200 underline-offset-2 hover:decoration-pink-400">
                        FLAMES calculator
                    </Link>{" "}
                    at the top of this page.
                </p>
            </div>
        </section>
    );
};
