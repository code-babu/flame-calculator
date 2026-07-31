import { Reveal } from "@/components/Reveal";

export const SeoIntro = () => {
    return (
        <section className="mx-auto max-w-4xl px-5 py-24">
            <Reveal>
                <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                    The basics
                </p>

                <h2 className="mt-4 font-poppins text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                    What is a FLAMES Calculator?
                </h2>
            </Reveal>

            <Reveal
                delay={0.1}
                className="mt-8 space-y-5 font-inter text-base leading-relaxed text-slate-600 sm:text-lg"
            >
                <p>
                    A <strong className="font-semibold text-slate-800">FLAMES Calculator</strong>{" "}
                    is a playful way to explore love compatibility using just two names.
                    The classic game turns your names into a quick, memorable result
                    that can spark conversation about friendship, love, affection,
                    marriage, enemies, or soulmates.
                </p>

                <p>
                    To begin, you enter both names, start counting the leftover letters,
                    and let the FLAMES algorithm do the rest. The process removes the
                    letters the names share, counts what remains, and cycles through
                    F-L-A-M-E-S until only one letter remains. That final letter becomes
                    your flames results.
                </p>

                <p>
                    The experience is simple, fast, and fun. There are no sign-ups, no
                    personal details, and no cost — just two names and a little curiosity.
                    Whether you are testing a crush, a best friend, or a long-term partner,
                    the result feels lighthearted and easy to share across social media.
                </p>
            </Reveal>
        </section>
    );
};