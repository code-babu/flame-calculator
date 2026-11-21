import { ContactUsPage } from "@/components/ContactUsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Reach out to the Flames Calculator team for feedback, support, or questions.",
    alternates: {
        canonical: "https://www.flamecalculator.in/contact",
        languages: {
            "en-US": "https://www.flamecalculator.in/contact",
            "en-IN": "https://www.flamecalculator.in/contact",
            "en-GB": "https://www.flamecalculator.in/contact",
            "x-default": "https://www.flamecalculator.in/contact",
        },
    },
};

export default function ContactPage() {
    return <ContactUsPage />;
}
