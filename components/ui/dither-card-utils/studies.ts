/** A small seeded abstract "study" used when a card has no image. */
export function paintStudy(seed: number, w: number, h: number): HTMLCanvasElement {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d")!;
  const hue = Math.floor(rnd() * 360);
  const g = x.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, `hsl(${hue} 45% 22%)`);
  g.addColorStop(1, `hsl(${(hue + 50) % 360} 55% 62%)`);
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  for (let i = 0; i < 7; i++) {
    x.beginPath();
    x.arc(rnd() * w, rnd() * h, 40 + rnd() * w * 0.28, 0, Math.PI * 2);
    x.fillStyle = `hsla(${(hue + rnd() * 120) % 360} 60% ${25 + rnd() * 60}% / ${0.35 + rnd() * 0.5})`;
    x.fill();
  }
  x.fillStyle = "rgba(0,0,0,.35)";
  x.fillRect(0, h * (0.62 + rnd() * 0.2), w, h);
  return c;
}
