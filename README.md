# @prastavna/icons

Framework-agnostic SVG icon library for interfaces, commerce, places, and lifestyle. The optional Music group adds score notation, instruments, and playback. The Animated category adds motion-safe icons that respect `prefers-reduced-motion`.

1220 outline icons and 1220 filled icons across 70 categories. Every icon is a callable function returning an SVG string, with metadata properties for introspection, structured nodes for safe rendering, and tree-shakeable subpath exports per category.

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

## Usage

### Basic

```ts
import { homeHouse } from "@prastavna/icons";

// Returns an SVG string
const svg = homeHouse();

// Inject into the DOM
element.innerHTML = homeHouse({ size: 20 });
```

### With options

```ts
const svg = homeHouse({ size: 32, color: "#333" });
const svg = homeHouse({ class: "icon-home", strokeWidth: 1.5 });
const svg = homeHouse({ width: 20, height: 24, "aria-hidden": "true" });
```

### Filled variants

```ts
import { homeHouseFilled } from "@prastavna/icons";

const svg = homeHouseFilled({ size: 24 });
```

### Subpath imports (tree-shaking)

Import short names directly from a category subpath instead of the root:

```ts
import { house, sofa, bed } from "@prastavna/icons/home";
import { chartBar, briefcase } from "@prastavna/icons/business";
import { houseFilled } from "@prastavna/icons/home";
```

### Animated icons

Animated icons live in the optional `@prastavna/icons/animated` subpath. They use CSS animations embedded in the SVG, wrapped in `@media (prefers-reduced-motion: no-preference)`. With reduced motion enabled, no animation CSS applies and the icon renders in its static pose.

```ts
import { loader, bell, heart, check } from "@prastavna/icons/animated";

const spinner = loader({ size: 20 });
const notification = bell({ "aria-label": "Notifications" });
```

`loader`, `refresh`, `sun`, and `settings` spin continuously. `bell`, `alarm`, `trash`, `lock`, and `search` ring, rattle, or sway. `heart`, `star`, `thumbUp`, `bookmark`, `sparkles`, `message`, `cloud`, `moon`, `mic`, `camera`, and `mail` pulse, bob, or twinkle, and `eye` blinks. `check` draws and erases in a loop. `download` and `upload` bounce their arrows, `send` glides, and `copy` slides its back sheet. The inline `<style>` block is part of the SVG string. A strict Content Security Policy that blocks inline styles may leave the static icon visible without animation.

### Metadata

Every icon function exposes static properties:

```ts
homeHouse.iconName; // "home-house"
homeHouse.category; // "home"
homeHouse.variant; // "outline"
homeHouse.viewBox; // "0 0 24 24"
homeHouse.svg; // default SVG string (no options applied)
homeHouse.nodes; // structured child nodes, e.g. [{ tag: "path", attrs: { d: "…" } }]
```

`nodes` is the safe path for UI libraries and web components. It contains plain
objects, so a renderer does not need `innerHTML` or an SVG parser at runtime.

### Accessibility

Icons are decorative by default. The output includes `aria-hidden="true"` and
`focusable="false"`, so an icon inside a labelled button does not create a second
accessible name.

Pass `aria-label` or `aria-labelledby` when the icon carries meaning on its own.
The function then adds `role="img"` and drops the decorative default:

```ts
const svg = uiAlertTriangle({ "aria-label": "Warning" });
```

### Structured nodes

```ts
import { check } from "@prastavna/icons/actions";

check.nodes;
// [{ tag: "path", attrs: { d: "M20 6 9 17l-5-5" } }]
```

The parser accepts a flat SVG subset: `path`, `circle`, `rect`, `line`,
`polygon`, `polyline`, `ellipse`, `use`, `text` and a restricted `style` block.
It rejects containers, nested markup and event-handler attributes. This keeps
the data safe to render.

### Filled variants

Every category exposes `-filled` exports for compatibility. Many of these,
especially in the Lucide-derived interface categories, reuse outline geometry
with a heavier solid treatment rather than dedicated solid artwork. Treat
filled variants as experimental until the redesign lands.

## API Reference

### `IconOptions`

```ts
interface IconOptions {
  size?: number; // sets width & height (default: 24)
  width?: number; // overrides width independently
  height?: number; // overrides height independently
  color?: string; // stroke (outline) or fill (filled) color (default: "currentColor")
  class?: string; // CSS class attribute
  viewBox?: string; // overrides viewBox (default: "0 0 24 24")
  strokeWidth?: number; // outline variants only (default: 2)
  [key: string]: string | number | boolean | undefined; // any additional SVG attribute
}
```

### `IconFunction`

```ts
interface IconFunction {
  (options?: IconOptions): string; // call to get SVG string
  iconName: string; // kebab-case name, e.g. "note-quarter"
  category: string; // category key, e.g. "note"
  variant: "outline" | "filled";
  viewBox: string; // e.g. "0 0 24 24"
  nodes: readonly IconNode[]; // structured child nodes
  svg: string; // default SVG string
}
```

### `IconNode`

```ts
interface IconNode {
  tag: string;
  attrs: Record<string, string>;
  text?: string;
}
```

### Custom icons

`@prastavna/icons/core` exports `createIcon`, `parseSvgContent` and
`renderSvgContent` for authors who need their own icon set:

```ts
import { createIcon } from "@prastavna/icons/core";

export const check = createIcon({
  name: "check",
  category: "custom",
  variant: "outline",
  nodes: [{ tag: "path", attrs: { d: "M20 6 9 17l-5-5" } }],
});
```

## Icon Categories

### Interface (23 categories)

| Category      | Subpath                          | Icons (per variant) | Examples                                                                                                   |
| ------------- | -------------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------- |
| Arrows        | `@prastavna/icons/arrows`        | 23                  | `arrowRight`, `arrowLeft`, `arrowUp`, `arrowDown`, `arrowUpRight`, `arrowDownLeft`, `chevronRight`         |
| Navigation    | `@prastavna/icons/navigation`    | 15                  | `home`, `menu`, `grid`, `list`, `sidebar`, `externalLink`, `anchor`                                        |
| Actions       | `@prastavna/icons/actions`       | 29                  | `edit`, `trash`, `copy`, `save`, `share`, `upload`, `download`                                             |
| UI            | `@prastavna/icons/ui`            | 21                  | `settings`, `eye`, `eyeOff`, `lock`, `unlock`, `star`, `heart`                                             |
| Layout        | `@prastavna/icons/layout`        | 36                  | `layout`, `layout2`, `dashboard`, `grid`, `list`, `kanban`, `sidebar`                                      |
| Editor        | `@prastavna/icons/editor`        | 30                  | `bold`, `italic`, `underline`, `strikethrough`, `alignLeft`, `alignCenter`, `alignRight`                   |
| Files         | `@prastavna/icons/files`         | 10                  | `file`, `folder`, `folderOpen`, `image`, `video`, `audio`, `fileText`                                      |
| Media         | `@prastavna/icons/media`         | 10                  | `camera`, `mic`, `micOff`, `speaker`, `monitor`, `tv`, `headphones`                                        |
| Data          | `@prastavna/icons/data`          | 10                  | `barChart`, `lineChart`, `pieChart`, `table`, `database`, `server`, `activity`                             |
| Cloud         | `@prastavna/icons/cloud`         | 25                  | `cloud`, `cloudBolt`, `cloudCheck`, `cloudCog`, `cloudComputing`, `cloudDataConnection`, `cloudDownload`   |
| Time          | `@prastavna/icons/time`          | 6                   | `clock`, `calendar`, `timer`, `hourglass`, `alarm`, `calendarDays`                                         |
| Status        | `@prastavna/icons/status`        | 16                  | `circleCheck`, `circleX`, `alertCircle`, `squareCheck`, `squareX`, `circleDot`, `ban`                      |
| Social        | `@prastavna/icons/social`        | 7                   | `link`, `link2`, `rss`, `qrCode`, `share2`, `thumbsUp`, `thumbsDown`                                       |
| Communication | `@prastavna/icons/communication` | 16                  | `mail`, `bell`, `bellOff`, `user`, `users`, `phone`, `messageCircle`                                       |
| Security      | `@prastavna/icons/security`      | 19                  | `shield`, `shieldCheck`, `shieldX`, `shieldOff`, `shieldHalf`, `shieldLock`, `shieldPlus`                  |
| Users         | `@prastavna/icons/users`         | 15                  | `check`, `x`, `cog`, `search`, `square`, `id`, `addressBook`                                               |
| Devices       | `@prastavna/icons/devices`       | 30                  | `mobile`, `desktop`, `laptop`, `tablet`, `smartwatch`, `imac`, `keyboard`                                  |
| Dev           | `@prastavna/icons/dev`           | 14                  | `code`, `terminal`, `bug`, `pkg`, `gitCommit`, `gitMerge`, `gitPullRequest`                                |
| Math          | `@prastavna/icons/math`          | 21                  | `calculator`, `divide`, `equal`, `infinity`, `mathFunction`, `squareRoot`, `ruler`                         |
| Numbers       | `@prastavna/icons/numbers`       | 11                  | `zero`, `one`, `two`, `three`, `four`, `five`, `six`                                                       |
| Letters       | `@prastavna/icons/letters`       | 26                  | `a`, `b`, `c`, `d`, `e`, `f`, `g`                                                                          |
| Gestures      | `@prastavna/icons/gestures`      | 19                  | `handClick`, `handStop`, `handGrab`, `handMove`, `handFinger`, `handTwoFingers`, `handLittleFinger`        |
| Shapes        | `@prastavna/icons/shapes`        | 8                   | `circleShape`, `squareShape`, `triangleShape`, `diamondShape`, `hexagonShape`, `octagonShape`, `starShape` |

### Animated (1 categories)

| Category | Subpath                     | Icons (per variant) | Examples                                                          |
| -------- | --------------------------- | ------------------- | ----------------------------------------------------------------- |
| Animated | `@prastavna/icons/animated` | 26                  | `loader`, `refresh`, `bell`, `heart`, `check`, `download`, `star` |

### Commerce and Work (5 categories)

| Category             | Subpath                      | Icons (per variant) | Examples                                                                                      |
| -------------------- | ---------------------------- | ------------------- | --------------------------------------------------------------------------------------------- |
| Commerce             | `@prastavna/icons/commerce`  | 8                   | `shoppingCart`, `shoppingBag`, `creditCard`, `receipt`, `wallet`, `dollarSign`, `percent`     |
| Currency             | `@prastavna/icons/currency`  | 19                  | `euro`, `pound`, `yen`, `rupee`, `ruble`, `won`, `bitcoin`                                    |
| Business             | `@prastavna/icons/business`  | 28                  | `briefcase`, `briefcase2`, `businessplan`, `chartBar`, `chartLine`, `chartPie`, `chartDonut`  |
| Legal and Government | `@prastavna/icons/legal`     | 16                  | `gavel`, `scale`, `scaleOutline`, `certificate`, `certificate2`, `fileCertificate`, `license` |
| Education            | `@prastavna/icons/education` | 22                  | `school`, `book`, `bookOpen`, `books`, `notebook`, `pencil`, `backpack`                       |

### Places and Travel (8 categories)

| Category  | Subpath                      | Icons (per variant) | Examples                                                                                     |
| --------- | ---------------------------- | ------------------- | -------------------------------------------------------------------------------------------- |
| Maps      | `@prastavna/icons/maps`      | 5                   | `mapPin`, `map`, `globe`, `navigation`, `route`                                              |
| Buildings | `@prastavna/icons/buildings` | 21                  | `office`, `bridge`, `castle`, `church`, `cottage`, `factory`, `lighthouse`                   |
| Home      | `@prastavna/icons/home`      | 27                  | `house`, `house2`, `sofa`, `armchair`, `armchair2`, `bed`, `lamp`                            |
| Transport | `@prastavna/icons/transport` | 13                  | `road`, `roadSign`, `trafficCone`, `barrierBlock`, `parking`, `parkingMeter`, `chargingPile` |
| Vehicles  | `@prastavna/icons/vehicles`  | 35                  | `car`, `carSuv`, `caravan`, `camper`, `bus`, `train`, `plane`                                |
| Weather   | `@prastavna/icons/weather`   | 8                   | `sun`, `moon`, `cloud`, `cloudRain`, `cloudSnow`, `wind`, `lightning`                        |
| Nature    | `@prastavna/icons/nature`    | 23                  | `leaf`, `trees`, `plant`, `flower`, `mountain`, `flame`, `droplet`                           |
| Food      | `@prastavna/icons/food`      | 23                  | `coffee`, `cup`, `bottle`, `milk`, `chefHat`, `pizza`, `burger`                              |

### Lifestyle (12 categories)

| Category    | Subpath                        | Icons (per variant) | Examples                                                                                                                |
| ----------- | ------------------------------ | ------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Health      | `@prastavna/icons/health`      | 27                  | `heartBroken`, `pill`, `pills`, `stethoscope`, `thermometer`, `firstAidKit`, `medicalCross`                             |
| Design      | `@prastavna/icons/design`      | 29                  | `pencil`, `brush`, `paint`, `palette`, `colorSwatch`, `colorFilter`, `contrast`                                         |
| Sports      | `@prastavna/icons/sports`      | 24                  | `ballAmericanFootball`, `ballBaseball`, `ballBasketball`, `ballBowling`, `ballFootball`, `ballTennis`, `ballVolleyball` |
| Science     | `@prastavna/icons/science`     | 17                  | `atom`, `atom2`, `flask`, `flask2`, `testPipe`, `testPipe2`, `microscope`                                               |
| Animals     | `@prastavna/icons/animals`     | 20                  | `cat`, `dog`, `dogBowl`, `horse`, `pig`, `deer`, `mouse`                                                                |
| Mood        | `@prastavna/icons/mood`        | 23                  | `smile`, `happy`, `sad`, `cry`, `neutral`, `angry`, `annoyed`                                                           |
| Photography | `@prastavna/icons/photography` | 20                  | `camera`, `cameraRotate`, `cameraSelfie`, `photo`, `photoAlt`, `aperture`, `focus`                                      |
| Astronomy   | `@prastavna/icons/astronomy`   | 29                  | `moon`, `moonStars`, `stars`, `star`, `planet`, `rocket`, `satellite`                                                   |
| Holidays    | `@prastavna/icons/holidays`    | 18                  | `gift`, `giftCard`, `giftOpen`, `cake`, `cakeRoll`, `balloon`, `confetti`                                               |
| Electrical  | `@prastavna/icons/electrical`  | 25                  | `bolt`, `plug`, `plugConnected`, `plugX`, `battery`, `battery1`, `battery2`                                             |
| Tools       | `@prastavna/icons/tools`       | 20                  | `tool`, `tools`, `hammer`, `hammerDrill`, `axe`, `shovel`, `shovelPitchforks`                                           |
| Gaming      | `@prastavna/icons/gaming`      | 27                  | `gamepad`, `gamepad2`, `gamepad3`, `dice`, `dice1`, `dice2`, `dice3`                                                    |

### Brands (1 categories)

| Category | Subpath                   | Icons (per variant) | Examples                                                                 |
| -------- | ------------------------- | ------------------- | ------------------------------------------------------------------------ |
| Brands   | `@prastavna/icons/brands` | 61                  | `github`, `githubCopilot`, `gitlab`, `git`, `google`, `apple`, `android` |

### Music (20 categories)

| Category          | Subpath                              | Icons (per variant) | Examples                                                                               |
| ----------------- | ------------------------------------ | ------------------- | -------------------------------------------------------------------------------------- |
| Notes             | `@prastavna/icons/notes`             | 14                  | `whole`, `half`, `quarter`, `eighth`, `sixteenth`, `thirtySecond`, `dottedHalf`        |
| Rests             | `@prastavna/icons/rests`             | 10                  | `whole`, `half`, `quarter`, `eighth`, `sixteenth`, `thirtySecond`, `sixtyFourth`       |
| Clefs             | `@prastavna/icons/clefs`             | 9                   | `treble`, `bass`, `alto`, `tenor`, `percussion`, `tab`, `subbass`                      |
| Accidentals       | `@prastavna/icons/accidentals`       | 10                  | `sharp`, `flat`, `natural`, `doubleSharp`, `doubleFlat`, `quarterSharp`, `quarterFlat` |
| Time Signatures   | `@prastavna/icons/time-signatures`   | 12                  | `common`, `cut`, `fourFour`, `threeFour`, `sixEight`, `twoFour`, `twoTwo`              |
| Dynamics          | `@prastavna/icons/dynamics`          | 13                  | `piano`, `forte`, `mezzoForte`, `mezzoPiano`, `fortissimo`, `pianissimo`, `crescendo`  |
| Articulations     | `@prastavna/icons/articulations`     | 15                  | `staccato`, `accent`, `tenuto`, `fermata`, `marcato`, `staccatissimo`, `doit`          |
| Ornaments         | `@prastavna/icons/ornaments`         | 5                   | `trill`, `mordent`, `turn`, `tremolo`, `graceNote`                                     |
| Repeats           | `@prastavna/icons/repeats`           | 10                  | `bar`, `sign`, `segno`, `coda`, `dalSegno`, `daCapo`, `fine`                           |
| Barlines          | `@prastavna/icons/barlines`          | 5                   | `single`, `double`, `final`, `repeatStart`, `repeatEnd`                                |
| Beams             | `@prastavna/icons/beams`             | 3                   | `single`, `double`, `triple`                                                           |
| Ties              | `@prastavna/icons/ties`              | 2                   | `above`, `below`                                                                       |
| Slurs             | `@prastavna/icons/slurs`             | 2                   | `above`, `below`                                                                       |
| Pedals            | `@prastavna/icons/pedals`            | 2                   | `down`, `up`                                                                           |
| Bows              | `@prastavna/icons/bows`              | 2                   | `down`, `up`                                                                           |
| Misc              | `@prastavna/icons/misc`              | 6                   | `metronome`, `tuningFork`, `staff`, `ledgerLine`, `brace`, `bracket`                   |
| Notation Extended | `@prastavna/icons/notation-extended` | 12                  | `breathMark`, `caesura`, `glissando`, `arpeggio`, `portamento`, `vibrato`, `harmonics` |
| Percussion        | `@prastavna/icons/percussion`        | 13                  | `kick`, `snare`, `hiHatClosed`, `hiHatOpen`, `ride`, `crash`, `tomHigh`                |
| Instruments       | `@prastavna/icons/instruments`       | 32                  | `guitar`, `piano`, `violin`, `drum`, `trumpet`, `saxophone`, `flute`                   |
| Player            | `@prastavna/icons/player`            | 12                  | `play`, `pause`, `stop`, `skipForward`, `skipBack`, `shuffle`, `repeat`                |

Each category has outline + filled variants. Root imports use category-prefixed names (e.g. `homeHouse`, `businessChartBar`); subpath imports use short names (e.g. `house`, `chartBar`).

## Full Icon List

<details>
<summary>Arrows (46 exports)</summary>

| Root export             | Subpath export          | Variant |
| ----------------------- | ----------------------- | ------- |
| `arrowRight`            | `arrowRight`            | outline |
| `arrowRightFilled`      | `arrowRightFilled`      | filled  |
| `arrowLeft`             | `arrowLeft`             | outline |
| `arrowLeftFilled`       | `arrowLeftFilled`       | filled  |
| `arrowUp`               | `arrowUp`               | outline |
| `arrowUpFilled`         | `arrowUpFilled`         | filled  |
| `arrowDown`             | `arrowDown`             | outline |
| `arrowDownFilled`       | `arrowDownFilled`       | filled  |
| `arrowUpRight`          | `arrowUpRight`          | outline |
| `arrowUpRightFilled`    | `arrowUpRightFilled`    | filled  |
| `arrowDownLeft`         | `arrowDownLeft`         | outline |
| `arrowDownLeftFilled`   | `arrowDownLeftFilled`   | filled  |
| `chevronRight`          | `chevronRight`          | outline |
| `chevronRightFilled`    | `chevronRightFilled`    | filled  |
| `chevronLeft`           | `chevronLeft`           | outline |
| `chevronLeftFilled`     | `chevronLeftFilled`     | filled  |
| `chevronUp`             | `chevronUp`             | outline |
| `chevronUpFilled`       | `chevronUpFilled`       | filled  |
| `chevronDown`           | `chevronDown`           | outline |
| `chevronDownFilled`     | `chevronDownFilled`     | filled  |
| `chevronsRight`         | `chevronsRight`         | outline |
| `chevronsRightFilled`   | `chevronsRightFilled`   | filled  |
| `chevronsLeft`          | `chevronsLeft`          | outline |
| `chevronsLeftFilled`    | `chevronsLeftFilled`    | filled  |
| `chevronsUpDown`        | `chevronsUpDown`        | outline |
| `chevronsUpDownFilled`  | `chevronsUpDownFilled`  | filled  |
| `moveRight`             | `moveRight`             | outline |
| `moveRightFilled`       | `moveRightFilled`       | filled  |
| `moveLeft`              | `moveLeft`              | outline |
| `moveLeftFilled`        | `moveLeftFilled`        | filled  |
| `cornerDownRight`       | `cornerDownRight`       | outline |
| `cornerDownRightFilled` | `cornerDownRightFilled` | filled  |
| `cornerUpLeft`          | `cornerUpLeft`          | outline |
| `cornerUpLeftFilled`    | `cornerUpLeftFilled`    | filled  |
| `arrowUpDown`           | `arrowUpDown`           | outline |
| `arrowUpDownFilled`     | `arrowUpDownFilled`     | filled  |
| `arrowLeftRight`        | `arrowLeftRight`        | outline |
| `arrowLeftRightFilled`  | `arrowLeftRightFilled`  | filled  |
| `rotateCw`              | `rotateCw`              | outline |
| `rotateCwFilled`        | `rotateCwFilled`        | filled  |
| `rotateCcw`             | `rotateCcw`             | outline |
| `rotateCcwFilled`       | `rotateCcwFilled`       | filled  |
| `expand`                | `expand`                | outline |
| `expandFilled`          | `expandFilled`          | filled  |
| `shrink`                | `shrink`                | outline |
| `shrinkFilled`          | `shrinkFilled`          | filled  |

</details>

<details>
<summary>Navigation (30 exports)</summary>

| Root export                      | Subpath export         | Variant |
| -------------------------------- | ---------------------- | ------- |
| `navigationHome`                 | `home`                 | outline |
| `navigationHomeFilled`           | `homeFilled`           | filled  |
| `navigationMenu`                 | `menu`                 | outline |
| `navigationMenuFilled`           | `menuFilled`           | filled  |
| `navigationGrid`                 | `grid`                 | outline |
| `navigationGridFilled`           | `gridFilled`           | filled  |
| `navigationList`                 | `list`                 | outline |
| `navigationListFilled`           | `listFilled`           | filled  |
| `navigationSidebar`              | `sidebar`              | outline |
| `navigationSidebarFilled`        | `sidebarFilled`        | filled  |
| `navigationExternalLink`         | `externalLink`         | outline |
| `navigationExternalLinkFilled`   | `externalLinkFilled`   | filled  |
| `navigationAnchor`               | `anchor`               | outline |
| `navigationAnchorFilled`         | `anchorFilled`         | filled  |
| `navigationCompass`              | `compass`              | outline |
| `navigationCompassFilled`        | `compassFilled`        | filled  |
| `navigationMoreHorizontal`       | `moreHorizontal`       | outline |
| `navigationMoreHorizontalFilled` | `moreHorizontalFilled` | filled  |
| `navigationMoreVertical`         | `moreVertical`         | outline |
| `navigationMoreVerticalFilled`   | `moreVerticalFilled`   | filled  |
| `navigationPanelLeft`            | `panelLeft`            | outline |
| `navigationPanelLeftFilled`      | `panelLeftFilled`      | filled  |
| `navigationPanelRight`           | `panelRight`           | outline |
| `navigationPanelRightFilled`     | `panelRightFilled`     | filled  |
| `navigationPanelBottom`          | `panelBottom`          | outline |
| `navigationPanelBottomFilled`    | `panelBottomFilled`    | filled  |
| `navigationColumns`              | `columns`              | outline |
| `navigationColumnsFilled`        | `columnsFilled`        | filled  |
| `navigationRows`                 | `rows`                 | outline |
| `navigationRowsFilled`           | `rowsFilled`           | filled  |

