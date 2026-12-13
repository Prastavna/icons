import { createIcon } from "../../core/create-icon.ts";
import {
  filledFlag,
  filledStem,
  solidNotehead,
  strokedFlag,
  strokedStem,
} from "../../core/notation.ts";

// Trill: lowercase "tr" drawn as strokes, plus a wavy extension line.
const trillLetters = (width: number, rX: number, armX: number): string =>
  [
    `<path d="M4.9 6.6 L4.9 15.8" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round"/>`,
    `<path d="M3.5 9.4 L6.3 9.4" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round"/>`,
    `<path d="M${rX} 10.6 L${rX} 15.8" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round"/>`,
    `<path d="M${rX} 13.4 C${rX + 0.4} 11.6 ${armX - 0.7} 11 ${armX} 11.2" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round"/>`,
  ].join("");

const trillWave = (width: number, amplitude: number, start: number, end: number): string => {
  const middle = (start + end) / 2;
  const step = (middle - start) / 3;
  return `<path d="M${start} 11.8 C${start + step} ${11.8 - amplitude} ${middle - step} ${11.8 - amplitude} ${middle} 11.8 C${middle + step} ${11.8 + amplitude} ${end - step} ${11.8 + amplitude} ${end} 11.8" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round"/>`;
};

export const trill = createIcon({
  name: "ornament-trill",
  category: "ornament",
  variant: "outline",
  svgContent: trillLetters(2, 9.4, 11.5) + trillWave(2, 2.1, 14.6, 20.8),
});

export const trillFilled = createIcon({
  name: "ornament-trill-filled",
  category: "ornament",
  variant: "filled",
  svgContent: trillLetters(2.8, 9.8, 11.4) + trillWave(3, 2.4, 14.9, 20.5),
});

// Mordent: a short zigzag (two peaks) with a vertical stroke through the centre.
export const mordent = createIcon({
  name: "ornament-mordent",
  category: "ornament",
  variant: "outline",
  svgContent:
    '<path d="M3.9 14.8 L7.6 8.5 L12 12.1 L16.4 8.5 L20.1 14.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<line x1="12" y1="5.6" x2="12" y2="18.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
});

export const mordentFilled = createIcon({
  name: "ornament-mordent-filled",
  category: "ornament",
  variant: "filled",
  svgContent:
    '<path d="M3.7 15.1 L7.6 8.2 L12 11.9 L16.4 8.2 L20.3 15.1" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect x="10.7" y="4.7" width="2.6" height="14.6" rx="0.5" fill="currentColor" stroke="none"/>',
});

// Turn: the S-shaped gruppetto, low at the left, high at the right.
export const turn = createIcon({
  name: "ornament-turn",
  category: "ornament",
  variant: "outline",
  svgContent:
    '<path d="M4 16.2 C4 12.8 6.2 9.2 9.2 9.2 C12.6 9.2 11.6 15 14.8 15 C17.8 15 20 13.2 20 9.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
});

export const turnFilled = createIcon({
  name: "ornament-turn-filled",
  category: "ornament",
  variant: "filled",
  svgContent:
    '<path d="M3.8 16.4 C3.8 12.4 6.2 8.8 9.2 8.8 C12.8 8.8 11.8 15.2 15 15.2 C18.2 15.2 20.2 13.2 20.2 9.4" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>',
});

// Tremolo: three parallel slanted beams.
const filledBeam = (x1: number, y1: number, x2: number, y2: number, thickness: number): string =>
  `<polygon points="${x1},${y1 - thickness / 2} ${x2},${y2 - thickness / 2} ${x2},${y2 + thickness / 2} ${x1},${y1 + thickness / 2}" fill="currentColor" stroke="none"/>`;

export const tremolo = createIcon({
  name: "ornament-tremolo",
  category: "ornament",
  variant: "outline",
  svgContent:
    '<line x1="5.5" y1="10.2" x2="18.5" y2="5.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<line x1="5.5" y1="14.4" x2="18.5" y2="9.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<line x1="5.5" y1="18.6" x2="18.5" y2="13.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
});

export const tremoloFilled = createIcon({
  name: "ornament-tremolo-filled",
  category: "ornament",
  variant: "filled",
  svgContent:
    filledBeam(5.2, 10, 18.8, 5, 2.8) +
    filledBeam(5.2, 14.4, 18.8, 9.4, 2.8) +
    filledBeam(5.2, 18.8, 18.8, 13.8, 2.8),
});

// Grace note: a small eighth note with a slash through it.
export const graceNote = createIcon({
  name: "ornament-grace-note",
  category: "ornament",
  variant: "outline",
  svgContent:
    strokedStem(11.6, 6.8, 16.2) +
    strokedFlag(0, 11.6, 6.8) +
    solidNotehead({ cx: 8.8, cy: 17.2, rx: 2.9, ry: 2.15, rotation: -20 }) +
    '<line x1="10.2" y1="12.8" x2="17.6" y2="6.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
});

export const graceNoteFilled = createIcon({
  name: "ornament-grace-note-filled",
  category: "ornament",
  variant: "filled",
  svgContent:
    filledStem(11.6, 6.6, 16.2, 2.2) +
    filledFlag(0, 11.6, 6.6) +
    solidNotehead({ cx: 8.8, cy: 17.2, rx: 3.1, ry: 2.3, rotation: -20 }) +
    '<line x1="10" y1="13" x2="17.8" y2="6.4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
});
