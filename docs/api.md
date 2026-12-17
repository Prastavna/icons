# API Reference

## `IconOptions`

```ts
interface IconOptions {
  size?: number;
  width?: number;
  height?: number;
  color?: string;
  class?: string;
  viewBox?: string;
  strokeWidth?: number;
  [key: string]: string | number | boolean | undefined;
}
```

## Option behavior

| Option        | Type   | Default        | Notes                                            |
| ------------- | ------ | -------------- | ------------------------------------------------ |
| `size`        | number | `24`           | Sets both width and height.                      |
| `width`       | number | `size`         | Overrides width independently.                   |
| `height`      | number | `size`         | Overrides height independently.                  |
| `color`       | string | `currentColor` | Maps to `stroke` for outline, `fill` for filled. |
| `class`       | string | none           | Adds a `class` attribute to the root `<svg>`.    |
| `viewBox`     | string | `0 0 24 24`    | Overrides the icon's default `viewBox`.          |
| `strokeWidth` | number | `2`            | Used by outline icons only.                      |

Any additional key is forwarded to the root `<svg>` element. Boolean values are
stringified.

## `IconFunction`

```ts
interface IconFunction {
  (options?: IconOptions): string;
  iconName: string;
  category: string;
  variant: "outline" | "filled";
  viewBox: string;
  nodes: readonly IconNode[];
  svg: string;
}
```

## `IconNode`

```ts
interface IconNode {
  tag: string;
  attrs: Record<string, string>;
  text?: string;
}
```

`nodes` contains the structured child elements. A UI library can render them
without `innerHTML`, `unsafeSVG` or a runtime SVG parser.

## Example

```ts
import { homeHouse } from "@prastavna/icons";

const svg = homeHouse({
  size: 32,
  color: "#7c3aed",
  class: "icon-home",
  "aria-label": "Home",
});

console.log(homeHouse.iconName); // home-house
console.log(homeHouse.category); // home
console.log(homeHouse.variant); // outline
console.log(homeHouse.viewBox); // 0 0 24 24
console.log(homeHouse.nodes); // [{ tag: "path", attrs: { … } }, …]
console.log(homeHouse.svg); // default SVG string
```

## Accessibility

The default output is decorative:

```html
<svg … aria-hidden="true" focusable="false">…</svg>
```

Pass `aria-label` or `aria-labelledby` when the icon carries meaning. The
function adds `role="img"` and drops `aria-hidden`:

```ts
const svg = uiAlertTriangle({ "aria-label": "Warning" });
```

An explicit `aria-hidden` value always wins.

## Output rules

- All exports return a complete `<svg>` string.
- Outline icons include `stroke-linecap="round"` and `stroke-linejoin="round"`.
- Filled icons set `stroke="none"`.
- The default `svg` metadata value is the same as calling the icon with no options.
- `nodes` uses only flat shape tags: `path`, `circle`, `rect`, `line`, `polygon`,
  `polyline`, `ellipse`, `use`, `text` and a restricted `style` block.
- Animated icons wrap their CSS in `@media (prefers-reduced-motion: no-preference)`,
  so reduced-motion users get a complete static icon.

## Filled variants

Every category exposes `-filled` exports for compatibility. Some are still
outline geometry with a fill applied, so treat them as experimental until the
filled redesign lands.

## Custom icons

`@prastavna/icons/core` exports the authoring primitives:

```ts
import { createIcon } from "@prastavna/icons/core";

export const check = createIcon({
  name: "check",
  category: "custom",
  variant: "outline",
  nodes: [{ tag: "path", attrs: { d: "M20 6 9 17l-5-5" } }],
});
```

`parseSvgContent` and `renderSvgContent` are also exported for conversion and
testing.

## Export surface

- Root exports use names like `homeHouse`, `businessChartBar`, and `animalCat`.
- Filled root exports append `Filled`, such as `homeHouseFilled`.
- Category subpath exports use shorter names such as `house`, `houseFilled`, `chartBar`, and `cat`.
- `@prastavna/icons/core` exposes the icon authoring primitives.
