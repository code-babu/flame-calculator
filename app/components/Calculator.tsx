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
    Check,
    BookOpen,
    Camera,
    Download,
    Share2,
    MessageCircle,
    X,
    Zap,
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

const ICONS: Record<FlameIcon, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
    Users,
    Heart,
    HeartHandshake,
    Gem,
    Swords,
    Sparkles,
    Smile,
};

const MAX_LEN = 30;
const EASE = [0.22, 1, 0.36, 1] as const;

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
    const colors = ["#be185d", "#e11d48", "#d97706", "#7e22ce"];

    confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.6 },
        colors,
    });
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
    const [cardTheme, setCardTheme] = useState<CardTheme>("neon");
    const [isDownloadingCard, setIsDownloadingCard] = useState<boolean>(false);

    useEffect(() => {
        if (typeof window === "undefined") return;
        const timer = setTimeout(() => {
            try {
                const params = new URLSearchParams(window.location.search);
                let p1 = params.get("name1") || "";
                let p2 = params.get("name2") || "";
                const q = params.get("q") || params.get("search_term_string") || "";

                if ((!p1 || !p2) && q) {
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
                // Ignore invalid URL query params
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
            toast.error("Please enter both names to calculate compatibility");
            if (soundOn) setTimeout(() => soundManager.playPop(), 0);
            return;
        }

        if (soundOn) setTimeout(() => soundManager.playPop(), 0);
        setShowBreakdown(false);
        setCopied(false);

        const calculated = calculateFlames(clean1, clean2, mode);
        setResult(calculated);

        if (calcExperience === "paper") {
            setPhase("simulating");
        } else {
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
        ? `We tested our names on FLAMES and got ${result.meaning.label} (${result.compatibilityScore}% match)\n\n"${result.meaning.roast}"\n\nCheck yours: ${shareUrl}`
        : "";

    const copyResult = async (): Promise<void> => {
        if (!shareText) return;
        try {
            await navigator.clipboard.writeText(shareText);
            setCopied(true);
            if (soundOn) soundManager.playPop();
            toast.success("Result copied to clipboard");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Failed to copy to clipboard");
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
            toast.success("Story card downloaded");
        } catch (err) {
            console.error("Canvas export error:", err);
            toast.error("Failed to download image card");
        } finally {
            setIsDownloadingCard(false);
        }
    };

    const ResultIcon = result ? ICONS[result.meaning.icon] || Heart : Heart;

    return (
        <div
            id="calculator"
            data-testid="calculator-card"
            className="relative w-full overflow-hidden rounded-2xl border border-[#fecdd3] bg-[#fffafb] p-6 shadow-[0_20px_50px_rgba(12,2,7,0.45)] sm:p-8"
        >
            {/* Top Toolbar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#ffe4e6] pb-4">
                <div className="flex flex-wrap items-center gap-2">
                    {/* Modern vs Classic 90s Mode */}
                    <div className="inline-flex rounded-lg bg-[#ffe4e6] p-1 text-xs font-medium">
                        <button
                            type="button"
                            onClick={() => {
                                setMode("modern");
                                if (soundOn) soundManager.playPop();
                            }}
                            className={`cursor-pointer rounded-md px-3 py-1 text-xs transition-colors duration-150 ${
                                mode === "modern"
                                    ? "bg-white text-[#be185d] shadow-xs"
                                    : "text-[#6d283d] hover:text-[#260917]"
                            }`}
                        >
                            Soulmates (S)
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setMode("classic");
                                if (soundOn) soundManager.playPop();
                            }}
                            className={`cursor-pointer rounded-md px-3 py-1 text-xs transition-colors duration-150 ${
                                mode === "classic"
                                    ? "bg-white text-[#be185d] shadow-xs"
                                    : "text-[#6d283d] hover:text-[#260917]"
                            }`}
                        >
                            Siblings (S)
                        </button>
                    </div>

                    {/* Simulation Mode Toggle */}
                    {phase === "idle" && (
                        <div className="hidden rounded-lg bg-[#ffe4e6] p-1 text-xs font-medium sm:inline-flex">
                            <button
                                type="button"
                                onClick={() => {
                                    setCalcExperience("paper");
                                    if (soundOn) soundManager.playPop();
                                }}
                                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors duration-150 ${
                                    calcExperience === "paper"
                                        ? "bg-white text-[#be185d] shadow-xs"
                                        : "text-[#6d283d] hover:text-[#260917]"
                                }`}
                                title="Watch letter-by-letter paper elimination"
                            >
                                <BookOpen size={13} strokeWidth={1.5} />
                                <span>90s Paper</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setCalcExperience("instant");
                                    if (soundOn) soundManager.playPop();
                                }}
                                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors duration-150 ${
                                    calcExperience === "instant"
                                        ? "bg-white text-[#be185d] shadow-xs"
                                        : "text-[#6d283d] hover:text-[#260917]"
                                }`}
                                title="Instant result without animation"
                            >
                                <Zap size={13} strokeWidth={1.5} />
                                <span>Fast</span>
                            </button>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    {phase !== "idle" && (
                        <button
                            type="button"
                            onClick={reset}
                            className="h-8 cursor-pointer rounded-lg border border-[#fecdd3] bg-white px-3 text-xs font-medium text-[#6d283d] transition-colors duration-150 hover:bg-[#fff1f2] hover:text-[#260917]"
                        >
                            New Names
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={toggleSound}
                        aria-label={soundOn ? "Mute sounds" : "Enable sounds"}
                        title={soundOn ? "Mute sounds" : "Enable sounds"}
                        className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-[#fecdd3] bg-white text-[#6d283d] transition-colors duration-150 hover:bg-[#fff1f2] hover:text-[#be185d]"
                    >
                        {soundOn ? <Volume2 size={15} strokeWidth={1.5} /> : <VolumeX size={15} strokeWidth={1.5} />}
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
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: EASE }}
                    >
                        <div className="mb-6">
                            <h2 className="font-serif-display text-2xl font-medium tracking-[-0.01em] text-[#260917] sm:text-3xl">
                                Enter two names
                            </h2>
                            <p className="mt-1 text-sm text-[#6d283d]">
                                Authentic 1990s letter cancellation math
                            </p>
                        </div>

                        <div className="space-y-4">
                            {/* Name 1 */}
                            <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label
                                        htmlFor="input-name1"
                                        className="text-xs font-medium text-[#6d283d]"
                                    >
                                        Your name
                                    </label>
                                    <span className="font-mono text-xs tabular-nums text-[#883d52]">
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
                                        placeholder="Romeo"
                                        className="h-12 rounded-lg border-[#fecdd3] bg-white px-4 pr-10 text-base font-normal text-[#260917] shadow-none transition-[border-color,box-shadow] duration-150 placeholder:text-[#883d52]/55 focus-visible:border-[#be185d] focus-visible:ring-2 focus-visible:ring-[#be185d]/20"
                                    />
                                    {name1 && (
                                        <button
                                            type="button"
                                            onClick={() => setName1("")}
                                            aria-label="Clear first name"
                                            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#883d52] transition-colors hover:text-[#260917]"
                                        >
                                            <X size={16} strokeWidth={1.5} />
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center gap-3 py-0.5">
                                <span className="h-px flex-1 bg-[#ffe4e6]" />
                                <span className="font-serif-display text-base text-[#be185d]">&amp;</span>
                                <span className="h-px flex-1 bg-[#ffe4e6]" />
                            </div>

                            {/* Name 2 */}
                            <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label
                                        htmlFor="input-name2"
                                        className="text-xs font-medium text-[#6d283d]"
                                    >
                                        Partner&apos;s name
                                    </label>
                                    <span className="font-mono text-xs tabular-nums text-[#883d52]">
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
                                        placeholder="Juliet"
                                        className="h-12 rounded-lg border-[#fecdd3] bg-white px-4 pr-10 text-base font-normal text-[#260917] shadow-none transition-[border-color,box-shadow] duration-150 placeholder:text-[#883d52]/55 focus-visible:border-[#be185d] focus-visible:ring-2 focus-visible:ring-[#be185d]/20"
                                    />
                                    {name2 && (
                                        <button
                                            type="button"
                                            onClick={() => setName2("")}
                                            aria-label="Clear partner name"
                                            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#883d52] transition-colors hover:text-[#260917]"
                                        >
                                            <X size={16} strokeWidth={1.5} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Quick Presets */}
                        <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-[#883d52]">
                            <span className="mr-1">Try:</span>
                            {SAMPLE_PAIRS.map((pair) => (
                                <button
                                    key={`${pair.n1}-${pair.n2}`}
                                    type="button"
                                    onClick={() => loadSample(pair.n1, pair.n2)}
                                    className="cursor-pointer rounded-md border border-[#fecdd3] bg-[#fff1f2] px-2.5 py-1 text-xs text-[#881337] transition-colors duration-150 hover:bg-[#ffe4e6]"
                                >
                                    {pair.n1} &amp; {pair.n2}
                                </button>
                            ))}
                        </div>

                        {/* Primary Submit Button */}
                        <Button
                            data-testid="calculate-btn"
                            onClick={handleCalculate}
                            className="mt-6 h-12 w-full cursor-pointer rounded-lg bg-[#be185d] text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#9f1239] active:scale-[0.98]"
                        >
                            {calcExperience === "paper" ? "Play 90s Paper Elimination" : "Calculate FLAMES Match"}
                        </Button>

                        {(name1 || name2) && (
                            <button
                                data-testid="clear-btn"
                                type="button"
                                onClick={reset}
                                className="mx-auto mt-3 block cursor-pointer text-xs text-[#883d52] transition-colors hover:text-[#260917]"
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
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: EASE }}
                        className="space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-[#be185d]">
                                    Live elimination
                                </p>
                                <h3 className="font-serif-display text-xl font-medium text-[#260917]">
                                    {name1} &amp; {name2}
                                </h3>
                            </div>
                            <Button
                                type="button"
                                size="sm"
                                onClick={() => finishCalculation(result)}
                                className="h-8 cursor-pointer rounded-lg bg-[#260917] px-3 text-xs font-medium text-white shadow-none hover:bg-[#3e1127]"
                            >
                                Skip to result
                            </Button>
                        </div>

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

                {/* PHASE 3: FINAL RESULT SCREEN */}
                {phase === "result" && result && (
                    <motion.div
                        key="result"
                        data-testid="result-card"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="relative flex flex-col items-center py-2 text-center"
                    >
                        {/* Outcome Icon Stamp */}
                        <div
                            className="grid h-16 w-16 place-items-center rounded-xl border"
                            style={{
                                backgroundColor: `${result.meaning.color}16`,
                                color: result.meaning.color,
                                borderColor: `${result.meaning.color}40`,
                            }}
                        >
                            <ResultIcon size={30} strokeWidth={1.5} />
                        </div>

                        <p className="mt-4 text-xs font-medium text-[#883d52]">
                            Your FLAMES result
                        </p>

                        <h3
                            className="mt-1 font-serif-display text-4xl font-medium tracking-[-0.02em] sm:text-5xl"
                            style={{ color: result.meaning.color }}
                        >
                            {result.meaning.label}
                        </h3>

                        {result.shipName && (
                            <span className="mt-2.5 inline-flex items-center rounded-md border border-[#fecdd3] bg-[#fff1f2] px-2.5 py-1 font-mono text-xs text-[#881337]">
                                Ship name: #{result.shipName}
                            </span>
                        )}

                        {/* Compatibility Score Meter */}
                        <div className="mt-5 w-full max-w-sm rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4 text-left">
                            <div className="flex items-center justify-between text-xs font-medium">
                                <span className="text-[#6d283d]">Compatibility score</span>
                                <span className="font-mono text-sm font-medium tabular-nums text-[#be185d]">
                                    {result.compatibilityScore}%
                                </span>
                            </div>
                            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#ffe4e6]">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${result.compatibilityScore}%` }}
                                    transition={{ duration: 0.6, ease: EASE }}
                                    className="h-full rounded-full bg-[#be185d]"
                                />
                            </div>
                        </div>

                        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6d283d]">
                            <span className="font-medium text-[#260917]">{name1}</span> &amp;{" "}
                            <span className="font-medium text-[#260917]">{name2}</span> —{" "}
                            {result.meaning.short}
                        </p>

                        {/* Traits */}
                        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                            {result.meaning.traits.map((trait) => (
                                <span
                                    key={trait}
                                    className="rounded-md border border-[#fecdd3] bg-[#fff1f2] px-2.5 py-1 text-xs text-[#881337]"
                                >
                                    {trait}
                                </span>
                            ))}
                        </div>

                        {/* Verdict */}
                        {result.meaning.roast && (
                            <div className="mt-4 w-full max-w-md rounded-r-lg border-l-2 border-[#be185d] bg-[#fff1f2] px-4 py-3 text-left">
                                <p className="text-xs font-medium text-[#be185d]">
                                    Verdict
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-[#260917]">
                                    &ldquo;{result.meaning.roast}&rdquo;
                                </p>
                            </div>
                        )}

                        {/* Primary 1-Tap WhatsApp Share */}
                        <button
                            type="button"
                            onClick={() => shareTo("whatsapp")}
                            className="mt-4 flex h-11 w-full max-w-md cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#16a34a] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#15803d] active:scale-[0.98]"
                        >
                            <MessageCircle size={16} strokeWidth={1.75} />
                            <span>Share verdict to WhatsApp</span>
                        </button>

                        {/* Story Card Preview & Quick Download */}
                        <div className="mt-5 w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4 text-left">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ffe4e6] pb-3">
                                <div>
                                    <span className="flex items-center gap-1.5 text-xs font-medium text-[#260917]">
                                        <Camera size={14} strokeWidth={1.5} className="text-[#be185d]" />
                                        Story card
                                    </span>
                                    <p className="text-xs text-[#883d52]">
                                        1080×1920 PNG for Instagram or WhatsApp
                                    </p>
                                </div>

                                <div className="flex items-center gap-1 rounded-lg bg-[#ffe4e6] p-1">
                                    {(["neon", "receipt", "polaroid"] as const).map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setCardTheme(t);
                                                if (soundOn) soundManager.playPop();
                                            }}
                                            className={`cursor-pointer rounded-md px-2.5 py-0.5 text-xs font-medium capitalize transition-colors duration-150 ${
                                                cardTheme === t
                                                    ? "bg-white text-[#be185d] shadow-xs"
                                                    : "text-[#6d283d] hover:text-[#260917]"
                                            }`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-3 flex items-center justify-between rounded-lg border border-[#fecdd3] bg-white p-3">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg"
                                        style={{
                                            backgroundColor: `${result.meaning.color}16`,
                                            color: result.meaning.color,
                                        }}
                                    >
                                        <ResultIcon size={18} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-medium text-[#260917]">
                                            {name1} &amp; {name2}
                                        </p>
                                        <p className="text-xs tabular-nums text-[#6d283d]">
                                            {result.meaning.label} · {result.compatibilityScore}%
                                        </p>
                                    </div>
                                </div>

                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={handleQuickDownload}
                                    disabled={isDownloadingCard}
                                    className="h-8 cursor-pointer rounded-lg bg-[#260917] px-3 text-xs font-medium text-white shadow-none hover:bg-[#3e1127]"
                                >
                                    <Download size={14} strokeWidth={1.5} className="mr-1.5" />
                                    {isDownloadingCard ? "Saving..." : "Save PNG"}
                                </Button>
                            </div>

                            <div className="mt-2.5 grid grid-cols-2 gap-2">
                                <Button
                                    type="button"
                                    onClick={() => shareTo("whatsapp")}
                                    className="h-9 cursor-pointer rounded-lg bg-[#ffe4e6] text-xs font-medium text-[#881337] shadow-none hover:bg-[#fecdd3]"
                                >
                                    <Share2 size={14} strokeWidth={1.5} className="mr-1.5" />
                                    Share link
                                </Button>

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        if (soundOn) soundManager.playPop();
                                        setStoryModalOpen(true);
                                    }}
                                    className="h-9 cursor-pointer rounded-lg border-[#fecdd3] bg-white text-xs font-medium text-[#260917] shadow-none hover:bg-[#fff1f2]"
                                >
                                    Customize card
                                </Button>
                            </div>
                        </div>

                        {/* WhatsApp Dare Link */}
                        <div className="mt-4 flex w-full items-center justify-between gap-3 rounded-xl border border-[#fecdd3] bg-[#fff1f2] px-4 py-3 text-left">
                            <div className="min-w-0">
                                <p className="text-xs font-medium text-[#260917]">
                                    Challenge friends on WhatsApp
                                </p>
                                <p className="truncate text-xs text-[#6d283d]">
                                    Share a dare link to see what they score with you
                                </p>
                            </div>
                            <a
                                href={name1 ? `/dare?to=${encodeURIComponent(name1)}` : "/dare"}
                                className="shrink-0 rounded-lg bg-[#be185d] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#9f1239]"
                            >
                                Create Dare
                            </a>
                        </div>

                        {/* Step-by-Step Breakdown Accordion */}
                        <div className="mt-4 w-full text-left">
                            <button
                                type="button"
                                onClick={() => setShowBreakdown((v) => !v)}
                                className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-[#fecdd3] bg-[#fff5f6] px-4 py-2.5 text-xs font-medium text-[#881337] transition-colors hover:bg-[#ffe4e6]"
                            >
                                <span>Step-by-step mathematical trace</span>
                                {showBreakdown ? <ChevronUp size={16} strokeWidth={1.5} /> : <ChevronDown size={16} strokeWidth={1.5} />}
                            </button>

                            {showBreakdown && (
                                <div className="mt-2 space-y-3 rounded-xl border border-[#fecdd3] bg-white p-4 text-xs text-[#6d283d]">
                                    <div>
                                        <p className="font-medium text-[#260917]">1. Common letters removed</p>
                                        {result.trace.commonLetters.length > 0 ? (
                                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                                                {result.trace.commonLetters.map((c) => (
                                                    <span
                                                        key={c.letter}
                                                        className="rounded-md bg-[#ffe4e6] px-2 py-0.5 font-mono tabular-nums text-[#881337]"
                                                    >
                                                        {c.letter.toUpperCase()} ({c.count})
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="mt-1 text-[#883d52]">No common letters between names</p>
                                        )}
                                    </div>

                                    <div>
                                        <p className="font-medium text-[#260917]">2. Leftover letter count</p>
                                        <p className="mt-1 tabular-nums text-[#6d283d]">
                                            {name1}: <code className="font-mono text-[#be185d]">{result.trace.remainingName1}</code> +{" "}
                                            {name2}: <code className="font-mono text-[#be185d]">{result.trace.remainingName2}</code> ={" "}
                                            <strong className="font-medium text-[#260917]">{result.trace.remainingCount} letters</strong>
                                        </p>
                                    </div>

                                    {result.trace.eliminationRounds.length > 0 && (
                                        <div>
                                            <p className="font-medium text-[#260917]">
                                                3. Circular elimination order (count: <span className="font-mono tabular-nums">{result.trace.remainingCount}</span>)
                                            </p>
                                            <ol className="mt-1 list-decimal space-y-1 pl-4 font-mono text-[11px] tabular-nums text-[#6d283d]">
                                                {result.trace.eliminationRounds.map((r) => (
                                                    <li key={r.round}>
                                                        Round {r.round}: dropped {r.eliminatedLetter} ({r.eliminatedLabel}) → [{r.lettersAfter.join(", ")}]
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Secondary Actions */}
                        <div className="mt-4 flex w-full flex-col gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                    if (soundOn) soundManager.playPop();
                                    setPhase("simulating");
                                }}
                                className="h-10 w-full cursor-pointer rounded-lg border-[#fecdd3] bg-[#fff5f6] text-xs font-medium text-[#881337] shadow-none hover:bg-[#ffe4e6]"
                            >
                                <BookOpen size={15} strokeWidth={1.5} className="mr-2" />
                                Replay paper elimination
                            </Button>

                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    data-testid="copy-result-btn"
                                    onClick={copyResult}
                                    variant="outline"
                                    className="h-10 cursor-pointer rounded-lg border-[#fecdd3] bg-white text-xs font-medium text-[#260917] shadow-none hover:bg-[#fff1f2]"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={14} strokeWidth={1.5} className="mr-1.5 text-[#16a34a]" />
                                            Copied
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={14} strokeWidth={1.5} className="mr-1.5" />
                                            Copy result
                                        </>
                                    )}
                                </Button>

                                <Button
                                    data-testid="calculate-again-btn"
                                    onClick={reset}
                                    className="h-10 cursor-pointer rounded-lg bg-[#260917] text-xs font-medium text-white shadow-none hover:bg-[#3e1127]"
                                >
                                    <RotateCcw size={14} strokeWidth={1.5} className="mr-1.5" />
                                    Test another
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {storyModalOpen && (
                <StoryCardModal
                    open={storyModalOpen}
                    onOpenChange={setStoryModalOpen}
                    name1={name1}
                    name2={name2}
                    result={result}
                />
            )}
        </div>
    );
};
