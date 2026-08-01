import type { Metadata } from "next";
import { ScrollText } from "lucide-react";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
    title: "Terms and Conditions",
    description: "Review the simple terms for using Flames Calculator and its content.",
    alternates: {
        canonical: "https://www.flamecalculator.in/terms-and-conditions",
    },
};

export default function TermsAndConditionsPage() {
    return (
        <InfoPage
            eyebrow="Terms and conditions"
            icon={<ScrollText size={16} />}
            title="Use the experience with clarity, respect, and a little fun."
            intro="By using Flames Calculator, you agree to enjoy the tool in a responsible and respectful way. These terms are meant to keep the experience simple, safe, and enjoyable for everyone."
            highlightTitle="What these terms cover"
            highlightBody="These terms outline the basic expectations for using the website, interacting with its content, and enjoying the calculator in a friendly, non-harmful way."
            highlightBullets={[
                "Use the site for personal, non-commercial enjoyment",
                "Respect the content and other visitors while using the experience",
                "Do not misuse the site or attempt to disrupt the service",
            ]}
            sections={[
                {
                    title: "Your use of the site",
                    body: "You may use Flames Calculator for personal entertainment and sharing with others. The experience is intended to be lighthearted and educational in a casual sense.",
                },
                {
                    title: "Content and responsibility",
                    body: "The site content, visuals, and results are provided for entertainment and informational purposes. Users are responsible for how they interpret or share the outcome.",
                    bullets: [
                        "Do not rely on the result for serious personal decisions",
                        "Keep communication respectful when sharing feedback or contacting us",
                    ],
                },
                {
                    title: "Changes to these terms",
                    body: "We may update these terms from time to time to reflect changes in the site, features, or legal needs. Continued use of the website means you accept the latest version.",
                },
            ]}
        />
    );
}
