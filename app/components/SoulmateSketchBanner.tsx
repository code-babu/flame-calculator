import Image from "next/image";
import { Sparkles, ExternalLink, Star, ShieldCheck, Heart } from "lucide-react";

interface SoulmateSketchBannerProps {
    variant?: "full" | "card";
    className?: string;
}

const AFFILIATE_LINK = "https://8ec260rrspmpd5jjs9bf-9etcf.hop.clickbank.net";

export const SoulmateSketchBanner = ({
    variant = "full",
    className = "",
}: SoulmateSketchBannerProps) => {
    if (variant === "card") {
        return (
            <div
                className={`relative overflow-hidden rounded-2xl border border-pink-200/90 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-amber-500/10 p-4 shadow-sm backdrop-blur-xs ${className}`}
            >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl shadow-xs sm:h-20 sm:w-28">
                        <Image
                            src="/assets/soulmate-sketch-banner.jpg"
                            alt="Psychic hand-drawn soulmate portrait sketch on vintage artist desk"
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                            sizes="(max-width: 640px) 100vw, 112px"
                        />
                        <span className="absolute bottom-1 left-1 rounded-md bg-slate-900/80 px-1.5 py-0.5 font-poppins text-[9px] font-bold text-pink-300 backdrop-blur-xs">
                            Hand-Drawn
                        </span>
                    </div>

                    <div className="flex-1 text-left">
                        <div className="flex items-center gap-1.5">
                            <span className="inline-flex items-center gap-1 rounded-full bg-pink-100/90 px-2 py-0.5 font-inter text-[10px] font-semibold text-pink-700">
                                <Sparkles size={11} className="text-pink-600" />
                                Soulmate Reading
                            </span>
                            <span className="flex items-center text-[10px] font-medium text-amber-600">
                                <Star size={11} className="fill-amber-400 text-amber-400 mr-0.5" />
                                4.9/5 (43k+ clients)
                            </span>
                        </div>

                        <h4 className="mt-1 font-poppins text-xs font-bold leading-snug text-slate-900 sm:text-sm">
                            Wondering Who Your True Soulmate Is?
                        </h4>
                        <p className="mt-0.5 font-inter text-[11px] leading-tight text-slate-600">
                            Get an exact hand-drawn psychic sketch of your future partner + when you will meet.
                        </p>
                    </div>

                    <a
                        href={AFFILIATE_LINK}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 px-4 font-poppins text-xs font-bold text-white shadow-md transition-all hover:scale-[1.02] hover:shadow-pink-500/25 active:scale-95"
                    >
                        <span>See My Sketch</span>
                        <ExternalLink size={13} />
                    </a>
                </div>
            </div>
        );
    }

    return (
        <section
            id="soulmate-sketch"
            className={`my-12 px-4 sm:px-6 lg:px-8 ${className}`}
        >
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-pink-200/80 bg-gradient-to-br from-white via-pink-50/40 to-purple-50/30 p-6 shadow-xl sm:p-8 lg:p-10">
                {/* Subtle decorative glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-pink-300/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-purple-300/20 blur-3xl" />

                <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Visual Poster Banner Image */}
                    <div className="lg:col-span-5">
                        <div className="group relative overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-lg transition-transform duration-300 hover:shadow-xl">
                            <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:aspect-[4/3]">
                                <Image
                                    src="/assets/soulmate-sketch-banner.jpg"
                                    alt="Tina Aldea hand-drawn soulmate portrait pencil sketch with candles and astrological charts"
                                    fill
                                    priority
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 1024px) 100vw, 480px"
                                />
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-90" />

                            <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/90 p-3 shadow-md backdrop-blur-md">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="grid h-8 w-8 place-items-center rounded-full bg-pink-100 text-pink-600">
                                            <Heart size={16} fill="currentColor" />
                                        </div>
                                        <div>
                                            <p className="font-poppins text-xs font-bold text-slate-900">
                                                Tina Aldea
                                            </p>
                                            <p className="font-inter text-[11px] text-slate-500">
                                                Psychic &amp; Soulmate Sketch Artist
                                            </p>
                                        </div>
                                    </div>
                                    <span className="flex items-center rounded-full bg-amber-50 px-2 py-0.5 font-inter text-[11px] font-semibold text-amber-700">
                                        ⭐ 4.9/5
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Copy and High-Converting Value Props */}
                    <div className="text-center lg:col-span-7 lg:text-left">
                        <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50/80 px-3.5 py-1 font-inter text-xs font-semibold text-pink-700">
                            <Sparkles size={14} className="text-pink-600" />
                            Special Relationship Discovery
                        </div>

                        <h2 className="mt-3 font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                            Who Is Your True Destined Soulmate?
                        </h2>

                        <p className="mt-3 font-inter text-sm leading-relaxed text-slate-600 sm:text-base">
                            You just discovered your compatibility with the FLAMES game, but have you ever wondered what your real soulmate actually looks like? 
                            Renowned psychic artist <strong>Tina Aldea</strong> has helped over <strong>43,000+ people</strong> worldwide discover their destiny with hand-drawn soulmate portrait sketches and deep intuitive readings.
                        </p>

                        {/* Feature Badges */}
                        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            <div className="flex items-start gap-2.5 rounded-xl border border-pink-100/80 bg-white/80 p-3 shadow-2xs">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-pink-100 text-pink-600">
                                    ✍️
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-slate-800">
                                        Realistic Hand-Drawn Sketch
                                    </p>
                                    <p className="font-inter text-[11px] text-slate-500">
                                        Detailed pencil portrait of their facial features
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5 rounded-xl border border-purple-100/80 bg-white/80 p-3 shadow-2xs">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-purple-100 text-purple-600">
                                    ⏳
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-slate-800">
                                        Exact Meeting Timeline
                                    </p>
                                    <p className="font-inter text-[11px] text-slate-500">
                                        Find out when &amp; where your paths are destined to cross
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5 rounded-xl border border-amber-100/80 bg-white/80 p-3 shadow-2xs">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-600">
                                    🔮
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-slate-800">
                                        Personality &amp; Zodiac Traits
                                    </p>
                                    <p className="font-inter text-[11px] text-slate-500">
                                        Deep character profile and cosmic compatibility
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-100/80 bg-white/80 p-3 shadow-2xs">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-emerald-100 text-emerald-600">
                                    <ShieldCheck size={16} />
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-slate-800">
                                        100% Private &amp; Fast Delivery
                                    </p>
                                    <p className="font-inter text-[11px] text-slate-500">
                                        Delivered discreetly to your personal email
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* CTA and Reassurance */}
                        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-start">
                            <a
                                href={AFFILIATE_LINK}
                                target="_blank"
                                rel="noopener noreferrer sponsored"
                                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 px-8 font-poppins text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(255,46,147,0.55)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_32px_-6px_rgba(255,46,147,0.7)] active:scale-[0.98] sm:w-auto"
                            >
                                <span>Get Your Soulmate Sketch &amp; Reading</span>
                                <ExternalLink size={16} />
                            </a>

                            <span className="font-inter text-xs text-slate-500">
                                ✨ 43,000+ Happy Customers Worldwide
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
