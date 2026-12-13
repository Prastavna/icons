import { describe, expect, test } from "vite-plus/test";
import {
  bold,
  italic,
  underline,
  strikethrough,
  alignLeft,
  alignCenter,
  alignRight,
  alignJustify,
  blockquote,
  heading,
  indentIncrease,
  indentDecrease,
  highlight,
  subscript,
  superscript,
  pilcrow,
  typography,
  textSize,
  letterCase,
  listNumbers,
  listCheck,
  markdown,
  lineHeight,
  textWrap,
  textColor,
  clearFormatting,
  quote,
  baseline,
  textRecognition,
  forms,
  boldFilled,
  italicFilled,
  underlineFilled,
  strikethroughFilled,
  alignLeftFilled,
  alignCenterFilled,
  alignRightFilled,
  alignJustifyFilled,
  blockquoteFilled,
  headingFilled,
  indentIncreaseFilled,
  indentDecreaseFilled,
  highlightFilled,
  subscriptFilled,
  superscriptFilled,
  pilcrowFilled,
  typographyFilled,
  textSizeFilled,
  letterCaseFilled,
  listNumbersFilled,
  listCheckFilled,
  markdownFilled,
  lineHeightFilled,
  textWrapFilled,
  textColorFilled,
  clearFormattingFilled,
  quoteFilled,
  baselineFilled,
  textRecognitionFilled,
  formsFilled,
} from "../../src/icons/editor/index.ts";

const outlineIcons = [
  { icon: bold, name: "editor-bold" },
  { icon: italic, name: "editor-italic" },
  { icon: underline, name: "editor-underline" },
  { icon: strikethrough, name: "editor-strikethrough" },
  { icon: alignLeft, name: "editor-align-left" },
  { icon: alignCenter, name: "editor-align-center" },
  { icon: alignRight, name: "editor-align-right" },
  { icon: alignJustify, name: "editor-align-justify" },
  { icon: blockquote, name: "editor-blockquote" },
  { icon: heading, name: "editor-heading" },
  { icon: indentIncrease, name: "editor-indent-increase" },
  { icon: indentDecrease, name: "editor-indent-decrease" },
  { icon: highlight, name: "editor-highlight" },
  { icon: subscript, name: "editor-subscript" },
  { icon: superscript, name: "editor-superscript" },
  { icon: pilcrow, name: "editor-pilcrow" },
  { icon: typography, name: "editor-typography" },
  { icon: textSize, name: "editor-text-size" },
  { icon: letterCase, name: "editor-letter-case" },
  { icon: listNumbers, name: "editor-list-numbers" },
  { icon: listCheck, name: "editor-list-check" },
  { icon: markdown, name: "editor-markdown" },
  { icon: lineHeight, name: "editor-line-height" },
  { icon: textWrap, name: "editor-text-wrap" },
  { icon: textColor, name: "editor-text-color" },
  { icon: clearFormatting, name: "editor-clear-formatting" },
  { icon: quote, name: "editor-quote" },
  { icon: baseline, name: "editor-baseline" },
  { icon: textRecognition, name: "editor-text-recognition" },
  { icon: forms, name: "editor-forms" },
];

const filledIcons = [
  { icon: boldFilled, name: "editor-bold-filled" },
  { icon: italicFilled, name: "editor-italic-filled" },
  { icon: underlineFilled, name: "editor-underline-filled" },
  { icon: strikethroughFilled, name: "editor-strikethrough-filled" },
  { icon: alignLeftFilled, name: "editor-align-left-filled" },
  { icon: alignCenterFilled, name: "editor-align-center-filled" },
  { icon: alignRightFilled, name: "editor-align-right-filled" },
  { icon: alignJustifyFilled, name: "editor-align-justify-filled" },
  { icon: blockquoteFilled, name: "editor-blockquote-filled" },
  { icon: headingFilled, name: "editor-heading-filled" },
  { icon: indentIncreaseFilled, name: "editor-indent-increase-filled" },
  { icon: indentDecreaseFilled, name: "editor-indent-decrease-filled" },
  { icon: highlightFilled, name: "editor-highlight-filled" },
  { icon: subscriptFilled, name: "editor-subscript-filled" },
  { icon: superscriptFilled, name: "editor-superscript-filled" },
  { icon: pilcrowFilled, name: "editor-pilcrow-filled" },
  { icon: typographyFilled, name: "editor-typography-filled" },
  { icon: textSizeFilled, name: "editor-text-size-filled" },
  { icon: letterCaseFilled, name: "editor-letter-case-filled" },
  { icon: listNumbersFilled, name: "editor-list-numbers-filled" },
  { icon: listCheckFilled, name: "editor-list-check-filled" },
  { icon: markdownFilled, name: "editor-markdown-filled" },
  { icon: lineHeightFilled, name: "editor-line-height-filled" },
  { icon: textWrapFilled, name: "editor-text-wrap-filled" },
  { icon: textColorFilled, name: "editor-text-color-filled" },
  { icon: clearFormattingFilled, name: "editor-clear-formatting-filled" },
  { icon: quoteFilled, name: "editor-quote-filled" },
  { icon: baselineFilled, name: "editor-baseline-filled" },
  { icon: textRecognitionFilled, name: "editor-text-recognition-filled" },
  { icon: formsFilled, name: "editor-forms-filled" },
];

describe("editor icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("editor");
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

describe("editor icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("editor");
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
