"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Flame,
    Calendar,
    Clock,
    User,
    ShieldAlert,
    ShieldCheck,
    Heart,
    MessageCircle,
    Share2,
    Check,
    RotateCcw,
    Sparkles,
    ArrowRight,
    Compass,
    CheckCircle2,
    AlertCircle
} from "lucide-react";
import { calculateManglikDosha, ManglikResult } from "@/lib/manglik";

export function ManglikClient() {
    const [dob, setDob] = useState("");
    const [birthTime, setBirthTime] = useState("");
    const [name, setName] = useState("");
    const [isCalculating, setIsCalculating] = useState(false);
    const [result, setResult] = useState<ManglikResult | null>(null);
    const [copied, setCopied] = useState(false);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!dob) return;

        setIsCalculating(true);
        setTimeout(() => {
            const res = calculateManglikDosha(dob, birthTime, name);
            setResult(res);
            setIsCalculating(false);
            setTimeout(() => {
                document.getElementById("manglik-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }, 400);
    };

    const handleReset = () => {
        setDob("");
        setBirthTime("");
        setName("");
        setResult(null);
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
            <div className="rounded-3xl border border-rose-100 bg-gradient-to-b from-white via-rose-50/20 to-orange-50/20 p-6 shadow-xl shadow-rose-100/30 sm:p-8">
                <form onSubmit={handleCalculate} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-3">
                        {/* Date of Birth Field */}
                        <div className="space-y-1.5 sm:col-span-1">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 uppercase tracking-wider">
                                <Calendar size={14} className="text-rose-600" /> Date of Birth *
                            </label>
                            <input
                                type="date"
                                required
                                value={dob}
                                onChange={(e) => setDob(e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 focus:border-rose-500 focus:outline-none focus:ring-4 focus:ring-rose-500/10 text-sm"
                            />
                        </div>

                        {/* Birth Time Field */}
                        <div className="space-y-1.5 sm:col-span-1">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 uppercase tracking-wider">
                                <Clock size={14} className="text-rose-600" /> Birth Time (Optional)
                            </label>
                            <input
                                type="time"
                                value={birthTime}
                                onChange={(e) => setBirthTime(e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 focus:border-rose-500 focus:outline-none focus:ring-4 focus:ring-rose-500/10 text-sm"
                            />
                            <p className="text-[11px] text-slate-500">Helps refine Ascendant / Lagna calculation</p>
                        </div>

                        {/* Name Field */}
                        <div className="space-y-1.5 sm:col-span-1">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 uppercase tracking-wider">
                                <User size={14} className="text-rose-600" /> Name (Optional)
                            </label>
                            <input
                                type="text"
                                placeholder="Your Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:outline-none focus:ring-4 focus:ring-rose-500/10 text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={isCalculating || !dob}
                            className="w-full sm:flex-1 rounded-2xl bg-gradient-to-r from-rose-600 via-red-600 to-orange-600 py-3.5 px-6 font-semibold text-white shadow-lg shadow-rose-500/25 transition-all hover:opacity-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer text-sm"
                        >
                            {isCalculating ? (
                                <>
                                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                    <span>Calculating Planetary Mars Placement...</span>
                                </>
                            ) : (
                                <>
                                    <Flame size={17} className="animate-pulse" />
                                    <span>Check Manglik Dosha Now</span>
                                </>
                            )}
                        </button>

                        {(dob || result) && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="w-full sm:w-auto rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                                <RotateCcw size={14} /> Reset
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Result Card */}
            {result && (
                <div
                    id="manglik-result"
                    className="mt-8 rounded-3xl border border-rose-200/80 bg-white p-6 shadow-2xl shadow-rose-100/60 sm:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
                >
                    {/* Header Badge */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
                        <div>
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600">
                                <Sparkles size={14} /> Vedic Kuja Dosha Kundali Analysis
                            </span>
                            <h2 className="text-2xl font-bold text-slate-900 mt-1">
                                {result.name}&apos;s Manglik Status
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Date of Birth: <span className="font-medium text-slate-700">{result.dob}</span>
                            </p>
                        </div>

                        {/* Status Badge */}
                        <div className="flex items-center">
                            {result.status === "Non-Manglik" ? (
                                <div className="inline-flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-emerald-800">
                                    <ShieldCheck size={20} className="text-emerald-600" />
                                    <div>
                                        <div className="text-xs uppercase tracking-wider font-semibold text-emerald-600">Result</div>
                                        <div className="text-sm font-bold">Non-Manglik (Safe)</div>
                                    </div>
                                </div>
                            ) : result.isCancelled ? (
                                <div className="inline-flex items-center gap-2 rounded-2xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-amber-800">
                                    <CheckCircle2 size={20} className="text-amber-600" />
                                    <div>
                                        <div className="text-xs uppercase tracking-wider font-semibold text-amber-600">Result</div>
                                        <div className="text-sm font-bold">Cancelled Manglik (Neutralized)</div>
                                    </div>
                                </div>
                            ) : result.status === "Anshik (Mild) Manglik" ? (
                                <div className="inline-flex items-center gap-2 rounded-2xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-amber-800">
                                    <AlertCircle size={20} className="text-amber-600" />
                                    <div>
                                        <div className="text-xs uppercase tracking-wider font-semibold text-amber-600">Result</div>
                                        <div className="text-sm font-bold">Anshik (Mild) Manglik</div>
                                    </div>
                                </div>
                            ) : (
                                <div className="inline-flex items-center gap-2 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-rose-800">
                                    <ShieldAlert size={20} className="text-rose-600" />
                                    <div>
                                        <div className="text-xs uppercase tracking-wider font-semibold text-rose-600">Result</div>
                                        <div className="text-sm font-bold">Purna (High) Manglik</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Cancellation Alert Callout if active */}
                    {result.isCancelled && result.cancellationReason && (
                        <div className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 p-4">
                            <div className="flex items-start gap-3">
                                <ShieldCheck className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-bold text-emerald-950">
                                        Vedic Cancellation (Apavada) Factor Active
                                    </h4>
                                    <p className="text-xs text-emerald-800 mt-0.5 leading-relaxed">
                                        {result.cancellationReason}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 3 Key Stats Grid */}
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase">
                                <Compass size={14} className="text-rose-500" /> Mars Placement
                            </div>
                            <div className="mt-1.5 text-lg font-bold text-slate-900">
                                House {result.marsHouse}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                                {result.marsHouse === 7 ? "Partnership / Kalatra Bhava" : result.marsHouse === 8 ? "Longevity / Mangalya Bhava" : result.marsHouse === 1 ? "Self & Personality / Lagna" : `Astrological Bhava ${result.marsHouse}`}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase">
                                <Flame size={14} className="text-rose-500" /> Dosha Severity
                            </div>
                            <div className="mt-1.5 text-lg font-bold text-slate-900">
                                {result.severity}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                                {result.severity === "High" ? "Needs mutual matching or remedies" : result.severity === "Low" ? "Mild planetary influence" : "Zero negative Martian affliction"}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase">
                                <ShieldCheck size={14} className="text-rose-500" /> Cancellation Active
                            </div>
                            <div className="mt-1.5 text-lg font-bold text-slate-900">
                                {result.isCancelled ? "Yes (Neutralized)" : "Standard Placement"}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                                {result.isCancelled ? "Apavada yogas active" : "Normal Vedic rules apply"}
                            </p>
                        </div>
                    </div>

                    {/* Summary & Relationship Impact */}
                    <div className="mt-6 space-y-4">
                        <div className="rounded-2xl border border-rose-100 bg-rose-50/30 p-4.5">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-800">
                                Planetary Analysis & Interpretation
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                                {result.summary}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/30 p-4.5">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                                Marriage & Relationship Dynamics
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                                {result.maritalImpact}
                            </p>
                        </div>
                    </div>

                    {/* Authentic Vedic Remedies */}
                    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
                        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            <Sparkles size={16} className="text-rose-600" />
                            Authentic Vedic Remedies & Harmonization Practices
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                            {result.remedies.map((remedy, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                                    <Check size={15} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                                    <span>{remedy}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
                        <button
                            type="button"
                            onClick={handleWhatsApp}
                            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4.5 py-2.5 text-xs font-semibold text-white shadow-md shadow-emerald-500/20 hover:bg-emerald-700 transition-colors cursor-pointer"
                        >
                            <MessageCircle size={15} />
                            Share on WhatsApp
                        </button>

                        <button
                            type="button"
                            onClick={handleCopy}
                            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                            {copied ? <Check size={14} className="text-emerald-600" /> : <Share2 size={14} />}
                            {copied ? "Result Copied!" : "Copy Result"}
                        </button>

                        <Link
                            href="/kundali-matching"
                            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-600 to-indigo-600 px-4.5 py-2.5 text-xs font-semibold text-white shadow-md shadow-rose-500/20 hover:opacity-95 transition-all ml-auto"
                        >
                            <Heart size={14} />
                            <span>Match 36 Gunas with Partner</span>
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
