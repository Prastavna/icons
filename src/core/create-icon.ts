import { parseSvgContent, renderSvgContent } from "./parse-svg.ts";
import type { IconConfig, IconFunction, IconNode, IconOptions } from "./types.ts";

const KNOWN_OPTIONS = new Set([
  "size",
  "width",
  "height",
  "color",
  "class",
  "viewBox",
  "strokeWidth",
]);

function buildAttributes(config: IconConfig, options: IconOptions): Record<string, string> {
  const viewBox = options.viewBox ?? config.viewBox ?? "0 0 24 24";
  const size = options.size ?? 24;
  const width = options.width ?? size;
  const height = options.height ?? size;
  const color = options.color ?? "currentColor";

  const attrs: Record<string, string> = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox,
    width: String(width),
    height: String(height),
  };

  // Child geometry often uses currentColor. Setting the inherited `color`
  // property makes the option reach both the root paint and child paint.
  if (color !== "currentColor") {
    attrs["color"] = color;
  }

  if (config.variant === "outline") {
    attrs["stroke"] = color;
    attrs["fill"] = "none";
    attrs["stroke-width"] = String(options.strokeWidth ?? 2);
    attrs["stroke-linecap"] = "round";
    attrs["stroke-linejoin"] = "round";
  } else {
    attrs["fill"] = color;
    attrs["stroke"] = "none";
  }

  if (options.class) {
    attrs["class"] = options.class;
  }

  for (const [key, value] of Object.entries(options)) {
    if (!KNOWN_OPTIONS.has(key) && value !== undefined && !key.toLowerCase().startsWith("on")) {
      attrs[key] = String(value);
    }
  }

  const labelled =
    options["aria-label"] !== undefined ||
    options["aria-labelledby"] !== undefined ||
    options["role"] !== undefined;
  const hidden = options["aria-hidden"];

  // An icon is decorative unless the caller gives it a name. This is the safe
  // default: a control with visible text must not announce a second label.
  if (labelled) {
    if (attrs["role"] === undefined) attrs["role"] = "img";
  } else if (hidden === undefined) {
    attrs["aria-hidden"] = "true";
  }

  if (attrs["focusable"] === undefined) attrs["focusable"] = "false";

  return attrs;
}

function escapeAttribute(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderSvg(attrs: Record<string, string>, content: string): string {
  const attrStr = Object.entries(attrs)
    .map(([k, v]) => `${k}="${escapeAttribute(v)}"`)
    .join(" ");
  return `<svg ${attrStr}>${content}</svg>`;
}

export function createIcon(config: IconConfig): IconFunction {
  const defaultViewBox = config.viewBox ?? "0 0 24 24";
  let parsed: readonly IconNode[] | undefined = config.nodes;

  const nodes = (): readonly IconNode[] => {
    if (!parsed) {
      if (config.svgContent === undefined) {
        throw new Error(`Icon "${config.name}" has neither nodes nor svgContent`);
      }
      parsed = parseSvgContent(config.svgContent);
    }
    return parsed;
  };

  const fn = ((options?: IconOptions) => {
    const opts = options ?? {};
    const attrs = buildAttributes(config, opts);
    const content = config.svgContent ?? renderSvgContent(nodes());
    return renderSvg(attrs, content);
  }) as IconFunction;

  fn.iconName = config.name;
  fn.category = config.category;
  fn.variant = config.variant;
  fn.viewBox = defaultViewBox;

  Object.defineProperty(fn, "nodes", {
    get: nodes,
    enumerable: true,
  });

  Object.defineProperty(fn, "svg", {
    get() {
      return fn();
    },
    enumerable: true,
  });

  return fn;
}
