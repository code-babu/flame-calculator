import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Sparkles, ArrowRight } from "lucide-react";

interface AuthorBoxProps {
    className?: string;
    showArticlesLink?: boolean;
}

export const AuthorBox = ({ className = "", showArticlesLink = true }: AuthorBoxProps) => {
    return (
        <section
            aria-label="About the Author"
            className={`rounded-3xl border border-pink-200/80 bg-gradient-to-br from-white via-pink-50/30 to-purple-50/20 p-6 shadow-xs sm:p-7 ${className}`}
        >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="relative shrink-0">
                    <div className="relative h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-2xl border-2 border-pink-300 shadow-md">
                        <Image
                            src="/authors/danish-khan.jpg"
                            alt="Danish Khan - Founder & Lead Algorithm Developer"
                            fill
                            sizes="(max-width: 640px) 80px, 96px"
                            className="object-cover"
                        />
                    </div>
                    <span
                        title="Verified Author & Engineer"
                        className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-white shadow-xs border-2 border-white"
                    >
                        <CheckCircle2 size={13} />
                    </span>
                </div>

                <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="font-inter text-[11px] font-bold uppercase tracking-wider text-pink-600 bg-pink-100/70 px-2.5 py-0.5 rounded-full">
                            Author &amp; Lead Engineer
                        </span>
                        <span className="flex items-center gap-1 font-inter text-[11px] text-slate-500">
                            <Sparkles size={12} className="text-amber-500" /> Mathematical Fact-Checker
                        </span>
                    </div>

                    <h3 className="font-poppins text-xl font-bold text-slate-900">
                        <Link
                            href="/author/danish-khan"
                            className="hover:text-pink-600 transition-colors"
                        >
                            Danish Khan
                        </Link>
                    </h3>

                    <p className="font-inter text-xs sm:text-sm leading-relaxed text-slate-600">
                        Founder and lead algorithm developer at FLAMES Calculator. Danish specializes in combinatorial math, discrete probability, and nostalgic 90s gaming mechanics. He engineered the platform&apos;s 100% deterministic client-side calculation engines and privacy-first architecture.
                    </p>

                    {showArticlesLink && (
                        <div className="pt-1">
                            <Link
                                href="/author/danish-khan"
                                className="inline-flex items-center gap-1.5 font-poppins text-xs font-semibold text-pink-600 hover:text-pink-700 transition"
                            >
                                Read full bio &amp; algorithmic methodology <ArrowRight size={13} />
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

