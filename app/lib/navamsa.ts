export type ZodiacSign =
    | "Aries"
    | "Taurus"
    | "Gemini"
    | "Cancer"
    | "Leo"
    | "Virgo"
    | "Libra"
    | "Scorpio"
    | "Sagittarius"
    | "Capricorn"
    | "Aquarius"
    | "Pisces";

export interface PlanetPosition {
    name: "Sun" | "Moon" | "Mars" | "Mercury" | "Jupiter" | "Venus" | "Saturn" | "Rahu" | "Ketu";
    d1Sign: ZodiacSign;
    degree: number; // 0 to 29.99
}

export interface NavamsaCalculation {
    planet: string;
    d1Sign: ZodiacSign;
    d1SignIndex: number; // 1 to 12
    degree: number;
    d9Sign: ZodiacSign;
    d9SignIndex: number; // 1 to 12
    houseInD9: number; // 1 to 12
    isVargottama: boolean;
    element: "Fire" | "Earth" | "Air" | "Water";
}

export interface SpouseProfile {
    seventhHouseSign: ZodiacSign;
    seventhLord: string;
    spouseArchetype: string;
    physicalTraits: string[];
    psychologicalTraits: string[];
    maritalHarmonyScore: "Excellent" | "Very High" | "Favorable" | "Balanced";
    recommendedMaritalAdvice: string;
    meetingCircumstances: string;
}

export interface NavamsaChartResult {
    lagnaD1: ZodiacSign;
    lagnaDegree: number;
    navamsaLagna: ZodiacSign;
    navamsaLagnaIndex: number;
    planets: NavamsaCalculation[];
    vargottamaPlanets: string[];
    spouseAnalysis: SpouseProfile;
    houses: Record<number, { sign: ZodiacSign; planets: string[] }>;
}

export const ZODIAC_SIGNS: ZodiacSign[] = [
    "Aries",
    "Taurus",
    "Gemini",
    "Cancer",
    "Leo",
    "Virgo",
    "Libra",
    "Scorpio",
    "Sagittarius",
    "Capricorn",
    "Aquarius",
    "Pisces",
];

const SIGN_ELEMENTS: Record<ZodiacSign, "Fire" | "Earth" | "Air" | "Water"> = {
    Aries: "Fire",
    Leo: "Fire",
    Sagittarius: "Fire",
    Taurus: "Earth",
    Virgo: "Earth",
    Capricorn: "Earth",
    Gemini: "Air",
    Libra: "Air",
    Aquarius: "Air",
    Cancer: "Water",
    Scorpio: "Water",
    Pisces: "Water",
};

const PLANET_LORDS: Record<ZodiacSign, string> = {
    Aries: "Mars",
    Taurus: "Venus",
    Gemini: "Mercury",
    Cancer: "Moon",
    Leo: "Sun",
    Virgo: "Mercury",
    Libra: "Venus",
    Scorpio: "Mars",
    Sagittarius: "Jupiter",
    Capricorn: "Saturn",
    Aquarius: "Saturn",
    Pisces: "Jupiter",
};

/**
 * Calculates the exact D9 Navamsa sign index (1-12) from Rashi Sign Index (1-12) and Degree (0-30).
 * Parashara Vedic Formula:
 * - Movable (Chara: 1, 4, 7, 10): Starts from itself
 * - Fixed (Sthira: 2, 5, 8, 11): Starts from 9th sign from itself
 * - Dual (Dwiswabhava: 3, 6, 9, 12): Starts from 5th sign from itself
 */
export function calculateNavamsaSignIndex(rashiIndex: number, degree: number): number {
    const safeDegree = Math.max(0, Math.min(29.999, degree));
    // Each pada is 3 deg 20 min = 3.333333 deg
    const pada = Math.floor(safeDegree / (3 + 20 / 60)); // 0 to 8

    let startSign = rashiIndex;
    if ([1, 4, 7, 10].includes(rashiIndex)) {
        // Movable: starts from self
        startSign = rashiIndex;
    } else if ([2, 5, 8, 11].includes(rashiIndex)) {
        // Fixed: starts from 9th from self
        startSign = ((rashiIndex - 1 + 8) % 12) + 1;
    } else {
        // Dual: starts from 5th from self
        startSign = ((rashiIndex - 1 + 4) % 12) + 1;
    }

    const d9Index = ((startSign - 1 + pada) % 12) + 1;
    return d9Index;
}

