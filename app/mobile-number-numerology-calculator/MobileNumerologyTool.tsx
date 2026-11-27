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
    Hash,
    ChevronDown,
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
                colors: ["#be185d", "#e11d48", "#fbbf24", "#fda4af", "#881337"],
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
            toast.success("Phone numerology frequency analyzed.");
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
        const text = `Mobile Number Numerology (${result.rawInput})
Total Sum: ${result.sum} -> Root Number: ${result.rootNumber} (${result.rulingPlanet} - ${result.vedicPlanetName})
Commercial Suitability: ${result.businessRating}
Title: ${result.title}
Key Traits: ${result.summary}
Analyze yours at: https://www.flamecalculator.in/mobile-number-numerology-calculator`;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("Mobile numerology analysis copied to clipboard.");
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="bg-white border border-[#fecdd3] rounded-3xl p-6 sm:p-10 shadow-sm"
            >
                <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#fff1f2] text-[#be185d] border border-[#fecdd3]">
                        <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Acoustic &amp; Digital Phone Vibration Engine
                    </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#260917] font-serif mb-2">
                    Enter Your Mobile or SIM Number
                </h2>
                <p className="text-center text-sm sm:text-base text-[#6d283d] max-w-xl mx-auto mb-8">
                    Type your 10-digit mobile number below. Our <strong className="text-[#260917]">mobile number numerology</strong> calculator checks total root frequency, business sales suitability, and repeating digit clusters.
                </p>

                {/* Presets */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                    <span className="text-xs text-[#883d52] font-medium mr-1">Quick Presets:</span>
                    {PRESETS.map((p) => (
                        <button
                            key={p.label}
                            type="button"
                            onClick={() => setPhone(p.number)}
                            className="text-xs px-3 py-1.5 rounded-full bg-[#fff5f6] hover:bg-[#ffe4e6] text-[#4c1026] border border-[#fecdd3] transition-colors cursor-pointer"
                        >
                            {p.label}
                        </button>
                    ))}
                </div>

                {/* Form Controls */}
                <form onSubmit={handleCalculate} className="space-y-6">
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label
                                htmlFor="phone-number"
                                className="block text-xs font-semibold text-[#4c1026]"
                            >
                                Mobile Phone Number
                            </label>
                            <span className={`text-xs font-mono font-semibold tabular-nums ${
                                cleanDigits.length === 10
                                    ? "text-emerald-700"
                                    : "text-[#883d52]"
                            }`}>
                                {cleanDigits.length} / 10 Digits
                            </span>
                        </div>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#be185d]">
                                <Phone className="w-5 h-5" strokeWidth={1.5} />
                            </div>
                            <input
                                id="phone-number"
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="e.g. 98765 43210"
                                className="w-full bg-[#fff5f6] border border-[#fecdd3] rounded-2xl pl-12 pr-4 py-3.5 text-base sm:text-lg font-mono font-medium text-[#260917] placeholder:text-[#883d52]/55 focus:outline-none focus:ring-2 focus:ring-[#be185d]/30 focus:border-[#be185d] transition-colors tabular-nums"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="birth-day-alignment"
                            className="block text-xs font-semibold text-[#4c1026] mb-2"
                        >
                            Your Birth Day of Month (Optional Personal Alignment Check)
                        </label>
                        <div className="relative">
                            <select
                                id="birth-day-alignment"
                                value={birthDay}
                                onChange={(e) => setBirthDay(e.target.value ? Number(e.target.value) : "")}
                                className="w-full appearance-none bg-[#fff5f6] border border-[#fecdd3] rounded-2xl px-4 py-3 pr-10 text-sm font-medium text-[#260917] focus:outline-none focus:ring-2 focus:ring-[#be185d]/30 focus:border-[#be185d] transition-colors cursor-pointer tabular-nums"
                            >
                                <option value="">-- Select Day (1 to 31) for Harmony Check --</option>
                                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                                    <option key={d} value={d}>
                                        Born on the {d}{d === 1 ? "st" : d === 2 ? "nd" : d === 3 ? "rd" : "th"}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="w-4 h-4 text-[#883d52] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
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
                                    <span>Decoding Phone Vibrations...</span>
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                                    <span>Analyze Mobile Number Numerology</span>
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
                                        <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        {result.rawInput}
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                                        {result.title}
                                    </h3>
                                    <p className="text-sm text-rose-100/80 mt-1 max-w-md tabular-nums">
                                        Governed by <strong className="text-white">{result.rulingPlanet} ({result.vedicPlanetName})</strong> &bull; Total Digit Sum: <strong className="text-white">{result.sum}</strong>.
                                    </p>
                                </div>

                                {/* Twin Core Badges */}
                                <div className="flex items-center gap-4 sm:gap-5">
                                    <div className="flex flex-col items-center bg-[#340e21]/90 border border-rose-200/20 rounded-2xl p-4 sm:p-5 min-w-[125px] sm:min-w-[140px] text-center">
                                        <span className="text-xs font-semibold text-[#fbbf24]">
                                            Root Number
                                        </span>
                                        <div className="text-4xl sm:text-5xl font-bold text-white my-1 tabular-nums">
                                            {result.rootNumber}
                                        </div>
                                        <span className="text-xs text-rose-100/75 font-medium tabular-nums">
                                            Sum: {result.sum}
                                        </span>
                                    </div>

                                    <div className="flex flex-col items-center bg-[#340e21]/90 border border-rose-200/20 rounded-2xl p-4 sm:p-5 min-w-[125px] sm:min-w-[140px] text-center">
                                        <span className="text-xs font-semibold text-[#fda4af]">
                                            Business Rating
                                        </span>
                                        <div className="text-xl sm:text-2xl font-bold text-white my-2">
                                            {result.businessRating}
                                        </div>
                                        <span className="text-xs text-rose-100/75 font-medium">
                                            {result.personalRating} Energy
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Share & Copy Bar */}
                            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-rose-100/75">Key Vibration:</span>
                                    <span className="text-xs font-semibold text-white bg-white/10 border border-white/15 px-2.5 py-1 rounded-lg">
                                        Planet {result.rulingPlanet}
                                    </span>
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
                                                <span>Copy Reading</span>
                                            </>
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-[#260917] text-xs font-semibold hover:bg-[#ffe4e6] transition-colors cursor-pointer"
                                    >
                                        <Share2 className="w-3.5 h-3.5 text-[#be185d]" strokeWidth={1.5} />
                                        <span>Share Analysis</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Birth Alignment Check */}
                        {mulankAlignment && (
                            <div className={`p-5 rounded-2xl border ${
                                mulankAlignment.status === "Harmonious"
                                    ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                                    : mulankAlignment.status === "Incompatible"
                                    ? "bg-[#fff1f2] border-[#fda4af] text-[#881337]"
                                    : "bg-amber-50 border-amber-200 text-amber-950"
                            }`}>
                                <div className="flex items-start gap-3">
                                    {mulankAlignment.status === "Harmonious" ? (
                                        <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" strokeWidth={1.5} />
                                    ) : (
                                        <AlertTriangle className="w-5 h-5 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                    )}
                                    <div>
                                        <span className="font-bold text-xs block mb-1">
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
                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 sm:p-6 shadow-xs">
                            <h4 className="text-sm font-bold text-[#260917] mb-3 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                Mathematical Reduction Steps
                            </h4>

                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {result.digits.map((d, idx) => (
                                    <div
                                        key={idx}
                                        className="flex flex-col items-center bg-[#fff1f2] border border-[#fecdd3] rounded-xl px-2.5 py-1.5 min-w-[32px]"
                                    >
                                        <span className="text-xs font-mono font-bold text-[#260917] tabular-nums">
                                            {d}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-xl p-3 font-mono text-xs sm:text-sm text-[#260917] tabular-nums">
                                {result.reductionSteps.join(" -> ")} &rarr; <strong>{result.rootNumber} ({result.rulingPlanet})</strong>
                            </div>
                        </div>

                        {/* Professional & Personal Suitability */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Ideal Vocations */}
                            <div className="bg-white border border-[#fecdd3] rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                                <div>
                                    <span className="text-xs font-semibold text-[#be185d] block mb-2">
                                        Best Commercial Applications
                                    </span>
                                    <h4 className="text-lg font-bold text-[#260917] mb-3 flex items-center gap-2">
                                        <Briefcase className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                        Recommended Professions
                                    </h4>
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {result.idealFor.map((p) => (
                                            <span
                                                key={p}
                                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#fff1f2] text-[#9f1239] text-xs font-medium border border-[#fecdd3]"
                                            >
                                                <Check className="w-3 h-3 text-[#be185d]" strokeWidth={1.5} />
                                                {p}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-xs text-[#6d283d] leading-relaxed">
                                        {result.summary}
                                    </p>
                                </div>

                                {result.cautionPoints.length > 0 && (
                                    <div className="mt-4 pt-4 border-t border-[#fecdd3]/70">
                                        <span className="text-xs font-bold text-amber-800 flex items-center gap-1.5 mb-1">
                                            <AlertTriangle className="w-3.5 h-3.5 text-amber-700" strokeWidth={1.5} />
                                            Mindful Points:
                                        </span>
                                        <p className="text-xs text-[#6d283d]">
                                            {result.cautionPoints.join(" ")}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Patterns & Frequencies */}
                            <div className="bg-white border border-[#fecdd3] rounded-2xl p-6 shadow-xs">
                                <h4 className="text-base font-bold text-[#260917] mb-4 flex items-center gap-2">
                                    <Hash className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                    Internal Digit Pattern Analysis
                                </h4>

                                <div className="space-y-3">
                                    <span className="text-xs font-semibold text-[#6d283d] block">
                                        Digit Frequencies (0 to 9):
                                    </span>
                                    <div className="grid grid-cols-5 gap-1.5 text-center">
                                        {Array.from({ length: 10 }, (_, i) => (
                                            <div
                                                key={i}
                                                className={`p-2 rounded-xl border text-xs tabular-nums ${
                                                    result.digitFrequencies[i] > 0
                                                        ? "bg-[#fff1f2] text-[#260917] font-bold border-[#fecdd3]"
                                                        : "bg-[#fff5f6] text-[#883d52]/70 border-transparent"
                                                }`}
                                            >
                                                <span className="block text-[10px] text-[#883d52]">No. {i}</span>
                                                <span>{result.digitFrequencies[i]}&times;</span>
                                            </div>
                                        ))}
                                    </div>

                                    {result.repeatingPatterns.length > 0 && (
                                        <div className="pt-2">
                                            <span className="text-xs font-semibold text-[#260917] block mb-1">
                                                Acoustic Pattern Clusters:
                                            </span>
                                            <div className="space-y-1">
                                                {result.repeatingPatterns.map((pat, idx) => (
                                                    <p key={idx} className="text-xs text-[#be185d] font-medium">
                                                        &bull; {pat}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {result.missingDigits.length > 0 && (
                                        <div className="pt-2">
                                            <span className="text-xs font-semibold text-[#4c1026] block">
                                                Missing Vibrations:
                                            </span>
                                            <p className="text-xs text-[#6d283d] tabular-nums">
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
