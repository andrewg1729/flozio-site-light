# Astryx package source review

Pinned source: release `v0.7.5`, commit `776dfd37e4de643cff05503b9eada1c31cbad7c9`, MIT. All descriptions below are source inference. No local render was exercised.

## Charts (`@astryxdesign/charts` 0.1.9, canary only)

The package is a config-model SVG chart surface built around `Chart` plus `SeriesDef` factories, not a collection of unrelated chart components. `Chart` observes container width with `ResizeObserver`, computes shared x/y scales and series layout, then delegates each series to `resolve` and `render`. Default height is 300px and plot margins are 24/24/32/48px. It can add grid, axes, legend, grouped pointer tooltip, interaction overlays, title and subtitle. SVG is exposed as a named image; datasets up to 100 points receive a visually hidden data table. Data is caller-owned; the chart does not fetch it. `d3-array`, `d3-scale`, and `d3-shape` are runtime dependencies; React 19, StyleX and Astryx core are peers.

Every factory yields a series definition, so factories compose on one shared coordinate system. Source and the official `stories/charts/*` examples expose these distinct visual forms and behavior:

| Factory | Source-grounded appearance and behavior | Defaults/configuration and useful boundary |
| --- | --- | --- |
| `bar(key)` | Rectangular bars on a categorical band scale; renderer supports rounded upper corners and grouped offsets. Layout can stack or group series. | Auto color, opacity 1, radius 4, label key. Group gutters are clamped so narrow bands do not create negative bar widths. Categorical x only. |
| `line(key)` | SVG connected path; missing/non-finite values create gaps. Optional point dots. | Monotone curve, stroke 2, dots off. Curve type and color configurable. |
| `area(key)` | Filled area from the data curve to baseline, optionally gradient-filled or stacked; optional outline. | Monotone, opacity .3, gradient off, stroke on; stack participates in layout and includes zero. |
| `dot(key)` | SVG point marks; optional dodge separates overlapping categorical values. | Radius 4, opacity .8, optional color accessor. |
| `band({upper,lower})` | Shaded interval between paired upper/lower values; missing bounds become gaps, not spikes to zero. | Default series color and opacity .15; intended for uncertainty/confidence intervals. |
| `candlestick({open,high,low,close})` | Financial OHLC glyph with wick and body; finite values are required. Directional body color uses up/down colors. | Success/error token colors by default. Domain-specific; not general product decoration. |
| `errorBar({high,low})` | Vertical whiskers with horizontal caps for each x value; skips invalid bounds. | Text-primary color, 1.5px stroke, 8px cap. Useful only when the underlying observation and uncertainty are meaningful. |
| `referenceLine(options)` | Fixed horizontal or vertical annotation; `y2` shades a horizontal range; optional in-plot label badge. | Emphasized-border color, 1px dashed `6 3`, label at end, band opacity .1. Not data-driven and no resolved points. |
| `dotGL(key)` | WebGL point cloud hosted in a canvas, with shared-chart coordinates; no per-point interactive tooltip layer. | Color required; size 6, opacity .8. Requires WebGL and should be chosen for density/performance needs. |
| `dotGLInteractive(key)` | WebGL visible point layer plus color-ID picking buffer; a 16 CSS-pixel hit cushion makes small points easier to hover, with optional caller tooltip renderer. | Color required; size 6, opacity .8. Point index is RGB encoded (up to 16.7M); source has pointer hover path but no demonstrated keyboard point navigation. |
| `heatmapGL(options)` | WebGL categorical x/y cell grid; numeric value maps through caller color ramp and optional domain. | x/y/value keys and color range required; cell gap 1. It uses a y-band scale and does not feed cell values into ordinary y-axis or value tooltip. |
| `streamGL(options)` | WebGL line for imperative live data rather than static chart rows; ring buffer advances and draws via animation frame. | Color required; bufferSize 500, lineWidth 2, opacity 1; `handleRef` exposes push/clear controls. A real time-series producer and lifecycle cleanup are required. |

