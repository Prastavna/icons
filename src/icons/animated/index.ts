// Motion-safe animated icons built from Lucide (https://lucide.dev) paths — ISC License
import { createIcon } from "../../core/create-icon.ts";

const S =
  'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"';

const motion = (css: string) =>
  `<style>@media (prefers-reduced-motion: no-preference){${css}}</style>`;

const LOADER_CSS =
  "@keyframes prastavna-kf-loader{to{transform:rotate(360deg)}}.prastavna-anim-loader{animation:prastavna-kf-loader 1s linear infinite;transform-origin:12px 12px;transform-box:view-box}";

const REFRESH_CSS =
  "@keyframes prastavna-kf-refresh{from{transform:scale(0.86) rotate(0deg)}to{transform:scale(0.86) rotate(360deg)}}.prastavna-anim-refresh{animation:prastavna-kf-refresh 1.6s linear infinite;transform-origin:12px 12px;transform-box:view-box}";

const BELL_CSS =
  "@keyframes prastavna-kf-bell{0%,60%,100%{transform:rotate(0deg)}65%{transform:rotate(9deg)}72%{transform:rotate(-8deg)}79%{transform:rotate(5deg)}86%{transform:rotate(-3deg)}93%{transform:rotate(1.5deg)}}.prastavna-anim-bell{animation:prastavna-kf-bell 2.4s ease-in-out infinite;transform-origin:12px 2px;transform-box:view-box}";

const HEART_CSS =
  "@keyframes prastavna-kf-heart{0%,48%,100%{transform:scale(1)}12%{transform:scale(1.08)}24%{transform:scale(0.98)}36%{transform:scale(1.05)}}.prastavna-anim-heart{animation:prastavna-kf-heart 1.4s ease-in-out infinite;transform-origin:12px 12px;transform-box:view-box}";

const CHECK_CSS =
  "@keyframes prastavna-kf-check{0%{stroke-dashoffset:1}35%,65%{stroke-dashoffset:0}100%{stroke-dashoffset:1}}.prastavna-anim-check{stroke-dasharray:1;stroke-dashoffset:1;animation:prastavna-kf-check 2.4s ease-in-out infinite}";

const DOWNLOAD_CSS =
  "@keyframes prastavna-kf-download{0%,100%{transform:translateY(0)}40%,60%{transform:translateY(2px)}}.prastavna-anim-download{animation:prastavna-kf-download 1.6s ease-in-out infinite}";

const STAR_CSS =
  "@keyframes prastavna-kf-star{0%,100%{transform:scale(1) rotate(0deg)}50%{transform:scale(1.06) rotate(4deg)}}.prastavna-anim-star{animation:prastavna-kf-star 2s ease-in-out infinite;transform-origin:12px 12px;transform-box:view-box}";

const THUMB_UP_CSS =
  "@keyframes prastavna-kf-thumb-up{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-1.5px) rotate(-6deg)}}.prastavna-anim-thumb-up{animation:prastavna-kf-thumb-up 1.3s ease-in-out infinite;transform-origin:12px 12px;transform-box:view-box}";

const EYE_CSS =
  "@keyframes prastavna-kf-eye{0%,40%,60%,100%{transform:scaleY(1)}50%{transform:scaleY(0.12)}}.prastavna-anim-eye{animation:prastavna-kf-eye 3.2s ease-in-out infinite;transform-origin:12px 12px;transform-box:view-box}";

const MESSAGE_CSS =
  "@keyframes prastavna-kf-message{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}}.prastavna-anim-message{animation:prastavna-kf-message 2s ease-in-out infinite}";

const SEND_CSS =
  "@keyframes prastavna-kf-send{0%,100%{transform:translate(0,0)}50%{transform:translate(0.8px,-0.8px)}}.prastavna-anim-send{animation:prastavna-kf-send 1.6s ease-in-out infinite}";

const BOOKMARK_CSS =
  "@keyframes prastavna-kf-bookmark{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-1px) scale(1.04)}}.prastavna-anim-bookmark{animation:prastavna-kf-bookmark 2s ease-in-out infinite;transform-origin:12px 12px;transform-box:view-box}";

