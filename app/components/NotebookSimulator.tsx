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

const EASE = [0.22, 1, 0.36, 1] as const;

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

    const { name1Slots, name2Slots, steps } = useMemo(() => {
        const n1Clean = name1.trim();
        const n2Clean = name2.trim();

        const slots1: LetterSlot[] = n1Clean.split("").map((char, i) => ({
            id: `n1-${i}-${char}`,
            char,
            index: i,
            nameIndex: 1,
        }));

        const slots2: LetterSlot[] = n2Clean.split("").map((char, i) => ({
            id: `n2-${i}-${char}`,
            char,
            index: i,
            nameIndex: 2,
        }));

        const builtSteps: SimulationStep[] = [
            {
                id: "intro",
                title: "1. Write both names on paper",
                subtitle: "Scanning for matching letters to cross off",
                type: "intro",
                struckSlots: [],
                eliminatedFlames: [],
            },
        ];

        const matchedSlots2 = new Set<string>();
        const struckAccumulator: string[] = [];

        for (let i = 0; i < slots1.length; i++) {
            const s1 = slots1[i];
            const charLower = s1.char.toLowerCase();
            if (!charLower.match(/[a-z]/)) continue;

            for (let j = 0; j < slots2.length; j++) {
                const s2 = slots2[j];
                if (!matchedSlots2.has(s2.id) && s2.char.toLowerCase() === charLower) {
                    matchedSlots2.add(s2.id);
                    s1.cancelledInStep = builtSteps.length;
                    s2.cancelledInStep = builtSteps.length;
                    struckAccumulator.push(s1.id, s2.id);

                    builtSteps.push({
                        id: `strike-${charLower}-${i}-${j}`,
                        title: `2. Strike common letter '${charLower.toUpperCase()}'`,
                        subtitle: `Cancelling '${s1.char}' in ${n1Clean} and '${s2.char}' in ${n2Clean}`,
                        type: "strike",
                        activeLetterPair: charLower.toUpperCase(),
                        struckSlots: [...struckAccumulator],
                        eliminatedFlames: [],
                    });
                    break;
                }
            }
        }

        builtSteps.push({
            id: "count-leftovers",
            title: "3. Count remaining letters",
            subtitle: `Leftovers: ${result.trace.remainingName1} + ${result.trace.remainingName2} = ${result.trace.remainingCount} letters`,
            type: "count",
            struckSlots: [...struckAccumulator],
            eliminatedFlames: [],
        });

        const eliminatedFlamesAccum: string[] = [];
        result.trace.eliminationRounds.forEach((round) => {
            eliminatedFlamesAccum.push(round.eliminatedLetter);
            builtSteps.push({
                id: `flames-round-${round.round}`,
                title: `4. Elimination round ${round.round} (count: ${result.trace.remainingCount})`,
                subtitle: `Count ${result.trace.remainingCount} lands on '${round.eliminatedLetter}' (${round.eliminatedLabel})`,
                type: "flames_round",
                struckSlots: [...struckAccumulator],
                eliminatedFlames: [...eliminatedFlamesAccum],
                activeFlamesLetter: round.eliminatedLetter,
            });
        });

        builtSteps.push({
            id: "winner",
            title: `5. Final result: ${result.meaning.label}`,
            subtitle: `Last letter standing is '${result.letter}' — ${result.meaning.short}`,
            type: "winner",
            struckSlots: [...struckAccumulator],
            eliminatedFlames: [...eliminatedFlamesAccum],
            winningLetter: result.letter,
        });

        return { name1Slots: slots1, name2Slots: slots2, steps: builtSteps };
    }, [name1, name2, result]);

    const currentStep = steps[currentStepIndex] || steps[0];

    const playStepSound = useCallback(
        (step: SimulationStep) => {
            if (!soundOn) return;
            if (step.type === "strike" || step.type === "flames_round") {
                soundManager.playPenScratch();
            } else if (step.type === "count") {
                soundManager.playPop();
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

    const isStruck = (slotId: string) => currentStep.struckSlots?.includes(slotId) || false;
    const isFlamesEliminated = (letter: string) => currentStep.eliminatedFlames?.includes(letter) || false;

    const FLAMES_LETTERS = [
        { key: "F", label: "Friends" },
        { key: "L", label: "Love" },
        { key: "A", label: "Affection" },
        { key: "M", label: "Marriage" },
        { key: "E", label: "Enemies" },
        { key: "S", label: result.mode === "classic" ? "Siblings" : "Soulmates" },
    ];

    return (
        <div className="w-full space-y-3">
            {/* Ruled Composition Notebook Sheet */}
            <div className="relative overflow-hidden rounded-xl border border-[#fecdd3] bg-[#fffdf9] shadow-xs">
                {/* Notebook Header Strip */}
                <div className="flex h-8 items-center justify-between border-b border-[#fecdd3] bg-[#fff1f2] px-4">
                    <div className="flex gap-2">
                        {[...Array(8)].map((_, i) => (
                            <span
                                key={i}
                                className="h-2 w-2 rounded-full border border-[#fda4af] bg-white"
                            />
                        ))}
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-[#881337]">
                            90s Notebook
                        </span>
                        {onSkip && (
                            <button
                                type="button"
                                onClick={onSkip}
                                className="cursor-pointer rounded-md bg-[#be185d] px-2.5 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-[#9f1239]"
                            >
                                Skip to result
                            </button>
                        )}
                    </div>
                </div>

                {/* Ruled Lines & Crimson Margin */}
                <div
                    className="relative px-4 py-4 sm:px-6"
                    style={{
                        backgroundImage: `
                            linear-gradient(to bottom, transparent 23px, rgba(190, 24, 93, 0.08) 24px),
                            linear-gradient(to right, transparent 38px, rgba(190, 24, 93, 0.4) 39px, transparent 40px)
                        `,
                        backgroundSize: "100% 24px, 100% 100%",
                        backgroundColor: "#fffdf9",
                    }}
                >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#fda4af] pb-2 pl-8 sm:pl-10">
                        <div>
                            <span className="text-xs font-medium text-[#be185d]">
                                {currentStep.title}
                            </span>
                            <p className="text-xs leading-tight text-[#6d283d]">
                                {currentStep.subtitle}
                            </p>
                        </div>
                        <span className="rounded-md bg-[#ffe4e6] px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#881337]">
                            {currentStepIndex + 1}/{steps.length}
                        </span>
                    </div>

                    {/* Names on Ruled Lines */}
                    <div className="space-y-3 pl-8 sm:pl-10">
                        {[
                            { label: "Name 1", slots: name1Slots },
                            { label: "Name 2", slots: name2Slots },
                        ].map((row) => (
                            <div key={row.label} className="flex items-center gap-2">
                                <span className="w-12 shrink-0 font-mono text-[11px] text-[#883d52]">
                                    {row.label}
                                </span>
                                <div className="flex flex-wrap gap-1 sm:gap-2">
                                    {row.slots.map((slot) => {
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
                                                className="relative flex h-8 w-7 items-center justify-center font-serif-display text-xl font-medium text-[#260917] sm:text-2xl"
                                            >
                                                {isLeftover && (
                                                    <motion.span
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        transition={{ duration: 0.16, ease: EASE }}
                                                        className="absolute inset-0 rounded bg-[#fde68a]/80"
                                                    />
                                                )}

                                                <span className="relative z-10">{slot.char}</span>

                                                {struck && (
                                                    <motion.svg
                                                        initial={{ pathLength: 0 }}
                                                        animate={{ pathLength: 1 }}
                                                        transition={{ duration: 0.18, ease: EASE }}
                                                        className="absolute inset-0 h-full w-full stroke-[#be185d]"
                                                        viewBox="0 0 30 36"
                                                        fill="none"
                                                    >
                                                        <line
                                                            x1="3"
                                                            y1="32"
                                                            x2="27"
                                                            y2="4"
                                                            strokeWidth="2.5"
                                                            strokeLinecap="round"
                                                        />
                                                    </motion.svg>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}

                        {/* FLAMES Elimination Row */}
                        <div className="mt-3 border-t border-dashed border-[#fda4af] pt-3">
                            <div className="flex items-center gap-2">
                                <span className="w-12 shrink-0 font-mono text-[11px] text-[#883d52]">
                                    FLAMES
                                </span>

                                <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                                    {FLAMES_LETTERS.map((item) => {
                                        const eliminated = isFlamesEliminated(item.key);
                                        const isWinner =
                                            currentStep.type === "winner" && item.key === result.letter;

                                        return (
                                            <div
                                                key={item.key}
                                                className="relative flex flex-col items-center justify-center p-0.5"
                                            >
                                                <div className="relative flex h-8 w-8 items-center justify-center font-serif-display text-2xl font-medium sm:h-9 sm:w-9 sm:text-3xl">
                                                    <span
                                                        className={`relative z-10 transition-colors duration-150 ${
                                                            eliminated
                                                                ? "text-[#883d52]/40"
                                                                : isWinner
                                                                ? "text-[#be185d]"
                                                                : "text-[#260917]"
                                                        }`}
                                                    >
                                                        {item.key}
                                                    </span>

                                                    {eliminated && (
                                                        <motion.svg
                                                            initial={{ pathLength: 0 }}
                                                            animate={{ pathLength: 1 }}
                                                            transition={{ duration: 0.18, ease: EASE }}
                                                            className="absolute inset-0 h-full w-full stroke-[#be185d]"
                                                            viewBox="0 0 40 40"
                                                        >
                                                            <line
                                                                x1="4"
                                                                y1="36"
                                                                x2="36"
                                                                y2="4"
                                                                strokeWidth="3"
                                                                strokeLinecap="round"
                                                            />
                                                        </motion.svg>
                                                    )}

                                                    {isWinner && (
                                                        <motion.div
                                                            initial={{ opacity: 0, scale: 0.92 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            transition={{ duration: 0.2, ease: EASE }}
                                                            className="absolute -inset-1 rounded-lg border-2 border-[#be185d] bg-[#be185d]/[0.08]"
                                                        />
                                                    )}
                                                </div>

                                                <span
                                                    className={`text-[10px] font-medium transition-colors ${
                                                        isWinner
                                                            ? "text-[#be185d]"
                                                            : eliminated
                                                            ? "text-[#883d52]/45"
                                                            : "text-[#6d283d]"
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
                                transition={{ duration: 0.2, ease: EASE }}
                                className="mt-3 pl-8 sm:pl-10"
                            >
                                <div className="rounded-lg border border-[#fda4af] bg-[#fff1f2] p-3">
                                    <div className="text-xs font-medium tabular-nums text-[#be185d]">
                                        Paper verdict: {result.meaning.label} ({result.compatibilityScore}%)
                                    </div>
                                    <p className="mt-0.5 text-xs leading-normal text-[#6d283d]">
                                        {result.meaning.summary}
                                    </p>
                                    {onComplete && (
                                        <Button
                                            type="button"
                                            onClick={onComplete}
                                            className="mt-2.5 h-8 w-full cursor-pointer rounded-md bg-[#be185d] text-xs font-medium text-white shadow-none hover:bg-[#9f1239]"
                                        >
                                            View full result &amp; share card
                                        </Button>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Playback Control Bar */}
            <div className="flex flex-col gap-2 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-2.5">
                <div className="flex items-center gap-1 overflow-x-auto px-1 py-0.5">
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
                                className={`h-1.5 min-w-[12px] flex-1 cursor-pointer rounded-full transition-colors duration-150 ${
                                    isActive
                                        ? "bg-[#be185d]"
                                        : isPast
                                        ? "bg-[#fda4af] hover:bg-[#fb7185]"
                                        : "bg-[#ffe4e6] hover:bg-[#fecdd3]"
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
                            className="h-7 cursor-pointer rounded-md bg-[#260917] px-2.5 text-xs font-medium text-white shadow-none hover:bg-[#3e1127]"
                        >
                            {isPlaying ? <Pause size={12} strokeWidth={1.5} className="mr-1" /> : <Play size={12} strokeWidth={1.5} className="mr-1" />}
                            {isPlaying ? "Pause" : "Play"}
                        </Button>

                        <button
                            type="button"
                            onClick={() => handleStepChange(currentStepIndex - 1)}
                            disabled={currentStepIndex === 0}
                            aria-label="Previous Step"
                            className="grid h-7 w-7 cursor-pointer place-items-center rounded-md border border-[#fecdd3] bg-white text-[#260917] transition-colors hover:bg-[#ffe4e6] disabled:opacity-35"
                            title="Previous Step (Left Arrow)"
                        >
                            <SkipBack size={12} strokeWidth={1.5} />
                        </button>

                        <button
                            type="button"
                            onClick={() => handleStepChange(currentStepIndex + 1)}
                            disabled={currentStepIndex === steps.length - 1}
                            aria-label="Next Step"
                            className="grid h-7 w-7 cursor-pointer place-items-center rounded-md border border-[#fecdd3] bg-white text-[#260917] transition-colors hover:bg-[#ffe4e6] disabled:opacity-35"
                            title="Next Step (Right Arrow)"
                        >
                            <SkipForward size={12} strokeWidth={1.5} />
                        </button>

                        <button
                            type="button"
                            onClick={resetSimulation}
                            aria-label="Replay from Beginning"
                            className="grid h-7 w-7 cursor-pointer place-items-center rounded-md border border-[#fecdd3] bg-white text-[#260917] transition-colors hover:bg-[#ffe4e6]"
                            title="Replay from Beginning"
                        >
                            <RotateCcw size={12} strokeWidth={1.5} />
                        </button>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs">
                        <span className="hidden font-mono text-[11px] text-[#883d52] sm:inline">
                            ← / → to step
                        </span>

                        <button
                            type="button"
                            onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
                            aria-label={`Switch playback speed, current speed ${speed}x`}
                            className="cursor-pointer rounded-md border border-[#fecdd3] bg-white px-2 py-1 font-mono text-[11px] tabular-nums text-[#260917] transition-colors hover:bg-[#ffe4e6]"
                        >
                            {speed}x
                        </button>

                        <button
                            type="button"
                            onClick={toggleSound}
                            aria-label={soundOn ? "Mute Pen Sounds" : "Unmute Pen Sounds"}
                            className="grid h-7 w-7 cursor-pointer place-items-center rounded-md border border-[#fecdd3] bg-white text-[#260917] transition-colors hover:bg-[#ffe4e6]"
                            title={soundOn ? "Mute Pen Sounds" : "Unmute Pen Sounds"}
                        >
                            {soundOn ? <Volume2 size={13} strokeWidth={1.5} /> : <VolumeX size={13} strokeWidth={1.5} />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
