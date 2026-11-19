export const FLAMES_ORDER = ["F", "L", "A", "M", "E", "S"] as const;

export type FlameKey = (typeof FLAMES_ORDER)[number];

export type FlameMode = "modern" | "classic";

export type FlameIcon =
    | "Users"
    | "Heart"
    | "HeartHandshake"
    | "Gem"
    | "Swords"
    | "Sparkles"
    | "Smile";

export interface FlameMeaning {
    key: FlameKey;
    label: string;
    icon: FlameIcon;
    color: string;
    gradient: string;
    short: string;
    summary: string;
    traits: string[];
    advice: string;
    roast: string;
}

export const MODERN_FLAMES_MEANINGS: Record<FlameKey, FlameMeaning> = {
    F: {
        key: "F",
        label: "Friends",
        icon: "Users",
        color: "#3b82f6",
        gradient: "from-blue-500 to-indigo-600",
        short: "A warm, loyal bond built on unwavering trust, endless laughter, and mutual respect.",
        summary:
            "Your relationship thrives on companionship, effortless communication, and comfort. You can talk about anything for hours without awkwardness, creating a safe emotional foundation.",
        traits: ["High Trust", "Unbreakable Loyalty", "Effortless Communication", "Mutual Respect"],
        advice: "Cherish this bond; great friendships often outlast all transient flings and form the strongest foundation in life.",
        roast: "Permanent members of the friend zone. You two share memes and emotional damage, not wedding vows. 🤝",
    },
    L: {
        key: "L",
        label: "Love",
        icon: "Heart",
        color: "#ff2e93",
        gradient: "from-pink-500 via-rose-500 to-red-500",
        short: "Electric sparks, butterflies, and a passionate connection full of romance and devotion.",
        summary:
            "An unmistakable romantic flame burns between you two. The energy is intense, magnetic, and deeply affectionate, drawing your hearts closer every day.",
        traits: ["Passionate Chemistry", "Romantic Sparks", "Emotional Warmth", "Deep Attraction"],
        advice: "Express your feelings openly and nurture your connection with small everyday romantic gestures.",
        roast: "The romantic tension is dangerously obvious. Stop overthinking and just send the text already. ❤️",
    },
    A: {
        key: "A",
        label: "Affection",
        icon: "HeartHandshake",
        color: "#f97316",
        gradient: "from-amber-500 via-orange-500 to-rose-500",
        short: "Gentle caring warmth, tender fondness, and genuine emotional closeness.",
        summary:
            "You share a sweet, nurturing dynamic where both people feel comforted and safe. There is a natural instinct to protect, care for, and support one another through life's highs and lows.",
        traits: ["Tender Care", "Emotional Comfort", "Quiet Devotion", "Protective Fondness"],
        advice: "Let your appreciation show through active listening, words of encouragement, and meaningful quality time.",
        roast: "Pure golden retriever energy. Soft, affectionate, zero drama, and definitely holding hands under the table. 🧸",
    },
    M: {
        key: "M",
        label: "Marriage",
        icon: "Gem",
        color: "#a855f7",
        gradient: "from-purple-500 via-fuchsia-500 to-pink-600",
        short: "A lasting, harmonious commitment — the kind of bond meant to grow into forever.",
        summary:
            "A rare combination of shared values, emotional stability, and long-term vision. This connection has the maturity, resilience, and balance needed for lifelong partnership.",
        traits: ["Shared Vision", "Lifelong Stability", "Deep Harmony", "Unshakable Commitment"],
        advice: "Keep building shared dreams and celebrating each milestone as a team.",
        roast: "Start booking the caterer. Math doesn't lie, and you two are practically picking curtain colors. 💍",
    },
    E: {
        key: "E",
        label: "Enemies",
        icon: "Swords",
        color: "#ef4444",
        gradient: "from-red-500 via-orange-600 to-amber-600",
        short: "Fiery friction, contrasting energies, and passionate tension that keeps sparks flying.",
        summary:
            "Opposing temperaments and intense pride create a rollercoaster dynamic. While clashes are common, the underlying tension often stems from strong unspoken curiosity and magnetic push-pull energy.",
        traits: ["High Intensity", "Strong Opinions", "Push-Pull Tension", "Unpredictable Sparks"],
        advice: "Practice active patience and try to find common ground before letting small differences escalate.",
        roast: "Would survive exactly 4 minutes in a locked room before someone throws a chair and calls the police. Stay back! 💀",
    },
    S: {
        key: "S",
        label: "Soulmates",
        icon: "Sparkles",
        color: "#8b5cf6",
        gradient: "from-violet-500 via-purple-500 to-pink-500",
        short: "A cosmic, once-in-a-lifetime match — two souls that naturally belong together.",
        summary:
            "An intuitive, almost telepathic harmony where words are often unnecessary. You understand each other's silences, mirror each other's dreams, and feel complete in each other's presence.",
        traits: ["Cosmic Harmony", "Intuitive Sync", "Complete Acceptance", "Spiritual Depth"],
        advice: "Trust this extraordinary synchronicity and protect your bond from outside noise.",
        roast: "Cosmic twin flames. Either destined to rule the world together or be each other's lifelong chaotic blessing. ✨",
    },
};

