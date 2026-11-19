// app/lib/kundali.ts
// Vedic Ashtakoota 36 Guna Kundali Matching Engine

export type Rashi =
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

export type Gana = "Deva" | "Manushya" | "Rakshasa";
export type Nadi = "Aadi" | "Madhya" | "Antya";
export type Varna = "Brahmin" | "Kshatriya" | "Vaishya" | "Shudra";

export interface NakshatraInfo {
    id: number;
    name: string;
    rashi: Rashi;
    rashiLord: string;
    gana: Gana;
    yoni: string;
    yoniEnemy: string;
    nadi: Nadi;
    varna: Varna;
}

export const NAKSHATRAS: NakshatraInfo[] = [
    { id: 0, name: "Ashwini", rashi: "Aries", rashiLord: "Mars", gana: "Deva", yoni: "Horse", yoniEnemy: "Buffalo", nadi: "Aadi", varna: "Kshatriya" },
    { id: 1, name: "Bharani", rashi: "Aries", rashiLord: "Mars", gana: "Manushya", yoni: "Elephant", yoniEnemy: "Lion", nadi: "Madhya", varna: "Kshatriya" },
    { id: 2, name: "Krittika", rashi: "Taurus", rashiLord: "Venus", gana: "Rakshasa", yoni: "Sheep", yoniEnemy: "Monkey", nadi: "Antya", varna: "Vaishya" },
    { id: 3, name: "Rohini", rashi: "Taurus", rashiLord: "Venus", gana: "Manushya", yoni: "Serpent", yoniEnemy: "Mongoose", nadi: "Aadi", varna: "Vaishya" },
    { id: 4, name: "Mrigashira", rashi: "Gemini", rashiLord: "Mercury", gana: "Deva", yoni: "Serpent", yoniEnemy: "Mongoose", nadi: "Madhya", varna: "Shudra" },
    { id: 5, name: "Ardra", rashi: "Gemini", rashiLord: "Mercury", gana: "Manushya", yoni: "Dog", yoniEnemy: "Deer", nadi: "Antya", varna: "Shudra" },
    { id: 6, name: "Punarvasu", rashi: "Cancer", rashiLord: "Moon", gana: "Deva", yoni: "Cat", yoniEnemy: "Rat", nadi: "Aadi", varna: "Brahmin" },
    { id: 7, name: "Pushya", rashi: "Cancer", rashiLord: "Moon", gana: "Deva", yoni: "Sheep", yoniEnemy: "Monkey", nadi: "Madhya", varna: "Brahmin" },
    { id: 8, name: "Ashlesha", rashi: "Cancer", rashiLord: "Moon", gana: "Rakshasa", yoni: "Cat", yoniEnemy: "Rat", nadi: "Antya", varna: "Brahmin" },
    { id: 9, name: "Magha", rashi: "Leo", rashiLord: "Sun", gana: "Rakshasa", yoni: "Rat", yoniEnemy: "Cat", nadi: "Aadi", varna: "Kshatriya" },
    { id: 10, name: "Purva Phalguni", rashi: "Leo", rashiLord: "Sun", gana: "Manushya", yoni: "Rat", yoniEnemy: "Cat", nadi: "Madhya", varna: "Kshatriya" },
    { id: 11, name: "Uttara Phalguni", rashi: "Virgo", rashiLord: "Mercury", gana: "Manushya", yoni: "Cow", yoniEnemy: "Tiger", nadi: "Antya", varna: "Vaishya" },
    { id: 12, name: "Hasta", rashi: "Virgo", rashiLord: "Mercury", gana: "Deva", yoni: "Buffalo", yoniEnemy: "Horse", nadi: "Aadi", varna: "Vaishya" },
    { id: 13, name: "Chitra", rashi: "Libra", rashiLord: "Venus", gana: "Rakshasa", yoni: "Tiger", yoniEnemy: "Cow", nadi: "Madhya", varna: "Shudra" },
    { id: 14, name: "Swati", rashi: "Libra", rashiLord: "Venus", gana: "Deva", yoni: "Buffalo", yoniEnemy: "Horse", nadi: "Antya", varna: "Shudra" },
    { id: 15, name: "Vishakha", rashi: "Scorpio", rashiLord: "Mars", gana: "Rakshasa", yoni: "Tiger", yoniEnemy: "Cow", nadi: "Antya", varna: "Brahmin" },
    { id: 16, name: "Anuradha", rashi: "Scorpio", rashiLord: "Mars", gana: "Deva", yoni: "Deer", yoniEnemy: "Dog", nadi: "Madhya", varna: "Brahmin" },
    { id: 17, name: "Jyeshtha", rashi: "Scorpio", rashiLord: "Mars", gana: "Rakshasa", yoni: "Deer", yoniEnemy: "Dog", nadi: "Aadi", varna: "Brahmin" },
    { id: 18, name: "Mula", rashi: "Sagittarius", rashiLord: "Jupiter", gana: "Rakshasa", yoni: "Dog", yoniEnemy: "Deer", nadi: "Aadi", varna: "Kshatriya" },
    { id: 19, name: "Purva Ashadha", rashi: "Sagittarius", rashiLord: "Jupiter", gana: "Manushya", yoni: "Monkey", yoniEnemy: "Sheep", nadi: "Madhya", varna: "Kshatriya" },
    { id: 20, name: "Uttara Ashadha", rashi: "Capricorn", rashiLord: "Saturn", gana: "Manushya", yoni: "Mongoose", yoniEnemy: "Serpent", nadi: "Antya", varna: "Vaishya" },
    { id: 21, name: "Shravana", rashi: "Capricorn", rashiLord: "Saturn", gana: "Deva", yoni: "Monkey", yoniEnemy: "Sheep", nadi: "Antya", varna: "Vaishya" },
    { id: 22, name: "Dhanishta", rashi: "Aquarius", rashiLord: "Saturn", gana: "Rakshasa", yoni: "Lion", yoniEnemy: "Elephant", nadi: "Madhya", varna: "Shudra" },
    { id: 23, name: "Shatabhisha", rashi: "Aquarius", rashiLord: "Saturn", gana: "Rakshasa", yoni: "Horse", yoniEnemy: "Buffalo", nadi: "Aadi", varna: "Shudra" },
    { id: 24, name: "Purva Bhadrapada", rashi: "Pisces", rashiLord: "Jupiter", gana: "Manushya", yoni: "Lion", yoniEnemy: "Elephant", nadi: "Aadi", varna: "Brahmin" },
    { id: 25, name: "Uttara Bhadrapada", rashi: "Pisces", rashiLord: "Jupiter", gana: "Manushya", yoni: "Cow", yoniEnemy: "Tiger", nadi: "Madhya", varna: "Brahmin" },
    { id: 26, name: "Revati", rashi: "Pisces", rashiLord: "Jupiter", gana: "Deva", yoni: "Elephant", yoniEnemy: "Lion", nadi: "Antya", varna: "Brahmin" },
];