const SPARKLES_CSS =
  "@keyframes prastavna-kf-sparkles{0%,100%{transform:scale(1) rotate(0deg);opacity:1}50%{transform:scale(0.86) rotate(8deg);opacity:0.6}}.prastavna-anim-sparkles{animation:prastavna-kf-sparkles 2.2s ease-in-out infinite;transform-origin:12px 12px;transform-box:view-box}";

const MOON_CSS =
  "@keyframes prastavna-kf-moon{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}.prastavna-anim-moon{animation:prastavna-kf-moon 5s ease-in-out infinite;transform-origin:12px 12px;transform-box:view-box}";

const SUN_CSS =
  "@keyframes prastavna-kf-sun{to{transform:rotate(360deg)}}.prastavna-anim-sun{animation:prastavna-kf-sun 12s linear infinite;transform-origin:12px 12px;transform-box:view-box}";

const CLOUD_CSS =
  "@keyframes prastavna-kf-cloud{0%,100%{transform:translateX(0)}50%{transform:translateX(0.8px)}}.prastavna-anim-cloud{animation:prastavna-kf-cloud 4s ease-in-out infinite}";

const TRASH_CSS =
  "@keyframes prastavna-kf-trash{0%,55%,100%{transform:rotate(0deg)}62%{transform:rotate(-6deg)}70%{transform:rotate(5deg)}78%{transform:rotate(-4deg)}86%{transform:rotate(3deg)}94%{transform:rotate(-2deg)}}.prastavna-anim-trash{animation:prastavna-kf-trash 2.4s ease-in-out infinite;transform-origin:12px 21px;transform-box:view-box}";

const COPY_CSS =
  "@keyframes prastavna-kf-copy{0%,100%{transform:translate(0,0)}50%{transform:translate(-0.8px,-0.8px)}}.prastavna-anim-copy-back{animation:prastavna-kf-copy 1.8s ease-in-out infinite}";

const UPLOAD_CSS =
  "@keyframes prastavna-kf-upload{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}}.prastavna-anim-upload{animation:prastavna-kf-upload 1.6s ease-in-out infinite}";

const ALARM_CSS =
  "@keyframes prastavna-kf-alarm{0%,100%{transform:rotate(0deg)}15%{transform:rotate(8deg)}30%{transform:rotate(-6deg)}45%{transform:rotate(4deg)}60%{transform:rotate(-3deg)}75%{transform:rotate(2deg)}}.prastavna-anim-alarm{animation:prastavna-kf-alarm 1.8s ease-in-out infinite;transform-origin:12px 13px;transform-box:view-box}";

const MIC_CSS =
  "@keyframes prastavna-kf-mic{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}.prastavna-anim-mic{animation:prastavna-kf-mic 1.8s ease-in-out infinite;transform-origin:12px 12px;transform-box:view-box}";

const CAMERA_CSS =
  "@keyframes prastavna-kf-camera{0%,60%,100%{transform:scale(1)}72%{transform:scale(1.06)}84%{transform:scale(1)}}.prastavna-anim-camera{animation:prastavna-kf-camera 2.4s ease-in-out infinite;transform-origin:12px 12px;transform-box:view-box}";

const SETTINGS_CSS =
  "@keyframes prastavna-kf-settings{to{transform:rotate(360deg)}}.prastavna-anim-settings{animation:prastavna-kf-settings 9s linear infinite;transform-origin:12px 12px;transform-box:view-box}";

const SEARCH_CSS =
  "@keyframes prastavna-kf-search{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}.prastavna-anim-search{animation:prastavna-kf-search 2s ease-in-out infinite;transform-origin:11px 11px;transform-box:view-box}";

const MAIL_CSS =
  "@keyframes prastavna-kf-mail{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}}.prastavna-anim-mail{animation:prastavna-kf-mail 2.4s ease-in-out infinite}";

