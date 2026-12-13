import { createIcon } from "../../core/create-icon.ts";
import { dot } from "../../core/notation.ts";

// Staccato: one small solid dot, centred.
export const staccato = createIcon({
  name: "articulation-staccato",
  category: "articulation",
  variant: "outline",
  svgContent: dot(12, 12, 1.9),
});

export const staccatoFilled = createIcon({
  name: "articulation-staccato-filled",
  category: "articulation",
  variant: "filled",
  svgContent: dot(12, 12, 2.7),
});

// Accent: a horizontal wedge, heavy at the left and tapering to a point.
export const accent = createIcon({
  name: "articulation-accent",
  category: "articulation",
  variant: "outline",
  svgContent: '<path d="M4.9 8.7 L20.1 12 L4.9 15.3 Z" fill="currentColor" stroke="none"/>',
});

export const accentFilled = createIcon({
  name: "articulation-accent-filled",
  category: "articulation",
  variant: "filled",
  svgContent: '<path d="M4.1 7.8 L20.9 12 L4.1 16.2 Z" fill="currentColor" stroke="none"/>',
});

// Tenuto: one short horizontal bar.
export const tenuto = createIcon({
  name: "articulation-tenuto",
  category: "articulation",
  variant: "outline",
  svgContent:
    '<line x1="5.8" y1="12" x2="18.2" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
});

export const tenutoFilled = createIcon({
  name: "articulation-tenuto-filled",
  category: "articulation",
  variant: "filled",
  svgContent:
    '<rect x="4.9" y="10.3" width="14.2" height="3.4" rx="1.2" fill="currentColor" stroke="none"/>',
});

// Fermata: a wide arch with a centred dot inside it.
export const fermata = createIcon({
  name: "articulation-fermata",
  category: "articulation",
  variant: "outline",
  svgContent:
    '<path d="M4 16.2 C4 10.8 7.3 7.6 12 7.6 C16.7 7.6 20 10.8 20 16.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    dot(12, 13.1, 1.7),
});

export const fermataFilled = createIcon({
  name: "articulation-fermata-filled",
  category: "articulation",
  variant: "filled",
  svgContent:
    '<path d="M3.2 16.2 A8.8 8.6 0 0 1 20.8 16.2 L17.8 16.2 A5.8 5.6 0 0 0 6.2 16.2 Z" fill="currentColor" stroke="none" fill-rule="evenodd"/>' +
    dot(12, 13.9, 1.7),
});

// Marcato: an upward chevron with a sharp apex.
export const marcato = createIcon({
  name: "articulation-marcato",
  category: "articulation",
  variant: "outline",
  svgContent:
    '<path d="M4.7 16.3 L12 6.8 L19.3 16.3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="miter"/>',
});

export const marcatoFilled = createIcon({
  name: "articulation-marcato-filled",
  category: "articulation",
  variant: "filled",
  svgContent:
    '<polygon points="3.7,17.4 12,5.2 20.3,17.4 16.76,17.4 12,10.4 7.24,17.4" fill="currentColor" stroke="none"/>',
});

// Staccatissimo: a short solid wedge pointing down.
export const staccatissimo = createIcon({
  name: "articulation-staccatissimo",
  category: "articulation",
  variant: "outline",
  svgContent: '<path d="M10.6 8.8 L13.4 8.8 L12 15 Z" fill="currentColor" stroke="none"/>',
});

export const staccatissimoFilled = createIcon({
  name: "articulation-staccatissimo-filled",
  category: "articulation",
  variant: "filled",
  svgContent: '<path d="M10 8 L14 8 L12 15.8 Z" fill="currentColor" stroke="none"/>',
});

// Jazz articulations.
//
// The slides are tapered swashes that start near the notehead and sweep away
// from it. Outlines are 2px strokes. Filled variants are closed silhouettes
// built from the same centreline, so they stay solid: each band widens just
// past its start and tapers to a point, the way an engraved slide does.

type Point = readonly [number, number];
type Segment = readonly [Point, Point, Point, Point];

const fmt = (value: number): string => String(Math.round(value * 100) / 100);

function cubicPoint([a, b, c, d]: Segment, t: number): Point {
  const mt = 1 - t;
  const k0 = mt * mt * mt;
  const k1 = 3 * mt * mt * t;
  const k2 = 3 * mt * t * t;
  const k3 = t * t * t;
  return [
    a[0] * k0 + b[0] * k1 + c[0] * k2 + d[0] * k3,
    a[1] * k0 + b[1] * k1 + c[1] * k2 + d[1] * k3,
  ];
}

