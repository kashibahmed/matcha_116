"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { visitData } from "@/data/visitData";
import { SplitText } from "@/components/ui/SplitText";
import { ArrowUpRight, Phone, Instagram, Mail } from "lucide-react";

export function Visit() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(
    visitData.address.full
  )}`;

  return (
    <section
      ref={sectionRef}
      id="visit"
      aria-label="Visit Matcha 116"
      className="relative bg-cream text-ink py-24 sm:py-32 px-6 sm:px-8 lg:px-12 overflow-hidden border-t border-line-light"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Header (Reference-Inspired) */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block text-xs uppercase tracking-eyebrow text-deepMatcha font-semibold mb-3">
            Come Visit Us · ご来店案内
          </span>
          <SplitText
            as="h2"
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-ink tracking-tight leading-[0.96] uppercase"
          >
            COME BY FOR A MATCHA. STAY FOR A WHILE.
          </SplitText>
        </div>

        {/* Bento Grid Layout (Rounded corners matching Menu cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
          {/* Left Column: Stacked Bistro Table & Signature Duo */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-5">
            <div className="group relative aspect-[3/2] lg:aspect-auto lg:h-[275px] rounded-2xl overflow-hidden bg-linen border border-line-light">
              <Image
                src="/images/visit/bistro-table.webp"
                alt="Iced Matcha 116 cups on outdoor red bistro table"
                fill
                loading="eager"
                quality={90}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-[60%_60%] transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <div className="group relative aspect-[3/2] lg:aspect-auto lg:h-[275px] rounded-2xl overflow-hidden bg-linen border border-line-light">
              <Image
                src="/images/visit/signature-duo.webp"
                alt="Banana Matcha Latte and Orange Miso Matcha still life"
                fill
                loading="eager"
                quality={90}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right 8 Columns: 2x2 Bento */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-5">
            {/* Row 1 Left: Wide Matcha 116 Storefront Photo */}
            <div className="md:col-span-8 group relative aspect-[3/2] md:aspect-auto md:h-[300px] rounded-2xl overflow-hidden bg-linen border border-line-light">
              <Image
                src="/images/visit/storefront.webp"
                alt="Matcha 116 Storefront with red awning"
                fill
                loading="eager"
                quality={90}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-[50%_38%] transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            {/* Row 1 Right: Rich Ink & Deep Matcha Opening Hours Card */}
            <div className="md:col-span-4 relative bg-gradient-to-br from-ink via-ink-soft to-deepMatcha/80 text-cream rounded-2xl border border-gold/25 p-6 sm:p-7 flex flex-col justify-between overflow-hidden min-h-[240px] md:h-[300px] shadow-xl">
              {/* Subtle Kanji Watermark in Background */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -left-2 font-kanji text-6xl font-bold text-cream/[0.04] select-none leading-none"
              >
                営業時間
              </span>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-serif italic text-sm text-gold">
                    Opening Hours
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-matcha font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-matcha animate-pulse" />
                    NYC
                  </span>
                </div>

                <div className="space-y-4">
                  {visitData.hours.map((item) => (
                    <div key={item.days} className="border-l-2 border-gold/40 pl-3">
                      <span className="block font-sans text-[11px] font-bold uppercase tracking-wider text-muted-dark">
                        {item.days}
                      </span>
                      <span className="block font-numbers text-sm font-bold text-cream tracking-tight mt-0.5">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Minimalist Chawan & Chasen Line-Art Illustration */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 80"
                className="relative z-10 w-24 h-16 self-end text-gold/80 mt-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Steam wisps */}
                <path d="M52 16 C50 10, 56 8, 54 3" />
                <path d="M64 14 C62 9, 68 7, 66 2" />
                {/* Matcha Bowl (Chawan) */}
                <path d="M32 32 H84 C84 52, 74 62, 58 62 C42 62, 32 52, 32 32 Z" />
                <path d="M46 62 L44 68 H72 L70 62" />
                <ellipse cx="58" cy="32" rx="26" ry="4" />
                {/* Bamboo Whisk (Chasen) resting beside */}
                <path d="M96 42 V64 C96 67, 106 67, 106 64 V42" />
                <path d="M95 42 C92 32, 95 24, 101 24 C107 24, 110 32, 107 42 Z" />
                <line x1="98" y1="26" x2="97" y2="41" />
                <line x1="101" y1="24" x2="101" y2="41" />
                <line x1="104" y1="26" x2="105" y2="41" />
              </svg>
            </div>

            {/* Row 2 Left: Deep Matcha Address + Stylized Street Map Card */}
            <div className="md:col-span-7 relative bg-deepMatcha rounded-2xl text-cream p-6 sm:p-8 flex flex-col justify-between overflow-hidden min-h-[240px] md:h-[250px]">
              {/* Stylized Vector Street Map Background on Right */}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 220"
                className="pointer-events-none absolute right-0 top-0 bottom-0 h-full w-auto text-cream/20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <path d="M40 0 L110 220" />
                <path d="M120 0 L185 220" />
                <path d="M200 0 L250 180" />
                <path d="M0 55 L260 25" />
                <path d="M0 125 L260 90" />
                <path d="M20 190 L260 155" />
                <rect x="130" y="55" width="44" height="36" rx="4" />
                <rect x="70" y="135" width="42" height="32" rx="4" />
                {/* Highlighted intersection & Vermilion Location Pin */}
                <circle cx="152" cy="105" r="14" className="fill-matcha/20 stroke-matcha" />
                <path
                  d="M152 72 C143 72, 136 79, 136 88 C136 100, 152 114, 152 114 C152 114, 168 100, 168 88 C168 79, 161 72, 152 72 Z"
                  className="fill-vermilion stroke-cream"
                  strokeWidth="1.5"
                />
                <circle cx="152" cy="88" r="5" className="fill-cream stroke-none" />
              </svg>

              <div className="relative z-10 max-w-xs">
                <span className="font-serif italic text-sm text-gold block mb-2">
                  find us here
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream leading-snug">
                  {visitData.address.street}
                </h3>
                <p className="text-sm text-cream/85 font-light mt-1">
                  {visitData.address.district}, {visitData.address.city},{" "}
                  {visitData.address.state}{" "}
                  <span className="font-numbers">{visitData.address.zip}</span>
                </p>
              </div>

              <div className="relative z-10 pt-4">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-stretch rounded-xl overflow-hidden border border-cream/40 text-cream hover:border-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha"
                >
                  <span className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest">
                    Get Directions
                  </span>
                  <span className="px-3 py-2.5 bg-cream text-ink flex items-center justify-center group-hover:bg-matcha transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>

            {/* Row 2 Right: Window Display Photo */}
            <div className="md:col-span-5 group relative aspect-[3/2] md:aspect-auto md:h-[250px] rounded-2xl overflow-hidden bg-linen border border-line-light">
              <Image
                src="/images/visit/window-display.webp"
                alt="Matcha 116 tea bar window display with lantern and whisks"
                fill
                loading="eager"
                quality={90}
                sizes="(max-width: 768px) 100vw, 35vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Compact Contact & Transit Strip */}
        <div className="mt-8 pt-6 border-t border-line-light flex flex-wrap items-center justify-between gap-4 text-xs text-muted-light">
          <div className="flex flex-wrap items-center gap-6">
            {visitData.contacts
              .filter((c) => c.type !== "whatsapp")
              .map((contact) => (
                <a
                  key={contact.type}
                  href={contact.href}
                  target={contact.type !== "phone" ? "_blank" : undefined}
                  rel={
                    contact.type !== "phone" ? "noopener noreferrer" : undefined
                  }
                  className="inline-flex items-center gap-2 hover:text-deepMatcha transition-colors font-medium"
                >
                  {contact.type === "phone" && (
                    <Phone className="w-3.5 h-3.5 text-deepMatcha" />
                  )}
                  {contact.type === "instagram" && (
                    <Instagram className="w-3.5 h-3.5 text-deepMatcha" />
                  )}
                  {contact.type === "email" && (
                    <Mail className="w-3.5 h-3.5 text-deepMatcha" />
                  )}
                  <span>{contact.value}</span>
                </a>
              ))}
          </div>

          <span className="font-serif tracking-wider text-deepMatcha font-semibold">
            MATCHA <span className="font-numbers font-bold">116</span>
          </span>
        </div>
      </div>
    </section>
  );
}
