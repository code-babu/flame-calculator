// app/lib/name-combiner.ts
// Algorithmic portmanteau and phonetic name combiner for couples, ship names, hashtags, and baby names.

export interface CombinedNameResult {
    name: string;
    style: "blend" | "reverse" | "syllable" | "vowel" | "hashtag" | "baby";
    category: "Couple Nickname" | "Wedding Hashtag" | "Baby Name";
    meaningOrVibe: string;
    stars: number;
}

export interface CombinerOutput {
    partner1: string;
    partner2: string;
    shipNames: CombinedNameResult[];
    weddingHashtags: CombinedNameResult[];
    babyNames: CombinedNameResult[];
    allResults: CombinedNameResult[];
    shareText: string;
}

function clean(str: string): string {
    return str.trim().replace(/[^a-zA-Z]/g, "");
}

function capitalize(str: string): string {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Split a name into phonetic segments / syllables
 */
function splitSyllables(name: string): string[] {
    const vowels = "aeiouyAEIOUY";
    const parts: string[] = [];
    let current = "";

    for (let i = 0; i < name.length; i++) {
        current += name[i];
        const isVowel = vowels.includes(name[i]);
        const nextIsConsonant = i + 1 < name.length && !vowels.includes(name[i + 1]);
        if (isVowel && nextIsConsonant && current.length >= 2) {
            parts.push(current);
            current = "";
        }
    }
    if (current) parts.push(current);
    return parts.length > 0 ? parts : [name];
}

export function generateCombinedNames(name1: string, name2: string): CombinerOutput {
    const p1 = clean(name1);
    const p2 = clean(name2);

    if (!p1 || !p2) {
        return {
            partner1: name1,
            partner2: name2,
            shipNames: [],
            weddingHashtags: [],
            babyNames: [],
            allResults: [],
            shareText: "",
        };
    }

    const n1 = p1.toLowerCase();
    const n2 = p2.toLowerCase();

    const mid1 = Math.max(2, Math.floor(n1.length / 2));
    const mid2 = Math.max(2, Math.floor(n2.length / 2));

    const candidates = new Set<string>();
    const shipList: CombinedNameResult[] = [];
    const hashtagList: CombinedNameResult[] = [];
    const babyList: CombinedNameResult[] = [];

    // 1. Direct forward blend (First half of 1 + Second half of 2)
    const blend1 = capitalize(n1.slice(0, mid1) + n2.slice(mid2));
    const blend2 = capitalize(n2.slice(0, mid2) + n1.slice(mid1));
    const blend3 = capitalize(n1.slice(0, Math.min(3, n1.length)) + n2.slice(Math.max(1, n2.length - 3)));
    const blend4 = capitalize(n2.slice(0, Math.min(3, n2.length)) + n1.slice(Math.max(1, n1.length - 3)));

    const rawShipNames = [
        { name: blend1, vibe: "Classic smooth blend — natural rhythm", stars: 5 },
        { name: blend2, vibe: "Playful reverse harmonic mix", stars: 5 },
        { name: blend3, vibe: "Short modern couple alias", stars: 4 },
        { name: blend4, vibe: "Chic romantic nickname", stars: 4 },
        { name: capitalize(n1.slice(0, 2) + n2), vibe: "Affectionate composite", stars: 5 },
        { name: capitalize(n2.slice(0, 2) + n1), vibe: "Sweet affectionate portmanteau", stars: 4 },
    ];

    for (const item of rawShipNames) {
        if (!candidates.has(item.name.toLowerCase()) && item.name.length >= 3) {
            candidates.add(item.name.toLowerCase());
            shipList.push({
                name: item.name,
                style: "blend",
                category: "Couple Nickname",
                meaningOrVibe: item.vibe,
                stars: item.stars,
            });
        }
    }

    // 2. Wedding Hashtags (#Name1AndName2, #BlendForever, etc.)
    const tagBase1 = capitalize(blend1);
    const tagBase2 = capitalize(blend2);
    const firstName1 = capitalize(n1);
    const firstName2 = capitalize(n2);

    const rawHashtags = [
        `#${tagBase1}Forever`,
        `#${tagBase1}KiShaadi`,
        `#${tagBase2}GetHitched`,
        `#${firstName1}Weds${firstName2}`,
        `#${firstName2}TiesTheKnotWith${firstName1}`,
        `#TwoHearts${tagBase1}`,
        `#HappilyEver${tagBase2}`,
        `#MeetThe${tagBase1}s`,
    ];

    for (const tag of rawHashtags) {
        hashtagList.push({
            name: tag,
            style: "hashtag",
            category: "Wedding Hashtag",
            meaningOrVibe: "Ready-to-use aesthetic wedding and Instagram hashtag",
            stars: 5,
        });
    }

    // 3. Baby Names (Syllable fusion with graceful endings)
    const syl1 = splitSyllables(n1);
    const syl2 = splitSyllables(n2);

    const babyCandidates: Array<{ name: string; vibe: string; stars: number }> = [
        {
            name: capitalize(syl1[0] + (syl2[syl2.length - 1] || n2.slice(1))),
            vibe: "Meaningful blend of mother & father syllables",
            stars: 5,
        },
        {
            name: capitalize(syl2[0] + (syl1[syl1.length - 1] || n1.slice(1))),
            vibe: "Soft phonetic unisex baby name",
            stars: 5,
        },
        {
            name: capitalize(n1.slice(0, 2) + n2.slice(-2)),
            vibe: "Modern short 4-letter baby name",
            stars: 4,
        },
        {
            name: capitalize(n2.slice(0, 2) + n1.slice(-2)),
            vibe: "Unique harmonious melody",
            stars: 4,
        },
        {
            name: capitalize(n1.slice(0, 3) + "a"),
            vibe: "Graceful feminine ending",
            stars: 4,
        },
        {
            name: capitalize(n2.slice(0, 3) + "an"),
            vibe: "Strong melodious ending",
            stars: 4,
        },
    ];

    const babySet = new Set<string>();
    for (const item of babyCandidates) {
        if (!babySet.has(item.name.toLowerCase()) && item.name.length >= 3) {
            babySet.add(item.name.toLowerCase());
            babyList.push({
                name: item.name,
                style: "baby",
                category: "Baby Name",
                meaningOrVibe: item.vibe,
                stars: item.stars,
            });
        }
    }

    const allResults = [...shipList, ...hashtagList, ...babyList];
    const topShip = shipList[0]?.name || `${firstName1}${firstName2}`;
    const shareText = `💕 We combined our names (${firstName1} + ${firstName2}) and got our ultimate couple ship name: ${topShip}! Try your couple name combination on https://www.flamecalculator.in/couple-name-combiner`;

    return {
        partner1: firstName1,
        partner2: firstName2,
        shipNames: shipList,
        weddingHashtags: hashtagList,
        babyNames: babyList,
        allResults,
        shareText,
    };
}
