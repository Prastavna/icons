import { createIcon } from "../../core/create-icon.ts";
import {
  DOT_CX,
  DOT_CY,
  dot,
  filledFlag,
  filledStem,
  hollowNotehead,
  ringEllipse,
  ringNotehead,
  solidNotehead,
  strokedFlag,
  strokedStem,
} from "../../core/notation.ts";

const headX = 8.4;
const stemX = 11.0;

function roundedRectPath(
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): string {
  return [
    `M${x + radius} ${y}`,
    `H${x + width - radius}`,
    `A${radius} ${radius} 0 0 1 ${x + width} ${y + radius}`,
    `V${y + height - radius}`,
    `A${radius} ${radius} 0 0 1 ${x + width - radius} ${y + height}`,
    `H${x + radius}`,
    `A${radius} ${radius} 0 0 1 ${x} ${y + height - radius}`,
    `V${y + radius}`,
    `A${radius} ${radius} 0 0 1 ${x + radius} ${y}`,
    "Z",
  ].join(" ");
}

const breveFrame = (): string =>
  `<rect x="5.4" y="8.4" width="13.2" height="7.2" rx="1" fill="none" stroke="currentColor" stroke-width="2.2"/>` +
  `<line x1="7.4" y1="8.4" x2="7.4" y2="15.6" stroke="currentColor" stroke-width="1.8"/>` +
  `<line x1="16.6" y1="8.4" x2="16.6" y2="15.6" stroke="currentColor" stroke-width="1.8"/>`;

const sixtyFourthFlags = (filled: boolean): string =>
  [0, 2.6, 5.2, 7.8]
    .map((offset) => (filled ? filledFlag(offset, 12, 3.6) : strokedFlag(offset, 12, 3.6)))
    .join("");

export const whole = createIcon({
  name: "note-whole",
  category: "note",
  variant: "outline",
  svgContent: hollowNotehead({ cx: 12, cy: 12, rx: 6.1, ry: 4.3, strokeWidth: 2.2 }),
});

export const wholeFilled = createIcon({
  name: "note-whole-filled",
  category: "note",
  variant: "filled",
  svgContent: ringEllipse(12, 12, 6.1, 4.3, 2.4, -18),
});

// Hollow heads use a thinner stem against the rim so it never cuts the counter.
export const half = createIcon({
  name: "note-half",
  category: "note",
  variant: "outline",
  svgContent: strokedStem(12.6, 4, 15.6, 1.4) + hollowNotehead(),
});

export const halfFilled = createIcon({
  name: "note-half-filled",
  category: "note",
  variant: "filled",
  svgContent: filledStem(12.6, 4, 15.6, 1.8) + ringNotehead({ thickness: 1.7 }),
});

export const quarter = createIcon({
  name: "note-quarter",
  category: "note",
  variant: "outline",
  svgContent: strokedStem() + solidNotehead(),
});

export const quarterFilled = createIcon({
  name: "note-quarter-filled",
  category: "note",
  variant: "filled",
  svgContent: filledStem() + solidNotehead(),
});

export const eighth = createIcon({
  name: "note-eighth",
  category: "note",
  variant: "outline",
  svgContent: strokedStem() + strokedFlag() + solidNotehead(),
});

export const eighthFilled = createIcon({
  name: "note-eighth-filled",
  category: "note",
  variant: "filled",
  svgContent: filledStem() + filledFlag() + solidNotehead(),
});

export const sixteenth = createIcon({
  name: "note-sixteenth",
  category: "note",
  variant: "outline",
  svgContent: strokedStem() + strokedFlag() + strokedFlag(3.2) + solidNotehead(),
});

export const sixteenthFilled = createIcon({
  name: "note-sixteenth-filled",
  category: "note",
  variant: "filled",
  svgContent: filledStem() + filledFlag() + filledFlag(3.2) + solidNotehead(),
});

export const thirtySecond = createIcon({
  name: "note-thirty-second",
  category: "note",
  variant: "outline",
  svgContent: strokedStem() + strokedFlag() + strokedFlag(3.2) + strokedFlag(6.4) + solidNotehead(),
});

export const thirtySecondFilled = createIcon({
  name: "note-thirty-second-filled",
  category: "note",
  variant: "filled",
  svgContent: filledStem() + filledFlag() + filledFlag(3.2) + filledFlag(6.4) + solidNotehead(),
});

export const dottedHalf = createIcon({
  name: "note-dotted-half",
  category: "note",
  variant: "outline",
  svgContent:
    hollowNotehead({ cx: headX }) +
    strokedStem(stemX) +
    `<circle cx="${DOT_CX}" cy="${DOT_CY}" r="1.15" fill="currentColor" stroke="none"/>`,
});

export const dottedHalfFilled = createIcon({
  name: "note-dotted-half-filled",
  category: "note",
  variant: "filled",
  svgContent:
    filledStem(11.8, 4, 15.6, 1.8) +
    ringNotehead({ cx: headX, thickness: 1.7 }) +
    `<circle cx="${DOT_CX}" cy="${DOT_CY}" r="1.2" fill="currentColor" stroke="none"/>`,
});

