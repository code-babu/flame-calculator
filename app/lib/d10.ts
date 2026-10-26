import { ZODIAC_SIGNS, type ZodiacSign } from "./navamsa";

export interface D10Result {
    d1Sign: ZodiacSign;
    degree: number;
    partIndex: number; // 0 to 9
    d10Sign: ZodiacSign;
    element: string;
    rulingPlanet: string;
    careerTheme: string;
    keyProfessions: string[];
    leadershipStyle: string;
    wealthPotential: string;
}

const SIGN_ELEMENTS: Record<ZodiacSign, string> = {
    Aries: "Fire",
    Taurus: "Earth",
    Gemini: "Air",
    Cancer: "Water",
    Leo: "Fire",
    Virgo: "Earth",
    Libra: "Air",
    Scorpio: "Water",
    Sagittarius: "Fire",
    Capricorn: "Earth",
    Aquarius: "Air",
    Pisces: "Water",
};

const SIGN_LORDS: Record<ZodiacSign, string> = {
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

const D10_PROFILES: Record<
    ZodiacSign,
    {
        careerTheme: string;
        keyProfessions: string[];
        leadershipStyle: string;
        wealthPotential: string;
    }
> = {
    Aries: {
        careerTheme: "Pioneering initiative, executive command, athletic dynamism, high-velocity leadership.",
        keyProfessions: ["Entrepreneurship", "Defense & Military", "Surgery & Critical Care", "Competitive Sports", "Tech Startups"],
        leadershipStyle: "Decisive, fearless risk-taker who commands from the frontlines.",
        wealthPotential: "Rapid gains through self-driven startups and pioneering ventures.",
    },
    Taurus: {
        careerTheme: "Enduring stability, financial stewardship, luxury creation, asset preservation.",
        keyProfessions: ["Banking & Private Wealth", "Real Estate", "Luxury Goods & Hospitality", "Culinary Arts", "Architecture"],
        leadershipStyle: "Pragmatic, steady, values-driven guardian of corporate assets.",
        wealthPotential: "Long-term compounding wealth through tangible assets and commodities.",
    },
    Gemini: {
        careerTheme: "Versatile communication, market intelligence, multi-channel media, networking.",
        keyProfessions: ["Journalism & Media", "Digital Marketing", "Software Development", "Public Relations", "Trading"],
        leadershipStyle: "Agile, intellectually curious, thrives in fast-paced collaborative ecosystems.",
        wealthPotential: "Diversified revenue streams from intellectual property, publishing, and digital commerce.",
    },
    Cancer: {
        careerTheme: "Institutional nurturing, public hospitality, human resource leadership, welfare.",
        keyProfessions: ["Healthcare Administration", "Hospitality Management", "Education & Childcare", "Psychology", "Real Estate"],
        leadershipStyle: "Empathetic, intuitive, builds deeply loyal and protective team cultures.",
        wealthPotential: "Steady fortunes earned by serving broad public consumer needs.",
    },
    Leo: {
        careerTheme: "Sovereign authority, public spotlight, governmental influence, creative visionary.",
        keyProfessions: ["Government & Civil Service", "C-Suite Corporate Leadership", "Film & Performing Arts", "Politics", "Brand Ownership"],
        leadershipStyle: "Charismatic, visionary, inspires pride and high standard of performance.",
        wealthPotential: "High-status financial abundance tied directly to executive titles and prestige.",
    },
    Virgo: {
        careerTheme: "Analytical excellence, algorithmic optimization, quality audits, medical healing.",
        keyProfessions: ["Data Science & Analytics", "Accounting & Taxation", "Healthcare & Pharma", "Engineering Quality Assurance", "Management Consulting"],
        leadershipStyle: "Process-oriented, meticulous, eliminates corporate inefficiencies with surgical precision.",
        wealthPotential: "Consistent wealth through specialized expertise and precision consulting.",
    },
    Libra: {
        careerTheme: "High-stakes diplomacy, corporate negotiation, public relations, commercial law, aesthetics.",
        keyProfessions: ["Corporate Law & Arbitration", "Fashion & Interior Design", "International Relations", "Luxury Retail", "Strategic Partnerships"],
        leadershipStyle: "Harmonizing, consensus-builder, masters the art of win-win transactions.",
        wealthPotential: "Substantial earnings through lucrative commercial partnerships and elite clientele.",
    },
    Scorpio: {
        careerTheme: "Transformative research, investigative acumen, risk arbitrage, crisis management.",
        keyProfessions: ["Cybersecurity & Forensics", "Venture Capital & Turnarounds", "R&D Sciences", "Intelligence Agencies", "Psychiatry"],
        leadershipStyle: "Strategic, penetrating, thrives under pressure and navigates crises calmly.",
        wealthPotential: "Massive wealth unlocked through hidden market discoveries and high-risk turnarounds.",
    },
    Sagittarius: {
        careerTheme: "Global vision, higher education, philosophical counsel, international trade, judicial wisdom.",
        keyProfessions: ["Higher Academia & University Leadership", "International Law", "Publishing & Broadcasting", "Cross-Border Trade", "Spiritual Guidance"],
        leadershipStyle: "Inspirational, ethical mentor who expands the collective horizon.",
        wealthPotential: "Global wealth earned through international ventures and intellectual contributions.",
    },
    Capricorn: {
        careerTheme: "Institutional empire-building, government administration, industrial mastery, discipline.",
        keyProfessions: ["Infrastructure & Construction", "Public Administration", "Manufacturing", "Mining & Energy", "Corporate Board Governance"],
        leadershipStyle: "Methodical, patient, commands unshakeable authority over large organizations.",
        wealthPotential: "Monumental wealth built steadily over decades with unmatched structural durability.",
    },
    Aquarius: {
        careerTheme: "Disruptive technological innovation, humanitarian networks, social reform, future systems.",
        keyProfessions: ["Artificial Intelligence & Web3", "Social Impact Enterprises", "Scientific Research", "Aviation & Aerospace", "Community Platforms"],
        leadershipStyle: "Egalitarian, futuristic, champions decentralization and collective empowerment.",
        wealthPotential: "Breakthrough wealth created by solving systemic societal and technological bottlenecks.",
    },
    Pisces: {
        careerTheme: "Creative imagination, philanthropic vision, maritime ventures, spiritual healing, entertainment.",
        keyProfessions: ["Cinema & Visual Arts", "Global Non-Profits & NGOs", "Maritime & Shipping", "Holistic Wellness", "Pharmaceutical Research"],
        leadershipStyle: "Visionary, deeply compassionate, channels inspiration that touches global audiences.",
        wealthPotential: "Unpredictable yet vast wealth flowing from creative royalties and global initiatives.",
    },
};

/**
 * Calculates D10 Dashamsha Sign based on classical Parashara rules:
 * - Each 30° sign is divided into 10 equal parts of 3°00'.
 * - Odd Signs (Aries 1, Gemini 3, Leo 5, Libra 7, Sagittarius 9, Aquarius 11):
 *   Count starts from the sign itself.
 * - Even Signs (Taurus 2, Cancer 4, Virgo 6, Scorpio 8, Capricorn 10, Pisces 12):
 *   Count starts from the 9th sign from itself.
 */
export function calculateD10Sign(d1Sign: ZodiacSign, degree: number): D10Result {
    const signIndex = ZODIAC_SIGNS.indexOf(d1Sign) + 1; // 1 to 12
    const clampedDeg = Math.max(0, Math.min(29.999, degree));
    const partIndex = Math.floor(clampedDeg / 3.0); // 0 to 9

    const isOdd = signIndex % 2 !== 0;
    let startSignIndex: number;

    if (isOdd) {
        // Odd signs start from the sign itself
        startSignIndex = signIndex;
    } else {
        // Even signs start from the 9th sign from itself
        startSignIndex = ((signIndex - 1 + 8) % 12) + 1;
    }

    const d10SignIndex = ((startSignIndex - 1 + partIndex) % 12) + 1;
    const d10Sign = ZODIAC_SIGNS[d10SignIndex - 1];

    const profile = D10_PROFILES[d10Sign];

    return {
        d1Sign,
        degree: clampedDeg,
        partIndex,
        d10Sign,
        element: SIGN_ELEMENTS[d10Sign],
        rulingPlanet: SIGN_LORDS[d10Sign],
        careerTheme: profile.careerTheme,
        keyProfessions: profile.keyProfessions,
        leadershipStyle: profile.leadershipStyle,
        wealthPotential: profile.wealthPotential,
    };
}