Behavior is data-driven, not animated entrance motion. The WebGL canvas renderers contain explicit context creation/loss recovery and resize handling; inspect per implementation before recommending GPU-dependent marks. The strongest Flozio candidates are ordinary line/area/bar charts only when the product has real trend, volume or comparison data. Candlestick, error bar, reference-band, heatmap and streaming marks are conditional on real domain data. Avoid using chart components as decorative hero art.

`Chart`, all 12 factory implementations, five chrome APIs, theme-aware color helpers, locale formatters, scale helpers, and the context hook now have catalog records with pinned source/example URLs and hashes. Reconcile any additional multi-symbol exports and chart package examples before closing the chart package.

## Rich text (`@astryxdesign/richtext` 0.7.5, stable)

The public barrel exports `RichTextEditor`, `RichTextView`, Markdown JSON serializers, extension creation/error APIs, toolbar and autolink plugin, default link matchers, and URL validation/sanitization. Lexical and its packages are optional peers; without them, the editor family cannot run. The editor composes Lexical extensions/plugins with Astryx `Field`, status handling, accessible labeling and token-based styles; the view is read-only document content and explicitly clears Lexical's textbox role and widget-only ARIA. View state is serialized Lexical JSON, custom nodes must match authoring, and custom Markdown extensions must be supplied to render plugin content. It is a content authoring/rendering surface, not a generic text field. The editor and view now have source-reviewed catalog records with implementation dependencies and Storybook/source hashes. Toolbar, autolink and serializer/extension APIs remain. Core Markdown parser/plugin APIs are now source-reviewed as support surfaces; Markdown component flavors and all linked Storybook/CLI example configurations still need cross-library reconciliation.

## Vega (`@astryxdesign/vega` 0.1.3, canary only)

Public API is `VegaChart`, `parseSchema`, `buildVegaLiteConfig`, five layout/style constants and types. Peer dependencies include Vega and Vega-Lite; React/ReactDOM are peers. This adapter takes Vega/Vega-Lite specs and token-aware default configuration, unlike `@astryxdesign/charts`, which composes Astryx `SeriesDef` factories and owns its SVG rendering/interaction layer. Keep it separate as a source/API flavor; it is canary-only and not stable. `VegaChart` lifecycle, structural input comparison, schema routing and official radial-plot example now have a source-reviewed record. `parseSchema`/config-builder helper exports remain to catalog individually.

## Lab and native boundaries

`@astryxdesign/lab` is explicitly experimental, canary-only, and described in its entrypoint as functional but not production-hardened. Its barrel includes chart families, comments/collaboration, code editing, EmojiPicker, tours, DiffViewer, LogStream, Stat, TransferList, mobile Tokenizer/PowerSearch prototypes and more. These must be audited family by family and excluded from the stable-production denominator while retained as experimental references.

`@astryxdesign/native` is canary-only and generates native platform additions/types. Its `NATIVE_COMPONENTS` source lists 16 families: Avatar, AvatarStatusDot, Badge, Button, Card, Divider, Heading, HStack, Icon, ProgressBar, Selector, Switch, Text, Thumbnail, TextInput and VStack. These are native target adaptations of core docs/contracts, not React mobile web variants; compare iOS/Android/macOS/Windows generated mappings before cataloging as platform flavors.

## Themes

Eight published package directories are present: butter, chocolate, gothic, matcha, neutral, probe, stone and y2k. Every package emits source and built theme entrypoints plus `theme.css`; most also expose `fonts.css`. Neutral uses warm grayscale, Figtree and coarse-pointer/narrow-width type adaptation (base type 14px to 16px with rederived scale ratio). Y2K uses a deliberately high-contrast neon/retro palette and Poppins, with component-specific secondary-button overrides. Theme comparison remains open across all eight; names and palette alone are not sufficient evidence. Audit token maps, dark mode, typography, icon registry/assets/fonts, adaptations, component overrides and shared package dependencies.

