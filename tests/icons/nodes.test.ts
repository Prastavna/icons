import { describe, expect, test } from "vite-plus/test";
import * as icons from "../../src/index.ts";
import { renderSvgContent } from "../../src/core/parse-svg.ts";
import type { IconFunction } from "../../src/core/types.ts";

const exported = Object.entries(icons) as Array<[string, IconFunction]>;

function innerSvg(svg: string): string {
  const start = svg.indexOf(">") + 1;
  const end = svg.lastIndexOf("</svg>");
  return svg.slice(start, end);
}

const ALLOWED_TAGS = new Set([
  "path",
  "circle",
  "rect",
  "line",
  "polygon",
  "polyline",
  "ellipse",
  "text",
  "style",
  "use",
]);

describe("structured icon nodes", () => {
  test("every export exposes nodes", () => {
    expect(exported.length).toBeGreaterThan(600);
    for (const [name, icon] of exported) {
      expect(icon.nodes.length, name).toBeGreaterThan(0);
    }
  });

  test("nodes round-trip to the authored markup", () => {
    const normalize = (value: string) => value.replace(/>\s+</g, "><");
    for (const [name, icon] of exported) {
      expect(normalize(renderSvgContent(icon.nodes)), name).toBe(normalize(innerSvg(icon())));
    }
  });

  test("nodes use a safe, flat tag set", () => {
    for (const [name, icon] of exported) {
      for (const node of icon.nodes) {
        expect(ALLOWED_TAGS.has(node.tag), `${name}: ${node.tag}`).toBe(true);
        for (const attribute of Object.keys(node.attrs)) {
          expect(attribute.startsWith("on"), `${name}: ${attribute}`).toBe(false);
        }
      }
    }
  });
});
