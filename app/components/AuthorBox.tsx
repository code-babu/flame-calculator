import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface AuthorBoxProps {
    className?: string;
    showArticlesLink?: boolean;
}

export const AuthorBox = ({ className = "", showArticlesLink = true }: AuthorBoxProps) => {
    return (
        <section
            aria-label="About the Author"
            className={`rounded-2xl border border-[#fecdd3] bg-white p-6 sm:p-7 ${className}`}
        >
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div className="relative shrink-0">
                    <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-[#fecdd3] sm:h-24 sm:w-24">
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
                        className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-[#16a34a] text-white"
                    >
                        <CheckCircle2 size={13} strokeWidth={1.75} />
                    </span>
                </div>

                <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#ffe4e6] px-2.5 py-0.5 text-xs font-medium text-[#be185d]">
                            Author &amp; Lead Engineer
                        </span>
                        <span className="font-mono text-xs text-[#883d52]">
                            Mathematical Fact-Checker
                        </span>
                    </div>

                    <h3 className="font-serif-display text-xl font-medium text-[#260917]">
                        <Link
                            href="/author/danish-khan"
                            className="transition-colors hover:text-[#be185d]"
                        >
                            Danish Khan
                        </Link>
                    </h3>

                    <p className="text-sm leading-relaxed text-[#6d283d]">
                        Founder and lead algorithm developer at FLAMES Calculator. Danish specializes in combinatorial math, discrete probability, and nostalgic 90s gaming mechanics, engineering the platform&apos;s deterministic client-side calculation engines.
                    </p>

                    {showArticlesLink && (
                        <div className="pt-1">
                            <Link
                                href="/author/danish-khan"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#be185d] transition-colors hover:text-[#9f1239]"
                            >
                                <span>Read full bio &amp; algorithmic methodology</span>
                                <ArrowRight size={14} strokeWidth={1.5} />
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
