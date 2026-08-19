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
                    What is the Love Calculator FLAMES Game?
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
                                The <strong className="font-semibold text-slate-900">love calculator flames</strong> is a legendary name-compatibility game. By eliminating common letters from two names and counting the remainder, it reveals whether a pair is destined for <strong className="text-pink-600">Friends, Love, Affection, Marriage, Enemies, or Soulmates</strong>.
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
                    Unlike random percentage generators, this <strong className="font-semibold text-slate-800">love calculator flames</strong> tool uses a 100% deterministic mathematical formula. Every calculation follows the time-tested classroom rules passed down through generations.
                </p>
                <p>
                    Whether you are testing a high school crush, evaluating a new match, or sharing a nostalgic laugh with your best friend, the FLAMES test delivers instant clarity and entertaining insights.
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
                        Calculates destiny based strictly on matching letter elimination — no random numbers.
                    </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                        <HeartHandshake size={18} />
                    </div>
                    <h4 className="mt-3 font-poppins text-base font-semibold text-slate-800">
                        6 Clear Outcomes
                    </h4>
                    <p className="mt-1 font-inter text-xs leading-relaxed text-slate-500 sm:text-sm">
                        Get meaningful relationship categorizations instead of an arbitrary percentage score.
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
                        Zero sign-ups or personal logs. Your names remain strictly in your browser.
                    </p>
                </div>
            </Reveal>
        </section>
    );
};