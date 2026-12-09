// The Turnaround mark and every icon drawn from it, as SVG text.
// The mark is the logo from src/core.js (U.LOGO): a line that dips and turns back up, ending in an arrow,
// drawn in electric blue with a thick ink outline and a hard ink shadow, like the rest of the Sticky Note look.
// scripts/make-icons.js renders these to PNG; the Android vector drawables in android/app/src/main/res use the same paths.
const Y = '#ffd84d', BLUE = '#2448ff', INK = '#111111';
const CURVE = 'M3 5c0 9 4 14 9 14s8-5 8-12';
const HEAD = 'M15.5 9.5 20 4.5l2.5 6';
/* the mark's outer box in its own 24-unit space, outline and shadow included */
const BOX = { x0: 0.5, y0: 2, x1: 25, y1: 21.5 };
const CX = (BOX.x0 + BOX.x1) / 2, CY = (BOX.y0 + BOX.y1) / 2;

/* the mark centred on (cx, cy) at `scale` pixels per unit. o: { outline, shadow, color, ink } */
function mark(cx, cy, scale, o = {}) {
  const w = 3.2, ol = o.outline ?? 1.05, sh = o.shadow ?? 1.15, ink = o.ink || INK, col = o.color || BLUE;
  const paths = (stroke, width) => `<path d="${CURVE}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"/><path d="${HEAD}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const t = `translate(${(cx - CX * scale).toFixed(3)} ${(cy - CY * scale).toFixed(3)}) scale(${scale})`;
  return `<g transform="${t}">`
    + (sh ? `<g transform="translate(${sh} ${sh})">${paths(ink, w + 2 * ol)}</g>` : '')
    + (ol ? paths(ink, w + 2 * ol) : '')
    + paths(col, w)
    + '</g>';
}
const svg = (size, body, bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${bg ? `<rect width="${size}" height="${size}" fill="${bg}"/>` : ''}${body}</svg>`;

/* the sticky-note tile: yellow, ink border, hard shadow, the mark on top. Transparent around it. */
function tile(size = 512, o = {}) {
  const k = size / 512, bw = (o.border ?? 18) * k, sh = (o.shadow ?? 16) * k, r = (o.radius ?? 104) * k;
  const x = (o.inset ?? 30) * k, s = size - 2 * x - sh;
  const tileRect = (dx, fill) => `<rect x="${x + dx + bw / 2}" y="${x + dx + bw / 2}" width="${s - bw}" height="${s - bw}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="${bw}"/>`;
  return svg(size, (sh ? tileRect(sh, INK) : '') + tileRect(0, Y) + mark(x + s / 2, x + s / 2, s * (o.markScale ?? 0.6) / 24.5, o.mark || {}));
}
/* full-bleed yellow with the mark inside the maskable safe zone (a circle of 40% radius) */
const maskable = (size = 512, fill = 0.5) => svg(size, mark(size / 2, size / 2, size * fill / 24.5), Y);
/* the favicon: a tile without the shadow, heavier lines so it reads at 16px */
const favicon = () => tile(64, { border: 36, shadow: 0, radius: 120, inset: 0, markScale: 0.7, mark: { shadow: 0, outline: 1.2 } });
/* one colour, transparent: Android's themed icon and the manifest's monochrome icon */
const mono = (size = 512, fill = 0.5) => svg(size, mark(size / 2, size / 2, size * fill / 24.5, { outline: 0, shadow: 0, color: '#000000' }));

module.exports = { Y, BLUE, INK, CURVE, HEAD, BOX, CX, CY, mark, svg, tile, maskable, favicon, mono };
