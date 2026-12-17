# Airbnb visx direct source reviews

## Bar (`@visx/shape`)

**Evidence:** read the pinned official v4.0.0 `Bar.tsx` source via the GitHub raw source page and compared it with the README's bar-chart composition example. This is source review, not live verification. The shell could not clone GitHub, so an isolated local source copy and SHA-256 are pending.

**Appearance:** this is a single SVG `rect`, not a chart preset. `Bar` adds the `visx-bar` class plus caller `className`, accepts an `innerRef`, then forwards every remaining SVG rect attribute. It has no default size, color, border, radius, or animation.

**Behavior and API:** no internal state, calculation, interaction, data mapping, animation, or accessibility layer. Caller provides data-derived x/y/width/height and any styles, event handlers, labels, and accessible summaries. The documented example uses a band scale for x and width and a linear scale for y and height, placing the rect inside an SVG Group.

**Dependencies and limitations:** React SVG element, `classnames`, and package-local `AddSVGProps`. A mark alone gives no axes, scale, responsive sizing, value labels, tooltip, keyboard interaction, or visual design. Compose it only as part of a complete chart whose layout, semantics, and actual Flozio data are supplied by the app.

**Flozio fit:** conditional candidate for a real-data project health or analytics chart after adding an accessible chart summary, axes/labels, responsiveness, and Flozio-owned styling. Not useful as a standalone marketing section or UI card. Tags: bar-chart, svg-rect, data-visualization, chart-mark, low-level-primitive, project-analytics, no-animation, no-default-style.

## Inventory and access cursor

Official GitHub `packages/` page lists 39 directories. The umbrella package exports public namespaces for chart-building families, while demo, vendor, registry, mock-data and umbrella packages need classification rather than counting as individual components. The exact exported component and example denominator remains open; do not treat 44 packages as 44 components. Local `git clone --depth 1 --branch v4.0.0` failed because shell network access to github.com is blocked. Continue direct reads from pinned official raw files where available; keep full checkout/hashes marked pending until local source access is possible.

## Additional `@visx/shape` source records

### BarRounded

Read pinned `BarRounded.tsx`. It computes SVG path geometry from required x/y/width/height/radius, clamps radius to half the short dimension, and allows all/top/bottom/left/right or individual corners. It can instead pass the generated path to a children renderer. It has no motion or styles and needs caller data/scales, accessibility and chart context. It is a conditional option for a rounded-top data bar.

### LinePath

Read pinned `LinePath.tsx`. A D3 line generator maps caller data through x/y accessors, curve and defined predicate into one SVG path; default data is empty and fill transparent, with round line caps and `visx-linepath` class. `children` receives the generator. It does not animate or add scales/axes/labels/accessible summary; conditional for real trend lines.

### AreaClosed

Read pinned `AreaClosed.tsx`. A D3 area generator fills a closed upper-curve/baseline path. Requires yScale; default y0 uses `yScale.range()[0]`, while y/y1 inputs choose the upper bound. Data defaults empty, defined defaults true; style, fill, labels and semantics are caller-owned. It could represent actual series magnitude conditionally, but requires explicit baseline semantics.

### Pie

Read pinned `Pie.tsx`. D3 pie and arc generators produce one path per datum, optionally translated in a Group. innerRadius=0 gives pie; positive inner radius yields donut. Supports value/sort/angle/padding/radii, fixed/accessor fill, centroid labels, or custom render callback receiving arcs/path/pie. No interaction or animation. Conditional only for a small real part-to-whole breakdown; caller supplies legend, labels, accessibility, color distinction and data integrity.

### Polygon

Read pinned `Polygon.tsx`. Builds a polygon's point list with trigonometry; defaults four sides, radius-like size 25, center origin, no rotation. Explicit points replace generated coordinates. Custom child renderer receives resolved points. No visual style/state/motion or chart semantics. It is a low-level geometry mark, conditionally useful in a chart or technical diagram.

### Arc

