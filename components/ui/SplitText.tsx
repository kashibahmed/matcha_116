"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, isReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  delay?: number;
}

export function SplitText({
  children,
  as: Component = "h2",
  className,
  delay = 0,
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);

  // Split lines by newlines, or split into phrases if there are no newlines
  const lines = children.split("\n");

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const targetLines = containerRef.current.querySelectorAll(".split-line-inner");
      if (!targetLines || targetLines.length === 0) return;

      const reduced = isReducedMotion();

      if (reduced) {
        gsap.fromTo(
          targetLines,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.8,
            delay,
            ease: "power2.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
        return;
      }

      gsap.fromTo(
        targetLines,
        {
          yPercent: 115,
          rotateZ: 1.5,
          opacity: 0.2,
        },
        {
          yPercent: 0,
          rotateZ: 0,
          opacity: 1,
          duration: 0.95,
          delay,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    // @ts-expect-error dynamic component ref
    <Component ref={containerRef} className={cn("overflow-visible", className)}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden py-0.5">
          <span className="split-line-inner inline-block will-change-transform transform-gpu">
            {line}
          </span>
        </span>
      ))}
    </Component>
  );
}