</details>

<details>
<summary>Actions (58 exports)</summary>

| Root export            | Subpath export   | Variant |
| ---------------------- | ---------------- | ------- |
| `actionEdit`           | `edit`           | outline |
| `actionEditFilled`     | `editFilled`     | filled  |
| `actionTrash`          | `trash`          | outline |
| `actionTrashFilled`    | `trashFilled`    | filled  |
| `actionCopy`           | `copy`           | outline |
| `actionCopyFilled`     | `copyFilled`     | filled  |
| `actionSave`           | `save`           | outline |
| `actionSaveFilled`     | `saveFilled`     | filled  |
| `actionShare`          | `share`          | outline |
| `actionShareFilled`    | `shareFilled`    | filled  |
| `actionUpload`         | `upload`         | outline |
| `actionUploadFilled`   | `uploadFilled`   | filled  |
| `actionDownload`       | `download`       | outline |
| `actionDownloadFilled` | `downloadFilled` | filled  |
| `actionRefresh`        | `refresh`        | outline |
| `actionRefreshFilled`  | `refreshFilled`  | filled  |
| `actionFilter`         | `filter`         | outline |
| `actionFilterFilled`   | `filterFilled`   | filled  |
| `actionSort`           | `sort`           | outline |
| `actionSortFilled`     | `sortFilled`     | filled  |
| `actionSearch`         | `search`         | outline |
| `actionSearchFilled`   | `searchFilled`   | filled  |
| `actionPlus`           | `plus`           | outline |
| `actionPlusFilled`     | `plusFilled`     | filled  |
| `actionMinus`          | `minus`          | outline |
| `actionMinusFilled`    | `minusFilled`    | filled  |
| `actionCheck`          | `check`          | outline |
| `actionCheckFilled`    | `checkFilled`    | filled  |
| `actionX`              | `x`              | outline |
| `actionXFilled`        | `xFilled`        | filled  |
| `actionZoomIn`         | `zoomIn`         | outline |
| `actionZoomInFilled`   | `zoomInFilled`   | filled  |
| `actionZoomOut`        | `zoomOut`        | outline |
| `actionZoomOutFilled`  | `zoomOutFilled`  | filled  |
| `actionScissors`       | `scissors`       | outline |
| `actionScissorsFilled` | `scissorsFilled` | filled  |
| `actionPin`            | `pin`            | outline |
| `actionPinFilled`      | `pinFilled`      | filled  |
| `actionSend`           | `send`           | outline |
| `actionSendFilled`     | `sendFilled`     | filled  |
| `actionUndo`           | `undo`           | outline |
| `actionUndoFilled`     | `undoFilled`     | filled  |
| `actionRedo`           | `redo`           | outline |
| `actionRedoFilled`     | `redoFilled`     | filled  |
| `actionCut`            | `cut`            | outline |
| `actionCutFilled`      | `cutFilled`      | filled  |
| `actionPaste`          | `paste`          | outline |
| `actionPasteFilled`    | `pasteFilled`    | filled  |
| `actionBookmark`       | `bookmark`       | outline |
| `actionBookmarkFilled` | `bookmarkFilled` | filled  |
| `actionStar`           | `star`           | outline |
| `actionStarFilled`     | `starFilled`     | filled  |
| `actionHeart`          | `heart`          | outline |
| `actionHeartFilled`    | `heartFilled`    | filled  |
| `actionLink`           | `link`           | outline |
| `actionLinkFilled`     | `linkFilled`     | filled  |
| `actionUnlink`         | `unlink`         | outline |
| `actionUnlinkFilled`   | `unlinkFilled`   | filled  |

</details>

<details>
<summary>UI (42 exports)</summary>

| Root export             | Subpath export        | Variant |
| ----------------------- | --------------------- | ------- |
| `uiSettings`            | `settings`            | outline |
| `uiSettingsFilled`      | `settingsFilled`      | filled  |
| `uiEye`                 | `eye`                 | outline |
| `uiEyeFilled`           | `eyeFilled`           | filled  |
| `uiEyeOff`              | `eyeOff`              | outline |
| `uiEyeOffFilled`        | `eyeOffFilled`        | filled  |
| `uiLock`                | `lock`                | outline |
| `uiLockFilled`          | `lockFilled`          | filled  |
| `uiUnlock`              | `unlock`              | outline |
| `uiUnlockFilled`        | `unlockFilled`        | filled  |
| `uiStar`                | `star`                | outline |
| `uiStarFilled`          | `starFilled`          | filled  |
| `uiHeart`               | `heart`               | outline |
| `uiHeartFilled`         | `heartFilled`         | filled  |
| `uiBookmark`            | `bookmark`            | outline |
| `uiBookmarkFilled`      | `bookmarkFilled`      | filled  |
| `uiFlag`                | `flag`                | outline |
| `uiFlagFilled`          | `flagFilled`          | filled  |
| `uiTag`                 | `tag`                 | outline |
| `uiTagFilled`           | `tagFilled`           | filled  |
| `uiBadge`               | `badge`               | outline |
| `uiBadgeFilled`         | `badgeFilled`         | filled  |
| `uiCircle`              | `circle`              | outline |
| `uiCircleFilled`        | `circleFilled`        | filled  |
| `uiSlash`               | `slash`               | outline |
| `uiSlashFilled`         | `slashFilled`         | filled  |
| `uiInfo`                | `info`                | outline |
| `uiInfoFilled`          | `infoFilled`          | filled  |
| `uiAlertTriangle`       | `alertTriangle`       | outline |
| `uiAlertTriangleFilled` | `alertTriangleFilled` | filled  |
| `uiHelpCircle`          | `helpCircle`          | outline |
| `uiHelpCircleFilled`    | `helpCircleFilled`    | filled  |
| `uiLoader`              | `loader`              | outline |
| `uiLoaderFilled`        | `loaderFilled`        | filled  |
| `uiToggle`              | `toggle`              | outline |
| `uiToggleFilled`        | `toggleFilled`        | filled  |
| `uiToggleOff`           | `toggleOff`           | outline |
| `uiToggleOffFilled`     | `toggleOffFilled`     | filled  |
| `uiSlider`              | `slider`              | outline |
| `uiSliderFilled`        | `sliderFilled`        | filled  |
| `uiTooltip`             | `tooltip`             | outline |
| `uiTooltipFilled`       | `tooltipFilled`       | filled  |

</details>

<details>
<summary>Layout (72 exports)</summary>

| Root export                        | Subpath export               | Variant |
| ---------------------------------- | ---------------------------- | ------- |
| `layoutLayout`                     | `layout`                     | outline |
| `layoutLayoutFilled`               | `layoutFilled`               | filled  |
| `layoutLayout2`                    | `layout2`                    | outline |
| `layoutLayout2Filled`              | `layout2Filled`              | filled  |
| `layoutDashboard`                  | `dashboard`                  | outline |
| `layoutDashboardFilled`            | `dashboardFilled`            | filled  |
| `layoutGrid`                       | `grid`                       | outline |
| `layoutGridFilled`                 | `gridFilled`                 | filled  |
| `layoutList`                       | `list`                       | outline |
| `layoutListFilled`                 | `listFilled`                 | filled  |
| `layoutKanban`                     | `kanban`                     | outline |
| `layoutKanbanFilled`               | `kanbanFilled`               | filled  |
| `layoutSidebar`                    | `sidebar`                    | outline |
| `layoutSidebarFilled`              | `sidebarFilled`              | filled  |
| `layoutSidebarLeftCollapse`        | `sidebarLeftCollapse`        | outline |
| `layoutSidebarLeftCollapseFilled`  | `sidebarLeftCollapseFilled`  | filled  |
| `layoutSidebarRightCollapse`       | `sidebarRightCollapse`       | outline |
| `layoutSidebarRightCollapseFilled` | `sidebarRightCollapseFilled` | filled  |
| `layoutColumns`                    | `columns`                    | outline |
| `layoutColumnsFilled`              | `columnsFilled`              | filled  |
| `layoutRows`                       | `rows`                       | outline |
| `layoutRowsFilled`                 | `rowsFilled`                 | filled  |
| `layoutNavbar`                     | `navbar`                     | outline |
| `layoutNavbarFilled`               | `navbarFilled`               | filled  |
| `layoutBottombar`                  | `bottombar`                  | outline |
| `layoutBottombarFilled`            | `bottombarFilled`            | filled  |
| `layoutCards`                      | `cards`                      | outline |
| `layoutCardsFilled`                | `cardsFilled`                | filled  |
| `layoutBoard`                      | `board`                      | outline |
| `layoutBoardFilled`                | `boardFilled`                | filled  |
| `layoutColumns1`                   | `columns1`                   | outline |
| `layoutColumns1Filled`             | `columns1Filled`             | filled  |
| `layoutColumns2`                   | `columns2`                   | outline |
| `layoutColumns2Filled`             | `columns2Filled`             | filled  |
| `layoutColumns3`                   | `columns3`                   | outline |
| `layoutColumns3Filled`             | `columns3Filled`             | filled  |
| `layoutStack`                      | `stack`                      | outline |
| `layoutStackFilled`                | `stackFilled`                | filled  |
| `layoutStack2`                     | `stack2`                     | outline |
| `layoutStack2Filled`               | `stack2Filled`               | filled  |
| `layoutStack3`                     | `stack3`                     | outline |
| `layoutStack3Filled`               | `stack3Filled`               | filled  |
| `layoutMaximize`                   | `maximize`                   | outline |
| `layoutMaximizeFilled`             | `maximizeFilled`             | filled  |
| `layoutMinimize`                   | `minimize`                   | outline |
| `layoutMinimizeFilled`             | `minimizeFilled`             | filled  |
| `layoutCrop`                       | `crop`                       | outline |
| `layoutCropFilled`                 | `cropFilled`                 | filled  |
| `layoutResize`                     | `resize`                     | outline |
| `layoutResizeFilled`               | `resizeFilled`               | filled  |
| `layoutWindow`                     | `window`                     | outline |
| `layoutWindowFilled`               | `windowFilled`               | filled  |
| `layoutSeparator`                  | `separator`                  | outline |
| `layoutSeparatorFilled`            | `separatorFilled`            | filled  |
| `layoutDistributeHorizontal`       | `distributeHorizontal`       | outline |
| `layoutDistributeHorizontalFilled` | `distributeHorizontalFilled` | filled  |
| `layoutDistributeVertical`         | `distributeVertical`         | outline |
| `layoutDistributeVerticalFilled`   | `distributeVerticalFilled`   | filled  |
| `layoutPictureInPicture`           | `pictureInPicture`           | outline |
| `layoutPictureInPictureFilled`     | `pictureInPictureFilled`     | filled  |
| `layoutBoxAlignTop`                | `boxAlignTop`                | outline |
| `layoutBoxAlignTopFilled`          | `boxAlignTopFilled`          | filled  |
| `layoutBoxAlignBottom`             | `boxAlignBottom`             | outline |
| `layoutBoxAlignBottomFilled`       | `boxAlignBottomFilled`       | filled  |
| `layoutBoxAlignLeft`               | `boxAlignLeft`               | outline |
| `layoutBoxAlignLeftFilled`         | `boxAlignLeftFilled`         | filled  |
| `layoutBoxAlignRight`              | `boxAlignRight`              | outline |
| `layoutBoxAlignRightFilled`        | `boxAlignRightFilled`        | filled  |
| `layoutBorderAll`                  | `borderAll`                  | outline |
| `layoutBorderAllFilled`            | `borderAllFilled`            | filled  |
| `layoutBorderNone`                 | `borderNone`                 | outline |
| `layoutBorderNoneFilled`           | `borderNoneFilled`           | filled  |

</details>

<details>
<summary>Editor (60 exports)</summary>

| Root export                   | Subpath export          | Variant |
| ----------------------------- | ----------------------- | ------- |
| `editorBold`                  | `bold`                  | outline |
| `editorBoldFilled`            | `boldFilled`            | filled  |
| `editorItalic`                | `italic`                | outline |
| `editorItalicFilled`          | `italicFilled`          | filled  |
| `editorUnderline`             | `underline`             | outline |
| `editorUnderlineFilled`       | `underlineFilled`       | filled  |
| `editorStrikethrough`         | `strikethrough`         | outline |
| `editorStrikethroughFilled`   | `strikethroughFilled`   | filled  |
| `editorAlignLeft`             | `alignLeft`             | outline |
| `editorAlignLeftFilled`       | `alignLeftFilled`       | filled  |
| `editorAlignCenter`           | `alignCenter`           | outline |
| `editorAlignCenterFilled`     | `alignCenterFilled`     | filled  |
| `editorAlignRight`            | `alignRight`            | outline |
| `editorAlignRightFilled`      | `alignRightFilled`      | filled  |
| `editorAlignJustify`          | `alignJustify`          | outline |
| `editorAlignJustifyFilled`    | `alignJustifyFilled`    | filled  |
| `editorBlockquote`            | `blockquote`            | outline |
| `editorBlockquoteFilled`      | `blockquoteFilled`      | filled  |
| `editorHeading`               | `heading`               | outline |
| `editorHeadingFilled`         | `headingFilled`         | filled  |
| `editorIndentIncrease`        | `indentIncrease`        | outline |
| `editorIndentIncreaseFilled`  | `indentIncreaseFilled`  | filled  |
| `editorIndentDecrease`        | `indentDecrease`        | outline |
| `editorIndentDecreaseFilled`  | `indentDecreaseFilled`  | filled  |
| `editorHighlight`             | `highlight`             | outline |
| `editorHighlightFilled`       | `highlightFilled`       | filled  |
| `editorSubscript`             | `subscript`             | outline |
| `editorSubscriptFilled`       | `subscriptFilled`       | filled  |
| `editorSuperscript`           | `superscript`           | outline |
| `editorSuperscriptFilled`     | `superscriptFilled`     | filled  |
| `editorPilcrow`               | `pilcrow`               | outline |
| `editorPilcrowFilled`         | `pilcrowFilled`         | filled  |
| `editorTypography`            | `typography`            | outline |
| `editorTypographyFilled`      | `typographyFilled`      | filled  |
| `editorTextSize`              | `textSize`              | outline |
| `editorTextSizeFilled`        | `textSizeFilled`        | filled  |
| `editorLetterCase`            | `letterCase`            | outline |
| `editorLetterCaseFilled`      | `letterCaseFilled`      | filled  |
| `editorListNumbers`           | `listNumbers`           | outline |
| `editorListNumbersFilled`     | `listNumbersFilled`     | filled  |
| `editorListCheck`             | `listCheck`             | outline |
| `editorListCheckFilled`       | `listCheckFilled`       | filled  |
| `editorMarkdown`              | `markdown`              | outline |
| `editorMarkdownFilled`        | `markdownFilled`        | filled  |
| `editorLineHeight`            | `lineHeight`            | outline |
| `editorLineHeightFilled`      | `lineHeightFilled`      | filled  |
| `editorTextWrap`              | `textWrap`              | outline |
| `editorTextWrapFilled`        | `textWrapFilled`        | filled  |
| `editorTextColor`             | `textColor`             | outline |
| `editorTextColorFilled`       | `textColorFilled`       | filled  |
| `editorClearFormatting`       | `clearFormatting`       | outline |
| `editorClearFormattingFilled` | `clearFormattingFilled` | filled  |
| `editorQuote`                 | `quote`                 | outline |
| `editorQuoteFilled`           | `quoteFilled`           | filled  |
| `editorBaseline`              | `baseline`              | outline |
| `editorBaselineFilled`        | `baselineFilled`        | filled  |
| `editorTextRecognition`       | `textRecognition`       | outline |
| `editorTextRecognitionFilled` | `textRecognitionFilled` | filled  |
| `editorForms`                 | `forms`                 | outline |
| `editorFormsFilled`           | `formsFilled`           | filled  |

</details>

<details>
<summary>Files (20 exports)</summary>

| Root export            | Subpath export     | Variant |
| ---------------------- | ------------------ | ------- |
| `fileFile`             | `file`             | outline |
| `fileFileFilled`       | `fileFilled`       | filled  |
| `fileFolder`           | `folder`           | outline |
| `fileFolderFilled`     | `folderFilled`     | filled  |
| `fileFolderOpen`       | `folderOpen`       | outline |
| `fileFolderOpenFilled` | `folderOpenFilled` | filled  |
| `fileImage`            | `image`            | outline |
| `fileImageFilled`      | `imageFilled`      | filled  |
| `fileVideo`            | `video`            | outline |
| `fileVideoFilled`      | `videoFilled`      | filled  |
| `fileAudio`            | `audio`            | outline |
| `fileAudioFilled`      | `audioFilled`      | filled  |
| `fileFileText`         | `fileText`         | outline |
| `fileFileTextFilled`   | `fileTextFilled`   | filled  |
| `fileFileCode`         | `fileCode`         | outline |
| `fileFileCodeFilled`   | `fileCodeFilled`   | filled  |
| `fileArchive`          | `archive`          | outline |
| `fileArchiveFilled`    | `archiveFilled`    | filled  |
| `fileHardDrive`        | `hardDrive`        | outline |
| `fileHardDriveFilled`  | `hardDriveFilled`  | filled  |

</details>

<details>
<summary>Media (20 exports)</summary>

| Root export              | Subpath export      | Variant |
| ------------------------ | ------------------- | ------- |
| `mediaCamera`            | `camera`            | outline |
| `mediaCameraFilled`      | `cameraFilled`      | filled  |
| `mediaMic`               | `mic`               | outline |
| `mediaMicFilled`         | `micFilled`         | filled  |
| `mediaMicOff`            | `micOff`            | outline |
| `mediaMicOffFilled`      | `micOffFilled`      | filled  |
| `mediaSpeaker`           | `speaker`           | outline |
| `mediaSpeakerFilled`     | `speakerFilled`     | filled  |
| `mediaMonitor`           | `monitor`           | outline |
| `mediaMonitorFilled`     | `monitorFilled`     | filled  |
| `mediaTv`                | `tv`                | outline |
| `mediaTvFilled`          | `tvFilled`          | filled  |
| `mediaHeadphones`        | `headphones`        | outline |
| `mediaHeadphonesFilled`  | `headphonesFilled`  | filled  |
| `mediaRadio`             | `radio`             | outline |
| `mediaRadioFilled`       | `radioFilled`       | filled  |
| `mediaCameraOff`         | `cameraOff`         | outline |
| `mediaCameraOffFilled`   | `cameraOffFilled`   | filled  |
| `mediaScreenShare`       | `screenShare`       | outline |
| `mediaScreenShareFilled` | `screenShareFilled` | filled  |

</details>

<details>
<summary>Data (20 exports)</summary>

| Root export              | Subpath export       | Variant |
| ------------------------ | -------------------- | ------- |
| `dataBarChart`           | `barChart`           | outline |
| `dataBarChartFilled`     | `barChartFilled`     | filled  |
| `dataLineChart`          | `lineChart`          | outline |
| `dataLineChartFilled`    | `lineChartFilled`    | filled  |
| `dataPieChart`           | `pieChart`           | outline |
| `dataPieChartFilled`     | `pieChartFilled`     | filled  |
| `dataTable`              | `table`              | outline |
| `dataTableFilled`        | `tableFilled`        | filled  |
| `dataDatabase`           | `database`           | outline |
| `dataDatabaseFilled`     | `databaseFilled`     | filled  |
| `dataServer`             | `server`             | outline |
| `dataServerFilled`       | `serverFilled`       | filled  |
| `dataActivity`           | `activity`           | outline |
| `dataActivityFilled`     | `activityFilled`     | filled  |
| `dataTrendingUp`         | `trendingUp`         | outline |
| `dataTrendingUpFilled`   | `trendingUpFilled`   | filled  |
| `dataTrendingDown`       | `trendingDown`       | outline |
| `dataTrendingDownFilled` | `trendingDownFilled` | filled  |
| `dataGitBranch`          | `gitBranch`          | outline |
| `dataGitBranchFilled`    | `gitBranchFilled`    | filled  |

</details>

<details>
<summary>Cloud (50 exports)</summary>

| Root export                      | Subpath export              | Variant |
| -------------------------------- | --------------------------- | ------- |
| `cloudCloud`                     | `cloud`                     | outline |
| `cloudCloudFilled`               | `cloudFilled`               | filled  |
| `cloudCloudBolt`                 | `cloudBolt`                 | outline |
| `cloudCloudBoltFilled`           | `cloudBoltFilled`           | filled  |
| `cloudCloudCheck`                | `cloudCheck`                | outline |
| `cloudCloudCheckFilled`          | `cloudCheckFilled`          | filled  |
| `cloudCloudCog`                  | `cloudCog`                  | outline |
| `cloudCloudCogFilled`            | `cloudCogFilled`            | filled  |
| `cloudCloudComputing`            | `cloudComputing`            | outline |
| `cloudCloudComputingFilled`      | `cloudComputingFilled`      | filled  |
| `cloudCloudDataConnection`       | `cloudDataConnection`       | outline |
| `cloudCloudDataConnectionFilled` | `cloudDataConnectionFilled` | filled  |
| `cloudCloudDownload`             | `cloudDownload`             | outline |
| `cloudCloudDownloadFilled`       | `cloudDownloadFilled`       | filled  |
| `cloudCloudUpload`               | `cloudUpload`               | outline |
| `cloudCloudUploadFilled`         | `cloudUploadFilled`         | filled  |
| `cloudCloudFog`                  | `cloudFog`                  | outline |
| `cloudCloudFogFilled`            | `cloudFogFilled`            | filled  |
| `cloudCloudHeart`                | `cloudHeart`                | outline |
| `cloudCloudHeartFilled`          | `cloudHeartFilled`          | filled  |
| `cloudCloudKey`                  | `cloudKey`                  | outline |
| `cloudCloudKeyFilled`            | `cloudKeyFilled`            | filled  |
| `cloudCloudLock`                 | `cloudLock`                 | outline |
| `cloudCloudLockFilled`           | `cloudLockFilled`           | filled  |
| `cloudCloudMinus`                | `cloudMinus`                | outline |
| `cloudCloudMinusFilled`          | `cloudMinusFilled`          | filled  |
| `cloudCloudNetwork`              | `cloudNetwork`              | outline |
| `cloudCloudNetworkFilled`        | `cloudNetworkFilled`        | filled  |
| `cloudCloudOff`                  | `cloudOff`                  | outline |
| `cloudCloudOffFilled`            | `cloudOffFilled`            | filled  |
| `cloudCloudPin`                  | `cloudPin`                  | outline |
| `cloudCloudPinFilled`            | `cloudPinFilled`            | filled  |
| `cloudCloudPlus`                 | `cloudPlus`                 | outline |
| `cloudCloudPlusFilled`           | `cloudPlusFilled`           | filled  |
| `cloudCloudQuestion`             | `cloudQuestion`             | outline |
| `cloudCloudQuestionFilled`       | `cloudQuestionFilled`       | filled  |
| `cloudCloudRain`                 | `cloudRain`                 | outline |
| `cloudCloudRainFilled`           | `cloudRainFilled`           | filled  |
| `cloudCloudSearch`               | `cloudSearch`               | outline |
| `cloudCloudSearchFilled`         | `cloudSearchFilled`         | filled  |
| `cloudCloudShare`                | `cloudShare`                | outline |
| `cloudCloudShareFilled`          | `cloudShareFilled`          | filled  |
| `cloudCloudSnow`                 | `cloudSnow`                 | outline |
| `cloudCloudSnowFilled`           | `cloudSnowFilled`           | filled  |
| `cloudCloudStar`                 | `cloudStar`                 | outline |
| `cloudCloudStarFilled`           | `cloudStarFilled`           | filled  |
| `cloudCloudStorm`                | `cloudStorm`                | outline |
| `cloudCloudStormFilled`          | `cloudStormFilled`          | filled  |
| `cloudCloudX`                    | `cloudX`                    | outline |
| `cloudCloudXFilled`              | `cloudXFilled`              | filled  |