Read pinned `Arc.tsx`. It configures the D3 arc factory and renders one SVG path; angles and inner/outer radii can form a sector or annular segment, with corner/pad configuration. When there is no datum, the implementation warns and returns `null` if any of the start/end angles or radii is missing. A `children` renderer receives the configured generator. No motion, interaction, scale, labels, or accessibility layer; conditional as a small, explicitly labeled real-data ring or chart mark.

### Area

Read pinned `Area.tsx`. The D3 area factory maps caller data through x/x0/x1/y/y0/y1 accessors, curve, and `defined`; data defaults empty and `defined` defaults true. The custom children path receives the generator. It does not set a baseline, scale, responsive container, or visual style; this differs from `AreaClosed`, whose yScale provides a default baseline. Conditional for clearly labeled real time-series magnitude/range, with caller-owned baseline, axes, and accessible values.


## Pinned source and denominator reconciliation (2026-10-30)

The isolated official checkout is `.component-lab-cache/visx-source`, pinned to `v4.0.0` / `78839796081beb0370fc928cc922b21908bbabaf` (MIT). Package manifests in the checkout match the tagged version. The previous README claim that clone access was blocked is stale and replaced. Every current catalog item now has a local source path/hash; only direct manual analysis counts toward `source-reviewed`.

Current denominator: 179 public React exports detected from package barrels, including 8 previously reviewed shape marks, plus 46 gallery tiles mapped to published sandbox `Example.tsx` files. This is a working denominator, not final completeness: export-star barrels, alias exports and public non-JSX helpers/hooks still need a separate cross-check. The package-directory count is 39 (directory names are included in the catalog). Demo, vendor, mock-data and umbrella namespace are not duplicate UI components; examples are accounted separately. Live verification remains 0.

## Direct source reviews: annotation and axis batch

### Annotation composition family

**Annotation** provides only a memoized React context with the subject (`x`,`y`) and label offset (`dx`,`dy`); it has no DOM output. **Connector** resolves explicit coordinates before context with nullish checks and draws either a direct segment or a two-segment elbow from subject to label, defaulting to 1px `#222`; it is noninteractive and marks end-marker support as TODO. **CircleSubject** and **LineSubject** draw transparent-fill subject outlines, default `#222`, and ignore pointer events. Their source uses `x || context.x` / `y || context.y`, so a deliberate coordinate of zero can incorrectly fall through to context. Circle radius defaults to 16; line orientation defaults vertical and requires min/max endpoints.

**Label** measures title/subtitle through `react-use-measure` and `@visx/text`, then sizes an SVG background and anchor line. Defaults are 12px padding, title 16px/600, subtitle 12px/200, max width 125px, pale gray background and visible anchor. It has no collision avoidance or accessible interactive semantics and depends on ResizeObserver or a supplied polyfill. **HtmlLabel** keeps the same context anchoring but places caller HTML in SVG `foreignObject`; it also measures content and ignores pointer input. The source explicitly warns non-browser SVG renderers may not display foreignObject. The official example switches these two label implementations and circle/line subjects and straight/elbow connectors.

**EditableAnnotation** wraps Annotation with separate `useDrag` instances and optional subject/label handles. It supports mouse and touch start/move/end and emits absolute positions to callbacks; it provides no keyboard control, pointer capture or persistence. The overlay catches move/up only while dragging. Handle visibility/configuration can be changed through the `canEdit*` and `*DragHandleProps` props. This is chart-editor infrastructure, not a passive chart mark.

Shared dependencies: React, `@visx/drag`, `@visx/group`, `@visx/text`, `react-use-measure`, `classnames`, and SVG. All listed annotation modules are one TypeScript flavor; no separately published CSS/Tailwind implementation was found in the pinned package. Full per-item prop defaults, limitations, Flozio fit and tags are recorded in `catalog.json`.

### Axis family

**Axis** computes approximate scale ticks (10 by default), positions them along the scale range, optionally filters numeric/string zero, and passes a rich render model to its child renderer. `AxisRenderer` renders tick groups, the baseline and optional label; default tick/axis text is small Arial 10 with `#222`. The baseline can be hidden independently from tick lines, and custom tick or whole-axis renderers are supported. It is static: there is no animation or pointer behavior. It requires a compatible d3/visx scale and does not provide a complete chart, responsive frame, value summary, or Flozio style system.

