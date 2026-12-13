import { createIcon } from "../../core/create-icon.ts";

// Dynamics are drawn as italic monoline letterforms on a shared baseline.
// Local coordinates put the baseline at y=0, the x-height at y=-8.8, the
// ascender at y=-12.9 and the p descender at y=+2.8.

const BASELINE = 17.6;
const LEAN = 1.3;
const X_HEIGHT = -8.8;

const fmt = (value: number): string => String(Math.round(value * 100) / 100);

const ink = (d: string, weight: number, x = 0): string =>
  `<path d="${d}" transform="translate(${x} ${BASELINE})" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`;

// p: a stem that descends below the baseline, plus a bowl on the right.
const pPath = (bowl: number): string =>
  `M1.45 ${fmt(X_HEIGHT + 0.2)} L0.15 2.8 ` +
  `M1.3 -7.3 C4.3 -8.5 ${fmt(bowl)} -6.9 ${fmt(bowl)} -3.8 ` +
  `C${fmt(bowl)} -0.8 3.9 -0.1 0.5 -0.2`;

// f: an italic stem, a top hook and a crossbar.
const fPath = (width: number): string =>
  `M2.35 -12.9 L0.55 0.4 ` +
  `M2.35 -12.9 C${fmt(width - 1.3)} -13.3 ${fmt(width + 0.05)} -12.1 ${fmt(width - 0.5)} -10.6 ` +
  `M0.45 -6.4 L${fmt(width - 1)} -6.4`;

// m: three leaning legs joined by two shallow arches.
const mPath = (spacing: number): string => {
  const top = (x: number) => x + LEAN;
  const arch = (x: number) =>
    `C${fmt(x + 1.05)} -9.5 ${fmt(x + spacing - 1.05)} -9.5 ${fmt(x + spacing)} ${fmt(X_HEIGHT)}`;
  return (
    `M${fmt(top(0))} ${fmt(X_HEIGHT)} L0 0 ` +
    `M${fmt(top(0))} ${fmt(X_HEIGHT)} ${arch(top(0))} ` +
    `L${fmt(spacing)} 0 ` +
    `M${fmt(top(spacing))} ${fmt(X_HEIGHT)} ${arch(top(spacing))} ` +
    `L${fmt(spacing * 2)} 0`
  );
};

// s: two stacked bowls with an open axis. sfz uses a smaller s and z so the
// three letters keep clear space at 24px.
const sPath =
  "M3.2 -6.2 C2.8 -7.2 1.4 -7.3 1 -6.4 C0.6 -5.5 1.4 -4.8 2.3 -4.3 " +
  "C3.1 -3.8 3.8 -2.8 3.3 -1.7 C2.8 -0.6 1.2 -0.5 0.6 -1.4";

// z: flat top stroke, diagonal and flat base stroke.
const zPath = "M0.5 -6.8 L3.6 -6.8 L0.9 -0.9 L4 -0.9";

const p = (x: number, weight: number, bowl = 6.1) => ink(pPath(bowl), weight, x);
const f = (x: number, weight: number, width = 5.9) => ink(fPath(width), weight, x);
const m = (x: number, weight: number, spacing = 3.6) => ink(mPath(spacing), weight, x);
const s = (x: number, weight: number) => ink(sPath, weight, x);
const z = (x: number, weight: number) => ink(zPath, weight, x);

// Crescendo and decrescendo are tapered hairpins, not chevrons: each arm is a
// wedge, thick at the open end and closing to a point at the apex.
function hairpin(apexX: number, openX: number, half: number, thick: number): string {
  const y = 12;
  const yTop = 12 - half;
  const yBottom = 12 + half;
  const dy = y - yTop;
  const dx = apexX - openX;
  const len = Math.hypot(dx, dy);
  const px = (thick / 2) * (-dy / len);
  const py = (thick / 2) * (dx / len);
  const arm = (x1: number, y1: number, x2: number, y2: number) =>
    `<polygon points="${fmt(x1)},${fmt(y1)} ${fmt(x2)},${fmt(y2)} ${fmt(apexX)},${fmt(y)}" fill="currentColor" stroke="none"/>`;
  return (
    arm(openX + px, yTop + py, openX - px, yTop - py) +
    arm(openX + px, yBottom - py, openX - px, yBottom + py)
  );
}

const crescendoHairpin = (t: number) => hairpin(19.8, 4.5, 5.6, t);
const decrescendoHairpin = (t: number) => hairpin(4.2, 19.5, 5.6, t);

