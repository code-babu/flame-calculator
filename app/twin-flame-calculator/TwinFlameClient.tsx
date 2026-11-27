"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Sparkles,
    Moon,
    Flame,
    Calendar,
    Share2,
    Check,
    RotateCcw,
    Compass,
    Zap,
    Loader2,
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
            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
                <form onSubmit={handleCalculate} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        {/* Person 1 */}
                        <div className="space-y-4 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-5">
                            <div className="flex items-center gap-2 text-sm font-medium text-[#260917]">
                                <Sparkles size={15} strokeWidth={1.5} className="text-[#be185d]" /> First person (you)
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-[#6d283d]">Full or first name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Maya"
                                    value={name1}
                                    onChange={(e) => setName1(e.target.value)}
                                    className="h-11 w-full rounded-lg border border-[#fecdd3] bg-white px-3.5 text-sm text-[#260917] placeholder:text-[#883d52]/55 focus:border-[#be185d] focus:outline-none focus:ring-2 focus:ring-[#be185d]/20"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="flex items-center gap-1.5 text-xs font-medium text-[#6d283d]">
                                    <Calendar size={13} strokeWidth={1.5} className="text-[#be185d]" /> Date of birth
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={dob1}
                                    onChange={(e) => setDob1(e.target.value)}
                                    className="h-11 w-full rounded-lg border border-[#fecdd3] bg-white px-3.5 text-sm text-[#260917] focus:border-[#be185d] focus:outline-none focus:ring-2 focus:ring-[#be185d]/20"
                                />
                            </div>
                        </div>

                        {/* Person 2 */}
                        <div className="space-y-4 rounded-xl border border-[#e9d5ff] bg-[#faf5ff] p-5">
                            <div className="flex items-center gap-2 text-sm font-medium text-[#260917]">
                                <Moon size={15} strokeWidth={1.5} className="text-[#7e22ce]" /> Second person (partner)
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-[#6d283d]">Full or first name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Liam"
                                    value={name2}
                                    onChange={(e) => setName2(e.target.value)}
                                    className="h-11 w-full rounded-lg border border-[#e9d5ff] bg-white px-3.5 text-sm text-[#260917] placeholder:text-[#883d52]/55 focus:border-[#7e22ce] focus:outline-none focus:ring-2 focus:ring-[#7e22ce]/20"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="flex items-center gap-1.5 text-xs font-medium text-[#6d283d]">
                                    <Calendar size={13} strokeWidth={1.5} className="text-[#7e22ce]" /> Date of birth
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={dob2}
                                    onChange={(e) => setDob2(e.target.value)}
                                    className="h-11 w-full rounded-lg border border-[#e9d5ff] bg-white px-3.5 text-sm text-[#260917] focus:border-[#7e22ce] focus:outline-none focus:ring-2 focus:ring-[#7e22ce]/20"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-3 pt-1 sm:flex-row">
                        <button
                            type="submit"
                            disabled={isCalculating}
                            className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#be185d] px-6 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors hover:bg-[#9f1239] disabled:opacity-75 sm:flex-1"
                        >
                            {isCalculating ? (
                                <>
                                    <Loader2 className="animate-spin" size={16} strokeWidth={1.5} />
                                    Aligning celestial synastry...
                                </>
                            ) : (
                                <>
                                    <Moon size={16} strokeWidth={1.5} />
                                    Calculate Twin Flame &amp; Moon Phase
                                </>
                            )}
                        </button>
                        {(result || name1 || name2) && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#fecdd3] bg-white px-4 text-sm font-medium text-[#6d283d] transition-colors hover:bg-[#fff1f2] sm:w-auto"
                            >
                                <RotateCcw size={15} strokeWidth={1.5} /> Reset
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Result View */}
            {result && (
                <div id="twin-flame-result" className="mt-8 space-y-6 scroll-mt-24">
                    {/* Velvet Claret Verdict Card */}
                    <div className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-[#fff5f6] sm:p-8">
                        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                            <div className="space-y-2 text-center md:text-left">
                                <span className="inline-flex items-center gap-1.5 rounded-md border border-rose-200/20 bg-[#340e21] px-3 py-1 font-mono text-xs text-[#fb7185]">
                                    <Sparkles size={13} strokeWidth={1.5} /> {result.verdictType}
                                </span>
                                <h2 className="font-serif-display text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl">
                                    {result.verdictTitle}
                                </h2>
                                <p className="max-w-xl text-sm leading-relaxed text-[#fecdd3]/85 sm:text-base">
                                    {result.verdictDescription}
                                </p>
                            </div>

                            <div className="flex shrink-0 flex-col items-center justify-center">
                                <div className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-[#fb7185]/45 bg-[#340e21]">
                                    <div className="text-center">
                                        <span className="font-serif-display text-4xl font-medium tabular-nums text-white">
                                            {animatedScore}%
                                        </span>
                                        <p className="font-mono text-[10px] text-[#fda4af]">
                                            Cosmic match
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 rounded-r-lg border-l-2 border-[#fbbf24] bg-[#340e21]/90 p-4 sm:p-5">
                            <div className="flex items-start gap-3">
                                <Compass size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#fbbf24]" />
                                <div>
                                    <h3 className="text-sm font-medium text-[#fbbf24]">
                                        Spiritual guidance &amp; mirror growth
                                    </h3>
                                    <p className="mt-1 text-xs leading-relaxed text-[#fecdd3]/85 sm:text-sm">
                                        {result.spiritualAdvice}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                            <button
                                onClick={handleWhatsApp}
                                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#16a34a] px-4 text-xs font-medium text-white transition-colors hover:bg-[#15803d] sm:text-sm"
                            >
                                <Share2 size={15} strokeWidth={1.5} /> Share on WhatsApp
                            </button>
                            <button
                                onClick={handleCopy}
                                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-rose-200/20 bg-[#340e21] px-4 text-xs font-medium text-[#fff5f6] transition-colors hover:bg-[#4a1530] sm:text-sm"
                            >
                                {copied ? <Check size={15} strokeWidth={1.5} className="text-[#34d399]" /> : <Sparkles size={15} strokeWidth={1.5} />}
                                {copied ? "Copied" : "Copy result"}
                            </button>
                        </div>
                    </div>

                    {/* Breakdown Grid */}
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="rounded-xl border border-[#e9d5ff] bg-white p-5">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7e22ce]">
                                    <Moon size={14} strokeWidth={1.5} /> Moon phase
                                </span>
                                <span className="rounded-md bg-[#f3e8ff] px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-[#7e22ce]">
                                    {result.moonPhaseResonance.score}%
                                </span>
                            </div>
                            <div className="mt-4 flex items-center justify-around rounded-lg bg-[#faf5ff] p-3 text-2xl">
                                <div className="text-center">
                                    <div>{result.person1.moonPhase.emoji}</div>
                                    <p className="mt-1 text-xs font-medium text-[#260917]">{result.person1.name}</p>
                                    <p className="text-[11px] text-[#6d283d]">{result.person1.moonPhase.phaseName}</p>
                                </div>
                                <span className="text-xs font-medium text-[#7e22ce]">+</span>
                                <div className="text-center">
                                    <div>{result.person2.moonPhase.emoji}</div>
                                    <p className="mt-1 text-xs font-medium text-[#260917]">{result.person2.name}</p>
                                    <p className="text-[11px] text-[#6d283d]">{result.person2.moonPhase.phaseName}</p>
                                </div>
                            </div>
                            <h3 className="mt-3 text-sm font-medium text-[#260917]">
                                {result.moonPhaseResonance.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">
                                {result.moonPhaseResonance.description}
                            </p>
                        </div>

                        <div className="rounded-xl border border-[#fecdd3] bg-white p-5">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#be185d]">
                                    <Flame size={14} strokeWidth={1.5} /> Zodiac synastry
                                </span>
                                <span className="rounded-md bg-[#ffe4e6] px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-[#be185d]">
                                    {result.elementalSynastry.score}%
                                </span>
                            </div>
                            <div className="mt-4 flex items-center justify-around rounded-lg bg-[#fff5f6] p-3">
                                <div className="text-center">
                                    <div className="text-xl">{result.person1.zodiac.symbol}</div>
                                    <p className="mt-1 text-xs font-medium text-[#260917]">{result.person1.zodiac.sign}</p>
                                    <span className="text-[11px] font-medium text-[#be185d]">({result.person1.zodiac.element})</span>
                                </div>
                                <span className="text-xs font-medium text-[#be185d]">&amp;</span>
                                <div className="text-center">
                                    <div className="text-xl">{result.person2.zodiac.symbol}</div>
                                    <p className="mt-1 text-xs font-medium text-[#260917]">{result.person2.zodiac.sign}</p>
                                    <span className="text-[11px] font-medium text-[#be185d]">({result.person2.zodiac.element})</span>
                                </div>
                            </div>
                            <h3 className="mt-3 text-sm font-medium text-[#260917]">
                                {result.elementalSynastry.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">
                                {result.elementalSynastry.description}
                            </p>
                        </div>

                        <div className="rounded-xl border border-[#fde68a] bg-white p-5">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#b45309]">
                                    <Zap size={14} strokeWidth={1.5} /> Life path
                                </span>
                                <span className="rounded-md bg-[#fef3c7] px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-[#b45309]">
                                    {result.lifePathHarmony.score}%
                                </span>
                            </div>
                            <div className="mt-4 flex items-center justify-around rounded-lg bg-[#fffbeb] p-3">
                                <div className="text-center">
                                    <div className="font-mono text-lg font-medium tabular-nums text-[#b45309]">
                                        LP {result.person1.lifePath}
                                    </div>
                                    <p className="text-[11px] text-[#6d283d]">{result.person1.name}</p>
                                </div>
                                <span className="text-xs text-[#b45309]">↔</span>
                                <div className="text-center">
                                    <div className="font-mono text-lg font-medium tabular-nums text-[#b45309]">
                                        LP {result.person2.lifePath}
                                    </div>
                                    <p className="text-[11px] text-[#6d283d]">{result.person2.name}</p>
                                </div>
                            </div>
                            <h3 className="mt-3 text-sm font-medium text-[#260917]">
                                {result.lifePathHarmony.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">
                                {result.lifePathHarmony.description}
                            </p>
                        </div>
                    </div>

                    {/* Cross-Link Card */}
                    <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#fecdd3] bg-white p-5 sm:flex-row sm:items-center">
                        <div>
                            <p className="text-sm font-medium text-[#260917]">
                                Want to test classic childhood name destiny too?
                            </p>
                            <p className="text-xs text-[#6d283d]">
                                Calculate Friends, Love, Affection, Marriage, Enemies, or Soulmates with the 90s FLAMES game.
                            </p>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#be185d] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#9f1239]"
                        >
                            Play FLAMES Online →
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
