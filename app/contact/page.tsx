import { ContactUsPage } from "@/components/ContactUsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Reach out to the Flames Calculator team for feedback, support, or questions.",
    alternates: {
        canonical: "https://www.flamecalculator.in/contact",
    },
};

export default function ContactPage() {
    return <ContactUsPage />;
}
