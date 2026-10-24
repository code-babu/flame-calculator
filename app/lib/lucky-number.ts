export interface NumerologyProfile {
    number: number;
    title: string;
    rulingPlanet: string;
    vedicPlanetName: string;
    element: string;
    traits: string[];
    summary: string;
    luckyColors: string[];
    luckyDays: string[];
    luckyGems: string;
    compatibleNumbers: number[];
    neutralNumbers: number[];
    challengingNumbers: number[];
    famousPersonalities: string[];
    affirmation: string;
}

export const NUMEROLOGY_PROFILES: Record<number, NumerologyProfile> = {
    1: {
        number: 1,
        title: "The Sovereign Leader",
        rulingPlanet: "Sun",
        vedicPlanetName: "Surya",
        element: "Fire",
        traits: ["Visionary", "Independent", "Ambitious", "Decisive", "Pioneering"],
        summary: "Ruled by the radiant Sun, individuals with Mulank 1 possess natural leadership, sharp executive focus, and high creative vitality. They thrive when spearheading projects rather than following orders.",
        luckyColors: ["Gold", "Sun Yellow", "Deep Orange", "Copper"],
        luckyDays: ["Sunday", "Monday"],
        luckyGems: "Ruby (Manikya)",
        compatibleNumbers: [1, 2, 3, 5, 9],
        neutralNumbers: [4, 7],
        challengingNumbers: [6, 8],
        famousPersonalities: ["Dhirubhai Ambani", "Bill Gates", "Martin Luther King Jr.", "Indira Gandhi"],
        affirmation: "I lead with integrity, clarity, and boundless inspiration.",
    },
    2: {
        number: 2,
        title: "The Intuitive Peacemaker",
        rulingPlanet: "Moon",
        vedicPlanetName: "Chandra",
        element: "Water",
        traits: ["Diplomatic", "Empathetic", "Imaginative", "Harmonious", "Perceptive"],
        summary: "Governed by the gentle Moon, Mulank 2 individuals are intuitive, emotionally receptive, and gifted in cooperation and artistic creativity. They create harmony wherever discord arises.",
        luckyColors: ["Pearl White", "Silver", "Soft Cream", "Pale Sea Green"],
        luckyDays: ["Monday", "Sunday", "Friday"],
        luckyGems: "Natural Pearl (Moti)",
        compatibleNumbers: [1, 2, 5, 7],
        neutralNumbers: [3, 6],
        challengingNumbers: [4, 8, 9],
        famousPersonalities: ["Mahatma Gandhi", "Amitabh Bachchan", "Shah Rukh Khan", "Barack Obama"],
        affirmation: "My intuition guides my relationships with love and equilibrium.",
    },
    3: {
        number: 3,
        title: "The Wise Counselor & Creator",
        rulingPlanet: "Jupiter",
        vedicPlanetName: "Brihaspati (Guru)",
        element: "Ether / Fire",
        traits: ["Optimistic", "Articulate", "Knowledgeable", "Generous", "Philosophical"],
        summary: "Ruled by Jupiter, the guru of the gods, Mulank 3 embodies wisdom, articulate self-expression, and higher learning. They are natural mentors, writers, advisors, and joyful life-enthusiasts.",
        luckyColors: ["Golden Yellow", "Saffron", "Royal Amber", "Lavender"],
        luckyDays: ["Thursday", "Tuesday", "Friday"],
        luckyGems: "Yellow Sapphire (Pukhraj)",
        compatibleNumbers: [1, 2, 3, 5, 7, 9],
        neutralNumbers: [6],
        challengingNumbers: [4, 8],
        famousPersonalities: ["Swami Vivekananda", "Rajinikanth", "Winston Churchill", "Kareena Kapoor"],
        affirmation: "I radiate wisdom, joy, and profound clarity across all endeavors.",
    },
    4: {
        number: 4,
        title: "The Bold Innovator & Architect",
        rulingPlanet: "Rahu",
        vedicPlanetName: "Rahu (North Lunar Node)",
        element: "Earth / Air",
        traits: ["Pragmatic", "Analytical", "Unconventional", "Steadfast", "Systematic"],
        summary: "Influenced by Rahu, Mulank 4 produces brilliant strategic minds capable of sudden breakthroughs, structured execution, and challenging outdated dogma with revolutionary solutions.",
        luckyColors: ["Electric Blue", "Slate Grey", "Khaki", "Steel Silver"],
        luckyDays: ["Saturday", "Sunday", "Wednesday"],
        luckyGems: "Hessonite Garnet (Gomed)",
        compatibleNumbers: [1, 5, 6, 7],
        neutralNumbers: [2, 9],
        challengingNumbers: [4, 8],
        famousPersonalities: ["Kishore Kumar", "Oprah Winfrey", "Elton John", "Sardar Patel"],
        affirmation: "I build enduring foundations with visionary innovation and focus.",
    },
    5: {
        number: 5,
        title: "The Dynamic Communicator",
        rulingPlanet: "Mercury",
        vedicPlanetName: "Budha",
        element: "Earth",
        traits: ["Versatile", "Quick-Witted", "Adventurous", "Commercial", "Charismatic"],
        summary: "Ruled by Mercury, planet of intellect and commerce, Mulank 5 individuals are fast, witty, highly adaptable, and natural communicators. They master commerce, networking, and rapid problem-solving.",
        luckyColors: ["Emerald Green", "Mint", "Turquoise", "Pearl Grey"],
        luckyDays: ["Wednesday", "Friday"],
        luckyGems: "Emerald (Panna)",
        compatibleNumbers: [1, 2, 3, 5, 6],
        neutralNumbers: [7, 8, 9],
        challengingNumbers: [4],
        famousPersonalities: ["Mark Zuckerberg", "Aamir Khan", "Albert Einstein", "Jawaharlal Nehru"],
        affirmation: "I embrace change and transform ideas into boundless prosperity.",
    },
    6: {
        number: 6,
        title: "The Magnetic Harmonizer",
        rulingPlanet: "Venus",
        vedicPlanetName: "Shukra",
        element: "Water / Earth",
        traits: ["Charismatic", "Artistic", "Nurturing", "Aesthetic", "Sensuous"],
        summary: "Governed by radiant Venus, Mulank 6 embodies unconditional love, aesthetic elegance, luxury, and magnetic charm. They excel in arts, hospitality, design, and enriching home and community life.",
        luckyColors: ["Royal Blue", "Pastel Pink", "Pristine White", "Sky Blue"],
        luckyDays: ["Friday", "Tuesday", "Thursday"],
        luckyGems: "Natural Diamond (Heera) / White Zircon",
        compatibleNumbers: [1, 5, 6, 7, 8],
        neutralNumbers: [2, 3],
        challengingNumbers: [9],
        famousPersonalities: ["Sachin Tendulkar", "Alia Bhatt", "Michael Jackson", "Ronald Reagan"],
        affirmation: "Beauty, love, and harmonious abundance flow effortlessly through me.",
    },
    7: {
        number: 7,
        title: "The Mystic Researcher",
        rulingPlanet: "Ketu",
        vedicPlanetName: "Ketu (South Lunar Node)",
        element: "Ether / Water",
        traits: ["Introspective", "Spiritual", "Analytical", "Enigmatic", "Philosophical"],
        summary: "Under the spiritual influence of Ketu, Mulank 7 individuals possess deep psychic intuition, relentless quest for truth, and profound analytical genius. They solve life's deepest enigmas.",
        luckyColors: ["Sea Green", "Pastel Yellow", "Smoke Grey", "Pure White"],
        luckyDays: ["Monday", "Tuesday", "Sunday"],
        luckyGems: "Cat's Eye (Lehsuniya)",
        compatibleNumbers: [1, 2, 4, 5, 7],
        neutralNumbers: [3, 6, 8],
        challengingNumbers: [9],
        famousPersonalities: ["MS Dhoni", "Rabindranath Tagore", "Vladimir Putin", "Stephen Hawking"],
        affirmation: "I honor my inner wisdom and discover higher universal truth.",
    },
    8: {
        number: 8,
        title: "The Master of Karma & Discipline",
        rulingPlanet: "Saturn",
        vedicPlanetName: "Shani",
        element: "Air / Earth",
        traits: ["Resilient", "Authoritative", "Stoic", "Enduring", "Dutiful"],
        summary: "Ruled by Lord Shani, Mulank 8 produces titans of endurance, justice, and long-term accomplishment. Though tested early by adversity, they build monumental success through unwavering perseverance.",
        luckyColors: ["Navy Blue", "Deep Indigo", "Charcoal Grey", "Black"],
        luckyDays: ["Saturday", "Wednesday", "Friday"],
        luckyGems: "Blue Sapphire (Neelam)",
        compatibleNumbers: [3, 5, 6, 7],
        neutralNumbers: [4],
        challengingNumbers: [1, 2, 8, 9],
        famousPersonalities: ["Narendra Modi", "Mother Teresa", "Benjamin Franklin", "Manmohan Singh"],
        affirmation: "My discipline overcomes all obstacles, building lasting legacy.",
    },
    9: {
        number: 9,
        title: "The Courageous Champion",
        rulingPlanet: "Mars",
        vedicPlanetName: "Mangal",
        element: "Fire",
        traits: ["Courageous", "Dynamic", "Humanitarian", "Passionate", "Protective"],
        summary: "Governed by fiery Mars, Mulank 9 individuals brim with valor, immense physical vitality, and protective fervor. They fight passionately for justice and stand fearlessly as protectors.",
        luckyColors: ["Crimson Red", "Bright Scarlet", "Coral", "Maroon"],
        luckyDays: ["Tuesday", "Thursday", "Sunday"],
        luckyGems: "Red Coral (Moonga)",
        compatibleNumbers: [1, 2, 3, 5],
        neutralNumbers: [7],
        challengingNumbers: [4, 8, 9],
        famousPersonalities: ["Salman Khan", "Priyanka Chopra", "Nelson Mandela", "Whitney Houston"],
        affirmation: "I channel my courage into selfless service, triumph, and upliftment.",
    },
};

