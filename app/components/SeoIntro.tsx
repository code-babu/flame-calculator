import { Reveal } from "@/components/Reveal";
import { Sparkles, CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";

export const SeoIntro = () => {
    return (
        <section className="mx-auto max-w-4xl px-5 py-20">
            <Reveal>
                <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-pink-500" />
                    <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                        Overview &amp; Guide
                    </p>
                </div>

                <h2 className="mt-3 font-poppins text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    What is the FLAMES Game &amp; Love Calculator?
                </h2>
            </Reveal>

            {/* Quick summary callout box for maximum readability */}
            <Reveal delay={0.08} className="mt-6">
                <div className="rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50/80 via-white to-purple-50/80 p-5 sm:p-6 shadow-sm">
                    <div className="flex items-start gap-3">
                        <Sparkles className="mt-1 h-5 w-5 shrink-0 text-pink-500" />
                        <div>
                            <h3 className="font-poppins text-base font-semibold text-slate-800">
                                Quick Summary at a Glance
                            </h3>
                            <p className="mt-1 font-inter text-sm leading-relaxed text-slate-600 sm:text-base">
                                The <strong className="font-semibold text-slate-900">FLAMES game</strong> is a legendary <strong className="text-pink-600">name compatibility game on paper</strong> and online love test. Played as the iconic <strong className="text-slate-900">FLAMES childhood game</strong> of the 1990s, it eliminates common letters between two names and counts the remainder to reveal: <strong className="text-pink-600">Friends, Love, Affection, Marriage, Enemies, or Soulmates</strong>.
                            </p>
                        </div>
                    </div>
                </div>
            </Reveal>

            {/* Core readable explanations */}
            <Reveal
                delay={0.12}
                className="mt-8 space-y-5 font-inter text-base leading-relaxed text-slate-600 sm:text-lg"
            >
                <p>
                    Whether you remember it as the <strong className="font-semibold text-slate-800">FLAMES 90s game</strong> scribbled secretly in school notebooks, the classic <strong className="font-semibold text-slate-800">FLAMES paper game</strong>, or are looking for the <strong className="font-semibold text-pink-600">best FLAMES website</strong> (often searched as <em>falmes</em> or <em>flames name game</em>), our platform provides 100% deterministic mathematical accuracy.
                </p>
                <p>
                    Unlike random percentage generators, this authentic <strong className="font-semibold text-slate-800">true love game with names</strong> follows the strict circular modular elimination rules. Whether you are checking compatibility with a high school crush, evaluating a partner, or testing your best friend, you get instant clarity and deep relationship insights.
                </p>
            </Reveal>

            {/* 3 Readability Feature Cards */}
            <Reveal delay={0.16} className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-100 text-pink-600">
                        <CheckCircle2 size={18} />
                    </div>
                    <h4 className="mt-3 font-poppins text-base font-semibold text-slate-800">
                        Pure Letter Math
                    </h4>
                    <p className="mt-1 font-inter text-xs leading-relaxed text-slate-500 sm:text-sm">
                        Deterministic letter cancellation algorithm based on authentic 90s school rules — no random numbers.
                    </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                        <HeartHandshake size={18} />
                    </div>
                    <h4 className="mt-3 font-poppins text-base font-semibold text-slate-800">
                        6 Destiny Outcomes
                    </h4>
                    <p className="mt-1 font-inter text-xs leading-relaxed text-slate-500 sm:text-sm">
                        Get qualitative relationship classifications: Friends, Love, Affection, Marriage, Enemies, or Soulmates.
                    </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                        <ShieldCheck size={18} />
                    </div>
                    <h4 className="mt-3 font-poppins text-base font-semibold text-slate-800">
                        Private &amp; Free
                    </h4>
                    <p className="mt-1 font-inter text-xs leading-relaxed text-slate-500 sm:text-sm">
                        Zero sign-ups or server data logging. Calculations execute securely right in your browser.
                    </p>
                </div>
            </Reveal>
        </section>
    );
};