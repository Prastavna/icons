import { describe, expect, test } from "vite-plus/test";
import {
  check,
  x,
  cog,
  search,
  square,
  id,
  addressBook,
  heart,
  star,
  question,
  off,
  bolt,
  babyCarriage,
  elderly,
  group,
  checkFilled,
  xFilled,
  cogFilled,
  searchFilled,
  squareFilled,
  idFilled,
  addressBookFilled,
  heartFilled,
  starFilled,
  questionFilled,
  offFilled,
  boltFilled,
  babyCarriageFilled,
  elderlyFilled,
  groupFilled,
} from "../../src/icons/users/index.ts";

const outlineIcons = [
  { icon: check, name: "user-check" },
  { icon: x, name: "user-x" },
  { icon: cog, name: "user-cog" },
  { icon: search, name: "user-search" },
  { icon: square, name: "user-square" },
  { icon: id, name: "user-id" },
  { icon: addressBook, name: "user-address-book" },
  { icon: heart, name: "user-heart" },
  { icon: star, name: "user-star" },
  { icon: question, name: "user-question" },
  { icon: off, name: "user-off" },
  { icon: bolt, name: "user-bolt" },
  { icon: babyCarriage, name: "user-baby-carriage" },
  { icon: elderly, name: "user-elderly" },
  { icon: group, name: "user-group" },
];

const filledIcons = [
  { icon: checkFilled, name: "user-check-filled" },
  { icon: xFilled, name: "user-x-filled" },
  { icon: cogFilled, name: "user-cog-filled" },
  { icon: searchFilled, name: "user-search-filled" },
  { icon: squareFilled, name: "user-square-filled" },
  { icon: idFilled, name: "user-id-filled" },
  { icon: addressBookFilled, name: "user-address-book-filled" },
  { icon: heartFilled, name: "user-heart-filled" },
  { icon: starFilled, name: "user-star-filled" },
  { icon: questionFilled, name: "user-question-filled" },
  { icon: offFilled, name: "user-off-filled" },
  { icon: boltFilled, name: "user-bolt-filled" },
  { icon: babyCarriageFilled, name: "user-baby-carriage-filled" },
  { icon: elderlyFilled, name: "user-elderly-filled" },
  { icon: groupFilled, name: "user-group-filled" },
];

describe("user icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("user");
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

describe("user icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("user");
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
