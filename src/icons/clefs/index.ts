import { createIcon } from "../../core/create-icon.ts";

function stroked(d: string, width = 2, transform = ""): string {
  return `<path d="${d}"${transform ? ` transform="${transform}"` : ""} fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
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

// Neutral (percussion) clef: two bare bars for an unpitched or percussion
// staff. The solid variant casts the bars as blocks of the same weight.
export const percussion = createIcon({
  name: "clef-percussion",
  category: "clef",
  variant: "outline",
  svgContent:
    '<line x1="9" y1="4" x2="9" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<line x1="15" y1="4" x2="15" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
});

export const percussionFilled = createIcon({
  name: "clef-percussion-filled",
  category: "clef",
  variant: "filled",
  svgContent:
    '<rect x="7.7" y="3.8" width="3" height="16.4" rx="0.7" fill="currentColor" stroke="none"/>' +
    '<rect x="13.3" y="3.8" width="3" height="16.4" rx="0.7" fill="currentColor" stroke="none"/>',
});

// Tablature clef: the TAB letterform inside a staff frame. Letters use the same
// 2px stroke as the frame; the solid variant casts them as blocks so they stay
// legible at 24px.
const tabFrame =
  '<rect x="3" y="4.5" width="18" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>';

const tabLetters =
  stroked("M6.4 8.9 L9.4 8.9 M7.9 8.9 L7.9 15.4", 2) +
  stroked("M10.7 15.4 L12.1 8.9 L13.5 15.4 M11.2 12.9 L13 12.9", 2) +
  stroked(
    "M14.9 8.9 L16.3 8.9 C17.4 8.9 17.8 9.5 17.8 10.4 C17.8 11.3 17.4 11.9 16.3 11.9 L14.9 11.9 " +
      "M14.9 11.9 L16.5 11.9 C17.6 11.9 18 12.6 18 13.6 C18 14.6 17.6 15.4 16.5 15.4 L14.9 15.4",
    2,
  );

const tabFrameFilled =
  '<path d="M3 4.5 H21 V19.5 H3 Z M5 6.5 H19 V17.5 H5 Z" fill-rule="evenodd" fill="currentColor" stroke="none"/>';

const tabLettersFilled =
  '<rect x="6.4" y="8.7" width="3" height="1.7" rx="0.3" fill="currentColor" stroke="none"/>' +
  '<rect x="7.1" y="10.4" width="1.6" height="5.1" fill="currentColor" stroke="none"/>' +
  '<path d="M12.1 8.5 L14.3 15.5 L9.9 15.5 Z M12.1 11.3 L13.3 15.5 L10.9 15.5 Z" fill-rule="evenodd" fill="currentColor" stroke="none"/>' +
  '<rect x="10.9" y="12.7" width="2.4" height="1.5" fill="currentColor" stroke="none"/>' +
  '<rect x="14.9" y="8.7" width="1.6" height="6.8" fill="currentColor" stroke="none"/>' +
  '<ellipse cx="16.5" cy="10.2" rx="1.7" ry="1.5" fill="currentColor" stroke="none"/>' +
  '<ellipse cx="16.7" cy="13.9" rx="1.8" ry="1.6" fill="currentColor" stroke="none"/>';

export const tab = createIcon({
  name: "clef-tab",
  category: "clef",
  variant: "outline",
  svgContent: tabFrame + tabLetters,
});

export const tabFilled = createIcon({
  name: "clef-tab-filled",
  category: "clef",
  variant: "filled",
  svgContent: tabFrameFilled + tabLettersFilled,
});

// Subbass F clef. It repeats the bass body, compressed (k) and dropped (dy) so
// the belly and dots sit one slot lower on the staff.
const SD = 1.8;
const SK = 0.92;

const fy = (y: number, dy: number, k: number): number => num(12 + (y - 12) * k + dy);

const fClefBodyOutline = (dy: number, k: number): string => {
  const p = (x: number, y: number) => `${num(x)} ${fy(y, dy, k)}`;
  return (
    `M${p(5.6, 20)} C${p(8.9, 18)} ${p(13.4, 15.2)} ${p(15, 10.6)} ` +
    `C${p(16, 7.6)} ${p(14.6, 4.8)} ${p(12, 4)} ` +
    `C${p(10.6, 3.6)} ${p(8.8, 4.2)} ${p(8.2, 5.6)}`
  );
};

const fClefBodyFilled = (dy: number, k: number): string => {
  const p = (x: number, y: number) => `${num(x)} ${fy(y, dy, k)}`;
  return (
    `M${p(7.9, 5.4)} C${p(9.6, 3.4)} ${p(11, 3.3)} ${p(12.2, 3.4)} ` +
    `C${p(14.4, 3.6)} ${p(15.7, 6.3)} ${p(15.5, 9.3)} ` +
    `C${p(15.2, 12.8)} ${p(12, 16.4)} ${p(5.4, 20.3)} ` +
    `C${p(9.8, 16.4)} ${p(13, 12.4)} ${p(13.3, 9.2)} ` +
    `C${p(13.5, 6.9)} ${p(12.2, 5.9)} ${p(10.6, 5.9)} ` +
    `C${p(9.6, 5.9)} ${p(8.9, 5.8)} ${p(8.4, 6)} Z`
  );
};

const subbassBall = (r: number) =>
  `<circle cx="7.5" cy="${fy(7.6, SD, SK)}" r="${r}" fill="currentColor" stroke="none"/>`;

const subbassDots = (r: number) =>
  `<circle cx="19" cy="${fy(5.9, SD, SK)}" r="${r}" fill="currentColor" stroke="none"/>` +
  `<circle cx="19" cy="${fy(9.9, SD, SK)}" r="${r}" fill="currentColor" stroke="none"/>`;

export const subbass = createIcon({
  name: "clef-subbass",
  category: "clef",
  variant: "outline",
  svgContent: subbassBall(2.2) + stroked(fClefBodyOutline(SD, SK), 2) + subbassDots(1.15),
});

export const subbassFilled = createIcon({
  name: "clef-subbass-filled",
  category: "clef",
  variant: "filled",
  svgContent: solid(fClefBodyFilled(SD, SK)) + subbassBall(2.5) + subbassDots(1.35),
});

// Octave treble clefs. The full G clef stays legible and the small 8 sits in
// the top or bottom right corner, clear of the spiral and the tail.
const octaveEightOutline = (cx: number, cy: number, strokeWidth: number): string => {
  const y = (v: number) => num(cy + v);
  return (
    `<ellipse cx="${cx}" cy="${y(-1.35)}" rx="1.35" ry="0.9" fill="none" stroke="currentColor" stroke-width="${strokeWidth}"/>` +
    `<ellipse cx="${cx}" cy="${y(1.35)}" rx="1.5" ry="0.95" fill="none" stroke="currentColor" stroke-width="${strokeWidth}"/>`
  );
};

const octaveEightSolid = (cx: number, cy: number): string => {
  const y = (v: number) => num(cy + v);
  const x = (v: number) => num(cx + v);
  const body =
    `M${x(0)} ${y(-2.35)} C${x(1.4)} ${y(-2.35)} ${x(2.2)} ${y(-1.7)} ${x(2.2)} ${y(-1)} ` +
    `C${x(2.2)} ${y(-0.35)} ${x(1.8)} ${y(0.05)} ${x(1.3)} ${y(0.15)} ` +
    `C${x(2)} ${y(0.4)} ${x(2.4)} ${y(0.9)} ${x(2.4)} ${y(1.35)} ` +
    `C${x(2.4)} ${y(2.1)} ${x(1.6)} ${y(2.4)} ${x(0)} ${y(2.4)} ` +
    `C${x(-1.6)} ${y(2.4)} ${x(-2.4)} ${y(2.1)} ${x(-2.4)} ${y(1.35)} ` +
    `C${x(-2.4)} ${y(0.9)} ${x(-2)} ${y(0.4)} ${x(-1.3)} ${y(0.15)} ` +
    `C${x(-1.8)} ${y(0.05)} ${x(-2.2)} ${y(-0.35)} ${x(-2.2)} ${y(-1)} ` +
    `C${x(-2.2)} ${y(-1.7)} ${x(-1.4)} ${y(-2.35)} ${x(0)} ${y(-2.35)} Z`;
  const upper = `M${x(-0.6)} ${y(-1.35)} a0.6 0.52 0 1 0 1.2 0 a0.6 0.52 0 1 0 -1.2 0`;
  const lower = `M${x(-0.75)} ${y(1.35)} a0.75 0.58 0 1 0 1.5 0 a0.75 0.58 0 1 0 -1.5 0`;
  return `<path d="${body} ${upper} ${lower}" fill-rule="evenodd" fill="currentColor" stroke="none"/>`;
};

export const trebleOctaveUp = createIcon({
  name: "clef-treble-octave-up",
  category: "clef",
  variant: "outline",
  svgContent: stroked(trebleSkeleton, 2) + octaveEightOutline(19.6, 5.2, 1.5),
});

export const trebleOctaveUpFilled = createIcon({
  name: "clef-treble-octave-up-filled",
  category: "clef",
  variant: "filled",
  svgContent: stroked(trebleSkeleton, 2.8) + octaveEightSolid(19.6, 5.2),
});

export const trebleOctaveDown = createIcon({
  name: "clef-treble-octave-down",
  category: "clef",
  variant: "outline",
  svgContent: stroked(trebleSkeleton, 2) + octaveEightOutline(19.6, 18.6, 1.5),
});

export const trebleOctaveDownFilled = createIcon({
  name: "clef-treble-octave-down-filled",
  category: "clef",
  variant: "filled",
  svgContent: stroked(trebleSkeleton, 2.8) + octaveEightSolid(19.6, 18.6),
});
