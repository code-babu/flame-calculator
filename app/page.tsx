import type { Metadata } from "next";
import { ClientShell } from "@/components/ClientShell";
import { Hero } from "@/components/Hero";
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
import { ToolsHubSection } from "@/components/ToolsHubSection";
import { SupportingGuidesSection } from "@/components/SupportingGuidesSection";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { AdSenseDisplay } from "@/components/ads";

/* ─── Page-level metadata (only works in a Server Component) ─── */
export const metadata: Metadata = {
  title: {
    absolute: "FLAMES Calculator: Calculate FLAMES Game Online [Love Test]",
  },
  description:
    "Calculate FLAMES online for free! Enter two names to test love compatibility with instant 90s letter elimination math, percentage score & relationship destiny.",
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
    languages: {
      "en-US": "https://www.flamecalculator.in",
      "en-IN": "https://www.flamecalculator.in",
      "en-GB": "https://www.flamecalculator.in",
      "x-default": "https://www.flamecalculator.in",
    },
  },
  openGraph: {
    title: "FLAMES Calculator: Calculate FLAMES Game Online [Love Test]",
    description:
      "Calculate FLAMES online for free! Enter two names to test love compatibility with instant 90s letter elimination math, percentage score & relationship destiny.",
    url: "https://www.flamecalculator.in",
    siteName: "FLAMES Calculator",
    locale: "en_US",
    alternateLocale: ["en_IN", "en_GB"],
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
    title: "FLAMES Calculator: Calculate FLAMES Game Online [Love Test]",
    description:
      "Calculate FLAMES online for free! Enter two names to test love compatibility with instant 90s letter elimination math, percentage score & relationship destiny.",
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
    {
      "@type": "Question",
      name: "Is the FLAMES game similar to MASH?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Both FLAMES and MASH (Mansion, Apartment, Shack, House) are iconic 1990s school paper games used to predict future romance and destiny. While MASH determines your future home, car, and spouse through elimination spirals, FLAMES uses letter cancellation math between two names to reveal compatibility.",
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

          {/* Slot 1: Below Calculator */}
          <AdSenseDisplay eager variant="top" className="my-8" />

          <TableOfContents />
          <SeoIntro />

          {/* Slot 2: After 2nd section */}
          <AdSenseDisplay className="my-8" />

          <FlamesFullForm />
          <HowItWorks />

          <Meaning />

          {/* Slot 3: After 4th section */}
          <AdSenseDisplay className="my-8" />

          <FlamesExamples />
          <FlamesHistory />

          <FlamesComparison />

          {/* Slot 4: After 6th section */}
          <AdSenseDisplay className="my-8" />

          <ToolsHubSection />
          <SupportingGuidesSection />

          <Faq />
          <CtaSection />
        </main>
      </div>
    </ClientShell>
  );
}