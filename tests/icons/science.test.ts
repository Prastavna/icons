import { describe, expect, test } from "vite-plus/test";
import {
  atom,
  atom2,
  flask,
  flask2,
  testPipe,
  testPipe2,
  microscope,
  dna,
  dna2,
  biohazard,
  radioactive,
  temperature,
  celsius,
  fahrenheit,
  wind,
  waveSine,
  waveSquare,
  atomFilled,
  atom2Filled,
  flaskFilled,
  flask2Filled,
  testPipeFilled,
  testPipe2Filled,
  microscopeFilled,
  dnaFilled,
  dna2Filled,
  biohazardFilled,
  radioactiveFilled,
  temperatureFilled,
  celsiusFilled,
  fahrenheitFilled,
  windFilled,
  waveSineFilled,
  waveSquareFilled,
} from "../../src/icons/science/index.ts";

const outlineIcons = [
  { icon: atom, name: "science-atom" },
  { icon: atom2, name: "science-atom2" },
  { icon: flask, name: "science-flask" },
  { icon: flask2, name: "science-flask2" },
  { icon: testPipe, name: "science-test-pipe" },
  { icon: testPipe2, name: "science-test-pipe2" },
  { icon: microscope, name: "science-microscope" },
  { icon: dna, name: "science-dna" },
  { icon: dna2, name: "science-dna2" },
  { icon: biohazard, name: "science-biohazard" },
  { icon: radioactive, name: "science-radioactive" },
  { icon: temperature, name: "science-temperature" },
  { icon: celsius, name: "science-celsius" },
  { icon: fahrenheit, name: "science-fahrenheit" },
  { icon: wind, name: "science-wind" },
  { icon: waveSine, name: "science-wave-sine" },
  { icon: waveSquare, name: "science-wave-square" },
];

const filledIcons = [
  { icon: atomFilled, name: "science-atom-filled" },
  { icon: atom2Filled, name: "science-atom2-filled" },
  { icon: flaskFilled, name: "science-flask-filled" },
  { icon: flask2Filled, name: "science-flask2-filled" },
  { icon: testPipeFilled, name: "science-test-pipe-filled" },
  { icon: testPipe2Filled, name: "science-test-pipe2-filled" },
  { icon: microscopeFilled, name: "science-microscope-filled" },
  { icon: dnaFilled, name: "science-dna-filled" },
  { icon: dna2Filled, name: "science-dna2-filled" },
  { icon: biohazardFilled, name: "science-biohazard-filled" },
  { icon: radioactiveFilled, name: "science-radioactive-filled" },
  { icon: temperatureFilled, name: "science-temperature-filled" },
  { icon: celsiusFilled, name: "science-celsius-filled" },
  { icon: fahrenheitFilled, name: "science-fahrenheit-filled" },
  { icon: windFilled, name: "science-wind-filled" },
  { icon: waveSineFilled, name: "science-wave-sine-filled" },
  { icon: waveSquareFilled, name: "science-wave-square-filled" },
];

describe("science icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("science");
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

describe("science icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("science");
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
