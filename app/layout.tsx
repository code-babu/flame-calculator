import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "./components/Footer";
import { Header } from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_NAME = "FLAMES Calculator";
const SITE_URL = "https://www.flamecalculator.in/";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "FLAMES Calculator - Free Love & Relationship Calculator by Name",
    template: `%s | ${SITE_NAME}`,
  },

  description:
    "Use our free FLAMES Calculator to discover your relationship by name. Try the classic FLAMES love calculator online, learn how the FLAMES game works, and instantly calculate your result.",

  keywords: [
    "flames calculator",
    "love calculator flames",
    "flames calculator by name",
    "flames game",
    "flames love calculator",
    "relationship calculator",
    "love compatibility calculator",
    "name compatibility",
    "flames online",
    "flames meaning",
  ],

  applicationName: SITE_NAME,

  authors: [
    {
      name: "FLAMES Calculator",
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
    title: "FLAMES Calculator - Free Love & Relationship Calculator by Name",
    description:
      "Calculate your FLAMES relationship instantly using names. Fast, free, mobile-friendly, and fun!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FLAMES Calculator",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "FLAMES Calculator - Free Love Calculator by Name",
    description:
      "Discover your FLAMES relationship online. Free, fast, and fun.",
    images: ["/og-image.jpg"],
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
