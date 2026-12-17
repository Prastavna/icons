# Getting Started

`@prastavna/icons` exports icons as plain SVG strings.

## Install

The package is hosted on GitHub Packages. The registry needs a token, even for public packages.

1. Create a GitHub token with the `read:packages` scope.
2. Add these lines to `~/.npmrc`:

```ini
@prastavna:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

3. Install:

```bash
npm install @prastavna/icons
```

pnpm and Yarn read the same `.npmrc`.

## Basic usage

```ts
import { homeHouse } from "@prastavna/icons";

const svg = homeHouse();
const large = homeHouse({ size: 32, color: "#111827" });

element.innerHTML = large;
```

## Filled variants

```ts
import { homeHouseFilled } from "@prastavna/icons";

const svg = homeHouseFilled({ size: 24 });
```

## Tree-shakeable subpath imports

Use category subpaths when you want shorter names and tighter imports.

```ts
import { house, houseFilled, sofa } from "@prastavna/icons/home";
import { chartBar, briefcase } from "@prastavna/icons/business";
```

## Import styles

| Pattern          | Example                                         | Notes                                            |
| ---------------- | ----------------------------------------------- | ------------------------------------------------ |
| Root import      | `import { homeHouse } from '@prastavna/icons'`  | Category-prefixed names across the full library. |
| Category subpath | `import { house } from '@prastavna/icons/home'` | Shorter names scoped to one category.            |

## Animated icons

The optional `@prastavna/icons/animated` subpath contains icons with CSS animations that play only when `prefers-reduced-motion` allows motion. With reduced motion enabled, they render as static icons.

```ts
import { loader, check } from "@prastavna/icons/animated";

const spinner = loader({ size: 20 });
const confirmation = check({ size: 20 });
```

## What each icon returns

Every icon is a callable function.

```ts
import { uiSettings } from "@prastavna/icons";

const svg = uiSettings({
  size: 28,
  color: "rebeccapurple",
  class: "icon-settings",
  "aria-label": "Settings",
});
```

That call returns a complete `<svg>` string, ready to inject into the DOM or pass into your framework wrapper. Every icon also exposes `nodes`, a structured array for renderers that must avoid `innerHTML`.

Icons are decorative by default (`aria-hidden="true"`, `focusable="false"`). Add `aria-label` when the icon carries meaning:

```ts
const svg = uiSettings({ "aria-label": "Settings" });
```

## Next steps

- Read [Usage](/guide/usage) for integration patterns.
- Read [API](/api) for the full option and metadata reference.
- Open the [Gallery](/gallery) to browse all icon categories.
