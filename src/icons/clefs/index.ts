import { createIcon } from "../../core/create-icon.ts";

function stroked(d: string, width = 2): string {
  return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function solid(d: string): string {
  return `<path d="${d}" fill="currentColor" stroke="none"/>`;
}

const num = (v: number): number => Number(v.toFixed(2));

// G clef. One continuous stroke: lower hook, spine, upper loop, then a spiral
// that closes on the spine. Outline is the 2px skeleton, filled is the same
// skeleton engraved at calligraphic weight.
const trebleSkeleton =
  "M10.7 20.2 C11.1 20.7 11.9 20.9 12.6 20.6 C13.3 20.3 13.6 19.7 13.5 19.1 " +
  "L11.5 5 C11.3 3.8 11.9 3 12.8 3 C13.9 3 14.9 3.8 14.9 5 " +
  "C14.9 6.2 13.9 7.2 12.5 7.9 C10.2 9 7.2 9.9 6.9 12.6 " +
  "C6.6 15.5 9.2 17.7 11.9 17.6 C14.5 17.5 17 15.7 16.9 13.4 " +
  "C16.8 11.4 14.8 10.2 12.9 10.6 C11.5 10.9 10.7 12 10.9 13.2 " +
  "C11.1 14.2 11.9 14.8 12.8 14.7";

// F clef. Comma body that starts thin at the tail, swells over the belly and
// ends in the solid head; two dots sit to the right of the belly.
const bassBodyOutline =
  "M5.6 20 C8.9 18 13.4 15.2 15 10.6 C16 7.6 14.6 4.8 12 4 " + "C10.6 3.6 8.8 4.2 8.2 5.6";

const bassBodyFilled =
  "M7.9 5.4 C9.6 3.4 11 3.3 12.2 3.4 C14.4 3.6 15.7 6.3 15.5 9.3 " +
  "C15.2 12.8 12 16.4 5.4 20.3 C9.8 16.4 13 12.4 13.3 9.2 " +
  "C13.5 6.9 12.2 5.9 10.6 5.9 C9.6 5.9 8.9 5.8 8.4 6 Z";

const bassBall = (r: number) =>
  `<circle cx="7.5" cy="7.6" r="${r}" fill="currentColor" stroke="none"/>`;

const bassDots = (r: number) =>
  `<circle cx="19" cy="5.9" r="${r}" fill="currentColor" stroke="none"/>` +
  `<circle cx="19" cy="9.9" r="${r}" fill="currentColor" stroke="none"/>`;

// C clef: one connected glyph. Both lobes grow out of the stem at a pointed
// waist and their tips curl away from it, so the shape reads as a single
// symbol rather than a stem plus a "3". The two clefs differ only by how high
// the waist sits.
const cClefPath = (waist: number, dx = 0): string => {
  const x = (v: number) => num(v + dx);
  const y = (v: number) => num(waist + v);
  return (
    `M${x(7)} ${y(0)} C${x(10)} ${y(-0.8)} ${x(13.8)} ${y(-2.1)} ${x(16.4)} ${y(-3.7)} ` +
    `C${x(17.3)} ${y(-4.3)} ${x(17.3)} ${y(-5.5)} ${x(16.3)} ${y(-6.1)} ` +
    `C${x(14.6)} ${y(-6.9)} ${x(11.4)} ${y(-6.6)} ${x(10)} ${y(-5.4)} ` +
    `M${x(7)} ${y(0)} C${x(10)} ${y(0.8)} ${x(13.8)} ${y(2.1)} ${x(16.4)} ${y(3.7)} ` +
    `C${x(17.3)} ${y(4.3)} ${x(17.3)} ${y(5.5)} ${x(16.3)} ${y(6.1)} ` +
    `C${x(14.6)} ${y(6.9)} ${x(11.4)} ${y(6.6)} ${x(10)} ${y(5.4)}`
  );
};

const cClefOutline = (waist: number): string =>
  `<line x1="6.2" y1="${num(waist - 6.6)}" x2="6.2" y2="${num(waist + 6.6)}" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` +
  stroked(cClefPath(waist), 2);

const cClefFilled = (waist: number): string =>
  `<rect x="5" y="${num(waist - 6.6)}" width="2.6" height="13.2" fill="currentColor" stroke="none"/>` +
  stroked(cClefPath(waist, 0.2), 3);

export const treble = createIcon({
  name: "clef-treble",
  category: "clef",
  variant: "outline",
  svgContent: stroked(trebleSkeleton, 2),
});

export const trebleFilled = createIcon({
  name: "clef-treble-filled",
  category: "clef",
  variant: "filled",
  svgContent: stroked(trebleSkeleton, 2.8),
});

export const bass = createIcon({
  name: "clef-bass",
  category: "clef",
  variant: "outline",
  svgContent: bassBall(2.2) + stroked(bassBodyOutline, 2) + bassDots(1.15),
});

export const bassFilled = createIcon({
  name: "clef-bass-filled",
  category: "clef",
  variant: "filled",
  svgContent: solid(bassBodyFilled) + bassBall(2.5) + bassDots(1.35),
});

export const alto = createIcon({
  name: "clef-alto",
  category: "clef",
  variant: "outline",
  svgContent: cClefOutline(12),
});

export const altoFilled = createIcon({
  name: "clef-alto-filled",
  category: "clef",
  variant: "filled",
  svgContent: cClefFilled(12),
});

export const tenor = createIcon({
  name: "clef-tenor",
  category: "clef",
  variant: "outline",
  svgContent: cClefOutline(10),
});

export const tenorFilled = createIcon({
  name: "clef-tenor-filled",
  category: "clef",
  variant: "filled",
  svgContent: cClefFilled(10),
});
