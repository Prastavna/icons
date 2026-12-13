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
import { noteQuarter } from "@prastavna/icons";

const svg = noteQuarter();
const large = noteQuarter({ size: 32, color: "#111827" });

element.innerHTML = large;
```

## Filled variants

```ts
import { noteQuarterFilled } from "@prastavna/icons";

const svg = noteQuarterFilled({ size: 24 });
```

## Tree-shakeable subpath imports

Use category subpaths when you want shorter names and tighter imports.

```ts
import { quarter, quarterFilled } from "@prastavna/icons/notes";
import { treble, bass } from "@prastavna/icons/clefs";
```

## Import styles

| Pattern          | Example                                            | Notes                                            |
| ---------------- | -------------------------------------------------- | ------------------------------------------------ |
| Root import      | `import { noteQuarter } from '@prastavna/icons'`   | Category-prefixed names across the full library. |
| Category subpath | `import { quarter } from '@prastavna/icons/notes'` | Shorter names scoped to one category.            |

## What each icon returns

Every icon is a callable function.

```ts
import { clefTreble } from "@prastavna/icons";

const svg = clefTreble({
  size: 28,
  color: "rebeccapurple",
  class: "score-icon",
  "aria-label": "Treble clef",
});
```

That call returns a complete `<svg>` string, ready to inject into the DOM or pass into your framework wrapper. Every icon also exposes `nodes`, a structured array for renderers that must avoid `innerHTML`.

Icons are decorative by default (`aria-hidden="true"`, `focusable="false"`). Add `aria-label` when the icon carries meaning:

```ts
const svg = clefTreble({ "aria-label": "Treble clef" });
```

## Next steps

- Read [Usage](/guide/usage) for integration patterns.
- Read [API](/api) for the full option and metadata reference.
- Open the [Gallery](/gallery) to browse all icon categories.
