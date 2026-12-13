import { createIcon } from "../../core/create-icon.ts";
import { staffLine } from "../../core/notation.ts";

const OUTLINE = 2.2;

const solid = 'fill="currentColor" stroke="none"';

const stroke = (width: number): string =>
  `fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;

/** Horizontally travelling wave; `amp` is the peak offset from the axis. */
function wavePath(
  startX: number,
  y: number,
  humpWidth: number,
  amp: number,
  humps: number,
): string {
  const parts = [`M${startX} ${y}`];
  for (let index = 0; index < humps; index += 1) {
    const x = startX + index * humpWidth;
    const peak = index % 2 === 0 ? y - amp * 2 : y + amp * 2;
    parts.push(`Q${x + humpWidth / 2} ${peak} ${x + humpWidth} ${y}`);
  }
  return parts.join(" ");
}

/** Solid ring with an even-odd counter, used for the snap marks. */
function ring(cx: number, cy: number, r: number, thickness: number): string {
  const inner = r - thickness;
  const path = [
    `M${cx - r} ${cy}`,
    `a${r} ${r} 0 1 0 ${r * 2} 0`,
    `a${r} ${r} 0 1 0 ${-r * 2} 0`,
    "Z",
    `M${cx - inner} ${cy}`,
    `a${inner} ${inner} 0 1 0 ${inner * 2} 0`,
    `a${inner} ${inner} 0 1 0 ${-inner * 2} 0`,
    "Z",
  ].join(" ");
  return `<path d="${path}" fill-rule="evenodd" ${solid}/>`;
}

// Breath mark: comma resting above a staff line.
const commaHead = (r: number, cy: number): string =>
  `<circle cx="12.9" cy="${cy}" r="${r}" ${solid}/>`;

export const breathMark = createIcon({
  name: "notation-extended-breath-mark",
  category: "notation-extended",
  variant: "outline",
  svgContent:
    commaHead(1.5, 8.6) +
    `<path d="M12.4 10 C12 11.6 10.9 12.8 9.2 13.4" ${stroke(2)}/>` +
    staffLine(17.4, 4.4, 19.6),
});

export const breathMarkFilled = createIcon({
  name: "notation-extended-breath-mark-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent:
    commaHead(1.95, 8.6) +
    `<path d="M12.3 10.2 C11.8 12.2 10.6 13.5 8.7 14.2" ${stroke(3)}/>` +
    staffLine(17.4, 4.4, 19.6),
});

export const caesura = createIcon({
  name: "notation-extended-caesura",
  category: "notation-extended",
  variant: "outline",
  svgContent:
    `<line x1="11.2" y1="4.4" x2="7.6" y2="19.6" stroke="currentColor" stroke-width="${OUTLINE}" stroke-linecap="round"/>` +
    `<line x1="16.4" y1="4.4" x2="12.8" y2="19.6" stroke="currentColor" stroke-width="${OUTLINE}" stroke-linecap="round"/>`,
});

export const caesuraFilled = createIcon({
  name: "notation-extended-caesura-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent:
    `<polygon points="9.6,4.2 12.2,4.2 8.6,19.8 6,19.8" ${solid}/>` +
    `<polygon points="14.8,4.2 17.4,4.2 13.8,19.8 11.2,19.8" ${solid}/>`,
});

export const glissando = createIcon({
  name: "notation-extended-glissando",
  category: "notation-extended",
  variant: "outline",
  svgContent:
    `<line x1="4.6" y1="19.4" x2="19.4" y2="6.9" stroke="currentColor" stroke-width="${OUTLINE}" stroke-linecap="round"/>` +
    `<polyline points="15.5,7.6 19.4,6.9 18,10.7" fill="none" stroke="currentColor" stroke-width="${OUTLINE}" stroke-linecap="round" stroke-linejoin="round"/>`,
});

export const glissandoFilled = createIcon({
  name: "notation-extended-glissando-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent:
    `<polygon points="3.6,18.3 16.6,7.4 18.6,9.7 5.6,20.5" ${solid}/>` +
    `<polygon points="20.2,6.4 18.7,10.8 15.6,7.2" ${solid}/>`,
});

export const arpeggio = createIcon({
  name: "notation-extended-arpeggio",
  category: "notation-extended",
  variant: "outline",
  svgContent:
    `<path d="M12 20 C5.4 17.8 18.6 15.4 12 13.2 C5.4 10.8 18.6 8.6 12 7.2" ${stroke(OUTLINE)}/>` +
    `<polygon points="12,2.8 15,6.9 9,6.9" ${solid}/>`,
});

export const arpeggioFilled = createIcon({
  name: "notation-extended-arpeggio-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent:
    `<path d="M12 20 C3.4 17.6 20.6 15.4 12 13.2 C3.4 10.8 20.6 8.6 12 7.2" ${stroke(3.2)}/>` +
    `<polygon points="12,2.6 16,7.6 8,7.6" ${solid}/>`,
});

export const portamento = createIcon({
  name: "notation-extended-portamento",
  category: "notation-extended",
  variant: "outline",
  svgContent: `<path d="M4.4 15.6 C7.8 9.9 14.2 8.9 19.6 10.8 C14.2 11.4 7.8 12.2 4.4 15.6 Z" ${stroke(2)}/>`,
});

export const portamentoFilled = createIcon({
  name: "notation-extended-portamento-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent: `<path d="M4 16.2 C7.6 9.4 14.4 8.2 20 10.8 C14.4 11.8 7.6 13.2 4 16.2 Z" ${solid}/>`,
});

export const vibrato = createIcon({
  name: "notation-extended-vibrato",
  category: "notation-extended",
  variant: "outline",
  svgContent: `<path d="${wavePath(3.4, 12, 3.5, 2, 5)}" ${stroke(2)}/>`,
});

export const vibratoFilled = createIcon({
  name: "notation-extended-vibrato-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent: `<path d="${wavePath(3.4, 12, 3.5, 2.2, 5)}" ${stroke(3)}/>`,
});

export const harmonics = createIcon({
  name: "notation-extended-harmonics",
  category: "notation-extended",
  variant: "outline",
  svgContent: `<path d="M12 6.6 L18.2 12 L12 17.4 L5.8 12 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
});

