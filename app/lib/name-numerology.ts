export type NumerologySystem = "chaldean" | "pythagorean";

// Chaldean letter values (1 to 8, 9 is sacred and excluded from individual letters)
export const CHALDEAN_MAP: Record<string, number> = {
    A: 1, I: 1, J: 1, Q: 1, Y: 1,
    B: 2, K: 2, R: 2,
    C: 3, G: 3, L: 3, S: 3,
    D: 4, M: 4, T: 4,
    E: 5, H: 5, N: 5, X: 5,
    U: 6, V: 6, W: 6,
    O: 7, Z: 7,
    F: 8, P: 8,
};

// Pythagorean letter values (1 to 9)
export const PYTHAGOREAN_MAP: Record<string, number> = {
    A: 1, J: 1, S: 1,
    B: 2, K: 2, T: 2,
    C: 3, L: 3, U: 3,
    D: 4, M: 4, V: 4,
    E: 5, N: 5, W: 5,
    F: 6, O: 6, X: 6,
    G: 7, P: 7, Y: 7,
    H: 8, Q: 8, Z: 8,
    I: 9, R: 9,
};

export interface CompoundNumberInsight {
    compound: number;
    title: string;
    nature: "Highly Auspicious" | "Auspicious" | "Neutral" | "Challenging";
    meaning: string;
    advice: string;
}

