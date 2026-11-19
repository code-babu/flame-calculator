// app/lib/nakshatra.ts
// Vedic Janma Nakshatra calculation engine and 27 lunar constellations database.

import { NAKSHATRAS, NakshatraInfo, Rashi, RASHI_ORDER, getAstroProfile } from "./kundali";

export interface NakshatraDetails extends NakshatraInfo {
    sanskritName: string;
    pada: number;
    symbol: string;
    deity: string;
    element: "Fire" | "Earth" | "Air" | "Water";
    luckyColor: string;
    luckyGemstone: string;
    luckyDay: string;
    keyTraits: string[];
    careerAffinities: string[];
    marriageAdvice: string;
    shareText: string;
}

export const NAKSHATRA_METADATA: Record<number, {
    sanskritName: string;
    symbol: string;
    deity: string;
    element: "Fire" | "Earth" | "Air" | "Water";
    luckyColor: string;
    luckyGemstone: string;
    luckyDay: string;
    keyTraits: string[];
    careerAffinities: string[];
    marriageAdvice: string;
}> = {
    0: {
        sanskritName: "अश्विनी",
        symbol: "Horse's Head",
        deity: "Ashwini Kumaras (Celestial Physicians)",
        element: "Earth",
        luckyColor: "Blood Red / Crimson",
        luckyGemstone: "Cat's Eye (Lehsunia)",
        luckyDay: "Tuesday",
        keyTraits: ["Energetic", "Pioneering", "Quick-witted", "Courageous", "Healing touch"],
        careerAffinities: ["Medicine & Surgery", "Aviation", "Sports", "Entrepreneurship", "Armed forces"],
        marriageAdvice: "Best matched with Swati and Shatabhisha. Avoid volatile ego battles with Bharani.",
    },
    1: {
        sanskritName: "भरणी",
        symbol: "Yoni (Female reproductive organ)",
        deity: "Yama (God of Death & Dharma)",
        element: "Earth",
        luckyColor: "Blood Red / White",
        luckyGemstone: "Diamond (Heera) / Opal",
        luckyDay: "Friday",
        keyTraits: ["Passionate", "Disciplined", "Strong-willed", "Honest", "Transformational"],
        careerAffinities: ["Judiciary & Law", "Publishing", "Film & Performing Arts", "Hospitality"],
        marriageAdvice: "Best matched with Ashwini and Rohini. Emotional loyalty is paramount.",
    },
    2: {
        sanskritName: "कृत्तिका",
        symbol: "Razor / Knife / Flame",
        deity: "Agni (God of Fire)",
        element: "Earth",
        luckyColor: "White / Yellow",
        luckyGemstone: "Ruby (Manik)",
        luckyDay: "Sunday",
        keyTraits: ["Determined", "Fiery intellect", "Truthful", "Protective", "Perfectionist"],
        careerAffinities: ["Culinary arts", "Metallurgy", "Military leadership", "Administration"],
        marriageAdvice: "Best paired with Pushya or Uttara Ashadha. Requires a calm, patient partner.",
    },
    3: {
        sanskritName: "रोहिणी",
        symbol: "Cart / Chariot / Temple",
        deity: "Brahma (The Creator)",
        element: "Earth",
        luckyColor: "White / Cream",
        luckyGemstone: "Pearl (Moti)",
        luckyDay: "Monday",
        keyTraits: ["Charming", "Artistic", "Nurturing", "Romantic", "Persuasive"],
        careerAffinities: ["Fashion & Design", "Performing arts", "Agriculture", "Luxury goods"],
        marriageAdvice: "Highly magnetic partner. Excels in marriage when bonded with Mrigashira or Anuradha.",
    },
    4: {
        sanskritName: "मृगशिरा",
        symbol: "Deer's Head",
        deity: "Soma (Moon God)",
        element: "Earth",
        luckyColor: "Silver Grey",
        luckyGemstone: "Red Coral (Moonga)",
        luckyDay: "Tuesday",
        keyTraits: ["Curious", "Traveler", "Gentle", "Eloquent", "Seeker of truth"],
        careerAffinities: ["Research & Science", "Travel & Tourism", "Journalism", "Music"],
        marriageAdvice: "Values intellectual stimulation. Best paired with Rohini, Ardra, or Hasta.",
    },
    5: {
        sanskritName: "आर्द्रा",
        symbol: "Teardrop / Diamond",
        deity: "Rudra (Storm aspect of Shiva)",
        element: "Water",
        luckyColor: "Green / Grey",
        luckyGemstone: "Gomed (Hessonite)",
        luckyDay: "Wednesday",
        keyTraits: ["Deep thinker", "Resilient", "Intense", "Analytical", "Transformative"],
        careerAffinities: ["Software engineering", "Electronics", "Psychiatry", "Meteorology"],
        marriageAdvice: "Needs clear emotional reassurance. Great compatibility with Mrigashira and Purva Phalguni.",
    },
    6: {
        sanskritName: "पुनर्वसु",
        symbol: "Bow and Quiver of Arrows",
        deity: "Aditi (Cosmic Mother of Gods)",
        element: "Water",
        luckyColor: "Lead / Golden Yellow",
        luckyGemstone: "Yellow Sapphire (Pukhraj)",
        luckyDay: "Thursday",
        keyTraits: ["Optimistic", "Benevolent", "Spiritual", "Adaptable", "Home-loving"],
        careerAffinities: ["Teaching & Academia", "Civil service", "Philosophy", "Architecture"],
        marriageAdvice: "Harmonious and faithful. Blossoms with Pushya and Ashwini.",
    },
    7: {
        sanskritName: "पुष्य",
        symbol: "Cow's Udder / Lotus Flower",
        deity: "Brihaspati (Guru of Gods)",
        element: "Water",
        luckyColor: "Black / Dark Blue",
        luckyGemstone: "Blue Sapphire (Neelam)",
        luckyDay: "Saturday",
        keyTraits: ["Considered most auspicious", "Virtuous", "Spiritual", "Dependable", "Calm"],
        careerAffinities: ["Government & Governance", "Philanthropy", "Education", "Banking"],
        marriageAdvice: "One of the most blessed stars for marriage. Highly compatible with Krittika and Uttara Bhadrapada.",
    },
    8: {
        sanskritName: "आश्लेषा",
        symbol: "Coiled Serpent",
        deity: "Nagas (Serpent Deities)",
        element: "Water",
        luckyColor: "Red / Black",
        luckyGemstone: "Emerald (Panna)",
        luckyDay: "Wednesday",
        keyTraits: ["Intuitive", "Strategic", "Magnetic", "Deeply observant", "Mystical"],
        careerAffinities: ["Psychology", "Astrology", "Pharmaceuticals", "Investigation"],
        marriageAdvice: "Needs emotional transparency. Strongest affinity with Jyeshtha and Vishakha.",
    },
    9: {
        sanskritName: "मघा",
        symbol: "Royal Throne Room",
        deity: "Pitris (Ancestral Spirits)",
        element: "Water",
        luckyColor: "Ivory / Cream",
        luckyGemstone: "Cat's Eye (Lehsunia)",
        luckyDay: "Tuesday",
        keyTraits: ["Regal", "Leader", "Respectful of lineage", "Ambitious", "Generous"],
        careerAffinities: ["Politics & Governance", "Corporate executive", "Historian", "Archaeology"],
        marriageAdvice: "Values mutual dignity and family respect. Compatible with Purva Phalguni and Uttara Phalguni.",
    },
    10: {
        sanskritName: "पूर्वा फाल्गुनी",
        symbol: "Front Legs of Bed / Hammock",
        deity: "Bhaga (God of Prosperity & Fortune)",
        element: "Water",
        luckyColor: "Light Brown / Cream",
        luckyGemstone: "Diamond (Heera)",
        luckyDay: "Friday",
        keyTraits: ["Romantic", "Sociable", "Carefree", "Artistic", "Generous"],
        careerAffinities: ["Entertainment & Cinema", "Wedding industry", "Interior design", "Public relations"],
        marriageAdvice: "Thrives on romance and mutual pampering. Excellent bond with Magha and Uttara Phalguni.",
    },
    11: {
        sanskritName: "उत्तरा फाल्गुनी",
        symbol: "Back Legs of Bed",
        deity: "Aryaman (God of Friendship & Honor)",
        element: "Fire",
        luckyColor: "Blue / Bright Red",
        luckyGemstone: "Ruby (Manik)",
        luckyDay: "Sunday",
        keyTraits: ["Dignified", "Reliable friend", "Charitable", "Hard-working", "Noble"],
        careerAffinities: ["Diplomacy", "Law & Arbitration", "Social reform", "Corporate ethics"],
        marriageAdvice: "Highly stable and marriage-oriented. Best paired with Hasta and Anuradha.",
    },
    12: {
        sanskritName: "हस्त",
        symbol: "Open Hand / Clenched Fist",
        deity: "Savitr (Sun God of Dawn)",
        element: "Fire",
        luckyColor: "Deep Green",
        luckyGemstone: "Pearl (Moti)",
        luckyDay: "Monday",
        keyTraits: ["Skillful with hands", "Clever", "Resourceful", "Humorous", "Detail-oriented"],
        careerAffinities: ["Craftsmanship", "Surgery", "Writing & Editing", "Graphic arts", "Accounting"],
        marriageAdvice: "Empathetic and practical partner. Harmonious with Chitra and Swati.",
    },
    13: {
        sanskritName: "चित्रा",
        symbol: "Bright Jewel / Pearl",
        deity: "Vishwakarma (Divine Architect)",
        element: "Fire",
        luckyColor: "Black / Dark Green",
        luckyGemstone: "Red Coral (Moonga)",
        luckyDay: "Tuesday",
        keyTraits: ["Aesthetic eye", "Visionary", "Charming", "Independent", "Dynamic"],
        careerAffinities: ["Architecture", "Jewelry design", "Civil engineering", "Visual arts"],
        marriageAdvice: "Appreciates beauty and personal space. Best matched with Hasta and Vishakha.",
    },
    14: {
        sanskritName: "स्वाती",
        symbol: "Young Shoot / Coral / Sword",
        deity: "Vayu (Wind God)",
        element: "Fire",
        luckyColor: "Black",
        luckyGemstone: "Gomed (Hessonite)",
        luckyDay: "Saturday",
        keyTraits: ["Independent", "Diplomatic", "Flexible", "Intuitive", "Fair-minded"],
        careerAffinities: ["Aviation", "Trade & Commerce", "Foreign affairs", "Public speaking"],
        marriageAdvice: "Values freedom within commitment. Exceptionally compatible with Ashwini and Shatabhisha.",
    },
    15: {
        sanskritName: "विशाखा",
        symbol: "Triumphal Arch / Potter's Wheel",
        deity: "Indragni (Indra & Agni joint deities)",
        element: "Fire",
        luckyColor: "Golden / Orange",
        luckyGemstone: "Yellow Sapphire (Pukhraj)",
        luckyDay: "Thursday",
        keyTraits: ["Goal-oriented", "Ambitious", "Passionate", "Tenacious", "Courageous"],
        careerAffinities: ["Law & Advocacy", "Politics", "Broadcasting", "Competitive sports"],
        marriageAdvice: "Requires shared life goals. Best matched with Chitra and Anuradha.",
    },
    16: {
        sanskritName: "अनुराधा",
        symbol: "Row of Offerings / Lotus",
        deity: "Mitra (God of Divine Friendship)",
        element: "Air",
        luckyColor: "Reddish Brown",
        luckyGemstone: "Blue Sapphire (Neelam)",
        luckyDay: "Saturday",
        keyTraits: ["Loyal friend", "Global traveler", "Compassionate", "Devotional", "Balanced"],
        careerAffinities: ["International relations", "Organizational management", "Counseling", "Music"],
        marriageAdvice: "One of the most loving and loyal marriage stars. Pairs wonderfully with Rohini and Jyeshtha.",
    },
    17: {
        sanskritName: "ज्येष्ठा",
        symbol: "Circular Amulet / Umbrella",
        deity: "Indra (King of Gods)",
        element: "Air",
        luckyColor: "Cream",
        luckyGemstone: "Emerald (Panna)",
        luckyDay: "Wednesday",
        keyTraits: ["Protector", "Authoritative", "Sharp mind", "Courageous", "Respected"],
        careerAffinities: ["Military commanders", "Police leadership", "Top executive management", "Engineering"],
        marriageAdvice: "Naturally takes charge. Thrives when paired with Anuradha or Mula.",
    },
    18: {
        sanskritName: "मूल",
        symbol: "Tied Bunch of Roots / Lion's Tail",
        deity: "Nirriti (Goddess of Dissolution)",
        element: "Air",
        luckyColor: "Brown / Yellow",
        luckyGemstone: "Cat's Eye (Lehsunia)",
        luckyDay: "Tuesday",
        keyTraits: ["Investigative", "Deeply spiritual", "Direct", "Resilient", "Philosophical"],
        careerAffinities: ["Root cause research", "Geology", "Herbal medicine", "Philosophy", "Deep tech"],
        marriageAdvice: "Undergoes transformative partnerships. Compatible with Purva Ashadha and Jyeshtha.",
    },
    19: {
        sanskritName: "पूर्वाषाढ़ा",
        symbol: "Winnowing Basket / Fan",
        deity: "Apas (Water Goddess)",
        element: "Air",
        luckyColor: "Black",
        luckyGemstone: "Diamond (Heera)",
        luckyDay: "Friday",
        keyTraits: ["Invincible", "Inspiring", "Philosophical", "Charismatic", "Optimistic"],
        careerAffinities: ["Maritime industry", "Motivational speaking", "Law", "Writing"],
        marriageAdvice: "Inspires partner constantly. Harmonious with Uttara Ashadha and Shravana.",
    },
    20: {
        sanskritName: "उत्तराषाढ़ा",
        symbol: "Elephant's Tusk",
        deity: "Vishwa Devas (Universal Gods)",
        element: "Air",
        luckyColor: "Copper",
        luckyGemstone: "Ruby (Manik)",
        luckyDay: "Sunday",
        keyTraits: ["Victorious", "Enduring", "Virtuous", "Dutiful", "Respected by all"],
        careerAffinities: ["Statesmanship", "Civil administration", "Pioneering science", "Judiciary"],
        marriageAdvice: "Steadfast and devoted spouse. Best matched with Shravana and Dhanishta.",
    },
    21: {
        sanskritName: "श्रवण",
        symbol: "Ear / Three Footprints",
        deity: "Vishnu (The Preserver)",
        element: "Air",
        luckyColor: "Light Blue",
        luckyGemstone: "Pearl (Moti)",
        luckyDay: "Monday",
        keyTraits: ["Great listener", "Scholar", "Wisdom-seeker", "Artistic", "Respectful"],
        careerAffinities: ["Audio & Podcasting", "Linguistics", "Counseling", "Education & History"],
        marriageAdvice: "Deeply communicative and considerate. Matches exceptionally with Uttara Ashadha and Revati.",
    },
    22: {
        sanskritName: "धनिष्ठा",
        symbol: "Drum (Damru) / Flute",
        deity: "Ashta Vasus (Gods of Material Abundance)",
        element: "Air",
        luckyColor: "Silver / Grey",
        luckyGemstone: "Red Coral (Moonga)",
        luckyDay: "Tuesday",
        keyTraits: ["Musical", "Wealth creator", "Ambitious", "Charitable", "Optimistic"],
        careerAffinities: ["Music & Performing arts", "Real estate", "Surgery", "Media production"],
        marriageAdvice: "Brings prosperity into marriage. Compatible with Shatabhisha and Purva Bhadrapada.",
    },
    23: {
        sanskritName: "शतभिषा",
        symbol: "Empty Circle / 100 Flowers or Physicians",
        deity: "Varuna (Cosmic Ocean & Cosmic Law)",
        element: "Air",
        luckyColor: "Aquamarine / Blue-Green",
        luckyGemstone: "Gomed (Hessonite)",
        luckyDay: "Saturday",
        keyTraits: ["Mystical healer", "Independent", "Visionary", "Private", "Truth-seeker"],
        careerAffinities: ["Astronomy & Space tech", "Alternative medicine", "Cybersecurity", "Philosophy"],
        marriageAdvice: "Needs intellectual space and mutual trust. Strongest affinity with Dhanishta and Swati.",
    },
    24: {
        sanskritName: "पूर्वा भाद्रपद",
        symbol: "Swords / Two-faced Man",
        deity: "Aja Ekapada (One-footed Serpent/Goat)",
        element: "Air",
        luckyColor: "Silver Grey",
        luckyGemstone: "Yellow Sapphire (Pukhraj)",
        luckyDay: "Thursday",
        keyTraits: ["Passionate", "Visionary", "Philosophical", "Intense", "Spiritual transformer"],
        careerAffinities: ["Occult & Astrology", "Fintech", "Reform movement", "Literature"],
        marriageAdvice: "Intense and loyal. Best bonded with Uttara Bhadrapada and Revati.",
    },
    25: {
        sanskritName: "उत्तरा भाद्रपद",
        symbol: "Back of Funeral Cot / Snake in Water",
        deity: "Ahirbudhnya (Serpent of the Deep Ocean)",
        element: "Water",
        luckyColor: "Purple / Indigo",
        luckyGemstone: "Blue Sapphire (Neelam)",
        luckyDay: "Saturday",
        keyTraits: ["Wise", "Serene", "Compassionate", "Protective", "Emotionally stable"],
        careerAffinities: ["Spiritual leadership", "Yoga & Meditation", "Writing", "Philanthropy"],
        marriageAdvice: "Calm and devoted life partner. Exceptional alignment with Revati and Pushya.",
    },
    26: {
        sanskritName: "रेवती",
        symbol: "Fish / Drum",
        deity: "Pushan (God of Nourishment & Journeys)",
        element: "Water",
        luckyColor: "Brown",
        luckyGemstone: "Emerald (Panna)",
        luckyDay: "Wednesday",
        keyTraits: ["Compassionate", "Creative", "Spiritual guide", "Gentle", "Protector of travelers"],
        careerAffinities: ["Creative writing", "Animal welfare", "Psychology", "Hospitality", "Navigation"],
        marriageAdvice: "The final, most compassionate lunar mansion. Harmonious with Shravana and Uttara Bhadrapada.",
    },
};

