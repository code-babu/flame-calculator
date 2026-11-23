import { NextResponse } from "next/server";
import sitemap from "@/sitemap";

export const dynamic = "force-dynamic";

const API_KEY = "1a6206bd7b8c425396b67ca0151033e2";
const HOST = "www.flamecalculator.in";
const KEY_LOCATION = `https://${HOST}/${API_KEY}.txt`;

export async function POST(req: Request) {
    try {
        const body = await req.json().catch(() => ({}));
        const allUrls = sitemap();
        const urls = (body && Array.isArray(body.urls) && body.urls.length > 0)
            ? body.urls
            : allUrls.map((item) => item.url);

        const payload = {
            host: HOST,
            key: API_KEY,
            keyLocation: KEY_LOCATION,
            urlList: urls,
        };

        const res = await fetch("https://api.indexnow.org/IndexNow", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                "User-Agent": "FlameCalculator-IndexNow-Client/1.0",
            },
            body: JSON.stringify(payload),
        });

        return NextResponse.json({
            success: res.status === 200 || res.status === 202,
            status: res.status,
            statusText: res.statusText,
            submittedUrlsCount: urls.length,
        });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Unknown error";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

export async function GET() {
    return NextResponse.json({
        message: "Send a POST request to this endpoint to submit all sitemap URLs to IndexNow / Bing.",
        keyLocation: KEY_LOCATION,
    });
}
