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
            <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto rounded-[2rem] border-slate-200 bg-white/95 p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
                <DialogHeader>
                    <div className="flex items-center gap-2 font-inter text-xs font-bold uppercase tracking-wider text-pink-600">
                        <Sparkles size={16} /> Viral Story Card Generator
                    </div>
                    <DialogTitle className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Share Your FLAMES Story Card
                    </DialogTitle>
                    <DialogDescription className="font-inter text-sm text-slate-500">
                        Customize and export an HD aesthetic story card for Instagram, WhatsApp, TikTok, or Snapchat.
                    </DialogDescription>
                </DialogHeader>

                <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-start">
                    {/* LEFT: Live Preview Canvas */}
                    <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-slate-950 p-4 shadow-inner lg:col-span-6">
                        <div
                            className={`relative flex items-center justify-center overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 ${
                                ratio === "story"
                                    ? "aspect-[9/16] w-full max-w-[280px] sm:max-w-[320px]"
                                    : "aspect-square w-full max-w-[280px] sm:max-w-[320px]"
                            }`}
                        >
                            <canvas
                                ref={canvasRef}
                                className="h-full w-full object-contain"
                            />
                            {isRendering && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-xs">
                                    <Loader2 className="animate-spin text-pink-400" size={32} />
                                </div>
                            )}
                        </div>
                        <p className="mt-3 font-mono text-[11px] text-slate-400">
                            High-Res Export: {ratio === "story" ? "1080 × 1920 (9:16)" : "1080 × 1080 (1:1)"}
                        </p>
                    </div>

                    {/* RIGHT: Customization Controls */}
                    <div className="space-y-5 lg:col-span-6">
                        {/* Format / Ratio Selector */}
                        <div>
                            <label className="mb-2 block font-poppins text-xs font-semibold uppercase tracking-wider text-slate-700">
                                Aspect Ratio
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() => setRatio("story")}
                                    className={`flex items-center justify-center gap-2 rounded-2xl border p-3 font-inter text-sm font-semibold transition ${
                                        ratio === "story"
                                            ? "border-pink-500 bg-pink-50/80 text-pink-700 shadow-xs"
                                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    <Smartphone size={18} />
                                    <span>Story (9:16)</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRatio("square")}
                                    className={`flex items-center justify-center gap-2 rounded-2xl border p-3 font-inter text-sm font-semibold transition ${
                                        ratio === "square"
                                            ? "border-pink-500 bg-pink-50/80 text-pink-700 shadow-xs"
                                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    <Square size={18} />
                                    <span>Square (1:1)</span>
                                </button>
                            </div>
                        </div>

                        {/* Theme Switcher */}
                        <div>
                            <label className="mb-2 block font-poppins text-xs font-semibold uppercase tracking-wider text-slate-700">
                                Card Aesthetic Theme
                            </label>
                            <div className="grid gap-2 sm:grid-cols-3">
                                {(["neon", "receipt", "polaroid"] as CardTheme[]).map((t) => {
                                    const cfg = THEME_CONFIGS[t];
                                    const active = theme === t;
                                    return (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => setTheme(t)}
                                            className={`flex flex-col items-start rounded-2xl border p-3 text-left transition ${
                                                active
                                                    ? "border-pink-500 bg-pink-500 text-white shadow-md"
                                                    : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                                            }`}
                                        >
                                            <span className="text-xl">{cfg.icon}</span>
                                            <span className="mt-1 font-poppins text-xs font-bold">
                                                {cfg.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Custom Love Tagline / Nickname */}
                        <div>
                            <label
                                htmlFor="card-tagline"
                                className="mb-2 block font-poppins text-xs font-semibold uppercase tracking-wider text-slate-700"
                            >
                                Custom Tagline / Quote (Optional)
                            </label>
                            <Input
                                id="card-tagline"
                                placeholder={result.meaning.short || result.meaning.summary}
                                value={tagline}
                                onChange={(e) => setTagline(e.target.value)}
                                maxLength={60}
                                className="rounded-xl border-slate-200 font-inter text-sm"
                            />
                            <p className="mt-1 font-inter text-[11px] text-slate-400">
                                Leave blank to use the automated romantic summary.
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-2.5 pt-2">
                            <Button
                                type="button"
                                onClick={handleNativeShare}
                                className="w-full rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 py-6 font-poppins font-bold text-white shadow-lg shadow-pink-500/25 transition-transform hover:scale-[1.01]"
                            >
                                {shared ? (
                                    <>
                                        <Check size={18} /> Shared Successfully!
                                    </>
                                ) : (
                                    <>
                                        <Share2 size={18} /> Share to WhatsApp / Instagram
                                    </>
                                )}
                            </Button>

                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleDownload}
                                    className="rounded-2xl border-slate-200 font-poppins text-xs font-semibold text-slate-700 hover:bg-slate-100"
                                >
                                    <Download size={15} /> Download PNG
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleCopyImage}
                                    className="rounded-2xl border-slate-200 font-poppins text-xs font-semibold text-slate-700 hover:bg-slate-100"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={15} className="text-emerald-500" /> Copied!
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={15} /> Copy Image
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