function cubicSlope([a, b, c, d]: Segment, t: number): Point {
  const mt = 1 - t;
  const x = 3 * mt * mt * (b[0] - a[0]) + 6 * mt * t * (c[0] - b[0]) + 3 * t * t * (d[0] - c[0]);
  const y = 3 * mt * mt * (b[1] - a[1]) + 6 * mt * t * (c[1] - b[1]) + 3 * t * t * (d[1] - c[1]);
  return [x, y];
}

/** Build a closed, tapered silhouette from a run of cubic segments. */
function curveBand(
  segments: readonly Segment[],
  startWidth: number,
  peakWidth: number,
  endWidth: number,
  peakAt = 0.3,
): string {
  const samples: Array<{ x: number; y: number; nx: number; ny: number }> = [];
  for (const segment of segments) {
    const steps = 16;
    for (let step = 0; step <= steps; step += 1) {
      if (samples.length > 0 && step === 0) continue;
      const t = step / steps;
      const point = cubicPoint(segment, t);
      const slope = cubicSlope(segment, t);
      const length = Math.hypot(slope[0], slope[1]) || 1;
      samples.push({
        x: point[0],
        y: point[1],
        nx: -slope[1] / length,
        ny: slope[0] / length,
      });
    }
  }

  const widthAt = (index: number): number => {
    const t = index / (samples.length - 1);
    if (t <= peakAt) return startWidth + (peakWidth - startWidth) * (t / peakAt);
    return peakWidth + (endWidth - peakWidth) * ((t - peakAt) / (1 - peakAt));
  };

  const left: Point[] = [];
  const right: Point[] = [];
  samples.forEach((sample, index) => {
    const half = widthAt(index) / 2;
    left.push([sample.x + sample.nx * half, sample.y + sample.ny * half]);
    right.push([sample.x - sample.nx * half, sample.y - sample.ny * half]);
  });

  const rise = left
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${fmt(x)} ${fmt(y)}`)
    .join(" ");
  const fall = right
    .slice()
    .reverse()
    .map(([x, y]) => `L${fmt(x)} ${fmt(y)}`)
    .join(" ");
  return `<path d="${rise} ${fall} Z" fill="currentColor" stroke="none"/>`;
}

function strokedCurve(segments: readonly Segment[]): string {
  const [first] = segments[0];
  const run = segments
    .map(
      ([, b, c, d]) =>
        `C${fmt(b[0])} ${fmt(b[1])} ${fmt(c[0])} ${fmt(c[1])} ${fmt(d[0])} ${fmt(d[1])}`,
    )
    .join(" ");
  return `<path d="M${fmt(first[0])} ${fmt(first[1])} ${run}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// Doit: a slide that starts level by the notehead and bends upward.
const doitSegments: readonly Segment[] = [
  [
    [6.8, 17.6],
    [10.6, 17.0],
    [13.4, 12.0],
    [17.0, 5.8],
  ],
];

// Fall: the mirror of the doit, dropping away from the notehead.
const fallSegments: readonly Segment[] = [
  [
    [6.8, 6.4],
    [10.6, 7.0],
    [13.4, 12.0],
    [17.0, 18.2],
  ],
];

// Rip: a fast, steep, nearly straight rise.
const ripSegments: readonly Segment[] = [
  [
    [7.6, 18.2],
    [10.4, 14.4],
    [12.8, 10.2],
    [16.6, 5.6],
  ],
];

// Bend: a rise that levels off and tips down at the end.
const bendSegments: readonly Segment[] = [
  [
    [7.6, 17.4],
    [8.0, 14.6],
    [8.6, 12.2],
    [9.8, 10.8],
  ],
  [
    [9.8, 10.8],
    [11.4, 9.2],
    [13.6, 8.0],
    [15.8, 8.4],
  ],
];

// Scoop: a low hook that slides up into the note.
const scoopSegments: readonly Segment[] = [
  [
    [8.0, 18.0],
    [6.0, 17.6],
    [5.8, 15.4],
    [7.2, 14.6],
  ],
  [
    [7.2, 14.6],
    [9.6, 13.4],
    [11.0, 10.0],
    [13.4, 7.8],
  ],
  [
    [13.4, 7.8],
    [14.8, 6.5],
    [16.4, 6.0],
    [17.8, 6.0],
  ],
];

// Plop: a hook above the note that slides down into it.
const plopSegments: readonly Segment[] = [
  [
    [8.0, 6.0],
    [6.0, 6.4],
    [5.8, 8.6],
    [7.2, 9.4],
  ],
  [
    [7.2, 9.4],
    [9.6, 10.6],
    [11.0, 14.0],
    [13.4, 16.2],
  ],
  [
    [13.4, 16.2],
    [14.8, 17.5],
    [16.4, 18.0],
    [17.8, 18.0],
  ],
];

// Shake: a wavy line of three alternating arches.
const shakeSegments: readonly Segment[] = [
  [
    [5.4, 12.0],
    [6.6, 8.8],
    [8.6, 8.8],
    [9.8, 12.0],
  ],
  [
    [9.8, 12.0],
    [11.0, 15.2],
    [13.0, 15.2],
    [14.2, 12.0],
  ],
  [
    [14.2, 12.0],
    [15.4, 8.8],
    [17.4, 8.8],
    [18.6, 12.0],
  ],
];

export const doit = createIcon({
  name: "articulation-doit",
  category: "articulation",
  variant: "outline",
  svgContent: strokedCurve(doitSegments),
});

export const doitFilled = createIcon({
  name: "articulation-doit-filled",
  category: "articulation",
  variant: "filled",
  svgContent: curveBand(doitSegments, 0.9, 2.9, 0.5),
});

export const fall = createIcon({
  name: "articulation-fall",
  category: "articulation",
  variant: "outline",
  svgContent: strokedCurve(fallSegments),
});

export const fallFilled = createIcon({
  name: "articulation-fall-filled",
  category: "articulation",
  variant: "filled",
  svgContent: curveBand(fallSegments, 0.9, 2.9, 0.5),
});

export const plop = createIcon({
  name: "articulation-plop",
  category: "articulation",
  variant: "outline",
  svgContent: strokedCurve(plopSegments),
});

export const plopFilled = createIcon({
  name: "articulation-plop-filled",
  category: "articulation",
  variant: "filled",
  svgContent: curveBand(plopSegments, 0.9, 2.6, 0.6, 0.28),
});

export const scoop = createIcon({
  name: "articulation-scoop",
  category: "articulation",
  variant: "outline",
  svgContent: strokedCurve(scoopSegments),
});

export const scoopFilled = createIcon({
  name: "articulation-scoop-filled",
  category: "articulation",
  variant: "filled",
  svgContent: curveBand(scoopSegments, 0.9, 2.6, 0.6, 0.28),
});

export const rip = createIcon({
  name: "articulation-rip",
  category: "articulation",
  variant: "outline",
  svgContent: strokedCurve(ripSegments),
});

export const ripFilled = createIcon({
  name: "articulation-rip-filled",
  category: "articulation",
  variant: "filled",
  svgContent: curveBand(ripSegments, 0.9, 2.9, 0.5),
});

export const bend = createIcon({
  name: "articulation-bend",
  category: "articulation",
  variant: "outline",
  svgContent: strokedCurve(bendSegments),
});

export const bendFilled = createIcon({
  name: "articulation-bend-filled",
  category: "articulation",
  variant: "filled",
  svgContent: curveBand(bendSegments, 0.9, 2.8, 0.6),
});

export const shake = createIcon({
  name: "articulation-shake",
  category: "articulation",
  variant: "outline",
  svgContent: strokedCurve(shakeSegments),
});

export const shakeFilled = createIcon({
  name: "articulation-shake-filled",
  category: "articulation",
  variant: "filled",
  svgContent: curveBand(shakeSegments, 2.8, 2.8, 2.8),
});

// Marcato-tenuto: the marcato chevron above a tenuto bar.
export const marcatoTenuto = createIcon({
  name: "articulation-marcato-tenuto",
  category: "articulation",
  variant: "outline",
  svgContent:
    '<path d="M6.6 13.4 L12 7.2 L17.4 13.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="miter"/>' +
    '<line x1="7.8" y1="17.4" x2="16.2" y2="17.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
});

export const marcatoTenutoFilled = createIcon({
  name: "articulation-marcato-tenuto-filled",
  category: "articulation",
  variant: "filled",
  svgContent:
    '<polygon points="5.6,14.4 12,6.2 18.4,14.4 15.5,14.4 12,9.7 8.5,14.4" fill="currentColor" stroke="none"/>' +
    '<rect x="6.9" y="16.1" width="10.2" height="3.2" rx="1.2" fill="currentColor" stroke="none"/>',
});

// Accent-staccato: the accent wedge above a staccato dot.
export const accentStaccato = createIcon({
  name: "articulation-accent-staccato",
  category: "articulation",
  variant: "outline",
  svgContent:
    '<path d="M5.6 6.6 L18.4 9.4 L5.6 12.2 Z" fill="currentColor" stroke="none"/>' +
    dot(12, 16.4, 1.9),
});

export const accentStaccatoFilled = createIcon({
  name: "articulation-accent-staccato-filled",
  category: "articulation",
  variant: "filled",
  svgContent:
    '<path d="M4.8 5.8 L19.2 9.4 L4.8 13 Z" fill="currentColor" stroke="none"/>' +
    dot(12, 16.8, 2.7),
});
