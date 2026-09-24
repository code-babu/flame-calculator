import type { Metadata } from "next";
import Script from "next/script";
import { Poppins, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Footer } from "./components/Footer";
import { Header } from "@/components/Header";
import { GlobalAds } from "@/components/GlobalAds";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const SITE_NAME = "FLAMES Calculator";
const SITE_URL = "https://www.flamecalculator.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "FLAMES Calculator: Calculate FLAMES Online & Love Test by Name",
    template: `%s | ${SITE_NAME}`,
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
    "flames online match",
    "love flames by name",
    "love calculator flames",
    "flames calculator by name",
    "love test by name",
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
    languages: {
      "en-IN": "/",
      "en": "/",
      "x-default": "/",
    },
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: "FLAMES Calculator: Calculate FLAMES Online & Love Test by Name",
    description:
      "Calculate FLAMES online with the authentic 90s love calculator. Enter two names for instant love compatibility percentage, letter elimination & relationship match.",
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
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "url": "https://www.flamecalculator.in/contact"
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.flamecalculator.in/#website",
      "url": "https://www.flamecalculator.in",
      "name": "FLAMES Calculator",
      "alternateName": [
        "FLAMES Love Calculator",
        "FLAMES Game Online",
        "FLAMES Calculator by Name",
        "Love Flames",
      ],
      "description":
        "Free online FLAMES relationship and love compatibility calculator by name.",
      "publisher": {
        "@id": "https://www.flamecalculator.in/#organization",
      },
      "potentialAction": [
        {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://www.flamecalculator.in/?name1={name1}&name2={name2}",
          },
          "query-input": [
            "required name=name1",
            "required name=name2",
          ],
        },
        {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://www.flamecalculator.in/?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      ],
      "inLanguage": "en-IN",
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
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XSFTEESF6G"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-XSFTEESF6G');
          `}
        </Script>
        <Header />
        {children}
        <GlobalAds />
        <Footer />
      </body>
    </html>
  );
}
