"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Sparkles,
    Moon,
    Flame,
    Heart,
    Calendar,
    Share2,
    Check,
    RotateCcw,
    Compass,
    ArrowRight,
    Sun,
    Zap,
    Users
} from "lucide-react";
import { calculateTwinFlame, TwinFlameResult } from "@/lib/twin-flame";

export function TwinFlameClient() {
    const [name1, setName1] = useState("");
    const [dob1, setDob1] = useState("");
    const [name2, setName2] = useState("");
    const [dob2, setDob2] = useState("");
    const [isCalculating, setIsCalculating] = useState(false);
    const [result, setResult] = useState<TwinFlameResult | null>(null);
    const [animatedScore, setAnimatedScore] = useState(0);
    const [copied, setCopied] = useState(false);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name1.trim() || !dob1 || !name2.trim() || !dob2) return;

        setIsCalculating(true);
        setAnimatedScore(0);

        setTimeout(() => {
            const res = calculateTwinFlame(name1, dob1, name2, dob2);
            setResult(res);
            setIsCalculating(false);

            // Animate counter
            let start = 0;
            const end = res.overallScore;
            const stepTime = Math.max(10, Math.floor(700 / end));
            const timer = setInterval(() => {
                start += 1;
                setAnimatedScore(start);
                if (start >= end) clearInterval(timer);
            }, stepTime);

            setTimeout(() => {
                document.getElementById("twin-flame-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }, 500);
    };

    const handleReset = () => {
        setName1("");
        setDob1("");
        setName2("");
        setDob2("");
        setResult(null);
        setAnimatedScore(0);
    };

    const handleWhatsApp = () => {
        if (!result) return;
        const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(result.shareText)}`;
        window.open(url, "_blank");
    };

    const handleCopy = () => {
        if (!result) return;
        navigator.clipboard.writeText(result.shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="w-full">
            {/* Input Form Card */}
            <div className="rounded-3xl border border-purple-200/80 bg-gradient-to-b from-white via-purple-50/30 to-pink-50/20 p-6 shadow-xl shadow-purple-500/5 sm:p-8">
                <form onSubmit={handleCalculate} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        {/* Person 1 */}
                        <div className="space-y-4 rounded-2xl border border-pink-100 bg-white/90 p-5 shadow-xs">
                            <div className="flex items-center gap-2 font-poppins text-sm font-bold text-slate-900">
                                <Sparkles size={16} className="text-pink-500" /> First Person (You)
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-700">Full or First Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Maya or Emma"
                                    value={name1}
                                    onChange={(e) => setName1(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-100"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                                    <Calendar size={13} className="text-pink-500" /> Date of Birth
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={dob1}
                                    onChange={(e) => setDob1(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-100"
                                />
                            </div>
                        </div>

                        {/* Person 2 */}
                        <div className="space-y-4 rounded-2xl border border-purple-100 bg-white/90 p-5 shadow-xs">
                            <div className="flex items-center gap-2 font-poppins text-sm font-bold text-slate-900">
                                <Moon size={16} className="text-purple-600" /> Second Person (Crush / Partner)
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-700">Full or First Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Liam or Alex"
                                    value={name2}
                                    onChange={(e) => setName2(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                                    <Calendar size={13} className="text-purple-600" /> Date of Birth
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={dob2}
                                    onChange={(e) => setDob2(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={isCalculating}
                            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 px-6 py-3.5 font-poppins text-base font-bold text-white shadow-lg shadow-purple-500/25 transition hover:brightness-105 active:scale-98 disabled:opacity-75 cursor-pointer"
                        >
                            {isCalculating ? (
                                <>
                                    <Sparkles className="animate-spin" size={18} />
                                    Aligning Celestial Synastry...
                                </>
                            ) : (
                                <>
                                    <Moon size={18} className="fill-white" />
                                    Calculate Twin Flame & Moon Phase
                                </>
                            )}
                        </button>
                        {(result || name1 || name2) && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 font-poppins text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                                <RotateCcw size={16} /> Reset
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Result View */}
            {result && (
                <div id="twin-flame-result" className="mt-8 space-y-6 scroll-mt-24">
                    {/* Header Verdict Card */}
                    <div className="rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900 p-6 text-white shadow-2xl sm:p-8">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="text-center md:text-left space-y-2">
                                <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/40 bg-purple-500/20 px-3 py-1 text-xs font-semibold text-purple-200">
                                    <Sparkles size={13} /> {result.verdictType}
                                </div>
                                <h2 className="font-poppins text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                                    {result.verdictTitle}
                                </h2>
                                <p className="max-w-xl font-inter text-sm sm:text-base text-purple-200/90 leading-relaxed">
                                    {result.verdictDescription}
                                </p>
                            </div>

                            {/* Animated Radial Score */}
                            <div className="flex flex-col items-center justify-center shrink-0">
                                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-4 border-purple-400/30 bg-purple-950/60 shadow-inner shadow-purple-500/50">
                                    <div className="text-center">
                                        <span className="font-poppins text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-200 to-indigo-200">
                                            {animatedScore}%
                                        </span>
                                        <p className="text-[10px] uppercase tracking-widest text-purple-300 font-semibold">
                                            Cosmic Match
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Spiritual Advice Callout */}
                        <div className="mt-6 rounded-2xl border border-purple-400/20 bg-white/5 p-4 sm:p-5 backdrop-blur-xs">
                            <div className="flex items-start gap-3">
                                <Compass size={20} className="mt-0.5 shrink-0 text-pink-400" />
                                <div>
                                    <h3 className="font-poppins text-sm font-bold text-purple-200">
                                        Spiritual Guidance &amp; Mirror Growth:
                                    </h3>
                                    <p className="mt-1 font-inter text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                                        {result.spiritualAdvice}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                            <button
                                onClick={handleWhatsApp}
                                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 font-poppins text-xs sm:text-sm font-bold text-white shadow-md hover:bg-emerald-600 transition cursor-pointer"
                            >
                                <Share2 size={16} /> Share on WhatsApp
                            </button>
                            <button
                                onClick={handleCopy}
                                className="inline-flex items-center gap-2 rounded-xl border border-purple-300/40 bg-white/10 px-4 py-2.5 font-poppins text-xs sm:text-sm font-semibold text-purple-200 hover:bg-white/20 transition cursor-pointer"
                            >
                                {copied ? <Check size={16} className="text-emerald-400" /> : <Sparkles size={16} />}
                                {copied ? "Copied!" : "Copy Result"}
                            </button>
                        </div>
                    </div>

                    {/* Breakdown Grid: Moon Phase, Synastry, Life Path */}
                    <div className="grid gap-5 md:grid-cols-3">
                        {/* 1. Moon Phase Connection */}
                        <div className="rounded-2xl border border-purple-200/90 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 uppercase tracking-wider">
                                    <Moon size={14} /> Moon Phase
                                </span>
                                <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700">
                                    {result.moonPhaseResonance.score}%
                                </span>
                            </div>
                            <div className="mt-4 flex items-center justify-around rounded-xl bg-purple-50/70 p-3 text-2xl">
                                <div className="text-center">
                                    <div>{result.person1.moonPhase.emoji}</div>
                                    <p className="mt-1 font-poppins text-[11px] font-semibold text-slate-700">
                                        {result.person1.name}
                                    </p>
                                    <p className="text-[10px] text-slate-500">{result.person1.moonPhase.phaseName}</p>
                                </div>
                                <span className="font-poppins text-xs font-bold text-purple-400">+</span>
                                <div className="text-center">
                                    <div>{result.person2.moonPhase.emoji}</div>
                                    <p className="mt-1 font-poppins text-[11px] font-semibold text-slate-700">
                                        {result.person2.name}
                                    </p>
                                    <p className="text-[10px] text-slate-500">{result.person2.moonPhase.phaseName}</p>
                                </div>
                            </div>
                            <h3 className="mt-3 font-poppins text-sm font-bold text-slate-900">
                                {result.moonPhaseResonance.title}
                            </h3>
                            <p className="mt-1 font-inter text-xs text-slate-600 leading-relaxed">
                                {result.moonPhaseResonance.description}
                            </p>
                        </div>

                        {/* 2. Elemental Synastry */}
                        <div className="rounded-2xl border border-pink-200/90 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-600 uppercase tracking-wider">
                                    <Flame size={14} /> Zodiac Synastry
                                </span>
                                <span className="rounded-full bg-pink-100 px-2.5 py-0.5 text-xs font-bold text-pink-700">
                                    {result.elementalSynastry.score}%
                                </span>
                            </div>
                            <div className="mt-4 flex items-center justify-around rounded-xl bg-pink-50/70 p-3">
                                <div className="text-center">
                                    <div className="text-xl">{result.person1.zodiac.symbol}</div>
                                    <p className="mt-1 font-poppins text-[11px] font-semibold text-slate-700">
                                        {result.person1.zodiac.sign}
                                    </p>
                                    <span className="text-[10px] text-pink-600 font-medium">({result.person1.zodiac.element})</span>
                                </div>
                                <span className="font-poppins text-xs font-bold text-pink-400">&amp;</span>
                                <div className="text-center">
                                    <div className="text-xl">{result.person2.zodiac.symbol}</div>
                                    <p className="mt-1 font-poppins text-[11px] font-semibold text-slate-700">
                                        {result.person2.zodiac.sign}
                                    </p>
                                    <span className="text-[10px] text-pink-600 font-medium">({result.person2.zodiac.element})</span>
                                </div>
                            </div>
                            <h3 className="mt-3 font-poppins text-sm font-bold text-slate-900">
                                {result.elementalSynastry.title}
                            </h3>
                            <p className="mt-1 font-inter text-xs text-slate-600 leading-relaxed">
                                {result.elementalSynastry.description}
                            </p>
                        </div>

                        {/* 3. Life Path Numerology */}
                        <div className="rounded-2xl border border-indigo-200/90 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider">
                                    <Zap size={14} /> Life Path
                                </span>
                                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                                    {result.lifePathHarmony.score}%
                                </span>
                            </div>
                            <div className="mt-4 flex items-center justify-around rounded-xl bg-indigo-50/70 p-3">
                                <div className="text-center">
                                    <div className="font-poppins text-lg font-black text-indigo-700">
                                        LP {result.person1.lifePath}
                                    </div>
                                    <p className="text-[10px] text-slate-500">{result.person1.name}</p>
                                </div>
                                <span className="font-poppins text-xs font-bold text-indigo-400">↔</span>
                                <div className="text-center">
                                    <div className="font-poppins text-lg font-black text-indigo-700">
                                        LP {result.person2.lifePath}
                                    </div>
                                    <p className="text-[10px] text-slate-500">{result.person2.name}</p>
                                </div>
                            </div>
                            <h3 className="mt-3 font-poppins text-sm font-bold text-slate-900">
                                {result.lifePathHarmony.title}
                            </h3>
                            <p className="mt-1 font-inter text-xs text-slate-600 leading-relaxed">
                                {result.lifePathHarmony.description}
                            </p>
                        </div>
                    </div>

                    {/* Cross-Link Card to FLAMES Calculator */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-pink-200 bg-pink-50/70 p-5 shadow-2xs">
                        <div>
                            <p className="font-poppins text-sm font-bold text-slate-900">
                                Also want to test your classic childhood name destiny?
                            </p>
                            <p className="font-inter text-xs text-slate-600">
                                Calculate Friends, Love, Affection, Marriage, Enemies, or Soulmates with our classic 90s calculator.
                            </p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 shrink-0 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-pink-600 shadow-xs border border-pink-200 hover:bg-pink-100/60 transition"
                        >
                            Play FLAMES Online →
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
