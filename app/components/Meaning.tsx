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
            className="bg-gradient-to-b from-white to-pink-50/60 py-24"
        >
            <div className="mx-auto max-w-6xl px-5">
                <Reveal className="max-w-2xl">
                    <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                        The outcomes
                    </p>

                    <h2 className="mt-4 font-poppins text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                        FLAMES meaning explained
                    </h2>

                    <p className="mt-5 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                        Each letter of the flame calculator stands for a different kind of
                        connection. Here is what every result means.
                    </p>
                </Reveal>

                <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-12">
                    {FLAMES_ORDER.map((k, i) => {
                        const m = FLAMES_MEANINGS[k];
                        const Icon = ICONS[m.icon];

                        return (
                            <Reveal
                                key={k}
                                delay={i * 0.06}
                                className={SPANS[k]}
                            >
                                <article
                                    data-testid={`meaning-card-${m.label.toLowerCase()}`}
                                    className="group h-full rounded-3xl border border-white bg-white/70 p-7 backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_24px_50px_-20px_rgba(255,105,180,0.35)]"
                                >
                                    <div
                                        className="grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                                        style={{
                                            backgroundColor: `${m.color}18`,
                                            color: m.color,
                                        }}
                                    >
                                        <Icon size={26} />
                                    </div>

                                    <div className="mt-5 flex items-baseline gap-3">
                                        <span
                                            className="font-poppins text-3xl font-bold"
                                            style={{ color: m.color }}
                                        >
                                            {k}
                                        </span>

                                        <h3 className="font-poppins text-xl font-semibold text-slate-800">
                                            {m.label}
                                        </h3>
                                    </div>

                                    <p className="mt-2 font-inter text-base leading-relaxed text-slate-600">
                                        {m.short}
                                    </p>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};