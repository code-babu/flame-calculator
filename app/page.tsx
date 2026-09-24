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
import { AdsterraAd } from "@/components/AdsterraAd";

/* ─── Page-level metadata (only works in a Server Component) ─── */
export const metadata: Metadata = {
  title: {
    absolute: "FLAMES Calculator: Calculate FLAMES Online & Love Test by Name",
  },
  description:
    "Calculate FLAMES online with the authentic 90s love calculator. Enter two names for instant love compatibility percentage, letter elimination & relationship match.",
  keywords: [
    "flames",
    "flames calculator",
    "flames love calculator",
    "flames game",
    "flames game online",
    "flames childhood game",
    "flames full form",
    "flames paper game",
    "how to do flames",
    "flames calculator love",
    "flames calculator percentage",
    "flame app",
    "love flames by name",
    "love test by name",
    "flames online",
    "name compatibility game on paper",
    "flames 90s game",
    "how to play flames game",
    "play flames game online",
    "flames rules",
    "flames game full form",
    "flames online match",
    "sister calculator",
    "hate calculator",
    "what is the full form of flames",
    "what is a in flames",
    "flames percentage calculator",
    "how to find flames between two names",
    "true love flame",
  ],
  alternates: {
    canonical: "https://www.flamecalculator.in",
  },
  openGraph: {
    title: "FLAMES Calculator: Calculate FLAMES Online & Love Test by Name",
    description:
      "Calculate FLAMES online with the authentic 90s love calculator. Enter two names for instant love compatibility percentage, letter elimination & relationship match.",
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
    title: "FLAMES Calculator: Calculate FLAMES Online & Love Test by Name",
    description:
      "Calculate FLAMES online with the authentic 90s love calculator. Enter two names for instant love compatibility percentage, letter elimination & relationship match.",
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
  url: "https://www.flamecalculator.in",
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

/* ─── Structured Data: HowTo ─── */
const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Calculate FLAMES Compatibility by Name",
  description:
    "Step-by-step mathematical guide to playing and calculating FLAMES relationship compatibility using two names and circular letter elimination.",
  totalTime: "PT1M",
  tool: [
    {
      "@type": "HowToTool",
      name: "FLAMES Online Calculator or Pen & Paper",
    },
  ],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Write Down Both Names",
      text: "Write your name and your partner's or crush's name side by side in standard English letters.",
      url: "https://www.flamecalculator.in/#calculator",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Strike Out Common Letters",
      text: "Cross out every common letter that appears in both names in 1-to-1 matching pairs. If 'A' appears once in name 1 and twice in name 2, cross out one 'A' from each name.",
      url: "https://www.flamecalculator.in/#calculator",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Count the Remaining Uncut Letters",
      text: "Count the total number of remaining letters across both names that were not crossed out. Let this total count be N.",
      url: "https://www.flamecalculator.in/#calculator",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Cycle Through F-L-A-M-E-S",
      text: "Write down F-L-A-M-E-S (representing Friends, Love, Affection, Marriage, Enemies, Soulmates). Count up to N circularly from F, and eliminate the letter where the count lands.",
      url: "https://www.flamecalculator.in/#calculator",
    },
    {
      "@type": "HowToStep",
      position: 5,
      name: "Repeat Until One Letter Remains",
      text: "Continue counting circularly through the surviving letters starting from the letter immediately following the eliminated one, until only 1 letter remains. That final letter is your FLAMES destiny.",
      url: "https://www.flamecalculator.in/#calculator",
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

          {/* Ad slot 1: Native banner — blends with content flow */}
          <AdsterraAd
            format="native"
            scriptSrc="https://pl31487454.profitableratecpmnetwork.com/14c1629ec65c194cddddeb2e7a8ded9e/invoke.js"
            containerId="container-14c1629ec65c194cddddeb2e7a8ded9e"
            className="my-8 mx-auto max-w-4xl px-4"
          />

          <FlamesFullForm />
          <HowItWorks />

          {/* Ad slot 2: 300x250 rectangle — high-performing mid-content */}
          <AdsterraAd
            format="banner"
            atKey="0705ead32b29b0714bba240f1f1870ef"
            width={300}
            height={250}
            className="my-8 mx-auto"
          />

          <Meaning />
          <FlamesExamples />
          <FlamesHistory />

          {/* Ad slot 3: 728x90 leaderboard — desktop mid-content */}
          <AdsterraAd
            format="banner"
            atKey="e7d5eee1f08eed1236b9fd20fc012397"
            width={728}
            height={90}
            className="my-8 mx-auto hidden md:flex"
          />
          {/* Ad slot 3 mobile: 320x50 — mobile mid-content */}
          <AdsterraAd
            format="banner"
            atKey="0dea668074edc28414f780d4caf3c305"
            width={320}
            height={50}
            className="my-8 mx-auto md:hidden"
          />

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
              {
                title: "Time Calculator Online",
                description:
                  "Effortlessly calculate time differences, add or subtract durations, and convert between time formats with our online tool.",
                href: "/time-calculator-online",
              },
            ]}
          />

          {/* Ad slot 4: 300x250 before FAQ — users reading deep = high intent */}
          <AdsterraAd
            format="banner"
            atKey="0705ead32b29b0714bba240f1f1870ef"
            width={300}
            height={250}
            className="my-8 mx-auto"
          />

          <Faq />
          <CtaSection />
        </main>
      </div>
    </ClientShell>
  );
}