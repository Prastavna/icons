import { describe, expect, test } from "vite-plus/test";
import {
  office,
  bridge,
  castle,
  church,
  cottage,
  factory,
  lighthouse,
  monument,
  mosque,
  skyscraper,
  stadium,
  store,
  warehouse,
  tent,
  campfire,
  tower,
  bed,
  door,
  window,
  fence,
  elevator,
  officeFilled,
  bridgeFilled,
  castleFilled,
  churchFilled,
  cottageFilled,
  factoryFilled,
  lighthouseFilled,
  monumentFilled,
  mosqueFilled,
  skyscraperFilled,
  stadiumFilled,
  storeFilled,
  warehouseFilled,
  tentFilled,
  campfireFilled,
  towerFilled,
  bedFilled,
  doorFilled,
  windowFilled,
  fenceFilled,
  elevatorFilled,
} from "../../src/icons/buildings/index.ts";

const outlineIcons = [
  { icon: office, name: "building-office" },
  { icon: bridge, name: "building-bridge" },
  { icon: castle, name: "building-castle" },
  { icon: church, name: "building-church" },
  { icon: cottage, name: "building-cottage" },
  { icon: factory, name: "building-factory" },
  { icon: lighthouse, name: "building-lighthouse" },
  { icon: monument, name: "building-monument" },
  { icon: mosque, name: "building-mosque" },
  { icon: skyscraper, name: "building-skyscraper" },
  { icon: stadium, name: "building-stadium" },
  { icon: store, name: "building-store" },
  { icon: warehouse, name: "building-warehouse" },
  { icon: tent, name: "building-tent" },
  { icon: campfire, name: "building-campfire" },
  { icon: tower, name: "building-tower" },
  { icon: bed, name: "building-bed" },
  { icon: door, name: "building-door" },
  { icon: window, name: "building-window" },
  { icon: fence, name: "building-fence" },
  { icon: elevator, name: "building-elevator" },
];

const filledIcons = [
  { icon: officeFilled, name: "building-office-filled" },
  { icon: bridgeFilled, name: "building-bridge-filled" },
  { icon: castleFilled, name: "building-castle-filled" },
  { icon: churchFilled, name: "building-church-filled" },
  { icon: cottageFilled, name: "building-cottage-filled" },
  { icon: factoryFilled, name: "building-factory-filled" },
  { icon: lighthouseFilled, name: "building-lighthouse-filled" },
  { icon: monumentFilled, name: "building-monument-filled" },
  { icon: mosqueFilled, name: "building-mosque-filled" },
  { icon: skyscraperFilled, name: "building-skyscraper-filled" },
  { icon: stadiumFilled, name: "building-stadium-filled" },
  { icon: storeFilled, name: "building-store-filled" },
  { icon: warehouseFilled, name: "building-warehouse-filled" },
  { icon: tentFilled, name: "building-tent-filled" },
  { icon: campfireFilled, name: "building-campfire-filled" },
  { icon: towerFilled, name: "building-tower-filled" },
  { icon: bedFilled, name: "building-bed-filled" },
  { icon: doorFilled, name: "building-door-filled" },
  { icon: windowFilled, name: "building-window-filled" },
  { icon: fenceFilled, name: "building-fence-filled" },
  { icon: elevatorFilled, name: "building-elevator-filled" },
];

describe("building icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("building");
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

describe("building icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("building");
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
