import { createIcon } from "../../core/create-icon.ts";

const n = (value: number): number => Math.round(value * 100) / 100;

const strokePath = (d: string, width = 2, transform = ""): string =>
  `<path d="${d}"${transform ? ` transform="${transform}"` : ""} fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

const solidPath = (d: string, evenOdd = false, transform = ""): string =>
  `<path d="${d}"${evenOdd ? ' fill-rule="evenodd"' : ""}${
    transform ? ` transform="${transform}"` : ""
  } fill="currentColor" stroke="none"/>`;

const line = (x1: number, y1: number, x2: number, y2: number, width = 2): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${width}" stroke-linecap="round"/>`;

const circleStroke = (cx: number, cy: number, r: number, width = 2): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="${width}"/>`;

const circleSolid = (cx: number, cy: number, r: number): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none"/>`;

const ellipseStroke = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  width = 2,
  rotation = 0,
): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${
    rotation ? ` transform="rotate(${rotation} ${cx} ${cy})"` : ""
  } fill="none" stroke="currentColor" stroke-width="${width}"/>`;

const ellipseSolid = (cx: number, cy: number, rx: number, ry: number, rotation = 0): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${
    rotation ? ` transform="rotate(${rotation} ${cx} ${cy})"` : ""
  } fill="currentColor" stroke="none"/>`;

const box = (x: number, y: number, w: number, h: number, r = 0, width = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ""} fill="none" stroke="currentColor" stroke-width="${width}"/>`;

const solidBox = (x: number, y: number, w: number, h: number, r = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ""} fill="currentColor" stroke="none"/>`;

const circleShape = (cx: number, cy: number, r: number): string =>
  `M${n(cx - r)} ${cy}a${r} ${r} 0 1 0 ${n(r * 2)} 0a${r} ${r} 0 1 0 ${n(-r * 2)} 0Z`;

const ellipseShape = (cx: number, cy: number, rx: number, ry: number): string =>
  `M${n(cx - rx)} ${cy}a${rx} ${ry} 0 1 0 ${n(rx * 2)} 0a${rx} ${ry} 0 1 0 ${n(-rx * 2)} 0Z`;

const roundRect = (x: number, y: number, w: number, h: number, r: number): string =>
  `M${n(x + r)} ${y}H${n(x + w - r)}A${r} ${r} 0 0 1 ${n(x + w)} ${n(y + r)}V${n(y + h - r)}A${r} ${r} 0 0 1 ${n(x + w - r)} ${n(y + h)}H${n(x + r)}A${r} ${r} 0 0 1 ${x} ${n(y + h - r)}V${n(y + r)}A${r} ${r} 0 0 1 ${n(x + r)} ${y}Z`;

/** Solid rim: a filled ring with the head cut out. */
const rimSolid = (cx: number, cy: number, r: number, thickness: number): string =>
  solidPath(circleShape(cx, cy, r) + circleShape(cx, cy, r - thickness), true);

/** Solid bar of the given width, used for rods, legs and stands. */
const solidBar = (x1: number, y1: number, x2: number, y2: number, width = 1.8): string => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = (-dy / len) * (width / 2);
  const uy = (dx / len) * (width / 2);
  return solidPath(
    `M${n(x1 + ux)} ${n(y1 + uy)}L${n(x2 + ux)} ${n(y2 + uy)}L${n(x2 - ux)} ${n(y2 - uy)}L${n(x1 - ux)} ${n(y1 - uy)}Z`,
  );
};

/** Tapered stick, thicker at the first point. */
const taperShape = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  w1: number,
  w2: number,
): string => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = -dy / len;
  const uy = dx / len;
  return (
    `M${n(x1 + ux * (w1 / 2))} ${n(y1 + uy * (w1 / 2))}` +
    `L${n(x2 + ux * (w2 / 2))} ${n(y2 + uy * (w2 / 2))}` +
    `L${n(x2 - ux * (w2 / 2))} ${n(y2 - uy * (w2 / 2))}` +
    `L${n(x1 - ux * (w1 / 2))} ${n(y1 - uy * (w1 / 2))}Z`
  );
};

/* ------------------------------------------------------------------- kick */