</details>

<details>
<summary>Time (12 exports)</summary>

| Root export              | Subpath export       | Variant |
| ------------------------ | -------------------- | ------- |
| `timeClock`              | `clock`              | outline |
| `timeClockFilled`        | `clockFilled`        | filled  |
| `timeCalendar`           | `calendar`           | outline |
| `timeCalendarFilled`     | `calendarFilled`     | filled  |
| `timeTimer`              | `timer`              | outline |
| `timeTimerFilled`        | `timerFilled`        | filled  |
| `timeHourglass`          | `hourglass`          | outline |
| `timeHourglassFilled`    | `hourglassFilled`    | filled  |
| `timeAlarm`              | `alarm`              | outline |
| `timeAlarmFilled`        | `alarmFilled`        | filled  |
| `timeCalendarDays`       | `calendarDays`       | outline |
| `timeCalendarDaysFilled` | `calendarDaysFilled` | filled  |

</details>

<details>
<summary>Status (32 exports)</summary>

| Root export                     | Subpath export            | Variant |
| ------------------------------- | ------------------------- | ------- |
| `statusCircleCheck`             | `circleCheck`             | outline |
| `statusCircleCheckFilled`       | `circleCheckFilled`       | filled  |
| `statusCircleX`                 | `circleX`                 | outline |
| `statusCircleXFilled`           | `circleXFilled`           | filled  |
| `statusAlertCircle`             | `alertCircle`             | outline |
| `statusAlertCircleFilled`       | `alertCircleFilled`       | filled  |
| `statusSquareCheck`             | `squareCheck`             | outline |
| `statusSquareCheckFilled`       | `squareCheckFilled`       | filled  |
| `statusSquareX`                 | `squareX`                 | outline |
| `statusSquareXFilled`           | `squareXFilled`           | filled  |
| `statusCircleDot`               | `circleDot`               | outline |
| `statusCircleDotFilled`         | `circleDotFilled`         | filled  |
| `statusBan`                     | `ban`                     | outline |
| `statusBanFilled`               | `banFilled`               | filled  |
| `statusBellRinging`             | `bellRinging`             | outline |
| `statusBellRingingFilled`       | `bellRingingFilled`       | filled  |
| `statusLoader2`                 | `loader2`                 | outline |
| `statusLoader2Filled`           | `loader2Filled`           | filled  |
| `statusProgress`                | `progress`                | outline |
| `statusProgressFilled`          | `progressFilled`          | filled  |
| `statusMoodSmile`               | `moodSmile`               | outline |
| `statusMoodSmileFilled`         | `moodSmileFilled`         | filled  |
| `statusMoodSad`                 | `moodSad`                 | outline |
| `statusMoodSadFilled`           | `moodSadFilled`           | filled  |
| `statusMoodNeutral`             | `moodNeutral`             | outline |
| `statusMoodNeutralFilled`       | `moodNeutralFilled`       | filled  |
| `statusSparkles`                | `sparkles`                | outline |
| `statusSparklesFilled`          | `sparklesFilled`          | filled  |
| `statusExclamationCircle`       | `exclamationCircle`       | outline |
| `statusExclamationCircleFilled` | `exclamationCircleFilled` | filled  |
| `statusClockCheck`              | `clockCheck`              | outline |
| `statusClockCheckFilled`        | `clockCheckFilled`        | filled  |

</details>

<details>
<summary>Social (14 exports)</summary>

| Root export              | Subpath export     | Variant |
| ------------------------ | ------------------ | ------- |
| `socialLink`             | `link`             | outline |
| `socialLinkFilled`       | `linkFilled`       | filled  |
| `socialLink2`            | `link2`            | outline |
| `socialLink2Filled`      | `link2Filled`      | filled  |
| `socialRss`              | `rss`              | outline |
| `socialRssFilled`        | `rssFilled`        | filled  |
| `socialQrCode`           | `qrCode`           | outline |
| `socialQrCodeFilled`     | `qrCodeFilled`     | filled  |
| `socialShare2`           | `share2`           | outline |
| `socialShare2Filled`     | `share2Filled`     | filled  |
| `socialThumbsUp`         | `thumbsUp`         | outline |
| `socialThumbsUpFilled`   | `thumbsUpFilled`   | filled  |
| `socialThumbsDown`       | `thumbsDown`       | outline |
| `socialThumbsDownFilled` | `thumbsDownFilled` | filled  |

</details>

<details>
<summary>Communication (32 exports)</summary>

| Root export                        | Subpath export        | Variant |
| ---------------------------------- | --------------------- | ------- |
| `communicationMail`                | `mail`                | outline |
| `communicationMailFilled`          | `mailFilled`          | filled  |
| `communicationBell`                | `bell`                | outline |
| `communicationBellFilled`          | `bellFilled`          | filled  |
| `communicationBellOff`             | `bellOff`             | outline |
| `communicationBellOffFilled`       | `bellOffFilled`       | filled  |
| `communicationUser`                | `user`                | outline |
| `communicationUserFilled`          | `userFilled`          | filled  |
| `communicationUsers`               | `users`               | outline |
| `communicationUsersFilled`         | `usersFilled`         | filled  |
| `communicationPhone`               | `phone`               | outline |
| `communicationPhoneFilled`         | `phoneFilled`         | filled  |
| `communicationMessageCircle`       | `messageCircle`       | outline |
| `communicationMessageCircleFilled` | `messageCircleFilled` | filled  |
| `communicationMessageSquare`       | `messageSquare`       | outline |
| `communicationMessageSquareFilled` | `messageSquareFilled` | filled  |
| `communicationInbox`               | `inbox`               | outline |
| `communicationInboxFilled`         | `inboxFilled`         | filled  |
| `communicationAtSign`              | `atSign`              | outline |
| `communicationAtSignFilled`        | `atSignFilled`        | filled  |
| `communicationMailOpen`            | `mailOpen`            | outline |
| `communicationMailOpenFilled`      | `mailOpenFilled`      | filled  |
| `communicationContact`             | `contact`             | outline |
| `communicationContactFilled`       | `contactFilled`       | filled  |
| `communicationPhoneOff`            | `phoneOff`            | outline |
| `communicationPhoneOffFilled`      | `phoneOffFilled`      | filled  |
| `communicationUserPlus`            | `userPlus`            | outline |
| `communicationUserPlusFilled`      | `userPlusFilled`      | filled  |
| `communicationUserMinus`           | `userMinus`           | outline |
| `communicationUserMinusFilled`     | `userMinusFilled`     | filled  |
| `communicationVoicemail`           | `voicemail`           | outline |
| `communicationVoicemailFilled`     | `voicemailFilled`     | filled  |

</details>

<details>
<summary>Security (38 exports)</summary>

| Root export                  | Subpath export       | Variant |
| ---------------------------- | -------------------- | ------- |
| `securityShield`             | `shield`             | outline |
| `securityShieldFilled`       | `shieldFilled`       | filled  |
| `securityShieldCheck`        | `shieldCheck`        | outline |
| `securityShieldCheckFilled`  | `shieldCheckFilled`  | filled  |
| `securityShieldX`            | `shieldX`            | outline |
| `securityShieldXFilled`      | `shieldXFilled`      | filled  |
| `securityShieldOff`          | `shieldOff`          | outline |
| `securityShieldOffFilled`    | `shieldOffFilled`    | filled  |
| `securityShieldHalf`         | `shieldHalf`         | outline |
| `securityShieldHalfFilled`   | `shieldHalfFilled`   | filled  |
| `securityShieldLock`         | `shieldLock`         | outline |
| `securityShieldLockFilled`   | `shieldLockFilled`   | filled  |
| `securityShieldPlus`         | `shieldPlus`         | outline |
| `securityShieldPlusFilled`   | `shieldPlusFilled`   | filled  |
| `securityShieldBolt`         | `shieldBolt`         | outline |
| `securityShieldBoltFilled`   | `shieldBoltFilled`   | filled  |
| `securityKey`                | `key`                | outline |
| `securityKeyFilled`          | `keyFilled`          | filled  |
| `securityLockSquare`         | `lockSquare`         | outline |
| `securityLockSquareFilled`   | `lockSquareFilled`   | filled  |
| `securityFingerprint`        | `fingerprint`        | outline |
| `securityFingerprintFilled`  | `fingerprintFilled`  | filled  |
| `securityScan`               | `scan`               | outline |
| `securityScanFilled`         | `scanFilled`         | filled  |
| `securityPassword`           | `password`           | outline |
| `securityPasswordFilled`     | `passwordFilled`     | filled  |
| `securityAuth2fa`            | `auth2fa`            | outline |
| `securityAuth2faFilled`      | `auth2faFilled`      | filled  |
| `securityUserShield`         | `userShield`         | outline |
| `securityUserShieldFilled`   | `userShieldFilled`   | filled  |
| `securityLockAccess`         | `lockAccess`         | outline |
| `securityLockAccessFilled`   | `lockAccessFilled`   | filled  |
| `securityLockCode`           | `lockCode`           | outline |
| `securityLockCodeFilled`     | `lockCodeFilled`     | filled  |
| `securityLockQuestion`       | `lockQuestion`       | outline |
| `securityLockQuestionFilled` | `lockQuestionFilled` | filled  |
| `securityCircleKey`          | `circleKey`          | outline |
| `securityCircleKeyFilled`    | `circleKeyFilled`    | filled  |

</details>

<details>
<summary>Users (30 exports)</summary>

| Root export              | Subpath export       | Variant |
| ------------------------ | -------------------- | ------- |
| `userCheck`              | `check`              | outline |
| `userCheckFilled`        | `checkFilled`        | filled  |
| `userX`                  | `x`                  | outline |
| `userXFilled`            | `xFilled`            | filled  |
| `userCog`                | `cog`                | outline |
| `userCogFilled`          | `cogFilled`          | filled  |
| `userSearch`             | `search`             | outline |
| `userSearchFilled`       | `searchFilled`       | filled  |
| `userSquare`             | `square`             | outline |
| `userSquareFilled`       | `squareFilled`       | filled  |
| `userId`                 | `id`                 | outline |
| `userIdFilled`           | `idFilled`           | filled  |
| `userAddressBook`        | `addressBook`        | outline |
| `userAddressBookFilled`  | `addressBookFilled`  | filled  |
| `userHeart`              | `heart`              | outline |
| `userHeartFilled`        | `heartFilled`        | filled  |
| `userStar`               | `star`               | outline |
| `userStarFilled`         | `starFilled`         | filled  |
| `userQuestion`           | `question`           | outline |
| `userQuestionFilled`     | `questionFilled`     | filled  |
| `userOff`                | `off`                | outline |
| `userOffFilled`          | `offFilled`          | filled  |
| `userBolt`               | `bolt`               | outline |
| `userBoltFilled`         | `boltFilled`         | filled  |
| `userBabyCarriage`       | `babyCarriage`       | outline |
| `userBabyCarriageFilled` | `babyCarriageFilled` | filled  |
| `userElderly`            | `elderly`            | outline |
| `userElderlyFilled`      | `elderlyFilled`      | filled  |
| `userGroup`              | `group`              | outline |
| `userGroupFilled`        | `groupFilled`        | filled  |

</details>

<details>
<summary>Devices (60 exports)</summary>

| Root export                   | Subpath export          | Variant |
| ----------------------------- | ----------------------- | ------- |
| `deviceMobile`                | `mobile`                | outline |
| `deviceMobileFilled`          | `mobileFilled`          | filled  |
| `deviceDesktop`               | `desktop`               | outline |
| `deviceDesktopFilled`         | `desktopFilled`         | filled  |
| `deviceLaptop`                | `laptop`                | outline |
| `deviceLaptopFilled`          | `laptopFilled`          | filled  |
| `deviceTablet`                | `tablet`                | outline |
| `deviceTabletFilled`          | `tabletFilled`          | filled  |
| `deviceSmartwatch`            | `smartwatch`            | outline |
| `deviceSmartwatchFilled`      | `smartwatchFilled`      | filled  |
| `deviceImac`                  | `imac`                  | outline |
| `deviceImacFilled`            | `imacFilled`            | filled  |
| `deviceKeyboard`              | `keyboard`              | outline |
| `deviceKeyboardFilled`        | `keyboardFilled`        | filled  |
| `deviceMouse`                 | `mouse`                 | outline |
| `deviceMouseFilled`           | `mouseFilled`           | filled  |
| `devicePrinter`               | `printer`               | outline |
| `devicePrinterFilled`         | `printerFilled`         | filled  |
| `deviceRouter`                | `router`                | outline |
| `deviceRouterFilled`          | `routerFilled`          | filled  |
| `deviceUsb`                   | `usb`                   | outline |
| `deviceUsbFilled`             | `usbFilled`             | filled  |
| `deviceBluetooth`             | `bluetooth`             | outline |
| `deviceBluetoothFilled`       | `bluetoothFilled`       | filled  |
| `deviceBattery`               | `battery`               | outline |
| `deviceBatteryFilled`         | `batteryFilled`         | filled  |
| `deviceBatteryLow`            | `batteryLow`            | outline |
| `deviceBatteryLowFilled`      | `batteryLowFilled`      | filled  |
| `deviceBatteryMedium`         | `batteryMedium`         | outline |
| `deviceBatteryMediumFilled`   | `batteryMediumFilled`   | filled  |
| `deviceBatteryHigh`           | `batteryHigh`           | outline |
| `deviceBatteryHighFilled`     | `batteryHighFilled`     | filled  |
| `deviceBatteryFull`           | `batteryFull`           | outline |
| `deviceBatteryFullFilled`     | `batteryFullFilled`     | filled  |
| `deviceBatteryCharging`       | `batteryCharging`       | outline |
| `deviceBatteryChargingFilled` | `batteryChargingFilled` | filled  |
| `devicePlug`                  | `plug`                  | outline |
| `devicePlugFilled`            | `plugFilled`            | filled  |
| `devicePower`                 | `power`                 | outline |
| `devicePowerFilled`           | `powerFilled`           | filled  |
| `deviceCast`                  | `cast`                  | outline |
| `deviceCastFilled`            | `castFilled`            | filled  |
| `deviceCpu`                   | `cpu`                   | outline |
| `deviceCpuFilled`             | `cpuFilled`             | filled  |
| `deviceServer`                | `server`                | outline |
| `deviceServerFilled`          | `serverFilled`          | filled  |
| `deviceSdCard`                | `sdCard`                | outline |
| `deviceSdCardFilled`          | `sdCardFilled`          | filled  |
| `deviceSimCard`               | `simCard`               | outline |
| `deviceSimCardFilled`         | `simCardFilled`         | filled  |
| `deviceFloppyDisk`            | `floppyDisk`            | outline |
| `deviceFloppyDiskFilled`      | `floppyDiskFilled`      | filled  |
| `deviceAirpods`               | `airpods`               | outline |
| `deviceAirpodsFilled`         | `airpodsFilled`         | filled  |
| `deviceRemote`                | `remote`                | outline |
| `deviceRemoteFilled`          | `remoteFilled`          | filled  |
| `deviceSpeakerphone`          | `speakerphone`          | outline |
| `deviceSpeakerphoneFilled`    | `speakerphoneFilled`    | filled  |
| `deviceChargingStation`       | `chargingStation`       | outline |
| `deviceChargingStationFilled` | `chargingStationFilled` | filled  |

</details>

<details>
<summary>Dev (28 exports)</summary>

| Root export               | Subpath export         | Variant |
| ------------------------- | ---------------------- | ------- |
| `devCode`                 | `code`                 | outline |
| `devCodeFilled`           | `codeFilled`           | filled  |
| `devTerminal`             | `terminal`             | outline |
| `devTerminalFilled`       | `terminalFilled`       | filled  |
| `devBug`                  | `bug`                  | outline |
| `devBugFilled`            | `bugFilled`            | filled  |
| `devPkg`                  | `pkg`                  | outline |
| `devPkgFilled`            | `pkgFilled`            | filled  |
| `devGitCommit`            | `gitCommit`            | outline |
| `devGitCommitFilled`      | `gitCommitFilled`      | filled  |
| `devGitMerge`             | `gitMerge`             | outline |
| `devGitMergeFilled`       | `gitMergeFilled`       | filled  |
| `devGitPullRequest`       | `gitPullRequest`       | outline |
| `devGitPullRequestFilled` | `gitPullRequestFilled` | filled  |
| `devBrackets`             | `brackets`             | outline |
| `devBracketsFilled`       | `bracketsFilled`       | filled  |
| `devCurlyBraces`          | `curlyBraces`          | outline |
| `devCurlyBracesFilled`    | `curlyBracesFilled`    | filled  |
| `devCpu`                  | `cpu`                  | outline |
| `devCpuFilled`            | `cpuFilled`            | filled  |
| `devCloud`                | `cloud`                | outline |
| `devCloudFilled`          | `cloudFilled`          | filled  |
| `devWifi`                 | `wifi`                 | outline |
| `devWifiFilled`           | `wifiFilled`           | filled  |
| `devWifiOff`              | `wifiOff`              | outline |
| `devWifiOffFilled`        | `wifiOffFilled`        | filled  |
| `devWebhook`              | `webhook`              | outline |
| `devWebhookFilled`        | `webhookFilled`        | filled  |

</details>

<details>
<summary>Math (42 exports)</summary>

| Root export              | Subpath export       | Variant |
| ------------------------ | -------------------- | ------- |
| `mathCalculator`         | `calculator`         | outline |
| `mathCalculatorFilled`   | `calculatorFilled`   | filled  |
| `mathDivide`             | `divide`             | outline |
| `mathDivideFilled`       | `divideFilled`       | filled  |
| `mathEqual`              | `equal`              | outline |
| `mathEqualFilled`        | `equalFilled`        | filled  |
| `mathInfinity`           | `infinity`           | outline |
| `mathInfinityFilled`     | `infinityFilled`     | filled  |
| `mathMathFunction`       | `mathFunction`       | outline |
| `mathMathFunctionFilled` | `mathFunctionFilled` | filled  |
| `mathSquareRoot`         | `squareRoot`         | outline |
| `mathSquareRootFilled`   | `squareRootFilled`   | filled  |
| `mathRuler`              | `ruler`              | outline |
| `mathRulerFilled`        | `rulerFilled`        | filled  |
| `mathRuler2`             | `ruler2`             | outline |
| `mathRuler2Filled`       | `ruler2Filled`       | filled  |
| `mathVector`             | `vector`             | outline |
| `mathVectorFilled`       | `vectorFilled`       | filled  |
| `mathMatrix`             | `matrix`             | outline |
| `mathMatrixFilled`       | `matrixFilled`       | filled  |
| `mathAngle`              | `angle`              | outline |
| `mathAngleFilled`        | `angleFilled`        | filled  |
| `mathOmega`              | `omega`              | outline |
| `mathOmegaFilled`        | `omegaFilled`        | filled  |
| `mathDelta`              | `delta`              | outline |
| `mathDeltaFilled`        | `deltaFilled`        | filled  |
| `mathVariable`           | `variable`           | outline |
| `mathVariableFilled`     | `variableFilled`     | filled  |
| `mathSum`                | `sum`                | outline |
| `mathSumFilled`          | `sumFilled`          | filled  |
| `mathPi`                 | `pi`                 | outline |
| `mathPiFilled`           | `piFilled`           | filled  |
| `mathIntegral`           | `integral`           | outline |
| `mathIntegralFilled`     | `integralFilled`     | filled  |
| `mathSymbols`            | `symbols`            | outline |
| `mathSymbolsFilled`      | `symbolsFilled`      | filled  |
| `mathAverage`            | `average`            | outline |
| `mathAverageFilled`      | `averageFilled`      | filled  |
| `mathMaximum`            | `maximum`            | outline |
| `mathMaximumFilled`      | `maximumFilled`      | filled  |
| `mathMinimum`            | `minimum`            | outline |
| `mathMinimumFilled`      | `minimumFilled`      | filled  |

</details>

<details>
<summary>Numbers (22 exports)</summary>

| Root export            | Subpath export   | Variant |
| ---------------------- | ---------------- | ------- |
| `numberZero`           | `zero`           | outline |
| `numberZeroFilled`     | `zeroFilled`     | filled  |
| `numberOne`            | `one`            | outline |
| `numberOneFilled`      | `oneFilled`      | filled  |
| `numberTwo`            | `two`            | outline |
| `numberTwoFilled`      | `twoFilled`      | filled  |
| `numberThree`          | `three`          | outline |
| `numberThreeFilled`    | `threeFilled`    | filled  |
| `numberFour`           | `four`           | outline |
| `numberFourFilled`     | `fourFilled`     | filled  |
| `numberFive`           | `five`           | outline |
| `numberFiveFilled`     | `fiveFilled`     | filled  |
| `numberSix`            | `six`            | outline |
| `numberSixFilled`      | `sixFilled`      | filled  |
| `numberSeven`          | `seven`          | outline |
| `numberSevenFilled`    | `sevenFilled`    | filled  |
| `numberEight`          | `eight`          | outline |
| `numberEightFilled`    | `eightFilled`    | filled  |
| `numberNine`           | `nine`           | outline |
| `numberNineFilled`     | `nineFilled`     | filled  |
| `numberSequence`       | `sequence`       | outline |
| `numberSequenceFilled` | `sequenceFilled` | filled  |

</details>

<details>
<summary>Letters (52 exports)</summary>

| Root export     | Subpath export | Variant |
| --------------- | -------------- | ------- |
| `letterA`       | `a`            | outline |
| `letterAFilled` | `aFilled`      | filled  |
| `letterB`       | `b`            | outline |
| `letterBFilled` | `bFilled`      | filled  |
| `letterC`       | `c`            | outline |
| `letterCFilled` | `cFilled`      | filled  |
| `letterD`       | `d`            | outline |
| `letterDFilled` | `dFilled`      | filled  |
| `letterE`       | `e`            | outline |
| `letterEFilled` | `eFilled`      | filled  |
| `letterF`       | `f`            | outline |
| `letterFFilled` | `fFilled`      | filled  |
| `letterG`       | `g`            | outline |
| `letterGFilled` | `gFilled`      | filled  |
| `letterH`       | `h`            | outline |
| `letterHFilled` | `hFilled`      | filled  |
| `letterI`       | `i`            | outline |
| `letterIFilled` | `iFilled`      | filled  |
| `letterJ`       | `j`            | outline |
| `letterJFilled` | `jFilled`      | filled  |
| `letterK`       | `k`            | outline |
| `letterKFilled` | `kFilled`      | filled  |
| `letterL`       | `l`            | outline |
| `letterLFilled` | `lFilled`      | filled  |
| `letterM`       | `m`            | outline |
| `letterMFilled` | `mFilled`      | filled  |
| `letterN`       | `n`            | outline |
| `letterNFilled` | `nFilled`      | filled  |
| `letterO`       | `o`            | outline |
| `letterOFilled` | `oFilled`      | filled  |
| `letterP`       | `p`            | outline |
| `letterPFilled` | `pFilled`      | filled  |
| `letterQ`       | `q`            | outline |
| `letterQFilled` | `qFilled`      | filled  |
| `letterR`       | `r`            | outline |
| `letterRFilled` | `rFilled`      | filled  |
| `letterS`       | `s`            | outline |
| `letterSFilled` | `sFilled`      | filled  |
| `letterT`       | `t`            | outline |
| `letterTFilled` | `tFilled`      | filled  |
| `letterU`       | `u`            | outline |
| `letterUFilled` | `uFilled`      | filled  |
| `letterV`       | `v`            | outline |
| `letterVFilled` | `vFilled`      | filled  |
| `letterW`       | `w`            | outline |
| `letterWFilled` | `wFilled`      | filled  |
| `letterX`       | `x`            | outline |
| `letterXFilled` | `xFilled`      | filled  |
| `letterY`       | `y`            | outline |
| `letterYFilled` | `yFilled`      | filled  |
| `letterZ`       | `z`            | outline |
| `letterZFilled` | `zFilled`      | filled  |