Directional presets share Axis math but differ in orientation and label placement: left labels anchor at end, right at start; top labels center above and use an 8px label offset, bottom center below and also uses 8px; vertical left/right use 36px. Each uses 8px tick lines unless overridden. A callback `tickLabelProps` replaces the preset object; an object merges with defaults. Full props and use conditions are listed per item in the catalog.

### Official gallery example: Annotation

The pinned `visx-annotation` sandbox composes a responsive SVG time-series line with an editable subject and callout. Controls switch SVG `Label` vs HTML `HtmlLabel`, circle vs horizontal/vertical line subject, elbow vs direct connector, anchor placement, width and editability. Drag-end snaps to nearest mock-stock datum, flips label offsets when estimated label bounds would cross the chart edge, then commits the new coordinates through example state. It has mouse/touch but no keyboard editing; the stock values are mock data. This is source analysis of the official example, not a live run.


## Direct source reviews: chord, clipping, and area example

**Chord** is a render-prop calculator over a square, nonnegative directed-flow matrix; it yields D3 groups/chords but creates no visual output. **Ribbon** converts one chord into a curved SVG path, with D3 accessors for endpoints/radius/angles. Both are static and need a caller-provided SVG layout, coloring, labels, summary and real matrix. The Chord wrapper only applies optional padding/sort settings when values are truthy, so explicit zero padding is skipped. Ribbon has similar truthy guards for radius/start/end angle; zero is ignored. Its source comment says target defaults to `chord.source`, while D3’s own target default applies. These are data-viz primitives, not ornamental site decoration.

**ClipPath** creates only `<defs><clipPath id=…>` with caller children. **CircleClipPath** wraps a circle with no coordinate/radius defaults; **RectClipPath** wraps a rect defaulting to 0,0,1,1. None clips anything until a consumer references its unique id through SVG `clipPath`. They are static geometry plumbing; ids and coordinate systems are the caller’s responsibility. For ordinary HTML images, CSS clipping is generally simpler.

### Official gallery example: Area

The `visx-area` sandbox draws a responsive smooth area chart from a sliced mock Apple stock series, using time/linear scales, monotoneX interpolation, gradient fill and dotted vertical grid. A transparent plot-sized bar receives mouse movement and touch start/move, converts the pointer to a date, bisects the data and selects the nearest adjacent datum. It then shows a vertical guide, point and price/date tooltips; mouse leave hides tooltip state. It returns null under 10px width. It is a useful source pattern for interactive real project trends, but its mock data, pointer-only tooltip path and fixed gradient ids need production replacement/accessibility work. This is code-derived; no browser run.

## Direct source reviews: Delaunay Polygon, drag, and map projections

`@visx/delaunay`'s React `Polygon` is deliberately simple: given precomputed coordinate pairs it emits a closed SVG path; absent polygon returns null. It does not calculate Delaunay or Voronoi cells. The package’s separate `delaunay` and `voronoi` exports are public geometry helpers and are not JSX components; they remain an explicit API-scope item for the final non-UI classification.

`@visx/drag`'s `Drag` is a render-prop wrapper around `useDrag`. It provides current offsets and callbacks and can add a transparent width×height SVG capture rectangle while active. The child must wire a start callback to an actual handle. The hook reads local coordinates, supports mouse/touch/pointer events, optional pointer snapping, rectangular/path restrictions, and controlled dragging. It does not animate, supply a handle, add keyboard interaction/ARIA or persist coordinates. This belongs in an actual editor/canvas workflow only after accessible alternatives and constraints are designed.

### Geographic projection family

All named projection wrappers (Albers, AlbersUsa, Mercator, Orthographic, NaturalEarth, EqualEarth) forward to one `Projection` implementation and fix only the projection preset. `CustomProjection` forwards the full projection choice/function. The shared renderer projects caller-provided GeoJSON features into path strings; exposes a custom projection/feature render function and per-feature centroids; and can layer a graticule, individual graticule lines, or outline before/after features. It ships no map data and adds no map labels, legend, interactivity, panning, zooming, or transitions. Projection configuration and SVG paths are recomputed synchronously. `fitSize`/`fitExtent`, center, rotate, clipping, precision, pointRadius, custom children and graticule options are available. Shared projection setters are guarded by truthiness, so numeric zero settings may be skipped.