export const RASHI_ORDER: Rashi[] = [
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

// Avakahada Chakra initial letter phonetic mapping
const NAME_SYLLABLE_MAP: Record<string, number> = {
    // Ashwini (Chu, Che, Cho, La)
    chu: 0, che: 0, cho: 0, la: 0,
    // Bharani (Lee, Lu, Le, Lo)
    lee: 1, lu: 1, le: 1, lo: 1, li: 1,
    // Krittika (A, Ee, U, Ea)
    a: 2, aa: 2, ee: 2, u: 2, ea: 2, i: 2,
    // Rohini (O, Va, Vi, Vu)
    o: 3, va: 3, vi: 3, vu: 3, vee: 3,
    // Mrigashira (Ve, Vo, Ka, Ke)
    ve: 4, vo: 4, ka: 4, ke: 4,
    // Ardra (Ku, Gha, Nga, Chha)
    ku: 5, gha: 5, chha: 5, k: 5,
    // Punarvasu (Ke, Ko, Ha, Hi)
    ko: 6, ha: 6, hi: 6, hee: 6,
    // Pushya (Hu, He, Ho, Da)
    hu: 7, he: 7, ho: 7, da: 7,
    // Ashlesha (Dee, Du, De, Do)
    dee: 8, du: 8, de: 8, do: 8, di: 8,
    // Magha (Ma, Mee, Mu, Me)
    ma: 9, mee: 9, mu: 9, me: 9, mi: 9,
    // Purva Phalguni (Mo, Ta, Tee, Tu)
    mo: 10, ta: 10, tee: 10, tu: 10, ti: 10,
    // Uttara Phalguni (Te, To, Pa, Pee)
    te: 11, to: 11, pa: 11, pee: 11, pi: 11,
    // Hasta (Pu, Sha, Na, Tha)
    pu: 12, sha: 12, na: 12, tha: 12,
    // Chitra (Pe, Po, Ra, Ree)
    pe: 13, po: 13, ra: 13, ree: 13, ri: 13,
    // Swati (Ru, Re, Ro, Taa)
    ru: 14, re: 14, ro: 14, taa: 14, r: 14,
    // Vishakha (Tee, Tu, Te, To)
    tuu: 15, tai: 15,
    // Anuradha (Na, Nee, Nu, Ne)
    ne: 16, no: 16, ya: 16, yee: 16,
    // Jyeshtha (No, Ya, Yee, Yu)
    yu: 17, ye: 17, yo: 17,
    // Mula (Ye, Yo, Bha, Bhee)
    bha: 18, bhee: 18, bhu: 18,
    // Purva Ashadha (Bhu, Dha, Pha, Dhadha)
    dha: 19, pha: 19, fa: 19,
    // Uttara Ashadha (Bhe, Bho, Ja, Jee)
    bhe: 20, bho: 20, ja: 20, jee: 20, ji: 20,
    // Shravana (Khi, Khu, Khe, Kho)
    khi: 21, khu: 21, khe: 21, kho: 21,
    // Dhanishta (Ga, Gee, Gu, Ge)
    ga: 22, gee: 22, gu: 22, ge: 22, gi: 22,
    // Shatabhisha (Go, Sa, See, Su)
    go: 23, sa: 23, see: 23, su: 23, si: 23, s: 23,
    // Purva Bhadrapada (Se, So, Da, Dee)
    se: 24, so: 24,
    // Uttara Bhadrapada (Du, Tha, Jha, Na)
    duu: 25, jha: 25, gna: 25,
    // Revati (De, Do, Cha, Chee)
    cha: 26, chee: 26, chi: 26,
};

export interface GunaScore {
    name: string;
    sanskritName: string;
    score: number;
    maxScore: number;
    description: string;
    area: string;
    status: "Good" | "Average" | "Poor";
}

export interface KundaliDosha {
    name: string;
    present: boolean;
    severity: "High" | "Medium" | "None";
    description: string;
    remedy: string;
}

export interface PersonAstroProfile {
    name: string;
    dob?: string;
    nakshatra: NakshatraInfo;
    rashi: Rashi;
    rashiIndex: number;
    rashiLord: string;
    gana: Gana;
    yoni: string;
    nadi: Nadi;
    varna: Varna;
}

export interface KundaliMatchingResult {
    groom: PersonAstroProfile;
    bride: PersonAstroProfile;
    totalScore: number;
    maxScore: number;
    percentage: number;
    matchGrade: "Uttam (Excellent)" | "Madhyam (Good)" | "Sadharan (Average)" | "Varjya (Not Recommended)";
    headline: string;
    summary: string;
    gunas: GunaScore[];
    doshas: KundaliDosha[];
    remedies: string[];
    shareText: string;
}

/**
 * Determine Nakshatra based on Name phonetics or optional Date of Birth
 */
export function getAstroProfile(name: string, dob?: string): PersonAstroProfile {
    const cleanName = name.trim().toLowerCase().replace(/[^a-z]/g, "");
    let nakshatraIndex = 0;

    if (dob && /^\d{4}-\d{2}-\d{2}$/.test(dob)) {
        // Approximate Moon Nakshatra based on date of birth
        const [year, month, day] = dob.split("-").map(Number);
        const dayOfYear = Math.floor((new Date(year, month - 1, day).getTime() - new Date(year, 0, 0).getTime()) / (1000 * 60 * 60 * 24));
        const moonProgress = ((year * 365.25 + dayOfYear) * 13.176) % 360;
        nakshatraIndex = Math.floor((moonProgress / 360) * 27) % 27;
    } else {
        // Phonetic Avakahada lookup
        const prefix3 = cleanName.slice(0, 3);
        const prefix2 = cleanName.slice(0, 2);
        const prefix1 = cleanName.slice(0, 1);

        if (prefix3 in NAME_SYLLABLE_MAP) {
            nakshatraIndex = NAME_SYLLABLE_MAP[prefix3];
        } else if (prefix2 in NAME_SYLLABLE_MAP) {
            nakshatraIndex = NAME_SYLLABLE_MAP[prefix2];
        } else if (prefix1 in NAME_SYLLABLE_MAP) {
            nakshatraIndex = NAME_SYLLABLE_MAP[prefix1];
        } else {
            // Deterministic hash fallback
            let sum = 0;
            for (let i = 0; i < cleanName.length; i++) {
                sum += cleanName.charCodeAt(i) * (i + 1);
            }
            nakshatraIndex = sum % 27;
        }
    }

    const nakshatra = NAKSHATRAS[nakshatraIndex];
    const rashiIndex = RASHI_ORDER.indexOf(nakshatra.rashi);

    return {
        name: name.trim(),
        dob,
        nakshatra,
        rashi: nakshatra.rashi,
        rashiIndex,
        rashiLord: nakshatra.rashiLord,
        gana: nakshatra.gana,
        yoni: nakshatra.yoni,
        nadi: nakshatra.nadi,
        varna: nakshatra.varna,
    };
}

/**
 * Planetary Friendships (Graha Maitri)
 */
const PLANETARY_FRIENDS: Record<string, string[]> = {
    Sun: ["Moon", "Mars", "Jupiter"],
    Moon: ["Sun", "Mercury"],
    Mars: ["Sun", "Moon", "Jupiter"],
    Mercury: ["Sun", "Venus"],
    Jupiter: ["Sun", "Moon", "Mars"],
    Venus: ["Mercury", "Saturn"],
    Saturn: ["Mercury", "Venus"],
};

const PLANETARY_ENEMIES: Record<string, string[]> = {
    Sun: ["Venus", "Saturn"],
    Moon: [],
    Mars: ["Mercury"],
    Mercury: ["Moon"],
    Jupiter: ["Mercury", "Venus"],
    Venus: ["Sun", "Moon"],
    Saturn: ["Sun", "Moon", "Mars"],
};

function getGrahaMaitriScore(lord1: string, lord2: string): number {
    if (lord1 === lord2) return 5;
    const l1Friends = PLANETARY_FRIENDS[lord1] || [];
    const l2Friends = PLANETARY_FRIENDS[lord2] || [];
    const l1Enemies = PLANETARY_ENEMIES[lord1] || [];
    const l2Enemies = PLANETARY_ENEMIES[lord2] || [];

    const isL1Friend = l1Friends.includes(lord2);
    const isL2Friend = l2Friends.includes(lord1);
    const isL1Enemy = l1Enemies.includes(lord2);
    const isL2Enemy = l2Enemies.includes(lord1);

    if (isL1Friend && isL2Friend) return 5;
    if ((isL1Friend && !isL2Enemy) || (isL2Friend && !isL1Enemy)) return 4;
    if (!isL1Enemy && !isL2Enemy) return 3;
    if ((isL1Enemy && !isL2Enemy) || (isL2Enemy && !isL1Enemy)) return 1;
    return 0.5;
}

/**
 * Main Ashtakoota 36 Guna Matcher
 */
export function calculateKundaliMatching(
    groomName: string,
    brideName: string,
    groomDob?: string,
    brideDob?: string
): KundaliMatchingResult {
    const groom = getAstroProfile(groomName, groomDob);
    const bride = getAstroProfile(brideName, brideDob);

    // 1. Varna (1 Point) - Spiritual & Ego Compatibility
    const varnaRank: Record<Varna, number> = { Brahmin: 4, Kshatriya: 3, Vaishya: 2, Shudra: 1 };
    const varnaScore = varnaRank[groom.varna] >= varnaRank[bride.varna] ? 1 : 0;

    // 2. Vasya (2 Points) - Mutual Attraction & Dominance
    let vasyaScore = 0;
    if (groom.rashi === bride.rashi) {
        vasyaScore = 2;
    } else {
        const signDistance = (bride.rashiIndex - groom.rashiIndex + 12) % 12;
        if ([4, 8, 10].includes(signDistance)) {
            vasyaScore = 1;
        } else if ([1, 2, 6, 7].includes(signDistance)) {
            vasyaScore = 0.5;
        } else {
            vasyaScore = 1.5;
        }
    }

    // 3. Tara (3 Points) - Destiny & Health Compatibility
    const countGtoB = ((bride.nakshatra.id - groom.nakshatra.id + 27) % 27) + 1;
    const countBtoG = ((groom.nakshatra.id - bride.nakshatra.id + 27) % 27) + 1;
    const taraGtoB = countGtoB % 9;
    const taraBtoG = countBtoG % 9;
    const inauspiciousTaras = [3, 5, 7]; // Vipat, Pratyak, Naidhana
    const gValid = !inauspiciousTaras.includes(taraGtoB);
    const bValid = !inauspiciousTaras.includes(taraBtoG);

    let taraScore = 0;
    if (gValid && bValid) taraScore = 3;
    else if (gValid || bValid) taraScore = 1.5;
    else taraScore = 0;

    // 4. Yoni (4 Points) - Intimacy & Sexual Compatibility
    let yoniScore = 2;
    if (groom.nakshatra.yoni === bride.nakshatra.yoni) {
        yoniScore = 4;
    } else if (
        groom.nakshatra.yoniEnemy === bride.nakshatra.yoni ||
        bride.nakshatra.yoniEnemy === groom.nakshatra.yoni
    ) {
        yoniScore = 0;
    } else {
        yoniScore = 2.5;
    }

    // 5. Graha Maitri (5 Points) - Psychological & Emotional Harmony
    const grahaScore = getGrahaMaitriScore(groom.rashiLord, bride.rashiLord);

    // 6. Gana (6 Points) - Temperament (Deva, Manushya, Rakshasa)
    let ganaScore = 0;
    if (groom.gana === bride.gana) {
        ganaScore = 6;
    } else if (
        (groom.gana === "Deva" && bride.gana === "Manushya") ||
        (groom.gana === "Manushya" && bride.gana === "Deva")
    ) {
        ganaScore = 5;
    } else if (groom.gana === "Deva" && bride.gana === "Rakshasa") {
        ganaScore = 1;
    } else if (groom.gana === "Rakshasa" && bride.gana === "Deva") {
        ganaScore = 0;
    } else {
        ganaScore = 1;
    }

    // 7. Bhakoot (7 Points) - Family Welfare & Emotional Longevity
    const rashiDiff = Math.abs(groom.rashiIndex - bride.rashiIndex);
    const isDwirdwadash = rashiDiff === 1 || rashiDiff === 11; // 2/12
    const isShadashtak = rashiDiff === 5 || rashiDiff === 7;   // 6/8
    const isNavapancham = rashiDiff === 4 || rashiDiff === 8;  // 5/9
    const hasBhakootDosha = isDwirdwadash || isShadashtak;
    const bhakootScore = hasBhakootDosha ? 0 : 7;

    // 8. Nadi (8 Points) - Genetics, Progeny & Physical Health
    const hasNadiDosha = groom.nadi === bride.nadi;
    const nadiScore = hasNadiDosha ? 0 : 8;

    const totalScore = Math.round(
        varnaScore + vasyaScore + taraScore + yoniScore + grahaScore + ganaScore + bhakootScore + nadiScore
    );
    const percentage = Math.round((totalScore / 36) * 100);

    // Grade and Summary
    let matchGrade: KundaliMatchingResult["matchGrade"] = "Varjya (Not Recommended)";
    let headline = "";
    let summary = "";

    if (totalScore >= 28) {
        matchGrade = "Uttam (Excellent)";
        headline = "Superb Celestial Alignment — Highly Auspicious Union!";
        summary = `${groom.name} and ${bride.name} share exceptional astrological harmony with a high Ashtakoota score of ${totalScore}/36. Both mental, intellectual, and physical wavelengths align naturally for lasting peace and prosperity.`;
    } else if (totalScore >= 21) {
        matchGrade = "Madhyam (Good)";
        headline = "Favorable Compatibility with Strong Foundation";
        summary = `A solid match scoring ${totalScore}/36. Strong shared planetary values provide great companionship. Minor differences can be harmonized effortlessly through open communication and mutual respect.`;
    } else if (totalScore >= 18) {
        matchGrade = "Sadharan (Average)";
        headline = "Average Match — Meets Minimum Vedic Threshold";
        summary = `At ${totalScore}/36, this union clears the traditional 18-point threshold for marriage. Astrological remedies and mature understanding will ensure a well-balanced married life.`;
    } else {
        matchGrade = "Varjya (Not Recommended)";
        headline = "Low Ashtakoota Score — Astrological Caution Advised";
        summary = `The score of ${totalScore}/36 falls below the traditional 18-point baseline. In Vedic matchmaking, remedial poojas and detailed chart consultation by an experienced astrologer are recommended.`;
    }

    const gunas: GunaScore[] = [
        {
            name: "Varna",
            sanskritName: "वर्ण",
            score: varnaScore,
            maxScore: 1,
            area: "Ego, Work Capacity & Spiritual Stature",
            description: varnaScore === 1 ? "Harmonious mental attitude and mutual respect." : "Difference in working ego; requires mutual compromise.",
            status: varnaScore === 1 ? "Good" : "Average",
        },
        {
            name: "Vasya",
            sanskritName: "वश्य",
            score: vasyaScore,
            maxScore: 2,
            area: "Mutual Attraction, Power & Devotion",
            description: vasyaScore >= 1.5 ? "Natural magnetic attraction and shared priorities." : "Mild differences in decision-making style.",
            status: vasyaScore >= 1.5 ? "Good" : vasyaScore >= 1 ? "Average" : "Poor",
        },
        {
            name: "Tara",
            sanskritName: "तारा",
            score: taraScore,
            maxScore: 3,
            area: "Destiny, Well-Being & Longevity",
            description: taraScore === 3 ? "Auspicious planetary protection for both partners." : taraScore === 1.5 ? "Moderate planetary support with occasional hurdles." : "Tara Dosha present; health precautions beneficial.",
            status: taraScore === 3 ? "Good" : taraScore === 1.5 ? "Average" : "Poor",
        },
        {
            name: "Yoni",
            sanskritName: "योनि",
            score: yoniScore,
            maxScore: 4,
            area: "Physical Compatibility & Biological Bond",
            description: yoniScore >= 3 ? "Excellent biological harmony and physical chemistry." : yoniScore >= 2 ? "Balanced physical chemistry and comfort." : "Inimical animal archetypes; emotional patience needed.",
            status: yoniScore >= 3 ? "Good" : yoniScore >= 2 ? "Average" : "Poor",
        },
        {
            name: "Graha Maitri",
            sanskritName: "ग्रह मैत्री",
            score: grahaScore,
            maxScore: 5,
            area: "Mental Outlook, Friendship & Core Values",
            description: grahaScore >= 4 ? "Lords of Moon signs are friendly. Deep intellectual bond." : grahaScore >= 3 ? "Neutral planetary connection; cordial friendship." : "Planetary lords are discordant; mutual trust is essential.",
            status: grahaScore >= 4 ? "Good" : grahaScore >= 3 ? "Average" : "Poor",
        },
        {
            name: "Gana",
            sanskritName: "गण",
            score: ganaScore,
            maxScore: 6,
            area: "Temperament & Behavioral Alignment",
            description: ganaScore >= 5 ? `Compatible temperaments (${groom.gana} + ${bride.gana}).` : `Contrasting temperaments (${groom.gana} vs ${bride.gana}); cultivate patience.`,
            status: ganaScore >= 5 ? "Good" : ganaScore >= 3 ? "Average" : "Poor",
        },
        {
            name: "Bhakoot",
            sanskritName: "भकूट",
            score: bhakootScore,
            maxScore: 7,
            area: "Emotional Closeness, Prosperity & Family Welfare",
            description: bhakootScore === 7 ? "Favorable relative Moon positions; emotional affinity." : "Bhakoot Dosha detected; special attention to emotional balance.",
            status: bhakootScore === 7 ? "Good" : "Poor",
        },
        {
            name: "Nadi",
            sanskritName: "नाड़ी",
            score: nadiScore,
            maxScore: 8,
            area: "Physiology, Genetic Compatibility & Progeny",
            description: nadiScore === 8 ? `Complementary Nadis (${groom.nadi} & ${bride.nadi}). Highly auspicious!` : `Same Nadi (${groom.nadi}). Nadi Dosha requires Vedic remedies.`,
            status: nadiScore === 8 ? "Good" : "Poor",
        },
    ];

    const doshas: KundaliDosha[] = [
        {
            name: "Nadi Dosha",
            present: hasNadiDosha,
            severity: hasNadiDosha ? "High" : "None",
            description: hasNadiDosha
                ? `Both share the same ${groom.nadi} Nadi. In Vedic astrology, identical Nadis indicate physiological similarity that can affect progeny and vital energy.`
                : `Different Nadis (${groom.nadi} vs ${bride.nadi}). No Nadi Dosha detected.`,
            remedy: hasNadiDosha
                ? "Chanting the Maha Mrityunjaya Mantra, blood donation, or performing Nadi Dosha Nivaran Puja relieves the malefic impact."
                : "None needed.",
        },
        {
            name: "Bhakoot Dosha",
            present: hasBhakootDosha,
            severity: hasBhakootDosha ? "Medium" : "None",
            description: hasBhakootDosha
                ? `The Moon signs form an inauspicious relative angle (2/12 or 6/8 distance), suggesting periodic mood swings or financial strain.`
                : `Favorable Moon sign relationship (${groom.rashi} & ${bride.rashi}). No Bhakoot Dosha.`,
            remedy: hasBhakootDosha
                ? "Fostering transparency in finances and worshiping Lord Shiva or chanting Vishnu Sahasranama balances this influence."
                : "None needed.",
        },
    ];

    const remedies: string[] = [];
    if (hasNadiDosha) {
        remedies.push("Perform Nadi Dosha Nivaran Sankalp or donate sesame seeds and gold/bronze items on auspicious tithis.");
        remedies.push("Daily recitation of the Maha Mrityunjaya Mantra for long life and marital health.");
    }
    if (hasBhakootDosha) {
        remedies.push("Joint worship of Lord Shiva and Goddess Parvati on Mondays to strengthen emotional harmony.");
    }
    if (totalScore < 18) {
        remedies.push("Consult an experienced astrologer to inspect Lagna charts, D9 Navamsa, and Jupiter's protective aspect.");
    }

    const shareText = `💍 ${groom.name} & ${bride.name} scored ${totalScore}/36 (${matchGrade}) in Kundali Matching! Check your marriage compatibility on https://www.flamecalculator.in/kundali-matching`;

    return {
        groom,
        bride,
        totalScore,
        maxScore: 36,
        percentage,
        matchGrade,
        headline,
        summary,
        gunas,
        doshas,
        remedies,
        shareText,
    };
}