export const COMPOUND_INSIGHTS: Record<number, CompoundNumberInsight> = {
    10: {
        compound: 10,
        title: "The Wheel of Fortune",
        nature: "Highly Auspicious",
        meaning: "Symbolizes triumph, rise in status, self-confidence, and positive karmic rewards. Plans and ambitions bear golden fruit.",
        advice: "A magnificent number for leadership, entrepreneurship, and public prominence.",
    },
    11: {
        compound: 11,
        title: "The Clenched Fist",
        nature: "Neutral",
        meaning: "High intuitive genius coupled with potential nervous tension or hidden adversaries. Master spiritual number requiring grounded focus.",
        advice: "Channel intense psychic and emotional energy into constructive creative projects.",
    },
    12: {
        compound: 12,
        title: "The Sacrificial Lamb",
        nature: "Challenging",
        meaning: "Temptation of self-sacrifice, being taken advantage of by peers, or anxiety caused by over-giving.",
        advice: "Consider spelling correction toward 14, 19, or 23 to overcome victim mentality.",
    },
    13: {
        compound: 13,
        title: "Regeneration & Change",
        nature: "Neutral",
        meaning: "Not inherently unlucky as folklore suggests. Represents sudden, profound transformation, metamorphosis, and breaking conventional molds.",
        advice: "Best suited for innovators, occult researchers, and pioneers willing to break boundaries.",
    },
    14: {
        compound: 14,
        title: "The Movement & Magnetic Flow",
        nature: "Auspicious",
        meaning: "Associated with travel, commercial adaptability, and magnetic communication. Combines solar initiative with Rahu innovation.",
        advice: "Fortunate for international trade, digital commerce, journalism, and public relations.",
    },
    15: {
        compound: 15,
        title: "The Magician & Charmer",
        nature: "Highly Auspicious",
        meaning: "Possesses immense personal charisma, artistic magnetism, luxury, and persuasive power. Ruled by Venus and Sun resonance.",
        advice: "Brilliant for entertainment, hospitality, media, and attracting influential supporters.",
    },
    16: {
        compound: 16,
        title: "The Shattered Citadel",
        nature: "Challenging",
        meaning: "Warnings of sudden collapse of pride, unexpected accidents, or ungrounded speculative hazards.",
        advice: "Strongly recommended for name spelling modification toward numbers like 19 or 24.",
    },
    17: {
        compound: 17,
        title: "The Star of the Magi",
        nature: "Highly Auspicious",
        meaning: "Immortal fame, artistic inspiration, peace of mind, and triumph over worldly trials. Ruled by Saturn yet deeply spiritual.",
        advice: "Excellent for writers, thinkers, and those seeking enduring public acclaim.",
    },
    18: {
        compound: 18,
        title: "Spiritual Conflict & Deception",
        nature: "Challenging",
        meaning: "Internal emotional strife, betrayal from close associates, family quarrels, or legal entanglements.",
        advice: "A prime candidate for subtle name correction by adding letters that steer total toward 19, 23, or 27.",
    },
    19: {
        compound: 19,
        title: "The Prince of Heaven",
        nature: "Highly Auspicious",
        meaning: "One of the most fortunate compound numbers in ancient numerology. Radiates solar brilliance, victory, wealth, and fulfillment.",
        advice: "Ideal target for name corrections seeking prosperity, respect, and good fortune.",
    },
    20: {
        compound: 20,
        title: "The Cosmic Awakening",
        nature: "Neutral",
        meaning: "Call to spiritual purpose, new horizons, and idealistic ventures. Can bring emotional delays in material acquisition.",
        advice: "Focus on humanitarian initiatives, healing professions, and creative arts.",
    },
    21: {
        compound: 21,
        title: "The Crown of the Magi",
        nature: "Highly Auspicious",
        meaning: "Supreme advancement, wisdom, international victory, and recognition after steady endurance.",
        advice: "Outstanding for diplomats, corporate leaders, and global business expansions.",
    },
    22: {
        compound: 22,
        title: "The Visionary Master Builder",
        nature: "Neutral",
        meaning: "Massive potential to build enduring institutions, though susceptible to false illusions or anxiety under pressure.",
        advice: "Ground ambitious visions with rigorous pragmatism and transparent ethics.",
    },
    23: {
        compound: 23,
        title: "The Royal Star of the Lion",
        nature: "Highly Auspicious",
        meaning: "The jewel of Chaldean numerology. Guarantees success, safety from adversaries, and favor from high authorities.",
        advice: "The most sought-after compound number for name spelling optimization.",
    },
    24: {
        compound: 24,
        title: "The Generous Benefactor",
        nature: "Auspicious",
        meaning: "Harmonious financial flow, love, lasting romance, and fruitful assistance from senior mentors.",
        advice: "Superb for business partnerships, family harmony, and creative industries.",
    },
    25: {
        compound: 25,
        title: "Discrimination & Analysis",
        nature: "Neutral",
        meaning: "Intellectual brilliance honed through early trial, error, and meticulous observation.",
        advice: "Beneficial for scientific inquiry, academic research, and strategic analysis.",
    },
    26: {
        compound: 26,
        title: "Partnership Cautions",
        nature: "Challenging",
        meaning: "Heavy karmic lessons in business partnerships, financial vulnerability through bad advice.",
        advice: "Commonly adjusted via name correction toward 27 or 32 for financial stability.",
    },
    27: {
        compound: 27,
        title: "The Sceptre of Command",
        nature: "Highly Auspicious",
        meaning: "High intellect, decisive executive command, courage, and creative originality.",
        advice: "Excellent for writers, military heads, judges, and high-impact administrators.",
    },
    28: {
        compound: 28,
        title: "Trust & Paradox",
        nature: "Challenging",
        meaning: "Contradictory experiences where trusting others causes sudden legal or financial reversals.",
        advice: "Often tuned toward 29, 30, or 32 for smoother commercial negotiations.",
    },
    29: {
        compound: 29,
        title: "Grace Under Trial",
        nature: "Challenging",
        meaning: "Uncertainty, emotional betrayals, and unexpected opposition in romantic and business life.",
        advice: "Recommended for name correction toward 32 or 37.",
    },
    30: {
        compound: 30,
        title: "Intellectual Solitude",
        nature: "Neutral",
        meaning: "Philosophical detachment, mental superiority, indifference toward mundane accumulation.",
        advice: "Great for scholars and deep thinkers, less optimal for aggressive commercial trading.",
    },
    31: {
        compound: 31,
        title: "The Isolated Mind",
        nature: "Neutral",
        meaning: "Self-contained mental focus, occasional loneliness, but deep capacity for systematic organization.",
        advice: "Cultivate team collaboration and open social networks.",
    },
    32: {
        compound: 32,
        title: "The Magnetic Alliance",
        nature: "Highly Auspicious",
        meaning: "Possesses magical verbal and social charm. Attracts loyal allies, profitable collaborations, and commercial ease.",
        advice: "One of the finest numbers for media, marketing, diplomacy, and commerce.",
    },
    33: {
        compound: 33,
        title: "The Master Teacher & Avatar",
        nature: "Highly Auspicious",
        meaning: "Selfless service, compassionate wisdom, divine creative artistry, and profound spiritual impact.",
        advice: "Honored vibration for spiritual mentors, philanthropic founders, and transformative artists.",
    },
    34: {
        compound: 34,
        title: "Practical Accumulation",
        nature: "Auspicious",
        meaning: "Methodical perseverance producing stable wealth, reliable reputation, and secure family foundations.",
        advice: "Great for real estate, engineering, and long-term capital preservation.",
    },
    35: {
        compound: 35,
        title: "Fluctuating Fortune",
        nature: "Neutral",
        meaning: "Ups and downs in career accompanied by high versatility and creative wanderlust.",
        advice: "Anchor financial reserves into hard assets to counter variable income.",
    },
    36: {
        compound: 36,
        title: "The Creative Masterpiece",
        nature: "Auspicious",
        meaning: "Enduring authority achieved through artistic, humanitarian, or architectural works of excellence.",
        advice: "Very fortunate for authors, designers, architects, and film directors.",
    },
    37: {
        compound: 37,
        title: "The Good Companionship",
        nature: "Highly Auspicious",
        meaning: "Brings sincere friendships, loving domestic partnerships, and profitable alliances in commerce.",
        advice: "A top-tier target for name spelling enhancements.",
    },
    41: {
        compound: 41,
        title: "Intellectual Ascendancy",
        nature: "Highly Auspicious",
        meaning: "Fast mental processing, brilliant entrepreneurial acumen, and social respect.",
        advice: "Outstanding for startup founders, tech visionaries, and executives.",
    },
    42: {
        compound: 42,
        title: "Artistic Affluence",
        nature: "Auspicious",
        meaning: "Comfortable luxury, gentle demeanor, and artistic popularity.",
        advice: "Great for lifestyle brands, luxury hospitality, and romantic harmony.",
    },
    45: {
        compound: 45,
        title: "Philosophical Triumph",
        nature: "Highly Auspicious",
        meaning: "High intellectual recognition, respect across international frontiers, and generous fortune.",
        advice: "Ideal for senior academicians, global executives, and authors.",
    },
    46: {
        compound: 46,
        title: "The Crown of Popularity",
        nature: "Highly Auspicious",
        meaning: "Universal goodwill, high fame, lucrative financial standing, and magnetic social ease.",
        advice: "One of the most blessed name compound numbers for public figures and business titans.",
    },
    50: {
        compound: 50,
        title: "The Horizon of Freedom",
        nature: "Auspicious",
        meaning: "Rapid recovery from setbacks, commercial agility, and adventurous life expansions.",
        advice: "Fortunate for media entrepreneurs and international traders.",
    },
};

