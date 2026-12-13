import { createIcon } from "../../core/create-icon.ts";

// "Ped." lettering, drawn as plain strokes so it stays legible without fonts.
const p = (weight: number): string =>
  `<path d="M3.5 4.4 V14.2 M3.5 4.4 C6.9 4.4 7.5 5.9 7.5 7.6 C7.5 9.3 6.8 10.4 3.5 10.4" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`;

const e = (weight: number): string =>
  `<path d="M12.4 9.6 C11.8 8.7 11.2 8.3 10.5 8.3 C9.3 8.3 8.9 9.4 8.9 11.2 C8.9 13 9.3 14.1 10.5 14.1 C11.2 14.1 11.8 13.7 12.4 12.8 M9.1 11.2 H12.6" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`;

const d = (weight: number): string =>
  `<path d="M18.1 4.4 V14.2 M18.1 11.2 C18.1 9.4 17.4 8.3 16.2 8.3 C14.9 8.3 14.7 9.4 14.7 11.2 C14.7 13 14.9 14.1 16.2 14.1 C17.4 14.1 18.1 13 18.1 11.2" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`;

const period = '<circle cx="20.2" cy="14.2" r="0.9" fill="currentColor" stroke="none"/>';

// The pedal bracket: a horizontal line under the word with upturned ends.
const bracket = (weight: number): string =>
  `<path d="M3 17.4 V19.6 H21 V17.4" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`;

export const down = createIcon({
  name: "pedal-down",
  category: "pedal",
  variant: "outline",
  svgContent: p(1.8) + e(1.8) + d(1.8) + period + bracket(1.8),
});

export const downFilled = createIcon({
  name: "pedal-down-filled",
  category: "pedal",
  variant: "filled",
  svgContent:
    p(2.3) +
    e(2.3) +
    d(2.3) +
    '<circle cx="20.2" cy="14.2" r="1.15" fill="currentColor" stroke="none"/>' +
    '<rect x="2.1" y="18.6" width="19.8" height="2.4" rx="0.9" fill="currentColor" stroke="none"/>' +
    '<rect x="2.1" y="16.6" width="2.4" height="2.8" rx="0.9" fill="currentColor" stroke="none"/>' +
    '<rect x="19.5" y="16.6" width="2.4" height="2.8" rx="0.9" fill="currentColor" stroke="none"/>',
});

// Six-armed release asterisk.
const star = (weight: number): string =>
  [0, 60, 120]
    .map((angle) => {
      const radians = (angle * Math.PI) / 180;
      const dx = Number((7.9 * Math.cos(radians)).toFixed(2));
      const dy = Number((7.9 * Math.sin(radians)).toFixed(2));
      return `<line x1="${12 - dx}" y1="${12 - dy}" x2="${12 + dx}" y2="${12 + dy}" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round"/>`;
    })
    .join("");

export const up = createIcon({
  name: "pedal-up",
  category: "pedal",
  variant: "outline",
  svgContent: star(2.2),
});

export const upFilled = createIcon({
  name: "pedal-up-filled",
  category: "pedal",
  variant: "filled",
  svgContent: star(3.4),
});