export const kick = createIcon({
  name: "percussion-kick",
  category: "percussion",
  variant: "outline",
  svgContent:
    circleStroke(12, 10.4, 8.0) +
    circleStroke(12, 10.4, 6.5, 1.6) +
    line(12, 18.2, 12, 19.8, 2.2) +
    box(7.6, 19.4, 8.8, 1.8, 0.9, 1.8),
});

export const kickFilled = createIcon({
  name: "percussion-kick-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    rimSolid(12, 10.4, 8.0, 1.6) +
    circleSolid(12, 10.4, 4.7) +
    solidBar(12, 18.2, 12, 19.8, 2.2) +
    solidBox(7.6, 19.4, 8.8, 1.8, 0.9),
});

/* ------------------------------------------------------------------ snare */

export const snare = createIcon({
  name: "percussion-snare",
  category: "percussion",
  variant: "outline",
  svgContent:
    circleStroke(12, 9.6, 6.2) +
    circleStroke(12, 9.6, 4.8, 1.6) +
    line(8.9, 12.7, 15.1, 6.5, 1.5) +
    line(8.9, 6.5, 15.1, 12.7, 1.5) +
    line(12, 15.8, 12, 20.8, 1.8) +
    line(12, 18.2, 8.8, 21.1, 1.6) +
    line(12, 18.2, 15.2, 21.1, 1.6),
});

export const snareFilled = createIcon({
  name: "percussion-snare-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    rimSolid(12, 9.6, 6.2, 1.5) +
    solidBar(8.9, 12.7, 15.1, 6.5, 1.4) +
    solidBar(8.9, 6.5, 15.1, 12.7, 1.4) +
    solidBar(12, 15.8, 12, 20.8, 1.8) +
    solidBar(12, 18.2, 8.8, 21.1, 1.6) +
    solidBar(12, 18.2, 15.2, 21.1, 1.6),
});

/* ---------------------------------------------------------- hi-hat closed */

export const hiHatClosed = createIcon({
  name: "percussion-hi-hat-closed",
  category: "percussion",
  variant: "outline",
  svgContent:
    ellipseStroke(12, 7.4, 7.4, 1.2) +
    ellipseStroke(12, 9.6, 7.0, 1.2) +
    line(12, 9.6, 12, 20.8, 1.8) +
    line(12, 18.2, 8.8, 21.1, 1.6) +
    line(12, 18.2, 15.2, 21.1, 1.6),
});

export const hiHatClosedFilled = createIcon({
  name: "percussion-hi-hat-closed-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    ellipseSolid(12, 7.4, 7.4, 1.2) +
    ellipseSolid(12, 9.6, 7.0, 1.2) +
    solidBar(12, 9.6, 12, 20.8, 1.8) +
    solidBar(12, 18.2, 8.8, 21.1, 1.6) +
    solidBar(12, 18.2, 15.2, 21.1, 1.6),
});

/* ------------------------------------------------------------ hi-hat open */

export const hiHatOpen = createIcon({
  name: "percussion-hi-hat-open",
  category: "percussion",
  variant: "outline",
  svgContent:
    ellipseStroke(12, 5.2, 7.4, 1.15) +
    ellipseStroke(12, 10.6, 7.0, 1.15) +
    line(12, 5.2, 12, 20.8, 1.8) +
    line(12, 18.2, 8.8, 21.1, 1.6) +
    line(12, 18.2, 15.2, 21.1, 1.6),
});

export const hiHatOpenFilled = createIcon({
  name: "percussion-hi-hat-open-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    ellipseSolid(12, 5.2, 7.4, 1.15) +
    ellipseSolid(12, 10.6, 7.0, 1.15) +
    solidBar(12, 5.2, 12, 20.8, 1.8) +
    solidBar(12, 18.2, 8.8, 21.1, 1.6) +
    solidBar(12, 18.2, 15.2, 21.1, 1.6),
});

/* ------------------------------------------------------------------- ride */

// A cymbal is a shallow lens with a raised bell at the centre. Both variants
// use the same silhouette so the bell reads at small sizes.
const rideDeck =
  "M3.4 7.2C3.6 5.2 8.0 4.6 10.4 4.6C11.0 3.8 13.0 3.8 13.6 4.6C16.0 4.6 20.4 5.2 20.6 7.2C20.4 9.2 16.0 9.8 12 9.8C8.0 9.8 3.6 9.2 3.4 7.2Z";

