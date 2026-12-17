import { describe, expect, test } from "vite-plus/test";
import * as animated from "../../src/icons/animated/index.ts";

type Icon = (typeof animated)[keyof typeof animated];

const entries = Object.entries(animated) as Array<[string, Icon]>;

function kebab(name: string): string {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

const outlineIcons = entries
  .filter(([, icon]) => icon.variant === "outline")
  .map(([exportName, icon]) => ({
    icon,
    exportName,
    name: `animated-${kebab(exportName)}`,
  }));

const filledIcons = entries
  .filter(([, icon]) => icon.variant === "filled")
  .map(([exportName, icon]) => ({
    icon,
    exportName,
    name: `animated-${kebab(exportName.replace(/Filled$/, ""))}-filled`,
  }));

const allIcons = [...outlineIcons, ...filledIcons];

function styleOf(svg: string): string {
  const match = svg.match(/<style>([\s\S]*?)<\/style>/);
  expect(match, "animated icon must include a style block").not.toBeNull();
  return match![1]!;
}

describe("animated icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("animated");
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

describe("animated icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("animated");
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

describe("animated icons — motion", () => {
  test.each(allIcons)("$name gates all animation behind no-preference", ({ icon }) => {
    const style = styleOf(icon());
    expect(style).toMatch(/^@media \(prefers-reduced-motion: no-preference\)\{[\s\S]*\}$/);
    expect(style).toContain("animation:");
    expect(style).not.toContain("prefers-reduced-motion: reduce");
  });

  test("every icon has a unique keyframe set", () => {
    const keyframes = entries
      .filter(([exportName]) => !exportName.endsWith("Filled"))
      .map(([, icon]) => styleOf(icon()).match(/@keyframes (prastavna-kf-[\w-]+)/)?.[1]);
    expect(keyframes.every(Boolean)).toBe(true);
    expect(new Set(keyframes).size).toBe(keyframes.length);
  });

  test("icons that loop and icons that play once are distinguished", () => {
    for (const { exportName, icon } of allIcons) {
      const style = styleOf(icon());
      if (exportName === "check" || exportName === "checkFilled") {
        expect(style).not.toContain("infinite");
        expect(style).toContain("both");
      } else {
        expect(style).toContain("infinite");
      }
    }
  });

  test("check stays complete when reduced motion removes the style rules", () => {
    expect(animated.check()).toContain('pathLength="1"');
    expect(animated.checkFilled()).toContain('pathLength="1"');
  });

  test("style nodes are exposed in structured nodes", () => {
    expect(animated.loader.nodes[0]).toMatchObject({ tag: "style", attrs: {} });
    expect(animated.loader.nodes[0]!.text).toContain("prefers-reduced-motion: no-preference");
    expect(animated.loader.nodes.filter((node) => node.tag === "line")).toHaveLength(8);
  });

  test.each(entries)("$0 structured nodes parse and render", (_exportName, icon) => {
    expect(icon.nodes.length).toBeGreaterThan(0);
    expect(icon.nodes[0]!.tag).toBe("style");
    expect(icon.nodes.every((node) => node.tag !== "style" || node.text !== undefined)).toBe(true);
  });

  test("options forward to the root SVG", () => {
    const svg = animated.loader({ size: 32, color: "tomato", class: "spinner" });
    expect(svg).toContain('width="32"');
    expect(svg).toContain('height="32"');
    expect(svg).toContain('color="tomato"');
    expect(svg).toContain('class="spinner"');
  });
});