export const FLAMES_MEANINGS = MODERN_FLAMES_MEANINGS;

export const CLASSIC_FLAMES_MEANINGS: Record<FlameKey, FlameMeaning> = {
    ...MODERN_FLAMES_MEANINGS,
    S: {
        key: "S",
        label: "Siblings",
        icon: "Smile",
        color: "#10b981",
        gradient: "from-emerald-500 to-teal-600",
        short: "A pure, playful familial bond filled with protective care, teasing, and unconditional support.",
        summary:
            "The classic 1990s school edition outcome representing a family-like warmth. You look out for each other like siblings, sharing inside jokes and timeless loyalty.",
        traits: ["Protective Care", "Playful Teasing", "Unconditional Loyalty", "Familiar Comfort"],
        advice: "Enjoy the lighthearted comfort and effortless camaraderie of this protective relationship.",
        roast: "Zero romantic hope detected — you two share childhood trauma, borrow hoodies, and threaten to tell each other's parents. 🧢",
    },
};

/**
 * Normalizes input name by stripping diacritics/accents and non-alphabetic characters.
 */
export function normalizeName(name: string): string {
    return name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z]/g, "");
}

export interface CommonLetterPair {
    letter: string;
    count: number;
}

export interface EliminationRound {
    round: number;
    lettersBefore: FlameKey[];
    startIndex: number;
    countStep: number;
    eliminatedIndex: number;
    eliminatedLetter: FlameKey;
    lettersAfter: FlameKey[];
    eliminatedLabel: string;
}

export interface FlamesTrace {
    rawName1: string;
    rawName2: string;
    cleanedName1: string;
    cleanedName2: string;
    commonLetters: CommonLetterPair[];
    totalCommonCount: number;
    remainingName1: string;
    remainingName2: string;
    remainingCount: number;
    eliminationRounds: EliminationRound[];
}

export interface FlamesResult {
    letter: FlameKey;
    count: number;
    mode: FlameMode;
    meaning: FlameMeaning;
    compatibilityScore: number;
    shipName: string;
    trace: FlamesTrace;
}

/**
 * Calculates a deterministic, playful love compatibility percentage
 * based on name harmony, letter overlap, and the resulting FLAMES outcome.
 */
export function calculateCompatibilityScore(
    name1: string,
    name2: string,
    letter: FlameKey,
    remainingCount: number
): number {
    const clean1 = normalizeName(name1);
    const clean2 = normalizeName(name2);

    const baseScores: Record<FlameKey, number> = {
        S: 96,
        M: 92,
        L: 88,
        A: 82,
        F: 75,
        E: 48,
    };

    let score = baseScores[letter] || 70;

    // Small deterministic variance (+- 5%) based on characters
    const charCodeSum = (clean1 + clean2)
        .split("")
        .reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
    const offset = (charCodeSum % 7) - 3;

    score = Math.min(99, Math.max(35, score + offset));

    if (remainingCount === 0 && letter === "S") {
        score = 99; // Identical letters harmonic match
    }

    return score;
}

/**
 * Core FLAMES Algorithm with Full Step-by-Step Mathematical Trace.
 */
