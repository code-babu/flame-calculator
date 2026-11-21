// app/lib/twin-flame.ts
// Algorithmic Twin Flame calculation combining Life Path Numerology, Western Zodiac Synastry, and Lunar Moon Phase Resonance.

export interface MoonPhaseInfo {
    phaseName: string;
    emoji: string;
    percentage: number; // 0 to 100 illumination
    description: string;
}

export interface ZodiacInfo {
    sign: string;
    element: "Fire" | "Earth" | "Air" | "Water";
    symbol: string;
    rulingPlanet: string;
}

export interface TwinFlameResult {
    person1: {
        name: string;
        dob: string;
        lifePath: number;
        zodiac: ZodiacInfo;
        moonPhase: MoonPhaseInfo;
    };
    person2: {
        name: string;
        dob: string;
        lifePath: number;
        zodiac: ZodiacInfo;
        moonPhase: MoonPhaseInfo;
    };
    overallScore: number;
    verdictType: "Twin Flame (Mirror Soul)" | "Karmic Soulmate" | "Kindred Soulmate";
    verdictTitle: string;
    verdictDescription: string;
    spiritualAdvice: string;
    moonPhaseResonance: {
        score: number;
        isComplementary: boolean;
        title: string;
        description: string;
    };
    elementalSynastry: {
        score: number;
        title: string;
        description: string;
    };
    lifePathHarmony: {
        score: number;
        title: string;
        description: string;
    };
    shareText: string;
}

// ─── Numerology: Life Path Calculation ───
export function calculateLifePath(dobString: string): number {
    const digits = dobString.replace(/\D/g, "");
    if (!digits) return 1;

    let sum = digits.split("").reduce((acc, d) => acc + parseInt(d, 10), 0);

    // Reduce until single digit or master numbers 11, 22, 33
    while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
        sum = sum
            .toString()
            .split("")
            .reduce((acc, d) => acc + parseInt(d, 10), 0);
    }
    return sum;
}

// ─── Western Zodiac Determination ───
export function getZodiacSign(dobString: string): ZodiacInfo {
    const date = new Date(dobString);
    if (isNaN(date.getTime())) {
        return { sign: "Aries", element: "Fire", symbol: "♈", rulingPlanet: "Mars" };
    }

    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
        return { sign: "Aries", element: "Fire", symbol: "♈", rulingPlanet: "Mars" };
    } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
        return { sign: "Taurus", element: "Earth", symbol: "♉", rulingPlanet: "Venus" };
    } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
        return { sign: "Gemini", element: "Air", symbol: "♊", rulingPlanet: "Mercury" };
    } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
        return { sign: "Cancer", element: "Water", symbol: "♋", rulingPlanet: "Moon" };
    } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
        return { sign: "Leo", element: "Fire", symbol: "♌", rulingPlanet: "Sun" };
    } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
        return { sign: "Virgo", element: "Earth", symbol: "♍", rulingPlanet: "Mercury" };
    } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
        return { sign: "Libra", element: "Air", symbol: "♎", rulingPlanet: "Venus" };
    } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
        return { sign: "Scorpio", element: "Water", symbol: "♏", rulingPlanet: "Pluto & Mars" };
    } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
        return { sign: "Sagittarius", element: "Fire", symbol: "♐", rulingPlanet: "Jupiter" };
    } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
        return { sign: "Capricorn", element: "Earth", symbol: "♑", rulingPlanet: "Saturn" };
    } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
        return { sign: "Aquarius", element: "Air", symbol: "♒", rulingPlanet: "Uranus" };
    } else {
        return { sign: "Pisces", element: "Water", symbol: "♓", rulingPlanet: "Neptune" };
    }
}