const SPOUSE_PROFILES: Record<ZodiacSign, {
    archetype: string;
    physical: string[];
    psychological: string[];
    harmony: "Excellent" | "Very High" | "Favorable" | "Balanced";
    advice: string;
    meeting: string;
}> = {
    Aries: {
        archetype: "The Ambitious Pioneer",
        physical: ["Athletic build", "Sharp confident gaze", "Dynamic posture", "Fast purposeful gait"],
        psychological: ["Direct", "Courageous", "Independent", "Passionate", "Impatient at times"],
        harmony: "Very High",
        advice: "Encourage their independent ambitions and avoid micromanaging decisions.",
        meeting: "Often met through sports, outdoor travel, competitive projects, or emergency events.",
    },
    Taurus: {
        archetype: "The Devoted Anchor",
        physical: ["Gentle attractive features", "Melodious voice", "Calm demeanor", "Fond of fine attire"],
        psychological: ["Loyal", "Practical", "Sensual", "Steadfast", "Dislikes sudden changes"],
        harmony: "Excellent",
        advice: "Build financial stability together and appreciate domestic comforts.",
        meeting: "Met through financial circles, culinary events, real estate, or family celebrations.",
    },
    Gemini: {
        archetype: "The Witty Intellectual",
        physical: ["Youthful appearance", "Expressive hands", "Bright communicative eyes", "Slender build"],
        psychological: ["Charming conversationalist", "Curious", "Humorous", "Versatile", "Restless mind"],
        harmony: "Favorable",
        advice: "Maintain lively intellectual conversations and share books, podcasts, and social circles.",
        meeting: "Met through academic conferences, digital media, writing, or mutual social friends.",
    },
    Cancer: {
        archetype: "The Empathic Nurturer",
        physical: ["Soft rounded facial contours", "Gentle empathetic eyes", "Graceful aura", "Warm smile"],
        psychological: ["Deeply loving", "Protective of family", "Emotionally sensitive", "Intuitive"],
        harmony: "Excellent",
        advice: "Prioritize home tranquility and honor their emotional depth without judgment.",
        meeting: "Met near coastal/water locations, private domestic gatherings, or healthcare environments.",
    },
    Leo: {
        archetype: "The Regal Sovereign",
        physical: ["Commanding presence", "Thick lustrous hair", "Radiant complexion", "Dignified carriage"],
        psychological: ["Generous", "Loyal", "Magnanimous", "Proud", "Craves mutual respect"],
        harmony: "Very High",
        advice: "Celebrate their accomplishments publicly and treat them with unwavering loyalty.",
        meeting: "Met at cultural galas, leadership seminars, creative stages, or public ceremonies.",
    },
    Virgo: {
        archetype: "The Mindful Perfectionist",
        physical: ["Neat tidy appearance", "Observant thoughtful eyes", "Delicate bone structure"],
        psychological: ["Analytical", "Service-oriented", "Humble", "Methodical", "Health-conscious"],
        harmony: "Favorable",
        advice: "Avoid criticizing small details; appreciate their sincere everyday acts of devotion.",
        meeting: "Met at workplaces, research labs, wellness clinics, or analytical libraries.",
    },
    Libra: {
        archetype: "The Elegant Harmonizer",
        physical: ["Symmetrical pleasing features", "Sophisticated fashion sense", "Dimpled charming smile"],
        psychological: ["Diplomatic", "Fair-minded", "Aesthetic", "Romantic", "Seeker of peace"],
        harmony: "Excellent",
        advice: "Foster romantic dates, artistic hobbies, and mutual equality in all discussions.",
        meeting: "Met at art exhibitions, weddings, legal consulting, or design studios.",
    },
    Scorpio: {
        archetype: "The Mystic Transformer",
        physical: ["Intense magnetic gaze", "Unmistakable aura", "Well-defined features", "Enigmatic grace"],
        psychological: ["Deeply devoted", "Passionate", "Introspective", "Investigative", "Intensely private"],
        harmony: "Very High",
        advice: "Build absolute trust; never harbor secrets and respect their need for privacy.",
        meeting: "Met during life transitions, crisis recovery, psychological research, or confidential work.",
    },
    Sagittarius: {
        archetype: "The Philosophical Explorer",
        physical: ["Tall or sturdy build", "Optimistic open face", "Warm inviting smile", "Active stride"],
        psychological: ["Knowledge-seeker", "Truthful", "Generous", "Adventurous", "Loves freedom"],
        harmony: "Excellent",
        advice: "Travel together, explore higher spiritual philosophies, and grant generous personal space.",
        meeting: "Met during higher educational studies, spiritual pilgrimages, or international voyages.",
    },
    Capricorn: {
        archetype: "The Enduring Titan",
        physical: ["Mature composed expression", "Classic timeless style", "Stoic grounded stance"],
        psychological: ["Disciplined", "Responsible", "Pragmatic", "Resilient", "Values tradition"],
        harmony: "Favorable",
        advice: "Support their long-term career milestones and practice enduring patience.",
        meeting: "Met through corporate institutions, government bodies, or architectural projects.",
    },
    Aquarius: {
        archetype: "The Visionary Humanitarian",
        physical: ["Unconventional modern look", "Electric gaze", "Unique dress style", "Friendly demeanour"],
        psychological: ["Altruistic", "Open-minded", "Egalitarian", "Inventive", "Values friendship first"],
        harmony: "Favorable",
        advice: "Cultivate deep friendship before romance and support their social/humanitarian ideals.",
        meeting: "Met at technological hackathons, NGO summits, community clubs, or digital groups.",
    },
    Pisces: {
        archetype: "The Compassionate Mystic",
        physical: ["Dreamy soulful eyes", "Gentle demeanor", "Poetic presence", "Fluid graceful movement"],
        psychological: ["Intuitive", "Spiritually elevated", "Imaginative", "Kind-hearted", "Deeply romantic"],
        harmony: "Excellent",
        advice: "Provide a grounding safe sanctuary so their creative and spiritual gifts can flourish.",
        meeting: "Met at spiritual retreats, musical concerts, philanthropic institutions, or near water.",
    },
};

