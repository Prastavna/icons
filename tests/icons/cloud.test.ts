import { describe, expect, test } from "vite-plus/test";
import {
  cloud,
  cloudBolt,
  cloudCheck,
  cloudCog,
  cloudComputing,
  cloudDataConnection,
  cloudDownload,
  cloudUpload,
  cloudFog,
  cloudHeart,
  cloudKey,
  cloudLock,
  cloudMinus,
  cloudNetwork,
  cloudOff,
  cloudPin,
  cloudPlus,
  cloudQuestion,
  cloudRain,
  cloudSearch,
  cloudShare,
  cloudSnow,
  cloudStar,
  cloudStorm,
  cloudX,
  cloudFilled,
  cloudBoltFilled,
  cloudCheckFilled,
  cloudCogFilled,
  cloudComputingFilled,
  cloudDataConnectionFilled,
  cloudDownloadFilled,
  cloudUploadFilled,
  cloudFogFilled,
  cloudHeartFilled,
  cloudKeyFilled,
  cloudLockFilled,
  cloudMinusFilled,
  cloudNetworkFilled,
  cloudOffFilled,
  cloudPinFilled,
  cloudPlusFilled,
  cloudQuestionFilled,
  cloudRainFilled,
  cloudSearchFilled,
  cloudShareFilled,
  cloudSnowFilled,
  cloudStarFilled,
  cloudStormFilled,
  cloudXFilled,
} from "../../src/icons/cloud/index.ts";

const outlineIcons = [
  { icon: cloud, name: "cloud-cloud" },
  { icon: cloudBolt, name: "cloud-cloud-bolt" },
  { icon: cloudCheck, name: "cloud-cloud-check" },
  { icon: cloudCog, name: "cloud-cloud-cog" },
  { icon: cloudComputing, name: "cloud-cloud-computing" },
  { icon: cloudDataConnection, name: "cloud-cloud-data-connection" },
  { icon: cloudDownload, name: "cloud-cloud-download" },
  { icon: cloudUpload, name: "cloud-cloud-upload" },
  { icon: cloudFog, name: "cloud-cloud-fog" },
  { icon: cloudHeart, name: "cloud-cloud-heart" },
  { icon: cloudKey, name: "cloud-cloud-key" },
  { icon: cloudLock, name: "cloud-cloud-lock" },
  { icon: cloudMinus, name: "cloud-cloud-minus" },
  { icon: cloudNetwork, name: "cloud-cloud-network" },
  { icon: cloudOff, name: "cloud-cloud-off" },
  { icon: cloudPin, name: "cloud-cloud-pin" },
  { icon: cloudPlus, name: "cloud-cloud-plus" },
  { icon: cloudQuestion, name: "cloud-cloud-question" },
  { icon: cloudRain, name: "cloud-cloud-rain" },
  { icon: cloudSearch, name: "cloud-cloud-search" },
  { icon: cloudShare, name: "cloud-cloud-share" },
  { icon: cloudSnow, name: "cloud-cloud-snow" },
  { icon: cloudStar, name: "cloud-cloud-star" },
  { icon: cloudStorm, name: "cloud-cloud-storm" },
  { icon: cloudX, name: "cloud-cloud-x" },
];

const filledIcons = [
  { icon: cloudFilled, name: "cloud-cloud-filled" },
  { icon: cloudBoltFilled, name: "cloud-cloud-bolt-filled" },
  { icon: cloudCheckFilled, name: "cloud-cloud-check-filled" },
  { icon: cloudCogFilled, name: "cloud-cloud-cog-filled" },
  { icon: cloudComputingFilled, name: "cloud-cloud-computing-filled" },
  { icon: cloudDataConnectionFilled, name: "cloud-cloud-data-connection-filled" },
  { icon: cloudDownloadFilled, name: "cloud-cloud-download-filled" },
  { icon: cloudUploadFilled, name: "cloud-cloud-upload-filled" },
  { icon: cloudFogFilled, name: "cloud-cloud-fog-filled" },
  { icon: cloudHeartFilled, name: "cloud-cloud-heart-filled" },
  { icon: cloudKeyFilled, name: "cloud-cloud-key-filled" },
  { icon: cloudLockFilled, name: "cloud-cloud-lock-filled" },
  { icon: cloudMinusFilled, name: "cloud-cloud-minus-filled" },
  { icon: cloudNetworkFilled, name: "cloud-cloud-network-filled" },
  { icon: cloudOffFilled, name: "cloud-cloud-off-filled" },
  { icon: cloudPinFilled, name: "cloud-cloud-pin-filled" },
  { icon: cloudPlusFilled, name: "cloud-cloud-plus-filled" },
  { icon: cloudQuestionFilled, name: "cloud-cloud-question-filled" },
  { icon: cloudRainFilled, name: "cloud-cloud-rain-filled" },
  { icon: cloudSearchFilled, name: "cloud-cloud-search-filled" },
  { icon: cloudShareFilled, name: "cloud-cloud-share-filled" },
  { icon: cloudSnowFilled, name: "cloud-cloud-snow-filled" },
  { icon: cloudStarFilled, name: "cloud-cloud-star-filled" },
  { icon: cloudStormFilled, name: "cloud-cloud-storm-filled" },
  { icon: cloudXFilled, name: "cloud-cloud-x-filled" },
];

describe("cloud icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("cloud");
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

describe("cloud icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("cloud");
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
