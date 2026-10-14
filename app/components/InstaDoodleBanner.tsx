import Image from "next/image";
import { Sparkles, ExternalLink, Video, Wand2, Star, Zap } from "lucide-react";

interface InstaDoodleBannerProps {
    className?: string;
}

const INSTADOODLE_LINK = "https://edcab6klroldlzecpe8venr3q0.hop.clickbank.net";

export const InstaDoodleBanner = ({ className = "" }: InstaDoodleBannerProps) => {
    return (
        <section
            id="instadoodle-ai"
            className={`my-12 px-4 sm:px-6 lg:px-8 ${className}`}
        >
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-purple-200/80 bg-gradient-to-br from-white via-purple-50/40 to-pink-50/30 p-6 shadow-xl sm:p-8 lg:p-10">
                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-purple-300/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-pink-300/20 blur-3xl" />

                <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Visual Showcase */}
                    <div className="lg:col-span-5">
                        <div className="group relative overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-lg transition-transform duration-300 hover:shadow-xl">
                            <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:aspect-[4/3]">
                                <Image
                                    src="/assets/instadoodle-ai-banner.jpg"
                                    alt="Hand drawing animated whiteboard doodle explainer video with marker pen - InstaDoodle AI"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 1024px) 100vw, 480px"
                                />
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-90" />

                            <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/90 p-3 shadow-md backdrop-blur-md">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="grid h-8 w-8 place-items-center rounded-full bg-purple-100 text-purple-600">
                                            <Video size={16} />
                                        </div>
                                        <div>
                                            <p className="font-poppins text-xs font-bold text-slate-900">
                                                InstaDoodle AI
                                            </p>
                                            <p className="font-inter text-[11px] text-slate-500">
                                                Turn Ideas into Viral Animated Doodles
                                            </p>
                                        </div>
                                    </div>
                                    <span className="flex items-center rounded-full bg-amber-50 px-2 py-0.5 font-inter text-[11px] font-semibold text-amber-700">
                                        ⭐ 4.9/5 (3k+ reviews)
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content & Value Proposition */}
                    <div className="text-center lg:col-span-7 lg:text-left">
                        <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50/80 px-3.5 py-1 font-inter text-xs font-semibold text-purple-700">
                            <Sparkles size={14} className="text-purple-600" />
                            Special 50% Off Lifetime Deal
                        </div>

                        <h2 className="mt-3 font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                            Turn Any Story or Quiz Into Viral Doodle Videos
                        </h2>

                        <p className="mt-3 font-inter text-sm leading-relaxed text-slate-600 sm:text-base">
                            Love creating quizzes, stories, and shareable content? With <strong>InstaDoodle</strong>, you can generate studio-grade hand-drawn animated videos for <strong>Instagram Reels, TikTok, YouTube Shorts &amp; WhatsApp</strong> in just 3 clicks — no animation skills needed.
                        </p>

                        {/* Feature Points */}
                        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            <div className="flex items-start gap-2.5 rounded-xl border border-purple-100/80 bg-white/80 p-3 shadow-2xs">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-purple-100 text-purple-600">
                                    <Wand2 size={15} />
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-slate-800">
                                        AI Text-to-Doodle Video
                                    </p>
                                    <p className="font-inter text-[11px] text-slate-500">
                                        Type any prompt or paste script to animate instantly
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5 rounded-xl border border-pink-100/80 bg-white/80 p-3 shadow-2xs">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-pink-100 text-pink-600">
                                    <Zap size={15} />
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-slate-800">
                                        1,000+ Animated Characters
                                    </p>
                                    <p className="font-inter text-[11px] text-slate-500">
                                        Cute expressions, props &amp; customizable styles
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5 rounded-xl border border-amber-100/80 bg-white/80 p-3 shadow-2xs">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-600">
                                    📱
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-slate-800">
                                        Reels, TikTok &amp; Shorts Ready
                                    </p>
                                    <p className="font-inter text-[11px] text-slate-500">
                                        Export directly in 9:16 vertical or 16:9 widescreen
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-100/80 bg-white/80 p-3 shadow-2xs">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-emerald-100 text-emerald-600">
                                    <Star size={15} />
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-slate-800">
                                        One-Time Lifetime Deal
                                    </p>
                                    <p className="font-inter text-[11px] text-slate-500">
                                        Say goodbye to expensive freelancers &amp; monthly subs
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* CTA Button */}
                        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-start">
                            <a
                                href={INSTADOODLE_LINK}
                                target="_blank"
                                rel="noopener noreferrer sponsored"
                                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 px-8 font-poppins text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(168,85,247,0.55)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_32px_-6px_rgba(168,85,247,0.7)] active:scale-[0.98] sm:w-auto"
                            >
                                <span>Get InstaDoodle Lifetime Deal (50% Off)</span>
                                <ExternalLink size={16} />
                            </a>

                            <span className="font-inter text-xs text-slate-500">
                                ⚡ Instant Access • 45,000+ Active Creators
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
