import { describe, expect, test } from "vite-plus/test";
import {
  calculator,
  divide,
  equal,
  infinity,
  mathFunction,
  squareRoot,
  ruler,
  ruler2,
  vector,
  matrix,
  angle,
  omega,
  delta,
  variable,
  sum,
  pi,
  integral,
  symbols,
  average,
  maximum,
  minimum,
  calculatorFilled,
  divideFilled,
  equalFilled,
  infinityFilled,
  mathFunctionFilled,
  squareRootFilled,
  rulerFilled,
  ruler2Filled,
  vectorFilled,
  matrixFilled,
  angleFilled,
  omegaFilled,
  deltaFilled,
  variableFilled,
  sumFilled,
  piFilled,
  integralFilled,
  symbolsFilled,
  averageFilled,
  maximumFilled,
  minimumFilled,
} from "../../src/icons/math/index.ts";

const outlineIcons = [
  { icon: calculator, name: "math-calculator" },
  { icon: divide, name: "math-divide" },
  { icon: equal, name: "math-equal" },
  { icon: infinity, name: "math-infinity" },
  { icon: mathFunction, name: "math-math-function" },
  { icon: squareRoot, name: "math-square-root" },
  { icon: ruler, name: "math-ruler" },
  { icon: ruler2, name: "math-ruler2" },
  { icon: vector, name: "math-vector" },
  { icon: matrix, name: "math-matrix" },
  { icon: angle, name: "math-angle" },
  { icon: omega, name: "math-omega" },
  { icon: delta, name: "math-delta" },
  { icon: variable, name: "math-variable" },
  { icon: sum, name: "math-sum" },
  { icon: pi, name: "math-pi" },
  { icon: integral, name: "math-integral" },
  { icon: symbols, name: "math-symbols" },
  { icon: average, name: "math-average" },
  { icon: maximum, name: "math-maximum" },
  { icon: minimum, name: "math-minimum" },
];

const filledIcons = [
  { icon: calculatorFilled, name: "math-calculator-filled" },
  { icon: divideFilled, name: "math-divide-filled" },
  { icon: equalFilled, name: "math-equal-filled" },
  { icon: infinityFilled, name: "math-infinity-filled" },
  { icon: mathFunctionFilled, name: "math-math-function-filled" },
  { icon: squareRootFilled, name: "math-square-root-filled" },
  { icon: rulerFilled, name: "math-ruler-filled" },
  { icon: ruler2Filled, name: "math-ruler2-filled" },
  { icon: vectorFilled, name: "math-vector-filled" },
  { icon: matrixFilled, name: "math-matrix-filled" },
  { icon: angleFilled, name: "math-angle-filled" },
  { icon: omegaFilled, name: "math-omega-filled" },
  { icon: deltaFilled, name: "math-delta-filled" },
  { icon: variableFilled, name: "math-variable-filled" },
  { icon: sumFilled, name: "math-sum-filled" },
  { icon: piFilled, name: "math-pi-filled" },
  { icon: integralFilled, name: "math-integral-filled" },
  { icon: symbolsFilled, name: "math-symbols-filled" },
  { icon: averageFilled, name: "math-average-filled" },
  { icon: maximumFilled, name: "math-maximum-filled" },
  { icon: minimumFilled, name: "math-minimum-filled" },
];

describe("math icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("math");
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

describe("math icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("math");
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
