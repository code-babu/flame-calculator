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
import confetti from "canvas-confetti";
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

            confetti({
                particleCount: 80,
                spread: 70,
                origin: { y: 0.6 },
                colors: ["#ec4899", "#f43f5e", "#8b5cf6", "#3b82f6", "#10b981"],
            });
        }, 500);
    };

    const handleGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = creatorName.trim();
        if (!trimmed) return;

        const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://www.flamecalculator.in";
        const link = `${baseUrl}/dare?to=${encodeURIComponent(trimmed)}`;
        setGeneratedLink(link);
        if (soundManager.isEnabled()) soundManager.playPop();
        toast.success("Dare link ready to share!");
    };

    const handleCopy = async (textToCopy: string) => {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            toast.success("Link copied to clipboard!");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Could not copy link");
        }
    };

    const whatsappStatusMessage = generatedLink
        ? `🔥 FLAMES Challenge! What letter do our names get? Test our compatibility here 👉 ${generatedLink}`
        : "";

    const whatsappReplyMessage = result && targetName
        ? `Hey ${targetName}! 🙈 I just tested our names on your FLAMES Dare link and we got ${result.meaning.label.toUpperCase()} (${result.compatibilityScore}% match)!\n\n"${result.meaning.roast}" 👀\n\nTest yours: https://www.flamecalculator.in/dare?to=${encodeURIComponent(targetName)}`
        : "";

    return (
        <div className="mx-auto max-w-xl">
            {/* Top Navigation Mode Pills */}
            <div className="mb-6 flex justify-center">
                <div className="inline-flex rounded-full bg-slate-100 p-1 shadow-inner">
                    <button
                        type="button"
                        onClick={() => {
                            setMode("create");
                            setResult(null);
                        }}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                            mode === "create"
                                ? "bg-white text-pink-600 shadow-sm"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        🚀 Create My Dare
                    </button>
                    {targetName && (
                        <button
                            type="button"
                            onClick={() => setMode("answer")}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                                mode === "answer"
                                    ? "bg-white text-pink-600 shadow-sm"
                                    : "text-slate-600 hover:text-slate-900"
                            }`}
                        >
                            🎯 Answer {targetName}&apos;s Dare
                        </button>
                    )}
                </div>
            </div>

            {/* ─── MODE 1: ANSWER DARE ─── */}
            {mode === "answer" && targetName && (
                <div className="rounded-3xl border border-pink-100 bg-white/90 p-6 shadow-xl shadow-pink-100/50 backdrop-blur-md sm:p-8">
                    {!result ? (
                        <>
                            <div className="text-center">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 font-inter text-xs font-semibold text-pink-700">
                                    <Sparkles size={13} className="text-pink-600" />
                                    WhatsApp FLAMES Dare
                                </span>
                                <h1 className="mt-3 font-poppins text-2xl font-bold text-slate-900 sm:text-3xl">
                                    <span className="text-pink-600">{targetName}</span> has dared you! 🙈
                                </h1>
                                <p className="mt-2 font-inter text-sm text-slate-600">
                                    Enter your name to run the authentic 90s FLAMES math and see what letter you two get.
                                </p>
                            </div>

                            <form onSubmit={handleCalculate} className="mt-6 space-y-4">
                                <div>
                                    <label className="mb-1 block font-inter text-xs font-semibold text-slate-500">
                                        Challenger (Locked)
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={targetName}
                                            disabled
                                            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-poppins text-sm font-semibold text-slate-600 shadow-inner"
                                        />
                                        <Lock
                                            size={16}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-1 block font-inter text-xs font-semibold text-slate-700">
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
                                            className="w-full rounded-2xl border border-pink-200 px-4 py-3 font-poppins text-sm text-slate-900 shadow-xs transition-all focus:border-pink-500 focus:outline-hidden focus:ring-2 focus:ring-pink-200"
                                        />
                                        <User
                                            size={16}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={!responderName.trim() || isCalculating}
                                    className="w-full rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 py-3.5 font-poppins text-sm font-bold text-white shadow-md shadow-pink-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                                >
                                    {isCalculating ? "Calculating FLAMES..." : "Reveal Our FLAMES Destiny 🔥"}
                                </button>
                            </form>
                        </>
                    ) : (
                        /* Result Screen */
                        <div className="text-center">
                            <div className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 font-inter text-xs font-semibold text-pink-700">
                                Result for {responderName} & {targetName}
                            </div>

                            <div className="mt-4 rounded-2xl bg-linear-to-br from-pink-50 via-rose-50 to-purple-50 p-6 border border-pink-200/80">
                                <span className="font-inter text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    FLAMES Destiny Outcome
                                </span>
                                <h2 className="mt-1 font-poppins text-3xl font-extrabold text-pink-600 sm:text-4xl">
                                    {result.meaning.label.toUpperCase()}
                                </h2>
                                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800 shadow-xs">
                                    <Heart size={13} className="text-pink-500 fill-pink-500" />
                                    {result.compatibilityScore}% Compatibility Score
                                </div>
                                <p className="mt-3 font-inter text-xs leading-relaxed text-slate-600 sm:text-sm">
                                    {result.meaning.short}
                                </p>
                                {result.meaning.roast && (
                                    <div className="mt-3 rounded-xl border border-rose-200 bg-white/80 p-2.5 text-center shadow-2xs">
                                        <p className="font-inter text-xs italic font-medium text-rose-700">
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
                                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3.5 font-poppins text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition-all hover:bg-[#20ba59] active:scale-[0.99]"
                                >
                                    <MessageCircle size={18} />
                                    Send Result to {targetName} on WhatsApp
                                </a>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setMode("create");
                                        setResult(null);
                                    }}
                                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-pink-200 bg-white py-3.5 font-poppins text-sm font-bold text-pink-600 shadow-xs transition-all hover:bg-pink-50 active:scale-[0.99]"
                                >
                                    <Sparkles size={16} />
                                    Now Create Your Own Dare (Put on Status)
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setResult(null)}
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-slate-600 pt-2"
                                >
                                    <RotateCcw size={12} />
                                    Test another name
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ─── MODE 2: CREATE DARE LINK ─── */}
            {mode === "create" && (
                <div className="rounded-3xl border border-pink-100 bg-white/90 p-6 shadow-xl shadow-pink-100/50 backdrop-blur-md sm:p-8">
                    <div className="text-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 font-inter text-xs font-semibold text-pink-700">
                            <Flame size={13} className="text-pink-600" />
                            Viral WhatsApp Status Challenge
                        </span>
                        <h1 className="mt-3 font-poppins text-2xl font-bold text-slate-900 sm:text-3xl">
                            Create Your FLAMES Dare Link
                        </h1>
                        <p className="mt-2 font-inter text-sm text-slate-600">
                            Put your dare link on your WhatsApp Status or Instagram Bio. See who dares to check their FLAMES score with you!
                        </p>
                    </div>

                    {!generatedLink ? (
                        <form onSubmit={handleGenerate} className="mt-6 space-y-4">
                            <div>
                                <label className="mb-1 block font-inter text-xs font-semibold text-slate-700">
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
                                        className="w-full rounded-2xl border border-pink-200 px-4 py-3 font-poppins text-sm text-slate-900 shadow-xs transition-all focus:border-pink-500 focus:outline-hidden focus:ring-2 focus:ring-pink-200"
                                    />
                                    <User
                                        size={16}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={!creatorName.trim()}
                                className="w-full rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 py-3.5 font-poppins text-sm font-bold text-white shadow-md shadow-pink-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                            >
                                Generate My WhatsApp Dare Link 🚀
                            </button>
                        </form>
                    ) : (
                        /* Generated Link Box */
                        <div className="mt-6 space-y-4">
                            <div className="rounded-2xl border border-pink-200 bg-pink-50/60 p-4">
                                <span className="font-inter text-[11px] font-semibold text-slate-500">
                                    Your Personal Dare Link
                                </span>
                                <div className="mt-1 flex items-center justify-between gap-2 overflow-hidden rounded-xl border border-pink-200 bg-white px-3 py-2 text-xs font-medium text-slate-700">
                                    <span className="truncate">{generatedLink}</span>
                                    <button
                                        type="button"
                                        onClick={() => handleCopy(generatedLink)}
                                        className="shrink-0 text-pink-600 hover:text-pink-700 font-semibold"
                                    >
                                        {copied ? <Check size={16} /> : <Copy size={16} />}
                                    </button>
                                </div>
                            </div>

                            {/* 1-Tap Share to WhatsApp Status */}
                            <a
                                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappStatusMessage)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3.5 font-poppins text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition-all hover:bg-[#20ba59] active:scale-[0.99]"
                            >
                                <Share2 size={18} />
                                Share on WhatsApp Status 🟢
                            </a>

                            <button
                                type="button"
                                onClick={() => handleCopy(generatedLink)}
                                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-3.5 font-poppins text-sm font-semibold text-slate-700 shadow-xs transition-all hover:bg-slate-50 active:scale-[0.99]"
                            >
                                {copied ? (
                                    <>
                                        <CheckCircle2 size={18} className="text-emerald-500" />
                                        Copied to Clipboard!
                                    </>
                                ) : (
                                    <>
                                        <Copy size={18} />
                                        Copy Link for Instagram Story / Bio
                                    </>
                                )}
                            </button>

                            <div className="rounded-xl bg-slate-50 p-3 text-center text-xs text-slate-500 font-inter">
                                💡 <strong>Pro Tip:</strong> Paste this link on your Instagram Story with the <em>&quot;Link&quot;</em> sticker and ask: <em>&quot;What letter do we get? 👀&quot;</em>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setGeneratedLink("");
                                    setCreatorName("");
                                }}
                                className="w-full text-center text-xs font-semibold text-slate-400 hover:text-slate-600 pt-1"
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
                    className="inline-flex items-center gap-1.5 font-inter text-xs font-semibold text-slate-500 hover:text-pink-600 transition-colors"
                >
                    Back to Standard FLAMES Calculator <ArrowRight size={13} />
                </Link>
            </div>
        </div>
    );
}

