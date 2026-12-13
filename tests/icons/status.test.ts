import { describe, expect, test } from "vite-plus/test";
import {
  circleCheck,
  circleX,
  alertCircle,
  squareCheck,
  squareX,
  circleDot,
  ban,
  bellRinging,
  loader2,
  progress,
  moodSmile,
  moodSad,
  moodNeutral,
  sparkles,
  exclamationCircle,
  clockCheck,
  circleCheckFilled,
  circleXFilled,
  alertCircleFilled,
  squareCheckFilled,
  squareXFilled,
  circleDotFilled,
  banFilled,
  bellRingingFilled,
  loader2Filled,
  progressFilled,
  moodSmileFilled,
  moodSadFilled,
  moodNeutralFilled,
  sparklesFilled,
  exclamationCircleFilled,
  clockCheckFilled,
} from "../../src/icons/status/index.ts";

const outlineIcons = [
  { icon: circleCheck, name: "status-circle-check" },
  { icon: circleX, name: "status-circle-x" },
  { icon: alertCircle, name: "status-alert-circle" },
  { icon: squareCheck, name: "status-square-check" },
  { icon: squareX, name: "status-square-x" },
  { icon: circleDot, name: "status-circle-dot" },
  { icon: ban, name: "status-ban" },
  { icon: bellRinging, name: "status-bell-ringing" },
  { icon: loader2, name: "status-loader2" },
  { icon: progress, name: "status-progress" },
  { icon: moodSmile, name: "status-mood-smile" },
  { icon: moodSad, name: "status-mood-sad" },
  { icon: moodNeutral, name: "status-mood-neutral" },
  { icon: sparkles, name: "status-sparkles" },
  { icon: exclamationCircle, name: "status-exclamation-circle" },
  { icon: clockCheck, name: "status-clock-check" },
];

const filledIcons = [
  { icon: circleCheckFilled, name: "status-circle-check-filled" },
  { icon: circleXFilled, name: "status-circle-x-filled" },
  { icon: alertCircleFilled, name: "status-alert-circle-filled" },
  { icon: squareCheckFilled, name: "status-square-check-filled" },
  { icon: squareXFilled, name: "status-square-x-filled" },
  { icon: circleDotFilled, name: "status-circle-dot-filled" },
  { icon: banFilled, name: "status-ban-filled" },
  { icon: bellRingingFilled, name: "status-bell-ringing-filled" },
  { icon: loader2Filled, name: "status-loader2-filled" },
  { icon: progressFilled, name: "status-progress-filled" },
  { icon: moodSmileFilled, name: "status-mood-smile-filled" },
  { icon: moodSadFilled, name: "status-mood-sad-filled" },
  { icon: moodNeutralFilled, name: "status-mood-neutral-filled" },
  { icon: sparklesFilled, name: "status-sparkles-filled" },
  { icon: exclamationCircleFilled, name: "status-exclamation-circle-filled" },
  { icon: clockCheckFilled, name: "status-clock-check-filled" },
];

describe("status icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("status");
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

describe("status icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("status");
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
