import Image from "next/image";
import { Reveal } from "@/components/Reveal";

interface Step {
    n: string;
    title: string;
    body: string;
}

const STEPS: Step[] = [
    {
        n: "01",
        title: "Write both names",
        body: "Start with your name and your partner's name. Spaces, punctuation, and capitalization are ignored so the count stays simple.",
    },
    {
        n: "02",
        title: "Remove common letters",
        body: "Each letter that appears in both names is cancelled out, one pair at a time. What stays behind is the unique part of the two names.",
    },
    {
        n: "03",
        title: "Count what remains",
        body: "Add up the leftover letters from both names. That number becomes the starting point for the next step.",
    },
    {
        n: "04",
        title: "Cycle through F-L-A-M-E-S",
        body: "Use that count to remove letters from FLAMES one by one until only one letter remains. That final letter becomes your flames results.",
    },
];

export const HowItWorks = () => {
    return (
        <section id="how-it-works" className="bg-white py-24">
            <div className="mx-auto max-w-6xl px-5">
                <Reveal className="max-w-2xl">
                    <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                        The method
                    </p>

                    <h2 className="mt-4 font-poppins text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                        How does FLAMES work?
                    </h2>

                    <p className="mt-5 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                        The flame calculator follows four simple steps. Here is exactly
                        what happens the moment you press calculate.
                    </p>
                </Reveal>

                <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <ol className="space-y-3">
                        {STEPS.map((s, i) => (
                            <Reveal key={s.n} delay={i * 0.08}>
                                <li className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_20px_40px_-24px_rgba(255,105,180,0.25)]">
                                    <span className="pointer-events-none absolute -right-2 -top-6 font-poppins text-8xl font-bold text-pink-50">
                                        {s.n}
                                    </span>

                                    <div className="relative">
                                        <h3 className="font-poppins text-xl font-semibold text-slate-800">
                                            {s.title}
                                        </h3>

                                        <p className="mt-2 font-inter text-base leading-relaxed text-slate-600">
                                            {s.body}
                                        </p>
                                    </div>
                                </li>
                            </Reveal>
                        ))}
                    </ol>

                    <Reveal delay={0.15}>
                        <figure className="relative overflow-hidden rounded-[2rem] shadow-xl">
                            <Image
                                src="/assets/photo-flame-calculator.webp"
                                alt="Elegant couple representing a flames calculator love match result"
                                width={800}
                                height={560}
                                loading="lazy"
                                decoding="async"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                                className="h-full max-h-[560px] w-full object-cover"
                            />

                            <figcaption className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/70 p-4 backdrop-blur-md">
                                <p className="font-serif-display text-xl italic text-slate-700">
                                    &ldquo;Two names, one playful destiny.&rdquo;
                                </p>
                            </figcaption>
                        </figure>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};