The presets have actual cartographic differences: Albers is a conic choice; AlbersUsa is the composite US projection; Mercator exaggerates polar areas; Orthographic gives a clipped globe hemisphere; NaturalEarth balances world-shape distortion; EqualEarth preserves relative area; CustomProjection leaves the function to the caller. A truthful Flozio map must use real, privacy-safe locations and explain its data. Projection presets are conditional chart infrastructure, not decorative map backgrounds.

`Graticule` draws supplied projection-path callbacks for the whole latitude/longitude net, each meridian/parallel, or the boundary outline; it can also pass through the D3 generator. It is static, defaults stroke black/no fill, and its `precision=0` is skipped by a truthy check. The Projection component controls background/foreground order. The gallery example has not yet been reviewed; no map behavior has been live-run.

### Glyph exports

The Glyph family is a set of low-level SVG marks, not chart/UI presets. `Glyph` itself only translates a Group (`top`/`left`, both zero by default) around children. `GlyphDot` draws a native circle and leaves `cx`, `cy`, and `r` unset unless supplied. The other seven marks wrap D3 symbol generators for cross, diamond, star, triangle, wye, square and circle. Their symbol `size` represents area and defaults to D3’s symbol default; the shape-specific type is fixed. They accept path SVG attributes and can expose the path generator via children. When a size accessor is used, the default `path()` call supplies no datum; datum-dependent generation therefore belongs in a custom child renderer that invokes the generator with a datum. None animate, map data to scales, choose colors, or add accessible labels. Shapes are meaningful only when an actual chart uses them as a consistent/legend-explained encoding.

### SVG gradient exports and preset comparison

`LinearGradient` and `RadialGradient` create SVG definitions, not visible components. Both default to two stops (0% and 100%, opacity 1), allow child stop markup to replace the defaults, and support rotate/transform with truthy `rotate` taking precedence. LinearGradient defaults to a vertical y=0→1 vector when its endpoint props are all falsy; therefore explicitly supplying all-zero coordinates still triggers that vertical default. Numeric rotate=0 is ignored. RadialGradient relies on native SVG center/radius/focus defaults and attributes. Each requires a document-unique id and a consumer referencing `url(#id)`.

Ten named wrappers only set default from/to colors and pass all other LinearGradient props through; exact hexes and their misleadingly broad color names are captured individually in the catalog. The wrappers are static, inherit the same vertical default, contain no palette logic/contrast guard, and offer no motion. They may fill a real chart mark or content image when Flozio’s palette and readability are maintained; they are not standalone decoration.

### Cartesian and polar grids

`GridRows` and `GridColumns` map supplied scale tick values to repeated SVG lines and add half the scale bandwidth for band positioning; both default to about ten ticks, pale `#eaf0f6` one-pixel stroke and allow exact tick lists or a custom render child. `Grid` simply composes both and allows separate tick counts, exact values, line styles and offsets. They are static and do not render scales, axes or labels.

`GridAngle` converts scale ticks into rays from inner to outer radius. `GridRadial` converts ticks into concentric Arc paths, optionally giving each ring thickness. `GridPolar` composes both with independent scales and styles. Polar components have no labels/accessible value explanation; `GridAngle`’s runtime outerRadius default is zero and collapses rays, despite its type requiring the value, and its children prop is ignored. `GridRadial` forwards children to the underlying Arc. All are chart infrastructure and need real data context, labels and deliberate density; a radial grid is not useful visual decoration by itself.

### Group and heatmap exports

`Group` is a generic SVG `<g>` wrapper: top/left default to zero and a truthy explicit transform replaces the generated translate; empty string falls back. It adds class/ref support and forwards SVG props. It has no appearance without children.

