import { describe, expect, test } from "vite-plus/test";
import {
  moon,
  moonStars,
  stars,
  star,
  planet,
  rocket,
  satellite,
  telescope,
  ufo,
  comet,
  meteor,
  sun,
  sunHigh,
  sunLow,
  sunMoon,
  sunrise,
  sunset,
  zodiacAries,
  zodiacTaurus,
  zodiacGemini,
  zodiacCancer,
  zodiacLeo,
  zodiacVirgo,
  zodiacLibra,
  zodiacScorpio,
  zodiacSagittarius,
  zodiacCapricorn,
  zodiacAquarius,
  zodiacPisces,
  moonFilled,
  moonStarsFilled,
  starsFilled,
  starFilled,
  planetFilled,
  rocketFilled,
  satelliteFilled,
  telescopeFilled,
  ufoFilled,
  cometFilled,
  meteorFilled,
  sunFilled,
  sunHighFilled,
  sunLowFilled,
  sunMoonFilled,
  sunriseFilled,
  sunsetFilled,
  zodiacAriesFilled,
  zodiacTaurusFilled,
  zodiacGeminiFilled,
  zodiacCancerFilled,
  zodiacLeoFilled,
  zodiacVirgoFilled,
  zodiacLibraFilled,
  zodiacScorpioFilled,
  zodiacSagittariusFilled,
  zodiacCapricornFilled,
  zodiacAquariusFilled,
  zodiacPiscesFilled,
} from "../../src/icons/astronomy/index.ts";

const outlineIcons = [
  { icon: moon, name: "astronomy-moon" },
  { icon: moonStars, name: "astronomy-moon-stars" },
  { icon: stars, name: "astronomy-stars" },
  { icon: star, name: "astronomy-star" },
  { icon: planet, name: "astronomy-planet" },
  { icon: rocket, name: "astronomy-rocket" },
  { icon: satellite, name: "astronomy-satellite" },
  { icon: telescope, name: "astronomy-telescope" },
  { icon: ufo, name: "astronomy-ufo" },
  { icon: comet, name: "astronomy-comet" },
  { icon: meteor, name: "astronomy-meteor" },
  { icon: sun, name: "astronomy-sun" },
  { icon: sunHigh, name: "astronomy-sun-high" },
  { icon: sunLow, name: "astronomy-sun-low" },
  { icon: sunMoon, name: "astronomy-sun-moon" },
  { icon: sunrise, name: "astronomy-sunrise" },
  { icon: sunset, name: "astronomy-sunset" },
  { icon: zodiacAries, name: "astronomy-zodiac-aries" },
  { icon: zodiacTaurus, name: "astronomy-zodiac-taurus" },
  { icon: zodiacGemini, name: "astronomy-zodiac-gemini" },
  { icon: zodiacCancer, name: "astronomy-zodiac-cancer" },
  { icon: zodiacLeo, name: "astronomy-zodiac-leo" },
  { icon: zodiacVirgo, name: "astronomy-zodiac-virgo" },
  { icon: zodiacLibra, name: "astronomy-zodiac-libra" },
  { icon: zodiacScorpio, name: "astronomy-zodiac-scorpio" },
  { icon: zodiacSagittarius, name: "astronomy-zodiac-sagittarius" },
  { icon: zodiacCapricorn, name: "astronomy-zodiac-capricorn" },
  { icon: zodiacAquarius, name: "astronomy-zodiac-aquarius" },
  { icon: zodiacPisces, name: "astronomy-zodiac-pisces" },
];

const filledIcons = [
  { icon: moonFilled, name: "astronomy-moon-filled" },
  { icon: moonStarsFilled, name: "astronomy-moon-stars-filled" },
  { icon: starsFilled, name: "astronomy-stars-filled" },
  { icon: starFilled, name: "astronomy-star-filled" },
  { icon: planetFilled, name: "astronomy-planet-filled" },
  { icon: rocketFilled, name: "astronomy-rocket-filled" },
  { icon: satelliteFilled, name: "astronomy-satellite-filled" },
  { icon: telescopeFilled, name: "astronomy-telescope-filled" },
  { icon: ufoFilled, name: "astronomy-ufo-filled" },
  { icon: cometFilled, name: "astronomy-comet-filled" },
  { icon: meteorFilled, name: "astronomy-meteor-filled" },
  { icon: sunFilled, name: "astronomy-sun-filled" },
  { icon: sunHighFilled, name: "astronomy-sun-high-filled" },
  { icon: sunLowFilled, name: "astronomy-sun-low-filled" },
  { icon: sunMoonFilled, name: "astronomy-sun-moon-filled" },
  { icon: sunriseFilled, name: "astronomy-sunrise-filled" },
  { icon: sunsetFilled, name: "astronomy-sunset-filled" },
  { icon: zodiacAriesFilled, name: "astronomy-zodiac-aries-filled" },
  { icon: zodiacTaurusFilled, name: "astronomy-zodiac-taurus-filled" },
  { icon: zodiacGeminiFilled, name: "astronomy-zodiac-gemini-filled" },
  { icon: zodiacCancerFilled, name: "astronomy-zodiac-cancer-filled" },
  { icon: zodiacLeoFilled, name: "astronomy-zodiac-leo-filled" },
  { icon: zodiacVirgoFilled, name: "astronomy-zodiac-virgo-filled" },
  { icon: zodiacLibraFilled, name: "astronomy-zodiac-libra-filled" },
  { icon: zodiacScorpioFilled, name: "astronomy-zodiac-scorpio-filled" },
  { icon: zodiacSagittariusFilled, name: "astronomy-zodiac-sagittarius-filled" },
  { icon: zodiacCapricornFilled, name: "astronomy-zodiac-capricorn-filled" },
  { icon: zodiacAquariusFilled, name: "astronomy-zodiac-aquarius-filled" },
  { icon: zodiacPiscesFilled, name: "astronomy-zodiac-pisces-filled" },
];

describe("astronomy icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("astronomy");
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

describe("astronomy icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("astronomy");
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
