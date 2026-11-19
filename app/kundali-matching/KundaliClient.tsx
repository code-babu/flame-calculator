"use client";

import { useState } from "react";
import { 
    Sparkles, 
    Heart, 
    Share2, 
    RotateCcw, 
    ShieldCheck, 
    AlertTriangle, 
    CheckCircle2, 
    ChevronDown, 
    ChevronUp, 
    Calendar, 
    User,
    Compass,
    MessageCircle
} from "lucide-react";
import { calculateKundaliMatching, KundaliMatchingResult } from "@/lib/kundali";

export function KundaliClient() {
    const [groomName, setGroomName] = useState("");
    const [brideName, setBrideName] = useState("");
    const [groomDob, setGroomDob] = useState("");
    const [brideDob, setBrideDob] = useState("");
    const [showDobInputs, setShowDobInputs] = useState(false);
    const [isCalculating, setIsCalculating] = useState(false);
    const [result, setResult] = useState<KundaliMatchingResult | null>(null);
    const [showAllGunas, setShowAllGunas] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!groomName.trim() || !brideName.trim()) return;

        setIsCalculating(true);
        setTimeout(() => {
            const res = calculateKundaliMatching(
                groomName, 
                brideName, 
                showDobInputs ? groomDob : undefined, 
                showDobInputs ? brideDob : undefined
            );
            setResult(res);
            setIsCalculating(false);
            // Smooth scroll to result
            setTimeout(() => {
                document.getElementById("kundali-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }, 500);
    };

    const handleReset = () => {
        setGroomName("");
        setBrideName("");
        setGroomDob("");
        setBrideDob("");
        setResult(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleWhatsAppShare = () => {
        if (!result) return;
        const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(result.shareText)}`;
        window.open(url, "_blank");
    };

    const handleCopy = () => {
        if (!result) return;
        navigator.clipboard.writeText(result.shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    return (
        <div className="w-full">
            {/* Input Form Card */}
            <div className="rounded-3xl border border-rose-100 bg-gradient-to-b from-white to-rose-50/30 p-6 shadow-xl shadow-rose-100/30 sm:p-8">
                <form onSubmit={handleCalculate} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        {/* Groom Field */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                                <User size={16} className="text-blue-500" /> Groom&apos;s Name (वर का नाम)
                            </label>
                            <input
                                type="text"
                                required
                                value={groomName}
                                onChange={(e) => setGroomName(e.target.value)}
                                placeholder="e.g. Rahul, Aditya"
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:outline-none focus:ring-4 focus:ring-rose-500/10 transition-all text-base"
                            />
                            {showDobInputs && (
                                <div className="pt-2">
                                    <label className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                                        <Calendar size={13} className="text-blue-500" /> Groom&apos;s Date of Birth (Optional)
                                    </label>
                                    <input
                                        type="date"
                                        value={groomDob}
                                        onChange={(e) => setGroomDob(e.target.value)}
                                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-rose-500 focus:outline-none"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Bride Field */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                                <User size={16} className="text-rose-500" /> Bride&apos;s Name (वधू का नाम)
                            </label>
                            <input
                                type="text"
                                required
                                value={brideName}
                                onChange={(e) => setBrideName(e.target.value)}
                                placeholder="e.g. Priya, Ananya"
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:outline-none focus:ring-4 focus:ring-rose-500/10 transition-all text-base"
                            />
                            {showDobInputs && (
                                <div className="pt-2">
                                    <label className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                                        <Calendar size={13} className="text-rose-500" /> Bride&apos;s Date of Birth (Optional)
                                    </label>
                                    <input
                                        type="date"
                                        value={brideDob}
                                        onChange={(e) => setBrideDob(e.target.value)}
                                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-rose-500 focus:outline-none"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* DOB Toggle */}
                    <div className="flex items-center justify-between border-t border-rose-100/60 pt-4 text-xs">
                        <button
                            type="button"
                            onClick={() => setShowDobInputs(!showDobInputs)}
                            className="inline-flex items-center gap-1.5 text-rose-600 font-medium hover:underline"
                        >
                            <Calendar size={14} />
                            {showDobInputs ? "Hide Date of Birth (Use Name Only)" : "+ Add Date of Birth for higher precision"}
                        </button>
                        <span className="text-slate-400 hidden sm:inline">100% Free Vedic Ashtakoota</span>
                    </div>

                    {/* Submit CTA */}
                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="w-full relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 py-4 px-6 text-center font-poppins text-base font-semibold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-[1.01] hover:shadow-xl active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                    >
                        {isCalculating ? (
                            <span className="inline-flex items-center gap-2">
                                <Sparkles className="animate-spin" size={18} /> Calculating 36 Gunas...
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-2">
                                <Heart size={18} className="fill-white" /> Check Kundali Matching Score (36 Gunas)
                            </span>
                        )}
                    </button>
                </form>
            </div>

            {/* Result Display */}
            {result && (
                <div id="kundali-result" className="mt-8 space-y-6 scroll-mt-20">
                    {/* Main Score Banner */}
                    <div className="relative overflow-hidden rounded-3xl border border-rose-200 bg-gradient-to-br from-white via-rose-50/50 to-pink-50 p-6 sm:p-8 shadow-xl text-center">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold text-rose-700 mb-3">
                            <Sparkles size={13} /> Vedic Ashtakoota Match Score
                        </div>

                        <div className="flex items-center justify-center gap-2 text-3xl sm:text-5xl font-extrabold font-poppins text-slate-900 my-2">
                            <span className={result.totalScore >= 25 ? "text-emerald-600" : result.totalScore >= 18 ? "text-amber-600" : "text-rose-600"}>
                                {result.totalScore}
                            </span>
                            <span className="text-2xl sm:text-3xl font-bold text-slate-400">/ 36 Gunas</span>
                        </div>

                        <div className="inline-block rounded-xl px-4 py-1.5 text-sm font-bold tracking-wide mt-1 uppercase"
                            style={{
                                backgroundColor: result.totalScore >= 25 ? "#ecfdf5" : result.totalScore >= 18 ? "#fffbeb" : "#fff1f2",
                                color: result.totalScore >= 25 ? "#047857" : result.totalScore >= 18 ? "#b45309" : "#be123c",
                                border: `1px solid ${result.totalScore >= 25 ? "#a7f3d0" : result.totalScore >= 18 ? "#fde68a" : "#fecdd3"}`
                            }}
                        >
                            {result.matchGrade}
                        </div>

                        <h3 className="mt-4 font-poppins text-lg sm:text-xl font-bold text-slate-800">
                            {result.headline}
                        </h3>

                        <p className="mt-2 mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
                            {result.summary}
                        </p>

                        {/* WhatsApp Viral Sharing CTAs */}
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <button
                                onClick={handleWhatsAppShare}
                                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition-all cursor-pointer"
                            >
                                <MessageCircle size={18} /> Share Verdict to WhatsApp
                            </button>
                            <button
                                onClick={handleCopy}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
                            >
                                <Share2 size={16} /> {copied ? "Copied!" : "Copy Result"}
                            </button>
                            <button
                                onClick={handleReset}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
                            >
                                <RotateCcw size={16} /> Match Another
                            </button>
                        </div>
                    </div>

                    {/* Astrological Profile Cards */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        {/* Groom Profile */}
                        <div className="rounded-2xl border border-blue-100 bg-blue-50/30 p-5">
                            <div className="flex items-center gap-2 font-poppins font-bold text-blue-900 text-sm mb-3">
                                <Compass size={16} className="text-blue-600" /> Groom: {result.groom.name}
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="rounded-lg bg-white p-2 border border-blue-100">
                                    <span className="text-slate-400 block">Janma Nakshatra</span>
                                    <span className="font-semibold text-slate-800">{result.groom.nakshatra.name}</span>
                                </div>
                                <div className="rounded-lg bg-white p-2 border border-blue-100">
                                    <span className="text-slate-400 block">Moon Sign (Rashi)</span>
                                    <span className="font-semibold text-slate-800">{result.groom.rashi}</span>
                                </div>
                                <div className="rounded-lg bg-white p-2 border border-blue-100">
                                    <span className="text-slate-400 block">Gana (Nature)</span>
                                    <span className="font-semibold text-slate-800">{result.groom.gana}</span>
                                </div>
                                <div className="rounded-lg bg-white p-2 border border-blue-100">
                                    <span className="text-slate-400 block">Nadi (Health/Gene)</span>
                                    <span className="font-semibold text-slate-800">{result.groom.nadi}</span>
                                </div>
                            </div>
                        </div>

                        {/* Bride Profile */}
                        <div className="rounded-2xl border border-rose-100 bg-rose-50/30 p-5">
                            <div className="flex items-center gap-2 font-poppins font-bold text-rose-900 text-sm mb-3">
                                <Compass size={16} className="text-rose-600" /> Bride: {result.bride.name}
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="rounded-lg bg-white p-2 border border-rose-100">
                                    <span className="text-slate-400 block">Janma Nakshatra</span>
                                    <span className="font-semibold text-slate-800">{result.bride.nakshatra.name}</span>
                                </div>
                                <div className="rounded-lg bg-white p-2 border border-rose-100">
                                    <span className="text-slate-400 block">Moon Sign (Rashi)</span>
                                    <span className="font-semibold text-slate-800">{result.bride.rashi}</span>
                                </div>
                                <div className="rounded-lg bg-white p-2 border border-rose-100">
                                    <span className="text-slate-400 block">Gana (Nature)</span>
                                    <span className="font-semibold text-slate-800">{result.bride.gana}</span>
                                </div>
                                <div className="rounded-lg bg-white p-2 border border-rose-100">
                                    <span className="text-slate-400 block">Nadi (Health/Gene)</span>
                                    <span className="font-semibold text-slate-800">{result.bride.nadi}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Dosha Status Alerts */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                        <h4 className="font-poppins font-bold text-slate-900 text-sm flex items-center gap-1.5">
                            <ShieldCheck size={16} className="text-amber-500" /> Critical Kundali Dosha Analysis
                        </h4>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {result.doshas.map((d, i) => (
                                <div 
                                    key={i} 
                                    className={`rounded-xl p-3.5 border text-xs ${
                                        d.present 
                                            ? "border-rose-200 bg-rose-50/40 text-rose-900" 
                                            : "border-emerald-200 bg-emerald-50/40 text-emerald-900"
                                    }`}
                                >
                                    <div className="flex items-center justify-between font-semibold mb-1">
                                        <span className="flex items-center gap-1">
                                            {d.present ? <AlertTriangle size={14} className="text-rose-600" /> : <CheckCircle2 size={14} className="text-emerald-600" />}
                                            {d.name}
                                        </span>
                                        <span className="text-[11px] px-2 py-0.5 rounded-full font-bold"
                                            style={{
                                                backgroundColor: d.present ? "#ffe4e6" : "#d1fae5",
                                                color: d.present ? "#9f1239" : "#065f46"
                                            }}
                                        >
                                            {d.present ? "Dosha Present" : "Clear (No Dosha)"}
                                        </span>
                                    </div>
                                    <p className="text-slate-600 mt-1 leading-relaxed">{d.description}</p>
                                    {d.present && (
                                        <p className="mt-2 text-rose-700 font-medium text-[11px]">
                                            💡 Remedy: {d.remedy}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Ashtakoota 8 Gunas Breakdown Table */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="font-poppins font-bold text-slate-900 text-sm flex items-center gap-1.5">
                                <Sparkles size={16} className="text-purple-500" /> 8 Gunas Ashtakoota Breakdown
                            </h4>
                            <button
                                type="button"
                                onClick={() => setShowAllGunas(!showAllGunas)}
                                className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1"
                            >
                                {showAllGunas ? "Collapse" : "View All 8 Gunas"}
                                {showAllGunas ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50/50">
                                        <th className="py-2.5 px-3">Koota</th>
                                        <th className="py-2.5 px-3">Max</th>
                                        <th className="py-2.5 px-3">Obtained</th>
                                        <th className="py-2.5 px-3">Governs</th>
                                        <th className="py-2.5 px-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {(showAllGunas ? result.gunas : result.gunas.slice(0, 4)).map((g, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                                            <td className="py-2.5 px-3 font-semibold text-slate-800">
                                                {g.name} <span className="text-[10px] text-slate-400">({g.sanskritName})</span>
                                            </td>
                                            <td className="py-2.5 px-3 text-slate-500">{g.maxScore}</td>
                                            <td className="py-2.5 px-3 font-bold text-slate-900">{g.score}</td>
                                            <td className="py-2.5 px-3 text-slate-600">{g.area}</td>
                                            <td className="py-2.5 px-3">
                                                <span className={`inline-block rounded-md px-2 py-0.5 font-semibold text-[10px] ${
                                                    g.status === "Good" 
                                                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200" 
                                                        : g.status === "Average" 
                                                        ? "bg-amber-50 text-amber-700 border border-amber-200" 
                                                        : "bg-rose-50 text-rose-700 border border-rose-200"
                                                }`}>
                                                    {g.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {!showAllGunas && (
                            <button
                                onClick={() => setShowAllGunas(true)}
                                className="mt-3 w-full text-center text-xs text-slate-500 hover:text-slate-800 font-medium py-1.5 rounded-lg border border-dashed border-slate-200"
                            >
                                + Show remaining 4 Gunas (Graha Maitri, Gana, Bhakoot, Nadi)
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