const LOCK_CSS =
  "@keyframes prastavna-kf-lock{0%,10%,60%,100%{transform:rotate(0deg)}20%{transform:rotate(-5deg)}35%{transform:rotate(5deg)}50%{transform:rotate(-3deg)}}.prastavna-anim-lock{animation:prastavna-kf-lock 2.8s ease-in-out infinite;transform-origin:12px 22px;transform-box:view-box}";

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
  svgContent: `${motion(LOADER_CSS)}<circle class="prastavna-anim-loader" cx="12" cy="4" r="1.5"/><circle class="prastavna-anim-loader" cx="17.66" cy="6.34" r="1.5"/><circle class="prastavna-anim-loader" cx="20" cy="12" r="1.5"/><circle class="prastavna-anim-loader" cx="17.66" cy="17.66" r="1.5"/><circle class="prastavna-anim-loader" cx="12" cy="20" r="1.5"/><circle class="prastavna-anim-loader" cx="6.34" cy="17.66" r="1.5"/><circle class="prastavna-anim-loader" cx="4" cy="12" r="1.5"/><circle class="prastavna-anim-loader" cx="6.34" cy="6.34" r="1.5"/>`,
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
  svgContent: `${motion(REFRESH_CSS)}<path class="prastavna-anim-refresh" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path class="prastavna-anim-refresh" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M21 3v5h-5"/><path class="prastavna-anim-refresh" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path class="prastavna-anim-refresh" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M8 16H3v5"/>`,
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
  svgContent: `${motion(BELL_CSS)}<path class="prastavna-anim-bell" d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path class="prastavna-anim-bell" ${S} d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>`,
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
  svgContent: `${motion(CHECK_CSS)}<path class="prastavna-anim-check" pathLength="1" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M20 6 9 17l-5-5"/>`,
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
  svgContent: `${motion(DOWNLOAD_CSS)}<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4h2v4h14v-4h2z"/><path class="prastavna-anim-download" d="M13.5 3h-3v7H7l5 5 5-5h-3.5V3z"/>`,
});

export const star = createIcon({
  name: "animated-star",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(STAR_CSS)}<polygon class="prastavna-anim-star" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`,
});

export const starFilled = createIcon({
  name: "animated-star-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(STAR_CSS)}<polygon class="prastavna-anim-star" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`,
});

export const thumbUp = createIcon({
  name: "animated-thumb-up",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(THUMB_UP_CSS)}<path class="prastavna-anim-thumb-up" d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"/>`,
});

export const thumbUpFilled = createIcon({
  name: "animated-thumb-up-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(THUMB_UP_CSS)}<path class="prastavna-anim-thumb-up" d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"/>`,
});

export const eye = createIcon({
  name: "animated-eye",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(EYE_CSS)}<path class="prastavna-anim-eye" d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle class="prastavna-anim-eye" cx="12" cy="12" r="3"/>`,
});

export const eyeFilled = createIcon({
  name: "animated-eye-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(EYE_CSS)}<path class="prastavna-anim-eye" fill-rule="evenodd" d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"/><circle class="prastavna-anim-eye" cx="12" cy="12" r="1.25"/>`,
});

export const message = createIcon({
  name: "animated-message",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(MESSAGE_CSS)}<path class="prastavna-anim-message" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`,
});

export const messageFilled = createIcon({
  name: "animated-message-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(MESSAGE_CSS)}<path class="prastavna-anim-message" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`,
});

export const send = createIcon({
  name: "animated-send",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(SEND_CSS)}<path class="prastavna-anim-send" d="m22 2-7 20-4-9-9-4Z"/><path class="prastavna-anim-send" d="M22 2 11 13"/>`,
});

export const sendFilled = createIcon({
  name: "animated-send-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(SEND_CSS)}<path class="prastavna-anim-send" d="m22 2-7 20-4-9-9-4Z"/><path class="prastavna-anim-send" ${S} d="M22 2 11 13"/>`,
});

export const bookmark = createIcon({
  name: "animated-bookmark",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(BOOKMARK_CSS)}<path class="prastavna-anim-bookmark" d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>`,
});

export const bookmarkFilled = createIcon({
  name: "animated-bookmark-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(BOOKMARK_CSS)}<path class="prastavna-anim-bookmark" d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>`,
});

