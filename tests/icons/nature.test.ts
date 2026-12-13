import { describe, expect, test } from "vite-plus/test";
import {
  leaf,
  trees,
  plant,
  flower,
  mountain,
  flame,
  droplet,
  bug,
  butterfly,
  fish,
  paw,
  feather,
  seedling,
  sunrise,
  sunset,
  rainbow,
  volcano,
  cactus,
  mushroom,
  planet,
  sunHigh,
  tornado,
  beach,
  leafFilled,
  treesFilled,
  plantFilled,
  flowerFilled,
  mountainFilled,
  flameFilled,
  dropletFilled,
  bugFilled,
  butterflyFilled,
  fishFilled,
  pawFilled,
  featherFilled,
  seedlingFilled,
  sunriseFilled,
  sunsetFilled,
  rainbowFilled,
  volcanoFilled,
  cactusFilled,
  mushroomFilled,
  planetFilled,
  sunHighFilled,
  tornadoFilled,
  beachFilled,
} from "../../src/icons/nature/index.ts";

const outlineIcons = [
  { icon: leaf, name: "nature-leaf" },
  { icon: trees, name: "nature-trees" },
  { icon: plant, name: "nature-plant" },
  { icon: flower, name: "nature-flower" },
  { icon: mountain, name: "nature-mountain" },
  { icon: flame, name: "nature-flame" },
  { icon: droplet, name: "nature-droplet" },
  { icon: bug, name: "nature-bug" },
  { icon: butterfly, name: "nature-butterfly" },
  { icon: fish, name: "nature-fish" },
  { icon: paw, name: "nature-paw" },
  { icon: feather, name: "nature-feather" },
  { icon: seedling, name: "nature-seedling" },
  { icon: sunrise, name: "nature-sunrise" },
  { icon: sunset, name: "nature-sunset" },
  { icon: rainbow, name: "nature-rainbow" },
  { icon: volcano, name: "nature-volcano" },
  { icon: cactus, name: "nature-cactus" },
  { icon: mushroom, name: "nature-mushroom" },
  { icon: planet, name: "nature-planet" },
  { icon: sunHigh, name: "nature-sun-high" },
  { icon: tornado, name: "nature-tornado" },
  { icon: beach, name: "nature-beach" },
];

const filledIcons = [
  { icon: leafFilled, name: "nature-leaf-filled" },
  { icon: treesFilled, name: "nature-trees-filled" },
  { icon: plantFilled, name: "nature-plant-filled" },
  { icon: flowerFilled, name: "nature-flower-filled" },
  { icon: mountainFilled, name: "nature-mountain-filled" },
  { icon: flameFilled, name: "nature-flame-filled" },
  { icon: dropletFilled, name: "nature-droplet-filled" },
  { icon: bugFilled, name: "nature-bug-filled" },
  { icon: butterflyFilled, name: "nature-butterfly-filled" },
  { icon: fishFilled, name: "nature-fish-filled" },
  { icon: pawFilled, name: "nature-paw-filled" },
  { icon: featherFilled, name: "nature-feather-filled" },
  { icon: seedlingFilled, name: "nature-seedling-filled" },
  { icon: sunriseFilled, name: "nature-sunrise-filled" },
  { icon: sunsetFilled, name: "nature-sunset-filled" },
  { icon: rainbowFilled, name: "nature-rainbow-filled" },
  { icon: volcanoFilled, name: "nature-volcano-filled" },
  { icon: cactusFilled, name: "nature-cactus-filled" },
  { icon: mushroomFilled, name: "nature-mushroom-filled" },
  { icon: planetFilled, name: "nature-planet-filled" },
  { icon: sunHighFilled, name: "nature-sun-high-filled" },
  { icon: tornadoFilled, name: "nature-tornado-filled" },
  { icon: beachFilled, name: "nature-beach-filled" },
];

describe("nature icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("nature");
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

describe("nature icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("nature");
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
