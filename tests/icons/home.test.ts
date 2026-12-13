import { describe, expect, test } from "vite-plus/test";
import {
  house,
  house2,
  sofa,
  armchair,
  armchair2,
  bed,
  lamp,
  lamp2,
  fridge,
  microwave,
  washMachine,
  washDryclean,
  airConditioning,
  vacuumCleaner,
  ironing,
  blender,
  cooker,
  toolsKitchen,
  desk,
  door,
  window,
  stairs,
  bath,
  toiletPaper,
  basket,
  trash,
  trashX,
  houseFilled,
  house2Filled,
  sofaFilled,
  armchairFilled,
  armchair2Filled,
  bedFilled,
  lampFilled,
  lamp2Filled,
  fridgeFilled,
  microwaveFilled,
  washMachineFilled,
  washDrycleanFilled,
  airConditioningFilled,
  vacuumCleanerFilled,
  ironingFilled,
  blenderFilled,
  cookerFilled,
  toolsKitchenFilled,
  deskFilled,
  doorFilled,
  windowFilled,
  stairsFilled,
  bathFilled,
  toiletPaperFilled,
  basketFilled,
  trashFilled,
  trashXFilled,
} from "../../src/icons/home/index.ts";

const outlineIcons = [
  { icon: house, name: "home-house" },
  { icon: house2, name: "home-house2" },
  { icon: sofa, name: "home-sofa" },
  { icon: armchair, name: "home-armchair" },
  { icon: armchair2, name: "home-armchair2" },
  { icon: bed, name: "home-bed" },
  { icon: lamp, name: "home-lamp" },
  { icon: lamp2, name: "home-lamp2" },
  { icon: fridge, name: "home-fridge" },
  { icon: microwave, name: "home-microwave" },
  { icon: washMachine, name: "home-wash-machine" },
  { icon: washDryclean, name: "home-wash-dryclean" },
  { icon: airConditioning, name: "home-air-conditioning" },
  { icon: vacuumCleaner, name: "home-vacuum-cleaner" },
  { icon: ironing, name: "home-ironing" },
  { icon: blender, name: "home-blender" },
  { icon: cooker, name: "home-cooker" },
  { icon: toolsKitchen, name: "home-tools-kitchen" },
  { icon: desk, name: "home-desk" },
  { icon: door, name: "home-door" },
  { icon: window, name: "home-window" },
  { icon: stairs, name: "home-stairs" },
  { icon: bath, name: "home-bath" },
  { icon: toiletPaper, name: "home-toilet-paper" },
  { icon: basket, name: "home-basket" },
  { icon: trash, name: "home-trash" },
  { icon: trashX, name: "home-trash-x" },
];

const filledIcons = [
  { icon: houseFilled, name: "home-house-filled" },
  { icon: house2Filled, name: "home-house2-filled" },
  { icon: sofaFilled, name: "home-sofa-filled" },
  { icon: armchairFilled, name: "home-armchair-filled" },
  { icon: armchair2Filled, name: "home-armchair2-filled" },
  { icon: bedFilled, name: "home-bed-filled" },
  { icon: lampFilled, name: "home-lamp-filled" },
  { icon: lamp2Filled, name: "home-lamp2-filled" },
  { icon: fridgeFilled, name: "home-fridge-filled" },
  { icon: microwaveFilled, name: "home-microwave-filled" },
  { icon: washMachineFilled, name: "home-wash-machine-filled" },
  { icon: washDrycleanFilled, name: "home-wash-dryclean-filled" },
  { icon: airConditioningFilled, name: "home-air-conditioning-filled" },
  { icon: vacuumCleanerFilled, name: "home-vacuum-cleaner-filled" },
  { icon: ironingFilled, name: "home-ironing-filled" },
  { icon: blenderFilled, name: "home-blender-filled" },
  { icon: cookerFilled, name: "home-cooker-filled" },
  { icon: toolsKitchenFilled, name: "home-tools-kitchen-filled" },
  { icon: deskFilled, name: "home-desk-filled" },
  { icon: doorFilled, name: "home-door-filled" },
  { icon: windowFilled, name: "home-window-filled" },
  { icon: stairsFilled, name: "home-stairs-filled" },
  { icon: bathFilled, name: "home-bath-filled" },
  { icon: toiletPaperFilled, name: "home-toilet-paper-filled" },
  { icon: basketFilled, name: "home-basket-filled" },
  { icon: trashFilled, name: "home-trash-filled" },
  { icon: trashXFilled, name: "home-trash-x-filled" },
];

describe("home icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("home");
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

describe("home icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("home");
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