`HeatmapCircle` and `HeatmapRect` turn nested columns/bins into circles or rectangles. Callers provide x/y scales, count extraction, color and optional opacity mappings; defaults are data empty, bins/count read from `.bins`/`.count`, opacity 1 and no useful color scale. The circle radius is `radius-gap` (radius 6, gap 1 default); rect dimensions are `binWidth/Height-gap` (6 and 1 default). Both are static and offer a cell-array render prop. Missing bins can throw, and excessive gaps can produce invalid/empty geometry. Without a meaningful color scale, default paint is not a trustworthy intensity encoding. A genuine usage matrix could fit only with real values, legend and accessible equivalent.

### D3 hierarchy layouts and their default marks

`Tree` and `Cluster` consume a caller-built d3 hierarchy root, compute point nodes/links, then render default circle nodes and straight links (or caller components/render-prop output). Tree uses tidy-tree layout; Cluster aligns leaves at a common depth. `Treemap` computes nested rectangles; `Partition` computes depth-banded rectangular coordinates suitable for icicle or caller-built sunburst; `Pack` computes nested circle packing. They are static layout engines without transitions, labels, legends, data parsing or accessible hierarchy descriptions. The root/value semantics, dimensions, orientation, color and custom node/link components are all caller decisions. Several numeric setters use truthy checks, which can ignore explicit zero configurations.

The default leaf marks are especially bare: `HierarchyDefaultNode` is hard-coded cyan with radius fallback 15 (`r=0` is replaced by 15); `HierarchyDefaultRectNode` is a solid cyan rect from x0/x1/y0/y1; `HierarchyDefaultLink` is a gray 2px line at 0.6 opacity and falls back to a zero-length line when no link is supplied. These are useful demo defaults and should be replaced for Flozio. A hierarchy visual fits only when project/resource relationships and quantitative values are real and clearly explained.

### Legend family and scale-specific variants

`Legend` reads either an explicit domain or the scale domain, formats each item to `{datum,index,text,value}`, and renders a flex column of shape+label pairs by default. Color and size default to identity/stringification; shape defaults to a 15×15 rectangle. A child render function replaces the HTML. There are no built-in list/legend ARIA roles. `LegendOrdinal` is a direct domain adapter. `LegendLinear` and `LegendSize` default to five evenly spaced samples from numeric domain endpoints; Linear uses the shared output mapping, while Size configures size-oriented labels. Non-numeric domains can produce an empty legend and one step divides by zero. The linear variant is discrete entries, not a continuous gradient key.

`LegendQuantile` formats invertExtent bucket ranges with a hyphen delimiter; `LegendThreshold` derives threshold extents and defaults to “Less than”, “to”, and “More than” labels. They require their matching scale types. Threshold text assumes numeric values and must be checked against exact scale boundaries/inclusivity; source also has a final-range index edge. These variants do not explain sample counts or threshold meaning by themselves.

The composition atoms are HTML `LegendItem`, `LegendLabel` and `LegendShape`. Item is a styled flex div; Label is a flex div using `children || label`; Shape dispatches to a rectangle, circle, line or custom renderer and can set swatch dimensions through accessors. `CircleShape` is SVG and treats string dimensions as zero; `LineShape` maps a prop called fill to SVG stroke and defaults thickness to 2; `RectShape` is a background-filled HTML div. None provides chart-series semantics, contrast checks or motion. Use the symbols only when they accurately key a real chart series and pair them with explicit labels and accessible chart context.

### SVG markers and network composition

`Marker` and its five presets emit marker resources inside SVG defs, not visible shapes until a line/path references their unique id. The variants draw an open arrow, auto-oriented cross, cross rotated 45° (`MarkerX`, overridable), circle with auto-start-reverse, or filled bar endpoint. Sizing uses marker viewport dimensions and strokeWidth units; the consumer line determines stroke/context. Markers are static and need explicit chart/diagram semantics.

The network package is composition only. `Graph` places `Links` and `Nodes` under a Group if graph exists; it performs no force simulation/layout. `Links` maps link data through caller renderer; `Nodes` translates each datum using x/y accessors (default `d?.x || 0`, `d?.y || 0`) and renders caller node renderer. Both key by array index. Defaults are intentionally bare: gray 2px `.6`-opacity line (only if both endpoints exist) and cyan radius-15 circle. Real Flozio use would require real relationship data, a layout, stable keys, clear labels and custom accessible marks; default visuals are not finished components.

