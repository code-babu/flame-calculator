"use client";

import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";
import { Hero } from "@/components/Hero";
import { EditorialMarquee } from "@/components/EditorialMarquee";
import { SeoIntro } from "@/components/SeoIntro";
import { HowItWorks } from "@/components/HowItWorks";
import { Meaning } from "@/components/Meaning";
import { Faq } from "@/components/Faq";
import { CtaSection } from "@/components/CtaSection";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next"

const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "FLAMES Calculator",
  "url": "https://www.flamecalculator.in",
  "applicationCategory": "EntertainmentApplication",
  "operatingSystem": "All modern web browsers",
  "browserRequirements": "Requires JavaScript. Requires HTML5.",
  "description":
    "Free online FLAMES Calculator for relationship compatibility, love matching, and step-by-step mathematical name breakdown.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "bestRating": "5",
    "worstRating": "1",
    "ratingCount": "1420",
  },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Calculate FLAMES Relationship Compatibility by Name",
  "description":
    "Step-by-step guide to calculating your FLAMES result using two names and the classic circular elimination algorithm.",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Enter Both Names",
      "text": "Type your name and your partner's or crush's name into the input fields.",
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Cancel Common Shared Letters",
      "text": "Cross out every letter that appears in both names in matching pairs.",
    },
    {
      "@type": "HowToStep",
      "position": 3,
      "name": "Count Remaining Letters",
      "text": "Add up the total number of leftover letters across both names.",
    },
    {
      "@type": "HowToStep",
      "position": 4,
      "name": "Cycle Through F-L-A-M-E-S",
      "text": "Count through the acronym letters F-L-A-M-E-S circularly and strike out the letter where the count ends. Repeat until a single letter remains.",
    },
  ],
};

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is a FLAMES calculator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A FLAMES calculator is a popular relationship compatibility game that takes two names, eliminates common letters, and determines a relationship outcome: Friends, Love, Affection, Marriage, Enemies, or Soulmates (or Siblings).",
      },
    },
    {
      "@type": "Question",
      "name": "How accurate is the FLAMES game?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "FLAMES is a lighthearted, nostalgic game designed for entertainment, curiosity, and fun conversation rather than scientific relationship analysis.",
      },
    },
    {
      "@type": "Question",
      "name": "How does the FLAMES calculation algorithm work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Common letters in both names are removed pair by pair. The remaining letter count is used to count circularly through F-L-A-M-E-S, eliminating one letter per round until the final destiny letter remains.",
      },
    },
    {
      "@type": "Question",
      "name": "What does each FLAMES letter stand for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "F stands for Friends, L for Love, A for Affection, M for Marriage, E for Enemies, and S for Soulmates (or Siblings in the classic 90s school game).",
      },
    },
    {
      "@type": "Question",
      "name": "Is this online FLAMES calculator free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, our FLAMES calculator is 100% free with unlimited calculations, zero sign-ups, and instant social sharing.",
      },
    },
  ],
};

function Home() {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>
      <div className="relative min-h-screen bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
        />

        <Analytics />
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
                title: "FLAMES Calculator Complete Guide",
                description:
                  "A comprehensive guide to understanding the FLAMES calculator, its mathematical origins, rules, and how to use it effectively.",
                href: "/flames-calculator-guide",
              },
              {
                title: "Retro Name Compatibility Games",
                description:
                  "Relive the nostalgic charm of paper-and-pen romance games with classic FLAMES, MASH, and love-percentage methods.",
                href: "/name-compatibility-game",
              },
              {
                title: "True Love Test on Paper",
                description:
                  "A step-by-step guide to the classic paper-based compatibility test and how it compares with modern online calculations.",
                href: "/true-love-test-on-paper",
              },
              {
                title: "Name Matching for Marriage",
                description:
                  "Discover the art of name matching for marriage compatibility and how naming traditions shape romantic relationships.",
                href: "/name-matching-for-marriage",
              },
              {
                title: "Gun Milan Horoscope Matching for Marriage",
                description:
                  "Explore the Ashtakoota 36-guna horoscope matching system in Vedic astrology to assess marital harmony.",
                href: "/gun-milan",
              },
              {
                title: "Friendship Quiz for WhatsApp",
                description:
                  "Create fun and engaging friendship quizzes for WhatsApp to strengthen connections and test your BFF bond.",
                href: "/friendship-quiz-for-whatsapp",
              },
              {
                title: "Best Friend Test Questions",
                description:
                  "The ultimate curated list of best friend test questions that spark meaningful conversations and memorable moments.",
                href: "/best-friend-test-questions",
              },
              {
                title: "Time Calculator Online",
                description:
                  "Effortlessly calculate time differences, add or subtract durations, and convert between time formats with our online tool.",
                href: "/time-calculator-online",
              },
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