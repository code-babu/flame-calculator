"use client";

import { useState } from "react";
import {
    Sparkles,
    Heart,
    Copy,
    Check,
    MessageCircle,
    Hash,
    Baby,
    Users,
    Loader2,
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
            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
                <form onSubmit={handleGenerate} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-medium text-[#260917]">
                                <Heart size={15} strokeWidth={1.5} className="text-[#be185d]" /> First name (Partner 1)
                            </label>
                            <input
                                type="text"
                                required
                                value={name1}
                                onChange={(e) => setName1(e.target.value)}
                                placeholder="Rahul"
                                className="h-12 w-full rounded-lg border border-[#fecdd3] bg-[#fffafb] px-4 text-base text-[#260917] placeholder:text-[#883d52]/55 focus:border-[#be185d] focus:outline-none focus:ring-2 focus:ring-[#be185d]/20"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-sm font-medium text-[#260917]">
                                <Heart size={15} strokeWidth={1.5} className="text-[#be185d]" /> Second name (Partner 2)
                            </label>
                            <input
                                type="text"
                                required
                                value={name2}
                                onChange={(e) => setName2(e.target.value)}
                                placeholder="Priya"
                                className="h-12 w-full rounded-lg border border-[#fecdd3] bg-[#fffafb] px-4 text-base text-[#260917] placeholder:text-[#883d52]/55 focus:border-[#be185d] focus:outline-none focus:ring-2 focus:ring-[#be185d]/20"
                            />
                        </div>
                    </div>

                    {/* Quick Examples */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#883d52]">
                        <span>Popular examples:</span>
                        {[
                            ["Rahul", "Priya"],
                            ["Virat", "Anushka"],
                            ["Ranveer", "Deepika"],
                        ].map(([p1, p2]) => (
                            <button
                                key={`${p1}-${p2}`}
                                type="button"
                                onClick={() => handleExample(p1, p2)}
                                className="cursor-pointer rounded-md border border-[#fecdd3] bg-[#fff1f2] px-2.5 py-1 text-xs text-[#881337] transition-colors hover:bg-[#ffe4e6]"
                            >
                                {p1} + {p2}
                            </button>
                        ))}
                    </div>

                    <button
                        type="submit"
                        disabled={isGenerating}
                        className="h-12 w-full cursor-pointer rounded-lg bg-[#be185d] px-6 text-center text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors duration-150 hover:bg-[#9f1239] disabled:opacity-70"
                    >
                        {isGenerating ? (
                            <span className="inline-flex items-center gap-2">
                                <Loader2 className="animate-spin" size={16} strokeWidth={1.5} /> Combining names...
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-2">
                                <Sparkles size={16} strokeWidth={1.5} /> Combine Names &amp; Generate Hashtags
                            </span>
                        )}
                    </button>
                </form>
            </div>

            {/* Results Display */}
            {result && (
                <div id="combiner-results" className="mt-8 space-y-6 scroll-mt-24">
                    <div className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-center text-[#fff5f6] sm:p-8">
                        <span className="inline-flex items-center rounded-md border border-rose-200/20 bg-[#340e21] px-3 py-1 font-mono text-xs text-[#fecdd3]">
                            {result.partner1} + {result.partner2}
                        </span>

                        <h3 className="mt-3 font-serif-display text-3xl font-medium text-white sm:text-4xl">
                            Top ship name:{" "}
                            <span className="text-[#fb7185]">{result.shipNames[0]?.name || "Match"}</span>
                        </h3>

                        <p className="mt-2 text-sm tabular-nums text-[#fecdd3]/85">
                            Generated {result.allResults.length} phonetic blends, couple nicknames, and wedding hashtags
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                            <button
                                onClick={handleWhatsApp}
                                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#16a34a] px-4 text-xs font-medium text-white transition-colors hover:bg-[#15803d] sm:text-sm"
                            >
                                <MessageCircle size={16} strokeWidth={1.5} /> Share to WhatsApp
                            </button>
                            <button
                                onClick={handleCopyAll}
                                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-rose-200/20 bg-[#340e21] px-4 text-xs font-medium text-[#fff5f6] transition-colors hover:bg-[#4a1530] sm:text-sm"
                            >
                                {copiedAll ? <Check size={15} strokeWidth={1.5} className="text-[#34d399]" /> : <Copy size={15} strokeWidth={1.5} />}
                                {copiedAll ? "Copied all" : "Copy top names"}
                            </button>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap gap-2 border-b border-[#fecdd3] pb-3">
                        <button
                            onClick={() => setActiveTab("all")}
                            className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium tabular-nums transition-colors sm:text-sm ${
                                activeTab === "all"
                                    ? "bg-[#260917] text-white"
                                    : "border border-[#fecdd3] bg-white text-[#6d283d] hover:bg-[#fff1f2]"
                            }`}
                        >
                            All ({result.allResults.length})
                        </button>
                        <button
                            onClick={() => setActiveTab("couple")}
                            className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium tabular-nums transition-colors sm:text-sm ${
                                activeTab === "couple"
                                    ? "bg-[#be185d] text-white"
                                    : "border border-[#fecdd3] bg-white text-[#6d283d] hover:bg-[#fff1f2]"
                            }`}
                        >
                            <Users size={14} strokeWidth={1.5} /> Ship Names ({result.shipNames.length})
                        </button>
                        <button
                            onClick={() => setActiveTab("wedding")}
                            className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium tabular-nums transition-colors sm:text-sm ${
                                activeTab === "wedding"
                                    ? "bg-[#be185d] text-white"
                                    : "border border-[#fecdd3] bg-white text-[#6d283d] hover:bg-[#fff1f2]"
                            }`}
                        >
                            <Hash size={14} strokeWidth={1.5} /> Wedding Hashtags ({result.weddingHashtags.length})
                        </button>
                        <button
                            onClick={() => setActiveTab("baby")}
                            className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium tabular-nums transition-colors sm:text-sm ${
                                activeTab === "baby"
                                    ? "bg-[#be185d] text-white"
                                    : "border border-[#fecdd3] bg-white text-[#6d283d] hover:bg-[#fff1f2]"
                            }`}
                        >
                            <Baby size={14} strokeWidth={1.5} /> Baby Names ({result.babyNames.length})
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
                                    className="flex flex-col justify-between rounded-xl border border-[#fecdd3] bg-white p-4 transition-colors hover:border-[#fb7185]"
                                >
                                    <div>
                                        <div className="mb-1.5 flex items-center justify-between text-xs">
                                            <span className="font-mono text-[11px] text-[#883d52]">
                                                {item.category}
                                            </span>
                                            <span className="text-[#d97706]" aria-label={`${item.stars} out of 5`}>
                                                {"★".repeat(item.stars)}
                                            </span>
                                        </div>
                                        <div className="font-serif-display text-xl font-medium text-[#260917]">
                                            {item.name}
                                        </div>
                                        <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">
                                            {item.meaningOrVibe}
                                        </p>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between border-t border-[#ffe4e6] pt-3">
                                        <button
                                            onClick={() => handleCopy(item.name, cardId)}
                                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#be185d] hover:text-[#9f1239]"
                                        >
                                            {isCopied ? <Check size={14} strokeWidth={1.5} className="text-[#16a34a]" /> : <Copy size={14} strokeWidth={1.5} />}
                                            {isCopied ? "Copied" : "Copy"}
                                        </button>
                                        <button
                                            onClick={() => {
                                                const shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
                                                    `Check out our combined couple name: ${item.name} — generated on https://www.flamecalculator.in/couple-name-combiner`
                                                )}`;
                                                window.open(shareUrl, "_blank");
                                            }}
                                            className="cursor-pointer text-[#883d52] transition-colors hover:text-[#16a34a]"
                                            title="Share this combo on WhatsApp"
                                        >
                                            <MessageCircle size={15} strokeWidth={1.5} />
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
