"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, isReducedMotion } from "@/lib/gsap";
import { menuData, MenuPageData } from "@/data/menuData";
import { brandConfig, CURRENCY } from "@/data/brandConfig";
import { SplitText } from "@/components/ui/SplitText";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight, ArrowUpRight, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export function MenuBook() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bookContainerRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const flipLeafRef = useRef<HTMLDivElement | null>(null);
  const leafShadingRef = useRef<HTMLDivElement | null>(null);

  const [activeSpread, setActiveSpread] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [mobilePageIdx, setMobilePageIdx] = useState(0); // 0 to 5 for single-page mobile view
  const [isMobile, setIsMobile] = useState(false);

  const totalSpreads = menuData.spreads.length;

  // Flattened pages for mobile view
  const allPages: (MenuPageData & { spreadIndex: number })[] = [];
  menuData.spreads.forEach((spread, sIdx) => {
    allPages.push({ ...spread.leftPage, spreadIndex: sIdx });
    allPages.push({ ...spread.rightPage, spreadIndex: sIdx });
  });

  // Check mobile viewport
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Entry animation & drifting watermark
  useGSAP(
    () => {
      if (isReducedMotion() || !sectionRef.current) return;

      // Watermark drift with scroll
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          xPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Book rises and rotates into view
      if (bookContainerRef.current) {
        gsap.fromTo(
          bookContainerRef.current,
          {
            y: 90,
            opacity: 0,
            rotateX: 18,
            scale: 0.94,
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 4,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bookContainerRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  // Turn page logic
  const turnToSpread = useCallback(
    (targetSpread: number) => {
      if (isFlipping || targetSpread === activeSpread) return;
      if (targetSpread < 0 || targetSpread >= totalSpreads) return;

      if (isReducedMotion()) {
        setActiveSpread(targetSpread);
        setMobilePageIdx(targetSpread * 2);
        return;
      }

      setIsFlipping(true);
      const isForward = targetSpread > activeSpread;

      // Animate flip leaf with 3D rotation and shading
      const leaf = flipLeafRef.current;
      const shadow = leafShadingRef.current;

      if (leaf && shadow) {
        gsap.set(leaf, { display: "block", rotateY: isForward ? 0 : -180 });
        gsap.set(shadow, { opacity: 0 });

        const tl = gsap.timeline({
          onComplete: () => {
            setActiveSpread(targetSpread);
            setMobilePageIdx(targetSpread * 2);
            gsap.set(leaf, { display: "none", rotateY: 0 });
            setIsFlipping(false);
          },
        });

        tl.to(shadow, {
          opacity: 0.45,
          duration: 0.45,
          ease: "power2.in",
        })
          .to(
            leaf,
            {
              rotateY: isForward ? -180 : 0,
              duration: 0.9,
              ease: "power2.inOut",
            },
            0
          )
          .to(
            shadow,
            {
              opacity: 0,
              duration: 0.45,
              ease: "power2.out",
            },
            0.45
          );
      } else {
        setActiveSpread(targetSpread);
        setMobilePageIdx(targetSpread * 2);
        setIsFlipping(false);
      }
    },
    [activeSpread, isFlipping, totalSpreads]
  );

  const handleNext = useCallback(() => {
    if (isMobile) {
      if (mobilePageIdx < allPages.length - 1) {
        setMobilePageIdx((prev) => prev + 1);
        setActiveSpread(Math.floor((mobilePageIdx + 1) / 2));
      }
    } else {
      if (activeSpread < totalSpreads - 1) {
        turnToSpread(activeSpread + 1);
      }
    }
  }, [activeSpread, totalSpreads, isMobile, mobilePageIdx, allPages.length, turnToSpread]);

  const handlePrev = useCallback(() => {
    if (isMobile) {
      if (mobilePageIdx > 0) {
        setMobilePageIdx((prev) => prev - 1);
        setActiveSpread(Math.floor((mobilePageIdx - 1) / 2));
      }
    } else {
      if (activeSpread > 0) {
        turnToSpread(activeSpread - 1);
      }
    }
  }, [activeSpread, isMobile, mobilePageIdx, turnToSpread]);

  // Keyboard navigation (Left / Right Arrow)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle if menu section is in or near viewport
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  // Touch swipe handling
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const deltaX = touchEndX - touchStartX.current;
    if (deltaX < -50) {
      handleNext(); // swipe left -> next page
    } else if (deltaX > 50) {
      handlePrev(); // swipe right -> previous page
    }
    touchStartX.current = null;
  };

  const currentSpreadData = menuData.spreads[activeSpread];

  // Render individual page content
  const renderPageContent = (page: MenuPageData, side: "left" | "right") => (
    <div
      className={cn(
        "relative flex flex-col justify-between h-full p-7 sm:p-9 lg:p-11 bg-cream text-ink select-none",
        side === "left" ? "border-r border-line-light" : ""
      )}
    >
      {/* Top Page Header */}
      <div>
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-line-light">
          <span className="text-[10px] tracking-eyebrow uppercase text-matcha-deep font-semibold">
            {page.categoryEyebrow}
          </span>
          <span className="font-kanji text-xs text-matcha-deep tracking-widest font-medium">
            {page.japaneseTitle}
          </span>
        </div>

        <h3 className="font-serif text-3xl sm:text-4xl text-ink font-light tracking-tight mb-7">
          {page.title}
        </h3>

        {/* Item Rows */}
        <div className="space-y-4 sm:space-y-5">
          {page.items.map((item) => (
            <div key={item.name} className="group/item flex flex-col">
              <div className="flex items-baseline justify-between w-full">
                <div className="flex items-center gap-2 max-w-[70%]">
                  <span className="font-serif text-base sm:text-lg text-ink font-normal leading-tight">
                    {item.name}
                  </span>
                  {item.badge && (
                    <span className="text-[8px] tracking-widest uppercase px-1.5 py-0.5 rounded bg-vermilion text-white font-semibold">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Dotted leader line */}
                <span className="flex-1 mx-3 border-b border-dotted border-line-light relative -top-1" />

                <span className="font-serif text-base text-matcha-deep font-semibold shrink-0">
                  {item.price.startsWith("+") ? item.price : `${CURRENCY}${item.price}`}
                </span>
              </div>

              {item.descriptor && (
                <span className="text-xs text-muted-light font-light leading-snug mt-0.5">
                  {item.descriptor}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Optional Order Pickup Online Button on Extras page */}
      {page.hasOrderButton && (
        <div className="mt-8 pt-6 border-t border-line-light">
          <Button
            variant="solid"
            size="sm"
            href={brandConfig.orderUrl}
            external
            className="w-full justify-center bg-vermilion text-white border-vermilion hover:bg-ink"
          >
            <span>Order Pickup Online</span>
            <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
          </Button>
        </div>
      )}

      {/* Bottom Subtle Folio */}
      <div className="pt-6 mt-auto flex items-center justify-between text-[10px] uppercase tracking-widest text-muted-light">
        <span>MATCHA <span className="font-numbers font-bold">116</span></span>
        <span>{side === "left" ? "L" : "R"}</span>
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="menu"
      aria-label="Cafe Menu"
      className="relative bg-gradient-to-b from-ink via-deepMatcha to-ink text-cream py-28 sm:py-36 px-6 sm:px-8 lg:px-12 overflow-hidden border-t border-line-dark"
    >
      <FilmGrain opacity="opacity-[0.045]" />

      {/* Outlined Watermark drifting with scroll */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-0 right-0 whitespace-nowrap text-center z-0 select-none opacity-[0.035] transform-gpu will-change-transform"
      >
        <span
          className="font-serif text-[18vw] font-bold text-transparent tracking-tighter"
          style={{ WebkitTextStroke: "2px #F6F1E7" }}
        >
          MENU · 献立
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <span className="inline-block text-xs uppercase tracking-eyebrow text-matcha font-medium mb-3">
              {menuData.eyebrow}
            </span>
            <SplitText
              as="h2"
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-cream tracking-tight"
            >
              {menuData.title}
            </SplitText>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-base text-muted-dark font-light leading-relaxed">
              {menuData.subtitle}
            </p>
          </div>
        </div>

        {/* 3D Realistic Open-Book Menu Container */}
        <div className="relative max-w-5xl mx-auto perspective-1200 py-6">
          <div
            ref={bookContainerRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full rounded-2xl sm:rounded-3xl shadow-book overflow-hidden transform-style-3d bg-cream will-change-transform"
            style={{
              transform: isMobile ? "none" : "rotateX(4deg) rotateY(-1deg)",
            }}
          >
            {/* Desktop View: Open 2-Page Spread */}
            <div className="hidden md:grid md:grid-cols-2 relative min-h-[580px]">
              {/* Left Page */}
              <div className="relative shadow-gutter">
                {renderPageContent(currentSpreadData.leftPage, "left")}
              </div>

              {/* Right Page */}
              <div className="relative shadow-gutter">
                {renderPageContent(currentSpreadData.rightPage, "right")}
              </div>

              {/* Central Gutter Spine Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/15 via-black/25 to-black/15 z-20"
              />

              {/* Animated Flipping Leaf (for turn animation) */}
              <div
                ref={flipLeafRef}
                aria-hidden="true"
                className="hidden absolute top-0 bottom-0 left-1/2 w-1/2 origin-left z-30 bg-cream shadow-2xl overflow-hidden transform-style-3d pointer-events-none"
              >
                <div
                  ref={leafShadingRef}
                  className="absolute inset-0 bg-ink z-40 opacity-0 pointer-events-none"
                />
                <div className="w-full h-full p-8 opacity-80">
                  <div className="h-4 w-24 bg-linen rounded mb-4" />
                  <div className="h-8 w-48 bg-linen rounded mb-6" />
                  <div className="space-y-4">
                    <div className="h-4 w-full bg-linen/60 rounded" />
                    <div className="h-4 w-5/6 bg-linen/60 rounded" />
                    <div className="h-4 w-4/6 bg-linen/60 rounded" />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile View: Single Page at a time with swipe */}
            <div className="md:hidden relative min-h-[520px]">
              {renderPageContent(allPages[mobilePageIdx], "left")}
            </div>
          </div>

          {/* Book Controls & Navigation Bar */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 px-4">
            {/* Left: Spread / Page Caption */}
            <div className="flex items-center gap-2.5 text-xs text-muted-dark font-light">
              <BookOpen className="w-4 h-4 text-matcha" />
              <span>
                {isMobile
                  ? `${allPages[mobilePageIdx].title} · Page ${mobilePageIdx + 1} of ${allPages.length}`
                  : currentSpreadData.caption}
              </span>
            </div>

            {/* Center: 3-Dash Progress Indicator */}
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Menu Spreads"
            >
              {menuData.spreads.map((spread, idx) => (
                <button
                  key={spread.spreadNumber}
                  type="button"
                  role="tab"
                  aria-selected={activeSpread === idx}
                  aria-label={`Go to spread ${idx + 1}: ${spread.leftPage.title} and ${spread.rightPage.title}`}
                  onClick={() => turnToSpread(idx)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-matcha",
                    activeSpread === idx
                      ? "w-8 bg-matcha"
                      : "w-3 bg-cream/20 hover:bg-cream/40"
                  )}
                />
              ))}
            </div>

            {/* Right: Prev & Next Arrow Buttons */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={isMobile ? mobilePageIdx === 0 : activeSpread === 0}
                aria-label="Previous menu page"
                className={cn(
                  "p-3 rounded-full border border-line-dark text-cream transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha",
                  (isMobile ? mobilePageIdx === 0 : activeSpread === 0)
                    ? "opacity-30 cursor-not-allowed"
                    : "hover:bg-cream hover:text-ink hover:border-cream active:scale-95"
                )}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={
                  isMobile
                    ? mobilePageIdx === allPages.length - 1
                    : activeSpread === totalSpreads - 1
                }
                aria-label="Next menu page"
                className={cn(
                  "p-3 rounded-full border border-line-dark text-cream transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha",
                  (isMobile
                    ? mobilePageIdx === allPages.length - 1
                    : activeSpread === totalSpreads - 1)
                    ? "opacity-30 cursor-not-allowed"
                    : "hover:bg-cream hover:text-ink hover:border-cream active:scale-95"
                )}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Accessible Plain List Disclosure */}
        <div className="mt-16 max-w-4xl mx-auto border-t border-line-dark pt-10">
          <details className="group cursor-pointer">
            <summary className="flex items-center justify-between font-serif text-lg sm:text-xl text-cream hover:text-matcha transition-colors py-2 list-none select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha rounded">
              <span className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest font-sans text-matcha font-medium">
                  ACCESSIBLE VIEW
                </span>
                <span>{menuData.plainListSummary}</span>
              </span>
              <span className="text-sm font-sans tracking-widest text-muted-dark group-open:rotate-180 transition-transform duration-300">
                ↓
              </span>
            </summary>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10 bg-ink-soft rounded-2xl p-6 sm:p-10 border border-line-dark">
              {allPages.map((page) => (
                <div key={page.title} className="space-y-4">
                  <div className="border-b border-line-dark pb-2 flex items-baseline justify-between">
                    <h4 className="font-serif text-xl text-cream font-medium">
                      {page.title}
                    </h4>
                    <span className="text-xs text-matcha tracking-widest font-kanji">
                      {page.japaneseTitle}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {page.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between text-sm text-cream"
                      >
                        <div>
                          <p className="font-medium text-cream">{item.name}</p>
                          {item.descriptor && (
                            <p className="text-xs text-muted-dark font-light">
                              {item.descriptor}
                            </p>
                          )}
                        </div>
                        <span className="font-mono text-sm text-matcha ml-4 shrink-0 font-medium">
                          {item.price.startsWith("+")
                            ? item.price
                            : `${CURRENCY}${item.price}`}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>

          {/* Pricing & Tax Note */}
          <p className="mt-6 text-center text-xs text-muted-dark font-light">
            {menuData.taxNote}
          </p>
        </div>
      </div>
    </section>
  );
}
