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
                    A{" "}
                    <strong className="font-semibold text-slate-800">
                        flames calculator
                    </strong>{" "}
                    is a playful tool that predicts the relationship between two people
                    based only on their names. FLAMES is an acronym for the six possible
                    outcomes of the game — Friends, Love, Affection, Marriage, Enemies and
                    Soulmates — and this calculator brings that timeless schoolyard game
                    to life with a fast, modern experience you can use anywhere.
                </p>

                <p>
                    Using our{" "}
                    <strong className="font-semibold text-slate-800">
                        love calculator flames
                    </strong>{" "}
                    tool is effortless. You simply type your name and your partner&apos;s
                    name, press calculate, and the algorithm removes the letters the two
                    names share, counts what remains, and cycles through F-L-A-M-E-S until
                    a single, destined letter is left. The result is revealed with a
                    delightful animation and confetti so every calculation feels like a
                    moment worth sharing.
                </p>

                <p>
                    The beauty of a{" "}
                    <strong className="font-semibold text-slate-800">
                        flames calculator by name
                    </strong>{" "}
                    is that it needs nothing more than words. There are no sign-ups, no
                    personal details and no cost — just two names and a little curiosity.
                    Whether you are checking a crush, a best friend, a celebrity pairing
                    or a partner of many years, the outcome is always instant and
                    endlessly re-playable.
                </p>

                <p>
                    While FLAMES is meant purely for fun and should never be taken as a
                    serious measure of any real relationship, it has entertained
                    generations of friends and couples. Our version keeps that nostalgic
                    charm intact while adding smooth design, accurate letter-elimination
                    logic and one-tap sharing to WhatsApp, Facebook and X — making it the
                    most enjoyable FLAMES experience on the web.
                </p>
            </Reveal>
        </section>
    );
};