</details>

<details>
<summary>Gestures (38 exports)</summary>

| Root export                     | Subpath export           | Variant |
| ------------------------------- | ------------------------ | ------- |
| `gestureHandClick`              | `handClick`              | outline |
| `gestureHandClickFilled`        | `handClickFilled`        | filled  |
| `gestureHandStop`               | `handStop`               | outline |
| `gestureHandStopFilled`         | `handStopFilled`         | filled  |
| `gestureHandGrab`               | `handGrab`               | outline |
| `gestureHandGrabFilled`         | `handGrabFilled`         | filled  |
| `gestureHandMove`               | `handMove`               | outline |
| `gestureHandMoveFilled`         | `handMoveFilled`         | filled  |
| `gestureHandFinger`             | `handFinger`             | outline |
| `gestureHandFingerFilled`       | `handFingerFilled`       | filled  |
| `gestureHandTwoFingers`         | `handTwoFingers`         | outline |
| `gestureHandTwoFingersFilled`   | `handTwoFingersFilled`   | filled  |
| `gestureHandLittleFinger`       | `handLittleFinger`       | outline |
| `gestureHandLittleFingerFilled` | `handLittleFingerFilled` | filled  |
| `gestureHandRingFinger`         | `handRingFinger`         | outline |
| `gestureHandRingFingerFilled`   | `handRingFingerFilled`   | filled  |
| `gestureHandLoveYou`            | `handLoveYou`            | outline |
| `gestureHandLoveYouFilled`      | `handLoveYouFilled`      | filled  |
| `gestureThumbUp`                | `thumbUp`                | outline |
| `gestureThumbUpFilled`          | `thumbUpFilled`          | filled  |
| `gestureThumbDown`              | `thumbDown`              | outline |
| `gestureThumbDownFilled`        | `thumbDownFilled`        | filled  |
| `gestureClick`                  | `click`                  | outline |
| `gestureClickFilled`            | `clickFilled`            | filled  |
| `gestureDragDrop`               | `dragDrop`               | outline |
| `gestureDragDropFilled`         | `dragDropFilled`         | filled  |
| `gestureSwipe`                  | `swipe`                  | outline |
| `gestureSwipeFilled`            | `swipeFilled`            | filled  |
| `gestureSwipeLeft`              | `swipeLeft`              | outline |
| `gestureSwipeLeftFilled`        | `swipeLeftFilled`        | filled  |
| `gestureSwipeRight`             | `swipeRight`             | outline |
| `gestureSwipeRightFilled`       | `swipeRightFilled`       | filled  |
| `gestureSwipeUp`                | `swipeUp`                | outline |
| `gestureSwipeUpFilled`          | `swipeUpFilled`          | filled  |
| `gestureSwipeDown`              | `swipeDown`              | outline |
| `gestureSwipeDownFilled`        | `swipeDownFilled`        | filled  |
| `gesturePeace`                  | `peace`                  | outline |
| `gesturePeaceFilled`            | `peaceFilled`            | filled  |

</details>

<details>
<summary>Shapes (16 exports)</summary>

| Root export                | Subpath export        | Variant |
| -------------------------- | --------------------- | ------- |
| `shapeCircleShape`         | `circleShape`         | outline |
| `shapeCircleShapeFilled`   | `circleShapeFilled`   | filled  |
| `shapeSquareShape`         | `squareShape`         | outline |
| `shapeSquareShapeFilled`   | `squareShapeFilled`   | filled  |
| `shapeTriangleShape`       | `triangleShape`       | outline |
| `shapeTriangleShapeFilled` | `triangleShapeFilled` | filled  |
| `shapeDiamondShape`        | `diamondShape`        | outline |
| `shapeDiamondShapeFilled`  | `diamondShapeFilled`  | filled  |
| `shapeHexagonShape`        | `hexagonShape`        | outline |
| `shapeHexagonShapeFilled`  | `hexagonShapeFilled`  | filled  |
| `shapeOctagonShape`        | `octagonShape`        | outline |
| `shapeOctagonShapeFilled`  | `octagonShapeFilled`  | filled  |
| `shapeStarShape`           | `starShape`           | outline |
| `shapeStarShapeFilled`     | `starShapeFilled`     | filled  |
| `shapePentagonShape`       | `pentagonShape`       | outline |
| `shapePentagonShapeFilled` | `pentagonShapeFilled` | filled  |

</details>

<details>
<summary>Animated (52 exports)</summary>

| Root export              | Subpath export   | Variant |
| ------------------------ | ---------------- | ------- |
| `animatedLoader`         | `loader`         | outline |
| `animatedLoaderFilled`   | `loaderFilled`   | filled  |
| `animatedRefresh`        | `refresh`        | outline |
| `animatedRefreshFilled`  | `refreshFilled`  | filled  |
| `animatedBell`           | `bell`           | outline |
| `animatedBellFilled`     | `bellFilled`     | filled  |
| `animatedHeart`          | `heart`          | outline |
| `animatedHeartFilled`    | `heartFilled`    | filled  |
| `animatedCheck`          | `check`          | outline |
| `animatedCheckFilled`    | `checkFilled`    | filled  |
| `animatedDownload`       | `download`       | outline |
| `animatedDownloadFilled` | `downloadFilled` | filled  |
| `animatedStar`           | `star`           | outline |
| `animatedStarFilled`     | `starFilled`     | filled  |
| `animatedThumbUp`        | `thumbUp`        | outline |
| `animatedThumbUpFilled`  | `thumbUpFilled`  | filled  |
| `animatedEye`            | `eye`            | outline |
| `animatedEyeFilled`      | `eyeFilled`      | filled  |
| `animatedMessage`        | `message`        | outline |
| `animatedMessageFilled`  | `messageFilled`  | filled  |
| `animatedSend`           | `send`           | outline |
| `animatedSendFilled`     | `sendFilled`     | filled  |
| `animatedBookmark`       | `bookmark`       | outline |
| `animatedBookmarkFilled` | `bookmarkFilled` | filled  |
| `animatedSparkles`       | `sparkles`       | outline |
| `animatedSparklesFilled` | `sparklesFilled` | filled  |
| `animatedMoon`           | `moon`           | outline |
| `animatedMoonFilled`     | `moonFilled`     | filled  |
| `animatedSun`            | `sun`            | outline |
| `animatedSunFilled`      | `sunFilled`      | filled  |
| `animatedCloud`          | `cloud`          | outline |
| `animatedCloudFilled`    | `cloudFilled`    | filled  |
| `animatedTrash`          | `trash`          | outline |
| `animatedTrashFilled`    | `trashFilled`    | filled  |
| `animatedCopy`           | `copy`           | outline |
| `animatedCopyFilled`     | `copyFilled`     | filled  |
| `animatedUpload`         | `upload`         | outline |
| `animatedUploadFilled`   | `uploadFilled`   | filled  |
| `animatedAlarm`          | `alarm`          | outline |
| `animatedAlarmFilled`    | `alarmFilled`    | filled  |
| `animatedMic`            | `mic`            | outline |
| `animatedMicFilled`      | `micFilled`      | filled  |
| `animatedCamera`         | `camera`         | outline |
| `animatedCameraFilled`   | `cameraFilled`   | filled  |
| `animatedSettings`       | `settings`       | outline |
| `animatedSettingsFilled` | `settingsFilled` | filled  |
| `animatedSearch`         | `search`         | outline |
| `animatedSearchFilled`   | `searchFilled`   | filled  |
| `animatedMail`           | `mail`           | outline |
| `animatedMailFilled`     | `mailFilled`     | filled  |
| `animatedLock`           | `lock`           | outline |
| `animatedLockFilled`     | `lockFilled`     | filled  |

</details>

<details>
<summary>Commerce (16 exports)</summary>

| Root export                  | Subpath export       | Variant |
| ---------------------------- | -------------------- | ------- |
| `commerceShoppingCart`       | `shoppingCart`       | outline |
| `commerceShoppingCartFilled` | `shoppingCartFilled` | filled  |
| `commerceShoppingBag`        | `shoppingBag`        | outline |
| `commerceShoppingBagFilled`  | `shoppingBagFilled`  | filled  |
| `commerceCreditCard`         | `creditCard`         | outline |
| `commerceCreditCardFilled`   | `creditCardFilled`   | filled  |
| `commerceReceipt`            | `receipt`            | outline |
| `commerceReceiptFilled`      | `receiptFilled`      | filled  |
| `commerceWallet`             | `wallet`             | outline |
| `commerceWalletFilled`       | `walletFilled`       | filled  |
| `commerceDollarSign`         | `dollarSign`         | outline |
| `commerceDollarSignFilled`   | `dollarSignFilled`   | filled  |
| `commercePercent`            | `percent`            | outline |
| `commercePercentFilled`      | `percentFilled`      | filled  |
| `commerceGift`               | `gift`               | outline |
| `commerceGiftFilled`         | `giftFilled`         | filled  |

</details>

<details>
<summary>Currency (38 exports)</summary>

| Root export                   | Subpath export        | Variant |
| ----------------------------- | --------------------- | ------- |
| `currencyEuro`                | `euro`                | outline |
| `currencyEuroFilled`          | `euroFilled`          | filled  |
| `currencyPound`               | `pound`               | outline |
| `currencyPoundFilled`         | `poundFilled`         | filled  |
| `currencyYen`                 | `yen`                 | outline |
| `currencyYenFilled`           | `yenFilled`           | filled  |
| `currencyRupee`               | `rupee`               | outline |
| `currencyRupeeFilled`         | `rupeeFilled`         | filled  |
| `currencyRuble`               | `ruble`               | outline |
| `currencyRubleFilled`         | `rubleFilled`         | filled  |
| `currencyWon`                 | `won`                 | outline |
| `currencyWonFilled`           | `wonFilled`           | filled  |
| `currencyBitcoin`             | `bitcoin`             | outline |
| `currencyBitcoinFilled`       | `bitcoinFilled`       | filled  |
| `currencyEthereum`            | `ethereum`            | outline |
| `currencyEthereumFilled`      | `ethereumFilled`      | filled  |
| `currencyFrank`               | `frank`               | outline |
| `currencyFrankFilled`         | `frankFilled`         | filled  |
| `currencyNaira`               | `naira`               | outline |
| `currencyNairaFilled`         | `nairaFilled`         | filled  |
| `currencyPeso`                | `peso`                | outline |
| `currencyPesoFilled`          | `pesoFilled`          | filled  |
| `currencyShekel`              | `shekel`              | outline |
| `currencyShekelFilled`        | `shekelFilled`        | filled  |
| `currencyCash`                | `cash`                | outline |
| `currencyCashFilled`          | `cashFilled`          | filled  |
| `currencyCoins`               | `coins`               | outline |
| `currencyCoinsFilled`         | `coinsFilled`         | filled  |
| `currencyMoneybag`            | `moneybag`            | outline |
| `currencyMoneybagFilled`      | `moneybagFilled`      | filled  |
| `currencyBarcode`             | `barcode`             | outline |
| `currencyBarcodeFilled`       | `barcodeFilled`       | filled  |
| `currencyInvoice`             | `invoice`             | outline |
| `currencyInvoiceFilled`       | `invoiceFilled`       | filled  |
| `currencyDiscount`            | `discount`            | outline |
| `currencyDiscountFilled`      | `discountFilled`      | filled  |
| `currencyDeliveryTruck`       | `deliveryTruck`       | outline |
| `currencyDeliveryTruckFilled` | `deliveryTruckFilled` | filled  |

</details>

<details>
<summary>Business (56 exports)</summary>

| Root export                           | Subpath export                | Variant |
| ------------------------------------- | ----------------------------- | ------- |
| `businessBriefcase`                   | `briefcase`                   | outline |
| `businessBriefcaseFilled`             | `briefcaseFilled`             | filled  |
| `businessBriefcase2`                  | `briefcase2`                  | outline |
| `businessBriefcase2Filled`            | `briefcase2Filled`            | filled  |
| `businessBusinessplan`                | `businessplan`                | outline |
| `businessBusinessplanFilled`          | `businessplanFilled`          | filled  |
| `businessChartBar`                    | `chartBar`                    | outline |
| `businessChartBarFilled`              | `chartBarFilled`              | filled  |
| `businessChartLine`                   | `chartLine`                   | outline |
| `businessChartLineFilled`             | `chartLineFilled`             | filled  |
| `businessChartPie`                    | `chartPie`                    | outline |
| `businessChartPieFilled`              | `chartPieFilled`              | filled  |
| `businessChartDonut`                  | `chartDonut`                  | outline |
| `businessChartDonutFilled`            | `chartDonutFilled`            | filled  |
| `businessChartArea`                   | `chartArea`                   | outline |
| `businessChartAreaFilled`             | `chartAreaFilled`             | filled  |
| `businessChartArrows`                 | `chartArrows`                 | outline |
| `businessChartArrowsFilled`           | `chartArrowsFilled`           | filled  |
| `businessChartFunnel`                 | `chartFunnel`                 | outline |
| `businessChartFunnelFilled`           | `chartFunnelFilled`           | filled  |
| `businessChartHistogram`              | `chartHistogram`              | outline |
| `businessChartHistogramFilled`        | `chartHistogramFilled`        | filled  |
| `businessChartRadar`                  | `chartRadar`                  | outline |
| `businessChartRadarFilled`            | `chartRadarFilled`            | filled  |
| `businessChartBubble`                 | `chartBubble`                 | outline |
| `businessChartBubbleFilled`           | `chartBubbleFilled`           | filled  |
| `businessReport`                      | `report`                      | outline |
| `businessReportFilled`                | `reportFilled`                | filled  |
| `businessReportAnalytics`             | `reportAnalytics`             | outline |
| `businessReportAnalyticsFilled`       | `reportAnalyticsFilled`       | filled  |
| `businessReportMoney`                 | `reportMoney`                 | outline |
| `businessReportMoneyFilled`           | `reportMoneyFilled`           | filled  |
| `businessPresentation`                | `presentation`                | outline |
| `businessPresentationFilled`          | `presentationFilled`          | filled  |
| `businessPresentationAnalytics`       | `presentationAnalytics`       | outline |
| `businessPresentationAnalyticsFilled` | `presentationAnalyticsFilled` | filled  |
| `businessUsersGroup`                  | `usersGroup`                  | outline |
| `businessUsersGroupFilled`            | `usersGroupFilled`            | filled  |
| `businessTargetArrow`                 | `targetArrow`                 | outline |
| `businessTargetArrowFilled`           | `targetArrowFilled`           | filled  |
| `businessTrendingUp`                  | `trendingUp`                  | outline |
| `businessTrendingUpFilled`            | `trendingUpFilled`            | filled  |
| `businessTrendingDown`                | `trendingDown`                | outline |
| `businessTrendingDownFilled`          | `trendingDownFilled`          | filled  |
| `businessWallet`                      | `wallet`                      | outline |
| `businessWalletFilled`                | `walletFilled`                | filled  |
| `businessReceipt`                     | `receipt`                     | outline |
| `businessReceiptFilled`               | `receiptFilled`               | filled  |
| `businessInvoice`                     | `invoice`                     | outline |
| `businessInvoiceFilled`               | `invoiceFilled`               | filled  |
| `businessSignature`                   | `signature`                   | outline |
| `businessSignatureFilled`             | `signatureFilled`             | filled  |
| `businessContract`                    | `contract`                    | outline |
| `businessContractFilled`              | `contractFilled`              | filled  |
| `businessIdBadge`                     | `idBadge`                     | outline |
| `businessIdBadgeFilled`               | `idBadgeFilled`               | filled  |

</details>

<details>
<summary>Legal and Government (32 exports)</summary>

| Root export                  | Subpath export          | Variant |
| ---------------------------- | ----------------------- | ------- |
| `legalGavel`                 | `gavel`                 | outline |
| `legalGavelFilled`           | `gavelFilled`           | filled  |
| `legalScale`                 | `scale`                 | outline |
| `legalScaleFilled`           | `scaleFilled`           | filled  |
| `legalScaleOutline`          | `scaleOutline`          | outline |
| `legalScaleOutlineFilled`    | `scaleOutlineFilled`    | filled  |
| `legalCertificate`           | `certificate`           | outline |
| `legalCertificateFilled`     | `certificateFilled`     | filled  |
| `legalCertificate2`          | `certificate2`          | outline |
| `legalCertificate2Filled`    | `certificate2Filled`    | filled  |
| `legalFileCertificate`       | `fileCertificate`       | outline |
| `legalFileCertificateFilled` | `fileCertificateFilled` | filled  |
| `legalLicense`               | `license`               | outline |
| `legalLicenseFilled`         | `licenseFilled`         | filled  |
| `legalIdBadge`               | `idBadge`               | outline |
| `legalIdBadgeFilled`         | `idBadgeFilled`         | filled  |
| `legalSignature`             | `signature`             | outline |
| `legalSignatureFilled`       | `signatureFilled`       | filled  |
| `legalContract`              | `contract`              | outline |
| `legalContractFilled`        | `contractFilled`        | filled  |
| `legalFlag`                  | `flag`                  | outline |
| `legalFlagFilled`            | `flagFilled`            | filled  |
| `legalFlag2`                 | `flag2`                 | outline |
| `legalFlag2Filled`           | `flag2Filled`           | filled  |
| `legalFlag3`                 | `flag3`                 | outline |
| `legalFlag3Filled`           | `flag3Filled`           | filled  |
| `legalFingerprint`           | `fingerprint`           | outline |
| `legalFingerprintFilled`     | `fingerprintFilled`     | filled  |
| `legalBuildingBank`          | `buildingBank`          | outline |
| `legalBuildingBankFilled`    | `buildingBankFilled`    | filled  |
| `legalShieldCheck`           | `shieldCheck`           | outline |
| `legalShieldCheckFilled`     | `shieldCheckFilled`     | filled  |

</details>

<details>
<summary>Education (44 exports)</summary>

| Root export                   | Subpath export       | Variant |
| ----------------------------- | -------------------- | ------- |
| `educationSchool`             | `school`             | outline |
| `educationSchoolFilled`       | `schoolFilled`       | filled  |
| `educationBook`               | `book`               | outline |
| `educationBookFilled`         | `bookFilled`         | filled  |
| `educationBookOpen`           | `bookOpen`           | outline |
| `educationBookOpenFilled`     | `bookOpenFilled`     | filled  |
| `educationBooks`              | `books`              | outline |
| `educationBooksFilled`        | `booksFilled`        | filled  |
| `educationNotebook`           | `notebook`           | outline |
| `educationNotebookFilled`     | `notebookFilled`     | filled  |
| `educationPencil`             | `pencil`             | outline |
| `educationPencilFilled`       | `pencilFilled`       | filled  |
| `educationBackpack`           | `backpack`           | outline |
| `educationBackpackFilled`     | `backpackFilled`     | filled  |
| `educationCertificate`        | `certificate`        | outline |
| `educationCertificateFilled`  | `certificateFilled`  | filled  |
| `educationChalkboard`         | `chalkboard`         | outline |
| `educationChalkboardFilled`   | `chalkboardFilled`   | filled  |
| `educationPresentation`       | `presentation`       | outline |
| `educationPresentationFilled` | `presentationFilled` | filled  |
| `educationAtom`               | `atom`               | outline |
| `educationAtomFilled`         | `atomFilled`         | filled  |
| `educationFlask`              | `flask`              | outline |
| `educationFlaskFilled`        | `flaskFilled`        | filled  |
| `educationTestPipe`           | `testPipe`           | outline |
| `educationTestPipeFilled`     | `testPipeFilled`     | filled  |
| `educationMicroscope`         | `microscope`         | outline |
| `educationMicroscopeFilled`   | `microscopeFilled`   | filled  |
| `educationLibrary`            | `library`            | outline |
| `educationLibraryFilled`      | `libraryFilled`      | filled  |
| `educationBank`               | `bank`               | outline |
| `educationBankFilled`         | `bankFilled`         | filled  |
| `educationAbc`                | `abc`                | outline |
| `educationAbcFilled`          | `abcFilled`          | filled  |
| `educationLanguage`           | `language`           | outline |
| `educationLanguageFilled`     | `languageFilled`     | filled  |
| `educationWriting`            | `writing`            | outline |
| `educationWritingFilled`      | `writingFilled`      | filled  |
| `educationBrain`              | `brain`              | outline |
| `educationBrainFilled`        | `brainFilled`        | filled  |
| `educationBulb`               | `bulb`               | outline |
| `educationBulbFilled`         | `bulbFilled`         | filled  |
| `educationBookmark`           | `bookmark`           | outline |
| `educationBookmarkFilled`     | `bookmarkFilled`     | filled  |

</details>

<details>
<summary>Maps (10 exports)</summary>

| Root export           | Subpath export     | Variant |
| --------------------- | ------------------ | ------- |
| `mapMapPin`           | `mapPin`           | outline |
| `mapMapPinFilled`     | `mapPinFilled`     | filled  |
| `mapMap`              | `map`              | outline |
| `mapMapFilled`        | `mapFilled`        | filled  |
| `mapGlobe`            | `globe`            | outline |
| `mapGlobeFilled`      | `globeFilled`      | filled  |
| `mapNavigation`       | `navigation`       | outline |
| `mapNavigationFilled` | `navigationFilled` | filled  |
| `mapRoute`            | `route`            | outline |
| `mapRouteFilled`      | `routeFilled`      | filled  |

</details>

<details>
<summary>Buildings (42 exports)</summary>

| Root export                | Subpath export     | Variant |
| -------------------------- | ------------------ | ------- |
| `buildingOffice`           | `office`           | outline |
| `buildingOfficeFilled`     | `officeFilled`     | filled  |
| `buildingBridge`           | `bridge`           | outline |
| `buildingBridgeFilled`     | `bridgeFilled`     | filled  |
| `buildingCastle`           | `castle`           | outline |
| `buildingCastleFilled`     | `castleFilled`     | filled  |
| `buildingChurch`           | `church`           | outline |
| `buildingChurchFilled`     | `churchFilled`     | filled  |
| `buildingCottage`          | `cottage`          | outline |
| `buildingCottageFilled`    | `cottageFilled`    | filled  |
| `buildingFactory`          | `factory`          | outline |
| `buildingFactoryFilled`    | `factoryFilled`    | filled  |
| `buildingLighthouse`       | `lighthouse`       | outline |
| `buildingLighthouseFilled` | `lighthouseFilled` | filled  |
| `buildingMonument`         | `monument`         | outline |
| `buildingMonumentFilled`   | `monumentFilled`   | filled  |
| `buildingMosque`           | `mosque`           | outline |
| `buildingMosqueFilled`     | `mosqueFilled`     | filled  |
| `buildingSkyscraper`       | `skyscraper`       | outline |
| `buildingSkyscraperFilled` | `skyscraperFilled` | filled  |
| `buildingStadium`          | `stadium`          | outline |
| `buildingStadiumFilled`    | `stadiumFilled`    | filled  |
| `buildingStore`            | `store`            | outline |
| `buildingStoreFilled`      | `storeFilled`      | filled  |
| `buildingWarehouse`        | `warehouse`        | outline |
| `buildingWarehouseFilled`  | `warehouseFilled`  | filled  |
| `buildingTent`             | `tent`             | outline |
| `buildingTentFilled`       | `tentFilled`       | filled  |
| `buildingCampfire`         | `campfire`         | outline |
| `buildingCampfireFilled`   | `campfireFilled`   | filled  |
| `buildingTower`            | `tower`            | outline |
| `buildingTowerFilled`      | `towerFilled`      | filled  |
| `buildingBed`              | `bed`              | outline |
| `buildingBedFilled`        | `bedFilled`        | filled  |
| `buildingDoor`             | `door`             | outline |
| `buildingDoorFilled`       | `doorFilled`       | filled  |
| `buildingWindow`           | `window`           | outline |
| `buildingWindowFilled`     | `windowFilled`     | filled  |
| `buildingFence`            | `fence`            | outline |
| `buildingFenceFilled`      | `fenceFilled`      | filled  |
| `buildingElevator`         | `elevator`         | outline |
| `buildingElevatorFilled`   | `elevatorFilled`   | filled  |

