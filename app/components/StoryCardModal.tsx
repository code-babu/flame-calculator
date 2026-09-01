"use client";

import { useEffect, useRef, useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    CardOptions,
    CardRatio,
    CardTheme,
    THEME_CONFIGS,
    renderStoryCardToCanvas,
    exportCardAsBlob,
} from "@/lib/card-canvas";
import type { FlamesResult } from "@/lib/flames";
import { soundManager } from "@/lib/audio";
import {
    Download,
    Share2,
    Copy,
    Check,
    Sparkles,
    Loader2,
    Smartphone,
    Square,
} from "lucide-react";

interface StoryCardModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    name1: string;
    name2: string;
    result: FlamesResult | null;
}

export function StoryCardModal({
    open,
    onOpenChange,
    name1,
    name2,
    result,
}: StoryCardModalProps) {
    const [theme, setTheme] = useState<CardTheme>("neon");
    const [ratio, setRatio] = useState<CardRatio>("story");
    const [tagline, setTagline] = useState<string>("");
    const [isRendering, setIsRendering] = useState<boolean>(false);
    const [copied, setCopied] = useState<boolean>(false);
    const [shared, setShared] = useState<boolean>(false);

    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    // Re-render canvas whenever theme, ratio, or tagline changes
    useEffect(() => {
        if (!open || !result || !canvasRef.current) return;

        let isMounted = true;
        setIsRendering(true);

        const options: CardOptions = {
            name1: name1.trim() || "Romeo",
            name2: name2.trim() || "Juliet",
            result,
            theme,
            ratio,
            tagline: tagline.trim() || undefined,
        };

        renderStoryCardToCanvas(canvasRef.current, options)
            .catch((err) => {
                console.error("Canvas render error:", err);
            })
            .finally(() => {
                if (isMounted) setIsRendering(false);
            });

        return () => {
            isMounted = false;
        };
    }, [open, result, name1, name2, theme, ratio, tagline]);

    const handleDownload = async () => {
        if (!canvasRef.current || !result) return;
        soundManager.playPop();

        try {
            const blob = await exportCardAsBlob(canvasRef.current);
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            const filename = `FLAMES_${name1}_and_${name2}_${theme}.png`.replace(
                /\s+/g,
                "_"
            );
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            soundManager.playCelebration();
        } catch (error) {
            console.error("Download error:", error);
        }
    };

    const handleCopyImage = async () => {
        if (!canvasRef.current || !result) return;
        soundManager.playPop();

        try {
            const blob = await exportCardAsBlob(canvasRef.current);
            if (navigator.clipboard && typeof ClipboardItem !== "undefined") {
                const item = new ClipboardItem({ "image/png": blob });
                await navigator.clipboard.write([item]);
                setCopied(true);
                soundManager.playCelebration();
                setTimeout(() => setCopied(false), 2500);
            } else {
                handleDownload();
            }
        } catch (error) {
            console.error("Copy image failed, falling back to download:", error);
            handleDownload();
        }
    };

    const handleNativeShare = async () => {
        if (!canvasRef.current || !result) return;
        soundManager.playPop();

        try {
            const blob = await exportCardAsBlob(canvasRef.current);
            const filename = `FLAMES_${name1}_and_${name2}.png`.replace(/\s+/g, "_");
            const file = new File([blob], filename, { type: "image/png" });

            if (
                navigator.canShare &&
                navigator.canShare({ files: [file] }) &&
                navigator.share
            ) {
                await navigator.share({
                    files: [file],
                    title: `FLAMES Match: ${name1} & ${name2}`,
                    text: `We scored ${result.compatibilityScore}% on FLAMES (${result.meaning.label})! Check your match:`,
                    url: "https://www.flamecalculator.in",
                });
                setShared(true);
                soundManager.playCelebration();
                setTimeout(() => setShared(false), 2500);
            } else {
                handleDownload();
            }
        } catch (err) {
            if ((err as Error).name !== "AbortError") {
                console.error("Native share error:", err);
                handleDownload();
            }
        }
    };

    if (!result) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[96vh] w-[95vw] max-w-3xl overflow-hidden rounded-3xl border-slate-200 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl sm:p-6">
                <DialogHeader className="space-y-1 pb-1">
                    <div className="flex items-center gap-1.5 font-inter text-[11px] font-bold uppercase tracking-wider text-pink-600">
                        <Sparkles size={14} /> Viral Story Card Generator
                    </div>
                    <DialogTitle className="font-poppins text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                        Share Your FLAMES Story Card
                    </DialogTitle>
                    <DialogDescription className="font-inter text-xs text-slate-500">
                        HD aesthetic card customized for Instagram Stories, WhatsApp Status &amp; TikTok.
                    </DialogDescription>
                </DialogHeader>

                <div className="mt-2 grid gap-4 lg:grid-cols-12 lg:items-center">
                    {/* LEFT: Live Preview Canvas (Scaled to fit single screen) */}
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-950 p-2.5 shadow-inner lg:col-span-5">
                        <div
                            className={`relative flex items-center justify-center overflow-hidden rounded-xl shadow-xl transition-all duration-300 ${
                                ratio === "story"
                                    ? "aspect-[9/16] h-[340px] max-h-[44vh] sm:h-[400px] sm:max-h-[48vh]"
                                    : "aspect-square h-[280px] max-h-[38vh] sm:h-[320px] sm:max-h-[42vh]"
                            }`}
                        >
                            <canvas
                                ref={canvasRef}
                                className="h-full w-full object-contain"
                            />
                            {isRendering && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-xs">
                                    <Loader2 className="animate-spin text-pink-400" size={28} />
                                </div>
                            )}
                        </div>
                        <p className="mt-1.5 font-mono text-[10px] text-slate-400">
                            {ratio === "story" ? "Story (1080 × 1920)" : "Square (1080 × 1080)"}
                        </p>
                    </div>

                    {/* RIGHT: Compact Controls (All visible without scrolling) */}
                    <div className="space-y-3 lg:col-span-7">
                        {/* Format / Ratio Selector */}
                        <div>
                            <span className="mb-1 block font-poppins text-[11px] font-bold uppercase tracking-wider text-slate-600">
                                Aspect Ratio
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() => setRatio("story")}
                                    className={`flex items-center justify-center gap-1.5 rounded-xl border p-2 font-inter text-xs font-semibold transition ${
                                        ratio === "story"
                                            ? "border-pink-500 bg-pink-50 text-pink-700 shadow-2xs font-bold"
                                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    <Smartphone size={15} />
                                    <span>Story (9:16)</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRatio("square")}
                                    className={`flex items-center justify-center gap-1.5 rounded-xl border p-2 font-inter text-xs font-semibold transition ${
                                        ratio === "square"
                                            ? "border-pink-500 bg-pink-50 text-pink-700 shadow-2xs font-bold"
                                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    <Square size={15} />
                                    <span>Square (1:1)</span>
                                </button>
                            </div>
                        </div>

                        {/* Theme Switcher */}
                        <div>
                            <span className="mb-1 block font-poppins text-[11px] font-bold uppercase tracking-wider text-slate-600">
                                Card Aesthetic Theme
                            </span>
                            <div className="grid grid-cols-3 gap-2">
                                {(["neon", "receipt", "polaroid"] as CardTheme[]).map((t) => {
                                    const cfg = THEME_CONFIGS[t];
                                    const active = theme === t;
                                    return (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => setTheme(t)}
                                            className={`flex flex-col items-center rounded-xl border p-2 text-center transition ${
                                                active
                                                    ? "border-pink-500 bg-pink-500 text-white shadow-xs"
                                                    : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                                            }`}
                                        >
                                            <span className="text-base">{cfg.icon}</span>
                                            <span className="mt-0.5 font-poppins text-[11px] font-bold truncate w-full">
                                                {cfg.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Custom Love Tagline / Nickname */}
                        <div>
                            <div className="mb-1 flex items-center justify-between">
                                <label
                                    htmlFor="card-tagline"
                                    className="font-poppins text-[11px] font-bold uppercase tracking-wider text-slate-600"
                                >
                                    Custom Tagline / Quote
                                </label>
                                {tagline && (
                                    <button
                                        type="button"
                                        onClick={() => setTagline("")}
                                        className="font-inter text-[10px] text-pink-600 hover:underline"
                                    >
                                        Reset to default
                                    </button>
                                )}
                            </div>
                            <Input
                                id="card-tagline"
                                placeholder={result.meaning.short || result.meaning.summary}
                                value={tagline}
                                onChange={(e) => setTagline(e.target.value)}
                                maxLength={60}
                                className="h-9 rounded-xl border-slate-200 font-inter text-xs shadow-2xs focus-visible:ring-2 focus-visible:ring-pink-500"
                            />

                            {/* Quick Quote Chips */}
                            <div className="mt-1.5 flex flex-wrap gap-1">
                                {[
                                    "✨ Cosmic match",
                                    "💕 Written in the stars",
                                    "🔥 Electric chemistry",
                                    "📸 90s crush forever",
                                ].map((quote) => (
                                    <button
                                        key={quote}
                                        type="button"
                                        onClick={() => {
                                            soundManager.playPop();
                                            setTagline(quote);
                                        }}
                                        className={`rounded-full border px-2 py-0.5 font-inter text-[10px] font-medium transition active:scale-95 ${
                                            tagline === quote
                                                ? "border-pink-400 bg-pink-50 text-pink-700 font-bold"
                                                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-pink-200 hover:bg-white"
                                        }`}
                                    >
                                        {quote}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-2 pt-1">
                            <Button
                                type="button"
                                onClick={handleNativeShare}
                                className="h-11 w-full rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 font-poppins text-xs font-bold text-white shadow-md transition-transform hover:scale-[1.01]"
                            >
                                {shared ? (
                                    <>
                                        <Check size={16} /> Shared Successfully!
                                    </>
                                ) : (
                                    <>
                                        <Share2 size={16} /> Share to WhatsApp / Instagram
                                    </>
                                )}
                            </Button>

                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleDownload}
                                    className="h-9 rounded-xl border-slate-200 font-poppins text-xs font-semibold text-slate-700 hover:bg-slate-100"
                                >
                                    <Download size={14} /> Download PNG
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleCopyImage}
                                    className="h-9 rounded-xl border-slate-200 font-poppins text-xs font-semibold text-slate-700 hover:bg-slate-100"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={14} className="text-emerald-500" /> Copied!
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={14} /> Copy Image
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
