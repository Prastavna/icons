import { createIcon } from "../../core/create-icon.ts";
import { dot } from "../../core/notation.ts";

// Repeat dots sit at one third and two thirds of the glyph height.
const DOT_Y = [9.3, 14.7] as const;

function repeatDots(cx: number, r: number): string {
  return DOT_Y.map((cy) => dot(cx, cy, r)).join("");
}

function vertBar(x: number, width: number): string {
  return `<rect x="${x}" y="4" width="${width}" height="16" fill="currentColor" stroke="none"/>`;
}

// Italic lettering for D.C. and D.S. The letters are drawn as monoline paths
// so they stay legible without a font. Cap height 9.2–16.4.
function letterD(x: number, weight: number): string {
  const d = [
    `M${x + 0.95} 16.4`,
    `L${x + 1.9} 9.2`,
    `C${x + 4.3} 9.1 ${x + 5.5} 10.4 ${x + 5.4} 12.4`,
    `C${x + 5.3} 14.9 ${x + 3.8} 16.2 ${x + 0.95} 16.4`,
    "Z",
  ].join(" ");
  return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function letterC(x: number, weight: number): string {
  const d = [
    `M${x + 4.5} 10.5`,
    `C${x + 3.7} 8.6 ${x + 1.2} 8.6 ${x + 0.5} 10.9`,
    `C${x - 0.1} 13.2 ${x + 0.6} 15.8 ${x + 2.9} 16.5`,
    `C${x + 3.7} 16.7 ${x + 4.3} 16.5 ${x + 4.6} 16`,
  ].join(" ");
  return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function letterS(x: number, weight: number): string {
  const d = [
    `M${x + 4.6} 10.3`,
    `C${x + 4.5} 8.6 ${x + 2.5} 8.1 ${x + 1.4} 8.8`,
    `C${x + 0.2} 9.5 ${x + 0.4} 11.1 ${x + 1.8} 12`,
    `C${x + 3.2} 12.9 ${x + 4.5} 13.5 ${x + 4.3} 15`,
    `C${x + 4.1} 16.5 ${x + 2.3} 16.8 ${x + 0.4} 16.2`,
  ].join(" ");
  return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function terminator(cx: number, r: number): string {
  return `<circle cx="${cx}" cy="16" r="${r}" fill="currentColor" stroke="none"/>`;
}

function repeatText(second: "C" | "S", filled: boolean): string {
  const weight = filled ? 2.8 : 2;
  const first: string = letterD(3.2, weight);
  const mark = second === "C" ? letterC(13.2, weight) : letterS(13.2, weight);
  return (
    first + terminator(10.9, filled ? 0.95 : 0.8) + mark + terminator(20.3, filled ? 0.95 : 0.8)
  );
}

function ring(cx: number, cy: number, radius: number, thickness: number): string {
  const inner = radius - thickness;
  const d = [
    `M${cx - radius} ${cy}`,
    `a${radius} ${radius} 0 1 0 ${radius * 2} 0`,
    `a${radius} ${radius} 0 1 0 ${-radius * 2} 0`,
    "Z",
    `M${cx - inner} ${cy}`,
    `a${inner} ${inner} 0 1 0 ${inner * 2} 0`,
    `a${inner} ${inner} 0 1 0 ${-inner * 2} 0`,
    "Z",
  ].join(" ");
  return `<path d="${d}" fill-rule="evenodd" fill="currentColor" stroke="none"/>`;
}

// Segno: an S whose upper bowl opens right and lower bowl opens left,
// crossed by a tall rising slash, with a dot in the north-east and
// south-west quadrants. The dots stand clear of the S and the slash.
const segnoStem =
  "M14.6 7.2 C14.6 5.6 12.8 4.8 11.1 5.2 C9.3 5.6 8.6 7.2 9.4 8.7 C10.3 10.3 12.6 10.7 13.6 11.9 C14.6 13.1 14.4 15.4 12.8 16.6 C11.2 17.8 9 17.4 8.2 16";

export const bar = createIcon({
  name: "repeat-bar",
  category: "repeat",
  variant: "outline",
  svgContent: vertBar(6.8, 2) + vertBar(10.8, 2) + repeatDots(16, 1.3),
});

export const barFilled = createIcon({
  name: "repeat-bar-filled",
  category: "repeat",
  variant: "filled",
  svgContent: vertBar(6.4, 2.6) + vertBar(11, 2.6) + repeatDots(16.3, 1.45),
});

export const sign = createIcon({
  name: "repeat-sign",
  category: "repeat",
  variant: "outline",
  svgContent:
    '<line x1="6.2" y1="18.2" x2="17.8" y2="5.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    dot(8.6, 8.4, 1.35) +
    dot(15.4, 15.6, 1.35),
});

export const signFilled = createIcon({
  name: "repeat-sign-filled",
  category: "repeat",
  variant: "filled",
  svgContent:
    '<line x1="6.4" y1="18" x2="17.6" y2="6" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>' +
    dot(8.6, 8.4, 1.55) +
    dot(15.4, 15.6, 1.55),
});

export const segno = createIcon({
  name: "repeat-segno",
  category: "repeat",
  variant: "outline",
  svgContent:
    `<path d="${segnoStem}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
    '<line x1="7.4" y1="20.6" x2="16.6" y2="4.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>' +
    dot(19, 6.2, 1.2) +
    dot(5, 17.8, 1.2),
});

export const segnoFilled = createIcon({
  name: "repeat-segno-filled",
  category: "repeat",
  variant: "filled",
  svgContent:
    `<path d="${segnoStem}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` +
    '<line x1="7.2" y1="20.8" x2="16.8" y2="4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
    dot(19.2, 6, 1.45) +
    dot(4.8, 18, 1.45),
});

export const coda = createIcon({
  name: "repeat-coda",
  category: "repeat",
  variant: "outline",
  svgContent:
    '<circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<line x1="12" y1="3.6" x2="12" y2="20.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<line x1="3.6" y1="12" x2="20.4" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
});

export const codaFilled = createIcon({
  name: "repeat-coda-filled",
  category: "repeat",
  variant: "filled",
  svgContent:
    ring(12, 12, 6.4, 2.7) +
    '<rect x="10.6" y="3.1" width="2.8" height="17.8" fill="currentColor" stroke="none"/>' +
    '<rect x="3.1" y="10.6" width="17.8" height="2.8" fill="currentColor" stroke="none"/>',
});

export const dalSegno = createIcon({
  name: "repeat-dal-segno",
  category: "repeat",
  variant: "outline",
  svgContent: repeatText("S", false),
});

export const dalSegnoFilled = createIcon({
  name: "repeat-dal-segno-filled",
  category: "repeat",
  variant: "filled",
  svgContent: repeatText("S", true),
});

export const daCapo = createIcon({
  name: "repeat-da-capo",
  category: "repeat",
  variant: "outline",
  svgContent: repeatText("C", false),
});

export const daCapoFilled = createIcon({
  name: "repeat-da-capo-filled",
  category: "repeat",
  variant: "filled",
  svgContent: repeatText("C", true),
});

/* --------------------------------------------------- further repeat texts */

// The letters below extend the D.C./D.S. face to the words that direct a
// player back to a sign. They share one box so every text sits on the same
// baseline: `top` is the cap line, `base` the baseline, and the cap height
// drives every measurement (slant 0.13, stroke weight per variant).

const n = (value: number): number => Math.round(value * 100) / 100;

interface Face {
  top: number;
  base: number;
  weight: number;
  filled: boolean;
}

function glyphPath(d: string, weight: number): string {
  return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function capD(x: number, f: Face): string {
  const h = f.base - f.top;
  const t = f.top;
  const d = [
    `M${n(x + 0.13 * h)} ${f.base}`,
    `L${n(x + 0.26 * h)} ${n(t)}`,
    `C${n(x + 0.6 * h)} ${n(t - 0.014 * h)} ${n(x + 0.76 * h)} ${n(t + 0.167 * h)} ${n(x + 0.75 * h)} ${n(t + 0.444 * h)}`,
    `C${n(x + 0.736 * h)} ${n(t + 0.792 * h)} ${n(x + 0.528 * h)} ${n(t + 0.972 * h)} ${n(x + 0.13 * h)} ${f.base}`,
    "Z",
  ].join(" ");
  return glyphPath(d, f.weight);
}

function capC(x: number, f: Face): string {
  const h = f.base - f.top;
  const t = f.top;
  const d = [
    `M${n(x + 0.625 * h)} ${n(t + 0.181 * h)}`,
    `C${n(x + 0.514 * h)} ${n(t - 0.083 * h)} ${n(x + 0.167 * h)} ${n(t - 0.083 * h)} ${n(x + 0.069 * h)} ${n(t + 0.236 * h)}`,
    `C${n(x - 0.014 * h)} ${n(t + 0.556 * h)} ${n(x + 0.083 * h)} ${n(t + 0.917 * h)} ${n(x + 0.403 * h)} ${n(t + 1.014 * h)}`,
    `C${n(x + 0.514 * h)} ${n(t + 1.042 * h)} ${n(x + 0.597 * h)} ${n(t + 1.014 * h)} ${n(x + 0.639 * h)} ${n(t + 0.972 * h)}`,
  ].join(" ");
  return glyphPath(d, f.weight);
}

function capS(x: number, f: Face): string {
  const h = f.base - f.top;
  const t = f.top;
  const d = [
    `M${n(x + 0.639 * h)} ${n(t + 0.153 * h)}`,
    `C${n(x + 0.625 * h)} ${n(t - 0.083 * h)} ${n(x + 0.347 * h)} ${n(t - 0.153 * h)} ${n(x + 0.194 * h)} ${n(t - 0.056 * h)}`,
    `C${n(x + 0.028 * h)} ${n(t + 0.042 * h)} ${n(x + 0.056 * h)} ${n(t + 0.264 * h)} ${n(x + 0.25 * h)} ${n(t + 0.389 * h)}`,
    `C${n(x + 0.444 * h)} ${n(t + 0.514 * h)} ${n(x + 0.625 * h)} ${n(t + 0.597 * h)} ${n(x + 0.597 * h)} ${n(t + 0.806 * h)}`,
    `C${n(x + 0.569 * h)} ${n(t + 1.014 * h)} ${n(x + 0.319 * h)} ${n(t + 1.056 * h)} ${n(x + 0.056 * h)} ${n(t + 0.972 * h)}`,
  ].join(" ");
  return glyphPath(d, f.weight);
}

function capF(x: number, f: Face): string {
  const h = f.base - f.top;
  const t = f.top;
  const s = 0.13 * h;
  const bar = 0.45 * h;
  const d = [
    `M${n(x)} ${f.base}`,
    `L${n(x + s)} ${n(t)}`,
    `L${n(x + s + 0.55 * h)} ${n(t)}`,
    `M${n(x + 0.55 * s)} ${n(t + bar)}`,
    `L${n(x + 0.55 * s + 0.48 * h)} ${n(t + bar)}`,
  ].join(" ");
  return glyphPath(d, f.weight);
}

function capE(x: number, f: Face): string {
  const h = f.base - f.top;
  const t = f.top;
  const s = 0.13 * h;
  const mid = t + 0.47 * h;
  const d = [
    `M${n(x + 0.06 * h)} ${f.base}`,
    `L${n(x + 0.06 * h + s)} ${n(t)}`,
    `L${n(x + 0.06 * h + s + 0.53 * h)} ${n(t)}`,
    `M${n(x + 0.06 * h + 0.54 * s)} ${n(mid)}`,
    `L${n(x + 0.06 * h + 0.54 * s + 0.5 * h)} ${n(mid)}`,
    `M${n(x + 0.06 * h)} ${f.base}`,
    `L${n(x + 0.06 * h + 0.6 * h)} ${f.base}`,
  ].join(" ");
  return glyphPath(d, f.weight);
}

function capI(x: number, f: Face): string {
  const h = f.base - f.top;
  const d = [`M${n(x + 0.05 * h)} ${f.base}`, `L${n(x + 0.18 * h)} ${n(f.top)}`].join(" ");
  return glyphPath(d, f.weight);
}

function capN(x: number, f: Face): string {
  const h = f.base - f.top;
  const d = [
    `M${n(x + 0.05 * h)} ${f.base}`,
    `L${n(x + 0.18 * h)} ${n(f.top)}`,
    `L${n(x + 0.62 * h)} ${f.base}`,
    `L${n(x + 0.75 * h)} ${n(f.top)}`,
  ].join(" ");
  return glyphPath(d, f.weight);
}

function capM(x: number, f: Face): string {
  const h = f.base - f.top;
  const t = f.top;
  const d = [
    `M${n(x + 0.06 * h)} ${f.base}`,
    `L${n(x + 0.19 * h)} ${n(t)}`,
    `L${n(x + 0.4 * h)} ${n(t + 0.55 * h)}`,
    `L${n(x + 0.61 * h)} ${n(t)}`,
    `L${n(x + 0.74 * h)} ${f.base}`,
  ].join(" ");
  return glyphPath(d, f.weight);
}

function period(cx: number, f: Face): string {
  const h = f.base - f.top;
  return dot(n(cx), n(f.base - 0.056 * h), n(h * (f.filled ? 0.132 : 0.111)));
}

// Widths and glyphs of the shared italic capitals, in cap-height units. A
// period is its own glyph so "D.C." and "sim." keep tight dot spacing.
const CAP_WIDTH: Record<string, number> = {
  ".": 0.26,
  C: 0.65,
  D: 0.76,
  E: 0.77,
  F: 0.72,
  I: 0.23,
  M: 0.8,
  N: 0.8,
  S: 0.65,
};

const CAP_GLYPH: Record<string, (x: number, f: Face) => string> = {
  C: capC,
  D: capD,
  E: capE,
  F: capF,
  I: capI,
  M: capM,
  N: capN,
  S: capS,
};

/** Draw a line of capitals, centered on the canvas width. */
function capsLine(text: string, f: Face, gap = 0.16): string {
  const h = f.base - f.top;
  let total = 0;
  let index = 0;
  for (const ch of text) {
    total += (CAP_WIDTH[ch] ?? 0.6) * h + (index ? gap * h : 0);
    index += 1;
  }
  let cursor = 12 - total / 2;
  let out = "";
  for (const ch of text) {
    const glyph = CAP_GLYPH[ch];
    out += glyph ? glyph(cursor, f) : period(cursor + 0.13 * h, f);
    cursor += ((CAP_WIDTH[ch] ?? 0.6) + gap) * h;
  }
  return out;
}

// "D.C. al Fine" / "D.S. al Fine" need two lines to stay legible at 24 px:
// the direction on top, the stopping word below.
function alFineText(mark: string, filled: boolean): string {
  const head: Face = { top: 5.75, base: 11.15, weight: filled ? 2.3 : 2, filled };
  const tail: Face = { top: 13.9, base: 19.1, weight: filled ? 2.2 : 1.9, filled };
  return capsLine(mark, head, 0.12) + capsLine("FINE", tail);
}

const WORD: Face = { top: 9.8, base: 16.4, weight: 2, filled: false };
const WORD_FILLED: Face = { top: 9.8, base: 16.4, weight: 2.5, filled: true };

export const fine = createIcon({
  name: "repeat-fine",
  category: "repeat",
  variant: "outline",
  svgContent: capsLine("FINE", WORD),
});

export const fineFilled = createIcon({
  name: "repeat-fine-filled",
  category: "repeat",
  variant: "filled",
  svgContent: capsLine("FINE", WORD_FILLED),
});

export const daCapoAlFine = createIcon({
  name: "repeat-da-capo-al-fine",
  category: "repeat",
  variant: "outline",
  svgContent: alFineText("D.C.", false),
});

export const daCapoAlFineFilled = createIcon({
  name: "repeat-da-capo-al-fine-filled",
  category: "repeat",
  variant: "filled",
  svgContent: alFineText("D.C.", true),
});

export const dalSegnoAlFine = createIcon({
  name: "repeat-dal-segno-al-fine",
  category: "repeat",
  variant: "outline",
  svgContent: alFineText("D.S.", false),
});

export const dalSegnoAlFineFilled = createIcon({
  name: "repeat-dal-segno-al-fine-filled",
  category: "repeat",
  variant: "filled",
  svgContent: alFineText("D.S.", true),
});

export const simile = createIcon({
  name: "repeat-simile",
  category: "repeat",
  variant: "outline",
  svgContent: capsLine("SIM.", WORD),
});

export const simileFilled = createIcon({
  name: "repeat-simile-filled",
  category: "repeat",
  variant: "filled",
  svgContent: capsLine("SIM.", WORD_FILLED),
});