</details>

<details>
<summary>Home (54 exports)</summary>

| Root export                 | Subpath export          | Variant |
| --------------------------- | ----------------------- | ------- |
| `homeHouse`                 | `house`                 | outline |
| `homeHouseFilled`           | `houseFilled`           | filled  |
| `homeHouse2`                | `house2`                | outline |
| `homeHouse2Filled`          | `house2Filled`          | filled  |
| `homeSofa`                  | `sofa`                  | outline |
| `homeSofaFilled`            | `sofaFilled`            | filled  |
| `homeArmchair`              | `armchair`              | outline |
| `homeArmchairFilled`        | `armchairFilled`        | filled  |
| `homeArmchair2`             | `armchair2`             | outline |
| `homeArmchair2Filled`       | `armchair2Filled`       | filled  |
| `homeBed`                   | `bed`                   | outline |
| `homeBedFilled`             | `bedFilled`             | filled  |
| `homeLamp`                  | `lamp`                  | outline |
| `homeLampFilled`            | `lampFilled`            | filled  |
| `homeLamp2`                 | `lamp2`                 | outline |
| `homeLamp2Filled`           | `lamp2Filled`           | filled  |
| `homeFridge`                | `fridge`                | outline |
| `homeFridgeFilled`          | `fridgeFilled`          | filled  |
| `homeMicrowave`             | `microwave`             | outline |
| `homeMicrowaveFilled`       | `microwaveFilled`       | filled  |
| `homeWashMachine`           | `washMachine`           | outline |
| `homeWashMachineFilled`     | `washMachineFilled`     | filled  |
| `homeWashDryclean`          | `washDryclean`          | outline |
| `homeWashDrycleanFilled`    | `washDrycleanFilled`    | filled  |
| `homeAirConditioning`       | `airConditioning`       | outline |
| `homeAirConditioningFilled` | `airConditioningFilled` | filled  |
| `homeVacuumCleaner`         | `vacuumCleaner`         | outline |
| `homeVacuumCleanerFilled`   | `vacuumCleanerFilled`   | filled  |
| `homeIroning`               | `ironing`               | outline |
| `homeIroningFilled`         | `ironingFilled`         | filled  |
| `homeBlender`               | `blender`               | outline |
| `homeBlenderFilled`         | `blenderFilled`         | filled  |
| `homeCooker`                | `cooker`                | outline |
| `homeCookerFilled`          | `cookerFilled`          | filled  |
| `homeToolsKitchen`          | `toolsKitchen`          | outline |
| `homeToolsKitchenFilled`    | `toolsKitchenFilled`    | filled  |
| `homeDesk`                  | `desk`                  | outline |
| `homeDeskFilled`            | `deskFilled`            | filled  |
| `homeDoor`                  | `door`                  | outline |
| `homeDoorFilled`            | `doorFilled`            | filled  |
| `homeWindow`                | `window`                | outline |
| `homeWindowFilled`          | `windowFilled`          | filled  |
| `homeStairs`                | `stairs`                | outline |
| `homeStairsFilled`          | `stairsFilled`          | filled  |
| `homeBath`                  | `bath`                  | outline |
| `homeBathFilled`            | `bathFilled`            | filled  |
| `homeToiletPaper`           | `toiletPaper`           | outline |
| `homeToiletPaperFilled`     | `toiletPaperFilled`     | filled  |
| `homeBasket`                | `basket`                | outline |
| `homeBasketFilled`          | `basketFilled`          | filled  |
| `homeTrash`                 | `trash`                 | outline |
| `homeTrashFilled`           | `trashFilled`           | filled  |
| `homeTrashX`                | `trashX`                | outline |
| `homeTrashXFilled`          | `trashXFilled`          | filled  |

</details>

<details>
<summary>Transport (26 exports)</summary>

| Root export                    | Subpath export        | Variant |
| ------------------------------ | --------------------- | ------- |
| `transportRoad`                | `road`                | outline |
| `transportRoadFilled`          | `roadFilled`          | filled  |
| `transportRoadSign`            | `roadSign`            | outline |
| `transportRoadSignFilled`      | `roadSignFilled`      | filled  |
| `transportTrafficCone`         | `trafficCone`         | outline |
| `transportTrafficConeFilled`   | `trafficConeFilled`   | filled  |
| `transportBarrierBlock`        | `barrierBlock`        | outline |
| `transportBarrierBlockFilled`  | `barrierBlockFilled`  | filled  |
| `transportParking`             | `parking`             | outline |
| `transportParkingFilled`       | `parkingFilled`       | filled  |
| `transportParkingMeter`        | `parkingMeter`        | outline |
| `transportParkingMeterFilled`  | `parkingMeterFilled`  | filled  |
| `transportChargingPile`        | `chargingPile`        | outline |
| `transportChargingPileFilled`  | `chargingPileFilled`  | filled  |
| `transportTrafficLights`       | `trafficLights`       | outline |
| `transportTrafficLightsFilled` | `trafficLightsFilled` | filled  |
| `transportBusStop`             | `busStop`             | outline |
| `transportBusStopFilled`       | `busStopFilled`       | filled  |
| `transportWalk`                | `walk`                | outline |
| `transportWalkFilled`          | `walkFilled`          | filled  |
| `transportRun`                 | `run`                 | outline |
| `transportRunFilled`           | `runFilled`           | filled  |
| `transportMapRoute`            | `mapRoute`            | outline |
| `transportMapRouteFilled`      | `mapRouteFilled`      | filled  |
| `transportLocation`            | `location`            | outline |
| `transportLocationFilled`      | `locationFilled`      | filled  |

</details>

<details>
<summary>Vehicles (70 exports)</summary>

| Root export                     | Subpath export           | Variant |
| ------------------------------- | ------------------------ | ------- |
| `vehicleCar`                    | `car`                    | outline |
| `vehicleCarFilled`              | `carFilled`              | filled  |
| `vehicleCarSuv`                 | `carSuv`                 | outline |
| `vehicleCarSuvFilled`           | `carSuvFilled`           | filled  |
| `vehicleCaravan`                | `caravan`                | outline |
| `vehicleCaravanFilled`          | `caravanFilled`          | filled  |
| `vehicleCamper`                 | `camper`                 | outline |
| `vehicleCamperFilled`           | `camperFilled`           | filled  |
| `vehicleBus`                    | `bus`                    | outline |
| `vehicleBusFilled`              | `busFilled`              | filled  |
| `vehicleTrain`                  | `train`                  | outline |
| `vehicleTrainFilled`            | `trainFilled`            | filled  |
| `vehiclePlane`                  | `plane`                  | outline |
| `vehiclePlaneFilled`            | `planeFilled`            | filled  |
| `vehiclePlaneDeparture`         | `planeDeparture`         | outline |
| `vehiclePlaneDepartureFilled`   | `planeDepartureFilled`   | filled  |
| `vehiclePlaneArrival`           | `planeArrival`           | outline |
| `vehiclePlaneArrivalFilled`     | `planeArrivalFilled`     | filled  |
| `vehiclePlaneInflight`          | `planeInflight`          | outline |
| `vehiclePlaneInflightFilled`    | `planeInflightFilled`    | filled  |
| `vehicleShip`                   | `ship`                   | outline |
| `vehicleShipFilled`             | `shipFilled`             | filled  |
| `vehicleFerry`                  | `ferry`                  | outline |
| `vehicleFerryFilled`            | `ferryFilled`            | filled  |
| `vehicleSailboat`               | `sailboat`               | outline |
| `vehicleSailboatFilled`         | `sailboatFilled`         | filled  |
| `vehicleSailboat2`              | `sailboat2`              | outline |
| `vehicleSailboat2Filled`        | `sailboat2Filled`        | filled  |
| `vehicleJetski`                 | `jetski`                 | outline |
| `vehicleJetskiFilled`           | `jetskiFilled`           | filled  |
| `vehicleKayak`                  | `kayak`                  | outline |
| `vehicleKayakFilled`            | `kayakFilled`            | filled  |
| `vehicleSubmarine`              | `submarine`              | outline |
| `vehicleSubmarineFilled`        | `submarineFilled`        | filled  |
| `vehicleTruck`                  | `truck`                  | outline |
| `vehicleTruckFilled`            | `truckFilled`            | filled  |
| `vehicleTruckDelivery`          | `truckDelivery`          | outline |
| `vehicleTruckDeliveryFilled`    | `truckDeliveryFilled`    | filled  |
| `vehicleBike`                   | `bike`                   | outline |
| `vehicleBikeFilled`             | `bikeFilled`             | filled  |
| `vehicleMotorbike`              | `motorbike`              | outline |
| `vehicleMotorbikeFilled`        | `motorbikeFilled`        | filled  |
| `vehicleScooter`                | `scooter`                | outline |
| `vehicleScooterFilled`          | `scooterFilled`          | filled  |
| `vehicleScooterElectric`        | `scooterElectric`        | outline |
| `vehicleScooterElectricFilled`  | `scooterElectricFilled`  | filled  |
| `vehicleMoped`                  | `moped`                  | outline |
| `vehicleMopedFilled`            | `mopedFilled`            | filled  |
| `vehicleAmbulance`              | `ambulance`              | outline |
| `vehicleAmbulanceFilled`        | `ambulanceFilled`        | filled  |
| `vehicleFiretruck`              | `firetruck`              | outline |
| `vehicleFiretruckFilled`        | `firetruckFilled`        | filled  |
| `vehicleHelicopter`             | `helicopter`             | outline |
| `vehicleHelicopterFilled`       | `helicopterFilled`       | filled  |
| `vehicleRocket`                 | `rocket`                 | outline |
| `vehicleRocketFilled`           | `rocketFilled`           | filled  |
| `vehicleTractor`                | `tractor`                | outline |
| `vehicleTractorFilled`          | `tractorFilled`          | filled  |
| `vehicleCrane`                  | `crane`                  | outline |
| `vehicleCraneFilled`            | `craneFilled`            | filled  |
| `vehicleForklift`               | `forklift`               | outline |
| `vehicleForkliftFilled`         | `forkliftFilled`         | filled  |
| `vehicleWheel`                  | `wheel`                  | outline |
| `vehicleWheelFilled`            | `wheelFilled`            | filled  |
| `vehicleSteeringWheel`          | `steeringWheel`          | outline |
| `vehicleSteeringWheelFilled`    | `steeringWheelFilled`    | filled  |
| `vehicleManualGearbox`          | `manualGearbox`          | outline |
| `vehicleManualGearboxFilled`    | `manualGearboxFilled`    | filled  |
| `vehicleAutomaticGearbox`       | `automaticGearbox`       | outline |
| `vehicleAutomaticGearboxFilled` | `automaticGearboxFilled` | filled  |

</details>

<details>
<summary>Weather (16 exports)</summary>

| Root export              | Subpath export    | Variant |
| ------------------------ | ----------------- | ------- |
| `weatherSun`             | `sun`             | outline |
| `weatherSunFilled`       | `sunFilled`       | filled  |
| `weatherMoon`            | `moon`            | outline |
| `weatherMoonFilled`      | `moonFilled`      | filled  |
| `weatherCloud`           | `cloud`           | outline |
| `weatherCloudFilled`     | `cloudFilled`     | filled  |
| `weatherCloudRain`       | `cloudRain`       | outline |
| `weatherCloudRainFilled` | `cloudRainFilled` | filled  |
| `weatherCloudSnow`       | `cloudSnow`       | outline |
| `weatherCloudSnowFilled` | `cloudSnowFilled` | filled  |
| `weatherWind`            | `wind`            | outline |
| `weatherWindFilled`      | `windFilled`      | filled  |
| `weatherLightning`       | `lightning`       | outline |
| `weatherLightningFilled` | `lightningFilled` | filled  |
| `weatherSnowflake`       | `snowflake`       | outline |
| `weatherSnowflakeFilled` | `snowflakeFilled` | filled  |

</details>

<details>
<summary>Nature (46 exports)</summary>

| Root export             | Subpath export    | Variant |
| ----------------------- | ----------------- | ------- |
| `natureLeaf`            | `leaf`            | outline |
| `natureLeafFilled`      | `leafFilled`      | filled  |
| `natureTrees`           | `trees`           | outline |
| `natureTreesFilled`     | `treesFilled`     | filled  |
| `naturePlant`           | `plant`           | outline |
| `naturePlantFilled`     | `plantFilled`     | filled  |
| `natureFlower`          | `flower`          | outline |
| `natureFlowerFilled`    | `flowerFilled`    | filled  |
| `natureMountain`        | `mountain`        | outline |
| `natureMountainFilled`  | `mountainFilled`  | filled  |
| `natureFlame`           | `flame`           | outline |
| `natureFlameFilled`     | `flameFilled`     | filled  |
| `natureDroplet`         | `droplet`         | outline |
| `natureDropletFilled`   | `dropletFilled`   | filled  |
| `natureBug`             | `bug`             | outline |
| `natureBugFilled`       | `bugFilled`       | filled  |
| `natureButterfly`       | `butterfly`       | outline |
| `natureButterflyFilled` | `butterflyFilled` | filled  |
| `natureFish`            | `fish`            | outline |
| `natureFishFilled`      | `fishFilled`      | filled  |
| `naturePaw`             | `paw`             | outline |
| `naturePawFilled`       | `pawFilled`       | filled  |
| `natureFeather`         | `feather`         | outline |
| `natureFeatherFilled`   | `featherFilled`   | filled  |
| `natureSeedling`        | `seedling`        | outline |
| `natureSeedlingFilled`  | `seedlingFilled`  | filled  |
| `natureSunrise`         | `sunrise`         | outline |
| `natureSunriseFilled`   | `sunriseFilled`   | filled  |
| `natureSunset`          | `sunset`          | outline |
| `natureSunsetFilled`    | `sunsetFilled`    | filled  |
| `natureRainbow`         | `rainbow`         | outline |
| `natureRainbowFilled`   | `rainbowFilled`   | filled  |
| `natureVolcano`         | `volcano`         | outline |
| `natureVolcanoFilled`   | `volcanoFilled`   | filled  |
| `natureCactus`          | `cactus`          | outline |
| `natureCactusFilled`    | `cactusFilled`    | filled  |
| `natureMushroom`        | `mushroom`        | outline |
| `natureMushroomFilled`  | `mushroomFilled`  | filled  |
| `naturePlanet`          | `planet`          | outline |
| `naturePlanetFilled`    | `planetFilled`    | filled  |
| `natureSunHigh`         | `sunHigh`         | outline |
| `natureSunHighFilled`   | `sunHighFilled`   | filled  |
| `natureTornado`         | `tornado`         | outline |
| `natureTornadoFilled`   | `tornadoFilled`   | filled  |
| `natureBeach`           | `beach`           | outline |
| `natureBeachFilled`     | `beachFilled`     | filled  |

</details>

<details>
<summary>Food (46 exports)</summary>

| Root export          | Subpath export   | Variant |
| -------------------- | ---------------- | ------- |
| `foodCoffee`         | `coffee`         | outline |
| `foodCoffeeFilled`   | `coffeeFilled`   | filled  |
| `foodCup`            | `cup`            | outline |
| `foodCupFilled`      | `cupFilled`      | filled  |
| `foodBottle`         | `bottle`         | outline |
| `foodBottleFilled`   | `bottleFilled`   | filled  |
| `foodMilk`           | `milk`           | outline |
| `foodMilkFilled`     | `milkFilled`     | filled  |
| `foodChefHat`        | `chefHat`        | outline |
| `foodChefHatFilled`  | `chefHatFilled`  | filled  |
| `foodPizza`          | `pizza`          | outline |
| `foodPizzaFilled`    | `pizzaFilled`    | filled  |
| `foodBurger`         | `burger`         | outline |
| `foodBurgerFilled`   | `burgerFilled`   | filled  |
| `foodSalad`          | `salad`          | outline |
| `foodSaladFilled`    | `saladFilled`    | filled  |
| `foodApple`          | `apple`          | outline |
| `foodAppleFilled`    | `appleFilled`    | filled  |
| `foodBanana`         | `banana`         | outline |
| `foodBananaFilled`   | `bananaFilled`   | filled  |
| `foodBread`          | `bread`          | outline |
| `foodBreadFilled`    | `breadFilled`    | filled  |
| `foodCake`           | `cake`           | outline |
| `foodCakeFilled`     | `cakeFilled`     | filled  |
| `foodIceCream`       | `iceCream`       | outline |
| `foodIceCreamFilled` | `iceCreamFilled` | filled  |
| `foodBeer`           | `beer`           | outline |
| `foodBeerFilled`     | `beerFilled`     | filled  |
| `foodEgg`            | `egg`            | outline |
| `foodEggFilled`      | `eggFilled`      | filled  |
| `foodCheese`         | `cheese`         | outline |
| `foodCheeseFilled`   | `cheeseFilled`   | filled  |
| `foodMeat`           | `meat`           | outline |
| `foodMeatFilled`     | `meatFilled`     | filled  |
| `foodLemon`          | `lemon`          | outline |
| `foodLemonFilled`    | `lemonFilled`    | filled  |
| `foodCherry`         | `cherry`         | outline |
| `foodCherryFilled`   | `cherryFilled`   | filled  |
| `foodCookie`         | `cookie`         | outline |
| `foodCookieFilled`   | `cookieFilled`   | filled  |
| `foodAvocado`        | `avocado`        | outline |
| `foodAvocadoFilled`  | `avocadoFilled`  | filled  |
| `foodSalt`           | `salt`           | outline |
| `foodSaltFilled`     | `saltFilled`     | filled  |
| `foodGrill`          | `grill`          | outline |
| `foodGrillFilled`    | `grillFilled`    | filled  |

</details>

<details>
<summary>Health (54 exports)</summary>

| Root export                | Subpath export       | Variant |
| -------------------------- | -------------------- | ------- |
| `healthHeartBroken`        | `heartBroken`        | outline |
| `healthHeartBrokenFilled`  | `heartBrokenFilled`  | filled  |
| `healthPill`               | `pill`               | outline |
| `healthPillFilled`         | `pillFilled`         | filled  |
| `healthPills`              | `pills`              | outline |
| `healthPillsFilled`        | `pillsFilled`        | filled  |
| `healthStethoscope`        | `stethoscope`        | outline |
| `healthStethoscopeFilled`  | `stethoscopeFilled`  | filled  |
| `healthThermometer`        | `thermometer`        | outline |
| `healthThermometerFilled`  | `thermometerFilled`  | filled  |
| `healthFirstAidKit`        | `firstAidKit`        | outline |
| `healthFirstAidKitFilled`  | `firstAidKitFilled`  | filled  |
| `healthMedicalCross`       | `medicalCross`       | outline |
| `healthMedicalCrossFilled` | `medicalCrossFilled` | filled  |
| `healthDna`                | `dna`                | outline |
| `healthDnaFilled`          | `dnaFilled`          | filled  |
| `healthBrain`              | `brain`              | outline |
| `healthBrainFilled`        | `brainFilled`        | filled  |
| `healthBone`               | `bone`               | outline |
| `healthBoneFilled`         | `boneFilled`         | filled  |
| `healthDental`             | `dental`             | outline |
| `healthDentalFilled`       | `dentalFilled`       | filled  |
| `healthVaccine`            | `vaccine`            | outline |
| `healthVaccineFilled`      | `vaccineFilled`      | filled  |
| `healthWheelchair`         | `wheelchair`         | outline |
| `healthWheelchairFilled`   | `wheelchairFilled`   | filled  |
| `healthDumbbell`           | `dumbbell`           | outline |
| `healthDumbbellFilled`     | `dumbbellFilled`     | filled  |
| `healthBarbell`            | `barbell`            | outline |
| `healthBarbellFilled`      | `barbellFilled`      | filled  |
| `healthYoga`               | `yoga`               | outline |
| `healthYogaFilled`         | `yogaFilled`         | filled  |
| `healthScale`              | `scale`              | outline |
| `healthScaleFilled`        | `scaleFilled`        | filled  |
| `healthHospital`           | `hospital`           | outline |
| `healthHospitalFilled`     | `hospitalFilled`     | filled  |
| `healthNurse`              | `nurse`              | outline |
| `healthNurseFilled`        | `nurseFilled`        | filled  |
| `healthBandage`            | `bandage`            | outline |
| `healthBandageFilled`      | `bandageFilled`      | filled  |
| `healthMicroscope`         | `microscope`         | outline |
| `healthMicroscopeFilled`   | `microscopeFilled`   | filled  |
| `healthTestPipe`           | `testPipe`           | outline |
| `healthTestPipeFilled`     | `testPipeFilled`     | filled  |
| `healthLungs`              | `lungs`              | outline |
| `healthLungsFilled`        | `lungsFilled`        | filled  |
| `healthVirus`              | `virus`              | outline |
| `healthVirusFilled`        | `virusFilled`        | filled  |
| `healthEar`                | `ear`                | outline |
| `healthEarFilled`          | `earFilled`          | filled  |
| `healthMassage`            | `massage`            | outline |
| `healthMassageFilled`      | `massageFilled`      | filled  |
| `healthStretching`         | `stretching`         | outline |
| `healthStretchingFilled`   | `stretchingFilled`   | filled  |

</details>

<details>
<summary>Design (58 exports)</summary>

| Root export                   | Subpath export          | Variant |
| ----------------------------- | ----------------------- | ------- |
| `designPencil`                | `pencil`                | outline |
| `designPencilFilled`          | `pencilFilled`          | filled  |
| `designBrush`                 | `brush`                 | outline |
| `designBrushFilled`           | `brushFilled`           | filled  |
| `designPaint`                 | `paint`                 | outline |
| `designPaintFilled`           | `paintFilled`           | filled  |
| `designPalette`               | `palette`               | outline |
| `designPaletteFilled`         | `paletteFilled`         | filled  |
| `designColorSwatch`           | `colorSwatch`           | outline |
| `designColorSwatchFilled`     | `colorSwatchFilled`     | filled  |
| `designColorFilter`           | `colorFilter`           | outline |
| `designColorFilterFilled`     | `colorFilterFilled`     | filled  |
| `designContrast`              | `contrast`              | outline |
| `designContrastFilled`        | `contrastFilled`        | filled  |
| `designCrop`                  | `crop`                  | outline |
| `designCropFilled`            | `cropFilled`            | filled  |
| `designCropLandscape`         | `cropLandscape`         | outline |
| `designCropLandscapeFilled`   | `cropLandscapeFilled`   | filled  |
| `designCropPortrait`          | `cropPortrait`          | outline |
| `designCropPortraitFilled`    | `cropPortraitFilled`    | filled  |
| `designVector`                | `vector`                | outline |
| `designVectorFilled`          | `vectorFilled`          | filled  |
| `designVectorBezier`          | `vectorBezier`          | outline |
| `designVectorBezierFilled`    | `vectorBezierFilled`    | filled  |
| `designVectorBezier2`         | `vectorBezier2`         | outline |
| `designVectorBezier2Filled`   | `vectorBezier2Filled`   | filled  |
| `designVectorTriangle`        | `vectorTriangle`        | outline |
| `designVectorTriangleFilled`  | `vectorTriangleFilled`  | filled  |
| `designFrame`                 | `frame`                 | outline |
| `designFrameFilled`           | `frameFilled`           | filled  |
| `designArtboard`              | `artboard`              | outline |
| `designArtboardFilled`        | `artboardFilled`        | filled  |
| `designLayersLinked`          | `layersLinked`          | outline |
| `designLayersLinkedFilled`    | `layersLinkedFilled`    | filled  |
| `designLayersUnion`           | `layersUnion`           | outline |
| `designLayersUnionFilled`     | `layersUnionFilled`     | filled  |
| `designLayersIntersect`       | `layersIntersect`       | outline |
| `designLayersIntersectFilled` | `layersIntersectFilled` | filled  |
| `designLayersSubtract`        | `layersSubtract`        | outline |
| `designLayersSubtractFilled`  | `layersSubtractFilled`  | filled  |
| `designBlendMode`             | `blendMode`             | outline |
| `designBlendModeFilled`       | `blendModeFilled`       | filled  |
| `designGridPattern`           | `gridPattern`           | outline |
| `designGridPatternFilled`     | `gridPatternFilled`     | filled  |
| `designRuler`                 | `ruler`                 | outline |
| `designRulerFilled`           | `rulerFilled`           | filled  |
| `designShape`                 | `shape`                 | outline |
| `designShapeFilled`           | `shapeFilled`           | filled  |
| `designShape2`                | `shape2`                | outline |
| `designShape2Filled`          | `shape2Filled`          | filled  |
| `designShape3`                | `shape3`                | outline |
| `designShape3Filled`          | `shape3Filled`          | filled  |
| `designFlipHorizontal`        | `flipHorizontal`        | outline |
| `designFlipHorizontalFilled`  | `flipHorizontalFilled`  | filled  |
| `designFlipVertical`          | `flipVertical`          | outline |
| `designFlipVerticalFilled`    | `flipVerticalFilled`    | filled  |
| `designRotate`                | `rotate`                | outline |
| `designRotateFilled`          | `rotateFilled`          | filled  |

