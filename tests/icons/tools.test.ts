import { describe, expect, test } from "vite-plus/test";
import {
  tool,
  tools,
  hammer,
  hammerDrill,
  axe,
  shovel,
  shovelPitchforks,
  trowel,
  ladder,
  magnet,
  ruler,
  ruler2,
  ruler3,
  scissors,
  paint,
  brush,
  bolt,
  nut,
  grillFork,
  grillSpatula,
  toolFilled,
  toolsFilled,
  hammerFilled,
  hammerDrillFilled,
  axeFilled,
  shovelFilled,
  shovelPitchforksFilled,
  trowelFilled,
  ladderFilled,
  magnetFilled,
  rulerFilled,
  ruler2Filled,
  ruler3Filled,
  scissorsFilled,
  paintFilled,
  brushFilled,
  boltFilled,
  nutFilled,
  grillForkFilled,
  grillSpatulaFilled,
} from "../../src/icons/tools/index.ts";

const outlineIcons = [
  { icon: tool, name: "tools-tool" },
  { icon: tools, name: "tools-tools" },
  { icon: hammer, name: "tools-hammer" },
  { icon: hammerDrill, name: "tools-hammer-drill" },
  { icon: axe, name: "tools-axe" },
  { icon: shovel, name: "tools-shovel" },
  { icon: shovelPitchforks, name: "tools-shovel-pitchforks" },
  { icon: trowel, name: "tools-trowel" },
  { icon: ladder, name: "tools-ladder" },
  { icon: magnet, name: "tools-magnet" },
  { icon: ruler, name: "tools-ruler" },
  { icon: ruler2, name: "tools-ruler2" },
  { icon: ruler3, name: "tools-ruler3" },
  { icon: scissors, name: "tools-scissors" },
  { icon: paint, name: "tools-paint" },
  { icon: brush, name: "tools-brush" },
  { icon: bolt, name: "tools-bolt" },
  { icon: nut, name: "tools-nut" },
  { icon: grillFork, name: "tools-grill-fork" },
  { icon: grillSpatula, name: "tools-grill-spatula" },
];

const filledIcons = [
  { icon: toolFilled, name: "tools-tool-filled" },
  { icon: toolsFilled, name: "tools-tools-filled" },
  { icon: hammerFilled, name: "tools-hammer-filled" },
  { icon: hammerDrillFilled, name: "tools-hammer-drill-filled" },
  { icon: axeFilled, name: "tools-axe-filled" },
  { icon: shovelFilled, name: "tools-shovel-filled" },
  { icon: shovelPitchforksFilled, name: "tools-shovel-pitchforks-filled" },
  { icon: trowelFilled, name: "tools-trowel-filled" },
  { icon: ladderFilled, name: "tools-ladder-filled" },
  { icon: magnetFilled, name: "tools-magnet-filled" },
  { icon: rulerFilled, name: "tools-ruler-filled" },
  { icon: ruler2Filled, name: "tools-ruler2-filled" },
  { icon: ruler3Filled, name: "tools-ruler3-filled" },
  { icon: scissorsFilled, name: "tools-scissors-filled" },
  { icon: paintFilled, name: "tools-paint-filled" },
  { icon: brushFilled, name: "tools-brush-filled" },
  { icon: boltFilled, name: "tools-bolt-filled" },
  { icon: nutFilled, name: "tools-nut-filled" },
  { icon: grillForkFilled, name: "tools-grill-fork-filled" },
  { icon: grillSpatulaFilled, name: "tools-grill-spatula-filled" },
];

describe("tools icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("tools");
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

describe("tools icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("tools");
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