export const harmonicsFilled = createIcon({
  name: "notation-extended-harmonics-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent: `<path d="M12 5 L19.2 12 L12 19 L4.8 12 Z M12 8.9 L15.6 12 L12 15.1 L8.4 12 Z" fill-rule="evenodd" ${solid}/>`,
});

export const snapPizzicato = createIcon({
  name: "notation-extended-snap-pizzicato",
  category: "notation-extended",
  variant: "outline",
  svgContent:
    `<circle cx="12" cy="15" r="4.8" fill="none" stroke="currentColor" stroke-width="2"/>` +
    `<path d="M12 11.6 L12 7.2 C12 5.2 14 4.7 15 5.8" ${stroke(2)}/>`,
});

export const snapPizzicatoFilled = createIcon({
  name: "notation-extended-snap-pizzicato-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent:
    ring(12, 15, 5.4, 2.7) + `<path d="M12 11.9 L12 7.4 C12 5.4 14 4.8 15 5.9" ${stroke(2.8)}/>`,
});

export const bartokPizzicato = createIcon({
  name: "notation-extended-bartok-pizzicato",
  category: "notation-extended",
  variant: "outline",
  svgContent:
    `<circle cx="12" cy="15" r="5" fill="none" stroke="currentColor" stroke-width="2"/>` +
    `<line x1="12" y1="4.2" x2="12" y2="10.9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
});

export const bartokPizzicatoFilled = createIcon({
  name: "notation-extended-bartok-pizzicato-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent:
    ring(12, 15, 5.5, 2.8) + `<rect x="10.65" y="4" width="2.7" height="7.3" rx="0.6" ${solid}/>`,
});

export const colLegno = createIcon({
  name: "notation-extended-col-legno",
  category: "notation-extended",
  variant: "outline",
  svgContent:
    `<path d="M11.47 9.14 A4 4 0 1 0 11.47 15.26" fill="none" stroke="currentColor" stroke-width="${OUTLINE}" stroke-linecap="round"/>` +
    `<polyline points="15.3,8.2 15.3,16.2 19.3,16.2" fill="none" stroke="currentColor" stroke-width="${OUTLINE}" stroke-linecap="round" stroke-linejoin="round"/>`,
});

export const colLegnoFilled = createIcon({
  name: "notation-extended-col-legno-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent:
    `<path d="M11.86 8.68 A4.6 4.6 0 1 0 11.86 15.72 L10.31 13.89 A2.2 2.2 0 1 1 10.31 10.52 Z" ${solid}/>` +
    `<polygon points="14.3,7.8 16.9,7.8 16.9,14.2 19.5,14.2 19.5,16.8 14.3,16.8" ${solid}/>`,
});

const bridge = "M4.9 19.6 C5.3 13.6 7.8 8.8 12 8.8 C16.2 8.8 18.7 13.6 19.1 19.6";

export const sulPonticello = createIcon({
  name: "notation-extended-sul-ponticello",
  category: "notation-extended",
  variant: "outline",
  svgContent:
    `<line x1="3.8" y1="6.6" x2="20.2" y2="6.6" stroke="currentColor" stroke-width="${OUTLINE}" stroke-linecap="round"/>` +
    `<path d="${bridge}" ${stroke(OUTLINE)}/>`,
});

export const sulPonticelloFilled = createIcon({
  name: "notation-extended-sul-ponticello-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent:
    `<rect x="3.4" y="5.5" width="17.2" height="2.4" rx="0.7" ${solid}/>` +
    `<path d="${bridge}" ${stroke(3.2)}/>`,
});

const trillWave = wavePath(12.4, 13.4, 2, 1.15, 4);

export const trillExtended = createIcon({
  name: "notation-extended-trill-extended",
  category: "notation-extended",
  variant: "outline",
  svgContent:
    `<line x1="4" y1="7.8" x2="4" y2="15.9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` +
    `<line x1="3" y1="10" x2="4.9" y2="10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M8.2 10.3 L8.2 15.9 M8.2 12.6 C8.6 11.2 9.7 10.6 10.9 11.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="${trillWave}" ${stroke(OUTLINE)}/>`,
});

export const trillExtendedFilled = createIcon({
  name: "notation-extended-trill-extended-filled",
  category: "notation-extended",
  variant: "filled",
  svgContent:
    `<rect x="3" y="7.4" width="2.8" height="8.8" rx="0.6" ${solid}/>` +
    `<rect x="2.4" y="8.8" width="3.6" height="2.6" rx="0.6" ${solid}/>` +
    `<rect x="7" y="9.9" width="2.8" height="6.3" rx="0.6" ${solid}/>` +
    `<path d="M8.4 12.9 C8.8 11.2 10.1 10.5 11.4 11.3" ${stroke(2.8)}/>` +
    `<path d="${wavePath(12.4, 13.4, 2, 1.5, 4)}" ${stroke(2.8)}/>`,
});