/**
 * Derives a full D9 Navamsa Chart from Lagna and planetary positions.
 */
export function generateNavamsaChart(
    lagnaSign: ZodiacSign,
    lagnaDegree: number = 15,
    customPlanets?: PlanetPosition[]
): NavamsaChartResult {
    const lagnaIndex = ZODIAC_SIGNS.indexOf(lagnaSign) + 1;
    const navamsaLagnaIndex = calculateNavamsaSignIndex(lagnaIndex, lagnaDegree);
    const navamsaLagna = ZODIAC_SIGNS[navamsaLagnaIndex - 1];

    // Default planetary positions if not specified
    const defaultPositions: PlanetPosition[] = customPlanets || [
        { name: "Sun", d1Sign: "Aries", degree: 14.5 },
        { name: "Moon", d1Sign: "Taurus", degree: 8.2 },
        { name: "Mars", d1Sign: "Capricorn", degree: 21.0 },
        { name: "Mercury", d1Sign: "Gemini", degree: 16.4 },
        { name: "Jupiter", d1Sign: "Cancer", degree: 5.8 },
        { name: "Venus", d1Sign: "Pisces", degree: 27.1 },
        { name: "Saturn", d1Sign: "Libra", degree: 18.3 },
        { name: "Rahu", d1Sign: "Taurus", degree: 12.0 },
        { name: "Ketu", d1Sign: "Scorpio", degree: 12.0 },
    ];

    const vargottama: string[] = [];
    const planetsCalculated: NavamsaCalculation[] = [];

    // Initialize houses (1 to 12)
    const houses: Record<number, { sign: ZodiacSign; planets: string[] }> = {};
    for (let h = 1; h <= 12; h++) {
        const signIdx = ((navamsaLagnaIndex - 1 + (h - 1)) % 12) + 1;
        houses[h] = { sign: ZODIAC_SIGNS[signIdx - 1], planets: [] };
    }

    for (const p of defaultPositions) {
        const d1Idx = ZODIAC_SIGNS.indexOf(p.d1Sign) + 1;
        const d9Idx = calculateNavamsaSignIndex(d1Idx, p.degree);
        const d9Sign = ZODIAC_SIGNS[d9Idx - 1];

        // House position in D9 relative to Navamsa Lagna
        const houseInD9 = ((d9Idx - navamsaLagnaIndex + 12) % 12) + 1;
        const isVargottama = p.d1Sign === d9Sign;
        if (isVargottama) {
            vargottama.push(p.name);
        }

        houses[houseInD9].planets.push(p.name);

        planetsCalculated.push({
            planet: p.name,
            d1Sign: p.d1Sign,
            d1SignIndex: d1Idx,
            degree: p.degree,
            d9Sign,
            d9SignIndex: d9Idx,
            houseInD9,
            isVargottama,
            element: SIGN_ELEMENTS[d9Sign],
        });
    }

    // 7th House Analysis for Spouse
    const seventhSign = houses[7].sign;
    const seventhLord = PLANET_LORDS[seventhSign];
    const rawSpouse = SPOUSE_PROFILES[seventhSign];

    const spouseAnalysis: SpouseProfile = {
        seventhHouseSign: seventhSign,
        seventhLord,
        spouseArchetype: rawSpouse.archetype,
        physicalTraits: rawSpouse.physical,
        psychologicalTraits: rawSpouse.psychological,
        maritalHarmonyScore: rawSpouse.harmony,
        recommendedMaritalAdvice: rawSpouse.advice,
        meetingCircumstances: rawSpouse.meeting,
    };

    return {
        lagnaD1: lagnaSign,
        lagnaDegree,
        navamsaLagna,
        navamsaLagnaIndex,
        planets: planetsCalculated,
        vargottamaPlanets: vargottama,
        spouseAnalysis,
        houses,
    };
}
