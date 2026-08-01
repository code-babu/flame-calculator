import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "See how Flames Calculator handles your information and keeps the experience private.",
    alternates: {
        canonical: "https://www.flamecalculator.in/privacy-policy",
    },
};

export default function PrivacyPolicyPage() {
    return (
        <InfoPage
            eyebrow="Privacy policy"
            icon={<ShieldCheck size={16} />}
            title="Your names stay personal, and your experience stays simple."
            intro="Flames Calculator is built to be lightweight and respectful of your privacy. The calculator itself runs in your browser, and we do not require an account or personal profile to use it."
            highlightTitle="What we collect"
            highlightBody="We do not store your names for the calculator experience. The only personal information we may receive is through the contact form when you choose to reach out to us."
            highlightBullets={[
                "Calculator inputs are handled locally in the browser",
                "No account sign-up or personal profile is required",
                "Contact messages are sent only when you choose to contact us",
            ]}
            sections={[
                {
                    title: "Calculator privacy",
                    body: "The names you enter to generate a FLAMES result are not saved by the site or shared with third parties as part of the main calculator flow.",
                },
                {
                    title: "Contact form",
                    body: "If you use the contact form, we receive your name, email address, and message so we can reply. That information is sent through our email service to help us respond to your request.",
                    bullets: [
                        "We only use your contact details to reply to your message",
                        "We do not sell or share your contact information for marketing purposes",
                    ],
                },
                {
                    title: "Your choices",
                    body: "You can always choose not to submit a message. If you have questions about privacy or would like to follow up, you can contact us directly through the site.",
                },
            ]}
        />
    );
}
