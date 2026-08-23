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
    absolute: "FLAMES Calculator Online — Free Love Test & Game by Name (2026)",
  },
  description:
    "Free FLAMES Calculator ❤️ Enter two names to check love compatibility, percentage breakdown, and 6 relationship outcomes. Fast, accurate, and 100% private!",
  keywords: [
    "flames",
    "flames game",
    "flames childhood game",
    "flames full form",
    "flames paper game",
    "how to do flames",
    "flame app",
    "flames online",
    "name compatibility game on paper",
    "flames 90s game",
    "flames calculator love",
    "flames calculator percentage",
    "how to play flames game",
    "flames game full form",
    "flames hope camel",
    "love flames by name",
    "flames calculator online",
    "flames love game",
    "jayshree online marriage and friendship",
    "true love flame",
    "flames website",
    "what is flames game",
    "what is the full form of flames",
    "flames game online",
    "how to flames",
    "is flames game true",
    "true love game with names",
    "what is a in flames",
    "flames full form game",
    "flames game code",
    "flames generator",
    "flames online match",
    "flames rules",
    "friendship calculator flames",
    "how to check flames",
    "play flames game online",
    "sister calculator",
    "falmes",
    "flames name game",
    "hate calculator",
    "how to find flames",
    "a in flames",
    "flames calculator true",
    "full form of flames game",
    "love flames by astrology",
    "what is flames in love",
    "best flames",
    "flames abbreviation",
    "flames percentage calculator",
    "how to find flames between two names",
    "how to play flames game on paper",
    "love name game",
  ],
  alternates: {
    canonical: "https://www.flamecalculator.in",
  },
};

/* ─── Structured Data: Game (tells Google this is a game) ─── */
const gameSchema = {
  "@context": "https://schema.org",
  "@type": "Game",
  name: "FLAMES Game",
  alternateName: [
    "FLAMES Calculator",
    "FLAMES Game Online",
    "FLAMES Love Calculator",
    "FLAMES Childhood Game",
    "FLAMES Percentage Calculator",
    "Love Flames by Name",
  ],
  description:
    "Play the classic FLAMES game online for free. Enter two names to get a quick relationship compatibility result: Friends, Love, Affection, Marriage, Enemies, or Soulmates.",
  url: "https://www.flamecalculator.in",
  genre: ["Casual", "Word Game", "Relationship Game", "Love Compatibility Game"],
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
    "Step-by-step guide to calculating your FLAMES result using two names and the classic circular elimination algorithm on paper or online.",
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
      name: "What is the FLAMES game and how does the calculator work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The FLAMES game is a legendary name compatibility test. It cancels matching letters between two names, counts the leftover total, and cycles through the 6-letter acronym F-L-A-M-E-S to determine whether a pair is destined for Friends, Love, Affection, Marriage, Enemies, or Soulmates.",
      },
    },
    {
      "@type": "Question",
      name: "What is the full form of FLAMES?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The full form of FLAMES stands for Friends (F), Love (L), Affection (A), Marriage (M), Enemies (E), and Soulmates (S). In the original 1990s school notebook paper version, S traditionally stood for Siblings.",
      },
    },
    {
      "@type": "Question",
      name: "What is 'A' in FLAMES?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'A' in FLAMES stands for Affection — representing gentle emotional safety, tender fondness, and mutual caring that goes beyond standard platonic friendship.",
      },
    },
    {
      "@type": "Question",
      name: "Is the FLAMES game true and accurate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The FLAMES game is a deterministic mathematical game designed for entertainment, nostalgia, and curiosity. While it reliably produces the exact same outcome for the same two names, true relationship success depends on open communication, mutual respect, and shared values.",
      },
    },
    {
      "@type": "Question",
      name: "How to play the FLAMES game on paper?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Write both names side by side. Cross out all common letters in pairs. Count the remaining uncrossed letters (N). Write the word F-L-A-M-E-S, count up to N circularly, and strike out the letter where the count ends. Repeat until a single letter remains.",
      },
    },
    {
      "@type": "Question",
      name: "Can the FLAMES calculator give a love percentage score?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "While traditional FLAMES outputs 6 qualitative relationship destinies, you can convert your result to standard percentage benchmarks: Soulmates (100%), Love (90%), Marriage (85%), Affection (75%), Friends (65%), and Enemies (35%).",
      },
    },
    {
      "@type": "Question",
      name: "What were the 90s school games FLAMES, HOPE, and CAMEL?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In 1990s school classrooms, FLAMES was part of a popular trio of paper games alongside HOPE (Hate, Order, Passion, Enemy) and CAMEL. FLAMES became the undisputed global favorite due to its 6-letter modular elimination formula.",
      },
    },
    {
      "@type": "Question",
      name: "Why is 'E' in FLAMES sometimes called the 'hate calculator'?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'E' stands for Enemies. In schoolyard banter, the outcome was playfully nicknamed the 'hate calculator' or rival test, though it often humorously hints at fiery tension and magnetic opposites.",
      },
    },
    {
      "@type": "Question",
      name: "What does 'S' stand for in modern vs classic FLAMES?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In modern online calculators, 'S' represents Soulmates (destined cosmic connection). In the classic retro paper game, 'S' stood for Siblings (also known as the sister calculator). Our tool allows you to toggle both modes!",
      },
    },
    {
      "@type": "Question",
      name: "Is this FLAMES calculator 100% free and private?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, our FLAMES love calculator is 100% free with unlimited tests. Calculations run directly in your browser without requiring sign-ups, emails, or personal data logging.",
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