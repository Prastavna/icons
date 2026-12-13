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
