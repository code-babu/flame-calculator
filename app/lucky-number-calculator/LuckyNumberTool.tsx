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
    Zap,
    ChevronDown,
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
                colors: ["#be185d", "#e11d48", "#fbbf24", "#fda4af", "#881337"],
            });
        } catch {
            // Silently fall back
        }
    };

    const handleCalculate = (e?: React.FormEvent) => {
        if (e) e.preventDefault();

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
            toast.success("Lucky numbers and planetary profile calculated.");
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
        const text = `My Vedic Numerology Reading (DOB: ${result.formattedDate})
Mulank (Birth Number): ${result.mulank} (${result.mulankProfile.rulingPlanet} - ${result.mulankProfile.vedicPlanetName})
Bhagyank (Destiny Number): ${result.bhagyank} (${result.bhagyankProfile.rulingPlanet})
Lucky Colors: ${result.luckyColors.join(", ")}
Lucky Days: ${result.luckyDays.join(", ")}
Lucky Gemstone: ${result.mulankProfile.luckyGems}
Compatible Numbers: ${result.mulankProfile.compatibleNumbers.join(", ")}
Calculate yours at: https://www.flamecalculator.in/lucky-number-calculator`;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("Vedic numerology summary copied to clipboard.");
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="bg-white border border-[#fecdd3] rounded-3xl p-6 sm:p-10 shadow-sm"
            >
                <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#fff1f2] text-[#be185d] border border-[#fecdd3]">
                        <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Vedic Date of Birth Engine
                    </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#260917] font-serif mb-2">
                    Enter Your Date of Birth
                </h2>
                <p className="text-center text-sm sm:text-base text-[#6d283d] max-w-xl mx-auto mb-8">
                    Select your exact birth date below. Our algorithm calculates your primary <strong className="text-[#260917]">Mulank (Birth Number)</strong> and lifetime <strong className="text-[#260917]">Bhagyank (Destiny Number)</strong> in real time.
                </p>

                {/* Presets */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                    <span className="text-xs text-[#883d52] font-medium mr-1">Quick Try:</span>
                    {PRESETS.map((preset) => (
                        <button
                            key={preset.label}
                            type="button"
                            onClick={() => {
                                setDay(preset.day);
                                setMonth(preset.month);
                                setYear(preset.year);
                            }}
                            className="text-xs px-3 py-1.5 rounded-full bg-[#fff5f6] hover:bg-[#ffe4e6] text-[#4c1026] border border-[#fecdd3] transition-colors cursor-pointer tabular-nums"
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
                                className="block text-xs font-semibold text-[#4c1026] mb-2"
                            >
                                Birth Day
                            </label>
                            <div className="relative">
                                <select
                                    id="birth-day"
                                    value={day}
                                    onChange={(e) => setDay(Number(e.target.value))}
                                    className="w-full appearance-none bg-[#fff5f6] border border-[#fecdd3] rounded-2xl px-4 py-3.5 pr-10 text-base font-medium text-[#260917] focus:outline-none focus:ring-2 focus:ring-[#be185d]/30 focus:border-[#be185d] transition-colors cursor-pointer tabular-nums"
                                >
                                    {daysArray.map((d) => (
                                        <option key={d} value={d}>
                                            {d} {d === 1 ? "st" : d === 2 ? "nd" : d === 3 ? "rd" : "th"}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="w-4 h-4 text-[#883d52] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
                            </div>
                        </div>

                        {/* Month Selector */}
                        <div>
                            <label
                                htmlFor="birth-month"
                                className="block text-xs font-semibold text-[#4c1026] mb-2"
                            >
                                Birth Month
                            </label>
                            <div className="relative">
                                <select
                                    id="birth-month"
                                    value={month}
                                    onChange={(e) => setMonth(Number(e.target.value))}
                                    className="w-full appearance-none bg-[#fff5f6] border border-[#fecdd3] rounded-2xl px-4 py-3.5 pr-10 text-base font-medium text-[#260917] focus:outline-none focus:ring-2 focus:ring-[#be185d]/30 focus:border-[#be185d] transition-colors cursor-pointer tabular-nums"
                                >
                                    {MONTHS.map((m) => (
                                        <option key={m.value} value={m.value}>
                                            {m.name} ({m.value.toString().padStart(2, "0")})
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="w-4 h-4 text-[#883d52] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
                            </div>
                        </div>

                        {/* Year Selector */}
                        <div>
                            <label
                                htmlFor="birth-year"
                                className="block text-xs font-semibold text-[#4c1026] mb-2"
                            >
                                Birth Year
                            </label>
                            <div className="relative">
                                <select
                                    id="birth-year"
                                    value={year}
                                    onChange={(e) => setYear(Number(e.target.value))}
                                    className="w-full appearance-none bg-[#fff5f6] border border-[#fecdd3] rounded-2xl px-4 py-3.5 pr-10 text-base font-medium text-[#260917] focus:outline-none focus:ring-2 focus:ring-[#be185d]/30 focus:border-[#be185d] transition-colors cursor-pointer tabular-nums"
                                >
                                    {yearsArray.map((y) => (
                                        <option key={y} value={y}>
                                            {y}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="w-4 h-4 text-[#883d52] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
                            </div>
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={isCalculating}
                            className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#be185d] hover:bg-[#9f1239] text-white font-semibold text-base shadow-sm transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {isCalculating ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    <span>Decoding Celestial Coordinates...</span>
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                                    <span>Calculate Lucky Number by Date of Birth</span>
                                </>
                            )}
                        </button>

                        {result && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-[#fff1f2] hover:bg-[#ffe4e6] border border-[#fecdd3] text-[#4c1026] font-medium transition-colors cursor-pointer"
                            >
                                <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                                <span>Reset</span>
                            </button>
                        )}
                    </div>
                </form>
            </motion.div>

            {/* Results Presentation */}
            <AnimatePresence mode="wait">
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.35 }}
                        className="mt-8 space-y-6"
                    >
                        {/* Hero Result Banner */}
                        <div className="velvet-surface border border-rose-200/15 rounded-3xl p-6 sm:p-8 shadow-md text-white">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="text-center md:text-left">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#fda4af] text-xs font-medium mb-3 tabular-nums">
                                        <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        Reading for {result.formattedDate}
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                                        Your Core Vedic Numbers
                                    </h3>
                                    <p className="text-sm text-rose-100/80 mt-1 max-w-md">
                                        Governed by <strong className="text-white">{result.mulankProfile.rulingPlanet} ({result.mulankProfile.vedicPlanetName})</strong> &amp; <strong className="text-white">{result.bhagyankProfile.rulingPlanet}</strong>.
                                    </p>
                                </div>

                                {/* Twin Core Badges */}
                                <div className="flex items-center gap-4 sm:gap-5">
                                    <div className="flex flex-col items-center bg-[#340e21]/90 border border-rose-200/20 rounded-2xl p-4 sm:p-5 min-w-[125px] sm:min-w-[140px] text-center">
                                        <span className="text-xs font-semibold text-[#fbbf24] flex items-center gap-1">
                                            <Sun className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            Mulank (Birth)
                                        </span>
                                        <div className="text-4xl sm:text-5xl font-bold text-white my-1 tabular-nums">
                                            {result.mulank}
                                        </div>
                                        <span className="text-xs text-rose-100/75 font-medium">
                                            {result.mulankProfile.rulingPlanet}
                                        </span>
                                    </div>

                                    <div className="flex flex-col items-center bg-[#340e21]/90 border border-rose-200/20 rounded-2xl p-4 sm:p-5 min-w-[125px] sm:min-w-[140px] text-center">
                                        <span className="text-xs font-semibold text-[#fda4af] flex items-center gap-1">
                                            <Moon className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            Bhagyank (Destiny)
                                        </span>
                                        <div className="text-4xl sm:text-5xl font-bold text-white my-1 tabular-nums">
                                            {result.bhagyank}
                                        </div>
                                        <span className="text-xs text-rose-100/75 font-medium">
                                            {result.bhagyankProfile.rulingPlanet}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Share & Copy Bar */}
                            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-rose-100/75">Primary Lucky Set:</span>
                                    <div className="flex items-center gap-1.5">
                                        {result.primaryLuckyNumbers.map((num) => (
                                            <span
                                                key={num}
                                                className="w-7 h-7 rounded-lg bg-white/10 border border-white/15 text-white font-semibold text-xs flex items-center justify-center tabular-nums"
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
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="w-3.5 h-3.5 text-emerald-300" strokeWidth={1.5} />
                                                <span>Copied</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                                                <span>Copy Summary</span>
                                            </>
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-[#260917] text-xs font-semibold hover:bg-[#ffe4e6] transition-colors cursor-pointer"
                                    >
                                        <Share2 className="w-3.5 h-3.5 text-[#be185d]" strokeWidth={1.5} />
                                        <span>Share Reading</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Calculation Transparency (Math Proof) */}
                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 sm:p-6 shadow-xs">
                            <h4 className="text-sm font-bold text-[#260917] mb-3 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                Mathematical Reduction Breakdown
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-[#fff1f2] rounded-xl p-4 border border-[#fecdd3]">
                                    <span className="text-xs font-semibold text-[#be185d] block mb-1">
                                        Mulank (Birth Day Only):
                                    </span>
                                    <p className="text-xs sm:text-sm font-mono text-[#260917] break-words tabular-nums">
                                        {result.mulankSteps}
                                    </p>
                                    <p className="text-xs text-[#6d283d] mt-2">
                                        Governs your inner psychological persona, natural talents, and emotional instincts.
                                    </p>
                                </div>
                                <div className="bg-[#fff1f2] rounded-xl p-4 border border-[#fecdd3]">
                                    <span className="text-xs font-semibold text-[#9f1239] block mb-1">
                                        Bhagyank (Full Day + Month + Year):
                                    </span>
                                    <p className="text-xs sm:text-sm font-mono text-[#260917] break-words tabular-nums">
                                        {result.bhagyankSteps}
                                    </p>
                                    <p className="text-xs text-[#6d283d] mt-2">
                                        Governs your ultimate life destiny, career evolution, karmic tasks, and worldly achievements.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Personality & Celestial Profile */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Mulank Detailed Archetype */}
                            <div className="bg-white border border-[#fecdd3] rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-xs font-semibold text-[#be185d] tabular-nums">
                                            Birth Number {result.mulank} Archetype
                                        </span>
                                        <span className="px-2.5 py-0.5 rounded-full bg-[#fff1f2] border border-[#fecdd3] text-xs font-medium text-[#4c1026]">
                                            {result.mulankProfile.element} Element
                                        </span>
                                    </div>
                                    <h4 className="text-xl font-bold text-[#260917] font-serif mb-2">
                                        {result.mulankProfile.title}
                                    </h4>
                                    <p className="text-sm text-[#6d283d] leading-relaxed mb-4">
                                        {result.mulankProfile.summary}
                                    </p>

                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {result.mulankProfile.traits.map((t) => (
                                            <span
                                                key={t}
                                                className="px-2.5 py-1 rounded-lg bg-[#fff1f2] text-[#9f1239] text-xs font-medium border border-[#fecdd3]"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-4 pt-4 border-t border-[#fecdd3]/70">
                                    <p className="text-xs italic text-[#6d283d]">
                                        &ldquo;{result.mulankProfile.affirmation}&rdquo;
                                    </p>
                                </div>
                            </div>

                            {/* Lucky Blueprint Matrix */}
                            <div className="bg-white border border-[#fecdd3] rounded-2xl p-6 shadow-xs">
                                <h4 className="text-base font-bold text-[#260917] mb-4 flex items-center gap-2">
                                    <Compass className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                    Your Cosmic Fortune Blueprint
                                </h4>

                                <div className="space-y-3.5 text-sm">
                                    <div className="flex items-start gap-3">
                                        <Palette className="w-4 h-4 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <div>
                                            <span className="font-semibold text-[#260917] text-xs block">
                                                Auspicious Colors
                                            </span>
                                            <span className="text-[#6d283d] text-xs">
                                                {result.luckyColors.join(", ")}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Calendar className="w-4 h-4 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <div>
                                            <span className="font-semibold text-[#260917] text-xs block">
                                                Auspicious Days of the Week
                                            </span>
                                            <span className="text-[#6d283d] text-xs">
                                                {result.luckyDays.join(", ")}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Gem className="w-4 h-4 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <div>
                                            <span className="font-semibold text-[#260917] text-xs block">
                                                Vedic Gemstone
                                            </span>
                                            <span className="text-[#6d283d] text-xs">
                                                {result.mulankProfile.luckyGems}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Award className="w-4 h-4 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <div>
                                            <span className="font-semibold text-[#260917] text-xs block">
                                                Significant Milestone Years
                                            </span>
                                            <span className="text-[#6d283d] text-xs tabular-nums">
                                                {result.luckyYears.join(", ")}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Compatibility & Dynamics */}
                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-6 shadow-xs">
                            <h4 className="text-base font-bold text-[#260917] mb-4 flex items-center gap-2">
                                <HeartHandshake className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                Number Compatibility &amp; Relationship Harmony
                            </h4>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                                    <div className="flex items-center gap-1.5 text-emerald-800 font-semibold text-xs mb-2">
                                        <Shield className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        Friendly / Harmonious
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {result.mulankProfile.compatibleNumbers.map((n) => (
                                            <span
                                                key={n}
                                                className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center justify-center tabular-nums"
                                            >
                                                {n}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-xs text-emerald-900/80 mt-2">
                                        Ideal for marriage, business partnerships, and close friendships.
                                    </p>
                                </div>

                                <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-xl p-4">
                                    <div className="flex items-center gap-1.5 text-[#9f1239] font-semibold text-xs mb-2">
                                        <Shield className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        Neutral Numbers
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {result.mulankProfile.neutralNumbers.map((n) => (
                                            <span
                                                key={n}
                                                className="w-7 h-7 rounded-lg bg-[#ffe4e6] text-[#881337] font-bold text-xs flex items-center justify-center tabular-nums"
                                            >
                                                {n}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-xs text-[#6d283d] mt-2">
                                        Balanced relations; requires mutual patience and clear communication.
                                    </p>
                                </div>

                                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                                    <div className="flex items-center gap-1.5 text-amber-800 font-semibold text-xs mb-2">
                                        <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        Challenging / Caution
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {result.mulankProfile.challengingNumbers.map((n) => (
                                            <span
                                                key={n}
                                                className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-bold text-xs flex items-center justify-center tabular-nums"
                                            >
                                                {n}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-xs text-amber-900/80 mt-2">
                                        Opposing planetary energies; maintain conscious boundaries.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Celebrities Sharing Mulank */}
                        <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-2xl p-5 text-center">
                            <span className="text-xs font-semibold text-[#883d52] block mb-2.5 tabular-nums">
                                Notable Personalities Sharing Mulank {result.mulank}
                            </span>
                            <div className="flex flex-wrap justify-center items-center gap-2">
                                {result.mulankProfile.famousPersonalities.map((name) => (
                                    <span
                                        key={name}
                                        className="text-xs font-medium px-3 py-1 rounded-full bg-white border border-[#fecdd3] text-[#260917]"
                                    >
                                        {name}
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
