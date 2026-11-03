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
    Zap,
    TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import {
    calculateFlames,
    type FlamesResult,
    type FlameMode,
    type FlameIcon,
} from "@/lib/flames";
import { HeartCraftedPeonyDressBanner } from "@/components/HeartCraftedPeonyDressBanner";

const ICONS: Record<FlameIcon, React.ComponentType<{ size?: number; className?: string }>> = {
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
                particleCount: 75,
                spread: 70,
                origin: { y: 0.6 },
                colors: ["#ec4899", "#8b5cf6", "#f43f5e", "#fbbf24"],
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
        }, 350);
    };

    const handleReset = () => {
        setName1("");
        setName2("");
        setResult(null);
    };

    const handleCopy = () => {
        if (!result) return;
        const text = `🔥 FLAMES Percentage Result for ${name1} & ${name2}:\nOutcome: ${result.meaning.label} (${result.letter})\nLove Score: ${result.compatibilityScore}%\nTest yours at https://www.flamecalculator.in/flames-percentage-calculator`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        toast.success("Result copied to clipboard!");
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

    // Circumference calculation for percentage circle
    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = result
        ? circumference - (result.compatibilityScore / 100) * circumference
        : circumference;

    return (
        <div className="relative mx-auto w-full max-w-2xl rounded-3xl border border-pink-100 bg-white/95 p-6 shadow-xl backdrop-blur-md transition-all sm:p-8">
            {/* Ambient background glow */}
            <div className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-48 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-pink-400/20 via-purple-300/20 to-amber-200/20 blur-3xl" />

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-500 text-white shadow-md shadow-pink-200">
                        <Flame size={20} />
                    </span>
                    <div>
                        <h2 className="text-base font-bold text-slate-800">
                            FLAMES Percentage Meter
                        </h2>
                        <p className="text-xs text-slate-500">
                            Love affinity score & letter elimination
                        </p>
                    </div>
                </div>

                {/* S-outcome Toggle */}
                <div className="flex items-center rounded-xl bg-slate-100 p-1 text-xs font-semibold">
                    <button
                        type="button"
                        onClick={() => setMode("modern")}
                        className={`rounded-lg px-2.5 py-1 transition-all ${
                            mode === "modern"
                                ? "bg-white text-pink-600 shadow-xs"
                                : "text-slate-500 hover:text-slate-800"
                        }`}
                    >
                        S = Soulmates
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode("classic")}
                        className={`rounded-lg px-2.5 py-1 transition-all ${
                            mode === "classic"
                                ? "bg-white text-slate-800 shadow-xs"
                                : "text-slate-500 hover:text-slate-800"
                        }`}
                    >
                        S = Siblings (90s)
                    </button>
                </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleCalculate} className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                        <label
                            htmlFor="flames-name-1"
                            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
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
                            className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-800 font-medium placeholder-slate-400 transition-all focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-pink-500/10"
                            required
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="flames-name-2"
                            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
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
                            className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-800 font-medium placeholder-slate-400 transition-all focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-pink-500/10"
                            required
                        />
                    </div>
                </div>

                {/* Sample Pairs */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                    <span className="font-semibold text-slate-600">Quick Test:</span>
                    {SAMPLE_PAIRS.map((pair, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => {
                                setName1(pair.n1);
                                setName2(pair.n2);
                            }}
                            className="rounded-full bg-slate-100 px-2.5 py-1 transition-colors hover:bg-pink-100 hover:text-pink-700"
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
                        className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-pink-500/25 transition-all hover:scale-[1.01] hover:shadow-pink-500/35 active:scale-[0.99] disabled:opacity-75"
                    >
                        {isCalculating ? (
                            <>
                                <Zap className="animate-spin" size={18} />
                                Calculating Love Percentage...
                            </>
                        ) : (
                            <>
                                <Sparkles size={18} />
                                Calculate Percentage
                            </>
                        )}
                    </button>
                    {result && (
                        <button
                            type="button"
                            onClick={handleReset}
                            className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-900"
                            title="Reset"
                        >
                            <RotateCcw size={18} />
                        </button>
                    )}
                </div>
            </form>

            {/* Results Section */}
            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="mt-8 rounded-2xl border border-pink-100 bg-gradient-to-b from-pink-50/50 to-white p-6"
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
                                        stroke="#f1f5f9"
                                        strokeWidth="14"
                                        fill="transparent"
                                    />
                                    <circle
                                        cx="80"
                                        cy="80"
                                        r={radius}
                                        stroke={result.meaning.color}
                                        strokeWidth="14"
                                        fill="transparent"
                                        strokeDasharray={circumference}
                                        strokeDashoffset={strokeDashoffset}
                                        strokeLinecap="round"
                                        className="transition-all duration-1000 ease-out"
                                    />
                                </svg>

                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                    <span className="font-poppins text-3xl font-extrabold text-slate-900">
                                        {result.compatibilityScore}%
                                    </span>
                                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                        Love Score
                                    </span>
                                </div>
                            </div>

                            {/* Outcome Details */}
                            <div className="flex-1 text-center sm:text-left">
                                <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                                     style={{
                                         backgroundColor: `${result.meaning.color}15`,
                                         color: result.meaning.color,
                                     }}
                                >
                                    <IconComponent size={14} />
                                    FLAMES Letter: &ldquo;{result.letter}&rdquo;
                                </div>

                                <h3 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
                                    {result.meaning.label}
                                </h3>

                                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                    {result.meaning.short}
                                </p>

                                <div className="mt-3 flex flex-wrap gap-1.5">
                                    {result.meaning.traits.map((trait, i) => (
                                        <span
                                            key={i}
                                            className="rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-700"
                                        >
                                            ✨ {trait}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Letter Elimination Breakdown */}
                        <div className="mt-6 rounded-xl border border-slate-100 bg-white p-4">
                            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                                <TrendingUp size={14} className="text-pink-600" />
                                FLAMES Letter Elimination Breakdown
                            </h4>
                            <div className="mt-3 grid gap-3 text-xs sm:grid-cols-3">
                                <div className="rounded-lg bg-slate-50 p-2.5">
                                    <span className="block text-slate-500">Matching Common Letters:</span>
                                    <strong className="text-sm font-bold text-slate-800">
                                        {result.trace.commonLetters.length > 0
                                            ? result.trace.commonLetters.map(c => `${c.letter.toUpperCase()} (${c.count})`).join(", ")
                                            : "None (Unique Letters)"}
                                    </strong>
                                </div>
                                <div className="rounded-lg bg-slate-50 p-2.5">
                                    <span className="block text-slate-500">Remaining Letter Count:</span>
                                    <strong className="text-sm font-bold text-pink-600">
                                        {result.count} Characters
                                    </strong>
                                </div>
                                <div className="rounded-lg bg-slate-50 p-2.5">
                                    <span className="block text-slate-500">Couple Ship Name:</span>
                                    <strong className="text-sm font-bold text-purple-600">
                                        {result.shipName || `${name1.slice(0, 3)}${name2.slice(-3)}`}
                                    </strong>
                                </div>
                            </div>
                        </div>

                        {/* Actions: Copy & Share */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
                            <p className="text-xs text-slate-500">
                                💡 Tip: Share this result with {name2} to see their reaction!
                            </p>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                                >
                                    {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                                    {copied ? "Copied!" : "Copy Result"}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleShare}
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-pink-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-pink-700"
                                >
                                    <Share2 size={14} />
                                    Share Score
                                </button>
                            </div>
                        </div>
                        {/* Sponsored Curated Style Pick */}
                        <div className="mt-4 pt-2 border-t border-slate-100 text-left">
                            <HeartCraftedPeonyDressBanner variant="card" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
