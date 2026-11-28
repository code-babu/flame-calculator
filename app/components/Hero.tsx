import Link from "next/link";
import { Calculator } from "@/components/Calculator";

const FLAMES_STAMPS = [
    { key: "F", word: "Friends", color: "#60a5fa" },
    { key: "L", word: "Love", color: "#fb7185" },
    { key: "A", word: "Affection", color: "#fbbf24" },
    { key: "M", word: "Marriage", color: "#c084fc" },
    { key: "E", word: "Enemies", color: "#f87171" },
    { key: "S", word: "Soulmates", color: "#34d399" },
] as const;

/**
 * Server Component: Emits clean, semantic H1 and hero copy directly in the first-byte HTML.
 */
export const Hero = () => {
    return (
        <section
            id="top"
            className="velvet-surface border-b border-rose-200/15 px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-32"
        >
            <div className="mx-auto grid max-w-6xl items-start gap-8 sm:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
                <div className="min-w-0 text-left">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#fb7185]">
                        <span className="h-3 w-0.5 bg-[#fb7185]" aria-hidden="true" />
                        1990s Paper Compatibility Game
                    </p>

                    <h1 className="mt-4 font-serif-display text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[#fff5f6] sm:text-5xl lg:text-6xl">
                        Calculate FLAMES love compatibility by name
                    </h1>

                    <p className="mt-5 max-w-xl text-base leading-relaxed text-[#fecdd3]/85 sm:text-lg">
                        Test two names with the authentic 90s letter-elimination rule. Cross out matching letters on ruled paper and count through your destiny.
                    </p>

                    {/* 6 FLAMES Letter Strip — Signature product motif */}
                    <div className="mt-7 grid max-w-lg grid-cols-3 gap-2 sm:grid-cols-6">
                        {FLAMES_STAMPS.map((item) => (
                            <div
                                key={item.key}
                                className="rounded-lg border border-rose-200/15 bg-[#340e21]/90 px-2.5 py-2 text-center"
                            >
                                <span
                                    className="block font-serif-display text-xl font-medium"
                                    style={{ color: item.color }}
                                >
                                    {item.key}
                                </span>
                                <span className="block truncate text-[11px] text-[#fecdd3]/80">
                                    {item.word}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Link
                            href="/dare"
                            className="inline-flex h-11 items-center rounded-lg bg-[#be185d] px-5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors duration-150 hover:bg-[#9f1239]"
                        >
                            Create WhatsApp Dare
                        </Link>
                        <Link
                            href="/how-to-play-flames"
                            className="inline-flex h-11 items-center rounded-lg border border-rose-200/20 bg-[#340e21] px-5 text-sm font-medium text-[#fff5f6] transition-colors duration-150 hover:bg-[#4a1530]"
                        >
                            How to Play on Paper
                        </Link>
                    </div>

                    <p className="mt-6 font-mono text-xs text-[#fda4af]/75">
                        6 outcomes · Deterministic letter math · Runs locally in your browser
                    </p>
                </div>

                <div className="min-w-0 w-full">
                    <Calculator />
                </div>
            </div>
        </section>
    );
};
