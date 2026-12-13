import { createIcon } from "../../core/create-icon.ts";
import { solidNotehead, staffLine } from "../../core/notation.ts";

export const metronome = createIcon({
  name: "misc-metronome",
  category: "misc",
  variant: "outline",
  svgContent:
    '<path d="M8.5 3.8 H15.5 L18.9 19.8 H5.1Z"/>' +
    '<line x1="12" y1="18.6" x2="14.2" y2="3.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>' +
    '<circle cx="12.7" cy="13.6" r="1.8" fill="currentColor" stroke="none"/>' +
    '<rect x="4.2" y="19.8" width="15.6" height="1.9" rx="0.6" fill="currentColor" stroke="none"/>',
});

export const metronomeFilled = createIcon({
  name: "misc-metronome-filled",
  category: "misc",
  variant: "filled",
  svgContent:
    '<path fill-rule="evenodd" d="M8.1 3.4 H15.9 L19.3 20 H4.7Z M9.9 6.6 H14.1 L16.9 17.8 H7.1Z"/>' +
    '<line x1="12" y1="18.8" x2="14.3" y2="3.4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
    '<circle cx="12.75" cy="13.8" r="1.95" fill="currentColor" stroke="none"/>' +
    '<rect x="3.8" y="19.8" width="16.4" height="2" rx="0.6" fill="currentColor" stroke="none"/>',
});

export const tuningFork = createIcon({
  name: "misc-tuning-fork",
  category: "misc",
  variant: "outline",
  svgContent:
    '<path d="M8.2 4.4 V10.4 C8.2 12.6 15.8 12.6 15.8 10.4 V4.4"/>' +
    '<line x1="12" y1="12.7" x2="12" y2="17.9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
    '<rect x="8.5" y="18.2" width="7" height="1.9" rx="0.7" fill="currentColor" stroke="none"/>',
});

export const tuningForkFilled = createIcon({
  name: "misc-tuning-fork-filled",
  category: "misc",
  variant: "filled",
  svgContent:
    '<path d="M7.2 4.4 H9.2 V10.4 C9.2 12.6 14.8 12.6 14.8 10.4 V4.4 H16.8 V10.8 C16.8 14.2 13.9 15.2 13.1 15.35 V17.9 H15.5 V20.1 H8.5 V17.9 H10.9 V15.35 C10.1 15.2 7.2 14.2 7.2 10.8Z"/>',
});

const staffYs = [5, 8.5, 12, 15.5, 19];

export const staff = createIcon({
  name: "misc-staff",
  category: "misc",
  variant: "outline",
  svgContent: staffYs.map((y) => staffLine(y, 3, 21)).join(""),
});

export const staffFilled = createIcon({
  name: "misc-staff-filled",
  category: "misc",
  variant: "filled",
  svgContent: staffYs
    .map(
      (y) =>
        `<rect x="3" y="${(y - 0.95).toFixed(2)}" width="18" height="1.9" rx="0.5" fill="currentColor" stroke="none"/>`,
    )
    .join(""),
});

export const ledgerLine = createIcon({
  name: "misc-ledger-line",
  category: "misc",
  variant: "outline",
  svgContent:
    '<line x1="5.5" y1="12" x2="18.5" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    solidNotehead({ cx: 12, cy: 12, rx: 4, ry: 3 }),
});

export const ledgerLineFilled = createIcon({
  name: "misc-ledger-line-filled",
  category: "misc",
  variant: "filled",
  svgContent:
    '<rect x="4.8" y="10.8" width="14.4" height="2.4" rx="0.6" fill="currentColor" stroke="none"/>' +
    solidNotehead({ cx: 12, cy: 12, rx: 4.3, ry: 3.2 }),
});

export const brace = createIcon({
  name: "misc-brace",
  category: "misc",
  variant: "outline",
  svgContent:
    '<path d="M15.9 3.2 C13.2 3.2 12.2 4.8 12.2 7.2 V9.6 C12.2 11.2 11.4 12 9 12 C11.4 12 12.2 12.8 12.2 14.4 V16.8 C12.2 19.2 13.2 20.8 15.9 20.8"/>',
});

export const braceFilled = createIcon({
  name: "misc-brace-filled",
  category: "misc",
  variant: "filled",
  svgContent:
    '<path d="M15.9 3.8 C13.4 3.8 12.2 5.3 12.2 7.4 V9.6 C12.2 11.2 11.4 12 9 12 C11.4 12 12.2 12.8 12.2 14.4 V16.6 C12.2 18.7 13.4 20.2 15.9 20.2" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
});

export const bracket = createIcon({
  name: "misc-bracket",
  category: "misc",
  variant: "outline",
  svgContent: '<polyline points="15.7,3.2 8.2,3.2 8.2,20.8 15.7,20.8"/>',
});

export const bracketFilled = createIcon({
  name: "misc-bracket-filled",
  category: "misc",
  variant: "filled",
  svgContent: '<path d="M16.6 3 H7.2 V21 H16.6 V18.4 H9.8 V5.6 H16.6Z"/>',
});
