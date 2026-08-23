"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { FloatingHearts } from "@/components/FloatingHearts";
import { Calculator } from "@/components/Calculator";

const LINES: readonly string[] = [
    "Discover your",
    "love compatibility",
    "with the FLAMES Calculator",
];


export const Hero = () => {
    return (
        <section
            id="top"
            className="hero-mesh relative min-h-screen overflow-hidden px-5 pb-24 pt-32 sm:pt-36"
        >
            <FloatingHearts />

            <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="text-center lg:text-left">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mx-auto inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/70 px-4 py-1.5 font-inter text-xs font-semibold uppercase tracking-[0.15em] text-pink-600 backdrop-blur lg:mx-0"
                    >
                        <Sparkles size={14} />
                        FLAMES Game Online — Free Love Calculator &amp; Generator
                    </motion.span>

                    <h1 className="mt-6 font-poppins text-5xl font-semibold leading-[1.02] tracking-tighter text-foreground sm:text-6xl lg:text-7xl">
                        {LINES.map((line, i) => (
                            <span key={i} className="block">
                                <motion.span
                                    className={`inline-block ${i === 2 ? "text-gradient" : ""
                                        }`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: 0.15 * i,
                                        duration: 0.8,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {line}
                                </motion.span>
                            </span>
                        ))}
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.7 }}
                        className="mx-auto mt-6 max-w-xl font-inter text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0"
                    >
                        Discover your relationship destiny with the ultimate{" "}
                        <strong className="font-semibold text-slate-800">FLAMES calculator love</strong>{" "}
                        and <strong className="font-semibold text-slate-800">FLAMES game online</strong>. 
                        Calculate <strong className="font-semibold text-pink-600">love flames by name</strong> using the authentic 90s childhood algorithm with instant step-by-step letter elimination for Friends, Love, Affection, Marriage, Enemies, or Soulmates.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="mt-6 flex flex-wrap items-center justify-center gap-3 font-inter text-sm text-slate-500 lg:justify-start"
                    >
                        <Link
                            href="/flames-game-online"
                            className="rounded-full border border-pink-200 bg-white/80 px-4 py-2 font-medium text-pink-600 transition-colors hover:border-pink-300 hover:bg-pink-50"
                        >
                            Play FLAMES online match
                        </Link>
                        <Link
                            href="/how-to-play-flames"
                            className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                        >
                            How to do FLAMES on paper
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.0 }}
                        className="mt-6 flex flex-wrap items-center justify-center gap-3 font-inter text-xs sm:text-sm text-slate-500 lg:justify-start"
                    >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-3 py-1 font-medium text-pink-700">❤️ 6 Destiny Outcomes</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 font-medium text-purple-700">⚡ Instant FLAMES Generator</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-700">🔒 100% Free &amp; Private</span>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 0.5,
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    <Calculator />
                </motion.div>
            </div>
        </section>
    );
};