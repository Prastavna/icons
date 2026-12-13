import { describe, expect, test } from "vite-plus/test";
import * as icons from "../../src/index.ts";
import type { IconFunction } from "../../src/core/types.ts";

const entries = Object.entries(icons).filter(
  (entry): entry is [string, IconFunction] => typeof entry[1] === "function",
);

describe("icon pairs", () => {
  test("every outline icon has a filled counterpart", () => {
    for (const [name, icon] of entries) {
      if (name.endsWith("Filled") || icon.variant !== "outline") continue;
      expect(icons[`${name}Filled` as keyof typeof icons], name).toBeDefined();
    }
  });

  test("every filled icon has an outline counterpart", () => {
    for (const [name, icon] of entries) {
      if (!name.endsWith("Filled") || icon.variant !== "filled") continue;
      expect(icons[name.slice(0, -"Filled".length) as keyof typeof icons], name).toBeDefined();
    }
  });

  test("icon names are unique", () => {
    const seen = new Map<string, string>();
    for (const [name, icon] of entries) {
      expect(seen.has(icon.iconName), `${name} duplicates ${seen.get(icon.iconName)}`).toBe(false);
      seen.set(icon.iconName, name);
    }
  });

  test("every icon has non-empty geometry", () => {
    for (const [name, icon] of entries) {
      expect(icon.nodes.length, name).toBeGreaterThan(0);
    }
  });
});
