import { describe, expect, test } from "vite-plus/test";
import {
  a,
  b,
  c,
  d,
  e,
  f,
  g,
  h,
  i,
  j,
  k,
  l,
  m,
  n,
  o,
  p,
  q,
  r,
  s,
  t,
  u,
  v,
  w,
  x,
  y,
  z,
  aFilled,
  bFilled,
  cFilled,
  dFilled,
  eFilled,
  fFilled,
  gFilled,
  hFilled,
  iFilled,
  jFilled,
  kFilled,
  lFilled,
  mFilled,
  nFilled,
  oFilled,
  pFilled,
  qFilled,
  rFilled,
  sFilled,
  tFilled,
  uFilled,
  vFilled,
  wFilled,
  xFilled,
  yFilled,
  zFilled,
} from "../../src/icons/letters/index.ts";

const outlineIcons = [
  { icon: a, name: "letter-a" },
  { icon: b, name: "letter-b" },
  { icon: c, name: "letter-c" },
  { icon: d, name: "letter-d" },
  { icon: e, name: "letter-e" },
  { icon: f, name: "letter-f" },
  { icon: g, name: "letter-g" },
  { icon: h, name: "letter-h" },
  { icon: i, name: "letter-i" },
  { icon: j, name: "letter-j" },
  { icon: k, name: "letter-k" },
  { icon: l, name: "letter-l" },
  { icon: m, name: "letter-m" },
  { icon: n, name: "letter-n" },
  { icon: o, name: "letter-o" },
  { icon: p, name: "letter-p" },
  { icon: q, name: "letter-q" },
  { icon: r, name: "letter-r" },
  { icon: s, name: "letter-s" },
  { icon: t, name: "letter-t" },
  { icon: u, name: "letter-u" },
  { icon: v, name: "letter-v" },
  { icon: w, name: "letter-w" },
  { icon: x, name: "letter-x" },
  { icon: y, name: "letter-y" },
  { icon: z, name: "letter-z" },
];

const filledIcons = [
  { icon: aFilled, name: "letter-a-filled" },
  { icon: bFilled, name: "letter-b-filled" },
  { icon: cFilled, name: "letter-c-filled" },
  { icon: dFilled, name: "letter-d-filled" },
  { icon: eFilled, name: "letter-e-filled" },
  { icon: fFilled, name: "letter-f-filled" },
  { icon: gFilled, name: "letter-g-filled" },
  { icon: hFilled, name: "letter-h-filled" },
  { icon: iFilled, name: "letter-i-filled" },
  { icon: jFilled, name: "letter-j-filled" },
  { icon: kFilled, name: "letter-k-filled" },
  { icon: lFilled, name: "letter-l-filled" },
  { icon: mFilled, name: "letter-m-filled" },
  { icon: nFilled, name: "letter-n-filled" },
  { icon: oFilled, name: "letter-o-filled" },
  { icon: pFilled, name: "letter-p-filled" },
  { icon: qFilled, name: "letter-q-filled" },
  { icon: rFilled, name: "letter-r-filled" },
  { icon: sFilled, name: "letter-s-filled" },
  { icon: tFilled, name: "letter-t-filled" },
  { icon: uFilled, name: "letter-u-filled" },
  { icon: vFilled, name: "letter-v-filled" },
  { icon: wFilled, name: "letter-w-filled" },
  { icon: xFilled, name: "letter-x-filled" },
  { icon: yFilled, name: "letter-y-filled" },
  { icon: zFilled, name: "letter-z-filled" },
];

describe("letter icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("letter");
    expect(icon.variant).toBe("outline");
    expect(icon.viewBox).toBe("0 0 24 24");
  });

  test.each(outlineIcons)("$name returns valid SVG", ({ icon }) => {
    const svg = icon();
    expect(svg).toMatch(/^<svg /);
    expect(svg).toMatch(/<\/svg>$/);
    expect(svg).toContain('stroke="currentColor"');
    expect(svg).toContain('fill="none"');
  });
});

describe("letter icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("letter");
    expect(icon.variant).toBe("filled");
    expect(icon.viewBox).toBe("0 0 24 24");
  });

  test.each(filledIcons)("$name returns valid SVG", ({ icon }) => {
    const svg = icon();
    expect(svg).toMatch(/^<svg /);
    expect(svg).toMatch(/<\/svg>$/);
    expect(svg).toContain('fill="currentColor"');
    expect(svg).toContain('stroke="none"');
  });
});
