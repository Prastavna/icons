// Shared geometry for music notation icons.
//
// The glyphs use one optical grid so notes, rests, clefs and modifiers line up:
//   - canvas 24×24, safe area 2–22
//   - noteheads at (9.4, 16.2), rotated -18°
//   - up-stem at x 12.9, flags grow to the right
//   - outline variant: 2px strokes, except solid notation elements
//   - filled variant: solid silhouettes, with counters cut out

export const NOTE_CX = 9.4;
export const NOTE_CY = 16.2;
export const NOTE_RX = 3.6;
export const NOTE_RY = 2.7;
export const NOTE_ROTATION = -18;
// Solid noteheads tuck the stem just inside the right edge.
export const STEM_X = 12.0;
export const STEM_TOP = 4;
export const STEM_BOTTOM = 15.2;
export const DOT_CX = 15;
export const DOT_CY = 16.2;
export const DOT_R = 1.15;

export interface NoteheadOptions {
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  rotation?: number;
}

function ellipsePath(cx: number, cy: number, rx: number, ry: number): string {
  return [
    `M${cx - rx} ${cy}`,
    `a${rx} ${ry} 0 1 0 ${rx * 2} 0`,
    `a${rx} ${ry} 0 1 0 ${-rx * 2} 0`,
    "Z",
  ].join(" ");
}

/** Solid notehead, used for quarter notes and shorter values. */
export function solidNotehead(options: NoteheadOptions = {}): string {
  const {
    cx = NOTE_CX,
    cy = NOTE_CY,
    rx = NOTE_RX,
    ry = NOTE_RY,
    rotation = NOTE_ROTATION,
  } = options;
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rotation} ${cx} ${cy})" fill="currentColor" stroke="none"/>`;
}

/** Hollow notehead for half and whole notes. */
export function hollowNotehead(options: NoteheadOptions & { strokeWidth?: number } = {}): string {
  const {
    cx = NOTE_CX,
    cy = NOTE_CY,
    rx = NOTE_RX,
    ry = NOTE_RY,
    rotation = NOTE_ROTATION,
    strokeWidth = 1.9,
  } = options;
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rotation} ${cx} ${cy})" fill="none" stroke="currentColor" stroke-width="${strokeWidth}"/>`;
}

/** Ring notehead for the filled half-note variant: solid rim with a counter. */
export function ringNotehead(options: NoteheadOptions & { thickness?: number } = {}): string {
  const {
    cx = NOTE_CX,
    cy = NOTE_CY,
    rx = NOTE_RX,
    ry = NOTE_RY,
    rotation = NOTE_ROTATION,
    thickness = 1.5,
  } = options;
  const path = `${ellipsePath(cx, cy, rx, ry)} ${ellipsePath(cx, cy, rx - thickness, ry - thickness)}`;
  return `<path d="${path}" fill-rule="evenodd" transform="rotate(${rotation} ${cx} ${cy})" fill="currentColor" stroke="none"/>`;
}

/** Solid whole note body with a counter, for the filled variant. */
export function ringEllipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  thickness: number,
  rotation = 0,
): string {
  const path = `${ellipsePath(cx, cy, rx, ry)} ${ellipsePath(cx, cy, rx - thickness, ry - thickness)}`;
  return `<path d="${path}" fill-rule="evenodd" transform="rotate(${rotation} ${cx} ${cy})" fill="currentColor" stroke="none"/>`;
}

export function filledStem(x = STEM_X, top = STEM_TOP, bottom = STEM_BOTTOM, width = 1.8): string {
  return `<rect x="${x - width / 2}" y="${top}" width="${width}" height="${bottom - top}" rx="0.5" fill="currentColor" stroke="none"/>`;
}

export function strokedStem(
  x = STEM_X,
  top = STEM_TOP,
  bottom = STEM_BOTTOM - 0.2,
  width = 1.8,
): string {
  return `<line x1="${x}" y1="${top}" x2="${x}" y2="${bottom}" stroke="currentColor" stroke-width="${width}" stroke-linecap="butt"/>`;
}

/** Solid dot used by dotted notes and repeat signs. */
export function dot(cx = DOT_CX, cy = DOT_CY, r = DOT_R): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none"/>`;
}

function flagPath(x: number, y: number): string {
  return `M${x} ${y} C${x + 3.6} ${y + 0.6} ${x + 4.5} ${y + 2.2} ${x + 3.8} ${y + 3.7}`;
}

/** Filled eighth-note flag. `offset` moves the flag down the stem. */
export function filledFlag(offset = 0, x = STEM_X, top = STEM_TOP): string {
  const y = top + offset;
  return `<path d="${flagPath(x, y)}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>`;
}

/** Single-curve flag used by the outline variant. */
export function strokedFlag(offset = 0, x = STEM_X, top = STEM_TOP): string {
  const y = top + offset;
  return `<path d="${flagPath(x, y)}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>`;
}

export function staffLine(y: number, x1 = 4, x2 = 20): string {
  return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`;
}