export function calculateFlames(
    rawName1: string,
    rawName2: string,
    mode: FlameMode = "modern"
): FlamesResult {
    const cleanedName1 = normalizeName(rawName1);
    const cleanedName2 = normalizeName(rawName2);

    const a = cleanedName1.split("");
    const b = cleanedName2.split("");

    const commonMap: Record<string, number> = {};

    for (let i = 0; i < a.length; i++) {
        const char = a[i];
        const j = b.indexOf(char);

        if (j !== -1) {
            commonMap[char] = (commonMap[char] || 0) + 1;
            a.splice(i, 1);
            b.splice(j, 1);
            i--;
        }
    }

    const commonLetters: CommonLetterPair[] = Object.entries(commonMap).map(
        ([letter, count]) => ({ letter, count: count * 2 })
    );

    const totalCommonCount = commonLetters.reduce(
        (acc, curr) => acc + curr.count,
        0
    );
    const remainingName1 = a.join("");
    const remainingName2 = b.join("");
    const remainingCount = a.length + b.length;

    const meaningsDict =
        mode === "classic" ? CLASSIC_FLAMES_MEANINGS : MODERN_FLAMES_MEANINGS;

    // Edge case: if all letters cancel out (remainingCount === 0)
    if (remainingCount === 0) {
        const defaultLetter: FlameKey = "S";
        const trace: FlamesTrace = {
            rawName1,
            rawName2,
            cleanedName1,
            cleanedName2,
            commonLetters,
            totalCommonCount,
            remainingName1: "(none)",
            remainingName2: "(none)",
            remainingCount: 0,
            eliminationRounds: [],
        };

        return {
            letter: defaultLetter,
            count: 0,
            mode,
            meaning: meaningsDict[defaultLetter],
            compatibilityScore: 99,
            shipName: generateShipName(rawName1, rawName2),
            trace,
        };
    }

    const currentFlames: FlameKey[] = [...FLAMES_ORDER];
    const eliminationRounds: EliminationRound[] = [];
    let idx = 0;
    let roundNumber = 1;

    while (currentFlames.length > 1) {
        const lettersBefore = [...currentFlames];
        const startIndex = idx;
        const countStep = remainingCount;

        // Circular 0-based index calculation: (idx + count - 1) % length
        const targetIndex = (idx + countStep - 1) % currentFlames.length;
        const [eliminated] = currentFlames.splice(targetIndex, 1);

        idx = targetIndex >= currentFlames.length ? 0 : targetIndex;

        eliminationRounds.push({
            round: roundNumber,
            lettersBefore,
            startIndex,
            countStep,
            eliminatedIndex: targetIndex,
            eliminatedLetter: eliminated,
            lettersAfter: [...currentFlames],
            eliminatedLabel: meaningsDict[eliminated].label,
        });

        roundNumber++;
    }

    const finalLetter = currentFlames[0];
    const compatibilityScore = calculateCompatibilityScore(
        rawName1,
        rawName2,
        finalLetter,
        remainingCount
    );
    const shipName = generateShipName(rawName1, rawName2);

    const trace: FlamesTrace = {
        rawName1,
        rawName2,
        cleanedName1,
        cleanedName2,
        commonLetters,
        totalCommonCount,
        remainingName1: remainingName1 || "(none)",
        remainingName2: remainingName2 || "(none)",
        remainingCount,
        eliminationRounds,
    };

    return {
        letter: finalLetter,
        count: remainingCount,
        mode,
        meaning: meaningsDict[finalLetter],
        compatibilityScore,
        shipName,
        trace,
    };
}

/**
 * Generates a playful celebrity-style "Ship Name" mashup.
 * Example: "Romeo" + "Juliet" -> "Romiet"
 */
export function generateShipName(name1: string, name2: string): string {
    const clean1 = name1.trim().replace(/[^a-zA-Z]/g, "");
    const clean2 = name2.trim().replace(/[^a-zA-Z]/g, "");

    if (!clean1 || !clean2) return `${name1} & ${name2}`;

    const mid1 = Math.max(2, Math.ceil(clean1.length / 2));
    const mid2 = Math.max(1, Math.floor(clean2.length / 2));

    const part1 = clean1.slice(0, mid1);
    const part2 = clean2.slice(mid2);

    const ship =
        part1.charAt(0).toUpperCase() +
        part1.slice(1).toLowerCase() +
        part2.toLowerCase();
    return ship.length < 3 ? `${clean1}${clean2}` : ship;
}