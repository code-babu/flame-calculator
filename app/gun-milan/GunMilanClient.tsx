"use client";

import { useState } from "react";
import {
    Sparkles,
    Calendar,
    User,
    AlertTriangle,
    CheckCircle2,
    MessageCircle,
    Share2,
    RotateCcw,
    ChevronDown,
    ChevronUp,
    Loader2,
} from "lucide-react";
import { calculateKundaliMatching, KundaliMatchingResult } from "@/lib/kundali";

export function GunMilanClient() {
    const [groomName, setGroomName] = useState("");
    const [brideName, setBrideName] = useState("");
    const [groomDob, setGroomDob] = useState("");
    const [brideDob, setBrideDob] = useState("");
    const [showDob, setShowDob] = useState(false);
    const [isCalculating, setIsCalculating] = useState(false);
    const [result, setResult] = useState<KundaliMatchingResult | null>(null);
    const [showTable, setShowTable] = useState(true);
    const [copied, setCopied] = useState(false);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!groomName.trim() || !brideName.trim()) return;

        setIsCalculating(true);
        setTimeout(() => {
            const res = calculateKundaliMatching(
                groomName,
                brideName,
                showDob ? groomDob : undefined,
                showDob ? brideDob : undefined
            );
            setResult(res);
            setIsCalculating(false);
            setTimeout(() => {
                document.getElementById("gun-milan-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }, 400);
    };

    const handleReset = () => {
        setGroomName("");
        setBrideName("");
        setGroomDob("");
        setBrideDob("");
        setResult(null);
    };

    const handleWhatsApp = () => {
        if (!result) return;
        const msg = `${result.groom.name} & ${result.bride.name} scored ${result.totalScore}/36 in 36 Guna Milan (${result.matchGrade})! Check your Gun Milan score on https://www.flamecalculator.in/gun-milan`;
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, "_blank");
    };

    const handleCopy = () => {
        if (!result) return;
        const msg = `${result.groom.name} & ${result.bride.name} Gun Milan Score: ${result.totalScore}/36 (${result.matchGrade}) - https://www.flamecalculator.in/gun-milan`;
        navigator.clipboard.writeText(msg);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="my-8 w-full">
            {/* Calculator Card */}
            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-5 flex items-center gap-3 border-b border-[#ffe4e6] pb-4">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#be185d] text-white">
                        <Sparkles size={16} strokeWidth={1.5} />
                    </span>
                    <div>
                        <h2 className="font-serif-display text-lg font-semibold text-[#260917] sm:text-xl">
                            Calculate 36 Guna Milan Online
                        </h2>
                        <p className="text-xs text-[#883d52]">
                            Enter bride and groom names to calculate live Ashtakoota marriage score
                        </p>
                    </div>
                </div>

                <form onSubmit={handleCalculate} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                        {/* Groom */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6d283d]">
                                <User size={14} strokeWidth={1.5} className="text-[#1d4ed8]" />
                                Groom Name (वर)
                            </label>
                            <input
                                type="text"
                                required
                                value={groomName}
                                onChange={(e) => setGroomName(e.target.value)}
                                placeholder="e.g. Rohan, Aditya"
                                className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm text-[#260917] placeholder:text-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                            {showDob && (
                                <input
                                    type="date"
                                    value={groomDob}
                                    onChange={(e) => setGroomDob(e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-[#fecdd3] bg-white px-3 py-2 text-xs text-[#260917] focus:border-[#be185d] focus:outline-none"
                                />
                            )}
                        </div>

                        {/* Bride */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6d283d]">
                                <User size={14} strokeWidth={1.5} className="text-[#be185d]" />
                                Bride Name (वधू)
                            </label>
                            <input
                                type="text"
                                required
                                value={brideName}
                                onChange={(e) => setBrideName(e.target.value)}
                                placeholder="e.g. Pooja, Anjali"
                                className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm text-[#260917] placeholder:text-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                            {showDob && (
                                <input
                                    type="date"
                                    value={brideDob}
                                    onChange={(e) => setBrideDob(e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-[#fecdd3] bg-white px-3 py-2 text-xs text-[#260917] focus:border-[#be185d] focus:outline-none"
                                />
                            )}
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-xs">
                        <button
                            type="button"
                            onClick={() => setShowDob(!showDob)}
                            className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#be185d] hover:text-[#9f1239]"
                        >
                            <Calendar size={13} strokeWidth={1.5} />
                            {showDob ? "Remove Birth Dates" : "Add Dates of Birth for exact Nakshatra"}
                        </button>
                        <span className="text-[#883d52]">Vedic Ashtakoota Method</span>
                    </div>

                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="w-full cursor-pointer rounded-xl bg-[#be185d] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-65 sm:text-base"
                    >
                        {isCalculating ? (
                            <span className="inline-flex items-center gap-2">
                                <Loader2 className="animate-spin" size={16} strokeWidth={1.5} />
                                Computing 36 Guna Milan...
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-2">
                                <Sparkles size={16} strokeWidth={1.5} />
                                Calculate 36 Gunas Matching Score
                            </span>
                        )}
                    </button>
                </form>
            </div>

            {/* Results Section */}
            {result && (
                <div id="gun-milan-result" className="mt-8 scroll-mt-24 space-y-6">
                    {/* Score Card */}
                    <div className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-center text-white sm:p-8">
                        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-rose-200/20 bg-[#340e21]/90 px-3 py-1 text-xs font-medium text-[#fda4af]">
                            <Sparkles size={13} strokeWidth={1.5} />
                            Ashtakoota Guna Milan Outcome
                        </span>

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
                            className="my-2 inline-block rounded-full px-4 py-1 text-xs font-semibold sm:text-sm"
                            style={{
                                backgroundColor:
                                    result.totalScore >= 25 ? "#ecfdf5" : result.totalScore >= 18 ? "#fffbeb" : "#fff1f2",
                                color:
                                    result.totalScore >= 25 ? "#047857" : result.totalScore >= 18 ? "#b45309" : "#be123c",
                            }}
                        >
                            {result.matchGrade}
                        </div>

                        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-rose-100/85 sm:text-sm">
                            {result.summary}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={handleWhatsApp}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#15803d] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#166534] sm:text-sm"
                            >
                                <MessageCircle size={16} strokeWidth={1.5} />
                                Share Result to WhatsApp
                            </button>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-200/20 bg-[#340e21] px-3.5 py-2.5 text-xs font-semibold text-rose-100 transition-colors duration-200 hover:bg-[#4c1630] sm:text-sm"
                            >
                                <Share2 size={15} strokeWidth={1.5} />
                                {copied ? "Copied" : "Copy Summary"}
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200/20 bg-[#340e21] px-3.5 py-2.5 text-xs font-semibold text-rose-100 transition-colors duration-200 hover:bg-[#4c1630] sm:text-sm"
                            >
                                <RotateCcw size={15} strokeWidth={1.5} />
                                Reset
                            </button>
                        </div>
                    </div>

                    {/* Dosha Check */}
                    <div className="grid gap-3 text-xs sm:grid-cols-2">
                        {result.doshas.map((d, i) => (
                            <div
                                key={i}
                                className={`rounded-2xl border p-4 ${
                                    d.present
                                        ? "border-[#fecdd3] bg-[#fff1f2] text-[#9f1239]"
                                        : "border-emerald-200 bg-emerald-50/70 text-emerald-900"
                                }`}
                            >
                                <div className="mb-1 flex items-center justify-between font-semibold">
                                    <span className="flex items-center gap-1.5">
                                        {d.present ? (
                                            <AlertTriangle size={15} strokeWidth={1.5} className="text-[#dc2626]" />
                                        ) : (
                                            <CheckCircle2 size={15} strokeWidth={1.5} className="text-emerald-600" />
                                        )}
                                        {d.name}
                                    </span>
                                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold">
                                        {d.present ? "Dosha Found" : "No Dosha"}
                                    </span>
                                </div>
                                <p className="text-[#6d283d]">{d.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* 8 Gunas Table */}
                    <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs">
                        <div className="mb-3 flex items-center justify-between">
                            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#260917]">
                                <Sparkles size={15} strokeWidth={1.5} className="text-[#be185d]" />
                                Complete 8 Gunas Breakdown
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowTable(!showTable)}
                                className="flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#be185d]"
                                aria-label="Toggle 8 Gunas table"
                            >
                                {showTable ? <ChevronUp size={14} strokeWidth={1.5} /> : <ChevronDown size={14} strokeWidth={1.5} />}
                            </button>
                        </div>

                        {showTable && (
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse text-left text-xs">
                                    <thead>
                                        <tr className="border-b border-[#fecdd3] bg-[#fff1f2] font-semibold text-[#260917]">
                                            <th className="px-3 py-2.5">Guna</th>
                                            <th className="px-3 py-2.5">Max</th>
                                            <th className="px-3 py-2.5">Scored</th>
                                            <th className="px-3 py-2.5">Significance</th>
                                            <th className="px-3 py-2.5">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#ffe4e6]">
                                        {result.gunas.map((g, idx) => (
                                            <tr key={idx} className="hover:bg-[#fff5f6]">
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
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
