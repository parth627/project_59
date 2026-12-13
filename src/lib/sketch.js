// Renders the START → FINISH stick-figure drawings from src/data/library/illustrations.js as SVG markup.
import { ILLUSTRATIONS } from "../data/library/illustrations";

export const SKETCH_VIEWBOX = "0 0 240 104";
const FALLBACK = "airsquat";

const L = (a, b, w) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke-width="${w}"/>`;

/** One posed figure: head, neck, torso, then legs and arms (thicker limbs nearer the body). */
function figure(p) {
  let s = `<circle class="hd" cx="${p.h[0]}" cy="${p.h[1]}" r="6"/>` + L(p.h, p.s, 3) + L(p.s, p.p, 5.5);
  for (const k of ["l1", "l2"]) if (p[k]) s += L(p.p, p[k][0], 4) + L(p[k][0], p[k][1], 4);
  for (const k of ["r1", "r2"]) if (p[k]) s += L(p.s, p[k][0], 3.2) + L(p[k][0], p[k][1], 3.2);
  return s;
}

const cache = new Map();

/** Inner markup of `<svg class="sk" viewBox={SKETCH_VIEWBOX}>` for an illustration key (unknown keys fall back to air squat). */
export function sketchMarkup(id) {
  if (cache.has(id)) return cache.get(id);
  const d = ILLUSTRATIONS[id] || ILLUSTRATIONS[FALLBACK];
  let out;
  if (!d.B) {
    out = `<g transform="translate(65,0)">${d.eq || ""}${d.eqA || ""}${figure(d.A)}</g><text class="lb" x="120" y="102">HOLD</text>`;
  } else {
    const frame = (pose, eq, x) => `<g transform="translate(${x},0)">${d.eq || ""}${eq || ""}${figure(pose)}</g>`;
    const [left, right] = d.lab || ["start", "finish"];
    out = frame(d.A, d.eqA, 0) + frame(d.B, d.eqB, 130)
      + `<path class="ar" d="M112,50 L128,50 M123,45 L128,50 L123,55"/>`
      + `<text class="lb" x="55" y="102">${left.toUpperCase()}</text><text class="lb" x="185" y="102">${right.toUpperCase()}</text>`;
  }
  cache.set(id, out);
  return out;
}

/** The complete `<svg>` element as a string. */
export const sketchSvg = (id) => `<svg class="sk" viewBox="${SKETCH_VIEWBOX}">${sketchMarkup(id)}</svg>`;
