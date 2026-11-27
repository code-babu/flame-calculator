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
    MessageCircle,
    Loader2,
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
            setTimeout(() => {
                document.getElementById("kundali-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }, 450);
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
            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
                <form onSubmit={handleCalculate} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        {/* Groom Field */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-semibold text-[#260917]">
                                <User size={16} strokeWidth={1.5} className="text-[#1d4ed8]" />
                                Groom&apos;s Name (वर का नाम)
                            </label>
                            <input
                                type="text"
                                required
                                value={groomName}
                                onChange={(e) => setGroomName(e.target.value)}
                                placeholder="e.g. Rahul, Aditya"
                                className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-base text-[#260917] placeholder:text-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                            {showDobInputs && (
                                <div className="pt-2">
                                    <label className="flex items-center gap-1.5 text-xs font-medium text-[#6d283d]">
                                        <Calendar size={13} strokeWidth={1.5} className="text-[#1d4ed8]" />
                                        Groom&apos;s Date of Birth (Optional)
                                    </label>
                                    <input
                                        type="date"
                                        value={groomDob}
                                        onChange={(e) => setGroomDob(e.target.value)}
                                        className="mt-1 w-full rounded-xl border border-[#fecdd3] bg-white px-3 py-2 text-xs text-[#260917] focus:border-[#be185d] focus:outline-none"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Bride Field */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-semibold text-[#260917]">
                                <User size={16} strokeWidth={1.5} className="text-[#be185d]" />
                                Bride&apos;s Name (वधू का नाम)
                            </label>
                            <input
                                type="text"
                                required
                                value={brideName}
                                onChange={(e) => setBrideName(e.target.value)}
                                placeholder="e.g. Priya, Ananya"
                                className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-base text-[#260917] placeholder:text-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                            {showDobInputs && (
                                <div className="pt-2">
                                    <label className="flex items-center gap-1.5 text-xs font-medium text-[#6d283d]">
                                        <Calendar size={13} strokeWidth={1.5} className="text-[#be185d]" />
                                        Bride&apos;s Date of Birth (Optional)
                                    </label>
                                    <input
                                        type="date"
                                        value={brideDob}
                                        onChange={(e) => setBrideDob(e.target.value)}
                                        className="mt-1 w-full rounded-xl border border-[#fecdd3] bg-white px-3 py-2 text-xs text-[#260917] focus:border-[#be185d] focus:outline-none"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* DOB Toggle */}
                    <div className="flex items-center justify-between border-t border-[#ffe4e6] pt-4 text-xs">
                        <button
                            type="button"
                            onClick={() => setShowDobInputs(!showDobInputs)}
                            className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#be185d] hover:text-[#9f1239] hover:underline"
                        >
                            <Calendar size={14} strokeWidth={1.5} />
                            {showDobInputs ? "Hide Date of Birth (Use Name Only)" : "Add Date of Birth for higher precision"}
                        </button>
                        <span className="hidden text-[#883d52] sm:inline">100% Free Vedic Ashtakoota</span>
                    </div>

                    {/* Submit CTA */}
                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="w-full cursor-pointer rounded-xl bg-[#be185d] px-6 py-4 text-center text-base font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                        {isCalculating ? (
                            <span className="inline-flex items-center gap-2">
                                <Loader2 className="animate-spin" size={18} strokeWidth={1.5} />
                                Calculating 36 Gunas...
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-2">
                                <Heart size={18} strokeWidth={1.5} className="fill-white" />
                                Check Kundali Matching Score (36 Gunas)
                            </span>
                        )}
                    </button>
                </form>
            </div>

            {/* Result Display */}
            {result && (
                <div id="kundali-result" className="mt-8 scroll-mt-24 space-y-6">
                    {/* Main Score Banner */}
                    <div className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-center text-white sm:p-8">
                        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-rose-200/20 bg-[#340e21]/90 px-3.5 py-1 text-xs font-medium text-[#fda4af]">
                            <Sparkles size={13} strokeWidth={1.5} />
                            Vedic Ashtakoota Match Score
                        </div>

                        <div className="font-serif-display tabular-nums my-2 flex items-center justify-center gap-2 text-4xl font-semibold text-white sm:text-5xl">
                            <span
                                className={
                                    result.totalScore >= 25
                                        ? "text-emerald-300"
                                        : result.totalScore >= 18
                                        ? "text-[#fbbf24]"
                                        : "text-[#fb7185]"
                                }
                            >
                                {result.totalScore}
                            </span>
                            <span className="text-2xl font-medium text-rose-200/70 sm:text-3xl">/ 36 Gunas</span>
                        </div>

                        <div
                            className="mt-1 inline-block rounded-full px-4 py-1 text-xs font-semibold"
                            style={{
                                backgroundColor:
                                    result.totalScore >= 25 ? "#ecfdf5" : result.totalScore >= 18 ? "#fffbeb" : "#fff1f2",
                                color:
                                    result.totalScore >= 25 ? "#047857" : result.totalScore >= 18 ? "#b45309" : "#be123c",
                            }}
                        >
                            {result.matchGrade}
                        </div>

                        <h3 className="font-serif-display mt-4 text-lg font-semibold text-white sm:text-xl">
                            {result.headline}
                        </h3>

                        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-rose-100/85">
                            {result.summary}
                        </p>

                        {/* Sharing CTAs */}
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={handleWhatsAppShare}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#15803d] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#166534]"
                            >
                                <MessageCircle size={18} strokeWidth={1.5} />
                                Share Verdict to WhatsApp
                            </button>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-200/20 bg-[#340e21] px-4 py-3 text-sm font-semibold text-rose-100 transition-colors duration-200 hover:bg-[#4c1630]"
                            >
                                <Share2 size={16} strokeWidth={1.5} />
                                {copied ? "Copied" : "Copy Result"}
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-200/20 bg-[#340e21] px-4 py-3 text-sm font-semibold text-rose-100 transition-colors duration-200 hover:bg-[#4c1630]"
                            >
                                <RotateCcw size={16} strokeWidth={1.5} />
                                Match Another
                            </button>
                        </div>
                    </div>

                    {/* Astrological Profile Cards */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        {/* Groom Profile */}
                        <div className="rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-5">
                            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#1e3a8a]">
                                <Compass size={16} strokeWidth={1.5} className="text-[#1d4ed8]" />
                                Groom: {result.groom.name}
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="rounded-xl border border-[#bfdbfe] bg-white p-2.5">
                                    <span className="block text-[#883d52]">Janma Nakshatra</span>
                                    <span className="font-semibold text-[#260917]">{result.groom.nakshatra.name}</span>
                                </div>
                                <div className="rounded-xl border border-[#bfdbfe] bg-white p-2.5">
                                    <span className="block text-[#883d52]">Moon Sign (Rashi)</span>
                                    <span className="font-semibold text-[#260917]">{result.groom.rashi}</span>
                                </div>
                                <div className="rounded-xl border border-[#bfdbfe] bg-white p-2.5">
                                    <span className="block text-[#883d52]">Gana (Nature)</span>
                                    <span className="font-semibold text-[#260917]">{result.groom.gana}</span>
                                </div>
                                <div className="rounded-xl border border-[#bfdbfe] bg-white p-2.5">
                                    <span className="block text-[#883d52]">Nadi (Health/Gene)</span>
                                    <span className="font-semibold text-[#260917]">{result.groom.nadi}</span>
                                </div>
                            </div>
                        </div>

                        {/* Bride Profile */}
                        <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-5">
                            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#9f1239]">
                                <Compass size={16} strokeWidth={1.5} className="text-[#be185d]" />
                                Bride: {result.bride.name}
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="rounded-xl border border-[#fecdd3] bg-white p-2.5">
                                    <span className="block text-[#883d52]">Janma Nakshatra</span>
                                    <span className="font-semibold text-[#260917]">{result.bride.nakshatra.name}</span>
                                </div>
                                <div className="rounded-xl border border-[#fecdd3] bg-white p-2.5">
                                    <span className="block text-[#883d52]">Moon Sign (Rashi)</span>
                                    <span className="font-semibold text-[#260917]">{result.bride.rashi}</span>
                                </div>
                                <div className="rounded-xl border border-[#fecdd3] bg-white p-2.5">
                                    <span className="block text-[#883d52]">Gana (Nature)</span>
                                    <span className="font-semibold text-[#260917]">{result.bride.gana}</span>
                                </div>
                                <div className="rounded-xl border border-[#fecdd3] bg-white p-2.5">
                                    <span className="block text-[#883d52]">Nadi (Health/Gene)</span>
                                    <span className="font-semibold text-[#260917]">{result.bride.nadi}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Dosha Status Alerts */}
                    <div className="space-y-3 rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                        <h4 className="flex items-center gap-1.5 text-sm font-semibold text-[#260917]">
                            <ShieldCheck size={16} strokeWidth={1.5} className="text-[#b45309]" />
                            Critical Kundali Dosha Analysis
                        </h4>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {result.doshas.map((d, i) => (
                                <div
                                    key={i}
                                    className={`rounded-xl border p-3.5 text-xs ${
                                        d.present
                                            ? "border-[#fecdd3] bg-[#fff1f2] text-[#9f1239]"
                                            : "border-emerald-200 bg-emerald-50/70 text-emerald-900"
                                    }`}
                                >
                                    <div className="mb-1 flex items-center justify-between font-semibold">
                                        <span className="flex items-center gap-1.5">
                                            {d.present ? (
                                                <AlertTriangle size={14} strokeWidth={1.5} className="text-[#dc2626]" />
                                            ) : (
                                                <CheckCircle2 size={14} strokeWidth={1.5} className="text-emerald-600" />
                                            )}
                                            {d.name}
                                        </span>
                                        <span
                                            className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                                            style={{
                                                backgroundColor: d.present ? "#ffe4e6" : "#d1fae5",
                                                color: d.present ? "#9f1239" : "#065f46",
                                            }}
                                        >
                                            {d.present ? "Dosha Present" : "Clear (No Dosha)"}
                                        </span>
                                    </div>
                                    <p className="mt-1 leading-relaxed text-[#6d283d]">{d.description}</p>
                                    {d.present && (
                                        <p className="mt-2 text-[11px] font-medium text-[#9f1239]">
                                            Remedy: {d.remedy}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Ashtakoota 8 Gunas Breakdown Table */}
                    <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                        <div className="mb-4 flex items-center justify-between">
                            <h4 className="flex items-center gap-1.5 text-sm font-semibold text-[#260917]">
                                <Sparkles size={16} strokeWidth={1.5} className="text-[#be185d]" />
                                8 Gunas Ashtakoota Breakdown
                            </h4>
                            <button
                                type="button"
                                onClick={() => setShowAllGunas(!showAllGunas)}
                                className="flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#be185d] hover:text-[#9f1239]"
                            >
                                {showAllGunas ? "Collapse" : "View All 8 Gunas"}
                                {showAllGunas ? <ChevronUp size={14} strokeWidth={1.5} /> : <ChevronDown size={14} strokeWidth={1.5} />}
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-xs">
                                <thead>
                                    <tr className="border-b border-[#fecdd3] bg-[#fff1f2] font-semibold text-[#260917]">
                                        <th className="px-3 py-2.5">Koota</th>
                                        <th className="px-3 py-2.5">Max</th>
                                        <th className="px-3 py-2.5">Obtained</th>
                                        <th className="px-3 py-2.5">Governs</th>
                                        <th className="px-3 py-2.5">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#ffe4e6]">
                                    {(showAllGunas ? result.gunas : result.gunas.slice(0, 4)).map((g, idx) => (
                                        <tr key={idx} className="transition-colors duration-150 hover:bg-[#fff5f6]">
                                            <td className="px-3 py-2.5 font-semibold text-[#260917]">
                                                {g.name} <span className="text-[10px] font-normal text-[#883d52]">({g.sanskritName})</span>
                                            </td>
                                            <td className="tabular-nums px-3 py-2.5 text-[#883d52]">{g.maxScore}</td>
                                            <td className="tabular-nums px-3 py-2.5 font-semibold text-[#260917]">{g.score}</td>
                                            <td className="px-3 py-2.5 text-[#6d283d]">{g.area}</td>
                                            <td className="px-3 py-2.5">
                                                <span
                                                    className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                                                        g.status === "Good"
                                                            ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                                                            : g.status === "Average"
                                                            ? "border border-amber-200 bg-amber-50 text-amber-700"
                                                            : "border border-rose-200 bg-rose-50 text-rose-700"
                                                    }`}
                                                >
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
                                type="button"
                                onClick={() => setShowAllGunas(true)}
                                className="mt-3 w-full cursor-pointer rounded-lg border border-dashed border-[#fecdd3] py-1.5 text-center text-xs font-medium text-[#883d52] hover:bg-[#fff5f6] hover:text-[#260917]"
                            >
                                Show remaining 4 Gunas (Graha Maitri, Gana, Bhakoot, Nadi)
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
