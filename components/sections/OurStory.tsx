"use client";

import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, isReducedMotion } from "@/lib/gsap";
import { storyData } from "@/data/storyData";
import { SplitText } from "@/components/ui/SplitText";
import { Quote, Volume2, VolumeX, Play, Pause } from "lucide-react";
import { cn } from "@/lib/utils";

export function OurStory() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoBoxRef = useRef<HTMLDivElement | null>(null);
  const videoElRef = useRef<HTMLVideoElement | null>(null);
  const textColRef = useRef<HTMLDivElement | null>(null);
  const quoteCardRef = useRef<HTMLDivElement | null>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleMute = () => {
    const vid = videoElRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const togglePlay = () => {
    const vid = videoElRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  useGSAP(
    () => {
      if (isReducedMotion() || !sectionRef.current) return;

      if (videoBoxRef.current) {
        gsap.fromTo(
          videoBoxRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: videoBoxRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (quoteCardRef.current) {
        gsap.fromTo(
          quoteCardRef.current,
          { y: 35, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: quoteCardRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      if (textColRef.current) {
        const blocks = textColRef.current.querySelectorAll(".story-p");
        gsap.fromTo(
          blocks,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.16,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textColRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-label="Our Story and Philosophy"
      className="relative bg-cream text-ink py-28 sm:py-36 px-6 sm:px-8 lg:px-12 overflow-hidden border-t border-line-light"
    >
      {/* Subtle Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 select-none text-[15vw] font-serif text-linen/45 font-bold opacity-60 tracking-widest whitespace-nowrap z-0"
      >
        {storyData.watermark}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Two-Column Split: Looping Video Left, Story & Details Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Looping Matcha Video + Floating Quote Card */}
          <div className="lg:col-span-5 relative">
            <div
              ref={videoBoxRef}
              className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden bg-ink border border-line-light shadow-2xl"
            >
              <video
                ref={videoElRef}
                src={storyData.video.src}
                poster={storyData.video.poster}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="auto"
                aria-label="Matcha 116 ceremonial drink preparation video"
                className="w-full h-full object-cover object-center will-change-transform"
              />

              {/* Subtle Gradient Vignette */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/25" />

              {/* Top-Left Location Badge */}
              <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 bg-ink/75 backdrop-blur-md border border-line-dark px-3.5 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-vermilion animate-pulse" />
                <span className="text-[10px] font-semibold uppercase tracking-widest text-cream">
                  {storyData.video.badge}
                </span>
              </div>

              {/* Top-Right Play/Pause & Audio Controls */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="p-2 rounded-full bg-ink/75 backdrop-blur-md border border-line-dark text-cream hover:text-matcha hover:border-matcha/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="p-2 rounded-full bg-ink/75 backdrop-blur-md border border-line-dark text-cream hover:text-matcha hover:border-matcha/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha"
                >
                  {isMuted ? (
                    <VolumeX className="w-3.5 h-3.5" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Overlapping Dark Quote Card */}
            <div
              ref={quoteCardRef}
              className="relative sm:absolute mt-4 sm:mt-0 sm:-bottom-8 sm:-right-6 z-20 max-w-xs bg-ink-soft text-cream p-5 sm:p-6 rounded-2xl shadow-2xl border border-line-dark backdrop-blur-md"
            >
              <Quote className="w-5 h-5 text-matcha mb-2.5 opacity-90" />
              <p className="font-serif text-lg sm:text-xl text-cream font-light italic leading-snug mb-2">
                &ldquo;{storyData.video.quote}&rdquo;
              </p>
              <span className="text-[9px] tracking-eyebrow uppercase text-gold font-medium block">
                {storyData.video.quoteAttribution}
              </span>
            </div>

            {/* Caption Under Video */}
            <div className="mt-8 sm:mt-14 flex items-center gap-3 text-xs tracking-eyebrow uppercase text-deepMatcha font-semibold">
              <span className="w-6 h-[1px] bg-deepMatcha" />
              <span>{storyData.video.caption}</span>
            </div>
          </div>

          {/* Right Column: Editorial Header, Story Paragraphs & Craft Stats */}
          <div ref={textColRef} className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-8">
              <span className="inline-block text-xs uppercase tracking-eyebrow text-deepMatcha font-semibold mb-3">
                {storyData.eyebrow}
              </span>
              <SplitText
                as="h2"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-ink tracking-tight leading-[1.05]"
              >
                {storyData.title}
              </SplitText>
            </div>

            <div className="space-y-6">
              {storyData.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={cn(
                    "story-p text-base sm:text-lg text-muted-light font-light leading-relaxed",
                    para.isDropCap ? "drop-cap text-lg sm:text-xl text-ink font-normal" : ""
                  )}
                >
                  {para.text}
                </p>
              ))}
            </div>

            {/* Cultural Precision Stats */}
            <div className="story-p mt-10 pt-8 border-t border-line-light grid grid-cols-3 gap-4 sm:gap-8">
              {storyData.stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <span className="text-[10px] tracking-widest uppercase text-deepMatcha font-semibold block">
                    {stat.label}
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-ink font-light block">
                    <span className="font-numbers">{stat.value}</span>
                  </span>
                  <span className="text-xs text-muted-light font-light block leading-tight">
                    {stat.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
