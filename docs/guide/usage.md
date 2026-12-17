# Usage

## Core options

```ts
import { businessChartBar } from "@prastavna/icons";

businessChartBar({ size: 20 });
businessChartBar({ width: 18, height: 28 });
businessChartBar({ color: "#0f172a", strokeWidth: 1.5 });
businessChartBar({ class: "icon icon-chart", "aria-hidden": "true" });
businessChartBar({ viewBox: "0 0 32 32", id: "chart-bar" });
```

## DOM usage

```ts
import { photographyCamera } from "@prastavna/icons";

const container = document.querySelector("#icon");

if (container) {
  container.innerHTML = photographyCamera({ size: 24, color: "currentColor" });
}
```

## React wrapper

```tsx
import { homeHouse } from "@prastavna/icons";

export function HouseIcon() {
  return <span dangerouslySetInnerHTML={{ __html: homeHouse({ size: 24 }) }} />;
}
```

## Vue wrapper

```vue
<script setup lang="ts">
import { foodCoffee } from "@prastavna/icons";

const svg = foodCoffee({ size: 24, color: "#7c3aed" });
</script>

<template>
  <span v-html="svg" />
</template>
```

## Metadata

Each icon function also exposes metadata.

```ts
import { homeHouse } from "@prastavna/icons";

homeHouse.iconName;
homeHouse.category;
homeHouse.variant;
homeHouse.viewBox;
homeHouse.svg;
homeHouse.nodes;
```

`nodes` is an array of plain objects. Use it to render an icon without
`innerHTML`:

```ts
import { check } from "@prastavna/icons/actions";

// [{ tag: "path", attrs: { d: "M20 6 9 17l-5-5" } }]
console.log(check.nodes);
```

## Accessibility

Icons are decorative by default. Output includes `aria-hidden="true"` and
`focusable="false"`. Pass `aria-label` for a meaningful icon:

```ts
const svg = uiAlertTriangle({ "aria-label": "Warning" });
// <svg … role="img" aria-label="Warning" focusable="false">…</svg>
```

## Rendering behavior

- Outline icons render with `fill="none"` and map `color` to `stroke`.
- Filled icons render with `stroke="none"` and map `color` to `fill`.
- `size` sets both width and height unless `width` or `height` override it.
- Arbitrary SVG attributes pass through to the root `<svg>` element.
- The default `aria-hidden` is omitted when a label or role is supplied.

## Animated icons

`@prastavna/icons/animated` contains motion-safe icons. Their CSS animations are embedded in the SVG and wrapped in `@media (prefers-reduced-motion: no-preference)`.

```ts
import { loader, heart } from "@prastavna/icons/animated";

loader({ size: 20 });
heart({ size: 24 });
```

Under `prefers-reduced-motion: reduce`, no animation CSS applies and the icon shows its static pose:

- `loader`, `refresh`, `sun`, `settings`: continuous spin
- `bell`, `alarm`, `trash`, `lock`, `search`: ring, rattle, or sway
- `heart`, `star`, `thumbUp`, `bookmark`, `sparkles`, `message`, `cloud`, `moon`, `mic`, `camera`, `mail`: pulse, bob, or twinkle
- `eye`: blink
- `check`: one-time draw, then rests
- `download`, `upload`: arrow bounce
- `send`: glide
- `copy`: back sheet slides

The inline `<style>` block is self-contained. A strict Content Security Policy that blocks inline styles shows the static icon instead.

## Categories

| Group             | Categories | Icons per variant |
| ----------------- | ---------: | ----------------: |
| Interface         |         23 |               417 |
| Animated          |          1 |                26 |
| Commerce and Work |          5 |                93 |
| Places and Travel |          8 |               155 |
| Lifestyle         |         12 |               279 |
| Brands            |          1 |                61 |
| Music             |         20 |               189 |

Each category also has its own subpath, such as `@prastavna/icons/home` or
`@prastavna/icons/business`. The [Gallery](/gallery) lists every category and
subpath.
