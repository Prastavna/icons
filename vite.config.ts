import { readdirSync } from "node:fs";
import { defineConfig } from "vite-plus";

const categories = readdirSync("src/icons", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const categoryEntries = Object.fromEntries(
  categories.map((category) => [`${category}/index`, `src/icons/${category}/index.ts`]),
);

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  pack: {
    entry: {
      index: "src/index.ts",
      core: "src/core/index.ts",
      ...categoryEntries,
    },
    dts: {
      tsgo: true,
    },
  },
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {},
});