</details>

<details>
<summary>Sports (48 exports)</summary>

| Root export                       | Subpath export               | Variant |
| --------------------------------- | ---------------------------- | ------- |
| `sportBallAmericanFootball`       | `ballAmericanFootball`       | outline |
| `sportBallAmericanFootballFilled` | `ballAmericanFootballFilled` | filled  |
| `sportBallBaseball`               | `ballBaseball`               | outline |
| `sportBallBaseballFilled`         | `ballBaseballFilled`         | filled  |
| `sportBallBasketball`             | `ballBasketball`             | outline |
| `sportBallBasketballFilled`       | `ballBasketballFilled`       | filled  |
| `sportBallBowling`                | `ballBowling`                | outline |
| `sportBallBowlingFilled`          | `ballBowlingFilled`          | filled  |
| `sportBallFootball`               | `ballFootball`               | outline |
| `sportBallFootballFilled`         | `ballFootballFilled`         | filled  |
| `sportBallTennis`                 | `ballTennis`                 | outline |
| `sportBallTennisFilled`           | `ballTennisFilled`           | filled  |
| `sportBallVolleyball`             | `ballVolleyball`             | outline |
| `sportBallVolleyballFilled`       | `ballVolleyballFilled`       | filled  |
| `sportRun`                        | `run`                        | outline |
| `sportRunFilled`                  | `runFilled`                  | filled  |
| `sportSwimming`                   | `swimming`                   | outline |
| `sportSwimmingFilled`             | `swimmingFilled`             | filled  |
| `sportSkiJumping`                 | `skiJumping`                 | outline |
| `sportSkiJumpingFilled`           | `skiJumpingFilled`           | filled  |
| `sportSnowboarding`               | `snowboarding`               | outline |
| `sportSnowboardingFilled`         | `snowboardingFilled`         | filled  |
| `sportSkateboarding`              | `skateboarding`              | outline |
| `sportSkateboardingFilled`        | `skateboardingFilled`        | filled  |
| `sportKarate`                     | `karate`                     | outline |
| `sportKarateFilled`               | `karateFilled`               | filled  |
| `sportDumbbell`                   | `dumbbell`                   | outline |
| `sportDumbbellFilled`             | `dumbbellFilled`             | filled  |
| `sportBarbell`                    | `barbell`                    | outline |
| `sportBarbellFilled`              | `barbellFilled`              | filled  |
| `sportYoga`                       | `yoga`                       | outline |
| `sportYogaFilled`                 | `yogaFilled`                 | filled  |
| `sportStretching`                 | `stretching`                 | outline |
| `sportStretchingFilled`           | `stretchingFilled`           | filled  |
| `sportJumpRope`                   | `jumpRope`                   | outline |
| `sportJumpRopeFilled`             | `jumpRopeFilled`             | filled  |
| `sportGolf`                       | `golf`                       | outline |
| `sportGolfFilled`                 | `golfFilled`                 | filled  |
| `sportBowling`                    | `bowling`                    | outline |
| `sportBowlingFilled`              | `bowlingFilled`              | filled  |
| `sportTrophy`                     | `trophy`                     | outline |
| `sportTrophyFilled`               | `trophyFilled`               | filled  |
| `sportMedal`                      | `medal`                      | outline |
| `sportMedalFilled`                | `medalFilled`                | filled  |
| `sportMedal2`                     | `medal2`                     | outline |
| `sportMedal2Filled`               | `medal2Filled`               | filled  |
| `sportBilliard`                   | `billiard`                   | outline |
| `sportBilliardFilled`             | `billiardFilled`             | filled  |

</details>

<details>
<summary>Science (34 exports)</summary>

| Root export                | Subpath export      | Variant |
| -------------------------- | ------------------- | ------- |
| `scienceAtom`              | `atom`              | outline |
| `scienceAtomFilled`        | `atomFilled`        | filled  |
| `scienceAtom2`             | `atom2`             | outline |
| `scienceAtom2Filled`       | `atom2Filled`       | filled  |
| `scienceFlask`             | `flask`             | outline |
| `scienceFlaskFilled`       | `flaskFilled`       | filled  |
| `scienceFlask2`            | `flask2`            | outline |
| `scienceFlask2Filled`      | `flask2Filled`      | filled  |
| `scienceTestPipe`          | `testPipe`          | outline |
| `scienceTestPipeFilled`    | `testPipeFilled`    | filled  |
| `scienceTestPipe2`         | `testPipe2`         | outline |
| `scienceTestPipe2Filled`   | `testPipe2Filled`   | filled  |
| `scienceMicroscope`        | `microscope`        | outline |
| `scienceMicroscopeFilled`  | `microscopeFilled`  | filled  |
| `scienceDna`               | `dna`               | outline |
| `scienceDnaFilled`         | `dnaFilled`         | filled  |
| `scienceDna2`              | `dna2`              | outline |
| `scienceDna2Filled`        | `dna2Filled`        | filled  |
| `scienceBiohazard`         | `biohazard`         | outline |
| `scienceBiohazardFilled`   | `biohazardFilled`   | filled  |
| `scienceRadioactive`       | `radioactive`       | outline |
| `scienceRadioactiveFilled` | `radioactiveFilled` | filled  |
| `scienceTemperature`       | `temperature`       | outline |
| `scienceTemperatureFilled` | `temperatureFilled` | filled  |
| `scienceCelsius`           | `celsius`           | outline |
| `scienceCelsiusFilled`     | `celsiusFilled`     | filled  |
| `scienceFahrenheit`        | `fahrenheit`        | outline |
| `scienceFahrenheitFilled`  | `fahrenheitFilled`  | filled  |
| `scienceWind`              | `wind`              | outline |
| `scienceWindFilled`        | `windFilled`        | filled  |
| `scienceWaveSine`          | `waveSine`          | outline |
| `scienceWaveSineFilled`    | `waveSineFilled`    | filled  |
| `scienceWaveSquare`        | `waveSquare`        | outline |
| `scienceWaveSquareFilled`  | `waveSquareFilled`  | filled  |

</details>

<details>
<summary>Animals (40 exports)</summary>

| Root export             | Subpath export    | Variant |
| ----------------------- | ----------------- | ------- |
| `animalCat`             | `cat`             | outline |
| `animalCatFilled`       | `catFilled`       | filled  |
| `animalDog`             | `dog`             | outline |
| `animalDogFilled`       | `dogFilled`       | filled  |
| `animalDogBowl`         | `dogBowl`         | outline |
| `animalDogBowlFilled`   | `dogBowlFilled`   | filled  |
| `animalHorse`           | `horse`           | outline |
| `animalHorseFilled`     | `horseFilled`     | filled  |
| `animalPig`             | `pig`             | outline |
| `animalPigFilled`       | `pigFilled`       | filled  |
| `animalDeer`            | `deer`            | outline |
| `animalDeerFilled`      | `deerFilled`      | filled  |
| `animalMouse`           | `mouse`           | outline |
| `animalMouseFilled`     | `mouseFilled`     | filled  |
| `animalSnail`           | `snail`           | outline |
| `animalSnailFilled`     | `snailFilled`     | filled  |
| `animalSpider`          | `spider`          | outline |
| `animalSpiderFilled`    | `spiderFilled`    | filled  |
| `animalBug`             | `bug`             | outline |
| `animalBugFilled`       | `bugFilled`       | filled  |
| `animalButterfly`       | `butterfly`       | outline |
| `animalButterflyFilled` | `butterflyFilled` | filled  |
| `animalFish`            | `fish`            | outline |
| `animalFishFilled`      | `fishFilled`      | filled  |
| `animalFishBone`        | `fishBone`        | outline |
| `animalFishBoneFilled`  | `fishBoneFilled`  | filled  |
| `animalFeather`         | `feather`         | outline |
| `animalFeatherFilled`   | `featherFilled`   | filled  |
| `animalPaw`             | `paw`             | outline |
| `animalPawFilled`       | `pawFilled`       | filled  |
| `animalBone`            | `bone`            | outline |
| `animalBoneFilled`      | `boneFilled`      | filled  |
| `animalEgg`             | `egg`             | outline |
| `animalEggFilled`       | `eggFilled`       | filled  |
| `animalEggs`            | `eggs`            | outline |
| `animalEggsFilled`      | `eggsFilled`      | filled  |
| `animalDragon`          | `dragon`          | outline |
| `animalDragonFilled`    | `dragonFilled`    | filled  |
| `animalBat`             | `bat`             | outline |
| `animalBatFilled`       | `batFilled`       | filled  |

</details>

<details>
<summary>Mood (46 exports)</summary>

| Root export            | Subpath export     | Variant |
| ---------------------- | ------------------ | ------- |
| `moodSmile`            | `smile`            | outline |
| `moodSmileFilled`      | `smileFilled`      | filled  |
| `moodHappy`            | `happy`            | outline |
| `moodHappyFilled`      | `happyFilled`      | filled  |
| `moodSad`              | `sad`              | outline |
| `moodSadFilled`        | `sadFilled`        | filled  |
| `moodCry`              | `cry`              | outline |
| `moodCryFilled`        | `cryFilled`        | filled  |
| `moodNeutral`          | `neutral`          | outline |
| `moodNeutralFilled`    | `neutralFilled`    | filled  |
| `moodAngry`            | `angry`            | outline |
| `moodAngryFilled`      | `angryFilled`      | filled  |
| `moodAnnoyed`          | `annoyed`          | outline |
| `moodAnnoyedFilled`    | `annoyedFilled`    | filled  |
| `moodConfused`         | `confused`         | outline |
| `moodConfusedFilled`   | `confusedFilled`   | filled  |
| `moodSurprised`        | `surprised`        | outline |
| `moodSurprisedFilled`  | `surprisedFilled`  | filled  |
| `moodTongue`           | `tongue`           | outline |
| `moodTongueFilled`     | `tongueFilled`     | filled  |
| `moodNervous`          | `nervous`          | outline |
| `moodNervousFilled`    | `nervousFilled`    | filled  |
| `moodNerd`             | `nerd`             | outline |
| `moodNerdFilled`       | `nerdFilled`       | filled  |
| `moodSick`             | `sick`             | outline |
| `moodSickFilled`       | `sickFilled`       | filled  |
| `moodEmpty`            | `empty`            | outline |
| `moodEmptyFilled`      | `emptyFilled`      | filled  |
| `moodHeart`            | `heart`            | outline |
| `moodHeartFilled`      | `heartFilled`      | filled  |
| `moodWink`             | `wink`             | outline |
| `moodWinkFilled`       | `winkFilled`       | filled  |
| `moodSmileBeam`        | `smileBeam`        | outline |
| `moodSmileBeamFilled`  | `smileBeamFilled`  | filled  |
| `moodSpark`            | `spark`            | outline |
| `moodSparkFilled`      | `sparkFilled`      | filled  |
| `moodPuzzled`          | `puzzled`          | outline |
| `moodPuzzledFilled`    | `puzzledFilled`    | filled  |
| `moodSilence`          | `silence`          | outline |
| `moodSilenceFilled`    | `silenceFilled`    | filled  |
| `moodCrazyHappy`       | `crazyHappy`       | outline |
| `moodCrazyHappyFilled` | `crazyHappyFilled` | filled  |
| `moodLookUp`           | `lookUp`           | outline |
| `moodLookUpFilled`     | `lookUpFilled`     | filled  |
| `moodLookDown`         | `lookDown`         | outline |
| `moodLookDownFilled`   | `lookDownFilled`   | filled  |

</details>

<details>
<summary>Photography (40 exports)</summary>

| Root export                      | Subpath export        | Variant |
| -------------------------------- | --------------------- | ------- |
| `photographyCamera`              | `camera`              | outline |
| `photographyCameraFilled`        | `cameraFilled`        | filled  |
| `photographyCameraRotate`        | `cameraRotate`        | outline |
| `photographyCameraRotateFilled`  | `cameraRotateFilled`  | filled  |
| `photographyCameraSelfie`        | `cameraSelfie`        | outline |
| `photographyCameraSelfieFilled`  | `cameraSelfieFilled`  | filled  |
| `photographyPhoto`               | `photo`               | outline |
| `photographyPhotoFilled`         | `photoFilled`         | filled  |
| `photographyPhotoAlt`            | `photoAlt`            | outline |
| `photographyPhotoAltFilled`      | `photoAltFilled`      | filled  |
| `photographyAperture`            | `aperture`            | outline |
| `photographyApertureFilled`      | `apertureFilled`      | filled  |
| `photographyFocus`               | `focus`               | outline |
| `photographyFocusFilled`         | `focusFilled`         | filled  |
| `photographyFocus2`              | `focus2`              | outline |
| `photographyFocus2Filled`        | `focus2Filled`        | filled  |
| `photographyFocusAuto`           | `focusAuto`           | outline |
| `photographyFocusAutoFilled`     | `focusAutoFilled`     | filled  |
| `photographyFocusCentered`       | `focusCentered`       | outline |
| `photographyFocusCenteredFilled` | `focusCenteredFilled` | filled  |
| `photographyZoom`                | `zoom`                | outline |
| `photographyZoomFilled`          | `zoomFilled`          | filled  |
| `photographyZoomIn`              | `zoomIn`              | outline |
| `photographyZoomInFilled`        | `zoomInFilled`        | filled  |
| `photographyZoomOut`             | `zoomOut`             | outline |
| `photographyZoomOutFilled`       | `zoomOutFilled`       | filled  |
| `photographyZoomPan`             | `zoomPan`             | outline |
| `photographyZoomPanFilled`       | `zoomPanFilled`       | filled  |
| `photographyZoomReset`           | `zoomReset`           | outline |
| `photographyZoomResetFilled`     | `zoomResetFilled`     | filled  |
| `photographyAlbum`               | `album`               | outline |
| `photographyAlbumFilled`         | `albumFilled`         | filled  |
| `photographyPhotoScan`           | `photoScan`           | outline |
| `photographyPhotoScanFilled`     | `photoScanFilled`     | filled  |
| `photographyPhotoSensor`         | `photoSensor`         | outline |
| `photographyPhotoSensorFilled`   | `photoSensorFilled`   | filled  |
| `photographyPhotoCompare`        | `photoCompare`        | outline |
| `photographyPhotoCompareFilled`  | `photoCompareFilled`  | filled  |
| `photographyPhotoEdit`           | `photoEdit`           | outline |
| `photographyPhotoEditFilled`     | `photoEditFilled`     | filled  |

</details>

<details>
<summary>Astronomy (58 exports)</summary>

| Root export                        | Subpath export            | Variant |
| ---------------------------------- | ------------------------- | ------- |
| `astronomyMoon`                    | `moon`                    | outline |
| `astronomyMoonFilled`              | `moonFilled`              | filled  |
| `astronomyMoonStars`               | `moonStars`               | outline |
| `astronomyMoonStarsFilled`         | `moonStarsFilled`         | filled  |
| `astronomyStars`                   | `stars`                   | outline |
| `astronomyStarsFilled`             | `starsFilled`             | filled  |
| `astronomyStar`                    | `star`                    | outline |
| `astronomyStarFilled`              | `starFilled`              | filled  |
| `astronomyPlanet`                  | `planet`                  | outline |
| `astronomyPlanetFilled`            | `planetFilled`            | filled  |
| `astronomyRocket`                  | `rocket`                  | outline |
| `astronomyRocketFilled`            | `rocketFilled`            | filled  |
| `astronomySatellite`               | `satellite`               | outline |
| `astronomySatelliteFilled`         | `satelliteFilled`         | filled  |
| `astronomyTelescope`               | `telescope`               | outline |
| `astronomyTelescopeFilled`         | `telescopeFilled`         | filled  |
| `astronomyUfo`                     | `ufo`                     | outline |
| `astronomyUfoFilled`               | `ufoFilled`               | filled  |
| `astronomyComet`                   | `comet`                   | outline |
| `astronomyCometFilled`             | `cometFilled`             | filled  |
| `astronomyMeteor`                  | `meteor`                  | outline |
| `astronomyMeteorFilled`            | `meteorFilled`            | filled  |
| `astronomySun`                     | `sun`                     | outline |
| `astronomySunFilled`               | `sunFilled`               | filled  |
| `astronomySunHigh`                 | `sunHigh`                 | outline |
| `astronomySunHighFilled`           | `sunHighFilled`           | filled  |
| `astronomySunLow`                  | `sunLow`                  | outline |
| `astronomySunLowFilled`            | `sunLowFilled`            | filled  |
| `astronomySunMoon`                 | `sunMoon`                 | outline |
| `astronomySunMoonFilled`           | `sunMoonFilled`           | filled  |
| `astronomySunrise`                 | `sunrise`                 | outline |
| `astronomySunriseFilled`           | `sunriseFilled`           | filled  |
| `astronomySunset`                  | `sunset`                  | outline |
| `astronomySunsetFilled`            | `sunsetFilled`            | filled  |
| `astronomyZodiacAries`             | `zodiacAries`             | outline |
| `astronomyZodiacAriesFilled`       | `zodiacAriesFilled`       | filled  |
| `astronomyZodiacTaurus`            | `zodiacTaurus`            | outline |
| `astronomyZodiacTaurusFilled`      | `zodiacTaurusFilled`      | filled  |
| `astronomyZodiacGemini`            | `zodiacGemini`            | outline |
| `astronomyZodiacGeminiFilled`      | `zodiacGeminiFilled`      | filled  |
| `astronomyZodiacCancer`            | `zodiacCancer`            | outline |
| `astronomyZodiacCancerFilled`      | `zodiacCancerFilled`      | filled  |
| `astronomyZodiacLeo`               | `zodiacLeo`               | outline |
| `astronomyZodiacLeoFilled`         | `zodiacLeoFilled`         | filled  |
| `astronomyZodiacVirgo`             | `zodiacVirgo`             | outline |
| `astronomyZodiacVirgoFilled`       | `zodiacVirgoFilled`       | filled  |
| `astronomyZodiacLibra`             | `zodiacLibra`             | outline |
| `astronomyZodiacLibraFilled`       | `zodiacLibraFilled`       | filled  |
| `astronomyZodiacScorpio`           | `zodiacScorpio`           | outline |
| `astronomyZodiacScorpioFilled`     | `zodiacScorpioFilled`     | filled  |
| `astronomyZodiacSagittarius`       | `zodiacSagittarius`       | outline |
| `astronomyZodiacSagittariusFilled` | `zodiacSagittariusFilled` | filled  |
| `astronomyZodiacCapricorn`         | `zodiacCapricorn`         | outline |
| `astronomyZodiacCapricornFilled`   | `zodiacCapricornFilled`   | filled  |
| `astronomyZodiacAquarius`          | `zodiacAquarius`          | outline |
| `astronomyZodiacAquariusFilled`    | `zodiacAquariusFilled`    | filled  |
| `astronomyZodiacPisces`            | `zodiacPisces`            | outline |
| `astronomyZodiacPiscesFilled`      | `zodiacPiscesFilled`      | filled  |

</details>

<details>
<summary>Holidays (36 exports)</summary>

| Root export                  | Subpath export        | Variant |
| ---------------------------- | --------------------- | ------- |
| `holidayGift`                | `gift`                | outline |
| `holidayGiftFilled`          | `giftFilled`          | filled  |
| `holidayGiftCard`            | `giftCard`            | outline |
| `holidayGiftCardFilled`      | `giftCardFilled`      | filled  |
| `holidayGiftOpen`            | `giftOpen`            | outline |
| `holidayGiftOpenFilled`      | `giftOpenFilled`      | filled  |
| `holidayCake`                | `cake`                | outline |
| `holidayCakeFilled`          | `cakeFilled`          | filled  |
| `holidayCakeRoll`            | `cakeRoll`            | outline |
| `holidayCakeRollFilled`      | `cakeRollFilled`      | filled  |
| `holidayBalloon`             | `balloon`             | outline |
| `holidayBalloonFilled`       | `balloonFilled`       | filled  |
| `holidayConfetti`            | `confetti`            | outline |
| `holidayConfettiFilled`      | `confettiFilled`      | filled  |
| `holidayChristmasTree`       | `christmasTree`       | outline |
| `holidayChristmasTreeFilled` | `christmasTreeFilled` | filled  |
| `holidayChristmasBall`       | `christmasBall`       | outline |
| `holidayChristmasBallFilled` | `christmasBallFilled` | filled  |
| `holidayCandle`              | `candle`              | outline |
| `holidayCandleFilled`        | `candleFilled`        | filled  |
| `holidayCalendarEvent`       | `calendarEvent`       | outline |
| `holidayCalendarEventFilled` | `calendarEventFilled` | filled  |
| `holidayPumpkinScary`        | `pumpkinScary`        | outline |
| `holidayPumpkinScaryFilled`  | `pumpkinScaryFilled`  | filled  |
| `holidayCoffin`              | `coffin`              | outline |
| `holidayCoffinFilled`        | `coffinFilled`        | filled  |
| `holidayCandy`               | `candy`               | outline |
| `holidayCandyFilled`         | `candyFilled`         | filled  |
| `holidayEggCracked`          | `eggCracked`          | outline |
| `holidayEggCrackedFilled`    | `eggCrackedFilled`    | filled  |
| `holidayEggs`                | `eggs`                | outline |
| `holidayEggsFilled`          | `eggsFilled`          | filled  |
| `holidaySnowflake`           | `snowflake`           | outline |
| `holidaySnowflakeFilled`     | `snowflakeFilled`     | filled  |
| `holidayGhost`               | `ghost`               | outline |
| `holidayGhostFilled`         | `ghostFilled`         | filled  |

</details>

<details>
<summary>Electrical (50 exports)</summary>

