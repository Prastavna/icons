// SVG paths sourced from Tabler Icons (https://tabler.io/icons) — MIT License
import { createIcon } from "../../core/create-icon.ts";

export const pencil = createIcon({
  name: "design-pencil",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/>',
});

export const pencilFilled = createIcon({
  name: "design-pencil-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M12.085 6.5l5.415 5.415l-8.793 8.792a1 1 0 0 1 -.707 .293h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 .293 -.707zm5.406 -2.698a3.828 3.828 0 0 1 1.716 6.405l-.292 .293l-5.415 -5.415l.293 -.292a3.83 3.83 0 0 1 3.698 -.991"/>',
});

export const brush = createIcon({
  name: "design-brush",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M3 21v-4a4 4 0 1 1 4 4h-4"/><path d="M21 3a16 16 0 0 0 -12.8 10.2"/><path d="M21 3a16 16 0 0 1 -10.2 12.8"/><path d="M10.6 9a9 9 0 0 1 4.4 4.4"/>',
});

export const brushFilled = createIcon({
  name: "design-brush-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M3 21v-4a4 4 0 1 1 4 4h-4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 3a16 16 0 0 0 -12.8 10.2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 3a16 16 0 0 1 -10.2 12.8" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.6 9a9 9 0 0 1 4.4 4.4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const paint = createIcon({
  name: "design-paint",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M5 5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -2"/><path d="M19 6h1a2 2 0 0 1 2 2a5 5 0 0 1 -5 5l-5 0v2"/><path d="M10 16a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -4"/>',
});

export const paintFilled = createIcon({
  name: "design-paint-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M17 2a3 3 0 0 1 2.995 2.824l.005 .176a3 3 0 0 1 3 3a6 6 0 0 1 -5.775 5.996l-.225 .004h-4l.15 .005a2 2 0 0 1 1.844 1.838l.006 .157v4a2 2 0 0 1 -1.85 1.995l-.15 .005h-2a2 2 0 0 1 -1.995 -1.85l-.005 -.15v-4a2 2 0 0 1 1.85 -1.995l.15 -.005v-1a1 1 0 0 1 .883 -.993l.117 -.007h5a4 4 0 0 0 4 -4a1 1 0 0 0 -.883 -.993l-.117 -.007l-.005 .176a3 3 0 0 1 -2.819 2.819l-.176 .005h-10a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-2a3 3 0 0 1 2.824 -2.995l.176 -.005h10z"/>',
});

export const palette = createIcon({
  name: "design-palette",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"/><path d="M7.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M11.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M15.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
});

export const paletteFilled = createIcon({
  name: "design-palette-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M12 2c5.498 0 10 4.002 10 9c0 1.351 -.6 2.64 -1.654 3.576c-1.03 .914 -2.412 1.424 -3.846 1.424h-2.516a1 1 0 0 0 -.5 1.875a1 1 0 0 1 .194 .14a2.3 2.3 0 0 1 -1.597 3.99l-.156 -.009l.068 .004l-.273 -.004c-5.3 -.146 -9.57 -4.416 -9.716 -9.716l-.004 -.28c0 -5.523 4.477 -10 10 -10m-3.5 6.5a2 2 0 0 0 -1.995 1.85l-.005 .15a2 2 0 1 0 2 -2m8 0a2 2 0 0 0 -1.995 1.85l-.005 .15a2 2 0 1 0 2 -2m-4 -3a2 2 0 0 0 -1.995 1.85l-.005 .15a2 2 0 1 0 2 -2"/>',
});

export const colorSwatch = createIcon({
  name: "design-color-swatch",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M19 3h-4a2 2 0 0 0 -2 2v12a4 4 0 0 0 8 0v-12a2 2 0 0 0 -2 -2"/><path d="M13 7.35l-2 -2a2 2 0 0 0 -2.828 0l-2.828 2.828a2 2 0 0 0 0 2.828l9 9"/><path d="M7.3 13h-2.3a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h12"/><path d="M17 17l0 .01"/>',
});

export const colorSwatchFilled = createIcon({
  name: "design-color-swatch-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M19 3h-4a2 2 0 0 0 -2 2v12a4 4 0 0 0 8 0v-12a2 2 0 0 0 -2 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 7.35l-2 -2a2 2 0 0 0 -2.828 0l-2.828 2.828a2 2 0 0 0 0 2.828l9 9" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.3 13h-2.3a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h12" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 17l0 .01" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const colorFilter = createIcon({
  name: "design-color-filter",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M13.58 13.79c.27 .68 .42 1.43 .42 2.21c0 1.77 -.77 3.37 -2 4.46a5.93 5.93 0 0 1 -4 1.54c-3.31 0 -6 -2.69 -6 -6c0 -2.76 1.88 -5.1 4.42 -5.79"/><path d="M17.58 10.21c2.54 .69 4.42 3.03 4.42 5.79c0 3.31 -2.69 6 -6 6a5.93 5.93 0 0 1 -4 -1.54"/><path d="M6 8a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"/>',
});

export const colorFilterFilled = createIcon({
  name: "design-color-filter-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M13.58 13.79c.27 .68 .42 1.43 .42 2.21c0 1.77 -.77 3.37 -2 4.46a5.93 5.93 0 0 1 -4 1.54c-3.31 0 -6 -2.69 -6 -6c0 -2.76 1.88 -5.1 4.42 -5.79" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.58 10.21c2.54 .69 4.42 3.03 4.42 5.79c0 3.31 -2.69 6 -6 6a5.93 5.93 0 0 1 -4 -1.54" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 8a6 6 0 1 0 12 0a6 6 0 1 0 -12 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const contrast = createIcon({
  name: "design-contrast",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 17a5 5 0 0 0 0 -10v10"/>',
});

export const contrastFilled = createIcon({
  name: "design-contrast-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M17 3.34a10 10 0 1 1 -15 8.66l.005 -.324a10 10 0 0 1 14.995 -8.336m-9 1.732a8 8 0 0 0 4.001 14.928l-.001 -16a8 8 0 0 0 -4 1.072"/>',
});

export const crop = createIcon({
  name: "design-crop",
  category: "design",
  variant: "outline",
  svgContent: '<path d="M8 5v10a1 1 0 0 0 1 1h10"/><path d="M5 8h10a1 1 0 0 1 1 1v10"/>',
});

export const cropFilled = createIcon({
  name: "design-crop-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M8 5v10a1 1 0 0 0 1 1h10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 8h10a1 1 0 0 1 1 1v10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const cropLandscape = createIcon({
  name: "design-crop-landscape",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M4 8a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -8"/>',
});

export const cropLandscapeFilled = createIcon({
  name: "design-crop-landscape-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M18 5a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z"/>',
});

export const cropPortrait = createIcon({
  name: "design-crop-portrait",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M6 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -12"/>',
});

export const cropPortraitFilled = createIcon({
  name: "design-crop-portrait-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M16 3a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3z"/>',
});

export const vector = createIcon({
  name: "design-vector",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M3 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M17 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M17 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M3 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M5 7l0 10"/><path d="M19 7l0 10"/><path d="M7 5l10 0"/><path d="M7 19l10 0"/>',
});

export const vectorFilled = createIcon({
  name: "design-vector-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M3 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 7l0 10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 7l0 10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 5l10 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 19l10 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const vectorBezier = createIcon({
  name: "design-vector-bezier",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M3 15a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M17 15a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M10 7a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M10 8.5a6 6 0 0 0 -5 5.5"/><path d="M14 8.5a6 6 0 0 1 5 5.5"/><path d="M10 8l-6 0"/><path d="M20 8l-6 0"/><path d="M2 8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M20 8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
});

export const vectorBezierFilled = createIcon({
  name: "design-vector-bezier-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M3 15a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 15a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 7a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 8.5a6 6 0 0 0 -5 5.5" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 8.5a6 6 0 0 1 5 5.5" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 8l-6 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 8l-6 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const vectorBezier2 = createIcon({
  name: "design-vector-bezier2",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M3 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M17 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M7 5l7 0"/><path d="M10 19l7 0"/><path d="M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M7 5.5a5 6.5 0 0 1 5 6.5a5 6.5 0 0 0 5 6.5"/>',
});

export const vectorBezier2Filled = createIcon({
  name: "design-vector-bezier2-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M3 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 5l7 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 19l7 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 5.5a5 6.5 0 0 1 5 6.5a5 6.5 0 0 0 5 6.5" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const vectorTriangle = createIcon({
  name: "design-vector-triangle",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M10 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M3 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M17 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2"/><path d="M6.5 17.1l5 -9.1"/><path d="M17.5 17.1l-5 -9.1"/><path d="M7 19l10 0"/>',
});

export const vectorTriangleFilled = createIcon({
  name: "design-vector-triangle-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M10 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 17.1l5 -9.1" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.5 17.1l-5 -9.1" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 19l10 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const frame = createIcon({
  name: "design-frame",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M4 7l16 0"/><path d="M4 17l16 0"/><path d="M7 4l0 16"/><path d="M17 4l0 16"/>',
});

export const frameFilled = createIcon({
  name: "design-frame-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M4 7l16 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 17l16 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 4l0 16" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 4l0 16" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const artboard = createIcon({
  name: "design-artboard",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M8 9a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1l0 -6"/><path d="M3 8l1 0"/><path d="M3 16l1 0"/><path d="M8 3l0 1"/><path d="M16 3l0 1"/><path d="M20 8l1 0"/><path d="M20 16l1 0"/><path d="M8 20l0 1"/><path d="M16 20l0 1"/>',
});

export const artboardFilled = createIcon({
  name: "design-artboard-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M15 7h-6a2 2 0 0 0 -2 2v6a2 2 0 0 0 2 2h6a2 2 0 0 0 2 -2v-6a2 2 0 0 0 -2 -2z"/><path d="M4 7a1 1 0 0 1 .117 1.993l-.117 .007h-1a1 1 0 0 1 -.117 -1.993l.117 -.007h1z"/><path d="M4 15a1 1 0 0 1 .117 1.993l-.117 .007h-1a1 1 0 0 1 -.117 -1.993l.117 -.007h1z"/><path d="M8 2a1 1 0 0 1 .993 .883l.007 .117v1a1 1 0 0 1 -1.993 .117l-.007 -.117v-1a1 1 0 0 1 1 -1z"/><path d="M16 2a1 1 0 0 1 .993 .883l.007 .117v1a1 1 0 0 1 -1.993 .117l-.007 -.117v-1a1 1 0 0 1 1 -1z"/><path d="M21 7a1 1 0 0 1 .117 1.993l-.117 .007h-1a1 1 0 0 1 -.117 -1.993l.117 -.007h1z"/><path d="M21 15a1 1 0 0 1 .117 1.993l-.117 .007h-1a1 1 0 0 1 -.117 -1.993l.117 -.007h1z"/><path d="M8 19a1 1 0 0 1 .993 .883l.007 .117v1a1 1 0 0 1 -1.993 .117l-.007 -.117v-1a1 1 0 0 1 1 -1z"/><path d="M16 19a1 1 0 0 1 .993 .883l.007 .117v1a1 1 0 0 1 -1.993 .117l-.007 -.117v-1a1 1 0 0 1 1 -1z"/>',
});

export const layersLinked = createIcon({
  name: "design-layers-linked",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M19 8.268a2 2 0 0 1 1 1.732v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2h3"/><path d="M5 15.734a2 2 0 0 1 -1 -1.734v-8a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-3"/>',
});

export const layersLinkedFilled = createIcon({
  name: "design-layers-linked-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M19 8.268a2 2 0 0 1 1 1.732v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2h3" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 15.734a2 2 0 0 1 -1 -1.734v-8a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-3" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const layersUnion = createIcon({
  name: "design-layers-union",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M16 16v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2h2v-2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-2"/>',
});

export const layersUnionFilled = createIcon({
  name: "design-layers-union-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M17 17v1a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h1v-1a3 3 0 0 1 3 -3h8a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-1z"/>',
});

export const layersIntersect = createIcon({
  name: "design-layers-intersect",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M8 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8"/><path d="M4 10a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8"/>',
});

export const layersIntersectFilled = createIcon({
  name: "design-layers-intersect-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M8 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 10a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const layersSubtract = createIcon({
  name: "design-layers-subtract",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M8 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8"/><path d="M16 16v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2h2"/>',
});

export const layersSubtractFilled = createIcon({
  name: "design-layers-subtract-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M8 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 16v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2h2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const blendMode = createIcon({
  name: "design-blend-mode",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M8 9.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0"/><path d="M3 14.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0"/>',
});

export const blendModeFilled = createIcon({
  name: "design-blend-mode-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M8 9.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 14.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const gridPattern = createIcon({
  name: "design-grid-pattern",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12"/><path d="M10 8v8"/><path d="M14 8v8"/><path d="M8 10h8"/><path d="M8 14h8"/>',
});

export const gridPatternFilled = createIcon({
  name: "design-grid-pattern-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M18 3a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3zm-4 4a1 1 0 0 0 -1 1v1h-2v-1a1 1 0 0 0 -.883 -.993l-.117 -.007a1 1 0 0 0 -1 1v1h-1a1 1 0 0 0 -.993 .883l-.007 .117a1 1 0 0 0 1 1h1v2h-1a1 1 0 0 0 -.993 .883l-.007 .117a1 1 0 0 0 1 1h1v1a1 1 0 0 0 .883 .993l.117 .007a1 1 0 0 0 1 -1v-1h2v1a1 1 0 0 0 .883 .993l.117 .007a1 1 0 0 0 1 -1v-1h1a1 1 0 0 0 .993 -.883l.007 -.117a1 1 0 0 0 -1 -1h-1v-2h1a1 1 0 0 0 .993 -.883l.007 -.117a1 1 0 0 0 -1 -1h-1v-1a1 1 0 0 0 -.883 -.993zm-1 4v2h-2v-2z"/>',
});

export const ruler = createIcon({
  name: "design-ruler",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M5 4h14a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-7a1 1 0 0 0 -1 1v7a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1"/><path d="M4 8l2 0"/><path d="M4 12l3 0"/><path d="M4 16l2 0"/><path d="M8 4l0 2"/><path d="M12 4l0 3"/><path d="M16 4l0 2"/>',
});

export const rulerFilled = createIcon({
  name: "design-ruler-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M5 3h3v3c0 .27 .105 .52 .293 .71c.187 .18 .442 .29 .707 .29c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71v-3h2v4c0 .27 .105 .52 .293 .71c.187 .18 .442 .29 .707 .29c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71v-4h2v3c0 .27 .105 .52 .293 .71c.187 .18 .442 .29 .707 .29c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71v-3h1c.53 0 1.039 .21 1.414 .59c.375 .37 .586 .88 .586 1.41v5c0 .53 -.211 1.04 -.586 1.41c-.375 .38 -.884 .59 -1.414 .59h-7v7c0 .53 -.211 1.04 -.586 1.41c-.375 .38 -.884 .59 -1.414 .59h-5c-.53 0 -1.039 -.21 -1.414 -.59c-.375 -.37 -.586 -.88 -.586 -1.41v-1h3c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71c0 -.27 -.105 -.52 -.293 -.71c-.187 -.18 -.442 -.29 -.707 -.29h-3v-2h4c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71c0 -.27 -.105 -.52 -.293 -.71c-.187 -.18 -.442 -.29 -.707 -.29h-4v-2h3c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71c0 -.27 -.105 -.52 -.293 -.71c-.187 -.18 -.442 -.29 -.707 -.29h-3v-3c0 -.53 .211 -1.04 .586 -1.41c.375 -.38 .884 -.59 1.414 -.59z"/>',
});

export const shape = createIcon({
  name: "design-shape",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M3 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M3 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 7l0 10"/><path d="M7 5l10 0"/><path d="M7 19l10 0"/><path d="M19 7l0 10"/>',
});

export const shapeFilled = createIcon({
  name: "design-shape-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M3 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 7l0 10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 5l10 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 19l10 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 7l0 10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const shape2 = createIcon({
  name: "design-shape2",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M3 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M3 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M6.5 17.5l11 -11m-12.5 .5v10m14 -10v10"/>',
});

export const shape2Filled = createIcon({
  name: "design-shape2-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M3 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 17.5l11 -11m-12.5 .5v10m14 -10v10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const shape3 = createIcon({
  name: "design-shape3",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M3 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M3 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M7 5h10m-12 2v10m14 -10v10"/>',
});

export const shape3Filled = createIcon({
  name: "design-shape3-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M3 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 5h10m-12 2v10m14 -10v10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const flipHorizontal = createIcon({
  name: "design-flip-horizontal",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M12 3l0 18"/><path d="M16 7l0 10l5 0l-5 -10"/><path d="M8 7l0 10l-5 0l5 -10"/>',
});

export const flipHorizontalFilled = createIcon({
  name: "design-flip-horizontal-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M12 3l0 18" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 7l0 10l5 0l-5 -10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 7l0 10l-5 0l5 -10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const flipVertical = createIcon({
  name: "design-flip-vertical",
  category: "design",
  variant: "outline",
  svgContent:
    '<path d="M3 12l18 0"/><path d="M7 16l10 0l-10 5l0 -5"/><path d="M7 8l10 0l-10 -5l0 5"/>',
});

export const flipVerticalFilled = createIcon({
  name: "design-flip-vertical-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M3 12l18 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 16l10 0l-10 5l0 -5" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 8l10 0l-10 -5l0 5" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const rotate = createIcon({
  name: "design-rotate",
  category: "design",
  variant: "outline",
  svgContent: '<path d="M19.95 11a8 8 0 1 0 -.5 4m.5 5v-5h-5"/>',
});

export const rotateFilled = createIcon({
  name: "design-rotate-filled",
  category: "design",
  variant: "filled",
  svgContent:
    '<path d="M19.95 11a8 8 0 1 0 -.5 4m.5 5v-5h-5" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});
