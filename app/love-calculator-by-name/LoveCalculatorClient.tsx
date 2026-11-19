"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
    Heart, 
    Sparkles, 
    MessageCircle, 
    Share2, 
    Check, 
    RotateCcw, 
    Calendar, 
    ArrowRight,
    Flame,
    Users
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

            // Animate score counter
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
            <div className="rounded-3xl border border-rose-100 bg-gradient-to-b from-white via-rose-50/20 to-pink-50/30 p-6 shadow-xl shadow-rose-100/30 sm:p-8">
                <form onSubmit={handleCalculate} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        {/* Name 1 */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                                <Heart size={16} className="text-rose-500 fill-rose-500" /> Your Name (First Person)
                            </label>
                            <input
                                type="text"
                                required
                                value={name1}
                                onChange={(e) => setName1(e.target.value)}
                                placeholder="e.g. Rahul, John"
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:outline-none focus:ring-4 focus:ring-rose-500/10 transition-all text-base"
                            />
                            {showDob && (
                                <input
                                    type="date"
                                    value={dob1}
                                    onChange={(e) => setDob1(e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
                                />
                            )}
                        </div>

                        {/* Name 2 */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                                <Heart size={16} className="text-pink-500 fill-pink-500" /> Partner / Crush&apos;s Name
                            </label>
                            <input
                                type="text"
                                required
                                value={name2}
                                onChange={(e) => setName2(e.target.value)}
                                placeholder="e.g. Priya, Emma"
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:outline-none focus:ring-4 focus:ring-rose-500/10 transition-all text-base"
                            />
                            {showDob && (
                                <input
                                    type="date"
                                    value={dob2}
                                    onChange={(e) => setDob2(e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
                                />
                            )}
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-xs">
                        <button
                            type="button"
                            onClick={() => setShowDob(!showDob)}
                            className="inline-flex items-center gap-1.5 text-rose-600 hover:text-rose-700 font-medium cursor-pointer"
                        >
                            <Calendar size={13} />
                            {showDob ? "Remove Birthdates" : "+ Add Birthdates for Zodiac Affinity Bonus"}
                        </button>
                        <span className="text-slate-400">100% Free &amp; Private</span>
                    </div>

                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="w-full rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 py-4 px-6 text-center font-poppins text-base font-semibold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-[1.01] hover:shadow-xl active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                    >
                        {isCalculating ? (
                            <span className="inline-flex items-center gap-2">
                                <Sparkles className="animate-spin" size={18} /> Calculating Love Compatibility...
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-2">
                                <Heart size={18} className="fill-white" /> Calculate Love Percentage
                            </span>
                        )}
                    </button>
                </form>
            </div>

            {/* Results Section */}
            {result && (
                <div id="love-calc-result" className="mt-8 space-y-6 scroll-mt-20">
                    {/* Main Score Card */}
                    <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-white via-rose-50/40 to-pink-50/40 p-6 sm:p-8 text-center shadow-xl">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold text-rose-700 mb-2">
                            <Sparkles size={13} /> {result.name1} + {result.name2}
                        </span>

                        {/* Animated Percentage Gauge */}
                        <div className="my-3 flex items-center justify-center gap-1 font-poppins text-5xl sm:text-7xl font-extrabold text-slate-900">
                            <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                                {animatedScore}%
                            </span>
                        </div>

                        <div className="inline-block rounded-xl bg-rose-100 px-4 py-1.5 text-xs sm:text-sm font-bold text-rose-800 uppercase tracking-wide">
                            {result.verdictTitle}
                        </div>

                        <p className="mt-3 mx-auto max-w-xl text-sm leading-relaxed text-slate-600">
                            {result.verdictDescription}
                        </p>

                        {/* Roast & Hype Verdict Box */}
                        <div className="mt-6 rounded-2xl border border-rose-200/80 bg-white/90 p-5 text-left shadow-xs">
                            <div className="flex items-center gap-2 font-poppins font-bold text-rose-900 text-sm mb-1">
                                <MessageCircle size={16} className="text-rose-600" /> The Real Verdict
                            </div>
                            <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed">
                                &ldquo;{result.roast}&rdquo;
                            </p>
                        </div>

                        {/* Social Buttons */}
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <button
                                onClick={handleWhatsApp}
                                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition-all cursor-pointer"
                            >
                                <MessageCircle size={17} /> Share Verdict to WhatsApp
                            </button>
                            <button
                                onClick={handleCopy}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
                            >
                                {copied ? <Check size={16} className="text-emerald-600" /> : <Share2 size={16} />}
                                {copied ? "Copied!" : "Copy Result"}
                            </button>
                            <button
                                onClick={handleReset}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
                            >
                                <RotateCcw size={15} /> Test Another Pair
                            </button>
                        </div>
                    </div>

                    {/* Compatibility Factor Breakdown */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                        <h4 className="font-poppins font-bold text-slate-900 text-sm flex items-center gap-1.5">
                            <Sparkles size={16} className="text-pink-500" /> Compatibility Factors Breakdown
                        </h4>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {result.factors.map((f, idx) => (
                                <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 space-y-1.5">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-semibold text-slate-800">{f.name}</span>
                                        <span className="font-bold text-rose-600">{f.score}%</span>
                                    </div>
                                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                                        <div 
                                            className="h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500 transition-all duration-700"
                                            style={{ width: `${f.score}%` }}
                                        />
                                    </div>
                                    <p className="text-[11px] text-slate-500">{f.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Upsell / Exploration Cards */}
                    <div className="grid gap-3 sm:grid-cols-3 text-xs">
                        <Link
                            href="/couple-name-combiner"
                            className="rounded-2xl border border-pink-100 bg-pink-50/40 p-4 hover:border-pink-300 transition-all flex flex-col justify-between"
                        >
                            <div>
                                <span className="font-bold text-pink-900 block flex items-center gap-1">
                                    <Users size={14} className="text-pink-600" /> Ship Name Maker
                                </span>
                                <p className="text-slate-600 mt-1">Combine your names into a cute couple nickname or wedding hashtag.</p>
                            </div>
                            <span className="text-pink-600 font-semibold mt-2 inline-flex items-center gap-0.5">Try Combiner <ArrowRight size={12} /></span>
                        </Link>

                        <Link
                            href="/dare"
                            className="rounded-2xl border border-purple-100 bg-purple-50/40 p-4 hover:border-purple-300 transition-all flex flex-col justify-between"
                        >
                            <div>
                                <span className="font-bold text-purple-900 block flex items-center gap-1">
                                    <Flame size={14} className="text-purple-600" /> WhatsApp Dare Game
                                </span>
                                <p className="text-slate-600 mt-1">Send a secret crush dare link to your friends or partner.</p>
                            </div>
                            <span className="text-purple-600 font-semibold mt-2 inline-flex items-center gap-0.5">Send Dare <ArrowRight size={12} /></span>
                        </Link>

                        <Link
                            href="/kundali-matching"
                            className="rounded-2xl border border-amber-100 bg-amber-50/40 p-4 hover:border-amber-300 transition-all flex flex-col justify-between"
                        >
                            <div>
                                <span className="font-bold text-amber-900 block flex items-center gap-1">
                                    <Sparkles size={14} className="text-amber-600" /> Kundali Matching
                                </span>
                                <p className="text-slate-600 mt-1">Check authentic 36 Gunas Vedic marriage compatibility.</p>
                            </div>
                            <span className="text-amber-600 font-semibold mt-2 inline-flex items-center gap-0.5">Check Kundali <ArrowRight size={12} /></span>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
