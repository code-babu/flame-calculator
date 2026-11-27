import {
    Users,
    Heart,
    HeartHandshake,
    Gem,
    Swords,
    Sparkles,
    Smile,
} from "lucide-react";
import { FLAMES_MEANINGS, FLAMES_ORDER, type FlameIcon } from "@/lib/flames";

const ICONS: Record<FlameIcon, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
    Users,
    Heart,
    HeartHandshake,
    Gem,
    Swords,
    Sparkles,
    Smile,
};

const CARD_DETAILS: Record<string, { vibe: string; keyDynamic: string; tint: string; border: string }> = {
    F: { vibe: "Loyal & playful", keyDynamic: "A foundation of trust and shared laughter.", tint: "#eff6ff", border: "#bfdbfe" },
    L: { vibe: "Passionate chemistry", keyDynamic: "Strong romantic spark, attraction, and emotional bond.", tint: "#fff1f2", border: "#fecdd3" },
    A: { vibe: "Gentle care", keyDynamic: "Emotional warmth, safety, tenderness, and fondness.", tint: "#fffbeb", border: "#fde68a" },
    M: { vibe: "Lifelong partnership", keyDynamic: "Harmonious balance built for lasting commitment.", tint: "#faf5ff", border: "#e9d5ff" },
    E: { vibe: "Fiery dynamic", keyDynamic: "Contrasting energies, rivalry, or magnetic opposites.", tint: "#fef2f2", border: "#fecaca" },
    S: { vibe: "Destined bond", keyDynamic: "Unspoken connection where two people feel aligned.", tint: "#f5f3ff", border: "#ddd6fe" },
};

export const Meaning = () => {
    return (
        <section id="meaning" className="border-t border-[#fecdd3] bg-white py-20">
            <div className="mx-auto max-w-6xl px-6">
                <div className="max-w-2xl">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                        Result meanings
                    </p>

                    <h2 className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl">
                        All 6 FLAMES outcomes explained
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#6d283d]">
                        Each outcome in the <strong className="font-medium text-[#260917]">FLAMES compatibility test</strong> describes a distinct relationship dynamic:
                    </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {FLAMES_ORDER.map((k) => {
                        const m = FLAMES_MEANINGS[k];
                        const detail = CARD_DETAILS[k] || {
                            vibe: "Special",
                            keyDynamic: m.short,
                            tint: "#fff5f6",
                            border: "#fecdd3",
                        };
                        const Icon = ICONS[m.icon];

                        return (
                            <article
                                key={k}
                                data-testid={`meaning-card-${m.label.toLowerCase()}`}
                                className="flex h-full flex-col justify-between rounded-xl border p-6"
                                style={{
                                    backgroundColor: detail.tint,
                                    borderColor: detail.border,
                                }}
                            >
                                <div>
                                    <div className="flex items-center justify-between">
                                        <div
                                            className="grid h-10 w-10 place-items-center rounded-lg text-white"
                                            style={{ backgroundColor: m.color }}
                                        >
                                            <Icon size={18} strokeWidth={1.5} />
                                        </div>
                                        <span
                                            className="rounded-md border bg-white px-2.5 py-1 text-xs font-medium text-[#260917]"
                                            style={{ borderColor: detail.border }}
                                        >
                                            {detail.vibe}
                                        </span>
                                    </div>

                                    <div className="mt-4 flex items-baseline gap-2.5">
                                        <span
                                            className="font-serif-display text-3xl font-medium"
                                            style={{ color: m.color }}
                                        >
                                            {k}
                                        </span>
                                        <h3 className="text-lg font-medium text-[#260917]">
                                            {m.label}
                                        </h3>
                                    </div>

                                    <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                        {m.short}
                                    </p>
                                </div>

                                <div
                                    className="mt-5 border-t pt-3"
                                    style={{ borderColor: detail.border }}
                                >
                                    <p className="text-xs text-[#6d283d]">
                                        <strong className="font-medium text-[#260917]">Core dynamic:</strong> {detail.keyDynamic}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