export const piano = createIcon({
  name: "dynamic-piano",
  category: "dynamic",
  variant: "outline",
  svgContent: p(8.75, 2),
});

export const pianoFilled = createIcon({
  name: "dynamic-piano-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: p(8.9, 2.6, 6.2),
});

export const forte = createIcon({
  name: "dynamic-forte",
  category: "dynamic",
  variant: "outline",
  svgContent: f(9, 2),
});

export const forteFilled = createIcon({
  name: "dynamic-forte-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: f(9, 2.6),
});

export const mezzoForte = createIcon({
  name: "dynamic-mezzo-forte",
  category: "dynamic",
  variant: "outline",
  svgContent: m(3.9, 2, 3.4) + f(14.6, 2),
});

export const mezzoForteFilled = createIcon({
  name: "dynamic-mezzo-forte-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: m(3.4, 2.6, 3.6) + f(15.35, 2.6, 5.6),
});

export const mezzoPiano = createIcon({
  name: "dynamic-mezzo-piano",
  category: "dynamic",
  variant: "outline",
  svgContent: m(3.6, 2, 3.4) + p(14.55, 2, 5.9),
});

export const mezzoPianoFilled = createIcon({
  name: "dynamic-mezzo-piano-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: m(3.4, 2.6, 3.6) + p(15.2, 2.6, 5.2),
});

export const fortissimo = createIcon({
  name: "dynamic-fortissimo",
  category: "dynamic",
  variant: "outline",
  svgContent: f(4.83, 2) + f(13.2, 2),
});

export const fortissimoFilled = createIcon({
  name: "dynamic-fortissimo-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: f(4.53, 2.6) + f(13.5, 2.6),
});

export const pianissimo = createIcon({
  name: "dynamic-pianissimo",
  category: "dynamic",
  variant: "outline",
  svgContent: p(4.35, 2) + p(13.75, 2),
});

export const pianissimoFilled = createIcon({
  name: "dynamic-pianissimo-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: p(4, 2.6, 6.2) + p(13.7, 2.6, 6.2),
});

export const crescendo = createIcon({
  name: "dynamic-crescendo",
  category: "dynamic",
  variant: "outline",
  svgContent: crescendoHairpin(1.9),
});

export const crescendoFilled = createIcon({
  name: "dynamic-crescendo-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: crescendoHairpin(3.2),
});

export const decrescendo = createIcon({
  name: "dynamic-decrescendo",
  category: "dynamic",
  variant: "outline",
  svgContent: decrescendoHairpin(1.9),
});

export const decrescendoFilled = createIcon({
  name: "dynamic-decrescendo-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: decrescendoHairpin(3.2),
});

export const sforzando = createIcon({
  name: "dynamic-sforzando",
  category: "dynamic",
  variant: "outline",
  svgContent: s(3.1, 2) + f(9.3, 2, 5) + z(16.5, 2),
});

export const sforzandoFilled = createIcon({
  name: "dynamic-sforzando-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: s(3.1, 2.6) + f(9.3, 2.6, 5) + z(16.5, 2.6),
});

export const fortePiano = createIcon({
  name: "dynamic-fp",
  category: "dynamic",
  variant: "outline",
  svgContent: f(5.5, 2) + p(12.2, 2),
});

export const fortePianoFilled = createIcon({
  name: "dynamic-fp-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: f(5.35, 2.6) + p(12.2, 2.6, 6.2),
});

export const sforzandoPiano = createIcon({
  name: "dynamic-sfp",
  category: "dynamic",
  variant: "outline",
  svgContent: s(2.9, 2) + f(8.7, 2, 4.7) + p(14.8, 2, 5.8),
});

export const sforzandoPianoFilled = createIcon({
  name: "dynamic-sfp-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: s(2.9, 2.6) + f(8.7, 2.6, 4.7) + p(14.8, 2.6, 5.8),
});

export const forzando = createIcon({
  name: "dynamic-fz",
  category: "dynamic",
  variant: "outline",
  svgContent: f(6.2, 2) + z(13.4, 2),
});

export const forzandoFilled = createIcon({
  name: "dynamic-fz-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: f(6, 2.6) + z(13.5, 2.6),
});

export const pianoForte = createIcon({
  name: "dynamic-pf",
  category: "dynamic",
  variant: "outline",
  svgContent: p(5.4, 2) + f(12.6, 2),
});

export const pianoForteFilled = createIcon({
  name: "dynamic-pf-filled",
  category: "dynamic",
  variant: "filled",
  svgContent: p(5.3, 2.6, 6.2) + f(12.6, 2.6),
});
