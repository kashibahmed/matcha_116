"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useLenis } from "@/lib/lenis";
import { brandConfig } from "@/data/brandConfig";
import { ScrollTrigger, gsap, isReducedMotion } from "@/lib/gsap";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const { scrollTo } = useLenis();
  const [isPastHero, setIsPastHero] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const isVisibleRef = useRef(true);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // 1. One ScrollTrigger to control transparent-over-hero vs cream-bar-after
    const st = ScrollTrigger.create({
      trigger: "#menu",
      start: "top 70px",
      onEnter: () => setIsPastHero(true),
      onLeaveBack: () => setIsPastHero(false),
    });

    // 2. Directional hide/show using only transform (translateY), rAF-throttled
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const currentY = window.scrollY;
        let nextVisible = isVisibleRef.current;

        if (currentY < 120) {
          nextVisible = true;
        } else {
          const delta = currentY - lastScrollY.current;
          if (delta > 8) nextVisible = false;
          else if (delta < -8) nextVisible = true;
        }

        if (nextVisible !== isVisibleRef.current) {
          isVisibleRef.current = nextVisible;
          setIsHeaderVisible(nextVisible);
        }
        lastScrollY.current = currentY;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      st.kill();
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Handle ESC key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Animate mobile menu links
  useEffect(() => {
    if (!mobileMenuRef.current) return;
    const links = mobileMenuRef.current.querySelectorAll(".mobile-nav-item");

    if (mobileMenuOpen) {
      if (isReducedMotion()) {
        gsap.to(links, { opacity: 1, duration: 0.3, stagger: 0.05 });
      } else {
        gsap.fromTo(
          links,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power2.out", delay: 0.1 }
        );
      }
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollTo(href, { offset: -70 });
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "Our Story", href: "#story" },
    { label: "Visit", href: "#visit" },
  ];

  return (
    <>
      {/* Persistent single header element */}
      <header
        aria-label="Main Navigation"
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-transform duration-300 ease-out will-change-transform",
          isHeaderVisible ? "translate-y-0" : "-translate-y-full",
          isPastHero
            ? "bg-cream/95 backdrop-blur-md border-b border-line-light shadow-sm py-3 text-ink"
            : "bg-gradient-to-b from-ink/80 via-ink/45 to-transparent py-5 text-white"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Logo Mark & Wordmark - ALWAYS visible, never unmounted */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha rounded-full"
            aria-label="Matcha 116 Home"
          >
            {/* Logo mark */}
            <div className="relative w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/logo.svg"
                alt="Matcha 116 Logo"
                width={36}
                height={36}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            {/* Wordmark */}
            <div className="flex flex-col">
              <span
                className={cn(
                  "font-serif text-lg tracking-[0.16em] font-semibold leading-none transition-colors duration-200",
                  isPastHero ? "text-ink" : "text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
                )}
              >
                MATCHA <span className="font-numbers font-bold tracking-tight">116</span>
              </span>
              <span
                className={cn(
                  "font-kanji text-[9px] tracking-widest leading-none mt-1 font-semibold transition-colors duration-200",
                  isPastHero ? "text-deepMatcha" : "text-matcha drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]"
                )}
              >
                京都 · 伝統茶房
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs tracking-eyebrow font-bold uppercase">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  "relative py-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha rounded-sm",
                  isPastHero
                    ? "text-ink hover:text-deepMatcha"
                    : "text-white hover:text-matcha drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className={cn(
              "md:hidden p-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha transition-colors",
              isPastHero ? "text-ink hover:bg-black/5" : "text-cream hover:bg-white/10"
            )}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Overlay Menu */}
      <div
        ref={mobileMenuRef}
        aria-hidden={!mobileMenuOpen}
        className={cn(
          "fixed inset-0 z-50 md:hidden bg-ink/95 backdrop-blur-xl transition-all duration-300 ease-out flex flex-col justify-between p-8",
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9">
              <Image
                src="/logo.svg"
                alt="Matcha 116 Logo"
                width={36}
                height={36}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-serif text-lg tracking-[0.16em] text-cream">
              MATCHA <span className="font-numbers font-bold tracking-tight">116</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="p-2 text-cream hover:text-matcha rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-6 my-auto text-left">
          <span className="text-[10px] tracking-eyebrow uppercase text-matcha font-medium">
            Navigation · 案内
          </span>
          {navLinks.map((link, idx) => (
            <div key={link.label} className="overflow-hidden">
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="mobile-nav-item block font-serif text-3xl sm:text-4xl text-cream hover:text-matcha transition-colors duration-200 py-1"
              >
                <span className="text-sm font-sans text-deepMatcha/90 mr-3">
                  0{idx + 1}
                </span>
                {link.label}
              </a>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-4 pt-6 border-t border-line-dark">
          <div className="flex items-center justify-between text-xs text-muted-dark">
            <span>{brandConfig.address.street}</span>
            <span className="font-kanji text-matcha">茶道の心</span>
          </div>
        </div>
      </div>
    </>
  );
}
