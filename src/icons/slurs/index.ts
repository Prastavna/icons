import { createIcon } from "../../core/create-icon.ts";

// A slur uses the same tapered crescent as a tie, but spans wider and dips
// deeper, so the two categories stay distinguishable at 24px.
function slurArc(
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
  name: "slur-above",
  category: "slur",
  variant: "outline",
  svgContent: crescent(slurArc(3, 21, 17, 10.1, 2.6, true)),
});

export const aboveFilled = createIcon({
  name: "slur-above-filled",
  category: "slur",
  variant: "filled",
  svgContent: crescent(slurArc(2.8, 21.2, 17.8, 11.4, 4, true)),
});

export const below = createIcon({
  name: "slur-below",
  category: "slur",
  variant: "outline",
  svgContent: crescent(slurArc(3, 21, 7, 10.1, 2.6, false)),
});

export const belowFilled = createIcon({
  name: "slur-below-filled",
  category: "slur",
  variant: "filled",
  svgContent: crescent(slurArc(2.8, 21.2, 6.2, 11.4, 4, false)),
});
