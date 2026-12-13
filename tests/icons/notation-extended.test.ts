import { describe, expect, test } from "vite-plus/test";
import {
  breathMark,
  breathMarkFilled,
  caesura,
  caesuraFilled,
  glissando,
  glissandoFilled,
  arpeggio,
  arpeggioFilled,
  portamento,
  portamentoFilled,
  vibrato,
  vibratoFilled,
  harmonics,
  harmonicsFilled,
  snapPizzicato,
  snapPizzicatoFilled,
  bartokPizzicato,
  bartokPizzicatoFilled,
  colLegno,
  colLegnoFilled,
  sulPonticello,
  sulPonticelloFilled,
  trillExtended,
  trillExtendedFilled,
} from "../../src/icons/notation-extended/index.ts";

const outlineIcons = [
  { icon: breathMark, name: "notation-breath-mark" },
  { icon: caesura, name: "notation-caesura" },
  { icon: glissando, name: "notation-glissando" },
  { icon: arpeggio, name: "notation-arpeggio" },
  { icon: portamento, name: "notation-portamento" },
  { icon: vibrato, name: "notation-vibrato" },
  { icon: harmonics, name: "notation-harmonics" },
  { icon: snapPizzicato, name: "notation-snap-pizzicato" },
  { icon: bartokPizzicato, name: "notation-bartok-pizzicato" },
  { icon: colLegno, name: "notation-col-legno" },
  { icon: sulPonticello, name: "notation-sul-ponticello" },
  { icon: trillExtended, name: "notation-trill-extended" },
];

const filledIcons = [
  { icon: breathMarkFilled, name: "notation-breath-mark-filled" },
  { icon: caesuraFilled, name: "notation-caesura-filled" },
  { icon: glissandoFilled, name: "notation-glissando-filled" },
  { icon: arpeggioFilled, name: "notation-arpeggio-filled" },
  { icon: portamentoFilled, name: "notation-portamento-filled" },
  { icon: vibratoFilled, name: "notation-vibrato-filled" },
  { icon: harmonicsFilled, name: "notation-harmonics-filled" },
  { icon: snapPizzicatoFilled, name: "notation-snap-pizzicato-filled" },
  { icon: bartokPizzicatoFilled, name: "notation-bartok-pizzicato-filled" },
  { icon: colLegnoFilled, name: "notation-col-legno-filled" },
  { icon: sulPonticelloFilled, name: "notation-sul-ponticello-filled" },
  { icon: trillExtendedFilled, name: "notation-trill-extended-filled" },
];

describe("notation-extended icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("notation");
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

describe("notation-extended icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("notation");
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
