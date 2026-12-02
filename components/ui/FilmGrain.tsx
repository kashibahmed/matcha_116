"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface FilmGrainProps {
  className?: string;
  opacity?: string;
}

export function FilmGrain({ className, opacity = "opacity-[0.035]" }: FilmGrainProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-10 bg-grain mix-blend-overlay will-change-transform",
        opacity,
        className
      )}
    />
  );
}
