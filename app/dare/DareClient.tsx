"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Flame,
    Share2,
    Copy,
    Check,
    Sparkles,
    ArrowRight,
    Lock,
    RotateCcw,
    Heart,
    MessageCircle,
    User,
    CheckCircle2,
} from "lucide-react";
import { calculateFlames, FlamesResult } from "@/lib/flames";
import { soundManager } from "@/lib/audio";
import { toast } from "sonner";

interface DareClientProps {
    initialTo?: string;
}

export function DareClient({ initialTo = "" }: DareClientProps) {
    const [targetName] = useState<string>(initialTo);
    const [mode, setMode] = useState<"answer" | "create">(initialTo ? "answer" : "create");

    // "Answer Dare" states
    const [responderName, setResponderName] = useState<string>("");
    const [result, setResult] = useState<FlamesResult | null>(null);
    const [isCalculating, setIsCalculating] = useState<boolean>(false);

    // "Create Dare" states
    const [creatorName, setCreatorName] = useState<string>("");
    const [generatedLink, setGeneratedLink] = useState<string>("");
    const [copied, setCopied] = useState<boolean>(false);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = responderName.trim();
        if (!trimmed || !targetName) return;

        setIsCalculating(true);
        if (soundManager.isEnabled()) soundManager.playPop();

        setTimeout(() => {
            const res = calculateFlames(trimmed, targetName, "modern");
            setResult(res);
            setIsCalculating(false);

            if (soundManager.isEnabled()) {
                if (res.meaning.key === "L" || res.meaning.key === "S" || res.meaning.key === "M") {
                    soundManager.playCelebration();
                } else {
                    soundManager.playRomanticChime();
                }
            }

            void import("canvas-confetti").then(({ default: confetti }) => {
                confetti({
                    particleCount: 75,
                    spread: 65,
                    origin: { y: 0.6 },
                    colors: ["#be185d", "#fb7185", "#fbbf24", "#fda4af"],
                });
            });
        }, 450);
    };

    const handleGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = creatorName.trim();
        if (!trimmed) return;

        const baseUrl =
            typeof window !== "undefined" ? window.location.origin : "https://www.flamecalculator.in";
        const link = `${baseUrl}/dare?to=${encodeURIComponent(trimmed)}`;
        setGeneratedLink(link);
        if (soundManager.isEnabled()) soundManager.playPop();
        toast.success("Dare link ready to share.");
    };

    const handleCopy = async (textToCopy: string) => {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            toast.success("Link copied to clipboard.");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Could not copy link.");
        }
    };

    const whatsappStatusMessage = generatedLink
        ? `FLAMES Challenge! What letter do our names get? Test our compatibility here: ${generatedLink}`
        : "";

    const whatsappReplyMessage =
        result && targetName
            ? `Hey ${targetName}! I just tested our names on your FLAMES Dare link and we got ${result.meaning.label.toUpperCase()} (${result.compatibilityScore}% match)!\n\n"${result.meaning.roast}"\n\nTest yours: https://www.flamecalculator.in/dare?to=${encodeURIComponent(targetName)}`
            : "";

    return (
        <div className="mx-auto max-w-xl">
            {/* Top Navigation Mode Pills */}
            <div className="mb-6 flex justify-center">
                <div className="inline-flex rounded-full border border-[#fecdd3] bg-[#ffe4e6]/70 p-1">
                    <button
                        type="button"
                        onClick={() => {
                            setMode("create");
                            setResult(null);
                        }}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                            mode === "create"
                                ? "bg-[#be185d] text-white shadow-xs"
                                : "text-[#6d283d] hover:text-[#260917]"
                        }`}
                    >
                        Create My Dare
                    </button>
                    {targetName && (
                        <button
                            type="button"
                            onClick={() => setMode("answer")}
                            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                                mode === "answer"
                                    ? "bg-[#be185d] text-white shadow-xs"
                                    : "text-[#6d283d] hover:text-[#260917]"
                            }`}
                        >
                            Answer {targetName}&apos;s Dare
                        </button>
                    )}
                </div>
            </div>

            {/* MODE 1: ANSWER DARE */}
            {mode === "answer" && targetName && (
                <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
                    {!result ? (
                        <>
                            <div className="text-center">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-medium text-[#9f1239]">
                                    <Sparkles size={13} strokeWidth={1.5} className="text-[#be185d]" />
                                    WhatsApp FLAMES Dare
                                </span>
                                <h1 className="font-serif-display mt-3 text-2xl font-semibold text-[#260917] sm:text-3xl">
                                    <span className="text-[#be185d]">{targetName}</span> has dared you
                                </h1>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    Enter your name to run the classic 90s FLAMES letter calculation and reveal what you two get.
                                </p>
                            </div>

                            <form onSubmit={handleCalculate} className="mt-6 space-y-4">
                                <div>
                                    <label className="mb-1.5 block text-xs font-medium text-[#883d52]">
                                        Challenger (Locked)
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={targetName}
                                            disabled
                                            className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6] px-4 py-3 text-sm font-semibold text-[#6d283d]"
                                        />
                                        <Lock
                                            size={16}
                                            strokeWidth={1.5}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#883d52]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-xs font-medium text-[#6d283d]">
                                        Your Name
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={responderName}
                                            onChange={(e) => setResponderName(e.target.value)}
                                            placeholder="Enter your name (e.g. Rahul, Priya)..."
                                            maxLength={30}
                                            required
                                            className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm text-[#260917] placeholder-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                                        />
                                        <User
                                            size={16}
                                            strokeWidth={1.5}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#883d52]"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={!responderName.trim() || isCalculating}
                                    className="w-full cursor-pointer rounded-xl bg-[#be185d] py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-55"
                                >
                                    {isCalculating ? "Calculating FLAMES..." : "Reveal Our FLAMES Destiny"}
                                </button>
                            </form>
                        </>
                    ) : (
                        /* Result Screen */
                        <div className="text-center">
                            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-medium text-[#9f1239]">
                                Result for {responderName} &amp; {targetName}
                            </div>

                            <div className="velvet-surface mt-4 rounded-2xl border border-rose-200/15 p-6 text-white">
                                <span className="text-xs font-medium text-rose-200/80">
                                    FLAMES Destiny Outcome
                                </span>
                                <h2 className="font-serif-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
                                    {result.meaning.label}
                                </h2>
                                <div className="tabular-nums mt-3 inline-flex items-center gap-1.5 rounded-full border border-rose-200/20 bg-[#340e21]/90 px-3.5 py-1 text-xs font-semibold text-[#fda4af]">
                                    <Heart size={13} strokeWidth={1.5} className="fill-[#fb7185] text-[#fb7185]" />
                                    {result.compatibilityScore}% Compatibility Score
                                </div>
                                <p className="mt-3 text-xs leading-relaxed text-rose-100/85 sm:text-sm">
                                    {result.meaning.short}
                                </p>
                                {result.meaning.roast && (
                                    <div className="mt-4 rounded-xl border border-rose-200/15 bg-[#340e21]/85 p-3 text-center">
                                        <p className="text-xs italic text-rose-100">
                                            &ldquo;{result.meaning.roast}&rdquo;
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* WhatsApp Direct Reply */}
                            <div className="mt-6 space-y-3">
                                <a
                                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappReplyMessage)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#15803d] py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#166534]"
                                >
                                    <MessageCircle size={18} strokeWidth={1.5} />
                                    Send Result to {targetName} on WhatsApp
                                </a>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setMode("create");
                                        setResult(null);
                                    }}
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#fecdd3] bg-[#fff5f6] py-3.5 text-sm font-semibold text-[#be185d] transition-colors duration-200 hover:bg-[#ffe4e6]"
                                >
                                    <Sparkles size={16} strokeWidth={1.5} />
                                    Now Create Your Own Dare (Put on Status)
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setResult(null)}
                                    className="inline-flex cursor-pointer items-center gap-1.5 pt-2 text-xs font-medium text-[#883d52] hover:text-[#260917]"
                                >
                                    <RotateCcw size={13} strokeWidth={1.5} />
                                    Test another name
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* MODE 2: CREATE DARE LINK */}
            {mode === "create" && (
                <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
                    <div className="text-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-medium text-[#9f1239]">
                            <Flame size={13} strokeWidth={1.5} className="text-[#be185d]" />
                            WhatsApp Status Challenge
                        </span>
                        <h1 className="font-serif-display mt-3 text-2xl font-semibold text-[#260917] sm:text-3xl">
                            Create Your FLAMES Dare Link
                        </h1>
                        <p className="mt-2 text-sm text-[#6d283d]">
                            Put your dare link on your WhatsApp Status or Instagram Bio. See who dares to check their FLAMES score with you.
                        </p>
                    </div>

                    {!generatedLink ? (
                        <form onSubmit={handleGenerate} className="mt-6 space-y-4">
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-[#6d283d]">
                                    Your Name
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={creatorName}
                                        onChange={(e) => setCreatorName(e.target.value)}
                                        placeholder="Enter your name (e.g. Rahul, Priya)..."
                                        maxLength={30}
                                        required
                                        className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm text-[#260917] placeholder-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                                    />
                                    <User
                                        size={16}
                                        strokeWidth={1.5}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#883d52]"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={!creatorName.trim()}
                                className="w-full cursor-pointer rounded-xl bg-[#be185d] py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-55"
                            >
                                Generate My WhatsApp Dare Link
                            </button>
                        </form>
                    ) : (
                        /* Generated Link Box */
                        <div className="mt-6 space-y-4">
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-4">
                                <span className="text-xs font-medium text-[#883d52]">
                                    Your Personal Dare Link
                                </span>
                                <div className="mt-1.5 flex items-center justify-between gap-2 overflow-hidden rounded-xl border border-[#fecdd3] bg-white px-3 py-2.5 text-xs font-medium text-[#260917]">
                                    <span className="truncate">{generatedLink}</span>
                                    <button
                                        type="button"
                                        onClick={() => handleCopy(generatedLink)}
                                        className="shrink-0 cursor-pointer font-semibold text-[#be185d] hover:text-[#9f1239]"
                                        aria-label="Copy dare link"
                                    >
                                        {copied ? <Check size={16} strokeWidth={1.5} /> : <Copy size={16} strokeWidth={1.5} />}
                                    </button>
                                </div>
                            </div>

                            {/* 1-Tap Share to WhatsApp Status */}
                            <a
                                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappStatusMessage)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#15803d] py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#166534]"
                            >
                                <Share2 size={18} strokeWidth={1.5} />
                                Share on WhatsApp Status
                            </a>

                            <button
                                type="button"
                                onClick={() => handleCopy(generatedLink)}
                                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#fecdd3] bg-white py-3.5 text-sm font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#fff5f6]"
                            >
                                {copied ? (
                                    <>
                                        <CheckCircle2 size={18} strokeWidth={1.5} className="text-emerald-600" />
                                        Copied to Clipboard
                                    </>
                                ) : (
                                    <>
                                        <Copy size={18} strokeWidth={1.5} />
                                        Copy Link for Instagram Story / Bio
                                    </>
                                )}
                            </button>

                            <div className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-3 text-center text-xs text-[#6d283d]">
                                <strong className="font-semibold text-[#260917]">Tip:</strong> Paste this link on your Instagram Story with the{" "}
                                <em>&quot;Link&quot;</em> sticker and ask: <em>&quot;What letter do we get?&quot;</em>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setGeneratedLink("");
                                    setCreatorName("");
                                }}
                                className="w-full cursor-pointer pt-1 text-center text-xs font-medium text-[#883d52] hover:text-[#260917]"
                            >
                                Create link with another name
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Back to Classic Calculator */}
            <div className="mt-8 text-center">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#883d52] transition-colors duration-200 hover:text-[#be185d]"
                >
                    Back to Standard FLAMES Calculator
                    <ArrowRight size={13} strokeWidth={1.5} />
                </Link>
            </div>
        </div>
    );
}
