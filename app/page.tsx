"use client";

import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { EditorialMarquee } from "@/components/EditorialMarquee";
import { SeoIntro } from "@/components/SeoIntro";
import { HowItWorks } from "@/components/HowItWorks";
import { Meaning } from "@/components/Meaning";
import { Faq } from "@/components/Faq";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
// import "@/App.css";

function Home() {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>
      <div className="relative min-h-screen bg-background">
        <Toaster position="top-center" richColors />

        <Header />

        <main>
          <Hero />
          <EditorialMarquee />
          <SeoIntro />
          <HowItWorks />
          <Meaning />
          <Faq />
          <CtaSection />
        </main>

        <Footer />
      </div>
    </ReactLenis>
  );
}

export default Home;