import { describe, expect, test } from "vite-plus/test";
import {
  bolt,
  plug,
  plugConnected,
  plugX,
  battery,
  battery1,
  battery2,
  battery3,
  battery4,
  batteryCharging,
  power,
  bulb,
  lamp,
  lamp2,
  solarPanel,
  windmill,
  circuitBulb,
  circuitBattery,
  circuitCapacitor,
  circuitDiode,
  circuitResistor,
  circuitGround,
  circuitInductor,
  circuitAmmeter,
  circuitVoltmeter,
  boltFilled,
  plugFilled,
  plugConnectedFilled,
  plugXFilled,
  batteryFilled,
  battery1Filled,
  battery2Filled,
  battery3Filled,
  battery4Filled,
  batteryChargingFilled,
  powerFilled,
  bulbFilled,
  lampFilled,
  lamp2Filled,
  solarPanelFilled,
  windmillFilled,
  circuitBulbFilled,
  circuitBatteryFilled,
  circuitCapacitorFilled,
  circuitDiodeFilled,
  circuitResistorFilled,
  circuitGroundFilled,
  circuitInductorFilled,
  circuitAmmeterFilled,
  circuitVoltmeterFilled,
} from "../../src/icons/electrical/index.ts";

const outlineIcons = [
  { icon: bolt, name: "electrical-bolt" },
  { icon: plug, name: "electrical-plug" },
  { icon: plugConnected, name: "electrical-plug-connected" },
  { icon: plugX, name: "electrical-plug-x" },
  { icon: battery, name: "electrical-battery" },
  { icon: battery1, name: "electrical-battery1" },
  { icon: battery2, name: "electrical-battery2" },
  { icon: battery3, name: "electrical-battery3" },
  { icon: battery4, name: "electrical-battery4" },
  { icon: batteryCharging, name: "electrical-battery-charging" },
  { icon: power, name: "electrical-power" },
  { icon: bulb, name: "electrical-bulb" },
  { icon: lamp, name: "electrical-lamp" },
  { icon: lamp2, name: "electrical-lamp2" },
  { icon: solarPanel, name: "electrical-solar-panel" },
  { icon: windmill, name: "electrical-windmill" },
  { icon: circuitBulb, name: "electrical-circuit-bulb" },
  { icon: circuitBattery, name: "electrical-circuit-battery" },
  { icon: circuitCapacitor, name: "electrical-circuit-capacitor" },
  { icon: circuitDiode, name: "electrical-circuit-diode" },
  { icon: circuitResistor, name: "electrical-circuit-resistor" },
  { icon: circuitGround, name: "electrical-circuit-ground" },
  { icon: circuitInductor, name: "electrical-circuit-inductor" },
  { icon: circuitAmmeter, name: "electrical-circuit-ammeter" },
  { icon: circuitVoltmeter, name: "electrical-circuit-voltmeter" },
];

const filledIcons = [
  { icon: boltFilled, name: "electrical-bolt-filled" },
  { icon: plugFilled, name: "electrical-plug-filled" },
  { icon: plugConnectedFilled, name: "electrical-plug-connected-filled" },
  { icon: plugXFilled, name: "electrical-plug-x-filled" },
  { icon: batteryFilled, name: "electrical-battery-filled" },
  { icon: battery1Filled, name: "electrical-battery1-filled" },
  { icon: battery2Filled, name: "electrical-battery2-filled" },
  { icon: battery3Filled, name: "electrical-battery3-filled" },
  { icon: battery4Filled, name: "electrical-battery4-filled" },
  { icon: batteryChargingFilled, name: "electrical-battery-charging-filled" },
  { icon: powerFilled, name: "electrical-power-filled" },
  { icon: bulbFilled, name: "electrical-bulb-filled" },
  { icon: lampFilled, name: "electrical-lamp-filled" },
  { icon: lamp2Filled, name: "electrical-lamp2-filled" },
  { icon: solarPanelFilled, name: "electrical-solar-panel-filled" },
  { icon: windmillFilled, name: "electrical-windmill-filled" },
  { icon: circuitBulbFilled, name: "electrical-circuit-bulb-filled" },
  { icon: circuitBatteryFilled, name: "electrical-circuit-battery-filled" },
  { icon: circuitCapacitorFilled, name: "electrical-circuit-capacitor-filled" },
  { icon: circuitDiodeFilled, name: "electrical-circuit-diode-filled" },
  { icon: circuitResistorFilled, name: "electrical-circuit-resistor-filled" },
  { icon: circuitGroundFilled, name: "electrical-circuit-ground-filled" },
  { icon: circuitInductorFilled, name: "electrical-circuit-inductor-filled" },
  { icon: circuitAmmeterFilled, name: "electrical-circuit-ammeter-filled" },
  { icon: circuitVoltmeterFilled, name: "electrical-circuit-voltmeter-filled" },
];

describe("electrical icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("electrical");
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

describe("electrical icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("electrical");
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
