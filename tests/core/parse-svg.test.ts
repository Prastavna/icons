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

  test("parses style blocks with safe CSS", () => {
    const css =
      "@media (prefers-reduced-motion: no-preference){.a{animation:b 1s linear infinite}}@keyframes b{to{transform:rotate(360deg)}}";
    expect(parseSvgContent(`<style>${css}</style><path d="M0 0"/>`)).toEqual([
      { tag: "style", attrs: {}, text: css },
      { tag: "path", attrs: { d: "M0 0" } },
    ]);
  });

  test("rejects unsafe CSS in style blocks", () => {
    expect(() => parseSvgContent('<style>@import "x.css";</style>')).toThrow(/@import/);
    expect(() => parseSvgContent("<style>a{background:url(https://x)}</style>")).toThrow(/url/);
    expect(() => parseSvgContent("<style>a{width:expression(1)}</style>")).toThrow(/expression/);
    expect(() => parseSvgContent("<style>a{background:url\\28 #x\\29}</style>")).toThrow(
      /CSS escapes/,
    );
  });

  test("rejects nested markup in style blocks", () => {
    expect(() => parseSvgContent("<style>a{b:<g/>}</style>")).toThrow(/Nested markup/);
  });

  test("rejects nested containers", () => {
    expect(() => parseSvgContent('<g><path d="M0 0"/></g>')).toThrow(/Unsupported SVG container/);
  });

  test("escapes attributes and text when rendering", async () => {
    const { renderSvgContent } = await import("../../src/core/parse-svg.ts");
    expect(renderSvgContent([{ tag: "text", attrs: { x: '1"2' }, text: "<&>" }])).toBe(
      '<text x="1&quot;2">&lt;&amp;&gt;</text>',
    );
    expect(renderSvgContent([{ tag: "style", attrs: {}, text: "a{b:c}" }])).toBe(
      "<style>a{b:c}</style>",
    );
  });
});
