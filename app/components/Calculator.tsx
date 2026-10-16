"use client";

import React, { useState, useEffect } from "react";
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
    Volume2,
    VolumeX,
    ChevronDown,
    ChevronUp,
    Sparkle,
    Check,
    Flame,
    Camera,
    BookOpen,
    Download,
    Share2,
    X,
    Zap,
    Code2,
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
import {
    renderStoryCardToCanvas,
    exportCardAsBlob,
    type CardTheme,
    type CardOptions,
} from "@/lib/card-canvas";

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

const SAMPLE_PAIRS = [
    { n1: "Romeo", n2: "Juliet" },
    { n1: "Jack", n2: "Rose" },
    { n1: "Jim", n2: "Pam" },
    { n1: "Barbie", n2: "Ken" },
] as const;

type Phase = "idle" | "simulating" | "result";
type CalcExperience = "paper" | "instant";

const fireConfetti = async (): Promise<void> => {
    const confetti = (await import("canvas-confetti")).default;
    const colors = ["#ff2e93", "#b14dff", "#ff5c72", "#ffb0d3", "#f59e0b", "#10b981"];

    // Central burst
    confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.6 },
        colors,
    });

    // Left cannon
    setTimeout(() => {
        confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0.05, y: 0.65 },
            colors,
        });
    }, 180);

    // Right cannon
    setTimeout(() => {
        confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 0.95, y: 0.65 },
            colors,
        });
    }, 320);
};