export const sparkles = createIcon({
  name: "animated-sparkles",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(SPARKLES_CSS)}<path class="prastavna-anim-sparkles" d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6"/>`,
});

export const sparklesFilled = createIcon({
  name: "animated-sparkles-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(SPARKLES_CSS)}<path class="prastavna-anim-sparkles" d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6"/>`,
});

export const moon = createIcon({
  name: "animated-moon",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(MOON_CSS)}<path class="prastavna-anim-moon" d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`,
});

export const moonFilled = createIcon({
  name: "animated-moon-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(MOON_CSS)}<path class="prastavna-anim-moon" d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`,
});

export const sun = createIcon({
  name: "animated-sun",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(SUN_CSS)}<circle class="prastavna-anim-sun" cx="12" cy="12" r="4"/><path class="prastavna-anim-sun" d="M12 2v2"/><path class="prastavna-anim-sun" d="M12 20v2"/><path class="prastavna-anim-sun" d="m4.93 4.93 1.41 1.41"/><path class="prastavna-anim-sun" d="m17.66 17.66 1.41 1.41"/><path class="prastavna-anim-sun" d="M2 12h2"/><path class="prastavna-anim-sun" d="M20 12h2"/><path class="prastavna-anim-sun" d="m6.34 17.66-1.41 1.41"/><path class="prastavna-anim-sun" d="m19.07 4.93-1.41 1.41"/>`,
});

export const sunFilled = createIcon({
  name: "animated-sun-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(SUN_CSS)}<circle class="prastavna-anim-sun" cx="12" cy="12" r="4"/><path class="prastavna-anim-sun" ${S} d="M12 2v2"/><path class="prastavna-anim-sun" ${S} d="M12 20v2"/><path class="prastavna-anim-sun" ${S} d="m4.93 4.93 1.41 1.41"/><path class="prastavna-anim-sun" ${S} d="m17.66 17.66 1.41 1.41"/><path class="prastavna-anim-sun" ${S} d="M2 12h2"/><path class="prastavna-anim-sun" ${S} d="M20 12h2"/><path class="prastavna-anim-sun" ${S} d="m6.34 17.66-1.41 1.41"/><path class="prastavna-anim-sun" ${S} d="m19.07 4.93-1.41 1.41"/>`,
});

export const cloud = createIcon({
  name: "animated-cloud",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(CLOUD_CSS)}<path class="prastavna-anim-cloud" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>`,
});

export const cloudFilled = createIcon({
  name: "animated-cloud-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(CLOUD_CSS)}<path class="prastavna-anim-cloud" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>`,
});

export const trash = createIcon({
  name: "animated-trash",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(TRASH_CSS)}<path class="prastavna-anim-trash" d="M3 6h18"/><path class="prastavna-anim-trash" d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path class="prastavna-anim-trash" d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>`,
});

export const trashFilled = createIcon({
  name: "animated-trash-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(TRASH_CSS)}<path class="prastavna-anim-trash" ${S} d="M3 6h18"/><path class="prastavna-anim-trash" d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path class="prastavna-anim-trash" d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>`,
});

export const copy = createIcon({
  name: "animated-copy",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(COPY_CSS)}<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path class="prastavna-anim-copy-back" d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>`,
});

export const copyFilled = createIcon({
  name: "animated-copy-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(COPY_CSS)}<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path class="prastavna-anim-copy-back" ${S} d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>`,
});

export const upload = createIcon({
  name: "animated-upload",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(UPLOAD_CSS)}<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline class="prastavna-anim-upload" points="17 8 12 3 7 8"/><line class="prastavna-anim-upload" x1="12" x2="12" y1="3" y2="15"/>`,
});

export const uploadFilled = createIcon({
  name: "animated-upload-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(UPLOAD_CSS)}<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4h2v4h14v-4h2z"/><path class="prastavna-anim-upload" d="M12 3l5 5h-3.5v7h-3V8H7l5-5z"/>`,
});