export const ride = createIcon({
  name: "percussion-ride",
  category: "percussion",
  variant: "outline",
  svgContent:
    strokePath(rideDeck) +
    line(12, 9.6, 12, 20.8, 1.8) +
    line(12, 18.2, 8.2, 21.1, 1.6) +
    line(12, 18.2, 15.8, 21.1, 1.6),
});

export const rideFilled = createIcon({
  name: "percussion-ride-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    solidPath(rideDeck) +
    solidBar(12, 9.6, 12, 20.8, 1.8) +
    solidBar(12, 18.2, 8.2, 21.1, 1.6) +
    solidBar(12, 18.2, 15.8, 21.1, 1.6),
});

/* ------------------------------------------------------------------ crash */

// The crash sits higher and tilts back, with two short impact strokes above
// the bell.
const crashDeck =
  "M4.4 8.3C4.6 6.6 8.4 6.1 10.7 6.1C11.1 5.6 12.9 5.6 13.3 6.1C15.6 6.1 19.4 6.6 19.6 8.3C19.4 10.0 15.6 10.5 12 10.5C8.4 10.5 4.6 10.0 4.4 8.3Z";
const crashTilt = "rotate(-20 12 8.3)";

export const crash = createIcon({
  name: "percussion-crash",
  category: "percussion",
  variant: "outline",
  svgContent:
    strokePath(crashDeck, 2, crashTilt) +
    line(9.8, 5.0, 10.9, 4.0, 1.7) +
    line(13.1, 4.8, 14.2, 3.8, 1.7) +
    line(12.7, 10.4, 12.4, 20.8, 1.8) +
    line(12.5, 18.2, 9.2, 21.1, 1.6) +
    line(12.5, 18.2, 15.8, 21.1, 1.6),
});

export const crashFilled = createIcon({
  name: "percussion-crash-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    solidPath(crashDeck, false, crashTilt) +
    solidBar(9.8, 5.0, 10.9, 4.0, 1.7) +
    solidBar(13.1, 4.8, 14.2, 3.8, 1.7) +
    solidBar(12.7, 10.4, 12.4, 20.8, 1.8) +
    solidBar(12.5, 18.2, 9.2, 21.1, 1.6) +
    solidBar(12.5, 18.2, 15.8, 21.1, 1.6),
});

/* --------------------------------------------------------------- tom high */

export const tomHigh = createIcon({
  name: "percussion-tom-high",
  category: "percussion",
  variant: "outline",
  svgContent:
    circleStroke(9.2, 6.8, 4.2) +
    circleStroke(9.2, 6.8, 3.0, 1.6) +
    line(12.6, 5.2, 18.0, 3.0, 1.7) +
    circleSolid(18.8, 3.0, 0.9),
});

export const tomHighFilled = createIcon({
  name: "percussion-tom-high-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    rimSolid(9.2, 6.8, 4.2, 1.5) +
    solidBar(12.6, 5.2, 18.0, 3.0, 1.7) +
    circleSolid(18.8, 3.0, 0.9),
});

/* ---------------------------------------------------------------- tom mid */

export const tomMid = createIcon({
  name: "percussion-tom-mid",
  category: "percussion",
  variant: "outline",
  svgContent:
    circleStroke(11.6, 8.8, 5.6) +
    circleStroke(11.6, 8.8, 4.2, 1.6) +
    line(11.6, 14.2, 11.6, 20.7, 1.8) +
    line(8.8, 20.9, 14.4, 20.9, 1.8),
});

export const tomMidFilled = createIcon({
  name: "percussion-tom-mid-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    rimSolid(11.6, 8.8, 5.6, 1.5) +
    solidBar(11.6, 14.2, 11.6, 20.9, 1.8) +
    solidBar(8.8, 20.9, 14.4, 20.9, 1.8),
});

/* -------------------------------------------------------------- tom floor */

