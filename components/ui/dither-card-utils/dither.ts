/** Draw `src` scaled to w×h and return per-pixel luminance in 0..1, contrast-stretched around mid-grey. */
export function grayOf(src: CanvasImageSource, w: number, h: number, contrast = 1): Float32Array {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.drawImage(src, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data;
  const n = w * h;
  const lum = new Float32Array(n);
  for (let i = 0; i < n; i++) lum[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255;
  // Auto-levels: stretch the 3rd..97th percentile to 0..1 so very dark or very flat photos still print.
  const sorted = Float32Array.from(lum).sort();
  const lo = sorted[Math.floor(n * 0.03)], hi = sorted[Math.floor(n * 0.97)];
  const span = Math.max(0.08, hi - lo);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const l = (lum[i] - lo) / span;
    out[i] = Math.min(1, Math.max(0, (l - 0.5) * contrast + 0.5));
  }
  return out;
}

/** Error-diffusion dither. Returns 1 where the pixel should be ink (dark), 0 for paper. */
export function dither(
  gray: Float32Array,
  w: number,
  h: number,
  kind: "atkinson" | "floyd" = "atkinson",
): Uint8Array {
  const g = Float32Array.from(gray);
  const mask = new Uint8Array(w * h);
  const push = (x: number, y: number, e: number) => {
    if (x >= 0 && x < w && y < h) g[y * w + x] += e;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const v = g[i] < 0.5 ? 0 : 1;
      mask[i] = v === 0 ? 1 : 0;
      const err = g[i] - v;
      if (kind === "atkinson") {
        const e = err / 8;
        push(x + 1, y, e); push(x + 2, y, e);
        push(x - 1, y + 1, e); push(x, y + 1, e); push(x + 1, y + 1, e);
        push(x, y + 2, e);
      } else {
        push(x + 1, y, (err * 7) / 16);
        push(x - 1, y + 1, (err * 3) / 16);
        push(x, y + 1, (err * 5) / 16);
        push(x + 1, y + 1, err / 16);
      }
    }
  }
  return mask;
}
