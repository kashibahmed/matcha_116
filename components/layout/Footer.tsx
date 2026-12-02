"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLenis } from "@/lib/lenis";
import { brandConfig } from "@/data/brandConfig";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Check } from "lucide-react";

export function Footer() {
  const { scrollTo } = useLenis();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollTo(href, { offset: -70 });
  };

  return (
    <footer
      aria-label="Footer"
      className="relative bg-ink text-cream pt-24 pb-16 px-6 sm:px-8 lg:px-12 overflow-hidden border-t border-line-dark"
    >
      <FilmGrain opacity="opacity-[0.035]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-line-dark">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="relative w-10 h-10">
                <Image
                  src="/logo.svg"
                  alt="Matcha 116 Crest"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-serif text-2xl tracking-[0.16em] text-cream block leading-tight">
                  MATCHA <span className="font-numbers font-bold tracking-tight">116</span>
                </span>
                <span className="font-kanji text-[10px] tracking-widest text-matcha block">
                  京都 · 宇治抹茶 · 珈琲房
                </span>
              </div>
            </div>

            <p className="text-sm text-muted-dark font-light max-w-sm leading-relaxed">
              {brandConfig.legalName}. Stone-milled single-origin ceremonial tea and
              slow-crafted espresso, served with quiet Japanese devotion.
            </p>

            <div className="text-xs text-muted-dark/80 font-light">
              <p>{brandConfig.address.full}</p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-[10px] tracking-eyebrow uppercase text-matcha font-medium block">
              SANCTUARY NAVIGATION
            </span>
            <ul className="space-y-2.5 text-sm font-light text-muted-dark">
              {brandConfig.navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="hover:text-matcha transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Form Column */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-[10px] tracking-eyebrow uppercase text-matcha font-medium block">
              TEA JOURNAL & NOTES
            </span>
            <p className="text-xs text-muted-dark font-light leading-relaxed">
              Receive seasonal harvest dispatches, private ceremony invitations, and quiet
              musings from our team.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 bg-matcha/10 border border-matcha/30 rounded-xl text-matcha text-xs">
                <Check className="w-4 h-4 shrink-0" />
                <span>Thank you. Your tea journal subscription is confirmed.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative flex items-center">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    required
                    aria-label="Email address for tea journal"
                    className="w-full bg-ink-soft border border-line-dark rounded-full py-3 pl-5 pr-14 text-xs text-cream placeholder-muted-dark/50 focus:outline-none focus:ring-2 focus:ring-matcha transition-all"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="absolute right-1.5 p-2 bg-cream text-ink rounded-full hover:bg-matcha transition-colors duration-200"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-muted-dark/60 font-light block pl-2">
                  No noise. Unsubscribe at any moment.
                </span>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-dark font-light">
          <p>© {new Date().getFullYear()} MATCHA <span className="font-numbers">116</span>. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href={brandConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-matcha transition-colors"
            >
              Instagram
            </a>
            <a
              href={brandConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-matcha transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="hover:text-matcha transition-colors"
            >
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>

      {/* Large Kanji 抹茶 Outline Watermark across the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-0 right-0 flex justify-center z-0 select-none overflow-hidden"
      >
        <span
          className="font-kanji text-[22vw] font-bold text-transparent leading-none opacity-5 tracking-widest whitespace-nowrap"
          style={{
            WebkitTextStroke: "1.5px #F6F1E7",
          }}
        >
          抹茶 · 壱壱六
        </span>
      </div>
    </footer>
  );
}
