import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, CheckCircle } from "lucide-react";

interface Step {
    n: string;
    title: string;
    body: string;
    pill: string;
}

const STEPS: Step[] = [
    {
        n: "01",
        title: "Enter Both Names",
        body: "Input your name and your partner or crush's name. Spaces, capitalization, and special symbols are cleaned automatically.",
        pill: "Step 1: Input Setup",
    },
    {
        n: "02",
        title: "Cross Out Common Letters",
        body: "Every letter appearing in both names is crossed out one-for-one. Only unique remaining letters stay for the count.",
        pill: "Step 2: Matching Letter Cancellation",
    },
    {
        n: "03",
        title: "Count the Leftover Letters",
        body: "Add up the total number of remaining letters from both names. This sum forms the elimination counter.",
        pill: "Step 3: Summing Remainder",
    },
    {
        n: "04",
        title: "Eliminate Through F-L-A-M-E-S",
        body: "Count circularly through F-L-A-M-E-S and drop the letter where the count lands until just one destiny letter survives.",
        pill: "Step 4: Circular Elimination",
    },
];

export const HowItWorks = () => {
    return (
        <section id="how-it-works" className="bg-gradient-to-b from-white to-slate-50/50 py-20">
            <div className="mx-auto max-w-6xl px-5">
                <Reveal className="max-w-2xl">
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-2 w-2 rounded-full bg-pink-500" />
                        <p className="font-inter text-xs font-semibold text-pink-600">
                            Calculation Rules
                        </p>
                    </div>

                    <h2 className="mt-3 font-poppins text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    How to Do FLAMES: Rules &amp; Calculation Algorithm
                </h2>

                <p className="mt-4 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    Curious about <strong className="font-semibold text-slate-900">how to play FLAMES game</strong> or <strong className="font-semibold text-pink-600">how to find FLAMES between two names</strong>? The game relies on 4 simple mathematical rules. Here is how to check FLAMES step-by-step:
                </p>
            </Reveal>

            {/* Visual Formula Callout Box */}
            <Reveal delay={0.08} className="mt-8 max-w-3xl">
                <div className="rounded-2xl border border-pink-200/80 bg-pink-50/60 p-5 sm:p-6 shadow-xs">
                    <h3 className="font-poppins text-sm font-semibold text-pink-700">
                        Quick Example in 10 Seconds:
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-2 font-inter text-xs sm:text-sm font-medium text-slate-700">
                        <span className="rounded-lg bg-white px-3 py-1.5 shadow-xs border border-pink-100">1. &quot;Romeo&quot; &amp; &quot;Juliet&quot;</span>
                        <ArrowRight size={14} className="text-pink-400" />
                        <span className="rounded-lg bg-white px-3 py-1.5 shadow-xs border border-pink-100">2. Remove &quot;E&quot; (1 pair)</span>
                        <ArrowRight size={14} className="text-pink-400" />
                        <span className="rounded-lg bg-white px-3 py-1.5 shadow-xs border border-pink-100">3. 9 Letters Remaining</span>
                        <ArrowRight size={14} className="text-pink-400" />
                        <span className="rounded-lg bg-pink-600 text-white px-3 py-1.5 shadow-xs font-semibold">4. Result: L (Love)</span>
                    </div>
                </div>
            </Reveal>

            <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <ol className="space-y-4">
                    {STEPS.map((s, i) => (
                        <Reveal key={s.n} delay={i * 0.07}>
                            <li className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
                                <span className="pointer-events-none absolute -right-2 -top-6 font-poppins text-7xl font-bold text-pink-50/70 select-none">
                                    {s.n}
                                </span>

                                <div className="relative">
                                    <div className="flex items-center gap-2">
                                        <span className="inline-flex items-center rounded-lg bg-pink-100 px-3 py-1 font-inter text-xs font-bold text-pink-700 ring-1 ring-pink-200/60">
                                            {s.pill}
                                        </span>
                                    </div>

                                    <h3 className="mt-2.5 font-poppins text-lg font-semibold text-slate-900 sm:text-xl">
                                        {s.title}
                                    </h3>

                                    <p className="mt-1.5 font-inter text-sm leading-relaxed text-slate-600 sm:text-base">
                                        {s.body}
                                    </p>
                                </div>
                            </li>
                        </Reveal>
                    ))}
                </ol>

                <div className="space-y-6">
                    <Reveal delay={0.15}>
                        <figure className="relative overflow-hidden rounded-3xl shadow-xl">
                            <Image
                                src="/assets/photo-flame-calculator.webp"
                                alt="Couple testing love calculator flames compatibility"
                                width={800}
                                height={560}
                                loading="lazy"
                                decoding="async"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                                className="h-full max-h-[380px] w-full object-cover"
                            />

                            <figcaption className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/80 p-4 backdrop-blur-md">
                                <p className="font-serif-display text-lg italic text-slate-800 sm:text-xl">
                                    &ldquo;Two names, one playful destiny.&rdquo;
                                </p>
                                <p className="mt-1 font-inter text-xs text-slate-500">
                                    Instant, transparent letter cancellation for two names
                                </p>
                            </figcaption>
                        </figure>
                    </Reveal>

                    {/* Developer / Math FLAMES Game Code Logic Card */}
                    <Reveal delay={0.2}>
                        <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white shadow-md">
                            <h4 className="font-poppins text-sm font-semibold text-pink-400">
                                💻 FLAMES Game Code &amp; Algorithm Logic
                            </h4>
                            <p className="mt-1 font-inter text-xs leading-relaxed text-slate-300">
                                For programmers searching for <strong className="text-white">FLAMES game code</strong>:
                            </p>
                            <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-950 p-3 font-mono text-[11px] text-emerald-400">
{`// Modular elimination index formula:
let flames = ['F', 'L', 'A', 'M', 'E', 'S'];
let idx = 0;
while (flames.length > 1) {
  idx = (idx + count - 1) % flames.length;
  flames.splice(idx, 1);
}`}
                            </pre>
                        </div>
                    </Reveal>
                </div>
            </div>
            </div>
        </section>
    );
};