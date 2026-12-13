import { describe, expect, test } from "vite-plus/test";
import { parseSvgContent } from "../../src/core/parse-svg.ts";

describe("parseSvgContent", () => {
  test("parses flat shapes", () => {
    expect(parseSvgContent('<circle cx="12" cy="12" r="4"/>')).toEqual([
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "4" } },
    ]);
  });

  test("rejects event handler attributes", () => {
    expect(() => parseSvgContent('<path onclick="alert(1)" d="M0 0"/>')).toThrow(
      /Event handler attribute/,
    );
  });

  test("rejects external use references", () => {
    expect(() => parseSvgContent('<use href="https://example.com/icon.svg#x"/>')).toThrow(
      /External reference/,
    );
    expect(parseSvgContent('<use href="#local"/>')).toHaveLength(1);
  });

  test("rejects nested containers", () => {
    expect(() => parseSvgContent('<g><path d="M0 0"/></g>')).toThrow(/Unsupported SVG container/);
  });

  test("escapes attributes and text when rendering", async () => {
    const { renderSvgContent } = await import("../../src/core/parse-svg.ts");
    expect(renderSvgContent([{ tag: "text", attrs: { x: '1"2' }, text: "<&>" }])).toBe(
      '<text x="1&quot;2">&lt;&amp;&gt;</text>',
    );
  });
});
