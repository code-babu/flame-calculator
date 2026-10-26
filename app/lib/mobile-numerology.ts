export interface PhoneDigitAnalysis {
    digits: number[];
    rawInput: string;
    sum: number;
    reductionSteps: string[];
    rootNumber: number;
    rulingPlanet: string;
    vedicPlanetName: string;
    businessRating: "Outstanding" | "Very Good" | "Good" | "Moderate" | "Caution";
    personalRating: "Harmonious" | "Balanced" | "Challenging";
    title: string;
    summary: string;
    idealFor: string[];
    cautionPoints: string[];
    digitFrequencies: Record<number, number>;
    missingDigits: number[];
    repeatingPatterns: string[];
}

const PLANET_PROFILES: Record<number, {
    planet: string;
    vedic: string;
    title: string;
    summary: string;
    businessRating: "Outstanding" | "Very Good" | "Good" | "Moderate" | "Caution";
    personalRating: "Harmonious" | "Balanced" | "Challenging";
    idealFor: string[];
    cautionPoints: string[];
}> = {
    1: {
        planet: "Sun",
        vedic: "Surya",
        title: "The Executive & Authority Conductor",
        summary: "Numbers totaling 1 radiate authority, strong leadership, and executive initiative. Highly favorable for business founders, politicians, and senior directors.",
        businessRating: "Very Good",
        personalRating: "Harmonious",
        idealFor: ["Founders & CEOs", "Government Officials", "Corporate Directors", "Independent Consultants"],
        cautionPoints: ["Can attract aggressive callers if ego is not balanced."],
    },
    2: {
        planet: "Moon",
        vedic: "Chandra",
        title: "The Diplomatic & Empathic Line",
        summary: "Governed by the Moon, a total of 2 fosters gentle rapport, customer care, and artistic dialogue. Superb for counselors, psychologists, and creatives.",
        businessRating: "Good",
        personalRating: "Harmonious",
        idealFor: ["Psychologists & Counselors", "Customer Relationship Managers", "Artists & Writers", "Hospitality Staff"],
        cautionPoints: ["May induce hesitation in high-stakes cutthroat price negotiations."],
    },
    3: {
        planet: "Jupiter",
        vedic: "Brihaspati (Guru)",
        title: "The Knowledge & Wisdom Portal",
        summary: "Ruled by Guru, total 3 brings intellectual credibility, mentoring grace, and expansive optimism. Ideal for education, law, finance, and publishing.",
        businessRating: "Very Good",
        personalRating: "Harmonious",
        idealFor: ["Professors & Mentors", "Legal Advisors & Judges", "Spiritual Guides", "Financial Planners"],
        cautionPoints: ["Tendency to over-explain or give free advisory without closing deals."],
    },
    4: {
        planet: "Rahu",
        vedic: "Rahu",
        title: "The Tech & Disruptor Channel",
        summary: "Influenced by Rahu, total 4 attracts unconventional breakthroughs, digital innovation, and sudden opportunities, but requires structured boundary discipline.",
        businessRating: "Moderate",
        personalRating: "Challenging",
        idealFor: ["Software Developers", "Digital Growth Hackers", "Import-Export Speculators", "Cybersecurity Specialists"],
        cautionPoints: ["Prone to sudden communication glitches or unexpected misunderstandings."],
    },
    5: {
        planet: "Mercury",
        vedic: "Budha",
        title: "The Commercial & Trade Magnet (#1 for Business)",
        summary: "Ruled by Mercury, the planet of trade and fast speech, total 5 is universally hailed as the best number for business hotlines, rapid sales, and networking.",
        businessRating: "Outstanding",
        personalRating: "Harmonious",
        idealFor: ["Sales Representatives & Closers", "E-commerce Hotlines", "Stock Brokers & Traders", "Marketing & PR Agencies"],
        cautionPoints: ["High volume of incoming calls; can cause restless phone habits."],
    },
    6: {
        planet: "Venus",
        vedic: "Shukra",
        title: "The Luxury & Relationship Attractor (#1 for Luxury)",
        summary: "Governed by Venus, total 6 generates immense customer warmth, luxury appeal, and lasting goodwill. Supreme for fashion, entertainment, and beauty brands.",
        businessRating: "Outstanding",
        personalRating: "Harmonious",
        idealFor: ["Luxury Lifestyle Brands", "Wedding & Event Planners", "Fashion & Jewelry Designers", "Real Estate & Hospitality"],
        cautionPoints: ["Can attract high-maintenance clients expecting excessive personal pampering."],
    },
    7: {
        planet: "Ketu",
        vedic: "Ketu",
        title: "The Mystical & Analytical Sanctuary",
        summary: "Under Ketu's introspective vibration, total 7 encourages private research, deep contemplation, and scientific mastery, but is less suited for aggressive retail selling.",
        businessRating: "Moderate",
        personalRating: "Harmonious",
        idealFor: ["Research Scientists", "Astrologers & Mystics", "Data Analysts & Investigators", "Private Investigators"],
        cautionPoints: ["Clients may perceive you as elusive or slow to answer calls."],
    },
    8: {
        planet: "Saturn",
        vedic: "Shani",
        title: "The Heavy Karma & Endurance Conduit",
        summary: "Ruled by Lord Shani, total 8 demands relentless hard work, legal compliance, and patience. Rewards discipline in industrial, legal, and mining domains.",
        businessRating: "Caution",
        personalRating: "Challenging",
        idealFor: ["Heavy Industry & Machinery", "Real Estate Lawyers", "Mining & Construction", "Labor Union Representatives"],
        cautionPoints: ["Can cause delays in payments, recurring disputes, or burdensome workloads."],
    },
    9: {
        planet: "Mars",
        vedic: "Mangal",
        title: "The Dynamic & Protective Force",
        summary: "Governed by fiery Mars, total 9 brings energetic determination, rapid action, and protective power. Excellent for defense, sports, and surgical emergency fields.",
        businessRating: "Good",
        personalRating: "Balanced",
        idealFor: ["Defense & Police Personnel", "Surgeons & Healthcare Workers", "Sports Coaches & Athletes", "Contractors"],
        cautionPoints: ["Can spark hot-headed verbal conflicts if patience is lost."],
    },
};

