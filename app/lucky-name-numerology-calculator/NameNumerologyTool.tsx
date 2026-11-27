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
    Star,
    Layers,
    ChevronDown,
} from "lucide-react";
import { toast } from "sonner";
import {
    calculateNameNumerology,
    type NameNumerologyResult,
    type NumerologySystem,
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
                colors: ["#be185d", "#e11d48", "#fbbf24", "#fda4af", "#881337"],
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
            toast.success("Name numerology frequency calculated.");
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
        const text = `My Name Numerology Reading (${result.fullName})
System: ${result.system === "chaldean" ? "Chaldean (Vedic)" : "Pythagorean"}
Compound Number: ${result.compoundTotal} (${result.insight.title} - ${result.insight.nature})
Root Number (Namaank): ${result.rootNumber} (Ruled by ${result.rulingPlanet})
Auspicious Colors: ${result.luckyColors.join(", ")}
Auspicious Days: ${result.luckyDays.join(", ")}
Calculate yours at: https://www.flamecalculator.in/lucky-name-numerology-calculator`;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("Name numerology reading copied to clipboard.");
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="bg-white border border-[#fecdd3] rounded-3xl p-6 sm:p-10 shadow-sm"
            >
                <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#fff1f2] text-[#be185d] border border-[#fecdd3]">
                        <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Chaldean &amp; Pythagorean Name Vibration Engine
                    </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#260917] font-serif mb-2">
                    Enter Your Name for Numerology Analysis
                </h2>
                <p className="text-center text-sm sm:text-base text-[#6d283d] max-w-xl mx-auto mb-8">
                    Enter your first name or full name below. Our <strong className="text-[#260917]">lucky name numerology calculator</strong> reveals your compound name total, single root Namaank, and name correction guidance.
                </p>

                {/* Presets */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                    <span className="text-xs text-[#883d52] font-medium mr-1">Quick Presets:</span>
                    {PRESETS.map((p) => (
                        <button
                            key={p.name}
                            type="button"
                            onClick={() => {
                                setName(p.name);
                                setSystem(p.system);
                            }}
                            className="text-xs px-3 py-1.5 rounded-full bg-[#fff5f6] hover:bg-[#ffe4e6] text-[#4c1026] border border-[#fecdd3] transition-colors cursor-pointer"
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
                            className="block text-xs font-semibold text-[#4c1026] mb-2"
                        >
                            Full Name or First Name
                        </label>
                        <input
                            id="person-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Sachin Tendulkar"
                            className="w-full bg-[#fff5f6] border border-[#fecdd3] rounded-2xl px-4 py-3.5 text-base sm:text-lg font-medium text-[#260917] placeholder:text-[#883d52]/55 focus:outline-none focus:ring-2 focus:ring-[#be185d]/30 focus:border-[#be185d] transition-colors"
                        />
                    </div>

                    {/* System Selection & Optional Birth Day */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-[#4c1026] mb-2">
                                Numerology System
                            </label>
                            <div className="grid grid-cols-2 gap-2 bg-[#fff1f2] p-1 rounded-2xl border border-[#fecdd3]">
                                <button
                                    type="button"
                                    onClick={() => setSystem("chaldean")}
                                    className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                                        system === "chaldean"
                                            ? "bg-[#be185d] text-white shadow-xs"
                                            : "text-[#6d283d] hover:text-[#260917]"
                                    }`}
                                >
                                    Chaldean (Recommended)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSystem("pythagorean")}
                                    className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                                        system === "pythagorean"
                                            ? "bg-[#be185d] text-white shadow-xs"
                                            : "text-[#6d283d] hover:text-[#260917]"
                                    }`}
                                >
                                    Pythagorean (Western)
                                </button>
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="birth-day-check"
                                className="block text-xs font-semibold text-[#4c1026] mb-2"
                            >
                                Birth Day of Month (Optional Alignment Check)
                            </label>
                            <div className="relative">
                                <select
                                    id="birth-day-check"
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
                                    <span>Decoding Name Vibrations...</span>
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                                    <span>Calculate Name Numerology Score</span>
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
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#fda4af] text-xs font-medium mb-3">
                                        <Layers className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        {result.system === "chaldean" ? "Chaldean Numerology System" : "Pythagorean Numerology System"}
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                                        {result.cleanedName}
                                    </h3>
                                    <p className="text-sm text-rose-100/80 mt-1 max-w-md">
                                        Compound Vibration <strong className="text-white tabular-nums">{result.compoundTotal}</strong> &bull; Governed by <strong className="text-white">{result.rulingPlanet} ({result.vedicPlanetName})</strong>.
                                    </p>
                                </div>

                                {/* Twin Core Badges */}
                                <div className="flex items-center gap-4 sm:gap-5">
                                    <div className="flex flex-col items-center bg-[#340e21]/90 border border-rose-200/20 rounded-2xl p-4 sm:p-5 min-w-[125px] sm:min-w-[140px] text-center">
                                        <span className="text-xs font-semibold text-[#fbbf24]">
                                            Compound
                                        </span>
                                        <div className="text-4xl sm:text-5xl font-bold text-white my-1 tabular-nums">
                                            {result.compoundTotal}
                                        </div>
                                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                                            result.insight.nature === "Highly Auspicious"
                                                ? "bg-emerald-500/20 text-emerald-200"
                                                : result.insight.nature === "Challenging"
                                                ? "bg-rose-500/25 text-rose-200"
                                                : "bg-amber-500/20 text-amber-200"
                                        }`}>
                                            {result.insight.nature}
                                        </span>
                                    </div>

                                    <div className="flex flex-col items-center bg-[#340e21]/90 border border-rose-200/20 rounded-2xl p-4 sm:p-5 min-w-[125px] sm:min-w-[140px] text-center">
                                        <span className="text-xs font-semibold text-[#fda4af]">
                                            Root (Namaank)
                                        </span>
                                        <div className="text-4xl sm:text-5xl font-bold text-white my-1 tabular-nums">
                                            {result.rootNumber}
                                        </div>
                                        <span className="text-xs text-rose-100/75 font-medium">
                                            {result.rulingPlanet}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Share & Copy Bar */}
                            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-rose-100/75">Archetype Title:</span>
                                    <span className="text-xs font-semibold text-white bg-white/10 border border-white/15 px-2.5 py-1 rounded-lg">
                                        {result.insight.title}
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
                                        <span>Share Result</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Mulank Alignment */}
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

                        {/* Letter-by-Letter Visual Breakdown */}
                        <div className="bg-white border border-[#fecdd3] rounded-2xl p-5 sm:p-6 shadow-xs">
                            <h4 className="text-sm font-bold text-[#260917] mb-4 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                Letter-by-Letter Alphabet Value Mapping
                            </h4>

                            <div className="flex flex-wrap gap-4">
                                {result.words.map((w, wIdx) => (
                                    <div key={wIdx} className="bg-[#fff1f2] border border-[#fecdd3] rounded-2xl p-3 sm:p-4">
                                        <span className="text-xs font-semibold text-[#883d52] block mb-2 tabular-nums">
                                            Word {wIdx + 1} &bull; Sum: {w.total}
                                        </span>
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            {w.letters.map((l, lIdx) => (
                                                <div
                                                    key={lIdx}
                                                    className="flex flex-col items-center bg-white border border-[#fecdd3] rounded-xl px-2.5 py-1.5 min-w-[34px]"
                                                >
                                                    <span className="text-sm font-bold text-[#260917]">
                                                        {l.letter}
                                                    </span>
                                                    <span className="text-xs font-mono font-semibold text-[#be185d] tabular-nums">
                                                        {l.value}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <p className="text-xs text-[#6d283d] mt-4 font-mono tabular-nums">
                                Total Reduction: {result.words.map((w) => w.total).join(" + ")} = {result.compoundTotal} &rarr; {result.rootNumber} ({result.rulingPlanet})
                            </p>
                        </div>

                        {/* Compound Insight Detailed Reading */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Ancient Meaning */}
                            <div className="bg-white border border-[#fecdd3] rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                                <div>
                                    <span className="text-xs font-semibold text-[#be185d] block mb-2 tabular-nums">
                                        Compound Vibration {result.compoundTotal} Meaning
                                    </span>
                                    <h4 className="text-xl font-bold text-[#260917] font-serif mb-2">
                                        {result.insight.title}
                                    </h4>
                                    <p className="text-sm text-[#6d283d] leading-relaxed mb-4">
                                        {result.insight.meaning}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-[#fecdd3]/70">
                                    <span className="text-xs font-semibold text-[#260917] block mb-1">
                                        Ancient Numerological Advice:
                                    </span>
                                    <p className="text-xs text-[#6d283d] leading-relaxed">
                                        {result.insight.advice}
                                    </p>
                                </div>
                            </div>

                            {/* Planetary & Lucky Blueprint */}
                            <div className="bg-white border border-[#fecdd3] rounded-2xl p-6 shadow-xs">
                                <h4 className="text-base font-bold text-[#260917] mb-4 flex items-center gap-2">
                                    <Compass className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                    Planetary Association &amp; Auspicious Elements
                                </h4>

                                <div className="space-y-3.5 text-sm">
                                    <div className="flex items-start gap-3">
                                        <Star className="w-4 h-4 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <div>
                                            <span className="font-semibold text-[#260917] text-xs block">
                                                Ruling Planet &amp; Vedic Deity
                                            </span>
                                            <span className="text-[#6d283d] text-xs">
                                                {result.rulingPlanet} ({result.vedicPlanetName})
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Palette className="w-4 h-4 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <div>
                                            <span className="font-semibold text-[#260917] text-xs block">
                                                Harmonious Colors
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
                                        <ShieldCheck className="w-4 h-4 text-[#be185d] shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <div>
                                            <span className="font-semibold text-[#260917] text-xs block">
                                                Compatible Friendly Numbers
                                            </span>
                                            <span className="text-[#6d283d] text-xs tabular-nums">
                                                {result.compatibleNumbers.join(", ")}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Spelling Correction Sandbox */}
                        <div className="bg-[#fff1f2] border border-[#fecdd3] rounded-2xl p-6 shadow-xs">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="text-base font-bold text-[#260917] flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-[#be185d]" strokeWidth={1.5} />
                                    Interactive Name Correction Sandbox
                                </h4>
                                <span className="text-xs bg-white border border-[#fecdd3] text-[#be185d] px-2.5 py-0.5 rounded-full font-semibold">
                                    Live Test
                                </span>
                            </div>
                            <p className="text-xs text-[#6d283d] mb-4">
                                Test subtle spelling tweaks in real time (e.g. adding an &apos;A&apos;, an extra &apos;R&apos;, or changing an &apos;I&apos; to &apos;EE&apos;) to see how the compound number shifts toward auspicious fortunes like 19, 23, 24, 27, 32, 37, 41, or 46.
                            </p>

                            <div className="space-y-4">
                                <input
                                    type="text"
                                    value={sandboxName}
                                    onChange={(e) => handleSandboxChange(e.target.value)}
                                    placeholder="Type variations of your name..."
                                    className="w-full bg-white border border-[#fecdd3] rounded-xl px-4 py-3 text-sm font-medium text-[#260917] placeholder:text-[#883d52]/55 focus:outline-none focus:ring-2 focus:ring-[#be185d]/30 focus:border-[#be185d] transition-colors"
                                />

                                {sandboxResult && (
                                    <div className="bg-white border border-[#fecdd3] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                                        <div>
                                            <span className="text-xs text-[#6d283d] block">
                                                Adjusted Spelling: <strong className="text-[#260917]">{sandboxResult.cleanedName}</strong>
                                            </span>
                                            <span className="text-xs font-semibold text-[#260917] tabular-nums">
                                                Compound {sandboxResult.compoundTotal} &bull; Root {sandboxResult.rootNumber} ({sandboxResult.rulingPlanet})
                                            </span>
                                        </div>

                                        <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                                            sandboxResult.insight.nature === "Highly Auspicious"
                                                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                                                : sandboxResult.insight.nature === "Challenging"
                                                ? "bg-[#fff1f2] text-[#be185d] border-[#fda4af]"
                                                : "bg-amber-50 text-amber-800 border-amber-200"
                                        }`}>
                                            {sandboxResult.insight.nature}
                                        </span>
                                    </div>
                                )}

                                {result.correctionSuggestions.length > 0 && (
                                    <div className="pt-2">
                                        <span className="text-xs font-semibold text-[#4c1026] block mb-2">
                                            Algorithmic Spelling Correction Ideas:
                                        </span>
                                        <div className="flex flex-wrap gap-2">
                                            {result.correctionSuggestions.map((s, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => handleSandboxChange(s.suggestedVariation)}
                                                    className="text-xs px-3 py-1.5 rounded-xl bg-white hover:bg-[#ffe4e6] border border-[#fecdd3] text-[#260917] transition-colors cursor-pointer flex items-center gap-1.5"
                                                >
                                                    <span className="font-bold text-[#be185d]">
                                                        {s.suggestedVariation}
                                                    </span>
                                                    <span className="text-xs text-[#883d52]">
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
