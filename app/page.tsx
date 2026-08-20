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
  title: {
    absolute: "FLAMES Calculator Online — Free Love Test by Name (2026)",
  },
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
    canonical: "https://www.flamecalculator.in",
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
      name: "What is a love calculator FLAMES game?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A love calculator FLAMES game is an interactive compatibility test that takes two names, removes matching letters, and counts down through the acronym F-L-A-M-E-S to reveal one of 6 relationship outcomes: Friends, Love, Affection, Marriage, Enemies, or Soulmates.",
      },
    },
    {
      "@type": "Question",
      name: "What is the full form of FLAMES in love calculator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The full form of FLAMES stands for Friends (F), Love (L), Affection (A), Marriage (M), Enemies (E), and Soulmates (S). In the classic 1990s school notebook edition, S stood for Siblings.",
      },
    },
    {
      "@type": "Question",
      name: "How accurate is the love calculator FLAMES?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The FLAMES love calculator is designed for fun, curiosity, and nostalgic entertainment. It uses a consistent mathematical letter-elimination formula rather than arbitrary random numbers, ensuring that the same two names always produce the exact same destiny result.",
      },
    },
    {
      "@type": "Question",
      name: "How does the love calculator FLAMES algorithm work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "First, all common letters shared between both names are crossed out in pairs. Second, the total count of remaining letters is calculated. Finally, that number is used to circularly count through F-L-A-M-E-S, eliminating one letter per round until only one destiny letter remains.",
      },
    },
    {
      "@type": "Question",
      name: "How to play love calculator FLAMES with names?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Simply enter your name and your crush's or partner's name in the calculator above. The tool automatically removes shared letters, counts the remainder, and walks you through the step-by-step circular elimination to display your result.",
      },
    },
    {
      "@type": "Question",
      name: "What does 'S' stand for in modern love calculator FLAMES?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In modern online versions, 'S' stands for Soulmates — representing a profound cosmic connection. In the original 1990s retro classroom game, 'S' stood for Siblings. You can switch between Classic and Modern modes on our calculator.",
      },
    },
    {
      "@type": "Question",
      name: "What does 'A' mean in the FLAMES test?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'A' stands for Affection — a tender, caring emotional bond characterized by warmth, mutual respect, and gentle fondness that goes beyond standard friendship.",
      },
    },
    {
      "@type": "Question",
      name: "Does the love calculator FLAMES provide a percentage score?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The traditional FLAMES game reveals one of 6 qualitative relationship destinies rather than a simple 0-100% percentage. However, our interactive calculator shows the exact letter counts, matching pairs, and step-by-step breakdown for maximum transparency.",
      },
    },
    {
      "@type": "Question",
      name: "Is this love calculator FLAMES 100% free and private?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, this love calculator flames tool is 100% free with unlimited tests. It requires zero sign-ups, no email addresses, and no personal data storage — your calculations stay private in your browser.",
      },
    },
    {
      "@type": "Question",
      name: "Can I share my love calculator FLAMES result with friends?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Once your calculation is complete, click 'Share Result' to generate a downloadable story card or copy a shareable link for WhatsApp, Instagram, TikTok, and Snapchat.",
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