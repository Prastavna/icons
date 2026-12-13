#!/usr/bin/env node
// Regenerate the root barrel and package subpath exports from src/icons/*.
//
// Usage:
//   node scripts/build-index.mjs           # write files
//   node scripts/build-index.mjs --check   # fail if files are out of date

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { categories } from "./categories.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const checkOnly = process.argv.includes("--check");

function readIcons(category) {
  const file = resolve(root, "src/icons", category.directory, "index.ts");
  const source = readFileSync(file, "utf8");
  return [...source.matchAll(/export const (\w+) = createIcon/g)].map((match) => match[1]);
}

function rootName(category, local) {
  if (!category.prefix) return local;
  return category.prefix + local[0].toUpperCase() + local.slice(1);
}

function renderIndex() {
  const lines = [];
  for (const category of categories) {
    const icons = readIcons(category);
    lines.push(`// ${category.comment ?? category.title}`, "export {");
    for (const icon of icons) {
      lines.push(category.prefix ? `  ${icon} as ${rootName(category, icon)},` : `  ${icon},`);
    }
    lines.push(`} from "./icons/${category.directory}/index.ts";`, "");
  }
  lines.push("// Re-export types");
  lines.push('export type { IconOptions, IconFunction } from "./core/types.ts";');
  return lines.join("\n") + "\n";
}

function renderPackageExports(pkg) {
  const entries = categories.map((category) => [
    `./${category.directory}`,
    {
      types: `./dist/${category.directory}/index.d.mts`,
      default: `./dist/${category.directory}/index.mjs`,
    },
  ]);
  entries.push([
    "./core",
    {
      types: "./dist/core.d.mts",
      default: "./dist/core.mjs",
    },
  ]);
  entries.sort(([left], [right]) => left.localeCompare(right));
  return {
    ".": pkg.exports["."],
    ...Object.fromEntries(entries),
    "./package.json": "./package.json",
  };
}

const indexPath = resolve(root, "src/index.ts");
const packagePath = resolve(root, "package.json");
const pkg = JSON.parse(readFileSync(packagePath, "utf8"));

const outputs = [
  { file: indexPath, content: renderIndex() },
  {
    file: packagePath,
    content: JSON.stringify({ ...pkg, exports: renderPackageExports(pkg) }, null, 2) + "\n",
  },
];

let changed = 0;
for (const { file, content } of outputs) {
  const current = existsSync(file) ? readFileSync(file, "utf8") : undefined;
  if (current === content) continue;
  changed += 1;
  if (checkOnly) {
    console.error(`out of date: ${file.slice(root.length + 1)}`);
  } else {
    writeFileSync(file, content);
    console.log(`wrote ${file.slice(root.length + 1)}`);
  }
}

if (checkOnly && changed > 0) {
  console.error(`\n${changed} generated file(s) out of date`);
  process.exit(1);
}

console.log(checkOnly ? "ok  barrel and exports in sync" : "ok  barrel and exports");
