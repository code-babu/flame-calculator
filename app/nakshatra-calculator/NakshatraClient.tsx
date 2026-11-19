"use client";

import { useState } from "react";
import Link from "next/link";
import { 
    Sparkles, 
    Calendar, 
    Clock, 
    User, 
    Compass, 
    Moon, 
    ShieldCheck, 
    Heart, 
    MessageCircle, 
    Share2, 
    Check, 
    RotateCcw,
    Gem,
    ArrowRight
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
            <div className="rounded-3xl border border-indigo-100 bg-gradient-to-b from-white via-indigo-50/20 to-purple-50/30 p-6 shadow-xl shadow-indigo-100/30 sm:p-8">
                <form onSubmit={handleCalculate} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-3">
                        {/* DOB Field */}
                        <div className="space-y-1.5 sm:col-span-1">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 uppercase tracking-wider">
                                <Calendar size={14} className="text-indigo-600" /> Date of Birth *
                            </label>
                            <input
                                type="date"
                                required
                                value={dob}
                                onChange={(e) => setDob(e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 text-sm"
                            />
                        </div>

                        {/* Birth Time Field */}
                        <div className="space-y-1.5 sm:col-span-1">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 uppercase tracking-wider">
                                <Clock size={14} className="text-indigo-600" /> Birth Time (Optional)
                            </label>
                            <input
                                type="time"
                                value={birthTime}
                                onChange={(e) => setBirthTime(e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 text-sm"
                            />
                        </div>

                        {/* Name Field */}
                        <div className="space-y-1.5 sm:col-span-1">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 uppercase tracking-wider">
                                <User size={14} className="text-indigo-600" /> Full Name (Optional)
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Aryan, Sneha"
                                className="w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 text-sm"
                            />
                        </div>
                    </div>

                    <p className="text-xs text-slate-400 text-center">
                        Calculates Sidereal Moon Longitude via Vedic Lahiri Ayanamsha (Chitra Paksha)
                    </p>

                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-3.5 px-6 font-poppins text-sm sm:text-base font-semibold text-white shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:scale-[1.01] transition-all cursor-pointer disabled:opacity-70"
                    >
                        {isCalculating ? (
                            <span className="inline-flex items-center gap-2">
                                <Sparkles className="animate-spin" size={16} /> Calculating Birth Star...
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-2">
                                <Moon size={16} /> Find My Janma Nakshatra (Birth Star)
                            </span>
                        )}
                    </button>
                </form>
            </div>

            {/* Results Display */}
            {result && (
                <div id="nakshatra-result" className="mt-8 space-y-6 scroll-mt-20">
                    {/* Hero Result Banner */}
                    <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/40 p-6 sm:p-8 text-center shadow-xl">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-semibold text-indigo-700 mb-2">
                            <Sparkles size={13} /> Your Vedic Birth Star
                        </div>

                        <h3 className="font-poppins text-3xl sm:text-4xl font-extrabold text-slate-900">
                            {result.name} Nakshatra
                        </h3>

                        <div className="text-base sm:text-lg font-bold text-indigo-600 mt-1">
                            {result.sanskritName} &bull; Pada {result.pada}
                        </div>

                        <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
                            Governed by <strong>{result.rashiLord}</strong> (Ruling Planet) and deity <strong>{result.deity}</strong>. Symbolized by the sacred <strong>{result.symbol}</strong>.
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                            <button
                                onClick={handleWhatsApp}
                                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-emerald-700 transition-all cursor-pointer"
                            >
                                <MessageCircle size={16} /> Share Nakshatra on WhatsApp
                            </button>
                            <button
                                onClick={handleCopy}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
                            >
                                {copied ? <Check size={15} className="text-emerald-600" /> : <Share2 size={15} />}
                                {copied ? "Copied!" : "Copy Details"}
                            </button>
                            <button
                                onClick={handleReset}
                                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-500 hover:bg-slate-50 transition-all cursor-pointer"
                            >
                                <RotateCcw size={14} /> Reset
                            </button>
                        </div>
                    </div>

                    {/* Astrological Core Grid */}
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                            <span className="text-slate-400 text-[11px] uppercase font-semibold block">Moon Sign (Rashi)</span>
                            <span className="font-poppins text-lg font-bold text-slate-900 block mt-0.5">{result.rashi}</span>
                            <span className="text-xs text-indigo-600 font-medium">Lord: {result.rashiLord}</span>
                        </div>

                        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                            <span className="text-slate-400 text-[11px] uppercase font-semibold block">Cosmic Gana</span>
                            <span className="font-poppins text-lg font-bold text-slate-900 block mt-0.5">{result.gana} Gana</span>
                            <span className="text-xs text-purple-600 font-medium">Temperament type</span>
                        </div>

                        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                            <span className="text-slate-400 text-[11px] uppercase font-semibold block">Yoni Animal</span>
                            <span className="font-poppins text-lg font-bold text-slate-900 block mt-0.5">{result.yoni}</span>
                            <span className="text-xs text-rose-600 font-medium">Enemy: {result.yoniEnemy}</span>
                        </div>

                        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                            <span className="text-slate-400 text-[11px] uppercase font-semibold block">Vedic Nadi</span>
                            <span className="font-poppins text-lg font-bold text-slate-900 block mt-0.5">{result.nadi} Nadi</span>
                            <span className="text-xs text-emerald-600 font-medium">Health &amp; Progeny</span>
                        </div>
                    </div>

                    {/* Lucky Elements Box */}
                    <div className="rounded-2xl border border-indigo-100 bg-indigo-50/30 p-5">
                        <h4 className="font-poppins font-bold text-indigo-950 text-sm flex items-center gap-1.5 mb-3">
                            <Gem size={15} className="text-indigo-600" /> Auspicious Life Attributes
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                            <div className="bg-white rounded-xl p-3 border border-indigo-100/60">
                                <span className="text-slate-400 block">Lucky Gemstone</span>
                                <span className="font-bold text-slate-900">{result.luckyGemstone}</span>
                            </div>
                            <div className="bg-white rounded-xl p-3 border border-indigo-100/60">
                                <span className="text-slate-400 block">Lucky Color</span>
                                <span className="font-bold text-slate-900">{result.luckyColor}</span>
                            </div>
                            <div className="bg-white rounded-xl p-3 border border-indigo-100/60">
                                <span className="text-slate-400 block">Lucky Day</span>
                                <span className="font-bold text-slate-900">{result.luckyDay}</span>
                            </div>
                            <div className="bg-white rounded-xl p-3 border border-indigo-100/60">
                                <span className="text-slate-400 block">Element</span>
                                <span className="font-bold text-slate-900">{result.element}</span>
                            </div>
                        </div>
                    </div>

                    {/* Personality & Marriage Insights */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2.5">
                            <h4 className="font-poppins font-bold text-slate-900 text-sm flex items-center gap-1.5">
                                <Sparkles size={15} className="text-amber-500" /> Key Personality Traits
                            </h4>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {result.keyTraits.map((t, idx) => (
                                    <span key={idx} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <div className="pt-2 text-xs text-slate-600">
                                <strong className="text-slate-800">Career Affinities:</strong> {result.careerAffinities.join(", ")}
                            </div>
                        </div>

                        <div className="rounded-2xl border border-rose-100 bg-rose-50/30 p-5 shadow-sm space-y-2">
                            <h4 className="font-poppins font-bold text-rose-950 text-sm flex items-center gap-1.5">
                                <Heart size={15} className="text-rose-600" /> Marriage &amp; Matchmaking Advice
                            </h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                {result.marriageAdvice}
                            </p>
                            <div className="pt-2">
                                <Link
                                    href="/kundali-matching"
                                    className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-700 underline underline-offset-4"
                                >
                                    Test 36 Gunas Compatibility with Partner <ArrowRight size={13} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
