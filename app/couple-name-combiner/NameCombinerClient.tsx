"use client";

import { useState } from "react";
import { 
    Sparkles, 
    Heart, 
    Copy, 
    Check, 
    MessageCircle, 
    Share2, 
    Hash, 
    Baby, 
    Users,
    RotateCcw
} from "lucide-react";
import { generateCombinedNames, CombinerOutput, CombinedNameResult } from "@/lib/name-combiner";

export function NameCombinerClient() {
    const [name1, setName1] = useState("");
    const [name2, setName2] = useState("");
    const [activeTab, setActiveTab] = useState<"all" | "couple" | "wedding" | "baby">("all");
    const [result, setResult] = useState<CombinerOutput | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
    const [copiedAll, setCopiedAll] = useState(false);

    const handleGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name1.trim() || !name2.trim()) return;

        setIsGenerating(true);
        setTimeout(() => {
            const out = generateCombinedNames(name1, name2);
            setResult(out);
            setIsGenerating(false);
            setTimeout(() => {
                document.getElementById("combiner-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }, 300);
    };

    const handleCopy = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(id);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    const handleCopyAll = () => {
        if (!result) return;
        const allText = result.shipNames.map((s) => s.name).join(", ");
        navigator.clipboard.writeText(allText);
        setCopiedAll(true);
        setTimeout(() => setCopiedAll(false), 2000);
    };

    const handleWhatsApp = () => {
        if (!result) return;
        const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(result.shareText)}`;
        window.open(url, "_blank");
    };

    const handleExample = (p1: string, p2: string) => {
        setName1(p1);
        setName2(p2);
        const out = generateCombinedNames(p1, p2);
        setResult(out);
    };

    const displayedList = (): CombinedNameResult[] => {
        if (!result) return [];
        if (activeTab === "couple") return result.shipNames;
        if (activeTab === "wedding") return result.weddingHashtags;
        if (activeTab === "baby") return result.babyNames;
        return result.allResults;
    };

    return (
        <div className="w-full">
            {/* Input Form Card */}
            <div className="rounded-3xl border border-pink-100 bg-gradient-to-b from-white via-pink-50/20 to-rose-50/30 p-6 shadow-xl shadow-pink-100/30 sm:p-8">
                <form onSubmit={handleGenerate} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                                <Heart size={16} className="text-pink-500 fill-pink-500" /> First Name (Partner 1)
                            </label>
                            <input
                                type="text"
                                required
                                value={name1}
                                onChange={(e) => setName1(e.target.value)}
                                placeholder="e.g. Rahul, John"
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 focus:border-pink-500 focus:outline-none focus:ring-4 focus:ring-pink-500/10 transition-all text-base"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                                <Heart size={16} className="text-rose-500 fill-rose-500" /> Second Name (Partner 2)
                            </label>
                            <input
                                type="text"
                                required
                                value={name2}
                                onChange={(e) => setName2(e.target.value)}
                                placeholder="e.g. Priya, Sarah"
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 focus:border-pink-500 focus:outline-none focus:ring-4 focus:ring-pink-500/10 transition-all text-base"
                            />
                        </div>
                    </div>

                    {/* Quick Example Pills */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-slate-400">Popular examples:</span>
                        <button
                            type="button"
                            onClick={() => handleExample("Rahul", "Priya")}
                            className="rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-pink-700 hover:bg-pink-100 transition-colors cursor-pointer"
                        >
                            Rahul + Priya
                        </button>
                        <button
                            type="button"
                            onClick={() => handleExample("Virat", "Anushka")}
                            className="rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-pink-700 hover:bg-pink-100 transition-colors cursor-pointer"
                        >
                            Virat + Anushka
                        </button>
                        <button
                            type="button"
                            onClick={() => handleExample("Ranveer", "Deepika")}
                            className="rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-pink-700 hover:bg-pink-100 transition-colors cursor-pointer"
                        >
                            Ranveer + Deepika
                        </button>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isGenerating}
                        className="w-full relative overflow-hidden rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 py-4 px-6 text-center font-poppins text-base font-semibold text-white shadow-lg shadow-pink-500/25 transition-all hover:scale-[1.01] hover:shadow-xl active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                    >
                        {isGenerating ? (
                            <span className="inline-flex items-center gap-2">
                                <Sparkles className="animate-spin" size={18} /> Combining Names...
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-2">
                                <Sparkles size={18} /> Combine Names (Generate Nicknames &amp; Hashtags)
                            </span>
                        )}
                    </button>
                </form>
            </div>

            {/* Results Display */}
            {result && (
                <div id="combiner-results" className="mt-8 space-y-6 scroll-mt-20">
                    {/* Header Banner */}
                    <div className="rounded-3xl border border-pink-200 bg-gradient-to-br from-white via-pink-50/50 to-rose-50 p-6 sm:p-8 shadow-xl text-center">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3.5 py-1 text-xs font-semibold text-pink-700 mb-2">
                            <Sparkles size={13} /> {result.partner1} + {result.partner2}
                        </div>

                        <h3 className="font-poppins text-2xl sm:text-3xl font-extrabold text-slate-900">
                            Top Ship Name: <span className="text-pink-600 underline decoration-pink-300 decoration-wavy">{result.shipNames[0]?.name || "Match"}</span> 💕
                        </h3>

                        <p className="mt-2 text-sm text-slate-600">
                            We generated {result.allResults.length} unique phonetic combinations, romantic nicknames, and wedding hashtags for you!
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                            <button
                                onClick={handleWhatsApp}
                                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition-all cursor-pointer"
                            >
                                <MessageCircle size={17} /> Share Ship Name to WhatsApp
                            </button>
                            <button
                                onClick={handleCopyAll}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
                            >
                                {copiedAll ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                                {copiedAll ? "Copied All!" : "Copy Top Names"}
                            </button>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
                        <button
                            onClick={() => setActiveTab("all")}
                            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                                activeTab === "all"
                                    ? "bg-slate-900 text-white shadow-sm"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                        >
                            All Combinations ({result.allResults.length})
                        </button>
                        <button
                            onClick={() => setActiveTab("couple")}
                            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                                activeTab === "couple"
                                    ? "bg-pink-600 text-white shadow-sm"
                                    : "bg-pink-50 text-pink-700 hover:bg-pink-100"
                            }`}
                        >
                            <Users size={14} /> Couple Ship Names ({result.shipNames.length})
                        </button>
                        <button
                            onClick={() => setActiveTab("wedding")}
                            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                                activeTab === "wedding"
                                    ? "bg-purple-600 text-white shadow-sm"
                                    : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                            }`}
                        >
                            <Hash size={14} /> Wedding Hashtags ({result.weddingHashtags.length})
                        </button>
                        <button
                            onClick={() => setActiveTab("baby")}
                            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                                activeTab === "baby"
                                    ? "bg-amber-600 text-white shadow-sm"
                                    : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                            }`}
                        >
                            <Baby size={14} /> Baby Names ({result.babyNames.length})
                        </button>
                    </div>

                    {/* Results Cards Grid */}
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {displayedList().map((item, idx) => {
                            const cardId = `${item.category}-${idx}`;
                            const isCopied = copiedIndex === cardId;

                            return (
                                <div
                                    key={cardId}
                                    className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm hover:border-pink-300 hover:shadow-md transition-all"
                                >
                                    <div>
                                        <div className="flex items-center justify-between text-xs mb-1.5">
                                            <span className="font-semibold text-slate-400 uppercase tracking-wider text-[10px]">
                                                {item.category}
                                            </span>
                                            <span className="text-amber-400">
                                                {"★".repeat(item.stars)}
                                            </span>
                                        </div>
                                        <div className="font-poppins text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                                            {item.name}
                                        </div>
                                        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                                            {item.meaningOrVibe}
                                        </p>
                                    </div>

                                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                                        <button
                                            onClick={() => handleCopy(item.name, cardId)}
                                            className="inline-flex items-center gap-1 text-xs font-semibold text-pink-600 hover:text-pink-700 cursor-pointer"
                                        >
                                            {isCopied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                                            {isCopied ? "Copied!" : "Copy"}
                                        </button>
                                        <button
                                            onClick={() => {
                                                const shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
                                                    `Check out our combined couple name: ${item.name}! Generated on https://www.flamecalculator.in/couple-name-combiner`
                                                )}`;
                                                window.open(shareUrl, "_blank");
                                            }}
                                            className="text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer"
                                            title="Share this combo on WhatsApp"
                                        >
                                            <MessageCircle size={15} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
