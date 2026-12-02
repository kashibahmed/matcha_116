export const HERO = {
  breakpoint: 768,
  scrollScreens: 4, // total hero scroll length, in screen heights
  desktop: { dir: "/hero/desktop", count: 90, ext: "webp" },
  mobile: { dir: "/hero/mobile", count: 50, ext: "webp" },
  captions: [
    { text: "add the ice", at: 0.25 },
    { text: "pour the milk", at: 0.45 },
    { text: "whisk the matcha", at: 0.65 },
    { text: "layer the matcha", at: 0.85 },
  ],
} as const;

// frames are named f_001.webp, f_002.webp ...
export const frameUrl = (set: { dir: string; ext: string }, i: number) =>
  `${set.dir}/f_${String(i + 1).padStart(3, "0")}.${set.ext}`;
