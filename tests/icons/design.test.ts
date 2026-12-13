import { describe, expect, test } from "vite-plus/test";
import {
  pencil,
  brush,
  paint,
  palette,
  colorSwatch,
  colorFilter,
  contrast,
  crop,
  cropLandscape,
  cropPortrait,
  vector,
  vectorBezier,
  vectorBezier2,
  vectorTriangle,
  frame,
  artboard,
  layersLinked,
  layersUnion,
  layersIntersect,
  layersSubtract,
  blendMode,
  gridPattern,
  ruler,
  shape,
  shape2,
  shape3,
  flipHorizontal,
  flipVertical,
  rotate,
  pencilFilled,
  brushFilled,
  paintFilled,
  paletteFilled,
  colorSwatchFilled,
  colorFilterFilled,
  contrastFilled,
  cropFilled,
  cropLandscapeFilled,
  cropPortraitFilled,
  vectorFilled,
  vectorBezierFilled,
  vectorBezier2Filled,
  vectorTriangleFilled,
  frameFilled,
  artboardFilled,
  layersLinkedFilled,
  layersUnionFilled,
  layersIntersectFilled,
  layersSubtractFilled,
  blendModeFilled,
  gridPatternFilled,
  rulerFilled,
  shapeFilled,
  shape2Filled,
  shape3Filled,
  flipHorizontalFilled,
  flipVerticalFilled,
  rotateFilled,
} from "../../src/icons/design/index.ts";

const outlineIcons = [
  { icon: pencil, name: "design-pencil" },
  { icon: brush, name: "design-brush" },
  { icon: paint, name: "design-paint" },
  { icon: palette, name: "design-palette" },
  { icon: colorSwatch, name: "design-color-swatch" },
  { icon: colorFilter, name: "design-color-filter" },
  { icon: contrast, name: "design-contrast" },
  { icon: crop, name: "design-crop" },
  { icon: cropLandscape, name: "design-crop-landscape" },
  { icon: cropPortrait, name: "design-crop-portrait" },
  { icon: vector, name: "design-vector" },
  { icon: vectorBezier, name: "design-vector-bezier" },
  { icon: vectorBezier2, name: "design-vector-bezier2" },
  { icon: vectorTriangle, name: "design-vector-triangle" },
  { icon: frame, name: "design-frame" },
  { icon: artboard, name: "design-artboard" },
  { icon: layersLinked, name: "design-layers-linked" },
  { icon: layersUnion, name: "design-layers-union" },
  { icon: layersIntersect, name: "design-layers-intersect" },
  { icon: layersSubtract, name: "design-layers-subtract" },
  { icon: blendMode, name: "design-blend-mode" },
  { icon: gridPattern, name: "design-grid-pattern" },
  { icon: ruler, name: "design-ruler" },
  { icon: shape, name: "design-shape" },
  { icon: shape2, name: "design-shape2" },
  { icon: shape3, name: "design-shape3" },
  { icon: flipHorizontal, name: "design-flip-horizontal" },
  { icon: flipVertical, name: "design-flip-vertical" },
  { icon: rotate, name: "design-rotate" },
];

const filledIcons = [
  { icon: pencilFilled, name: "design-pencil-filled" },
  { icon: brushFilled, name: "design-brush-filled" },
  { icon: paintFilled, name: "design-paint-filled" },
  { icon: paletteFilled, name: "design-palette-filled" },
  { icon: colorSwatchFilled, name: "design-color-swatch-filled" },
  { icon: colorFilterFilled, name: "design-color-filter-filled" },
  { icon: contrastFilled, name: "design-contrast-filled" },
  { icon: cropFilled, name: "design-crop-filled" },
  { icon: cropLandscapeFilled, name: "design-crop-landscape-filled" },
  { icon: cropPortraitFilled, name: "design-crop-portrait-filled" },
  { icon: vectorFilled, name: "design-vector-filled" },
  { icon: vectorBezierFilled, name: "design-vector-bezier-filled" },
  { icon: vectorBezier2Filled, name: "design-vector-bezier2-filled" },
  { icon: vectorTriangleFilled, name: "design-vector-triangle-filled" },
  { icon: frameFilled, name: "design-frame-filled" },
  { icon: artboardFilled, name: "design-artboard-filled" },
  { icon: layersLinkedFilled, name: "design-layers-linked-filled" },
  { icon: layersUnionFilled, name: "design-layers-union-filled" },
  { icon: layersIntersectFilled, name: "design-layers-intersect-filled" },
  { icon: layersSubtractFilled, name: "design-layers-subtract-filled" },
  { icon: blendModeFilled, name: "design-blend-mode-filled" },
  { icon: gridPatternFilled, name: "design-grid-pattern-filled" },
  { icon: rulerFilled, name: "design-ruler-filled" },
  { icon: shapeFilled, name: "design-shape-filled" },
  { icon: shape2Filled, name: "design-shape2-filled" },
  { icon: shape3Filled, name: "design-shape3-filled" },
  { icon: flipHorizontalFilled, name: "design-flip-horizontal-filled" },
  { icon: flipVerticalFilled, name: "design-flip-vertical-filled" },
  { icon: rotateFilled, name: "design-rotate-filled" },
];

describe("design icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("design");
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

describe("design icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("design");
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