/**
 * Calculate Janma Nakshatra based on Date of Birth & optional Birth Time
 */
export function calculateNakshatra(
    dob: string,
    birthTime?: string,
    fullName?: string
): NakshatraDetails {
    let nakshatraIndex = 0;
    let pada = 1;

    if (dob && /^\d{4}-\d{2}-\d{2}$/.test(dob)) {
        const [year, month, day] = dob.split("-").map(Number);
        let hour = 12; // default to noon
        if (birthTime && /^\d{2}:\d{2}$/.test(birthTime)) {
            const [h, m] = birthTime.split(":").map(Number);
            hour = h + m / 60;
        }

        // Epoch reference (J2000.0 offset)
        const dateObj = new Date(Date.UTC(year, month - 1, day, Math.floor(hour), (hour % 1) * 60));
        const epochMs = dateObj.getTime();
        const daysSince2000 = (epochMs - Date.UTC(2000, 0, 1, 12, 0, 0)) / (1000 * 60 * 60 * 24);

        // Approximate mean lunar longitude with lunar anomaly corrections (Vedic Lahiri Ayanamsha)
        // Mean Moon longitude: L0 = 218.316 + 13.176396 * days
        const meanMoon = (218.3164 + 13.1763965 * daysSince2000) % 360;
        const normalizedMoon = (meanMoon + 360) % 360;

        // Lahiri Ayanamsha (~23.85 deg in 2000, drifts ~0.01397 deg/yr)
        const ayanamsha = 23.85 + (daysSince2000 / 365.25) * 0.01397;
        const siderealMoon = (normalizedMoon - ayanamsha + 360) % 360;

        // 360 / 27 = 13.33333 degrees per nakshatra
        nakshatraIndex = Math.floor(siderealMoon / (360 / 27)) % 27;

        // Each nakshatra has 4 padas (3.3333 degrees each)
        const degreeWithinNakshatra = siderealMoon % (360 / 27);
        pada = Math.floor(degreeWithinNakshatra / (360 / 108)) + 1;
        if (pada > 4) pada = 4;
        if (pada < 1) pada = 1;
    } else if (fullName) {
        // Fallback to name-based profile
        const profile = getAstroProfile(fullName);
        nakshatraIndex = profile.nakshatra.id;
        pada = 1;
    }

    const baseInfo = NAKSHATRAS[nakshatraIndex];
    const meta = NAKSHATRA_METADATA[nakshatraIndex];

    const shareText = `🌟 My Janma Nakshatra is ${baseInfo.name} (${meta.sanskritName}) - Pada ${pada}, Moon in ${baseInfo.rashi}! Find your birth star on https://www.flamecalculator.in/nakshatra-calculator`;

    return {
        ...baseInfo,
        ...meta,
        pada,
        shareText,
    };
}
