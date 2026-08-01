import type { Metadata } from "next";
import { HeartHandshake, Sparkles } from "lucide-react";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
    title: "About",
    description: "Learn more about the story, purpose, and feel behind Flames Calculator.",
    alternates: {
        canonical: "https://www.flamecalculator.in/about",
    },
};

export default function AboutPage() {
    return (
        <InfoPage
            eyebrow="About"
            icon={<HeartHandshake size={16} />}
            title="A playful, modern take on the classic FLAMES game."
            intro="Flames Calculator was created for people who love a little nostalgia, a little romance, and a beautifully simple experience. We turned a classic party-game ritual into a polished online experience that feels just as fun to share as it is to explore."
            highlightTitle="Made for curiosity and connection"
            highlightBody="The experience is designed to be quick, visual, and effortless, giving you an instant result while keeping the original charm of the game alive."
            highlightBullets={[
                "Fast, friendly, and easy to use on any device",
                "Built with a premium, romantic visual style",
                "Perfect for sharing with friends or enjoying solo",
            ]}
            sections={[
                {
                    title: "What we offer",
                    body: "Our calculator takes two names, applies the timeless FLAMES logic, and reveals a result in a way that feels polished, playful, and memorable.",
                    bullets: [
                        "Instant results with a clear, elegant interface",
                        "A modern visual treatment inspired by romantic minimalism",
                        "A simple path to learn the meaning behind each FLAMES outcome",
                    ],
                },
                {
                    title: "Why it exists",
                    body: "We believe the classic FLAMES game deserves a fresh home—one that feels thoughtful and shareable without losing its nostalgic spirit.",
                    bullets: [
                        "Built for fun, not for serious relationship predictions",
                        "Inspired by the joy of classic name-based games",
                        "Designed to feel warm, polished, and welcoming",
                    ],
                },
                {
                    title: "A note on tone",
                    body: "Every result is intended for entertainment and lighthearted fun. We keep the experience playful while making sure the design feels elevated and memorable.",
                },
            ]}
        />
    );
}
