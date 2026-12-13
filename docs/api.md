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
import { noteQuarter } from "@prastavna/icons";

const svg = noteQuarter({
  size: 32,
  color: "#7c3aed",
  class: "music-icon",
  "aria-label": "Quarter note",
});

console.log(noteQuarter.iconName); // note-quarter
console.log(noteQuarter.category); // note
console.log(noteQuarter.variant); // outline
console.log(noteQuarter.viewBox); // 0 0 24 24
console.log(noteQuarter.nodes); // [{ tag: "ellipse", attrs: { … } }, …]
console.log(noteQuarter.svg); // default SVG string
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
  `polyline`, `ellipse`, `use` and `text`.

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

- Root exports use names like `noteQuarter`, `restHalf`, `clefTreble`, and `dynamicForte`.
- Filled root exports append `Filled`, such as `noteQuarterFilled`.
- Category subpath exports use shorter names such as `quarter`, `quarterFilled`, `treble`, and `trebleFilled`.
- `@prastavna/icons/core` exposes the icon authoring primitives.
