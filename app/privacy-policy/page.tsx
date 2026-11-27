import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Learn how FLAMES Calculator protects your privacy, uses cookies, and complies with Google AdSense and analytics policies.",
    alternates: {
        canonical: "https://www.flamecalculator.in/privacy-policy",
        languages: {
            "en-US": "https://www.flamecalculator.in/privacy-policy",
            "en-IN": "https://www.flamecalculator.in/privacy-policy",
            "en-GB": "https://www.flamecalculator.in/privacy-policy",
            "x-default": "https://www.flamecalculator.in/privacy-policy",
        },
    },
};

export default function PrivacyPolicyPage() {
    return (
        <InfoPage
            currentHref="/privacy-policy"
            eyebrow="Privacy Policy"
            icon={<ShieldCheck size={16} strokeWidth={1.5} />}
            title="Transparent Data Practices & Privacy Protection"
            intro="At FLAMES Calculator (www.flamecalculator.in), we respect your privacy. This policy outlines how information is collected, how cookies and third-party advertising services operate, and how you retain complete control over your personal data."
            highlightTitle="Core Privacy Commitments"
            highlightBody="We prioritize user confidentiality across every calculator. Calculations run locally in your browser, no user profiles are created, and we comply with Google Publisher Policies."
            highlightBullets={[
                "Names entered for calculations are processed in-browser and never saved or sold",
                "No account registration or personal profile creation is required",
                "Clear disclosures regarding cookies, Google AdSense, and Google Analytics",
                "Full opt-out mechanisms available for personalized advertising",
            ]}
            sections={[
                {
                    title: "1. Calculator & Name Data Handling",
                    body: "The names and text inputs you submit to generate a FLAMES compatibility score are processed entirely on your device via client-side JavaScript. We do not transmit, log, store, or sell these names to any internal databases or third-party brokers. Once you close or refresh your browser tab, your inputs are cleared.",
                },
                {
                    title: "2. Google AdSense & Advertising Cookies",
                    body: "We display advertisements served by Google AdSense to support the free operation of this service. Google's program requires the following disclosures:",
                    bullets: [
                        "Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites across the internet.",
                        "Google's use of advertising cookies enables it and its partner network to serve tailored ads based on your visits to our site and other destinations online.",
                        "Users may opt out of personalized advertising at any time by visiting Google Ads Settings (google.com/settings/ads).",
                        "Alternatively, you can opt out of third-party vendors' use of cookies for personalized advertising by visiting aboutads.info/choices or optout.networkadvertising.org.",
                    ],
                },
                {
                    title: "3. Web Analytics & Log Data",
                    body: "We use Google Analytics (GA4) to understand general traffic trends, such as page views, device types, and geographical regions. This aggregated information contains no personally identifiable data and is used strictly to diagnose site health, optimize loading speeds, and improve user experience.",
                },
                {
                    title: "4. Cookies & Web Beacons",
                    body: "Cookies are small text files placed on your browser to record user preferences and session metrics. You have the right to accept or decline cookies through your browser settings. Disabling cookies may affect how certain dynamic features perform.",
                    bullets: [
                        "Essential Cookies: Required for core site layout and functionality.",
                        "Analytics Cookies: Help us measure visitor engagement anonymously.",
                        "Advertising Cookies: Used by Google and certified partners to serve relevant ads.",
                    ],
                },
                {
                    title: "5. Contact Form Submissions",
                    body: "If you contact our team via our Contact Us form or email biosstyle909@gmail.com, we receive only the name, email address, and message you provide. This information is used solely to respond to your inquiry or feedback and is never shared, rented, or repurposed for marketing lists.",
                },
                {
                    title: "6. GDPR & CCPA/CPRA Privacy Rights",
                    body: "Depending on your jurisdiction (such as the European Economic Area or California), you may have statutory rights regarding your personal information, including the right to request access, correction, or deletion, as well as the right to opt out of the sale or sharing of personal data. Since we do not sell personal data, these protections are natively respected.",
                },
                {
                    title: "7. Policy Updates & Contact",
                    body: "We may update this Privacy Policy periodically to maintain compliance with evolving privacy standards and ad network regulations. Revisions will be indicated with an updated date at the top of this page. If you have questions, email biosstyle909@gmail.com or reach out via our Contact page.",
                },
            ]}
        />
    );
}
