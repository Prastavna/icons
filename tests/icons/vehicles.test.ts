import { describe, expect, test } from "vite-plus/test";
import {
  car,
  carSuv,
  caravan,
  camper,
  bus,
  train,
  plane,
  planeDeparture,
  planeArrival,
  planeInflight,
  ship,
  ferry,
  sailboat,
  sailboat2,
  jetski,
  kayak,
  submarine,
  truck,
  truckDelivery,
  bike,
  motorbike,
  scooter,
  scooterElectric,
  moped,
  ambulance,
  firetruck,
  helicopter,
  rocket,
  tractor,
  crane,
  forklift,
  wheel,
  steeringWheel,
  manualGearbox,
  automaticGearbox,
  carFilled,
  carSuvFilled,
  caravanFilled,
  camperFilled,
  busFilled,
  trainFilled,
  planeFilled,
  planeDepartureFilled,
  planeArrivalFilled,
  planeInflightFilled,
  shipFilled,
  ferryFilled,
  sailboatFilled,
  sailboat2Filled,
  jetskiFilled,
  kayakFilled,
  submarineFilled,
  truckFilled,
  truckDeliveryFilled,
  bikeFilled,
  motorbikeFilled,
  scooterFilled,
  scooterElectricFilled,
  mopedFilled,
  ambulanceFilled,
  firetruckFilled,
  helicopterFilled,
  rocketFilled,
  tractorFilled,
  craneFilled,
  forkliftFilled,
  wheelFilled,
  steeringWheelFilled,
  manualGearboxFilled,
  automaticGearboxFilled,
} from "../../src/icons/vehicles/index.ts";

const outlineIcons = [
  { icon: car, name: "vehicle-car" },
  { icon: carSuv, name: "vehicle-car-suv" },
  { icon: caravan, name: "vehicle-caravan" },
  { icon: camper, name: "vehicle-camper" },
  { icon: bus, name: "vehicle-bus" },
  { icon: train, name: "vehicle-train" },
  { icon: plane, name: "vehicle-plane" },
  { icon: planeDeparture, name: "vehicle-plane-departure" },
  { icon: planeArrival, name: "vehicle-plane-arrival" },
  { icon: planeInflight, name: "vehicle-plane-inflight" },
  { icon: ship, name: "vehicle-ship" },
  { icon: ferry, name: "vehicle-ferry" },
  { icon: sailboat, name: "vehicle-sailboat" },
  { icon: sailboat2, name: "vehicle-sailboat2" },
  { icon: jetski, name: "vehicle-jetski" },
  { icon: kayak, name: "vehicle-kayak" },
  { icon: submarine, name: "vehicle-submarine" },
  { icon: truck, name: "vehicle-truck" },
  { icon: truckDelivery, name: "vehicle-truck-delivery" },
  { icon: bike, name: "vehicle-bike" },
  { icon: motorbike, name: "vehicle-motorbike" },
  { icon: scooter, name: "vehicle-scooter" },
  { icon: scooterElectric, name: "vehicle-scooter-electric" },
  { icon: moped, name: "vehicle-moped" },
  { icon: ambulance, name: "vehicle-ambulance" },
  { icon: firetruck, name: "vehicle-firetruck" },
  { icon: helicopter, name: "vehicle-helicopter" },
  { icon: rocket, name: "vehicle-rocket" },
  { icon: tractor, name: "vehicle-tractor" },
  { icon: crane, name: "vehicle-crane" },
  { icon: forklift, name: "vehicle-forklift" },
  { icon: wheel, name: "vehicle-wheel" },
  { icon: steeringWheel, name: "vehicle-steering-wheel" },
  { icon: manualGearbox, name: "vehicle-manual-gearbox" },
  { icon: automaticGearbox, name: "vehicle-automatic-gearbox" },
];

const filledIcons = [
  { icon: carFilled, name: "vehicle-car-filled" },
  { icon: carSuvFilled, name: "vehicle-car-suv-filled" },
  { icon: caravanFilled, name: "vehicle-caravan-filled" },
  { icon: camperFilled, name: "vehicle-camper-filled" },
  { icon: busFilled, name: "vehicle-bus-filled" },
  { icon: trainFilled, name: "vehicle-train-filled" },
  { icon: planeFilled, name: "vehicle-plane-filled" },
  { icon: planeDepartureFilled, name: "vehicle-plane-departure-filled" },
  { icon: planeArrivalFilled, name: "vehicle-plane-arrival-filled" },
  { icon: planeInflightFilled, name: "vehicle-plane-inflight-filled" },
  { icon: shipFilled, name: "vehicle-ship-filled" },
  { icon: ferryFilled, name: "vehicle-ferry-filled" },
  { icon: sailboatFilled, name: "vehicle-sailboat-filled" },
  { icon: sailboat2Filled, name: "vehicle-sailboat2-filled" },
  { icon: jetskiFilled, name: "vehicle-jetski-filled" },
  { icon: kayakFilled, name: "vehicle-kayak-filled" },
  { icon: submarineFilled, name: "vehicle-submarine-filled" },
  { icon: truckFilled, name: "vehicle-truck-filled" },
  { icon: truckDeliveryFilled, name: "vehicle-truck-delivery-filled" },
  { icon: bikeFilled, name: "vehicle-bike-filled" },
  { icon: motorbikeFilled, name: "vehicle-motorbike-filled" },
  { icon: scooterFilled, name: "vehicle-scooter-filled" },
  { icon: scooterElectricFilled, name: "vehicle-scooter-electric-filled" },
  { icon: mopedFilled, name: "vehicle-moped-filled" },
  { icon: ambulanceFilled, name: "vehicle-ambulance-filled" },
  { icon: firetruckFilled, name: "vehicle-firetruck-filled" },
  { icon: helicopterFilled, name: "vehicle-helicopter-filled" },
  { icon: rocketFilled, name: "vehicle-rocket-filled" },
  { icon: tractorFilled, name: "vehicle-tractor-filled" },
  { icon: craneFilled, name: "vehicle-crane-filled" },
  { icon: forkliftFilled, name: "vehicle-forklift-filled" },
  { icon: wheelFilled, name: "vehicle-wheel-filled" },
  { icon: steeringWheelFilled, name: "vehicle-steering-wheel-filled" },
  { icon: manualGearboxFilled, name: "vehicle-manual-gearbox-filled" },
  { icon: automaticGearboxFilled, name: "vehicle-automatic-gearbox-filled" },
];

describe("vehicle icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("vehicle");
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

describe("vehicle icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("vehicle");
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
