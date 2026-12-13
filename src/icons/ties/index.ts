import { createIcon } from "../../core/create-icon.ts";

// A tie is a short, shallow crescent: pointed tips, thicker in the middle.
// `up` puts the arch above the notes, `down` mirrors it below.
function tieArc(
  x1: number,
  x2: number,
  yEnd: number,
  depth: number,
  thickness: number,
  up: boolean,
): string {
  const sign = up ? -1 : 1;
  const outerPeak = yEnd + sign * depth;
  const innerPeak = outerPeak - sign * thickness;
  const outerControl = ((4 * outerPeak - yEnd) / 3).toFixed(2);
  const innerControl = ((4 * innerPeak - yEnd) / 3).toFixed(2);
  return [
    `M${x1} ${yEnd}`,
    `C${x1} ${outerControl} ${x2} ${outerControl} ${x2} ${yEnd}`,
    `C${x2} ${innerControl} ${x1} ${innerControl} ${x1} ${yEnd}Z`,
  ].join(" ");
}

const crescent = (path: string): string => `<path d="${path}" fill="currentColor" stroke="none"/>`;

export const above = createIcon({
  name: "tie-above",
  category: "tie",
  variant: "outline",
  svgContent: crescent(tieArc(5, 19, 15, 6.1, 2.2, true)),
});

export const aboveFilled = createIcon({
  name: "tie-above-filled",
  category: "tie",
  variant: "filled",
  svgContent: crescent(tieArc(4, 20, 15.8, 7.2, 3.6, true)),
});

export const below = createIcon({
  name: "tie-below",
  category: "tie",
  variant: "outline",
  svgContent: crescent(tieArc(5, 19, 9, 6.1, 2.2, false)),
});

export const belowFilled = createIcon({
  name: "tie-below-filled",
  category: "tie",
  variant: "filled",
  svgContent: crescent(tieArc(4, 20, 8.2, 7.2, 3.6, false)),
});
