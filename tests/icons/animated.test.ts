import { describe, expect, test } from "vite-plus/test";
import {
  loader,
  loaderFilled,
  refresh,
  refreshFilled,
  bell,
  bellFilled,
  heart,
  heartFilled,
  check,
  checkFilled,
  download,
  downloadFilled,
} from "../../src/icons/animated/index.ts";

const outlineIcons = [
  { icon: loader, name: "animated-loader" },
  { icon: refresh, name: "animated-refresh" },
  { icon: bell, name: "animated-bell" },
  { icon: heart, name: "animated-heart" },
  { icon: check, name: "animated-check" },
  { icon: download, name: "animated-download" },
];

const filledIcons = [
  { icon: loaderFilled, name: "animated-loader-filled" },
  { icon: refreshFilled, name: "animated-refresh-filled" },
  { icon: bellFilled, name: "animated-bell-filled" },
  { icon: heartFilled, name: "animated-heart-filled" },
  { icon: checkFilled, name: "animated-check-filled" },
  { icon: downloadFilled, name: "animated-download-filled" },
];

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

describe("animated icons — reduced motion", () => {
  test.each(allIcons)("$name gates all animation behind no-preference", ({ icon }) => {
    const style = styleOf(icon());
    expect(style).toMatch(/^@media \(prefers-reduced-motion: no-preference\)\{[\s\S]*\}$/);
    expect(style).toContain("animation:");
    expect(style).not.toContain("prefers-reduced-motion: reduce");
  });

  test("icons that loop and icons that play once are distinguished", () => {
    expect(styleOf(loader())).toContain("infinite");
    expect(styleOf(refresh())).toContain("infinite");
    expect(styleOf(bell())).toContain("infinite");
    expect(styleOf(heart())).toContain("infinite");
    expect(styleOf(download())).toContain("infinite");
    expect(styleOf(check())).not.toContain("infinite");
    expect(styleOf(check())).toContain("both");
  });

  test("check stays complete when reduced motion removes the style rules", () => {
    expect(check()).toContain('pathLength="1"');
    expect(checkFilled()).toContain('pathLength="1"');
  });

  test("style nodes are exposed in structured nodes", () => {
    const nodes = loader.nodes;
    expect(nodes[0]).toMatchObject({ tag: "style", attrs: {} });
    expect(nodes[0]!.text).toContain("prefers-reduced-motion: no-preference");
    expect(nodes.filter((node) => node.tag === "line")).toHaveLength(8);
  });

  test("options forward to the root SVG", () => {
    const svg = loader({ size: 32, color: "tomato", class: "spinner" });
    expect(svg).toContain('width="32"');
    expect(svg).toContain('height="32"');
    expect(svg).toContain('color="tomato"');
    expect(svg).toContain('class="spinner"');
  });
});
