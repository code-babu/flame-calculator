export const FLAMES_ORDER = ["F", "L", "A", "M", "E", "S"] as const;

export type FlameKey = typeof FLAMES_ORDER[number];

export type FlameIcon =
    | "Users"
    | "Heart"
    | "HeartHandshake"
    | "Gem"
    | "Swords"
    | "Sparkles";

export interface FlameMeaning {
    key: FlameKey;
    label: string;
    icon: FlameIcon;
    color: string;
    short: string;
}

export const FLAMES_MEANINGS: Record<FlameKey, FlameMeaning> = {
    F: {
        key: "F",
        label: "Friends",
        icon: "Users",
        color: "#3b82f6",
        short:
            "A warm, loyal bond built on trust, laughter and having each other's back.",
    },
    L: {
        key: "L",
        label: "Love",
        icon: "Heart",
        color: "#ff2e93",
        short:
            "Sparks and butterflies — a romantic connection full of passion and affection.",
    },
    A: {
        key: "A",
        label: "Affection",
        icon: "HeartHandshake",
        color: "#f97316",
        short:
            "Gentle fondness and caring warmth that keeps two people close and comforted.",
    },
    M: {
        key: "M",
        label: "Marriage",
        icon: "Gem",
        color: "#a855f7",
        short:
            "A lasting commitment — the kind of bond meant to grow into forever.",
    },
    E: {
        key: "E",
        label: "Enemies",
        icon: "Swords",
        color: "#ef4444",
        short:
            "Fiery friction and clashing energies — passionate, but rarely peaceful.",
    },
    S: {
        key: "S",
        label: "Soulmates",
        icon: "Sparkles",
        color: "#8b5cf6",
        short:
            "A rare, cosmic match — two souls that simply belong together.",
    },
};

const clean = (name: string): string =>
    name.toLowerCase().replace(/[^a-z]/g, "");

export interface FlamesResult {
    letter: FlameKey;
    count: number;
    meaning: FlameMeaning;
}

// Core FLAMES algorithm: remove common letters, count remainder,
// then cycle through F-L-A-M-E-S eliminating until one remains.
export function calculateFlames(
    name1: string,
    name2: string
): FlamesResult {
    const a = clean(name1).split("");
    const b = clean(name2).split("");

    for (let i = 0; i < a.length; i++) {
        const j = b.indexOf(a[i]);

        if (j !== -1) {
            a.splice(i, 1);
            b.splice(j, 1);
            i--;
        }
    }

    const count = a.length + b.length;

    if (count === 0) {
        return {
            letter: "S",
            count: 0,
            meaning: FLAMES_MEANINGS.S,
        };
    }

    const flames: FlameKey[] = [...FLAMES_ORDER];

    let idx = 0;

    while (flames.length > 1) {
        idx = (idx + count - 1) % flames.length;
        flames.splice(idx, 1);

        if (idx >= flames.length) {
            idx = 0;
        }
    }

    const letter = flames[0];

    return {
        letter,
        count,
        meaning: FLAMES_MEANINGS[letter],
    };
}