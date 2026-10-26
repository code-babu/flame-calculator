"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles,
    Check,
    Copy,
    Share2,
    RotateCcw,
    Zap,
    Heart,
    Star,
    Compass,
    Eye,
    ShieldCheck,
    Award,
    Calendar,
    Clock,
    User,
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
                particleCount: 75,
                spread: 70,
                origin: { y: 0.6 },
                colors: ["#8b5cf6", "#ec4899", "#f59e0b", "#3b82f6", "#10b981"],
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
            toast.success("D9 Navamsa Chart and Spouse Profile Generated!");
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
        const text = `✨ D9 Navamsa Chart & Spouse Prediction
🌟 Navamsa Lagna: ${result.navamsaLagna}
💍 7th House (Spouse): ${result.spouseAnalysis.seventhHouseSign} (Ruled by ${result.spouseAnalysis.seventhLord})
👰 Spouse Archetype: ${result.spouseAnalysis.spouseArchetype}
✨ Appearance: ${result.spouseAnalysis.physicalTraits.join(", ")}
👑 Vargottama Planets: ${result.vargottamaPlanets.join(", ") || "None"}
🔮 Calculate yours at: https://www.flamecalculator.in/d9-navamsa-chart-calculator`;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            toast.success("D9 Chart summary copied to clipboard!");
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
        <div className="w-full max-w-4xl mx-auto">
            {/* Input Card Container */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-card/90 backdrop-blur-md border border-border/80 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden"
            >
                {/* Decorative background glow */}
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                    {/* Header Badge */}
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/25">
                            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                            Parashara 9th Harmonic Divisional Engine
                        </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground mb-2">
                        Generate Your Vedic D9 Navamsa Chart
                    </h2>
                    <p className="text-center text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-8">
                        Enter your birth details or Rashi Ascendant below. Our <strong className="text-foreground">d9 chart calculator</strong> generates your authentic Navamsa Kundali, 7th house spouse prediction, and Vargottama planets.
                    </p>

                    {/* Presets */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                        <span className="text-xs text-muted-foreground font-medium mr-1">Quick Presets:</span>
                        {PRESETS.map((p) => (
                            <button
                                key={p.label}
                                type="button"
                                onClick={() => {
                                    setLagnaSign(p.lagna);
                                    setLagnaDegree(p.deg);
                                }}
                                className="text-xs px-3 py-1 rounded-full bg-secondary/70 hover:bg-secondary text-secondary-foreground border border-border transition-all hover:scale-105"
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>

                    {/* Form Controls */}
                    <form onSubmit={handleCalculate} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* D1 Rashi Ascendant */}
                            <div>
                                <label
                                    htmlFor="lagna-sign"
                                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                                >
                                    Birth Ascendant (Lagna Sign)
                                </label>
                                <select
                                    id="lagna-sign"
                                    value={lagnaSign}
                                    onChange={(e) => setLagnaSign(e.target.value as ZodiacSign)}
                                    className="w-full appearance-none bg-background/80 border border-input rounded-2xl px-4 py-3.5 text-base font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all cursor-pointer shadow-sm"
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
                                <label
                                    htmlFor="lagna-degree"
                                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                                >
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
                                    className="w-full bg-background/80 border border-input rounded-2xl px-4 py-3.5 text-base font-mono font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all shadow-sm"
                                />
                            </div>
                        </div>

                        {/* Optional Date & Time for Context */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label
                                    htmlFor="birth-date-d9"
                                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                                >
                                    Date of Birth
                                </label>
                                <div className="relative">
                                    <input
                                        id="birth-date-d9"
                                        type="date"
                                        value={birthDate}
                                        onChange={(e) => setBirthDate(e.target.value)}
                                        className="w-full bg-background/80 border border-input rounded-2xl px-4 py-3 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/40 shadow-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="birth-time-d9"
                                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                                >
                                    Time of Birth
                                </label>
                                <div className="relative">
                                    <input
                                        id="birth-time-d9"
                                        type="time"
                                        value={birthTime}
                                        onChange={(e) => setBirthTime(e.target.value)}
                                        className="w-full bg-background/80 border border-input rounded-2xl px-4 py-3 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/40 shadow-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={isCalculating}
                                className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-rose-600 text-white font-semibold text-base shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/35 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {isCalculating ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        <span>Constructing 9th Divisional Harmonic...</span>
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-5 h-5" />
                                        <span>Calculate D9 Navamsa Chart</span>
                                    </>
                                )}
                            </button>

                            {result && (
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-secondary/80 hover:bg-secondary text-foreground font-medium transition-all hover:scale-[1.01] cursor-pointer"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                    <span>Reset</span>
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </motion.div>

            {/* Results Presentation */}
            <AnimatePresence mode="wait">
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.45 }}
                        className="mt-8 space-y-6"
                    >
                        {/* Hero Result Banner: Spouse Archetype & Navamsa Lagna */}
                        <div className="bg-gradient-to-br from-purple-500/10 via-card to-rose-500/10 border-2 border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="text-center md:text-left">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 text-purple-700 dark:text-purple-300 text-xs font-semibold mb-2">
                                        <Heart className="w-3.5 h-3.5" />
                                        Navamsa Marital Alignment
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                                        Spouse: {result.spouseAnalysis.spouseArchetype}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1 max-w-md">
                                        7th House in <strong className="text-foreground">{result.spouseAnalysis.seventhHouseSign}</strong> &bull; Ruled by <strong className="text-foreground">{result.spouseAnalysis.seventhLord}</strong>.
                                    </p>
                                </div>

                                {/* Twin Badges */}
                                <div className="flex items-center gap-4 sm:gap-6">
                                    {/* Navamsa Lagna Badge */}
                                    <div className="flex flex-col items-center bg-card/90 border border-purple-500/40 rounded-2xl p-4 sm:p-5 shadow-md min-w-[120px] sm:min-w-[140px] text-center transform hover:scale-105 transition-transform">
                                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                                            D9 Lagna
                                        </span>
                                        <div className="text-2xl sm:text-3xl font-black text-purple-600 dark:text-purple-400 my-1">
                                            {result.navamsaLagna}
                                        </div>
                                        <span className="text-xs text-muted-foreground font-medium">
                                            D1: {result.lagnaD1}
                                        </span>
                                    </div>

                                    {/* 7th House Sign Badge */}
                                    <div className="flex flex-col items-center bg-card/90 border border-rose-500/40 rounded-2xl p-4 sm:p-5 shadow-md min-w-[120px] sm:min-w-[140px] text-center transform hover:scale-105 transition-transform">
                                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                                            7th House
                                        </span>
                                        <div className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400 my-1">
                                            {result.spouseAnalysis.seventhHouseSign}
                                        </div>
                                        <span className="text-xs text-muted-foreground font-medium">
                                            {result.spouseAnalysis.maritalHarmonyScore} Harmony
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Share & Copy Bar */}
                            <div className="mt-6 pt-5 border-t border-border/70 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">Vargottama Planets:</span>
                                    {result.vargottamaPlanets.length > 0 ? (
                                        <div className="flex items-center gap-1.5">
                                            {result.vargottamaPlanets.map((p) => (
                                                <span
                                                    key={p}
                                                    className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold text-xs"
                                                >
                                                    ★ {p}
                                                </span>
                                            ))}
                                        </div>
                                    ) : (
                                        <span className="text-xs text-muted-foreground italic">None in standard preset</span>
                                    )}
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-secondary/80 hover:bg-secondary text-xs font-semibold text-foreground transition-all cursor-pointer"
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                                                <span>Copied!</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-3.5 h-3.5" />
                                                <span>Copy Summary</span>
                                            </>
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-700 transition-all cursor-pointer shadow-sm"
                                    >
                                        <Share2 className="w-3.5 h-3.5" />
                                        <span>Share Reading</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Visual North Indian Kundali Chart (SVG) */}
                        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
                            <h4 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                                <Compass className="w-4 h-4 text-purple-500" />
                                Interactive North Indian D9 Navamsa Kundali
                            </h4>

                            <div className="max-w-md mx-auto aspect-square relative bg-secondary/30 rounded-2xl p-4 border border-border/80">
                                <svg
                                    viewBox="0 0 400 400"
                                    className="w-full h-full stroke-purple-500/60 dark:stroke-purple-400/60 fill-none stroke-[1.5]"
                                >
                                    {/* Outer Square */}
                                    <rect x="20" y="20" width="360" height="360" />

                                    {/* Main Diagonals */}
                                    <line x1="20" y1="20" x2="380" y2="380" />
                                    <line x1="380" y1="20" x2="20" y2="380" />

                                    {/* Inner Diamond */}
                                    <polygon points="200,20 380,200 200,380 20,200" />

                                    {/* House Annotations & Signs */}
                                    {/* House 1 (Top Center Diamond) */}
                                    <text x="200" y="110" textAnchor="middle" className="fill-purple-600 dark:fill-purple-400 font-bold text-xs stroke-none">
                                        H1 (Lagna) - {result.houses[1].sign}
                                    </text>
                                    <text x="200" y="130" textAnchor="middle" className="fill-foreground font-mono text-[10px] stroke-none">
                                        {result.houses[1].planets.join(", ") || "-"}
                                    </text>

                                    {/* House 7 (Bottom Center Diamond) */}
                                    <text x="200" y="290" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-bold text-xs stroke-none">
                                        H7 (Spouse) - {result.houses[7].sign}
                                    </text>
                                    <text x="200" y="310" textAnchor="middle" className="fill-foreground font-mono text-[10px] stroke-none">
                                        {result.houses[7].planets.join(", ") || "-"}
                                    </text>

                                    {/* House 4 (Left Diamond) */}
                                    <text x="110" y="200" textAnchor="middle" className="fill-muted-foreground font-bold text-[10px] stroke-none">
                                        H4: {result.houses[4].sign}
                                    </text>

                                    {/* House 10 (Right Diamond) */}
                                    <text x="290" y="200" textAnchor="middle" className="fill-muted-foreground font-bold text-[10px] stroke-none">
                                        H10: {result.houses[10].sign}
                                    </text>
                                </svg>
                            </div>
                        </div>

                        {/* In-Depth Spouse Prediction Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Physical Appearance & Traits */}
                            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
                                <h4 className="text-base font-bold text-foreground flex items-center gap-2">
                                    <Eye className="w-4 h-4 text-purple-500" />
                                    Spouse Physical Traits &amp; Aura
                                </h4>

                                <div className="space-y-2">
                                    {result.spouseAnalysis.physicalTraits.map((t) => (
                                        <div key={t} className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                            <span>{t}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-3 border-t border-border/60">
                                    <span className="text-xs font-semibold text-foreground block mb-1">
                                        Where You Are Destined to Meet:
                                    </span>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {result.spouseAnalysis.meetingCircumstances}
                                    </p>
                                </div>
                            </div>

                            {/* Psychological Temperament & Harmony */}
                            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
                                <h4 className="text-base font-bold text-foreground flex items-center gap-2">
                                    <User className="w-4 h-4 text-rose-500" />
                                    Spouse Temperament &amp; Marriage Advice
                                </h4>

                                <div className="flex flex-wrap gap-1.5 mb-2">
                                    {result.spouseAnalysis.psychologicalTraits.map((t) => (
                                        <span
                                            key={t}
                                            className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-medium border border-rose-500/20"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="pt-3 border-t border-border/60">
                                    <span className="text-xs font-semibold text-foreground block mb-1">
                                        Vedic Harmony Guidance:
                                    </span>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {result.spouseAnalysis.recommendedMaritalAdvice}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Planetary Placements Table in D9 */}
                        <div className="bg-card border border-border rounded-2xl p-5 sm:p-6 shadow-sm">
                            <h4 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                                <Award className="w-4 h-4 text-amber-500" />
                                Complete D9 Planetary Positions &amp; Vargottama Status
                            </h4>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs">
                                    <thead className="bg-secondary/70 text-foreground font-semibold border-b border-border">
                                        <tr>
                                            <th className="p-3">Planet</th>
                                            <th className="p-3">D1 Rashi Sign</th>
                                            <th className="p-3">D9 Navamsa Sign</th>
                                            <th className="p-3">D9 House</th>
                                            <th className="p-3">Element</th>
                                            <th className="p-3">Vargottama</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border/60">
                                        {result.planets.map((p) => (
                                            <tr key={p.planet} className="hover:bg-secondary/20">
                                                <td className="p-3 font-bold text-foreground">
                                                    {p.planet}
                                                </td>
                                                <td className="p-3 text-muted-foreground">
                                                    {p.d1Sign} ({p.degree.toFixed(1)}°)
                                                </td>
                                                <td className="p-3 font-semibold text-purple-600 dark:text-purple-400">
                                                    {p.d9Sign}
                                                </td>
                                                <td className="p-3 text-muted-foreground">
                                                    House {p.houseInD9}
                                                </td>
                                                <td className="p-3 text-muted-foreground">
                                                    {p.element}
                                                </td>
                                                <td className="p-3">
                                                    {p.isVargottama ? (
                                                        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold text-[10px]">
                                                            ★ Vargottama
                                                        </span>
                                                    ) : (
                                                        <span className="text-muted-foreground">-</span>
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
