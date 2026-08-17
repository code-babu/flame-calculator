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
}

interface LetterSlot {
    id: string;
    char: string;
    index: number;
    nameIndex: 1 | 2;
    cancelledInStep?: number; // step index when it gets struck through
}

interface SimulationStep {
    id: string;
    title: string;
    subtitle: string;
    type: "intro" | "strike" | "count" | "flames_round" | "winner";
    activeLetterPair?: string;
    struckSlots?: string[]; // IDs of slots struck in or before this step
    eliminatedFlames?: string[]; // Letters of FLAMES eliminated in or before this step
    activeFlamesLetter?: string; // Currently counting pointer
    winningLetter?: string;
}

export function NotebookSimulator({
    name1,
    name2,
    result,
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
            subtitle: "Looking for identical letters in both names to strike out.",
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
                        subtitle: `Cancelling matching pair '${s1.char}' in ${n1Clean} and '${s2.char}' in ${n2Clean}.`,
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
            title: "3. Count Remaining Non-Cancelled Letters",
            subtitle: `Leftovers: ${result.trace.remainingName1} (${name1}) + ${result.trace.remainingName2} (${name2}) = ${result.trace.remainingCount} letters.`,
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
                subtitle: `Counting ${result.trace.remainingCount} times lands on '${round.eliminatedLetter}' (${round.eliminatedLabel}). Cross it off!`,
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
            }
        },
        [steps, playStepSound]
    );

    // Auto-play ticker
    useEffect(() => {
        if (!isPlaying) {
            if (timerRef.current) clearInterval(timerRef.current);
            return;
        }

        const intervalMs = speed === 1 ? 1200 : 650;

        timerRef.current = setInterval(() => {
            setCurrentStepIndex((prev) => {
                if (prev >= steps.length - 1) {
                    setIsPlaying(false);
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
    }, [isPlaying, speed, steps, playStepSound]);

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
        <div className="w-full space-y-4">
            {/* Lined Notebook Sheet */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-amber-200/80 bg-[#fffdfa] shadow-[0_20px_50px_-20px_rgba(217,119,6,0.25)]">
                {/* Spiral Ring Binder Header */}
                <div className="flex h-7 items-center justify-between border-b border-amber-200 bg-amber-100/60 px-6">
                    <div className="flex gap-4">
                        {[...Array(12)].map((_, i) => (
                            <span
                                key={i}
                                className="h-3 w-3 rounded-full border border-amber-300 bg-slate-100/80 shadow-inner"
                            />
                        ))}
                    </div>
                    <span className="font-mono text-[10px] font-bold tracking-widest text-amber-800/60 uppercase">
                        Notebook Simulation • 90s Edition
                    </span>
                </div>

                {/* Notebook Page Body with Ruled Blue Lines & Red Left Margin */}
                <div
                    className="relative px-6 py-8 sm:px-10"
                    style={{
                        backgroundImage: `
                            linear-gradient(to bottom, transparent 27px, #e2e8f0 28px),
                            linear-gradient(to right, transparent 52px, #fca5a5 53px, transparent 55px)
                        `,
                        backgroundSize: "100% 28px, 100% 100%",
                        backgroundColor: "#fffdfa",
                    }}
                >
                    {/* Step Title Badge */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-slate-300 pb-3">
                        <div>
                            <span className="font-poppins text-xs font-bold uppercase tracking-wider text-rose-600">
                                {currentStep.title}
                            </span>
                            <p className="mt-0.5 font-inter text-xs text-slate-600">
                                {currentStep.subtitle}
                            </p>
                        </div>
                        <span className="rounded-full bg-amber-100 px-3 py-1 font-mono text-xs font-bold text-amber-900">
                            Step {currentStepIndex + 1} / {steps.length}
                        </span>
                    </div>

                    {/* NAMES ON RULED LINES */}
                    <div className="space-y-6 pl-14 sm:pl-16">
                        {/* Name 1 Line */}
                        <div className="flex items-center gap-3">
                            <span className="w-16 shrink-0 font-poppins text-xs font-bold text-slate-400 uppercase">
                                Name 1:
                            </span>
                            <div className="flex flex-wrap gap-2 sm:gap-3">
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
                                            className="relative flex h-10 w-8 items-center justify-center font-serif-display text-2xl font-bold tracking-wider text-slate-900 sm:h-12 sm:w-10 sm:text-3xl"
                                        >
                                            {/* Highlighter glow for leftovers */}
                                            {isLeftover && (
                                                <motion.span
                                                    layoutId={`hl-${slot.id}`}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className="absolute inset-0 rounded-lg bg-yellow-200/70"
                                                />
                                            )}

                                            <span className="relative z-10">{slot.char}</span>

                                            {/* Red Ballpoint Pen Strike-Through Line */}
                                            {struck && (
                                                <motion.svg
                                                    initial={{ pathLength: 0 }}
                                                    animate={{ pathLength: 1 }}
                                                    transition={{ duration: 0.25, ease: "easeOut" }}
                                                    className="absolute inset-0 h-full w-full stroke-rose-600"
                                                    viewBox="0 0 40 48"
                                                    fill="none"
                                                >
                                                    <line
                                                        x1="4"
                                                        y1="40"
                                                        x2="36"
                                                        y2="8"
                                                        strokeWidth="3.5"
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
                        <div className="flex items-center gap-3">
                            <span className="w-16 shrink-0 font-poppins text-xs font-bold text-slate-400 uppercase">
                                Name 2:
                            </span>
                            <div className="flex flex-wrap gap-2 sm:gap-3">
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
                                            className="relative flex h-10 w-8 items-center justify-center font-serif-display text-2xl font-bold tracking-wider text-slate-900 sm:h-12 sm:w-10 sm:text-3xl"
                                        >
                                            {isLeftover && (
                                                <motion.span
                                                    layoutId={`hl-${slot.id}`}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className="absolute inset-0 rounded-lg bg-yellow-200/70"
                                                />
                                            )}

                                            <span className="relative z-10">{slot.char}</span>

                                            {struck && (
                                                <motion.svg
                                                    initial={{ pathLength: 0 }}
                                                    animate={{ pathLength: 1 }}
                                                    transition={{ duration: 0.25, ease: "easeOut" }}
                                                    className="absolute inset-0 h-full w-full stroke-rose-600"
                                                    viewBox="0 0 40 48"
                                                    fill="none"
                                                >
                                                    <line
                                                        x1="4"
                                                        y1="40"
                                                        x2="36"
                                                        y2="8"
                                                        strokeWidth="3.5"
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
                        <div className="mt-8 border-t border-dashed border-slate-300 pt-5">
                            <div className="flex items-center gap-2">
                                <span className="w-16 shrink-0 font-poppins text-xs font-bold text-slate-400 uppercase">
                                    FLAMES:
                                </span>

                                <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                                    {FLAMES_LETTERS.map((item) => {
                                        const eliminated = isFlamesEliminated(item.key);
                                        const isWinner =
                                            currentStep.type === "winner" &&
                                            item.key === result.letter;

                                        return (
                                            <div
                                                key={item.key}
                                                className="relative flex flex-col items-center justify-center p-1"
                                            >
                                                <div className="relative flex h-12 w-12 items-center justify-center font-serif-display text-3xl font-extrabold sm:h-14 sm:w-14 sm:text-4xl">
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

                                                    {/* Struck through line on eliminated letter */}
                                                    {eliminated && (
                                                        <motion.svg
                                                            initial={{ pathLength: 0 }}
                                                            animate={{ pathLength: 1 }}
                                                            className="absolute inset-0 h-full w-full stroke-rose-600"
                                                            viewBox="0 0 50 50"
                                                        >
                                                            <line
                                                                x1="5"
                                                                y1="45"
                                                                x2="45"
                                                                y2="5"
                                                                strokeWidth="4"
                                                                strokeLinecap="round"
                                                            />
                                                        </motion.svg>
                                                    )}

                                                    {/* Animated Heart Circle around the Winner */}
                                                    {isWinner && (
                                                        <motion.div
                                                            initial={{ scale: 0, rotate: -20 }}
                                                            animate={{ scale: 1, rotate: 0 }}
                                                            transition={{ type: "spring", stiffness: 260 }}
                                                            className="absolute -inset-2.5 rounded-2xl border-3 border-rose-500 bg-rose-50/60 shadow-md"
                                                        />
                                                    )}
                                                </div>

                                                <span
                                                    className={`mt-1 font-poppins text-[10px] font-bold uppercase transition ${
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

                    {/* Result Banner when reached the end */}
                    <AnimatePresence>
                        {currentStep.type === "winner" && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="mt-6 pl-14 sm:pl-16"
                            >
                                <div className="rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-pink-50 p-4 shadow-xs">
                                    <div className="flex items-center gap-2 font-poppins text-sm font-bold text-rose-700">
                                        <Sparkles size={16} /> Paper Verdict: {result.meaning.label.toUpperCase()} ({result.compatibilityScore}% Compatibility)
                                    </div>
                                    <p className="mt-1 font-inter text-xs text-slate-600">
                                        {result.meaning.summary}
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Playback Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm backdrop-blur-md">
                <div className="flex items-center gap-1.5">
                    {/* Play / Pause */}
                    <Button
                        type="button"
                        size="sm"
                        onClick={() => setIsPlaying((p) => !p)}
                        className={`h-9 rounded-xl font-poppins font-semibold ${
                            isPlaying
                                ? "bg-amber-500 text-white hover:bg-amber-600"
                                : "bg-gradient-to-r from-pink-500 to-rose-600 text-white"
                        }`}
                    >
                        {isPlaying ? <Pause size={14} className="mr-1" /> : <Play size={14} className="mr-1" />}
                        {isPlaying ? "Pause" : "Play Math"}
                    </Button>

                    {/* Step Back */}
                    <button
                        type="button"
                        onClick={() => handleStepChange(currentStepIndex - 1)}
                        disabled={currentStepIndex === 0}
                        className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
                        title="Previous Step"
                    >
                        <SkipBack size={15} />
                    </button>

                    {/* Step Forward */}
                    <button
                        type="button"
                        onClick={() => handleStepChange(currentStepIndex + 1)}
                        disabled={currentStepIndex === steps.length - 1}
                        className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
                        title="Next Step"
                    >
                        <SkipForward size={15} />
                    </button>

                    {/* Reset */}
                    <button
                        type="button"
                        onClick={resetSimulation}
                        className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100"
                        title="Replay from Beginning"
                    >
                        <RotateCcw size={15} />
                    </button>
                </div>

                {/* Right controls: Speed & Audio */}
                <div className="flex items-center gap-2 font-inter text-xs">
                    {/* Speed Toggle */}
                    <button
                        type="button"
                        onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono font-bold text-slate-700 transition hover:bg-slate-100"
                    >
                        Speed: {speed}x
                    </button>

                    {/* Sound Toggle */}
                    <button
                        type="button"
                        onClick={toggleSound}
                        className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100"
                        title={soundOn ? "Mute Pen Sounds" : "Unmute Pen Sounds"}
                    >
                        {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                    </button>
                </div>
            </div>
        </div>
    );
}
