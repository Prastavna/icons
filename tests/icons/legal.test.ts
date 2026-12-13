import { describe, expect, test } from "vite-plus/test";
import {
  gavel,
  scale,
  scaleOutline,
  certificate,
  certificate2,
  fileCertificate,
  license,
  idBadge,
  signature,
  contract,
  flag,
  flag2,
  flag3,
  fingerprint,
  buildingBank,
  shieldCheck,
  gavelFilled,
  scaleFilled,
  scaleOutlineFilled,
  certificateFilled,
  certificate2Filled,
  fileCertificateFilled,
  licenseFilled,
  idBadgeFilled,
  signatureFilled,
  contractFilled,
  flagFilled,
  flag2Filled,
  flag3Filled,
  fingerprintFilled,
  buildingBankFilled,
  shieldCheckFilled,
} from "../../src/icons/legal/index.ts";

const outlineIcons = [
  { icon: gavel, name: "legal-gavel" },
  { icon: scale, name: "legal-scale" },
  { icon: scaleOutline, name: "legal-scale-outline" },
  { icon: certificate, name: "legal-certificate" },
  { icon: certificate2, name: "legal-certificate2" },
  { icon: fileCertificate, name: "legal-file-certificate" },
  { icon: license, name: "legal-license" },
  { icon: idBadge, name: "legal-id-badge" },
  { icon: signature, name: "legal-signature" },
  { icon: contract, name: "legal-contract" },
  { icon: flag, name: "legal-flag" },
  { icon: flag2, name: "legal-flag2" },
  { icon: flag3, name: "legal-flag3" },
  { icon: fingerprint, name: "legal-fingerprint" },
  { icon: buildingBank, name: "legal-building-bank" },
  { icon: shieldCheck, name: "legal-shield-check" },
];

const filledIcons = [
  { icon: gavelFilled, name: "legal-gavel-filled" },
  { icon: scaleFilled, name: "legal-scale-filled" },
  { icon: scaleOutlineFilled, name: "legal-scale-outline-filled" },
  { icon: certificateFilled, name: "legal-certificate-filled" },
  { icon: certificate2Filled, name: "legal-certificate2-filled" },
  { icon: fileCertificateFilled, name: "legal-file-certificate-filled" },
  { icon: licenseFilled, name: "legal-license-filled" },
  { icon: idBadgeFilled, name: "legal-id-badge-filled" },
  { icon: signatureFilled, name: "legal-signature-filled" },
  { icon: contractFilled, name: "legal-contract-filled" },
  { icon: flagFilled, name: "legal-flag-filled" },
  { icon: flag2Filled, name: "legal-flag2-filled" },
  { icon: flag3Filled, name: "legal-flag3-filled" },
  { icon: fingerprintFilled, name: "legal-fingerprint-filled" },
  { icon: buildingBankFilled, name: "legal-building-bank-filled" },
  { icon: shieldCheckFilled, name: "legal-shield-check-filled" },
];

describe("legal icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("legal");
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

describe("legal icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("legal");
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
