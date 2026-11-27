"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Heart,
    Sparkles,
    RotateCcw,
    Copy,
    Check,
    Share2,
    Users,
    HeartHandshake,
    Gem,
    Swords,
    Smile,
    Flame,
    Loader2,
    TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import {
    calculateFlames,
    type FlamesResult,
    type FlameMode,
    type FlameIcon,
} from "@/lib/flames";

const ICONS: Record<
    FlameIcon,
    React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>
> = {
    Users,
    Heart,
    HeartHandshake,
    Gem,
    Swords,
    Sparkles,
    Smile,
};

const SAMPLE_PAIRS = [
    { n1: "Romeo", n2: "Juliet" },
    { n1: "Jack", n2: "Rose" },
    { n1: "Barbie", n2: "Ken" },
    { n1: "Noah", n2: "Allie" },
] as const;

export function FlamesPercentageTool(): React.ReactElement {
    const [name1, setName1] = useState<string>("");
    const [name2, setName2] = useState<string>("");
    const [mode, setMode] = useState<FlameMode>("modern");
    const [result, setResult] = useState<FlamesResult | null>(null);
    const [isCalculating, setIsCalculating] = useState<boolean>(false);
    const [copied, setCopied] = useState<boolean>(false);

    const triggerConfetti = async () => {
        try {
            const confetti = (await import("canvas-confetti")).default;
            confetti({
                particleCount: 70,
                spread: 65,
                origin: { y: 0.6 },
                colors: ["#be185d", "#fb7185", "#fbbf24", "#fda4af"],
            });
        } catch {
            // Silently fail if canvas-confetti is not loaded
        }
    };

    const handleCalculate = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        const trimmed1 = name1.trim();
        const trimmed2 = name2.trim();

        if (!trimmed1 || !trimmed2) {
            toast.error("Please enter both names to calculate love percentage.");
            return;
        }

        setIsCalculating(true);
        setTimeout(() => {
            const res = calculateFlames(trimmed1, trimmed2, mode);
            setResult(res);
            setIsCalculating(false);
            if (res.compatibilityScore >= 75) {
                triggerConfetti();
            }
        }, 320);
    };

    const handleReset = () => {
        setName1("");
        setName2("");
        setResult(null);
    };

    const handleCopy = () => {
        if (!result) return;
        const text = `FLAMES Percentage Result for ${name1} & ${name2}:\nOutcome: ${result.meaning.label} (${result.letter})\nLove Score: ${result.compatibilityScore}%\nTest yours at https://www.flamecalculator.in/flames-percentage-calculator`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        toast.success("Result copied to clipboard.");
        setTimeout(() => setCopied(false), 2000);
    };

    const handleShare = async () => {
        if (!result) return;
        const shareData = {
            title: "FLAMES Love Percentage Meter",
            text: `${name1} + ${name2} = ${result.compatibilityScore}% Compatibility (${result.meaning.label}) on FLAMES Calculator!`,
            url: "https://www.flamecalculator.in/flames-percentage-calculator",
        };
        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch {
                handleCopy();
            }
        } else {
            handleCopy();
        }
    };

    const IconComponent = result ? ICONS[result.meaning.icon] || Heart : Heart;

    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = result
        ? circumference - (result.compatibilityScore / 100) * circumference
        : circumference;

    return (
        <div className="mx-auto w-full max-w-2xl rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#ffe4e6] pb-4">
                <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#be185d] text-white">
                        <Flame size={18} strokeWidth={1.5} />
                    </span>
                    <div>
                        <h2 className="font-serif-display text-lg font-semibold text-[#260917]">
                            FLAMES Percentage Meter
                        </h2>
                        <p className="text-xs text-[#883d52]">
                            Love affinity score &amp; letter elimination
                        </p>
                    </div>
                </div>

                {/* S-outcome Toggle */}
                <div className="flex items-center rounded-xl border border-[#fecdd3] bg-[#fff1f2] p-1 text-xs font-medium">
                    <button
                        type="button"
                        onClick={() => setMode("modern")}
                        className={`cursor-pointer rounded-lg px-3 py-1.5 transition-colors duration-200 ${
                            mode === "modern"
                                ? "bg-white text-[#be185d] shadow-xs"
                                : "text-[#6d283d] hover:text-[#260917]"
                        }`}
                    >
                        S = Soulmates
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode("classic")}
                        className={`cursor-pointer rounded-lg px-3 py-1.5 transition-colors duration-200 ${
                            mode === "classic"
                                ? "bg-white text-[#260917] shadow-xs"
                                : "text-[#6d283d] hover:text-[#260917]"
                        }`}
                    >
                        S = Siblings (90s)
                    </button>
                </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleCalculate} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label
                            htmlFor="flames-name-1"
                            className="mb-1.5 block text-xs font-medium text-[#6d283d]"
                        >
                            Your Name
                        </label>
                        <input
                            id="flames-name-1"
                            type="text"
                            maxLength={35}
                            value={name1}
                            onChange={(e) => setName1(e.target.value)}
                            placeholder="e.g. Jack"
                            className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm font-medium text-[#260917] placeholder-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            required
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="flames-name-2"
                            className="mb-1.5 block text-xs font-medium text-[#6d283d]"
                        >
                            Partner / Crush Name
                        </label>
                        <input
                            id="flames-name-2"
                            type="text"
                            maxLength={35}
                            value={name2}
                            onChange={(e) => setName2(e.target.value)}
                            placeholder="e.g. Rose"
                            className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm font-medium text-[#260917] placeholder-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            required
                        />
                    </div>
                </div>

                {/* Sample Pairs */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#883d52]">
                    <span className="font-medium text-[#6d283d]">Quick test:</span>
                    {SAMPLE_PAIRS.map((pair, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => {
                                setName1(pair.n1);
                                setName2(pair.n2);
                            }}
                            className="cursor-pointer rounded-full border border-[#fecdd3] bg-[#fff5f6] px-3 py-1 font-medium text-[#6d283d] transition-colors duration-200 hover:border-[#fb7185] hover:bg-[#ffe4e6] hover:text-[#9f1239]"
                        >
                            {pair.n1} &amp; {pair.n2}
                        </button>
                    ))}
                </div>

                {/* Calculate CTA */}
                <div className="flex gap-2 pt-2">
                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#be185d] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                        {isCalculating ? (
                            <>
                                <Loader2 className="animate-spin" size={18} strokeWidth={1.5} />
                                Calculating Love Percentage...
                            </>
                        ) : (
                            <>
                                <Sparkles size={18} strokeWidth={1.5} />
                                Calculate Percentage
                            </>
                        )}
                    </button>
                    {result && (
                        <button
                            type="button"
                            onClick={handleReset}
                            className="flex cursor-pointer items-center justify-center rounded-xl border border-[#fecdd3] bg-[#fff5f6] px-4 text-[#6d283d] transition-colors duration-200 hover:bg-[#ffe4e6] hover:text-[#260917]"
                            title="Reset"
                            aria-label="Reset names"
                        >
                            <RotateCcw size={18} strokeWidth={1.5} />
                        </button>
                    )}
                </div>
            </form>

            {/* Results Section */}
            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="velvet-surface mt-8 rounded-2xl border border-rose-200/15 p-6 text-white"
                    >
                        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-start sm:justify-between">
                            {/* Radial Gauge */}
                            <div className="relative flex flex-col items-center">
                                <svg
                                    className="h-40 w-40 -rotate-90 transform"
                                    viewBox="0 0 160 160"
                                >
                                    <circle
                                        cx="80"
                                        cy="80"
                                        r={radius}
                                        stroke="#4c1630"
                                        strokeWidth="12"
                                        fill="transparent"
                                    />
                                    <circle
                                        cx="80"
                                        cy="80"
                                        r={radius}
                                        stroke={result.meaning.color}
                                        strokeWidth="12"
                                        fill="transparent"
                                        strokeDasharray={circumference}
                                        strokeDashoffset={strokeDashoffset}
                                        strokeLinecap="round"
                                        className="transition-[stroke-dashoffset] duration-700 ease-out"
                                    />
                                </svg>

                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                    <span className="font-serif-display tabular-nums text-3xl font-semibold text-white">
                                        {result.compatibilityScore}%
                                    </span>
                                    <span className="text-xs font-medium text-rose-200/80">
                                        Love Score
                                    </span>
                                </div>
                            </div>

                            {/* Outcome Details */}
                            <div className="flex-1 text-center sm:text-left">
                                <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/20 bg-[#340e21]/90 px-3 py-1 text-xs font-medium text-[#fda4af]">
                                    <IconComponent size={14} strokeWidth={1.5} />
                                    FLAMES Letter: &ldquo;{result.letter}&rdquo;
                                </div>

                                <h3 className="font-serif-display mt-2.5 text-2xl font-semibold text-white sm:text-3xl">
                                    {result.meaning.label}
                                </h3>

                                <p className="mt-2 text-sm leading-relaxed text-rose-100/85">
                                    {result.meaning.short}
                                </p>

                                <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                                    {result.meaning.traits.map((trait, i) => (
                                        <span
                                            key={i}
                                            className="rounded-lg border border-rose-200/15 bg-[#340e21]/80 px-2.5 py-1 text-xs font-medium text-rose-100"
                                        >
                                            {trait}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Letter Elimination Breakdown */}
                        <div className="mt-6 rounded-xl border border-rose-200/15 bg-[#340e21]/90 p-4">
                            <h4 className="flex items-center gap-2 text-xs font-semibold text-rose-100">
                                <TrendingUp size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                                FLAMES Letter Elimination Breakdown
                            </h4>
                            <div className="mt-3 grid gap-3 text-xs sm:grid-cols-3">
                                <div className="rounded-lg border border-rose-200/10 bg-[#260917]/75 p-3">
                                    <span className="block text-rose-200/75">Matching Common Letters</span>
                                    <strong className="mt-1 block text-sm font-semibold text-white">
                                        {result.trace.commonLetters.length > 0
                                            ? result.trace.commonLetters
                                                  .map((c) => `${c.letter.toUpperCase()} (${c.count})`)
                                                  .join(", ")
                                            : "None (Unique Letters)"}
                                    </strong>
                                </div>
                                <div className="rounded-lg border border-rose-200/10 bg-[#260917]/75 p-3">
                                    <span className="block text-rose-200/75">Remaining Letter Count</span>
                                    <strong className="tabular-nums mt-1 block text-sm font-semibold text-[#fb7185]">
                                        {result.count} Characters
                                    </strong>
                                </div>
                                <div className="rounded-lg border border-rose-200/10 bg-[#260917]/75 p-3">
                                    <span className="block text-rose-200/75">Couple Ship Name</span>
                                    <strong className="mt-1 block text-sm font-semibold text-[#fbbf24]">
                                        {result.shipName || `${name1.slice(0, 3)}${name2.slice(-3)}`}
                                    </strong>
                                </div>
                            </div>
                        </div>

                        {/* Actions: Copy & Share */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rose-200/15 pt-4">
                            <p className="text-xs text-rose-200/80">
                                Share this result with {name2} to see their reaction.
                            </p>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200/20 bg-[#340e21] px-3.5 py-2 text-xs font-semibold text-rose-100 transition-colors duration-200 hover:bg-[#4c1630]"
                                >
                                    {copied ? (
                                        <Check size={14} strokeWidth={1.5} className="text-emerald-400" />
                                    ) : (
                                        <Copy size={14} strokeWidth={1.5} />
                                    )}
                                    {copied ? "Copied" : "Copy Result"}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleShare}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#be185d] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#9f1239]"
                                >
                                    <Share2 size={14} strokeWidth={1.5} />
                                    Share Score
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
