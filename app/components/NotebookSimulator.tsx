"use client";

import { useEffect, useState, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { FlamesResult } from "@/lib/flames";
import { soundManager } from "@/lib/audio";
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    SkipBack,
    Volume2,
    VolumeX,
    Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface NotebookSimulatorProps {
    name1: string;
    name2: string;
    result: FlamesResult;
    onComplete?: () => void;
    onSkip?: () => void;
    autoAdvanceOnComplete?: boolean;
}

interface LetterSlot {
    id: string;
    char: string;
    index: number;
    nameIndex: 1 | 2;
    cancelledInStep?: number;
}

interface SimulationStep {
    id: string;
    title: string;
    subtitle: string;
    type: "intro" | "strike" | "count" | "flames_round" | "winner";
    activeLetterPair?: string;
    struckSlots?: string[];
    eliminatedFlames?: string[];
    activeFlamesLetter?: string;
    winningLetter?: string;
}

export function NotebookSimulator({
    name1,
    name2,
    result,
    onComplete,
    onSkip,
    autoAdvanceOnComplete = false,
}: NotebookSimulatorProps) {
    const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
    const [isPlaying, setIsPlaying] = useState<boolean>(true);
    const [speed, setSpeed] = useState<1 | 2>(1);
    const [soundOn, setSoundOn] = useState<boolean>(() =>
        typeof window !== "undefined" ? soundManager.isEnabled() : true
    );

    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Build the letter slots for Name 1 and Name 2
    const { name1Slots, name2Slots, steps } = useMemo(() => {
        const n1Clean = name1.trim();
        const n2Clean = name2.trim();

        const n1Arr = n1Clean.split("");
        const n2Arr = n2Clean.split("");

        const slots1: LetterSlot[] = n1Arr.map((char, i) => ({
            id: `n1-${i}-${char}`,
            char,
            index: i,
            nameIndex: 1,
        }));

        const slots2: LetterSlot[] = n2Arr.map((char, i) => ({
            id: `n2-${i}-${char}`,
            char,
            index: i,
            nameIndex: 2,
        }));

        const builtSteps: SimulationStep[] = [];

        // Step 0: Intro
        builtSteps.push({
            id: "intro",
            title: "1. Write Both Names on Paper",
            subtitle: "Looking for matching letters to cross off.",
            type: "intro",
            struckSlots: [],
            eliminatedFlames: [],
        });

        // Find matches and build cross-off steps
        const matchedSlots1 = new Set<string>();
        const matchedSlots2 = new Set<string>();
        const struckAccumulator: string[] = [];

        for (let i = 0; i < slots1.length; i++) {
            const s1 = slots1[i];
            const charLower = s1.char.toLowerCase();
            if (!charLower.match(/[a-z]/)) continue;

            for (let j = 0; j < slots2.length; j++) {
                const s2 = slots2[j];
                if (
                    !matchedSlots2.has(s2.id) &&
                    s2.char.toLowerCase() === charLower
                ) {
                    matchedSlots1.add(s1.id);
                    matchedSlots2.add(s2.id);
                    s1.cancelledInStep = builtSteps.length;
                    s2.cancelledInStep = builtSteps.length;

                    struckAccumulator.push(s1.id, s2.id);

                    builtSteps.push({
                        id: `strike-${charLower}-${i}-${j}`,
                        title: `2. Strike Out Common Letter '${charLower.toUpperCase()}'`,
                        subtitle: `Cancelling matching '${s1.char}' in ${n1Clean} and '${s2.char}' in ${n2Clean}.`,
                        type: "strike",
                        activeLetterPair: charLower.toUpperCase(),
                        struckSlots: [...struckAccumulator],
                        eliminatedFlames: [],
                    });
                    break;
                }
            }
        }

        // Step: Count Leftover Letters
        builtSteps.push({
            id: "count-leftovers",
            title: "3. Count Remaining Letters",
            subtitle: `Leftovers: ${result.trace.remainingName1} + ${result.trace.remainingName2} = ${result.trace.remainingCount} letters.`,
            type: "count",
            struckSlots: [...struckAccumulator],
            eliminatedFlames: [],
        });

        // Steps: FLAMES Elimination rounds
        const eliminatedFlamesAccum: string[] = [];
        result.trace.eliminationRounds.forEach((round) => {
            eliminatedFlamesAccum.push(round.eliminatedLetter);
            builtSteps.push({
                id: `flames-round-${round.round}`,
                title: `4. Elimination Round ${round.round} (Count: ${result.trace.remainingCount})`,
                subtitle: `Count ${result.trace.remainingCount} lands on '${round.eliminatedLetter}' (${round.eliminatedLabel}). Cross it off!`,
                type: "flames_round",
                struckSlots: [...struckAccumulator],
                eliminatedFlames: [...eliminatedFlamesAccum],
                activeFlamesLetter: round.eliminatedLetter,
            });
        });

        // Step: Winner Reveal
        builtSteps.push({
            id: "winner",
            title: `5. Final Result: ${result.meaning.label.toUpperCase()}!`,
            subtitle: `The last remaining letter is '${result.letter}' — ${result.meaning.short}`,
            type: "winner",
            struckSlots: [...struckAccumulator],
            eliminatedFlames: [...eliminatedFlamesAccum],
            winningLetter: result.letter,
        });

        return {
            name1Slots: slots1,
            name2Slots: slots2,
            steps: builtSteps,
        };
    }, [name1, name2, result]);

    const currentStep = steps[currentStepIndex] || steps[0];

    // Trigger sound effects on step change
    const playStepSound = useCallback(
        (step: SimulationStep) => {
            if (!soundOn) return;

            if (step.type === "strike") {
                soundManager.playPenScratch();
            } else if (step.type === "count") {
                soundManager.playPop();
            } else if (step.type === "flames_round") {
                soundManager.playPenScratch();
            } else if (step.type === "winner") {
                soundManager.playPenCircle();
            }
        },
        [soundOn]
    );

    const handleStepChange = useCallback(
        (nextIndex: number) => {
            const clamped = Math.max(0, Math.min(steps.length - 1, nextIndex));
            setCurrentStepIndex(clamped);
            playStepSound(steps[clamped]);

            if (clamped === steps.length - 1) {
                setIsPlaying(false);
                if (autoAdvanceOnComplete && onComplete) {
                    setTimeout(() => {
                        onComplete();
                    }, 1600);
                }
            }
        },
        [steps, playStepSound, autoAdvanceOnComplete, onComplete]
    );

    // Auto-play ticker
    useEffect(() => {
        if (!isPlaying) {
            if (timerRef.current) clearInterval(timerRef.current);
            return;
        }

        const intervalMs = speed === 1 ? 1100 : 600;

        timerRef.current = setInterval(() => {
            setCurrentStepIndex((prev) => {
                if (prev >= steps.length - 1) {
                    setIsPlaying(false);
                    if (autoAdvanceOnComplete && onComplete) {
                        setTimeout(() => {
                            onComplete();
                        }, 1600);
                    }
                    return prev;
                }
                const next = prev + 1;
                playStepSound(steps[next]);
                return next;
            });
        }, intervalMs);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isPlaying, speed, steps, playStepSound, autoAdvanceOnComplete, onComplete]);

    // Keyboard controls (Arrow keys for navigation, Space for play/pause)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (
                document.activeElement &&
                ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
            ) {
                return;
            }

            if (e.key === "ArrowLeft") {
                e.preventDefault();
                handleStepChange(currentStepIndex - 1);
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                handleStepChange(currentStepIndex + 1);
            } else if (e.key === " " || e.key === "Spacebar") {
                e.preventDefault();
                setIsPlaying((p) => !p);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [currentStepIndex, handleStepChange]);

    const resetSimulation = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        setCurrentStepIndex(0);
        setIsPlaying(true);
        soundManager.playPop();
    };

    const toggleSound = () => {
        const next = soundManager.toggle();
        setSoundOn(next);
        if (next) soundManager.playPop();
    };

    const isStruck = (slotId: string) => {
        return currentStep.struckSlots?.includes(slotId) || false;
    };

    const isFlamesEliminated = (letter: string) => {
        return currentStep.eliminatedFlames?.includes(letter) || false;
    };

    const FLAMES_LETTERS = [
        { key: "F", label: "Friends" },
        { key: "L", label: "Love" },
        { key: "A", label: "Affection" },
        { key: "M", label: "Marriage" },
        { key: "E", label: "Enemies" },
        {
            key: "S",
            label: result.mode === "classic" ? "Siblings" : "Soulmates",
        },
    ];

    return (
        <div className="w-full space-y-2">
            {/* Lined Notebook Sheet (Compact, 1-screen fit) */}
            <div className="relative overflow-hidden rounded-2xl border border-amber-200/90 bg-[#fffdfa] shadow-md">
                {/* Spiral Ring Binder Header */}
                <div className="flex h-7 items-center justify-between border-b border-amber-200 bg-amber-100/70 px-4">
                    <div className="flex gap-2">
                        {[...Array(10)].map((_, i) => (
                            <span
                                key={i}
                                className="h-2 w-2 rounded-full border border-amber-300 bg-slate-100 shadow-inner"
                            />
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="font-mono text-[9px] font-bold tracking-widest text-amber-800/70 uppercase">
                            90s Paper Notebook
                        </span>
                        {onSkip && (
                            <button
                                type="button"
                                onClick={onSkip}
                                className="rounded-full bg-rose-600 px-2.5 py-0.5 font-poppins text-[10px] font-bold text-white shadow-xs transition hover:bg-rose-700 active:scale-95"
                            >
                                Skip to Result ⚡
                            </button>
                        )}
                    </div>
                </div>

                {/* Notebook Page Body with Ruled Blue Lines & Red Left Margin */}
                <div
                    className="relative px-3 py-3.5 sm:px-6"
                    style={{
                        backgroundImage: `
                            linear-gradient(to bottom, transparent 23px, #e2e8f0 24px),
                            linear-gradient(to right, transparent 38px, #fca5a5 39px, transparent 41px)
                        `,
                        backgroundSize: "100% 24px, 100% 100%",
                        backgroundColor: "#fffdfa",
                    }}
                >
                    {/* Step Title Badge */}
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 border-b border-dashed border-slate-300 pb-2">
                        <div>
                            <span className="font-poppins text-[11px] font-bold uppercase tracking-wide text-rose-600">
                                {currentStep.title}
                            </span>
                            <p className="font-inter text-[11px] text-slate-600 leading-tight">
                                {currentStep.subtitle}
                            </p>
                        </div>
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                            {currentStepIndex + 1}/{steps.length}
                        </span>
                    </div>

                    {/* NAMES ON RULED LINES */}
                    <div className="space-y-2.5 pl-10 sm:pl-12">
                        {/* Name 1 Line */}
                        <div className="flex items-center gap-2">
                            <span className="w-12 shrink-0 font-poppins text-[10px] font-bold text-slate-400 uppercase">
                                Name 1:
                            </span>
                            <div className="flex flex-wrap gap-1 sm:gap-2">
                                {name1Slots.map((slot) => {
                                    const struck = isStruck(slot.id);
                                    const isLeftover =
                                        (currentStep.type === "count" ||
                                            currentStep.type === "flames_round" ||
                                            currentStep.type === "winner") &&
                                        !struck &&
                                        slot.char.trim() !== "";

                                    return (
                                        <div
                                            key={slot.id}
                                            className="relative flex h-7 w-6 items-center justify-center font-serif-display text-xl font-bold tracking-wider text-slate-900 sm:h-8 sm:w-7 sm:text-2xl"
                                        >
                                            {isLeftover && (
                                                <motion.span
                                                    layoutId={`hl-${slot.id}`}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className="absolute inset-0 rounded bg-yellow-200/80"
                                                />
                                            )}

                                            <span className="relative z-10">{slot.char}</span>

                                            {struck && (
                                                <motion.svg
                                                    initial={{ pathLength: 0 }}
                                                    animate={{ pathLength: 1 }}
                                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                                    className="absolute inset-0 h-full w-full stroke-rose-600"
                                                    viewBox="0 0 30 36"
                                                    fill="none"
                                                >
                                                    <line
                                                        x1="3"
                                                        y1="32"
                                                        x2="27"
                                                        y2="4"
                                                        strokeWidth="3"
                                                        strokeLinecap="round"
                                                    />
                                                </motion.svg>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Name 2 Line */}
                        <div className="flex items-center gap-2">
                            <span className="w-12 shrink-0 font-poppins text-[10px] font-bold text-slate-400 uppercase">
                                Name 2:
                            </span>
                            <div className="flex flex-wrap gap-1 sm:gap-2">
                                {name2Slots.map((slot) => {
                                    const struck = isStruck(slot.id);
                                    const isLeftover =
                                        (currentStep.type === "count" ||
                                            currentStep.type === "flames_round" ||
                                            currentStep.type === "winner") &&
                                        !struck &&
                                        slot.char.trim() !== "";

                                    return (
                                        <div
                                            key={slot.id}
                                            className="relative flex h-7 w-6 items-center justify-center font-serif-display text-xl font-bold tracking-wider text-slate-900 sm:h-8 sm:w-7 sm:text-2xl"
                                        >
                                            {isLeftover && (
                                                <motion.span
                                                    layoutId={`hl-${slot.id}`}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className="absolute inset-0 rounded bg-yellow-200/80"
                                                />
                                            )}

                                            <span className="relative z-10">{slot.char}</span>

                                            {struck && (
                                                <motion.svg
                                                    initial={{ pathLength: 0 }}
                                                    animate={{ pathLength: 1 }}
                                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                                    className="absolute inset-0 h-full w-full stroke-rose-600"
                                                    viewBox="0 0 30 36"
                                                    fill="none"
                                                >
                                                    <line
                                                        x1="3"
                                                        y1="32"
                                                        x2="27"
                                                        y2="4"
                                                        strokeWidth="3"
                                                        strokeLinecap="round"
                                                    />
                                                </motion.svg>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* FLAMES ELIMINATION ROW ON RULED PAPER */}
                        <div className="mt-3 border-t border-dashed border-slate-300 pt-2.5">
                            <div className="flex items-center gap-2">
                                <span className="w-12 shrink-0 font-poppins text-[10px] font-bold text-slate-400 uppercase">
                                    FLAMES:
                                </span>

                                <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                                    {FLAMES_LETTERS.map((item) => {
                                        const eliminated = isFlamesEliminated(item.key);
                                        const isWinner =
                                            currentStep.type === "winner" &&
                                            item.key === result.letter;

                                        return (
                                            <div
                                                key={item.key}
                                                className="relative flex flex-col items-center justify-center p-0.5"
                                            >
                                                <div className="relative flex h-8 w-8 items-center justify-center font-serif-display text-2xl font-extrabold sm:h-9 sm:w-9 sm:text-3xl">
                                                    <span
                                                        className={`relative z-10 transition-colors ${
                                                            eliminated
                                                                ? "text-slate-300 line-through"
                                                                : isWinner
                                                                ? "font-black text-rose-600 scale-110"
                                                                : "text-slate-900"
                                                        }`}
                                                    >
                                                        {item.key}
                                                    </span>

                                                    {eliminated && (
                                                        <motion.svg
                                                            initial={{ pathLength: 0 }}
                                                            animate={{ pathLength: 1 }}
                                                            className="absolute inset-0 h-full w-full stroke-rose-600"
                                                            viewBox="0 0 40 40"
                                                        >
                                                            <line
                                                                x1="4"
                                                                y1="36"
                                                                x2="36"
                                                                y2="4"
                                                                strokeWidth="3.5"
                                                                strokeLinecap="round"
                                                            />
                                                        </motion.svg>
                                                    )}

                                                    {isWinner && (
                                                        <motion.div
                                                            initial={{ scale: 0, rotate: -20 }}
                                                            animate={{ scale: 1, rotate: 0 }}
                                                            transition={{ type: "spring", stiffness: 260 }}
                                                            className="absolute -inset-1.5 rounded-xl border-2 border-rose-500 bg-rose-50/60 shadow-xs"
                                                        />
                                                    )}
                                                </div>

                                                <span
                                                    className={`font-poppins text-[9px] font-bold uppercase transition ${
                                                        isWinner
                                                            ? "text-rose-600"
                                                            : eliminated
                                                            ? "text-slate-300"
                                                            : "text-slate-500"
                                                    }`}
                                                >
                                                    {item.label}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Result Verdict Box */}
                    <AnimatePresence>
                        {currentStep.type === "winner" && (
                            <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="mt-3 pl-10 sm:pl-12"
                            >
                                <div className="rounded-xl border border-rose-200 bg-gradient-to-r from-rose-50 to-pink-50 p-3 shadow-2xs">
                                    <div className="flex items-center gap-1.5 font-poppins text-xs font-bold text-rose-700">
                                        <Sparkles size={14} /> Paper Verdict: {result.meaning.label.toUpperCase()} ({result.compatibilityScore}%)
                                    </div>
                                    <p className="mt-0.5 font-inter text-[11px] text-slate-600 leading-normal">
                                        {result.meaning.summary}
                                    </p>
                                    {onComplete && (
                                        <Button
                                            type="button"
                                            onClick={onComplete}
                                            className="mt-2.5 h-8 w-full rounded-lg bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 font-poppins text-[11px] font-bold text-white shadow-xs transition hover:scale-[1.01] active:scale-95"
                                        >
                                            <Sparkles size={12} className="mr-1" />
                                            View Full Result &amp; Share Story Card ➜
                                        </Button>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Compact Playback Control Bar */}
            <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white/95 p-2.5 shadow-xs">
                {/* Step Dots Scrubber */}
                <div className="flex items-center gap-1 overflow-x-auto py-0.5 px-1 scrollbar-none">
                    {steps.map((s, idx) => {
                        const isActive = idx === currentStepIndex;
                        const isPast = idx < currentStepIndex;
                        return (
                            <button
                                key={s.id}
                                type="button"
                                onClick={() => handleStepChange(idx)}
                                aria-label={`Jump to step ${idx + 1}: ${s.title}`}
                                title={`Step ${idx + 1}: ${s.title}`}
                                className={`h-2 flex-1 min-w-[12px] rounded-full transition-all ${
                                    isActive
                                        ? "bg-rose-600 ring-2 ring-rose-200 scale-y-125"
                                        : isPast
                                        ? "bg-amber-400 hover:bg-amber-500"
                                        : "bg-slate-200 hover:bg-slate-300"
                                }`}
                            />
                        );
                    })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                        <Button
                            type="button"
                            size="sm"
                            onClick={() => setIsPlaying((p) => !p)}
                            className={`h-7 rounded-lg px-2.5 font-poppins text-xs font-semibold active:scale-95 ${
                                isPlaying
                                    ? "bg-amber-500 text-white hover:bg-amber-600"
                                    : "bg-gradient-to-r from-pink-500 to-rose-600 text-white"
                            }`}
                        >
                            {isPlaying ? <Pause size={12} className="mr-1" /> : <Play size={12} className="mr-1" />}
                            {isPlaying ? "Pause" : "Play"}
                        </Button>

                        <button
                            type="button"
                            onClick={() => handleStepChange(currentStepIndex - 1)}
                            disabled={currentStepIndex === 0}
                            aria-label="Previous Step"
                            className="grid h-7 w-7 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 disabled:opacity-30 active:scale-95"
                            title="Previous Step (Left Arrow)"
                        >
                            <SkipBack size={12} />
                        </button>

                        <button
                            type="button"
                            onClick={() => handleStepChange(currentStepIndex + 1)}
                            disabled={currentStepIndex === steps.length - 1}
                            aria-label="Next Step"
                            className="grid h-7 w-7 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 disabled:opacity-30 active:scale-95"
                            title="Next Step (Right Arrow)"
                        >
                            <SkipForward size={12} />
                        </button>

                        <button
                            type="button"
                            onClick={resetSimulation}
                            aria-label="Replay from Beginning"
                            className="grid h-7 w-7 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 active:scale-95"
                            title="Replay from Beginning"
                        >
                            <RotateCcw size={12} />
                        </button>
                    </div>

                    <div className="flex items-center gap-1.5 font-inter text-[11px]">
                        <span className="hidden sm:inline font-mono text-[10px] text-slate-400">
                            (← / → to step)
                        </span>

                        <button
                            type="button"
                            onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
                            aria-label={`Switch playback speed, current speed ${speed}x`}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 font-mono font-bold text-slate-700 transition hover:bg-slate-100 active:scale-95"
                        >
                            {speed}x
                        </button>

                        <button
                            type="button"
                            onClick={toggleSound}
                            aria-label={soundOn ? "Mute Pen Sounds" : "Unmute Pen Sounds"}
                            className="grid h-7 w-7 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 active:scale-95"
                            title={soundOn ? "Mute Pen Sounds" : "Unmute Pen Sounds"}
                        >
                            {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
