"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO, frameUrl } from "@/config/hero";
import { loadFrames, nearest, type Frames } from "@/lib/frames";

gsap.registerPlugin(ScrollTrigger);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const capRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current!;
    const canvas = canvasRef.current!;
    const ctx = (canvas.getContext("2d", { desynchronized: true }) ?? canvas.getContext("2d"))!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const set = window.innerWidth < HERO.breakpoint ? HERO.mobile : HERO.desktop;
    const urls = Array.from({ length: set.count }, (_, i) => frameUrl(set, i));
    const abort = new AbortController();

    let progress = reduce ? 1 : 0;
    let lastImg: HTMLImageElement | undefined;
    let frames: Frames = [];
    let raf = 0;

    if (reduce) section.style.height = "100svh";

    const render = () => {
      const target = Math.round(progress * (set.count - 1));
      const img = nearest(frames, target);
      if (!img || img === lastImg) return;
      lastImg = img;
      const cw = canvas.width, ch = canvas.height;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      let w = cw, h = ch, x = 0, y = 0;
      if (ir > cr) { h = ch; w = h * ir; x = (cw - w) / 2; }
      else { w = cw; h = w / ir; y = (ch - h) / 2; }
      ctx.drawImage(img, x, y, w, h);
    };

    const updateOverlays = () => {
      const p = reduce ? 0 : progress;
      const t = titleRef.current;
      if (t) {
        const o = 1 - clamp(p / 0.15);
        t.style.opacity = String(o);
        t.style.transform = `translate3d(0, ${-40 * (1 - o)}px, 0)`;
      }
      if (cueRef.current) cueRef.current.style.opacity = String(1 - clamp(p / 0.05));
      HERO.captions.forEach((c, i) => {
        const el = capRefs.current[i];
        if (!el) return;
        const o = reduce ? 0 : 1 - clamp((Math.abs(p - c.at) - 0.04) / 0.06);
        el.style.opacity = String(o);
        el.style.transform = `translate3d(0, ${(c.at - p) * 80}px, 0)`;
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      ctx.imageSmoothingQuality = "low";
      lastImg = undefined;
      render(); // redraw in the same tick so it never flashes blank
    };
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(resize);
    };

    resize();
    window.addEventListener("resize", onResize);

    frames = loadFrames(urls, abort.signal, () => {
      render();
      section.dataset.loaded = String(frames.filter(Boolean).length); // debug
    });

    const st = reduce
      ? null
      : ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            progress = self.progress;
            updateOverlays();
            render();
          },
        });
    if (st) progress = st.progress;
    updateOverlays();

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      abort.abort();
      st?.kill();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Matcha 116 hero"
      className="relative bg-[#0E1512]"
      style={{ height: `${HERO.scrollScreens * 100}svh` }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* poster: always visible, so the hero is never blank */}
        <picture>
          <source media="(max-width: 767px)" srcSet={frameUrl(HERO.mobile, 0)} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={frameUrl(HERO.desktop, 0)}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>

        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full will-change-transform" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/45" />

        <div
          ref={titleRef}
          className="absolute left-6 top-28 max-w-xl text-[#F6F1E7] md:left-16 md:top-36 select-none will-change-transform"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.3em] font-extrabold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
            Slow ceremony · Modern pour
          </p>
          <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-wide text-white md:text-7xl lg:text-8xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            MATCHA <span className="font-numbers font-extrabold tracking-tight inline-block text-white">116</span>
          </h1>
          <p className="mt-4 text-base font-bold text-white md:text-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Ceremonial matcha, whisked slow and poured bright.
          </p>
        </div>

        {HERO.captions.map((c, i) => (
          <div
            key={c.text}
            ref={(el) => { capRefs.current[i] = el; }}
            style={{ opacity: 0 }}
            className="absolute bottom-24 left-6 font-serif text-3xl font-bold italic text-white md:left-16 md:text-5xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]"
          >
            {c.text}
          </div>
        ))}

        <div
          ref={cueRef}
          className="absolute bottom-8 right-6 text-xs font-bold uppercase tracking-[0.3em] text-white/95 md:right-16 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
        >
          Scroll to prepare
        </div>
      </div>
    </section>
  );
}
