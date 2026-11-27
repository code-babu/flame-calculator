import { BookOpen, Clock, Share2, Sparkles } from "lucide-react";

const TIMELINE = [
    {
        era: "1990s",
        title: "Classroom paper origins (FLAMES, HOPE, CAMEL)",
        body: "Played on notebook margins during lunch breaks and passed between classmates with S representing Siblings.",
        icon: BookOpen,
    },
    {
        era: "2000s",
        title: "Early web & online portals",
        body: "Automated JavaScript calculators brought classroom letter-elimination games from paper margins to early web portals.",
        icon: Clock,
    },
    {
        era: "2010s",
        title: "Social media & WhatsApp status quizzes",
        body: "Result screenshots, friendship dares, and name compatibility tests spread across Facebook, Instagram, and WhatsApp.",
        icon: Share2,
    },
    {
        era: "2026+",
        title: "Interactive notebook web app",
        body: "Live letter-by-letter cancellation animations, percentage conversion benchmarks, and shareable story cards.",
        icon: Sparkles,
    },
] as const;

export const FlamesHistory = () => {
    return (
        <section id="flames-history" className="velvet-surface border-t border-rose-200/15 py-20 text-[#fff5f6]">
            <div className="mx-auto max-w-5xl px-6">
                <div className="max-w-3xl">
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#fb7185]">
                        <span className="h-3 w-0.5 bg-[#fb7185]" aria-hidden="true" />
                        Origin &amp; evolution
                    </p>

                    <h2 className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl">
                        History of the 90s FLAMES childhood game
                    </h2>

                    <div className="mt-5 space-y-4 text-base leading-relaxed text-[#fecdd3]/85">
                        <p>
                            Long before dating apps, students tested crushes and friendships using the classic{" "}
                            <strong className="font-medium text-white">FLAMES notebook game</strong> on lined paper.
                        </p>
                        <p>
                            Alongside 90s pen-and-paper games like <strong className="font-medium text-[#fbbf24]">FLAMES, HOPE, and CAMEL</strong> (and western equivalents like MASH), friends across India and Southeast Asia scribbled names on back pages during breaks, crossing out common letters to see what stayed.
                        </p>
                    </div>
                </div>

                {/* Timeline */}
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                    {TIMELINE.map((item) => {
                        const Icon = item.icon;
                        return (
                            <article
                                key={item.era}
                                className="rounded-xl border border-rose-200/15 bg-[#340e21]/90 p-6"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-sm font-medium tabular-nums text-[#fbbf24]">
                                        {item.era}
                                    </span>
                                    <Icon size={16} strokeWidth={1.5} className="text-[#fb7185]" />
                                </div>
                                <h3 className="mt-3 text-base font-medium text-white">
                                    {item.title}
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-[#fecdd3]/80">
                                    {item.body}
                                </p>
                            </article>
                        );
                    })}
                </div>

                <div className="mt-8 rounded-r-xl border-l-2 border-[#fbbf24] bg-[#340e21]/90 p-5 sm:p-6">
                    <h3 className="text-sm font-medium text-[#fbbf24]">
                        Why the paper game has lasted for decades
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#fecdd3]/85">
                        <li>
                            <strong className="font-medium text-white">Zero setup:</strong> Needs only two names to compute a result on paper or online.
                        </li>
                        <li>
                            <strong className="font-medium text-white">Repeatable math:</strong> The same pair of names always produces the exact same outcome.
                        </li>
                        <li>
                            <strong className="font-medium text-white">Shared nostalgia:</strong> Reconnects friends with classic classroom paper games.
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};
