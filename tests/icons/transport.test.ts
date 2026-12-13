import { describe, expect, test } from "vite-plus/test";
import {
  car,
  carSuv,
  bus,
  train,
  plane,
  planeDeparture,
  planeArrival,
  ship,
  ferry,
  sailboat,
  truck,
  bike,
  motorbike,
  scooter,
  ambulance,
  helicopter,
  rocket,
  road,
  parking,
  trafficLights,
  walk,
  run,
  mapRoute,
  location,
  wheel,
  steeringWheel,
  manualGearbox,
  automaticGearbox,
  carFilled,
  carSuvFilled,
  busFilled,
  trainFilled,
  planeFilled,
  planeDepartureFilled,
  planeArrivalFilled,
  shipFilled,
  ferryFilled,
  sailboatFilled,
  truckFilled,
  bikeFilled,
  motorbikeFilled,
  scooterFilled,
  ambulanceFilled,
  helicopterFilled,
  rocketFilled,
  roadFilled,
  parkingFilled,
  trafficLightsFilled,
  walkFilled,
  runFilled,
  mapRouteFilled,
  locationFilled,
  wheelFilled,
  steeringWheelFilled,
  manualGearboxFilled,
  automaticGearboxFilled,
} from "../../src/icons/transport/index.ts";

const outlineIcons = [
  { icon: car, name: "transport-car" },
  { icon: carSuv, name: "transport-car-suv" },
  { icon: bus, name: "transport-bus" },
  { icon: train, name: "transport-train" },
  { icon: plane, name: "transport-plane" },
  { icon: planeDeparture, name: "transport-plane-departure" },
  { icon: planeArrival, name: "transport-plane-arrival" },
  { icon: ship, name: "transport-ship" },
  { icon: ferry, name: "transport-ferry" },
  { icon: sailboat, name: "transport-sailboat" },
  { icon: truck, name: "transport-truck" },
  { icon: bike, name: "transport-bike" },
  { icon: motorbike, name: "transport-motorbike" },
  { icon: scooter, name: "transport-scooter" },
  { icon: ambulance, name: "transport-ambulance" },
  { icon: helicopter, name: "transport-helicopter" },
  { icon: rocket, name: "transport-rocket" },
  { icon: road, name: "transport-road" },
  { icon: parking, name: "transport-parking" },
  { icon: trafficLights, name: "transport-traffic-lights" },
  { icon: walk, name: "transport-walk" },
  { icon: run, name: "transport-run" },
  { icon: mapRoute, name: "transport-map-route" },
  { icon: location, name: "transport-location" },
  { icon: wheel, name: "transport-wheel" },
  { icon: steeringWheel, name: "transport-steering-wheel" },
  { icon: manualGearbox, name: "transport-manual-gearbox" },
  { icon: automaticGearbox, name: "transport-automatic-gearbox" },
];

const filledIcons = [
  { icon: carFilled, name: "transport-car-filled" },
  { icon: carSuvFilled, name: "transport-car-suv-filled" },
  { icon: busFilled, name: "transport-bus-filled" },
  { icon: trainFilled, name: "transport-train-filled" },
  { icon: planeFilled, name: "transport-plane-filled" },
  { icon: planeDepartureFilled, name: "transport-plane-departure-filled" },
  { icon: planeArrivalFilled, name: "transport-plane-arrival-filled" },
  { icon: shipFilled, name: "transport-ship-filled" },
  { icon: ferryFilled, name: "transport-ferry-filled" },
  { icon: sailboatFilled, name: "transport-sailboat-filled" },
  { icon: truckFilled, name: "transport-truck-filled" },
  { icon: bikeFilled, name: "transport-bike-filled" },
  { icon: motorbikeFilled, name: "transport-motorbike-filled" },
  { icon: scooterFilled, name: "transport-scooter-filled" },
  { icon: ambulanceFilled, name: "transport-ambulance-filled" },
  { icon: helicopterFilled, name: "transport-helicopter-filled" },
  { icon: rocketFilled, name: "transport-rocket-filled" },
  { icon: roadFilled, name: "transport-road-filled" },
  { icon: parkingFilled, name: "transport-parking-filled" },
  { icon: trafficLightsFilled, name: "transport-traffic-lights-filled" },
  { icon: walkFilled, name: "transport-walk-filled" },
  { icon: runFilled, name: "transport-run-filled" },
  { icon: mapRouteFilled, name: "transport-map-route-filled" },
  { icon: locationFilled, name: "transport-location-filled" },
  { icon: wheelFilled, name: "transport-wheel-filled" },
  { icon: steeringWheelFilled, name: "transport-steering-wheel-filled" },
  { icon: manualGearboxFilled, name: "transport-manual-gearbox-filled" },
  { icon: automaticGearboxFilled, name: "transport-automatic-gearbox-filled" },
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
