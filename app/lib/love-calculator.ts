// app/lib/love-calculator.ts
// Algorithmic love percentage calculation based on name vibrations, letter affinity, and numerological harmony.

export interface LoveFactor {
    name: string;
    score: number;
    description: string;
}

export interface LoveCalculatorResult {
    name1: string;
    name2: string;
    percentage: number;
    verdictTitle: string;
    verdictDescription: string;
    roast: string;
    factors: LoveFactor[];
    shareText: string;
}

function cleanName(n: string): string {
    return n.trim().toLowerCase().replace(/[^a-z]/g, "");
}

function capitalize(n: string): string {
    const c = n.trim();
    if (!c) return "";
    return c.charAt(0).toUpperCase() + c.slice(1).toLowerCase();
}

export function calculateLovePercentage(
    name1: string,
    name2: string,
    dob1?: string,
    dob2?: string
): LoveCalculatorResult {
    const n1 = cleanName(name1);
    const n2 = cleanName(name2);

    if (!n1 || !n2) {
        return {
            name1: capitalize(name1),
            name2: capitalize(name2),
            percentage: 50,
            verdictTitle: "Awaiting Names",
            verdictDescription: "Enter both names to calculate love percentage.",
            roast: "Two names are required for a romance to begin!",
            factors: [],
            shareText: "",
        };
    }

    // 1. Core letter affinity calculation (L-O-V-E-S frequency + common character cancellation)
    const combined = n1 + n2;
    let loveLetterCount = 0;
    const targetLetters = "lovesLOVES";
    for (const char of combined) {
        if (targetLetters.includes(char)) {
            loveLetterCount++;
        }
    }

    // Common character cancellation count
    const map1: Record<string, number> = {};
    const map2: Record<string, number> = {};
    for (const c of n1) map1[c] = (map1[c] || 0) + 1;
    for (const c of n2) map2[c] = (map2[c] || 0) + 1;

    let sharedLetters = 0;
    for (const c in map1) {
        if (map2[c]) {
            sharedLetters += Math.min(map1[c], map2[c]);
        }
    }

    // Hash seed for deterministic variance
    let hash = 0;
    for (let i = 0; i < combined.length; i++) {
        hash = (hash * 31 + combined.charCodeAt(i)) % 10007;
    }

    // Baseline percentage: 45 to 98%
    let baseScore = 55 + (sharedLetters * 8) + (loveLetterCount * 5) + (hash % 23);

    // Optional DOB alignment
    if (dob1 && dob2 && dob1.length === 10 && dob2.length === 10) {
        const d1 = parseInt(dob1.slice(-2), 10) || 1;
        const d2 = parseInt(dob2.slice(-2), 10) || 1;
        const dobBonus = ((d1 + d2) % 11) - 5;
        baseScore += dobBonus;
    }

    // Clamp between 38% and 99%
    let percentage = Math.min(99, Math.max(38, baseScore % 100));
    if (percentage < 45 && sharedLetters > 0) percentage += 15;

    // Verdicts & Roasts
    let verdictTitle = "";
    let verdictDescription = "";
    let roast = "";

    const p1 = capitalize(name1);
    const p2 = capitalize(name2);

    if (percentage >= 90) {
        verdictTitle = "Destined Soulmates 💕";
        verdictDescription = `${p1} and ${p2} share an extraordinary cosmic bond. Your names resonate with near-flawless emotional frequency, mutual intuition, and romantic magnetism.`;
        roast = "Warning: If you two get any closer, scientists will classify your chemistry as a renewable energy source. Just plan the wedding already! 💍";
    } else if (percentage >= 78) {
        verdictTitle = "Passionate True Love 🔥";
        verdictDescription = `A vibrant, high-chemistry relationship. ${p1} and ${p2} balance each other effortlessly, sparking excitement and deep loyalty in equal measure.`;
        roast = "You two argue over what to eat for 45 minutes, yet still finish each other's sentences. An absolute keeper! ❤️";
    } else if (percentage >= 62) {
        verdictTitle = "Sweet Chemistry & Deep Affection ✨";
        verdictDescription = `Strong mutual fondness and great conversational rhythm. With honest communication, this relationship easily blooms into a lifelong love story.`;
        roast = "A classic 'slow burn' romance. You both pretend you are just friends while everyone in the group chat knows the truth! 😉";
    } else {
        verdictTitle = "Opposites Attract / Exciting Sparks ⚡";
        verdictDescription = `Contrasting personalities that create intense initial curiosity. Patience, shared adventures, and lighthearted humor are your superpower keys.`;
        roast = "You two have the exact chemistry of Tom & Jerry: chaotic, dramatic, but completely inseparable when it counts! 😼🐭";
    }

    // Detailed Factor Scores
    const factors: LoveFactor[] = [
        {
            name: "Emotional Connection",
            score: Math.min(99, percentage + ((hash % 7) - 3)),
            description: "Ability to understand each other's moods without words.",
        },
        {
            name: "Romance & Chemistry",
            score: Math.min(99, percentage + (((hash >> 2) % 9) - 4)),
            description: "Spontaneous passion, butterflies, and affectionate energy.",
        },
        {
            name: "Communication Harmony",
            score: Math.min(99, percentage + (((hash >> 4) % 11) - 5)),
            description: "Easy laughter, deep conversations, and shared humor.",
        },
        {
            name: "Long-Term Loyalty",
            score: Math.min(99, percentage + (((hash >> 6) % 7) - 2)),
            description: "Commitment resilience and dedication through thick and thin.",
        },
    ];

    const shareText = `❤️ ${p1} & ${p2} calculated their real love percentage and scored ${percentage}% (${verdictTitle})!\n\n"${roast}"\n\nCalculate yours on https://www.flamecalculator.in/love-calculator-by-name`;

    return {
        name1: p1,
        name2: p2,
        percentage,
        verdictTitle,
        verdictDescription,
        roast,
        factors,
        shareText,
    };
}
