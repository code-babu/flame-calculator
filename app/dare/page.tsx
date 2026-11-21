import type { Metadata } from "next";
import { Suspense } from "react";
import { DareClient } from "./DareClient";

export const metadata: Metadata = {
    title: "FLAMES WhatsApp Dare Link Generator – Challenge Friends & Crush Online",
    description:
        "Create your personal FLAMES dare link for WhatsApp status & Instagram stories. Challenge your friends or secret crush to test their compatibility with you.",
    alternates: {
        canonical: "https://www.flamecalculator.in/dare",
        languages: {
            "en-US": "https://www.flamecalculator.in/dare",
            "en-IN": "https://www.flamecalculator.in/dare",
            "en-GB": "https://www.flamecalculator.in/dare",
            "x-default": "https://www.flamecalculator.in/dare",
        },
    },
    openGraph: {
        locale: "en_US",
        alternateLocale: ["en_IN", "en_GB"],
        title: "FLAMES WhatsApp Dare Link Generator – Challenge Friends & Crush Online",
        description:
            "Create your personal FLAMES dare link for WhatsApp status & Instagram stories. Challenge your friends or secret crush to test their compatibility with you.",
        url: "https://www.flamecalculator.in/dare",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "FLAMES WhatsApp Dare Link Generator – Challenge Friends & Crush Online",
        description:
            "Create your personal FLAMES dare link for WhatsApp status & Instagram stories. Challenge your friends or secret crush to test their compatibility with you.",
    },
};

export default async function DarePage({
    searchParams,
}: {
    searchParams: Promise<{ to?: string }>;
}) {
    const params = await searchParams;
    const initialTo = params?.to ? decodeURIComponent(params.to).trim() : "";

    return (
        <main className="min-h-screen bg-gradient-to-b from-rose-50/60 via-white to-pink-50/40 pt-28 pb-20 px-4 sm:px-6">
            <Suspense
                fallback={
                    <div className="flex min-h-[450px] items-center justify-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-pink-500 border-t-transparent" />
                    </div>
                }
            >
                <DareClient initialTo={initialTo} />
            </Suspense>
        </main>
    );
}

