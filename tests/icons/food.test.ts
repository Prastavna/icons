import { describe, expect, test } from "vite-plus/test";
import {
  coffee,
  cup,
  bottle,
  milk,
  chefHat,
  pizza,
  burger,
  salad,
  apple,
  banana,
  bread,
  cake,
  iceCream,
  beer,
  egg,
  cheese,
  meat,
  lemon,
  cherry,
  cookie,
  avocado,
  salt,
  grill,
  coffeeFilled,
  cupFilled,
  bottleFilled,
  milkFilled,
  chefHatFilled,
  pizzaFilled,
  burgerFilled,
  saladFilled,
  appleFilled,
  bananaFilled,
  breadFilled,
  cakeFilled,
  iceCreamFilled,
  beerFilled,
  eggFilled,
  cheeseFilled,
  meatFilled,
  lemonFilled,
  cherryFilled,
  cookieFilled,
  avocadoFilled,
  saltFilled,
  grillFilled,
} from "../../src/icons/food/index.ts";

const outlineIcons = [
  { icon: coffee, name: "food-coffee" },
  { icon: cup, name: "food-cup" },
  { icon: bottle, name: "food-bottle" },
  { icon: milk, name: "food-milk" },
  { icon: chefHat, name: "food-chef-hat" },
  { icon: pizza, name: "food-pizza" },
  { icon: burger, name: "food-burger" },
  { icon: salad, name: "food-salad" },
  { icon: apple, name: "food-apple" },
  { icon: banana, name: "food-banana" },
  { icon: bread, name: "food-bread" },
  { icon: cake, name: "food-cake" },
  { icon: iceCream, name: "food-ice-cream" },
  { icon: beer, name: "food-beer" },
  { icon: egg, name: "food-egg" },
  { icon: cheese, name: "food-cheese" },
  { icon: meat, name: "food-meat" },
  { icon: lemon, name: "food-lemon" },
  { icon: cherry, name: "food-cherry" },
  { icon: cookie, name: "food-cookie" },
  { icon: avocado, name: "food-avocado" },
  { icon: salt, name: "food-salt" },
  { icon: grill, name: "food-grill" },
];

const filledIcons = [
  { icon: coffeeFilled, name: "food-coffee-filled" },
  { icon: cupFilled, name: "food-cup-filled" },
  { icon: bottleFilled, name: "food-bottle-filled" },
  { icon: milkFilled, name: "food-milk-filled" },
  { icon: chefHatFilled, name: "food-chef-hat-filled" },
  { icon: pizzaFilled, name: "food-pizza-filled" },
  { icon: burgerFilled, name: "food-burger-filled" },
  { icon: saladFilled, name: "food-salad-filled" },
  { icon: appleFilled, name: "food-apple-filled" },
  { icon: bananaFilled, name: "food-banana-filled" },
  { icon: breadFilled, name: "food-bread-filled" },
  { icon: cakeFilled, name: "food-cake-filled" },
  { icon: iceCreamFilled, name: "food-ice-cream-filled" },
  { icon: beerFilled, name: "food-beer-filled" },
  { icon: eggFilled, name: "food-egg-filled" },
  { icon: cheeseFilled, name: "food-cheese-filled" },
  { icon: meatFilled, name: "food-meat-filled" },
  { icon: lemonFilled, name: "food-lemon-filled" },
  { icon: cherryFilled, name: "food-cherry-filled" },
  { icon: cookieFilled, name: "food-cookie-filled" },
  { icon: avocadoFilled, name: "food-avocado-filled" },
  { icon: saltFilled, name: "food-salt-filled" },
  { icon: grillFilled, name: "food-grill-filled" },
];

describe("food icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("food");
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

describe("food icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("food");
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
