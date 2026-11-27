import Link from "next/link";

const LETTERS = [
    {
        letter: "F",
        title: "F — Friends",
        accent: "#1d4ed8",
        tint: "#eff6ff",
        border: "#bfdbfe",
        body: "In FLAMES, F stands for Friends, representing a strong platonic relationship grounded in mutual trust, camaraderie, shared humor, and emotional safety. It signifies a long-lasting bond where two individuals understand each other deeply without romantic pressure.",
        tags: ["Platonic trust", "Zero judgment", "Lifelong camaraderie"],
    },
    {
        letter: "L",
        title: "L — Love",
        accent: "#be185d",
        tint: "#fff1f2",
        border: "#fecdd3",
        body: "In FLAMES, L stands for Love, signifying romantic attraction, emotional openness, chemistry, and mutual devotion. This outcome points to magnetic resonance between two partners and a shared desire to build an intimate partnership.",
        tags: ["Romantic chemistry", "Passionate devotion", "Emotional safety"],
    },
    {
        letter: "A",
        title: "A — Affection",
        accent: "#b45309",
        tint: "#fffbeb",
        border: "#fde68a",
        body: "In FLAMES, A stands for Affection, designating a warm, tender, and caring connection characterized by emotional intimacy and genuine fondness. Unlike overwhelming obsession, affection reflects comforting safety, kindness, and steady care.",
        tags: ["Tender care", "Warm intimacy", "Supportive fondness"],
    },
    {
        letter: "M",
        title: "M — Marriage",
        accent: "#7e22ce",
        tint: "#faf5ff",
        border: "#e9d5ff",
        body: "In FLAMES, M stands for Marriage, denoting long-term compatibility, domestic harmony, and shared commitment. This outcome points to aligned values, mutual loyalty, and stability suited for a lifelong partnership.",
        tags: ["Lifelong commitment", "Aligned vision", "Marital harmony"],
    },
    {
        letter: "E",
        title: "E — Enemies",
        accent: "#dc2626",
        tint: "#fef2f2",
        border: "#fecaca",
        body: "In FLAMES, E stands for Enemies, representing conflicting personalities, friction, spirited rivalry, or polar tension. While traditionally viewed as a clash, playful rivalry often hides strong curiosity between opposites.",
        tags: ["Electric friction", "Passionate rivalry", "Opposites attract"],
    },
    {
        letter: "S",
        title: "S — Siblings (Classic) or Soulmates (Modern)",
        accent: "#0f766e",
        tint: "#f0fdfa",
        border: "#99f6e4",
        body: "In 1990s notebooks, S stood for Siblings — a protective, brotherly or sisterly bond. Modern digital calculators often interpret S as Soulmates, indicating effortless understanding and rare alignment.",
        tags: ["Protective bond", "Classic vs modern", "Effortless synergy"],
    },
] as const;

export const FlamesFullForm = () => {
    return (
        <section id="flames-full-form" className="border-t border-[#fecdd3] bg-white py-20">
            <div className="mx-auto max-w-5xl px-6">
                <div className="max-w-3xl">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                        Acronym meaning &amp; definitions
                    </p>

                    <h2 className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl">
                        What does FLAMES stand for?
                    </h2>

                    <div className="mt-6 rounded-r-xl border-l-2 border-[#be185d] bg-[#fff5f6] p-5 sm:p-6">
                        <p className="text-sm leading-relaxed text-[#260917] sm:text-base">
                            FLAMES is a relationship compatibility acronym where each letter stands for an outcome:{" "}
                            <strong className="font-medium text-[#be185d]">F</strong> for Friends,{" "}
                            <strong className="font-medium text-[#be185d]">L</strong> for Love,{" "}
                            <strong className="font-medium text-[#be185d]">A</strong> for Affection,{" "}
                            <strong className="font-medium text-[#be185d]">M</strong> for Marriage,{" "}
                            <strong className="font-medium text-[#be185d]">E</strong> for Enemies, and{" "}
                            <strong className="font-medium text-[#be185d]">S</strong> for Siblings (classic 1990s paper edition) or Soulmates (modern edition).
                        </p>
                    </div>
                </div>

                {/* 6 Jewel-Tinted Letter Cards */}
                <div className="mt-10 grid gap-4 md:grid-cols-2">
                    {LETTERS.map((item) => (
                        <article
                            key={item.letter}
                            className="rounded-xl border p-6"
                            style={{
                                backgroundColor: item.tint,
                                borderColor: item.border,
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <span
                                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg font-serif-display text-lg font-medium text-white"
                                    style={{ backgroundColor: item.accent }}
                                >
                                    {item.letter}
                                </span>
                                <h3 className="text-lg font-medium text-[#260917]">
                                    {item.title}
                                </h3>
                            </div>
                            <p className="mt-3 text-sm leading-relaxed text-[#6d283d]">
                                {item.body}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-1.5 text-xs">
                                {item.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-md border bg-white/90 px-2.5 py-0.5 font-medium"
                                        style={{
                                            borderColor: item.border,
                                            color: item.accent,
                                        }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>

                {/* Algorithmic Logic Block */}
                <div className="velvet-surface mt-12 rounded-2xl border border-rose-200/15 p-6 text-[#fff5f6] sm:p-8">
                    <p className="font-mono text-xs text-[#fb7185]">
                        Mathematical algorithm
                    </p>
                    <h3 className="mt-2 font-serif-display text-2xl font-medium text-white">
                        Count remainder modulo 6
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#fecdd3]/85">
                        FLAMES relies on pair-wise character cancellation and circular array reduction (a variation of the Josephus permutation):
                    </p>

                    <div className="mt-5 space-y-2 overflow-x-auto rounded-xl border border-rose-200/15 bg-black/35 p-4 font-mono text-xs text-[#fff5f6] sm:p-5 sm:text-sm">
                        <p className="text-[#fb7185]">{"// 1. Multiset character subtraction"}</p>
                        <p>Remaining_Count (N) = Length(Name1_Leftover) + Length(Name2_Leftover)</p>
                        <p className="pt-2 text-[#fb7185]">{"// 2. Circular elimination formula"}</p>
                        <p>In each round with K remaining letters (initial K = 6):</p>
                        <p className="text-[#34d399]">Eliminate_Index = (Current_Pointer + N - 1) % K</p>
                        <p className="pt-2 text-[#fda4af]">{"// 3. Outcome"}</p>
                        <p>Repeat 5 times until K = 1. The last letter in [F, L, A, M, E, S] is the result.</p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#fda4af]">
                        <span>Deterministic · Zero randomness · Mathematical parity</span>
                        <Link
                            href="/flames-calculator-guide"
                            className="font-medium text-white underline underline-offset-4 hover:text-[#fb7185]"
                        >
                            Read mathematical proof &amp; examples →
                        </Link>
                    </div>
                </div>

                <p className="mt-8 text-sm text-[#6d283d]">
                    Looking for more details?{" "}
                    <Link
                        href="/flames-full-form"
                        className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                    >
                        Explore the complete FLAMES full form guide
                    </Link>
                </p>
            </div>
        </section>
    );
};
