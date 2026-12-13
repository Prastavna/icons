import { describe, expect, test } from "vite-plus/test";
import {
  handClick,
  handStop,
  handGrab,
  handMove,
  handFinger,
  handTwoFingers,
  handLittleFinger,
  handRingFinger,
  handLoveYou,
  thumbUp,
  thumbDown,
  click,
  dragDrop,
  swipe,
  swipeLeft,
  swipeRight,
  swipeUp,
  swipeDown,
  peace,
  handClickFilled,
  handStopFilled,
  handGrabFilled,
  handMoveFilled,
  handFingerFilled,
  handTwoFingersFilled,
  handLittleFingerFilled,
  handRingFingerFilled,
  handLoveYouFilled,
  thumbUpFilled,
  thumbDownFilled,
  clickFilled,
  dragDropFilled,
  swipeFilled,
  swipeLeftFilled,
  swipeRightFilled,
  swipeUpFilled,
  swipeDownFilled,
  peaceFilled,
} from "../../src/icons/gestures/index.ts";

const outlineIcons = [
  { icon: handClick, name: "gesture-hand-click" },
  { icon: handStop, name: "gesture-hand-stop" },
  { icon: handGrab, name: "gesture-hand-grab" },
  { icon: handMove, name: "gesture-hand-move" },
  { icon: handFinger, name: "gesture-hand-finger" },
  { icon: handTwoFingers, name: "gesture-hand-two-fingers" },
  { icon: handLittleFinger, name: "gesture-hand-little-finger" },
  { icon: handRingFinger, name: "gesture-hand-ring-finger" },
  { icon: handLoveYou, name: "gesture-hand-love-you" },
  { icon: thumbUp, name: "gesture-thumb-up" },
  { icon: thumbDown, name: "gesture-thumb-down" },
  { icon: click, name: "gesture-click" },
  { icon: dragDrop, name: "gesture-drag-drop" },
  { icon: swipe, name: "gesture-swipe" },
  { icon: swipeLeft, name: "gesture-swipe-left" },
  { icon: swipeRight, name: "gesture-swipe-right" },
  { icon: swipeUp, name: "gesture-swipe-up" },
  { icon: swipeDown, name: "gesture-swipe-down" },
  { icon: peace, name: "gesture-peace" },
];

const filledIcons = [
  { icon: handClickFilled, name: "gesture-hand-click-filled" },
  { icon: handStopFilled, name: "gesture-hand-stop-filled" },
  { icon: handGrabFilled, name: "gesture-hand-grab-filled" },
  { icon: handMoveFilled, name: "gesture-hand-move-filled" },
  { icon: handFingerFilled, name: "gesture-hand-finger-filled" },
  { icon: handTwoFingersFilled, name: "gesture-hand-two-fingers-filled" },
  { icon: handLittleFingerFilled, name: "gesture-hand-little-finger-filled" },
  { icon: handRingFingerFilled, name: "gesture-hand-ring-finger-filled" },
  { icon: handLoveYouFilled, name: "gesture-hand-love-you-filled" },
  { icon: thumbUpFilled, name: "gesture-thumb-up-filled" },
  { icon: thumbDownFilled, name: "gesture-thumb-down-filled" },
  { icon: clickFilled, name: "gesture-click-filled" },
  { icon: dragDropFilled, name: "gesture-drag-drop-filled" },
  { icon: swipeFilled, name: "gesture-swipe-filled" },
  { icon: swipeLeftFilled, name: "gesture-swipe-left-filled" },
  { icon: swipeRightFilled, name: "gesture-swipe-right-filled" },
  { icon: swipeUpFilled, name: "gesture-swipe-up-filled" },
  { icon: swipeDownFilled, name: "gesture-swipe-down-filled" },
  { icon: peaceFilled, name: "gesture-peace-filled" },
];

describe("gesture icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("gesture");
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

describe("gesture icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("gesture");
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
