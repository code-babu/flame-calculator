const WORDS: readonly string[] = [
    "Friends",
    "Love",
    "Affection",
    "Marriage",
    "Enemies",
    "Soulmates",
];

// Quadrupled array for seamless infinite marquee loop with CSS keyframes
const MARQUEE_ITEMS = [...WORDS, ...WORDS, ...WORDS, ...WORDS];

export const EditorialMarquee = () => {
    return (
        <div 
            className="overflow-hidden border-y border-pink-100 bg-gradient-to-r from-pink-50 via-white to-purple-50 py-5 min-h-[74px] sm:min-h-[82px] flex items-center"
            aria-hidden="true"
        >
            <div className="animate-marquee select-none">
                {MARQUEE_ITEMS.map((w, i) => (
                    <span key={i} className="mx-6 flex items-center gap-6">
                        <span className="font-serif-display text-2xl italic text-slate-700 sm:text-3xl lg:text-4xl">
                            {w}
                        </span>
                        <span className="text-pink-400 not-italic">❤</span>
                    </span>
                ))}
            </div>
        </div>
    );
};