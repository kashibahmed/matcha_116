"use client";

import React from "react";
import { useLenis } from "@/lib/lenis";
import { Magnetic } from "./Magnetic";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "ghost" | "solid-light" | "ghost-light" | "vermilion";
  size?: "sm" | "md" | "lg";
  href?: string;
  magnetic?: boolean;
  external?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "solid",
  size = "md",
  href,
  magnetic = true,
  external = false,
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const { scrollTo } = useLenis();

  const sizeClasses = {
    sm: "px-5 py-2.5 text-xs tracking-wider",
    md: "px-7 py-3.5 text-sm tracking-wider",
    lg: "px-9 py-4 text-base tracking-widest",
  }[size];

  const variantClasses = {
    // Solid Ink button (for cream/light backgrounds)
    solid:
      "bg-ink text-cream border border-ink hover:text-cream shadow-sm hover:shadow-md",
    // Ghost button (for cream/light backgrounds)
    ghost:
      "bg-transparent text-ink border border-line-light hover:border-ink hover:text-cream",
    // Solid Light button (for dark/ink backgrounds)
    "solid-light":
      "bg-cream text-ink border border-cream hover:text-cream shadow-sm hover:shadow-md",
    // Ghost Light button (for dark/ink backgrounds)
    "ghost-light":
      "bg-transparent text-cream border border-line-dark hover:border-cream hover:text-ink",
    // Vermilion accent button (for standout CTAs)
    vermilion:
      "bg-vermilion text-white border border-vermilion hover:text-white shadow-sm hover:shadow-md",
  }[variant];

  const fillClasses = {
    solid: "bg-deepMatcha",
    ghost: "bg-ink",
    "solid-light": "bg-matcha",
    "ghost-light": "bg-cream",
    vermilion: "bg-ink",
  }[variant];

  const handleClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e as any);
    }
    if (href && href.startsWith("#")) {
      e.preventDefault();
      scrollTo(href, { offset: -70 });
    }
  };

  const content = (
    <span className="relative z-10 flex items-center justify-center gap-2">
      {children}
    </span>
  );

  const fillOverlay = (
    <span
      className={cn(
        "absolute inset-0 -translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-y-0 pointer-events-none",
        fillClasses
      )}
    />
  );

  const baseClasses = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium uppercase transition-colors duration-300 select-none cursor-pointer",
    sizeClasses,
    variantClasses,
    className
  );

  const element = href ? (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={baseClasses}
      onClick={handleClick}
    >
      {fillOverlay}
      {content}
    </a>
  ) : (
    <button className={baseClasses} onClick={handleClick} {...props}>
      {fillOverlay}
      {content}
    </button>
  );

  if (magnetic) {
    return <Magnetic strength={0.2}>{element}</Magnetic>;
  }

  return element;
}