// ─── Moon Phase Calculation ───
export function getMoonPhase(dobString: string): MoonPhaseInfo {
    const date = new Date(dobString);
    if (isNaN(date.getTime())) {
        return {
            phaseName: "Full Moon",
            emoji: "🌕",
            percentage: 100,
            description: "High emotional clarity, illumination, and spiritual intensity.",
        };
    }

    // Reference New Moon: Jan 6, 2000 18:14 UTC
    const refDate = new Date(Date.UTC(2000, 0, 6, 18, 14, 0));
    const synodicMonth = 29.53058867;
    const diffDays = (date.getTime() - refDate.getTime()) / (1000 * 60 * 60 * 24);

    let phaseProgress = (diffDays % synodicMonth) / synodicMonth;
    if (phaseProgress < 0) phaseProgress += 1;

    // Illumination fraction (0 at New Moon, 1 at Full Moon)
    const illumination = Math.round((1 - Math.cos(phaseProgress * 2 * Math.PI)) / 2 * 100);

    if (phaseProgress < 0.03 || phaseProgress >= 0.97) {
        return {
            phaseName: "New Moon",
            emoji: "🌑",
            percentage: illumination,
            description: "New beginnings, soul rebirth, deep subconscious mystery, and spiritual seed planting.",
        };
    } else if (phaseProgress < 0.22) {
        return {
            phaseName: "Waxing Crescent",
            emoji: "🌒",
            percentage: illumination,
            description: "Emerging intentions, youthful optimism, creative curiosity, and magnetic attraction.",
        };
    } else if (phaseProgress < 0.28) {
        return {
            phaseName: "First Quarter",
            emoji: "🌓",
            percentage: illumination,
            description: "Action, breakthrough strength, overcoming soul friction, and bold willpower.",
        };
    } else if (phaseProgress < 0.47) {
        return {
            phaseName: "Waxing Gibbous",
            emoji: "🌔",
            percentage: illumination,
            description: "Spiritual refinement, devotion, deep nurturing, and approaching cosmic culmination.",
        };
    } else if (phaseProgress < 0.53) {
        return {
            phaseName: "Full Moon",
            emoji: "🌕",
            percentage: illumination,
            description: "Cosmic illumination, emotional peak intensity, mirror awakening, and telepathic magnetism.",
        };
    } else if (phaseProgress < 0.72) {
        return {
            phaseName: "Waning Gibbous",
            emoji: "🌖",
            percentage: illumination,
            description: "Gratitude, spiritual wisdom, teaching, deep reflective awareness, and soul sharing.",
        };
    } else if (phaseProgress < 0.78) {
        return {
            phaseName: "Last Quarter",
            emoji: "🌗",
            percentage: illumination,
            description: "Release, letting go of past karmic baggage, forgiveness, and sovereign spiritual peace.",
        };
    } else {
        return {
            phaseName: "Waning Crescent",
            emoji: "🌘",
            percentage: illumination,
            description: "Mystic surrender, psychic dreams, profound karmic closure, and inner contemplation.",
        };
    }
}

