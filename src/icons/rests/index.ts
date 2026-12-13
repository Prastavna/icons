import { createIcon } from "../../core/create-icon.ts";
import { dot, staffLine } from "../../core/notation.ts";

const restLine = (y: number) => staffLine(y, 5, 19);

const restBlock = (x: number, y: number, width: number, height: number): string =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="0.5" fill="currentColor" stroke="none"/>`;

const block = (y: number, filled: boolean): string =>
  restBlock(filled ? 6.9 : 7.5, y, filled ? 10.2 : 9, 2.5);

const quarterPath =
  "M10.6 4 C13.8 5.2 11.8 8.6 9.4 9.8 C7.4 10.8 9.4 11.6 11.4 12.6 C14.2 14 12.4 16.6 10 18.2 C9 19 7.8 18.6 7.8 17.4";

const quarterRest = (filled: boolean): string =>
  `<path d="${quarterPath}" fill="none" stroke="currentColor" stroke-width="${filled ? 3.2 : 2.1}" stroke-linecap="round" stroke-linejoin="round"/>`;

const hookRest = (hooks: number, filled: boolean): string => {
  const line = `<line x1="14.2" y1="5" x2="9.2" y2="18" stroke="currentColor" stroke-width="${filled ? 2.4 : 1.9}" stroke-linecap="round"/>`;
  const balls = Array.from({ length: hooks }, (_, index) => {
    const y = 6.1 + index * 3.2;
    const x = 13.8 - index * 1.23;
    return `<circle cx="${x}" cy="${y}" r="${filled ? 1.5 : 1.35}" fill="currentColor" stroke="none"/>`;
  }).join("");
  return line + balls;
};

export const whole = createIcon({
  name: "rest-whole",
  category: "rest",
  variant: "outline",
  svgContent: restLine(9.4) + block(9.4, false),
});

export const wholeFilled = createIcon({
  name: "rest-whole-filled",
  category: "rest",
  variant: "filled",
  svgContent: restLine(9.4) + block(9.4, true),
});

export const half = createIcon({
  name: "rest-half",
  category: "rest",
  variant: "outline",
  svgContent: block(11.5, false) + restLine(14.2),
});

export const halfFilled = createIcon({
  name: "rest-half-filled",
  category: "rest",
  variant: "filled",
  svgContent: block(11.5, true) + restLine(14.2),
});

export const quarter = createIcon({
  name: "rest-quarter",
  category: "rest",
  variant: "outline",
  svgContent: quarterRest(false),
});

export const quarterFilled = createIcon({
  name: "rest-quarter-filled",
  category: "rest",
  variant: "filled",
  svgContent: quarterRest(true),
});

export const eighth = createIcon({
  name: "rest-eighth",
  category: "rest",
  variant: "outline",
  svgContent: hookRest(1, false),
});

export const eighthFilled = createIcon({
  name: "rest-eighth-filled",
  category: "rest",
  variant: "filled",
  svgContent: hookRest(1, true),
});

export const sixteenth = createIcon({
  name: "rest-sixteenth",
  category: "rest",
  variant: "outline",
  svgContent: hookRest(2, false),
});

export const sixteenthFilled = createIcon({
  name: "rest-sixteenth-filled",
  category: "rest",
  variant: "filled",
  svgContent: hookRest(2, true),
});

export const thirtySecond = createIcon({
  name: "rest-thirty-second",
  category: "rest",
  variant: "outline",
  svgContent: hookRest(3, false),
});

export const thirtySecondFilled = createIcon({
  name: "rest-thirty-second-filled",
  category: "rest",
  variant: "filled",
  svgContent: hookRest(3, true),
});

export const sixtyFourth = createIcon({
  name: "rest-sixty-fourth",
  category: "rest",
  variant: "outline",
  svgContent: hookRest(4, false),
});

export const sixtyFourthFilled = createIcon({
  name: "rest-sixty-fourth-filled",
  category: "rest",
  variant: "filled",
  svgContent: hookRest(4, true),
});

// The breve rest is one thick block hanging from the fourth staff line.
export const breve = createIcon({
  name: "rest-breve",
  category: "rest",
  variant: "outline",
  svgContent: restLine(8.6) + restBlock(7.5, 8.6, 9, 5),
});

export const breveFilled = createIcon({
  name: "rest-breve-filled",
  category: "rest",
  variant: "filled",
  svgContent: restLine(8.6) + restBlock(6.9, 8.6, 10.2, 5),
});

export const dottedQuarter = createIcon({
  name: "rest-dotted-quarter",
  category: "rest",
  variant: "outline",
  svgContent: quarterRest(false) + dot(17.4, 13.6),
});

export const dottedQuarterFilled = createIcon({
  name: "rest-dotted-quarter-filled",
  category: "rest",
  variant: "filled",
  svgContent: quarterRest(true) + dot(17.4, 13.6, 1.2),
});

export const dottedHalf = createIcon({
  name: "rest-dotted-half",
  category: "rest",
  variant: "outline",
  svgContent: restBlock(6.6, 11.5, 8.4, 2.5) + restLine(14.2) + dot(17.6, 12.6),
});

export const dottedHalfFilled = createIcon({
  name: "rest-dotted-half-filled",
  category: "rest",
  variant: "filled",
  svgContent: restBlock(6.2, 11.5, 9.4, 2.5) + restLine(14.2) + dot(17.8, 12.6, 1.2),
});
