import { createIcon } from "../../core/create-icon.ts";

// Accidentals share one optical grid: bodies sit between y 3.4 and 20.6 and the
// crossbars rise to the right at about 12 degrees. Outline variants use 2px
// strokes; filled variants are solid silhouettes with heavier members.

const fmt = (value: number): string => String(Math.round(value * 100) / 100);

const flatBowl = (x: number, reach: number): string =>
  `M${fmt(x)} 12 C${fmt(x + 3.4)} 10.1 ${fmt(x + reach)} 11.5 ${fmt(x + reach)} 14 ` +
  `C${fmt(x + reach)} 16.6 ${fmt(x + 3.1)} 18.7 ${fmt(x)} 19.9`;

const filledFlatBowl = (x: number, reach: number): string =>
  `M${fmt(x + 0.3)} 10.9 C${fmt(x + 3.6)} 8.9 ${fmt(x + reach)} 10.7 ${fmt(x + reach)} 13.9 ` +
  `C${fmt(x + reach)} 16.9 ${fmt(x + 3.4)} 19.4 ${fmt(x + 0.3)} 20.5 Z`;

export const sharp = createIcon({
  name: "accidental-sharp",
  category: "accidental",
  variant: "outline",
  svgContent:
    '<line x1="8.7" y1="3.4" x2="8.7" y2="20.6" stroke-width="2"/>' +
    '<line x1="15.3" y1="3.4" x2="15.3" y2="20.6" stroke-width="2"/>' +
    '<line x1="4.5" y1="9.7" x2="19.5" y2="6.7" stroke-width="2.2"/>' +
    '<line x1="4.5" y1="17.6" x2="19.5" y2="14.6" stroke-width="2.2"/>',
});

export const sharpFilled = createIcon({
  name: "accidental-sharp-filled",
  category: "accidental",
  variant: "filled",
  svgContent:
    '<rect x="7.4" y="3" width="2.6" height="18" fill="currentColor" stroke="none"/>' +
    '<rect x="14" y="3" width="2.6" height="18" fill="currentColor" stroke="none"/>' +
    '<polygon points="4.21,11.37 20.41,8.19 19.79,5.05 3.59,8.23" fill="currentColor" stroke="none"/>' +
    '<polygon points="4.21,19.37 20.41,16.19 19.79,13.05 3.59,16.23" fill="currentColor" stroke="none"/>',
});

export const flat = createIcon({
  name: "accidental-flat",
  category: "accidental",
  variant: "outline",
  svgContent:
    '<line x1="9" y1="3.4" x2="9" y2="19.9" stroke-width="2"/>' +
    `<path d="${flatBowl(9, 6.1)}" stroke-width="2"/>`,
});

export const flatFilled = createIcon({
  name: "accidental-flat-filled",
  category: "accidental",
  variant: "filled",
  svgContent:
    '<rect x="7.8" y="3.2" width="2.4" height="16.8" fill="currentColor" stroke="none"/>' +
    `<path d="${filledFlatBowl(9.4, 6.1)}" fill="currentColor" stroke="none"/>`,
});

export const natural = createIcon({
  name: "accidental-natural",
  category: "accidental",
  variant: "outline",
  svgContent:
    '<line x1="8.5" y1="3.6" x2="8.5" y2="17" stroke-width="2"/>' +
    '<line x1="15.5" y1="6.8" x2="15.5" y2="20.1" stroke-width="2"/>' +
    '<line x1="8.5" y1="8.2" x2="15.5" y2="6.8" stroke-width="2"/>' +
    '<line x1="8.5" y1="17" x2="15.5" y2="15.6" stroke-width="2"/>',
});

export const naturalFilled = createIcon({
  name: "accidental-natural-filled",
  category: "accidental",
  variant: "filled",
  svgContent:
    '<rect x="7.2" y="3.2" width="2.6" height="14" fill="currentColor" stroke="none"/>' +
    '<rect x="14.2" y="6.4" width="2.6" height="14" fill="currentColor" stroke="none"/>' +
    '<polygon points="8.39,9.74 16.19,8.2 15.61,5.26 7.81,6.8" fill="currentColor" stroke="none"/>' +
    '<polygon points="8.39,18.54 16.19,17 15.61,14.06 7.81,15.6" fill="currentColor" stroke="none"/>',
});

export const doubleSharp = createIcon({
  name: "accidental-double-sharp",
  category: "accidental",
  variant: "outline",
  svgContent:
    '<line x1="8.4" y1="16" x2="15.6" y2="8.2" stroke-width="2.2"/>' +
    '<line x1="15.6" y1="16" x2="8.4" y2="8.2" stroke-width="2.2"/>',
});

export const doubleSharpFilled = createIcon({
  name: "accidental-double-sharp-filled",
  category: "accidental",
  variant: "filled",
  svgContent:
    '<polygon points="9.61,17.12 16.81,9.32 14.39,7.08 7.19,14.88" fill="currentColor" stroke="none"/>' +
    '<polygon points="16.81,14.88 9.61,7.08 7.19,9.32 14.39,17.12" fill="currentColor" stroke="none"/>',
});

export const doubleFlat = createIcon({
  name: "accidental-double-flat",
  category: "accidental",
  variant: "outline",
  svgContent:
    '<line x1="5.6" y1="3.4" x2="5.6" y2="19.9" stroke-width="2"/>' +
    `<path d="${flatBowl(5.6, 4.2)}" stroke-width="2"/>` +
    '<line x1="14.2" y1="3.4" x2="14.2" y2="19.9" stroke-width="2"/>' +
    `<path d="${flatBowl(14.2, 4.2)}" stroke-width="2"/>`,
});

export const doubleFlatFilled = createIcon({
  name: "accidental-double-flat-filled",
  category: "accidental",
  variant: "filled",
  svgContent:
    '<rect x="4.7" y="3.2" width="2.2" height="16.8" fill="currentColor" stroke="none"/>' +
    `<path d="${filledFlatBowl(5.6, 4.4)}" fill="currentColor" stroke="none"/>` +
    '<rect x="13.3" y="3.2" width="2.2" height="16.8" fill="currentColor" stroke="none"/>' +
    `<path d="${filledFlatBowl(14.2, 4.4)}" fill="currentColor" stroke="none"/>`,
});
