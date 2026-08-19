import { BookOpen, Clock, Share2, Sparkles } from "lucide-react";

export const FlamesHistory = () => {
    return (
        <section id="flames-history" className="bg-gradient-to-b from-pink-50/60 to-white py-20">
            <div className="mx-auto max-w-4xl px-5">
                <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-pink-500" />
                    <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                        Origin &amp; Evolution
                    </p>
                </div>

                <h2 className="mt-3 font-poppins text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    The Nostalgic History of the FLAMES Love Calculator
                </h2>

                <div className="mt-6 space-y-4 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
                    <p>
                        Long before dating apps and AI matchmaking algorithms, school students across the world tested romantic compatibility using the classic <strong className="font-semibold text-slate-900">love calculator flames</strong> on paper notebooks.
                    </p>
                    <p>
                        Originating during the 1980s and 1990s in school classrooms across India, the Philippines, and Southeast Asia, friends would scribble two names on the back pages of their notebooks, cross out common letters, and eagerly count down to discover their relationship destiny.
                    </p>
                </div>

                {/* Timeline cards */}
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="font-poppins text-2xl font-bold text-pink-500">1990s</span>
                            <BookOpen size={20} className="text-pink-300" />
                        </div>
                        <h3 className="mt-2 font-poppins text-base font-semibold text-slate-800 sm:text-lg">
                            Classroom Paper Origins
                        </h3>
                        <p className="mt-1 font-inter text-xs leading-relaxed text-slate-600 sm:text-sm">
                            Played on notebook margins during lunch breaks. Passed secretly between classmates with S representing Siblings.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="font-poppins text-2xl font-bold text-pink-500">2000s</span>
                            <Clock size={20} className="text-pink-300" />
                        </div>
                        <h3 className="mt-2 font-poppins text-lg font-semibold text-slate-800">
                            Early Web Calculators
                        </h3>
                        <p className="mt-1 font-inter text-xs leading-relaxed text-slate-600 sm:text-sm">
                            Automated JavaScript love calculator flames tools emerged on early internet forums and personal web portals.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="font-poppins text-2xl font-bold text-pink-500">2010s</span>
                            <Share2 size={20} className="text-pink-300" />
                        </div>
                        <h3 className="mt-2 font-poppins text-lg font-semibold text-slate-800">
                            Social Media &amp; WhatsApp Viral Wave
                        </h3>
                        <p className="mt-1 font-inter text-xs leading-relaxed text-slate-600 sm:text-sm">
                            Result screenshots and status quizzes spread virally on Facebook, Instagram, and WhatsApp friendship groups.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs transition-shadow hover:shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="font-poppins text-2xl font-bold text-pink-500">2026+</span>
                            <Sparkles size={20} className="text-pink-300" />
                        </div>
                        <h3 className="mt-2 font-poppins text-lg font-semibold text-slate-800">
                            Modern Interactive Experience
                        </h3>
                        <p className="mt-1 font-inter text-xs leading-relaxed text-slate-600 sm:text-sm">
                            Real-time letter-by-letter animations, story card generators, sound effects, and classic vs modern mode switching.
                        </p>
                    </div>
                </div>

                {/* Readability takeaway box */}
                <div className="mt-8 rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50/70 via-white to-purple-50/70 p-5 sm:p-6">
                    <h3 className="font-poppins text-base font-semibold text-slate-900">
                        Why Has the FLAMES Love Calculator Endured for Decades?
                    </h3>
                    <ul className="mt-3 space-y-2 font-inter text-xs leading-relaxed text-slate-600 sm:text-sm">
                        <li className="flex items-start gap-2">
                            <span className="text-pink-500 font-bold">•</span>
                            <span><strong>Zero setup:</strong> Needs only two names to compute an instantaneous match.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-pink-500 font-bold">•</span>
                            <span><strong>100% Repeatable:</strong> The mathematical letter-cancellation produces the same result every time.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-pink-500 font-bold">•</span>
                            <span><strong>Pure Nostalgia:</strong> Brings back the sweet, innocent thrill of school and college romance.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};
