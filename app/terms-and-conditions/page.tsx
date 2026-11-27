import type { Metadata } from "next";
import { ScrollText } from "lucide-react";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
    title: "Terms and Conditions",
    description: "Read the terms of use, acceptable use policy, and legal agreements for FLAMES Calculator.",
    alternates: {
        canonical: "https://www.flamecalculator.in/terms-and-conditions",
        languages: {
            "en-US": "https://www.flamecalculator.in/terms-and-conditions",
            "en-IN": "https://www.flamecalculator.in/terms-and-conditions",
            "en-GB": "https://www.flamecalculator.in/terms-and-conditions",
            "x-default": "https://www.flamecalculator.in/terms-and-conditions",
        },
    },
};

export default function TermsAndConditionsPage() {
    return (
        <InfoPage
            currentHref="/terms-and-conditions"
            eyebrow="Terms & Conditions"
            icon={<ScrollText size={16} strokeWidth={1.5} />}
            title="Terms of Service & Usage Guidelines"
            intro="By accessing or using FLAMES Calculator (www.flamecalculator.in), its calculation tools, and its editorial guides, you agree to comply with and be bound by the following terms and conditions."
            highlightTitle="Summary of Key Terms"
            highlightBody="These terms protect both you as a visitor and our platform. By continuing to use the service, you agree to use our tools responsibly and for recreational purposes only."
            highlightBullets={[
                "All interactive tools and results are strictly for personal, non-commercial entertainment",
                "Users may not scrape, automate, or attempt to disrupt website infrastructure",
                "Content, algorithms, code, and branding are protected by copyright and intellectual property laws",
                "We provide the service 'as is' without warranties regarding specific compatibility outcomes",
            ]}
            sections={[
                {
                    title: "1. Acceptance of Terms",
                    body: "By visiting, browsing, or utilizing the computational tools on FLAMES Calculator, you affirm that you are of legal age to form a binding agreement or possess parental or guardian consent, and agree to adhere to these Terms & Conditions, our Privacy Policy, and our Disclaimer.",
                },
                {
                    title: "2. Permitted Use & Entertainment Nature",
                    body: "FLAMES Calculator is designed solely for lighthearted personal enjoyment, nostalgic education, and social recreation. You agree not to use the platform to harass, defame, impersonate, or infringe upon the rights of others.",
                    bullets: [
                        "Do not use algorithmic outputs to make life, emotional, marital, or financial decisions.",
                        "Do not share results maliciously to embarrass or harass any individual.",
                    ],
                },
                {
                    title: "3. Intellectual Property Rights",
                    body: "All text, design layouts, custom graphic icons, interface styling, code implementations, and branding on this website are the proprietary intellectual property of FLAMES Calculator. You may share screenshots or result cards for personal, non-commercial social sharing, provided attribution is retained.",
                },
                {
                    title: "4. Prohibited Activities",
                    body: "You agree not to engage in any activity that impairs or interferes with website operation, including automated scraping, bulk data extraction scripts, denial-of-service attempts, reverse engineering, or attempting unauthorized access to server endpoints.",
                },
                {
                    title: "5. Advertisements & Third-Party Content",
                    body: "The website may feature contextual advertisements provided by Google AdSense and other advertising networks. FLAMES Calculator does not endorse, verify, or assume responsibility for any third-party products, services, or claims displayed through programmatic ad slots.",
                },
                {
                    title: "6. Limitation of Liability",
                    body: "To the fullest extent permitted by applicable law, FLAMES Calculator and its operators shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your use of, or inability to use, this website or its results.",
                },
                {
                    title: "7. Modifications to Service and Terms",
                    body: "We reserve the right to revise or modify these Terms & Conditions at our discretion. Any changes will be posted to this page with an updated date. Continued use of the website following such changes constitutes acceptance of the revised terms.",
                },
                {
                    title: "8. Contact Information",
                    body: "For questions or concerns regarding these Terms & Conditions, please email biosstyle909@gmail.com or submit an inquiry via our Contact Us page.",
                },
            ]}
        />
    );
}
