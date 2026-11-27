"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Sparkles,
    Calendar,
    Clock,
    User,
    Moon,
    Heart,
    MessageCircle,
    Share2,
    Check,
    RotateCcw,
    Gem,
    ArrowRight,
    Loader2,
} from "lucide-react";
import { calculateNakshatra, NakshatraDetails } from "@/lib/nakshatra";

export function NakshatraClient() {
    const [dob, setDob] = useState("");
    const [birthTime, setBirthTime] = useState("");
    const [name, setName] = useState("");
    const [isCalculating, setIsCalculating] = useState(false);
    const [result, setResult] = useState<NakshatraDetails | null>(null);
    const [copied, setCopied] = useState(false);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!dob && !name) return;

        setIsCalculating(true);
        setTimeout(() => {
            const res = calculateNakshatra(dob, birthTime, name);
            setResult(res);
            setIsCalculating(false);
            setTimeout(() => {
                document.getElementById("nakshatra-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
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
            {/* Form Card */}
            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
                <form onSubmit={handleCalculate} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-3">
                        {/* DOB Field */}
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
                        </div>

                        {/* Name Field */}
                        <div className="space-y-1.5 sm:col-span-1">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6d283d]">
                                <User size={14} strokeWidth={1.5} className="text-[#be185d]" />
                                Full Name (Optional)
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Aryan, Sneha"
                                className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-3.5 py-3 text-sm text-[#260917] placeholder:text-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                        </div>
                    </div>

                    <p className="text-center text-xs text-[#883d52]">
                        Calculates Sidereal Moon Longitude via Vedic Lahiri Ayanamsha (Chitra Paksha)
                    </p>

                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="w-full cursor-pointer rounded-xl bg-[#be185d] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-65 sm:text-base"
                    >
                        {isCalculating ? (
                            <span className="inline-flex items-center gap-2">
                                <Loader2 className="animate-spin" size={16} strokeWidth={1.5} />
                                Calculating Birth Star...
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-2">
                                <Moon size={16} strokeWidth={1.5} />
                                Find My Janma Nakshatra (Birth Star)
                            </span>
                        )}
                    </button>
                </form>
            </div>

            {/* Results Display */}
            {result && (
                <div id="nakshatra-result" className="mt-8 scroll-mt-24 space-y-6">
                    {/* Hero Result Banner */}
                    <div className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-center text-white sm:p-8">
                        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-rose-200/20 bg-[#340e21]/90 px-3.5 py-1 text-xs font-medium text-[#fda4af]">
                            <Sparkles size={13} strokeWidth={1.5} />
                            Your Vedic Birth Star
                        </div>

                        <h3 className="font-serif-display text-3xl font-semibold text-white sm:text-4xl">
                            {result.name} Nakshatra
                        </h3>

                        <div className="tabular-nums mt-1 text-base font-semibold text-[#fbbf24] sm:text-lg">
                            {result.sanskritName} &bull; Pada {result.pada}
                        </div>

                        <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-rose-100/85 sm:text-sm">
                            Governed by <strong className="text-white">{result.rashiLord}</strong> (Ruling Planet) and deity{" "}
                            <strong className="text-white">{result.deity}</strong>. Symbolized by the sacred{" "}
                            <strong className="text-white">{result.symbol}</strong>.
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={handleWhatsApp}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#15803d] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#166534] sm:text-sm"
                            >
                                <MessageCircle size={16} strokeWidth={1.5} />
                                Share Nakshatra on WhatsApp
                            </button>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-200/20 bg-[#340e21] px-3.5 py-2.5 text-xs font-semibold text-rose-100 transition-colors duration-200 hover:bg-[#4c1630] sm:text-sm"
                            >
                                {copied ? (
                                    <Check size={15} strokeWidth={1.5} className="text-emerald-400" />
                                ) : (
                                    <Share2 size={15} strokeWidth={1.5} />
                                )}
                                {copied ? "Copied" : "Copy Details"}
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-rose-200/20 bg-[#340e21] px-3 py-2.5 text-xs font-semibold text-rose-100 transition-colors duration-200 hover:bg-[#4c1630] sm:text-sm"
                            >
                                <RotateCcw size={14} strokeWidth={1.5} />
                                Reset
                            </button>
                        </div>
                    </div>

                    {/* Astrological Core Grid */}
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="rounded-2xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                            <span className="block text-[11px] font-medium text-[#883d52]">Moon Sign (Rashi)</span>
                            <span className="font-serif-display mt-0.5 block text-lg font-semibold text-[#260917]">{result.rashi}</span>
                            <span className="text-xs font-medium text-[#1d4ed8]">Lord: {result.rashiLord}</span>
                        </div>

                        <div className="rounded-2xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                            <span className="block text-[11px] font-medium text-[#883d52]">Cosmic Gana</span>
                            <span className="font-serif-display mt-0.5 block text-lg font-semibold text-[#260917]">{result.gana} Gana</span>
                            <span className="text-xs font-medium text-[#6d28d9]">Temperament type</span>
                        </div>

                        <div className="rounded-2xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                            <span className="block text-[11px] font-medium text-[#883d52]">Yoni Animal</span>
                            <span className="font-serif-display mt-0.5 block text-lg font-semibold text-[#260917]">{result.yoni}</span>
                            <span className="text-xs font-medium text-[#be185d]">Enemy: {result.yoniEnemy}</span>
                        </div>

                        <div className="rounded-2xl border border-[#fecdd3] bg-white p-4 shadow-xs">
                            <span className="block text-[11px] font-medium text-[#883d52]">Vedic Nadi</span>
                            <span className="font-serif-display mt-0.5 block text-lg font-semibold text-[#260917]">{result.nadi} Nadi</span>
                            <span className="text-xs font-medium text-emerald-700">Health &amp; Progeny</span>
                        </div>
                    </div>

                    {/* Lucky Elements Box */}
                    <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-5">
                        <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-[#260917]">
                            <Gem size={15} strokeWidth={1.5} className="text-[#be185d]" />
                            Auspicious Life Attributes
                        </h4>
                        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-3">
                                <span className="block text-[#883d52]">Lucky Gemstone</span>
                                <span className="font-semibold text-[#260917]">{result.luckyGemstone}</span>
                            </div>
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-3">
                                <span className="block text-[#883d52]">Lucky Color</span>
                                <span className="font-semibold text-[#260917]">{result.luckyColor}</span>
                            </div>
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-3">
                                <span className="block text-[#883d52]">Lucky Day</span>
                                <span className="font-semibold text-[#260917]">{result.luckyDay}</span>
                            </div>
                            <div className="rounded-xl border border-[#fecdd3] bg-white p-3">
                                <span className="block text-[#883d52]">Element</span>
                                <span className="font-semibold text-[#260917]">{result.element}</span>
                            </div>
                        </div>
                    </div>

                    {/* Personality & Marriage Insights */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2.5 rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                            <h4 className="flex items-center gap-1.5 text-sm font-semibold text-[#260917]">
                                <Sparkles size={15} strokeWidth={1.5} className="text-[#b45309]" />
                                Key Personality Traits
                            </h4>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {result.keyTraits.map((t, idx) => (
                                    <span
                                        key={idx}
                                        className="rounded-lg border border-[#fecdd3] bg-[#fff5f6] px-2.5 py-1 text-xs font-medium text-[#6d283d]"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <div className="pt-2 text-xs text-[#6d283d]">
                                <strong className="font-semibold text-[#260917]">Career Affinities:</strong>{" "}
                                {result.careerAffinities.join(", ")}
                            </div>
                        </div>

                        <div className="space-y-2 rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-5 shadow-xs">
                            <h4 className="flex items-center gap-1.5 text-sm font-semibold text-[#9f1239]">
                                <Heart size={15} strokeWidth={1.5} className="text-[#be185d]" />
                                Marriage &amp; Matchmaking Advice
                            </h4>
                            <p className="text-xs leading-relaxed text-[#6d283d]">
                                {result.marriageAdvice}
                            </p>
                            <div className="pt-2">
                                <Link
                                    href="/kundali-matching"
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                                >
                                    Test 36 Gunas Compatibility with Partner
                                    <ArrowRight size={13} strokeWidth={1.5} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
