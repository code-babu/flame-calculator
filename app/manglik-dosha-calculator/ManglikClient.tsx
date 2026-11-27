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
    AlertCircle,
    Loader2,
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
            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
                <form onSubmit={handleCalculate} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-3">
                        {/* Date of Birth Field */}
                        <div className="space-y-1.5 sm:col-span-1">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6d283d]">
                                <Calendar size={14} strokeWidth={1.5} className="text-[#be185d]" />
                                Date of Birth *
                            </label>
                            <input
                                type="date"
                                required
                                value={dob}
                                onChange={(e) => setDob(e.target.value)}
                                className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-3.5 py-3 text-sm text-[#260917] transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                        </div>

                        {/* Birth Time Field */}
                        <div className="space-y-1.5 sm:col-span-1">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6d283d]">
                                <Clock size={14} strokeWidth={1.5} className="text-[#be185d]" />
                                Birth Time (Optional)
                            </label>
                            <input
                                type="time"
                                value={birthTime}
                                onChange={(e) => setBirthTime(e.target.value)}
                                className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-3.5 py-3 text-sm text-[#260917] transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                            <p className="text-[11px] text-[#883d52]">Helps refine Ascendant / Lagna calculation</p>
                        </div>

                        {/* Name Field */}
                        <div className="space-y-1.5 sm:col-span-1">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6d283d]">
                                <User size={14} strokeWidth={1.5} className="text-[#be185d]" />
                                Name (Optional)
                            </label>
                            <input
                                type="text"
                                placeholder="Your Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-3.5 py-3 text-sm text-[#260917] placeholder:text-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row">
                        <button
                            type="submit"
                            disabled={isCalculating || !dob}
                            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#be185d] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-55 sm:flex-1"
                        >
                            {isCalculating ? (
                                <>
                                    <Loader2 size={16} strokeWidth={1.5} className="animate-spin" />
                                    <span>Calculating Planetary Mars Placement...</span>
                                </>
                            ) : (
                                <>
                                    <Flame size={17} strokeWidth={1.5} />
                                    <span>Check Manglik Dosha Now</span>
                                </>
                            )}
                        </button>

                        {(dob || result) && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#fecdd3] bg-[#fff5f6] px-4 py-3.5 text-xs font-semibold text-[#6d283d] transition-colors duration-200 hover:bg-[#ffe4e6] hover:text-[#260917] sm:w-auto"
                            >
                                <RotateCcw size={14} strokeWidth={1.5} />
                                Reset
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Result Card */}
            {result && (
                <div
                    id="manglik-result"
                    className="mt-8 scroll-mt-24 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8"
                >
                    {/* Header Badge */}
                    <div className="flex flex-col justify-between gap-4 border-b border-[#ffe4e6] pb-6 sm:flex-row sm:items-center">
                        <div>
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#be185d]">
                                <Sparkles size={14} strokeWidth={1.5} />
                                Vedic Kuja Dosha Kundali Analysis
                            </span>
                            <h2 className="font-serif-display mt-1 text-2xl font-semibold text-[#260917]">
                                {result.name}&apos;s Manglik Status
                            </h2>
                            <p className="tabular-nums mt-0.5 text-xs text-[#883d52]">
                                Date of Birth: <span className="font-medium text-[#260917]">{result.dob}</span>
                            </p>
                        </div>

                        {/* Status Badge */}
                        <div className="flex items-center">
                            {result.status === "Non-Manglik" ? (
                                <div className="inline-flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-emerald-800">
                                    <ShieldCheck size={20} strokeWidth={1.5} className="text-emerald-600" />
                                    <div>
                                        <div className="text-[11px] font-semibold text-emerald-600">Result</div>
                                        <div className="text-sm font-semibold">Non-Manglik (Safe)</div>
                                    </div>
                                </div>
                            ) : result.isCancelled ? (
                                <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#fde68a] bg-[#fffbeb] px-4 py-2.5 text-[#92400e]">
                                    <CheckCircle2 size={20} strokeWidth={1.5} className="text-[#b45309]" />
                                    <div>
                                        <div className="text-[11px] font-semibold text-[#b45309]">Result</div>
                                        <div className="text-sm font-semibold">Cancelled Manglik (Neutralized)</div>
                                    </div>
                                </div>
                            ) : result.status === "Anshik (Mild) Manglik" ? (
                                <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#fde68a] bg-[#fffbeb] px-4 py-2.5 text-[#92400e]">
                                    <AlertCircle size={20} strokeWidth={1.5} className="text-[#b45309]" />
                                    <div>
                                        <div className="text-[11px] font-semibold text-[#b45309]">Result</div>
                                        <div className="text-sm font-semibold">Anshik (Mild) Manglik</div>
                                    </div>
                                </div>
                            ) : (
                                <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#fecdd3] bg-[#fff1f2] px-4 py-2.5 text-[#9f1239]">
                                    <ShieldAlert size={20} strokeWidth={1.5} className="text-[#dc2626]" />
                                    <div>
                                        <div className="text-[11px] font-semibold text-[#dc2626]">Result</div>
                                        <div className="text-sm font-semibold">Purna (High) Manglik</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Cancellation Alert Callout if active */}
                    {result.isCancelled && result.cancellationReason && (
                        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                            <div className="flex items-start gap-3">
                                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" strokeWidth={1.5} />
                                <div>
                                    <h4 className="text-sm font-semibold text-emerald-950">
                                        Vedic Cancellation (Apavada) Factor Active
                                    </h4>
                                    <p className="mt-0.5 text-xs leading-relaxed text-emerald-800">
                                        {result.cancellationReason}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 3 Key Stats Grid */}
                    <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                        <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold text-[#883d52]">
                                <Compass size={14} strokeWidth={1.5} className="text-[#be185d]" />
                                Mars Placement
                            </div>
                            <div className="font-serif-display tabular-nums mt-1.5 text-lg font-semibold text-[#260917]">
                                House {result.marsHouse}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#6d283d]">
                                {result.marsHouse === 7
                                    ? "Partnership / Kalatra Bhava"
                                    : result.marsHouse === 8
                                    ? "Longevity / Mangalya Bhava"
                                    : result.marsHouse === 1
                                    ? "Self & Personality / Lagna"
                                    : `Astrological Bhava ${result.marsHouse}`}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold text-[#883d52]">
                                <Flame size={14} strokeWidth={1.5} className="text-[#be185d]" />
                                Dosha Severity
                            </div>
                            <div className="font-serif-display mt-1.5 text-lg font-semibold text-[#260917]">
                                {result.severity}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#6d283d]">
                                {result.severity === "High"
                                    ? "Needs mutual matching or remedies"
                                    : result.severity === "Low"
                                    ? "Mild planetary influence"
                                    : "Zero negative Martian affliction"}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4">
                            <div className="flex items-center gap-2 text-xs font-semibold text-[#883d52]">
                                <ShieldCheck size={14} strokeWidth={1.5} className="text-[#be185d]" />
                                Cancellation Active
                            </div>
                            <div className="font-serif-display mt-1.5 text-lg font-semibold text-[#260917]">
                                {result.isCancelled ? "Yes (Neutralized)" : "Standard Placement"}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#6d283d]">
                                {result.isCancelled ? "Apavada yogas active" : "Normal Vedic rules apply"}
                            </p>
                        </div>
                    </div>

                    {/* Summary & Relationship Impact */}
                    <div className="mt-6 space-y-4">
                        <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2]/70 p-4.5">
                            <h3 className="text-xs font-semibold text-[#9f1239]">
                                Planetary Analysis &amp; Interpretation
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#6d283d]">
                                {result.summary}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#ddd6fe] bg-[#f5f3ff]/70 p-4.5">
                            <h3 className="text-xs font-semibold text-[#5b21b6]">
                                Marriage &amp; Relationship Dynamics
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#6d283d]">
                                {result.maritalImpact}
                            </p>
                        </div>
                    </div>

                    {/* Authentic Vedic Remedies */}
                    <div className="mt-6 rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/50 p-5">
                        <h3 className="flex items-center gap-2 text-sm font-semibold text-[#260917]">
                            <Sparkles size={16} strokeWidth={1.5} className="text-[#be185d]" />
                            Authentic Vedic Remedies &amp; Harmonization Practices
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                            {result.remedies.map((remedy, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#6d283d]">
                                    <Check size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-emerald-600" />
                                    <span>{remedy}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#ffe4e6] pt-6">
                        <button
                            type="button"
                            onClick={handleWhatsApp}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#15803d] px-4.5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#166534]"
                        >
                            <MessageCircle size={15} strokeWidth={1.5} />
                            Share on WhatsApp
                        </button>

                        <button
                            type="button"
                            onClick={handleCopy}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#fecdd3] bg-white px-4 py-2.5 text-xs font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#fff5f6]"
                        >
                            {copied ? (
                                <Check size={14} strokeWidth={1.5} className="text-emerald-600" />
                            ) : (
                                <Share2 size={14} strokeWidth={1.5} />
                            )}
                            {copied ? "Copied" : "Copy Result"}
                        </button>

                        <Link
                            href="/kundali-matching"
                            className="ml-auto inline-flex items-center gap-2 rounded-xl bg-[#be185d] px-4.5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#9f1239]"
                        >
                            <Heart size={14} strokeWidth={1.5} />
                            <span>Match 36 Gunas with Partner</span>
                            <ArrowRight size={14} strokeWidth={1.5} />
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
