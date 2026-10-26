"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles,
    Phone,
    Check,
    Copy,
    Share2,
    RotateCcw,
    Zap,
    ShieldCheck,
    AlertTriangle,
    Briefcase,
    Award,
    Hash,
    Layers,
    Smile,
} from "lucide-react";
import { toast } from "sonner";
import {
    analyzeMobileNumber,
    type PhoneDigitAnalysis,
} from "@/lib/mobile-numerology";
import { reduceToSingleDigit } from "@/lib/lucky-number";

const PRESETS = [
    { label: "VIP 5 Total (Sales)", number: "98155 52210" },
    { label: "Luxury 6 Total (Venus)", number: "98223 33311" },
    { label: "Executive 1 Total (Sun)", number: "98100 11181" },
    { label: "Knowledge 3 Total (Guru)", number: "98450 33211" },
];

export function MobileNumerologyTool(): React.ReactElement {
    const [phone, setPhone] = useState<string>("98155 52210");
    const [birthDay, setBirthDay] = useState<number | "">("");
    const [isCalculating, setIsCalculating] = useState<boolean>(false);
    const [result, setResult] = useState<PhoneDigitAnalysis | null>(null);
    const [copied, setCopied] = useState<boolean>(false);

    const cleanDigits = phone.replace(/\D/g, "");

    const triggerConfetti = async () => {
        try {
            const confetti = (await import("canvas-confetti")).default;
            confetti({
                particleCount: 75,
                spread: 70,
                origin: { y: 0.6 },
                colors: ["#10b981", "#3b82f6", "#f59e0b", "#ec4899", "#8b5cf6"],
            });
        } catch {
            // Silently fall back
        }
    };

    const handleCalculate = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (cleanDigits.length < 7) {
            toast.error("Please enter a valid telephone/mobile number (at least 7 to 10 digits).");
            return;
        }

        setIsCalculating(true);
        setTimeout(() => {
            const res = analyzeMobileNumber(phone);
            setResult(res);
            setIsCalculating(false);
            if (res && (res.businessRating === "Outstanding" || res.businessRating === "Very Good")) {
                triggerConfetti();
            }
            toast.success("Phone numerology frequency analyzed!");
        }, 320);
    };

    const handleReset = () => {
        setPhone("");
        setBirthDay("");
        setResult(null);
        setCopied(false);
    };

    const handleCopy = async () => {
        if (!result) return;
        const text = `📱 Mobile Number Numerology (${result.rawInput})
🌟 Total Sum: ${result.sum} ➔ Root Number: ${result.rootNumber} (${result.rulingPlanet} - ${result.vedicPlanetName})
💼 Commercial Suitability: ${result.businessRating}
🏆 Title: ${result.title}
✨ Key Traits: ${result.summary}
🔮 Analyze yours at: https://www.flamecalculator.in/mobile-number-numerology-calculator`;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("Mobile numerology analysis copied to clipboard!");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Failed to copy. Please copy manually.");
        }
    };

    const handleShare = async () => {
        if (!result) return;
        const shareData = {
            title: `My Phone Number Total is ${result.rootNumber} | FlameCalculator`,
            text: `I analyzed my mobile number (${result.rootNumber} - ${result.rulingPlanet}) using the Mobile Number Numerology Calculator!`,
            url: "https://www.flamecalculator.in/mobile-number-numerology-calculator",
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
        const friendlyToMulank: Record<number, number[]> = {
            1: [1, 2, 3, 5, 9],
            2: [1, 2, 5, 7],
            3: [1, 2, 3, 5, 7, 9],
            4: [1, 5, 6, 7],
            5: [1, 2, 3, 5, 6],
            6: [1, 5, 6, 7, 8],
            7: [1, 2, 4, 5, 7],
            8: [3, 5, 6, 7],
            9: [1, 2, 3, 5],
        };

        const isFriendly = (friendlyToMulank[mulank] || []).includes(result.rootNumber);
        const isEnemy = (mulank === 1 && result.rootNumber === 8) || (mulank === 8 && result.rootNumber === 1);

        mulankAlignment = {
            mulank,
            status: isFriendly ? "Harmonious" : isEnemy ? "Incompatible" : "Neutral",
            message: isFriendly
                ? `Excellent match! Your Phone Total (${result.rootNumber}) vibrates harmoniously with your Birth Mulank (${mulank}).`
                : isEnemy
                ? `Sun-Saturn clash detected! A phone totaling ${result.rootNumber} may cause delays for a person born on the ${birthDay}th (Mulank ${mulank}).`
                : `Balanced relationship between Phone Total (${result.rootNumber}) and Birth Mulank (${mulank}).`,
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
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                    {/* Header Badge */}
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                            Acoustic &amp; Digital Phone Vibration Engine
                        </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground mb-2">
                        Enter Your Mobile or SIM Number
                    </h2>
                    <p className="text-center text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-8">
                        Type your 10-digit mobile number below. Our <strong className="text-foreground">mobile number numerology</strong> calculator checks total root frequency, business sales suitability, and repeating digit clusters.
                    </p>

                    {/* Presets */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                        <span className="text-xs text-muted-foreground font-medium mr-1">Quick Presets:</span>
                        {PRESETS.map((p) => (
                            <button
                                key={p.label}
                                type="button"
                                onClick={() => setPhone(p.number)}
                                className="text-xs px-3 py-1 rounded-full bg-secondary/70 hover:bg-secondary text-secondary-foreground border border-border transition-all hover:scale-105"
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>

                    {/* Form Controls */}
                    <form onSubmit={handleCalculate} className="space-y-6">
                        {/* Phone Number Input */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label
                                    htmlFor="phone-number"
                                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                                >
                                    Mobile Phone Number
                                </label>
                                <span className={`text-xs font-mono font-bold ${
                                    cleanDigits.length === 10
                                        ? "text-emerald-600 dark:text-emerald-400"
                                        : "text-muted-foreground"
                                }`}>
                                    {cleanDigits.length} / 10 Digits
                                </span>
                            </div>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                                    <Phone className="w-5 h-5 text-emerald-500" />
                                </div>
                                <input
                                    id="phone-number"
                                    type="text"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="e.g. 98765 43210"
                                    className="w-full bg-background/80 border border-input rounded-2xl pl-12 pr-4 py-3.5 text-base sm:text-lg font-mono font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all shadow-sm"
                                />
                            </div>
                        </div>

                        {/* Optional Birth Day for Mulank Alignment Check */}
                        <div>
                            <label
                                htmlFor="birth-day-alignment"
                                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                            >
                                Your Birth Day of Month (Optional Personal Alignment Check)
                            </label>
                            <select
                                id="birth-day-alignment"
                                value={birthDay}
                                onChange={(e) => setBirthDay(e.target.value ? Number(e.target.value) : "")}
                                className="w-full appearance-none bg-background/80 border border-input rounded-2xl px-4 py-3 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all cursor-pointer shadow-sm"
                            >
                                <option value="">-- Select Day (1 to 31) for Harmony Check --</option>
                                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                                    <option key={d} value={d}>
                                        Born on the {d}{d === 1 ? "st" : d === 2 ? "nd" : d === 3 ? "rd" : "th"}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={isCalculating}
                                className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 text-white font-semibold text-base shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/35 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {isCalculating ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        <span>Decoding Phone Vibrations...</span>
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-5 h-5" />
                                        <span>Analyze Mobile Number Numerology</span>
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
                        <div className="bg-gradient-to-br from-emerald-500/10 via-card to-blue-500/10 border-2 border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="text-center md:text-left">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-2">
                                        <Phone className="w-3.5 h-3.5" />
                                        {result.rawInput}
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                                        {result.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1 max-w-md">
                                        Governed by <strong className="text-foreground">{result.rulingPlanet} ({result.vedicPlanetName})</strong> &bull; Total Digit Sum: <strong className="text-foreground">{result.sum}</strong>.
                                    </p>
                                </div>

                                {/* Twin Core Badges */}
                                <div className="flex items-center gap-4 sm:gap-6">
                                    {/* Phone Sum Badge */}
                                    <div className="flex flex-col items-center bg-card/90 border border-emerald-500/40 rounded-2xl p-4 sm:p-5 shadow-md min-w-[120px] sm:min-w-[140px] text-center transform hover:scale-105 transition-transform">
                                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                            Root Number
                                        </span>
                                        <div className="text-4xl sm:text-5xl font-black text-emerald-600 dark:text-emerald-400 my-1">
                                            {result.rootNumber}
                                        </div>
                                        <span className="text-xs text-muted-foreground font-medium">
                                            Sum: {result.sum}
                                        </span>
                                    </div>

                                    {/* Commercial Rating Badge */}
                                    <div className="flex flex-col items-center bg-card/90 border border-blue-500/40 rounded-2xl p-4 sm:p-5 shadow-md min-w-[120px] sm:min-w-[140px] text-center transform hover:scale-105 transition-transform">
                                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                            Business Rating
                                        </span>
                                        <div className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400 my-2">
                                            {result.businessRating}
                                        </div>
                                        <span className="text-xs text-muted-foreground font-medium">
                                            {result.personalRating} Energy
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Share & Copy Bar */}
                            <div className="mt-6 pt-5 border-t border-border/70 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">Key Vibration:</span>
                                    <span className="text-xs font-bold text-foreground bg-secondary px-2.5 py-1 rounded-lg">
                                        Planet {result.rulingPlanet}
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
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-all cursor-pointer shadow-sm"
                                    >
                                        <Share2 className="w-3.5 h-3.5" />
                                        <span>Share Analysis</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Birth Alignment Check (if DOB provided) */}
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

                        {/* Digit-by-Digit Addition Proof */}
                        <div className="bg-card/70 border border-border rounded-2xl p-5 sm:p-6 shadow-sm">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-emerald-500" />
                                Mathematical Reduction Steps
                            </h4>

                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {result.digits.map((d, idx) => (
                                    <div
                                        key={idx}
                                        className="flex flex-col items-center bg-secondary/50 border border-border rounded-xl px-2.5 py-1.5 min-w-[32px] shadow-xs"
                                    >
                                        <span className="text-xs font-mono font-bold text-foreground">
                                            {d}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-secondary/40 rounded-xl p-3 font-mono text-xs sm:text-sm text-foreground">
                                {result.reductionSteps.join(" ➔ ")} ➔ <strong>{result.rootNumber} ({result.rulingPlanet})</strong>
                            </div>
                        </div>

                        {/* Professional & Personal Suitability */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Ideal Vocations */}
                            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-2">
                                        Best Commercial Applications
                                    </span>
                                    <h4 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                                        <Briefcase className="w-4 h-4 text-emerald-500" />
                                        Recommended Professions
                                    </h4>
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {result.idealFor.map((p) => (
                                            <span
                                                key={p}
                                                className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium border border-emerald-500/20"
                                            >
                                                ✓ {p}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {result.summary}
                                    </p>
                                </div>

                                {result.cautionPoints.length > 0 && (
                                    <div className="mt-4 pt-4 border-t border-border/60">
                                        <span className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5 mb-1">
                                            <AlertTriangle className="w-3.5 h-3.5" />
                                            Mindful Points:
                                        </span>
                                        <p className="text-xs text-muted-foreground">
                                            {result.cautionPoints.join(" ")}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Patterns & Frequencies */}
                            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                                <h4 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                                    <Hash className="w-4 h-4 text-blue-500" />
                                    Internal Digit Pattern Analysis
                                </h4>

                                {/* Digit Counts */}
                                <div className="space-y-3">
                                    <span className="text-xs font-semibold text-muted-foreground block">
                                        Digit Frequencies (0 to 9):
                                    </span>
                                    <div className="grid grid-cols-5 gap-1.5 text-center">
                                        {Array.from({ length: 10 }, (_, i) => (
                                            <div
                                                key={i}
                                                className={`p-2 rounded-xl border text-xs ${
                                                    result.digitFrequencies[i] > 0
                                                        ? "bg-secondary text-foreground font-bold border-border"
                                                        : "bg-muted/30 text-muted-foreground border-transparent"
                                                }`}
                                            >
                                                <span className="block text-[10px] text-muted-foreground">No. {i}</span>
                                                <span>{result.digitFrequencies[i]}×</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Repeating Patterns Detected */}
                                    {result.repeatingPatterns.length > 0 && (
                                        <div className="pt-2">
                                            <span className="text-xs font-semibold text-foreground block mb-1">
                                                Acoustic Pattern Clusters:
                                            </span>
                                            <div className="space-y-1">
                                                {result.repeatingPatterns.map((pat, idx) => (
                                                    <p key={idx} className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                                                        &bull; {pat}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Missing Digits */}
                                    {result.missingDigits.length > 0 && (
                                        <div className="pt-2">
                                            <span className="text-xs font-semibold text-muted-foreground block">
                                                Missing Vibrations:
                                            </span>
                                            <p className="text-xs text-muted-foreground">
                                                Digits {result.missingDigits.join(", ")} do not appear in this number.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
