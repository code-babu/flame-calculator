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

        <Header />

        <main>
          <Hero />
          <EditorialMarquee />
          <SeoIntro />
          <HowItWorks />
          <Meaning />
          <Faq />
          <CtaSection />
        </main>

        <Footer />
      </div>
    </ReactLenis>
  );
}

export default Home;