// ─── Master Calculation Engine ───
export function calculateTwinFlame(
    name1: string,
    dob1: string,
    name2: string,
    dob2: string
): TwinFlameResult {
    const clean1 = name1.trim();
    const clean2 = name2.trim();

    const lp1 = calculateLifePath(dob1);
    const lp2 = calculateLifePath(dob2);

    const zodiac1 = getZodiacSign(dob1);
    const zodiac2 = getZodiacSign(dob2);

    const moon1 = getMoonPhase(dob1);
    const moon2 = getMoonPhase(dob2);

    // 1. Numerology Life Path Harmony
    let lifePathScore = 75;
    let lifePathTitle = "Harmonious Frequency";
    let lifePathDesc = `Life Path ${lp1} and Life Path ${lp2} form a balanced vibrational rhythm.`;

    if (lp1 === lp2) {
        lifePathScore = 95;
        lifePathTitle = "Identical Soul Path (Mirror Numerology)";
        lifePathDesc = `Both share Life Path ${lp1}. You view the universe through the exact same spiritual frequency, creating uncanny synchronicities.`;
    } else if (
        (lp1 === 1 && (lp2 === 3 || lp2 === 5)) ||
        (lp1 === 2 && (lp2 === 4 || lp2 === 6 || lp2 === 8)) ||
        (lp1 === 3 && (lp2 === 1 || lp2 === 5 || lp2 === 9)) ||
        (lp1 === 7 && (lp2 === 9 || lp2 === 11)) ||
        lp1 === 11 ||
        lp2 === 11 ||
        lp1 === 22 ||
        lp2 === 22
    ) {
        lifePathScore = 92;
        lifePathTitle = "Cosmic Complementary Energy";
        lifePathDesc = `Life Path ${lp1} and ${lp2} naturally trigger profound inner expansion and spiritual awakening in each other.`;
    } else if (Math.abs(lp1 - lp2) === 1) {
        lifePathScore = 84;
        lifePathTitle = "Dynamic Catalytic Growth";
        lifePathDesc = `Adjacent Life Paths provide the perfect tension required for intense self-discovery and karmic maturity.`;
    }

    // 2. Elemental Synastry
    const e1 = zodiac1.element;
    const e2 = zodiac2.element;
    let elementScore = 75;
    let elementTitle = `${e1} + ${e2} Alignment`;
    let elementDesc = `${zodiac1.sign} and ${zodiac2.sign} blend distinct spiritual energies.`;

    if (e1 === e2) {
        elementScore = 94;
        elementTitle = `Twin Elemental Resonance (${e1} + ${e2})`;
        elementDesc = `Both belong to the ${e1} realm. You understand each other's emotional instincts, creative drives, and silent cues without speaking.`;
    } else if ((e1 === "Fire" && e2 === "Air") || (e1 === "Air" && e2 === "Fire")) {
        elementScore = 96;
        elementTitle = "Fire & Air: Divine Inspiration & Passion";
        elementDesc = "Air feeds Fire's creative flame, while Fire gives Air vivid passion. This is one of the classic alchemical signatures of true Twin Flames.";
    } else if ((e1 === "Earth" && e2 === "Water") || (e1 === "Water" && e2 === "Earth")) {
        elementScore = 93;
        elementTitle = "Earth & Water: Fertile Soul Grounding";
        elementDesc = "Water softens Earth while Earth protects Water's boundless emotional depths. This produces unconditional healing and emotional safety.";
    } else if ((e1 === "Fire" && e2 === "Water") || (e1 === "Water" && e2 === "Fire")) {
        elementScore = 85;
        elementTitle = "Steam & Alchemy: Transformative Passion";
        elementDesc = "Fire and Water create intense, transformative heat. This combination evokes intense karmic passion and deep subconscious purification.";
    } else {
        elementScore = 80;
        elementTitle = "Pragmatic Polish: Earth & Air Contrast";
        elementDesc = "A grounded mind meets an airy visionary. While approaches differ, you act as essential balance anchors for one another.";
    }

    // 3. Moon Phase TikTok Soulmate Resonance
    // Check if total illumination is ~100% (Complementary match e.g. Crescent + Gibbous)
    const combinedIllumination = moon1.percentage + moon2.percentage;
    const isComplementary =
        Math.abs(combinedIllumination - 100) <= 25 ||
        moon1.phaseName === moon2.phaseName ||
        (moon1.phaseName.includes("Waxing") && moon2.phaseName.includes("Waning")) ||
        (moon1.phaseName.includes("Waning") && moon2.phaseName.includes("Waxing"));

    let moonScore = 78;
    let moonTitle = "Harmonious Lunar Cycle";
    let moonDesc = `${moon1.emoji} ${moon1.phaseName} and ${moon2.emoji} ${moon2.phaseName} create a gentle rhythmic exchange of emotional waves.`;

    if (isComplementary) {
        moonScore = 96;
        moonTitle = "Perfect Celestial Moon Match 🌕 (Two Halves of One Soul)";
        moonDesc = `Your birth moons (${moon1.emoji} and ${moon2.emoji}) complement each other in the lunar cycle. Like the viral TikTok soulmate test, your lunar phases visually merge into a unified celestial sphere!`;
    } else if (moon1.phaseName === moon2.phaseName) {
        moonScore = 92;
        moonTitle = `Shared Lunar Phase (${moon1.phaseName})`;
        moonDesc = `Both born under the ${moon1.emoji} ${moon1.phaseName}. You experience emotional seasons, intuitive hunches, and psychic breakthroughs at the exact same time.`;
    }

    // Deterministic Name Vibration Bonus
    const combinedNames = (clean1 + clean2).toLowerCase();
    let nameHash = 0;
    for (let i = 0; i < combinedNames.length; i++) {
        nameHash = (nameHash * 31 + combinedNames.charCodeAt(i)) % 1007;
    }
    const nameBonus = (nameHash % 7) - 3; // -3 to +3

    // Overall Score Weighted Formula
    const rawScore =
        Math.round(
            moonScore * 0.35 +
            elementScore * 0.35 +
            lifePathScore * 0.30
        ) + nameBonus;

    const overallScore = Math.min(99, Math.max(52, rawScore));

    // Verdict Classification
    let verdictType: "Twin Flame (Mirror Soul)" | "Karmic Soulmate" | "Kindred Soulmate";
    let verdictTitle: string;
    let verdictDescription: string;
    let spiritualAdvice: string;

    if (overallScore >= 88) {
        verdictType = "Twin Flame (Mirror Soul)";
        verdictTitle = "Divine Twin Flame Mirror Soul ✨";
        verdictDescription =
            "Your synastry indicates a rare Twin Flame connection. You reflect each other's deepest spiritual light and unresolved wounds with uncanny accuracy. Being in each other's presence accelerates soul awakening and dissolves ego barriers.";
        spiritualAdvice =
            "Twin Flame connections frequently experience runner/chaser phases because the mirror is so intense. Focus on unconditional self-love rather than seeking validation from each other; outer union naturally follows inner peace.";
    } else if (overallScore >= 72) {
        verdictType = "Karmic Soulmate";
        verdictTitle = "Passionate Karmic Soulmate 🔥";
        verdictDescription =
            "Your birth charts and lunar resonance indicate a profound Karmic connection. You were drawn together to fulfill an essential soul contract, resolve past karmic lessons, and experience intense personal transformation.";
        spiritualAdvice =
            "Karmic bonds carry high passion and lessons in patience. Learn the lessons this relationship brings without clinging to old behavioral patterns or power struggles.";
    } else {
        verdictType = "Kindred Soulmate";
        verdictTitle = "Kindred Soul Companion 🌿";
        verdictDescription =
            "Your charts reveal a harmonious, peaceful Kindred Soul alignment. Unlike the stormy friction of twin flames, this bond offers comforting stability, easy companionship, mutual respect, and gentle emotional safety.";
        spiritualAdvice =
            "Cherish the effortless peace you share. Not every soul bond needs intense drama to be deeply fulfilling; your connection is a sanctuary from the world.";
    }

    const shareText = `✨ Twin Flame & Moon Phase Match Result for ${clean1} & ${clean2}:\n\n` +
        `🔮 Verdict: ${verdictTitle}\n` +
        `💖 Cosmic Harmony Score: ${overallScore}%\n` +
        `🌙 Moon Phases: ${moon1.emoji} ${moon1.phaseName} + ${moon2.emoji} ${moon2.phaseName} (${isComplementary ? "Perfect TikTok Match!" : "Harmonious"})\n` +
        `⚡ Elements: ${zodiac1.symbol} ${zodiac1.sign} (${zodiac1.element}) & ${zodiac2.symbol} ${zodiac2.sign} (${zodiac2.element})\n` +
        `🔢 Life Paths: LP ${lp1} & LP ${lp2}\n\n` +
        `Test your Twin Flame & Moon Phase at: https://www.flamecalculator.in/twin-flame-calculator`;

    return {
        person1: {
            name: clean1,
            dob: dob1,
            lifePath: lp1,
            zodiac: zodiac1,
            moonPhase: moon1,
        },
        person2: {
            name: clean2,
            dob: dob2,
            lifePath: lp2,
            zodiac: zodiac2,
            moonPhase: moon2,
        },
        overallScore,
        verdictType,
        verdictTitle,
        verdictDescription,
        spiritualAdvice,
        moonPhaseResonance: {
            score: moonScore,
            isComplementary,
            title: moonTitle,
            description: moonDesc,
        },
        elementalSynastry: {
            score: elementScore,
            title: elementTitle,
            description: elementDesc,
        },
        lifePathHarmony: {
            score: lifePathScore,
            title: lifePathTitle,
            description: lifePathDesc,
        },
        shareText,
    };
}
