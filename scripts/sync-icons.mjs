#!/usr/bin/env node
// Sync outline + filled icons from upstream sources into src/icons/<category>.
//
// Usage:
//   node scripts/sync-icons.mjs            # write category files and tests
//   node scripts/sync-icons.mjs --check     # fail if generated files differ
//
// Sources are pinned by version in scripts/icon-sources.mjs. Icons are read from
// node_modules when the package is installed, otherwise fetched from unpkg.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { TABLER_VERSION, tablerCategories } from "./icon-sources.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const checkOnly = process.argv.includes("--check");

const TABLER_BASE = `node_modules/@tabler/icons/icons`;
const TABLER_CDN = `https://unpkg.com/@tabler/icons@${TABLER_VERSION}/icons`;

function readSvg(kind, name) {
  const local = resolve(root, TABLER_BASE, kind, `${name}.svg`);
  if (existsSync(local)) return readFileSync(local, "utf8");
  return fetch(`${TABLER_CDN}/${kind}/${name}.svg`).then((response) => {
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Missing ${kind}/${name}.svg (${response.status})`);
    return response.text();
  });
}

function iconContent(svg, { filled, fallback }) {
  const inner = svg.match(/<svg\b[^>]*>([\s\S]*)<\/svg>/)?.[1] ?? "";
  let content = inner
    .replace(/<path\b[^>]*d="M0 0h24v24H0z"[^>]*\/>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s*\n\s*/g, "")
    .replace(/\s+\/>/g, "/>")
    .trim();

  if (filled && fallback) {
    // No upstream filled artwork exists. Keep the outline readable and give it
    // a heavier, solid treatment so the filled export is still visible.
    content = content
      .replace(/\sfill="[^"]*"/g, "")
      .replace(/\sstroke="[^"]*"/g, "")
      .replace(/\sstroke-width="[^"]*"/g, "")
      .replace(/\sstroke-linecap="[^"]*"/g, "")
      .replace(/\sstroke-linejoin="[^"]*"/g, "")
      .replace(
        /<(path|circle|rect|line|polyline|polygon|ellipse)([^>]*?)\/>/g,
        `<$1$2 fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
      );
  } else if (filled) {
    // Outline geometry turns into a silhouette through the root fill. Drop
    // inherited paint attributes that would hide it.
    content = content
      .replace(/\sfill="none"/g, "")
      .replace(/\sstroke="[^"]*"/g, "")
      .replace(/\sstroke-width="[^"]*"/g, "");
  }

  return content;
}

function kebab(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

function renderCategory(category) {
  const entries = [];
  for (const [localName, upstream] of Object.entries(category.icons)) {
    entries.push({ localName, upstream, kind: "outline" });
    entries.push({ localName: `${localName}Filled`, upstream, kind: "filled" });
  }

  const blocks = entries.map(({ localName, upstream, kind }) => ({
    localName,
    upstream,
    kind,
    svg: null,
  }));

  return Promise.all(
    blocks.map(async (block) => {
      const requested = await readSvg(block.kind, block.upstream);
      if (requested) {
        block.svg = requested;
      } else {
        block.svg = await readSvg("outline", block.upstream);
        block.fallback = true;
      }
      return block;
    }),
  ).then((resolved) => {
    const lines = [
      "// SVG paths sourced from Tabler Icons (https://tabler.io/icons) — MIT License",
      'import { createIcon } from "../../core/create-icon.ts";',
      "",
    ];

    for (const block of resolved) {
      const content = iconContent(block.svg, {
        filled: block.kind === "filled",
        fallback: block.fallback === true,
      });
      const iconName = `${category.prefix}-${kebab(block.localName.replace(/Filled$/, ""))}`;
      const fullName = block.kind === "filled" ? `${iconName}-filled` : iconName;
      const inline = `  svgContent: '${content}',`;
      lines.push(
        `export const ${block.localName} = createIcon({`,
        `  name: "${fullName}",`,
        `  category: "${category.prefix}",`,
        `  variant: "${block.kind}",`,
        ...(inline.length <= 100 ? [inline] : [`  svgContent:`, `    '${content}',`]),
        "});",
        "",
      );
    }

    return { directory: category.directory, source: lines.join("\n") };
  });
}

function renderTest(category, names) {
  const outline = names.map((name) => ({
    icon: name,
    iconName: `${category.prefix}-${kebab(name)}`,
  }));
  const filled = names.map((name) => ({
    icon: `${name}Filled`,
    iconName: `${category.prefix}-${kebab(name)}-filled`,
  }));

  const importList = [...names, ...names.map((name) => `${name}Filled`)];
  const table = (rows) =>
    rows.map((row) => `  { icon: ${row.icon}, name: "${row.iconName}" },`).join("\n");

  return `import { describe, expect, test } from "vite-plus/test";
import {
${importList.map((name) => `  ${name},`).join("\n")}
} from "../../src/icons/${category.directory}/index.ts";

const outlineIcons = [
${table(outline)}
];

const filledIcons = [
${table(filled)}
];

describe("${category.prefix} icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("${category.prefix}");
    expect(icon.variant).toBe("outline");
    expect(icon.viewBox).toBe("0 0 24 24");
  });

  test.each(outlineIcons)("$name returns valid SVG", ({ icon }) => {
    const svg = icon();
    expect(svg).toMatch(/^<svg /);
    expect(svg).toMatch(/<\\/svg>$/);
    expect(svg).toContain('stroke="currentColor"');
    expect(svg).toContain('fill="none"');
  });
});

describe("${category.prefix} icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("${category.prefix}");
    expect(icon.variant).toBe("filled");
    expect(icon.viewBox).toBe("0 0 24 24");
  });

  test.each(filledIcons)("$name returns valid SVG", ({ icon }) => {
    const svg = icon();
    expect(svg).toMatch(/^<svg /);
    expect(svg).toMatch(/<\\/svg>$/);
    expect(svg).toContain('fill="currentColor"');
    expect(svg).toContain('stroke="none"');
  });
});
`;
}

const outputs = [];
for (const category of tablerCategories) {
  const { directory, source } = await renderCategory(category);
  const names = Object.keys(category.icons);
  outputs.push(
    { file: resolve(root, "src/icons", directory, "index.ts"), content: source },
    {
      file: resolve(root, "tests/icons", `${directory}.test.ts`),
      content: renderTest(category, names),
    },
  );
}

let changed = 0;
for (const { file, content } of outputs) {
  const current = existsSync(file) ? readFileSync(file, "utf8") : undefined;
  if (current === content) continue;
  changed += 1;
  if (checkOnly) {
    console.error(`out of date: ${file.slice(root.length + 1)}`);
  } else {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
    console.log(`wrote ${file.slice(root.length + 1)}`);
  }
}

if (checkOnly && changed > 0) {
  console.error(`\n${changed} generated file(s) out of date`);
  process.exit(1);
}

console.log(
  checkOnly
    ? `ok  ${outputs.length / 2} generated categories in sync`
    : `ok  ${outputs.length / 2} categories, ${tablerCategories.reduce(
        (sum, category) => sum + Object.keys(category.icons).length * 2,
        0,
      )} exports`,
);
