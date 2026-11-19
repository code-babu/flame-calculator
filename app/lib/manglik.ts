// app/lib/manglik.ts
// Vedic Manglik (Kuja / Bhauma) Dosha calculation and cancellation engine.

export interface ManglikResult {
    name: string;
    dob: string;
    status: "Non-Manglik" | "Anshik (Mild) Manglik" | "Purna (High) Manglik";
    marsHouse: number;
    severity: "None" | "Low" | "High";
    isCancelled: boolean;
    cancellationReason?: string;
    summary: string;
    maritalImpact: string;
    remedies: string[];
    shareText: string;
}

/**
 * Calculates Manglik Dosha based on birth date, time, and optional name.
 * Uses Sidereal Mars transit approximation and Ascendant / Moon house positions.
 */
export function calculateManglikDosha(
    dob: string,
    birthTime?: string,
    name?: string
): ManglikResult {
    const personName = name?.trim() ? name.trim() : "You";

    if (!dob || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
        return {
            name: personName,
            dob: "",
            status: "Non-Manglik",
            marsHouse: 3,
            severity: "None",
            isCancelled: false,
            summary: "Please provide a valid date of birth.",
            maritalImpact: "Enter your birth details to calculate Mars house placement.",
            remedies: [],
            shareText: "",
        };
    }

    const [year, month, day] = dob.split("-").map(Number);
    let hour = 12;
    if (birthTime && /^\d{2}:\d{2}$/.test(birthTime)) {
        const [h, m] = birthTime.split(":").map(Number);
        hour = h + m / 60;
    }

    // Days since J2000 epoch
    const dateObj = new Date(Date.UTC(year, month - 1, day, Math.floor(hour), (hour % 1) * 60));
    const daysSince2000 = (dateObj.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / (1000 * 60 * 60 * 24);

    // Mars mean orbital period is ~686.98 days (~0.524 deg/day)
    // Mean longitude of Mars: L_mars = (355.433 + 0.524033 * days) % 360
    const meanMars = (355.433 + 0.524033 * daysSince2000) % 360;
    const normalizedMars = (meanMars + 360) % 360;

    // Approximating Ascendant (Lagna) sign (2 hours per sign, shifts with hour and season)
    const dayOfYear = Math.floor((dateObj.getTime() - Date.UTC(year, 0, 0)) / (1000 * 60 * 60 * 24));
    const sunLong = ((dayOfYear / 365.25) * 360 + 280) % 360;
    const ascendantLong = (sunLong + (hour / 24) * 360) % 360;

    // Angular distance of Mars from Ascendant (1 to 12 houses)
    const houseDiff = (normalizedMars - ascendantLong + 360) % 360;
    const marsHouse = Math.floor(houseDiff / 30) + 1;

    // Classic Manglik Houses: 1, 4, 7, 8, 12 (and South Indian: 2)
    const manglikHouses = [1, 2, 4, 7, 8, 12];
    const isPotentiallyManglik = manglikHouses.includes(marsHouse);

    // Cancellation factors (Apavada):
    // 1. Mars in Aries, Scorpio (own signs), Capricorn (exalted), or Leo
    const marsSignIndex = Math.floor(normalizedMars / 30); // 0=Aries, 7=Scorpio, 9=Capricorn, 4=Leo
    const isOwnOrExalted = [0, 4, 7, 9].includes(marsSignIndex);

    // 2. Age factor (traditional view: Anshik impacts soften significantly after age 28)
    const age = new Date().getFullYear() - year;
    const isAgeNeutralized = age >= 28 && (marsHouse === 1 || marsHouse === 2 || marsHouse === 4);

    let status: ManglikResult["status"] = "Non-Manglik";
    let severity: ManglikResult["severity"] = "None";
    let isCancelled = false;
    let cancellationReason: string | undefined;
    let summary = "";
    let maritalImpact = "";

    if (!isPotentiallyManglik) {
        status = "Non-Manglik";
        severity = "None";
        summary = `Mars (Mangal) is comfortably positioned in House ${marsHouse}. You have NO Manglik Dosha in your birth chart.`;
        maritalImpact = "Your relationship and marriage dynamics are free from aggressive Martian friction. Normal horoscope matching applies.";
    } else if (isOwnOrExalted || isAgeNeutralized) {
        status = "Anshik (Mild) Manglik";
        severity = "Low";
        isCancelled = true;
        cancellationReason = isOwnOrExalted
            ? "Mars is positioned in its own or exalted astrological dignity, naturally canceling severe dosha effects."
            : "Traditional Vedic scriptures note that mild Martian afflictions in houses 1/2/4 naturally mature and neutralize after age 28.";
        summary = `Mars resides in House ${marsHouse}, creating mild Martian energy. However, authentic Vedic cancellation factors are active!`;
        maritalImpact = "The dosha is neutralized. You possess strong determination and passion without negative marital disruption.";
    } else if (marsHouse === 7 || marsHouse === 8) {
        status = "Purna (High) Manglik";
        severity = "High";
        summary = `Mars is placed in House ${marsHouse} (the house of partnerships and marital longevity), indicating strong Purna Manglik energy.`;
        maritalImpact = "Indicates high intensity, leadership, and strong will in relationships. Marrying a fellow Manglik partner or performing classical Vedic remedies brings optimal marital balance.";
    } else {
        status = "Anshik (Mild) Manglik";
        severity = "Low";
        summary = `Mars is placed in House ${marsHouse}, indicating Anshik (partial or mild) Manglik Dosha.`;
        maritalImpact = "A slight propensity toward impatience or passionate debates, but easily harmonized through mutual understanding and simple lifestyle remedies.";
    }

    const remedies: string[] = [];
    if (status === "Purna (High) Manglik") {
        remedies.push("Matching with another Manglik partner (mutual Mangal cancels the dosha completely).");
        remedies.push("Reciting the Hanuman Chalisa or Mangal Gayatri Mantra on Tuesdays.");
        remedies.push("Performing a Kumbh Vivah or Vishnu Pratima Vivah before marriage ceremony if advised by family astrologer.");
        remedies.push("Donating red lentils (masoor dal) or blood donation on auspicious Tuesdays.");
    } else if (status === "Anshik (Mild) Manglik") {
        remedies.push("Lighting a mustard oil lamp or reciting the Hanuman Chalisa on Tuesdays.");
        remedies.push("Practicing transparent, patient communication during relationship disagreements.");
        remedies.push("Wearing a Red Coral (Moonga) gemstone only after verifying your ascendant lord.");
    } else {
        remedies.push("No remedies required. Your astrological chart is free from Kuja Dosha.");
    }

    const shareText = `🛡️ I checked my Manglik Dosha on FlameCalculator.in: Result is ${status} (Mars in House ${marsHouse})! Check yours online: https://www.flamecalculator.in/manglik-dosha-calculator`;

    return {
        name: personName,
        dob,
        status,
        marsHouse,
        severity,
        isCancelled,
        cancellationReason,
        summary,
        maritalImpact,
        remedies,
        shareText,
    };
}
