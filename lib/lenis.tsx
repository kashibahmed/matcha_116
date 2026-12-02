"use client";

import type Lenis from "lenis";

export function useLenis() {
  const scrollTo = (
    target: string | HTMLElement,
    options?: { offset?: number; immediate?: boolean; duration?: number }
  ) => {
    if (typeof window !== "undefined") {
      const lenis = (window as unknown as { lenis?: Lenis }).lenis;
      if (lenis) {
        lenis.scrollTo(target, {
          offset: options?.offset ?? -70,
          duration: options?.duration ?? 1.2,
          immediate: options?.immediate ?? false,
        });
        return;
      }
      if (typeof target === "string") {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      } else if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return {
    lenis: typeof window !== "undefined" ? (window as unknown as { lenis?: Lenis }).lenis ?? null : null,
    scrollTo,
    reducedMotion: false,
  };
}
