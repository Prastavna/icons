import { createIcon } from "../../core/create-icon.ts";
import {
  DOT_CX,
  DOT_CY,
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