export const alarm = createIcon({
  name: "animated-alarm",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(ALARM_CSS)}<circle class="prastavna-anim-alarm" cx="12" cy="13" r="8"/><path class="prastavna-anim-alarm" d="M12 9v4l2 2"/><path class="prastavna-anim-alarm" d="M5 3 2 6"/><path class="prastavna-anim-alarm" d="m22 6-3-3"/><path class="prastavna-anim-alarm" d="M6.38 18.7 4 21"/><path class="prastavna-anim-alarm" d="M17.64 18.67 20 21"/>`,
});

export const alarmFilled = createIcon({
  name: "animated-alarm-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(ALARM_CSS)}<circle class="prastavna-anim-alarm" cx="12" cy="13" r="6.5" fill="none" stroke="currentColor" stroke-width="3"/><path class="prastavna-anim-alarm" ${S} d="M12 9v4l2 2"/><path class="prastavna-anim-alarm" ${S} d="M5 3 2 6"/><path class="prastavna-anim-alarm" ${S} d="m22 6-3-3"/><path class="prastavna-anim-alarm" ${S} d="M6.38 18.7 4 21"/><path class="prastavna-anim-alarm" ${S} d="M17.64 18.67 20 21"/>`,
});

export const mic = createIcon({
  name: "animated-mic",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(MIC_CSS)}<path class="prastavna-anim-mic" d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>`,
});

export const micFilled = createIcon({
  name: "animated-mic-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(MIC_CSS)}<path class="prastavna-anim-mic" d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path ${S} d="M19 10v2a7 7 0 0 1-14 0v-2"/><line ${S} x1="12" x2="12" y1="19" y2="22"/>`,
});

export const camera = createIcon({
  name: "animated-camera",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(CAMERA_CSS)}<path class="prastavna-anim-camera" d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle class="prastavna-anim-camera" cx="12" cy="13" r="3"/>`,
});

export const cameraFilled = createIcon({
  name: "animated-camera-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(CAMERA_CSS)}<path class="prastavna-anim-camera" fill-rule="evenodd" d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3zM15 13a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"/><circle class="prastavna-anim-camera" cx="12" cy="13" r="1.25"/>`,
});

export const settings = createIcon({
  name: "animated-settings",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(SETTINGS_CSS)}<path class="prastavna-anim-settings" d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle class="prastavna-anim-settings" cx="12" cy="12" r="3"/>`,
});

export const settingsFilled = createIcon({
  name: "animated-settings-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(SETTINGS_CSS)}<path class="prastavna-anim-settings" fill-rule="evenodd" d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"/>`,
});

export const search = createIcon({
  name: "animated-search",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(SEARCH_CSS)}<circle class="prastavna-anim-search" cx="11" cy="11" r="8"/><path class="prastavna-anim-search" d="m21 21-4.3-4.3"/>`,
});

export const searchFilled = createIcon({
  name: "animated-search-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(SEARCH_CSS)}<circle class="prastavna-anim-search" cx="11" cy="11" r="8"/><path class="prastavna-anim-search" ${S} d="m21 21-4.3-4.3"/>`,
});

export const mail = createIcon({
  name: "animated-mail",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(MAIL_CSS)}<rect class="prastavna-anim-mail" width="20" height="16" x="2" y="4" rx="2"/><path class="prastavna-anim-mail" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>`,
});

export const mailFilled = createIcon({
  name: "animated-mail-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(MAIL_CSS)}<path class="prastavna-anim-mail" fill-rule="evenodd" d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 5.8L11.2 11.85Q12 12.35 12.8 11.85L21 5.8V8.4L13.1 13.65Q12 14.25 10.9 13.65L3 8.4Z"/>`,
});

export const lock = createIcon({
  name: "animated-lock",
  category: "animated",
  variant: "outline",
  svgContent: `${motion(LOCK_CSS)}<rect class="prastavna-anim-lock" width="18" height="11" x="3" y="11" rx="2" ry="2"/><path class="prastavna-anim-lock" d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
});

export const lockFilled = createIcon({
  name: "animated-lock-filled",
  category: "animated",
  variant: "filled",
  svgContent: `${motion(LOCK_CSS)}<rect class="prastavna-anim-lock" width="18" height="11" x="3" y="11" rx="2" ry="2"/><path class="prastavna-anim-lock" ${S} d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
});
