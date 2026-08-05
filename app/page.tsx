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
import { SpeedInsights } from "@vercel/speed-insights/next"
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
        <SpeedInsights />
        <Toaster position="top-center" richColors />


        <main>
          <Hero />
          <EditorialMarquee />
          <SeoIntro />
          <HowItWorks />
          <Meaning />
          <RelatedToolsSection
            items={[
              {
                title: "FLAMES Calculator Guide",
                description: "A comprehensive guide to understanding the FLAMES calculator, its origins, and how to use it effectively for fun and entertainment.",
                href: "/flames-calculator-guide",
              },
              {
                title: "True Love Test on Paper",
                description: "A step-by-step guide to the classic paper-based compatibility test and how it compares with the modern FLAMES experience.",
                href: "/true-love-test-on-paper",
              },
              {
                title: "Retro Name Compatibility Games",
                description: "Relive the nostalgic charm of paper-and-pen romance games with classic FLAMES, MASH, and love-percentage methods.",
                href: "/name-compatibility-game",
              },
              {
                title: "Time Calculator Online",
                description: "Effortlessly calculate time differences, add or subtract durations, and convert between time formats with our free online time calculator.",
                href: "/time-calculator-online",
              },
              {
                title: "Name Matching for Marriage",
                description: "Discover the art of name matching for marriage compatibility and how it can enhance your romantic journey.",
                href: "/name-matching-for-marriage",
              },
              {
                title: "Gun Milan Horoscope Matching for Marriage",
                description: "Discover the art of gun milan in marriage astrology. Explore horoscope matching, including online methods, to ensure marital harmony and compatibility.",
                href: "/gun-milan",
              },
              {
                title: "Engage with a Fun Friendship Quiz for WhatsApp",
                description: "Discover how to create a fun and engaging friendship quiz for WhatsApp, strengthen connections, and spark laughter with your friends. Dive into quiz formats, and questions, and explore popular BFF tests in this ultimate guide.",
                href: "/friendship-quiz-for-whatsapp",
              },
              {
                title: "Best Friend test Questions",
                description: "Discover the ultimate guide to best friend test questions that strengthen bonds and spark meaningful conversations.",
                href: "/best-friend-test-questions",
              }
            ]}
          />
          <Faq />
          <CtaSection />
        </main>

      </div>
    </ReactLenis>
  );
}

export default Home;