export interface LetterBreakdown {
    letter: string;
    value: number;
}

export interface WordBreakdown {
    word: string;
    letters: LetterBreakdown[];
    total: number;
}

export interface NameNumerologyResult {
    fullName: string;
    cleanedName: string;
    system: NumerologySystem;
    words: WordBreakdown[];
    compoundTotal: number;
    rootNumber: number;
    insight: CompoundNumberInsight;
    rulingPlanet: string;
    vedicPlanetName: string;
    luckyColors: string[];
    luckyDays: string[];
    compatibleNumbers: number[];
    isHighlyAuspicious: boolean;
    needsCorrection: boolean;
    correctionSuggestions: {
        suggestedVariation: string;
        targetCompound: number;
        changeType: string;
    }[];
}

const PLANETARY_DATA: Record<number, { planet: string; vedic: string; colors: string[]; days: string[]; friends: number[] }> = {
    1: { planet: "Sun", vedic: "Surya", colors: ["Gold", "Sun Yellow", "Orange"], days: ["Sunday", "Monday"], friends: [1, 2, 3, 5, 9] },
    2: { planet: "Moon", vedic: "Chandra", colors: ["White", "Silver", "Cream"], days: ["Monday", "Sunday"], friends: [1, 2, 5, 7] },
    3: { planet: "Jupiter", vedic: "Guru", colors: ["Yellow", "Saffron", "Purple"], days: ["Thursday", "Tuesday"], friends: [1, 2, 3, 5, 7, 9] },
    4: { planet: "Rahu", vedic: "Rahu", colors: ["Electric Blue", "Grey"], days: ["Saturday", "Wednesday"], friends: [1, 5, 6, 7] },
    5: { planet: "Mercury", vedic: "Budha", colors: ["Emerald Green", "Mint"], days: ["Wednesday", "Friday"], friends: [1, 2, 3, 5, 6] },
    6: { planet: "Venus", vedic: "Shukra", colors: ["Royal Blue", "Rose Pink"], days: ["Friday", "Tuesday"], friends: [1, 5, 6, 7, 8] },
    7: { planet: "Ketu", vedic: "Ketu", colors: ["Sea Green", "Pastel Shades"], days: ["Monday", "Tuesday"], friends: [1, 2, 4, 5, 7] },
    8: { planet: "Saturn", vedic: "Shani", colors: ["Navy Blue", "Black", "Charcoal"], days: ["Saturday", "Wednesday"], friends: [3, 5, 6, 7] },
    9: { planet: "Mars", vedic: "Mangal", colors: ["Bright Red", "Scarlet", "Coral"], days: ["Tuesday", "Thursday"], friends: [1, 2, 3, 5] },
};

