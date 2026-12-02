export type Frames = (HTMLImageElement | undefined)[];

export function loadFrames(
  urls: string[],
  signal: AbortSignal,
  onLoad: (i: number) => void
): Frames {
  const n = urls.length;
  const frames: Frames = new Array(n);
  const order: number[] = [];
  const seen = new Set<number>();
  const add = (i: number) => {
    if (i >= 0 && i < n && !seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  };
  add(0);
  for (let i = 0; i < n; i += 6) add(i);
  add(n - 1);
  for (let i = 0; i < n; i += 3) add(i);
  for (let i = 0; i < n; i++) add(i);

  let cursor = 0;
  let active = 0;
  const pump = () => {
    while (active < 6 && cursor < order.length && !signal.aborted) {
      const idx = order[cursor++];
      active++;
      const img = new Image();
      img.decoding = "async";
      img.src = urls[idx];
      img
        .decode()
        .then(() => {
          if (signal.aborted) return;
          frames[idx] = img;
          onLoad(idx);
        })
        .catch(() => {}) // a missing frame is skipped, never fatal
        .finally(() => {
          active--;
          pump();
        });
    }
  };
  pump();
  return frames;
}

export function nearest(frames: Frames, target: number): HTMLImageElement | undefined {
  if (frames[target]) return frames[target];
  for (let d = 1; d < frames.length; d++) {
    const a = frames[target - d];
    if (a) return a;
    const b = frames[target + d];
    if (b) return b;
  }
  return undefined;
}