| Root export                        | Subpath export           | Variant |
| ---------------------------------- | ------------------------ | ------- |
| `electricalBolt`                   | `bolt`                   | outline |
| `electricalBoltFilled`             | `boltFilled`             | filled  |
| `electricalPlug`                   | `plug`                   | outline |
| `electricalPlugFilled`             | `plugFilled`             | filled  |
| `electricalPlugConnected`          | `plugConnected`          | outline |
| `electricalPlugConnectedFilled`    | `plugConnectedFilled`    | filled  |
| `electricalPlugX`                  | `plugX`                  | outline |
| `electricalPlugXFilled`            | `plugXFilled`            | filled  |
| `electricalBattery`                | `battery`                | outline |
| `electricalBatteryFilled`          | `batteryFilled`          | filled  |
| `electricalBattery1`               | `battery1`               | outline |
| `electricalBattery1Filled`         | `battery1Filled`         | filled  |
| `electricalBattery2`               | `battery2`               | outline |
| `electricalBattery2Filled`         | `battery2Filled`         | filled  |
| `electricalBattery3`               | `battery3`               | outline |
| `electricalBattery3Filled`         | `battery3Filled`         | filled  |
| `electricalBattery4`               | `battery4`               | outline |
| `electricalBattery4Filled`         | `battery4Filled`         | filled  |
| `electricalBatteryCharging`        | `batteryCharging`        | outline |
| `electricalBatteryChargingFilled`  | `batteryChargingFilled`  | filled  |
| `electricalPower`                  | `power`                  | outline |
| `electricalPowerFilled`            | `powerFilled`            | filled  |
| `electricalBulb`                   | `bulb`                   | outline |
| `electricalBulbFilled`             | `bulbFilled`             | filled  |
| `electricalLamp`                   | `lamp`                   | outline |
| `electricalLampFilled`             | `lampFilled`             | filled  |
| `electricalLamp2`                  | `lamp2`                  | outline |
| `electricalLamp2Filled`            | `lamp2Filled`            | filled  |
| `electricalSolarPanel`             | `solarPanel`             | outline |
| `electricalSolarPanelFilled`       | `solarPanelFilled`       | filled  |
| `electricalWindmill`               | `windmill`               | outline |
| `electricalWindmillFilled`         | `windmillFilled`         | filled  |
| `electricalCircuitBulb`            | `circuitBulb`            | outline |
| `electricalCircuitBulbFilled`      | `circuitBulbFilled`      | filled  |
| `electricalCircuitBattery`         | `circuitBattery`         | outline |
| `electricalCircuitBatteryFilled`   | `circuitBatteryFilled`   | filled  |
| `electricalCircuitCapacitor`       | `circuitCapacitor`       | outline |
| `electricalCircuitCapacitorFilled` | `circuitCapacitorFilled` | filled  |
| `electricalCircuitDiode`           | `circuitDiode`           | outline |
| `electricalCircuitDiodeFilled`     | `circuitDiodeFilled`     | filled  |
| `electricalCircuitResistor`        | `circuitResistor`        | outline |
| `electricalCircuitResistorFilled`  | `circuitResistorFilled`  | filled  |
| `electricalCircuitGround`          | `circuitGround`          | outline |
| `electricalCircuitGroundFilled`    | `circuitGroundFilled`    | filled  |
| `electricalCircuitInductor`        | `circuitInductor`        | outline |
| `electricalCircuitInductorFilled`  | `circuitInductorFilled`  | filled  |
| `electricalCircuitAmmeter`         | `circuitAmmeter`         | outline |
| `electricalCircuitAmmeterFilled`   | `circuitAmmeterFilled`   | filled  |
| `electricalCircuitVoltmeter`       | `circuitVoltmeter`       | outline |
| `electricalCircuitVoltmeterFilled` | `circuitVoltmeterFilled` | filled  |

</details>

<details>
<summary>Tools (40 exports)</summary>

| Root export                   | Subpath export           | Variant |
| ----------------------------- | ------------------------ | ------- |
| `toolsTool`                   | `tool`                   | outline |
| `toolsToolFilled`             | `toolFilled`             | filled  |
| `toolsTools`                  | `tools`                  | outline |
| `toolsToolsFilled`            | `toolsFilled`            | filled  |
| `toolsHammer`                 | `hammer`                 | outline |
| `toolsHammerFilled`           | `hammerFilled`           | filled  |
| `toolsHammerDrill`            | `hammerDrill`            | outline |
| `toolsHammerDrillFilled`      | `hammerDrillFilled`      | filled  |
| `toolsAxe`                    | `axe`                    | outline |
| `toolsAxeFilled`              | `axeFilled`              | filled  |
| `toolsShovel`                 | `shovel`                 | outline |
| `toolsShovelFilled`           | `shovelFilled`           | filled  |
| `toolsShovelPitchforks`       | `shovelPitchforks`       | outline |
| `toolsShovelPitchforksFilled` | `shovelPitchforksFilled` | filled  |
| `toolsTrowel`                 | `trowel`                 | outline |
| `toolsTrowelFilled`           | `trowelFilled`           | filled  |
| `toolsLadder`                 | `ladder`                 | outline |
| `toolsLadderFilled`           | `ladderFilled`           | filled  |
| `toolsMagnet`                 | `magnet`                 | outline |
| `toolsMagnetFilled`           | `magnetFilled`           | filled  |
| `toolsRuler`                  | `ruler`                  | outline |
| `toolsRulerFilled`            | `rulerFilled`            | filled  |
| `toolsRuler2`                 | `ruler2`                 | outline |
| `toolsRuler2Filled`           | `ruler2Filled`           | filled  |
| `toolsRuler3`                 | `ruler3`                 | outline |
| `toolsRuler3Filled`           | `ruler3Filled`           | filled  |
| `toolsScissors`               | `scissors`               | outline |
| `toolsScissorsFilled`         | `scissorsFilled`         | filled  |
| `toolsPaint`                  | `paint`                  | outline |
| `toolsPaintFilled`            | `paintFilled`            | filled  |
| `toolsBrush`                  | `brush`                  | outline |
| `toolsBrushFilled`            | `brushFilled`            | filled  |
| `toolsBolt`                   | `bolt`                   | outline |
| `toolsBoltFilled`             | `boltFilled`             | filled  |
| `toolsNut`                    | `nut`                    | outline |
| `toolsNutFilled`              | `nutFilled`              | filled  |
| `toolsGrillFork`              | `grillFork`              | outline |
| `toolsGrillForkFilled`        | `grillForkFilled`        | filled  |
| `toolsGrillSpatula`           | `grillSpatula`           | outline |
| `toolsGrillSpatulaFilled`     | `grillSpatulaFilled`     | filled  |

</details>

<details>
<summary>Gaming (54 exports)</summary>

| Root export                  | Subpath export         | Variant |
| ---------------------------- | ---------------------- | ------- |
| `gamingGamepad`              | `gamepad`              | outline |
| `gamingGamepadFilled`        | `gamepadFilled`        | filled  |
| `gamingGamepad2`             | `gamepad2`             | outline |
| `gamingGamepad2Filled`       | `gamepad2Filled`       | filled  |
| `gamingGamepad3`             | `gamepad3`             | outline |
| `gamingGamepad3Filled`       | `gamepad3Filled`       | filled  |
| `gamingDice`                 | `dice`                 | outline |
| `gamingDiceFilled`           | `diceFilled`           | filled  |
| `gamingDice1`                | `dice1`                | outline |
| `gamingDice1Filled`          | `dice1Filled`          | filled  |
| `gamingDice2`                | `dice2`                | outline |
| `gamingDice2Filled`          | `dice2Filled`          | filled  |
| `gamingDice3`                | `dice3`                | outline |
| `gamingDice3Filled`          | `dice3Filled`          | filled  |
| `gamingDice6`                | `dice6`                | outline |
| `gamingDice6Filled`          | `dice6Filled`          | filled  |
| `gamingTrophy`               | `trophy`               | outline |
| `gamingTrophyFilled`         | `trophyFilled`         | filled  |
| `gamingTarget`               | `target`               | outline |
| `gamingTargetFilled`         | `targetFilled`         | filled  |
| `gamingGhost`                | `ghost`                | outline |
| `gamingGhostFilled`          | `ghostFilled`          | filled  |
| `gamingGhost2`               | `ghost2`               | outline |
| `gamingGhost2Filled`         | `ghost2Filled`         | filled  |
| `gamingAlien`                | `alien`                | outline |
| `gamingAlienFilled`          | `alienFilled`          | filled  |
| `gamingChess`                | `chess`                | outline |
| `gamingChessFilled`          | `chessFilled`          | filled  |
| `gamingChessBishop`          | `chessBishop`          | outline |
| `gamingChessBishopFilled`    | `chessBishopFilled`    | filled  |
| `gamingChessKing`            | `chessKing`            | outline |
| `gamingChessKingFilled`      | `chessKingFilled`      | filled  |
| `gamingChessKnight`          | `chessKnight`          | outline |
| `gamingChessKnightFilled`    | `chessKnightFilled`    | filled  |
| `gamingChessQueen`           | `chessQueen`           | outline |
| `gamingChessQueenFilled`     | `chessQueenFilled`     | filled  |
| `gamingChessRook`            | `chessRook`            | outline |
| `gamingChessRookFilled`      | `chessRookFilled`      | filled  |
| `gamingCrown`                | `crown`                | outline |
| `gamingCrownFilled`          | `crownFilled`          | filled  |
| `gamingAward`                | `award`                | outline |
| `gamingAwardFilled`          | `awardFilled`          | filled  |
| `gamingMedal`                | `medal`                | outline |
| `gamingMedalFilled`          | `medalFilled`          | filled  |
| `gamingPuzzle`               | `puzzle`               | outline |
| `gamingPuzzleFilled`         | `puzzleFilled`         | filled  |
| `gamingSword`                | `sword`                | outline |
| `gamingSwordFilled`          | `swordFilled`          | filled  |
| `gamingBallBasketball`       | `ballBasketball`       | outline |
| `gamingBallBasketballFilled` | `ballBasketballFilled` | filled  |
| `gamingBallTennis`           | `ballTennis`           | outline |
| `gamingBallTennisFilled`     | `ballTennisFilled`     | filled  |
| `gamingBowling`              | `bowling`              | outline |
| `gamingBowlingFilled`        | `bowlingFilled`        | filled  |

</details>

<details>
<summary>Brands (122 exports)</summary>

| Root export                | Subpath export        | Variant |
| -------------------------- | --------------------- | ------- |
| `brandGithub`              | `github`              | outline |
| `brandGithubFilled`        | `githubFilled`        | filled  |
| `brandGithubCopilot`       | `githubCopilot`       | outline |
| `brandGithubCopilotFilled` | `githubCopilotFilled` | filled  |
| `brandGitlab`              | `gitlab`              | outline |
| `brandGitlabFilled`        | `gitlabFilled`        | filled  |
| `brandGit`                 | `git`                 | outline |
| `brandGitFilled`           | `gitFilled`           | filled  |
| `brandGoogle`              | `google`              | outline |
| `brandGoogleFilled`        | `googleFilled`        | filled  |
| `brandApple`               | `apple`               | outline |
| `brandAppleFilled`         | `appleFilled`         | filled  |
| `brandAndroid`             | `android`             | outline |
| `brandAndroidFilled`       | `androidFilled`       | filled  |
| `brandWindows`             | `windows`             | outline |
| `brandWindowsFilled`       | `windowsFilled`       | filled  |
| `brandLinux`               | `linux`               | outline |
| `brandLinuxFilled`         | `linuxFilled`         | filled  |
| `brandChrome`              | `chrome`              | outline |
| `brandChromeFilled`        | `chromeFilled`        | filled  |
| `brandFirefox`             | `firefox`             | outline |
| `brandFirefoxFilled`       | `firefoxFilled`       | filled  |
| `brandSafari`              | `safari`              | outline |
| `brandSafariFilled`        | `safariFilled`        | filled  |
| `brandNodejs`              | `nodejs`              | outline |
| `brandNodejsFilled`        | `nodejsFilled`        | filled  |
| `brandNpm`                 | `npm`                 | outline |
| `brandNpmFilled`           | `npmFilled`           | filled  |
| `brandPnpm`                | `pnpm`                | outline |
| `brandPnpmFilled`          | `pnpmFilled`          | filled  |
| `brandYarn`                | `yarn`                | outline |
| `brandYarnFilled`          | `yarnFilled`          | filled  |
| `brandDeno`                | `deno`                | outline |
| `brandDenoFilled`          | `denoFilled`          | filled  |
| `brandTypescript`          | `typescript`          | outline |
| `brandTypescriptFilled`    | `typescriptFilled`    | filled  |
| `brandJavascript`          | `javascript`          | outline |
| `brandJavascriptFilled`    | `javascriptFilled`    | filled  |
| `brandReact`               | `react`               | outline |
| `brandReactFilled`         | `reactFilled`         | filled  |
| `brandVue`                 | `vue`                 | outline |
| `brandVueFilled`           | `vueFilled`           | filled  |
| `brandSvelte`              | `svelte`              | outline |
| `brandSvelteFilled`        | `svelteFilled`        | filled  |
| `brandAngular`             | `angular`             | outline |
| `brandAngularFilled`       | `angularFilled`       | filled  |
| `brandNextjs`              | `nextjs`              | outline |
| `brandNextjsFilled`        | `nextjsFilled`        | filled  |
| `brandNuxt`                | `nuxt`                | outline |
| `brandNuxtFilled`          | `nuxtFilled`          | filled  |
| `brandVite`                | `vite`                | outline |
| `brandViteFilled`          | `viteFilled`          | filled  |
| `brandTailwind`            | `tailwind`            | outline |
| `brandTailwindFilled`      | `tailwindFilled`      | filled  |
| `brandDocker`              | `docker`              | outline |
| `brandDockerFilled`        | `dockerFilled`        | filled  |
| `brandAws`                 | `aws`                 | outline |
| `brandAwsFilled`           | `awsFilled`           | filled  |
| `brandAzure`               | `azure`               | outline |
| `brandAzureFilled`         | `azureFilled`         | filled  |
| `brandCloudflare`          | `cloudflare`          | outline |
| `brandCloudflareFilled`    | `cloudflareFilled`    | filled  |
| `brandVercel`              | `vercel`              | outline |
| `brandVercelFilled`        | `vercelFilled`        | filled  |
| `brandFigma`               | `figma`               | outline |
| `brandFigmaFilled`         | `figmaFilled`         | filled  |
| `brandNotion`              | `notion`              | outline |
| `brandNotionFilled`        | `notionFilled`        | filled  |
| `brandSlack`               | `slack`               | outline |
| `brandSlackFilled`         | `slackFilled`         | filled  |
| `brandDiscord`             | `discord`             | outline |
| `brandDiscordFilled`       | `discordFilled`       | filled  |
| `brandZoom`                | `zoom`                | outline |
| `brandZoomFilled`          | `zoomFilled`          | filled  |
| `brandSpotify`             | `spotify`             | outline |
| `brandSpotifyFilled`       | `spotifyFilled`       | filled  |
| `brandNetflix`             | `netflix`             | outline |
| `brandNetflixFilled`       | `netflixFilled`       | filled  |
| `brandYoutube`             | `youtube`             | outline |
| `brandYoutubeFilled`       | `youtubeFilled`       | filled  |
| `brandInstagram`           | `instagram`           | outline |
| `brandInstagramFilled`     | `instagramFilled`     | filled  |
| `brandFacebook`            | `facebook`            | outline |
| `brandFacebookFilled`      | `facebookFilled`      | filled  |
| `brandLinkedin`            | `linkedin`            | outline |
| `brandLinkedinFilled`      | `linkedinFilled`      | filled  |
| `brandTiktok`              | `tiktok`              | outline |
| `brandTiktokFilled`        | `tiktokFilled`        | filled  |
| `brandX`                   | `x`                   | outline |
| `brandXFilled`             | `xFilled`             | filled  |
| `brandTelegram`            | `telegram`            | outline |
| `brandTelegramFilled`      | `telegramFilled`      | filled  |
| `brandWhatsapp`            | `whatsapp`            | outline |
| `brandWhatsappFilled`      | `whatsappFilled`      | filled  |
| `brandReddit`              | `reddit`              | outline |
| `brandRedditFilled`        | `redditFilled`        | filled  |
| `brandPinterest`           | `pinterest`           | outline |
| `brandPinterestFilled`     | `pinterestFilled`     | filled  |
| `brandMedium`              | `medium`              | outline |
| `brandMediumFilled`        | `mediumFilled`        | filled  |
| `brandDribbble`            | `dribbble`            | outline |
| `brandDribbbleFilled`      | `dribbbleFilled`      | filled  |
| `brandBehance`             | `behance`             | outline |
| `brandBehanceFilled`       | `behanceFilled`       | filled  |
| `brandStackoverflow`       | `stackoverflow`       | outline |
| `brandStackoverflowFilled` | `stackoverflowFilled` | filled  |
| `brandOpenai`              | `openai`              | outline |
| `brandOpenaiFilled`        | `openaiFilled`        | filled  |
| `brandAnthropic`           | `anthropic`           | outline |
| `brandAnthropicFilled`     | `anthropicFilled`     | filled  |
| `brandDeepseek`            | `deepseek`            | outline |
| `brandDeepseekFilled`      | `deepseekFilled`      | filled  |
| `brandHuggingFace`         | `huggingFace`         | outline |
| `brandHuggingFaceFilled`   | `huggingFaceFilled`   | filled  |
| `brandPython`              | `python`              | outline |
| `brandPythonFilled`        | `pythonFilled`        | filled  |
| `brandRust`                | `rust`                | outline |
| `brandRustFilled`          | `rustFilled`          | filled  |
| `brandGolang`              | `golang`              | outline |
| `brandGolangFilled`        | `golangFilled`        | filled  |
| `brandPhp`                 | `php`                 | outline |
| `brandPhpFilled`           | `phpFilled`           | filled  |

</details>

<details>
<summary>Notes (28 exports)</summary>

| Root export                  | Subpath export           | Variant |
| ---------------------------- | ------------------------ | ------- |
| `noteWhole`                  | `whole`                  | outline |
| `noteWholeFilled`            | `wholeFilled`            | filled  |
| `noteHalf`                   | `half`                   | outline |
| `noteHalfFilled`             | `halfFilled`             | filled  |
| `noteQuarter`                | `quarter`                | outline |
| `noteQuarterFilled`          | `quarterFilled`          | filled  |
| `noteEighth`                 | `eighth`                 | outline |
| `noteEighthFilled`           | `eighthFilled`           | filled  |
| `noteSixteenth`              | `sixteenth`              | outline |
| `noteSixteenthFilled`        | `sixteenthFilled`        | filled  |
| `noteThirtySecond`           | `thirtySecond`           | outline |
| `noteThirtySecondFilled`     | `thirtySecondFilled`     | filled  |
| `noteDottedHalf`             | `dottedHalf`             | outline |
| `noteDottedHalfFilled`       | `dottedHalfFilled`       | filled  |
| `noteDottedQuarter`          | `dottedQuarter`          | outline |
| `noteDottedQuarterFilled`    | `dottedQuarterFilled`    | filled  |
| `noteDottedEighth`           | `dottedEighth`           | outline |
| `noteDottedEighthFilled`     | `dottedEighthFilled`     | filled  |
| `noteBreve`                  | `breve`                  | outline |
| `noteBreveFilled`            | `breveFilled`            | filled  |
| `noteDottedWhole`            | `dottedWhole`            | outline |
| `noteDottedWholeFilled`      | `dottedWholeFilled`      | filled  |
| `noteSixtyFourth`            | `sixtyFourth`            | outline |
| `noteSixtyFourthFilled`      | `sixtyFourthFilled`      | filled  |
| `noteDottedSixteenth`        | `dottedSixteenth`        | outline |
| `noteDottedSixteenthFilled`  | `dottedSixteenthFilled`  | filled  |
| `noteDoubleDottedHalf`       | `doubleDottedHalf`       | outline |
| `noteDoubleDottedHalfFilled` | `doubleDottedHalfFilled` | filled  |

</details>

<details>
<summary>Rests (20 exports)</summary>

| Root export               | Subpath export        | Variant |
| ------------------------- | --------------------- | ------- |
| `restWhole`               | `whole`               | outline |
| `restWholeFilled`         | `wholeFilled`         | filled  |
| `restHalf`                | `half`                | outline |
| `restHalfFilled`          | `halfFilled`          | filled  |
| `restQuarter`             | `quarter`             | outline |
| `restQuarterFilled`       | `quarterFilled`       | filled  |
| `restEighth`              | `eighth`              | outline |
| `restEighthFilled`        | `eighthFilled`        | filled  |
| `restSixteenth`           | `sixteenth`           | outline |
| `restSixteenthFilled`     | `sixteenthFilled`     | filled  |
| `restThirtySecond`        | `thirtySecond`        | outline |
| `restThirtySecondFilled`  | `thirtySecondFilled`  | filled  |
| `restSixtyFourth`         | `sixtyFourth`         | outline |
| `restSixtyFourthFilled`   | `sixtyFourthFilled`   | filled  |
| `restBreve`               | `breve`               | outline |
| `restBreveFilled`         | `breveFilled`         | filled  |
| `restDottedQuarter`       | `dottedQuarter`       | outline |
| `restDottedQuarterFilled` | `dottedQuarterFilled` | filled  |
| `restDottedHalf`          | `dottedHalf`          | outline |
| `restDottedHalfFilled`    | `dottedHalfFilled`    | filled  |

</details>

<details>
<summary>Clefs (18 exports)</summary>

| Root export                  | Subpath export           | Variant |
| ---------------------------- | ------------------------ | ------- |
| `clefTreble`                 | `treble`                 | outline |
| `clefTrebleFilled`           | `trebleFilled`           | filled  |
| `clefBass`                   | `bass`                   | outline |
| `clefBassFilled`             | `bassFilled`             | filled  |
| `clefAlto`                   | `alto`                   | outline |
| `clefAltoFilled`             | `altoFilled`             | filled  |
| `clefTenor`                  | `tenor`                  | outline |
| `clefTenorFilled`            | `tenorFilled`            | filled  |
| `clefPercussion`             | `percussion`             | outline |
| `clefPercussionFilled`       | `percussionFilled`       | filled  |
| `clefTab`                    | `tab`                    | outline |
| `clefTabFilled`              | `tabFilled`              | filled  |
| `clefSubbass`                | `subbass`                | outline |
| `clefSubbassFilled`          | `subbassFilled`          | filled  |
| `clefTrebleOctaveUp`         | `trebleOctaveUp`         | outline |
| `clefTrebleOctaveUpFilled`   | `trebleOctaveUpFilled`   | filled  |
| `clefTrebleOctaveDown`       | `trebleOctaveDown`       | outline |
| `clefTrebleOctaveDownFilled` | `trebleOctaveDownFilled` | filled  |

</details>

<details>
<summary>Accidentals (20 exports)</summary>

| Root export                         | Subpath export            | Variant |
| ----------------------------------- | ------------------------- | ------- |
| `accidentalSharp`                   | `sharp`                   | outline |
| `accidentalSharpFilled`             | `sharpFilled`             | filled  |
| `accidentalFlat`                    | `flat`                    | outline |
| `accidentalFlatFilled`              | `flatFilled`              | filled  |
| `accidentalNatural`                 | `natural`                 | outline |
| `accidentalNaturalFilled`           | `naturalFilled`           | filled  |
| `accidentalDoubleSharp`             | `doubleSharp`             | outline |
| `accidentalDoubleSharpFilled`       | `doubleSharpFilled`       | filled  |
| `accidentalDoubleFlat`              | `doubleFlat`              | outline |
| `accidentalDoubleFlatFilled`        | `doubleFlatFilled`        | filled  |
| `accidentalQuarterSharp`            | `quarterSharp`            | outline |
| `accidentalQuarterSharpFilled`      | `quarterSharpFilled`      | filled  |
| `accidentalQuarterFlat`             | `quarterFlat`             | outline |
| `accidentalQuarterFlatFilled`       | `quarterFlatFilled`       | filled  |
| `accidentalThreeQuarterSharp`       | `threeQuarterSharp`       | outline |
| `accidentalThreeQuarterSharpFilled` | `threeQuarterSharpFilled` | filled  |
| `accidentalThreeQuarterFlat`        | `threeQuarterFlat`        | outline |
| `accidentalThreeQuarterFlatFilled`  | `threeQuarterFlatFilled`  | filled  |
| `accidentalNaturalSharp`            | `naturalSharp`            | outline |
| `accidentalNaturalSharpFilled`      | `naturalSharpFilled`      | filled  |

</details>

<details>
<summary>Time Signatures (24 exports)</summary>

