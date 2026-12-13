#!/usr/bin/env node
// Regenerate category tables, the full icon list, and the gallery index from
// the source exports.
//
// Usage:
//   node scripts/build-docs.mjs           # write docs
//   node scripts/build-docs.mjs --check    # fail if docs are out of date

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { categories, groups } from "./categories.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const checkOnly = process.argv.includes("--check");

function readIcons(category) {
  const file = resolve(root, "src/icons", category.directory, "index.ts");
  const source = readFileSync(file, "utf8");
  return [...source.matchAll(/export const (\w+) = createIcon/g)]
    .map((match) => match[1])
    .filter((name) => !name.endsWith("Filled"));
}

function rootName(category, local) {
  if (!category.prefix) return local;
  return category.prefix + local[0].toUpperCase() + local.slice(1);
}

function moduleName(directory) {
  return directory.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
}

const iconsByCategory = new Map(
  categories.map((category) => [category.directory, readIcons(category)]),
);

function markdownTable(headers, rows) {
  const widths = headers.map((header, index) =>
    Math.max(header.length, ...rows.map((row) => row[index].length)),
  );
  const renderRow = (row) =>
    `| ${row.map((cell, index) => cell.padEnd(widths[index])).join(" | ")} |`;
  return [
    renderRow(headers),
    `| ${widths.map((width) => "-".repeat(width)).join(" | ")} |`,
    ...rows.map(renderRow),
  ].join("\n");
}

function renderCategoryTables() {
  const lines = [];
  for (const group of groups) {
    const members = categories.filter((category) => category.group === group.id);
    lines.push(`### ${group.title} (${members.length} categories)`, "");
    const rows = members.map((category) => {
      const icons = iconsByCategory.get(category.directory);
      const examples = icons
        .slice(0, 7)
        .map((name) => `\`${name}\``)
        .join(", ");
      return [
        category.title,
        `\`@prastavna/icons/${category.directory}\``,
        String(icons.length),
        examples,
      ];
    });
    lines.push(markdownTable(["Category", "Subpath", "Icons (per variant)", "Examples"], rows), "");
  }
  lines.push(
    "Each category has outline + filled variants. Root imports use category-prefixed names (e.g. `homeHouse`, `businessChartBar`); subpath imports use short names (e.g. `house`, `chartBar`).",
    "",
  );
  return lines.join("\n");
}

function renderFullList() {
  const lines = [];
  for (const category of categories) {
    const icons = iconsByCategory.get(category.directory);
    const rows = [];
    for (const icon of icons) {
      rows.push([`\`${rootName(category, icon)}\``, `\`${icon}\``, "outline"]);
      rows.push([`\`${rootName(category, icon)}Filled\``, `\`${icon}Filled\``, "filled"]);
    }
    lines.push(`<details>`);
    lines.push(
      `<summary>${category.title} (${icons.length * 2} exports)</summary>`,
      "",
      markdownTable(["Root export", "Subpath export", "Variant"], rows),
    );
    lines.push("", "</details>", "");
  }
  return lines.join("\n");
}

function renderGalleryScript() {
  const imports = categories
    .map(
      (category) =>
        `import * as ${moduleName(category.directory)} from '../src/icons/${category.directory}/index.ts'`,
    )
    .join("\n");

  const categoryList = categories
    .map(
      (category) =>
        `  { title: '${category.title}', path: '@prastavna/icons/${category.directory}', module: ${moduleName(category.directory)} },`,
    )
    .join("\n");

  const groupList = groups
    .map((group) => {
      const members = categories
        .filter((category) => category.group === group.id)
        .map((category) => `'${category.title}'`)
        .join(", ");
      return `  {
    title: '${group.title}',
    id: '${group.id}',
    description: '${group.description}',
    categories: [${members}],
  },`;
    })
    .join("\n");

  return `<script setup lang="ts">
import { computed, ref } from 'vue'

// BEGIN GENERATED IMPORTS
${imports}
// END GENERATED IMPORTS

type IconFunction = (options?: Record<string, string | number>) => string

type IconPair = {
  key: string
  label: string
  searchText: string
  outline?: IconFunction
  filled?: IconFunction
}

type IconModule = Record<string, IconFunction>

// BEGIN GENERATED CATEGORIES
const categories = [
${categoryList}
]
// END GENERATED CATEGORIES

// BEGIN GENERATED GROUPS
const groups = [
${groupList}
]
// END GENERATED GROUPS
`;
}

function replaceBlock(source, start, end, content) {
  const startIndex = source.indexOf(start);
  const endIndex = source.indexOf(end, startIndex);
  if (startIndex === -1 || endIndex === -1) {
    throw new Error(`missing block "${start}" … "${end}"`);
  }
  return (
    source.slice(0, startIndex + start.length) + "\n" + content + "\n" + source.slice(endIndex)
  );
}

let readme = readFileSync(resolve(root, "README.md"), "utf8");
readme = replaceBlock(readme, "## Icon Categories\n", "## Full Icon List", renderCategoryTables());
readme = replaceBlock(readme, "## Full Icon List\n", "## SVG Conventions", renderFullList());

let gallery = readFileSync(resolve(root, "docs/gallery.md"), "utf8");
const scriptStart = gallery.indexOf('<script setup lang="ts">');
const scriptEnd = gallery.indexOf("function slugify");
if (scriptStart === -1 || scriptEnd === -1) throw new Error("unexpected gallery layout");
gallery = gallery.slice(0, scriptStart) + renderGalleryScript() + "\n" + gallery.slice(scriptEnd);

const outputs = [
  { file: "README.md", content: readme },
  { file: "docs/gallery.md", content: gallery },
];

let changed = 0;
for (const output of outputs) {
  const file = resolve(root, output.file);
  const current = existsSync(file) ? readFileSync(file, "utf8") : undefined;
  if (current === output.content) continue;
  changed += 1;
  if (checkOnly) {
    console.error(`out of date: ${output.file}`);
  } else {
    writeFileSync(file, output.content);
    console.log(`wrote ${output.file}`);
  }
}

if (checkOnly && changed > 0) {
  console.error(`\n${changed} generated file(s) out of date`);
  process.exit(1);
}

console.log(checkOnly ? "ok  docs in sync" : `ok  ${outputs.length} doc files`);
