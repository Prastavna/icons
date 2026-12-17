---
layout: home

hero:
  name: "@prastavna/icons"
  text: "General-purpose icons as raw SVG strings"
  tagline: "1220 outline and 1220 filled icons across 70 categories, with a small callable API and structured nodes for safe rendering."
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Browse Gallery
      link: /gallery
    - theme: alt
      text: Framework Integrations
      link: /integrations

features:
  - title: Framework agnostic
    details: Every icon returns a plain SVG string, so the library works in React, Vue, Svelte, web components, and plain DOM code.
  - title: Broad coverage
    details: Interfaces, commerce, places, lifestyle, and an optional Music group for score notation, instruments, and playback.
  - title: Small callable API
    details: Icons accept size, width, height, color, viewBox, strokeWidth, class, and arbitrary SVG attributes.
---

<div class="lead">
  <p>
    <code>@prastavna/icons</code> is a framework-agnostic icon library for interfaces, commerce, places, and lifestyle, with an optional Music group.
    Each export is a function that returns a complete <code>&lt;svg&gt;</code> string and also exposes metadata such as
    <code>iconName</code>, <code>category</code>, <code>variant</code>, and <code>viewBox</code>.
  </p>
</div>

## Quick Start

```bash
vp add @prastavna/icons
```

```ts
import { homeHouse } from "@prastavna/icons";

const svg = homeHouse({ size: 28, color: "#7c3aed" });
element.innerHTML = svg;
```

<div class="quick-grid">
  <div class="quick-card">
    <h3>Guide</h3>
    <p>Install the package, choose root or subpath imports, and wire SVG output into your UI.</p>
    <p><a href="/guide/getting-started">Read the guide</a></p>
  </div>
  <div class="quick-card">
    <h3>API</h3>
    <p>See the icon function shape, supported options, metadata, and rendering behavior.</p>
    <p><a href="/api">Open the API reference</a></p>
  </div>
  <div class="quick-card">
    <h3>Gallery</h3>
    <p>Browse every export by category, search by name, and copy icon names directly from each card.</p>
    <p><a href="/gallery">Open the gallery</a></p>
  </div>
  <div class="quick-card">
    <h3>Integrations</h3>
    <p>See TypeScript examples for plain DOM usage plus React, Vue, Svelte, and Astro integrations.</p>
    <p><a href="/integrations">Open integration examples</a></p>
  </div>
</div>

## Included Categories

Interface, Commerce and Work, Places and Travel, and Lifestyle cover controls, cloud infrastructure, money, law, learning, buildings, homes, maps, transport, vehicles, weather, nature, food, health, science, design, sport, animals, mood, photography, astronomy, holidays, electrical, tools, and gaming. Brands cover common product and platform logos. Music is a single optional group for score notation, instruments, and playback.

## Why this library

- The output is raw SVG, not framework-specific components.
- Root exports use category-prefixed names like `homeHouse` and `businessChartBar`.
- Category subpaths use shorter names like `house` and `chartBar`.
- Both outline and filled variants are available for every icon.
- The default `viewBox` is `0 0 24 24`, but it can be overridden per call.
- The docs include framework-specific TypeScript examples for React, Vue, Svelte, Astro, and plain browser code.
