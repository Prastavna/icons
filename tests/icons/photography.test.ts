import { describe, expect, test } from "vite-plus/test";
import {
  camera,
  cameraRotate,
  cameraSelfie,
  photo,
  photoAlt,
  aperture,
  focus,
  focus2,
  focusAuto,
  focusCentered,
  zoom,
  zoomIn,
  zoomOut,
  zoomPan,
  zoomReset,
  album,
  photoScan,
  photoSensor,
  photoCompare,
  photoEdit,
  cameraFilled,
  cameraRotateFilled,
  cameraSelfieFilled,
  photoFilled,
  photoAltFilled,
  apertureFilled,
  focusFilled,
  focus2Filled,
  focusAutoFilled,
  focusCenteredFilled,
  zoomFilled,
  zoomInFilled,
  zoomOutFilled,
  zoomPanFilled,
  zoomResetFilled,
  albumFilled,
  photoScanFilled,
  photoSensorFilled,
  photoCompareFilled,
  photoEditFilled,
} from "../../src/icons/photography/index.ts";

const outlineIcons = [
  { icon: camera, name: "photography-camera" },
  { icon: cameraRotate, name: "photography-camera-rotate" },
  { icon: cameraSelfie, name: "photography-camera-selfie" },
  { icon: photo, name: "photography-photo" },
  { icon: photoAlt, name: "photography-photo-alt" },
  { icon: aperture, name: "photography-aperture" },
  { icon: focus, name: "photography-focus" },
  { icon: focus2, name: "photography-focus2" },
  { icon: focusAuto, name: "photography-focus-auto" },
  { icon: focusCentered, name: "photography-focus-centered" },
  { icon: zoom, name: "photography-zoom" },
  { icon: zoomIn, name: "photography-zoom-in" },
  { icon: zoomOut, name: "photography-zoom-out" },
  { icon: zoomPan, name: "photography-zoom-pan" },
  { icon: zoomReset, name: "photography-zoom-reset" },
  { icon: album, name: "photography-album" },
  { icon: photoScan, name: "photography-photo-scan" },
  { icon: photoSensor, name: "photography-photo-sensor" },
  { icon: photoCompare, name: "photography-photo-compare" },
  { icon: photoEdit, name: "photography-photo-edit" },
];

const filledIcons = [
  { icon: cameraFilled, name: "photography-camera-filled" },
  { icon: cameraRotateFilled, name: "photography-camera-rotate-filled" },
  { icon: cameraSelfieFilled, name: "photography-camera-selfie-filled" },
  { icon: photoFilled, name: "photography-photo-filled" },
  { icon: photoAltFilled, name: "photography-photo-alt-filled" },
  { icon: apertureFilled, name: "photography-aperture-filled" },
  { icon: focusFilled, name: "photography-focus-filled" },
  { icon: focus2Filled, name: "photography-focus2-filled" },
  { icon: focusAutoFilled, name: "photography-focus-auto-filled" },
  { icon: focusCenteredFilled, name: "photography-focus-centered-filled" },
  { icon: zoomFilled, name: "photography-zoom-filled" },
  { icon: zoomInFilled, name: "photography-zoom-in-filled" },
  { icon: zoomOutFilled, name: "photography-zoom-out-filled" },
  { icon: zoomPanFilled, name: "photography-zoom-pan-filled" },
  { icon: zoomResetFilled, name: "photography-zoom-reset-filled" },
  { icon: albumFilled, name: "photography-album-filled" },
  { icon: photoScanFilled, name: "photography-photo-scan-filled" },
  { icon: photoSensorFilled, name: "photography-photo-sensor-filled" },
  { icon: photoCompareFilled, name: "photography-photo-compare-filled" },
  { icon: photoEditFilled, name: "photography-photo-edit-filled" },
];

describe("photography icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("photography");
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

describe("photography icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("photography");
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
