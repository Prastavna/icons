import { describe, expect, test } from "vite-plus/test";
import {
  staccato,
  staccatoFilled,
  accent,
  accentFilled,
  tenuto,
  tenutoFilled,
  fermata,
  fermataFilled,
  marcato,
  marcatoFilled,
  staccatissimo,
  staccatissimoFilled,
  doit,
  doitFilled,
  fall,
  fallFilled,
  plop,
  plopFilled,
  scoop,
  scoopFilled,
  rip,
  ripFilled,
  bend,
  bendFilled,
  shake,
  shakeFilled,
  marcatoTenuto,
  marcatoTenutoFilled,
  accentStaccato,
  accentStaccatoFilled,
} from "../../src/icons/articulations/index.ts";

const outlineIcons = [
  { icon: staccato, name: "articulation-staccato" },
  { icon: accent, name: "articulation-accent" },
  { icon: tenuto, name: "articulation-tenuto" },
  { icon: fermata, name: "articulation-fermata" },
  { icon: marcato, name: "articulation-marcato" },
  { icon: staccatissimo, name: "articulation-staccatissimo" },
  { icon: doit, name: "articulation-doit" },
  { icon: fall, name: "articulation-fall" },
  { icon: plop, name: "articulation-plop" },
  { icon: scoop, name: "articulation-scoop" },
  { icon: rip, name: "articulation-rip" },
  { icon: bend, name: "articulation-bend" },
  { icon: shake, name: "articulation-shake" },
  { icon: marcatoTenuto, name: "articulation-marcato-tenuto" },
  { icon: accentStaccato, name: "articulation-accent-staccato" },
];

const filledIcons = [
  { icon: staccatoFilled, name: "articulation-staccato-filled" },
  { icon: accentFilled, name: "articulation-accent-filled" },
  { icon: tenutoFilled, name: "articulation-tenuto-filled" },
  { icon: fermataFilled, name: "articulation-fermata-filled" },
  { icon: marcatoFilled, name: "articulation-marcato-filled" },
  { icon: staccatissimoFilled, name: "articulation-staccatissimo-filled" },
  { icon: doitFilled, name: "articulation-doit-filled" },
  { icon: fallFilled, name: "articulation-fall-filled" },
  { icon: plopFilled, name: "articulation-plop-filled" },
  { icon: scoopFilled, name: "articulation-scoop-filled" },
  { icon: ripFilled, name: "articulation-rip-filled" },
  { icon: bendFilled, name: "articulation-bend-filled" },
  { icon: shakeFilled, name: "articulation-shake-filled" },
  { icon: marcatoTenutoFilled, name: "articulation-marcato-tenuto-filled" },
  { icon: accentStaccatoFilled, name: "articulation-accent-staccato-filled" },
];

describe("articulation icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("articulation");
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

describe("articulation icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("articulation");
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
