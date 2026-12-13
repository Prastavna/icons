import { describe, expect, test } from "vite-plus/test";
import {
  smile,
  happy,
  sad,
  cry,
  neutral,
  angry,
  annoyed,
  confused,
  surprised,
  tongue,
  nervous,
  nerd,
  sick,
  empty,
  heart,
  wink,
  smileBeam,
  spark,
  puzzled,
  silence,
  crazyHappy,
  lookUp,
  lookDown,
  smileFilled,
  happyFilled,
  sadFilled,
  cryFilled,
  neutralFilled,
  angryFilled,
  annoyedFilled,
  confusedFilled,
  surprisedFilled,
  tongueFilled,
  nervousFilled,
  nerdFilled,
  sickFilled,
  emptyFilled,
  heartFilled,
  winkFilled,
  smileBeamFilled,
  sparkFilled,
  puzzledFilled,
  silenceFilled,
  crazyHappyFilled,
  lookUpFilled,
  lookDownFilled,
} from "../../src/icons/mood/index.ts";

const outlineIcons = [
  { icon: smile, name: "mood-smile" },
  { icon: happy, name: "mood-happy" },
  { icon: sad, name: "mood-sad" },
  { icon: cry, name: "mood-cry" },
  { icon: neutral, name: "mood-neutral" },
  { icon: angry, name: "mood-angry" },
  { icon: annoyed, name: "mood-annoyed" },
  { icon: confused, name: "mood-confused" },
  { icon: surprised, name: "mood-surprised" },
  { icon: tongue, name: "mood-tongue" },
  { icon: nervous, name: "mood-nervous" },
  { icon: nerd, name: "mood-nerd" },
  { icon: sick, name: "mood-sick" },
  { icon: empty, name: "mood-empty" },
  { icon: heart, name: "mood-heart" },
  { icon: wink, name: "mood-wink" },
  { icon: smileBeam, name: "mood-smile-beam" },
  { icon: spark, name: "mood-spark" },
  { icon: puzzled, name: "mood-puzzled" },
  { icon: silence, name: "mood-silence" },
  { icon: crazyHappy, name: "mood-crazy-happy" },
  { icon: lookUp, name: "mood-look-up" },
  { icon: lookDown, name: "mood-look-down" },
];

const filledIcons = [
  { icon: smileFilled, name: "mood-smile-filled" },
  { icon: happyFilled, name: "mood-happy-filled" },
  { icon: sadFilled, name: "mood-sad-filled" },
  { icon: cryFilled, name: "mood-cry-filled" },
  { icon: neutralFilled, name: "mood-neutral-filled" },
  { icon: angryFilled, name: "mood-angry-filled" },
  { icon: annoyedFilled, name: "mood-annoyed-filled" },
  { icon: confusedFilled, name: "mood-confused-filled" },
  { icon: surprisedFilled, name: "mood-surprised-filled" },
  { icon: tongueFilled, name: "mood-tongue-filled" },
  { icon: nervousFilled, name: "mood-nervous-filled" },
  { icon: nerdFilled, name: "mood-nerd-filled" },
  { icon: sickFilled, name: "mood-sick-filled" },
  { icon: emptyFilled, name: "mood-empty-filled" },
  { icon: heartFilled, name: "mood-heart-filled" },
  { icon: winkFilled, name: "mood-wink-filled" },
  { icon: smileBeamFilled, name: "mood-smile-beam-filled" },
  { icon: sparkFilled, name: "mood-spark-filled" },
  { icon: puzzledFilled, name: "mood-puzzled-filled" },
  { icon: silenceFilled, name: "mood-silence-filled" },
  { icon: crazyHappyFilled, name: "mood-crazy-happy-filled" },
  { icon: lookUpFilled, name: "mood-look-up-filled" },
  { icon: lookDownFilled, name: "mood-look-down-filled" },
];

describe("mood icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("mood");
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

describe("mood icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("mood");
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
