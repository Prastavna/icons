import { describe, expect, test } from "vite-plus/test";
import {
  guitar,
  guitarFilled,
  piano,
  pianoFilled,
  violin,
  violinFilled,
  drum,
  drumFilled,
  trumpet,
  trumpetFilled,
  saxophone,
  saxophoneFilled,
  flute,
  fluteFilled,
  harp,
  harpFilled,
  drumKit,
  drumKitFilled,
  accordion,
  accordionFilled,
  cello,
  celloFilled,
  viola,
  violaFilled,
  doubleBass,
  doubleBassFilled,
  banjo,
  banjoFilled,
  ukulele,
  ukuleleFilled,
  mandolin,
  mandolinFilled,
  clarinet,
  clarinetFilled,
  oboe,
  oboeFilled,
  bassoon,
  bassoonFilled,
  trombone,
  tromboneFilled,
  tuba,
  tubaFilled,
  frenchHorn,
  frenchHornFilled,
  timpani,
  timpaniFilled,
  xylophone,
  xylophoneFilled,
  marimba,
  marimbaFilled,
  organ,
  organFilled,
  harpsichord,
  harpsichordFilled,
  synthesizer,
  synthesizerFilled,
  turntable,
  turntableFilled,
  conga,
  congaFilled,
  bongo,
  bongoFilled,
  tambourine,
  tambourineFilled,
} from "../../src/icons/instruments/index.ts";

const outlineIcons = [
  { icon: guitar, name: "instrument-guitar" },
  { icon: piano, name: "instrument-piano" },
  { icon: violin, name: "instrument-violin" },
  { icon: drum, name: "instrument-drum" },
  { icon: trumpet, name: "instrument-trumpet" },
  { icon: saxophone, name: "instrument-saxophone" },
  { icon: flute, name: "instrument-flute" },
  { icon: harp, name: "instrument-harp" },
  { icon: drumKit, name: "instrument-drum-kit" },
  { icon: accordion, name: "instrument-accordion" },
  { icon: cello, name: "instrument-cello" },
  { icon: viola, name: "instrument-viola" },
  { icon: doubleBass, name: "instrument-double-bass" },
  { icon: banjo, name: "instrument-banjo" },
  { icon: ukulele, name: "instrument-ukulele" },
  { icon: mandolin, name: "instrument-mandolin" },
  { icon: clarinet, name: "instrument-clarinet" },
  { icon: oboe, name: "instrument-oboe" },
  { icon: bassoon, name: "instrument-bassoon" },
  { icon: trombone, name: "instrument-trombone" },
  { icon: tuba, name: "instrument-tuba" },
  { icon: frenchHorn, name: "instrument-french-horn" },
  { icon: timpani, name: "instrument-timpani" },
  { icon: xylophone, name: "instrument-xylophone" },
  { icon: marimba, name: "instrument-marimba" },
  { icon: organ, name: "instrument-organ" },
  { icon: harpsichord, name: "instrument-harpsichord" },
  { icon: synthesizer, name: "instrument-synthesizer" },
  { icon: turntable, name: "instrument-turntable" },
  { icon: conga, name: "instrument-conga" },
  { icon: bongo, name: "instrument-bongo" },
  { icon: tambourine, name: "instrument-tambourine" },
];

const filledIcons = [
  { icon: guitarFilled, name: "instrument-guitar-filled" },
  { icon: pianoFilled, name: "instrument-piano-filled" },
  { icon: violinFilled, name: "instrument-violin-filled" },
  { icon: drumFilled, name: "instrument-drum-filled" },
  { icon: trumpetFilled, name: "instrument-trumpet-filled" },
  { icon: saxophoneFilled, name: "instrument-saxophone-filled" },
  { icon: fluteFilled, name: "instrument-flute-filled" },
  { icon: harpFilled, name: "instrument-harp-filled" },
  { icon: drumKitFilled, name: "instrument-drum-kit-filled" },
  { icon: accordionFilled, name: "instrument-accordion-filled" },
  { icon: celloFilled, name: "instrument-cello-filled" },
  { icon: violaFilled, name: "instrument-viola-filled" },
  { icon: doubleBassFilled, name: "instrument-double-bass-filled" },
  { icon: banjoFilled, name: "instrument-banjo-filled" },
  { icon: ukuleleFilled, name: "instrument-ukulele-filled" },
  { icon: mandolinFilled, name: "instrument-mandolin-filled" },
  { icon: clarinetFilled, name: "instrument-clarinet-filled" },
  { icon: oboeFilled, name: "instrument-oboe-filled" },
  { icon: bassoonFilled, name: "instrument-bassoon-filled" },
  { icon: tromboneFilled, name: "instrument-trombone-filled" },
  { icon: tubaFilled, name: "instrument-tuba-filled" },
  { icon: frenchHornFilled, name: "instrument-french-horn-filled" },
  { icon: timpaniFilled, name: "instrument-timpani-filled" },
  { icon: xylophoneFilled, name: "instrument-xylophone-filled" },
  { icon: marimbaFilled, name: "instrument-marimba-filled" },
  { icon: organFilled, name: "instrument-organ-filled" },
  { icon: harpsichordFilled, name: "instrument-harpsichord-filled" },
  { icon: synthesizerFilled, name: "instrument-synthesizer-filled" },
  { icon: turntableFilled, name: "instrument-turntable-filled" },
  { icon: congaFilled, name: "instrument-conga-filled" },
  { icon: bongoFilled, name: "instrument-bongo-filled" },
  { icon: tambourineFilled, name: "instrument-tambourine-filled" },
];

describe("instrument icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("instrument");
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

describe("instrument icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("instrument");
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
