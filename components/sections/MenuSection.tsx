"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, isReducedMotion } from "@/lib/gsap";
import { menuShowcaseData } from "@/data/menuData";
import { CURRENCY } from "@/data/brandConfig";
import { SplitText } from "@/components/ui/SplitText";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

function MenuCupImage({
  src,
  alt,
  japaneseName,
}: {
  src: string;
  alt: string;
  japaneseName: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full aspect-[4/4.2] my-4 rounded-2xl overflow-hidden bg-ink border border-line-dark/70">
      {/* Subtle branded shimmer placeholder while image decodes */}
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-ink via-ink-soft to-deepMatcha/50 animate-pulse"
        >
          <span className="font-kanji text-3xl text-gold/30 select-none">
            {japaneseName}
          </span>
        </div>
      )}

      <Image
        src={src}
        alt={alt}
        fill
        loading="eager"
        quality={85}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        onLoad={() => setLoaded(true)}
        className={cn(
          "object-cover object-center transition-all duration-700 ease-out group-hover:scale-105",
          loaded ? "opacity-100" : "opacity-0"
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
    </div>
  );
}

export function MenuSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (isReducedMotion() || !gridRef.current) return;
      const cards = gridRef.current.querySelectorAll(".menu-card");
      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="menu"
      aria-label="Matcha 116 Menu"
      className="relative bg-gradient-to-b from-ink via-deepMatcha to-ink text-cream py-28 sm:py-36 px-6 sm:px-8 lg:px-12 overflow-hidden border-t border-line-dark"
    >
      <FilmGrain opacity="opacity-[0.04]" />

      {/* Subtle Background Kanji Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-6 lg:right-16 select-none opacity-[0.03] z-0"
      >
        <span className="font-kanji text-[18vw] font-bold leading-none text-cream">
          献立
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Row: Stacked Title Left, Editorial Note Right */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div>
            <span className="inline-block text-xs uppercase tracking-eyebrow text-matcha font-semibold mb-3">
              {menuShowcaseData.eyebrow}
            </span>
            <SplitText
              as="h2"
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-cream tracking-tight leading-[0.98]"
            >
              {`${menuShowcaseData.headingLine1} ${menuShowcaseData.headingLine2}`}
            </SplitText>
          </div>

          <p className="text-sm sm:text-base text-muted-dark font-light max-w-sm lg:text-right leading-relaxed">
            {menuShowcaseData.description}
          </p>
        </div>

        {/* 3-Column Matcha Cups Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {menuShowcaseData.items.map((item) => (
            <article
              key={item.id}
              className="menu-card group relative flex flex-col justify-between bg-ink-soft/90 border border-line-dark rounded-3xl p-5 sm:p-6 transition-all duration-500 hover:border-gold/45 hover:-translate-y-1.5 shadow-xl backdrop-blur-sm"
            >
              {/* Top Row: Badge + Rating */}
              <div>
                <div className="flex items-center justify-between gap-2 min-h-[26px]">
                  <div className="flex items-center gap-2">
                    {item.badge ? (
                      <span className="bg-vermilion text-cream text-[9px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full">
                        {item.badge}
                      </span>
                    ) : (
                      <span className="font-kanji text-[11px] text-gold/80 tracking-widest">
                        {item.japaneseName}
                      </span>
                    )}
                  </div>

                  <div
                    className="flex items-center gap-1 text-xs font-numbers font-semibold text-cream/90"
                    aria-label={`Rated ${item.rating} out of 5`}
                  >
                    <span>{item.rating}</span>
                    <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                  </div>
                </div>

                {/* Cup Still-Life Photo (when available) */}
                {item.image ? (
                  <MenuCupImage
                    src={item.image}
                    alt={item.name}
                    japaneseName={item.japaneseName}
                  />
                ) : (
                  <div className="relative w-full aspect-[4/4.2] my-4 rounded-2xl overflow-hidden bg-gradient-to-br from-ink via-ink-soft to-deepMatcha/60 border border-line-dark/70 flex flex-col items-center justify-center p-6 text-center">
                    <span className="font-kanji text-5xl text-gold/40 mb-3 select-none">
                      {item.japaneseName}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-matcha/80 font-medium">
                      {item.category}
                    </span>
                  </div>
                )}

                {/* Drink Name & Tasting Notes */}
                <div className="text-center px-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-medium tracking-wide text-cream group-hover:text-matcha transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-muted-dark font-light leading-relaxed line-clamp-2">
                    {item.descriptor}
                  </p>
                </div>
              </div>

              {/* Card Footer: Price + Japanese Name */}
              <div className="mt-5 pt-4 border-t border-line-dark flex items-center justify-between">
                <span className="font-numbers text-lg font-bold text-matcha tracking-tight">
                  {CURRENCY}
                  {item.price}
                </span>

                <span className="font-kanji text-xs text-gold/80 tracking-widest">
                  {item.japaneseName}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-14 pt-8 border-t border-line-dark flex items-center justify-center">
          <p className="text-xs text-muted-dark font-light text-center">
            Prices in USD (<span className="font-numbers">$</span>). House organic oat or almond milk{" "}
            <span className="font-numbers text-cream/80">+$0.85</span> · Extra double-whisked Wazuka shot{" "}
            <span className="font-numbers text-cream/80">+$2.50</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
