"use client";

import React, { useRef, useEffect } from "react";
import { gsap, isReducedMotion } from "@/lib/gsap";

interface MagneticProps {
  children: React.ReactElement;
  strength?: number; // 0.1 to 0.5
}

export function Magnetic({ children, strength = 0.25 }: MagneticProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);

      gsap.to(el, {
        x: x * strength,
        y: y * strength,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
      });
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [strength]);

  return React.cloneElement(children, {
    ref,
  });
}