### SVG pattern library

`Pattern` defines a unique userSpaceOnUse SVG tile; it is invisible until referenced by a target. `PatternLines` adds vertical lines by default and supports multiple orientation values; its path helper derives line lengths from tile height, even for horizontal strokes, so atypical tile aspect ratios deserve inspection. `PatternCircles` centers one circle and can add four corner circles for seam density. `PatternPath` supplies a transparent-filled arbitrary d string and does not forward arbitrary SVG attributes. `PatternWaves` and `PatternHexagons` generate fixed paths through Path. Waves uses height-scaled cubic curves; Hexagons derives tile width/height from size and sqrt(size) while its path geometry uses the separate height prop, so those dimensions should be checked before assuming a seamless tile. Every variant is static, has no state, no semantic role and no visible output without a consumer. These textures are conditional illustration fills only; they should not obscure chart data or imply status.

### React Spring chart variants

`AnimatedTicks` is the behavior-bearing layer. It keys ticks by value and index and transitions line endpoints/label position plus opacity through `@react-spring/web`; entering and updating items move to the new coordinates, leaving ones collapse to a selected scale trajectory and fade. Trajectories are outside (default), center, min or max; vertical axes swap min/max to account for inverted SVG y. No duration/config override or reduced-motion branch is defined. `AnimatedAxis` keeps baseline and axis label static while delegating ticks to AnimatedTicks.

`AnimatedGridRows`/`AnimatedGridColumns` compose their static grid generators with the same animated-line transition helper, keyed by coordinate+index and moving on y or x respectively. These four published components are source flavors adding chart-transition motion; they are not style variants. They are conditional only for meaningful scale/range changes, with reduced motion managed in the host; routine refresh animation can distract.

### Responsive sizing and public helper APIs

`ParentSize` measures a local container with ResizeObserver and exposes dimensions through a render prop; it debounces updates at 300ms with a leading call and starts at zero dimensions. `ScaleSVG` instead keeps a fixed viewBox and lets SVG scale geometry with CSS width; it does not remeasure or recompute chart scales. `withParentSize` and `withScreenSize` are explicitly deprecated compatibility HOCs. The former measures a local element with ResizeObserver/RAF, the latter measures window.innerWidth/innerHeight on resize; both render null before initial measurements and require browser APIs. Prefer ParentSize/useParentSize for container-dependent charts; height still requires a measurable ancestor.

The package also publicly exports hooks `useParentSize` and `useScreenSize` plus `debounce`. These are support APIs and counted separately from the four JSX component records. The parent-size hook supports external refs, initial size and ignored dimensions; the screen hook measures viewport only. Debounce supports a leading call, trailing invocation after subsequent calls and cancel(). Hashes/source/status are in `catalog.json`; do not treat these nonvisual exports as absent.

### Sankey flow component

`Sankey` runs d3-sankey against caller-supplied graph data and by default draws horizontal link paths followed by rectangular node boxes. Both are black; path width reflects computed link width with a 1px minimum and opacity .5. It can instead return the computed graph and path generator through children. Layout configuration includes node id/width/padding/alignment, extent/size, iterations, sorting and source/target accessors. The wrapper applies numeric settings only when truthy, so explicit zero is ignored; the D3 layout writes derived coordinates/links back onto graph data. It has no animation, labels, colors, legend, accessible summary or responsive scaling. A Flozio use is conditional on real weighted flows and a custom labeled renderer.

The package also publicly re-exports six d3-sankey layout/path/alignment helpers; these are now classified separately as non-visual support APIs for direct review.

### Additional shape marks, stacks and link geometry

