import { describe, expect, test } from "vite-plus/test";
import {
  road,
  roadSign,
  trafficCone,
  barrierBlock,
  parking,
  parkingMeter,
  chargingPile,
  trafficLights,
  busStop,
  walk,
  run,
  mapRoute,
  location,
  roadFilled,
  roadSignFilled,
  trafficConeFilled,
  barrierBlockFilled,
  parkingFilled,
  parkingMeterFilled,
  chargingPileFilled,
  trafficLightsFilled,
  busStopFilled,
  walkFilled,
  runFilled,
  mapRouteFilled,
  locationFilled,
} from "../../src/icons/transport/index.ts";

const outlineIcons = [
  { icon: road, name: "transport-road" },
  { icon: roadSign, name: "transport-road-sign" },
  { icon: trafficCone, name: "transport-traffic-cone" },
  { icon: barrierBlock, name: "transport-barrier-block" },
  { icon: parking, name: "transport-parking" },
  { icon: parkingMeter, name: "transport-parking-meter" },
  { icon: chargingPile, name: "transport-charging-pile" },
  { icon: trafficLights, name: "transport-traffic-lights" },
  { icon: busStop, name: "transport-bus-stop" },
  { icon: walk, name: "transport-walk" },
  { icon: run, name: "transport-run" },
  { icon: mapRoute, name: "transport-map-route" },
  { icon: location, name: "transport-location" },
];

const filledIcons = [
  { icon: roadFilled, name: "transport-road-filled" },
  { icon: roadSignFilled, name: "transport-road-sign-filled" },
  { icon: trafficConeFilled, name: "transport-traffic-cone-filled" },
  { icon: barrierBlockFilled, name: "transport-barrier-block-filled" },
  { icon: parkingFilled, name: "transport-parking-filled" },
  { icon: parkingMeterFilled, name: "transport-parking-meter-filled" },
  { icon: chargingPileFilled, name: "transport-charging-pile-filled" },
  { icon: trafficLightsFilled, name: "transport-traffic-lights-filled" },
  { icon: busStopFilled, name: "transport-bus-stop-filled" },
  { icon: walkFilled, name: "transport-walk-filled" },
  { icon: runFilled, name: "transport-run-filled" },
  { icon: mapRouteFilled, name: "transport-map-route-filled" },
  { icon: locationFilled, name: "transport-location-filled" },
];

describe("transport icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("transport");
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

describe("transport icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("transport");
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
