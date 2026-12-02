export interface CaptionPoint {
  progress: number; // e.g. 0.25 for 25%
  window: number;   // active tolerance range
  text: string;
  step: string;
  japanese: string;
}

export const heroConfig = {
  desktop: {
    frameCount: 90,
    folder: "/hero/desktop",
    prefix: "f_",
    padLength: 3,
    extension: "webp",
    fallbackFrame: "/hero/desktop/f_090.webp",
    posterFrame: "/hero/desktop/f_001.webp",
  },
  mobile: {
    frameCount: 50,
    folder: "/hero/mobile",
    prefix: "f_",
    padLength: 3,
    extension: "webp",
    fallbackFrame: "/hero/mobile/f_050.webp",
    posterFrame: "/hero/mobile/f_001.webp",
  },
  scrollDuration: "+=300%",
  scrubTime: 0.5,
  captions: [
    {
      progress: 0.25,
      window: 0.12,
      text: "add the ice",
      step: "01",
      japanese: "氷を入れる",
    },
    {
      progress: 0.45,
      window: 0.12,
      text: "pour the milk",
      step: "02",
      japanese: "ミルクを注ぐ",
    },
    {
      progress: 0.65,
      window: 0.12,
      text: "whisk the matcha",
      step: "03",
      japanese: "茶を点てる",
    },
    {
      progress: 0.85,
      window: 0.12,
      text: "layer the matcha",
      step: "04",
      japanese: "抹茶を重ねる",
    },
  ] as CaptionPoint[],
  headline: "MATCHA 116",
  subheading: "SLOW CEREMONY · MODERN POUR",
  scrollPrompt: "SCROLL TO PREPARE",
};

export function getFramePath(isMobile: boolean, index: number): string {
  const cfg = isMobile ? heroConfig.mobile : heroConfig.desktop;
  const clamped = Math.max(1, Math.min(cfg.frameCount, Math.round(index)));
  const pad = String(clamped).padStart(cfg.padLength, "0");
  return `${cfg.folder}/${cfg.prefix}${pad}.${cfg.extension}`;
}
