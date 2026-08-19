import {
    Users,
    Heart,
    HeartHandshake,
    Gem,
    Swords,
    Sparkles,
    Smile,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { FLAMES_MEANINGS, FLAMES_ORDER, type FlameIcon } from "@/lib/flames";

const ICONS: Record<FlameIcon, React.ComponentType<{ size?: number; className?: string }>> = {
    Users,
    Heart,
    HeartHandshake,
    Gem,
    Swords,
    Sparkles,
    Smile,
};

const CARD_DETAILS: Record<string, { vibe: string; keyDynamic: string }> = {
    F: { vibe: "Loyal & Playful", keyDynamic: "A rock-solid foundation of trust and shared laughter." },
    L: { vibe: "Passionate Chemistry", keyDynamic: "Strong romantic spark, intense attraction, and deep emotional bond." },
    A: { vibe: "Gentle Care", keyDynamic: "Emotional warmth, safety, tenderness, and mutual fondness." },
    M: { vibe: "Lifelong Partnership", keyDynamic: "Harmonious balance built for lasting commitment and teamwork." },
    E: { vibe: "Fiery Dynamic", keyDynamic: "Challenging differences, fierce rivalry, or magnetic opposites." },
    S: { vibe: "Destined Bond", keyDynamic: "Unspoken cosmic connection where two souls feel effortlessly aligned." },
};

const SPANS = {
    F: "md:col-span-4",
    L: "md:col-span-4",
    A: "md:col-span-4",
    M: "md:col-span-4",
    E: "md:col-span-4",
    S: "md:col-span-4",
} as const;

export const Meaning = () => {
    return (
        <section
            id="meaning"
            className="bg-gradient-to-b from-white to-pink-50/60 py-20"
        >
            <div className="mx-auto max-w-6xl px-5">
                <Reveal className="max-w-2xl">
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-2 w-2 rounded-full bg-pink-500" />
                        <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                            Result Meanings
                        </p>
                    </div>

                    <h2 className="mt-3 font-poppins text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Love Calculator FLAMES Meanings: All 6 Results Explained
                    </h2>

                    <p className="mt-4 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                        Each outcome in the <strong className="font-semibold text-slate-900">love calculator flames</strong> test describes a unique relationship chemistry. Here is what your result says about your connection:
                    </p>
                </Reveal>

                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
                    {FLAMES_ORDER.map((k, i) => {
                        const m = FLAMES_MEANINGS[k];
                        const detail = CARD_DETAILS[k] || { vibe: "Special", keyDynamic: m.short };
                        const Icon = ICONS[m.icon];

                        return (
                            <Reveal
                                key={k}
                                delay={i * 0.05}
                                className={SPANS[k]}
                            >
                                <article
                                    data-testid={`meaning-card-${m.label.toLowerCase()}`}
                                    className="group flex h-full flex-col justify-between rounded-2xl border border-pink-100/80 bg-white/90 p-6 backdrop-blur-sm transition-all duration-300 hover:border-pink-200 hover:shadow-[0_20px_40px_-20px_rgba(255,105,180,0.3)]"
                                >
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <div
                                                className="grid h-12 w-12 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                                                style={{
                                                    backgroundColor: `${m.color}16`,
                                                    color: m.color,
                                                }}
                                            >
                                                <Icon size={24} />
                                            </div>
                                            <span className="rounded-full bg-slate-100 px-3 py-1 font-inter text-xs font-semibold text-slate-600">
                                                {detail.vibe}
                                            </span>
                                        </div>

                                        <div className="mt-4 flex items-baseline gap-2.5">
                                            <span
                                                className="font-poppins text-3xl font-bold"
                                                style={{ color: m.color }}
                                            >
                                                {k}
                                            </span>

                                            <h3 className="font-poppins text-xl font-semibold text-slate-900">
                                                {m.label}
                                            </h3>
                                        </div>

                                        <p className="mt-2.5 font-inter text-sm leading-relaxed text-slate-600">
                                            {m.short}
                                        </p>
                                    </div>

                                    <div className="mt-5 border-t border-slate-100 pt-3">
                                        <p className="font-inter text-xs text-slate-500">
                                            <strong className="font-semibold text-slate-700">Core Dynamic:</strong> {detail.keyDynamic}
                                        </p>
                                    </div>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};