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
