import { createIcon } from "../../core/create-icon.ts";

// Down-bow: a square bracket over the note, opening downward.
export const down = createIcon({
  name: "bow-down",
  category: "bow",
  variant: "outline",
  svgContent: '<polyline points="4,19.6 4,4.4 20,4.4 20,19.6"/>',
});

export const downFilled = createIcon({
  name: "bow-down-filled",
  category: "bow",
  variant: "filled",
  svgContent:
    '<path d="M3.2 20 V5.4 A1.2 1.2 0 0 1 4.4 4.2 H19.6 A1.2 1.2 0 0 1 20.8 5.4 V20 H17.4 V7.6 H6.6 V20Z"/>',
});

// Up-bow: a V chevron under the note.
export const up = createIcon({
  name: "bow-up",
  category: "bow",
  variant: "outline",
  svgContent: '<polyline points="4.6,5 12,19.4 19.4,5"/>',
});

export const upFilled = createIcon({
  name: "bow-up-filled",
  category: "bow",
  variant: "filled",
  svgContent: '<polygon points="3.4,4.4 7,4.4 12,13.5 17,4.4 20.6,4.4 13.7,19.6 10.3,19.6"/>',
});
