import { describe, expect, test } from "vite-plus/test";
import {
  ballAmericanFootball,
  ballBaseball,
  ballBasketball,
  ballBowling,
  ballFootball,
  ballTennis,
  ballVolleyball,
  run,
  swimming,
  skiJumping,
  snowboarding,
  skateboarding,
  karate,
  dumbbell,
  barbell,
  yoga,
  stretching,
  jumpRope,
  golf,
  bowling,
  trophy,
  medal,
  medal2,
  billiard,
  ballAmericanFootballFilled,
  ballBaseballFilled,
  ballBasketballFilled,
  ballBowlingFilled,
  ballFootballFilled,
  ballTennisFilled,
  ballVolleyballFilled,
  runFilled,
  swimmingFilled,
  skiJumpingFilled,
  snowboardingFilled,
  skateboardingFilled,
  karateFilled,
  dumbbellFilled,
  barbellFilled,
  yogaFilled,
  stretchingFilled,
  jumpRopeFilled,
  golfFilled,
  bowlingFilled,
  trophyFilled,
  medalFilled,
  medal2Filled,
  billiardFilled,
} from "../../src/icons/sports/index.ts";

const outlineIcons = [
  { icon: ballAmericanFootball, name: "sport-ball-american-football" },
  { icon: ballBaseball, name: "sport-ball-baseball" },
  { icon: ballBasketball, name: "sport-ball-basketball" },
  { icon: ballBowling, name: "sport-ball-bowling" },
  { icon: ballFootball, name: "sport-ball-football" },
  { icon: ballTennis, name: "sport-ball-tennis" },
  { icon: ballVolleyball, name: "sport-ball-volleyball" },
  { icon: run, name: "sport-run" },
  { icon: swimming, name: "sport-swimming" },
  { icon: skiJumping, name: "sport-ski-jumping" },
  { icon: snowboarding, name: "sport-snowboarding" },
  { icon: skateboarding, name: "sport-skateboarding" },
  { icon: karate, name: "sport-karate" },
  { icon: dumbbell, name: "sport-dumbbell" },
  { icon: barbell, name: "sport-barbell" },
  { icon: yoga, name: "sport-yoga" },
  { icon: stretching, name: "sport-stretching" },
  { icon: jumpRope, name: "sport-jump-rope" },
  { icon: golf, name: "sport-golf" },
  { icon: bowling, name: "sport-bowling" },
  { icon: trophy, name: "sport-trophy" },
  { icon: medal, name: "sport-medal" },
  { icon: medal2, name: "sport-medal2" },
  { icon: billiard, name: "sport-billiard" },
];

const filledIcons = [
  { icon: ballAmericanFootballFilled, name: "sport-ball-american-football-filled" },
  { icon: ballBaseballFilled, name: "sport-ball-baseball-filled" },
  { icon: ballBasketballFilled, name: "sport-ball-basketball-filled" },
  { icon: ballBowlingFilled, name: "sport-ball-bowling-filled" },
  { icon: ballFootballFilled, name: "sport-ball-football-filled" },
  { icon: ballTennisFilled, name: "sport-ball-tennis-filled" },
  { icon: ballVolleyballFilled, name: "sport-ball-volleyball-filled" },
  { icon: runFilled, name: "sport-run-filled" },
  { icon: swimmingFilled, name: "sport-swimming-filled" },
  { icon: skiJumpingFilled, name: "sport-ski-jumping-filled" },
  { icon: snowboardingFilled, name: "sport-snowboarding-filled" },
  { icon: skateboardingFilled, name: "sport-skateboarding-filled" },
  { icon: karateFilled, name: "sport-karate-filled" },
  { icon: dumbbellFilled, name: "sport-dumbbell-filled" },
  { icon: barbellFilled, name: "sport-barbell-filled" },
  { icon: yogaFilled, name: "sport-yoga-filled" },
  { icon: stretchingFilled, name: "sport-stretching-filled" },
  { icon: jumpRopeFilled, name: "sport-jump-rope-filled" },
  { icon: golfFilled, name: "sport-golf-filled" },
  { icon: bowlingFilled, name: "sport-bowling-filled" },
  { icon: trophyFilled, name: "sport-trophy-filled" },
  { icon: medalFilled, name: "sport-medal-filled" },
  { icon: medal2Filled, name: "sport-medal2-filled" },
  { icon: billiardFilled, name: "sport-billiard-filled" },
];

describe("sport icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("sport");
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

describe("sport icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("sport");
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
