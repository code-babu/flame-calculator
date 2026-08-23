import type { Metadata } from "next";
import { Poppins, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Footer } from "./components/Footer";
import { Header } from "@/components/Header";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const SITE_NAME = "FLAMES Calculator";
const SITE_URL = "https://www.flamecalculator.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "FLAMES Calculator - Free Love & Relationship Calculator by Name",
    template: `%s | ${SITE_NAME}`,
  },

  description:
    "Use our free FLAMES Calculator to discover your relationship compatibility by name. Instant love matching, step-by-step mathematical breakdown, and deep relationship insights.",

  keywords: [
    "flames",
    "flames calculator",
    "flames game",
    "flames game online",
    "flames childhood game",
    "flames full form",
    "flames paper game",
    "how to do flames",
    "flames calculator love",
    "flames calculator percentage",
    "flames online match",
    "love flames by name",
    "love calculator flames",
    "flames calculator by name",
    "relationship calculator",
    "love compatibility calculator",
    "name compatibility test",
    "flames online",
    "flames website",
    "true love test",
  ],

  applicationName: SITE_NAME,

  authors: [
    {
      name: "FLAMES Calculator Editorial Team",
      url: SITE_URL,
    },
  ],

  creator: "FLAMES Calculator",
  publisher: "FLAMES Calculator",
  category: "Entertainment",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "FLAMES Calculator Online — Free Love & Relationship Test by Name",
    description:
      "Calculate your FLAMES compatibility online for free. Step-by-step mathematical breakdown, 6 outcomes, no registration required!",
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
    title: "FLAMES Calculator Online — Free Love & Relationship Test by Name",
    description:
      "Discover your FLAMES relationship destiny online. Free, fast, fun, and step-by-step letter breakdown.",
    images: ["/og-image.jpg"],
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

const rootStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.flamecalculator.in/#organization",
      "name": "FLAMES Calculator",
      "url": "https://www.flamecalculator.in",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.flamecalculator.in/apple-touch-icon.png",
        "width": 180,
        "height": 180,
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.flamecalculator.in/#website",
      "url": "https://www.flamecalculator.in",
      "name": "FLAMES Calculator",
      "description":
        "Free online FLAMES relationship and love compatibility calculator by name.",
      "publisher": {
        "@id": "https://www.flamecalculator.in/#organization",
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://www.flamecalculator.in/?name1={name1}&name2={name2}",
        },
        "query-input": [
          {
            "@type": "PropertyValueSpecification",
            "valueRequired": true,
            "valueName": "name1",
          },
          {
            "@type": "PropertyValueSpecification",
            "valueRequired": true,
            "valueName": "name2",
          },
        ],
      },
      "inLanguage": "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootStructuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-inter bg-background text-foreground selection:bg-pink-500 selection:text-white">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
