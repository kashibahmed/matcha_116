"use client";

import React from "react";
import { reviewsData } from "@/data/reviewsData";
import { SplitText } from "@/components/ui/SplitText";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { Star } from "lucide-react";

export function ReviewsSection() {
  const marqueeItems = [...reviewsData.reviews, ...reviewsData.reviews];

  return (
    <section
      id="reviews"
      aria-label="Guest Reviews"
      className="relative bg-gradient-to-b from-ink via-deepMatcha/35 to-ink text-cream py-24 sm:py-32 overflow-hidden border-t border-line-dark"
    >
      <FilmGrain opacity="opacity-[0.04]" />

      {/* Section Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="inline-block text-xs uppercase tracking-eyebrow text-matcha font-semibold mb-3">
            {reviewsData.eyebrow}
          </span>
          <SplitText
            as="h2"
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-cream tracking-tight leading-[0.95] uppercase"
          >
            {`${reviewsData.headingLine1} ${reviewsData.headingLine2}`}
          </SplitText>
        </div>

        <div className="lg:text-right max-w-xs space-y-2">
          <p className="text-sm text-muted-dark font-light leading-relaxed">
            {reviewsData.subtitle}
          </p>
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-gold font-semibold">
            <Star className="w-3.5 h-3.5 fill-gold text-gold" />
            <span>Google Reviews · NYC</span>
          </span>
        </div>
      </div>

      {/* Full-Bleed Infinite Marquee */}
      <div className="relative z-10 mt-12 lg:mt-16 w-full overflow-hidden">
        {/* Soft Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-ink to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-ink to-transparent z-20"
        />

        <div className="animate-review-marquee gap-5 sm:gap-6 px-3">
          {marqueeItems.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              aria-hidden={index >= reviewsData.reviews.length}
              className="w-[310px] sm:w-[380px] lg:w-[420px] shrink-0 bg-ink-soft/90 border border-line-dark rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 hover:border-gold/50 shadow-xl backdrop-blur-sm"
            >
              <div>
                {/* 5-Star Rating */}
                <div
                  className="flex items-center gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-gold text-gold"
                    />
                  ))}
                </div>

                {/* Review Quote */}
                <blockquote className="font-serif text-lg sm:text-xl text-cream/95 font-normal leading-snug my-6">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              {/* Reviewer Name & Meta */}
              <div className="pt-4 border-t border-line-dark">
                <span className="block text-xs font-bold uppercase tracking-widest text-matcha">
                  {review.name}
                </span>
                <span className="block text-[11px] text-muted-dark font-light mt-0.5">
                  {review.meta}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
