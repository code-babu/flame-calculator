import Image from "next/image";
import { Sparkles, ExternalLink, ShoppingBag, Heart, ShieldCheck, Check } from "lucide-react";

interface HeartCraftedPeonyDressBannerProps {
    variant?: "full" | "card" | "inline";
    className?: string;
}

export const SHOPIFY_PRODUCT_URL =
    "https://heartcraftedindia.myshopify.com/products/luxurious-navy-gold-peony-a-line-dress";

export const HeartCraftedPeonyDressBanner = ({
    variant = "full",
    className = "",
}: HeartCraftedPeonyDressBannerProps) => {
    // ─── CARD VARIANT: Sleek, high-converting inline card for calculator results ───
    if (variant === "card") {
        return (
            <aside
                aria-label="Sponsored recommendation: HeartCrafted Elegant Peony Dress"
                className={`w-full overflow-hidden rounded-2xl border border-amber-200/90 bg-gradient-to-br from-amber-50/60 via-white to-pink-50/50 p-3.5 shadow-sm transition-all hover:shadow-md ${className}`}
            >
                {/* Transparency / AdSense Compliance Label */}
                <div className="flex items-center justify-between gap-2 pb-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100/90 px-2 py-0.5 font-inter text-[10px] font-bold uppercase tracking-wider text-amber-900">
                        <Sparkles size={11} className="text-amber-600" />
                        Curated Style Pick &bull; Sponsored
                    </span>
                    <span className="font-inter text-[10px] font-medium text-slate-500">
                        HeartCrafted India
                    </span>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    {/* Thumbnail Image */}
                    <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl border border-amber-100 bg-slate-900 sm:h-24 sm:w-24">
                        <Image
                            src="/assets/heartcrafted-peony-dress-thumb.webp"
                            alt="HeartCrafted Luxurious Navy and Gold Peony Floral A-Line Dress"
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                            sizes="(max-width: 640px) 100vw, 96px"
                        />
                        <span className="absolute bottom-1 left-1 rounded-md bg-slate-950/80 px-1.5 py-0.5 font-poppins text-[9px] font-bold text-amber-300 backdrop-blur-xs">
                            A-Line Fit
                        </span>
                    </div>

                    {/* Copy */}
                    <div className="flex-1 text-left">
                        <h4 className="font-poppins text-xs font-bold leading-snug text-slate-900 sm:text-sm">
                            Planning Your Date? Elegant Peony Floral Dress
                        </h4>
                        <p className="mt-0.5 font-inter text-[11px] leading-tight text-slate-600">
                            Timeless navy &amp; gold floral print, breathable soft fabric, and a flattering silhouette for dates, brunches &amp; special moments.
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-2 font-inter text-[10px] text-slate-500">
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                                <Check size={11} /> Soft &amp; Comfortable
                            </span>
                            <span className="inline-flex items-center gap-1 text-pink-700 font-medium">
                                <Heart size={10} fill="currentColor" /> Flattering Cut
                            </span>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <a
                        href={SHOPIFY_PRODUCT_URL}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        aria-label="Shop Luxurious Navy Gold Peony A-Line Dress on HeartCrafted (opens in a new tab)"
                        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-600 via-pink-600 to-rose-600 px-4 font-poppins text-xs font-bold text-white shadow-md transition-all hover:scale-[1.02] hover:shadow-pink-500/25 active:scale-95 sm:self-center"
                    >
                        <ShoppingBag size={13} />
                        <span>Shop Now</span>
                        <ExternalLink size={12} />
                    </a>
                </div>
            </aside>
        );
    }

    // ─── FULL EDITORIAL VARIANT: Luxury boutique showcase for home and content pages ───
    return (
        <section
            id="curated-style"
            aria-label="Featured style recommendation: HeartCrafted Elegant Floral Dress"
            className={`my-14 px-4 sm:px-6 lg:px-8 ${className}`}
        >
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-amber-200/80 bg-gradient-to-br from-slate-950 via-[#0e172a] to-[#1e1e38] p-6 text-white shadow-2xl sm:p-8 lg:p-12">
                {/* Subtle Ambient Decorative Glows */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-pink-500/15 blur-3xl" />

                <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* Visual Media Showcase */}
                    <div className="lg:col-span-5">
                        <div className="group relative overflow-hidden rounded-2xl border border-amber-300/30 bg-slate-900/80 shadow-2xl transition-all duration-300 hover:border-amber-300/60">
                            <div className="relative aspect-[1200/1312] w-full">
                                <Image
                                    src="/assets/heartcrafted-peony-dress.webp"
                                    alt="HeartCrafted Elegant Floral A-Line Dress in Navy and Gold with rich peony pattern"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 1024px) 100vw, 480px"
                                />
                            </div>

                            {/* Floating Boutique Tag */}
                            <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/10 bg-slate-950/85 p-3 shadow-lg backdrop-blur-md">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="grid h-8 w-8 place-items-center rounded-full bg-amber-400/20 text-amber-300">
                                            <Heart size={15} fill="currentColor" />
                                        </div>
                                        <div>
                                            <p className="font-poppins text-xs font-bold text-white">
                                                HeartCrafted&trade; India
                                            </p>
                                            <p className="font-inter text-[11px] text-amber-200/80">
                                                Official Brand Collection
                                            </p>
                                        </div>
                                    </div>
                                    <span className="rounded-md border border-amber-400/40 bg-amber-500/20 px-2 py-0.5 font-poppins text-[10px] font-bold text-amber-300">
                                        Best Seller
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Editorial Copy and Conversion Value Props */}
                    <div className="text-center lg:col-span-7 lg:text-left">
                        {/* Sponsorship Disclosure (Google AdSense Compliant) */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-3.5 py-1 font-inter text-xs font-semibold text-amber-300">
                            <Sparkles size={13} className="text-amber-400" />
                            Curated Romantic Style &bull; Sponsored Partner
                        </div>

                        <h2 className="mt-3.5 font-poppins text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                            Step Out in Grace: The Luxurious Navy &amp; Gold Peony Dress
                        </h2>

                        <p className="mt-3.5 font-inter text-sm leading-relaxed text-slate-300 sm:text-base">
                            Whether you just calculated your FLAMES compatibility or you&apos;re planning your next romantic dinner date, brunch with friends, or special occasion, this <strong className="text-amber-300 font-semibold">HeartCrafted</strong> A-line floral dress brings an effortlessly chic, timeless aesthetic.
                        </p>

                        {/* 4 Feature Badges (From Creative Poster) */}
                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-xs">
                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber-400/20 text-amber-300 text-sm">
                                    🍃
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-white">
                                        Soft &amp; Comfortable
                                    </p>
                                    <p className="font-inter text-[11px] leading-tight text-slate-400">
                                        Premium lightweight, skin-friendly fabric for all-day ease.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-xs">
                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-pink-400/20 text-pink-300 text-sm">
                                    👗
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-white">
                                        Flattering A-Line Fit
                                    </p>
                                    <p className="font-inter text-[11px] leading-tight text-slate-400">
                                        Elegantly cinches at the waist with a flowing, graceful drape.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-xs">
                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-purple-400/20 text-purple-300 text-sm">
                                    🌸
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-white">
                                        Elegant Floral Print
                                    </p>
                                    <p className="font-inter text-[11px] leading-tight text-slate-400">
                                        Midnight navy backdrop highlighted by radiant gold peonies.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-xs">
                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-emerald-400/20 text-emerald-300 text-sm">
                                    ✨
                                </span>
                                <div className="text-left">
                                    <p className="font-poppins text-xs font-bold text-white">
                                        Perfect for Every Occasion
                                    </p>
                                    <p className="font-inter text-[11px] leading-tight text-slate-400">
                                        Ideal for brunch dates, casual outings, and romantic celebrations.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Callout Quote */}
                        <div className="mt-5 rounded-xl border border-amber-400/20 bg-amber-500/10 px-4 py-2.5 text-left">
                            <p className="font-serif-display text-xs italic text-amber-200 sm:text-sm">
                                &ldquo;Style it Your Way! Perfect for casual outings, brunch dates, and special days.&rdquo;
                            </p>
                        </div>

                        {/* CTA Button and Reassurance */}
                        <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-start">
                            <a
                                href={SHOPIFY_PRODUCT_URL}
                                target="_blank"
                                rel="noopener noreferrer sponsored"
                                aria-label="Shop Elegant Floral A-Line Dress on HeartCrafted India (opens in a new tab)"
                                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-pink-600 to-rose-600 px-8 font-poppins text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(245,158,11,0.45)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_32px_-6px_rgba(245,158,11,0.6)] active:scale-[0.98] sm:w-auto"
                            >
                                <ShoppingBag size={16} />
                                <span>Shop Now on HeartCrafted</span>
                                <ExternalLink size={15} />
                            </a>

                            <div className="flex items-center gap-2 font-inter text-xs text-slate-400">
                                <ShieldCheck size={15} className="text-emerald-400" />
                                <span>Official Shopify Store &bull; Secure Checkout</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

