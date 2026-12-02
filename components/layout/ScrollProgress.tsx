"use client";

import React, { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${self.progress})`;
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] pointer-events-none bg-black/10"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-matcha via-gold to-vermilion transform scale-x-0 transition-transform duration-75 ease-out"
      />
    </div>
  );
}
