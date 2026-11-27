"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Briefcase,
    Sparkles,
    Check,
    Copy,
    Share2,
    RotateCcw,
    Award,
    TrendingUp,
    UserCheck,
    Coins,
    Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { ZODIAC_SIGNS, type ZodiacSign } from "@/lib/navamsa";
import { calculateD10Sign, type D10Result } from "@/lib/d10";

const PRESETS: { label: string; sign: ZodiacSign; deg: number }[] = [
    { label: "Executive Sun (Leo 12.4°)", sign: "Leo", deg: 12.4 },
    { label: "Visionary Tech (Aquarius 18.2°)", sign: "Aquarius", deg: 18.2 },
    { label: "Corporate Finance (Taurus 7.5°)", sign: "Taurus", deg: 7.5 },
    { label: "Strategic Diplomat (Libra 24.1°)", sign: "Libra", deg: 24.1 },
];

export function D10CareerTool(): React.ReactElement {
    const [d1Sign, setD1Sign] = useState<ZodiacSign>("Leo");
    const [degree, setDegree] = useState<number>(12.4);
    const [isCalculating, setIsCalculating] = useState<boolean>(false);
    const [result, setResult] = useState<D10Result | null>(() => calculateD10Sign("Leo", 12.4));
    const [copied, setCopied] = useState<boolean>(false);

    const triggerConfetti = async () => {
        try {
            const confetti = (await import("canvas-confetti")).default;
            confetti({
                particleCount: 70,
                spread: 60,
                origin: { y: 0.6 },
                colors: ["#be185d", "#fb7185", "#fbbf24", "#fda4af"],
            });
        } catch {
            // Silently ignore
        }
    };

    const handleCalculate = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        setIsCalculating(true);

        setTimeout(() => {
            const res = calculateD10Sign(d1Sign, degree);
            setResult(res);
            setIsCalculating(false);
            triggerConfetti();
        }, 300);
    };

    const handleReset = () => {
        setD1Sign("Leo");
        setDegree(12.4);
        setResult(calculateD10Sign("Leo", 12.4));
    };

    const handleCopy = async () => {
        if (!result) return;
        const text = `D10 Dashamsha Career Analysis
D1 Ascendant: ${result.d1Sign} (${result.degree.toFixed(1)}°)
D10 Career Lagna: ${result.d10Sign} (${result.element} - Ruled by ${result.rulingPlanet})
Career Theme: ${result.careerTheme}
Leadership Style: ${result.leadershipStyle}
Professions: ${result.keyProfessions.join(", ")}
Calculated free at: https://www.flamecalculator.in/d9-navamsa-chart-calculator/d10-chart-calculator`;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("D10 Career reading copied to clipboard.");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Failed to copy reading.");
        }
    };

    const handleShare = async () => {
        if (!result) return;
        const shareData = {
            title: "D10 Dashamsha Career Analysis",
            text: `My D10 Career Lagna is ${result.d10Sign}! Discover your professional destiny on FLAMES Calculator.`,
            url: window.location.href,
        };
        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                handleCopy();
            }
        } catch {
            // Silently catch share dismiss
        }
    };

    return (
        <div className="w-full rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#ffe4e6] pb-6 md:flex-row md:items-center">
                <div>
                    <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-[#be185d]">
                        <Briefcase className="h-4 w-4" strokeWidth={1.5} />
                        <span>Interactive 10th Harmonic Divisional Calculator</span>
                    </div>
                    <h2 className="font-serif-display text-xl font-semibold text-[#260917] sm:text-2xl">
                        Calculate Your D10 Dashamsha Career Lagna
                    </h2>
                    <p className="mt-0.5 text-xs text-[#6d283d] sm:text-sm">
                        Select your Rashi (D1) Ascendant or 10th house sign and exact degree to compute your vocational D10 sign.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#fecdd3] bg-[#fff5f6] px-3.5 py-2 text-xs font-semibold text-[#6d283d] transition-colors duration-200 hover:bg-[#ffe4e6] hover:text-[#260917]"
                        title="Reset inputs"
                    >
                        <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Reset
                    </button>
                </div>
            </div>

            {/* Presets */}
            <div className="pb-2 pt-4">
                <span className="mb-2 block text-xs font-semibold text-[#883d52]">
                    Popular Preset Positions:
                </span>
                <div className="flex flex-wrap gap-2">
                    {PRESETS.map((p) => (
                        <button
                            key={p.label}
                            type="button"
                            onClick={() => {
                                setD1Sign(p.sign);
                                setDegree(p.deg);
                                const res = calculateD10Sign(p.sign, p.deg);
                                setResult(res);
                            }}
                            className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                                d1Sign === p.sign && Math.abs(degree - p.deg) < 0.1
                                    ? "border-[#be185d] bg-[#be185d] font-semibold text-white"
                                    : "border-[#fecdd3] bg-[#fff5f6] text-[#6d283d] hover:border-[#fb7185] hover:bg-[#ffe4e6]"
                            }`}
                        >
                            {p.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleCalculate} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#6d283d]">
                        D1 Ascendant (Lagna) or 10th House Sign:
                    </label>
                    <select
                        value={d1Sign}
                        onChange={(e) => setD1Sign(e.target.value as ZodiacSign)}
                        className="w-full cursor-pointer rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-2.5 text-sm font-medium text-[#260917] transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                    >
                        {ZODIAC_SIGNS.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#6d283d]">
                        Exact Degrees (0.0° to 29.9°):
                    </label>
                    <div className="flex items-center gap-3">
                        <input
                            type="range"
                            min="0"
                            max="29.9"
                            step="0.1"
                            value={degree}
                            onChange={(e) => setDegree(parseFloat(e.target.value))}
                            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#ffe4e6] accent-[#be185d]"
                        />
                        <span className="tabular-nums w-16 rounded-lg border border-[#fecdd3] bg-[#fff1f2] px-3 py-1.5 text-center font-mono text-sm font-semibold text-[#260917]">
                            {degree.toFixed(1)}°
                        </span>
                    </div>
                </div>

                <div className="pt-2 sm:col-span-2">
                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#be185d] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-65 sm:text-base"
                    >
                        {isCalculating ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                                Computing Dashamsha Harmonic...
                            </>
                        ) : (
                            <>
                                <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                                Compute D10 Career Dashamsha
                            </>
                        )}
                    </button>
                </div>
            </form>

            {/* Results Display */}
            <AnimatePresence>
                {result && !isCalculating && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="mt-8 border-t border-[#ffe4e6] pt-8"
                    >
                        <div className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-white sm:p-8">
                            <div className="flex flex-col justify-between gap-4 border-b border-rose-200/15 pb-6 sm:flex-row sm:items-center">
                                <div>
                                    <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-[#fda4af]">
                                        <Award className="h-4 w-4" strokeWidth={1.5} />
                                        Your D10 Dashamsha Career Identity
                                    </div>
                                    <div className="font-serif-display text-3xl font-semibold text-white sm:text-4xl">
                                        {result.d10Sign}
                                    </div>
                                    <div className="tabular-nums mt-1 text-xs text-rose-200/80 sm:text-sm">
                                        Derived from {result.d1Sign} at {result.degree.toFixed(1)}° (Part #{result.partIndex + 1} of 10)
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-xl border border-rose-200/20 bg-[#340e21]/90 px-3 py-1.5 text-xs font-semibold text-[#fda4af]">
                                        {result.element} Element
                                    </span>
                                    <span className="rounded-xl border border-rose-200/20 bg-[#340e21]/90 px-3 py-1.5 text-xs font-semibold text-[#fbbf24]">
                                        Lord: {result.rulingPlanet}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div className="space-y-4">
                                    <div className="rounded-2xl border border-rose-200/15 bg-[#340e21]/90 p-4">
                                        <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-white">
                                            <TrendingUp className="h-4 w-4 text-[#fb7185]" strokeWidth={1.5} />
                                            Professional Theme &amp; Life Calling
                                        </div>
                                        <p className="text-xs leading-relaxed text-rose-100/85 sm:text-sm">
                                            {result.careerTheme}
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-rose-200/15 bg-[#340e21]/90 p-4">
                                        <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-white">
                                            <UserCheck className="h-4 w-4 text-[#fda4af]" strokeWidth={1.5} />
                                            Executive &amp; Leadership Style
                                        </div>
                                        <p className="text-xs leading-relaxed text-rose-100/85 sm:text-sm">
                                            {result.leadershipStyle}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="rounded-2xl border border-rose-200/15 bg-[#340e21]/90 p-4">
                                        <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-white">
                                            <Briefcase className="h-4 w-4 text-[#fbbf24]" strokeWidth={1.5} />
                                            Top Recommended Career Sectors
                                        </div>
                                        <div className="mt-2 flex flex-wrap gap-1.5">
                                            {result.keyProfessions.map((prof) => (
                                                <span
                                                    key={prof}
                                                    className="rounded-lg border border-rose-200/15 bg-[#260917]/80 px-2.5 py-1 text-xs font-medium text-rose-100"
                                                >
                                                    {prof}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="rounded-2xl border border-rose-200/15 bg-[#340e21]/90 p-4">
                                        <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-white">
                                            <Coins className="h-4 w-4 text-emerald-300" strokeWidth={1.5} />
                                            Long-Term Wealth Potential
                                        </div>
                                        <p className="text-xs leading-relaxed text-rose-100/85 sm:text-sm">
                                            {result.wealthPotential}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rose-200/15 pt-6">
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200/20 bg-[#340e21] px-4 py-2 text-xs font-semibold text-rose-100 transition-colors duration-200 hover:bg-[#4c1630]"
                                    >
                                        {copied ? (
                                            <Check className="h-4 w-4 text-emerald-400" strokeWidth={1.5} />
                                        ) : (
                                            <Copy className="h-4 w-4" strokeWidth={1.5} />
                                        )}
                                        {copied ? "Copied" : "Copy Analysis"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#be185d] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#9f1239]"
                                    >
                                        <Share2 className="h-4 w-4" strokeWidth={1.5} />
                                        Share
                                    </button>
                                </div>

                                <div className="text-xs text-rose-200/75">
                                    Based on authentic Parashara Dashamsha mathematics (Brihat Parashara Hora Shastra).
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
