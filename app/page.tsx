import type { Metadata } from "next";
import { ClientShell } from "@/components/ClientShell";
import { Hero } from "@/components/Hero";
import { EditorialMarquee } from "@/components/EditorialMarquee";
import { TableOfContents } from "@/components/TableOfContents";
import { SeoIntro } from "@/components/SeoIntro";
import { FlamesFullForm } from "@/components/FlamesFullForm";
import { HowItWorks } from "@/components/HowItWorks";
import { Meaning } from "@/components/Meaning";
import { FlamesExamples } from "@/components/FlamesExamples";
import { FlamesHistory } from "@/components/FlamesHistory";
import { FlamesComparison } from "@/components/FlamesComparison";
import { Faq } from "@/components/Faq";
import { CtaSection } from "@/components/CtaSection";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

/* ─── Page-level metadata (only works in a Server Component) ─── */
export const metadata: Metadata = {
  title: "FLAMES Calculator Online — Free Love & Relationship Test by Name (2026)",
  description:
    "Free FLAMES Calculator ❤️ Enter two names, get instant compatibility results. Step-by-step letter breakdown, 6 outcomes, no sign-up. Try now!",
  keywords: [
    "flames calculator",
    "flames calculator online",
    "love calculator flames",
    "flames calculator by name",
    "flames game online",
    "flames love calculator",
    "relationship calculator",
    "love compatibility calculator",
    "name compatibility test",
    "flames online",
    "flames meaning",
    "flames full form",
    "flame full form",
    "what does flames stand for",
    "how to play flames",
    "true love test",
  ],
  alternates: {
    canonical: "/",
  },
};

/* ─── Structured Data: WebApplication (AggregateRating removed) ─── */
const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "FLAMES Calculator",
  url: "https://www.flamecalculator.in",
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "All modern web browsers",
  browserRequirements: "Requires JavaScript. Requires HTML5.",
  description:
    "Free online FLAMES Calculator for relationship compatibility, love matching, and step-by-step mathematical name breakdown.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

/* ─── Structured Data: Game (NEW — tells Google this is a game) ─── */
const gameSchema = {
  "@context": "https://schema.org",
  "@type": "Game",
  name: "FLAMES Game",
  alternateName: ["FLAMES Calculator", "FLAMES Game Online"],
  description:
    "Play the classic FLAMES game online for free. Enter two names to get a quick relationship compatibility result: Friends, Love, Affection, Marriage, Enemies, or Soulmates.",
  url: "https://www.flamecalculator.in",
  genre: ["Casual", "Word Game", "Relationship Game"],
  gamePlatform: ["Web Browser"],
  numberOfPlayers: {
    "@type": "QuantitativeValue",
    minValue: 1,
    maxValue: 2,
  },
  playMode: "SinglePlayer",
  inLanguage: "en",
  author: {
    "@type": "Organization",
    name: "FLAMES Calculator",
    url: "https://www.flamecalculator.in",
  },
  isAccessibleForFree: true,
};

/* ─── Structured Data: HowTo ─── */
const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Calculate FLAMES Relationship Compatibility by Name",
  description:
    "Step-by-step guide to calculating your FLAMES result using two names and the classic circular elimination algorithm.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Enter Both Names",
      text: "Type your name and your partner's or crush's name into the input fields.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Cancel Common Shared Letters",
      text: "Cross out every letter that appears in both names in matching pairs.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Count Remaining Letters",
      text: "Add up the total number of leftover letters across both names.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Cycle Through F-L-A-M-E-S",
      text: "Count through the acronym letters F-L-A-M-E-S circularly and strike out the letter where the count ends. Repeat until a single letter remains.",
    },
  ],
};

/* ─── Structured Data: FAQPage ─── */
const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a FLAMES calculator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A FLAMES calculator is a popular relationship compatibility game that takes two names, eliminates common letters, and determines a relationship outcome: Friends, Love, Affection, Marriage, Enemies, or Soulmates (or Siblings).",
      },
    },
    {
      "@type": "Question",
      name: "What is the full form of FLAMES?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The full form of FLAMES is Friends, Love, Affection, Marriage, Enemies, and Soulmates. In the classic 90s school version, S stood for Siblings.",
      },
    },
    {
      "@type": "Question",
      name: "How accurate is the FLAMES game?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "FLAMES is a lighthearted, nostalgic game designed for entertainment, curiosity, and fun conversation rather than scientific relationship analysis.",
      },
    },
    {
      "@type": "Question",
      name: "How does the FLAMES calculation algorithm work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Common letters in both names are removed pair by pair. The remaining letter count is used to count circularly through F-L-A-M-E-S, eliminating one letter per round until the final destiny letter remains.",
      },
    },
    {
      "@type": "Question",
      name: "How to play FLAMES with names?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Write down two names, cross out common letters one pair at a time, count the remaining letters, then use that count to cycle through F-L-A-M-E-S, removing one letter each round until one letter survives.",
      },
    },
    {
      "@type": "Question",
      name: "Can I calculate FLAMES between two names?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, enter both names in the calculator at the top of the page. The algorithm will instantly cancel common letters, count the remainder, and cycle through F-L-A-M-E-S to reveal your result.",
      },
    },
    {
      "@type": "Question",
      name: "What does S mean in FLAMES?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In modern versions S stands for Soulmates — a cosmic connection. In the original 1990s school version, S stood for Siblings.",
      },
    },
    {
      "@type": "Question",
      name: "What does A mean in FLAMES?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A stands for Affection — a gentle, caring bond characterized by emotional warmth, tender fondness, and genuine closeness.",
      },
    },
    {
      "@type": "Question",
      name: "What does each FLAMES letter stand for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "F stands for Friends, L for Love, A for Affection, M for Marriage, E for Enemies, and S for Soulmates (or Siblings in the classic 90s school game).",
      },
    },
    {
      "@type": "Question",
      name: "Does the FLAMES calculator give a percentage?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The traditional FLAMES game gives one of six relationship outcomes, not a percentage. Our calculator shows a step-by-step mathematical breakdown of how the result was determined.",
      },
    },
    {
      "@type": "Question",
      name: "Is this online FLAMES calculator free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, our FLAMES calculator is 100% free with unlimited calculations, zero sign-ups, and instant social sharing.",
      },
    },
  ],
};

/* ─── Structured Data: BreadcrumbList (NEW) ─── */
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.flamecalculator.in",
    },
  ],
};

/* ─── Server-Rendered Home Page ─── */
export default function Home() {
  return (
    <ClientShell>
      <div className="relative min-h-screen bg-background">
        {/* Structured data rendered on the server — always visible to crawlers */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(gameSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        <Analytics />
        <SpeedInsights />

        <main>
          <Hero />
          <EditorialMarquee />
          <TableOfContents />
          <SeoIntro />
          <FlamesFullForm />
          <HowItWorks />
          <Meaning />
          <FlamesExamples />
          <FlamesHistory />
          <FlamesComparison />
          <RelatedToolsSection
            items={[
              {
                title: "FLAMES Full Form & Acronym Guide",
                description:
                  "Understand what every letter in FLAMES stands for, classic vs modern interpretations, and relationship outcomes.",
                href: "/flames-full-form",
              },
              {
                title: "How to Play FLAMES with Names",
                description:
                  "Step-by-step tutorial on calculating FLAMES on paper, cancelling common letters, and circular counting.",
                href: "/how-to-play-flames",
              },
              {
                title: "FLAMES Game Online (Free Match)",
                description:
                  "Play the classic FLAMES relationship game online with instant calculation and shareable story cards.",
                href: "/flames-game-online",
              },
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
    </ClientShell>
  );
}