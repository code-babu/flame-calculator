import Link from "next/link";
import { Sparkles } from "lucide-react";
import { FloatingHearts } from "@/components/FloatingHearts";
import { Calculator } from "@/components/Calculator";

const LINES: readonly string[] = [
    "Calculate FLAMES",
    "Love Compatibility",
    "with the FLAMES Calculator",
];

/**
 * Server Component: Emits clean, semantic H1 and hero copy directly in the first-byte HTML.
 * Completely eliminates LCP animation delays and zero-opacity styling for search bots.
 */
export const Hero = () => {
    return (
        <section
            id="top"
            className="hero-mesh relative min-h-screen overflow-hidden px-5 pb-24 pt-32 sm:pt-36"
        >
            <FloatingHearts />

            <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="text-center lg:text-left">
                    <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/70 px-4 py-1.5 font-inter text-xs font-semibold text-pink-600 backdrop-blur lg:mx-0">
                        <Sparkles size={14} />
                        FLAMES Game Online — Free Love Calculator &amp; Generator
                    </span>

                    <h1 className="mt-6 font-poppins text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl sm:leading-[1.05] sm:tracking-tighter lg:text-7xl">
                        {LINES.map((line, i) => (
                            <span key={i} className={`block ${i === 2 ? "text-gradient" : ""}`}>
                                {line}
                            </span>
                        ))}
                    </h1>

                    <p className="mx-auto mt-6 max-w-xl font-inter text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
                        Discover your relationship destiny with the ultimate{" "}
                        <strong className="font-semibold text-slate-800">FLAMES calculator love</strong>{" "}
                        and <strong className="font-semibold text-slate-800">FLAMES game online</strong>. 
                        Calculate <strong className="font-semibold text-pink-600">love flames by name</strong> using the authentic 90s childhood algorithm with instant step-by-step letter elimination for Friends, Love, Affection, Marriage, Enemies, or Soulmates.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 font-inter text-sm text-slate-500 lg:justify-start">
                        <Link
                            href="/dare"
                            className="rounded-full border border-pink-300 bg-pink-500 px-4 py-2 font-medium text-white shadow-xs transition-colors hover:bg-pink-600 flex items-center gap-1.5"
                        >
                            🔥 WhatsApp Dare
                        </Link>
                        <Link
                            href="/friendship-quiz-for-whatsapp"
                            className="rounded-full border border-pink-200 bg-white/80 px-4 py-2 font-medium text-pink-600 transition-colors hover:border-pink-300 hover:bg-pink-50"
                        >
                            Friendship Quiz for WhatsApp
                        </Link>
                        <Link
                            href="/how-to-play-flames"
                            className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                        >
                            How to Play on Paper
                        </Link>
                        <Link
                            href="/flames-full-form"
                            className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                        >
                            FLAMES Full Form
                        </Link>
                        <Link
                            href="/flames-calculator-guide"
                            className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                        >
                            Rules &amp; Guide
                        </Link>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 font-inter text-xs sm:text-sm text-slate-500 lg:justify-start">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-3 py-1 font-medium text-pink-700">❤️ 6 Destiny Outcomes</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 font-medium text-purple-700">⚡ Instant FLAMES Generator</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-700">🔒 100% Free &amp; Private</span>
                    </div>
                </div>

                <div className="w-full min-h-[610px] sm:min-h-[530px]">
                    <Calculator />
                </div>
            </div>
        </section>
    );
};