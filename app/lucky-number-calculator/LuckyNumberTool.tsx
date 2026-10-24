"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles,
    Calendar,
    Sun,
    Moon,
    Shield,
    RotateCcw,
    Copy,
    Check,
    Share2,
    Compass,
    Gem,
    Palette,
    Award,
    HeartHandshake,
    AlertCircle,
    Flame,
    Zap,
} from "lucide-react";
import { toast } from "sonner";
import {
    calculateLuckyNumbers,
    type LuckyNumberCalculationResult,
} from "@/lib/lucky-number";

const MONTHS = [
    { value: 1, name: "January" },
    { value: 2, name: "February" },
    { value: 3, name: "March" },
    { value: 4, name: "April" },
    { value: 5, name: "May" },
    { value: 6, name: "June" },
    { value: 7, name: "July" },
    { value: 8, name: "August" },
    { value: 9, name: "September" },
    { value: 10, name: "October" },
    { value: 11, name: "November" },
    { value: 12, name: "December" },
];

const PRESETS = [
    { label: "15 Aug 1947", day: 15, month: 8, year: 1947 },
    { label: "28 Dec 1995", day: 28, month: 12, year: 1995 },
    { label: "07 Jul 1981", day: 7, month: 7, year: 1981 },
    { label: "24 Apr 1973", day: 24, month: 4, year: 1973 },
];

// Helper to determine max days in a selected month and year
function getDaysInMonth(month: number, year: number): number {
    return new Date(year, month, 0).getDate();
}