The remaining shape API includes native `Line` (default (0,0)→(1,1), transparent fill, crispEdges for rectilinear paths), radial `LineRadial`, native Circle passthrough, `Stack` layout/render-prop and `AreaStack`, grouped vertical/horizontal bars, stacked vertical/horizontal bars, and `SplitLinePath`. All are static and caller-scaled. Stacks use D3 series/area generators; grouped bars use paired band scales. Grouped horizontal bars default their x accessor to zero, and grouped/stack output does not add axes, legends, labels or accessibility. Negative values and zero baselines require deliberate scale semantics. `AreaStack` renders the series paths for `Stack`; `Stack` exposes computed series and generators. Color accessors have no semantic legend built in.

`SplitLinePath` flattens data segments to a single line path, measures that hidden SVG path via getTotalLength/getPointAtLength, samples it (1px default), then splits samples by monotonic x/y threshold or equal path length and renders separately styled LinePaths. It requires DOM SVG geometry and can return no segments in unsupported/SSR contexts; its x/y modes assume monotonic direction. This is useful only when real series status changes need distinct segments.

The 12 link components share source/target datum accessors, a configurable path generator, render-prop child and SVG path props. They differ only in geometry, orientation and selected controls: D3 diagonal connectors (horizontal, vertical, radial), custom cubic curves (horizontal/vertical/radial, percent .2 default), straight lines (including radial chord), and orthogonal steps (horizontal/vertical percent .5, radial arc-then-radius). Radial links convert angle/radius to Cartesian around a caller-translated origin. Horizontal variants default to swapped x/y accessor functions in source. `LinkRadialStep` declares percent but never consumes it. None routes around nodes, adds arrowheads/labels or animates; they are conditional diagram edges, not ornamental swooshes.
### Statistics, text, threshold and tooltip composition

`BoxPlot` draws a single SVG five-number summary: quartile box, median and whiskers, optional circular outliers; orientation can be horizontal. It consumes already-computed statistics and a scale, defaulting missing values through `scale(0)`, so it does not derive quartiles from raw samples. `ViolinPlot` instead draws a cardinal-smoothed mirror from caller-binned value/count data; it is not a density estimator. Both are static and need externally meaningful labels/scales.

`Text` wraps SVG words into tspans by measuring them in a hidden SVG text node, and supports vertical anchoring, angle and optional scale-to-fit. Its metrics are browser/font-dependent; server-side measurement falls back to zero, and it is not a semantic HTML text replacement. `Threshold` draws above/below fills by clipping two copies of an area to threshold paths. Caller must give unique IDs and consistent scale coordinates; reused/empty IDs collide.

Tooltip exports provide separate state, rendering, placement, bounds and portal responsibilities. `useTooltip` only manages state and handlers must be wired by the consumer. `Tooltip` is a default-styled HTML div with no trigger, collision or accessibility semantics. `TooltipWithBounds` measures then flips around bounds but has no automatic resize guarantee. `Portal` appends content under `document.body` and is null on the server. `withTooltip` is an HOC around state callbacks; `useTooltipInPortal` combines element measurement and portal placement. Its `isSsr` state starts false and is only set to false, so `TooltipInPortal` can access `window` during server rendering. Add pointer/touch and keyboard/focus paths plus semantic relationships when using these as real controls.

`VoronoiPolygon` only turns supplied vertices into a closed SVG path; it computes no tessellation or hit test. `Wordcloud` lays out text asynchronously with d3-cloud/canvas and centers a caller-rendered word list in an SVG. It renders no words itself, initially has no positions, and default randomization changes layout; provide a seeded random function for stable output.

Source reviewed in this batch: `@visx/stats` BoxPlot and ViolinPlot; `@visx/text` Text and useText/string measurement; `@visx/threshold` Threshold; all five public tooltip components/compositions; `@visx/voronoi` VoronoiPolygon; `@visx/wordcloud` Wordcloud and useWordcloud. Three default-assignment UI exports (`Tooltip`, `TooltipWithBounds`, `Portal`) were missing from the original AST-generated list and are now included. Catalog cursor: 145/174 UI records reviewed; next `xychart/annotation`. Support API count 6/12. Gallery cursor: 2/46; next `visx-axis`. Live verification remains 0.
### XYChart, annotations, series and interaction exports

