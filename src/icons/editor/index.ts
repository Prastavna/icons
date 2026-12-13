// SVG paths sourced from Tabler Icons (https://tabler.io/icons) — MIT License
import { createIcon } from "../../core/create-icon.ts";

export const bold = createIcon({
  name: "editor-bold",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M7 5h6a3.5 3.5 0 0 1 0 7h-6l0 -7"/><path d="M13 12h1a3.5 3.5 0 0 1 0 7h-7v-7"/>',
});

export const boldFilled = createIcon({
  name: "editor-bold-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M7 5h6a3.5 3.5 0 0 1 0 7h-6l0 -7" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 12h1a3.5 3.5 0 0 1 0 7h-7v-7" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const italic = createIcon({
  name: "editor-italic",
  category: "editor",
  variant: "outline",
  svgContent: '<path d="M11 5l6 0"/><path d="M7 19l6 0"/><path d="M14 5l-4 14"/>',
});

export const italicFilled = createIcon({
  name: "editor-italic-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M11 5l6 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 19l6 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 5l-4 14" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const underline = createIcon({
  name: "editor-underline",
  category: "editor",
  variant: "outline",
  svgContent: '<path d="M7 5v5a5 5 0 0 0 10 0v-5"/><path d="M5 19h14"/>',
});

export const underlineFilled = createIcon({
  name: "editor-underline-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M7 5v5a5 5 0 0 0 10 0v-5" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 19h14" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const strikethrough = createIcon({
  name: "editor-strikethrough",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M5 12l14 0"/><path d="M16 6.5a4 2 0 0 0 -4 -1.5h-1a3.5 3.5 0 0 0 0 7h2a3.5 3.5 0 0 1 0 7h-1.5a4 2 0 0 1 -4 -1.5"/>',
});

export const strikethroughFilled = createIcon({
  name: "editor-strikethrough-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M5 12l14 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 6.5a4 2 0 0 0 -4 -1.5h-1a3.5 3.5 0 0 0 0 7h2a3.5 3.5 0 0 1 0 7h-1.5a4 2 0 0 1 -4 -1.5" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const alignLeft = createIcon({
  name: "editor-align-left",
  category: "editor",
  variant: "outline",
  svgContent: '<path d="M4 6l16 0"/><path d="M4 12l10 0"/><path d="M4 18l14 0"/>',
});

export const alignLeftFilled = createIcon({
  name: "editor-align-left-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M4 6l16 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 12l10 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 18l14 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const alignCenter = createIcon({
  name: "editor-align-center",
  category: "editor",
  variant: "outline",
  svgContent: '<path d="M4 6l16 0"/><path d="M8 12l8 0"/><path d="M6 18l12 0"/>',
});

export const alignCenterFilled = createIcon({
  name: "editor-align-center-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M4 6l16 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 12l8 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 18l12 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const alignRight = createIcon({
  name: "editor-align-right",
  category: "editor",
  variant: "outline",
  svgContent: '<path d="M4 6l16 0"/><path d="M10 12l10 0"/><path d="M6 18l14 0"/>',
});

export const alignRightFilled = createIcon({
  name: "editor-align-right-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M4 6l16 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 12l10 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 18l14 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const alignJustify = createIcon({
  name: "editor-align-justify",
  category: "editor",
  variant: "outline",
  svgContent: '<path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l10 0"/>',
});

export const alignJustifyFilled = createIcon({
  name: "editor-align-justify-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M4 6l16 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 12l16 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 18l10 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const blockquote = createIcon({
  name: "editor-blockquote",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M6 15h15"/><path d="M21 19h-15"/><path d="M15 11h6"/><path d="M21 7h-6"/><path d="M9 9h1a1 1 0 1 1 -1 1v-2.5a2 2 0 0 1 2 -2"/><path d="M3 9h1a1 1 0 1 1 -1 1v-2.5a2 2 0 0 1 2 -2"/>',
});

export const blockquoteFilled = createIcon({
  name: "editor-blockquote-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M6 15h15" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 19h-15" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 11h6" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 7h-6" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 9h1a1 1 0 1 1 -1 1v-2.5a2 2 0 0 1 2 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 9h1a1 1 0 1 1 -1 1v-2.5a2 2 0 0 1 2 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const heading = createIcon({
  name: "editor-heading",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M7 12h10"/><path d="M7 5v14"/><path d="M17 5v14"/><path d="M15 19h4"/><path d="M15 5h4"/><path d="M5 19h4"/><path d="M5 5h4"/>',
});

export const headingFilled = createIcon({
  name: "editor-heading-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M7 12h10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 5v14" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 5v14" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 19h4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 5h4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 19h4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 5h4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const indentIncrease = createIcon({
  name: "editor-indent-increase",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M20 6l-11 0"/><path d="M20 12l-7 0"/><path d="M20 18l-11 0"/><path d="M4 8l4 4l-4 4"/>',
});

export const indentIncreaseFilled = createIcon({
  name: "editor-indent-increase-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M20 6l-11 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 12l-7 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 18l-11 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 8l4 4l-4 4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const indentDecrease = createIcon({
  name: "editor-indent-decrease",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M20 6l-7 0"/><path d="M20 12l-9 0"/><path d="M20 18l-7 0"/><path d="M8 8l-4 4l4 4"/>',
});

export const indentDecreaseFilled = createIcon({
  name: "editor-indent-decrease-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M20 6l-7 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 12l-9 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 18l-7 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 8l-4 4l4 4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const highlight = createIcon({
  name: "editor-highlight",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M3 19h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M12.5 5.5l4 4"/><path d="M4.5 13.5l4 4"/><path d="M21 15v4h-8l4 -4l4 0"/>',
});

export const highlightFilled = createIcon({
  name: "editor-highlight-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M7 20h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 .293 -.707l.793 -.793l5.414 5.414l-.793 .793a1 1 0 0 1 -.707 .293zm-2.5 -7.914l6.586 -6.586l5.414 5.414l-6.586 6.586l-5.414 -5.414zm8 -8l.293 -.293a3.828 3.828 0 0 1 5.414 5.414l-.293 .293l-5.414 -5.414zm9.5 10.914v4a1 1 0 0 1 -1 1h-8a1 1 0 0 1 -.707 -1.707l4 -4a1 1 0 0 1 .707 -.293h4a1 1 0 0 1 1 1z"/>',
});

export const subscript = createIcon({
  name: "editor-subscript",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M5 7l8 10m-8 0l8 -10"/><path d="M21 20h-4l3.5 -4a1.73 1.73 0 0 0 -3.5 -2"/>',
});

export const subscriptFilled = createIcon({
  name: "editor-subscript-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M5 7l8 10m-8 0l8 -10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 20h-4l3.5 -4a1.73 1.73 0 0 0 -3.5 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const superscript = createIcon({
  name: "editor-superscript",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M5 7l8 10m-8 0l8 -10"/><path d="M21 11h-4l3.5 -4a1.73 1.73 0 0 0 -3.5 -2"/>',
});

export const superscriptFilled = createIcon({
  name: "editor-superscript-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M5 7l8 10m-8 0l8 -10" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 11h-4l3.5 -4a1.73 1.73 0 0 0 -3.5 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const pilcrow = createIcon({
  name: "editor-pilcrow",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M13 4v16"/><path d="M17 4v16"/><path d="M19 4h-9.5a4.5 4.5 0 0 0 0 9h3.5"/>',
});

export const pilcrowFilled = createIcon({
  name: "editor-pilcrow-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M13 4v16" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 4v16" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 4h-9.5a4.5 4.5 0 0 0 0 9h3.5" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const typography = createIcon({
  name: "editor-typography",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M4 20l3 0"/><path d="M14 20l7 0"/><path d="M6.9 15l6.9 0"/><path d="M10.2 6.3l5.8 13.7"/><path d="M5 20l6 -16l2 0l7 16"/>',
});

export const typographyFilled = createIcon({
  name: "editor-typography-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M4 20l3 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 20l7 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.9 15l6.9 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.2 6.3l5.8 13.7" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 20l6 -16l2 0l7 16" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const textSize = createIcon({
  name: "editor-text-size",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M3 7v-2h13v2"/><path d="M10 5v14"/><path d="M12 19h-4"/><path d="M15 13v-1h6v1"/><path d="M18 12v7"/><path d="M17 19h2"/>',
});

export const textSizeFilled = createIcon({
  name: "editor-text-size-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M3 7v-2h13v2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 5v14" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 19h-4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 13v-1h6v1" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 12v7" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 19h2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const letterCase = createIcon({
  name: "editor-letter-case",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M14 15.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0"/><path d="M3 19v-10.5a3.5 3.5 0 0 1 7 0v10.5"/><path d="M3 13h7"/><path d="M21 12v7"/>',
});

export const letterCaseFilled = createIcon({
  name: "editor-letter-case-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M14 15.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 19v-10.5a3.5 3.5 0 0 1 7 0v10.5" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 13h7" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 12v7" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const listNumbers = createIcon({
  name: "editor-list-numbers",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M11 6h9"/><path d="M11 12h9"/><path d="M12 18h8"/><path d="M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4"/><path d="M6 10v-6l-2 2"/>',
});

export const listNumbersFilled = createIcon({
  name: "editor-list-numbers-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M11 6h9" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 12h9" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 18h8" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10v-6l-2 2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const listCheck = createIcon({
  name: "editor-list-check",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M3.5 5.5l1.5 1.5l2.5 -2.5"/><path d="M3.5 11.5l1.5 1.5l2.5 -2.5"/><path d="M3.5 17.5l1.5 1.5l2.5 -2.5"/><path d="M11 6l9 0"/><path d="M11 12l9 0"/><path d="M11 18l9 0"/>',
});

export const listCheckFilled = createIcon({
  name: "editor-list-check-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M8.207 3.793a1 1 0 0 1 0 1.414l-2.5 2.5a1 1 0 0 1 -1.414 0l-1.5 -1.5a1 1 0 0 1 1.414 -1.414l.793 .793l1.793 -1.793a1 1 0 0 1 1.414 0"/><path d="M8.207 9.793a1 1 0 0 1 0 1.414l-2.5 2.5a1 1 0 0 1 -1.414 0l-1.5 -1.5a1 1 0 0 1 1.414 -1.414l.793 .793l1.793 -1.793a1 1 0 0 1 1.414 0"/><path d="M8.207 15.793a1 1 0 0 1 0 1.414l-2.5 2.5a1 1 0 0 1 -1.414 0l-1.5 -1.5a1 1 0 0 1 1.414 -1.414l.793 .793l1.793 -1.793a1 1 0 0 1 1.414 0"/><path d="M21 6a1 1 0 0 1 -1 1h-9a1 1 0 0 1 0 -2h9a1 1 0 0 1 1 1"/><path d="M21 12a1 1 0 0 1 -1 1h-9a1 1 0 0 1 0 -2h9a1 1 0 0 1 1 1"/><path d="M21 18a1 1 0 0 1 -1 1h-9a1 1 0 0 1 0 -2h9a1 1 0 0 1 1 1"/>',
});

export const markdown = createIcon({
  name: "editor-markdown",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10"/><path d="M7 15v-6l2 2l2 -2v6"/><path d="M14 13l2 2l2 -2m-2 2v-6"/>',
});

export const markdownFilled = createIcon({
  name: "editor-markdown-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M2 7a3 3 0 0 1 3 -3h14a3 3 0 0 1 3 3v10a3 3 0 0 1 -3 3h-14a3 3 0 0 1 -3 -3v-10zm4 2v6a1 1 0 0 0 2 0v-3.586l.293 .293a1 1 0 0 0 1.414 0l.293 -.293v3.586a1 1 0 0 0 2 0v-6a1 1 0 0 0 -1.707 -.707l-1.293 1.293l-1.293 -1.293a1 1 0 0 0 -1.707 .707zm9 3.586l-.293 -.293a1 1 0 0 0 -1.414 1.414l1.997 1.997a1.006 1.006 0 0 0 .032 .031a.997 .997 0 0 0 1.356 0a1.006 1.006 0 0 0 .032 -.031l1.997 -1.997a1 1 0 0 0 -1.414 -1.414l-.293 .293v-3.586a1 1 0 0 0 -2 0v3.586z"/>',
});

export const lineHeight = createIcon({
  name: "editor-line-height",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M3 8l3 -3l3 3"/><path d="M3 16l3 3l3 -3"/><path d="M6 5l0 14"/><path d="M13 6l7 0"/><path d="M13 12l7 0"/><path d="M13 18l7 0"/>',
});

export const lineHeightFilled = createIcon({
  name: "editor-line-height-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M3 8l3 -3l3 3" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 16l3 3l3 -3" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5l0 14" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 6l7 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 12l7 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 18l7 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const textWrap = createIcon({
  name: "editor-text-wrap",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M4 6l16 0"/><path d="M4 18l5 0"/><path d="M4 12h13a3 3 0 0 1 0 6h-4l2 -2m0 4l-2 -2"/>',
});

export const textWrapFilled = createIcon({
  name: "editor-text-wrap-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M4 6l16 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 18l5 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 12h13a3 3 0 0 1 0 6h-4l2 -2m0 4l-2 -2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const textColor = createIcon({
  name: "editor-text-color",
  category: "editor",
  variant: "outline",
  svgContent: '<path d="M9 15v-7a3 3 0 0 1 6 0v7"/><path d="M9 11h6"/><path d="M5 19h14"/>',
});

export const textColorFilled = createIcon({
  name: "editor-text-color-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M9 15v-7a3 3 0 0 1 6 0v7" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 11h6" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 19h14" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const clearFormatting = createIcon({
  name: "editor-clear-formatting",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M17 15l4 4m0 -4l-4 4"/><path d="M7 6v-1h11v1"/><path d="M7 19l4 0"/><path d="M13 5l-4 14"/>',
});

export const clearFormattingFilled = createIcon({
  name: "editor-clear-formatting-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M17 15l4 4m0 -4l-4 4" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 6v-1h11v1" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 19l4 0" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 5l-4 14" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const quote = createIcon({
  name: "editor-quote",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M10 11h-4a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v6c0 2.667 -1.333 4.333 -4 5"/><path d="M19 11h-4a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v6c0 2.667 -1.333 4.333 -4 5"/>',
});

export const quoteFilled = createIcon({
  name: "editor-quote-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M9 5a2 2 0 0 1 2 2v6c0 3.13 -1.65 5.193 -4.757 5.97a1 1 0 1 1 -.486 -1.94c2.227 -.557 3.243 -1.827 3.243 -4.03v-1h-3a2 2 0 0 1 -1.995 -1.85l-.005 -.15v-3a2 2 0 0 1 2 -2z"/><path d="M18 5a2 2 0 0 1 2 2v6c0 3.13 -1.65 5.193 -4.757 5.97a1 1 0 1 1 -.486 -1.94c2.227 -.557 3.243 -1.827 3.243 -4.03v-1h-3a2 2 0 0 1 -1.995 -1.85l-.005 -.15v-3a2 2 0 0 1 2 -2z"/>',
});

export const baseline = createIcon({
  name: "editor-baseline",
  category: "editor",
  variant: "outline",
  svgContent: '<path d="M4 20h16"/><path d="M8 16v-8a4 4 0 1 1 8 0v8"/><path d="M8 10h8"/>',
});

export const baselineFilled = createIcon({
  name: "editor-baseline-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M4 20h16" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 16v-8a4 4 0 1 1 8 0v8" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 10h8" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const textRecognition = createIcon({
  name: "editor-text-recognition",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M4 8v-2a2 2 0 0 1 2 -2h2"/><path d="M4 16v2a2 2 0 0 0 2 2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M16 20h2a2 2 0 0 0 2 -2v-2"/><path d="M12 16v-7"/><path d="M9 9h6"/>',
});

export const textRecognitionFilled = createIcon({
  name: "editor-text-recognition-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M4 8v-2a2 2 0 0 1 2 -2h2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 16v2a2 2 0 0 0 2 2h2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 4h2a2 2 0 0 1 2 2v2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 20h2a2 2 0 0 0 2 -2v-2" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 16v-7" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 9h6" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const forms = createIcon({
  name: "editor-forms",
  category: "editor",
  variant: "outline",
  svgContent:
    '<path d="M12 3a3 3 0 0 0 -3 3v12a3 3 0 0 0 3 3"/><path d="M6 3a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3"/><path d="M13 7h7a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-7"/><path d="M5 7h-1a1 1 0 0 0 -1 1v8a1 1 0 0 0 1 1h1"/><path d="M17 12h.01"/><path d="M13 12h.01"/>',
});

export const formsFilled = createIcon({
  name: "editor-forms-filled",
  category: "editor",
  variant: "filled",
  svgContent:
    '<path d="M12 3a3 3 0 0 0 -3 3v12a3 3 0 0 0 3 3" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 3a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 7h7a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-7" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 7h-1a1 1 0 0 0 -1 1v8a1 1 0 0 0 1 1h1" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 12h.01" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 12h.01" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
});
