// Motion-safe animated icons built from Lucide (https://lucide.dev) paths — ISC License
import { createIcon } from "../../core/create-icon.ts";

const S =
  'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"';

const motion = (css: string) =>
  `<style>@media (prefers-reduced-motion: no-preference){${css}}</style>`;

const LOADER_CSS =
  "@keyframes prastavna-kf-loader{to{transform:rotate(360deg)}}.prastavna-anim-loader{animation:prastavna-kf-loader 1s linear infinite;transform-origin:12px 12px;transform-box:view-box}";

const REFRESH_CSS =
  "@keyframes prastavna-kf-refresh{to{transform:rotate(360deg)}}.prastavna-anim-refresh{animation:prastavna-kf-refresh 1.6s linear infinite;transform-origin:12px 12px;transform-box:view-box}";

const BELL_CSS =
  "@keyframes prastavna-kf-bell{0%,60%,100%{transform:rotate(0deg)}65%{transform:rotate(12deg)}72%{transform:rotate(-10deg)}79%{transform:rotate(6deg)}86%{transform:rotate(-4deg)}93%{transform:rotate(2deg)}}.prastavna-anim-bell{animation:prastavna-kf-bell 2.4s ease-in-out infinite;transform-origin:12px 2px;transform-box:view-box}";

const HEART_CSS =
  "@keyframes prastavna-kf-heart{0%,48%,100%{transform:scale(1)}12%{transform:scale(1.12)}24%{transform:scale(0.98)}36%{transform:scale(1.08)}}.prastavna-anim-heart{animation:prastavna-kf-heart 1.4s ease-in-out infinite;transform-origin:12px 12px;transform-box:view-box}";

const CHECK_CSS =
  "@keyframes prastavna-kf-check{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}.prastavna-anim-check{stroke-dasharray:1;stroke-dashoffset:1;animation:prastavna-kf-check 700ms ease-out both}";

const DOWNLOAD_CSS =
  "@keyframes prastavna-kf-download{0%,100%{transform:translateY(0)}40%,60%{transform:translateY(2px)}}.prastavna-anim-download{animation:prastavna-kf-download 1.6s ease-in-out infinite}";

export const loader = createIcon({
  name: "animated-loader",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(LOADER_CSS)}<line class="prastavna-anim-loader" x1="12" x2="12" y1="2" y2="6"/><line class="prastavna-anim-loader" x1="12" x2="12" y1="18" y2="22"/><line class="prastavna-anim-loader" x1="4.93" x2="7.76" y1="4.93" y2="7.76"/><line class="prastavna-anim-loader" x1="16.24" x2="19.07" y1="16.24" y2="19.07"/><line class="prastavna-anim-loader" x1="2" x2="6" y1="12" y2="12"/><line class="prastavna-anim-loader" x1="18" x2="22" y1="12" y2="12"/><line class="prastavna-anim-loader" x1="4.93" x2="7.76" y1="19.07" y2="16.24"/><line class="prastavna-anim-loader" x1="16.24" x2="19.07" y1="7.76" y2="4.93"/>`,
});

export const loaderFilled = createIcon({
  name: "animated-loader-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(LOADER_CSS)}<line class="prastavna-anim-loader" ${S} x1="12" x2="12" y1="2" y2="6"/><line class="prastavna-anim-loader" ${S} x1="12" x2="12" y1="18" y2="22"/><line class="prastavna-anim-loader" ${S} x1="4.93" x2="7.76" y1="4.93" y2="7.76"/><line class="prastavna-anim-loader" ${S} x1="16.24" x2="19.07" y1="16.24" y2="19.07"/><line class="prastavna-anim-loader" ${S} x1="2" x2="6" y1="12" y2="12"/><line class="prastavna-anim-loader" ${S} x1="18" x2="22" y1="12" y2="12"/><line class="prastavna-anim-loader" ${S} x1="4.93" x2="7.76" y1="19.07" y2="16.24"/><line class="prastavna-anim-loader" ${S} x1="16.24" x2="19.07" y1="7.76" y2="4.93"/>`,
});

export const refresh = createIcon({
  name: "animated-refresh",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(REFRESH_CSS)}<path class="prastavna-anim-refresh" d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path class="prastavna-anim-refresh" d="M21 3v5h-5"/><path class="prastavna-anim-refresh" d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path class="prastavna-anim-refresh" d="M8 16H3v5"/>`,
});

export const refreshFilled = createIcon({
  name: "animated-refresh-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(REFRESH_CSS)}<path class="prastavna-anim-refresh" ${S} d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path class="prastavna-anim-refresh" ${S} d="M21 3v5h-5"/><path class="prastavna-anim-refresh" ${S} d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path class="prastavna-anim-refresh" ${S} d="M8 16H3v5"/>`,
});

export const bell = createIcon({
  name: "animated-bell",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(BELL_CSS)}<path class="prastavna-anim-bell" d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path class="prastavna-anim-bell" d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>`,
});

export const bellFilled = createIcon({
  name: "animated-bell-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(BELL_CSS)}<path class="prastavna-anim-bell" ${S} d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path class="prastavna-anim-bell" ${S} d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>`,
});

export const heart = createIcon({
  name: "animated-heart",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(HEART_CSS)}<path class="prastavna-anim-heart" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>`,
});

export const heartFilled = createIcon({
  name: "animated-heart-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(HEART_CSS)}<path class="prastavna-anim-heart" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>`,
});

export const check = createIcon({
  name: "animated-check",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(CHECK_CSS)}<path class="prastavna-anim-check" pathLength="1" d="M20 6 9 17l-5-5"/>`,
});

export const checkFilled = createIcon({
  name: "animated-check-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(CHECK_CSS)}<path class="prastavna-anim-check" pathLength="1" ${S} d="M20 6 9 17l-5-5"/>`,
});

export const download = createIcon({
  name: "animated-download",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(DOWNLOAD_CSS)}<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline class="prastavna-anim-download" points="7 10 12 15 17 10"/><line class="prastavna-anim-download" x1="12" x2="12" y1="15" y2="3"/>`,
});

export const downloadFilled = createIcon({
  name: "animated-download-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(DOWNLOAD_CSS)}<path ${S} d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline class="prastavna-anim-download" ${S} points="7 10 12 15 17 10"/><line class="prastavna-anim-download" ${S} x1="12" x2="12" y1="15" y2="3"/>`,
});