export interface LuckyNumberCalculationResult {
    day: number;
    month: number;
    year: number;
    formattedDate: string;
    
    // Core Numbers
    mulank: number;
    bhagyank: number;
    
    // Profiles
    mulankProfile: NumerologyProfile;
    bhagyankProfile: NumerologyProfile;
    
    // Math Breakdown Steps
    mulankSteps: string;
    bhagyankSteps: string;
    
    // Synthesis & Advice
    primaryLuckyNumbers: number[];
    luckyColors: string[];
    luckyDays: string[];
    luckyYears: number[];
}

/**
 * Reduces any positive integer down to a single digit (1-9) via recursive digit sum.
 */
export function reduceToSingleDigit(num: number): { singleDigit: number; steps: string[] } {
    let current = Math.abs(num);
    const steps: string[] = [];

    while (current > 9) {
        const digits = current.toString().split("").map(Number);
        const sum = digits.reduce((acc, d) => acc + d, 0);
        steps.push(`${digits.join(" + ")} = ${sum}`);
        current = sum;
    }

    return { singleDigit: current, steps };
}

/**
 * Calculates Mulank and Bhagyank from Day, Month, and Year of birth.
 */
export function calculateLuckyNumbers(day: number, month: number, year: number): LuckyNumberCalculationResult {
    // 1. Calculate Mulank (Birth/Psychic Number) from Day of birth only
    const mulankReduction = reduceToSingleDigit(day);
    const mulank = mulankReduction.singleDigit;
    const mulankSteps = day > 9 
        ? `Day ${day} ➔ ${mulankReduction.steps.join(" ➔ ")}`
        : `Day ${day} (Single digit = ${day})`;

    // 2. Calculate Bhagyank (Destiny/Life Path Number) from full DOB
    // Sum of Day + Month + Year digits
    const dayStr = day.toString().padStart(2, "0");
    const monthStr = month.toString().padStart(2, "0");
    const yearStr = year.toString();
    const allDigits = `${dayStr}${monthStr}${yearStr}`.split("").map(Number);
    const firstSum = allDigits.reduce((acc, d) => acc + d, 0);

    const bhagyankReduction = reduceToSingleDigit(firstSum);
    const bhagyank = bhagyankReduction.singleDigit;

    const digitAdditionStr = allDigits.join(" + ");
    const bhagyankSteps = firstSum > 9
        ? `${digitAdditionStr} = ${firstSum} ➔ ${bhagyankReduction.steps.join(" ➔ ")}`
        : `${digitAdditionStr} = ${firstSum}`;

    const mulankProfile = NUMEROLOGY_PROFILES[mulank] || NUMEROLOGY_PROFILES[1];
    const bhagyankProfile = NUMEROLOGY_PROFILES[bhagyank] || NUMEROLOGY_PROFILES[1];

    // Combine primary lucky numbers without duplicates
    const combinedLuckyNumbers = Array.from(
        new Set([mulank, bhagyank, ...mulankProfile.compatibleNumbers.slice(0, 3)])
    ).sort((a, b) => a - b);

    // Combine lucky colors and days
    const combinedColors = Array.from(new Set([...mulankProfile.luckyColors, ...bhagyankProfile.luckyColors])).slice(0, 5);
    const combinedDays = Array.from(new Set([...mulankProfile.luckyDays, ...bhagyankProfile.luckyDays])).slice(0, 4);

    // Favorable age milestones based on Mulank series
    const baseAge = mulank;
    const luckyYears = [
        year + baseAge,
        year + baseAge + 9,
        year + baseAge + 18,
        year + baseAge + 27,
        year + baseAge + 36,
        year + baseAge + 45,
    ].filter((y) => y <= year + 85);

    const MONTH_NAMES = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    return {
        day,
        month,
        year,
        formattedDate: `${day} ${MONTH_NAMES[month - 1]} ${year}`,
        mulank,
        bhagyank,
        mulankProfile,
        bhagyankProfile,
        mulankSteps,
        bhagyankSteps,
        primaryLuckyNumbers: combinedLuckyNumbers,
        luckyColors: combinedColors,
        luckyDays: combinedDays,
        luckyYears,
    };
}
