"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles,
    Check,
    Copy,
    Share2,
    RotateCcw,
    Zap,
    ShieldCheck,
    AlertTriangle,
    Compass,
    Palette,
    Calendar,
    ArrowRight,
    Star,
    Layers,
    Smile,
} from "lucide-react";
import { toast } from "sonner";
import {
    calculateNameNumerology,
    type NameNumerologyResult,
    type NumerologySystem,
    CHALDEAN_MAP,
    PYTHAGOREAN_MAP,
} from "@/lib/name-numerology";
import { reduceToSingleDigit } from "@/lib/lucky-number";

const PRESETS = [
    { name: "Elon Musk", system: "chaldean" as const },
    { name: "Steve Jobs", system: "chaldean" as const },
    { name: "Sachin Tendulkar", system: "chaldean" as const },
    { name: "Aarav Sharma", system: "chaldean" as const },
];

export function NameNumerologyTool(): React.ReactElement {
    const [name, setName] = useState<string>("Sachin Tendulkar");
    const [system, setSystem] = useState<NumerologySystem>("chaldean");
    const [birthDay, setBirthDay] = useState<number | "">("");
    const [isCalculating, setIsCalculating] = useState<boolean>(false);
    const [result, setResult] = useState<NameNumerologyResult | null>(null);
    const [copied, setCopied] = useState<boolean>(false);

    // Interactive correction sandbox
    const [sandboxName, setSandboxName] = useState<string>("");
    const [sandboxResult, setSandboxResult] = useState<NameNumerologyResult | null>(null);

    const triggerConfetti = async () => {
        try {
            const confetti = (await import("canvas-confetti")).default;
            confetti({
                particleCount: 75,
                spread: 70,
                origin: { y: 0.6 },
                colors: ["#3b82f6", "#8b5cf6", "#ec4899", "#10b981", "#f59e0b"],
            });
        } catch {
            // Silently pass
        }
    };

    const handleCalculate = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        const trimmed = name.trim();
        if (!trimmed) {
            toast.error("Please enter a name to evaluate.");
            return;
        }

        setIsCalculating(true);
        setTimeout(() => {
            const res = calculateNameNumerology(trimmed, system);
            setResult(res);
            setSandboxName(trimmed);
            setSandboxResult(res);
            setIsCalculating(false);
            if (res.isHighlyAuspicious) {
                triggerConfetti();
            }
            toast.success("Name numerology frequency calculated!");
        }, 300);
    };

    const handleSandboxChange = (newVal: string) => {
        setSandboxName(newVal);
        if (newVal.trim()) {
            const res = calculateNameNumerology(newVal.trim(), system);
            setSandboxResult(res);
        } else {
            setSandboxResult(null);
        }
    };

    const handleReset = () => {
        setName("");
        setResult(null);
        setSandboxName("");
        setSandboxResult(null);
        setBirthDay("");
        setCopied(false);
    };

    const handleCopy = async () => {
        if (!result) return;
        const text = `✨ My Name Numerology Reading (${result.fullName})
System: ${result.system === "chaldean" ? "Chaldean (Vedic)" : "Pythagorean"}
💎 Compound Number: ${result.compoundTotal} (${result.insight.title} - ${result.insight.nature})
🌟 Root Number (Namaank): ${result.rootNumber} (Ruled by ${result.rulingPlanet})
🎨 Auspicious Colors: ${result.luckyColors.join(", ")}
📅 Auspicious Days: ${result.luckyDays.join(", ")}
🔮 Calculate yours at: https://www.flamecalculator.in/lucky-name-numerology-calculator`;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("Name numerology reading copied to clipboard!");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Could not copy. Please copy manually.");
        }
    };

    const handleShare = async () => {
        if (!result) return;
        const shareData = {
            title: `My Name Number is ${result.compoundTotal} (${result.rootNumber}) | FlameCalculator`,
            text: `I evaluated my name compound number (${result.compoundTotal}) using the Lucky Name Numerology Calculator!`,
            url: "https://www.flamecalculator.in/lucky-name-numerology-calculator",
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch {
                // Cancelled
            }
        } else {
            handleCopy();
        }
    };

    // Calculate alignment with birth day if provided
    let mulankAlignment: { mulank: number; status: "Harmonious" | "Neutral" | "Incompatible"; message: string } | null = null;
    if (result && typeof birthDay === "number" && birthDay >= 1 && birthDay <= 31) {
        const mulank = reduceToSingleDigit(birthDay).singleDigit;
        const isHarmonious = result.compatibleNumbers.includes(mulank);
        const isOpposing = (mulank === 1 && result.rootNumber === 8) || (mulank === 8 && result.rootNumber === 1);

        mulankAlignment = {
            mulank,
            status: isHarmonious ? "Harmonious" : isOpposing ? "Incompatible" : "Neutral",
            message: isHarmonious
                ? `Excellent harmony! Your Name Number (${result.rootNumber}) vibrates favorably with your Birth Mulank (${mulank}).`
                : isOpposing
                ? `Planetary friction detected between Sun (1) and Saturn (8). Consider a subtle spelling correction to adjust your compound total.`
                : `Balanced relationship between your Name Number (${result.rootNumber}) and Birth Mulank (${mulank}).`,
        };
    }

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
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                    {/* Header Badge */}
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/25">
                            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                            Chaldean &amp; Pythagorean Name Vibration Engine
                        </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground mb-2">
                        Enter Your Name for Numerology Analysis
                    </h2>
                    <p className="text-center text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-8">
                        Enter your first name or full name below. Our <strong className="text-foreground">lucky name numerology calculator</strong> reveals your compound name total, single root Namaank, and name correction guidance.
                    </p>

                    {/* Presets */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                        <span className="text-xs text-muted-foreground font-medium mr-1">Quick Presets:</span>
                        {PRESETS.map((p) => (
                            <button
                                key={p.name}
                                type="button"
                                onClick={() => {
                                    setName(p.name);
                                    setSystem(p.system);
                                }}
                                className="text-xs px-3 py-1 rounded-full bg-secondary/70 hover:bg-secondary text-secondary-foreground border border-border transition-all hover:scale-105"
                            >
                                {p.name}
                            </button>
                        ))}
                    </div>

                    {/* Form Controls */}
                    <form onSubmit={handleCalculate} className="space-y-6">
                        {/* Name Input */}
                        <div>
                            <label
                                htmlFor="person-name"
                                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                            >
                                Full Name or First Name
                            </label>
                            <input
                                id="person-name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Sachin Tendulkar"
                                className="w-full bg-background/80 border border-input rounded-2xl px-4 py-3.5 text-base sm:text-lg font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all shadow-sm"
                            />
                        </div>

                        {/* System Selection & Optional Birth Day */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Numerology System Switch */}
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                    Numerology System
                                </label>
                                <div className="grid grid-cols-2 gap-2 bg-secondary/50 p-1 rounded-2xl border border-border">
                                    <button
                                        type="button"
                                        onClick={() => setSystem("chaldean")}
                                        className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                                            system === "chaldean"
                                                ? "bg-blue-600 text-white shadow-sm"
                                                : "text-muted-foreground hover:text-foreground"
                                        }`}
                                    >
                                        Chaldean (Recommended)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSystem("pythagorean")}
                                        className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                                            system === "pythagorean"
                                                ? "bg-purple-600 text-white shadow-sm"
                                                : "text-muted-foreground hover:text-foreground"
                                        }`}
                                    >
                                        Pythagorean (Western)
                                    </button>
                                </div>
                            </div>

                            {/* Optional Birth Day for Mulank check */}
                            <div>
                                <label
                                    htmlFor="birth-day-check"
                                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                                >
                                    Birth Day of Month (Optional Alignment Check)
                                </label>
                                <select
                                    id="birth-day-check"
                                    value={birthDay}
                                    onChange={(e) => setBirthDay(e.target.value ? Number(e.target.value) : "")}
                                    className="w-full appearance-none bg-background/80 border border-input rounded-2xl px-4 py-3 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all cursor-pointer shadow-sm"
                                >
                                    <option value="">-- Select Day (1 to 31) for Harmony Check --</option>
                                    {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                                        <option key={d} value={d}>
                                            Born on the {d}{d === 1 ? "st" : d === 2 ? "nd" : d === 3 ? "rd" : "th"}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={isCalculating}
                                className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold text-base shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {isCalculating ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        <span>Decoding Name Vibrations...</span>
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-5 h-5" />
                                        <span>Calculate Name Numerology Score</span>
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
                        <div className="bg-gradient-to-br from-blue-500/10 via-card to-purple-500/10 border-2 border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="text-center md:text-left">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-2">
                                        <Layers className="w-3.5 h-3.5" />
                                        {result.system === "chaldean" ? "Chaldean Numerology System" : "Pythagorean Numerology System"}
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                                        {result.cleanedName}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1 max-w-md">
                                        Compound Vibration <strong className="text-foreground">{result.compoundTotal}</strong> &bull; Governed by <strong className="text-foreground">{result.rulingPlanet} ({result.vedicPlanetName})</strong>.
                                    </p>
                                </div>

                                {/* Twin Core Badges */}
                                <div className="flex items-center gap-4 sm:gap-6">
                                    {/* Compound Total Badge */}
                                    <div className="flex flex-col items-center bg-card/90 border border-blue-500/40 rounded-2xl p-4 sm:p-5 shadow-md min-w-[120px] sm:min-w-[140px] text-center transform hover:scale-105 transition-transform">
                                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                            Compound
                                        </span>
                                        <div className="text-4xl sm:text-5xl font-black text-blue-600 dark:text-blue-400 my-1">
                                            {result.compoundTotal}
                                        </div>
                                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                                            result.insight.nature === "Highly Auspicious"
                                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                                                : result.insight.nature === "Challenging"
                                                ? "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                                                : "bg-blue-500/15 text-blue-700 dark:text-blue-400"
                                        }`}>
                                            {result.insight.nature}
                                        </span>
                                    </div>

                                    {/* Root Single Digit (Namaank) */}
                                    <div className="flex flex-col items-center bg-card/90 border border-purple-500/40 rounded-2xl p-4 sm:p-5 shadow-md min-w-[120px] sm:min-w-[140px] text-center transform hover:scale-105 transition-transform">
                                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                                            Root (Namaank)
                                        </span>
                                        <div className="text-4xl sm:text-5xl font-black text-purple-600 dark:text-purple-400 my-1">
                                            {result.rootNumber}
                                        </div>
                                        <span className="text-xs text-muted-foreground font-medium">
                                            {result.rulingPlanet}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Share & Copy Bar */}
                            <div className="mt-6 pt-5 border-t border-border/70 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">Archetype Title:</span>
                                    <span className="text-xs font-bold text-foreground bg-secondary px-2.5 py-1 rounded-lg">
                                        {result.insight.title}
                                    </span>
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
                                                <span>Copy Reading</span>
                                            </>
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-all cursor-pointer shadow-sm"
                                    >
                                        <Share2 className="w-3.5 h-3.5" />
                                        <span>Share Result</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Mulank Alignment (if DOB was selected) */}
                        {mulankAlignment && (
                            <div className={`p-5 rounded-2xl border ${
                                mulankAlignment.status === "Harmonious"
                                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-950 dark:text-emerald-200"
                                    : mulankAlignment.status === "Incompatible"
                                    ? "bg-rose-500/10 border-rose-500/30 text-rose-950 dark:text-rose-200"
                                    : "bg-blue-500/10 border-blue-500/30 text-blue-950 dark:text-blue-200"
                            }`}>
                                <div className="flex items-start gap-3">
                                    {mulankAlignment.status === "Harmonious" ? (
                                        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                    ) : (
                                        <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                                    )}
                                    <div>
                                        <span className="font-bold text-xs uppercase tracking-wider block mb-1">
                                            Birth Mulank Alignment: {mulankAlignment.status}
                                        </span>
                                        <p className="text-xs sm:text-sm leading-relaxed">
                                            {mulankAlignment.message}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Letter-by-Letter Visual Breakdown */}
                        <div className="bg-card/70 border border-border rounded-2xl p-5 sm:p-6 shadow-sm">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-blue-500" />
                                Letter-by-Letter Alphabet Value Mapping
                            </h4>

                            <div className="flex flex-wrap gap-4">
                                {result.words.map((w, wIdx) => (
                                    <div key={wIdx} className="bg-secondary/40 border border-border/80 rounded-2xl p-3 sm:p-4">
                                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-2">
                                            Word {wIdx + 1} &bull; Sum: {w.total}
                                        </span>
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            {w.letters.map((l, lIdx) => (
                                                <div
                                                    key={lIdx}
                                                    className="flex flex-col items-center bg-card border border-border rounded-xl px-2.5 py-1.5 min-w-[34px] shadow-xs"
                                                >
                                                    <span className="text-sm font-bold text-foreground">
                                                        {l.letter}
                                                    </span>
                                                    <span className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
                                                        {l.value}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <p className="text-xs text-muted-foreground mt-4 font-mono">
                                Total Reduction: {result.words.map((w) => w.total).join(" + ")} = {result.compoundTotal} ➔ {result.rootNumber} ({result.rulingPlanet})
                            </p>
                        </div>

                        {/* Compound Insight Detailed Reading */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Ancient Meaning */}
                            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block mb-2">
                                        Compound Vibration {result.compoundTotal} Meaning
                                    </span>
                                    <h4 className="text-xl font-bold text-foreground mb-2">
                                        {result.insight.title}
                                    </h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                                        {result.insight.meaning}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-border/60">
                                    <span className="text-xs font-semibold text-foreground block mb-1">
                                        Ancient Numerological Advice:
                                    </span>
                                    <p className="text-xs text-muted-foreground">
                                        {result.insight.advice}
                                    </p>
                                </div>
                            </div>

                            {/* Planetary & Lucky Blueprint */}
                            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                                <h4 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                                    <Compass className="w-4 h-4 text-purple-500" />
                                    Planetary Association &amp; Auspicious Elements
                                </h4>

                                <div className="space-y-3.5 text-sm">
                                    <div className="flex items-start gap-3">
                                        <Star className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-semibold text-foreground text-xs block">
                                                Ruling Planet &amp; Vedic Deity
                                            </span>
                                            <span className="text-muted-foreground text-xs">
                                                {result.rulingPlanet} ({result.vedicPlanetName})
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Palette className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-semibold text-foreground text-xs block">
                                                Harmonious Colors
                                            </span>
                                            <span className="text-muted-foreground text-xs">
                                                {result.luckyColors.join(", ")}
                                            </span>
                                        </div>
                                    </div>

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

                                    <div className="flex items-start gap-3">
                                        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-semibold text-foreground text-xs block">
                                                Compatible Friendly Numbers
                                            </span>
                                            <span className="text-muted-foreground text-xs">
                                                {result.compatibleNumbers.join(", ")}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Spelling Correction Sandbox */}
                        <div className="bg-gradient-to-br from-secondary/60 to-card border-2 border-border rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="text-base font-bold text-foreground flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-amber-500" />
                                    Interactive Name Correction Sandbox
                                </h4>
                                <span className="text-xs bg-amber-500/15 text-amber-700 dark:text-amber-300 px-2.5 py-0.5 rounded-full font-semibold">
                                    Live Test
                                </span>
                            </div>
                            <p className="text-xs text-muted-foreground mb-4">
                                Test subtle spelling tweaks in real time (e.g. adding an &apos;A&apos;, an extra &apos;R&apos;, or changing an &apos;I&apos; to &apos;EE&apos;) to see how the compound number shifts toward auspicious fortunes like 19, 23, 24, 27, 32, 37, 41, or 46.
                            </p>

                            <div className="space-y-4">
                                <input
                                    type="text"
                                    value={sandboxName}
                                    onChange={(e) => handleSandboxChange(e.target.value)}
                                    placeholder="Type variations of your name..."
                                    className="w-full bg-background border border-input rounded-xl px-4 py-3 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                                />

                                {sandboxResult && (
                                    <div className="bg-background/80 border border-border/80 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                                        <div>
                                            <span className="text-xs text-muted-foreground block">
                                                Adjusted Spelling: <strong className="text-foreground">{sandboxResult.cleanedName}</strong>
                                            </span>
                                            <span className="text-xs font-semibold text-foreground">
                                                Compound {sandboxResult.compoundTotal} &bull; Root {sandboxResult.rootNumber} ({sandboxResult.rulingPlanet})
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                                                sandboxResult.insight.nature === "Highly Auspicious"
                                                    ? "bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                                                    : sandboxResult.insight.nature === "Challenging"
                                                    ? "bg-rose-500/20 text-rose-800 dark:text-rose-300"
                                                    : "bg-blue-500/20 text-blue-800 dark:text-blue-300"
                                            }`}>
                                                {sandboxResult.insight.nature}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* Auto-generated suggestions if available */}
                                {result.correctionSuggestions.length > 0 && (
                                    <div className="pt-2">
                                        <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block mb-2">
                                            Algorithmic Spelling Correction Ideas:
                                        </span>
                                        <div className="flex flex-wrap gap-2">
                                            {result.correctionSuggestions.map((s, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => handleSandboxChange(s.suggestedVariation)}
                                                    className="text-xs px-3 py-1.5 rounded-xl bg-card hover:bg-secondary border border-border text-foreground transition-all cursor-pointer flex items-center gap-1.5"
                                                >
                                                    <span className="font-bold text-amber-600 dark:text-amber-400">
                                                        {s.suggestedVariation}
                                                    </span>
                                                    <span className="text-[10px] text-muted-foreground">
                                                        ({s.changeType})
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