| Root export             | Subpath export      | Variant |
| ----------------------- | ------------------- | ------- |
| `timeCommon`            | `common`            | outline |
| `timeCommonFilled`      | `commonFilled`      | filled  |
| `timeCut`               | `cut`               | outline |
| `timeCutFilled`         | `cutFilled`         | filled  |
| `timeFourFour`          | `fourFour`          | outline |
| `timeFourFourFilled`    | `fourFourFilled`    | filled  |
| `timeThreeFour`         | `threeFour`         | outline |
| `timeThreeFourFilled`   | `threeFourFilled`   | filled  |
| `timeSixEight`          | `sixEight`          | outline |
| `timeSixEightFilled`    | `sixEightFilled`    | filled  |
| `timeTwoFour`           | `twoFour`           | outline |
| `timeTwoFourFilled`     | `twoFourFilled`     | filled  |
| `timeTwoTwo`            | `twoTwo`            | outline |
| `timeTwoTwoFilled`      | `twoTwoFilled`      | filled  |
| `timeFiveFour`          | `fiveFour`          | outline |
| `timeFiveFourFilled`    | `fiveFourFilled`    | filled  |
| `timeThreeEight`        | `threeEight`        | outline |
| `timeThreeEightFilled`  | `threeEightFilled`  | filled  |
| `timeSevenEight`        | `sevenEight`        | outline |
| `timeSevenEightFilled`  | `sevenEightFilled`  | filled  |
| `timeNineEight`         | `nineEight`         | outline |
| `timeNineEightFilled`   | `nineEightFilled`   | filled  |
| `timeTwelveEight`       | `twelveEight`       | outline |
| `timeTwelveEightFilled` | `twelveEightFilled` | filled  |

</details>

<details>
<summary>Dynamics (26 exports)</summary>

| Root export                   | Subpath export         | Variant |
| ----------------------------- | ---------------------- | ------- |
| `dynamicPiano`                | `piano`                | outline |
| `dynamicPianoFilled`          | `pianoFilled`          | filled  |
| `dynamicForte`                | `forte`                | outline |
| `dynamicForteFilled`          | `forteFilled`          | filled  |
| `dynamicMezzoForte`           | `mezzoForte`           | outline |
| `dynamicMezzoForteFilled`     | `mezzoForteFilled`     | filled  |
| `dynamicMezzoPiano`           | `mezzoPiano`           | outline |
| `dynamicMezzoPianoFilled`     | `mezzoPianoFilled`     | filled  |
| `dynamicFortissimo`           | `fortissimo`           | outline |
| `dynamicFortissimoFilled`     | `fortissimoFilled`     | filled  |
| `dynamicPianissimo`           | `pianissimo`           | outline |
| `dynamicPianissimoFilled`     | `pianissimoFilled`     | filled  |
| `dynamicCrescendo`            | `crescendo`            | outline |
| `dynamicCrescendoFilled`      | `crescendoFilled`      | filled  |
| `dynamicDecrescendo`          | `decrescendo`          | outline |
| `dynamicDecrescendoFilled`    | `decrescendoFilled`    | filled  |
| `dynamicSforzando`            | `sforzando`            | outline |
| `dynamicSforzandoFilled`      | `sforzandoFilled`      | filled  |
| `dynamicFortePiano`           | `fortePiano`           | outline |
| `dynamicFortePianoFilled`     | `fortePianoFilled`     | filled  |
| `dynamicSforzandoPiano`       | `sforzandoPiano`       | outline |
| `dynamicSforzandoPianoFilled` | `sforzandoPianoFilled` | filled  |
| `dynamicForzando`             | `forzando`             | outline |
| `dynamicForzandoFilled`       | `forzandoFilled`       | filled  |
| `dynamicPianoForte`           | `pianoForte`           | outline |
| `dynamicPianoForteFilled`     | `pianoForteFilled`     | filled  |

</details>

<details>
<summary>Articulations (30 exports)</summary>

| Root export                        | Subpath export         | Variant |
| ---------------------------------- | ---------------------- | ------- |
| `articulationStaccato`             | `staccato`             | outline |
| `articulationStaccatoFilled`       | `staccatoFilled`       | filled  |
| `articulationAccent`               | `accent`               | outline |
| `articulationAccentFilled`         | `accentFilled`         | filled  |
| `articulationTenuto`               | `tenuto`               | outline |
| `articulationTenutoFilled`         | `tenutoFilled`         | filled  |
| `articulationFermata`              | `fermata`              | outline |
| `articulationFermataFilled`        | `fermataFilled`        | filled  |
| `articulationMarcato`              | `marcato`              | outline |
| `articulationMarcatoFilled`        | `marcatoFilled`        | filled  |
| `articulationStaccatissimo`        | `staccatissimo`        | outline |
| `articulationStaccatissimoFilled`  | `staccatissimoFilled`  | filled  |
| `articulationDoit`                 | `doit`                 | outline |
| `articulationDoitFilled`           | `doitFilled`           | filled  |
| `articulationFall`                 | `fall`                 | outline |
| `articulationFallFilled`           | `fallFilled`           | filled  |
| `articulationPlop`                 | `plop`                 | outline |
| `articulationPlopFilled`           | `plopFilled`           | filled  |
| `articulationScoop`                | `scoop`                | outline |
| `articulationScoopFilled`          | `scoopFilled`          | filled  |
| `articulationRip`                  | `rip`                  | outline |
| `articulationRipFilled`            | `ripFilled`            | filled  |
| `articulationBend`                 | `bend`                 | outline |
| `articulationBendFilled`           | `bendFilled`           | filled  |
| `articulationShake`                | `shake`                | outline |
| `articulationShakeFilled`          | `shakeFilled`          | filled  |
| `articulationMarcatoTenuto`        | `marcatoTenuto`        | outline |
| `articulationMarcatoTenutoFilled`  | `marcatoTenutoFilled`  | filled  |
| `articulationAccentStaccato`       | `accentStaccato`       | outline |
| `articulationAccentStaccatoFilled` | `accentStaccatoFilled` | filled  |

</details>

<details>
<summary>Ornaments (10 exports)</summary>

| Root export               | Subpath export    | Variant |
| ------------------------- | ----------------- | ------- |
| `ornamentTrill`           | `trill`           | outline |
| `ornamentTrillFilled`     | `trillFilled`     | filled  |
| `ornamentMordent`         | `mordent`         | outline |
| `ornamentMordentFilled`   | `mordentFilled`   | filled  |
| `ornamentTurn`            | `turn`            | outline |
| `ornamentTurnFilled`      | `turnFilled`      | filled  |
| `ornamentTremolo`         | `tremolo`         | outline |
| `ornamentTremoloFilled`   | `tremoloFilled`   | filled  |
| `ornamentGraceNote`       | `graceNote`       | outline |
| `ornamentGraceNoteFilled` | `graceNoteFilled` | filled  |

</details>

<details>
<summary>Repeats (20 exports)</summary>

| Root export                  | Subpath export         | Variant |
| ---------------------------- | ---------------------- | ------- |
| `repeatBar`                  | `bar`                  | outline |
| `repeatBarFilled`            | `barFilled`            | filled  |
| `repeatSign`                 | `sign`                 | outline |
| `repeatSignFilled`           | `signFilled`           | filled  |
| `repeatSegno`                | `segno`                | outline |
| `repeatSegnoFilled`          | `segnoFilled`          | filled  |
| `repeatCoda`                 | `coda`                 | outline |
| `repeatCodaFilled`           | `codaFilled`           | filled  |
| `repeatDalSegno`             | `dalSegno`             | outline |
| `repeatDalSegnoFilled`       | `dalSegnoFilled`       | filled  |
| `repeatDaCapo`               | `daCapo`               | outline |
| `repeatDaCapoFilled`         | `daCapoFilled`         | filled  |
| `repeatFine`                 | `fine`                 | outline |
| `repeatFineFilled`           | `fineFilled`           | filled  |
| `repeatDaCapoAlFine`         | `daCapoAlFine`         | outline |
| `repeatDaCapoAlFineFilled`   | `daCapoAlFineFilled`   | filled  |
| `repeatDalSegnoAlFine`       | `dalSegnoAlFine`       | outline |
| `repeatDalSegnoAlFineFilled` | `dalSegnoAlFineFilled` | filled  |
| `repeatSimile`               | `simile`               | outline |
| `repeatSimileFilled`         | `simileFilled`         | filled  |

</details>

<details>
<summary>Barlines (10 exports)</summary>

| Root export                | Subpath export      | Variant |
| -------------------------- | ------------------- | ------- |
| `barlineSingle`            | `single`            | outline |
| `barlineSingleFilled`      | `singleFilled`      | filled  |
| `barlineDouble`            | `double`            | outline |
| `barlineDoubleFilled`      | `doubleFilled`      | filled  |
| `barlineFinal`             | `final`             | outline |
| `barlineFinalFilled`       | `finalFilled`       | filled  |
| `barlineRepeatStart`       | `repeatStart`       | outline |
| `barlineRepeatStartFilled` | `repeatStartFilled` | filled  |
| `barlineRepeatEnd`         | `repeatEnd`         | outline |
| `barlineRepeatEndFilled`   | `repeatEndFilled`   | filled  |

</details>

<details>
<summary>Beams (6 exports)</summary>

| Root export        | Subpath export | Variant |
| ------------------ | -------------- | ------- |
| `beamSingle`       | `single`       | outline |
| `beamSingleFilled` | `singleFilled` | filled  |
| `beamDouble`       | `double`       | outline |
| `beamDoubleFilled` | `doubleFilled` | filled  |
| `beamTriple`       | `triple`       | outline |
| `beamTripleFilled` | `tripleFilled` | filled  |

</details>

<details>
<summary>Ties (4 exports)</summary>

| Root export      | Subpath export | Variant |
| ---------------- | -------------- | ------- |
| `tieAbove`       | `above`        | outline |
| `tieAboveFilled` | `aboveFilled`  | filled  |
| `tieBelow`       | `below`        | outline |
| `tieBelowFilled` | `belowFilled`  | filled  |

</details>

<details>
<summary>Slurs (4 exports)</summary>

| Root export       | Subpath export | Variant |
| ----------------- | -------------- | ------- |
| `slurAbove`       | `above`        | outline |
| `slurAboveFilled` | `aboveFilled`  | filled  |
| `slurBelow`       | `below`        | outline |
| `slurBelowFilled` | `belowFilled`  | filled  |

</details>

<details>
<summary>Pedals (4 exports)</summary>

| Root export       | Subpath export | Variant |
| ----------------- | -------------- | ------- |
| `pedalDown`       | `down`         | outline |
| `pedalDownFilled` | `downFilled`   | filled  |
| `pedalUp`         | `up`           | outline |
| `pedalUpFilled`   | `upFilled`     | filled  |

</details>

<details>
<summary>Bows (4 exports)</summary>

| Root export     | Subpath export | Variant |
| --------------- | -------------- | ------- |
| `bowDown`       | `down`         | outline |
| `bowDownFilled` | `downFilled`   | filled  |
| `bowUp`         | `up`           | outline |
| `bowUpFilled`   | `upFilled`     | filled  |

</details>

<details>
<summary>Misc (12 exports)</summary>

| Root export            | Subpath export     | Variant |
| ---------------------- | ------------------ | ------- |
| `miscMetronome`        | `metronome`        | outline |
| `miscMetronomeFilled`  | `metronomeFilled`  | filled  |
| `miscTuningFork`       | `tuningFork`       | outline |
| `miscTuningForkFilled` | `tuningForkFilled` | filled  |
| `miscStaff`            | `staff`            | outline |
| `miscStaffFilled`      | `staffFilled`      | filled  |
| `miscLedgerLine`       | `ledgerLine`       | outline |
| `miscLedgerLineFilled` | `ledgerLineFilled` | filled  |
| `miscBrace`            | `brace`            | outline |
| `miscBraceFilled`      | `braceFilled`      | filled  |
| `miscBracket`          | `bracket`          | outline |
| `miscBracketFilled`    | `bracketFilled`    | filled  |

</details>

<details>
<summary>Notation Extended (24 exports)</summary>

| Root export                     | Subpath export          | Variant |
| ------------------------------- | ----------------------- | ------- |
| `notationBreathMark`            | `breathMark`            | outline |
| `notationBreathMarkFilled`      | `breathMarkFilled`      | filled  |
| `notationCaesura`               | `caesura`               | outline |
| `notationCaesuraFilled`         | `caesuraFilled`         | filled  |
| `notationGlissando`             | `glissando`             | outline |
| `notationGlissandoFilled`       | `glissandoFilled`       | filled  |
| `notationArpeggio`              | `arpeggio`              | outline |
| `notationArpeggioFilled`        | `arpeggioFilled`        | filled  |
| `notationPortamento`            | `portamento`            | outline |
| `notationPortamentoFilled`      | `portamentoFilled`      | filled  |
| `notationVibrato`               | `vibrato`               | outline |
| `notationVibratoFilled`         | `vibratoFilled`         | filled  |
| `notationHarmonics`             | `harmonics`             | outline |
| `notationHarmonicsFilled`       | `harmonicsFilled`       | filled  |
| `notationSnapPizzicato`         | `snapPizzicato`         | outline |
| `notationSnapPizzicatoFilled`   | `snapPizzicatoFilled`   | filled  |
| `notationBartokPizzicato`       | `bartokPizzicato`       | outline |
| `notationBartokPizzicatoFilled` | `bartokPizzicatoFilled` | filled  |
| `notationColLegno`              | `colLegno`              | outline |
| `notationColLegnoFilled`        | `colLegnoFilled`        | filled  |
| `notationSulPonticello`         | `sulPonticello`         | outline |
| `notationSulPonticelloFilled`   | `sulPonticelloFilled`   | filled  |
| `notationTrillExtended`         | `trillExtended`         | outline |
| `notationTrillExtendedFilled`   | `trillExtendedFilled`   | filled  |

</details>

<details>
<summary>Percussion (26 exports)</summary>

| Root export                   | Subpath export      | Variant |
| ----------------------------- | ------------------- | ------- |
| `percussionKick`              | `kick`              | outline |
| `percussionKickFilled`        | `kickFilled`        | filled  |
| `percussionSnare`             | `snare`             | outline |
| `percussionSnareFilled`       | `snareFilled`       | filled  |
| `percussionHiHatClosed`       | `hiHatClosed`       | outline |
| `percussionHiHatClosedFilled` | `hiHatClosedFilled` | filled  |
| `percussionHiHatOpen`         | `hiHatOpen`         | outline |
| `percussionHiHatOpenFilled`   | `hiHatOpenFilled`   | filled  |
| `percussionRide`              | `ride`              | outline |
| `percussionRideFilled`        | `rideFilled`        | filled  |
| `percussionCrash`             | `crash`             | outline |
| `percussionCrashFilled`       | `crashFilled`       | filled  |
| `percussionTomHigh`           | `tomHigh`           | outline |
| `percussionTomHighFilled`     | `tomHighFilled`     | filled  |
| `percussionTomMid`            | `tomMid`            | outline |
| `percussionTomMidFilled`      | `tomMidFilled`      | filled  |
| `percussionTomFloor`          | `tomFloor`          | outline |
| `percussionTomFloorFilled`    | `tomFloorFilled`    | filled  |
| `percussionCowbell`           | `cowbell`           | outline |
| `percussionCowbellFilled`     | `cowbellFilled`     | filled  |
| `percussionWoodblock`         | `woodblock`         | outline |
| `percussionWoodblockFilled`   | `woodblockFilled`   | filled  |
| `percussionClaves`            | `claves`            | outline |
| `percussionClavesFilled`      | `clavesFilled`      | filled  |
| `percussionGong`              | `gong`              | outline |
| `percussionGongFilled`        | `gongFilled`        | filled  |

</details>

<details>
<summary>Instruments (64 exports)</summary>

| Root export                   | Subpath export      | Variant |
| ----------------------------- | ------------------- | ------- |
| `instrumentGuitar`            | `guitar`            | outline |
| `instrumentGuitarFilled`      | `guitarFilled`      | filled  |
| `instrumentPiano`             | `piano`             | outline |
| `instrumentPianoFilled`       | `pianoFilled`       | filled  |
| `instrumentViolin`            | `violin`            | outline |
| `instrumentViolinFilled`      | `violinFilled`      | filled  |
| `instrumentDrum`              | `drum`              | outline |
| `instrumentDrumFilled`        | `drumFilled`        | filled  |
| `instrumentTrumpet`           | `trumpet`           | outline |
| `instrumentTrumpetFilled`     | `trumpetFilled`     | filled  |
| `instrumentSaxophone`         | `saxophone`         | outline |
| `instrumentSaxophoneFilled`   | `saxophoneFilled`   | filled  |
| `instrumentFlute`             | `flute`             | outline |
| `instrumentFluteFilled`       | `fluteFilled`       | filled  |
| `instrumentHarp`              | `harp`              | outline |
| `instrumentHarpFilled`        | `harpFilled`        | filled  |
| `instrumentDrumKit`           | `drumKit`           | outline |
| `instrumentDrumKitFilled`     | `drumKitFilled`     | filled  |
| `instrumentAccordion`         | `accordion`         | outline |
| `instrumentAccordionFilled`   | `accordionFilled`   | filled  |
| `instrumentCello`             | `cello`             | outline |
| `instrumentCelloFilled`       | `celloFilled`       | filled  |
| `instrumentViola`             | `viola`             | outline |
| `instrumentViolaFilled`       | `violaFilled`       | filled  |
| `instrumentDoubleBass`        | `doubleBass`        | outline |
| `instrumentDoubleBassFilled`  | `doubleBassFilled`  | filled  |
| `instrumentBanjo`             | `banjo`             | outline |
| `instrumentBanjoFilled`       | `banjoFilled`       | filled  |
| `instrumentUkulele`           | `ukulele`           | outline |
| `instrumentUkuleleFilled`     | `ukuleleFilled`     | filled  |
| `instrumentMandolin`          | `mandolin`          | outline |
| `instrumentMandolinFilled`    | `mandolinFilled`    | filled  |
| `instrumentClarinet`          | `clarinet`          | outline |
| `instrumentClarinetFilled`    | `clarinetFilled`    | filled  |
| `instrumentOboe`              | `oboe`              | outline |
| `instrumentOboeFilled`        | `oboeFilled`        | filled  |
| `instrumentBassoon`           | `bassoon`           | outline |
| `instrumentBassoonFilled`     | `bassoonFilled`     | filled  |
| `instrumentTrombone`          | `trombone`          | outline |
| `instrumentTromboneFilled`    | `tromboneFilled`    | filled  |
| `instrumentTuba`              | `tuba`              | outline |
| `instrumentTubaFilled`        | `tubaFilled`        | filled  |
| `instrumentFrenchHorn`        | `frenchHorn`        | outline |
| `instrumentFrenchHornFilled`  | `frenchHornFilled`  | filled  |
| `instrumentTimpani`           | `timpani`           | outline |
| `instrumentTimpaniFilled`     | `timpaniFilled`     | filled  |
| `instrumentXylophone`         | `xylophone`         | outline |
| `instrumentXylophoneFilled`   | `xylophoneFilled`   | filled  |
| `instrumentMarimba`           | `marimba`           | outline |
| `instrumentMarimbaFilled`     | `marimbaFilled`     | filled  |
| `instrumentOrgan`             | `organ`             | outline |
| `instrumentOrganFilled`       | `organFilled`       | filled  |
| `instrumentHarpsichord`       | `harpsichord`       | outline |
| `instrumentHarpsichordFilled` | `harpsichordFilled` | filled  |
| `instrumentSynthesizer`       | `synthesizer`       | outline |
| `instrumentSynthesizerFilled` | `synthesizerFilled` | filled  |
| `instrumentTurntable`         | `turntable`         | outline |
| `instrumentTurntableFilled`   | `turntableFilled`   | filled  |
| `instrumentConga`             | `conga`             | outline |
| `instrumentCongaFilled`       | `congaFilled`       | filled  |
| `instrumentBongo`             | `bongo`             | outline |
| `instrumentBongoFilled`       | `bongoFilled`       | filled  |
| `instrumentTambourine`        | `tambourine`        | outline |
| `instrumentTambourineFilled`  | `tambourineFilled`  | filled  |

</details>

<details>
<summary>Player (24 exports)</summary>

| Root export               | Subpath export      | Variant |
| ------------------------- | ------------------- | ------- |
| `playerPlay`              | `play`              | outline |
| `playerPlayFilled`        | `playFilled`        | filled  |
| `playerPause`             | `pause`             | outline |
| `playerPauseFilled`       | `pauseFilled`       | filled  |
| `playerStop`              | `stop`              | outline |
| `playerStopFilled`        | `stopFilled`        | filled  |
| `playerSkipForward`       | `skipForward`       | outline |
| `playerSkipForwardFilled` | `skipForwardFilled` | filled  |
| `playerSkipBack`          | `skipBack`          | outline |
| `playerSkipBackFilled`    | `skipBackFilled`    | filled  |
| `playerShuffle`           | `shuffle`           | outline |
| `playerShuffleFilled`     | `shuffleFilled`     | filled  |
| `playerRepeat`            | `repeat`            | outline |
| `playerRepeatFilled`      | `repeatFilled`      | filled  |
| `playerRepeatOnce`        | `repeatOnce`        | outline |
| `playerRepeatOnceFilled`  | `repeatOnceFilled`  | filled  |
| `playerVolume`            | `volume`            | outline |
| `playerVolumeFilled`      | `volumeFilled`      | filled  |
| `playerVolumeMute`        | `volumeMute`        | outline |
| `playerVolumeMuteFilled`  | `volumeMuteFilled`  | filled  |
| `playerVolumeLow`         | `volumeLow`         | outline |
| `playerVolumeLowFilled`   | `volumeLowFilled`   | filled  |
| `playerWaveform`          | `waveform`          | outline |
| `playerWaveformFilled`    | `waveformFilled`    | filled  |

</details>

## SVG Conventions

- **viewBox**: `0 0 24 24` (default for all icons)
- **Outline** icons use stroke-based paths. Color maps to `stroke`. `strokeWidth` defaults to `2`.
- **Filled** icons use filled paths. Color maps to `fill`. `strokeWidth` has no effect.
- **Filled fallbacks**: when no dedicated filled artwork exists, the filled export uses a heavier solid treatment of the outline geometry. Treat filled variants as experimental.
- All icons are self-contained `<svg>` elements with no external dependencies.
- Color defaults to `currentColor`, inheriting from CSS.

## Development

```bash
vp install
vp test
vp run build
```

Generated files are checked in. After adding upstream icons to
`scripts/icon-sources.mjs` or changing a category, regenerate everything:

```bash
node scripts/sync-icons.mjs   # category source + tests
node scripts/build-index.mjs  # root barrel + package exports
node scripts/build-docs.mjs   # README tables + gallery
```

The sync script manages the 34 Tabler-backed categories and reads icons from
`node_modules` (falling back to the pinned unpkg versions). Lucide-derived
categories and the original Music glyphs are maintained directly in `src/icons`.
`vp run build` verifies that all generated files are up to date.

## Attribution

Music notation and instrument glyphs are original geometry drawn for this library.

General interface icons are adapted from these open-source icon sets:

- [Lucide](https://lucide.dev) — ISC License, with some icons derived from [Feather](https://feathericons.com) — MIT License. Used by the Arrows, Navigation, Actions, Files, Communication, UI, Shapes, Media, Data, Time, Weather, Maps, Social, Dev, Commerce, and Player categories.
- [Tabler Icons](https://tabler.io/icons) — MIT License. Used by the Editor, Security, Devices, Layout, Transport, Health, Nature, Gaming, Math, Status, Users, Food, Education, Buildings, Currency, Animals, Astronomy, Business, Cloud, Design, Electrical, Gestures, Holidays, Home, Legal and Government, Letters, Mood, Numbers, Photography, Science, Sports, Tools, Vehicles, and Brands categories. Brand names and logos are trademarks of their respective owners; no endorsement is implied.

Full license texts are in [`LICENSES/`](./LICENSES). Per-file headers identify the source of each category.

## License

MIT
