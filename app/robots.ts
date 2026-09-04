import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    const baseUrl = "https://www.flamecalculator.in";

    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/"],
            },
            {
                userAgent: "Googlebot",
                allow: "/",
                disallow: ["/api/"],
            },
            {
                userAgent: "Googlebot-Extended",
                allow: "/",
                disallow: ["/api/"],
            },
            {
                userAgent: "GPTBot",
                allow: "/",
                disallow: ["/api/"],
            },
            {
                userAgent: "OAI-SearchBot",
                allow: "/",
                disallow: ["/api/"],
            },
            {
                userAgent: "ClaudeBot",
                allow: "/",
                disallow: ["/api/"],
            },
            {
                userAgent: "PerplexityBot",
                allow: "/",
                disallow: ["/api/"],
            },
            {
                userAgent: "Applebot",
                allow: "/",
                disallow: ["/api/"],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
        host: baseUrl,
    };
}
