"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import {
    Heart,
    Users,
    HeartHandshake,
    Gem,
    Swords,
    Sparkles,
    Copy,
    RotateCcw,
    Loader2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { calculateFlames } from "@/lib/flames";

const ICONS = {
    Users,
    Heart,
    HeartHandshake,
    Gem,
    Swords,
    Sparkles,
} as const;

const MAX = 30;

const STEPS = [
    "Removing common letters…",
    "Counting the letters…",
    "Finding your result…",
] as const;

type Phase = "idle" | "calculating" | "result";

type Meaning = {
    label: string;
    short: string;
    color: string;
    icon: keyof typeof ICONS;
};

type FlamesResult = {
    meaning: Meaning;
};

const fireConfetti = (): void => {
    const colors = ["#ff2e93", "#b14dff", "#ff5c72", "#ffb0d3"];

    confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors,
    });

    setTimeout(() => {
        confetti({
            particleCount: 60,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors,
        });
    }, 200);

    setTimeout(() => {
        confetti({
            particleCount: 60,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors,
        });
    }, 350);
};

export const Calculator = (): React.ReactElement => {
    const [name1, setName1] = useState<string>("");
    const [name2, setName2] = useState<string>("");
    const [phase, setPhase] = useState<Phase>("idle");
    const [step, setStep] = useState<number>(0);
    const [result, setResult] = useState<FlamesResult | null>(null);

    const shareText = result
        ? `${name1} ❤️ ${name2} → ${result.meaning.label}! Find yours with the FLAMES Calculator.`
        : "";

    const handleCalculate = (): void => {
        if (!name1.trim() || !name2.trim()) {
            toast.error("Please enter both names to calculate.");
            return;
        }

        setPhase("calculating");
        setStep(0);

        const res = calculateFlames(name1, name2) as FlamesResult;

        let s = 0;

        const timer = setInterval(() => {
            s += 1;

            if (s < STEPS.length) {
                setStep(s);
            } else {
                clearInterval(timer);
                setResult(res);
                setPhase("result");
                fireConfetti();
            }
        }, 750);
    };

    const reset = (): void => {
        setPhase("idle");
        setResult(null);
        setName1("");
        setName2("");
    };

    const again = (): void => setPhase("idle");

    const copyResult = async (): Promise<void> => {
        await navigator.clipboard.writeText(shareText);
        toast.success("Result copied to clipboard!");
    };

    const shareTo = (net: "whatsapp" | "facebook" | "x"): void => {
        const url = encodeURIComponent("https://flames-calculator.app/");
        const text = encodeURIComponent(shareText);

        const links = {
            whatsapp: `https://wa.me/?text=${text}%20${url}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`,
            x: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
        };

        window.open(links[net], "_blank", "noopener,noreferrer");
    };

    const ResultIcon = result ? ICONS[result.meaning.icon] : Heart;

    return (
        <div
            id="calculator"
            data-testid="calculator-card"
            className="glass w-full rounded-[2rem] p-6 sm:p-9"
        >
            <AnimatePresence mode="wait">
                {phase === "idle" && (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <p className="mb-6 text-center font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                            FLAMES Calculator by Name
                        </p>

                        <div className="space-y-5">
                            <Field
                                label="Your Name"
                                value={name1}
                                onChange={setName1}
                                testid="input-name1"
                            />

                            <div className="flex justify-center">
                                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-pink-500 to-purple-500 text-white shadow-md">
                                    <Heart size={18} fill="white" />
                                </span>
                            </div>

                            <Field
                                label="Partner Name"
                                value={name2}
                                onChange={setName2}
                                testid="input-name2"
                            />
                        </div>

                        <Button
                            data-testid="calculate-btn"
                            onClick={handleCalculate}
                            className="mt-7 h-14 w-full rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 font-poppins text-lg font-semibold text-white shadow-[0_12px_30px_-8px_rgba(255,46,147,0.55)] transition-transform hover:scale-[1.02]"
                        >
                            <Heart className="mr-2" size={20} fill="white" />
                            Calculate FLAMES
                        </Button>

                        {(name1 || name2) && (
                            <button
                                data-testid="clear-btn"
                                onClick={reset}
                                className="mx-auto mt-3 block font-inter text-sm text-slate-400 underline-offset-4 hover:text-pink-500 hover:underline"
                            >
                                Clear
                            </button>
                        )}
                    </motion.div>
                )}

                {phase === "calculating" && (
                    <motion.div
                        key="calc"
                        data-testid="calculating-state"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex min-h-[320px] flex-col items-center justify-center gap-6 py-8"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.15, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        >
                            <Heart size={56} className="text-pink-500" fill="#ff2e93" />
                        </motion.div>

                        <Loader2 className="animate-spin text-purple-500" />

                        <AnimatePresence mode="wait">
                            <motion.p
                                key={step}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                className="font-poppins text-lg font-medium text-slate-700"
                            >
                                {STEPS[step]}
                            </motion.p>
                        </AnimatePresence>
                    </motion.div>
                )}

                {phase === "result" && result && (
                    <motion.div
                        key="result"
                        data-testid="result-card"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 180, damping: 14 }}
                        className="flex flex-col items-center py-4 text-center"
                    >
                        <motion.div
                            initial={{ scale: 0, rotate: -30 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{
                                delay: 0.15,
                                type: "spring",
                                stiffness: 200,
                            }}
                            className="grid h-24 w-24 place-items-center rounded-3xl shadow-lg"
                            style={{
                                backgroundColor: `${result.meaning.color}18`,
                                color: result.meaning.color,
                            }}
                        >
                            <ResultIcon size={48} />
                        </motion.div>

                        <p className="mt-5 font-inter text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                            Your result is
                        </p>

                        <h3
                            className="font-serif-display text-6xl font-semibold italic"
                            style={{ color: result.meaning.color }}
                        >
                            {result.meaning.label}
                        </h3>

                        <p className="mt-3 max-w-md font-inter text-base leading-relaxed text-slate-600">
                            <span className="font-semibold text-slate-800">{name1}</span> and{" "}
                            <span className="font-semibold text-slate-800">{name2}</span> —{" "}
                            {result.meaning.short}
                        </p>

                        <div className="mt-7 flex w-full flex-col gap-3">
                            <div className="grid grid-cols-3 gap-3">
                                <ShareBtn
                                    testid="share-whatsapp"
                                    label="WhatsApp"
                                    onClick={() => shareTo("whatsapp")}
                                    tint="#22c35e"
                                />

                                <ShareBtn
                                    testid="share-facebook"
                                    label="Facebook"
                                    onClick={() => shareTo("facebook")}
                                    tint="#1877f2"
                                />

                                <ShareBtn
                                    testid="share-x"
                                    label="X"
                                    onClick={() => shareTo("x")}
                                    tint="#0f0f0f"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <Button
                                    data-testid="copy-result-btn"
                                    onClick={copyResult}
                                    variant="outline"
                                    className="h-12 rounded-xl border-pink-200 font-poppins font-medium text-pink-600 hover:bg-pink-50"
                                >
                                    <Copy size={16} className="mr-2" />
                                    Copy
                                </Button>

                                <Button
                                    data-testid="calculate-again-btn"
                                    onClick={again}
                                    className="h-12 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 font-poppins font-medium text-white"
                                >
                                    <RotateCcw size={16} className="mr-2" />
                                    Again
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

interface FieldProps {
    label: string;
    value: string;
    onChange: React.Dispatch<React.SetStateAction<string>>;
    testid: string;
}

const Field = ({
    label,
    value,
    onChange,
    testid,
}: FieldProps): React.ReactElement => (
    <div>
        <div className="mb-2 flex items-center justify-between">
            <label className="font-inter text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                {label}
            </label>

            <span
                data-testid={`${testid}-counter`}
                className="font-inter text-xs text-slate-400"
            >
                {value.length}/{MAX}
            </span>
        </div>

        <Input
            data-testid={testid}
            value={value}
            maxLength={MAX}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onChange(e.target.value)
            }
            placeholder="Enter a name"
            className="h-13 rounded-xl border-slate-200 bg-white/80 px-4 py-3 font-inter text-base text-slate-800 focus-visible:border-pink-400 focus-visible:ring-2 focus-visible:ring-pink-300"
        />
    </div>
);

interface ShareBtnProps {
    label: string;
    onClick: () => void;
    testid: string;
    tint: string;
}

const ShareBtn = ({
    label,
    onClick,
    testid,
    tint,
}: ShareBtnProps): React.ReactElement => (
    <button
        data-testid={testid}
        onClick={onClick}
        className="flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white/70 font-inter text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
        style={{ borderColor: `${tint}30` }}
    >
        {label}
    </button>
);