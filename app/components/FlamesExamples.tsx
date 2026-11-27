import Link from "next/link";

interface ExamplePair {
    name1: string;
    name2: string;
    common: string;
    remaining: number;
    result: string;
    resultLabel: string;
    accent: string;
    tint: string;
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
        accent: "#be185d",
        tint: "#ffe4e6",
        summary: "Passionate romance with intense emotional resonance.",
    },
    {
        name1: "Harry",
        name2: "Hermione",
        common: "H, R (2 pairs)",
        remaining: 9,
        result: "L",
        resultLabel: "Love",
        accent: "#be185d",
        tint: "#ffe4e6",
        summary: "Strong mutual devotion built across years of shared loyalty.",
    },
    {
        name1: "Ross",
        name2: "Rachel",
        common: "R (1 pair)",
        remaining: 8,
        result: "A",
        resultLabel: "Affection",
        accent: "#b45309",
        tint: "#fef3c7",
        summary: "Deep affection, emotional warmth, and undeniable fondness.",
    },
    {
        name1: "Barbie",
        name2: "Ken",
        common: "E (1 pair)",
        remaining: 6,
        result: "S",
        resultLabel: "Soulmates",
        accent: "#6d28d9",
        tint: "#ede9fe",
        summary: "Cosmic chemistry and an unbreakable destined connection.",
    },
    {
        name1: "Jim",
        name2: "Pam",
        common: "M (1 pair)",
        remaining: 4,
        result: "M",
        resultLabel: "Marriage",
        accent: "#7e22ce",
        tint: "#f3e8ff",
        summary: "Lifelong partnership, harmonious marriage, and best friendship.",
    },
    {
        name1: "Jack",
        name2: "Rose",
        common: "None",
        remaining: 8,
        result: "A",
        resultLabel: "Affection",
        accent: "#b45309",
        tint: "#fef3c7",
        summary: "A tender, unforgettable bond of heartfelt care and safety.",
    },
];

export const FlamesExamples = () => {
    return (
        <section id="flames-examples" className="border-t border-[#fecdd3] bg-[#fff5f6] py-20">
            <div className="mx-auto max-w-5xl px-6">
                <div className="max-w-2xl">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                        Worked examples
                    </p>

                    <h2 className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl">
                        Famous couple results on FLAMES
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#6d283d]">
                        Six well-known pairs decoded through the deterministic letter-cancellation formula:
                    </p>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {EXAMPLES.map((ex) => (
                        <article
                            key={`${ex.name1}-${ex.name2}`}
                            className="flex flex-col justify-between rounded-xl border border-[#fecdd3] bg-white p-5"
                        >
                            <div>
                                <div className="flex items-center justify-between border-b border-[#ffe4e6] pb-3">
                                    <div className="text-sm font-medium text-[#260917]">
                                        <span>{ex.name1}</span>
                                        <span className="mx-1.5 text-[#be185d]">&amp;</span>
                                        <span>{ex.name2}</span>
                                    </div>
                                    <span
                                        className="rounded-md px-2 py-0.5 text-xs font-medium"
                                        style={{
                                            backgroundColor: ex.tint,
                                            color: ex.accent,
                                        }}
                                    >
                                        {ex.resultLabel}
                                    </span>
                                </div>

                                <div className="mt-4 flex items-center gap-3">
                                    <span
                                        className="font-serif-display text-3xl font-medium"
                                        style={{ color: ex.accent }}
                                    >
                                        {ex.result}
                                    </span>
                                    <div className="font-mono text-xs tabular-nums text-[#6d283d]">
                                        <p>Common: <span className="text-[#260917]">{ex.common}</span></p>
                                        <p>Remainder: <span className="text-[#260917]">{ex.remaining} letters</span></p>
                                    </div>
                                </div>

                                <p className="mt-3 text-xs leading-relaxed text-[#6d283d]">
                                    {ex.summary}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="mt-8 text-sm text-[#6d283d]">
                    Ready to test your own names?{" "}
                    <Link
                        href="/#calculator"
                        className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                    >
                        Enter them in the FLAMES calculator above
                    </Link>
                </p>
            </div>
        </section>
    );
};
