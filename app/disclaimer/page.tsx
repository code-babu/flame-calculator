import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
    title: "Disclaimer",
    description: "Understand the limits of the FLAMES result and how the calculator should be interpreted.",
    alternates: {
        canonical: "https://www.flamecalculator.in/disclaimer",
    },
};

export default function DisclaimerPage() {
    return (
        <InfoPage
            eyebrow="Disclaimer"
            icon={<AlertTriangle size={16} />}
            title="The FLAMES result is for fun, not fact."
            intro="The Flames Calculator offers an entertaining interpretation of the classic FLAMES game. The result is generated through a playful, letter-based process and should not be treated as a factual prediction of any relationship or personal outcome."
            highlightTitle="Entertainment only"
            highlightBody="Every result is meant to spark curiosity, conversation, and laughter—not to define a real relationship or make life-changing decisions."
            highlightBullets={[
                "Designed for playful use and social sharing",
                "No guarantee or prediction should be inferred from the result",
                "Personal judgment and real-world context matter more than any game result",
            ]}
            sections={[
                {
                    title: "How to read the result",
                    body: "Think of the result as a lighthearted experience inspired by the classic FLAMES game. It can be fun to compare with friends, but it should never be treated as serious advice or a literal forecast.",
                },
                {
                    title: "Not a substitute for judgment",
                    body: "The outcome should not be used to make important decisions about relationships, compatibility, or personal circumstances. Real connections are shaped by communication, respect, and context.",
                    bullets: [
                        "Use the result as entertainment only",
                        "Treat it as a conversation starter, not a verdict",
                    ],
                },
                {
                    title: "Enjoy responsibly",
                    body: "We encourage users to enjoy the experience with a lighthearted mindset and keep the fun in perspective.",
                },
            ]}
        />
    );
}
