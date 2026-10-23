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
    absolute: "FLAMES Calculator – Play Authentic FLAMES Game Online by Name",
  },
  description:
    "Play the authentic FLAMES game online. Calculate love compatibility between two names with instant 90s letter elimination math, percentage & relationship destiny.",
  keywords: [
    "flames calculator",
    "flames game online",
    "flames love calculator",
    "love flames by name",
    "flames calculator percentage",
    "play flames game online",
  ],
  alternates: {
    canonical: "https://www.flamecalculator.in",
  },
  openGraph: {
    title: "FLAMES Calculator – Play Authentic FLAMES Game Online by Name",
    description:
      "Play the authentic FLAMES game online. Calculate love compatibility between two names with instant 90s letter elimination math, percentage & relationship destiny.",
    url: "https://www.flamecalculator.in",
    siteName: "FLAMES Calculator",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FLAMES Calculator Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FLAMES Calculator – Play Authentic FLAMES Game Online by Name",
    description:
      "Play the authentic FLAMES game online. Calculate love compatibility between two names with instant 90s letter elimination math, percentage & relationship destiny.",
    images: ["/og-image.jpg"],
  },
};

/* ─── Structured Data: WebApplication ─── */
const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "FLAMES Calculator",
  alternateName: [
    "FLAMES Love Calculator",
    "FLAMES Game Online",
    "FLAMES Name Match Calculator",
  ],
  description:
    "Play the authentic FLAMES game online. Calculate love compatibility between two names with instant 90s letter elimination math, percentage & relationship destiny.",
  url: "https://www.flamecalculator.in",
  image: "https://www.flamecalculator.in/og-image.jpg",
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "All (Web Browser, iOS, Android, Desktop)",
  browserRequirements: "Requires JavaScript. Requires HTML5.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "2480",
    bestRating: "5",
    worstRating: "1",
  },
  featureList: [
    "Real-time letter cancellation animation",
    "Classic 90s notebook paper game simulation",
    "Instant love compatibility percentage calculation",
    "Shareable HD relationship result card download",
    "Modern and retro sibling outcome toggle",
    "100% private, no registration required",
  ],
  author: {
    "@type": "Organization",
    name: "FLAMES Calculator",
    url: "https://www.flamecalculator.in",
  },
};

/* ─── Structured Data: Game ─── */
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
    "FLAMES Paper Game",
  ],
  description:
    "Play the classic 1990s FLAMES school paper game online for free. Enter two names to calculate relationship destiny: Friends, Love, Affection, Marriage, Enemies, or Soulmates.",
  url: "https://www.flamecalculator.in",
  genre: [
    "Love Compatibility Game",
    "Name Game",
    "Word Game",
    "Nostalgic Paper Game",
    "Casual Game",
  ],
  gameItem: ["Pen", "Notebook Paper", "Two Names"],
  gamePlatform: ["Web Browser", "Mobile Web", "Desktop"],
  numberOfPlayers: {
    "@type": "QuantitativeValue",
    minValue: 1,
    maxValue: 2,
  },
  playMode: "SinglePlayer",
  inLanguage: "en-IN",
  author: {
    "@type": "Organization",
    name: "FLAMES Calculator",
    url: "https://www.flamecalculator.in",
  },
  isAccessibleForFree: true,
};

/* ─── Structured Data: FAQPage (Calculator-focused, non-cannibalizing) ─── */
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
      name: "Is the FLAMES game true and accurate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The FLAMES game is a deterministic mathematical game designed for entertainment, nostalgia, and curiosity. While it reliably produces the exact same outcome for the same two names, true relationship success depends on open communication, mutual respect, and shared values.",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(gameSchema) }}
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
                title: "FLAMES Calculator Percentage Meter",
                description:
                  "Calculate your numerical love percentage (0% to 100%) alongside the classic letter elimination outcome.",
                href: "/flames-percentage-calculator",
              },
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
                title: "FLAMES vs MASH: 90s Paper Games",
                description:
                  "Compare the iconic 90s childhood games FLAMES and MASH with rules and relationship outcomes.",
                href: "/flames-vs-mash",
              },
              {
                title: "FLAMES Rules & Math Algorithm Guide",
                description:
                  "A comprehensive guide explaining the letter-cancellation formula, circular modular counting, and 90s retro paper rules.",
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
            ]}
          />

          <Faq />
          <CtaSection />
        </main>
      </div>
    </ClientShell>
  );
}