export const FlamesHistory = () => {
    return (
        <section id="flames-history" className="bg-gradient-to-b from-pink-50/60 to-white py-24">
            <div className="mx-auto max-w-4xl px-5">
                <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                    Origin story
                </p>

                <h2 className="mt-4 font-poppins text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                    History of the FLAMES game
                </h2>

                <div className="mt-8 space-y-5 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    <p>
                        The <strong className="font-semibold text-slate-800">FLAMES game</strong> originated
                        as a pen-and-paper classroom pastime in the late 1980s and early
                        1990s. While there is no single documented inventor, the game
                        spread organically through school classrooms across India, the
                        Philippines, Malaysia, and parts of South America. Students would
                        scribble two names on the back of their notebooks during breaks,
                        cross out matching letters, and count through F-L-A-M-E-S to
                        discover a playful &ldquo;relationship destiny.&rdquo;
                    </p>

                    <p>
                        The game gained massive popularity because of its simplicity — it
                        required nothing more than a pen, a piece of paper, and two names.
                        Unlike horoscope-based compatibility methods that required birth
                        dates and star charts, FLAMES provided an instant, repeatable
                        result that anyone could calculate in under a minute. The element
                        of secrecy added excitement: students would fold the paper and pass
                        it to friends, revealing the outcome with dramatic flair.
                    </p>

                    <p>
                        By the early 2000s, the first online FLAMES calculators appeared on
                        personal websites and forums. These digital versions automated the
                        letter-counting algorithm, making it possible to test compatibility
                        instantly without manual calculations. The rise of social media
                        platforms like Facebook, Instagram, and WhatsApp gave the game a
                        second life — people began sharing their{" "}
                        <strong className="font-semibold text-slate-800">FLAMES results</strong> as
                        stories, status updates, and chat messages.
                    </p>

                    <p>
                        Today, the FLAMES calculator continues to thrive as a nostalgic
                        entertainment tool. Modern versions feature step-by-step visual
                        breakdowns, animated results, social sharing capabilities, and even
                        percentage-based compatibility scores. Despite the availability of
                        sophisticated AI-powered matchmaking tools, the enduring charm of
                        the FLAMES game lies in its simplicity, nostalgia, and the genuine
                        joy of sharing a lighthearted result with someone you care about.
                    </p>
                </div>

                {/* Timeline cards */}
                <div className="mt-12 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                        <span className="font-poppins text-3xl font-bold text-pink-200">1990s</span>
                        <h3 className="mt-2 font-poppins text-lg font-semibold text-slate-800">
                            Classroom origins
                        </h3>
                        <p className="mt-1 font-inter text-sm text-slate-600">
                            Students play the game on paper during school breaks across India and Southeast Asia. The game spreads through word of mouth.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                        <span className="font-poppins text-3xl font-bold text-pink-200">2000s</span>
                        <h3 className="mt-2 font-poppins text-lg font-semibold text-slate-800">
                            First online calculators
                        </h3>
                        <p className="mt-1 font-inter text-sm text-slate-600">
                            Personal websites and forums build the first digital FLAMES calculators, automating the letter-counting algorithm.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                        <span className="font-poppins text-3xl font-bold text-pink-200">2010s</span>
                        <h3 className="mt-2 font-poppins text-lg font-semibold text-slate-800">
                            Social media revival
                        </h3>
                        <p className="mt-1 font-inter text-sm text-slate-600">
                            Facebook, WhatsApp, and Instagram sharing gives the FLAMES game a second wave of popularity among teens and young adults.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                        <span className="font-poppins text-3xl font-bold text-pink-200">2020s</span>
                        <h3 className="mt-2 font-poppins text-lg font-semibold text-slate-800">
                            Modern calculators
                        </h3>
                        <p className="mt-1 font-inter text-sm text-slate-600">
                            Animated step-by-step breakdowns, visual results, percentage scores, and instant social sharing on modern platforms.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
