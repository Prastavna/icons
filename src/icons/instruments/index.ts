import { createIcon } from "../../core/create-icon.ts";

const strokePath = (d: string, width = 2): string =>
  `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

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

const ellipseStroke = (cx: number, cy: number, rx: number, ry: number, width = 2): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="currentColor" stroke-width="${width}"/>`;

const box = (x: number, y: number, w: number, h: number, r = 0, width = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ""} fill="none" stroke="currentColor" stroke-width="${width}"/>`;

const solidBox = (x: number, y: number, w: number, h: number, r = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ""} fill="currentColor" stroke="none"/>`;

const roundRect = (x: number, y: number, w: number, h: number, r: number): string =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;

const circleCut = (cx: number, cy: number, r: number): string =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

const ellipseCut = (cx: number, cy: number, rx: number, ry: number): string =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;

const solidEllipse = (cx: number, cy: number, rx: number, ry: number): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="currentColor" stroke="none"/>`;

const bar = (x1: number, y1: number, x2: number, y2: number, width: number): string => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * (width / 2);
  const ny = (dx / len) * (width / 2);
  return `M${x1 + nx} ${y1 + ny}L${x2 + nx} ${y2 + ny}L${x2 - nx} ${y2 - ny}L${x1 - nx} ${y1 - ny}Z`;
};

/* ------------------------------------------------------------------ guitar */

const guitarBody =
  "M12 9.2C9.9 9.2 8.4 10.3 8.2 11.7C8.1 12.6 9 13.2 9.4 13.9C8.5 14.7 7 15.3 6.8 17.1C6.6 19.1 8.5 20.8 12 20.8C15.5 20.8 17.4 19.1 17.2 17.1C17 15.3 15.5 14.7 14.6 13.9C15 13.2 15.9 12.6 15.8 11.7C15.6 10.3 14.1 9.2 12 9.2Z";

export const guitar = createIcon({
  name: "instrument-guitar",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(guitarBody) +
    circleStroke(12, 16.6, 1.85) +
    line(10.6, 19.2, 13.4, 19.2) +
    line(10.7, 9.2, 10.7, 4.8) +
    line(13.3, 9.2, 13.3, 4.8) +
    box(9.2, 2.6, 5.6, 2.2, 1.1),
});

export const guitarFilled = createIcon({
  name: "instrument-guitar-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(guitarBody + circleCut(12, 16.6, 1.9), true) +
    solidBox(10.6, 4.6, 2.8, 5) +
    solidBox(9.2, 2.4, 5.6, 2.4, 1.2),
});

/* ------------------------------------------------------------------- piano */

const pianoCase = roundRect(2.6, 3.6, 18.8, 16.6, 1.2);

const keyLines = [5.29, 7.97, 10.66, 13.34, 16.03, 18.71];
const blackKeys = keyLines.filter((x) => x !== 10.66);

export const piano = createIcon({
  name: "instrument-piano",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(pianoCase) +
    line(2.6, 6.6, 21.4, 6.6) +
    line(2.6, 13, 21.4, 13) +
    keyLines.map((x) => line(x, 17.4, x, 20.2, 1.5)).join("") +
    blackKeys.map((x) => solidBox(x - 0.8, 13, 1.6, 4.4, 0.3)).join(""),
});

export const pianoFilled = createIcon({
  name: "instrument-piano-filled",
  category: "instrument",
  variant: "filled",
  svgContent: solidPath(
    pianoCase + keyLines.map((x) => `M${x - 0.5} 17.4V20.2H${x + 0.5}V17.4Z`).join(""),
    true,
  ),
});

/* ------------------------------------------------------------------ violin */

const violinBody =
  "M12 8.6C10.1 8.6 8.7 9.9 8.7 11.5C8.7 12.4 9.4 12.8 9.6 13.4L9.9 13.6C8.6 14.4 7.3 15.2 7.3 16.7C7.3 19.3 9.4 20.7 12 20.7C14.6 20.7 16.7 19.3 16.7 16.7C16.7 15.2 15.4 14.4 14.1 13.6L14.4 13.4C14.6 12.8 15.3 12.4 15.3 11.5C15.3 9.9 13.9 8.6 12 8.6Z";

export const violin = createIcon({
  name: "instrument-violin",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(violinBody) +
    strokePath("M10.1 15.2C9.7 16 9.9 16.9 10.3 17.6", 1.8) +
    strokePath("M13.9 15.2C14.3 16 14.1 16.9 13.7 17.6", 1.8) +
    line(11, 8.6, 11, 6.6) +
    line(13, 8.6, 13, 6.6) +
    strokePath("M11 6.6L10.7 5.2H13.3L13 6.6") +
    circleStroke(12, 4.1, 1.15),
});

export const violinFilled = createIcon({
  name: "instrument-violin-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(
      violinBody +
        "M10.1 15.2C9.7 16 9.9 16.9 10.3 17.6C10.6 16.9 10.4 16 10.1 15.2Z" +
        "M13.9 15.2C14.3 16 14.1 16.9 13.7 17.6C13.4 16.9 13.6 16 13.9 15.2Z",
      true,
    ) +
    solidBox(10.9, 6.2, 2.2, 2.6) +
    solidPath("M11 6.6L10.6 4.8H13.4L13 6.6Z") +
    solidPath(
      "M10.85 4.1a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z" + circleCut(12, 4.1, 0.5),
      true,
    ),
});

/* -------------------------------------------------------------------- drum */

export const drum = createIcon({
  name: "instrument-drum",
  category: "instrument",
  variant: "outline",
  svgContent:
    ellipseStroke(12, 7.6, 8, 2.4) +
    strokePath("M4 17.6A8 2.4 0 0 0 20 17.6") +
    line(4, 7.6, 4, 17.6) +
    line(20, 7.6, 20, 17.6) +
    line(6.8, 9.4, 6.8, 19.4, 1.8) +
    line(17.2, 9.4, 17.2, 19.4, 1.8),
});

export const drumFilled = createIcon({
  name: "instrument-drum-filled",
  category: "instrument",
  variant: "filled",
  svgContent: solidPath(
    "M4 7.6V17.6A8 2.4 0 0 0 20 17.6V7.6A8 2.4 0 0 0 4 7.6Z" +
      "M6.1 7.6a5.9 1.4 0 1 0 11.8 0a5.9 1.4 0 1 0 -11.8 0Z" +
      "M6.3 9.6h1V17.4h-1Z" +
      "M16.7 9.6h1V17.4h-1Z",
    true,
  ),
});

/* ----------------------------------------------------------------- trumpet */

export const trumpet = createIcon({
  name: "instrument-trumpet",
  category: "instrument",
  variant: "outline",
  svgContent:
    box(2.4, 12.1, 11.4, 3, 1.5) +
    line(4.8, 12.1, 4.8, 15.1, 1.8) +
    strokePath("M13.8 12.1C16 11.3 18.2 9.5 19.6 7.3") +
    strokePath("M13.8 15.1C16 15.9 18.2 17.7 19.6 19.9") +
    strokePath("M19.6 7.3A1.4 6.3 0 0 1 19.6 19.9A1.4 6.3 0 0 1 19.6 7.3Z") +
    box(5.9, 9.5, 1.5, 2.6, 0.75) +
    box(8.9, 9.5, 1.5, 2.6, 0.75) +
    box(11.9, 9.5, 1.5, 2.6, 0.75),
});

export const trumpetFilled = createIcon({
  name: "instrument-trumpet-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidBox(2.4, 12.1, 11.4, 3, 1.5) +
    solidBox(5.9, 9.3, 1.5, 3.2, 0.75) +
    solidBox(8.9, 9.3, 1.5, 3.2, 0.75) +
    solidBox(11.9, 9.3, 1.5, 3.2, 0.75) +
    solidPath(
      "M13.8 12.1C16 11.3 18.2 9.5 19.6 7.3A1.4 6.3 0 0 1 19.6 19.9C18.2 17.7 16 15.9 13.8 15.1Z",
    ),
});

/* --------------------------------------------------------------- saxophone */

const saxBody =
  "M15.6 3.2H17.8L18.8 4.8V13.6A5.2 5.2 0 0 1 8.4 13.6L8.54 12.18L3.81 6.3A2.9 2 -26.7 0 1 8.99 3.7L10.86 11.02L11 13.6A2.6 2.6 0 0 0 16.2 13.6V4.8Z";

export const saxophone = createIcon({
  name: "instrument-saxophone",
  category: "instrument",
  variant: "outline",
  svgContent: strokePath(saxBody) + circleSolid(17.5, 9.2, 0.6) + circleSolid(17.5, 11.8, 0.6),
});

export const saxophoneFilled = createIcon({
  name: "instrument-saxophone-filled",
  category: "instrument",
  variant: "filled",
  svgContent: solidPath(saxBody + circleCut(17.5, 9.2, 0.6) + circleCut(17.5, 11.8, 0.6), true),
});

/* ------------------------------------------------------------------- flute */

export const flute = createIcon({
  name: "instrument-flute",
  category: "instrument",
  variant: "outline",
  svgContent:
    box(2.6, 10.4, 18.8, 3.2, 1.6) +
    line(5.4, 10.4, 5.4, 13.6) +
    circleStroke(9.4, 12, 1.1, 1.6) +
    circleStroke(13, 12, 1.1, 1.6) +
    circleStroke(16.6, 12, 1.1, 1.6),
});

export const fluteFilled = createIcon({
  name: "instrument-flute-filled",
  category: "instrument",
  variant: "filled",
  svgContent: solidPath(
    roundRect(2.6, 10.4, 18.8, 3.2, 1.6) +
      circleCut(9.4, 12, 1.1) +
      circleCut(13, 12, 1.1) +
      circleCut(16.6, 12, 1.1),
    true,
  ),
});

/* -------------------------------------------------------------------- harp */

export const harp = createIcon({
  name: "instrument-harp",
  category: "instrument",
  variant: "outline",
  svgContent:
    line(5.6, 4.8, 5.6, 20.2) +
    strokePath("M5.6 4.8C9.2 3.6 14.2 5.2 17.8 9.4") +
    strokePath("M17.8 9.4L7.2 20.2") +
    line(4.4, 20.2, 8.4, 20.2) +
    line(9.2, 4.6, 9.2, 18.2, 1.6) +
    line(12.4, 5.3, 12.4, 14.9, 1.6) +
    line(15.6, 7.4, 15.6, 11.6, 1.6),
});

export const harpFilled = createIcon({
  name: "instrument-harp-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidBox(4.6, 4.6, 2.2, 15.8, 1.1) +
    solidBox(3.4, 19.2, 5.4, 2.2, 1.1) +
    strokePath("M5.7 5.8C9.3 4.6 14.3 6.2 17.8 10.4", 3) +
    strokePath("M17.8 10.4L7.4 21", 3) +
    solidBox(8.5, 5, 1.5, 13.6) +
    solidBox(11.7, 5.7, 1.5, 9.6) +
    solidBox(14.9, 7.6, 1.5, 4.2),
});

/* ---------------------------------------------------------------- drum kit */

export const drumKit = createIcon({
  name: "instrument-drum-kit",
  category: "instrument",
  variant: "outline",
  svgContent:
    circleStroke(8.4, 14.8, 4.8) +
    circleStroke(8.4, 14.8, 3.9, 1.3) +
    `<ellipse cx="17.2" cy="5.4" rx="3.7" ry="0.8" transform="rotate(-12 17.2 5.4)" fill="none" stroke="currentColor" stroke-width="1.8"/>` +
    line(17.2, 6.2, 17.2, 13.6) +
    ellipseStroke(18, 15, 3.1, 1.1, 1.8) +
    line(14.9, 15, 14.9, 17.8) +
    line(21.1, 15, 21.1, 17.8) +
    strokePath("M14.9 17.8A3.1 1.1 0 0 0 21.1 17.8"),
});

export const drumKitFilled = createIcon({
  name: "instrument-drum-kit-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(
      `M8.4 10A4.8 4.8 0 1 0 8.4 19.6A4.8 4.8 0 1 0 8.4 10Z${circleCut(8.4, 14.8, 3.5)}`,
      true,
    ) +
    solidPath(
      "M13.5 5.4a3.7 0.8 0 1 0 7.4 0a3.7 0.8 0 1 0 -7.4 0Z",
      false,
      "rotate(-12 17.2 5.4)",
    ) +
    solidPath("M16.9 5.4V13.6H17.5V5.4Z") +
    solidPath(
      "M14.9 15V17.8A3.1 1.1 0 0 0 21.1 17.8V15A3.1 1.1 0 0 0 14.9 15Z" + circleCut(18, 15, 1.6),
      true,
    ),
});

/* --------------------------------------------------------------- accordion */

const buttonRows = [7.2, 10.4, 13.6, 16.8];

const bellows = "M7.6 6.6L16.4 9.3L7.6 12L16.4 14.7L7.6 17.4";

export const accordion = createIcon({
  name: "instrument-accordion",
  category: "instrument",
  variant: "outline",
  svgContent:
    box(2.4, 4.6, 4.6, 14.8, 1.2) +
    box(17, 4.6, 4.6, 14.8, 1.2) +
    line(7, 5.4, 17, 5.4, 1.8) +
    line(7, 18.6, 17, 18.6, 1.8) +
    strokePath(bellows) +
    buttonRows.map((y) => circleSolid(4.7, y, 0.8)).join("") +
    buttonRows.map((y) => circleSolid(19.3, y, 0.8)).join(""),
});

export const accordionFilled = createIcon({
  name: "instrument-accordion-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(
      roundRect(2.4, 4.6, 4.6, 14.8, 1.2) +
        roundRect(17, 4.6, 4.6, 14.8, 1.2) +
        buttonRows.map((y) => circleCut(4.7, y, 0.8)).join("") +
        buttonRows.map((y) => circleCut(19.3, y, 0.8)).join(""),
      true,
    ) +
    solidPath(
      "M7 5.6H17V18.4H7Z" +
        "M7.1 6L16.9 8.7L7.1 11.4L16.9 14.1L7.1 16.8V17.6L16.9 14.9L7.1 12.2L16.9 9.5L7.1 6.8Z",
      true,
    ),
});

/* ------------------------------------------------------------------- cello */

const celloBody =
  "M12 5.8C10.2 5.8 8.5 6.6 8.4 8.2C8.3 9 9 9.5 9.1 10.1C9.2 11 8.6 11.4 8.6 12.2C8.6 13 9.3 13.4 9.2 14.1C9.1 15 7.2 15.6 6.9 17C6.6 19 8.8 20.2 12 20.2C15.2 20.2 17.4 19 17.1 17C16.8 15.6 14.9 15 14.8 14.1C14.7 13.4 15.4 13 15.4 12.2C15.4 11.4 14.8 11 14.9 10.1C15 9.5 15.7 9 15.6 8.2C15.5 6.6 13.8 5.8 12 5.8Z";

const celloFHoleLeft = "M9.7 14.1C9.5 14.9 9.6 15.7 9.9 16.4";
const celloFHoleRight = "M14.3 14.1C14.5 14.9 14.4 15.7 14.1 16.4";

const celloFHoleCuts =
  "M9.75 14.1C9.55 14.9 9.65 15.7 9.95 16.4C10.15 15.7 10.05 14.9 9.75 14.1Z" +
  "M14.25 14.1C14.45 14.9 14.35 15.7 14.05 16.4C13.85 15.7 13.95 14.9 14.25 14.1Z";

export const cello = createIcon({
  name: "instrument-cello",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(celloBody) +
    strokePath(celloFHoleLeft, 1.6) +
    strokePath(celloFHoleRight, 1.6) +
    line(9.9, 15.6, 14.1, 15.6, 1.6) +
    line(10.7, 5.8, 10.7, 4.2) +
    line(13.3, 5.8, 13.3, 4.2) +
    box(10.4, 3.1, 3.2, 1.5, 0.45) +
    circleStroke(12, 2.72, 0.72, 1.8) +
    line(12, 20.2, 12, 21.5, 1.9) +
    line(10.9, 21.8, 13.1, 21.8),
});

export const celloFilled = createIcon({
  name: "instrument-cello-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(celloBody + celloFHoleCuts, true) +
    solidBox(10.7, 4, 2.6, 2.6) +
    solidBox(10.4, 2.95, 3.2, 1.5, 0.45) +
    solidPath(circleCut(12, 2.72, 0.72) + circleCut(12, 2.72, 0.26), true) +
    solidBox(11.6, 20, 0.8, 1.5) +
    solidBox(10.8, 21.4, 2.4, 0.7, 0.35),
});

/* ------------------------------------------------------------------ viola */

const violaBody =
  "M12 8.4C10.1 8.4 8.4 9.3 8.3 10.9C8.2 11.7 8.9 12.1 9 12.7C9.1 13.5 8.5 13.9 8.6 14.7C8.7 15.6 6.9 16.2 7 17.6C7.1 19.4 9.1 20.4 12 20.4C14.9 20.4 16.9 19.4 17 17.6C17.1 16.2 15.3 15.6 15.4 14.7C15.5 13.9 14.9 13.5 15 12.7C15.1 12.1 15.8 11.7 15.7 10.9C15.6 9.3 13.9 8.4 12 8.4Z";

export const viola = createIcon({
  name: "instrument-viola",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(violaBody) +
    strokePath("M9.6 13.9C9.45 14.6 9.5 15.3 9.8 15.9", 1.5) +
    strokePath("M14.4 13.9C14.55 14.6 14.5 15.3 14.2 15.9", 1.5) +
    line(10.2, 15.7, 13.8, 15.7, 1.6) +
    strokePath("M8.9 17.3C7.6 17.7 7.2 19.2 8.2 19.9C8.9 20.4 9.7 20.2 10 19.5", 1.8) +
    line(10.8, 8.4, 10.8, 5.6) +
    line(13.2, 8.4, 13.2, 5.6) +
    box(10.3, 4.2, 3.4, 1.4, 0.45) +
    circleStroke(12, 3.6, 0.82, 1.8) +
    line(10.3, 4.65, 8.9, 4.2, 1.5) +
    line(13.7, 4.65, 15.1, 4.2, 1.5),
});

export const violaFilled = createIcon({
  name: "instrument-viola-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(
      violaBody +
        "M9.65 13.9C9.5 14.6 9.55 15.3 9.85 15.9C10 15.3 9.95 14.6 9.65 13.9Z" +
        "M14.35 13.9C14.5 14.6 14.45 15.3 14.15 15.9C14 15.3 14.05 14.6 14.35 13.9Z",
      true,
    ) +
    solidPath(
      "M9.1 17.1C7.5 17.5 7 19.3 8.2 20.1C9 20.6 9.9 20.3 10.2 19.5C9.2 19.2 8.7 18.2 9.1 17.1Z",
    ) +
    solidBox(10.8, 3.9, 2.4, 4.6) +
    solidBox(10.55, 3.95, 2.9, 1.35, 0.45) +
    solidPath(circleCut(12, 3.6, 0.82) + circleCut(12, 3.6, 0.32), true),
});

/* ------------------------------------------------------------ double bass */

const doubleBassBody =
  "M12 5.6C11.2 5.6 10.4 5.8 9.4 6.4C8 7.2 6.8 8.4 6.6 9.6C6.5 10.4 7.4 10.8 7.5 11.4C7.6 12.2 6.6 12.6 6.5 13.4C6.4 14.3 7.3 14.7 7.4 15.5C7.5 16.5 6.3 16.8 6.4 18C6.5 19.7 8.8 20.7 12 20.7C15.2 20.7 17.5 19.7 17.6 18C17.7 16.8 16.5 16.5 16.6 15.5C16.7 14.7 17.6 14.3 17.5 13.4C17.4 12.6 16.4 12.2 16.5 11.4C16.6 10.8 17.5 10.4 17.4 9.6C17.2 8.4 16 7.2 14.6 6.4C13.6 5.8 12.8 5.6 12 5.6Z";

const doubleBassFHoleCuts =
  "M9.55 12.4C9.35 13.3 9.4 14.2 9.75 15C9.95 14.2 9.9 13.3 9.55 12.4Z" +
  "M14.45 12.4C14.65 13.3 14.6 14.2 14.25 15C14.05 14.2 14.1 13.3 14.45 12.4Z";

export const doubleBass = createIcon({
  name: "instrument-double-bass",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(doubleBassBody) +
    strokePath("M9.55 12.4C9.35 13.3 9.4 14.2 9.75 15", 1.6) +
    strokePath("M14.45 12.4C14.65 13.3 14.6 14.2 14.25 15", 1.6) +
    line(9.9, 16.2, 14.1, 16.2, 1.6) +
    line(11, 5.6, 11, 4) +
    line(13, 5.6, 13, 4) +
    box(10.5, 3, 3, 1.3, 0.4) +
    circleStroke(12, 2.66, 0.66, 1.8) +
    line(12, 20.7, 12, 21.5, 1.9) +
    line(11, 21.8, 13, 21.8),
});

export const doubleBassFilled = createIcon({
  name: "instrument-double-bass-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(doubleBassBody + doubleBassFHoleCuts, true) +
    solidBox(11, 3.8, 2, 2) +
    solidBox(10.5, 2.85, 3, 1.3, 0.4) +
    solidPath(circleCut(12, 2.66, 0.66) + circleCut(12, 2.66, 0.24), true) +
    solidBox(11.6, 20.3, 0.8, 1.4) +
    solidBox(10.9, 21.4, 2.2, 0.7, 0.35),
});

/* ------------------------------------------------------------------ banjo */

const banjoStrings = [10.7, 11.6, 12.5, 13.4];

const banjoStringCuts = banjoStrings.map((x) => `M${x - 0.2} 4.4V18.2h0.4V4.4Z`).join("");

export const banjo = createIcon({
  name: "instrument-banjo",
  category: "instrument",
  variant: "outline",
  svgContent:
    circleStroke(12, 14.6, 5.6) +
    circleStroke(12, 14.6, 4.1, 1.5) +
    box(10.1, 2.8, 3.8, 7.3, 0.8) +
    line(10.1, 4.1, 13.9, 4.1, 1.4) +
    banjoStrings.map((x) => line(x, 4.5, x, 18.6, 0.9)).join("") +
    line(10.4, 17.3, 13.6, 17.3, 1.7) +
    strokePath("M11.3 18.6H12.7L12.45 19.9H11.55Z", 1.3),
});

export const banjoFilled = createIcon({
  name: "instrument-banjo-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(circleCut(12, 14.6, 5.6) + circleCut(12, 14.6, 4.1), true) +
    solidPath(roundRect(10.1, 2.8, 3.8, 7.3, 0.8) + banjoStringCuts, true) +
    solidBox(10.4, 17, 3.2, 1.2, 0.3) +
    solidPath("M11.3 18.5H12.7L12.45 19.8H11.55Z"),
});

/* --------------------------------------------------------------- ukulele */

const ukuleleBody =
  "M12 10.4C10.3 10.4 9.1 11.4 9.1 12.7C9.1 13.5 9.6 13.9 9.6 14.4C9.6 14.9 8.6 15.4 8.2 16.4C7.6 17.8 8 19.5 9.4 20C10.2 20.3 11 20.4 12 20.4C13 20.4 13.8 20.3 14.6 20C16 19.5 16.4 17.8 15.8 16.4C15.4 15.4 14.4 14.9 14.4 14.4C14.4 13.9 14.9 13.5 14.9 12.7C14.9 11.4 13.7 10.4 12 10.4Z";

const ukuleleStringCuts = [11.5, 12.5].map((x) => `M${x - 0.2} 5.6V10.2h0.4V5.6Z`).join("");

export const ukulele = createIcon({
  name: "instrument-ukulele",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(ukuleleBody) +
    circleStroke(12, 14.3, 1.4, 1.6) +
    line(10.6, 17.9, 13.4, 17.9, 1.7) +
    line(11.1, 10.4, 11.1, 5.4) +
    line(12.9, 10.4, 12.9, 5.4) +
    box(10.35, 3.4, 3.3, 2, 0.65) +
    line(10.35, 4.1, 9.4, 3.9, 1.4) +
    line(13.65, 4.1, 14.6, 3.9, 1.4) +
    line(10.35, 5, 9.5, 5.2, 1.4) +
    line(13.65, 5, 14.5, 5.2, 1.4) +
    line(11.5, 5.4, 11.5, 10.4, 1.1) +
    line(12.5, 5.4, 12.5, 10.4, 1.1),
});

export const ukuleleFilled = createIcon({
  name: "instrument-ukulele-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(roundRect(11.1, 4.8, 1.8, 5.6, 0.4) + ukuleleStringCuts, true) +
    solidPath(ukuleleBody + ellipseCut(12, 14.3, 1.4, 1.4), true) +
    solidBox(10.35, 3.3, 3.3, 2.1, 0.7) +
    solidBox(10.6, 17.5, 2.8, 0.9, 0.3),
});

/* -------------------------------------------------------------- mandolin */

const mandolinBody =
  "M12 9C9.7 9 7.6 10.8 7.6 13C7.6 14.9 8.3 16.4 9.3 17.7C10 18.6 11.2 19.6 12 20.7C12.8 19.6 14 18.6 14.7 17.7C15.7 16.4 16.4 14.9 16.4 13C16.4 10.8 14.3 9 12 9Z";

const mandolinFHoleCuts =
  "M10.05 12.3C9.85 13 9.9 13.7 10.25 14.3C10.45 13.7 10.4 13 10.05 12.3Z" +
  "M13.95 12.3C14.15 13 14.1 13.7 13.75 14.3C13.55 13.7 13.6 13 13.95 12.3Z";

const mandolinStringCuts = [11.5, 12.5].map((x) => `M${x - 0.2} 5.8V9.2h0.4V5.8Z`).join("");

export const mandolin = createIcon({
  name: "instrument-mandolin",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(mandolinBody) +
    strokePath("M10.05 12.3C9.85 13 9.9 13.7 10.25 14.3", 1.5) +
    strokePath("M13.95 12.3C14.15 13 14.1 13.7 13.75 14.3", 1.5) +
    line(10.6, 15.3, 13.4, 15.3, 1.7) +
    line(11.15, 9, 11.15, 5.8) +
    line(12.85, 9, 12.85, 5.8) +
    box(10.35, 3.8, 3.3, 2, 0.65) +
    line(10.35, 4.5, 9.4, 4.3, 1.4) +
    line(13.65, 4.5, 14.6, 4.3, 1.4) +
    line(10.35, 5.4, 9.5, 5.6, 1.4) +
    line(13.65, 5.4, 14.5, 5.6, 1.4) +
    line(11.5, 5.8, 11.5, 9.2, 1.1) +
    line(12.5, 5.8, 12.5, 9.2, 1.1) +
    strokePath("M11.2 19H12.8", 1.3),
});

export const mandolinFilled = createIcon({
  name: "instrument-mandolin-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(roundRect(11.15, 5.2, 1.7, 3.8, 0.4) + mandolinStringCuts, true) +
    solidPath(mandolinBody + mandolinFHoleCuts, true) +
    solidBox(10.35, 3.7, 3.3, 2.1, 0.7) +
    solidBox(10.6, 14.9, 2.8, 0.9, 0.3),
});

/* --------------------------------------------------------------- clarinet */

const clarinetBell = "M10.2 16.4C10.2 18.4 9.2 19.4 8.7 21.1H15.3C14.8 19.4 13.8 18.4 13.8 16.4";

const clarinetKeyCuts = [8.6, 11.2, 13.8].map((y) => circleCut(12, y, 0.9)).join("");

export const clarinet = createIcon({
  name: "instrument-clarinet",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(clarinetBell) +
    line(10.2, 5.9, 10.2, 16.4) +
    line(13.8, 5.9, 13.8, 16.4) +
    strokePath("M10.6 2.7H13.4L13.8 5.9H10.2Z") +
    line(10.5, 4.6, 13.5, 4.6, 1.5) +
    [8.6, 11.2, 13.8].map((y) => circleStroke(12, y, 1.35, 1.5)).join("") +
    line(13.8, 10.1, 15, 9.6, 1.5) +
    circleSolid(15.35, 9.45, 0.55),
});

export const clarinetFilled = createIcon({
  name: "instrument-clarinet-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(
      "M10.6 2.6H13.4L13.8 5.9V16.4C13.8 18.4 14.8 19.4 15.3 21.1H8.7C9.2 19.4 10.2 18.4 10.2 16.4V5.9Z" +
        clarinetKeyCuts +
        "M10.55 4.5h2.9v0.4h-2.9Z",
      true,
    ) +
    solidBox(13.8, 9.9, 1.3, 0.7, 0.35) +
    circleSolid(15.35, 9.45, 0.55),
});

/* ------------------------------------------------------------------- oboe */

const oboeBell = "M10.2 17C10.2 18.4 9.6 19.3 9.3 20.7H14.7C14.4 19.3 13.8 18.4 13.8 17";

export const oboe = createIcon({
  name: "instrument-oboe",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(oboeBell) +
    line(11, 5.6, 10.2, 17) +
    line(13, 5.6, 13.8, 17) +
    strokePath("M11.3 2.2L11.8 5.4", 1.6) +
    strokePath("M12.7 2.2L12.2 5.4", 1.6) +
    line(11.5, 4.6, 12.5, 4.6, 1.4) +
    line(10.75, 8.4, 13.25, 8.4, 1.3) +
    line(10.6, 12.2, 13.4, 12.2, 1.3) +
    circleSolid(10.05, 11.6, 0.6) +
    circleSolid(13.95, 9.2, 0.6),
});

export const oboeFilled = createIcon({
  name: "instrument-oboe-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath("M11.3 2.1L11.9 5.6H12.1L12.7 2.1Z") +
    solidPath(
      "M11 5.5H13L13.8 17C13.8 18.4 14.4 19.3 14.7 20.7H9.3C9.6 19.3 10.2 18.4 10.2 17Z" +
        "M11 9.1h2v0.5h-2Z" +
        "M10.85 12.9h2.3v0.5h-2.3Z",
      true,
    ) +
    circleSolid(10.05, 11.6, 0.6) +
    circleSolid(13.95, 9.2, 0.6),
});

/* ---------------------------------------------------------------- bassoon */

const bassoonBody = "M8.4 5.4H10.4V16.6A1.8 1.8 0 0 0 14 16.6V9.8H16V16.6A3.8 3.8 0 0 1 8.4 16.6Z";

const bassoonBell =
  "M14 9.8C14 7.2 13.4 4.8 12.5 2.7C13.2 2.2 16.8 2.2 17.5 2.7C16.6 4.8 16 7.2 16 9.8Z";

export const bassoon = createIcon({
  name: "instrument-bassoon",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(bassoonBody) +
    strokePath(bassoonBell) +
    strokePath("M9.4 5.4C9.4 3.9 9.9 3.1 10.8 2.6", 1.6) +
    circleSolid(10.9, 2.55, 0.45) +
    line(8.4, 9.4, 10.4, 9.4, 1.2) +
    line(8.4, 12.4, 10.4, 12.4, 1.2),
});

export const bassoonFilled = createIcon({
  name: "instrument-bassoon-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(bassoonBody + "M8.8 9.2h1.2v0.4h-1.2Z" + "M8.8 12.2h1.2v0.4h-1.2Z", true) +
    solidPath(bassoonBell) +
    solidPath("M8.9 5.6C8.9 4.0 9.5 3.0 10.7 2.4L11.3 3.4C10.5 3.9 10.2 4.6 10.2 5.6Z"),
});

/* --------------------------------------------------------------- trombone */

const tromboneBell =
  "M13 10.4C13.9 8.2 15.6 5.8 17.3 4.3A2.7 2.7 0 0 1 20.9 7.9C19 9.4 16.6 10.7 14.6 12Z";

const tromboneBraceA: [number, number] = [8.68, 14.72];
const tromboneBraceB: [number, number] = [10.28, 16.32];

export const trombone = createIcon({
  name: "instrument-trombone",
  category: "instrument",
  variant: "outline",
  svgContent:
    solidPath(tromboneBell) +
    strokePath("M13 10.4L3.4 20") +
    strokePath("M14.6 12L5 21.6") +
    strokePath("M3.4 20A1.6 1.6 0 0 0 5 21.6") +
    line(tromboneBraceA[0], tromboneBraceA[1], tromboneBraceB[0], tromboneBraceB[1], 1.6) +
    strokePath("M13.6 9.6L9.6 5.6", 1.8) +
    box(9.1, 4.2, 2.4, 2.2, 0.7),
});

export const tromboneFilled = createIcon({
  name: "instrument-trombone-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(tromboneBell) +
    solidPath(bar(13, 10.4, 3.4, 20, 2.2)) +
    solidPath(bar(14.6, 12, 5, 21.6, 2.2)) +
    circleSolid(4.2, 20.8, 1.4) +
    solidPath(
      bar(tromboneBraceA[0], tromboneBraceA[1], tromboneBraceB[0], tromboneBraceB[1], 1.4),
    ) +
    solidPath(bar(13.6, 9.6, 9.9, 5.9, 1.8)) +
    solidBox(9.1, 4.3, 2.3, 2.1, 0.7),
});

/* ------------------------------------------------------------------- tuba */

const tubaBodyRing = circleCut(10, 15, 5.4) + circleCut(10, 15, 3.9);

const tubaBellCone =
  "M13.6 4C13.8 6.8 13.4 9.2 12.4 11.4C14 11.9 15.2 11.4 15.6 10.4C18.4 9.6 19.8 6.8 20.4 4Z";

export const tuba = createIcon({
  name: "instrument-tuba",
  category: "instrument",
  variant: "outline",
  svgContent:
    circleStroke(10, 15, 5.4) +
    circleStroke(10, 15, 3.9, 1.4) +
    strokePath(tubaBellCone) +
    ellipseStroke(17, 4, 3.4, 0.9) +
    box(6.1, 6.9, 1.4, 3, 0.7) +
    box(8.2, 6.6, 1.4, 3.3, 0.7) +
    box(10.3, 7.1, 1.4, 2.8, 0.7) +
    strokePath(bar(2.6, 11.6, 5.8, 12.4, 2.2)) +
    circleStroke(2.6, 11.4, 0.5, 1.4),
});

export const tubaFilled = createIcon({
  name: "instrument-tuba-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(tubaBodyRing, true) +
    solidPath(tubaBellCone) +
    solidEllipse(17, 4, 3.4, 0.9) +
    solidBox(6.1, 6.9, 1.4, 3, 0.7) +
    solidBox(8.2, 6.6, 1.4, 3.3, 0.7) +
    solidBox(10.3, 7.1, 1.4, 2.8, 0.7) +
    solidPath(bar(2.6, 11.6, 5.8, 12.4, 2.2)) +
    circleSolid(2.6, 11.4, 0.55),
});

/* ------------------------------------------------------------ french horn */

const hornBell =
  "M15.4 10.2C16.9 9.6 18.2 8.9 19.4 8.4A1.6 4.2 0 0 1 19.4 16.8C18.2 16.3 16.9 15.6 15.4 15Z";

const hornLevers = [7.2, 8.8, 10.4];

export const frenchHorn = createIcon({
  name: "instrument-french-horn",
  category: "instrument",
  variant: "outline",
  svgContent:
    circleStroke(11, 13.6, 5.2) +
    circleStroke(11, 13.6, 3.8, 1.4) +
    strokePath(hornBell) +
    hornLevers.map((x) => line(x, 8.4, x, 6.4, 1.6)).join("") +
    hornLevers.map((x) => circleSolid(x, 6.15, 0.5)).join("") +
    line(4.8, 17.6, 7.2, 17.4, 1.6) +
    circleSolid(4.6, 17.6, 0.6),
});

export const frenchHornFilled = createIcon({
  name: "instrument-french-horn-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(circleCut(11, 13.6, 5.2) + circleCut(11, 13.6, 3.75), true) +
    solidPath(hornBell) +
    hornLevers.map((x) => solidBox(x - 0.8, 5.8, 1.6, 2.8, 0.8)).join("") +
    solidPath(bar(4.8, 17.6, 7.4, 17.4, 1.6)) +
    circleSolid(4.6, 17.6, 0.65),
});

/* ---------------------------------------------------------------- timpani */

const timpaniBowl = "M4.8 10.6A7.2 7.2 0 0 0 19.2 10.6Z";

export const timpani = createIcon({
  name: "instrument-timpani",
  category: "instrument",
  variant: "outline",
  svgContent:
    ellipseStroke(12, 10.6, 7.2, 1.8) +
    strokePath(timpaniBowl) +
    line(8.2, 16.4, 7, 20.4, 1.8) +
    line(15.8, 16.4, 17, 20.4, 1.8) +
    line(6.3, 4.2, 10.8, 8.8, 1.6) +
    line(17.7, 4.2, 13.2, 8.8, 1.6) +
    circleSolid(5.7, 3.5, 1.05) +
    circleSolid(18.3, 3.5, 1.05),
});

export const timpaniFilled = createIcon({
  name: "instrument-timpani-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(timpaniBowl + ellipseCut(12, 10.6, 5.6, 1.2), true) +
    solidEllipse(12, 10.6, 7.2, 1.8) +
    solidPath(bar(8.2, 16.4, 7, 20.4, 1.8)) +
    solidPath(bar(15.8, 16.4, 17, 20.4, 1.8)) +
    solidPath(bar(6.3, 4.2, 10.8, 8.8, 1.6)) +
    solidPath(bar(17.7, 4.2, 13.2, 8.8, 1.6)) +
    circleSolid(5.7, 3.5, 1.05) +
    circleSolid(18.3, 3.5, 1.05),
});

/* -------------------------------------------------------------- xylophone */

const xylophoneBars = [4.6, 8, 11.4, 14.8];

export const xylophone = createIcon({
  name: "instrument-xylophone",
  category: "instrument",
  variant: "outline",
  svgContent:
    xylophoneBars
      .map((y, i) => solidBox(12 - (15.2 - i * 2) / 2, y, 15.2 - i * 2, 1.5, 0.4))
      .join("") +
    line(7.8, 16.6, 6.9, 20.6, 1.7) +
    line(16.2, 16.6, 17.1, 20.6, 1.7) +
    line(8.5, 19.8, 15.5, 19.8, 1.4),
});

export const xylophoneFilled = createIcon({
  name: "instrument-xylophone-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    xylophoneBars
      .map((y, i) => solidBox(12 - (15.2 - i * 2) / 2, y, 15.2 - i * 2, 1.5, 0.4))
      .join("") +
    solidPath(bar(7.8, 16.6, 6.9, 20.6, 1.7)) +
    solidPath(bar(16.2, 16.6, 17.1, 20.6, 1.7)) +
    solidPath(bar(8.5, 19.8, 15.5, 19.8, 1.4)),
});

/* ---------------------------------------------------------------- marimba */

const marimbaBars = [3.4, 6.2];
const marimbaTubes = [4.6, 8.8, 13, 17.2];

export const marimba = createIcon({
  name: "instrument-marimba",
  category: "instrument",
  variant: "outline",
  svgContent:
    marimbaBars
      .map((y, i) => solidBox(12 - (15.6 - i * 3) / 2, y, 15.6 - i * 3, 1.6, 0.4))
      .join("") +
    line(3.2, 8.4, 20.8, 8.4, 1.5) +
    marimbaTubes.map((x) => box(x, 8.8, 1.7, 11.6, 0.85, 1.6)).join(""),
});

export const marimbaFilled = createIcon({
  name: "instrument-marimba-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    marimbaBars
      .map((y, i) => solidBox(12 - (15.6 - i * 3) / 2, y, 15.6 - i * 3, 1.6, 0.4))
      .join("") +
    solidBox(3.2, 7.9, 17.6, 1.2, 0.4) +
    marimbaTubes.map((x) => solidPath(roundRect(x, 8.8, 1.7, 11.6, 0.85))).join(""),
});

/* ------------------------------------------------------------------ organ */

const organPipes: Array<[number, number]> = [
  [3.2, 12.6],
  [7.2, 9.0],
  [11.2, 6.0],
  [15.2, 9.0],
  [19.2, 12.6],
];

export const organ = createIcon({
  name: "instrument-organ",
  category: "instrument",
  variant: "outline",
  svgContent:
    organPipes
      .map(([x, top]) =>
        strokePath(`M${x} 19V${top + 1.2}A1.2 1.2 0 0 1 ${x + 2.4} ${top + 1.2}V19Z`),
      )
      .join("") +
    box(2.2, 18.6, 19.6, 2.8, 0.7) +
    line(5.6, 19.9, 5.6, 20.3, 1.2) +
    line(9.4, 19.9, 9.4, 20.3, 1.2) +
    line(12, 19.9, 12, 20.3, 1.2) +
    line(14.6, 19.9, 14.6, 20.3, 1.2) +
    line(18.4, 19.9, 18.4, 20.3, 1.2),
});

export const organFilled = createIcon({
  name: "instrument-organ-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    organPipes
      .map(([x, top]) =>
        solidPath(`M${x} 19V${top + 1.2}A1.2 1.2 0 0 1 ${x + 2.4} ${top + 1.2}V19Z`),
      )
      .join("") +
    solidPath(
      roundRect(2.2, 18.6, 19.6, 2.8, 0.7) +
        [5.6, 9.4, 12, 14.6, 18.4].map((x) => `M${x - 0.45} 19.7h0.9v1.1h-0.9Z`).join(""),
      true,
    ),
});

/* ------------------------------------------------------------ harpsichord */

const harpsichordCase = "M3 6.4C9.2 5.4 15.8 6.8 18.8 10.4C21 13 21.2 16 21.2 17.2H3Z";

export const harpsichord = createIcon({
  name: "instrument-harpsichord",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(harpsichordCase) +
    box(2.8, 17, 18.4, 3.2, 0.5) +
    line(5.2, 17.6, 5.2, 19.6, 1.2) +
    line(7.6, 17.6, 7.6, 19.6, 1.2) +
    line(10, 17.6, 10, 19.6, 1.2) +
    line(12.4, 17.6, 12.4, 19.6, 1.2) +
    line(14.8, 17.6, 14.8, 19.6, 1.2) +
    line(17.2, 17.6, 17.2, 19.6, 1.2) +
    line(19.2, 17.6, 19.2, 19.6, 1.2) +
    line(5.6, 16.4, 8.2, 7.2, 1.1) +
    line(9.6, 16.4, 11.4, 6.6, 1.1) +
    line(13.6, 16.4, 14.8, 7.4, 1.1) +
    line(17.4, 16.4, 17.6, 9.6, 1.1),
});

export const harpsichordFilled = createIcon({
  name: "instrument-harpsichord-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(
      harpsichordCase +
        bar(5.6, 16.4, 8.2, 7.2, 1.1) +
        bar(9.6, 16.4, 11.4, 6.6, 1.1) +
        bar(13.6, 16.4, 14.8, 7.4, 1.1) +
        bar(17.4, 16.4, 17.6, 9.6, 1.1),
      true,
    ) +
    solidPath(
      roundRect(2.8, 17, 18.4, 3.2, 0.5) +
        [5.2, 7.6, 10, 12.4, 14.8, 17.2, 19.2]
          .map((x) => `M${x - 0.45} 17.5h0.9v2.4h-0.9Z`)
          .join(""),
      true,
    ),
});

/* ------------------------------------------------------------ synthesizer */

const synthKnobs = [6, 9, 12, 15, 18];
const synthKeys = [5.2, 7.2, 9.2, 11.2, 13.2, 15.2, 17.2, 19.2];

export const synthesizer = createIcon({
  name: "instrument-synthesizer",
  category: "instrument",
  variant: "outline",
  svgContent:
    box(2.4, 5.6, 19.2, 12.8, 1.6) +
    synthKnobs.map((x) => circleStroke(x, 8.6, 0.85, 1.4)).join("") +
    line(2.4, 13.6, 21.6, 13.6, 1.5) +
    synthKeys
      .slice(0, -1)
      .map((x) => line(x, 13.6, x, 17.4, 1.2))
      .join("") +
    line(5.2, 15, 19.2, 15, 1.1),
});

export const synthesizerFilled = createIcon({
  name: "instrument-synthesizer-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(
      roundRect(2.4, 5.6, 19.2, 12.8, 1.6) +
        synthKnobs.map((x) => circleCut(x, 8.6, 0.85)).join("") +
        `M2.4 12.4h19.2v1.6H2.4Z`,
      true,
    ) +
    synthKeys
      .slice(0, -1)
      .map((x) => solidBox(x - 0.35, 13.8, 0.7, 3.4))
      .join(""),
});

/* -------------------------------------------------------------- turntable */

export const turntable = createIcon({
  name: "instrument-turntable",
  category: "instrument",
  variant: "outline",
  svgContent:
    box(2.4, 3.2, 19.2, 17.6, 1.6) +
    circleStroke(10.4, 12.8, 5.4) +
    circleStroke(10.4, 12.8, 1.1, 1.4) +
    circleSolid(18.2, 5.8, 0.95) +
    line(18.2, 5.8, 14.8, 10.6, 1.8) +
    strokePath("M14.4 10.2L13.2 12L15 12.8L15.6 11Z") +
    circleSolid(18.6, 17.2, 0.75),
});

export const turntableFilled = createIcon({
  name: "instrument-turntable-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(
      roundRect(2.4, 3.2, 19.2, 17.6, 1.6) +
        circleCut(10.4, 12.8, 5.4) +
        circleCut(10.4, 12.8, 4.9) +
        circleCut(10.4, 12.8, 1.1),
      true,
    ) +
    circleSolid(18.2, 5.8, 1.1) +
    solidPath(bar(18.2, 5.8, 14.8, 10.6, 1.8)) +
    solidPath("M14.2 10.2L12.8 12.2L15.2 13L15.8 10.8Z") +
    circleSolid(18.6, 17.2, 0.8),
});

/* ------------------------------------------------------------------ conga */

const congaBody =
  "M8.6 6.8C8.6 10.4 9 16 9.4 18.8C9.7 20.2 10.6 20.8 12 20.8C13.4 20.8 14.3 20.2 14.6 18.8C15 16 15.4 10.4 15.4 6.8Z";

export const conga = createIcon({
  name: "instrument-conga",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath(congaBody) +
    ellipseStroke(12, 6.8, 3.4, 1.1) +
    line(8.7, 9.6, 15.3, 9.6, 1.3) +
    line(9.2, 17, 14.8, 17, 1.3) +
    line(8.9, 12.4, 8.9, 15.6, 1.2) +
    line(15.1, 12.4, 15.1, 15.6, 1.2),
});

export const congaFilled = createIcon({
  name: "instrument-conga-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath(congaBody + "M9.3 9.2h5.4v0.5H9.3Z" + "M9.7 16.6h4.6v0.5H9.7Z", true) +
    solidEllipse(12, 6.8, 3.4, 1.1),
});

/* ------------------------------------------------------------------ bongo */

export const bongo = createIcon({
  name: "instrument-bongo",
  category: "instrument",
  variant: "outline",
  svgContent:
    strokePath("M5.4 8.4V14.8A3 0.9 0 0 0 11.4 14.8V8.4") +
    ellipseStroke(8.4, 8.4, 3, 0.9) +
    strokePath("M13 10.6V17A2.6 0.8 0 0 0 18.2 17V10.6") +
    ellipseStroke(15.6, 10.6, 2.6, 0.8) +
    line(11.4, 12.6, 13, 12.6, 1.6) +
    line(6, 12.4, 10.8, 12.4, 1.2) +
    line(13.8, 14.4, 17.4, 14.4, 1.2),
});

export const bongoFilled = createIcon({
  name: "instrument-bongo-filled",
  category: "instrument",
  variant: "filled",
  svgContent:
    solidPath("M5.4 8.4V14.8A3 0.9 0 0 0 11.4 14.8V8.4Z" + ellipseCut(8.4, 8.4, 3, 0.9), true) +
    solidPath("M13 10.6V17A2.6 0.8 0 0 0 18.2 17V10.6Z" + ellipseCut(15.6, 10.6, 2.6, 0.8), true) +
    solidPath(bar(11.4, 12.6, 13, 12.6, 1.6)),
});

/* ------------------------------------------------------------- tambourine */

const jingleAngles = [30, 90, 150, 210, 270, 330];

export const tambourine = createIcon({
  name: "instrument-tambourine",
  category: "instrument",
  variant: "outline",
  svgContent:
    circleStroke(12, 12, 8.4) +
    circleStroke(12, 12, 6.6, 1.5) +
    jingleAngles
      .map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const r = 7.5;
        return circleStroke(12 + Math.cos(rad) * r, 12 + Math.sin(rad) * r, 0.85, 1.4);
      })
      .join(""),
});

export const tambourineFilled = createIcon({
  name: "instrument-tambourine-filled",
  category: "instrument",
  variant: "filled",
  svgContent: solidPath(
    circleCut(12, 12, 8.4) +
      circleCut(12, 12, 6.6) +
      jingleAngles
        .map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const r = 7.5;
          return circleCut(12 + Math.cos(rad) * r, 12 + Math.sin(rad) * r, 0.85);
        })
        .join(""),
    true,
  ),
});
