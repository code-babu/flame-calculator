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

const QUOTE_PRESETS = [
    "Cosmic match",
    "Written in the stars",
    "Electric chemistry",
    "90s crush forever",
] as const;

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
            a.href = url;
            a.download = `FLAMES_${name1}_and_${name2}_${theme}.png`.replace(/\s+/g, "_");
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

            if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
                await navigator.share({
                    files: [file],
                    title: `FLAMES Match: ${name1} & ${name2}`,
                    text: `We scored ${result.compatibilityScore}% on FLAMES (${result.meaning.label})`,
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
            <DialogContent className="max-h-[96vh] w-[95vw] max-w-3xl overflow-hidden rounded-2xl border-[#fecdd3] bg-[#fffafb] p-6 shadow-2xl">
                <DialogHeader className="space-y-1 pb-1">
                    <p className="text-xs font-medium text-[#be185d]">
                        Story card generator
                    </p>
                    <DialogTitle className="font-serif-display text-2xl font-medium tracking-[-0.01em] text-[#260917]">
                        Share your FLAMES story card
                    </DialogTitle>
                    <DialogDescription className="text-xs text-[#6d283d]">
                        Export a 1080px image card for Instagram Stories or WhatsApp Status
                    </DialogDescription>
                </DialogHeader>

                <div className="mt-2 grid gap-4 lg:grid-cols-12 lg:items-center">
                    {/* Preview Canvas */}
                    <div className="flex flex-col items-center justify-center rounded-xl border border-rose-200/20 bg-[#260917] p-3 lg:col-span-5">
                        <div
                            className={`relative flex items-center justify-center overflow-hidden rounded-lg ${
                                ratio === "story"
                                    ? "aspect-[9/16] h-[340px] max-h-[44vh] sm:h-[400px] sm:max-h-[48vh]"
                                    : "aspect-square h-[280px] max-h-[38vh] sm:h-[320px] sm:max-h-[42vh]"
                            }`}
                        >
                            <canvas ref={canvasRef} className="h-full w-full object-contain" />
                            {isRendering && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                                    <Loader2 className="animate-spin text-white" size={24} strokeWidth={1.5} />
                                </div>
                            )}
                        </div>
                        <p className="mt-2 font-mono text-[11px] tabular-nums text-[#fda4af]">
                            {ratio === "story" ? "Story (1080 × 1920)" : "Square (1080 × 1080)"}
                        </p>
                    </div>

                    {/* Controls */}
                    <div className="space-y-4 lg:col-span-7">
                        <div>
                            <span className="mb-1.5 block text-xs font-medium text-[#6d283d]">
                                Aspect ratio
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() => setRatio("story")}
                                    className={`flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border text-xs font-medium transition-colors ${
                                        ratio === "story"
                                            ? "border-[#be185d] bg-[#ffe4e6] text-[#be185d]"
                                            : "border-[#fecdd3] bg-white text-[#6d283d] hover:bg-[#fff1f2]"
                                    }`}
                                >
                                    <Smartphone size={14} strokeWidth={1.5} />
                                    <span>Story (9:16)</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRatio("square")}
                                    className={`flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border text-xs font-medium transition-colors ${
                                        ratio === "square"
                                            ? "border-[#be185d] bg-[#ffe4e6] text-[#be185d]"
                                            : "border-[#fecdd3] bg-white text-[#6d283d] hover:bg-[#fff1f2]"
                                    }`}
                                >
                                    <Square size={14} strokeWidth={1.5} />
                                    <span>Square (1:1)</span>
                                </button>
                            </div>
                        </div>

                        <div>
                            <span className="mb-1.5 block text-xs font-medium text-[#6d283d]">
                                Card theme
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
                                            className={`flex h-10 cursor-pointer items-center justify-center rounded-lg border px-2 text-xs font-medium transition-colors ${
                                                active
                                                    ? "border-[#be185d] bg-[#be185d] text-white"
                                                    : "border-[#fecdd3] bg-white text-[#260917] hover:bg-[#fff1f2]"
                                            }`}
                                        >
                                            <span className="truncate">{cfg.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div>
                            <div className="mb-1.5 flex items-center justify-between">
                                <label htmlFor="card-tagline" className="text-xs font-medium text-[#6d283d]">
                                    Custom tagline
                                </label>
                                {tagline && (
                                    <button
                                        type="button"
                                        onClick={() => setTagline("")}
                                        className="cursor-pointer text-xs text-[#be185d] hover:underline"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>
                            <Input
                                id="card-tagline"
                                placeholder={result.meaning.short || result.meaning.summary}
                                value={tagline}
                                onChange={(e) => setTagline(e.target.value)}
                                maxLength={60}
                                className="h-9 rounded-lg border-[#fecdd3] bg-white text-xs shadow-none focus-visible:border-[#be185d] focus-visible:ring-2 focus-visible:ring-[#be185d]/20"
                            />

                            <div className="mt-2 flex flex-wrap gap-1.5">
                                {QUOTE_PRESETS.map((quote) => (
                                    <button
                                        key={quote}
                                        type="button"
                                        onClick={() => {
                                            soundManager.playPop();
                                            setTagline(quote);
                                        }}
                                        className={`cursor-pointer rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                                            tagline === quote
                                                ? "border-[#be185d] bg-[#ffe4e6] text-[#be185d]"
                                                : "border-[#fecdd3] bg-[#fff5f6] text-[#6d283d] hover:bg-[#ffe4e6]"
                                        }`}
                                    >
                                        {quote}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2 pt-1">
                            <Button
                                type="button"
                                onClick={handleNativeShare}
                                className="h-10 w-full cursor-pointer rounded-lg bg-[#be185d] text-xs font-medium text-white shadow-none hover:bg-[#9f1239]"
                            >
                                {shared ? (
                                    <>
                                        <Check size={15} strokeWidth={1.5} /> Shared
                                    </>
                                ) : (
                                    <>
                                        <Share2 size={15} strokeWidth={1.5} /> Share image
                                    </>
                                )}
                            </Button>

                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleDownload}
                                    className="h-9 cursor-pointer rounded-lg border-[#fecdd3] bg-white text-xs font-medium text-[#260917] shadow-none hover:bg-[#fff1f2]"
                                >
                                    <Download size={14} strokeWidth={1.5} /> Download PNG
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleCopyImage}
                                    className="h-9 cursor-pointer rounded-lg border-[#fecdd3] bg-white text-xs font-medium text-[#260917] shadow-none hover:bg-[#fff1f2]"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={14} strokeWidth={1.5} className="text-[#16a34a]" /> Copied
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={14} strokeWidth={1.5} /> Copy image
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
