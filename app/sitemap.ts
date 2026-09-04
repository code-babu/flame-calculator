import type { MetadataRoute } from "next";

const BASE_URL = "https://www.flamecalculator.in";

// Content update baselines to signal reliable crawl freshness to search engines
const LAST_CONTENT_UPDATE = "2026-09-04T00:00:00.000Z";
const LAST_POLICY_UPDATE = "2026-08-15T00:00:00.000Z";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: `${BASE_URL}`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "daily",
            priority: 1.0,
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
            url: `${BASE_URL}/flames-game-online`,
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
            url: `${BASE_URL}/time-calculator-online`,
            lastModified: LAST_CONTENT_UPDATE,
            changeFrequency: "weekly",
            priority: 0.8,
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