/**
 * Reduce any integer to a single digit 1-9
 */
export function reduceToSingle(num: number): number {
    let curr = Math.abs(num);
    while (curr > 9) {
        curr = curr
            .toString()
            .split("")
            .map(Number)
            .reduce((a, b) => a + b, 0);
    }
    return curr;
}

/**
 * Calculate Name Numerology using Chaldean or Pythagorean system
 */
export function calculateNameNumerology(fullName: string, system: NumerologySystem = "chaldean"): NameNumerologyResult {
    const cleaned = fullName.trim().toUpperCase();
    const map = system === "chaldean" ? CHALDEAN_MAP : PYTHAGOREAN_MAP;

    const rawWords = cleaned.split(/\s+/).filter(Boolean);
    const words: WordBreakdown[] = [];
    let compoundTotal = 0;

    for (const rawWord of rawWords) {
        const letters: LetterBreakdown[] = [];
        let wordTotal = 0;

        for (const char of rawWord) {
            if (/[A-Z]/.test(char)) {
                const val = map[char] || 0;
                letters.push({ letter: char, value: val });
                wordTotal += val;
            }
        }

        if (letters.length > 0) {
            words.push({ word: rawWord, letters, total: wordTotal });
            compoundTotal += wordTotal;
        }
    }

    const rootNumber = reduceToSingle(compoundTotal) || 1;
    const planetInfo = PLANETARY_DATA[rootNumber] || PLANETARY_DATA[1];

    // Find compound insight or create standard fallback
    const rawInsight = COMPOUND_INSIGHTS[compoundTotal];
    const insight: CompoundNumberInsight = rawInsight || {
        compound: compoundTotal,
        title: `Compound Frequency ${compoundTotal}`,
        nature: [10, 14, 15, 19, 21, 23, 24, 27, 32, 33, 37, 41, 45, 46].includes(compoundTotal)
            ? "Highly Auspicious"
            : [12, 16, 18, 26, 28, 29, 43, 44].includes(compoundTotal)
            ? "Challenging"
            : "Auspicious",
        meaning: `A dynamic compound frequency governed primarily by single-digit root vibration ${rootNumber} (${planetInfo.planet}).`,
        advice: `Harmonizes with friendly digits: ${planetInfo.friends.join(", ")}.`,
    };

    const needsCorrection = insight.nature === "Challenging";
    const isHighlyAuspicious = insight.nature === "Highly Auspicious";

    // Generate potential subtle spelling variations targeting top lucky compounds (19, 23, 24, 27, 32, 37, 41, 46)
    const TARGET_LUCKY_COMPOUNDS = [19, 23, 24, 27, 32, 37, 41, 46];
    const correctionSuggestions: { suggestedVariation: string; targetCompound: number; changeType: string }[] = [];

    if (needsCorrection || !isHighlyAuspicious) {
        // Try simple 1-letter additions on the first word (like adding A = +1, E = +5, I = +1, R = +2)
        const commonAdditions: { letter: string; val: number }[] = [
            { letter: "A", val: map["A"] || 1 },
            { letter: "E", val: map["E"] || 5 },
            { letter: "I", val: map["I"] || 1 },
            { letter: "R", val: map["R"] || 2 },
            { letter: "H", val: map["H"] || 5 },
        ];

        for (const add of commonAdditions) {
            const newTotal = compoundTotal + add.val;
            if (TARGET_LUCKY_COMPOUNDS.includes(newTotal)) {
                correctionSuggestions.push({
                    suggestedVariation: `${rawWords[0]}${add.letter.toLowerCase()} ${rawWords.slice(1).join(" ")}`.trim(),
                    targetCompound: newTotal,
                    changeType: `Add '${add.letter}' (+${add.val} vibration ➔ Compound ${newTotal})`,
                });
            }
        }
    }

    return {
        fullName,
        cleanedName: cleaned,
        system,
        words,
        compoundTotal,
        rootNumber,
        insight,
        rulingPlanet: planetInfo.planet,
        vedicPlanetName: planetInfo.vedic,
        luckyColors: planetInfo.colors,
        luckyDays: planetInfo.days,
        compatibleNumbers: planetInfo.friends,
        isHighlyAuspicious,
        needsCorrection,
        correctionSuggestions: correctionSuggestions.slice(0, 3),
    };
}
