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
    ShieldCheck,
    UserCheck,
    Coins,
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
                colors: ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b"],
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
        const text = `⭐ D10 Dashamsha Career Analysis ⭐
D1 Ascendant: ${result.d1Sign} (${result.degree.toFixed(1)}°)
D10 Career Lagna: ${result.d10Sign} (${result.element} - Ruled by ${result.rulingPlanet})
Career Theme: ${result.careerTheme}
Leadership Style: ${result.leadershipStyle}
Professions: ${result.keyProfessions.join(", ")}
Calculated free at: https://www.flamecalculator.in/d9-navamsa-chart-calculator/d10-chart-calculator`;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("D10 Career reading copied to clipboard!");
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
        <div className="w-full bg-card border border-border/80 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden backdrop-blur-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border/60">
                <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                        <Briefcase className="w-4 h-4" />
                        <span>Interactive 10th Harmonic Divisional Calculator</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                        Calculate Your D10 Dashamsha Career Lagna
                    </h2>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                        Select your Rashi (D1) Ascendant or 10th house sign and exact degree to compute your vocational D10 sign.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border text-xs font-medium text-muted-foreground hover:bg-secondary transition-colors"
                        title="Reset inputs"
                    >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset
                    </button>
                </div>
            </div>

            {/* Presets */}
            <div className="pt-4 pb-2">
                <span className="text-xs font-semibold text-muted-foreground block mb-2">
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
                            className={`text-xs px-3 py-1.5 rounded-xl border transition-all ${
                                d1Sign === p.sign && Math.abs(degree - p.deg) < 0.1
                                    ? "bg-blue-600 text-white border-blue-600 font-semibold"
                                    : "bg-secondary/40 hover:bg-secondary border-border text-foreground"
                            }`}
                        >
                            {p.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleCalculate} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                        D1 Ascendant (Lagna) or 10th House Sign:
                    </label>
                    <select
                        value={d1Sign}
                        onChange={(e) => setD1Sign(e.target.value as ZodiacSign)}
                        className="w-full px-4 py-2.5 rounded-xl bg-background border border-border text-foreground text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                        {ZODIAC_SIGNS.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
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
                            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                        <span className="px-3 py-1.5 rounded-lg bg-secondary text-foreground text-sm font-mono font-bold w-16 text-center">
                            {degree.toFixed(1)}°
                        </span>
                    </div>
                </div>

                <div className="sm:col-span-2 pt-2">
                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
                    >
                        {isCalculating ? (
                            <>
                                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                                Computing Dashamsha Harmonic...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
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
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-8 pt-8 border-t border-border/80"
                    >
                        {/* Result Card */}
                        <div className="bg-gradient-to-br from-blue-500/10 via-card to-purple-500/10 border-2 border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-lg">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
                                <div>
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                                        <Award className="w-4 h-4" />
                                        Your D10 Dashamsha Career Identity
                                    </div>
                                    <div className="text-3xl sm:text-4xl font-extrabold text-foreground font-serif">
                                        {result.d10Sign}
                                    </div>
                                    <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                                        Derived from {result.d1Sign} at {result.degree.toFixed(1)}° (Part #{result.partIndex + 1} of 10)
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="px-3 py-1.5 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                                        {result.element} Element
                                    </span>
                                    <span className="px-3 py-1.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-700 dark:text-purple-300 text-xs font-semibold">
                                        Lord: {result.rulingPlanet}
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                <div className="space-y-4">
                                    <div className="bg-card/70 border border-border/70 rounded-2xl p-4">
                                        <div className="flex items-center gap-2 font-bold text-foreground text-sm mb-1.5">
                                            <TrendingUp className="w-4 h-4 text-blue-500" />
                                            Professional Theme &amp; Life Calling
                                        </div>
                                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                            {result.careerTheme}
                                        </p>
                                    </div>

                                    <div className="bg-card/70 border border-border/70 rounded-2xl p-4">
                                        <div className="flex items-center gap-2 font-bold text-foreground text-sm mb-1.5">
                                            <UserCheck className="w-4 h-4 text-indigo-500" />
                                            Executive &amp; Leadership Style
                                        </div>
                                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                            {result.leadershipStyle}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="bg-card/70 border border-border/70 rounded-2xl p-4">
                                        <div className="flex items-center gap-2 font-bold text-foreground text-sm mb-1.5">
                                            <Briefcase className="w-4 h-4 text-purple-500" />
                                            Top Recommended Career Sectors
                                        </div>
                                        <div className="flex flex-wrap gap-1.5 mt-2">
                                            {result.keyProfessions.map((prof) => (
                                                <span
                                                    key={prof}
                                                    className="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-medium"
                                                >
                                                    {prof}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-card/70 border border-border/70 rounded-2xl p-4">
                                        <div className="flex items-center gap-2 font-bold text-foreground text-sm mb-1.5">
                                            <Coins className="w-4 h-4 text-emerald-500" />
                                            Long-Term Wealth Potential
                                        </div>
                                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                            {result.wealthPotential}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-6 border-t border-border/60">
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition-colors"
                                    >
                                        {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                                        {copied ? "Copied" : "Copy Analysis"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition-colors"
                                    >
                                        <Share2 className="w-4 h-4" />
                                        Share
                                    </button>
                                </div>

                                <div className="text-xs text-muted-foreground">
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