/**
 * Clean phone string and extract numeric digits
 */
export function extractDigits(input: string): number[] {
    return input
        .replace(/\D/g, "")
        .split("")
        .map(Number);
}

/**
 * Reduce a sum to single digit (1-9)
 */
export function reduceNumber(num: number): { singleDigit: number; steps: string[] } {
    let curr = Math.abs(num);
    const steps: string[] = [];

    while (curr > 9) {
        const digits = curr.toString().split("").map(Number);
        const next = digits.reduce((a, b) => a + b, 0);
        steps.push(`${digits.join(" + ")} = ${next}`);
        curr = next;
    }

    return { singleDigit: curr || 1, steps };
}

/**
 * Main Mobile Numerology Calculator
 */
export function analyzeMobileNumber(phoneInput: string): PhoneDigitAnalysis | null {
    const digits = extractDigits(phoneInput);
    if (digits.length === 0) return null;

    const sum = digits.reduce((a, b) => a + b, 0);
    const reduction = reduceNumber(sum);
    const rootNumber = reduction.singleDigit;
    const profile = PLANET_PROFILES[rootNumber] || PLANET_PROFILES[5];

    // Calculate digit frequencies
    const freq: Record<number, number> = {};
    for (let i = 0; i <= 9; i++) freq[i] = 0;
    for (const d of digits) freq[d] = (freq[d] || 0) + 1;

    // Missing digits between 1 and 9
    const missing: number[] = [];
    for (let i = 1; i <= 9; i++) {
        if (!freq[i] || freq[i] === 0) missing.push(i);
    }

    // Identify repeating patterns
    const patterns: string[] = [];
    for (let i = 0; i <= 9; i++) {
        if (freq[i] >= 3) {
            patterns.push(`Triple ${i}s (Appears ${freq[i]} times - Strong amplification of ${i})`);
        }
    }

    // Check for 4 & 8 clusters
    if ((freq[4] || 0) + (freq[8] || 0) >= 4) {
        patterns.push("Dense 4 & 8 Combination (Rahu-Saturn cluster: watch for bureaucratic delays)");
    }

    // Check for high 5s or 6s
    if ((freq[5] || 0) + (freq[6] || 0) >= 3) {
        patterns.push("Mercury-Venus Wealth Cluster (3+ occurrences of 5/6: high sales resonance)");
    }

    const steps = [
        `Digits: ${digits.join(" + ")} = ${sum}`,
        ...reduction.steps,
    ];

    return {
        digits,
        rawInput: phoneInput,
        sum,
        reductionSteps: steps,
        rootNumber,
        rulingPlanet: profile.planet,
        vedicPlanetName: profile.vedic,
        businessRating: profile.businessRating,
        personalRating: profile.personalRating,
        title: profile.title,
        summary: profile.summary,
        idealFor: profile.idealFor,
        cautionPoints: profile.cautionPoints,
        digitFrequencies: freq,
        missingDigits: missing,
        repeatingPatterns: patterns,
    };
}
