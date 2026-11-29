import type { Metadata } from "next";
import Script from "next/script";
import { DM_Sans, Newsreader, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "./components/Footer";
import { Header } from "@/components/Header";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const SITE_NAME = "FLAMES Calculator";
const SITE_URL = "https://www.flamecalculator.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "FLAMES Calculator – Play Authentic FLAMES Game Online by Name",
    template: `%s | ${SITE_NAME}`,
  },

  description:
    "Play the authentic FLAMES game online. Calculate love compatibility between two names with instant 90s letter elimination math, percentage & relationship destiny.",

  keywords: [
    "flames calculator",
    "flames game online",
    "flames love calculator",
    "flames full form",
    "how to play flames",
    "flames percentage",
  ],

  applicationName: SITE_NAME,

    authors: [
    {
      name: "Danish Khan",
      url: `${SITE_URL}/author/danish-khan`,
    },
    {
      name: "FLAMES Calculator Editorial Team",
      url: `${SITE_URL}/about`,
    },
  ],

  creator: "Danish Khan",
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
      "en-US": "/",
      "en-IN": "/",
      "en-GB": "/",
      "en": "/",
      "x-default": "/",
    },
    types: {
      "application/rss+xml": "/pinterest-feed.xml",
    },
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    alternateLocale: ["en_IN", "en_GB"],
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
        "email": "biosstyle909@gmail.com",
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
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${newsreader.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head suppressHydrationWarning>
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://googleads.g.doubleclick.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://tpc.googlesyndication.com" />
        {/* Google AdSense: native <script> inside <head> without data-nscript attribute */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1846137430180625"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col font-inter bg-background text-foreground selection:bg-[#be185d] selection:text-white">
        <script
          id="root-schema-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootStructuredData) }}
        />
        {/* Google Tag Manager (gtm.js) */}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-K27BX5F4"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zimabk9x91");
          `}
        </Script>
        <Header />
        {children}
        <Footer />

        {/* Floating WhatsApp Channel Button */}
        <a
          href="https://whatsapp.com/channel/0029VbEecG11CYoRfIaC0R0h"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Join our WhatsApp Channel"
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-rose-200/25 bg-[#be185d] text-white shadow-md transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#9f1239] active:scale-[0.97]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
          >
            <path d="M12.01 2.004c-5.502 0-9.98 4.478-9.98 9.98 0 1.762.464 3.482 1.345 5.01L2.004 22l5.127-1.343a9.92 9.92 0 0 0 4.879 1.272h.004c5.502 0 9.98-4.478 9.98-9.98 0-2.666-1.038-5.174-2.925-7.06A9.914 9.914 0 0 0 12.01 2.004zm0 18.258h-.003a8.27 8.27 0 0 1-4.218-1.153l-.302-.18-3.136.822.837-3.056-.197-.314a8.238 8.238 0 0 1-1.265-4.397c0-4.57 3.718-8.288 8.288-8.288 2.213 0 4.294.862 5.86 2.427a8.23 8.23 0 0 1 2.424 5.858c0 4.57-3.718 8.289-8.288 8.289zm4.542-6.198c-.249-.125-1.474-.728-1.703-.811-.228-.083-.395-.125-.561.125-.166.249-.644.811-.79 1-.145.187-.291.208-.54.083-.25-.125-1.054-.388-2.008-1.239-.742-.662-1.243-1.48-1.389-1.73-.145-.249-.016-.384.109-.508.113-.112.25-.291.374-.437.125-.145.166-.25.249-.416.083-.166.042-.312-.02-.437-.063-.125-.562-1.352-.77-1.85-.203-.486-.41-.42-.562-.428l-.478-.008c-.166 0-.437.062-.666.312-.229.249-.873.853-.873 2.08 0 1.228.894 2.413 1.019 2.58.125.166 1.76 2.688 4.263 3.769.596.257 1.061.41 1.424.526.598.19 1.143.163 1.573.099.479-.071 1.474-.603 1.682-1.185.208-.582.208-1.081.145-1.185-.062-.104-.229-.166-.478-.291z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