export function LuckyNumberTool(): React.ReactElement {
    const today = new Date();
    const [day, setDay] = useState<number>(15);
    const [month, setMonth] = useState<number>(8);
    const [year, setYear] = useState<number>(1995);
    const [isCalculating, setIsCalculating] = useState<boolean>(false);
    const [result, setResult] = useState<LuckyNumberCalculationResult | null>(null);
    const [copied, setCopied] = useState<boolean>(false);

    const maxDays = getDaysInMonth(month, year);
    const daysArray = Array.from({ length: maxDays }, (_, i) => i + 1);
    const yearsArray = Array.from({ length: 90 }, (_, i) => today.getFullYear() - i);

    const triggerConfetti = async () => {
        try {
            const confetti = (await import("canvas-confetti")).default;
            confetti({
                particleCount: 70,
                spread: 75,
                origin: { y: 0.6 },
                colors: ["#f59e0b", "#e11d48", "#8b5cf6", "#10b981", "#fbbf24"],
            });
        } catch {
            // Silently fall back
        }
    };

    const handleCalculate = (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        // Enforce valid day constraint for selected month
        const safeDay = Math.min(day, maxDays);
        if (safeDay !== day) {
            setDay(safeDay);
        }

        setIsCalculating(true);
        setTimeout(() => {
            const res = calculateLuckyNumbers(safeDay, month, year);
            setResult(res);
            setIsCalculating(false);
            triggerConfetti();
            toast.success("Lucky numbers and planetary profile calculated!");
        }, 320);
    };

    const handleReset = () => {
        setResult(null);
        setDay(15);
        setMonth(8);
        setYear(1995);
        setCopied(false);
    };

    const handleCopy = async () => {
        if (!result) return;
        const text = `✨ My Vedic Numerology Reading (DOB: ${result.formattedDate})
🌟 Mulank (Birth Number): ${result.mulank} (${result.mulankProfile.rulingPlanet} - ${result.mulankProfile.vedicPlanetName})
💫 Bhagyank (Destiny Number): ${result.bhagyank} (${result.bhagyankProfile.rulingPlanet})
🎨 Lucky Colors: ${result.luckyColors.join(", ")}
📅 Lucky Days: ${result.luckyDays.join(", ")}
💎 Lucky Gemstone: ${result.mulankProfile.luckyGems}
🤝 Compatible Numbers: ${result.mulankProfile.compatibleNumbers.join(", ")}
🔮 Calculate yours at: https://www.flamecalculator.in/lucky-number-calculator`;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("Vedic numerology summary copied to clipboard!");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Failed to copy. Please copy manually.");
        }
    };

    const handleShare = async () => {
        if (!result) return;
        const shareData = {
            title: `My Lucky Number is ${result.mulank} | FlameCalculator`,
            text: `I calculated my Mulank (${result.mulank}) and Bhagyank (${result.bhagyank}) using the Lucky Number Calculator!`,
            url: "https://www.flamecalculator.in/lucky-number-calculator",
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch {
                // User cancelled or unsupported
            }
        } else {
            handleCopy();
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Input Card Container */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-card/90 backdrop-blur-md border border-border/80 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden"
            >
                {/* Decorative background glow */}
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                    {/* Header Badge */}
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                            Vedic Date of Birth Engine
                        </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground mb-2">
                        Enter Your Date of Birth
                    </h2>
                    <p className="text-center text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-8">
                        Select your exact birth date below. Our algorithm calculates your primary <strong className="text-foreground">Mulank (Birth Number)</strong> and lifetime <strong className="text-foreground">Bhagyank (Destiny Number)</strong> in real time.
                    </p>

                    {/* Presets */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                        <span className="text-xs text-muted-foreground font-medium mr-1">Quick Try:</span>
                        {PRESETS.map((preset) => (
                            <button
                                key={preset.label}
                                type="button"
                                onClick={() => {
                                    setDay(preset.day);
                                    setMonth(preset.month);
                                    setYear(preset.year);
                                }}
                                className="text-xs px-3 py-1 rounded-full bg-secondary/70 hover:bg-secondary text-secondary-foreground border border-border transition-all hover:scale-105"
                            >
                                {preset.label}
                            </button>
                        ))}
                    </div>

                    {/* Form Controls */}
                    <form onSubmit={handleCalculate} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {/* Day Selector */}
                            <div>
                                <label
                                    htmlFor="birth-day"
                                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                                >
                                    Birth Day
                                </label>
                                <div className="relative">
                                    <select
                                        id="birth-day"
                                        value={day}
                                        onChange={(e) => setDay(Number(e.target.value))}
                                        className="w-full appearance-none bg-background/80 border border-input rounded-2xl px-4 py-3.5 text-base font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all cursor-pointer shadow-sm"
                                    >
                                        {daysArray.map((d) => (
                                            <option key={d} value={d}>
                                                {d} {d === 1 ? "st" : d === 2 ? "nd" : d === 3 ? "rd" : "th"}
                                            </option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                                        ▼
                                    </div>
                                </div>
                            </div>

                            {/* Month Selector */}
                            <div>
                                <label
                                    htmlFor="birth-month"
                                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                                >
                                    Birth Month
                                </label>
                                <div className="relative">
                                    <select
                                        id="birth-month"
                                        value={month}
                                        onChange={(e) => setMonth(Number(e.target.value))}
                                        className="w-full appearance-none bg-background/80 border border-input rounded-2xl px-4 py-3.5 text-base font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all cursor-pointer shadow-sm"
                                    >
                                        {MONTHS.map((m) => (
                                            <option key={m.value} value={m.value}>
                                                {m.name} ({m.value.toString().padStart(2, "0")})
                                            </option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                                        ▼
                                    </div>
                                </div>
                            </div>

                            {/* Year Selector */}
                            <div>
                                <label
                                    htmlFor="birth-year"
                                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                                >
                                    Birth Year
                                </label>
                                <div className="relative">
                                    <select
                                        id="birth-year"
                                        value={year}
                                        onChange={(e) => setYear(Number(e.target.value))}
                                        className="w-full appearance-none bg-background/80 border border-input rounded-2xl px-4 py-3.5 text-base font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all cursor-pointer shadow-sm"
                                    >
                                        {yearsArray.map((y) => (
                                            <option key={y} value={y}>
                                                {y}
                                            </option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                                        ▼
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={isCalculating}
                                className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-semibold text-base shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/35 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {isCalculating ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        <span>Decoding Celestial Coordinates...</span>
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-5 h-5" />
                                        <span>Calculate Lucky Number by Date of Birth</span>
                                    </>
                                )}
                            </button>

                            {result && (
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-secondary/80 hover:bg-secondary text-foreground font-medium transition-all hover:scale-[1.01] cursor-pointer"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                    <span>Reset</span>
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </motion.div>

            {/* Results Presentation */}
            <AnimatePresence mode="wait">
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.45 }}
                        className="mt-8 space-y-6"
                    >
                        {/* Hero Result Banner */}
                        <div className="bg-gradient-to-br from-amber-500/10 via-card to-rose-500/10 border-2 border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="text-center md:text-left">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-semibold mb-2">
                                        <Calendar className="w-3.5 h-3.5" />
                                        Reading for {result.formattedDate}
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                                        Your Core Vedic Numbers
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1 max-w-md">
                                        Governed by <strong className="text-foreground">{result.mulankProfile.rulingPlanet} ({result.mulankProfile.vedicPlanetName})</strong> &amp; <strong className="text-foreground">{result.bhagyankProfile.rulingPlanet}</strong>.
                                    </p>
                                </div>

                                {/* Twin Core Badges */}
                                <div className="flex items-center gap-4 sm:gap-6">
                                    {/* Mulank Badge */}
                                    <div className="flex flex-col items-center bg-card/90 border border-amber-500/40 rounded-2xl p-4 sm:p-5 shadow-md min-w-[120px] sm:min-w-[140px] text-center transform hover:scale-105 transition-transform">
                                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1">
                                            <Sun className="w-3.5 h-3.5" />
                                            Mulank (Birth)
                                        </span>
                                        <div className="text-4xl sm:text-5xl font-black text-amber-500 dark:text-amber-400 my-1">
                                            {result.mulank}
                                        </div>
                                        <span className="text-xs text-muted-foreground font-medium">
                                            {result.mulankProfile.rulingPlanet}
                                        </span>
                                    </div>

                                    {/* Bhagyank Badge */}
                                    <div className="flex flex-col items-center bg-card/90 border border-rose-500/40 rounded-2xl p-4 sm:p-5 shadow-md min-w-[120px] sm:min-w-[140px] text-center transform hover:scale-105 transition-transform">
                                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-1">
                                            <Moon className="w-3.5 h-3.5" />
                                            Bhagyank (Destiny)
                                        </span>
                                        <div className="text-4xl sm:text-5xl font-black text-rose-500 dark:text-rose-400 my-1">
                                            {result.bhagyank}
                                        </div>
                                        <span className="text-xs text-muted-foreground font-medium">
                                            {result.bhagyankProfile.rulingPlanet}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Share & Copy Bar */}
                            <div className="mt-6 pt-5 border-t border-border/70 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">Primary Lucky Set:</span>
                                    <div className="flex items-center gap-1.5">
                                        {result.primaryLuckyNumbers.map((num) => (
                                            <span
                                                key={num}
                                                className="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-300 font-bold text-xs flex items-center justify-center"
                                            >
                                                {num}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-secondary/80 hover:bg-secondary text-xs font-semibold text-foreground transition-all cursor-pointer"
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                                                <span>Copied!</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-3.5 h-3.5" />
                                                <span>Copy Summary</span>
                                            </>
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 text-white text-xs font-semibold hover:bg-amber-600 transition-all cursor-pointer shadow-sm"
                                    >
                                        <Share2 className="w-3.5 h-3.5" />
                                        <span>Share Reading</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Calculation Transparency (Math Proof) */}
                        <div className="bg-card/70 border border-border rounded-2xl p-5 sm:p-6 shadow-sm">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-amber-500" />
                                Mathematical Reduction Breakdown
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-secondary/40 rounded-xl p-4 border border-border/60">
                                    <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 block mb-1">
                                        Mulank (Birth Day Only):
                                    </span>
                                    <p className="text-xs sm:text-sm font-mono text-foreground break-words">
                                        {result.mulankSteps}
                                    </p>
                                    <p className="text-[11px] text-muted-foreground mt-2">
                                        Governs your inner psychological persona, natural talents, and emotional instincts.
                                    </p>
                                </div>
                                <div className="bg-secondary/40 rounded-xl p-4 border border-border/60">
                                    <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 block mb-1">
                                        Bhagyank (Full Day + Month + Year):
                                    </span>
                                    <p className="text-xs sm:text-sm font-mono text-foreground break-words">
                                        {result.bhagyankSteps}
                                    </p>
                                    <p className="text-[11px] text-muted-foreground mt-2">
                                        Governs your ultimate life destiny, career evolution, karmic tasks, and worldly achievements.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Personality & Celestial Profile */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Mulank Detailed Archetype */}
                            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                                            Birth Number {result.mulank} Archetype
                                        </span>
                                        <span className="px-2.5 py-0.5 rounded-full bg-secondary text-[11px] font-medium text-foreground">
                                            {result.mulankProfile.element} Element
                                        </span>
                                    </div>
                                    <h4 className="text-xl font-bold text-foreground mb-2">
                                        {result.mulankProfile.title}
                                    </h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                                        {result.mulankProfile.summary}
                                    </p>

                                    {/* Traits */}
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {result.mulankProfile.traits.map((t) => (
                                            <span
                                                key={t}
                                                className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-medium border border-amber-500/20"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-4 pt-4 border-t border-border/60">
                                    <p className="text-xs italic text-muted-foreground">
                                        &ldquo;{result.mulankProfile.affirmation}&rdquo;
                                    </p>
                                </div>
                            </div>

                            {/* Lucky Blueprint Matrix */}
                            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                                <h4 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                                    <Compass className="w-4 h-4 text-amber-500" />
                                    Your Cosmic Fortune Blueprint
                                </h4>

                                <div className="space-y-3.5 text-sm">
                                    {/* Lucky Colors */}
                                    <div className="flex items-start gap-3">
                                        <Palette className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-semibold text-foreground text-xs block">
                                                Auspicious Colors
                                            </span>
                                            <span className="text-muted-foreground text-xs">
                                                {result.luckyColors.join(", ")}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Lucky Days */}
                                    <div className="flex items-start gap-3">
                                        <Calendar className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-semibold text-foreground text-xs block">
                                                Auspicious Days of the Week
                                            </span>
                                            <span className="text-muted-foreground text-xs">
                                                {result.luckyDays.join(", ")}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Lucky Gemstone */}
                                    <div className="flex items-start gap-3">
                                        <Gem className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-semibold text-foreground text-xs block">
                                                Vedic Gemstone
                                            </span>
                                            <span className="text-muted-foreground text-xs">
                                                {result.mulankProfile.luckyGems}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Landmark Years */}
                                    <div className="flex items-start gap-3">
                                        <Award className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-semibold text-foreground text-xs block">
                                                Significant Milestone Years
                                            </span>
                                            <span className="text-muted-foreground text-xs">
                                                {result.luckyYears.join(", ")}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Compatibility & Dynamics */}
                        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                            <h4 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                                <HeartHandshake className="w-4 h-4 text-amber-500" />
                                Number Compatibility &amp; Relationship Harmony
                            </h4>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-4">
                                    <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold text-xs mb-2">
                                        <Shield className="w-3.5 h-3.5" />
                                        Friendly / Harmonious
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {result.mulankProfile.compatibleNumbers.map((n) => (
                                            <span
                                                key={n}
                                                className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-bold text-xs flex items-center justify-center"
                                            >
                                                {n}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-[11px] text-muted-foreground mt-2">
                                        Ideal for marriage, business partnerships, and close friendships.
                                    </p>
                                </div>

                                <div className="bg-blue-500/10 border border-blue-500/25 rounded-xl p-4">
                                    <div className="flex items-center gap-1.5 text-blue-700 dark:text-blue-400 font-semibold text-xs mb-2">
                                        <Shield className="w-3.5 h-3.5" />
                                        Neutral Numbers
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {result.mulankProfile.neutralNumbers.map((n) => (
                                            <span
                                                key={n}
                                                className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-800 dark:text-blue-300 font-bold text-xs flex items-center justify-center"
                                            >
                                                {n}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-[11px] text-muted-foreground mt-2">
                                        Balanced relations; requires mutual patience and clear communication.
                                    </p>
                                </div>

                                <div className="bg-rose-500/10 border border-rose-500/25 rounded-xl p-4">
                                    <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400 font-semibold text-xs mb-2">
                                        <AlertCircle className="w-3.5 h-3.5" />
                                        Challenging / Caution
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {result.mulankProfile.challengingNumbers.map((n) => (
                                            <span
                                                key={n}
                                                className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-800 dark:text-rose-300 font-bold text-xs flex items-center justify-center"
                                            >
                                                {n}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-[11px] text-muted-foreground mt-2">
                                        Opposing planetary energies; maintain conscious boundaries.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Celebrities Sharing Mulank */}
                        <div className="bg-secondary/40 border border-border rounded-2xl p-5 text-center">
                            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">
                                Notable Personalities Sharing Mulank {result.mulank}
                            </span>
                            <div className="flex flex-wrap justify-center items-center gap-2">
                                {result.mulankProfile.famousPersonalities.map((name) => (
                                    <span
                                        key={name}
                                        className="text-xs font-medium px-3 py-1 rounded-full bg-card border border-border/80 text-foreground"
                                    >
                                        ⭐ {name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
