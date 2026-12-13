import { createIcon } from "../../core/create-icon.ts";
import { ringEllipse } from "../../core/notation.ts";

// Time-signature numerals share one grid: 6.2 wide, 7 high on the stroke
// centre, numerator then denominator separated by 1.5 of clear space.
const H = 7;
const NUM_TOP = 3.1;
const DEN_TOP = 13.7;

// Ink frame for the solid numerals: 9.1 high, aligned with the stroked ink.
const FILL_H = 9.1;
const NUM_FILL_TOP = 2.1;
const DEN_FILL_TOP = 12.7;

const yAt = (top: number) => (f: number) => (top + f * H).toFixed(2);

const num = (v: number): number => Number(v.toFixed(2));

function stroked(d: string, width = 2): string {
  return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function solid(d: string): string {
  return `<path d="${d}" fill="currentColor" stroke="none"/>`;
}

function solidWithCounter(d: string): string {
  return `<path d="${d}" fill-rule="evenodd" fill="currentColor" stroke="none"/>`;
}

const dig = (top: number, draw: (y: (f: number) => string) => string): string => draw(yAt(top));

const twoSkeleton = (y: (f: number) => string): string =>
  `M9.2 ${y(0.32)} C9.2 ${y(0.12)} 10.4 ${y(0)} 12 ${y(0)} ` +
  `C13.7 ${y(0)} 15 ${y(0.12)} 15 ${y(0.33)} ` +
  `C15 ${y(0.47)} 14.2 ${y(0.57)} 12.7 ${y(0.7)} L9.2 ${y(1)} L15 ${y(1)}`;

const threeSkeleton = (y: (f: number) => string): string =>
  `M9.3 ${y(0.2)} C9.3 ${y(0.06)} 10.4 ${y(0)} 12 ${y(0)} ` +
  `C13.7 ${y(0)} 15 ${y(0.08)} 15 ${y(0.25)} ` +
  `C15 ${y(0.4)} 13.9 ${y(0.46)} 12.2 ${y(0.47)} ` +
  `C14.1 ${y(0.5)} 15.1 ${y(0.6)} 15.1 ${y(0.76)} ` +
  `C15.1 ${y(0.9)} 13.6 ${y(1)} 12 ${y(1)} ` +
  `C10.4 ${y(1)} 9.3 ${y(0.93)} 9.3 ${y(0.8)}`;

const fourSkeleton = (y: (f: number) => string): string =>
  `M13.6 ${y(0)} L13.6 ${y(1)} M13.6 ${y(0)} L9.2 ${y(0.72)} L15 ${y(0.72)}`;

const sixSkeleton = (y: (f: number) => string): string =>
  `M14.6 ${y(0.2)} C14 ${y(0.08)} 13.1 ${y(0)} 12.2 ${y(0)} ` +
  `C10.3 ${y(0)} 9.1 ${y(0.22)} 9.1 ${y(0.56)} ` +
  `C9.1 ${y(0.82)} 10.3 ${y(1)} 12 ${y(1)} ` +
  `C13.7 ${y(1)} 14.9 ${y(0.88)} 14.9 ${y(0.73)} ` +
  `C14.9 ${y(0.57)} 13.7 ${y(0.45)} 12 ${y(0.45)} ` +
  `C10.9 ${y(0.45)} 10 ${y(0.51)} 9.3 ${y(0.62)}`;

const eightOutline = (top: number): string =>
  `<ellipse cx="12" cy="${num(top + 1.6)}" rx="2.4" ry="1.5" fill="none" stroke="currentColor" stroke-width="2"/>` +
  `<ellipse cx="12" cy="${num(top + 5.5)}" rx="2.6" ry="1.6" fill="none" stroke="currentColor" stroke-width="2"/>`;

// Solid numerals. Open shapes stay stroked at engraved weight; shapes with
// real counters are cut with even-odd silhouettes.
const twoSolid = (top: number): string => {
  const y = (v: number) => num(top + v);
  return stroked(
    `M9.6 ${y(3.3)} C9.6 ${y(2)} 10.6 ${y(1.2)} 11.9 ${y(1.2)} ` +
      `C13.3 ${y(1.2)} 14.4 ${y(2)} 14.4 ${y(3.4)} ` +
      `C14.4 ${y(4.4)} 13.7 ${y(5)} 12.5 ${y(5.9)} ` +
      `L9.6 ${y(7.9)} L14.4 ${y(7.9)}`,
    2.4,
  );
};

const threeSolid = (top: number): string => {
  const y = (v: number) => num(top + v);
  return stroked(
    `M9.7 ${y(2.5)} C9.7 ${y(1.6)} 10.6 ${y(1.2)} 11.9 ${y(1.2)} ` +
      `C13.3 ${y(1.2)} 14.4 ${y(1.7)} 14.4 ${y(2.9)} ` +
      `C14.4 ${y(3.9)} 13.5 ${y(4.3)} 12.1 ${y(4.4)} ` +
      `C13.7 ${y(4.6)} 14.5 ${y(5.3)} 14.5 ${y(6.3)} ` +
      `C14.5 ${y(7.2)} 13.2 ${y(7.9)} 11.9 ${y(7.9)} ` +
      `C10.6 ${y(7.9)} 9.7 ${y(7.5)} 9.7 ${y(6.6)}`,
    2.4,
  );
};

const fourSolid = (top: number): string => {
  const y = (v: number) => num(top + v);
  return solidWithCounter(
    `M13.1 ${y(0)} L15.3 ${y(0)} L15.3 ${y(FILL_H)} L13.1 ${y(FILL_H)} ` +
      `L13.1 ${y(7.5)} L8.7 ${y(7.5)} L8.7 ${y(5.7)} Z ` +
      `M13 ${y(3)} L13 ${y(5.6)} L11 ${y(5.6)} Z`,
  );
};

const sixSolid = (top: number): string => {
  const y = (v: number) => num(top + v);
  const bowl =
    `M8.5 ${y(6.6)} a3.4 2.5 0 1 0 6.8 0 a3.4 2.5 0 1 0 -6.8 0 ` +
    `M10.4 ${y(6.7)} a1.5 1.15 0 1 0 3 0 a1.5 1.15 0 1 0 -3 0`;
  const tail =
    `M8.7 ${y(5.3)} C8.9 ${y(3.3)} 10.6 ${y(1.4)} 13 ${y(0.3)} ` +
    `L14.2 ${y(1.7)} C12.3 ${y(2.8)} 11.2 ${y(4.2)} 10.2 ${y(5.2)} Z`;
  return solidWithCounter(bowl) + solid(tail);
};

const eightSolid = (top: number): string => {
  const y = (v: number) => num(top + v);
  const body =
    `M12 ${y(0)} C13.9 ${y(0)} 15.3 ${y(1.1)} 15.3 ${y(2.6)} ` +
    `C15.3 ${y(3.6)} 14.9 ${y(4.3)} 14.1 ${y(4.7)} ` +
    `C15.2 ${y(5.2)} 15.7 ${y(6)} 15.7 ${y(6.9)} ` +
    `C15.7 ${y(8.4)} 14 ${y(FILL_H)} 12 ${y(FILL_H)} ` +
    `C10 ${y(FILL_H)} 8.3 ${y(8.4)} 8.3 ${y(6.9)} ` +
    `C8.3 ${y(6)} 8.8 ${y(5.2)} 9.9 ${y(4.7)} ` +
    `C9.1 ${y(4.3)} 8.7 ${y(3.6)} 8.7 ${y(2.6)} ` +
    `C8.7 ${y(1.1)} 10.1 ${y(0)} 12 ${y(0)} Z`;
  const upper = `M10.85 ${y(2.5)} a1.15 1.1 0 1 0 2.3 0 a1.15 1.1 0 1 0 -2.3 0`;
  const lower = `M10.55 ${y(6.9)} a1.45 1.25 0 1 0 2.9 0 a1.45 1.25 0 1 0 -2.9 0`;
  return solidWithCounter(`${body} ${upper} ${lower}`);
};

// Common time: a closed Roman C. Cut time adds a vertical stroke through it.
const commonArc = "M16.5 8.4 A5.7 6.4 0 1 0 16.5 15.6";

const commonBand = "M16.9 7.7 A6.2 7 0 1 0 16.9 16.3 L14.4 14.2 A3 3.6 0 1 1 14.4 9.8 Z";

export const common = createIcon({
  name: "time-common",
  category: "time-signature",
  variant: "outline",
  svgContent: stroked(commonArc, 2),
});

export const commonFilled = createIcon({
  name: "time-common-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: solid(commonBand),
});

export const cut = createIcon({
  name: "time-cut",
  category: "time-signature",
  variant: "outline",
  svgContent:
    stroked(commonArc, 2) +
    `<line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
});

export const cutFilled = createIcon({
  name: "time-cut-filled",
  category: "time-signature",
  variant: "filled",
  svgContent:
    solid(commonBand) +
    `<rect x="11.1" y="3.2" width="1.8" height="17.6" rx="0.6" fill="currentColor" stroke="none"/>`,
});

export const fourFour = createIcon({
  name: "time-four-four",
  category: "time-signature",
  variant: "outline",
  svgContent: stroked(dig(NUM_TOP, fourSkeleton)) + stroked(dig(DEN_TOP, fourSkeleton)),
});

export const fourFourFilled = createIcon({
  name: "time-four-four-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: fourSolid(NUM_FILL_TOP) + fourSolid(DEN_FILL_TOP),
});

export const threeFour = createIcon({
  name: "time-three-four",
  category: "time-signature",
  variant: "outline",
  svgContent: stroked(dig(NUM_TOP, threeSkeleton)) + stroked(dig(DEN_TOP, fourSkeleton)),
});

export const threeFourFilled = createIcon({
  name: "time-three-four-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: threeSolid(NUM_FILL_TOP) + fourSolid(DEN_FILL_TOP),
});

export const sixEight = createIcon({
  name: "time-six-eight",
  category: "time-signature",
  variant: "outline",
  svgContent: stroked(dig(NUM_TOP, sixSkeleton)) + eightOutline(DEN_TOP),
});

export const sixEightFilled = createIcon({
  name: "time-six-eight-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: sixSolid(NUM_FILL_TOP) + eightSolid(DEN_FILL_TOP),
});

export const twoFour = createIcon({
  name: "time-two-four",
  category: "time-signature",
  variant: "outline",
  svgContent: stroked(dig(NUM_TOP, twoSkeleton)) + stroked(dig(DEN_TOP, fourSkeleton)),
});

export const twoFourFilled = createIcon({
  name: "time-two-four-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: twoSolid(NUM_FILL_TOP) + fourSolid(DEN_FILL_TOP),
});

export const twoTwo = createIcon({
  name: "time-two-two",
  category: "time-signature",
  variant: "outline",
  svgContent: stroked(dig(NUM_TOP, twoSkeleton)) + stroked(dig(DEN_TOP, twoSkeleton)),
});

export const twoTwoFilled = createIcon({
  name: "time-two-two-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: twoSolid(NUM_FILL_TOP) + twoSolid(DEN_FILL_TOP),
});

// Five, seven and nine share the grid. The nine is a bowl with a descending
// tail; five and seven stay open and use the engraved weight when solid.
const fiveSkeleton = (y: (f: number) => string): string =>
  `M14.8 ${y(0)} L9.4 ${y(0)} L9.4 ${y(0.38)} ` +
  `C10.8 ${y(0.3)} 13.2 ${y(0.36)} 14.4 ${y(0.52)} ` +
  `C15.5 ${y(0.68)} 14.8 ${y(1)} 12 ${y(1)} ` +
  `C10.6 ${y(1)} 9.5 ${y(0.93)} 9.3 ${y(0.84)}`;

const sevenSkeleton = (y: (f: number) => string): string =>
  `M9.3 ${y(0)} L15 ${y(0)} L11.7 ${y(1)}`;

const nineOutline = (top: number): string =>
  `<ellipse cx="11.9" cy="${num(top + 2.35)}" rx="2.35" ry="2" fill="none" stroke="currentColor" stroke-width="2"/>` +
  stroked(
    `M14.25 ${num(top + 2.35)} C14.25 ${num(top + 5.4)} 13.9 ${num(top + 7)} 11.4 ${num(top + 7)}`,
  );

// Two-digit numerators narrow both digits so the pair still sits in the column.
const oneNarrow = (y: (f: number) => string): string => `M8.2 ${y(0.24)} L9.4 ${y(0)} L9.4 ${y(1)}`;

const twoNarrow = (y: (f: number) => string): string =>
  `M10.9 ${y(0.32)} C10.9 ${y(0.12)} 11.9 ${y(0)} 13.2 ${y(0)} ` +
  `C14.5 ${y(0)} 15.6 ${y(0.12)} 15.6 ${y(0.33)} ` +
  `C15.6 ${y(0.47)} 15 ${y(0.57)} 13.7 ${y(0.7)} L10.9 ${y(1)} L15.6 ${y(1)}`;

const fiveSolid = (top: number): string => {
  const y = (v: number) => num(top + v);
  return stroked(
    `M14.1 ${y(1.3)} L9.9 ${y(1.3)} L9.9 ${y(2.6)} ` +
      `C11.3 ${y(2.4)} 13.4 ${y(3)} 14.4 ${y(4.4)} ` +
      `C15.5 ${y(5.9)} 14.7 ${y(7.9)} 11.9 ${y(7.9)} ` +
      `C10.7 ${y(7.9)} 9.9 ${y(7.4)} 9.7 ${y(6.6)}`,
    2.4,
  );
};

const sevenSolid = (top: number): string => {
  const y = (v: number) => num(top + v);
  return stroked(`M9.8 ${y(1.3)} L14.5 ${y(1.3)} L11.9 ${y(7.9)}`, 2.4);
};

const nineSolid = (top: number): string => {
  const y = (v: number) => num(top + v);
  return (
    ringEllipse(11.9, num(top + 3.35), 2.5, 2.2, 1.35) +
    stroked(`M13.95 ${y(3.4)} C13.95 ${y(6.2)} 13.4 ${y(7.9)} 11.2 ${y(7.9)}`, 2.4)
  );
};

const oneSolid = (top: number): string => {
  const y = (v: number) => num(top + v);
  return stroked(`M8.5 ${y(2.4)} L9.4 ${y(1.3)} L9.4 ${y(7.9)}`, 2.4);
};

const twoNarrowSolid = (top: number): string => {
  const y = (v: number) => num(top + v);
  return stroked(
    `M10.9 ${y(3.3)} C10.9 ${y(2)} 11.8 ${y(1.2)} 13 ${y(1.2)} ` +
      `C14.3 ${y(1.2)} 15.3 ${y(2)} 15.3 ${y(3.4)} ` +
      `C15.3 ${y(4.4)} 14.7 ${y(5)} 13.6 ${y(5.9)} L10.9 ${y(7.9)} L15.3 ${y(7.9)}`,
    2.4,
  );
};

export const fiveFour = createIcon({
  name: "time-five-four",
  category: "time-signature",
  variant: "outline",
  svgContent: stroked(dig(NUM_TOP, fiveSkeleton)) + stroked(dig(DEN_TOP, fourSkeleton)),
});

export const fiveFourFilled = createIcon({
  name: "time-five-four-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: fiveSolid(NUM_FILL_TOP) + fourSolid(DEN_FILL_TOP),
});

export const threeEight = createIcon({
  name: "time-three-eight",
  category: "time-signature",
  variant: "outline",
  svgContent: stroked(dig(NUM_TOP, threeSkeleton)) + eightOutline(DEN_TOP),
});

export const threeEightFilled = createIcon({
  name: "time-three-eight-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: threeSolid(NUM_FILL_TOP) + eightSolid(DEN_FILL_TOP),
});

export const sevenEight = createIcon({
  name: "time-seven-eight",
  category: "time-signature",
  variant: "outline",
  svgContent: stroked(dig(NUM_TOP, sevenSkeleton)) + eightOutline(DEN_TOP),
});

export const sevenEightFilled = createIcon({
  name: "time-seven-eight-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: sevenSolid(NUM_FILL_TOP) + eightSolid(DEN_FILL_TOP),
});

export const nineEight = createIcon({
  name: "time-nine-eight",
  category: "time-signature",
  variant: "outline",
  svgContent: nineOutline(NUM_TOP) + eightOutline(DEN_TOP),
});

export const nineEightFilled = createIcon({
  name: "time-nine-eight-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: nineSolid(NUM_FILL_TOP) + eightSolid(DEN_FILL_TOP),
});

export const twelveEight = createIcon({
  name: "time-twelve-eight",
  category: "time-signature",
  variant: "outline",
  svgContent:
    stroked(dig(NUM_TOP, oneNarrow)) + stroked(dig(NUM_TOP, twoNarrow)) + eightOutline(DEN_TOP),
});

export const twelveEightFilled = createIcon({
  name: "time-twelve-eight-filled",
  category: "time-signature",
  variant: "filled",
  svgContent: oneSolid(NUM_FILL_TOP) + twoNarrowSolid(NUM_FILL_TOP) + eightSolid(DEN_FILL_TOP),
});
