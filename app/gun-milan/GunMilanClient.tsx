"use client";

import { useState } from "react";
import { 
    Sparkles, 
    Heart, 
    Calendar, 
    User, 
    ShieldCheck, 
    AlertTriangle, 
    CheckCircle2, 
    MessageCircle, 
    Share2, 
    RotateCcw,
    ChevronDown,
    ChevronUp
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
        const msg = `🔮 ${result.groom.name} & ${result.bride.name} scored ${result.totalScore}/36 in 36 Guna Milan (${result.matchGrade})! Check your Gun Milan score on https://www.flamecalculator.in/gun-milan`;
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
        <div className="w-full my-8">
            {/* Calculator Card */}
            <div className="rounded-3xl border border-purple-200/80 bg-gradient-to-br from-white via-purple-50/20 to-pink-50/30 p-6 sm:p-8 shadow-xl shadow-purple-100/30">
                <div className="flex items-center gap-2 mb-4">
                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-purple-600 text-white shadow-sm">
                        <Sparkles size={16} />
                    </span>
                    <div>
                        <h2 className="font-poppins text-lg sm:text-xl font-bold text-slate-900">
                            Calculate 36 Guna Milan Online
                        </h2>
                        <p className="text-xs text-slate-500">
                            Enter bride and groom names to calculate live Ashtakoota marriage score
                        </p>
                    </div>
                </div>

                <form onSubmit={handleCalculate} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                        {/* Groom */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 uppercase tracking-wider">
                                <User size={14} className="text-purple-600" /> Groom Name (वर)
                            </label>
                            <input
                                type="text"
                                required
                                value={groomName}
                                onChange={(e) => setGroomName(e.target.value)}
                                placeholder="e.g. Rohan, Aditya"
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-500/10 transition-all text-sm"
                            />
                            {showDob && (
                                <input
                                    type="date"
                                    value={groomDob}
                                    onChange={(e) => setGroomDob(e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
                                />
                            )}
                        </div>

                        {/* Bride */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 uppercase tracking-wider">
                                <User size={14} className="text-pink-600" /> Bride Name (वधू)
                            </label>
                            <input
                                type="text"
                                required
                                value={brideName}
                                onChange={(e) => setBrideName(e.target.value)}
                                placeholder="e.g. Pooja, Anjali"
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-500/10 transition-all text-sm"
                            />
                            {showDob && (
                                <input
                                    type="date"
                                    value={brideDob}
                                    onChange={(e) => setBrideDob(e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
                                />
                            )}
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-xs">
                        <button
                            type="button"
                            onClick={() => setShowDob(!showDob)}
                            className="inline-flex items-center gap-1.5 text-purple-600 hover:text-purple-700 font-medium cursor-pointer"
                        >
                            <Calendar size={13} />
                            {showDob ? "Remove Birth Dates" : "+ Add Dates of Birth for exact Nakshatra"}
                        </button>
                        <span className="text-slate-400">Vedic Ashtakoota Method</span>
                    </div>

                    <button
                        type="submit"
                        disabled={isCalculating}
                        className="w-full rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 py-3.5 px-6 font-poppins text-sm sm:text-base font-semibold text-white shadow-lg shadow-purple-600/20 hover:shadow-xl hover:scale-[1.01] transition-all cursor-pointer disabled:opacity-70"
                    >
                        {isCalculating ? (
                            <span className="inline-flex items-center gap-2">
                                <Sparkles className="animate-spin" size={16} /> Computing 36 Guna Milan...
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-2">
                                <Sparkles size={16} /> Calculate 36 Gunas Matching Score
                            </span>
                        )}
                    </button>
                </form>
            </div>

            {/* Results Section */}
            {result && (
                <div id="gun-milan-result" className="mt-8 space-y-6 scroll-mt-20">
                    {/* Score Card */}
                    <div className="rounded-3xl border border-purple-200 bg-gradient-to-br from-white via-purple-50/40 to-pink-50/40 p-6 sm:p-8 text-center shadow-xl">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700 mb-2">
                            <Sparkles size={13} /> Ashtakoota Guna Milan Outcome
                        </span>

                        <div className="my-2 flex items-center justify-center gap-2 font-poppins text-4xl sm:text-5xl font-extrabold text-slate-900">
                            <span className={result.totalScore >= 25 ? "text-emerald-600" : result.totalScore >= 18 ? "text-amber-600" : "text-rose-600"}>
                                {result.totalScore}
                            </span>
                            <span className="text-2xl sm:text-3xl font-bold text-slate-400">/ 36 Gunas</span>
                        </div>

                        <div
                            className="inline-block rounded-xl px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wide my-2"
                            style={{
                                backgroundColor: result.totalScore >= 25 ? "#ecfdf5" : result.totalScore >= 18 ? "#fffbeb" : "#fff1f2",
                                color: result.totalScore >= 25 ? "#047857" : result.totalScore >= 18 ? "#b45309" : "#be123c",
                                border: `1px solid ${result.totalScore >= 25 ? "#a7f3d0" : result.totalScore >= 18 ? "#fde68a" : "#fecdd3"}`
                            }}
                        >
                            {result.matchGrade}
                        </div>

                        <p className="mt-3 mx-auto max-w-xl text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {result.summary}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <button
                                onClick={handleWhatsApp}
                                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-emerald-700 transition-all cursor-pointer"
                            >
                                <MessageCircle size={16} /> Share Result to WhatsApp
                            </button>
                            <button
                                onClick={handleCopy}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
                            >
                                <Share2 size={15} /> {copied ? "Copied!" : "Copy Summary"}
                            </button>
                            <button
                                onClick={handleReset}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
                            >
                                <RotateCcw size={15} /> Reset
                            </button>
                        </div>
                    </div>

                    {/* Dosha Check */}
                    <div className="grid gap-3 sm:grid-cols-2 text-xs">
                        {result.doshas.map((d, i) => (
                            <div 
                                key={i}
                                className={`rounded-2xl p-4 border ${
                                    d.present 
                                        ? "border-rose-200 bg-rose-50/50 text-rose-900" 
                                        : "border-emerald-200 bg-emerald-50/50 text-emerald-900"
                                }`}
                            >
                                <div className="flex items-center justify-between font-bold mb-1">
                                    <span className="flex items-center gap-1.5">
                                        {d.present ? <AlertTriangle size={15} className="text-rose-600" /> : <CheckCircle2 size={15} className="text-emerald-600" />}
                                        {d.name}
                                    </span>
                                    <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full bg-white/80">
                                        {d.present ? "Dosha Found" : "No Dosha"}
                                    </span>
                                </div>
                                <p className="text-slate-600">{d.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* 8 Gunas Table */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="font-poppins font-bold text-slate-900 text-sm flex items-center gap-1.5">
                                <Sparkles size={15} className="text-purple-600" /> Complete 8 Gunas Breakdown
                            </h3>
                            <button
                                onClick={() => setShowTable(!showTable)}
                                className="text-xs text-purple-600 font-semibold flex items-center gap-1 cursor-pointer"
                            >
                                {showTable ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                        </div>

                        {showTable && (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs border-collapse">
                                    <thead>
                                        <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50/50">
                                            <th className="py-2.5 px-3">Guna</th>
                                            <th className="py-2.5 px-3">Max</th>
                                            <th className="py-2.5 px-3">Scored</th>
                                            <th className="py-2.5 px-3">Significance</th>
                                            <th className="py-2.5 px-3">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {result.gunas.map((g, idx) => (
                                            <tr key={idx} className="hover:bg-slate-50/60">
                                                <td className="py-2.5 px-3 font-semibold text-slate-800">
                                                    {g.name} <span className="text-slate-400 text-[10px]">({g.sanskritName})</span>
                                                </td>
                                                <td className="py-2.5 px-3 text-slate-500">{g.maxScore}</td>
                                                <td className="py-2.5 px-3 font-bold text-slate-900">{g.score}</td>
                                                <td className="py-2.5 px-3 text-slate-600">{g.area}</td>
                                                <td className="py-2.5 px-3">
                                                    <span className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold ${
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
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
