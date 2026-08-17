"use client";

import Marquee from "react-fast-marquee";

const WORDS: readonly string[] = [
    "Friends",
    "Love",
    "Affection",
    "Marriage",
    "Enemies",
    "Soulmates",
];

export const EditorialMarquee = () => {
    return (
        <div className="border-y border-pink-100 bg-gradient-to-r from-pink-50 via-white to-purple-50 py-6">
            <Marquee speed={35} gradient={false} autoFill>
                {WORDS.map((w, i) => (
                    <span key={i} className="mx-8 flex items-center gap-8">
                        <span className="font-serif-display text-3xl italic text-slate-700 sm:text-4xl">
                            {w}
                        </span>
                        <span className="text-pink-400">❤</span>
                    </span>
                ))}
            </Marquee>
        </div>
    );
};