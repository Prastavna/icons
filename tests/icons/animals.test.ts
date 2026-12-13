import { describe, expect, test } from "vite-plus/test";
import {
  cat,
  dog,
  dogBowl,
  horse,
  pig,
  deer,
  mouse,
  snail,
  spider,
  bug,
  butterfly,
  fish,
  fishBone,
  feather,
  paw,
  bone,
  egg,
  eggs,
  dragon,
  bat,
  catFilled,
  dogFilled,
  dogBowlFilled,
  horseFilled,
  pigFilled,
  deerFilled,
  mouseFilled,
  snailFilled,
  spiderFilled,
  bugFilled,
  butterflyFilled,
  fishFilled,
  fishBoneFilled,
  featherFilled,
  pawFilled,
  boneFilled,
  eggFilled,
  eggsFilled,
  dragonFilled,
  batFilled,
} from "../../src/icons/animals/index.ts";

const outlineIcons = [
  { icon: cat, name: "animal-cat" },
  { icon: dog, name: "animal-dog" },
  { icon: dogBowl, name: "animal-dog-bowl" },
  { icon: horse, name: "animal-horse" },
  { icon: pig, name: "animal-pig" },
  { icon: deer, name: "animal-deer" },
  { icon: mouse, name: "animal-mouse" },
  { icon: snail, name: "animal-snail" },
  { icon: spider, name: "animal-spider" },
  { icon: bug, name: "animal-bug" },
  { icon: butterfly, name: "animal-butterfly" },
  { icon: fish, name: "animal-fish" },
  { icon: fishBone, name: "animal-fish-bone" },
  { icon: feather, name: "animal-feather" },
  { icon: paw, name: "animal-paw" },
  { icon: bone, name: "animal-bone" },
  { icon: egg, name: "animal-egg" },
  { icon: eggs, name: "animal-eggs" },
  { icon: dragon, name: "animal-dragon" },
  { icon: bat, name: "animal-bat" },
];

const filledIcons = [
  { icon: catFilled, name: "animal-cat-filled" },
  { icon: dogFilled, name: "animal-dog-filled" },
  { icon: dogBowlFilled, name: "animal-dog-bowl-filled" },
  { icon: horseFilled, name: "animal-horse-filled" },
  { icon: pigFilled, name: "animal-pig-filled" },
  { icon: deerFilled, name: "animal-deer-filled" },
  { icon: mouseFilled, name: "animal-mouse-filled" },
  { icon: snailFilled, name: "animal-snail-filled" },
  { icon: spiderFilled, name: "animal-spider-filled" },
  { icon: bugFilled, name: "animal-bug-filled" },
  { icon: butterflyFilled, name: "animal-butterfly-filled" },
  { icon: fishFilled, name: "animal-fish-filled" },
  { icon: fishBoneFilled, name: "animal-fish-bone-filled" },
  { icon: featherFilled, name: "animal-feather-filled" },
  { icon: pawFilled, name: "animal-paw-filled" },
  { icon: boneFilled, name: "animal-bone-filled" },
  { icon: eggFilled, name: "animal-egg-filled" },
  { icon: eggsFilled, name: "animal-eggs-filled" },
  { icon: dragonFilled, name: "animal-dragon-filled" },
  { icon: batFilled, name: "animal-bat-filled" },
];

describe("animal icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("animal");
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

describe("animal icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("animal");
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
