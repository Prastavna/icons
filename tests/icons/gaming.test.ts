import { describe, expect, test } from "vite-plus/test";
import {
  gamepad,
  gamepad2,
  gamepad3,
  dice,
  dice1,
  dice2,
  dice3,
  dice6,
  trophy,
  target,
  ghost,
  ghost2,
  alien,
  chess,
  chessBishop,
  chessKing,
  chessKnight,
  chessQueen,
  chessRook,
  crown,
  award,
  medal,
  puzzle,
  sword,
  ballBasketball,
  ballTennis,
  bowling,
  gamepadFilled,
  gamepad2Filled,
  gamepad3Filled,
  diceFilled,
  dice1Filled,
  dice2Filled,
  dice3Filled,
  dice6Filled,
  trophyFilled,
  targetFilled,
  ghostFilled,
  ghost2Filled,
  alienFilled,
  chessFilled,
  chessBishopFilled,
  chessKingFilled,
  chessKnightFilled,
  chessQueenFilled,
  chessRookFilled,
  crownFilled,
  awardFilled,
  medalFilled,
  puzzleFilled,
  swordFilled,
  ballBasketballFilled,
  ballTennisFilled,
  bowlingFilled,
} from "../../src/icons/gaming/index.ts";

const outlineIcons = [
  { icon: gamepad, name: "gaming-gamepad" },
  { icon: gamepad2, name: "gaming-gamepad2" },
  { icon: gamepad3, name: "gaming-gamepad3" },
  { icon: dice, name: "gaming-dice" },
  { icon: dice1, name: "gaming-dice1" },
  { icon: dice2, name: "gaming-dice2" },
  { icon: dice3, name: "gaming-dice3" },
  { icon: dice6, name: "gaming-dice6" },
  { icon: trophy, name: "gaming-trophy" },
  { icon: target, name: "gaming-target" },
  { icon: ghost, name: "gaming-ghost" },
  { icon: ghost2, name: "gaming-ghost2" },
  { icon: alien, name: "gaming-alien" },
  { icon: chess, name: "gaming-chess" },
  { icon: chessBishop, name: "gaming-chess-bishop" },
  { icon: chessKing, name: "gaming-chess-king" },
  { icon: chessKnight, name: "gaming-chess-knight" },
  { icon: chessQueen, name: "gaming-chess-queen" },
  { icon: chessRook, name: "gaming-chess-rook" },
  { icon: crown, name: "gaming-crown" },
  { icon: award, name: "gaming-award" },
  { icon: medal, name: "gaming-medal" },
  { icon: puzzle, name: "gaming-puzzle" },
  { icon: sword, name: "gaming-sword" },
  { icon: ballBasketball, name: "gaming-ball-basketball" },
  { icon: ballTennis, name: "gaming-ball-tennis" },
  { icon: bowling, name: "gaming-bowling" },
];

const filledIcons = [
  { icon: gamepadFilled, name: "gaming-gamepad-filled" },
  { icon: gamepad2Filled, name: "gaming-gamepad2-filled" },
  { icon: gamepad3Filled, name: "gaming-gamepad3-filled" },
  { icon: diceFilled, name: "gaming-dice-filled" },
  { icon: dice1Filled, name: "gaming-dice1-filled" },
  { icon: dice2Filled, name: "gaming-dice2-filled" },
  { icon: dice3Filled, name: "gaming-dice3-filled" },
  { icon: dice6Filled, name: "gaming-dice6-filled" },
  { icon: trophyFilled, name: "gaming-trophy-filled" },
  { icon: targetFilled, name: "gaming-target-filled" },
  { icon: ghostFilled, name: "gaming-ghost-filled" },
  { icon: ghost2Filled, name: "gaming-ghost2-filled" },
  { icon: alienFilled, name: "gaming-alien-filled" },
  { icon: chessFilled, name: "gaming-chess-filled" },
  { icon: chessBishopFilled, name: "gaming-chess-bishop-filled" },
  { icon: chessKingFilled, name: "gaming-chess-king-filled" },
  { icon: chessKnightFilled, name: "gaming-chess-knight-filled" },
  { icon: chessQueenFilled, name: "gaming-chess-queen-filled" },
  { icon: chessRookFilled, name: "gaming-chess-rook-filled" },
  { icon: crownFilled, name: "gaming-crown-filled" },
  { icon: awardFilled, name: "gaming-award-filled" },
  { icon: medalFilled, name: "gaming-medal-filled" },
  { icon: puzzleFilled, name: "gaming-puzzle-filled" },
  { icon: swordFilled, name: "gaming-sword-filled" },
  { icon: ballBasketballFilled, name: "gaming-ball-basketball-filled" },
  { icon: ballTennisFilled, name: "gaming-ball-tennis-filled" },
  { icon: bowlingFilled, name: "gaming-bowling-filled" },
];

describe("gaming icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("gaming");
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

describe("gaming icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("gaming");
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