export const dottedQuarter = createIcon({
  name: "note-dotted-quarter",
  category: "note",
  variant: "outline",
  svgContent:
    strokedStem(stemX) +
    solidNotehead({ cx: headX }) +
    `<circle cx="${DOT_CX}" cy="${DOT_CY}" r="1.15" fill="currentColor" stroke="none"/>`,
});

export const dottedQuarterFilled = createIcon({
  name: "note-dotted-quarter-filled",
  category: "note",
  variant: "filled",
  svgContent:
    filledStem(stemX) +
    solidNotehead({ cx: headX }) +
    `<circle cx="${DOT_CX}" cy="${DOT_CY}" r="1.2" fill="currentColor" stroke="none"/>`,
});

export const dottedEighth = createIcon({
  name: "note-dotted-eighth",
  category: "note",
  variant: "outline",
  svgContent:
    strokedStem(stemX) +
    strokedFlag(0, stemX) +
    solidNotehead({ cx: headX }) +
    `<circle cx="${DOT_CX}" cy="${DOT_CY}" r="1.15" fill="currentColor" stroke="none"/>`,
});

export const dottedEighthFilled = createIcon({
  name: "note-dotted-eighth-filled",
  category: "note",
  variant: "filled",
  svgContent:
    filledStem(stemX) +
    filledFlag(0, stemX) +
    solidNotehead({ cx: headX }) +
    `<circle cx="${DOT_CX}" cy="${DOT_CY}" r="1.2" fill="currentColor" stroke="none"/>`,
});

// The breve is a hollow rectangle with doubled uprights and no stem.
export const breve = createIcon({
  name: "note-breve",
  category: "note",
  variant: "outline",
  svgContent: breveFrame(),
});

export const breveFilled = createIcon({
  name: "note-breve-filled",
  category: "note",
  variant: "filled",
  svgContent: `<path d="${roundedRectPath(4.3, 7.3, 15.4, 9.4, 1)} ${roundedRectPath(8.3, 9.5, 7.4, 5, 0.8)}" fill-rule="evenodd" fill="currentColor" stroke="none"/>`,
});

// The whole-note body is wide, so the dot sits clear of its lower right edge.
export const dottedWhole = createIcon({
  name: "note-dotted-whole",
  category: "note",
  variant: "outline",
  svgContent:
    hollowNotehead({ cx: 12, cy: 12, rx: 6.1, ry: 4.3, strokeWidth: 2.2 }) + dot(19.6, 12.6),
});

export const dottedWholeFilled = createIcon({
  name: "note-dotted-whole-filled",
  category: "note",
  variant: "filled",
  svgContent: ringEllipse(12, 12, 6.1, 4.3, 2.4, -18) + dot(19.6, 12.6, 1.2),
});

// Four flags need a tighter pitch than the two- and three-flag notes.
export const sixtyFourth = createIcon({
  name: "note-sixty-fourth",
  category: "note",
  variant: "outline",
  svgContent: strokedStem(12, 3.6, 16, 1.8) + sixtyFourthFlags(false) + solidNotehead(),
});

export const sixtyFourthFilled = createIcon({
  name: "note-sixty-fourth-filled",
  category: "note",
  variant: "filled",
  svgContent: filledStem(12, 3.6, 16, 1.8) + sixtyFourthFlags(true) + solidNotehead(),
});

export const dottedSixteenth = createIcon({
  name: "note-dotted-sixteenth",
  category: "note",
  variant: "outline",
  svgContent:
    strokedStem(stemX) +
    strokedFlag(0, stemX) +
    strokedFlag(3.2, stemX) +
    solidNotehead({ cx: headX }) +
    dot(DOT_CX, DOT_CY),
});

export const dottedSixteenthFilled = createIcon({
  name: "note-dotted-sixteenth-filled",
  category: "note",
  variant: "filled",
  svgContent:
    filledStem(stemX) +
    filledFlag(0, stemX) +
    filledFlag(3.2, stemX) +
    solidNotehead({ cx: headX }) +
    dot(DOT_CX, DOT_CY, 1.2),
});

export const doubleDottedHalf = createIcon({
  name: "note-double-dotted-half",
  category: "note",
  variant: "outline",
  svgContent:
    hollowNotehead({ cx: headX }) + strokedStem(stemX) + dot(14.8, DOT_CY) + dot(17.4, DOT_CY),
});

export const doubleDottedHalfFilled = createIcon({
  name: "note-double-dotted-half-filled",
  category: "note",
  variant: "filled",
  svgContent:
    filledStem(11.8, 4, 15.6, 1.8) +
    ringNotehead({ cx: headX, thickness: 1.7 }) +
    dot(14.8, DOT_CY, 1.2) +
    dot(17.4, DOT_CY, 1.2),
});
