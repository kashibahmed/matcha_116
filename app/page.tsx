import React from "react";
import SmoothScroll from "@/components/SmoothScroll";
import { Header } from "@/components/layout/Header";
import Hero from "@/components/Hero";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { MenuSection } from "@/components/sections/MenuSection";
import { OurStory } from "@/components/sections/OurStory";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { Visit } from "@/components/sections/Visit";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <SmoothScroll>
      {/* Thin Viewport Scroll Progress Line */}
      <ScrollProgress />

      {/* Header and Hero first */}
      <Header />
      <Hero />

      {/* Main Content: NO overflow:hidden, overflow-x:hidden, or overflow:auto */}
      <main id="main-content" className="relative w-full bg-ink">
        {/* Section 2: Signature Menu Grid (Deep Matcha Green & Ink) */}
        <MenuSection />

        {/* Section 3: Our Story (Cream Background) */}
        <OurStory />

        {/* Section 4: Guest Reviews Marquee (Dark Ink Background) */}
        <ReviewsSection />

        {/* Section 5: Visit & Hours Bento (Cream Background) */}
        <Visit />
      </main>

      {/* Dark Cinematic Footer with Kanji Watermark */}
      <Footer />
    </SmoothScroll>
  );
}
