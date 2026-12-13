import { describe, expect, test } from "vite-plus/test";
import {
  shield,
  shieldCheck,
  shieldX,
  shieldOff,
  shieldHalf,
  shieldLock,
  shieldPlus,
  shieldBolt,
  key,
  lockSquare,
  fingerprint,
  scan,
  password,
  auth2fa,
  userShield,
  lockAccess,
  lockCode,
  lockQuestion,
  circleKey,
  shieldFilled,
  shieldCheckFilled,
  shieldXFilled,
  shieldOffFilled,
  shieldHalfFilled,
  shieldLockFilled,
  shieldPlusFilled,
  shieldBoltFilled,
  keyFilled,
  lockSquareFilled,
  fingerprintFilled,
  scanFilled,
  passwordFilled,
  auth2faFilled,
  userShieldFilled,
  lockAccessFilled,
  lockCodeFilled,
  lockQuestionFilled,
  circleKeyFilled,
} from "../../src/icons/security/index.ts";

const outlineIcons = [
  { icon: shield, name: "security-shield" },
  { icon: shieldCheck, name: "security-shield-check" },
  { icon: shieldX, name: "security-shield-x" },
  { icon: shieldOff, name: "security-shield-off" },
  { icon: shieldHalf, name: "security-shield-half" },
  { icon: shieldLock, name: "security-shield-lock" },
  { icon: shieldPlus, name: "security-shield-plus" },
  { icon: shieldBolt, name: "security-shield-bolt" },
  { icon: key, name: "security-key" },
  { icon: lockSquare, name: "security-lock-square" },
  { icon: fingerprint, name: "security-fingerprint" },
  { icon: scan, name: "security-scan" },
  { icon: password, name: "security-password" },
  { icon: auth2fa, name: "security-auth2fa" },
  { icon: userShield, name: "security-user-shield" },
  { icon: lockAccess, name: "security-lock-access" },
  { icon: lockCode, name: "security-lock-code" },
  { icon: lockQuestion, name: "security-lock-question" },
  { icon: circleKey, name: "security-circle-key" },
];

const filledIcons = [
  { icon: shieldFilled, name: "security-shield-filled" },
  { icon: shieldCheckFilled, name: "security-shield-check-filled" },
  { icon: shieldXFilled, name: "security-shield-x-filled" },
  { icon: shieldOffFilled, name: "security-shield-off-filled" },
  { icon: shieldHalfFilled, name: "security-shield-half-filled" },
  { icon: shieldLockFilled, name: "security-shield-lock-filled" },
  { icon: shieldPlusFilled, name: "security-shield-plus-filled" },
  { icon: shieldBoltFilled, name: "security-shield-bolt-filled" },
  { icon: keyFilled, name: "security-key-filled" },
  { icon: lockSquareFilled, name: "security-lock-square-filled" },
  { icon: fingerprintFilled, name: "security-fingerprint-filled" },
  { icon: scanFilled, name: "security-scan-filled" },
  { icon: passwordFilled, name: "security-password-filled" },
  { icon: auth2faFilled, name: "security-auth2fa-filled" },
  { icon: userShieldFilled, name: "security-user-shield-filled" },
  { icon: lockAccessFilled, name: "security-lock-access-filled" },
  { icon: lockCodeFilled, name: "security-lock-code-filled" },
  { icon: lockQuestionFilled, name: "security-lock-question-filled" },
  { icon: circleKeyFilled, name: "security-circle-key-filled" },
];

describe("security icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("security");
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

describe("security icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("security");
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
