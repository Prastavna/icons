import { createIcon } from "../../core/create-icon.ts";
import { dot } from "../../core/notation.ts";

// Staccato: one small solid dot, centred.
export const staccato = createIcon({
  name: "articulation-staccato",
  category: "articulation",
  variant: "outline",
  svgContent: dot(12, 12, 1.9),
});

export const staccatoFilled = createIcon({
  name: "articulation-staccato-filled",
  category: "articulation",
  variant: "filled",
  svgContent: dot(12, 12, 2.7),
});

// Accent: a horizontal wedge, heavy at the left and tapering to a point.
export const accent = createIcon({
  name: "articulation-accent",
  category: "articulation",
  variant: "outline",
  svgContent: '<path d="M4.9 8.7 L20.1 12 L4.9 15.3 Z" fill="currentColor" stroke="none"/>',
});

export const accentFilled = createIcon({
  name: "articulation-accent-filled",
  category: "articulation",
  variant: "filled",
  svgContent: '<path d="M4.1 7.8 L20.9 12 L4.1 16.2 Z" fill="currentColor" stroke="none"/>',
});

// Tenuto: one short horizontal bar.
export const tenuto = createIcon({
  name: "articulation-tenuto",
  category: "articulation",
  variant: "outline",
  svgContent:
    '<line x1="5.8" y1="12" x2="18.2" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
});

export const tenutoFilled = createIcon({
  name: "articulation-tenuto-filled",
  category: "articulation",
  variant: "filled",
  svgContent:
    '<rect x="4.9" y="10.3" width="14.2" height="3.4" rx="1.2" fill="currentColor" stroke="none"/>',
});

// Fermata: a wide arch with a centred dot inside it.
export const fermata = createIcon({
  name: "articulation-fermata",
  category: "articulation",
  variant: "outline",
  svgContent:
    '<path d="M4 16.2 C4 10.8 7.3 7.6 12 7.6 C16.7 7.6 20 10.8 20 16.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    dot(12, 13.1, 1.7),
});

export const fermataFilled = createIcon({
  name: "articulation-fermata-filled",
  category: "articulation",
  variant: "filled",
  svgContent:
    '<path d="M3.2 16.2 A8.8 8.6 0 0 1 20.8 16.2 L17.8 16.2 A5.8 5.6 0 0 0 6.2 16.2 Z" fill="currentColor" stroke="none" fill-rule="evenodd"/>' +
    dot(12, 13.9, 1.7),
});

// Marcato: an upward chevron with a sharp apex.
export const marcato = createIcon({
  name: "articulation-marcato",
  category: "articulation",
  variant: "outline",
  svgContent:
    '<path d="M4.7 16.3 L12 6.8 L19.3 16.3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="miter"/>',
});

export const marcatoFilled = createIcon({
  name: "articulation-marcato-filled",
  category: "articulation",
  variant: "filled",
  svgContent:
    '<polygon points="3.7,17.4 12,5.2 20.3,17.4 16.76,17.4 12,10.4 7.24,17.4" fill="currentColor" stroke="none"/>',
});

// Staccatissimo: a short solid wedge pointing down.
export const staccatissimo = createIcon({
  name: "articulation-staccatissimo",
  category: "articulation",
  variant: "outline",
  svgContent: '<path d="M10.6 8.8 L13.4 8.8 L12 15 Z" fill="currentColor" stroke="none"/>',
});

export const staccatissimoFilled = createIcon({
  name: "articulation-staccatissimo-filled",
  category: "articulation",
  variant: "filled",
  svgContent: '<path d="M10 8 L14 8 L12 15.8 Z" fill="currentColor" stroke="none"/>',
});