export const Calculator = (): React.ReactElement => {
    const [name1, setName1] = useState<string>("");
    const [name2, setName2] = useState<string>("");
    const [mode, setMode] = useState<FlameMode>("modern");
    const [calcExperience, setCalcExperience] = useState<CalcExperience>("paper");
    const [soundOn, setSoundOn] = useState<boolean>(() =>
        typeof window !== "undefined" ? soundManager.isEnabled() : true
    );
    const [phase, setPhase] = useState<Phase>("idle");
    const [result, setResult] = useState<FlamesResult | null>(null);
    const [showBreakdown, setShowBreakdown] = useState<boolean>(false);
    const [copied, setCopied] = useState<boolean>(false);
    const [storyModalOpen, setStoryModalOpen] = useState<boolean>(false);
    const [embedModalOpen, setEmbedModalOpen] = useState<boolean>(false);
    const [cardTheme, setCardTheme] = useState<CardTheme>("neon");
    const [isDownloadingCard, setIsDownloadingCard] = useState<boolean>(false);

    // Handle URL search parameters for Google SearchAction snippet integration
    useEffect(() => {
        if (typeof window === "undefined") return;
        const timer = setTimeout(() => {
            try {
                const params = new URLSearchParams(window.location.search);
                let p1 = params.get("name1") || "";
                let p2 = params.get("name2") || "";
                const q = params.get("q") || params.get("search_term_string") || "";

                if ((!p1 || !p2) && q) {
                    // Parse terms like "Rahul and Priya", "Rahul + Priya", "Rahul & Priya", "Rahul Priya"
                    const parts = q.split(/\s+(?:and|&|with|\+)\s+|\s+/i).filter(Boolean);
                    if (parts.length >= 2) {
                        p1 = p1 || parts[0];
                        p2 = p2 || parts[1];
                    } else if (parts.length === 1 && !p1) {
                        p1 = parts[0];
                    }
                }

                const clean1 = p1.trim().slice(0, MAX_LEN);
                const clean2 = p2.trim().slice(0, MAX_LEN);

                if (clean1) setName1(clean1);
                if (clean2) setName2(clean2);

                if (clean1 && clean2) {
                    const calculated = calculateFlames(clean1, clean2, mode);
                    setResult(calculated);
                    setPhase("result");
                }
            } catch {
                // Silently ignore parameter parsing errors
            }
        }, 0);

        return () => clearTimeout(timer);
    }, [mode]);

    const toggleSound = () => {
        const next = soundManager.toggle();
        setSoundOn(next);
        if (next) soundManager.playPop();
    };

    const finishCalculation = (calculated: FlamesResult): void => {
        setResult(calculated);
        setPhase("result");

        // Defer audio & confetti slightly to keep the main thread unblocked for immediate INP paint
        if (soundOn) {
            setTimeout(() => {
                if (["S", "L", "M"].includes(calculated.letter)) {
                    soundManager.playCelebration();
                } else {
                    soundManager.playRomanticChime();
                }
            }, 30);
        }
        setTimeout(() => {
            fireConfetti();
        }, 60);
    };

    const handleCalculate = (): void => {
        const clean1 = name1.trim();
        const clean2 = name2.trim();

        if (!clean1 || !clean2) {
            toast.error("Please enter both names to calculate compatibility.");
            if (soundOn) setTimeout(() => soundManager.playPop(), 0);
            return;
        }

        if (soundOn) setTimeout(() => soundManager.playPop(), 0);
        setShowBreakdown(false);
        setCopied(false);

        const calculated = calculateFlames(clean1, clean2, mode);
        setResult(calculated);

        if (calcExperience === "paper") {
            // Enter real-time interactive letter elimination simulation
            setPhase("simulating");
        } else {
            // Instant calculation mode
            finishCalculation(calculated);
        }
    };

    const reset = (): void => {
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
        if (!shareText) return;
        if (soundOn) soundManager.playPop();

        const encodedText = encodeURIComponent(shareText);
        const encodedUrl = encodeURIComponent(shareUrl);

        const links = {
            whatsapp: `https://api.whatsapp.com/send?text=${encodedText}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
            x: `https://twitter.com/intent/tweet?text=${encodedText}`,
        };

        window.open(links[net], "_blank", "noopener,noreferrer");
    };

    // Instant 1-Click Card Download from Result Screen
    const handleQuickDownload = async () => {
        if (!result) return;
        setIsDownloadingCard(true);
        if (soundOn) soundManager.playPop();

        try {
            const offscreenCanvas = document.createElement("canvas");
            const options: CardOptions = {
                name1: name1.trim() || "Partner 1",
                name2: name2.trim() || "Partner 2",
                result,
                theme: cardTheme,
                ratio: "story",
            };
            await renderStoryCardToCanvas(offscreenCanvas, options);
            const blob = await exportCardAsBlob(offscreenCanvas);
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            const filename = `FLAMES_${name1}_and_${name2}_${cardTheme}.png`.replace(/\s+/g, "_");
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            toast.success("HD Story Card downloaded!");
        } catch (err) {
            console.error("Canvas export error:", err);
            toast.error("Failed to download image card.");
        } finally {
            setIsDownloadingCard(false);
        }
    };

    const ResultIcon = result ? ICONS[result.meaning.icon] || Heart : Heart;

    return (
        <div
            id="calculator"
            data-testid="calculator-card"
            className="glass relative w-full min-h-[610px] sm:min-h-[530px] overflow-hidden rounded-3xl p-5 shadow-2xl transition-all sm:p-8"
        >
            {/* Top Toolbar */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-pink-100/70 pb-3.5">
                <div className="flex flex-wrap items-center gap-2">
                    {/* Modern vs Classic 90s Mode */}
                    <div className="relative inline-flex rounded-full bg-slate-100/90 p-1 text-xs font-semibold shadow-inner">
                        <button
                            type="button"
                            onClick={() => {
                                setMode("modern");
                                if (soundOn) soundManager.playPop();
                            }}
                            className={`relative z-10 rounded-full px-3 py-1 text-xs transition-colors duration-200 ${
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
                            <span className="relative z-10">Soulmates (S)</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setMode("classic");
                                if (soundOn) soundManager.playPop();
                            }}
                            className={`relative z-10 rounded-full px-3 py-1 text-xs transition-colors duration-200 ${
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
                            <span className="relative z-10">Siblings (S)</span>
                        </button>
                    </div>

                    {/* Simulation Experience Mode Toggle */}
                    {phase === "idle" && (
                        <div className="hidden sm:inline-flex rounded-full bg-slate-100/90 p-1 text-xs font-semibold shadow-inner">
                            <button
                                type="button"
                                onClick={() => {
                                    setCalcExperience("paper");
                                    if (soundOn) soundManager.playPop();
                                }}
                                className={`rounded-full px-2.5 py-1 text-[11px] transition-all ${
                                    calcExperience === "paper"
                                        ? "bg-amber-100 text-amber-900 font-bold shadow-xs"
                                        : "text-slate-500 hover:text-slate-800"
                                }`}
                                title="Watch letter-by-letter paper elimination animation"
                            >
                                📓 90s Paper
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setCalcExperience("instant");
                                    if (soundOn) soundManager.playPop();
                                }}
                                className={`rounded-full px-2.5 py-1 text-[11px] transition-all ${
                                    calcExperience === "instant"
                                        ? "bg-purple-100 text-purple-900 font-bold shadow-xs"
                                        : "text-slate-500 hover:text-slate-800"
                                }`}
                                title="Instant reveal without animation"
                            >
                                ⚡ Fast
                            </button>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    {phase !== "idle" && (
                        <button
                            type="button"
                            onClick={reset}
                            className="rounded-full border border-slate-200 bg-white/90 px-3 py-1 font-inter text-xs font-medium text-slate-600 shadow-2xs transition hover:border-pink-200 hover:text-pink-600 active:scale-95"
                        >
                            ← New Names
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => {
                            if (soundOn) soundManager.playPop();
                            setEmbedModalOpen(true);
                        }}
                        aria-label="Embed Calculator on your site"
                        title="Embed Calculator on your website or blog"
                        className="hidden sm:inline-flex items-center gap-1 rounded-full border border-pink-200/80 bg-pink-50/70 px-2.5 py-1 font-poppins text-xs font-semibold text-pink-700 shadow-2xs transition hover:bg-pink-100 active:scale-95"
                    >
                        <Code2 size={13} className="text-pink-600" />
                        <span>Embed Widget</span>
                    </button>

                    <button
                        type="button"
                        onClick={toggleSound}
                        aria-label={soundOn ? "Mute sounds" : "Enable sounds"}
                        title={soundOn ? "Mute sounds" : "Enable sounds"}
                        className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-600 shadow-xs transition hover:border-pink-300 hover:bg-pink-50/50 hover:text-pink-600 active:scale-95"
                    >
                        {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {/* PHASE 1: IDLE / INPUT FORM */}
                {phase === "idle" && (
                    <motion.div
                        key="form"
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                    >
                        <div className="mb-5 text-center">
                            <span className="inline-flex items-center gap-1.5 font-inter text-xs font-bold uppercase tracking-[0.2em] text-pink-600">
                                <Flame size={14} className="fill-pink-500 text-pink-500" />
                                FLAMES Compatibility Test
                            </span>
                            <h2 className="mt-1 font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                Enter Two Names
                            </h2>
                            <p className="mt-1 font-inter text-xs text-slate-500">
                                Powered by authentic 90s letter cancellation math.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {/* Name 1 */}
                            <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label
                                        htmlFor="input-name1"
                                        className="font-inter text-xs font-semibold uppercase tracking-wider text-slate-600"
                                    >
                                        Your Name
                                    </label>
                                    <span className="font-mono text-xs text-slate-400">
                                        {name1.length}/{MAX_LEN}
                                    </span>
                                </div>
                                <div className="relative">
                                    <Input
                                        id="input-name1"
                                        data-testid="input-name1"
                                        value={name1}
                                        maxLength={MAX_LEN}
                                        onKeyDown={handleKeyDown}
                                        onChange={(e) => setName1(e.target.value)}
                                        placeholder="e.g. Romeo"
                                        className="h-13 rounded-2xl border-slate-200/90 bg-white/95 pr-10 px-4 text-base font-medium text-slate-900 shadow-xs transition focus-visible:border-pink-500 focus-visible:ring-4 focus-visible:ring-pink-500/15"
                                    />
                                    {name1 && (
                                        <button
                                            type="button"
                                            onClick={() => setName1("")}
                                            aria-label="Clear first name"
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 active:scale-95"
                                        >
                                            <X size={16} />
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-center py-0.5">
                                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-pink-500 via-rose-500 to-purple-500 text-white shadow-md transition-transform hover:scale-110">
                                    <Heart size={16} fill="white" />
                                </span>
                            </div>

                            {/* Name 2 */}
                            <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label
                                        htmlFor="input-name2"
                                        className="font-inter text-xs font-semibold uppercase tracking-wider text-slate-600"
                                    >
                                        Partner&apos;s Name
                                    </label>
                                    <span className="font-mono text-xs text-slate-400">
                                        {name2.length}/{MAX_LEN}
                                    </span>
                                </div>
                                <div className="relative">
                                    <Input
                                        id="input-name2"
                                        data-testid="input-name2"
                                        value={name2}
                                        maxLength={MAX_LEN}
                                        onKeyDown={handleKeyDown}
                                        onChange={(e) => setName2(e.target.value)}
                                        placeholder="e.g. Juliet"
                                        className="h-13 rounded-2xl border-slate-200/90 bg-white/95 pr-10 px-4 text-base font-medium text-slate-900 shadow-xs transition focus-visible:border-pink-500 focus-visible:ring-4 focus-visible:ring-pink-500/15"
                                    />
                                    {name2 && (
                                        <button
                                            type="button"
                                            onClick={() => setName2("")}
                                            aria-label="Clear partner name"
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 active:scale-95"
                                        >
                                            <X size={16} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Quick Presets */}
                        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 font-inter text-xs text-slate-500">
                            <span className="mr-1 text-slate-400 font-medium">Try:</span>
                            {SAMPLE_PAIRS.map((pair) => (
                                <button
                                    key={`${pair.n1}-${pair.n2}`}
                                    type="button"
                                    onClick={() => loadSample(pair.n1, pair.n2)}
                                    className="rounded-full border border-pink-100 bg-white/90 px-3 py-1 text-slate-600 shadow-2xs transition hover:border-pink-300 hover:bg-pink-50 hover:text-pink-600 active:scale-95"
                                >
                                    {pair.n1} &amp; {pair.n2}
                                </button>
                            ))}
                        </div>

                        {/* Primary Submit Button */}
                        <Button
                            data-testid="calculate-btn"
                            onClick={handleCalculate}
                            className="mt-6 h-14 w-full rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 font-poppins text-base font-bold text-white shadow-[0_10px_28px_-6px_rgba(255,46,147,0.55)] transition-all hover:scale-[1.01] hover:shadow-[0_14px_32px_-6px_rgba(255,46,147,0.7)] active:scale-[0.99]"
                        >
                            <Sparkles className="mr-2" size={19} />
                            {calcExperience === "paper" ? "Play 90s Paper Elimination 📓" : "Calculate FLAMES Match ⚡"}
                        </Button>

                        {(name1 || name2) && (
                            <button
                                data-testid="clear-btn"
                                type="button"
                                onClick={reset}
                                className="mx-auto mt-3 block font-inter text-xs text-slate-400 transition hover:text-pink-600 active:scale-95"
                            >
                                Clear fields
                            </button>
                        )}
                    </motion.div>
                )}

                {/* PHASE 2: REAL-TIME NOTEBOOK ELIMINATION SIMULATION */}
                {phase === "simulating" && result && (
                    <motion.div
                        key="simulating"
                        data-testid="paper-simulation-canvas"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        className="space-y-4"
                    >
                        <div className="flex items-center justify-between px-1">
                            <div>
                                <span className="font-inter text-xs font-bold uppercase tracking-wider text-rose-600">
                                    Live Elimination
                                </span>
                                <h3 className="font-poppins text-lg font-bold text-slate-900">
                                    {name1} &amp; {name2}
                                </h3>
                            </div>
                            <Button
                                type="button"
                                size="sm"
                                onClick={() => finishCalculation(result)}
                                className="h-8 rounded-full bg-slate-900 px-3 font-poppins text-xs font-bold text-white shadow-xs hover:bg-slate-800 active:scale-95"
                            >
                                <Zap size={13} className="mr-1 text-amber-400" />
                                Skip to Result
                            </Button>
                        </div>

                        {/* Interactive Notebook Component */}
                        <NotebookSimulator
                            name1={name1}
                            name2={name2}
                            result={result}
                            autoAdvanceOnComplete={true}
                            onComplete={() => finishCalculation(result)}
                            onSkip={() => finishCalculation(result)}
                        />
                    </motion.div>
                )}

                {/* PHASE 3: FINAL RESULT SCREEN WITH BRANDED CARD & ACTIONS */}
                {phase === "result" && result && (
                    <motion.div
                        key="result"
                        data-testid="result-card"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 220, damping: 18 }}
                        className="relative flex flex-col items-center py-2 text-center"
                    >
                        {/* Ambient Aura Background */}
                        <div
                            className="pointer-events-none absolute top-2 h-36 w-36 rounded-full blur-3xl opacity-40 -z-10 transition-colors"
                            style={{ backgroundColor: result.meaning.color }}
                        />

                        {/* Result Outcome Icon Badge */}
                        <motion.div
                            initial={{ scale: 0, rotate: -20 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.1, type: "spring", stiffness: 240 }}
                            className="grid h-24 w-24 place-items-center rounded-3xl shadow-xl transition-transform hover:scale-105"
                            style={{
                                backgroundColor: `${result.meaning.color}15`,
                                color: result.meaning.color,
                                border: `1.5px solid ${result.meaning.color}35`,
                                boxShadow: `0 14px 32px -8px ${result.meaning.color}45`,
                            }}
                        >
                            <ResultIcon size={46} />
                        </motion.div>

                        <p className="mt-3.5 font-inter text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                            Your FLAMES Result
                        </p>

                        <h3
                            className="mt-0.5 font-serif-display text-5xl font-bold italic tracking-tight sm:text-6xl"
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
                        <p className="mt-3.5 font-inter text-sm leading-relaxed text-slate-600 sm:text-base max-w-md">
                            <span className="font-semibold text-slate-800">{name1}</span> &amp;{" "}
                            <span className="font-semibold text-slate-800">{name2}</span> —{" "}
                            {result.meaning.short}
                        </p>

                        {/* Traits Grid */}
                        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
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

                        {/* ─── BRANDED STORY CARD PREVIEW & INSTANT 1-CLICK DOWNLOAD ─── */}
                        <div className="mt-5 w-full rounded-2xl border border-pink-200/80 bg-gradient-to-b from-white/90 via-pink-50/40 to-purple-50/40 p-4 shadow-sm text-left">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pink-100 pb-2.5">
                                <div>
                                    <span className="font-poppins text-xs font-bold text-slate-900 flex items-center gap-1.5">
                                        <Camera size={15} className="text-pink-600" />
                                        Branded Story Card
                                    </span>
                                    <p className="font-inter text-[11px] text-slate-500">
                                        Ready for Instagram, WhatsApp &amp; Snapchat
                                    </p>
                                </div>

                                {/* Theme Switcher Pills */}
                                <div className="flex items-center gap-1">
                                    {(["neon", "receipt", "polaroid"] as const).map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setCardTheme(t);
                                                if (soundOn) soundManager.playPop();
                                            }}
                                            className={`rounded-full px-2.5 py-0.5 font-poppins text-[10px] font-bold capitalize transition-all ${
                                                cardTheme === t
                                                    ? "bg-pink-600 text-white shadow-xs"
                                                    : "bg-white/80 text-slate-600 hover:bg-white"
                                            }`}
                                        >
                                            {t === "neon" ? "🌌 Neon" : t === "receipt" ? "🧾 Receipt" : "📸 Polaroid"}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Live Card Mini-Preview */}
                            <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-100 bg-white/80 p-3 shadow-2xs">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="grid h-12 w-12 shrink-0 place-items-center rounded-xl shadow-xs"
                                        style={{
                                            backgroundColor: `${result.meaning.color}20`,
                                            color: result.meaning.color,
                                        }}
                                    >
                                        <ResultIcon size={24} />
                                    </div>
                                    <div>
                                        <p className="font-poppins text-xs font-bold text-slate-800">
                                            {name1} &amp; {name2}
                                        </p>
                                        <p className="font-serif-display text-sm italic font-bold text-pink-600">
                                            {result.meaning.label} &bull; {result.compatibilityScore}% Compatibility
                                        </p>
                                        <p className="font-mono text-[10px] text-slate-400">
                                            Theme: {cardTheme.toUpperCase()} &bull; 1080x1920 HD
                                        </p>
                                    </div>
                                </div>

                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={handleQuickDownload}
                                    disabled={isDownloadingCard}
                                    className="h-9 rounded-xl bg-slate-900 px-3.5 font-poppins text-xs font-bold text-white shadow-xs hover:bg-slate-800 active:scale-95"
                                >
                                    <Download size={14} className="mr-1.5" />
                                    {isDownloadingCard ? "Saving…" : "Save PNG"}
                                </Button>
                            </div>

                            {/* Direct Share & Customize Studio Buttons */}
                            <div className="mt-2.5 grid grid-cols-2 gap-2">
                                <Button
                                    type="button"
                                    onClick={() => shareTo("whatsapp")}
                                    className="h-10 rounded-xl bg-emerald-600 font-poppins text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95"
                                >
                                    <Share2 size={13} className="mr-1.5" />
                                    Share to WhatsApp
                                </Button>

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        if (soundOn) soundManager.playPop();
                                        setStoryModalOpen(true);
                                    }}
                                    className="h-10 rounded-xl border-pink-200 bg-white/90 font-poppins text-xs font-bold text-pink-700 hover:bg-pink-50 active:scale-95"
                                >
                                    <Sparkles size={13} className="mr-1.5 text-pink-500" />
                                    Customize Studio
                                </Button>
                            </div>
                        </div>

                        {/* Entertainment Notice */}
                        <div className="mt-3.5 w-full rounded-xl border border-pink-100/80 bg-pink-50/50 px-3.5 py-2 text-center">
                            <p className="font-inter text-[11px] leading-tight text-slate-500">
                                ✨ <strong>Entertainment Notice:</strong> FLAMES is a classic nostalgic game calculated via letter-cancellation math for fun and social sharing. Real relationships grow through mutual care, communication, and respect!
                            </p>
                        </div>

                        {/* Step-by-Step Breakdown Accordion */}
                        <div className="mt-3.5 w-full text-left">
                            <button
                                type="button"
                                onClick={() => setShowBreakdown((v) => !v)}
                                className="flex w-full items-center justify-between rounded-xl border border-pink-100 bg-white/70 px-4 py-2.5 font-inter text-xs font-semibold text-pink-600 transition hover:bg-white"
                            >
                                <span>See Step-by-Step Mathematical Trace</span>
                                {showBreakdown ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>

                            {showBreakdown && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-2 space-y-3 rounded-2xl border border-slate-100 bg-white/95 p-4 font-inter text-xs text-slate-700 shadow-sm"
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
                                            <p className="font-semibold text-slate-900">3. Circular Elimination Order (Count: {result.trace.remainingCount}):</p>
                                            <ol className="mt-1 list-decimal space-y-1 pl-4 text-slate-600">
                                                {result.trace.eliminationRounds.map((r) => (
                                                    <li key={r.round}>
                                                        Round {r.round}: Eliminated <strong className="text-rose-600">&apos;{r.eliminatedLetter}&apos; ({r.eliminatedLabel})</strong> → Remaining: [{r.lettersAfter.join(", ")}]
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </div>

                        {/* Secondary Actions: Replay, Copy & Test Another */}
                        <div className="mt-4 flex w-full flex-col gap-2.5">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                    if (soundOn) soundManager.playPop();
                                    setPhase("simulating");
                                }}
                                className="h-11 w-full rounded-xl border-amber-200 bg-amber-50/80 font-poppins text-xs font-bold text-amber-900 shadow-2xs transition hover:bg-amber-100 active:scale-95"
                            >
                                <BookOpen size={15} className="mr-2 text-amber-600" />
                                Replay 90s Paper Elimination Animation ↺
                            </Button>

                            <div className="grid grid-cols-2 gap-2.5">
                                <Button
                                    data-testid="copy-result-btn"
                                    onClick={copyResult}
                                    variant="outline"
                                    className="h-11 rounded-xl border-pink-200 bg-white/90 font-poppins text-xs font-semibold text-pink-700 hover:bg-pink-50 active:scale-95"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={14} className="mr-1.5 text-emerald-600" />
                                            Copied!
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={14} className="mr-1.5" />
                                            Copy Link
                                        </>
                                    )}
                                </Button>

                                <Button
                                    data-testid="calculate-again-btn"
                                    onClick={reset}
                                    className="h-11 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 font-poppins text-xs font-semibold text-white shadow-xs transition hover:scale-[1.01] active:scale-95"
                                >
                                    <RotateCcw size={14} className="mr-1.5" />
                                    Test Another
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Comprehensive Story Card Modal (Studio Customizer) */}
            {storyModalOpen && (
                <StoryCardModal
                    open={storyModalOpen}
                    onOpenChange={setStoryModalOpen}
                    name1={name1}
                    name2={name2}
                    result={result}
                />
            )}

            {/* Embed Widget Modal for Bloggers & Webmasters */}
            <AnimatePresence>
                {embedModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setEmbedModalOpen(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="relative z-10 w-full max-w-lg rounded-3xl border border-pink-200/80 bg-white p-6 shadow-2xl"
                        >
                            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                                <div className="flex items-center gap-2">
                                    <div className="grid h-8 w-8 place-items-center rounded-xl bg-pink-100 text-pink-600">
                                        <Code2 size={16} />
                                    </div>
                                    <div>
                                        <h3 className="font-poppins text-base font-bold text-slate-900">
                                            Embed FLAMES on Your Site
                                        </h3>
                                        <p className="font-inter text-xs text-slate-500">
                                            Add the interactive love game to your blog or article
                                        </p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setEmbedModalOpen(false)}
                                    className="grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="mt-4 space-y-3">
                                <p className="font-inter text-xs leading-relaxed text-slate-600">
                                    Copy and paste this snippet anywhere inside your HTML or WordPress post. It is responsive and includes the real-time letter elimination animation.
                                </p>

                                <div className="relative rounded-2xl border border-slate-200 bg-slate-900 p-3.5 text-left font-mono text-[11px] text-pink-300">
                                    <pre className="overflow-x-auto whitespace-pre-wrap select-all">
{`<iframe
  src="https://www.flamecalculator.in/embed"
  width="100%"
  height="540"
  frameborder="0"
  title="FLAMES Love Calculator"
  style="border-radius: 16px; border: 1px solid #fce7f3; max-width: 520px; width: 100%; display: block; margin: 0 auto;"
></iframe>
<p style="text-align: center; font-size: 11px; color: #64748b; margin-top: 6px;">
  Powered by <a href="https://www.flamecalculator.in" target="_blank" rel="noopener" style="color: #db2777; text-decoration: underline;">FLAMES Calculator</a>
</p>`}
                                    </pre>
                                </div>

                                <div className="flex items-center justify-between pt-1">
                                    <span className="text-[11px] text-slate-400">
                                        ✓ 100% Free &bull; Ad-free &bull; Mobile-responsive
                                    </span>
                                    <Button
                                        type="button"
                                        size="sm"
                                        onClick={async () => {
                                            const code = `<iframe\n  src="https://www.flamecalculator.in/embed"\n  width="100%"\n  height="540"\n  frameborder="0"\n  title="FLAMES Love Calculator"\n  style="border-radius: 16px; border: 1px solid #fce7f3; max-width: 520px; width: 100%; display: block; margin: 0 auto;"\n></iframe>\n<p style="text-align: center; font-size: 11px; color: #64748b; margin-top: 6px;">\n  Powered by <a href="https://www.flamecalculator.in" target="_blank" rel="noopener" style="color: #db2777; text-decoration: underline;">FLAMES Calculator</a>\n</p>`;
                                            await navigator.clipboard.writeText(code);
                                            toast.success("Embed snippet copied to clipboard!");
                                            if (soundOn) soundManager.playPop();
                                            setEmbedModalOpen(false);
                                        }}
                                        className="h-9 rounded-xl bg-pink-600 px-4 font-poppins text-xs font-bold text-white shadow-xs hover:bg-pink-700 active:scale-95"
                                    >
                                        <Copy size={13} className="mr-1.5" />
                                        Copy HTML Code
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};