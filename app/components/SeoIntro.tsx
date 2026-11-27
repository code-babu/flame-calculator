import { CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";

export const SeoIntro = () => {
    return (
        <section className="mx-auto max-w-5xl px-6 py-16">
            <div className="max-w-3xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                    <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                    Overview &amp; guide
                </p>

                <h2 className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl">
                    What is the FLAMES game &amp; love calculator?
                </h2>
            </div>

            <div className="mt-6 rounded-r-xl border-l-2 border-[#be185d] bg-white p-5 sm:p-6">
                <h3 className="text-sm font-medium text-[#be185d]">
                    Quick summary
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#260917] sm:text-base">
                    The <strong className="font-medium">FLAMES game</strong> is a 1990s school paper game and love test. It cancels matching letters between two names and counts the remainder to reveal:{" "}
                    <strong className="font-medium text-[#be185d]">Friends, Love, Affection, Marriage, Enemies, or Soulmates</strong>.
                </p>
            </div>

            <div className="mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-[#6d283d]">
                <p>
                    Remember playing FLAMES on notebook paper during school breaks? This tool recreates the 1990s game with transparent, deterministic math.
                </p>
                <p>
                    Unlike random percentage testers, it follows the circular elimination rules step by step so you can inspect every crossed-out letter.
                </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#fecdd3] bg-white p-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ffe4e6] text-[#be185d]">
                        <CheckCircle2 size={18} strokeWidth={1.5} />
                    </div>
                    <h4 className="mt-4 text-base font-medium text-[#260917]">
                        Pure letter math
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#6d283d]">
                        Deterministic letter cancellation based on classic 90s school rules — no random numbers.
                    </p>
                </div>

                <div className="rounded-xl border border-[#fecdd3] bg-white p-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f3e8ff] text-[#7e22ce]">
                        <HeartHandshake size={18} strokeWidth={1.5} />
                    </div>
                    <h4 className="mt-4 text-base font-medium text-[#260917]">
                        6 destiny outcomes
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#6d283d]">
                        Qualitative relationship classifications: Friends, Love, Affection, Marriage, Enemies, or Soulmates.
                    </p>
                </div>

                <div className="rounded-xl border border-[#fecdd3] bg-white p-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#d1fae5] text-[#047857]">
                        <ShieldCheck size={18} strokeWidth={1.5} />
                    </div>
                    <h4 className="mt-4 text-base font-medium text-[#260917]">
                        Private &amp; free
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#6d283d]">
                        Zero sign-ups or server data logging. Calculations run locally in your browser.
                    </p>
                </div>
            </div>
        </section>
    );
};