export const tomFloor = createIcon({
  name: "percussion-tom-floor",
  category: "percussion",
  variant: "outline",
  svgContent:
    circleStroke(11.9, 9.0, 6.8) +
    circleStroke(11.9, 9.0, 5.4, 1.6) +
    line(6.7, 13.2, 4.6, 21.0, 1.7) +
    line(17.1, 13.2, 19.2, 21.0, 1.7) +
    line(11.9, 15.8, 11.9, 21.0, 1.7),
});

export const tomFloorFilled = createIcon({
  name: "percussion-tom-floor-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    rimSolid(11.9, 9.0, 6.8, 1.5) +
    solidBar(6.7, 13.2, 4.6, 21.0, 1.7) +
    solidBar(17.1, 13.2, 19.2, 21.0, 1.7) +
    solidBar(11.9, 15.8, 11.9, 21.0, 1.7),
});

/* --------------------------------------------------------------- cowbell */

export const cowbell = createIcon({
  name: "percussion-cowbell",
  category: "percussion",
  variant: "outline",
  svgContent:
    strokePath("M9.4 7.2H14.6L18.0 18.0H6.0Z") +
    strokePath("M6.0 18.0C8.2 19.6 15.8 19.6 18.0 18.0") +
    strokePath("M10.4 7.2V5.6C10.4 4.6 11.0 4.0 12.0 4.0C13.0 4.0 13.6 4.6 13.6 5.6V7.2"),
});

export const cowbellFilled = createIcon({
  name: "percussion-cowbell-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    solidPath("M9.4 7.2H14.6L18.2 18.2C15.4 19.8 8.6 19.8 5.8 18.2Z") +
    solidPath(roundRect(10.0, 3.6, 4.0, 3.6, 1.2) + roundRect(11.3, 4.8, 1.4, 1.8, 0.6), true),
});

/* ------------------------------------------------------------- woodblock */

export const woodblock = createIcon({
  name: "percussion-woodblock",
  category: "percussion",
  variant: "outline",
  svgContent: box(3.8, 8.4, 16.4, 7.6, 2.0) + solidBox(6.4, 11.2, 11.2, 1.8, 0.9),
});

export const woodblockFilled = createIcon({
  name: "percussion-woodblock-filled",
  category: "percussion",
  variant: "filled",
  svgContent: solidPath(
    roundRect(3.8, 8.4, 16.4, 7.6, 2.0) + roundRect(6.4, 11.2, 11.2, 1.8, 0.9),
    true,
  ),
});

/* ---------------------------------------------------------------- claves */

const claveLow = taperShape(4.4, 18.8, 19.6, 6.0, 2.6, 1.0);
const claveHigh = taperShape(4.4, 5.2, 19.6, 18.0, 1.0, 2.6);

export const claves = createIcon({
  name: "percussion-claves",
  category: "percussion",
  variant: "outline",
  svgContent: strokePath(claveLow) + strokePath(claveHigh),
});

export const clavesFilled = createIcon({
  name: "percussion-claves-filled",
  category: "percussion",
  variant: "filled",
  svgContent: solidPath(claveLow + claveHigh),
});

/* ------------------------------------------------------------------ gong */

export const gong = createIcon({
  name: "percussion-gong",
  category: "percussion",
  variant: "outline",
  svgContent:
    ellipseStroke(12, 13.0, 8.4, 7.6) +
    ellipseStroke(12, 13.0, 3.2, 2.8, 1.8) +
    line(9.4, 2.9, 9.4, 6.0, 1.6) +
    line(14.6, 2.9, 14.6, 6.0, 1.6) +
    line(8.0, 2.9, 16.0, 2.9, 1.7),
});

export const gongFilled = createIcon({
  name: "percussion-gong-filled",
  category: "percussion",
  variant: "filled",
  svgContent:
    solidPath(
      ellipseShape(12, 13.0, 8.4, 7.6) +
        ellipseShape(12, 13.0, 5.0, 4.4) +
        ellipseShape(12, 13.0, 3.4, 3.0),
      true,
    ) +
    solidBar(9.4, 2.9, 9.4, 6.0, 1.6) +
    solidBar(14.6, 2.9, 14.6, 6.0, 1.6) +
    solidBar(8.0, 2.9, 16.0, 2.9, 1.7),
});
