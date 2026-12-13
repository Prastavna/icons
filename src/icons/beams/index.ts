import { createIcon } from "../../core/create-icon.ts";
import { solidNotehead } from "../../core/notation.ts";

// Two beamed notes: stems at 8.9 and 17.7, small noteheads at the foot,
// one or more thick beams across the top. The beam slants down to the right.
const STEM_LEFT = 8.6;
const STEM_RIGHT = 17.4;
const STEM_BOTTOM = 18.4;
const NOTE_LEFT = 7.3;
const NOTE_RIGHT = 16.1;
const BEAM_X1 = 7.4;
const BEAM_X2 = 19.2;
const BEAM_SLOPE = 1.1;

function stem(x: number, top: number, filled: boolean): string {
  if (filled) {
    const width = 2.4;
    return `<rect x="${x - width / 2}" y="${top}" width="${width}" height="${STEM_BOTTOM - top}" rx="0.3" fill="currentColor" stroke="none"/>`;
  }
  return `<line x1="${x}" y1="${top}" x2="${x}" y2="${STEM_BOTTOM}" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`;
}

function notehead(cx: number, filled: boolean): string {
  return solidNotehead({
    cx,
    cy: STEM_BOTTOM,
    rx: filled ? 2.65 : 2.4,
    ry: filled ? 2 : 1.8,
  });
}

function beamed(count: number, filled: boolean): string {
  const thickness = filled ? 2.9 : 2.5;
  const gap = 1.5;
  const top = filled ? 3.4 : 3.8;
  const slope = BEAM_SLOPE / (BEAM_X2 - BEAM_X1);

  const beams = Array.from({ length: count }, (_, index) => {
    const leftTop = top + index * (thickness + gap);
    const rightTop = leftTop + BEAM_SLOPE;
    return `<polygon points="${BEAM_X1},${leftTop} ${BEAM_X2},${rightTop} ${BEAM_X2},${rightTop + thickness} ${BEAM_X1},${leftTop + thickness}" fill="currentColor" stroke="none"/>`;
  }).join("");

  const leftStemTop = top + (STEM_LEFT - BEAM_X1) * slope + 0.1;
  const rightStemTop = top + (STEM_RIGHT - BEAM_X1) * slope + 0.1;

  return (
    stem(STEM_LEFT, leftStemTop, filled) +
    stem(STEM_RIGHT, rightStemTop, filled) +
    notehead(NOTE_LEFT, filled) +
    notehead(NOTE_RIGHT, filled) +
    beams
  );
}

export const single = createIcon({
  name: "beam-single",
  category: "beam",
  variant: "outline",
  svgContent: beamed(1, false),
});

export const singleFilled = createIcon({
  name: "beam-single-filled",
  category: "beam",
  variant: "filled",
  svgContent: beamed(1, true),
});

export const double = createIcon({
  name: "beam-double",
  category: "beam",
  variant: "outline",
  svgContent: beamed(2, false),
});

export const doubleFilled = createIcon({
  name: "beam-double-filled",
  category: "beam",
  variant: "filled",
  svgContent: beamed(2, true),
});

export const triple = createIcon({
  name: "beam-triple",
  category: "beam",
  variant: "outline",
  svgContent: beamed(3, false),
});

export const tripleFilled = createIcon({
  name: "beam-triple-filled",
  category: "beam",
  variant: "filled",
  svgContent: beamed(3, true),
});
