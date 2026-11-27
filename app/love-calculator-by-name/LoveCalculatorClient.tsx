"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Heart,
    Loader2,
    MessageCircle,
    Share2,
    Check,
    RotateCcw,
    Calendar,
    ArrowRight,
    Flame,
    Users,
    Sparkles,
} from "lucide-react";
import { calculateLovePercentage, LoveCalculatorResult } from "@/lib/love-calculator";

export function LoveCalculatorClient() {
    const [name1, setName1] = useState("");
    const [name2, setName2] = useState("");
    const [dob1, setDob1] = useState("");
    const [dob2, setDob2] = useState("");
    const [showDob, setShowDob] = useState(false);
    const [isCalculating, setIsCalculating] = useState(false);
    const [result, setResult] = useState<LoveCalculatorResult | null>(null);
    const [animatedScore, setAnimatedScore] = useState(0);
    const [copied, setCopied] = useState(false);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name1.trim() || !name2.trim()) return;

        setIsCalculating(true);
        setAnimatedScore(0);

        setTimeout(() => {
            const res = calculateLovePercentage(
                name1,
                name2,
                showDob ? dob1 : undefined,
                showDob ? dob2 : undefined
            );
            setResult(res);
            setIsCalculating(false);

            let start = 0;
            const end = res.percentage;
            const stepTime = Math.max(10, Math.floor(800 / end));
            const timer = setInterval(() => {
                start += 1;
                setAnimatedScore(start);
                if (start >= end) clearInterval(timer);
            }, stepTime);

            setTimeout(() => {
                document.getElementById("love-calc-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }, 400);
    };

    const handleReset = () => {
        setName1("");
        setName2("");
        setDob1("");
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
            {/* Input Card */}
            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
                <form onSubmit={handleCalculate} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-medium text-[#260917]">
                                <Heart size={15} strokeWidth={1.5} className="text-[#be185d]" /> Your name
                            </label>
                            <input
                                type="text"
                                required
                                value={name1}
                                onChange={(e) => setName1(e.target.value)}
                                placeholder="Rahul"
                                className="h-12 w-full rounded-lg border border-[#fecdd3] bg-[#fffafb] px-4 text-base text-[#260917] placeholder:text-[#883d52]/55 focus:border-[#be185d] focus:outline-none focus:ring-2 focus:ring-[#be185d]/20"
                            />
                            {showDob && (
                                <input
                                    type="date"
                                    value={dob1}
                                    onChange={(e) => setDob1(e.target.value)}
                                    className="mt-1 h-10 w-full rounded-lg border border-[#fecdd3] bg-white px-3 text-xs text-[#260917]"
                                />
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-medium text-[#260917]">
                                <Heart size={15} strokeWidth={1.5} className="text-[#be185d]" /> Partner or crush&apos;s name
                            </label>
                            <input
                                type="text"
                                required
                                value={name2}
                                onChange={(e) => setName2(e.target.value)}
                                placeholder="Priya"
                                className="h-12 w-full rounded-lg border border-[#fecdd3] bg-[#fffafb] px-4 text-base text-[#260917] placeholder:text-[#883d52]/55 focus:border-[#be185d] focus:outline-none focus:ring-2 focus:ring-[#be185d]/20"
                            />
                            {showDob && (
                                <input
                                    type="date"
                                    value={dob2}
                                    onChange={(e) => setDob2(e.target.value)}
                                    className="mt-1 h-10 w-full rounded-lg border border-[#fecdd3] bg-white px-3 text-xs text-[#260917]"
                                />
                            )}
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <button
                            type="button"
                            onClick={() => setShowDob(!showDob)}
                            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#be185d] hover:text-[#9f1239]"
                        >
                            <Calendar size={13} strokeWidth={1.5} />
                            {showDob ? "Remove birthdates" : "Add birthdates for zodiac affinity bonus"}
                        </button>
                        <span className="font-mono text-[#883d52]">Free &amp; local</span>
                    </div>

                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="h-12 w-full cursor-pointer rounded-lg bg-[#be185d] px-6 text-center text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors duration-150 hover:bg-[#9f1239] disabled:opacity-70"
                    >
                        {isCalculating ? (
                            <span className="inline-flex items-center gap-2">
                                <Loader2 className="animate-spin" size={16} strokeWidth={1.5} /> Calculating compatibility...
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-2">
                                <Heart size={16} strokeWidth={1.5} /> Calculate Love Percentage
                            </span>
                        )}
                    </button>
                </form>
            </div>

            {/* Results Section */}
            {result && (
                <div id="love-calc-result" className="mt-8 space-y-6 scroll-mt-24">
                    {/* Velvet Claret Score Showcase */}
                    <div className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-center text-[#fff5f6] sm:p-8">
                        <span className="inline-flex items-center rounded-md border border-rose-200/20 bg-[#340e21] px-3 py-1 font-mono text-xs text-[#fecdd3]">
                            {result.name1} + {result.name2}
                        </span>

                        <div className="my-4 font-serif-display text-6xl font-medium tabular-nums text-white sm:text-7xl">
                            {animatedScore}%
                        </div>

                        <div className="inline-block rounded-md bg-[#be185d] px-3.5 py-1 text-xs font-medium text-white">
                            {result.verdictTitle}
                        </div>

                        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#fecdd3]/85">
                            {result.verdictDescription}
                        </p>

                        {/* Verdict Note */}
                        <div className="mt-6 rounded-r-lg border-l-2 border-[#fb7185] bg-[#340e21]/90 p-4 text-left">
                            <div className="flex items-center gap-2 text-xs font-medium text-[#fb7185]">
                                <MessageCircle size={14} strokeWidth={1.5} /> The verdict
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-[#fff5f6]">
                                &ldquo;{result.roast}&rdquo;
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <button
                                onClick={handleWhatsApp}
                                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#16a34a] px-4 text-xs font-medium text-white transition-colors hover:bg-[#15803d] sm:text-sm"
                            >
                                <MessageCircle size={16} strokeWidth={1.5} /> Share to WhatsApp
                            </button>
                            <button
                                onClick={handleCopy}
                                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-rose-200/20 bg-[#340e21] px-4 text-xs font-medium text-[#fff5f6] transition-colors hover:bg-[#4a1530] sm:text-sm"
                            >
                                {copied ? <Check size={15} strokeWidth={1.5} className="text-[#34d399]" /> : <Share2 size={15} strokeWidth={1.5} />}
                                {copied ? "Copied" : "Copy result"}
                            </button>
                            <button
                                onClick={handleReset}
                                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-rose-200/20 bg-transparent px-4 text-xs font-medium text-[#fecdd3] transition-colors hover:bg-[#340e21] sm:text-sm"
                            >
                                <RotateCcw size={14} strokeWidth={1.5} /> Test another
                            </button>
                        </div>
                    </div>

                    {/* Compatibility Factor Breakdown */}
                    <div className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6">
                        <h4 className="text-sm font-medium text-[#260917]">
                            Compatibility factor breakdown
                        </h4>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {result.factors.map((f, idx) => (
                                <div key={idx} className="space-y-2 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-medium text-[#260917]">{f.name}</span>
                                        <span className="font-mono font-medium tabular-nums text-[#be185d]">{f.score}%</span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#ffe4e6]">
                                        <div
                                            className="h-full rounded-full bg-[#be185d] transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                                            style={{ width: `${f.score}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-[#6d283d]">{f.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Next Steps */}
                    <div className="grid gap-3 text-xs sm:grid-cols-3">
                        <Link
                            href="/couple-name-combiner"
                            className="flex flex-col justify-between rounded-xl border border-[#fecdd3] bg-white p-4 transition-colors hover:border-[#fb7185]"
                        >
                            <div>
                                <span className="flex items-center gap-1.5 font-medium text-[#260917]">
                                    <Users size={14} strokeWidth={1.5} className="text-[#be185d]" /> Ship Name Maker
                                </span>
                                <p className="mt-1 text-[#6d283d]">Combine your names into a couple nickname or wedding hashtag.</p>
                            </div>
                            <span className="mt-2 inline-flex items-center gap-1 font-medium text-[#be185d]">
                                Try combiner <ArrowRight size={12} strokeWidth={1.5} />
                            </span>
                        </Link>

                        <Link
                            href="/dare"
                            className="flex flex-col justify-between rounded-xl border border-[#fecdd3] bg-white p-4 transition-colors hover:border-[#fb7185]"
                        >
                            <div>
                                <span className="flex items-center gap-1.5 font-medium text-[#260917]">
                                    <Flame size={14} strokeWidth={1.5} className="text-[#be185d]" /> WhatsApp Dare Game
                                </span>
                                <p className="mt-1 text-[#6d283d]">Send a crush dare link to your friends or partner.</p>
                            </div>
                            <span className="mt-2 inline-flex items-center gap-1 font-medium text-[#be185d]">
                                Send dare <ArrowRight size={12} strokeWidth={1.5} />
                            </span>
                        </Link>

                        <Link
                            href="/kundali-matching"
                            className="flex flex-col justify-between rounded-xl border border-[#fecdd3] bg-white p-4 transition-colors hover:border-[#fb7185]"
                        >
                            <div>
                                <span className="flex items-center gap-1.5 font-medium text-[#260917]">
                                    <Sparkles size={14} strokeWidth={1.5} className="text-[#7e22ce]" /> Kundali Matching
                                </span>
                                <p className="mt-1 text-[#6d283d]">Check 36 Gunas Vedic marriage compatibility.</p>
                            </div>
                            <span className="mt-2 inline-flex items-center gap-1 font-medium text-[#be185d]">
                                Check Kundali <ArrowRight size={12} strokeWidth={1.5} />
                            </span>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
