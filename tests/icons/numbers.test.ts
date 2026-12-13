import { describe, expect, test } from "vite-plus/test";
import {
  zero,
  one,
  two,
  three,
  four,
  five,
  six,
  seven,
  eight,
  nine,
  sequence,
  zeroFilled,
  oneFilled,
  twoFilled,
  threeFilled,
  fourFilled,
  fiveFilled,
  sixFilled,
  sevenFilled,
  eightFilled,
  nineFilled,
  sequenceFilled,
} from "../../src/icons/numbers/index.ts";

const outlineIcons = [
  { icon: zero, name: "number-zero" },
  { icon: one, name: "number-one" },
  { icon: two, name: "number-two" },
  { icon: three, name: "number-three" },
  { icon: four, name: "number-four" },
  { icon: five, name: "number-five" },
  { icon: six, name: "number-six" },
  { icon: seven, name: "number-seven" },
  { icon: eight, name: "number-eight" },
  { icon: nine, name: "number-nine" },
  { icon: sequence, name: "number-sequence" },
];

const filledIcons = [
  { icon: zeroFilled, name: "number-zero-filled" },
  { icon: oneFilled, name: "number-one-filled" },
  { icon: twoFilled, name: "number-two-filled" },
  { icon: threeFilled, name: "number-three-filled" },
  { icon: fourFilled, name: "number-four-filled" },
  { icon: fiveFilled, name: "number-five-filled" },
  { icon: sixFilled, name: "number-six-filled" },
  { icon: sevenFilled, name: "number-seven-filled" },
  { icon: eightFilled, name: "number-eight-filled" },
  { icon: nineFilled, name: "number-nine-filled" },
  { icon: sequenceFilled, name: "number-sequence-filled" },
];

describe("number icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("number");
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

describe("number icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("number");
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
