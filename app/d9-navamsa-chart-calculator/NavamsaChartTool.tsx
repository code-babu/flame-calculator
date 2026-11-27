"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles,
    Check,
    Copy,
    Share2,
    RotateCcw,
    Heart,
    Compass,
    Eye,
    Award,
    User,
    Loader2,
} from "lucide-react";
import { toast } from "sonner";
import {
    generateNavamsaChart,
    ZODIAC_SIGNS,
    type ZodiacSign,
    type NavamsaChartResult,
} from "@/lib/navamsa";

const PRESETS: { label: string; lagna: ZodiacSign; deg: number }[] = [
    { label: "Libra Ascendant (Love & Harmony)", lagna: "Libra", deg: 14.5 },
    { label: "Leo Ascendant (Regal Vargottama)", lagna: "Leo", deg: 8.2 },
    { label: "Aries Ascendant (Dynamic Pioneer)", lagna: "Aries", deg: 21.0 },
    { label: "Cancer Ascendant (Soulful Devotion)", lagna: "Cancer", deg: 5.5 },
];

export function NavamsaChartTool(): React.ReactElement {
    const [lagnaSign, setLagnaSign] = useState<ZodiacSign>("Libra");
    const [lagnaDegree, setLagnaDegree] = useState<number>(14.5);
    const [birthDate, setBirthDate] = useState<string>("1996-08-15");
    const [birthTime, setBirthTime] = useState<string>("10:30");
    const [isCalculating, setIsCalculating] = useState<boolean>(false);
    const [result, setResult] = useState<NavamsaChartResult | null>(null);
    const [copied, setCopied] = useState<boolean>(false);

    const triggerConfetti = async () => {
        try {
            const confetti = (await import("canvas-confetti")).default;
            confetti({
                particleCount: 70,
                spread: 65,
                origin: { y: 0.6 },
                colors: ["#be185d", "#fb7185", "#fbbf24", "#fda4af"],
            });
        } catch {
            // Silently fall back
        }
    };

    const handleCalculate = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        setIsCalculating(true);

        setTimeout(() => {
            const chart = generateNavamsaChart(lagnaSign, lagnaDegree);
            setResult(chart);
            setIsCalculating(false);
            triggerConfetti();
            toast.success("D9 Navamsa Chart and Spouse Profile generated.");
        }, 320);
    };

    const handleReset = () => {
        setLagnaSign("Libra");
        setLagnaDegree(14.5);
        setResult(null);
        setCopied(false);
    };

    const handleCopy = async () => {
        if (!result) return;
        const text = `D9 Navamsa Chart & Spouse Prediction
Navamsa Lagna: ${result.navamsaLagna}
7th House (Spouse): ${result.spouseAnalysis.seventhHouseSign} (Ruled by ${result.spouseAnalysis.seventhLord})
Spouse Archetype: ${result.spouseAnalysis.spouseArchetype}
Appearance: ${result.spouseAnalysis.physicalTraits.join(", ")}
Vargottama Planets: ${result.vargottamaPlanets.join(", ") || "None"}
Calculate yours at: https://www.flamecalculator.in/d9-navamsa-chart-calculator`;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("D9 Chart summary copied to clipboard.");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Failed to copy. Please copy manually.");
        }
    };

    const handleShare = async () => {
        if (!result) return;
        const shareData = {
            title: `My D9 Navamsa 7th House is ${result.spouseAnalysis.seventhHouseSign} | FlameCalculator`,
            text: `I generated my Vedic D9 Navamsa Chart & Spouse Profile using the D9 Chart Calculator!`,
            url: "https://www.flamecalculator.in/d9-navamsa-chart-calculator",
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch {
                // Cancelled
            }
        } else {
            handleCopy();
        }
    };

    return (
        <div className="mx-auto w-full max-w-4xl">
            {/* Input Card Container */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8"
            >
                {/* Header Badge */}
                <div className="mb-3 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3.5 py-1 text-xs font-semibold text-[#9f1239]">
                        <Sparkles className="h-3.5 w-3.5 text-[#be185d]" strokeWidth={1.5} />
                        Parashara 9th Harmonic Divisional Engine
                    </span>
                </div>

                <h2 className="font-serif-display mb-2 text-center text-2xl font-semibold text-[#260917] sm:text-3xl">
                    Generate Your Vedic D9 Navamsa Chart
                </h2>
                <p className="mx-auto mb-6 max-w-xl text-center text-sm text-[#6d283d] sm:text-base">
                    Enter your birth details or Rashi Ascendant below. Our{" "}
                    <strong className="font-semibold text-[#260917]">d9 chart calculator</strong> generates your authentic Navamsa Kundali, 7th house spouse prediction, and Vargottama planets.
                </p>

                {/* Presets */}
                <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
                    <span className="mr-1 text-xs font-medium text-[#883d52]">Quick presets:</span>
                    {PRESETS.map((p) => (
                        <button
                            key={p.label}
                            type="button"
                            onClick={() => {
                                setLagnaSign(p.lagna);
                                setLagnaDegree(p.deg);
                            }}
                            className="cursor-pointer rounded-full border border-[#fecdd3] bg-[#fff5f6] px-3 py-1 text-xs font-medium text-[#6d283d] transition-colors duration-200 hover:border-[#fb7185] hover:bg-[#ffe4e6] hover:text-[#9f1239]"
                        >
                            {p.label}
                        </button>
                    ))}
                </div>

                {/* Form Controls */}
                <form onSubmit={handleCalculate} className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {/* D1 Rashi Ascendant */}
                        <div>
                            <label htmlFor="lagna-sign" className="mb-1.5 block text-xs font-semibold text-[#6d283d]">
                                Birth Ascendant (Lagna Sign)
                            </label>
                            <select
                                id="lagna-sign"
                                value={lagnaSign}
                                onChange={(e) => setLagnaSign(e.target.value as ZodiacSign)}
                                className="w-full cursor-pointer appearance-none rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm font-medium text-[#260917] transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            >
                                {ZODIAC_SIGNS.map((s, idx) => (
                                    <option key={s} value={s}>
                                        Sign {idx + 1}: {s}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Ascendant Degrees */}
                        <div>
                            <label htmlFor="lagna-degree" className="mb-1.5 block text-xs font-semibold text-[#6d283d]">
                                Ascendant Degree (0° to 29.9°)
                            </label>
                            <input
                                id="lagna-degree"
                                type="number"
                                min="0"
                                max="29.99"
                                step="0.1"
                                value={lagnaDegree}
                                onChange={(e) => setLagnaDegree(Number(e.target.value))}
                                className="tabular-nums w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 font-mono text-sm font-medium text-[#260917] transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                        </div>
                    </div>

                    {/* Optional Date & Time for Context */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="birth-date-d9" className="mb-1.5 block text-xs font-semibold text-[#6d283d]">
                                Date of Birth
                            </label>
                            <input
                                id="birth-date-d9"
                                type="date"
                                value={birthDate}
                                onChange={(e) => setBirthDate(e.target.value)}
                                className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm font-medium text-[#260917] transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                        </div>

                        <div>
                            <label htmlFor="birth-time-d9" className="mb-1.5 block text-xs font-semibold text-[#6d283d]">
                                Time of Birth
                            </label>
                            <input
                                id="birth-time-d9"
                                type="time"
                                value={birthTime}
                                onChange={(e) => setBirthTime(e.target.value)}
                                className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm font-medium text-[#260917] transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                            />
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                        <button
                            type="submit"
                            disabled={isCalculating}
                            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#be185d] px-8 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-65 sm:text-base"
                        >
                            {isCalculating ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" strokeWidth={1.5} />
                                    <span>Constructing 9th Divisional Harmonic...</span>
                                </>
                            ) : (
                                <>
                                    <Sparkles className="h-5 w-5" strokeWidth={1.5} />
                                    <span>Calculate D9 Navamsa Chart</span>
                                </>
                            )}
                        </button>

                        {result && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#fecdd3] bg-[#fff5f6] px-5 py-3.5 text-sm font-semibold text-[#6d283d] transition-colors duration-200 hover:bg-[#ffe4e6] hover:text-[#260917]"
                            >
                                <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
                                <span>Reset</span>
                            </button>
                        )}
                    </div>
                </form>
            </motion.div>

            {/* Results Presentation */}
            <AnimatePresence mode="wait">
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3 }}
                        className="mt-8 space-y-6"
                    >
                        {/* Hero Result Banner */}
                        <div className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-white sm:p-8">
                            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                                <div className="text-center md:text-left">
                                    <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-rose-200/20 bg-[#340e21]/90 px-3 py-1 text-xs font-medium text-[#fda4af]">
                                        <Heart className="h-3.5 w-3.5" strokeWidth={1.5} />
                                        Navamsa Marital Alignment
                                    </div>
                                    <h3 className="font-serif-display text-2xl font-semibold text-white sm:text-3xl">
                                        Spouse: {result.spouseAnalysis.spouseArchetype}
                                    </h3>
                                    <p className="mt-1.5 max-w-md text-sm text-rose-100/85">
                                        7th House in <strong className="text-white">{result.spouseAnalysis.seventhHouseSign}</strong> &bull; Ruled by{" "}
                                        <strong className="text-white">{result.spouseAnalysis.seventhLord}</strong>.
                                    </p>
                                </div>

                                {/* Twin Badges */}
                                <div className="flex items-center gap-4">
                                    <div className="flex min-w-[125px] flex-col items-center rounded-2xl border border-rose-200/20 bg-[#340e21]/90 p-4 text-center sm:min-w-[140px]">
                                        <span className="text-xs font-medium text-[#fda4af]">D9 Lagna</span>
                                        <div className="font-serif-display my-1 text-2xl font-semibold text-white sm:text-3xl">
                                            {result.navamsaLagna}
                                        </div>
                                        <span className="text-xs text-rose-200/75">D1: {result.lagnaD1}</span>
                                    </div>

                                    <div className="flex min-w-[125px] flex-col items-center rounded-2xl border border-rose-200/20 bg-[#340e21]/90 p-4 text-center sm:min-w-[140px]">
                                        <span className="text-xs font-medium text-[#fbbf24]">7th House</span>
                                        <div className="font-serif-display my-1 text-2xl font-semibold text-white sm:text-3xl">
                                            {result.spouseAnalysis.seventhHouseSign}
                                        </div>
                                        <span className="tabular-nums text-xs text-rose-200/75">
                                            {result.spouseAnalysis.maritalHarmonyScore} Harmony
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Share & Copy Bar */}
                            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rose-200/15 pt-5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-xs text-rose-200/80">Vargottama Planets:</span>
                                    {result.vargottamaPlanets.length > 0 ? (
                                        <div className="flex flex-wrap items-center gap-1.5">
                                            {result.vargottamaPlanets.map((p) => (
                                                <span
                                                    key={p}
                                                    className="rounded-md border border-amber-300/30 bg-amber-500/20 px-2.5 py-0.5 text-xs font-semibold text-amber-200"
                                                >
                                                    {p}
                                                </span>
                                            ))}
                                        </div>
                                    ) : (
                                        <span className="text-xs italic text-rose-200/70">None in standard preset</span>
                                    )}
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200/20 bg-[#340e21] px-3.5 py-1.5 text-xs font-semibold text-rose-100 transition-colors duration-200 hover:bg-[#4c1630]"
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.5} />
                                                <span>Copied</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                                                <span>Copy Summary</span>
                                            </>
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#be185d] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#9f1239]"
                                    >
                                        <Share2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                                        <span>Share Reading</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Visual North Indian Kundali Chart (SVG) */}
                        <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                            <h4 className="font-serif-display mb-4 flex items-center gap-2 text-base font-semibold text-[#260917]">
                                <Compass className="h-4 w-4 text-[#be185d]" strokeWidth={1.5} />
                                Interactive North Indian D9 Navamsa Kundali
                            </h4>

                            <div className="relative mx-auto aspect-square max-w-md rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4">
                                <svg
                                    viewBox="0 0 400 400"
                                    className="h-full w-full fill-none stroke-[#be185d]/70 stroke-[1.5]"
                                >
                                    <rect x="20" y="20" width="360" height="360" />
                                    <line x1="20" y1="20" x2="380" y2="380" />
                                    <line x1="380" y1="20" x2="20" y2="380" />
                                    <polygon points="200,20 380,200 200,380 20,200" />

                                    <text x="200" y="110" textAnchor="middle" className="fill-[#6d28d9] stroke-none text-xs font-semibold">
                                        H1 (Lagna) - {result.houses[1].sign}
                                    </text>
                                    <text x="200" y="130" textAnchor="middle" className="fill-[#260917] stroke-none font-mono text-[10px]">
                                        {result.houses[1].planets.join(", ") || "-"}
                                    </text>

                                    <text x="200" y="290" textAnchor="middle" className="fill-[#be185d] stroke-none text-xs font-semibold">
                                        H7 (Spouse) - {result.houses[7].sign}
                                    </text>
                                    <text x="200" y="310" textAnchor="middle" className="fill-[#260917] stroke-none font-mono text-[10px]">
                                        {result.houses[7].planets.join(", ") || "-"}
                                    </text>

                                    <text x="110" y="200" textAnchor="middle" className="fill-[#6d283d] stroke-none text-[10px] font-semibold">
                                        H4: {result.houses[4].sign}
                                    </text>

                                    <text x="290" y="200" textAnchor="middle" className="fill-[#6d283d] stroke-none text-[10px] font-semibold">
                                        H10: {result.houses[10].sign}
                                    </text>
                                </svg>
                            </div>
                        </div>

                        {/* In-Depth Spouse Prediction Grid */}
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                                <h4 className="flex items-center gap-2 text-base font-semibold text-[#260917]">
                                    <Eye className="h-4 w-4 text-[#6d28d9]" strokeWidth={1.5} />
                                    Spouse Physical Traits &amp; Aura
                                </h4>

                                <div className="space-y-2">
                                    {result.spouseAnalysis.physicalTraits.map((t) => (
                                        <div key={t} className="flex items-center gap-2 text-xs text-[#6d283d]">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#be185d]" />
                                            <span>{t}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-[#ffe4e6] pt-3">
                                    <span className="mb-1 block text-xs font-semibold text-[#260917]">
                                        Where You Are Destined to Meet:
                                    </span>
                                    <p className="text-xs leading-relaxed text-[#6d283d]">
                                        {result.spouseAnalysis.meetingCircumstances}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4 rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                                <h4 className="flex items-center gap-2 text-base font-semibold text-[#260917]">
                                    <User className="h-4 w-4 text-[#be185d]" strokeWidth={1.5} />
                                    Spouse Temperament &amp; Marriage Advice
                                </h4>

                                <div className="mb-2 flex flex-wrap gap-1.5">
                                    {result.spouseAnalysis.psychologicalTraits.map((t) => (
                                        <span
                                            key={t}
                                            className="rounded-lg border border-[#fecdd3] bg-[#fff1f2] px-2.5 py-1 text-xs font-medium text-[#9f1239]"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="border-t border-[#ffe4e6] pt-3">
                                    <span className="mb-1 block text-xs font-semibold text-[#260917]">
                                        Vedic Harmony Guidance:
                                    </span>
                                    <p className="text-xs leading-relaxed text-[#6d283d]">
                                        {result.spouseAnalysis.recommendedMaritalAdvice}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Planetary Placements Table in D9 */}
                        <div className="rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs sm:p-6">
                            <h4 className="mb-4 flex items-center gap-2 text-base font-semibold text-[#260917]">
                                <Award className="h-4 w-4 text-[#b45309]" strokeWidth={1.5} />
                                Complete D9 Planetary Positions &amp; Vargottama Status
                            </h4>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs">
                                    <thead className="border-b border-[#fecdd3] bg-[#fff1f2] font-semibold text-[#260917]">
                                        <tr>
                                            <th className="p-3">Planet</th>
                                            <th className="p-3">D1 Rashi Sign</th>
                                            <th className="p-3">D9 Navamsa Sign</th>
                                            <th className="p-3">D9 House</th>
                                            <th className="p-3">Element</th>
                                            <th className="p-3">Vargottama</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#ffe4e6]">
                                        {result.planets.map((p) => (
                                            <tr key={p.planet} className="hover:bg-[#fff5f6]">
                                                <td className="p-3 font-semibold text-[#260917]">{p.planet}</td>
                                                <td className="tabular-nums p-3 text-[#6d283d]">
                                                    {p.d1Sign} ({p.degree.toFixed(1)}°)
                                                </td>
                                                <td className="p-3 font-semibold text-[#6d28d9]">{p.d9Sign}</td>
                                                <td className="tabular-nums p-3 text-[#6d283d]">House {p.houseInD9}</td>
                                                <td className="p-3 text-[#6d283d]">{p.element}</td>
                                                <td className="p-3">
                                                    {p.isVargottama ? (
                                                        <span className="rounded-full border border-[#fde68a] bg-[#fffbeb] px-2.5 py-0.5 text-[10px] font-semibold text-[#b45309]">
                                                            Vargottama
                                                        </span>
                                                    ) : (
                                                        <span className="text-[#883d52]">-</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
