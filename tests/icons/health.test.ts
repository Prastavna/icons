import { describe, expect, test } from "vite-plus/test";
import {
  heartBroken,
  pill,
  pills,
  stethoscope,
  thermometer,
  firstAidKit,
  medicalCross,
  dna,
  brain,
  bone,
  dental,
  vaccine,
  wheelchair,
  dumbbell,
  barbell,
  yoga,
  scale,
  hospital,
  nurse,
  bandage,
  microscope,
  testPipe,
  lungs,
  virus,
  ear,
  massage,
  stretching,
  heartBrokenFilled,
  pillFilled,
  pillsFilled,
  stethoscopeFilled,
  thermometerFilled,
  firstAidKitFilled,
  medicalCrossFilled,
  dnaFilled,
  brainFilled,
  boneFilled,
  dentalFilled,
  vaccineFilled,
  wheelchairFilled,
  dumbbellFilled,
  barbellFilled,
  yogaFilled,
  scaleFilled,
  hospitalFilled,
  nurseFilled,
  bandageFilled,
  microscopeFilled,
  testPipeFilled,
  lungsFilled,
  virusFilled,
  earFilled,
  massageFilled,
  stretchingFilled,
} from "../../src/icons/health/index.ts";

const outlineIcons = [
  { icon: heartBroken, name: "health-heart-broken" },
  { icon: pill, name: "health-pill" },
  { icon: pills, name: "health-pills" },
  { icon: stethoscope, name: "health-stethoscope" },
  { icon: thermometer, name: "health-thermometer" },
  { icon: firstAidKit, name: "health-first-aid-kit" },
  { icon: medicalCross, name: "health-medical-cross" },
  { icon: dna, name: "health-dna" },
  { icon: brain, name: "health-brain" },
  { icon: bone, name: "health-bone" },
  { icon: dental, name: "health-dental" },
  { icon: vaccine, name: "health-vaccine" },
  { icon: wheelchair, name: "health-wheelchair" },
  { icon: dumbbell, name: "health-dumbbell" },
  { icon: barbell, name: "health-barbell" },
  { icon: yoga, name: "health-yoga" },
  { icon: scale, name: "health-scale" },
  { icon: hospital, name: "health-hospital" },
  { icon: nurse, name: "health-nurse" },
  { icon: bandage, name: "health-bandage" },
  { icon: microscope, name: "health-microscope" },
  { icon: testPipe, name: "health-test-pipe" },
  { icon: lungs, name: "health-lungs" },
  { icon: virus, name: "health-virus" },
  { icon: ear, name: "health-ear" },
  { icon: massage, name: "health-massage" },
  { icon: stretching, name: "health-stretching" },
];

const filledIcons = [
  { icon: heartBrokenFilled, name: "health-heart-broken-filled" },
  { icon: pillFilled, name: "health-pill-filled" },
  { icon: pillsFilled, name: "health-pills-filled" },
  { icon: stethoscopeFilled, name: "health-stethoscope-filled" },
  { icon: thermometerFilled, name: "health-thermometer-filled" },
  { icon: firstAidKitFilled, name: "health-first-aid-kit-filled" },
  { icon: medicalCrossFilled, name: "health-medical-cross-filled" },
  { icon: dnaFilled, name: "health-dna-filled" },
  { icon: brainFilled, name: "health-brain-filled" },
  { icon: boneFilled, name: "health-bone-filled" },
  { icon: dentalFilled, name: "health-dental-filled" },
  { icon: vaccineFilled, name: "health-vaccine-filled" },
  { icon: wheelchairFilled, name: "health-wheelchair-filled" },
  { icon: dumbbellFilled, name: "health-dumbbell-filled" },
  { icon: barbellFilled, name: "health-barbell-filled" },
  { icon: yogaFilled, name: "health-yoga-filled" },
  { icon: scaleFilled, name: "health-scale-filled" },
  { icon: hospitalFilled, name: "health-hospital-filled" },
  { icon: nurseFilled, name: "health-nurse-filled" },
  { icon: bandageFilled, name: "health-bandage-filled" },
  { icon: microscopeFilled, name: "health-microscope-filled" },
  { icon: testPipeFilled, name: "health-test-pipe-filled" },
  { icon: lungsFilled, name: "health-lungs-filled" },
  { icon: virusFilled, name: "health-virus-filled" },
  { icon: earFilled, name: "health-ear-filled" },
  { icon: massageFilled, name: "health-massage-filled" },
  { icon: stretchingFilled, name: "health-stretching-filled" },
];

describe("health icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("health");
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

describe("health icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("health");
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
