import type { IconNode } from "./types.ts";

const OPEN_TAG = /<([a-zA-Z][\w:.-]*)((?:\s+[\w:.-]+="[^"]*")*)\s*(\/?)>/g;
const ATTRIBUTE = /([\w:.-]+)="([^"]*)"/g;

const VOID_TAGS = new Set([
  "path",
  "circle",
  "rect",
  "line",
  "polygon",
  "polyline",
  "ellipse",
  "use",
]);

function assertSafeCss(css: string): void {
  const checks: Array<[RegExp, string]> = [
    [/@import\b/i, "@import"],
    [/url\s*\(/i, "url()"],
    [/expression\s*\(/i, "expression()"],
    [/javascript\s*:/i, "javascript:"],
    [/behavior\s*:/i, "behavior:"],
    [/-moz-binding\b/i, "-moz-binding"],
    [/\\/, "CSS escapes"],
  ];
  for (const [pattern, label] of checks) {
    if (pattern.test(css)) {
      throw new Error(`Unsafe CSS in <style>: ${label} is not allowed`);
    }
  }
}

function parseAttributes(source: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  for (const match of source.matchAll(ATTRIBUTE)) {
    const name = match[1]!;
    const value = match[2]!;
    if (name.toLowerCase().startsWith("on")) {
      throw new Error(`Event handler attribute "${name}" is not allowed`);
    }
    if ((name === "href" || name === "xlink:href") && !value.startsWith("#")) {
      throw new Error(`External reference "${value}" is not allowed`);
    }
    attrs[name] = value;
  }
  return attrs;
}

/**
 * Parse the small SVG subset used by this package into plain nodes.
 *
 * The parser is intentionally strict. It accepts flat elements, self-closing
 * shapes, a single text element and a style block with safe CSS. Anything else
 * throws, so an author cannot smuggle markup or event handlers into an icon.
 */
export function parseSvgContent(content: string): IconNode[] {
  const nodes: IconNode[] = [];
  let cursor = 0;

  for (const match of content.matchAll(OPEN_TAG)) {
    const index = match.index ?? 0;
    const between = content.slice(cursor, index);
    if (between.trim() !== "") {
      throw new Error(`Unexpected SVG content before <${match[1]}>: ${between.trim()}`);
    }

    const tag = match[1]!;
    const attrs = parseAttributes(match[2] ?? "");
    const selfClosing = match[3] === "/";

    if (selfClosing || VOID_TAGS.has(tag)) {
      nodes.push({ tag, attrs });
      cursor = index + match[0].length;
      continue;
    }

    if (tag !== "text" && tag !== "style") {
      throw new Error(`Unsupported SVG container <${tag}>; icons must use flat shapes`);
    }

    const closeTag = `</${tag}>`;
    const close = content.indexOf(closeTag, index + match[0].length);
    if (close === -1) {
      throw new Error(`Unclosed <${tag}> element in SVG content`);
    }

    const text = content.slice(index + match[0].length, close);
    if (text.includes("<")) {
      throw new Error(`Nested markup inside <${tag}> is not supported`);
    }
    if (tag === "style") {
      assertSafeCss(text);
    }

    nodes.push({ tag, attrs, text });
    cursor = close + closeTag.length;
  }

  if (content.slice(cursor).trim() !== "") {
    throw new Error(
      `Unexpected SVG content after the last element: ${content.slice(cursor).trim()}`,
    );
  }

  return nodes;
}

function escapeAttribute(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function escapeText(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

/** Render structured nodes back to inner SVG markup. */
export function renderSvgContent(nodes: readonly IconNode[]): string {
  return nodes
    .map((node) => {
      const attrs = Object.entries(node.attrs)
        .map(([key, value]) => `${key}="${escapeAttribute(value)}"`)
        .join(" ");
      const open = attrs ? `<${node.tag} ${attrs}` : `<${node.tag}`;
      if (node.text === undefined) return `${open}/>`;
      return `${open}>${escapeText(node.text)}</${node.tag}>`;
    })
    .join("");
}
