import { createIcon } from "../../core/create-icon.ts";

// Barlines run through the full staff height.
const TOP = 4;
const BOTTOM = 20;

// Repeat dots sit at one third and two thirds of the staff height.
const DOT_Y = [9.3, 14.7] as const;

function bar(x: number, width: number): string {
  return `<rect x="${x}" y="${TOP}" width="${width}" height="${BOTTOM - TOP}" fill="currentColor" stroke="none"/>`;
}

function repeatDots(cx: number, r: number): string {
  return DOT_Y.map(
    (cy) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none"/>`,
  ).join("");
}

export const single = createIcon({
  name: "barline-single",
  category: "barline",
  variant: "outline",
  svgContent: bar(11, 2),
});

export const singleFilled = createIcon({
  name: "barline-single-filled",
  category: "barline",
  variant: "filled",
  svgContent: bar(10.7, 2.6),
});

export const double = createIcon({
  name: "barline-double",
  category: "barline",
  variant: "outline",
  svgContent: bar(8.8, 2) + bar(13.2, 2),
});

export const doubleFilled = createIcon({
  name: "barline-double-filled",
  category: "barline",
  variant: "filled",
  svgContent: bar(8.3, 2.6) + bar(13.1, 2.6),
});

export const final = createIcon({
  name: "barline-final",
  category: "barline",
  variant: "outline",
  svgContent: bar(8, 2) + bar(11.8, 4.2),
});

export const finalFilled = createIcon({
  name: "barline-final-filled",
  category: "barline",
  variant: "filled",
  svgContent: bar(7.4, 2.6) + bar(11.6, 5),
});

export const repeatStart = createIcon({
  name: "barline-repeat-start",
  category: "barline",
  variant: "outline",
  svgContent: bar(6.2, 3.6) + bar(11.4, 2) + repeatDots(16.3, 1.3),
});

export const repeatStartFilled = createIcon({
  name: "barline-repeat-start-filled",
  category: "barline",
  variant: "filled",
  svgContent: bar(5.7, 4.2) + bar(11.3, 2.6) + repeatDots(17, 1.45),
});

export const repeatEnd = createIcon({
  name: "barline-repeat-end",
  category: "barline",
  variant: "outline",
  svgContent: repeatDots(7.7, 1.3) + bar(10.6, 2) + bar(14.2, 3.6),
});

export const repeatEndFilled = createIcon({
  name: "barline-repeat-end-filled",
  category: "barline",
  variant: "filled",
  svgContent: repeatDots(6.9, 1.45) + bar(10.1, 2.6) + bar(14.1, 4.2),
});
