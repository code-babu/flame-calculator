import type { MetadataRoute } from "next";

const BASE_URL = "https://www.flamecalculator.in";

// Content update baselines to signal reliable crawl freshness to search engines
const LAST_CONTENT_UPDATE = "2026-10-26T00:00:00.000Z";
const LAST_POLICY_UPDATE = "2026-10-26T00:00:00.000Z";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: `${BASE_URL}`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "daily",
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/whatsapp-dare-games`,
            lastModified: new Date().toISOString(),
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/twin-flame-calculator`,
            lastModified: new Date().toISOString(),
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/dare`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/love-calculator-by-name`,
            lastModified: new Date().toISOString(),
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/couple-name-combiner`,
            lastModified: new Date().toISOString(),
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/nakshatra-calculator`,
            lastModified: new Date().toISOString(),
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/kundali-matching`,
            lastModified: new Date().toISOString(),
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/manglik-dosha-calculator`,
            lastModified: new Date().toISOString(),
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/flames-percentage-calculator`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/lucky-number-calculator`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/lucky-name-numerology-calculator`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/mobile-number-numerology-calculator`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/d9-navamsa-chart-calculator`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "daily",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/d9-navamsa-chart-calculator/navamsa-chart-meaning`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/d9-navamsa-chart-calculator/d9-chart-spouse-prediction`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/d9-navamsa-chart-calculator/d10-chart-calculator`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/mobile-number-numerology-calculator/lucky-mobile-number-by-date-of-birth`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/mobile-number-numerology-calculator/business-phone-number-numerology`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/mobile-number-numerology-calculator/numerology-friendly-numbers`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/lucky-name-numerology-calculator/numerology-name-correction`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/lucky-name-numerology-calculator/chaldean-numerology-chart`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/lucky-name-numerology-calculator/numerology-calculator-tamil`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/lucky-number-calculator/what-is-my-mulank`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/lucky-number-calculator/bhagyank-calculation-by-dob`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/lucky-number-calculator/how-to-find-lucky-number`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/flames-percentage-calculator/love-calculator-flames`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/flames-percentage-calculator/love-percentage-by-name`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/flames-percentage-calculator/games-like-flames`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/guides`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/flames-calculator-guide`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/flames-full-form`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/how-to-play-flames`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/name-compatibility-game`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/flames-vs-mash`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/true-love-test-on-paper`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/name-matching-for-marriage`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/gun-milan`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/friendship-quiz-for-whatsapp`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/best-friend-test-questions`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/author/danish-khan`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "monthly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/about`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/contact`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/privacy-policy`,
            lastModified: LAST_POLICY_UPDATE,
            changeFrequency: "yearly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/disclaimer`,
            lastModified: LAST_POLICY_UPDATE,
            changeFrequency: "yearly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/terms-and-conditions`,
            lastModified: LAST_POLICY_UPDATE,
            changeFrequency: "yearly",
            priority: 0.7,
        },
    ];
}
