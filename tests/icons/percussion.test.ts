import { describe, expect, test } from "vite-plus/test";
import {
  kick,
  kickFilled,
  snare,
  snareFilled,
  hiHatClosed,
  hiHatClosedFilled,
  hiHatOpen,
  hiHatOpenFilled,
  ride,
  rideFilled,
  crash,
  crashFilled,
  tomHigh,
  tomHighFilled,
  tomMid,
  tomMidFilled,
  tomFloor,
  tomFloorFilled,
  cowbell,
  cowbellFilled,
  woodblock,
  woodblockFilled,
  claves,
  clavesFilled,
  gong,
  gongFilled,
} from "../../src/icons/percussion/index.ts";

const outlineIcons = [
  { icon: kick, name: "percussion-kick" },
  { icon: snare, name: "percussion-snare" },
  { icon: hiHatClosed, name: "percussion-hi-hat-closed" },
  { icon: hiHatOpen, name: "percussion-hi-hat-open" },
  { icon: ride, name: "percussion-ride" },
  { icon: crash, name: "percussion-crash" },
  { icon: tomHigh, name: "percussion-tom-high" },
  { icon: tomMid, name: "percussion-tom-mid" },
  { icon: tomFloor, name: "percussion-tom-floor" },
  { icon: cowbell, name: "percussion-cowbell" },
  { icon: woodblock, name: "percussion-woodblock" },
  { icon: claves, name: "percussion-claves" },
  { icon: gong, name: "percussion-gong" },
];

const filledIcons = [
  { icon: kickFilled, name: "percussion-kick-filled" },
  { icon: snareFilled, name: "percussion-snare-filled" },
  { icon: hiHatClosedFilled, name: "percussion-hi-hat-closed-filled" },
  { icon: hiHatOpenFilled, name: "percussion-hi-hat-open-filled" },
  { icon: rideFilled, name: "percussion-ride-filled" },
  { icon: crashFilled, name: "percussion-crash-filled" },
  { icon: tomHighFilled, name: "percussion-tom-high-filled" },
  { icon: tomMidFilled, name: "percussion-tom-mid-filled" },
  { icon: tomFloorFilled, name: "percussion-tom-floor-filled" },
  { icon: cowbellFilled, name: "percussion-cowbell-filled" },
  { icon: woodblockFilled, name: "percussion-woodblock-filled" },
  { icon: clavesFilled, name: "percussion-claves-filled" },
  { icon: gongFilled, name: "percussion-gong-filled" },
];

describe("percussion icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("percussion");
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

describe("percussion icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("percussion");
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
