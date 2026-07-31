"use client";

import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { EditorialMarquee } from "@/components/EditorialMarquee";
import { SeoIntro } from "@/components/SeoIntro";
import { HowItWorks } from "@/components/HowItWorks";
import { Meaning } from "@/components/Meaning";
import { Faq } from "@/components/Faq";
import { CtaSection } from "@/components/CtaSection";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { Footer } from "@/components/Footer";

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "FLAMES Calculator",
  "applicationCategory": "EntertainmentApplication",
  "operatingSystem": "Web",
  "description": "Free online FLAMES Calculator for love compatibility, relationship fun, and name-based results.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "bestRating": "5",
    "worstRating": "1",
    "reviewCount": "120",
  },
};

function Home() {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>
      <div className="relative min-h-screen bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }}
        />
        <Toaster position="top-center" richColors />

        {/* <Header /> */}

        <main>
          <Hero />
          <EditorialMarquee />
          <SeoIntro />
          <HowItWorks />
          <Meaning />
          <RelatedToolsSection
            items={[
              {
                title: "True Love Test on Paper",
                description: "A step-by-step guide to the classic paper-based compatibility test and how it compares with the modern FLAMES experience.",
                href: "/true-love-test-on-paper",
              },
              // {
              //   title: "Flames Love Calculator Percentage",
              //   description: "Learn how the name-based result can be translated into a percentage style score with a playful twist.",
              //   href: "/flames-love-calculator-percentage",
              // },
              // {
              //   title: "Love Flames by Date of Birth",
              //   description: "Explore a birthday-based approach to compatibility and how it differs from name-based FLAMES results.",
              //   href: "/love-flames-by-date-of-birth",
              // },
            ]}
          />
          <Faq />
          <CtaSection />
        </main>

        {/* <Footer /> */}
      </div>
    </ReactLenis>
  );
}

export default Home;