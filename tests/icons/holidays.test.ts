import { describe, expect, test } from "vite-plus/test";
import {
  gift,
  giftCard,
  giftOpen,
  cake,
  cakeRoll,
  balloon,
  confetti,
  christmasTree,
  christmasBall,
  candle,
  calendarEvent,
  pumpkinScary,
  coffin,
  candy,
  eggCracked,
  eggs,
  snowflake,
  ghost,
  giftFilled,
  giftCardFilled,
  giftOpenFilled,
  cakeFilled,
  cakeRollFilled,
  balloonFilled,
  confettiFilled,
  christmasTreeFilled,
  christmasBallFilled,
  candleFilled,
  calendarEventFilled,
  pumpkinScaryFilled,
  coffinFilled,
  candyFilled,
  eggCrackedFilled,
  eggsFilled,
  snowflakeFilled,
  ghostFilled,
} from "../../src/icons/holidays/index.ts";

const outlineIcons = [
  { icon: gift, name: "holiday-gift" },
  { icon: giftCard, name: "holiday-gift-card" },
  { icon: giftOpen, name: "holiday-gift-open" },
  { icon: cake, name: "holiday-cake" },
  { icon: cakeRoll, name: "holiday-cake-roll" },
  { icon: balloon, name: "holiday-balloon" },
  { icon: confetti, name: "holiday-confetti" },
  { icon: christmasTree, name: "holiday-christmas-tree" },
  { icon: christmasBall, name: "holiday-christmas-ball" },
  { icon: candle, name: "holiday-candle" },
  { icon: calendarEvent, name: "holiday-calendar-event" },
  { icon: pumpkinScary, name: "holiday-pumpkin-scary" },
  { icon: coffin, name: "holiday-coffin" },
  { icon: candy, name: "holiday-candy" },
  { icon: eggCracked, name: "holiday-egg-cracked" },
  { icon: eggs, name: "holiday-eggs" },
  { icon: snowflake, name: "holiday-snowflake" },
  { icon: ghost, name: "holiday-ghost" },
];

const filledIcons = [
  { icon: giftFilled, name: "holiday-gift-filled" },
  { icon: giftCardFilled, name: "holiday-gift-card-filled" },
  { icon: giftOpenFilled, name: "holiday-gift-open-filled" },
  { icon: cakeFilled, name: "holiday-cake-filled" },
  { icon: cakeRollFilled, name: "holiday-cake-roll-filled" },
  { icon: balloonFilled, name: "holiday-balloon-filled" },
  { icon: confettiFilled, name: "holiday-confetti-filled" },
  { icon: christmasTreeFilled, name: "holiday-christmas-tree-filled" },
  { icon: christmasBallFilled, name: "holiday-christmas-ball-filled" },
  { icon: candleFilled, name: "holiday-candle-filled" },
  { icon: calendarEventFilled, name: "holiday-calendar-event-filled" },
  { icon: pumpkinScaryFilled, name: "holiday-pumpkin-scary-filled" },
  { icon: coffinFilled, name: "holiday-coffin-filled" },
  { icon: candyFilled, name: "holiday-candy-filled" },
  { icon: eggCrackedFilled, name: "holiday-egg-cracked-filled" },
  { icon: eggsFilled, name: "holiday-eggs-filled" },
  { icon: snowflakeFilled, name: "holiday-snowflake-filled" },
  { icon: ghostFilled, name: "holiday-ghost-filled" },
];

describe("holiday icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("holiday");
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

describe("holiday icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("holiday");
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
