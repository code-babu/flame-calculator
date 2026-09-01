"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";

import {
    Heart,
    Users,
    HeartHandshake,
    Gem,
    Swords,
    Sparkles,
    Smile,
    Copy,
    RotateCcw,
    Loader2,
    Volume2,
    VolumeX,
    ChevronDown,
    ChevronUp,
    Sparkle,
    Check,
    Flame,
    Camera,
    BookOpen,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const StoryCardModal = dynamic(
    () => import("@/components/StoryCardModal").then((mod) => mod.StoryCardModal),
    { ssr: false }
);

const NotebookSimulator = dynamic(
    () => import("@/components/NotebookSimulator").then((mod) => mod.NotebookSimulator),
    { ssr: false }
);
import {
    calculateFlames,
    type FlamesResult,
    type FlameMode,
    type FlameIcon,
} from "@/lib/flames";
import { soundManager } from "@/lib/audio";

const ICONS: Record<FlameIcon, React.ComponentType<{ size?: number; className?: string }>> = {
    Users,
    Heart,
    HeartHandshake,
    Gem,
    Swords,
    Sparkles,
    Smile,
};

const MAX_LEN = 30;

const STEPS = [
    "Aligning both names…",
    "Cancelling shared common letters…",
    "Summing the leftover letter count…",
    "Running circular FLAMES elimination…",
    "Revealing your relationship destiny…",
] as const;

const SAMPLE_PAIRS = [
    { n1: "Romeo", n2: "Juliet" },
    { n1: "Jack", n2: "Rose" },
    { n1: "Jim", n2: "Pam" },
    { n1: "Barbie", n2: "Ken" },
] as const;

type Phase = "idle" | "calculating" | "result";

const fireConfetti = async (): Promise<void> => {
    const confetti = (await import("canvas-confetti")).default;
    const colors = ["#ff2e93", "#b14dff", "#ff5c72", "#ffb0d3", "#f59e0b"];

    confetti({
        particleCount: 100,
        spread: 75,
        origin: { y: 0.6 },
        colors,
    });

    setTimeout(() => {
        confetti({
            particleCount: 65,
            angle: 60,
            spread: 60,
            origin: { x: 0 },
            colors,
        });
    }, 200);

    setTimeout(() => {
        confetti({
            particleCount: 65,
            angle: 120,
            spread: 60,
            origin: { x: 1 },
            colors,
        });
    }, 350);
};

export const Calculator = (): React.ReactElement => {
    const [name1, setName1] = useState<string>("");
    const [name2, setName2] = useState<string>("");
    const [mode, setMode] = useState<FlameMode>("modern");
    const [soundOn, setSoundOn] = useState<boolean>(() =>
        typeof window !== "undefined" ? soundManager.isEnabled() : true
    );
    const [phase, setPhase] = useState<Phase>("idle");
    const [step, setStep] = useState<number>(0);
    const [result, setResult] = useState<FlamesResult | null>(null);
    const [showBreakdown, setShowBreakdown] = useState<boolean>(false);
    const [copied, setCopied] = useState<boolean>(false);
    const [storyModalOpen, setStoryModalOpen] = useState<boolean>(false);
    const [showNotebook, setShowNotebook] = useState<boolean>(false);

    const calcTimerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        return () => {
            if (calcTimerRef.current) clearInterval(calcTimerRef.current);
        };
    }, []);

    const toggleSound = () => {
        const next = soundManager.toggle();
        setSoundOn(next);
        if (next) soundManager.playPop();
    };

    const handleCalculate = (): void => {
        const clean1 = name1.trim();
        const clean2 = name2.trim();

        if (!clean1 || !clean2) {
            toast.error("Please enter both names to calculate your FLAMES result.");
            soundManager.playPop();
            return;
        }

        if (soundOn) soundManager.playPop();
        setPhase("calculating");
        setStep(0);
        setShowBreakdown(false);
        setCopied(false);

        const calculated = calculateFlames(clean1, clean2, mode);

        let currentStep = 0;
        calcTimerRef.current = setInterval(() => {
            currentStep += 1;

            if (currentStep < STEPS.length) {
                setStep(currentStep);
                if (soundOn) soundManager.playPop();
            } else {
                if (calcTimerRef.current) clearInterval(calcTimerRef.current);
                setResult(calculated);
                setPhase("result");

                if (soundOn) {
                    if (["S", "L", "M"].includes(calculated.letter)) {
                        soundManager.playCelebration();
                    } else {
                        soundManager.playRomanticChime();
                    }
                }
                fireConfetti();
            }
        }, 550);
    };

    const reset = (): void => {
        if (calcTimerRef.current) clearInterval(calcTimerRef.current);
        if (soundOn) soundManager.playPop();
        setPhase("idle");
        setResult(null);
        setName1("");
        setName2("");
        setShowBreakdown(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleCalculate();
        }
    };

    const loadSample = (n1: string, n2: string): void => {
        if (soundOn) soundManager.playPop();
        setName1(n1);
        setName2(n2);
    };

    const shareUrl = "https://www.flamecalculator.in/";
    const shareText = result
        ? `🔥 FLAMES Result for ${name1} & ${name2}: It's ${result.meaning.label.toUpperCase()} (${result.compatibilityScore}% Compatibility Score)! Calculate yours on ${shareUrl}`
        : "";

    const copyResult = async (): Promise<void> => {
        if (!shareText) return;
        try {
            await navigator.clipboard.writeText(shareText);
            setCopied(true);
            if (soundOn) soundManager.playPop();
            toast.success("Result copied to clipboard!");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Failed to copy to clipboard.");
        }
    };

    const shareTo = (net: "whatsapp" | "facebook" | "x"): void => {
        if (soundOn) soundManager.playPop();
        const encodedUrl = encodeURIComponent(shareUrl);
        const encodedText = encodeURIComponent(shareText);

        const links = {
            whatsapp: `https://wa.me/?text=${encodedText}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
            x: `https://twitter.com/intent/tweet?text=${encodedText}`,
        };

        window.open(links[net], "_blank", "noopener,noreferrer");
    };

    const ResultIcon = result ? ICONS[result.meaning.icon] || Heart : Heart;

    return (
        <div
            id="calculator"
            data-testid="calculator-card"
            className="glass relative w-full overflow-hidden rounded-3xl p-6 shadow-2xl transition-all sm:p-9"
        >
            {/* Top Toolbar (Mode & Sound) */}
            <div className="mb-6 flex items-center justify-between border-b border-pink-100/70 pb-4">
                <div className="relative inline-flex rounded-full bg-slate-100/90 p-1 text-xs font-semibold shadow-inner">
                    <button
                        type="button"
                        onClick={() => {
                            setMode("modern");
                            if (soundOn) soundManager.playPop();
                        }}
                        className={`relative z-10 rounded-full px-3.5 py-1.5 transition-colors duration-200 ${
                            mode === "modern"
                                ? "text-pink-600 font-bold"
                                : "text-slate-500 hover:text-slate-800"
                        }`}
                    >
                        {mode === "modern" && (
                            <motion.span
                                layoutId="modeIndicator"
                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                className="absolute inset-0 rounded-full bg-white shadow-xs"
                            />
                        )}
                        <span className="relative z-10">Modern (Soulmates)</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode("classic");
                            if (soundOn) soundManager.playPop();
                        }}
                        className={`relative z-10 rounded-full px-3.5 py-1.5 transition-colors duration-200 ${
                            mode === "classic"
                                ? "text-pink-600 font-bold"
                                : "text-slate-500 hover:text-slate-800"
                        }`}
                    >
                        {mode === "classic" && (
                            <motion.span
                                layoutId="modeIndicator"
                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                className="absolute inset-0 rounded-full bg-white shadow-xs"
                            />
                        )}
                        <span className="relative z-10">Classic 90s (Siblings)</span>
                    </button>
                </div>

                <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={soundOn ? "Mute sounds" : "Enable sounds"}
                    title={soundOn ? "Mute sounds" : "Enable sounds"}
                    className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-600 shadow-xs transition hover:border-pink-300 hover:bg-pink-50/50 hover:text-pink-600 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
                >
                    {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </button>
            </div>

            <AnimatePresence mode="wait">
                {/* IDLE / FORM PHASE */}
                {phase === "idle" && (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                    >
                        <div className="mb-6 text-center">
                            <span className="inline-flex items-center gap-1.5 font-inter text-xs font-bold uppercase tracking-[0.2em] text-pink-600">
                                <Flame size={14} className="fill-pink-500 text-pink-500" />
                                FLAMES Compatibility Test
                            </span>
                            <h2 className="mt-1 font-poppins text-2xl font-bold tracking-tight text-slate-900">
                                Enter Two Names
                            </h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label
                                        htmlFor="input-name1"
                                        className="font-inter text-xs font-semibold uppercase tracking-wider text-slate-600"
                                    >
                                        Your Name
                                    </label>
                                    <span className="font-inter text-xs text-slate-400">
                                        {name1.length}/{MAX_LEN}
                                    </span>
                                </div>
                                <Input
                                    id="input-name1"
                                    data-testid="input-name1"
                                    value={name1}
                                    maxLength={MAX_LEN}
                                    onKeyDown={handleKeyDown}
                                    onChange={(e) => setName1(e.target.value)}
                                    placeholder="e.g. Romeo"
                                    className="h-13 rounded-2xl border-slate-200/90 bg-white/90 px-4 text-base font-medium text-slate-900 shadow-xs transition focus-visible:border-pink-500 focus-visible:ring-2 focus-visible:ring-pink-200"
                                />
                            </div>

                            <div className="flex justify-center py-1">
                                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-pink-500 via-rose-500 to-purple-500 text-white shadow-md transition-transform hover:scale-110">
                                    <Heart size={18} fill="white" />
                                </span>
                            </div>

                            <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label
                                        htmlFor="input-name2"
                                        className="font-inter text-xs font-semibold uppercase tracking-wider text-slate-600"
                                    >
                                        Partner&apos;s Name
                                    </label>
                                    <span className="font-inter text-xs text-slate-400">
                                        {name2.length}/{MAX_LEN}
                                    </span>
                                </div>
                                <Input
                                    id="input-name2"
                                    data-testid="input-name2"
                                    value={name2}
                                    maxLength={MAX_LEN}
                                    onKeyDown={handleKeyDown}
                                    onChange={(e) => setName2(e.target.value)}
                                    placeholder="e.g. Juliet"
                                    className="h-13 rounded-2xl border-slate-200/90 bg-white/90 px-4 text-base font-medium text-slate-900 shadow-xs transition focus-visible:border-pink-500 focus-visible:ring-2 focus-visible:ring-pink-200"
                                />
                            </div>
                        </div>

                        {/* Quick Presets */}
                        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 font-inter text-xs text-slate-500">
                            <span className="mr-1 text-slate-400">Try:</span>
                            {SAMPLE_PAIRS.map((pair) => (
                                <button
                                    key={`${pair.n1}-${pair.n2}`}
                                    type="button"
                                    onClick={() => loadSample(pair.n1, pair.n2)}
                                    className="rounded-full border border-pink-100 bg-white/80 px-3 py-1 text-slate-600 shadow-2xs transition hover:border-pink-300 hover:bg-pink-50 hover:text-pink-600 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                                >
                                    {pair.n1} &amp; {pair.n2}
                                </button>
                            ))}
                        </div>

                        <Button
                            data-testid="calculate-btn"
                            onClick={handleCalculate}
                            className="mt-6 h-14 w-full rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 font-poppins text-lg font-bold text-white shadow-[0_10px_28px_-6px_rgba(255,46,147,0.55)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_32px_-6px_rgba(255,46,147,0.7)] active:scale-[0.99]"
                        >
                            <Sparkles className="mr-2" size={20} />
                            Calculate FLAMES Match
                        </Button>

                        {(name1 || name2) && (
                            <button
                                data-testid="clear-btn"
                                type="button"
                                onClick={reset}
                                className="mx-auto mt-3 block font-inter text-sm text-slate-400 transition hover:text-pink-600 active:scale-95"
                            >
                                Clear fields
                            </button>
                        )}
                    </motion.div>
                )}

                {/* CALCULATING PHASE */}
                {phase === "calculating" && (
                    <motion.div
                        key="calc"
                        data-testid="calculating-state"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex min-h-[340px] flex-col items-center justify-center gap-6 py-8"
                    >
                        <div className="relative">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                                className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-pink-500 via-rose-500 to-purple-500 text-white shadow-xl"
                            >
                                <Heart size={44} fill="white" />
                            </motion.div>
                            <Loader2 className="absolute -bottom-2 -right-2 h-7 w-7 animate-spin text-purple-600" />
                        </div>

                        <div className="text-center">
                            <p className="font-poppins text-lg font-semibold text-slate-800">
                                Analyzing letters…
                            </p>
                            <AnimatePresence mode="wait">
                                <motion.p
                                    key={step}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    className="mt-1 font-inter text-sm font-medium text-pink-600"
                                >
                                    {STEPS[step]}
                                </motion.p>
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}

                {/* RESULT PHASE */}
                {phase === "result" && result && (
                    <motion.div
                        key="result"
                        data-testid="result-card"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="relative flex flex-col items-center py-2 text-center"
                    >
                        {/* Ambient Aura Background */}
                        <div
                            className="pointer-events-none absolute top-4 h-32 w-32 rounded-full blur-3xl opacity-40 -z-10 transition-colors"
                            style={{ backgroundColor: result.meaning.color }}
                        />

                        {/* Result Badge */}
                        <motion.div
                            initial={{ scale: 0, rotate: -25 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.1, type: "spring", stiffness: 220 }}
                            className="grid h-24 w-24 place-items-center rounded-3xl shadow-xl transition-transform hover:scale-105"
                            style={{
                                backgroundColor: `${result.meaning.color}15`,
                                color: result.meaning.color,
                                border: `1.5px solid ${result.meaning.color}35`,
                                boxShadow: `0 12px 30px -8px ${result.meaning.color}40`,
                            }}
                        >
                            <ResultIcon size={46} />
                        </motion.div>

                        <p className="mt-4 font-inter text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                            Your FLAMES Result
                        </p>

                        <h3
                            className="mt-1 font-serif-display text-5xl font-bold italic tracking-tight sm:text-6xl"
                            style={{ color: result.meaning.color }}
                        >
                            {result.meaning.label}
                        </h3>

                        {/* Ship Name Badge */}
                        {result.shipName && (
                            <motion.span
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50/90 px-3.5 py-1 font-poppins text-xs font-bold text-pink-700 shadow-2xs"
                            >
                                <Sparkle size={12} className="text-pink-500" />
                                Ship Name: #{result.shipName}
                            </motion.span>
                        )}

                        {/* Love Score Meter */}
                        <div className="mt-4 w-full max-w-sm rounded-2xl border border-pink-100 bg-white/80 p-3.5 shadow-xs backdrop-blur-xs">
                            <div className="flex items-center justify-between font-inter text-xs font-semibold">
                                <span className="text-slate-600">Compatibility Score</span>
                                <span className="font-poppins text-sm font-bold text-pink-600">
                                    {result.compatibilityScore}%
                                </span>
                            </div>
                            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100/90 shadow-inner">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${result.compatibilityScore}%` }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                    className="h-full rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 animate-shimmer-sweep"
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <p className="mt-4 font-inter text-sm leading-relaxed text-slate-600 sm:text-base">
                            <span className="font-semibold text-slate-800">{name1}</span> &amp;{" "}
                            <span className="font-semibold text-slate-800">{name2}</span> —{" "}
                            {result.meaning.short}
                        </p>

                        {/* Traits Grid */}
                        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                            {result.meaning.traits.map((trait) => (
                                <span
                                    key={trait}
                                    className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 font-inter text-xs font-medium text-slate-700 shadow-2xs"
                                >
                                    <Sparkle size={10} className="text-pink-500" />
                                    {trait}
                                </span>
                            ))}
                        </div>

                        {/* Interactive Notebook Simulator Drawer */}
                        <div className="mt-5 w-full text-left">
                            <button
                                type="button"
                                data-testid="toggle-notebook-sim"
                                onClick={() => {
                                    soundManager.playPop();
                                    setShowNotebook((v) => !v);
                                }}
                                className={`flex w-full items-center justify-between rounded-2xl border p-3.5 font-poppins text-xs font-bold transition-all shadow-xs ${
                                    showNotebook
                                        ? "border-amber-400 bg-amber-50/90 text-amber-900 shadow-md"
                                        : "border-amber-200/80 bg-gradient-to-r from-amber-50/90 via-orange-50/60 to-rose-50/90 text-amber-900 hover:border-amber-300 hover:bg-amber-100/50"
                                }`}
                            >
                                <span className="flex items-center gap-2">
                                    <BookOpen size={16} className="text-amber-600" />
                                    <span>📓 Interactive School Notebook Simulator</span>
                                </span>
                                <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-amber-900">
                                    {showNotebook ? "Close Paper" : "Play On Paper"}
                                </span>
                            </button>

                            {showNotebook && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mt-3"
                                >
                                    <NotebookSimulator
                                        name1={name1}
                                        name2={name2}
                                        result={result}
                                    />
                                </motion.div>
                            )}
                        </div>

                        {/* Step-by-Step Breakdown Accordion */}
                        <div className="mt-3 w-full text-left">
                            <button
                                type="button"
                                onClick={() => setShowBreakdown((v) => !v)}
                                className="flex w-full items-center justify-between rounded-xl border border-pink-100 bg-white/60 px-4 py-2.5 font-inter text-xs font-semibold text-pink-600 transition hover:bg-white"
                            >
                                <span>See Step-by-Step Calculation Math</span>
                                {showBreakdown ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>

                            {showBreakdown && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-2 space-y-3 rounded-2xl border border-slate-100 bg-white/90 p-4 font-inter text-xs text-slate-700 shadow-sm"
                                >
                                    <div>
                                        <p className="font-semibold text-slate-900">1. Common Letters Removed:</p>
                                        {result.trace.commonLetters.length > 0 ? (
                                            <div className="mt-1 flex flex-wrap gap-1.5">
                                                {result.trace.commonLetters.map((c) => (
                                                    <span
                                                        key={c.letter}
                                                        className="rounded-md bg-pink-50 px-2 py-0.5 font-mono text-pink-700"
                                                    >
                                                        &apos;{c.letter.toUpperCase()}&apos; ({c.count} total)
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-slate-500">No common letters between names.</p>
                                        )}
                                    </div>

                                    <div>
                                        <p className="font-semibold text-slate-900">2. Leftover Letter Count:</p>
                                        <p className="text-slate-600">
                                            {name1}: <code className="font-mono text-pink-600">{result.trace.remainingName1}</code> +{" "}
                                            {name2}: <code className="font-mono text-pink-600">{result.trace.remainingName2}</code> ={" "}
                                            <strong className="text-slate-900">{result.trace.remainingCount} letters</strong>
                                        </p>
                                    </div>

                                    {result.trace.eliminationRounds.length > 0 && (
                                        <div>
                                            <p className="font-semibold text-slate-900">3. Elimination Order (Count: {result.trace.remainingCount}):</p>
                                            <ol className="mt-1 list-decimal space-y-1 pl-4 text-slate-600">
                                                {result.trace.eliminationRounds.map((r) => (
                                                    <li key={r.round}>
                                                        Round {r.round}: Eliminated letter <strong className="text-rose-600">&apos;{r.eliminatedLetter}&apos; ({r.eliminatedLabel})</strong> → Remaining: [{r.lettersAfter.join(", ")}]
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 flex w-full flex-col gap-3">
                            {/* Primary Viral CTA: Story Card */}
                            <Button
                                data-testid="create-story-card-btn"
                                onClick={() => {
                                    soundManager.playPop();
                                    setStoryModalOpen(true);
                                }}
                                className="h-14 w-full rounded-2xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 font-poppins text-base font-bold text-white shadow-[0_10px_28px_-6px_rgba(255,46,147,0.55)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_32px_-6px_rgba(255,46,147,0.7)]"
                            >
                                <Camera className="mr-2" size={20} />
                                Create &amp; Share Story Card (HD PNG)
                            </Button>

                            <div className="grid grid-cols-3 gap-2 sm:gap-3">
                                <button
                                    data-testid="share-whatsapp"
                                    onClick={() => shareTo("whatsapp")}
                                    className="flex h-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50/80 font-inter text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                                >
                                    WhatsApp
                                </button>
                                <button
                                    data-testid="share-facebook"
                                    onClick={() => shareTo("facebook")}
                                    className="flex h-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50/80 font-inter text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                                >
                                    Facebook
                                </button>
                                <button
                                    data-testid="share-x"
                                    onClick={() => shareTo("x")}
                                    className="flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-slate-100 font-inter text-xs font-semibold text-slate-800 transition hover:bg-slate-200"
                                >
                                    X (Twitter)
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <Button
                                    data-testid="copy-result-btn"
                                    onClick={copyResult}
                                    variant="outline"
                                    className="h-12 rounded-xl border-pink-200 font-poppins font-semibold text-pink-600 hover:bg-pink-50"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={16} className="mr-2 text-emerald-600" />
                                            Copied!
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={16} className="mr-2" />
                                            Copy Link
                                        </>
                                    )}
                                </Button>

                                <Button
                                    data-testid="calculate-again-btn"
                                    onClick={reset}
                                    className="h-12 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 font-poppins font-semibold text-white shadow-md transition hover:scale-[1.02]"
                                >
                                    <RotateCcw size={16} className="mr-2" />
                                    Test Another
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Story Card Modal */}
            <StoryCardModal
                open={storyModalOpen}
                onOpenChange={setStoryModalOpen}
                name1={name1}
                name2={name2}
                result={result}
            />
        </div>
    );
};