`XYChart` is an SVG chart composition root. It defaults to 50px margins and nearest-series pointer dispatch, self-installs DataProvider/TooltipProvider/EventEmitterProvider when missing, and uses ParentSize if dimensions are omitted. A transparent plot rect captures pointer events. The source only labels the root SVG; axes, series, summaries and complete keyboard behavior remain composition responsibilities. `DataProvider` registers series and derives scales/color/dimensions; ThemeProvider supplies light theme; TooltipProvider tracks per-series and nearest data and delays hide 400ms; EventEmitterProvider creates one stable mitt bus.

The six annotation wrappers map a datum through registered x/y scales, add a fixed-edge offset heuristic, and compose base annotation visuals. `editable` enables drag callbacks; AnimatedAnnotation translates the SVG group between data positions. Label, connector, circle and line subjects inject chart theme/dimension defaults. Their underlying annotations need real chart geometry and keyboard alternatives when editable.

Series are registered by dataKey and accessors. LineSeries emits a 2px path; AreaSeries fills to scale zero and normally draws a line; AreaStack accumulates children and auto-selects diverging offset with negative values. GlyphSeries draws size-8 circles by default. BarSeries draws baseline bars and estimates bandwidth with 10% padding only for scales without bandwidth. BarGroup partitions the band among child dataKeys; BarStack accumulates them and maps hits back to original data. All default to theme palette, expose per-series events, and are static.

Animated variants delegate to the same geometry/events. Animated paths use react-spring with d3-interpolate-path and a 50ms previous-path debounce. Animated glyphs and square bars enter/leave from scale baselines, with keys based on array indexes in common flows; rounded bars use path interpolation. No wrapper exposes reduced-motion, duration or easing settings. Reordering or topology changes can make animation misleading; stable data order and motion alternatives are necessary.

`Brush` (missed because it is a class component) is a pointer-operated SVG range selector. It supports chart and axis regions, draw/resize handles, domain conversion, reset behavior and customizable handles; no keyboard model is built in. `Zoom` (missed because it is a render-prop component whose only JSX is a fragment) provides drag, wheel and pinch transforms plus matrix helpers; all visual content and bounds/keyboard controls belong to the caller. Public-export reconciliation compared package root barrels against local source and added these, along with BarSeries and Tooltip/Portal wrappers. The scan currently finds 177 source-reviewed React UI exports; source inventory still requires helper export classification.

Catalog cursor: gallery item 3/46, `visx-axis`; support API records 6/12 reviewed, with six Sankey exports pending. Component source pass currently 177/177. Live verification remains 0.

### Gallery source review completion and support API audit

All 46 official gallery examples are now individually reviewed against the pinned sandbox/example source and recorded in `catalog.json`, including each tile/source hash, flavor controls, triggers, dependencies, caveats and Flozio-fit judgment. Coverage spans annotations, Cartesian and radial charts, axes/grids, brush and zoom, D3 layouts (chord, tree, pack, treemap, dendrogram, network, Sankey), geo projections, shapes/curves, legends, patterns/gradients, Voronoi/Delaunay, heatmap, radar, word cloud, responsive composition and XYChart. Example findings call out source-specific issues including the GeoCustom overlay intercepting feature clicks, the LineRadial endpoint angle conversion, the HeatmapRect bin-height assignment, unstable random layouts, in-place data sorting and demo-only mock-data assumptions.

The 18 scoped support API records are now source-reviewed: responsive hooks/debounce, tooltip state/position, word-cloud layout hook, six d3-sankey layout/path/alignment exports (pinned transitive package `d3-sankey@0.12.3`), Delaunay/Voronoi constructors, drag hook/array raise helper, Zoom’s affine matrix helpers and XYChart event emitter. These helpers provide computation or state, not standalone UI. Other low-level scale/curve/event/math exports remain outside this component catalog’s visual-component scope and are classified in package barrels rather than counted as components.

Component, example and support API cursors are closed: 179/179 public React component exports, 46/46 official gallery examples and 18/18 scoped support APIs source-reviewed; 39 package directories inventoried. Live verification remains 0 by design. Source descriptions are inference from pinned source and official example files, not claims of browser observation.
