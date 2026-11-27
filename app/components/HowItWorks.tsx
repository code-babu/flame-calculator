import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Step {
    n: string;
    title: string;
    body: string;
}

const STEPS: Step[] = [
    {
        n: "01",
        title: "Enter both names",
        body: "Input your name and your partner or crush's name. Spaces, capitalization, and special symbols are stripped automatically.",
    },
    {
        n: "02",
        title: "Cross out common letters",
        body: "Every letter appearing in both names is crossed out one-for-one. Only unique remaining letters stay for the count.",
    },
    {
        n: "03",
        title: "Count the leftover letters",
        body: "Add up the remaining letters from both names. This sum forms the elimination counter.",
    },
    {
        n: "04",
        title: "Eliminate through F-L-A-M-E-S",
        body: "Count circularly through F-L-A-M-E-S and strike out the letter where the count lands until one destiny letter remains.",
    },
];

export const HowItWorks = () => {
    return (
        <section id="how-it-works" className="border-t border-[#fecdd3] bg-[#fff1f2] py-20">
            <div className="mx-auto max-w-6xl px-6">
                <div className="max-w-2xl">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                        Calculation rules
                    </p>

                    <h2 className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl">
                        How to play FLAMES: rules &amp; algorithm
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#6d283d]">
                        Curious about <strong className="font-medium text-[#260917]">how to play the FLAMES game</strong>? The test follows 4 simple rules:
                    </p>
                </div>

                {/* Quick Example Callout */}
                <div className="mt-8 max-w-3xl rounded-xl border border-[#fecdd3] bg-white p-5 sm:p-6">
                    <h3 className="text-sm font-medium text-[#be185d]">
                        Quick example
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[#6d283d] sm:text-sm">
                        <span className="rounded-md border border-[#fecdd3] bg-[#fff5f6] px-3 py-1.5 text-[#260917]">
                            1. &ldquo;Romeo&rdquo; &amp; &ldquo;Juliet&rdquo;
                        </span>
                        <ArrowRight size={14} strokeWidth={1.5} className="text-[#be185d]" />
                        <span className="rounded-md border border-[#fecdd3] bg-[#fff5f6] px-3 py-1.5">
                            2. Remove &ldquo;E&rdquo; (1 pair)
                        </span>
                        <ArrowRight size={14} strokeWidth={1.5} className="text-[#be185d]" />
                        <span className="rounded-md border border-[#fecdd3] bg-[#fff5f6] px-3 py-1.5 tabular-nums">
                            3. 9 letters remaining
                        </span>
                        <ArrowRight size={14} strokeWidth={1.5} className="text-[#be185d]" />
                        <span className="rounded-md bg-[#be185d] px-3 py-1.5 text-white">
                            4. Result: L (Love)
                        </span>
                    </div>
                </div>

                <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                    <ol className="space-y-4">
                        {STEPS.map((s) => (
                            <li
                                key={s.n}
                                className="rounded-xl border border-[#fecdd3] bg-white p-6"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="rounded-md bg-[#ffe4e6] px-2.5 py-0.5 font-mono text-xs font-medium tabular-nums text-[#be185d]">
                                        Step {s.n}
                                    </span>
                                    <h3 className="text-lg font-medium text-[#260917]">
                                        {s.title}
                                    </h3>
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-[#6d283d] sm:text-base">
                                    {s.body}
                                </p>
                            </li>
                        ))}
                    </ol>

                    <div className="space-y-6">
                        <figure className="overflow-hidden rounded-xl border border-[#fecdd3] bg-white">
                            <Image
                                src="/assets/photo-flame-calculator.webp"
                                alt="Couple testing love calculator flames compatibility"
                                width={800}
                                height={560}
                                loading="lazy"
                                decoding="async"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                                className="h-full max-h-[340px] w-full object-cover"
                            />
                            <figcaption className="border-t border-[#ffe4e6] p-4">
                                <p className="font-serif-display text-lg text-[#260917]">
                                    Two names, one playful outcome
                                </p>
                                <p className="mt-0.5 text-xs text-[#883d52]">
                                    Instant, transparent letter cancellation for any two names
                                </p>
                            </figcaption>
                        </figure>

                        {/* Developer Logic Card */}
                        <div className="velvet-surface rounded-xl border border-rose-200/15 p-5 text-[#fff5f6]">
                            <h4 className="text-sm font-medium text-[#fb7185]">
                                FLAMES game code logic
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-[#fecdd3]/80">
                                Modular elimination index formula in JavaScript:
                            </p>
                            <pre className="mt-3 overflow-x-auto rounded-lg border border-rose-200/15 bg-black/35 p-3 font-mono text-[11px] leading-relaxed text-[#34d399]">
{`let flames = ['F', 'L', 'A', 'M', 'E', 'S'];
let idx = 0;
while (flames.length > 1) {
  idx = (idx + count - 1) % flames.length;
  flames.splice(idx, 1);
}`}
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
