# Intent UI source reviews

Pinned source: `https://github.com/irsyadadl/intentui` branch `4.x`, commit `999440debcd646054c293f926c61d313286b1419` (2026-10-30).

Repository license: MIT. Live verification: 0 components, 0 flavors.

Pinned registry scope: 87 UI records, 451 registry page paths, 495 reviewed example flavors including docs-only examples, five docs-only component families, 26 blocks, 12 styles, 3 hooks, 2 libraries and 1 aggregate item. The 66 block payload paths are absent from this revision.

Each section is source-derived, not a live-render observation. It records appearance, movement, triggers, configuration, variants, dependencies, limitations, Flozio fit and source evidence.

## Area Chart (`area-chart`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/visualizations/area-chart.mdx` — Git blob `cc25b4e2cbbf0c0e91dfbd4f34a004ed35c88e17`.
- Implementation/source files:
  - `src/components/ui/area-chart.tsx` — Git blob `d92b714c0854404999f34799723cf9a23b274508`
  - `src/components/ui/chart.tsx` — Git blob `6583e48c50387bee3b1954f9064d9dfc8909f51a`
**dependencies:** ["recharts","react-aria-components","tailwindcss-react-aria-components","cn","@heroicons/react (custom tooltip/legend examples)"]
**defaults:** {"data":"[]","colors":"DEFAULT_COLORS","type":"default","fillType":"gradient","connectNulls":false,"tooltip":true,"legend":true,"containerHeight":"370 desktop / 200 mobile","intervalType":"equidistantPreserveStart","valueFormatter":"number.toString()"}
**appearance:** Responsive multi-series areas with rounded 2px strokes, default vertical gradient fills, dashed horizontal grid, category/value axes, bottom legend and hover tooltip.
**motion:** Recharts Area sets isAnimationActive=true; timing/easing are delegated to Recharts. No reduced-motion branch is present.
**interaction:** React Aria single-select legend dims non-selected series; chart click clears selection. Custom legend example is presentational.
**limitations:** ["config required in practice: Object.keys(config) is called directly.","Shared default tooltip omits numeric zero due to a truthiness check.","Custom-format flavor stacks net with revenue and expenses, which can double-count.","Examples use randomized values.","No reduced-motion branch."]
**flozioFit:** {"judgment":"conditional","context":"Real time-series engagement or usage data in compact analytics/reporting.","avoid":"Do not use random sample values as product evidence; use non-stacked display for overlapping measures."}
**tags:** ["visualization","area-chart","multi-series","time-series","gradient-fill","legend-toggle","hover-tooltip","responsive-height","analytics","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default engagement** (`src/components/examples/visualizations/area-chart/area-chart-example.tsx`) — Git blob `1dbf12781afafa977546ffab6d485d2dc9132139`: Seven random daily points; default gradient, tooltip and interactive legend.
  - **Monotone** (`src/components/examples/visualizations/area-chart/area-chart-monotone-example.tsx`) — Git blob `1c7ae3dbe9c993623def8a52d8c183dcaf049675`: 14 days, natural curves and solid fill.
  - **Stacked** (`src/components/examples/visualizations/area-chart/area-chart-stacked-example.tsx`) — Git blob `a242c88bd6c9e49d037cc2e733a83a04c5447374`: Engagement series stacked with natural interpolation.
  - **Custom colors** (`src/components/examples/visualizations/area-chart/area-chart-custom-colors-example.tsx`) — Git blob `e19716d6e73d11b4938dc77618b6599510c08eea`: Explicit pink/blue/emerald series tokens.
  - **Custom format** (`src/components/examples/visualizations/area-chart/area-chart-custom-format-example.tsx`) — Git blob `b959a2dc84b7df4811c1222e93602f18af892ace`: Monthly revenue/expenses/net, stacked curves, compact axis values and monospace tooltip; net shares the stack with its inputs.
  - **Custom tooltip** (`src/components/examples/visualizations/area-chart/area-chart-custom-tooltip-example.tsx`) — Git blob `45e33018542c55bf4b77aef0c4badbd9a4a6f84c`: Blurred translucent tooltip with per-series icons and raw values.
  - **Custom legend** (`src/components/examples/visualizations/area-chart/area-chart-custom-legend-example.tsx`) — Git blob `fabcb7230433847d71aa605814b4b32abdd3bfdc`: Icon legend in card footer; display-only, no series selection.
  - **Controlled time range** (`src/components/examples/visualizations/area-chart/area-chart-controlled-example.tsx`) — Git blob `647a91588a60b83117e121409fb85bb566a7cd3b`: 3d/7d/2w/1m React Aria toggle changes randomized data point count and tick density; data is externally controlled.

## Bar Chart (`bar-chart`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/visualizations/bar-chart.mdx` — Git blob `9af5f2d9e3ae388976f8a523632ca28efd71616d`.
- Implementation/source files:
  - `src/components/ui/bar-chart.tsx` — Git blob `e3f9965ff6a7504cd50fd09cf2bb3ac853d51aea`
  - `src/components/ui/chart.tsx` — Git blob `6583e48c50387bee3b1954f9064d9dfc8909f51a`
**dependencies:** ["recharts","react-aria-components","tailwindcss-react-aria-components","cn","@heroicons/react (custom tooltip/legend examples)"]
**defaults:** {"data":"[]","colors":"DEFAULT_COLORS","type":"default","barCategoryGap":5,"barRadius":"4 unless stacked/percent","tooltip":true,"legend":true,"containerHeight":"370 desktop / 200 mobile","intervalType":"equidistantPreserveStart","valueFormatter":"number.toString()"}
**appearance:** Responsive categorical chart with grouped colored bars by default, optional stacked/percent bars, muted axes, dashed 4/4 grid, bottom legend and hover tooltip. Default non-stacked bars have radius 4; stacked modes omit that radius.
**motion:** No custom motion is defined in Intent UI source; chart/active tooltip behavior is delegated to Recharts. No reduced-motion branch is present.
**interaction:** Built-in legend is React Aria single-select. Clicking a bar selects its series via startTransition and dims others; event propagation is stopped. Clicking chart background clears selection. Custom legend is static and does not retain selection behavior.
**limitations:** ["config is used directly by Object.keys and required in practice.","Shared default tooltip omits numeric zero due to truthiness check.","Custom-format example stacks revenue, expenses, and net together, which may double-count a financial total.","Examples use randomized values.","No reduced-motion branch or Intent UI animation timing."]
**flozioFit:** {"judgment":"conditional","context":"Compare real categorized counts or totals in a compact analytics/reporting section with clear units.","avoid":"Do not stack non-additive measures or use randomized sample values as product evidence; preserve an operable legend when needed."}
**tags:** ["visualization","bar-chart","category-comparison","grouped-bars","stacked-bars","percent-stack","legend-toggle","bar-click-focus","tooltip","responsive-height","analytics","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default engagement** (`src/components/examples/visualizations/bar-chart/bar-chart-example.tsx`) — Git blob `08f37e4268c2a15ba1c0f7a8cca8b6ed984eebf8`: Seven randomized daily categories; grouped bars with default colors, tooltip and selectable legend.
  - **Monotone** (`src/components/examples/visualizations/bar-chart/bar-chart-monotone-example.tsx`) — Git blob `ed0e0ea0555de2b5d4bd9f8f93a0297554e4b272`: 14 days of visits/signups; passes barProps.type=monotone to Recharts Bar; wrapper does not interpret the prop.
  - **Stacked** (`src/components/examples/visualizations/bar-chart/bar-chart-stacked-example.tsx`) — Git blob `2f0b0bfc183e58d83ab830cb21de943576ad3ac9`: Engagement categories stacked with sign offset and barProps.type=basis; default radius omitted.
  - **Custom colors** (`src/components/examples/visualizations/bar-chart/bar-chart-custom-colors-example.tsx`) — Git blob `e195fbe5c2e4705faff4c75a9f7634456b4e70ce`: Explicit pink/blue/emerald CSS-token colors.
  - **Custom format** (`src/components/examples/visualizations/bar-chart/bar-chart-custom-format-example.tsx`) — Git blob `e45ddd5f8aca9d6ffae8ef641ee772092535cec5`: Monthly revenue/expenses/net, stacked bars, compact axis labels and monospace tooltip; net is stacked alongside its inputs.
  - **Custom tooltip** (`src/components/examples/visualizations/bar-chart/bar-chart-custom-tooltip-example.tsx`) — Git blob `07500c7fc1fb8f380ab76f73b8ffca5d93064b63`: Blurred translucent tooltip with date, series icons and raw values.
  - **Custom legend** (`src/components/examples/visualizations/bar-chart/bar-chart-custom-legend-example.tsx`) — Git blob `6a6a23ee95744d876d97261675003e12c881a62d`: Icon legend in card footer; display-only and not a filtering control.
  - **Controlled time range** (`src/components/examples/visualizations/bar-chart/bar-chart-controlled-example.tsx`) — Git blob `9f3770b392e1d706306257ead914553fecd45c89`: React Aria range toggles regenerate random 3d/7d/2w/1m point sets and change tick density; controls example data, not chart internal state.

## Chart (`chart`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/visualizations/chart.mdx` — Git blob `43faf9573ea02b8e9b3fd0ae37132bdcd149e26f`.
- Implementation/source files:
  - `src/components/ui/chart.tsx` — Git blob `6583e48c50387bee3b1954f9064d9dfc8909f51a`
  - `src/hooks/use-mobile.ts` — Git blob `06bbe52af0e272b222f3cd457e65e74f111d3ee0`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["recharts","react-aria-components","cn","tailwindcss-react-aria-components"]
**registryDependencies:** ["use-mobile","primitive"]
**defaults:** {"height":"370 desktop / 200 mobile","layout":"horizontal","dataKey":"value","legendPosition":"center/bottom","legendSelection":"single","xAxisMinTickGap":5,"yAxisDomain":["auto","auto"],"horizontalYAxisWidth":48,"nonHorizontalYAxisWidth":80,"tooltipIndicator":"dot"}
**composition:** ["Chart","ChartStyle","ChartTooltip","ChartLegend","ChartLegendContent","ChartTooltipContent","CartesianGrid","XAxis","YAxis","useChart","useIsMobile"]
**appearance:** The root is a centered, full-width styled div containing a Recharts responsive region; CSS variables theme per-series colors. Composed helpers style axes/grid, a bottom legend, and a translucent blurred tooltip. The individual chart wrappers provide geometry.
**motion:** No motion implementation or reduced-motion branch in the shared component; chart movement/animation is delegated to the Recharts child components.
**interaction:** Provider holds single legend selection and exposes its setter to chart wrappers. React Aria toggle buttons support legend selection. Tooltip and plot interactions are delegated to the composed Recharts children.
**limitations:** ["useIsMobile initially resolves false until its effect reads viewport width, so narrow screens may briefly receive desktop height.","ChartTooltipContent suppresses numeric zero due to item.value truthiness check.","ChartStyle interpolates config keys and color values into a style element without escaping; validate values if externally sourced.","Legend buttons share generic aria-label Legend Item.","Custom replacements can remove default React Aria legend behavior or tooltip accessibilityLayer."]
**flozioFit:** {"judgment":"conditional","context":"Reusable infrastructure beneath a specific data-backed Flozio reporting visualization.","avoid":"Do not render charts as decoration; preserve truthful labels, colors, units, and accessible replacement controls."}
**tags:** ["chart-foundation","recharts-wrapper","responsive-container","theme-aware-series-colors","react-aria-legend","tooltip-primitives","axis-grid-primitives","source-reviewed","not-live-verified"]
**publishedFlavorCount:** 0
**Published flavors:** none listed; shared implementation reviewed directly.

## Pie Chart (`pie-chart`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/visualizations/pie-chart.mdx` — Git blob `8b1205e6b9cb587a2c62c6102d3dd5a7c13cabca`.
- Implementation/source files:
  - `src/components/ui/pie-chart.tsx` — Git blob `f6a810b317e8b139e8a3f4f1022dd1df8f29c60a`
  - `src/components/ui/chart.tsx` — Git blob `6583e48c50387bee3b1954f9064d9dfc8909f51a`
**dependencies:** ["recharts","react-aria-components","tailwindcss-react-aria-components","cn"]
**defaults:** {"data":"[]","colors":"DEFAULT_COLORS","variant":"pie","tooltip":true,"showLabel":false,"nameKey":"category name field","containerHeight":"370 desktop / 200 mobile","valueFormatter":"number.toString()"}
**appearance:** Centered pie, or donut with 50% inner radius; starts at 90 degrees and runs to -270 degrees. Per-category Cell colors, rounded joins, optional donut center text and shared translucent tooltip. No generated legend.
**motion:** Generated Pie enables Recharts animation, with timing delegated to Recharts. No reduced-motion branch. Custom children can replace the generated Pie and do not inherit its animation prop automatically.
**interaction:** No generated segment selection or legend. Default tooltip follows Recharts active-slice behavior. Interactive demo uses external React Aria single-select buttons to enlarge a slice from radius 90 to 110.
**limitations:** ["Default center label sums dataKey values without numeric validation.","Interactive sample combines counts and rates, not a valid part-to-whole dataset.","No visible legend; category names appear in tooltip unless consumer adds labels.","Pie is misleading for negative, overlapping, unlike-unit, or non-whole values.","Shared tooltip hides numeric zero unless custom handling is used."]
**flozioFit:** {"judgment":"conditional","context":"A true composition/allocation where categories are exclusive parts of a meaningful total, with center total and unit.","avoid":"Use bars for precise comparisons or negative values; do not combine metrics with different units."}
**tags:** ["visualization","pie-chart","donut","part-to-whole","category-colors","center-total","slice-gap","external-radius-selection","tooltip","analytics","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default traffic source** (`src/components/examples/visualizations/pie-chart/pie-chart-example.tsx`) — Git blob `329ac966152be8130a09be86cc52901dbc8eb00c`: Four fixed category values, default palette, pie shape and tooltip.
  - **Donut** (`src/components/examples/visualizations/pie-chart/pie-chart-donut-example.tsx`) — Git blob `eb2dfb988b119c71dd2077e2f7f449576f256a14`: 50% inner radius and dollar-formatted tooltip for monthly spend categories.
  - **Custom center label** (`src/components/examples/visualizations/pie-chart/pie-chart-donut-custom-label-example.tsx`) — Git blob `88d362627b9c52acc4efd63d1977c5e5e61a9f87`: Custom Pie/Cell children, explicit 50%/80% radii, and two SVG text lines for a computed $2,000 total; custom Pie lacks wrapper animation prop.
  - **Interactive** (`src/components/examples/visualizations/pie-chart/pie-chart-interactive-example.tsx`) — Git blob `0720bc90146222ccee554a91e80880a16837d410`: External React Aria category toggles expand selected slice 110 vs 90; sample mixes counts and rates.
  - **Gap** (`src/components/examples/visualizations/pie-chart/pie-chart-gap-example.tsx`) — Git blob `5604dad3ed7f36052f41b8a3e38738b741b1d9e5`: Donut with center visit count, 20-degree paddingAngle and startOffset prop passed through to Recharts.
  - **Custom colors** (`src/components/examples/visualizations/pie-chart/pie-chart-custom-colors-example.tsx`) — Git blob `9d2c0dc537efcc314957d148c904a33412564eb2`: Explicit emerald/rose/sky/indigo colors in category config.

## Radar Chart (`radar-chart`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/visualizations/radar-chart.mdx` — Git blob `67a4f881fe389240f5d4a552452ab07653ac684a`.
- Implementation/source files:
  - `src/components/ui/radar-chart.tsx` — Git blob `9b37858f737f1eea1918d6a33a8bc3626130008e`
  - `src/components/ui/chart.tsx` — Git blob `6583e48c50387bee3b1954f9064d9dfc8909f51a`
**dependencies:** ["recharts","react-aria-components","tailwindcss-react-aria-components","cn"]
**defaults:** {"colors":"DEFAULT_COLORS","containerHeight":360,"outerRadius":"72% desktop / 52% mobile","legend":"series.length \u003e 1","tooltip":true,"singleSeriesFillOpacity":0.28,"multiSeriesFillOpacity":0.16,"strokeWidth":2,"radiusAxis":"ticks and axis line hidden"}
**appearance:** Radial category spokes with concentric guides and filled series polygons; responsive outer radius, two-pixel strokes, muted axes, optional selectable legend and tooltip.
**motion:** Wrapper does not set isAnimationActive or timing; Recharts defaults apply. No reduced-motion branch.
**interaction:** React Aria legend appears for multiple series; selection dims other polygons to fill 0.03/stroke 0.12. No custom point click/drag behavior.
**limitations:** ["Default containerHeight remains 360px on mobile; only outer radius changes.","Radar polygon areas can exaggerate differences and dimensions require shared scales/order.","Examples use illustrative scores and should not imply product quality claims.","Shared tooltip omits numeric zero unless custom handling is supplied.","No dedicated vertex focus or reduced-motion behavior."]
**flozioFit:** {"judgment":"conditional","context":"A real, consistently measured profile across a small shared set of dimensions.","avoid":"Use bars/lines for precise operational comparisons; do not present sample scores as Flozio facts."}
**tags:** ["visualization","radar-chart","multi-dimension-profile","radial-axes","filled-polygons","multiple-series","legend-toggle","responsive-radius","tooltip","analytics","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Team capability** (`src/components/examples/visualizations/radar-chart/radar-chart-example.tsx`) — Git blob `1e9669155ad12ced5e69de05ccbf645bc12a41c0`: One six-spoke 0-100 score polygon, 300px height, no legend.
  - **Multiple series** (`src/components/examples/visualizations/radar-chart/radar-chart-multiple-example.tsx`) — Git blob `89d6f16fac6f57848c8f46003ed17170f623d9dd`: Two five-spoke current/previous product-health polygons; legend enabled; fixed 0-100 radius.
  - **Custom colors** (`src/components/examples/visualizations/radar-chart/radar-chart-custom-colors-example.tsx`) — Git blob `e4216bcb14a506b510d9fbbfe93aba44932fbd61`: Two acquisition-channel series use explicit emerald/violet colors and a 0-100 scale.
  - **Circular grid** (`src/components/examples/visualizations/radar-chart/radar-chart-circular-grid-example.tsx`) — Git blob `18fb8fcbb6ae1f92180a68e39c836afbaa57bd0c`: Single site-audit series with circular polar grid, visible six radial ticks and 0-100 scale.

## Radial Bar Chart (`radial-bar-chart`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/visualizations/radial-bar-chart.mdx` — Git blob `2390d6940941752ec7daeb21f944a8e245dfc2e2`.
- Implementation/source files:
  - `src/components/ui/radial-bar-chart.tsx` — Git blob `13fde82b23afcb01cccaf8ebb2016a5659686d9d`
  - `src/components/ui/chart.tsx` — Git blob `6583e48c50387bee3b1954f9064d9dfc8909f51a`
**dependencies:** ["recharts","react-aria-components","tailwindcss-react-aria-components","cn"]
**defaults:** {"colors":"DEFAULT_COLORS","containerHeight":360,"legend":"series.length \u003e 1","tooltip":true,"legendSelection":"single","tooltipCursor":false}
**appearance:** Responsive radial chart with category-colored arcs for one series or concentric metric bars for several series; caller controls radii/angles, optional background and center content.
**motion:** No explicit animation prop or timing; Recharts defaults apply. No reduced-motion branch.
**interaction:** Multi-series legend is React Aria single-select and dims non-selected bars to 0.12 fill opacity. Single-series category charts have no default legend. No custom click or drag behavior.
**limitations:** ["Default fixed height 360px does not switch to mobile height.","Category coloring requires string nameKey values or existing row fill; otherwise palette fallback.","One series with multiple categories has no generated legend.","Gauge center label/value must be kept synchronized with dynamic data.","Shared tooltip omits numeric zero unless custom handling is supplied."]
**flozioFit:** {"judgment":"conditional","context":"A single bounded progress target or a few concentric metrics with the same scale and units.","avoid":"Use bars for precise category comparisons; avoid mixing unlike units or stale static center text."}
**tags:** ["visualization","radial-bar","concentric-arcs","progress-gauge","category-coloring","multi-metric","react-aria-legend","tooltip","responsive-width-fixed-height","analytics","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Visitors by device** (`src/components/examples/visualizations/radial-bar-chart/radial-bar-chart-example.tsx`) — Git blob `ac0a9a45372a6252860394c046ab0484c970304b`: Single visitors series across Desktop/Mobile/Tablet rows, 25%/90% radii and category coloring.
  - **Custom colors** (`src/components/examples/visualizations/radial-bar-chart/radial-bar-chart-custom-colors-example.tsx`) — Git blob `e8de773d39a7a6c033e76e8ba6a2cf664d1a0645`: Sessions by acquisition source with explicit four category colors and 20%/90% radii.
  - **Gauge** (`src/components/examples/visualizations/radial-bar-chart/radial-bar-chart-gauge-example.tsx`) — Git blob `3bd04670eaad114751c55dd979b4feb8657870f7`: 76% half-circle progress gauge, 180-to-0 angles, track, rounded corners, 0-100 domain and static 76% center text.
  - **Multiple metrics** (`src/components/examples/visualizations/radial-bar-chart/radial-bar-chart-multiple-example.tsx`) — Git blob `3c8189c971222c1df951693a94804f2e39966ace`: Uptime/performance/coverage concentric bars in one record, 20%/90% radii, barSize 16, 0-100 scale, percentage tooltip and legend.

## Line Chart (`line-chart`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/visualizations/line-chart.mdx` — Git blob `9c6c4472b80ef100d9354518d53c2e7b310af239`.
- Implementation/source files:
  - `src/components/ui/line-chart.tsx` — Git blob `6654cfb17a49bfc597e645215d4d2f05a82a5af9`
  - `src/components/ui/chart.tsx` — Git blob `6583e48c50387bee3b1954f9064d9dfc8909f51a`
**dependencies:** ["recharts","react-aria-components","tailwindcss-react-aria-components","cn","@heroicons/react (custom tooltip/legend examples)"]
**defaults:** {"data":"[]","colors":"DEFAULT_COLORS","connectNulls":false,"type":"default","lineType":"linear","lineDots":false,"lineWidth":2,"tooltip":true,"legend":true,"containerHeight":"370 desktop / 200 mobile","valueFormatter":"number.toString()"}
**appearance:** Responsive category/time series with colored straight or interpolated paths, no dots, rounded 2px strokes, dashed grid, axes, legend and hover tooltip.
**motion:** Recharts defaults govern Line animation; no duration/easing or reduced-motion branch is provided by wrapper.
**interaction:** React Aria legend single-select dims non-selected lines; plot click clears selection. No line click selection. Custom legend flavor is static.
**limitations:** ["type=stacked and type=percent do not assign stackId to generated Lines, so source does not establish stacking/percent behavior.","Docs install command @intentui/recharts disagrees with the line-chart registry item.","config is required in practice.","Default tooltip suppresses numeric zero.","Examples use randomized data; no reduced-motion handling."]
**flozioFit:** {"judgment":"conditional","context":"Independent real time-series comparisons on a shared ordered axis.","avoid":"Do not rely on stack modes until source is corrected; do not use random demos as evidence."}
**tags:** ["visualization","line-chart","time-series","multi-series","linear-natural-basis-curves","legend-toggle","hover-tooltip","responsive-height","stacking-source-mismatch","installation-command-mismatch","analytics","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default engagement** (`src/components/examples/visualizations/line-chart/line-chart-example.tsx`) — Git blob `273af60329ebe877f5a7fd32e1066184e3124e40`: Seven random daily engagement points, straight lines, default legend and tooltip.
  - **Stacked** (`src/components/examples/visualizations/line-chart/line-chart-stacked-example.tsx`) — Git blob `30612aac21f60909c94e0b40e5249fd826a18c9e`: type=stacked and basis interpolation requested; no stackId is generated.
  - **Monotone** (`src/components/examples/visualizations/line-chart/line-chart-monotone-example.tsx`) — Git blob `c3f75e75d21de21c85f9fe897c75abcd5768a4fc`: 14 days of visits/signups with natural interpolation; independent lines.
  - **Custom format** (`src/components/examples/visualizations/line-chart/line-chart-custom-format-example.tsx`) — Git blob `0ff6951e9103de68ecb29c15a9329737d4a62d4d`: Monthly revenue/expenses/net, monotone, compact Y values and custom monospace tooltip; stacked flag has no stack id.
  - **Custom tooltip** (`src/components/examples/visualizations/line-chart/line-chart-custom-tooltip-example.tsx`) — Git blob `36404fc2b32e52f79631b8c95d67ac454088a949`: Blurred tooltip with date heading and series-specific heart/chat/share icons.
  - **Custom legend** (`src/components/examples/visualizations/line-chart/line-chart-custom-legend-example.tsx`) — Git blob `ce06f5a0a609d7e4e09fc9efdbff50322ec1543b`: Icon legend in card footer; display-only and not a filter control.
  - **Custom colors** (`src/components/examples/visualizations/line-chart/line-chart-custom-colors-example.tsx`) — Git blob `b242673fa01535cf24da2391797d0e2e1685a8c2`: Explicit pink/blue/emerald series colors.
  - **Controlled time range** (`src/components/examples/visualizations/line-chart/line-chart-controlled-example.tsx`) — Git blob `020d27e7df3310e7918101c13981955c11359379`: 3d/7d/2w/1m controls regenerate random data and axis tick density; controls input data, not internal chart state.

## Leaderboard (`leaderboard`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/visualizations/leaderboard.mdx` — Git blob `736df95c000067714e02e472654c48f0673f1127`.
- Implementation/source files:
  - `src/components/ui/leaderboard.tsx` — Git blob `4be87fc0c4e23c78464bca2022fd1fb3136dc568`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["react-aria-components","cn","tailwindcss-react-aria-components"]
**registryDependencies:** "primitive"
**defaults:** {"data":"caller-provided rows and maximum","ordering":"caller-provided; source does not sort rows","emptyState":"not provided","formatting":"caller-provided render functions; examples vary"}
**composition:** ["Leaderboard","LeaderboardHeader","LeaderboardTitle","LeaderboardAction","LeaderboardContent","LeaderboardItem","LeaderboardStart","LeaderboardEnd"]
**appearance:** Vertical caller-ordered list of labeled ProgressBars; each row places text over a secondary translucent fill sized by React Aria percentage; optional structured header/action and icon labels.
**motion:** Fill width changes directly from ProgressBar percentage; source provides no transition or motion preset.
**interaction:** LeaderboardItem onAction maps to onClick only; row remains ProgressBar semantics with default cursor and no explicit keyboard activation. Data ordering and updates are caller-owned.
**limitations:** ["LeaderboardEnd has incorrect data-slot=leaderboard-start.","SVG shrink utility selector appears malformed.","Percentage example formats raw counts as percent, inflating displayed values by 100x.","Default demo href fields are unused; rows do not navigate.","Controlled demo only alerts and does not change data.","Header refresh button has no action."]
**flozioFit:** {"judgment":"conditional","context":"Compact ranked summary of real categories with meaningful progress against a stated max/total.","avoid":"Make actionable rows actual keyboard-operable controls; calculate percentages from a fraction and avoid invented ranking data."}
**tags:** ["ranked-list","progress-bars","compound-list","numeric-comparison","currency-format","percentage-format-defect","icon-labels","keyboard-action-gap","sort-is-caller-owned","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/visualizations/leaderboard/leaderboard-example.tsx`) — Git blob `7b60270e66ef6db494394cd737e168a85a2f8c51`: Seven descending doc traffic rows with numeric visits suffix; href fields are unused.
  - **Currency** (`src/components/examples/visualizations/leaderboard/leaderboard-currency-example.tsx`) — Git blob `438014beef954dea83c021090854565f5dad799f`: Five region revenue rows with max at largest and rounded USD formatting.
  - **Percentage** (`src/components/examples/visualizations/leaderboard/leaderboard-percentage-example.tsx`) — Git blob `bb25f212d199d9ad7d5832d6d1eb95185f07987c`: Fill uses each traffic source as share of total, but display formats raw visits as percent, multiplying displayed value by 100.
  - **With header** (`src/components/examples/visualizations/leaderboard/leaderboard-header-example.tsx`) — Git blob `f30282212777ab0465a828275efd33b5c2e3c6ff`: Title/description and refresh icon button without handler, above five region revenue rows.
  - **With icon** (`src/components/examples/visualizations/leaderboard/leaderboard-icon-example.tsx`) — Git blob `637742b4303976ebfb550d45caff207d051dee9b`: Four device/session rows with outline icons and compact numeric notation.
  - **Controlled** (`src/components/examples/visualizations/leaderboard/leaderboard-controlled-example.tsx`) — Git blob `a085214b0fa2005f07973705b8f9a8d76c4d2665`: Five scores and max score; row click triggers alert but data remains static.

## Tracker (`tracker`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/visualizations/tracker.mdx` — Git blob `ffab9af9fcda8272d544c88aa4f1f2a3e4583216`.
- Implementation/source files:
  - `src/components/ui/tracker.tsx` — Git blob `03d5cdd627ac8e5d7307ba76329a051de3bdb00b`
  - `src/components/ui/tooltip.tsx` — Git blob `3c9672698508017458100468a54a28fa4c89b41e`
**dependencies:** ["react-aria-components","cn","tailwindcss-react-aria-components"]
**registryDependencies:** "tooltip"
**defaults:** {"data":"[]","disabledTooltip":false,"defaultBackgroundColor":"bg-secondary per block; root-level prop is not forwarded"}
**appearance:** 32px full-width horizontal row of equally constrained status segments with narrow gutters and rounded first/last ends; fill color is a CSS class token.
**motion:** Segment wrapper has generic transition and hover opacity to 50%. Shared tooltip adds CSS fade and short directional slide during entry/exit; exact duration delegated to animation utilities. No reduced-motion branch.
**interaction:** Tooltip-enabled block is wrapped by controlled React Aria TooltipTrigger with zero delays; press opens state and trigger lifecycle closes. Inner div has role=button/tabIndex=0/aria-label. Disabled tooltip variant is non-focusable decorative markup.
**limitations:** ["Root defaultBackgroundColor prop is not destructured/passed to blocks and falls through as a div attribute.","Tooltip-disabled blocks have no accessible status text.","No time labels/legend or data sorting; uniform segments do not derive widths from timestamps.","Colors are class tokens, not arbitrary CSS color values."]
**flozioFit:** {"judgment":"conditional","context":"Compact true chronological sequence of discrete status outcomes with accessible labels and a neighboring time reference.","avoid":"Do not use as unlabeled decoration or as a replacement for a complete event history."}
**tags:** ["status-timeline","discrete-segments","ordered-history","success-error-warning","tooltip","class-token-colors","root-default-color-prop-defect","accessibility","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Recent deployments** (`src/components/examples/visualizations/tracker/tracker-example.tsx`) — Git blob `cdf5c8e67f90c8b7e21c3464663d8a10d3b41192`: 48 hourly success/error/warning deployment segments; tooltip shows status and locale-formatted time.
  - **Without tooltip** (`src/components/examples/visualizations/tracker/tracker-without-tooltip-example.tsx`) — Git blob `e2d075d845f86648f18be5ffe145bede2e438c7b`: Same status/time data with disabledTooltip; strips focus/press tooltip trigger and leaves status colors.

## Button Group (`button-group`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/buttons/button-group.mdx` — Git blob `2067d3ae23d6b4b938fb4e9fa7b656d5e4ea655c`.
- Implementation/source files:
  - `src/components/ui/button-group.tsx` — Git blob `be0c3dfa450d21fc4658c1d10ef2b1214aeccec6`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
  - `src/components/ui/menu.tsx` — Git blob `f777b7dadcc4c2fc8929520c732906b45b24bc42`
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["tailwind-variants","cn","react-aria-components (Button/Menu/Popover primitives)","@heroicons/react (examples)"]
**defaults:** {"orientation":"horizontal","role":"group","width":"fit-content"}
**appearance:** Joined adjacent action controls with adjoining radii/borders removed, focus-visible child z layering; vertical variant changes to stacked controls. Optional ButtonGroupText adds a muted bordered text capsule.
**motion:** No group motion; child button state colors and menu popover fade/short directional slide come from their underlying components/utilities. No explicit duration or reduced-motion branch in group.
**interaction:** No group state, roving focus or selection. Child React Aria Buttons remain separate Tab stops; menu trigger opens a React Aria menu/popover.
**limitations:** ["Icon-only buttons in orientation/menu examples lack accessible names.","Menu example links all use href=#.","Group role has no accessible label in examples.","Direct-child styling can be broken by wrappers.","data-orientation is absent when orientation omitted despite horizontal style default."]
**flozioFit:** {"judgment":"candidate","context":"Small related action set or primary action with an adjacent secondary menu within a workflow.","avoid":"Label icon-only controls, use real menu actions, and do not imply radio/toolbar keyboard behavior."}
**tags:** ["action-group","horizontal-segmented-buttons","vertical-button-stack","joined-border-radius","context-label","menu-trigger","react-aria-button","focus-visible-layering","accessible-name-required","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/buttons/button-group/button-group-example.tsx`) — Git blob `35e06a4fffe10c82af6a7df2348689ed1e598d94`: Two adjacent secondary text actions, Down and Up.
  - **Orientation** (`src/components/examples/buttons/button-group/button-group-orientation-example.tsx`) — Git blob `5276d8a84c31d5044c04f3b568cb46e6a4ba3bee`: Vertical secondary speaker-wave and speaker-muted icon buttons; no accessible labels.
  - **Group with menu** (`src/components/examples/buttons/button-group/button-group-with-menu-example.tsx`) — Git blob `3e29c56e6b42cb943894c931a923984ab0454519`: Deploy action with ellipsis menu for redeploy/rollback/logs/settings; # hrefs and unnamed ellipsis trigger.
  - **Group with text** (`src/components/examples/buttons/button-group/button-group-with-text-example.tsx`) — Git blob `f2bd31c89003cfc66481cdc3695fa216a401bb36`: Muted bordered Deploy text capsule adjoined to outline Options button and chevron.

## Button (`button`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/buttons/button.mdx` — Git blob `f7d2753d53ca58fc63716d76a619623beaeb7e53`.
- Implementation/source files:
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
  - `src/components/ui/loader.tsx` — Git blob `ec32eb50c60dd6ed85e132110f8f489a54a6fd82`
  - `src/components/ui/progress-circle.tsx` — Git blob `51d450a7d6426729bc8a12a739586da96abce25c`
  - `src/components/ui/link.tsx` — Git blob `54ccab6e9a21b6bd0d58eaa18de97828ea5e91e8`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["react-aria-components","tailwind-variants","motion/react (render flavor)","Heroicons (examples)","local Loader/ProgressCircle/Link support"]
**defaults:** {"intent":"primary","size":"md","isCircle":false,"disabled":false,"pending":false}
**appearance:** Bordered token-colored button with hover/pressed overlays, focus-visible outline/ring and aligned icons; seven intent treatments, four text sizes, four square sizes, and optional full-radius shape.
**motion:** Base state colors change without explicit timing; render example scales 0.9 while pressed/1 released via Motion default transition; loaders loop (SVG spin 0.83333s, progress ring 1s cubic-bezier). No reduced-motion branch.
**interaction:** React Aria Button semantics and forwarded props; isPending prevents activation while retaining focus per docs. Link flavor retains anchor semantics. Touch-target pseudo-element on square variants expands to at least 44x44px.
**limitations:** ["isCircle only changes radius; text button remains pill-shaped.","Icon-only examples need accessible names.","Some visual sizes shrink at sm breakpoint.","Loader demos use fixed timers without cleanup and are not real async flows.","No reduced-motion behavior for motion/loaders."]
**flozioFit:** {"judgment":"candidate","context":"Clearly labeled action in a real product workflow, with pending state tied to real async work.","avoid":"Avoid decorative or fake async buttons and unnamed icon-only actions; use links for navigation."}
**tags:** ["action-button","react-aria","intent-variants","text-square-sizes","touch-target-44px","focus-visible-ring","pending-state","loader-motion","motion-pressed-scale","button-as-link-style","isCircle-rounding-only","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Basic** (`src/components/examples/buttons/button/button-basic-example.tsx`) — Git blob `30b88b199c30f68422a3192fe33da92699153aba`: Primary medium button with onPress alert.
  - **Disabled** (`src/components/examples/buttons/button/button-disabled-example.tsx`) — Git blob `d668bd3e036793c8b8616a38b63dc0767abec15e`: Default button with isDisabled.
  - **Intent** (`src/components/examples/buttons/button/button-intent-example.tsx`) — Git blob `188bf46edcc5f8448109546fb0f72e894cc21ae1`: Seven intent colors, each with gear icon and label.
  - **Shape** (`src/components/examples/buttons/button/button-shape-example.tsx`) — Git blob `ecbed7a2c5e36556be2e9c8a26efe40dfffbc30b`: isCircle applies full-radius corners to a text-width button; does not ensure a circle.
  - **Size** (`src/components/examples/buttons/button/button-size-example.tsx`) — Git blob `d12a5eb912aa119b9594d3965662bef891bc13b1`: Four text sizes and four square icon sizes separated by a rule; square controls use touch-target utility.
  - **With icon** (`src/components/examples/buttons/button/button-icon-example.tsx`) — Git blob `5515c0291fababb668a5dc653190e10156eb0787`: Danger intent gear icon plus Settings label.
  - **Pending** (`src/components/examples/buttons/button/button-pending-example.tsx`) — Git blob `2ba5bc1c5a31480008edbe9a4fe605e58041d10d`: 4.5-second pending state replaces plus with 1s looping ProgressCircle and Create with Creating.
  - **With loader** (`src/components/examples/buttons/button/button-loader-example.tsx`) — Git blob `02b93b08d1a987d60a4f2a76fc8f3a9e710dc32c`: Key -> 0.833s discrete SVG spinner -> check; labels change at 3s and reset at 6s.
  - **Link** (`src/components/examples/buttons/button/button-link-example.tsx`) — Git blob `51508ef9d162b6b7a36e1f7bb24ffe0ba0b1433b`: Primary button styles applied to React Aria Link navigating to Choicebox documentation.
  - **Render** (`src/components/examples/buttons/button/button-render-example.tsx`) — Git blob `157e7942a2cead848bbe6838c05cf0f9b25dcbfe`: React Aria render prop wraps Motion button; scales 0.9 pressed and 1 released.

## File Trigger (`file-trigger`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/buttons/file-trigger.mdx` — Git blob `4e1aa50e5f4fa968c4eaa20024acf4a160a7b99f`.
- Implementation/source files:
  - `src/components/ui/file-trigger.tsx` — Git blob `a77a77cebdb9d58e4fb2f478b582043f374f8650`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
  - `src/components/ui/loader.tsx` — Git blob `ec32eb50c60dd6ed85e132110f8f489a54a6fd82`
**dependencies:** ["react-aria-components","tailwind-variants","Heroicons","local Button and Loader"]
**defaults:** {"intent":"outline","size":"md","isCircle":false,"isDisabled":false,"isPending":false,"allowsMultiple":false}
**appearance:** Outline button with icon selected from camera/folder/paperclip props and caller/default browse copy; optional circle radius and Loader icon in visual pending state.
**motion:** Shared Loader SVG spins in 0.83333s discrete loop when shown. No reduced-motion branch or FileTrigger-specific motion.
**interaction:** React Aria/native picker provides file selection, keyboard, accepted type, folder/multiple/camera support. onSelect receives files. isPending is only used to replace icon and does not disable the primitive or nested Button.
**limitations:** ["isPending is spread to FileTriggerPrimitive and not passed to Button.isPending; docs claim pending disables interactions but source does not.","Default multiple copy says Browse a files.","Object URL avatar example is a local preview, not upload/persistence.","Circle radius does not enforce equal dimensions.","No file validation/upload behavior is provided."]
**flozioFit:** {"judgment":"candidate","context":"Real attachment/avatar file-selection workflow with clear accepted types, validation and upload state.","avoid":"Do not rely on isPending for disabling until corrected; do not imply local object URL has been uploaded."}
**tags:** ["file-picker-trigger","react-aria-file-trigger","native-picker","file-folder-multiple-camera","accepted-types","avatar-preview-object-url","pending-state-does-not-disable","spinner","circle-radius-only","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/buttons/file-trigger/file-trigger-example.tsx`) — Git blob `7dd3cae15bf7d007edca246daba898985583e92a`: Default paperclip outline action, Browse a file copy.
  - **Folder** (`src/components/examples/buttons/file-trigger/file-trigger-folder-example.tsx`) — Git blob `6371803c0896be8e34e3e3bc5843c360ec04ffb8`: acceptDirectory selects folder glyph and Browse label.
  - **Multiple** (`src/components/examples/buttons/file-trigger/file-trigger-multiple-example.tsx`) — Git blob `53171720c4cbaea821ae892b5b80788f41099961`: allowsMultiple and source copy Browse a files.
  - **Camera** (`src/components/examples/buttons/file-trigger/file-trigger-camera-example.tsx`) — Git blob `b103ce0d8aa2e7e59290b48027570a3f879a1e6c`: Environment camera prop selects camera glyph and Open a camera copy.
  - **Avatar** (`src/components/examples/buttons/file-trigger/file-trigger-avatar-example.tsx`) — Git blob `8e6bc63029a36a2525ad83573cc32787cf482635`: PNG/JPEG picker or DropZone creates object URL for Avatar preview; first match used; URL revoked during cleanup; hidden field stores URL text.
  - **Pending** (`src/components/examples/buttons/file-trigger/file-trigger-pending-example.tsx`) — Git blob `5f99285221c060d98c988ef1a3531520490af642`: 4.5s placeholder wait swaps copy/spinner, but component does not disable selection for pending.
  - **Circle** (`src/components/examples/buttons/file-trigger/file-trigger-circle-example.tsx`) — Git blob `c576f452ce1cdf5f6926a3d3d210c2fd6e161d4d`: Sets full-radius style while default text remains; not geometrically circular.
  - **Controlled** (`src/components/examples/buttons/file-trigger/file-trigger-controlled-example.tsx`) — Git blob `695efc7735debb4fac8475395348b455ad53d0f3`: onSelect displays selected file names in truncated Description; no upload/content read.
  - **Disabled** (`src/components/examples/buttons/file-trigger/file-trigger-disabled-example.tsx`) — Git blob `e820179afcef71f1bf75210d478568f17340be9d`: isDisabled passed to primitive and nested Button.

## Toggle Group (`toggle-group`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/buttons/toggle-group.mdx` — Git blob `bfeb22ab288dfec31c14ddd7e2ed5939c83a3522`.
- Implementation/source files:
  - `src/components/ui/toggle-group.tsx` — Git blob `0081b919c6ac7fcfb1634b73adedc0f4c57be3fa`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["react-aria-components","tailwind-variants","cn"]
**defaults:** {"selectionMode":"single","orientation":"horizontal","size":"md","isCircle":false}
**appearance:** Inset-ring capsule of React Aria toggle buttons; primary selected state, secondary hover/focus, focus-visible inset ring. Single mode uses small gaps; multiple mode joins edges; vertical orientation stacks. Eight text/square sizes.
**motion:** No animation, transition, or reduced-motion branch; state colors switch directly.
**interaction:** React Aria manages controlled/default selection, keyboard, focus and disabled behavior; context passes selection mode/orientation/size to items. Single and multiple supported.
**limitations:** ["Docs imply multiple items have no rounding, but source rounds the outside endpoints.","Square icon-only example toggles have no aria-label or text.","Examples do not name their groups.","No persistence or action side effects; consumer handles onSelectionChange."]
**flozioFit:** {"judgment":"candidate","context":"Compact date-range/view-mode choice or persistent settings with visible selected state.","avoid":"Use single selection only for mutually exclusive options; add accessible names to icon-only items; do not use for momentary actions."}
**tags:** ["toggle-controls","single-or-multiple-selection","orientation","selected-state","react-aria-keyboard","8-size-variants","square-icon-hitbox","accessible-name-required","documentation-radius-discrepancy","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/buttons/toggle-group/toggle-group-example.tsx`) — Git blob `43e6fff349149f853482ff5095ea6309f5579e8e`: Single date-range choice with 3d selected by default.
  - **Orientation** (`src/components/examples/buttons/toggle-group/toggle-group-orientation-example.tsx`) — Git blob `6544fe399b715fcb8c7855ac551fbedf50e38c33`: Three vertical stateful mode/notifications/translate controls with icon and text render-prop changes.
  - **Selection mode** (`src/components/examples/buttons/toggle-group/toggle-group-selection-example.tsx`) — Git blob `18080276180bb2dcd8c621b591e1f8301e36a1b7`: Five date ranges allow multiple selections; source still rounds group endpoints.
  - **Size** (`src/components/examples/buttons/toggle-group/toggle-group-size-example.tsx`) — Git blob `468dadff453a50ddb17670c86fd2dcef3ee02fb6`: Four rows of xs/sm/md/lg date-range options.
  - **Square size** (`src/components/examples/buttons/toggle-group/toggle-group-square-size-example.tsx`) — Git blob `1f02d64452bc02b737f21369f6b6305a5557ccee`: Four groups of four icon-only square toggles at sq-xs through sq-lg; no accessible labels.
  - **Controlled** (`src/components/examples/buttons/toggle-group/toggle-group-controlled-example.tsx`) — Git blob `a4026f721535fa4a4c6253f6bee434210eab6418`: Controlled Bold/Italic/Underline set with Bold selected; caption displays chosen IDs.
  - **Disabled** (`src/components/examples/buttons/toggle-group/toggle-group-disabled-example.tsx`) — Git blob `fade9b31d717bbd8e88bbf74656f228901b56127`: Entire single-selection date range group disabled through parent prop.

## Toggle (`toggle`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/buttons/toggle.mdx` — Git blob `cf385de65cda788acc31883f57741f4ab92473d4`.
- Implementation/source files:
  - `src/components/ui/toggle.tsx` — Git blob `68c416a2a4c99222d79505d7fbbe53e49222590a`
**dependencies:** ["react-aria-components","tailwind-variants","cn"]
**defaults:** {"intent":"plain","size":"md","isCircle":false,"isSelected":false}
**appearance:** Standalone selectable button with plain/outline styles, secondary selected state, icon color changes, visible focus ring, four text/four square sizes, optional rounded-full shape.
**motion:** No transition or animation; state styling changes directly. No reduced-motion branch.
**interaction:** React Aria ToggleButton supplies controlled/uncontrolled selection, keyboard and disabled semantics; render props expose isSelected to content.
**limitations:** ["isCircle only changes radius; does not force square dimensions.","Square icon-only example has no accessible name.","Shape example says Disabled when selected; this is not isDisabled.","No persistence or application state beyond selection."]
**flozioFit:** {"judgment":"candidate","context":"Persistent binary product setting with a clear selected state and real behavior.","avoid":"Use Button for momentary actions; label icon-only toggles and distinguish selected from disabled."}
**tags:** ["binary-toggle","react-aria-togglebutton","selected-state","outline-plain-intents","text-square-sizes","touch-target-44px","controlled-state","accessible-name-required","disabled-vs-selected-copy","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/buttons/toggle/toggle-example.tsx`) — Git blob `a1c2e8d9df60bb289644ef99daa8eda11723c23e`: Plain medium Pin/Unpin render-prop toggle.
  - **Intent** (`src/components/examples/buttons/toggle/toggle-intent-example.tsx`) — Git blob `e72cce3f69a35561cb6ad9a90fd47a64ab83f55e`: Outline and plain Pin/Unpin toggles shown adjacent.
  - **Size** (`src/components/examples/buttons/toggle/toggle-size-example.tsx`) — Git blob `202a8a99eb5f553831f79b186e84c9be5d429388`: Four icon sizes switch outline/solid hand icon, then four text sizes switch Pin/Unpin; icon-only lacks accessible names.
  - **Shape** (`src/components/examples/buttons/toggle/toggle-shape-example.tsx`) — Git blob `95d6e72a77684f98b022a75506ec9b152fee2272`: Rounded-full toggle changes Enabled/Disabled copy based on selected state; not actual disabled behavior.
  - **Controlled** (`src/components/examples/buttons/toggle/toggle-controlled-example.tsx`) — Git blob `3bb5c4c3c59f66193f333f6a21b57ae713e5af17`: Controlled false default with render copy Not selected/Select.
  - **Disabled** (`src/components/examples/buttons/toggle/toggle-disabled-example.tsx`) — Git blob `2c051eb6f7db5a1729a56fe93de11b5f67525439`: Plain text toggle disabled via React Aria prop.

## Menu (`menu`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/collections/menu.mdx` — Git blob `24eb6517ffd07b10da409f9953f52b23a1844a27`.
- Implementation/source files:
  - `src/components/ui/menu.tsx` — Git blob `f777b7dadcc4c2fc8929520c732906b45b24bc42`
  - `src/components/ui/dropdown.tsx` — Git blob `d65fd48a8fbf9ddcd7274a3a0aca1f8e1c6af13d`
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
**dependencies:** ["react-aria-components","cn","tailwind-variants","Heroicons","local Dropdown and Popover"]
**defaults:** {"trigger":"press","popoverPlacement":"bottom/start based on usage","menu":"scrollable overlay","itemTextValue":"inferred only for raw string children"}
**appearance:** Rounded overlay grid menu with scroll region, compact icon/check/label/shortcut/submenu columns; grouped sections, muted descriptions, selected checks, disabled opacity and danger/warning treatments.
**motion:** Popover CSS fade and placement-directed short slide on enter/exit; timing delegated to utilities. No menu-specific reduced-motion branch.
**interaction:** React Aria provides trigger, keyboard focus/typeahead, selection, submenu and disabled semantics; supports dynamic collections and MenuLoadMoreItem through underlying primitive. Optional single/multiple selection and controlled Popover props.
**limitations:** ["MenuLoadMoreItem is imported directly from React Aria and not exported by local menu source.","Several examples use placeholder hash links.","Infinite scroll example calls external SWAPI API.","Composed children may need explicit textValue for typeahead.","Section-level Center item uses textValue Cente."]
**flozioFit:** {"judgment":"candidate","context":"Contextual action/navigation/selection menu attached to a clearly labeled trigger.","avoid":"Use real links/actions; implement loading/error for long collections; preserve keyboard and search behavior."}
**tags:** ["context-menu","popover","actions-navigation-selection","submenu","single-multiple-selection","sections-separators-shortcuts","icons-descriptions","danger-warning-intents","typeahead-textvalue","infinite-scroll-external-api","source-only-autocomplete-example","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Basic** (`src/components/examples/collections/menu/menu-basic-example.tsx`) — Git blob `56554b4c332a8bfd8a1ab4be0dc4dcdc8dadcac2`: Open button reveals Inbox/Sent/New Message in bottom popover.
  - **Submenu** (`src/components/examples/collections/menu/menu-sub-example.tsx`) — Git blob `5882e112d67d8364216922dbd38207f596202d15`: Nested Settings/Privacy/Advanced submenus up to four levels with dividers.
  - **Danger** (`src/components/examples/collections/menu/menu-danger-example.tsx`) — Git blob `a69b9075d06bee329c1cbd7f8b166b0c56689c60`: View/Edit then danger-styled Delete row with trash icon.
  - **With icon** (`src/components/examples/collections/menu/menu-with-icon-example.tsx`) — Git blob `6a250db21780352cff3609c91b3c2952965c6857`: Profile avatar menu with header, action groups, theme submenu and placeholder hash links.
  - **Dynamic** (`src/components/examples/collections/menu/menu-dynamic-example.tsx`) — Git blob `d0204f1df7cd0a7a2b06306297f81c519a922e1c`: Ten category items generated from array through render-function collection.
  - **Asynchronous loading** (`src/components/examples/collections/menu/menu-infinite-scroll-example.tsx`) — Git blob `68d12e1d37f46bf91811c290b796761b5a0d2531`: useAsyncList fetches Star Wars API pages; MenuLoadMoreItem sentinel loads more and shows ProgressCircle.
  - **Menu item description** (`src/components/examples/collections/menu/menu-item-description-example.tsx`) — Git blob `c25541f7f5acc82354bf76736ddb975abf1d24b1`: Five role entries combine gear icon, label and muted description.
  - **Section menu** (`src/components/examples/collections/menu/menu-section-example.tsx`) — Git blob `ca764dd199775e9aef5202cd3c3896dfa16e292a`: Ten city sections contain nested landmark collections.
  - **Section-level selection** (`src/components/examples/collections/menu/menu-section-level-selection.tsx`) — Git blob `6050d199f28bfe54a7b614900f2933e5740ed536`: Action section, controlled multiple text styles and single alignment; Center textValue typo Cente.
  - **With arrow** (`src/components/examples/collections/menu/menu-with-arrow-example.tsx`) — Git blob `631374b7bc1e809efda552eb3b7f7ff1930c98c2`: Profile menu opens above with arrow, account header, shortcuts and placeholders.
  - **Multiple** (`src/components/examples/collections/menu/multiple-menu-example.tsx`) — Git blob `2ba4ac5dd2d1ebefe5ffc1cee3384e1340b510ab`: Controlled seven-option streaming-preference list; Auto-Play Videos selected.
  - **Single menu** (`src/components/examples/collections/menu/single-menu-example.tsx`) — Git blob `48e531782705679c4ecef35df5a714e321817eb0`: Controlled menu of 22 placements changes popover placement; bottom initially selected.
  - **Disabled** (`src/components/examples/collections/menu/menu-disabled-example.tsx`) — Git blob `a1937fe64942bde6e088a2c6abffb7541d613407`: View/Edit with Generate Short URL disabled.

## List Box (`list-box`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/collections/list-box.mdx` — Git blob `32ecb544a8d49e1e5405237214f3754d2046673b`.
- Implementation/source files:
  - `src/components/ui/list-box.tsx` — Git blob `1f4616ec264c5befa0628b2f85f0293f79587376`
  - `src/components/ui/dropdown.tsx` — Git blob `d65fd48a8fbf9ddcd7274a3a0aca1f8e1c6af13d`
  - `src/components/ui/progress-circle.tsx` — Git blob `51d450a7d6426729bc8a12a739586da96abce25c`
**dependencies:** ["react-aria-components","react-stately","cn","local Dropdown styles","local ProgressCircle"]
**defaults:** {"minWidth":"14rem","maxHeight":"24rem","selectionMode":"single unless configured","textValue":"inferred only for raw string children"}
**appearance:** Scrollable bordered rounded list with two-column item rows, selected checks, optional drag handles, descriptions, disabled styling and grouped sections.
**motion:** No custom list animation or reduced-motion branch. Infinite-load example uses a 1s indeterminate ProgressCircle loop; drag interaction is delegated to React Aria.
**interaction:** React Aria supplies listbox semantics, keyboard/focus, selection, disabled keys and optional drag/drop; consumer owns collection state, pagination and persistence.
**limitations:** ["Infinite-scroll flavor fetches external PokeAPI and has no explicit error UI.","Drag/drop state is local to the demo and must be persisted by consumers.","Use stable item IDs and explicit textValue for composed content where typeahead needs a reliable label.","No local selection or data-management state."]
**flozioFit:** {"judgment":"candidate","context":"Medium-length option lists with descriptions, sections, selection or reorder behavior.","avoid":"Use a searchable combobox for large/filterable sets and a table/grid for dense records; persist real selection and order."}
**tags:** ["selectable-list","single-multiple-selection","sections","descriptions","disabled-items","drag-and-drop","reorder","infinite-scroll","react-aria-keyboard","external-api-example","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/collections/list-box/list-box-example.tsx`) — Git blob `8eb6fb9d1dd649b141a7b6cfbc512a945ae58bc2`: Single-select list of five bands, no initial selected key.
  - **Multiple selection** (`src/components/examples/collections/list-box/list-box-multiple-example.tsx`) — Git blob `64388839c2960c901164758a8ef7b9955ca97b93`: Controlled seven-fruit list with Orange initially selected and selected-key caption.
  - **Description** (`src/components/examples/collections/list-box/list-box-description-example.tsx`) — Git blob `e2b3e1d02ad5a001d8295f0b099965afc7bb95da`: Five roles with bold labels and muted permissions; Admin initially selected.
  - **Section** (`src/components/examples/collections/list-box/list-box-section-example.tsx`) — Git blob `adb34a49b797365d2f09564c6b92d952f1f1f61d`: Multiple-select albums grouped into ten band sections.
  - **Drag and drop** (`src/components/examples/collections/list-box/list-box-rearrange-example.tsx`) — Git blob `634dd66c9a657b323f95bb083993e9c68e92e494`: useListData and useDragAndDrop reorder bands before/after drop position and export text/plain item names.
  - **Infinite scrolling** (`src/components/examples/collections/list-box/list-box-infinite-scroll-example.tsx`) — Git blob `9658d79264c94628ae49493975ef2aee163121ef`: Single-select PokeAPI pages with load-more sentinel and looping indeterminate ring; no explicit error UI.
  - **Controlled** (`src/components/examples/collections/list-box/list-box-controlled-example.tsx`) — Git blob `22fc333d62310226fb10e31ca9453e4f3125c91a`: Controlled single-select seven-fruit list with Apple selected and selected-key caption.
  - **Disabled** (`src/components/examples/collections/list-box/list-box-disabled-example.tsx`) — Git blob `09217247a056d72d1b74e01c6ba4cda64a45f93d`: Seven-fruit multiselect disables keys 2-5: Banana, Orange, Strawberry and Grapes.

## Tag Group (`tag-group`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/collections/tag-group.mdx` — Git blob `351cf375f9170e35a918f9ca6e5342b637395127`.
- Implementation/source files:
  - `src/components/ui/tag-group.tsx` — Git blob `fc995496ffb7bd2e34de9ff35b3aea70804278bf`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
**dependencies:** ["react-aria-components","react-stately/useListData","Heroicons","cn","tailwind-variants","local Field components"]
**defaults:** {"layout":"flex-wrap with 0.25rem gap","tagShape":"rounded-full","textValue":"inferred only for raw string children","selectionMode":"provided by React Aria; docs example uses multiple"}
**appearance:** Compact ring-bordered pill chips with selected primary-subtle treatment, disabled fade, link hover styling and optional X-in-circle remove button; group label stacks above wrapped rows.
**motion:** No custom animation, transition or reduced-motion branch; wrapping is the only responsive behavior.
**interaction:** React Aria provides collection semantics, focus/keyboard, selection, disabled keys, links and remove affordances; consumer owns onRemove, routing and persistence.
**limitations:** ["No text entry or filtering; this is not a complete token-input control.","Link example uses placeholder href=\u0027#\u0027 values.","Controlled example accessible name is misspelled Fruite.","Disabled example\u0027s per-tag isDisabled={item.available} predicate is inverted versus its disabledKeys example.","Composed children may need explicit textValue."]
**flozioFit:** {"judgment":"candidate","context":"Compact removable filter or selected-entity chips representing real persistent criteria.","avoid":"Pair large collections with a search/entry control; replace placeholder destinations and fix the disabled predicate."}
**tags:** ["tag-group","wrapped-chips","multiple-selection","remove-selected","disabled-items","link-actions","placeholder-links","aria-label-typo","inverted-disabled-example","react-aria-keyboard","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/collections/tag-group/tag-group-example.tsx`) — Git blob `520586e886b0a3c56be4beaa8d070e4cda95c4ad`: Four Android-brand tags under label; multiple selection, none initially selected.
  - **With remove button** (`src/components/examples/collections/tag-group/tag-group-with-remove-example.tsx`) — Git blob `1259fe41a44141617ec7e9e51f089fab526a5f11`: Ten car-brand chips; X removes selected items from local useListData.
  - **Controlled** (`src/components/examples/collections/tag-group/tag-group-controlled-example.tsx`) — Git blob `11ce9ac2607df522aa6c3de8f091418bcdfd7e73`: Controlled fruit selection with selected keys displayed; aria-label typo Fruite.
  - **Links** (`src/components/examples/collections/tag-group/tag-group-href-example.tsx`) — Git blob `84c8ae6498ebd4e92d13c0d5070416d3753d09b9`: Three article chips use href='#' placeholders; docs recommend onAction for client routing.
  - **Disabled** (`src/components/examples/collections/tag-group/tag-group-disabled-example.tsx`) — Git blob `0cd9f09398c9076d65fa938f912cbc93ec3dd79a`: Compares disabledKeys with per-tag isDisabled; per-tag availability predicate is inverted.

## Table (`table`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/collections/table.mdx` — Git blob `c3eb83ba9a5f5419d511d6e88c7bfb274e64bede`.
- Implementation/source files:
  - `src/components/ui/table.tsx` — Git blob `3b4964abee448c6aa0927e502b8882ef9630893d`
  - `src/components/ui/checkbox.tsx` — Git blob `158f5bbd29015f8b413dfce1d2e30750e945aba7`
  - `src/components/ui/card.tsx` — Git blob `1fdd9c6938ee13eb46ad189e8a7792b59c763294`
**dependencies:** ["react-aria-components/Table","react-aria-components/Autocomplete","react-stately","Heroicons","local Checkbox, Card, Badge, Menu, SearchField, Loader, ProgressCircle"]
**defaults:** {"bleed":false,"grid":false,"striped":false,"allowResize":false,"horizontalOverflow":true,"cellText":"nowrap","selectionAndSort":"delegated to React Aria"}
**appearance:** Compact full-width table with horizontal scrolling, subtle row dividers, optional striped/grid styles, selection states, sortable header chevrons, resizable columns and hierarchical row indentation/chevrons. Default empty state is a tall decorative outlined-icon cluster.
**motion:** Sortable-header and tree chevrons rotate with 200ms transitions; no reduced-motion branch. Other interaction motion is delegated to React Aria and browser behavior.
**interaction:** React Aria provides table semantics, keyboard/focus, sorting, selection, tree rows, resizing and optional DnD; autocomplete filtering, pagination and persistence are compositions owned by the consumer.
**limitations:** ["Table preserves nowrap cells and relies on horizontal scrolling at narrow widths.","Bulk example selects rows but implements no bulk action.","Several example row menus are inert; icon-only triggers can lack accessible names.","Network examples use external SWAPI and lack explicit error UI.","Default empty art is aria-hidden; provide meaningful empty-state text.","Persist sort/data/selection/order/column widths as required by the product."]
**flozioFit:** {"judgment":"candidate","context":"Operational collections where users compare records, search, sort, select, inspect hierarchy or reorder items.","avoid":"Use a simpler list/card pattern where narrow screens or few fields make horizontal comparison cumbersome."}
**tags:** ["data-table","sorting","search-filter-composition","multiple-row-selection","row-expansion-tree","column-resizing","drag-reorder","infinite-scroll","horizontal-overflow-mobile","empty-state","external-api-examples","no-reduced-motion","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/collections/table/table-example.tsx`) — Git blob `34e08f2fbb2c665ee0dd3380811e21718baeba2a`: Products rows show currency/stock and inert View/Edit/Delete menus.
  - **Searchable** (`src/components/examples/collections/table/table-with-autocomplete-example.tsx`) — Git blob `845b1a3e374f698513b251fb638f100bdfc252d2`: Ten users filtered by case-insensitive contains; matching values are marked; icon-only row menu lacks accessible name.
  - **Expandable rows** (`src/components/examples/collections/table/table-expandable-example.tsx`) — Git blob `ac75feed1bd6d524f73fad2c061d06ceccd4046b`: Project tree rows with nested tasks, status badges and action menus; Autocomplete wrapper has no search field/filter here.
  - **Bulk actions** (`src/components/examples/collections/table/table-bulk-example.tsx`) — Git blob `c44ca34653e0ee5d5ff0cc34b1801fcf9c92aac3`: Controlled multi-row book selection displays selected IDs; no bulk action is implemented.
  - **Drag and drop** (`src/components/examples/collections/table/table-drag-example.tsx`) — Git blob `dc8c01579e2ebb529809b45f8a5f4824f183e070`: Seven movie rows reorder locally before/after drop target and export names as text/plain.
  - **Sorting** (`src/components/examples/collections/table/table-sorting-example.tsx`) — Git blob `ef1b1985e9e0431facdbee1ee8e6f697a54a9a64`: Fetches SWAPI films; sortable title/director/release-date columns use useAsyncList; no explicit error UI.
  - **Resizable** (`src/components/examples/collections/table/table-resize-example.tsx`) — Git blob `4c2dac1f78204eae43662a59fa58e3062fd0f1bb`: Vocalist table enables resizing on Name, Email and Band columns only; no width persistence.
  - **Infinite scrolling** (`src/components/examples/collections/table/table-infinite-scroll-example.tsx`) — Git blob `5f589094f731d40841423c253f7a6319f11b7a42`: Fixed-height resizable people table with sticky header and load-more spinner over SWAPI pages; no explicit error UI.

## Tree (`tree`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/collections/tree.mdx` — Git blob `7d2146b3507b70031b0d43fb255977557aa94a86`.
- Implementation/source files:
  - `src/components/ui/tree.tsx` — Git blob `73881c5a94ee33a5990b01c92d40439cd3fc9644`
  - `src/components/ui/checkbox.tsx` — Git blob `158f5bbd29015f8b413dfce1d2e30750e945aba7`
  - `src/components/ui/progress-circle.tsx` — Git blob `51d450a7d6426729bc8a12a739586da96abce25c`
**dependencies:** ["react-aria-components/Tree","react-stately","Heroicons","local Checkbox and ProgressCircle"]
**defaults:** {"layout":"vertical flex with 0.5rem gaps and overflow auto","selectionMode":"single unless configured","indentation":"20px per nesting level","expandIndicator":"right chevron rotates 90 degrees"}
**appearance:** Nested rounded rows with repeated vertical indentation guides, labels/icons, parent chevrons, leaf spacers, selected/focus primary-subtle treatment, optional selection checkboxes and disabled fade.
**motion:** Expansion chevron rotates 90 degrees over 200ms ease-in-out; no reduced-motion branch. Indeterminate loading ring loops at 1s in shared ProgressCircle.
**interaction:** React Aria provides tree semantics, keyboard/focus, expansion, selection, disabled behavior and DnD hooks; consumer manages data persistence and validates moves.
**limitations:** ["Base tree does not define a fixed height; scrolling depends on the consumer\u0027s host constraints.","Infinite-scroll demo calls PokÃƒÂ©mon and SWAPI endpoints and has no explicit error UI.","DnD demo mutates local useTreeData only and does not prevent invalid hierarchy moves.","File/folder icons and file browsing behavior are example-specific, not a shipped file manager."]
**flozioFit:** {"judgment":"candidate","context":"Real nested project/resource navigation or workflow breakdowns with meaningful parent-child structure.","avoid":"Use a flat list or table for flat records; keep nesting modest and persist validated move operations."}
**tags:** ["hierarchical-tree","nested-rows","expand-collapse","multiple-selection","keyboard-navigation","drag-reorder-and-reparent","folder-file-icons","infinite-scroll","external-api-examples","indented-guide-lines","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/collections/tree/tree-example.tsx`) — Git blob `1acf7a628a4b7bebe25a4f2ffed26af54027c43d`: Company workspace tree spanning departments, projects, clients, legal and resources.
  - **Multiple selection** (`src/components/examples/collections/tree/tree-multiple-example.tsx`) — Git blob `76f6f7ce7534ae601e567fbb30933856bf84f81c`: Path-ID recursive file hierarchy enables multiple selection; rows are text only.
  - **Like a folder tree** (`src/components/examples/collections/tree/tree-folder-example.tsx`) — Git blob `e1146a95bd0fe1bbbcbb09c9dc28d5656a9dba7d`: File hierarchy switches folder/open-folder icons and uses file-extension-specific leaf icons.
  - **Infinite scrolling** (`src/components/examples/collections/tree/tree-infinite-scroll-example.tsx`) — Git blob `e85d54cb96435cf992812efab36694d0ef7490b6`: Separate PokÃƒÂ©mon and Star Wars roots page external API records and show per-branch looping ring loaders; no error UI.
  - **Drag and drop** (`src/components/examples/collections/tree/tree-drag-example.tsx`) — Git blob `2df5f5c990a4c4c2c417a9425875ec8a45d14157`: Nested file tree supports before/after/on moves; dropping on a node appends children and text/plain exports names.

## Virtualizer (`virtualizer`)

- Kind/status: `docs:component` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/collections/virtualizer.mdx` — Git blob `9e4c99e1954b8ddd95b517294cef15cf3c34e9b8`.
- Implementation/source files:
  - `package.json` — Git blob `c22e14990b6e0915030cf4557592d4a725676360`
  - `package-lock.json` — Git blob `7134088b56aa25b8559ff7023b2ee9aa727d43a8`
**dependencies:** ["react-aria-components@1.22.1 (Apache-2.0)","React Aria Virtualizer, ListLayout and TableLayout; no local Intent UI wrapper"]
**defaults:** {"shouldObserveItemSize":false,"listOrientation":"vertical","listGap":0,"listPadding":0,"fixedOrEstimatedRowSize":"consumer-configured"}
**appearance:** No independent visual theme; lays out visible collection views using ListLayout or TableLayout inside the selected collection's own styling.
**motion:** Native scrolling with virtual view reuse; no custom animation or reduced-motion branch.
**interaction:** Upstream React Aria renderer/layout virtualizes visible DOM views while preserving the wrapped collection's selection and keyboard behavior; search, filtering and data source remain consumer compositions.
**limitations:** ["Requires constrained scrolling viewport and explicit layout sizing for reliable geometry.","Virtualizer presentation wrappers interrupt parent grid/flex/gap/subgrid styling; item-level layout fixes are needed.","Use stable IDs/textValue and match layout orientation to keyboard direction.","Small collections may not justify layout and measurement complexity.","Exact package 1.22.1 implementation source is not pinned locally; current upstream main source was consulted."]
**flozioFit:** {"judgment":"conditional","context":"Large searchable selectors, long resource/task lists or data tables that need a bounded viewport.","avoid":"Do not use for small collections or as a substitute for a clear information hierarchy."}
**tags:** ["virtualized-collection","large-list","visible-dom-window","reusable-views","list-layout","table-layout","select","combobox-filtering","row-measurement","scroll-viewport-required","layout-wrapper-constraints","upstream-dependency","exact-dependency-source-unpinned","source-reviewed","not-live-verified","docs-only"]
**Published flavors and example differences:**
  - **ListBox** (`src/components/examples/collections/virtualizer/list-box-virtualizer-example.tsx`) — Git blob `a12e94d4b6cca64ef6921f24c8077a3dcb507bfc`: 5,000 multiple-select items at 36px rows with 4px gap/padding and optional check-column subgrid.
  - **GridList** (`src/components/examples/collections/virtualizer/grid-list-virtualizer-example.tsx`) — Git blob `14de00e54194fc4335455401c55286cff1046b8f`: 5,000 multiple-select stacked items at 45px rows with item-level bottom borders.
  - **Table** (`src/components/examples/collections/virtualizer/table-virtualizer-example.tsx`) — Git blob `7f9a40656dd5f8810333576641383865851b43a1`: 2,000 products with TableLayout, 41px rows, explicit columns and synchronized header/body; bypasses local Table wrapper.
  - **Select** (`src/components/examples/collections/virtualizer/select-virtualizer-example.tsx`) — Git blob `fd274f32116b4fffc4544b9b8e594f33ad0cbd41`: Select popover retains its trigger and wraps a 5,000-item ListBox with 36px rows.
  - **ComboBox** (`src/components/examples/collections/virtualizer/combo-box-virtualizer-example.tsx`) — Git blob `d796d871d91150070cbb9cc92c9ae1a262c03f9e`: 5,000-item searchable ComboBox filters the collection before the 36px-row ListLayout viewport.

## Grid List (`grid-list`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/collections/grid-list.mdx` — Git blob `c7959ade0b9365d45437e730fc4ba25f3b807992`.
- Implementation/source files:
  - `src/components/ui/grid-list.tsx` — Git blob `87440bd1747d6829bbb95ee797b9be79c26545bc`
  - `src/components/ui/checkbox.tsx` — Git blob `158f5bbd29015f8b413dfce1d2e30750e945aba7`
  - `src/components/ui/progress-circle.tsx` — Git blob `51d450a7d6426729bc8a12a739586da96abce25c`
**dependencies:** ["react-aria-components/GridList","react-aria-components/useDragAndDrop","react-stately","Heroicons (example sections)","local Checkbox and ProgressCircle"]
**defaults:** {"layout":"vertical stacked rows","container":"rounded-lg bordered with row dividers","selectionMode":"provided by React Aria","textValue":"inferred only for string child"}
**appearance:** Stacked, not multi-column: compact rounded list rows in a divided bordered surface; hover/selected accent fills, optional selection checkbox and DnD grip, grouped section headers, optional start/spacer/label/description slots.
**motion:** No custom transition or reduced-motion branch. During drag, rows fade to 70% opacity and cursor changes; shared ProgressCircle spins for infinite-load example.
**interaction:** React Aria provides collection, focus/keyboard, selection, disabled state, drag/drop and load-more; consumer owns data, persistence, insert validation and item identity.
**limitations:** ["Despite name, GridList is a vertical list, not a tile grid.","Cross-list demo creates random IDs from external text payload and does not persist or validate imported content.","Infinite-scroll demo calls SWAPI and has no error UI.","Section data includes avatar/repository metadata that is not rendered.","Anatomy snippet has malformed closing component tag \u003c/GridList.Item\u003e."]
**flozioFit:** {"judgment":"candidate","context":"Selectable or reorderable medium-sized collections such as workflow stages, resources or team/project options.","avoid":"Use Table for aligned multi-field data and a genuine tile grid for visual assets."}
**tags:** ["stacked-grid-list","selectable-rows","multiple-selection","disabled-items","sections","two-sided-row-content","drag-reorder","cross-list-drop","infinite-scroll","empty-state","external-api-example","malformed-doc-snippet","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/collections/grid-list/grid-list-example.tsx`) — Git blob `a834f8996d9f719c1568693dff9f5726ddcb0a1a`: Single-select six-band list with no initial selection.
  - **Multiple selection** (`src/components/examples/collections/grid-list/grid-list-multiple-example.tsx`) — Git blob `f9dd06c07e6fded8be3ae6483e5d92f6059f289e`: Five bands support multiselection without a controlled caption.
  - **Controlled** (`src/components/examples/collections/grid-list/grid-list-controlled-example.tsx`) — Git blob `61077573ec658c8ea5d29f33618dfa18f2e52ee7`: Controlled multi-selection of five bands displays selected IDs.
  - **Disabled** (`src/components/examples/collections/grid-list/grid-list-disabled-example.tsx`) — Git blob `181cd61bd594ca034aace35226cc1825ce92c478`: IDs 2 and 5 (Led Zeppelin and Rolling Stones) are individually disabled.
  - **Drag and drop** (`src/components/examples/collections/grid-list/grid-list-drag-example.tsx`) — Git blob `2e4fc716b44a700597ed0fad98088fc2602a8c98`: Eight-band list reorders locally before/after and exports band names as text/plain.
  - **Dragging between items** (`src/components/examples/collections/grid-list/grid-list-drag-between-item-example.tsx`) — Git blob `4928cc825b17c3a752d87703350dee1980335396`: Three lists demonstrate reorder, cross-list text insertion before/after with random IDs, and custom empty state; no on-drop insertion branch.
  - **Render empty state** (`src/components/examples/collections/grid-list/grid-list-render-empty-state-example.tsx`) — Git blob `3f157c827ff4e79c08bbc92d184f19a370ace8ee`: Empty selectable list displays padded No bands selected copy.
  - **Infinite scrolling** (`src/components/examples/collections/grid-list/grid-list-infinite-scroll-example.tsx`) — Git blob `9d1c2d71c705f54423d81c6161ccf54d41a5ef43`: Scroll container loads Star Wars people from SWAPI with a looping ring; no explicit error UI.
  - **Section** (`src/components/examples/collections/grid-list/grid-list-section-example.tsx`) — Git blob `7921f3056a7c7639d304bb1e8c5d00cfbd5080f0`: Single-select server sections show site/domain left and status dot/text right; avatar/repo fixture fields are unused.

## Autocomplete (`autocomplete`)

- Kind/status: `docs:component` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/collections/autocomplete.mdx` — Git blob `6d89de1884a85b38249246cdd71a2de3f271f536`.
- Implementation/source files:
  - `package.json` — Git blob `c22e14990b6e0915030cf4557592d4a725676360`
  - `package-lock.json` — Git blob `7134088b56aa25b8559ff7023b2ee9aa727d43a8`
  - `src/components/ui/select.tsx` — Git blob `43170e81e36dd655a712a8fdba309591c8ab067f`
  - `src/components/ui/textarea.tsx` — Git blob `3ec403c745b08d5b745faf08734f98e5ea0edc3d`
  - `src/components/ui/text-field.tsx` — Git blob `ecb7b07ff1e6c602b26e34e59592b5e78e884ec4`
  - `src/components/ui/search-field.tsx` — Git blob `138daf74a09d93bc4a5f97aad18ce10aff982688`
**dependencies:** ["react-aria-components@1.22.1 (Apache-2.0)","React Aria Autocomplete/useFilter","composition-specific Select, Menu, Textarea, SearchField, Table and Popover"]
**defaults:** {"component":"no standalone visual component; behavior is composed with collection and input","filter":"consumer-supplied or useFilter matcher","motion":"inherited from surrounding collection/popover only"}
**appearance:** No independent visual form. Search input and filtered result collection retain their composed component styling; menu, select popover, mention menu and table can use different layouts.
**motion:** No Autocomplete-specific motion or reduced-motion branch; overlay motion belongs to the composed Menu/Popover.
**interaction:** React Aria shares input/filter state with collection descendants; consumer supplies matching, stable text values, results, selection/action behavior and any custom caret anchoring.
**limitations:** ["Behavior is not a complete input, popup or collection component.","Exact resolved React Aria 1.22.1 implementation source is not pinned locally; official upstream main implementation was consulted.","Table highlighting uses simple lowercased substring indexing and notes that matching could improve.","Textarea mention is triggered by @ followed by a no-space token; trigger semantics are not generalized."]
**flozioFit:** {"judgment":"candidate","context":"Searchable project/resource selectors, filtered contextual actions, or meaningful @mentions in comments.","avoid":"Do not add it as decoration; provide real entity matching, stable IDs and a useful no-results state."}
**tags:** ["autocomplete-behavior","collection-filtering","contains-filter","starts-with-filter","menu-search","select-search","textarea-mentions","table-search","caret-anchored-popup","controlled-input","upstream-dependency","exact-dependency-source-unpinned","source-reviewed","not-live-verified","docs-only"]
**Published flavors and example differences:**
  - **Menu** (`src/components/examples/collections/menu/autocomplete-menu-example.tsx`) — Git blob `dd99d6c2d1b644d69c991e265103ee9db8d2dacd`: Searches grouped action menu using explicit textValue aliases and a no-result state; composes React Aria primitives directly.
  - **Select** (`src/components/examples/pickers/select/select-searchable-example.tsx`) — Git blob `0e2716bcd17082756595c06185a30d2fb8832f36`: Base-sensitive contains filter searches 19 languages in an autofocus Select popover ListBox.
  - **Textarea** (`src/components/examples/forms/textarea/textarea-autocomplete-example.tsx`) — Git blob `5b4d632728b8a666239e634d7c376dfc709f5e27`: Caret-anchored @mention menu filters 25 usernames by startsWith; selection replaces token and restores caret.
  - **Table** (`src/components/examples/collections/table/table-with-autocomplete-example.tsx`) — Git blob `845b1a3e374f698513b251fb638f100bdfc252d2`: Base-sensitive contains filter searches users across name/email/role/status and marks matching substring.

## Choice Box (`choice-box`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/collections/choice-box.mdx` — Git blob `ddd41a120b8abb9c33a3982723f692924a5d34e3`.
- Implementation/source files:
  - `src/components/ui/choice-box.tsx` — Git blob `80e9a57ef7f561c1ecbb7d1a3347837dd38bf9a4`
  - `src/components/ui/checkbox.tsx` — Git blob `158f5bbd29015f8b413dfce1d2e30750e945aba7`
  - `src/components/icons/brand-laravel-icon.tsx` — Git blob `d4af5cc8fcce35cbbb8a4dc183c1f43c44806024`
  - `src/components/icons/brand-reactjs-icon.tsx` — Git blob `2c7f34f7adf3370b0fa86fec9a98cb74f09d328f`
  - `src/components/icons/brand-typescript-icon.tsx` — Git blob `6987863fef8f81e335b24a676de490202b297ad4`
**dependencies:** ["react-aria-components GridList/Text","tailwind-variants","cn","local Checkbox","three local brand SVG icons"]
**defaults:** {"selectionMode":"single","columns":1,"gap":0,"isReadOnly":false,"textValue":"inferred only from string children"}
**appearance:** Selectable inset-ring cards with label/description, optional leading icon/avatar, selected primary-subtle fill, disabled fade; zero-gap one-column mode visually joins cards, while 2-6 column layouts start at sm. Multiple selection adds trailing checkbox.
**motion:** Direct selection/focus styling, no custom animation or reduced-motion branch.
**interaction:** React Aria GridList supplies collection, keyboard/focus, selection and disabled behavior; component defaults single-select and supports multiple selection and responsive columns/gaps.
**limitations:** ["isReadOnly is consumed for styling but not forwarded to GridList, so it does not disable interaction.","Single selection has no visible radio glyph; selected state is conveyed by card styling.","label/description props and composed children do not auto-generate textValue; provide an explicit value for predictable collection text.","Choice cards do not implement pricing, billing, validation or side effects."]
**flozioFit:** {"judgment":"candidate","context":"Small meaningful package/mode/workflow option sets where descriptions clarify the choice.","avoid":"Use multiple selection only for independent options; avoid implying unavailable plans or capabilities."}
**tags:** ["selectable-option-cards","single-multiple-selection","description","leading-icons","columns-1-to-6","responsive-grid","disabled-options","controlled-selection","readonly-styling-only","textvalue-required-for-composed-cards","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/collections/choicebox/choicebox-example.tsx`) — Git blob `2b1049eefe10893edc44937d23526d3f2845bfcb`: Four tier cards with labels/descriptions; multiple mode explicitly enabled and no initial selection.
  - **Multiple selection** (`src/components/examples/collections/choicebox/choicebox-multiple-selection-example.tsx`) — Git blob `f60bbd35312082191c4793f88b4f267840f7bc55`: Four package-size cards in uncontrolled multiple mode.
  - **Columns and gap** (`src/components/examples/collections/choicebox/choicebox-columns-example.tsx`) — Git blob `2143de54a803a81a9e5eae8f3f7ef91837ef71d0`: Six price cards in two responsive columns with gap 2 and explicit label/description textValue.
  - **Icons** (`src/components/examples/collections/choicebox/choicebox-icon-example.tsx`) — Git blob `c402ae61deb863c40514b2b12dececc977cac7e5`: Laravel/React/TypeScript brand icons with descriptions; Laravel and React selected by default.
  - **Controlled** (`src/components/examples/collections/choicebox/choicebox-controlled-example.tsx`) — Git blob `4b6accb34569f40cf470b3d5f6cca7c04e21db83`: Controlled multiple package selection starts with Small and displays selected IDs.
  - **Disabled** (`src/components/examples/collections/choicebox/choicebox-disabled-example.tsx`) — Git blob `e4c1f47bcc7dc35a1cabe74ac8e63045669e9e35`: Small and Large package cards disabled; collection textValue is item ID rather than label.

## Dropdown (`dropdown`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/collections/dropdown.mdx` — Git blob `128cee5a292816019cb0f34bf8cb26d3750fd69f`.
- Implementation/source files:
  - `src/components/ui/dropdown.tsx` — Git blob `d65fd48a8fbf9ddcd7274a3a0aca1f8e1c6af13d`
  - `src/components/ui/keyboard.tsx` — Git blob `3210c1f3e067c9964eec4536e287a1995d443d69`
**dependencies:** ["react-aria-components ListBox/Separator/Text/Collection","Heroicons CheckIcon","tailwind-variants","local Keyboard component"]
**defaults:** {"textValue":"inferred only from string item children","shortcutVisibility":"lg and wider","orientation":"horizontal separator"}
**appearance:** Shared compact collection rows with icon/avatar, label, description, selected check, keyboard hint, danger/warning intent, section header and divider slots; responsive text/icon sizing and forced-color focus treatments.
**motion:** No animation or reduced-motion branch; hover, focus, selected and disabled styles change directly.
**interaction:** React Aria ListBox primitives supply semantics, focus, selection, keyboard and disabled behavior. DropdownKeyboard is only a visual hint; no trigger, overlay or shortcut binding is included.
**limitations:** ["Not a complete dropdown menu or standalone overlay; use inside a real collection/trigger composition.","Composed child content should set explicit textValue for predictable typeahead.","Keyboard hint does not register or execute a shortcut.","No docs-linked standalone examples; related use cases are owned by Menu, Select, ComboBox, ListBox and CommandMenu."]
**flozioFit:** {"judgment":"conditional","context":"Shared visual row/section vocabulary inside contextual menus, selectors or command collections.","avoid":"Do not select as a standalone page pattern; it has no trigger, overlay or complete data/action behavior."}
**tags:** ["shared-dropdown-item","collection-adapter","selected-check","icons-descriptions-shortcuts","danger-warning-intents","section-separator","textvalue-for-composed-content","no-trigger-or-overlay","shared-by-menu-select-combobox-listbox","source-reviewed","not-live-verified"]
**sharedUsages:** ["Menu","Select","ComboBox","ListBox","CommandMenu"]
**publishedFlavorCount:** 0
**Published flavors:** none listed; shared implementation reviewed directly.

## Drop Zone (`drop-zone`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/drag-and-drop/drop-zone.mdx` — Git blob `ff9101e00bbd8846eb1189e42c654a9132e18aee`.
- Implementation/source files:
  - `src/components/ui/drop-zone.tsx` — Git blob `bbc81383b55d1d22e9e5fb6dda62a6ef61501a5f`
  - `src/components/ui/file-trigger.tsx` — Git blob `a77a77cebdb9d58e4fb2f478b582043f374f8650`
  - `package.json` — Git blob `c22e14990b6e0915030cf4557592d4a725676360`
  - `package-lock.json` — Git blob `7134088b56aa25b8559ff7023b2ee9aa727d43a8`
**dependencies:** ["react-aria-components@1.22.1 (Apache-2.0)","React Aria useDrop","local FileTrigger is optional"]
**defaults:** {"maxHeight":"14rem","border":"dashed","padding":"1.5rem","dropState":"solid primary border + primary wash + ring"}
**appearance:** Large centered dashed rounded drop surface with clipped content; active drag state changes to solid primary border, faint primary fill and focus ring. Consumer supplies all copy, imagery and controls.
**motion:** Direct drop-target style change, no animation or reduced-motion branch.
**interaction:** React Aria DropZone handles accepted drag/drop and exposes state; current upstream source adds a hidden accessible button and paste-to-onDrop behavior. Exact package source was not pinned locally.
**limitations:** ["Does not itself validate file size/content, upload, persistence or preview.","Combined example\u0027s helper copy says PNG/JPG/GIF up to 10MB but code accepts only PNG/JPEG and does not enforce a limit.","Example creates object URLs without revoking them.","Hidden input contains blob URL text rather than File bytes; upload/form submission is not implemented.","Source for exact locked React Aria 1.22.1 release is not pinned locally."]
**flozioFit:** {"judgment":"candidate","context":"Actual image/screenshot or supporting-asset import with manual picker, validation and preview.","avoid":"Do not use where the product does not accept real files; implement real validation and upload behavior."}
**tags:** ["file-drop-target","dashed-upload-surface","active-drop-highlight","manual-file-picker","image-preview","mime-validation","helper-copy-mismatch","object-url-cleanup-required","form-upload-not-implemented","paste-accessibility-upstream","exact-dependency-source-unpinned","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Basic** (`src/components/examples/drag-and-drop/drag/drop-zone-example.tsx`) — Git blob `a7fdfa9379ef2f63abc7d501ad8a90b9c63d77e6`: Drop label changes to Drop nailed after any drop; payload is ignored.
  - **With FileTrigger** (`src/components/examples/drag-and-drop/drag/drop-zone-and-file-trigger-example.tsx`) — Git blob `1621712819133d90f9c60e283b41704e7a20feda`: PNG/JPEG drag or picker displays first image as contained preview; GIF/10MB helper copy is not enforced.

## Checkbox (`checkbox`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/forms/checkbox.mdx` — Git blob `1a7ef407a2e73cf0832a02c38da505f39bcb0aec`.
- Implementation/source files:
  - `src/components/ui/checkbox.tsx` — Git blob `158f5bbd29015f8b413dfce1d2e30750e945aba7`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
**dependencies:** ["react-aria-components CheckboxButton/CheckboxField","Heroicons CheckIcon/MinusIcon","local Field and Button"]
**defaults:** {"selected":false,"indicator":"empty outline; check when selected; minus when indeterminate","indicatorSize":"18px base / 16px sm"}
**appearance:** Small custom square indicator beside label with optional description/error; selected primary fill/check, indeterminate minus, invalid danger ring/fill and disabled treatment.
**motion:** Generic CSS transition on indicator and hover/focus ring states; no explicit duration or reduced-motion branch.
**interaction:** React Aria supplies checkbox input, keyboard, selected/indeterminate, disabled, form and validation behavior; supports controlled and uncontrolled selection.
**limitations:** ["Selection must be connected to real product/form behavior and persistence.","Indeterminate is a presentation state, not a distinct persisted value in these examples.","Anatomy snippet has malformed closing tag \u003c/CheckboxLabel\u003e."]
**flozioFit:** {"judgment":"candidate","context":"Labeled binary preference/filter/consent choice, optionally with explanatory text.","avoid":"Use radio controls for mutually exclusive options and do not treat visual state as proof of persisted server state."}
**tags:** ["checkbox","binary-setting","checked-indeterminate-unchecked","controlled-uncontrolled","required-validation","description-error","disabled","form-input","generic-transition-no-reduced-motion","malformed-anatomy-snippet","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/forms/checkbox/checkbox-example.tsx`) — Git blob `bcdab0eb516b09bbd1759f01b281bb0b71f84f6f`: Unchecked Enable notifications with form name n.
  - **Invalid** (`src/components/examples/forms/checkbox/checkbox-invalid-example.tsx`) — Git blob `73ca01010aa4923c31b4d3046c605231b3f389cf`: Required notification checkbox inside Form with FieldError and Submit; error is validation-driven.
  - **Description** (`src/components/examples/forms/checkbox/checkbox-description-example.tsx`) — Git blob `370ff9a478c93632a379ac17ed64af8b0a436e02`: Notification checkbox with supporting account-update copy.
  - **Indeterminate** (`src/components/examples/forms/checkbox/checkbox-indeterminate-example.tsx`) — Git blob `24f905ef340716b946562c7fe69b4c3cf812860c`: Read checkbox uses minus indicator via isIndeterminate.
  - **Controlled** (`src/components/examples/forms/checkbox/checkbox-controlled-example.tsx`) — Git blob `3a18ff1b066efd5bd4f32c816a5859f7321f46af`: Controlled Receive Updates switch reports enabled/disabled copy.
  - **Uncontrolled** (`src/components/examples/forms/checkbox/checkbox-uncontrolled-example.tsx`) — Git blob `fe1b4fa3fa62fbfa34b3e6f120298f966e48e628`: Receive Updates begins selected through defaultSelected.
  - **Disabled** (`src/components/examples/forms/checkbox/checkbox-disabled-example.tsx`) — Git blob `d8ead0e2c976f02ef426b3645682ce6d9e9753bb`: Notification checkbox disabled at field level.

## Checkbox Group (`checkbox-group`)

- Kind/status: `docs:component` / `source-reviewed`.
- Official documentation: `src/content/docs/components/forms/checkbox-group.mdx` — Git blob `d3f05488fdd90b528fe299f7c6df835801ed9d6b`.
- Implementation/source files:
  - `src/components/ui/checkbox.tsx` — Git blob `158f5bbd29015f8b413dfce1d2e30750e945aba7`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
**dependencies:** ["react-aria-components CheckboxGroup/CheckboxField/CheckboxButton","local Field"]
**defaults:** {"selection":"multiple independent values","rowGap":"0.75rem; 1.5rem with descriptions","controlledProp":"value/onChange","uncontrolledProp":"defaultValue"}
**appearance:** Vertical labeled group of checkbox rows; optional group description and per-option descriptions; shared check/indeterminate/error/disabled indicator states.
**motion:** Inherits generic checkbox indicator transition; no group animation or reduced-motion branch.
**interaction:** React Aria manages multi-value selection, group label/description, required/disabled/read-only and validation; option values identify each field.
**limitations:** ["Does not enforce business dependencies among selected choices or persist changes itself.","Required validation policy and messaging should reflect a meaningful group-level rule.","Read-only API snippet is not a dedicated linked example."]
**flozioFit:** {"judgment":"candidate","context":"Independent multi-select preferences, permissions or filters with clear group scope.","avoid":"Use radio controls for mutually exclusive settings; don\u0027t imply permission changes are persisted until wired."}
**tags:** ["checkbox-group","independent-multiple-selection","group-label-description","per-option-description","controlled-uncontrolled","required-validation","indeterminate-child","read-only-child","disabled-group","form-settings-permissions","source-reviewed","not-live-verified","docs-only"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/forms/checkbox/checkbox-group-example.tsx`) — Git blob `60932c98aac1351017b065d2547e62ac3306448e`: Five independent settings values; none initially selected.
  - **Description** (`src/components/examples/forms/checkbox/checkbox-group-description-example.tsx`) — Git blob `b01cfd2e1910508cef536d56f106e0d82f3f2bd4`: Four permission choices with group/per-option help; Delete initially selected.
  - **Validation** (`src/components/examples/forms/checkbox/checkbox-group-validation-example.tsx`) — Git blob `647e5a3e5ab2f158dc2396ba91e994ac773a2b1c`: Required settings group in Form; no minimum-count or custom validation message.
  - **Indeterminate** (`src/components/examples/forms/checkbox/checkbox-group-indeterminate-example.tsx`) — Git blob `0ccc129769e827a01023705dec89f0b318041838`: Encryption selected/read-only/indeterminate, Anomaly Detection indeterminate, Firewall and Backup normal.
  - **Controlled** (`src/components/examples/forms/checkbox/checkbox-group-controlled-example.tsx`) — Git blob `239265edcd8352c3ffa3ea0ad723efb9a3a71818`: Controlled Sound/Wi-Fi/Sync choices with selected-value or empty caption.
  - **Uncontrolled** (`src/components/examples/forms/checkbox/checkbox-group-uncontrolled-example.tsx`) — Git blob `2c9e227a8f6e22493df1a4f409b9d718f6cad3b3`: Sound and Wi-Fi selected from defaultValue; Sync unchecked.
  - **Disabled** (`src/components/examples/forms/checkbox/checkbox-group-disabled-example.tsx`) — Git blob `1b338836de8933c1ad6ac4c4b47820ca0082b6b0`: Whole five-setting group disabled; label remains visible.

## Field (`field`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/forms/field.mdx` — Git blob `5f95c75be1bd8374815341b1755942c5bca2602a`.
- Implementation/source files:
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
**dependencies:** ["react-aria-components Label/Text/FieldError","tailwind-variants","cn","local primitive class merger"]
**defaults:** {"requiredIndicator":"danger asterisk except control-label slot","labelSize":"16px base / 14px sm","description":"muted 14px","fieldGroupGap":"1.5rem"}
**appearance:** Shared label, description, error, legend and fieldset styles with consistent vertical control spacing; no standalone input appearance.
**motion:** No animation or reduced-motion behavior.
**interaction:** React Aria Label/Text/FieldError use field context for labeling, descriptions, disabled and validation states; Fieldset/Legend are native; FieldGroup is a spacing div.
**limitations:** ["Shared structure does not implement validation rules, submit behavior or persistence.","Example repeats the Name description under Email.","No custom error copy or submit handler is shown."]
**flozioFit:** {"judgment":"candidate","context":"Accessible field structure for truthful account, project or workflow forms.","avoid":"Use precise labels/descriptions and wire validation and submission to real application behavior."}
**tags:** ["form-label-description-error","fieldset-legend","required-asterisk","validation-context","disabled-state","field-spacing","shared-form-foundation","email-description-copy-error","source-reviewed","not-live-verified"]
**publishedFlavorCount:** 1
**Published flavors and example differences:**
  - **Profile form** (`src/components/examples/forms/field/field-example.tsx`) — Git blob `0d39ec4e51d0d9f8210769b63947106888a0d7e8`: Required name/email/password fields in a fieldset; email repeats the name helper copy; Register submit is unhandled.

## Input (`input`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/forms/input.mdx` — Git blob `411fb414c45a477936668b0a6daad84faadd6d75`.
- Implementation/source files:
  - `src/components/ui/input.tsx` — Git blob `7cdc3863e7e29fa2a1767070d83efc2524778c17`
  - `src/components/ui/text-field.tsx` — Git blob `ecb7b07ff1e6c602b26e34e59592b5e78e884ec4`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/components/ui/text.tsx` — Git blob `163f4b46e5a6ac8c41cfcadd2b7f5a19b17083d8`
**dependencies:** ["react-aria-components Input/Group/TextField","local Field/Text"]
**defaults:** {"width":"full","borderRadius":"rounded-lg","disabledFill":"muted","placeholder":"muted","groupGutter":"default icon/button padding; custom text gutter via CSS variables"}
**appearance:** Rounded full-width text field with border, responsive padding/font, visible focus ring, invalid danger treatment and disabled muted fill; InputGroup composes icons, text, keyboard hints, loaders or buttons with reserved space.
**motion:** Focus/hover/invalid styles change directly; no deliberate animation or reduced-motion branch.
**interaction:** React Aria Input supplies primitive input behavior; TextField adds labeling/description/validation context; Group wraps adornments. Controlled value/onChange is shown.
**limitations:** ["Does not implement product validation, search, submit or persistence by itself.","Text adornments require custom gutter sizing to avoid overlap.","Visible label should be associated; aria-label alone is used by some demos.","InputGroup does not measure arbitrary adornment widths."]
**flozioFit:** {"judgment":"candidate","context":"Short real text entry for names, identifiers, settings or filters; meaningful protocol/unit adornments where useful.","avoid":"Do not rely on placeholder as label or imply search/validation behavior that is not wired."}
**tags:** ["text-input","label-description","input-group-adornments","icon-prefix","text-prefix-suffix","controlled-value","focus-ring","invalid-disabled-states","custom-gutter-required","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Basic** (`src/components/examples/forms/input/input-basic-example.tsx`) — Git blob `26b1f75a28844ee69b6da1d36820af2e016fa113`: Uncontrolled Name input with placeholder and aria-label.
  - **Input group** (`src/components/examples/forms/input/input-group-example.tsx`) — Git blob `90da73c55ed6d0dcd852b18f59ff3041ed0010b0`: Email field has envelope icon; URL field has https:// and .com with custom gutters.
  - **Label and description** (`src/components/examples/forms/input/input-label-description-example.tsx`) — Git blob `690f84f07488a12183fa76d65b5d97ba2cda7d49`: Explicit label/id with supporting copy; redundant aria-label also set.
  - **Text field** (`src/components/examples/forms/input/input-text-field-example.tsx`) — Git blob `269b980fe2c62e83accef022bd46fa991c618ac1`: Same visible label/description composed inside React Aria TextField context.
  - **Controlled** (`src/components/examples/forms/input/input-controlled-example.tsx`) — Git blob `e50ebcc88e262e008aa5677ef3b88a9f66042c29`: Controlled Name value is echoed beneath as muted text.

## Text Field (`text-field`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/forms/text-field.mdx` — Git blob `e16551e1a82f39c7733358cb9251cd6403007d50`.
- Implementation/source files:
  - `src/components/ui/text-field.tsx` — Git blob `ecb7b07ff1e6c602b26e34e59592b5e78e884ec4`
  - `src/components/ui/input.tsx` — Git blob `7cdc3863e7e29fa2a1767070d83efc2524778c17`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
  - `src/components/ui/dialog.tsx` — Git blob `86fcaa10062f830b3679caafae80da814909f6e0`
**dependencies:** ["react-aria-components TextField","local Input/Field/Button/Dialog","Heroicons"]
**defaults:** {"appearance":"semantic context only; styles children with shared fieldStyles","value":"uncontrolled unless value supplied","readonlyAppearance":"no distinct local style"}
**appearance:** No standalone input/label; wraps composed children in shared field spacing. Actual Input supplies border/focus/invalid/disabled visuals; optional InputGroup adds prefix, suffix and buttons.
**motion:** No TextField-specific animation or reduced-motion branch; dialog motion belongs to the composed Dialog.
**interaction:** React Aria provides text-field association, required, controlled/uncontrolled, read-only, disabled and form validation context.
**limitations:** ["Documentation shorthand props label/description/placeholder/errorMessage/prefix/suffix are not implemented by the wrapper; compose children.","Read-only has no distinct visual style in this wrapper.","Suffix-button demo Continue only closes the dialog; no user is saved.","Controlled demo className has typo fle instead of flex."]
**flozioFit:** {"judgment":"candidate","context":"Semantic base for real labeled/validated account, project or workflow text inputs.","avoid":"Do not use without actual child controls; wire submission and persistence, and clarify read-only/disabled states."}
**tags:** ["text-field-context","label-description-validation","controlled-uncontrolled","prefix-suffix-adornment","password-reveal","readonly-disabled","fieldstyle-wrapper","api-snippet-props-not-implemented","controlled-example-class-typo","dialog-submit-not-implemented","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/forms/text-field/text-field-example.tsx`) — Git blob `80258b672016542f9803ecd148fc22c60cfe4af1`: Name field has aria-label and placeholder but no visible Label child.
  - **Prefix and suffix** (`src/components/examples/forms/text-field/text-field-prefix-suffix-example.tsx`) — Git blob `af1dfef146a3df9fac91946041d036457516726b`: Twitter @/Brand X adornments and website protocol/domain text with custom gutters.
  - **Suffix button** (`src/components/examples/forms/text-field/text-field-suffix-button-example.tsx`) — Git blob `337c3246f7946347163ba1a6c779095a9eab6572`: Plus button opens New User dialog; Continue closes it without saving form data.
  - **Revealable** (`src/components/examples/forms/text-field/text-field-revealable-example.tsx`) — Git blob `5fcf5977dc64d2e4b442fe6b67e6c5625c433c82`: Accessible eye button toggles password/text type and pressed/Show-Hide state.
  - **Validation** (`src/components/examples/forms/text-field/text-field-validation-example.tsx`) — Git blob `347e6497894db6b9a1f6c9d296467a69bda6c187`: Required Name field with FieldError inside Form; no custom copy or submit handler.
  - **Controlled** (`src/components/examples/forms/text-field/text-field-controlled-example.tsx`) — Git blob `1e001985f495a3b756b543b2b5fbed5797aed4b7`: Controlled value echoed in description; wrapper class typo fle flex-col.
  - **Uncontrolled** (`src/components/examples/forms/text-field/text-field-uncontrolled-example.tsx`) — Git blob `eb59e57c960a723c8849fa795d7b0936b97dcd9e`: Name field starts with defaultValue Irsyad.
  - **Description** (`src/components/examples/forms/text-field/text-field-description-example.tsx`) — Git blob `8d30282059ed7ec56fa85662ffd5ed6d4dd84684`: Name input includes legal-name helper copy.
  - **Readonly** (`src/components/examples/forms/text-field/text-field-readonly-example.tsx`) — Git blob `bfadcdcf18c2753aaf964137fe40c829a8bf00fa`: Name field is non-editable with no separate local read-only styling.
  - **Disabled** (`src/components/examples/forms/text-field/text-field-disabled-example.tsx`) — Git blob `b2cd5a6de57cf03a445ac97e33c6de8969f39fa9`: Disabled Name field shows Kurt Cobain placeholder in muted control styling.

## Search Field (`search-field`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/forms/search-field.mdx` — Git blob `edee9bd0bb4ba2c1d0630614572286eeb5bd6915`.
- Implementation/source files:
  - `src/components/ui/search-field.tsx` — Git blob `138daf74a09d93bc4a5f97aad18ce10aff982688`
  - `src/components/ui/input.tsx` — Git blob `7cdc3863e7e29fa2a1767070d83efc2524778c17`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `package.json` — Git blob `c22e14990b6e0915030cf4557592d4a725676360`
  - `package-lock.json` — Git blob `7134088b56aa25b8559ff7023b2ee9aa727d43a8`
**dependencies:** ["react-aria-components@1.22.1 (Apache-2.0)","React Aria SearchField ButtonContext","local Input/InputGroup/Field","Heroicons MagnifyingGlassIcon/XMarkIcon"]
**defaults:** {"ariaLabel":"Search if consumer supplies neither aria-label nor labelledby","clearButton":"visible only with non-empty query","inputGutterEnd":"2rem"}
**appearance:** Shared rounded input with leading magnifier and trailing X clear control; clear target hidden while empty, muted until hover/press; optional visible label/description and validation state.
**motion:** No custom clear/show transition or reduced-motion branch.
**interaction:** React Aria manages query, controlled/uncontrolled state, keyboard, localized clear button, validation, disabled/read-only and form behavior. It does not execute filtering/search itself.
**limitations:** ["Consumer must connect query to actual filtering/results.","Generic fallback aria-label may be ambiguous on pages with multiple search fields.","Validation example visibly labels the search control Name.","Exact React Aria 1.22.1 implementation source is not pinned locally; current official upstream main was consulted."]
**flozioFit:** {"judgment":"candidate","context":"Query input beside a real task/resource collection, table or selector that updates results.","avoid":"Do not use as a decorative affordance; label the target collection and provide useful no-results behavior."}
**tags:** ["search-field","magnifier-prefix","clear-query-button","default-aria-label","controlled-uncontrolled","form-validation","readonly-disabled","query-does-not-filter-by-itself","validation-example-label-mismatch","exact-dependency-source-unpinned","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/forms/search-field/search-field-example.tsx`) — Git blob `0d4b06647eaf4bbd28fe73fe22da6c2eac2225a4`: Search placeholder and name; accessible name comes from wrapper fallback.
  - **With label** (`src/components/examples/forms/search-field/search-field-with-label-example.tsx`) — Git blob `9073ddb4397f0b564223726c1b83d57dacc66834`: Visible Search label without placeholder.
  - **Validation** (`src/components/examples/forms/search-field/search-field-validation-example.tsx`) — Git blob `2901627e25aeb72e4676b5bd8c1dd23f05b99d50`: Required field and error in Form; label incorrectly says Name.
  - **Description** (`src/components/examples/forms/search-field/search-field-description-example.tsx`) — Git blob `b2b3ca2f14779093cd5888116575c0ed021a8d1c`: Search for a product description.
  - **Controlled** (`src/components/examples/forms/search-field/search-field-controlled-example.tsx`) — Git blob `fded39844af53a14c93d96e9a47b2c9f2e22f313`: Controlled query is echoed in supporting caption.
  - **Uncontrolled** (`src/components/examples/forms/search-field/search-field-uncontrolled-example.tsx`) — Git blob `171cc9909e6d3694f7bca79582438c0fe4996138`: Defaults to Laravel query and labels itself Framework.
  - **Readonly** (`src/components/examples/forms/search-field/search-field-readonly-example.tsx`) — Git blob `6fb707ee4d9148dfeab019a66bfa6456cfd864a6`: Read-only empty search field with placeholder.
  - **Disabled** (`src/components/examples/forms/search-field/search-field-disabled-example.tsx`) — Git blob `f096f08901ffe9bab71e8aff5ce914c844154741`: Disabled empty search field.

## Calendar (`calendar`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/date-and-time/calendar.mdx` — Git blob `021e8d49b3ecaf652a72f31cbfc6e29c95ba5016`.
- Implementation/source files:
  - `src/components/ui/calendar.tsx` — Git blob `994f61da0d512cba5133f83a753cffff71361e46`
  - `src/components/ui/select.tsx` — Git blob `43170e81e36dd655a712a8fdba309591c8ab067f`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
**dependencies:** ["react-aria-components Calendar/CalendarCell/CalendarGrid/CalendarMonthPicker/CalendarYearPicker/I18nProvider 1.22.1 (internals not included)","@heroicons/react 24/solid chevrons","local Select/Button","cn utility"]
**defaults:** {"label":"caller supplied aria-label (example: Event date)","selection":"single calendar selection; no value/defaultValue set by example","cellSize":"44px default, 36px sm","weekStart":"locale-derived by React Aria","monthYearControls":"select dropdowns","minMax":"not set locally"}
**appearance:** Single-month date grid with locale-formatted weekday headers; 44px cells shrinking to 36px at sm. Current day has a small bottom dot, selected date uses primary fill/foreground, disabled dates are muted. Header has month/year dropdown selectors and previous/next icon buttons; RTL reverses chevron direction.
**motion:** No custom animation or reduced-motion branch in the local calendar wrapper. Hover state changes background; month navigation behavior/transition is dependency-provided.
**interaction:** React Aria handles date selection, locale/date semantics, keyboard and month/year state. Month/year pickers render the library's item lists through local Select; previous/next buttons use calendar slots. Component supports generic DateValue and forwards props to React Aria Calendar.
**limitations:** ["Exact React Aria 1.22.1 calendar internals are not included in the source checkout.","The basic example sets only aria-label; it configures no date value, range, min/max, disabled dates or submit action.","Calendar\u0027s wrapper renders its own grid/header and does not expose custom children through the documented API.","The source imports useLocale to handle RTL arrows; all date range and picker behavior is composed elsewhere, not demonstrated here."]
**flozioFit:** {"judgment":"candidate","context":"Choosing one project due date, milestone date or scheduled event date when a visible month grid is useful.","avoid":"Use a date field for compact or exact typed entry; set valid range/timezone and clear confirmation behavior in product context."}
**tags:** ["single-date-calendar","month-year-dropdowns","previous-next-navigation","today-indicator-dot","locale-and-rtl-aware","44px-date-target","no-range-validation-default","react-aria-calendar","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/date-and-time/calendar/calendar-example.tsx`) — Git blob `46b885c7e10fb3cdd09d71e0a7f19ca098d87f1b`: Uncontrolled single-date calendar labeled Event date; no range constraints or submit flow.

## Scroll Area (`scroll-area`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/controls/scroll-area.mdx` — Git blob `80bba55dc7851cd68e97635fa4d69c0845ecbb88`.
- Implementation/source files:
  - `src/components/ui/scroll-area.tsx` — Git blob `57cf8b006cbaa94527f9b2da3c1a38ed326a941f`
**dependencies:** ["ResizeObserver","requestAnimationFrame","native browser overflow/scrollbars","cn/twJoin utilities"]
**defaults:** {"orientation":"both","scrollbarGutter":false,"scrollFade":false,"root":"size-full min-h-0","fadeSize":"24px (--spacing(6))"}
**appearance:** Native overflow viewport with browser scrollbars and overscroll containment on axes that overflow. Vertical/horizontal/both modes constrain the other axis. Optional scrollbarGutter adds end/bottom padding when overflow exists. Optional edge masks fade the content up to 24px where additional scroll remains.
**motion:** Scroll-fade mask updates with scroll position; no explicit transition or reduced-motion branch. Scroll handler schedules a requestAnimationFrame update and throttles to about 16ms; no smooth-scroll animation is added.
**interaction:** ResizeObserver and scroll events compare scroll/client dimensions, set overflow data attributes and CSS pixel offsets for all four edges. Native scrolling remains the interaction. RAF is canceled and observer/listener removed on cleanup.
**limitations:** ["ResizeObserver watches viewport size only, not child mutations; if content dimensions change without viewport resize or scroll, overflow/fade attributes can be stale until another update trigger.","Outer root defaults to full size; caller must constrain its height/width for overflow to appear.","Fade uses CSS mask support and custom properties; no fallback is defined for browsers without these mask utilities.","Examples generate bar dimensions with Math.random during render, so bars change on rerender and can produce server/client markup differences if server-rendered."]
**flozioFit:** {"judgment":"candidate","context":"Bounded task lists, data panels, timelines or horizontal resource strips where local native scrolling is needed without a custom scrollbar skin.","avoid":"Do not hide scrollbars or rely only on fades to signal content; constrain the viewport and test keyboard/focus access for interactive children."}
**tags:** ["native-scroll-viewport","vertical-horizontal-both","resizeobserver-overflow-detection","scrollbar-gutter-option","edge-fade-mask","raf-throttled-scroll-updates","child-size-change-refresh-gap","random-demo-content","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default / both axes** (`src/components/examples/controls/scroll-area/scroll-area-example.tsx`) — Git blob `b3b465259541570dfb968f0f92baec20bd72f2c2`: Both-axis native scroll with 120 random-width bars and max-height 240px.
  - **Vertical** (`src/components/examples/controls/scroll-area/scroll-area-vertical-example.tsx`) — Git blob `b33160ba434b81b048c39b4fb27c02e8a1999231`: Vertical only viewport capped at 224px with 120 random-width bars.
  - **Horizontal** (`src/components/examples/controls/scroll-area/scroll-area-horizontal-example.tsx`) — Git blob `f87a1618e69e4ae52387bd372f411d0b67b352f6`: Horizontal only viewport with 120 random-height bars in a 224px-tall min-width-max strip.
  - **Fade** (`src/components/examples/controls/scroll-area/scroll-area-fade-example.tsx`) — Git blob `82e4dfaf5afbe084d35a3d198eb6d55f019da765`: Vertical viewport with 24px edge fade and 120 random-width bars, capped at 240px.

## Keyboard (`keyboard`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/controls/keyboard.mdx` — Git blob `cfb455ba18d0c1f9c11770777aaab1c51213a2c5`.
- Implementation/source files:
  - `src/components/ui/keyboard.tsx` — Git blob `3210c1f3e067c9964eec4536e287a1995d443d69`
**dependencies:** ["react-aria-components Keyboard 1.22.1 (rendering/accessibility internals not included)","cn utility"]
**defaults:** {"display":"hidden below lg, inline at lg+","font":"monospace 0.80rem","color":"currentcolor at 60%","contextStyles":"group-hover/focus foreground; disabled opacity 50%"}
**appearance:** Inline keyboard-shortcut hint in small muted monospace text, shown at large breakpoint and above. Parent group hover/focus strengthens color; disabled group dims it; forced-colors focus gets highlight text.
**motion:** No animation or reduced-motion branch; state color/opacity styles are immediate.
**interaction:** Display-only React Aria Keyboard primitive; accepts its props/children and adds `data-slot=keyboard`. It does not register or execute the represented shortcut.
**limitations:** ["Exact React Aria 1.22.1 key-label rendering/semantics are not in the source checkout.","Default CSS hides shortcut hints below lg, so small-screen users do not see them.","The component is a label only; callers must implement and keep shortcut behavior synchronized separately."]
**flozioFit:** {"judgment":"supporting-primitive","context":"Show a keyboard shortcut beside a real command or interactive control, especially in desktop command menus.","avoid":"Do not present it as proof a shortcut works; pair it with implemented behavior and expose an alternate touch/small-screen path."}
**tags:** ["keyboard-shortcut-hint","display-only","hidden-below-lg","monospace-small-text","group-state-styling","forced-colors-support","behavior-not-implemented","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/controls/keyboard/keyboard-example.tsx`) — Git blob `c64865b97dd02ba547567ab28c98ccf9b5fa98bc`: Displays modifier glyphs Command/Option/Shift and Command + K as separate muted keyboard hints.

## Context Menu (`context-menu`)

- Kind/status: `docs:component` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/controls/context-menu.mdx` — Git blob `c5383b6cdf176837fdc28c6738de92240596ad42`.
- Implementation/source files:
  - `src/components/ui/menu.tsx` — Git blob `f777b7dadcc4c2fc8929520c732906b45b24bc42`
  - `src/components/ui/dropdown.tsx` — Git blob `d65fd48a8fbf9ddcd7274a3a0aca1f8e1c6af13d`
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
  - `src/components/ui/keyboard.tsx` — Git blob `3210c1f3e067c9964eec4536e287a1995d443d69`
**dependencies:** ["react-aria-components MenuTrigger/Pressable/Menu/ListBox/Popover 1.22.1 (gesture, positioning and keyboard internals not included)","local Menu/Dropdown/Popover/Keyboard components","@heroicons/react for icon variation"]
**defaults:** {"trigger":"contextMenu; right-click or long-press","menuPlacement":"pointer/trigger anchored by React Aria unless overridden","menuSize":"content-sized, optional className min width","status":"beta in official docs"}
**appearance:** Contextual action menu anchored at the target pointer/press location, using the shared dropdown menu style: stacked options, focus/hover highlight, selected/check states, optional icons, shortcut hints, descriptions, separators, submenus and disabled/danger rows. Demo target is a 16:9 dashed-outline 224px tile with fine/coarse pointer instruction text.
**motion:** Popover and submenu entry/exit behavior comes from React Aria/local Popover; this usage adds no context-menu-specific animation or reduced-motion branch.
**interaction:** Shared React Aria MenuTrigger with `trigger="contextMenu"` opens on right click or long press. Menu supports keyboard selection, disabledKeys, submenu and positioning props through shared Menu. The shown Pressable target is a div role=button; no command actions are wired in demos.
**limitations:** ["This is a usage composition, not a distinct local context-menu wrapper; behavior and positioning source are dependency-provided and not pinned locally.","Every demo action is inert text; production actions and target-specific context must be supplied.","Example target div has role=button but no explicit tabIndex or native button semantics; accessibility/keyboard context-menu invocation should be reviewed for the consuming target.","Coarse/fine pointer copy indicates interaction mode but does not itself implement long-press behavior.","Docs mark the feature beta; treat API/behavior stability accordingly."]
**flozioFit:** {"judgment":"candidate","context":"Contextual actions on a task, file, project, row or canvas object where the action set depends on that target.","avoid":"Keep equivalent actions available through visible controls or keyboard-accessible menus; do not make right-click/long-press the only route."}
**tags:** ["right-click-context-actions","long-press-context-actions","pointer-anchored-menu","shared-menu-components","submenu-separator-icons-descriptions","beta-status","inert-demo-actions","target-keyboard-accessibility-review","dependency-source-gap","source-reviewed","not-live-verified","docs-only"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/controls/context-menu/context-menu-example.tsx`) — Git blob `cc63f4a378073785ffdbbb7dbe09a3f2be69180c`: Browser-style Back/Forward/Reload/Bookmark/Save/Inspect list with disabled Forward and shortcut label; actions inert.
  - **Item description** (`src/components/examples/controls/context-menu/context-menu-detail-description-example.tsx`) — Git blob `b39dc1adeb5b20aa69bbad4115935202a7408a96`: Five roles with permission descriptions.
  - **Danger** (`src/components/examples/controls/context-menu/context-menu-danger-example.tsx`) — Git blob `366aeeccaceb601c609edaee577a1fcffb7228cd`: Open/Rename/Duplicate/Share group with destructive Delete in danger intent.
  - **Icons** (`src/components/examples/controls/context-menu/context-menu-with-icon-example.tsx`) — Git blob `28d18053535c70042e26f71694e863574ec0092c`: File/folder actions with icons, two separators and delete shortcut text.
  - **Separator** (`src/components/examples/controls/context-menu/context-menu-separator-example.tsx`) — Git blob `199c5ccfcca295d4402d6b73eb5796789cb0b69c`: Editor navigation/refactor commands split by rules, several with shortcut labels.
  - **Submenu** (`src/components/examples/controls/context-menu/context-menu-sub-example.tsx`) — Git blob `8c1364fccf6734d8472414538d39801c3d6ebacf`: Copy/Cut plus More Tools nested submenu with three grouped sections.
  - **Disabled** (`src/components/examples/controls/context-menu/context-menu-disabled-example.tsx`) — Git blob `0317eaf656256f4c846591d6bb71eccc9014fc7a`: Copy/Paste/Convert/Rename/Refactor/Generate with Paste and Rename disabled.

## Command Menu (`command-menu`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/controls/command-menu.mdx` — Git blob `a01491c943a3f4661157df9bf2857f438971304c`.
- Implementation/source files:
  - `src/components/ui/command-menu.tsx` — Git blob `baff9251bae7bf95b31baecbfac135f5704768a8`
  - `src/components/ui/menu.tsx` — Git blob `f777b7dadcc4c2fc8929520c732906b45b24bc42`
  - `src/components/ui/dropdown.tsx` — Git blob `d65fd48a8fbf9ddcd7274a3a0aca1f8e1c6af13d`
  - `src/components/ui/loader.tsx` — Git blob `ec32eb50c60dd6ed85e132110f8f489a54a6fd82`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
  - `src/components/ui/avatar.tsx` — Git blob `80767346bde8773c896edd3c399fb49107e99908`
  - `src/components/ui/keyboard.tsx` — Git blob `3210c1f3e067c9964eec4536e287a1995d443d69`
**dependencies:** ["react-aria-components Autocomplete/Menu/Modal/ModalOverlay/Dialog/SearchField/CollectionBuilder 1.22.1 (internals not included)","local Menu/DropdownKeyboard/Loader/Button/Avatar","@heroicons/react MagnifyingGlassIcon"]
**defaults:** {"size":"lg; widths xs through 3xl","isDismissable":true,"escapeButton":"true (visible lg+ only)","isPending":false,"shortcut":null,"emptyState":"No results found.","filter":"case-insensitive contains"}
**appearance:** Responsive command dialog: mobile bottom sheet with rounded top edge; desktop centered at 10% viewport height with size variants, dim black overlay and 80%-visual-viewport max height. Search row autofocuses with icon, placeholder and optional Esc button; pending swaps icon for spinner. Scrollable grouped commands support separators, descriptions, icons, avatars, shortcut chips, danger/disabled states and a built-in no-results message.
**motion:** Overlay fades in/out; dialog slides from bottom on mobile and zooms/slides from top on desktop, 300ms entering easing. Exit has fade/slide/zoom classes without explicit duration. No reduced-motion branch.
**interaction:** React Aria Autocomplete/Menu provides filtering, active-item navigation and selection; local useFilter performs case-insensitive substring matching. Optional shortcut listens globally for Meta/Ctrl plus supplied key and opens the dialog. Search auto-focuses, pending shows Loader, Esc button closes, isDismissable controls outside dismissal. Caller controls open state and actions/routes.
**limitations:** ["Exact React Aria 1.22.1 overlay/menu/autocomplete source is not included.","Global shortcut listener opens on Meta/Ctrl+key without excluding editable targets, preventing default, or toggling closed; it may fire while typing in an input.","Keyboard example passes React `key=\"k\"` instead of CommandMenu `shortcut=\"k\"`, so it does not configure the advertised shortcut; separate Trigger by keyboard example does.","Global keyboard example displays the shortcut label only on lg+, and shortcut labels are visual metadata, not behavior by themselves.","Source-only dynamic example uses Avatar plus text but omits textValue; wrapper only infers textValue for plain string children, so filtering custom-rendered items may lack a search string.","CommandMenu API prose puts onAction on the root command menu; local root forwards props to Autocomplete while actionable items are a separate Menu primitive, so action wiring should be verified/composed on items.","Docs navigation examples use href=# and command items have no business handlers; action/navigation execution is caller-owned.","Modal transition classes have no reduced-motion handling."]
**flozioFit:** {"judgment":"candidate","context":"Quick access to real project navigation and actions such as open task, switch workspace, search people or invoke a workflow command.","avoid":"Do not ship decorative inert commands; wire every action, scope global shortcuts away from text entry, support touch/keyboard and reduced motion, and ensure search feedback handles async states."}
**tags:** ["command-palette-dialog","case-insensitive-substring-search","global-meta-ctrl-shortcut","mobile-bottom-sheet-desktop-dialog","autofocus-search","pending-spinner","sections-separators-descriptions","danger-disabled-actions","empty-results","keyboard-example-key-prop-bug","shortcut-input-focus-gap","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/controls/command-menu/command-menu-example.tsx`) — Git blob `84b4a4c8092bc4449f3f2be338a6bc0e83793a48`: Pages/Dashboard/Team sections with icons, shortcut chips, remote avatar user items and Open trigger; href actions are #.
  - **Separator** (`src/components/examples/controls/command-menu/command-menu-separator-example.tsx`) — Git blob `913913a12d3b039bf4e875b636881c6c50528043`: Profile/security/notification/privacy/billing commands separated into groups by three horizontal rules; routes are #.
  - **Keyboard** (`src/components/examples/controls/command-menu/command-menu-keyboard-example.tsx`) — Git blob `b51c3f6e686412a1cc2dfbfdf727d804ef4be357`: Six commands display shortcut labels, but root uses key="k" rather than shortcut prop, so no global shortcut is configured.
  - **Trigger by keyboard** (`src/components/examples/controls/command-menu/command-menu-trigger-by-keyboard-example.tsx`) — Git blob `d0c3c8cb8e956acf83034c14c5d06b29ff9062c6`: Meta/Ctrl plus slash opens a Pages/Dashboard palette; command chips display further shortcuts.
  - **Danger** (`src/components/examples/controls/command-menu/command-menu-danger-item-example.tsx`) — Git blob `a82075b8a60918a292bd2ceca9d00706dec9ebac`: Seven system commands, with Format Disk and Reset Factory Settings danger-colored.
  - **Controlled** (`src/components/examples/controls/command-menu/command-menu-controlled-example.tsx`) — Git blob `8f9b281443551f9656b7f5e091be284d4bd88c60`: Controlled query filters ten remote-avatar user records locally by lowercase substring.
  - **Pending** (`src/components/examples/controls/command-menu/command-menu-pending-example.tsx`) — Git blob `ee96c413970c187d517186c5a14f7af045860e6a`: Controlled local user search waits two seconds then filters; pending replaces magnifier with spinner.
  - **Disabled** (`src/components/examples/controls/command-menu/command-menu-disabled-example.tsx`) — Git blob `d80abb5d30b324a5377daa79203571943ec50b70`: Suggestions list mixes enabled/disabled app commands with descriptions.
  - **Description** (`src/components/examples/controls/command-menu/command-menu-description-example.tsx`) — Git blob `7ef4ea762268c7b93331ac54d1cb0f791fa070d1`: Grouped applications/system actions have supporting descriptions; hides Esc button and search icon.
  - **Dynamic users** (`src/components/examples/controls/command-menu/command-menu-dynamic-example.tsx`) — Git blob `7329ecceed235f3fba20d0a26228cb0557392790`: Controlled open state, search field, Pages with Home/Docs/Components anchors, separator and Users section rendered from ten remote-avatar records; destinations use # and no selection action is wired.

## Combo Box (`combo-box`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/pickers/combo-box.mdx` — Git blob `ca73b5a3810d1c24b05bb6f0ba333c34178c1959`.
- Implementation/source files:
  - `src/components/ui/combo-box.tsx` — Git blob `1ef81e8ce6a1f18b4a31180ff820da1e2a7be095`
  - `src/components/ui/dropdown.tsx` — Git blob `d65fd48a8fbf9ddcd7274a3a0aca1f8e1c6af13d`
  - `src/components/ui/input.tsx` — Git blob `7cdc3863e7e29fa2a1767070d83efc2524778c17`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
  - `src/components/ui/avatar.tsx` — Git blob `80767346bde8773c896edd3c399fb49107e99908`
  - `src/components/ui/tag-group.tsx` — Git blob `fc995496ffb7bd2e34de9ff35b3aea70804278bf`
  - `src/components/ui/text.tsx` — Git blob `163f4b46e5a6ac8c41cfcadd2b7f5a19b17083d8`
**dependencies:** ["react-aria-components ComboBox/ComboBoxContext/ListBox/Popover/Button 1.22.1 (internal selection/filtering implementation not included)","local DropdownItem/Section/Label/Description/Input/Popover","@heroicons/react chevron","Avatar/TagGroup/Text compositions"]
**defaults:** {"selectionMode":"single","popoverPlacement":"bottom","minimumPopoverWidth":"trigger width","listLayout":"stack, vertical","listMaxHeight":"inherited from popover, scrollable","triggerButton":"trailing 36px sm / 44px default; chevron hidden while input text exists"}
**appearance:** Shared field input with trailing dropdown target and chevron when input is empty; popover matches trigger width, contains a scrollable stacked options list with selected checkmark, highlighted focus/hover rows, optional sections, avatars and descriptions. Row styling supports disabled and invalid intent.
**motion:** Popover/list transitions are provided by local Popover/React Aria; ComboBox adds no custom animation or reduced-motion branch.
**interaction:** React Aria owns text filtering, list navigation, selection, single/multiple mode, required/read-only/disabled state and controlled inputValue/selectedKey. Local wrapper renders a trigger Button, listbox in Popover, string-child DropdownLabel, and `ComboBoxValue` for custom selected content. Custom values require forwarding `allowsCustomValue`.
**limitations:** ["Exact React Aria 1.22.1 filtering, keyboard and selection source is not present in the checkout.","ComboBoxContent type accepts top-level `placement` but implementation does not destructure it; it forwards that prop to ListBox and uses only `popover.placement` for Popover.","Docs say custom-value example demonstrates `allowsCustomValue`, but the example omits that prop; it controls/echoes input text and does not demonstrate accepting a custom selection.","Controlled input example\u0027s caption says selected but echoes raw input text; controlled selection example echoes numeric key rather than country label.","Section example labels group Authors and placeholder \u0027Select a author\u0027 while items are genres; defaultSelectedKeys=[1] does not match nested genre ids 101+.","Multi-select TagGroup is labeled Selected states although selected data are roles.","Trailing trigger\u0027s chevron disappears whenever text exists; option list still depends on React Aria trigger behavior. No explicit loading/empty/error remote search states are demonstrated.","Avatar examples omit alt labels; options need meaningful accessible names independent of images."]
**flozioFit:** {"judgment":"candidate","context":"Searchable selection for people, roles, projects or other known options, including grouped options and multi-select with removable chips.","avoid":"For async remote search, add loading/error/no-results states and debouncing; for true free text, explicitly enable and validate custom values."}
**tags:** ["searchable-selection","single-or-multiple","controlled-text-and-selected-key","grouped-sections","avatar-description-options","removable-multiselect-tags","allows-custom-value-prop","placement-forwarding-gap","example-copy-data-mismatches","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/pickers/combo-box/combo-box-example.tsx`) — Git blob `708ceb41feb76b5757149837f3f127aa78391d53`: Users combo for ten names; accessible name Users, text filtering and name textValue.
  - **Using avatars** (`src/components/examples/pickers/combo-box/combo-box-avatar-example.tsx`) — Git blob `a574e1a984d73a40e3bcd2bd74c4c8ea45601ee9`: Required Users combo with ten remote avatar URLs and explicit text labels.
  - **Section** (`src/components/examples/pickers/combo-box/combo-box-section-example.tsx`) — Git blob `349bdf88e4eac45b5093db857fe4ee350aa1185c`: Nested movie genre options under sections; mismatched Authors label/placeholder, default key does not match genre ids.
  - **Readonly** (`src/components/examples/pickers/combo-box/combo-box-readonly-example.tsx`) — Git blob `43b05e21c4753f72f552c2d03b4de378ece720e3`: Read-only Users combo defaults to id 1 and renders avatars/name labels.
  - **Details description** (`src/components/examples/pickers/combo-box/combo-box-detail-description-example.tsx`) — Git blob `d884c90d7a109a0093cbc008b85fba19e18bdd7f`: Roles options pair names with explanatory permission descriptions.
  - **Validation** (`src/components/examples/pickers/combo-box/combo-box-validation-example.tsx`) — Git blob `30d8c0cf256e77662b59c56dda9023de8ee11eb0`: Required Users in form with FieldError and Submit; handler prevents submit and saves nothing.
  - **Controlled input** (`src/components/examples/pickers/combo-box/combo-box-controlled-example.tsx`) — Git blob `5694f0d758d0f4ff087bebb8a6a70e61668767c4`: Controls inputValue/onInputChange for sports; caption says selected but echoes query.
  - **Controlled selection** (`src/components/examples/pickers/combo-box/combo-box-controlled-selection-example.tsx`) — Git blob `56a1100b0343eaedc44ccfccdfff73484064b245`: Controls selectedKey/onSelectionChange for countries; caption echoes key, not selected country name.
  - **Multiple select** (`src/components/examples/pickers/combo-box/combo-box-multi-select-example.tsx`) — Git blob `f53fe79dec256b6ff6c4a54bab46f2b0a018252c`: Multi-select 20 roles rendered as removable tags; TagGroup accessible name incorrectly says Selected states.
  - **Custom value** (`src/components/examples/pickers/combo-box/combo-box-custom-value-example.tsx`) — Git blob `271064e5d42a50d334bd103c544b3dc8a5ab39e5`: Controls raw user input and echoes it, but omits allowsCustomValue so free text is not shown as accepted selection behavior.
  - **Disabled** (`src/components/examples/pickers/combo-box/combo-box-disabled-example.tsx`) — Git blob `8c17946cdca5a9b76f2e7277c2c14e0b4d556859`: Disabled Users combo with avatar/name options.
  - **Invalid user combobox** (`src/components/examples/pickers/combo-box/combo-box-invalid-example.tsx`) — Git blob `ee9c95a26784dc0365c6dfaa3d1ba1125d59b23e`: Users label and invalid state with avatar/name option; sample dataset contains one entry and no visible FieldError.

## Color Wheel (`color-wheel`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/colors/color-wheel.mdx` — Git blob `b121a8b80c49338a9f313eb7dabe7b5b4ba58410`.
- Implementation/source files:
  - `src/components/ui/color-wheel.tsx` — Git blob `b418d39c89720fd8915938dddcfd67dd377cf315`
  - `src/components/ui/color-thumb.tsx` — Git blob `d497075f4c75ee770e5158b4e0fcd4e5601d2f47`
  - `src/components/examples/colors/controlled-values.tsx` — Git blob `12bd1343098024653a5eb2d3ce994d38def43f0b`
**dependencies:** ["react-aria-components ColorWheel/ColorWheelTrack 1.22.1 (wheel calculations/interaction not included)","local ColorThumb","@react-stately/color controlled value parser"]
**defaults:** {"outerRadius":"100px (fixed by wrapper)","innerRadius":"74px (fixed by wrapper)","trackWidth":"26px","colorSpace":"React Aria default","value":"uncontrolled unless supplied"}
**appearance:** Circular hue wheel with 200px outer diameter and 26px ring, a checkerboard alpha overlay on the generated color track and a high-contrast draggable thumb. Disabled track becomes muted gray; thumb inherits disabled styling.
**motion:** No local animation or reduced-motion branch; wheel drag/keyboard movement is provided by React Aria.
**interaction:** React Aria ColorWheel maps pointer/keyboard movement around the ring to color state; controlled example shows eight color formats. Wrapper always supplies track and thumb and fixes radii, excluding consumer override of outerRadius/innerRadius from its public prop type.
**limitations:** ["Exact React Aria 1.22.1 wheel interaction and color mapping are not in checkout.","Radius is hard-coded to 100/74; component type omits these override props, so consumer cannot resize via radius API.","Wheel itself selects a color channel but does not provide exact text input, palette or persistence.","Disabled example only shows the muted disabled control; no explanatory helper text is provided."]
**flozioFit:** {"judgment":"candidate","context":"Hue selection inside a theme/brand color editor when a circular continuous control is helpful and paired with exact color entry/preview.","avoid":"Do not make the wheel the only route for precise or accessible color selection; pair with labeled text input and contrast validation."}
**tags:** ["circular-hue-selection","200px-fixed-diameter","26px-ring","checkerboard-alpha","keyboard-pointer-thumb","controlled-uncontrolled","fixed-radius-api","exact-entry-not-included","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/colors/color-wheel/color-wheel-example.tsx`) — Git blob `fbe5689a80de49b445cba4ecc3661859c3233e9a`: Uncontrolled Background color wheel with accessible name.
  - **Controlled** (`src/components/examples/colors/color-wheel/color-wheel-controlled-example.tsx`) — Git blob `4338be20e5177c76e56fdcfb02a4244615277ae9`: Controlled HSL red wheel with eight formatted values and swatches.
  - **Disabled** (`src/components/examples/colors/color-wheel/color-wheel-disabled-example.tsx`) — Git blob `c588ef2b29f572cb0d07bb6d9f5e259980e83e4a`: Disabled wheel with accessible name explicitly stating it is disabled.
  - **Shared controlled color format panel** (`src/components/examples/colors/controlled-values.tsx`) — Git blob `12bd1343098024653a5eb2d3ce994d38def43f0b`: Shared controlled-value companion renders eight color conversions (hex/hexa/rgb/rgba/hsl/hsla/hsb/hsba) as compact labeled rows with swatch and text; reused by controlled ColorWheel, ColorSwatch, ColorSlider, ColorPicker, ColorField and ColorArea examples; accepts color as any.

## Color Thumb (`color-thumb`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/colors/color-thumb.mdx` — Git blob `f952790fa852322319b6b2ed8039d7947032afce`.
- Implementation/source files:
  - `src/components/ui/color-thumb.tsx` — Git blob `d497075f4c75ee770e5158b4e0fcd4e5601d2f47`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["react-aria-components ColorThumb 1.22.1 (position/color rendering internals not included)","cx utility"]
**defaults:** {"size":"24px; 32px on focus-visible","shape":"circle","contrast":"white border with black outer and inset 1px shadows","position":"50%/50% fallback; parent primitive provides actual position"}
**appearance:** High-contrast circular drag handle with white 2px border, black outer and inner rings, 24px default size and 32px focused size. During drag the fill is muted; disabled dims and uses forced-color-safe border/fill.
**motion:** Focus changes size through CSS state styling with no declared transition; no custom animation or reduced-motion branch.
**interaction:** React Aria ColorThumb supplies pointer/keyboard drag and positions the thumb inside ColorArea, ColorSliderTrack or ColorWheel. Local style preserves dependency positioning/color while clearing background color when disabled.
**limitations:** ["Exact React Aria 1.22.1 thumb positioning and keyboard behavior is not in checkout.","No standalone examples exist; docs cross-link Color Area\u0027s channel example. Placement and meaning depend on the parent color control.","Thumb changes size on focus without explicit layout compensation; rendered control needs enough room for focus expansion."]
**flozioFit:** {"judgment":"supporting-primitive","context":"Reusable draggable handle inside a color area, slider track or wheel, paired with a labeled parent control.","avoid":"Do not use as a standalone drag affordance or without the parent color control\u0027s keyboard/accessibility semantics."}
**tags:** ["color-control-thumb","drag-handle","24px-default-32px-focus","high-contrast-ring","disabled-state","parent-dependent-position","no-standalone-flavors","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Color Area channel cross-link** (`src/components/examples/colors/color-area/color-area-channel-example.tsx`) — Git blob `a883eb9bf666d1bcfec0dc44f00e95434294a4d0`: Shown inside the default ColorArea wrapper while X maps alpha and Y maps blue; the wrapper injects the thumb.

## Color Swatch (`color-swatch`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/colors/color-swatch.mdx` — Git blob `3df727c11d46867c20319e2f67282bdc9883bc02`.
- Implementation/source files:
  - `src/components/ui/color-swatch.tsx` — Git blob `b1eed000c90d50dc1383c8c1c83f2e472d6756e0`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["react-aria-components ColorSwatch 1.22.1 (color parsing/render internals not included)","cx utility"]
**defaults:** {"size":"32px via --size spacing(8)","radius":"radius-md minus 1px","ring":"1px currentcolor at 20%","display":"inline swatch primitive"}
**appearance:** Small color sample with 32px default square size, slightly rounded corners and a thin currentcolor inset ring. Size is controlled with the CSS custom property --size; example expands to 64px.
**motion:** No local animation or reduced-motion branch.
**interaction:** Visual-only React Aria ColorSwatch renders the provided color and supports accessible name/primitive props. No selection or event behavior is added locally.
**limitations:** ["Exact React Aria ColorSwatch color parsing/render implementation is not in the pinned checkout.","Default example\u0027s accessible name is Current color, so consumers should supply a name that describes the color\u0027s role when not obvious.","The component has no checkerboard/contrast policy for transparency and no textual value display by itself."]
**flozioFit:** {"judgment":"candidate","context":"Compact preview beside a named color value or within a palette, picker, theme setting or data row.","avoid":"Do not use a color chip as the only status/value explanation; pair with accessible name and readable color code when users need to identify it."}
**tags:** ["color-preview-chip","visual-only","32px-default","custom-css-size","rounded-corners","accessible-name-prop","no-value-text","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/colors/color-swatch/color-swatch-example.tsx`) — Git blob `2e786c534a5edad613bf95bf55e2f5c5e9b4777c`: 32px blue #0d6efd swatch named Current color.
  - **Size** (`src/components/examples/colors/color-swatch/color-swatch-size-example.tsx`) — Git blob `28c97024b9eee295dec07b2f5b4fc11153988b50`: Same color swatch enlarged to 64px using --size CSS variable.

## Color Swatch Picker (`color-swatch-picker`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/colors/color-swatch-picker.mdx` — Git blob `21670d1adccf8b1c8c931edb052a12db3a66c1c1`.
- Implementation/source files:
  - `src/components/ui/color-swatch-picker.tsx` — Git blob `3f9c64deb9b4caa9e4c83d87718951b4fd9c19f2`
  - `src/components/ui/color-swatch.tsx` — Git blob `b1eed000c90d50dc1383c8c1c83f2e472d6756e0`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
  - `src/components/examples/colors/controlled-values.tsx` — Git blob `12bd1343098024653a5eb2d3ce994d38def43f0b`
**dependencies:** ["react-aria-components ColorSwatchPicker/Item/ColorSwatch 1.22.1 (internals not included)","@react-stately/color parseColor","local ColorSwatch","cx utility"]
**defaults:** {"layout":"flex wrap gap-2","itemSize":"32px","itemRadius":"rounded-lg","selectedRing":"3px ring with color-derived ring variable","selection":"single color value from React Aria"}
**appearance:** Flexible swatch grid of 32px rounded-lg targets, with nested 32px rounded color swatches. Selected item gets a translucent ring and currentcolor bottom dot; focus/hover reduce opacity; disabled items dim. Ring color is derived from the item's color at 40% mix.
**motion:** No explicit transition or reduced-motion branch. Focus/hover/selected/disabled styles change immediately.
**interaction:** React Aria owns collection selection, controlled/uncontrolled value and keyboard behavior. Item gets color and can be disabled; examples use a controlled Color value. Each item example manually renders ColorSwatch as a child.
**limitations:** ["Exact React Aria 1.22.1 swatch selection/keyboard implementation is not in checkout.","Docs anatomy omits the ColorSwatch child used by every example; local wrapper does not render a default visible swatch itself, so bare items can be visually empty.","No token names, custom-color entry or save/persistence action is included.","Disabled flavor marks three options disabled but does not explain why; disabled selections remain visible only by color."]
**flozioFit:** {"judgment":"candidate","context":"Choosing from a small approved brand/theme palette when each color has a stable semantic name and visible selected state.","avoid":"Do not make color the only accessible name; supply labels/names and an exact custom-value route when palette options are insufficient."}
**tags:** ["single-selection-color-palette","swatch-grid","32px-target","selected-ring-and-dot","disabled-options","controlled-uncontrolled","docs-anatomy-child-missing","color-only-options-need-names","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/colors/color-swatch/color-swatch-picker-example.tsx`) — Git blob `1b22f8d5f847ebe742499fe6e5371cb6f26d8a22`: Controlled five-color palette with three columns by default and six at lg; aria-label Pick color.
  - **Controlled** (`src/components/examples/colors/color-swatch/color-swatch-controlled-example.tsx`) — Git blob `1ebc747c6caf6db614e707c24968e6713462089f`: Same five options centered with eight formatted color readouts/swatches below.
  - **Disabled items** (`src/components/examples/colors/color-swatch/color-swatch-picker-item-disabled-example.tsx`) — Git blob `79c50ee76811678a1186235277898cd4e78f3469`: Five colors with amber, pink and rose disabled; controlled value begins blue; readouts shown below.

## Color Slider (`color-slider`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/colors/color-slider.mdx` — Git blob `393071801ddda8a441f2c7d16ccb34625865ef1c`.
- Implementation/source files:
  - `src/components/ui/color-slider.tsx` — Git blob `38b3188c5c47ce85dc5dc6c71c9c4bd85a72a33b`
  - `src/components/ui/color-thumb.tsx` — Git blob `d497075f4c75ee770e5158b4e0fcd4e5601d2f47`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
  - `src/components/examples/colors/controlled-values.tsx` — Git blob `12bd1343098024653a5eb2d3ce994d38def43f0b`
**dependencies:** ["react-aria-components ColorSlider/SliderTrack/SliderOutput/ColorThumb 1.22.1 (internals not included)","@react-stately/color (controlled color parsing)","local Field styles/cx"]
**defaults:** {"orientation":"horizontal","channel":"caller-specified (examples use hue)","track":"6px horizontal height, full width","verticalTrack":"224px long x 24px","thumb":"24px, 32px focus-visible","checkerboard":"16px repeating conic overlay"}
**appearance:** Horizontal color gradient track with 24px hit-area height, checkerboard alpha pattern overlay and high-contrast circular thumb; vertical track is 224px long and 24px wide. Thumb grows on focus, drag state styles apply. Output is medium-weight text and hidden vertically. Disabled track becomes muted gray and thumb dims.
**motion:** No local transition duration or reduced-motion branch; focus/drag state styles are immediate. Underlying slider movement comes from React Aria interaction and color-channel style calculations.
**interaction:** React Aria maps a slider value to one color channel and supplies keyboard/pointer behavior. Controlled and default value forms are demonstrated. ColorSliderTrack overlays a checkerboard on its generated channel gradient; color output displays formatted value. Vertical example supplies an explicit accessible label.
**limitations:** ["Exact React Aria 1.22.1 channel defaults and interaction implementation are not in checkout.","ColorSliderTrack\u0027s explicit style function overrides any caller style and owns background composition.","Output is hidden in vertical orientation; consumers need another visible value readout if users need exact feedback.","Default example has no explicit visible Label or aria-label; other flavors show visible label or aria-label.","No bounds policy beyond channel behavior, color format selection or persistence is provided."]
**flozioFit:** {"judgment":"candidate","context":"Adjusting one color dimension such as hue alongside a color area or picker, with visible label and output where precision matters.","avoid":"Avoid using an unlabeled slider alone for a high-impact color setting; add exact value entry, contrast checking and a readable current value."}
**tags:** ["single-color-channel-slider","horizontal-vertical","alpha-checkerboard","24px-thumb-focus-growth","controlled-uncontrolled","label-and-output","vertical-output-hidden","disabled-muted-track","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/colors/color-slider/color-slider-example.tsx`) — Git blob `325001f29cf1ce736a718eac9edddc94e00f9dd3`: Uncontrolled hue slider defaulting to HSL red with output and explanatory description.
  - **With label** (`src/components/examples/colors/color-slider/color-slider-with-label-example.tsx`) — Git blob `e138f7b09dbc36c89e689e97901ec0add0e3e8f4`: Hue slider with visible Color Customizer label.
  - **Orientation** (`src/components/examples/colors/color-slider/color-slider-vertical-example.tsx`) — Git blob `9b1d9f0f5325b663cfb79c905391136f6fbf28f2`: Vertical hue slider centered in wrapper, explicit Fill Color aria-label, default HSL red; output hidden by local style.
  - **Controlled** (`src/components/examples/colors/color-slider/color-slider-controlled-example.tsx`) — Git blob `b5083c8063a14f37ef4d1972e9415900d1ff9098`: Controlled HSL blue hue with eight formatted color readouts and swatches.
  - **Disabled** (`src/components/examples/colors/color-slider/color-slider-disabled-example.tsx`) — Git blob `30fcaca04497c5dc91bd9678d814ae5c0978e6f5`: Disabled hue slider preset to HSL red with muted track/thumb.

## Color Picker (`color-picker`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/colors/color-picker.mdx` — Git blob `03f2bd7932268a664c71fb3f095e716963b3f41a`.
- Implementation/source files:
  - `src/components/ui/color-picker.tsx` — Git blob `cc745c79f7359db954672dd5619cf46faaee83b7`
  - `src/components/ui/color-area.tsx` — Git blob `9b4c83232cb321235d9a03b981908e005614fc46`
  - `src/components/ui/color-field.tsx` — Git blob `444006bbc8c0deb92bd34096de00b4f6b19e7426`
  - `src/components/ui/color-slider.tsx` — Git blob `38b3188c5c47ce85dc5dc6c71c9c4bd85a72a33b`
  - `src/components/ui/color-swatch.tsx` — Git blob `b1eed000c90d50dc1383c8c1c83f2e472d6756e0`
  - `src/components/ui/color-thumb.tsx` — Git blob `d497075f4c75ee770e5158b4e0fcd4e5601d2f47`
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
**dependencies:** ["react-aria-components ColorPicker/ColorPickerStateContext 1.22.1 (internals not included)","@react-stately/color parseColor (EyeDropper helper)","local ColorArea/ColorField/ColorSlider/ColorSwatch/ColorThumb/Popover/Button","@heroicons/react EyeDropperIcon","browser EyeDropper API if available"]
**defaults:** {"state":"controlled or uncontrolled per React Aria; docs/examples pass both value/onChange and defaultValue","trigger":"caller-composed Button; root itself renders only a styled div/provider","popover":"caller-managed open state and triggerRef","eyeDropper":"exported helper, not included in docs examples"}
**appearance:** Composition shell rather than finished picker: styled fit-content field wrapper around React Aria ColorPicker state provider. Docs example pairs a plain trigger button and current swatch with a popover containing an RGB two-axis area, HSB hue slider and labeled color text field.
**motion:** Popover open/close and color-control behavior are delegated to React Aria/local Popover. No picker-specific animation or reduced-motion branch. EyeDropper has no progress/error state.
**interaction:** ColorPicker provides shared React Aria state to composed controls; trigger/popover open state is manually controlled in examples. EyeDropper reads ColorPickerStateContext, opens native window.EyeDropper, parses returned sRGB hex and sets the shared color.
**limitations:** ["Exact React Aria ColorPicker state internals are not included in source checkout; dependencies remain source gaps.","Disabled demo disables only its trigger Button; it does not set ColorPicker isDisabled nor disable inner ColorArea/Slider/Field, so controlled open state or alternate access can expose active controls.","EyeDropper checks `window.EyeDropper` during render and can throw during server rendering if used in an SSR-rendered tree; no try/catch for rejected/cancelled open promise.","EyeDropper assumes ColorPickerStateContext exists and uses a non-null assertion; outside a provider the action fails.","Anatomy presents both controlled value and defaultValue and leaves popover management to caller; no reusable trigger/popover pattern is exported.","No alpha/format/contrast policy or persistence is included."]
**flozioFit:** {"judgment":"candidate-with-implementation-work","context":"Theme/brand color setting combining direct visual selection, exact text entry and a live swatch preview.","avoid":"Do not drop in as a finished picker without wiring controlled color state, popover lifecycle, disabled propagation, EyeDropper feature detection and accessible labels."}
**tags:** ["composed-color-picker-shell","color-area-slider-field-swatch","caller-managed-popover","controlled-color-state","native-eyedropper-helper","ssr-window-reference-risk","disabled-demo-only-disables-trigger","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/colors/color-picker/color-picker-example.tsx`) — Git blob `196bff6630beb75d4669a379cbcaf3c5acdb594b`: Controlled #0d6efd color with plain Select color trigger, swatch, manually controlled Choose color popover, RGB red/green area, HSB hue slider and aria-labeled text field.
  - **Controlled** (`src/components/examples/colors/color-picker/color-picker-controlled-example.tsx`) — Git blob `a8148d7d20016b8be4d8b44cfd84fef5b85a7a63`: Controlled HSL blue value and eight format/swatch readouts beside the same composed editor.
  - **Disabled** (`src/components/examples/colors/color-picker/color-picker-disabled-example.tsx`) — Git blob `c99fbca44a75f901bfde068a6474f0ad2c7b1870`: Trigger Button disabled while ColorPicker and inner editor are not disabled; popover remains wired to isOpen state.

## Color Field (`color-field`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/colors/color-field.mdx` — Git blob `bc8d6c7e9868bf013742562a71a553861cfe90ca`.
- Implementation/source files:
  - `src/components/ui/color-field.tsx` — Git blob `444006bbc8c0deb92bd34096de00b4f6b19e7426`
  - `src/components/ui/input.tsx` — Git blob `7cdc3863e7e29fa2a1767070d83efc2524778c17`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/components/examples/colors/controlled-values.tsx` — Git blob `12bd1343098024653a5eb2d3ce994d38def43f0b`
**dependencies:** ["react-aria-components ColorField 1.22.1 (exact behavior internals not included)","@react-stately/color parseColor/Color (controlled example)","local Input/InputGroup/Label/FieldError","@heroicons/react SwatchIcon (adornment examples)"]
**defaults:** {"value":"React Aria default when uncontrolled","name":"caller-defined; examples use color","format":"not locally specified","fieldStyling":"shared fieldStyles"}
**appearance:** Text input using shared rounded field/focus/invalid/disabled styling, optional visible label and field error. Prefix and suffix flavors add a muted swatch icon using InputGroup spacing; controlled version pairs the input with eight formatted color readouts and swatches.
**motion:** No custom animation or reduced-motion branch; validation and input state styling are shared with Input/Field.
**interaction:** React Aria ColorField handles color parsing, keyboard editing, format/value state and required/disabled behavior. Controlled example parses an initial hex color and updates the value; prefix/suffix icons are decorative. Validation example prevents form navigation and saves nothing.
**limitations:** ["Exact React Aria ColorField parser/format behavior is not included in this checkout.","Validation example only prevents submit; no persistence or success/error outcome is implemented.","No explicit format, alpha policy, color-space policy or contrast validation is configured by the component examples.","Adornment icons do not open a picker or provide an action; they only frame the field visually."]
**flozioFit:** {"judgment":"candidate","context":"Exact color entry in theme or brand settings, especially alongside a swatch and synchronized format previews.","avoid":"Do not rely on a bare hex input when the workflow needs color picking; define allowed formats/alpha and contrast requirements explicitly."}
**tags:** ["color-value-text-entry","react-aria-color-parsing","controlled-value","hex-example","prefix-suffix-swatch-icon","required-validation","disabled","formatted-color-readouts","no-contrast-validation","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/colors/color-field/color-field-example.tsx`) — Git blob `43bd8c67e29b59a14de4976c2c2dfb028ff7b00b`: Uncontrolled named Color input with #155DFC placeholder.
  - **Prefix** (`src/components/examples/colors/color-field/color-field-with-prefix-example.tsx`) — Git blob `5b33e2d6133d5f9b2ea164676a505ed681b56a71`: Leading decorative SwatchIcon before the hex input.
  - **Suffix** (`src/components/examples/colors/color-field/color-field-with-suffix-example.tsx`) — Git blob `8a18024968753089ab75a999881bfd16d0f4a971`: Trailing decorative SwatchIcon after the hex input.
  - **Controlled** (`src/components/examples/colors/color-field/color-field-controlled-example.tsx`) — Git blob `fa001a1098bf2a2b50c708c128bd1b73f8e703d4`: Controlled #155DFC value with eight color-format readouts and swatches.
  - **Disabled** (`src/components/examples/colors/color-field/color-field-disabled-example.tsx`) — Git blob `919efc5e2294606ac87bfff91d069ff47f9304e1`: Disabled Color field with shared muted styling.
  - **Validation** (`src/components/examples/colors/color-field/color-field-validation-example.tsx`) — Git blob `b02467691f752810c3eee6c7964ec71620f40346`: Required Color in a form with FieldError and Save; handler only prevents default.

## Color Area (`color-area`)

- Kind/status: `registry:ui` / `source-reviewed-with-dependency-source-gap`.
- Official documentation: `src/content/docs/components/colors/color-area.mdx` — Git blob `19288c5edbd82ee67ef3bca7b2a4a0d6953d3ca6`.
- Implementation/source files:
  - `src/components/ui/color-area.tsx` — Git blob `9b4c83232cb321235d9a03b981908e005614fc46`
  - `src/components/ui/color-thumb.tsx` — Git blob `d497075f4c75ee770e5158b4e0fcd4e5601d2f47`
  - `src/components/examples/colors/controlled-values.tsx` — Git blob `12bd1343098024653a5eb2d3ce994d38def43f0b`
**dependencies:** ["react-aria-components ColorArea/ColorThumb 1.22.1 (internals not included)","@react-stately/color 3.10.1 (controlled demo parsing)","local ColorThumb","cx utility"]
**defaults:** {"size":"224px square (size-56)","thumb":"24px circle, grows to 32px on focus-visible","colorSpace":"React Aria default when omitted; exact dependency implementation not pinned locally","xChannel":"React Aria default unless provided","yChannel":"React Aria default unless provided"}
**appearance:** 224px square color plane with muted backing and a centered draggable 24px white-ring thumb; focused thumb grows to 32px. Thumb carries black outer/inset contrast rings, drag state and disabled treatment. Parent exposes React Aria's generated channel gradient via defaultStyle and removes it while disabled.
**motion:** No local animation or reduced-motion handling; focused thumb size and drag state are CSS state styles without explicit duration.
**interaction:** React Aria provides two-dimensional color selection, pointer and keyboard interactions, color-space/channel mapping, controlled values and disabled behavior. Caller can compose a channel slider for the third color dimension. ControlledValues renders swatches and textual values in eight formats.
**limitations:** ["Exact React Aria ColorArea channel/color-space defaults and interaction source are not in this checkout; they remain dependency-provided and source-gap tagged.","Wrapper ignores any supplied children because its explicit ColorThumb child replaces props.children; the documented/default composition is one thumb, not a customizable child tree.","The disabled style removes gradient background, leaving muted fill; color value remains present but visually unavailable.","Combined slider example\u0027s ColorField receives a value without onChange, so it is display-only despite rendering an input-shaped field.","No contrast or gamut warning, color name, value-preservation policy or persistence is included."]
**flozioFit:** {"judgment":"candidate","context":"Visual brand/theme color configuration where a user needs to choose two channels directly and see synchronized formats or swatches.","avoid":"Do not use alone when exact brand values, accessibility contrast, alpha policy or persistence matter; pair with labeled numeric/hex entry and validation."}
**tags:** ["two-dimensional-color-picker","224px-square-plane","draggable-keyboard-thumb","channel-and-color-space-props","controlled-uncontrolled","disabled-state","optional-third-channel-slider","formatted-value-preview","dependency-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/colors/color-area/color-area-example.tsx`) — Git blob `f5ba88a849be643d983d028098653d8f88a5539d`: Default color plane with the wrapper-injected thumb; no explicit value or channel props.
  - **Channel** (`src/components/examples/colors/color-area/color-area-channel-example.tsx`) — Git blob `a883eb9bf666d1bcfec0dc44f00e95434294a4d0`: Maps x to alpha and y to blue; remaining channel/color space use dependency defaults.
  - **Space** (`src/components/examples/colors/color-area/color-area-space-example.tsx`) — Git blob `9d555b7d081432a35c43ebbc1100ad4a1cb27414`: Sets RGB color space, leaving channel axes at dependency defaults.
  - **Controlled** (`src/components/examples/colors/color-area/color-area-controlled-example.tsx`) — Git blob `de0e8c52abfcec3706d7733935b059fb4a95b655`: Controlled HSL red value with eight formatted color readouts and swatches.
  - **Disabled** (`src/components/examples/colors/color-area/color-area-disabled-example.tsx`) — Git blob `9ea3e1d5d0e6bf3449e946b1ce7cce7f189e662b`: Disabled area; example explicitly supplies ColorThumb, but wrapper's own child remains the rendered thumb.
  - **With slider** (`src/components/examples/colors/color-area/color-area-with-slider-example.tsx`) — Git blob `11190e46d8cb3ed018bb3d222160b7ea0c654740`: Controlled HSL area maps saturation/lightness, hue slider adjusts third channel, and hex ColorField displays current value without onChange.

## Carousel (`carousel`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/media/carousel.mdx` — Git blob `03c17df048cb0455dd3e27e9db674d260662edf1`.
- Implementation/source files:
  - `src/components/ui/carousel.tsx` — Git blob `627c779b2f6f447e9e7b2967c1675a163039cdb8`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
**dependencies:** ["embla-carousel-react 8.6.0 (MIT; implementation not included)","embla-carousel-autoplay 8.6.0 (MIT; used by Autoplay flavor)","@heroicons/react 20/solid chevrons","local Button/Card","React context/effects"]
**defaults:** {"orientation":"horizontal","axis":"x","opts":"none","plugins":"none","slideBasis":"100% unless overridden","buttonIntent":"outline","buttonSize":"sq-sm","autoplay":"off unless plugin supplied"}
**appearance:** Embla viewport clips a flex track; items are full-basis by default with 16px start/top gutters. Consumer className can show partial slides. Handler aligns controls right horizontally or centers them vertically. Previous/next are circular small outline icon buttons disabled at ends; vertical mode rotates controls 90 degrees.
**motion:** Embla performs slide motion; speed/easing are library behavior/options rather than local styles. Autoplay flavor advances every 1000ms and pauses on mouse enter, resets on leave, and stops on interaction. No local reduced-motion or keyboard-focus pause policy.
**interaction:** Embla API drives prev/next, orientation, loop/alignment options, plugins and setApi. ArrowLeft/ArrowRight on any focused descendant of the root prevent default and scroll prev/next, regardless of vertical orientation or RTL. Selected state updates button disabled states on select/reInit.
**limitations:** ["The carousel effect subscribes to both select and reInit but cleanup removes only select; reInit listener can remain on API teardown/change.","Keyboard handling always maps horizontal arrow keys and intercepts events captured anywhere inside the region, including interactive descendants; no vertical/RTL mapping or focus-sensitive guard.","Autoplay demo lacks a pause/play control and only pauses on mouse hover; it has no reduced-motion check or focus pause.","The unlinked API example registers a select callback without cleanup and gives every dot the same aria-label based on current slide, not that dot\u0027s target index.","Docs claim CarouselItem supports href, but local wrapper extends and renders a div with no link behavior.","Carousel has aria-roledescription=carousel region but no local aria-label/name or per-slide roledescription/slide count."]
**flozioFit:** {"judgment":"conditional","context":"Browse a small curated set of visual assets, recent projects or feature previews where partial adjacent slides clearly signal more content.","avoid":"Avoid autoplay for critical content, dense tables or mobile workflows requiring precise scanning; provide pause/keyboard/touch controls and meaningful labels if used."}
**tags:** ["embla-carousel","horizontal-vertical-axis","prev-next-controls","loop-alignment-options","autoplay-plugin","1000ms-autoplay-demo","arrow-key-capture","autoplay-accessibility-gap","carouselitem-href-doc-mismatch","api-dot-label-bug","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/media/carousel/carousel-example.tsx`) — Git blob `5a188a40c1be126edd7959ebda2c36a6bf594c07`: Seven image slides, each basis 1/2, with previous/next handler; max-xs container.
  - **Orientation** (`src/components/examples/media/carousel/carousel-orientation-example.tsx`) — Git blob `05165fadd86f8b8c5f515c286c1750e590b45039`: Vertical product-card rail with 10 items, 256px viewport, half/third slide basis and snap-y/snap-center classes.
  - **Options** (`src/components/examples/media/carousel/carousel-options-example.tsx`) — Git blob `15afab042cef9a64237fca46b9fe3d9ccda1483b`: 16 numbered cards, centered alignment, looping, responsive half/third slide widths.
  - **Autoplay** (`src/components/examples/media/carousel/carousel-autoplay-example.tsx`) — Git blob `86c8fc0a33b56da3a89743bfc68ffc1682514393`: Ten text product cards, center alignment and loop; 1s autoplay plugin stops on interaction and pauses/resets on mouse enter/leave.
  - **API pagination controls** (`src/components/examples/media/carousel/carousel-api-example.tsx`) — Git blob `d25973b8ab8ad6eaf593104e3111ec6bf2809c94`: Ten numeric slides, dot buttons plus previous/next, reads snap list/current snap via CarouselApi; dot aria-label incorrectly says current slide for every dot, event subscription has no cleanup.

## Card (`card`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/surfaces/card.mdx` — Git blob `2f4b3cea1ed7bc346d0f40560df00c711acbf48d`.
- Implementation/source files:
  - `src/components/ui/card.tsx` — Git blob `1fdd9c6938ee13eb46ad189e8a7792b59c763294`
**dependencies:** ["cn utility","native div composition; example flavors compose local Button, Menu, Form, Checkbox, TextField, Table, Pagination and Link"]
**defaults:** {"layout":"flex column","gap":"--spacing(6) = 24px","background":"card token","radius":"rounded-lg","shadow":"shadow-xs","horizontalSectionPadding":"card-spacing variable"}
**appearance:** Vertical bordered surface with card-token background, rounded-lg corners, small shadow and configurable spacing. Header uses a two-row grid with optional right-aligned action; content/header/footer share horizontal gutter. Table-aware selectors handle overflow and bleed alignment. CardFooter aligns items and has table-aware spacing.
**motion:** No card-specific animation or reduced-motion branch; child controls own any interaction transitions.
**interaction:** Card and sections are structural native divs, not interactive. CSS custom property `--card-spacing` controls vertical gaps, card vertical padding and section gutters. Header title/description props render helper subcomponents; string-only children are treated as a title.
**limitations:** ["CardDescription spreads props twice in JSX; caller-supplied data-slot in the final spread can override its data-slot marker.","CardHeader renders title/description only when truthy, so an empty string omits the requested child.","Login demo form has no submit handler/authentication and contains typo \u0027Don\u0027t loose the level\u0027.","Table demo actions are menu labels only; pagination links are all `#`; no CRUD/routing behavior is implemented.","Card itself provides no semantic landmark/heading structure; composition must supply appropriate document semantics."]
**flozioFit:** {"judgment":"candidate","context":"Contain related settings, a compact form, report summary or tabular project data with consistent sections and optional header actions.","avoid":"Do not wrap every datum in a card; use open layout for simple content and ensure nested tables get a deliberate overflow strategy."}
**tags:** ["sectioned-surface","header-content-footer","adjustable-card-spacing","header-action-slot","table-bleed-support","structural-div-no-semantics","login-demo-no-auth","table-actions-inert","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/surfaces/card/card-example.tsx`) — Git blob `efdc042000bedb4153763f245a407d5cedcc85b8`: Monthly Report with title, description, financial copy and View Details button.
  - **With form** (`src/components/examples/surfaces/card/card-login-form-example.tsx`) — Git blob `1c43c9207664d7eeffefdaa6e553fb21bc3d54cf`: Responsive login form with required email/password, Remember me, Forgot password link and Login button; no auth or submit behavior.
  - **Action** (`src/components/examples/surfaces/card/card-action-example.tsx`) — Git blob `64c8fb1e3bde9f636fd1f47124209c3b1ec70c49`: Customers header with right-aligned Export menu offering inert PDF/CSV labels.
  - **With table** (`src/components/examples/surfaces/card/card-table-example.tsx`) — Git blob `732a294a798bdce4179e2bfd074b8627fb663c9e`: Users data table with row action menus plus desktop and compact mobile pagination presentations, all pagination destinations are #.

## Breadcrumbs (`breadcrumbs`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/navigation/breadcrumbs.mdx` — Git blob `1f61f3ec1d14d1fd6cfc457c4793177f6296348b`.
- Implementation/source files:
  - `src/components/ui/breadcrumbs.tsx` — Git blob `a6fd6411f29fbbedec6a6fef733cfbf3f7b4316c`
  - `src/components/ui/link.tsx` — Git blob `54ccab6e9a21b6bd0d58eaa18de97828ea5e91e8`
  - `src/components/ui/menu.tsx` — Git blob `f777b7dadcc4c2fc8929520c732906b45b24bc42`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
**dependencies:** ["react-aria-components Breadcrumbs/Breadcrumb/Link 1.22.1 (internals not included)","@heroicons/react ChevronRightIcon; optional ellipsis/menu demo icons","local Link/Menu/Button","React context/use"]
**defaults:** {"separator":"chevron","layout":"flex items-center gap-2","itemTypography":"text-sm","currentItemSeparator":"none"}
**appearance:** Horizontal compact hierarchy with 14px text and muted chevron separators by default; slash is an alternate. Each item can wrap a local Link; current item receives React Aria current state and gets no trailing separator. Menu flavor replaces one hierarchy level with an ellipsis trigger and popup menu.
**motion:** No local animation or reduced-motion branch; current state and menu transitions belong to React Aria primitives.
**interaction:** React Aria Breadcrumbs manages hierarchy/current-item semantics. Collection flavor accepts dynamic items and onAction to truncate the trail at the selected item. Menu flavor opens choices for a middle branch. Separator can be configured globally or per item in type, though local context override can supersede per-item setting when a group separator is supplied.
**limitations:** ["The docs type says separator is chevron/slash/boolean but prose says `separator=\"false\"`; source expects boolean false.","Breadcrumbs wrapper does not destructure the custom separator before spreading props into React Aria BreadcrumbsPrimitive; source forwards the custom property as well as using it in context.","Docs recommend unique per-item separator, but when a group-level separator is set, item context value takes precedence over each item\u0027s separator prop.","Every example uses placeholder hrefs or hard-coded docs links; current destinations need real route data.","Collections demo truncates client state only and does not perform route navigation; menu demo contains a six-option fixed menu."]
**flozioFit:** {"judgment":"candidate","context":"Compact path through nested workspaces, projects, lists and detail views, with a menu for deep sibling branches.","avoid":"Do not show a long, unresponsive trail as a static label; use correct route links, accessible current-page naming and a responsive truncation strategy."}
**tags:** ["hierarchical-navigation","chevron-or-slash-separators","current-page-last","branch-menu","dynamic-trail-truncation","placeholder-demo-routes","separator-prop-conflict","react-aria-breadcrumb-semantics","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/navigation/breadcrumbs/breadcrumbs-example.tsx`) — Git blob `1252814638c0ad828d303385fc2646476a7e6b24`: Home > Design System > Collections; first two placeholder links and final current label.
  - **Separator** (`src/components/examples/navigation/breadcrumbs/breadcrumbs-separator-example.tsx`) — Git blob `c5cbd262f784761bc5fbdb9a1f04713850ed5229`: Same three-level trail with slash separators.
  - **Menu** (`src/components/examples/navigation/breadcrumbs/breadcrumbs-menu-example.tsx`) — Git blob `d3044722aa36e17de5b8c532903793237b37ca27`: Home, ellipsis menu for six fixed docs destinations, then Navbar current page.
  - **Collections** (`src/components/examples/navigation/breadcrumbs/breadcrumbs-collections-example.tsx`) — Git blob `eff44f749b5c464d9c485494475f246ed5a0b011`: Data-driven Dashboard > Reports > 2024 Quarterly Review; selecting an item slices later levels away.
  - **Current** (`src/components/examples/navigation/breadcrumbs/breadcrumbs-current-example.tsx`) — Git blob `93540012d1a5188150b6681500b6530f8c52c923`: Home > Components > Navbar current item receives current:text-primary styling.

## Badge (`badge`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/statuses/badge.mdx` — Git blob `e6e42ce6b2c93bca59c9c9f37ca06a7a5100eaf7`.
- Implementation/source files:
  - `src/components/ui/badge.tsx` — Git blob `b532bc01545d1ea3c2852e17b19f976131bf16b0`
**dependencies:** "tailwind-variants"
**defaults:** {"intent":"primary","isCircle":true,"display":"inline-flex","font":"text-xs/5 medium","transitionDuration":"200ms"}
**appearance:** Compact inline status text with small horizontal padding, thin transparent border, intent-colored background/foreground and optional rounded or near-square corners. Six intents are implemented in the variant demo (primary, secondary, success, info, warning, danger); outline is also supported. Children may include a 12px data-slot=icon icon.
**motion:** A 200ms CSS transition is configured; the only visual state rule changes background on an ancestor's group-hover or group-focus. No custom animation or reduced-motion branch.
**interaction:** Native span presentation only; no click/selection behavior. Standard React children and span props are forwarded. Intent/isCircle drive Tailwind Variants.
**limitations:** ["Docs claim square is default, but source default isCircle=true, so the default badge is circular/pill-shaped.","Docs mention light/dark and custom colors, but local source exposes only primary, secondary, success, info, warning, danger and outline; no light/dark or custom color prop is implemented.","The group-hover/focus background rule only responds when a containing ancestor has group state; Badge itself is not interactive.","No accessible status semantics, live announcement or icon meaning is added automatically; authors must provide text and suitable semantics for changing status."]
**flozioFit:** {"judgment":"candidate","context":"Short, stable status/category labels such as Draft, Needs review, Active or Priority beside real project content.","avoid":"Do not rely on hue alone or use as a button; provide explicit text, and use live/status semantics only when asynchronous updates need announcement."}
**tags:** ["compact-status-label","seven-intents","pill-default","outline-variant","noninteractive-span","200ms-color-transition","group-hover-style","docs-default-shape-mismatch","docs-intent-list-mismatch","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/statuses/badge/badge-example.tsx`) — Git blob `c8f371d75ae6159144dbc6596699b31bbaa57d51`: Primary Label pill using default intent and default circle shape.
  - **Intent** (`src/components/examples/statuses/badge/badge-intent-example.tsx`) — Git blob `aea2d77a490ed7106535bbf08b56d67e13bc6814`: Six color chips for primary, secondary, success, info, warning and danger; omits the available outline intent.
  - **Shape** (`src/components/examples/statuses/badge/badge-shape-example.tsx`) — Git blob `abf1a4559fcced34b747b4da000f33e369e6c049`: Label pill explicitly sets isCircle=true, matching default rather than demonstrating an alternate shape.

## Avatar (`avatar`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/media/avatar.mdx` — Git blob `0f98a9201bcdd19e47586c930dc6b9be1f4693e9`.
- Implementation/source files:
  - `src/components/ui/avatar.tsx` — Git blob `80767346bde8773c896edd3c399fb49107e99908`
**dependencies:** ["cn utility","native span/img/SVG; no image component dependency"]
**defaults:** {"size":"md = 32px","isSquare":false,"src":null,"alt":"empty string","sizeScale":{"xs":"20px","sm":"24px","md":"32px","lg":"40px","xl":"48px","2xl":"56px","3xl":"64px","4xl":"80px","5xl":"96px","6xl":"112px","7xl":"128px","8xl":"144px","9xl":"168px"}}
**appearance:** Inline square box with circular clipping by default and 20% corner rounding when isSquare. Image fills the frame with object-cover. Optional initials are centered uppercase SVG text under the image; size ranges 20Ã¢â‚¬â€œ168px. A subtle one-pixel outline is present.
**motion:** No animation, loading transition or reduced-motion branch.
**interaction:** Pure display component. Caller provides image URL, alt, optional initials, shape, size and native span props. Initials render beneath the image in the same grid; no onError fallback or image-load state is implemented.
**limitations:** ["Docs claim initials are used when the image fails, but source does not handle image error or hide the failed image; when both src and initials are set, the image is layered over initials and may obscure them if broken.","The avatar group docs refer to an AvatarGroup component, but no such local component exists; the example is a manually overlapped flex div.","Avatar group example omits alt and aria labels, and its user name values are not used; images therefore have empty accessible names.","Basic example alt is a literal ellipsis, not a descriptive person name.","No online status, fallback color, initials derivation, loading state, or accessibility labeling policy is built in."]
**flozioFit:** {"judgment":"candidate","context":"User, owner, assignee or collaborator identity alongside task, workspace or comment content; overlapping group can summarize small collaborator sets.","avoid":"Do not use empty-alt grouped images as the only identity signal; provide labels and an explicit resilient image-error fallback. Prefer a count/overflow treatment when many collaborators are present."}
**tags:** ["user-avatar","image-and-initials-layer","12-sizes-20px-to-168px","circular-or-rounded-square","image-object-cover","no-onerror-fallback","avatar-group-is-example-only","empty-alt-group-example","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Basic** (`src/components/examples/media/avatar/avatar-basic-example.tsx`) — Git blob `08384c5049cb7b4890755aa62c5e36de2aa6bad9`: Slash image from local public asset; alt is the literal ellipsis.
  - **Fallback initials** (`src/components/examples/media/avatar/avatar-initials-example.tsx`) — Git blob `d827eecd78f77b29a5d8f7696c727f5f2a0af9f9`: Initials SH shown with src empty; demonstrates intentional initials-only mode, not image-error fallback.
  - **Shape** (`src/components/examples/media/avatar/avatar-shape-example.tsx`) — Git blob `645a4d5b7dd44876dddb484f3297872ed47d8092`: Circular local Slash image beside a rounded-square remote Kurt Cobain image.
  - **Size** (`src/components/examples/media/avatar/avatar-size-example.tsx`) — Git blob `17f813b0f74eecb9870464a67927ffc157f4d7f0`: Four images at sm, md, lg and xl sizes.
  - **Avatar group** (`src/components/examples/media/avatar/avatar-group-example.tsx`) — Git blob `b034d5471dacf4d4cde771ac0413fedc9bc97f30`: Five manually overlapped 32px images; names are present in data but not rendered or passed as alt.

## Tag Field (`tag-field`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/forms/tag-field.mdx` — Git blob `c89f5413a03299ad6801a01cbfe2b082f8c054d8`.
- Implementation/source files:
  - `src/components/ui/tag-field.tsx` — Git blob `f1bf3203e7206a119ca972fb9d627263181b599e`
  - `src/components/ui/tag-group.tsx` — Git blob `fc995496ffb7bd2e34de9ff35b3aea70804278bf`
  - `src/components/ui/text-field.tsx` — Git blob `ecb7b07ff1e6c602b26e34e59592b5e78e884ec4`
  - `src/components/ui/input.tsx` — Git blob `7cdc3863e7e29fa2a1767070d83efc2524778c17`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["react-aria-components TextField/TagGroup/TagList/Tag (1.22.1; implementation internals not included)","React useState/useEffect/useMemo/useRef","local TextField/TagGroup/Tag/Input/FieldError","cn/cx utilities"]
**defaults:** {"value":"empty Set","splitPattern":"/[,;]/ (comma or semicolon)","name":"tags","requiredMessage":"At least one item is required","inputValue":"empty string"}
**appearance:** Text entry using the shared TextField/Input treatment; accepted values render below as small rounded outline chips with an X-circle remove affordance. Chips wrap onto multiple lines. Invalid required state uses the shared field error style.
**motion:** No custom animation or reduced-motion branch; tags appear/disappear through React state and standard CSS state styling.
**interaction:** Enter/comma/semicolon submits trimmed input; comma/semicolon also split multiple values. Whitespace is normalized, duplicates are ignored case-insensitively, and empty tokens are dropped. Backspace behavior is not customized. Selection and text can be controlled independently. Required validity is checked on submit and browser validity reported; input blur also marks touched.
**limitations:** ["Exact React Aria 1.22.1 internals are not in checkout; local code composes these primitives and owns tag parsing/removal.","The disabled example disables only the child Input, not TagField itself; TagField still passes its onRemove handler to rendered chips, so existing tags may remain removable.","The hidden serialized input joins values with commas, which is ambiguous if tags themselves contain commas.","Using Selection=\u0027all\u0027 yields an empty visible/serialized list, and removal/addition are short-circuited; that sentinel is not a useful tag-field value.","Required validity is custom-checked on submit; no live required error appears until blur or submit. The hidden required input is read-only, visually hidden and aria-hidden.","The default pattern supports commas and semicolons but not Enter splitting inside text; Enter triggers tokenization."]
**flozioFit:** {"judgment":"candidate","context":"Small sets of user-entered coupon codes, project labels or keywords, with duplicates normalized and explicit add/remove affordances.","avoid":"Do not use for controlled vocabularies needing suggestions, large collections, tags with delimiter characters, or where selecting a tag represents a permission/security boundary."}
**tags:** ["multi-value-tag-input","enter-comma-semicolon-add","case-insensitive-deduplication","controlled-tags-and-text","removable-wrapped-chips","required-form-validation","hidden-comma-serialization","disabled-example-removal-gap","selection-all-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/forms/tag-field/tag-field-example.tsx`) — Git blob `9e32b72cd34422fe46c4771873768fbc26482013`: Coupon codes entered into an uncontrolled field; placeholder instructs Enter to add.
  - **Controlled** (`src/components/examples/forms/tag-field/tag-field-controlled-example.tsx`) — Git blob `f98424b253a04ce72fa67b30371572a00c202a17`: Starts with WELCOME10 and FREESHIP; controlled input strips non-alphanumerics, uppercases, caps at 10, and shows a character counter.
  - **Disabled** (`src/components/examples/forms/tag-field/tag-field-disabled-example.tsx`) — Git blob `aa11860ead731de69cfc3bf62640536003a2ed64`: Child Input is disabled but TagField itself is not marked disabled, leaving existing chip removal behavior enabled if any tags are present.

## Radio Group (`radio-group`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/forms/radio-group.mdx` — Git blob `ab13d7f1899258bbe51da0c900b0a5ad04108c08`.
- Implementation/source files:
  - `src/components/ui/radio.tsx` — Git blob `93283e812fff7286ea694740583a53be25c4f3ce`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["react-aria-components 1.22.1 (Apache-2.0; implementation internals not included in source checkout)","tailwind-variants/cn/cx utilities","local Field Label/Description/FieldError"]
**defaults:** {"orientation":"vertical (React Aria default; local layout space-y-3)","selection":"single choice","radioIndicator":"18px desktop / 16px sm; inner dot 8px / ~7px","fieldGrid":"18px control column + flexible label/description"}
**appearance:** Vertical labeled choice rows by default. Each radio has a circular outlined indicator with a small inner hover hint; selection fills it with primary color and a white center. Focus-visible adds a double-offset ring; invalid selection uses danger colors. Optional descriptions align beneath labels; horizontal orientation is passed through to the underlying group.
**motion:** Selected/hover/focus state uses transition styling without an explicit duration in the component; no custom animation or reduced-motion branch.
**interaction:** React Aria RadioGroup supplies single-selection semantics, controlled/uncontrolled state, orientation, keyboard interaction, disabled/required and validation. RadioField composes each choice label and optional description; Radio uses render props for selected/invalid visual state.
**limitations:** ["Exact React Aria 1.22.1 radio implementation is not included in the checkout; package internals are not independently source-inspected.","The docs mention an accessible-name-only pattern but provide no corresponding source example; consumers must supply aria-label or aria-labelledby when omitting visible Label.","The controlled demo echoes the selected raw value; use human-readable safe summaries for real selections.","Validation demo has a no-op onSubmit and demonstrates neither persistence nor post-submit feedback."]
**flozioFit:** {"judgment":"candidate","context":"Mutually exclusive settings such as billing cadence, notification preference, plan or payment method when options and consequences are visible together.","avoid":"Avoid long or highly numerous choices; use a select/searchable chooser when the list is lengthy. Explain consequential choices and do not treat selection as saved until persisted."}
**tags:** ["single-choice-group","radio-options","vertical-horizontal-orientation","controlled-uncontrolled","per-option-description","required-validation","disabled","keyboard-selection","accessible-name-required-without-label","selection-not-persisted-by-demo","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/forms/radio-group/radio-group-example.tsx`) — Git blob `04d8669861a578ee0c35968eaa9cdd5f90150416`: Billing Cycle with monthly/quarterly/yearly choices, group helper and per-option billed interval descriptions.
  - **Orientation** (`src/components/examples/forms/radio-group/radio-group-orientation-example.tsx`) — Git blob `0a3265908309af6ae2d4c0d4384b6ad17d38c325`: Horizontal Payment method group with five options and no descriptions.
  - **Description** (`src/components/examples/forms/radio-group/radio-group-description-example.tsx`) — Git blob `7d68ebcb0e321785debc12d7ee437d05c818f3a4`: Notification Preference defaults to SMS; four options each have explanatory copy.
  - **Validation** (`src/components/examples/forms/radio-group/radio-group-validation-example.tsx`) — Git blob `a3a2efc415cf288043430fe28d2b9968204ab1c6`: Required Features group with three detailed options, FieldError and Submit; submit handler is a no-op.
  - **Controlled** (`src/components/examples/forms/radio-group/radio-group-controlled-example.tsx`) — Git blob `f156031114334114a3d1a1f6ffc800d2d7061338`: Controlled Features group with five choices and visible selected-value echo.
  - **Uncontrolled** (`src/components/examples/forms/radio-group/radio-group-uncontrolled-example.tsx`) — Git blob `5dd8317ab1c20f1b831de523391e812cca793b68`: Uncontrolled Features group defaults to Theme among four options.
  - **Disabled** (`src/components/examples/forms/radio-group/radio-group-disabled-example.tsx`) — Git blob `d2a17f8349b30436391098bcfdea2cb90d47a0ab`: Disabled Features group with five dense long-label options.

## Number Field (`number-field`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/forms/number-field.mdx` — Git blob `dd3f2f8c859a0cc10863bb5604f985ad4eb6f6eb`.
- Implementation/source files:
  - `src/components/ui/number-field.tsx` — Git blob `93f60b28feb557ad31c004dfc30c3a725066aa9d`
  - `src/components/ui/input.tsx` — Git blob `7cdc3863e7e29fa2a1767070d83efc2524778c17`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["react-aria-components 1.22.1 (Apache-2.0; dependency internals not included in source checkout)","@heroicons/react 20/solid PlusIcon/MinusIcon","local Input/InputGroup/fieldStyles","cx utility"]
**defaults:** {"value":"React Aria default when uncontrolled; examples omit min/max/step so no local range configured","stepperButtons":"increment/decrement slots","buttonMinimumWidth":"44px (min-w-11), 34px at sm","inputGutterEnd":"20 spacing units"}
**appearance:** Number input shares the rounded field border and focus/invalid/disabled treatments. Tabular digits; two trailing equal-height +/- buttons sit in a divided rounded-end group. Buttons have at least 44px target width by default (34px at sm), muted icons, hover/pressed color and fill, and disabled treatment.
**motion:** No custom animation or reduced-motion branch; hover and pressed state colors/fills are immediate CSS state styles.
**interaction:** React Aria NumberField manages numeric parsing, controlled/uncontrolled values, validation, keyboard behavior, range and step semantics. Increment/decrement buttons use React Aria Button slots. This wrapper supplies no min/max/step defaults and embeds the Input in InputGroup.
**limitations:** ["Exact React Aria 1.22.1 NumberField implementation is not checked into the pinned Intent UI source; behavior beyond local slot wiring and documented API is dependency-provided.","The five examples do not set min, max, or step, so they demonstrate generic numeric entry rather than a bounded domain quantity.","Validation example only prevents form submit and does not store or report values.","No currency, unit, locale-specific suffix, or domain formatting is added by this component."]
**flozioFit:** {"judgment":"candidate","context":"Numeric project settings such as quantity, duration, seat counts or dimensions when increment/decrement controls are useful and the business range is explicitly configured.","avoid":"Do not use for identifiers or free-form numeric strings; set meaningful min/max/step and units for the actual domain, and provide server-side constraints where needed."}
**tags:** ["numeric-input","increment-decrement-stepper","tabular-numerals","controlled-uncontrolled","react-aria-numberfield","validation","disabled","no-domain-range-defaults","no-currency-formatting","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/forms/number-field/number-field-example.tsx`) — Git blob `6deba2da4940aaa1c8d0fae904c1b1231dfca15e`: Empty Cookies quantity with label and increment/decrement steppers.
  - **Controlled** (`src/components/examples/forms/number-field/number-field-controlled-example.tsx`) — Git blob `2a6f871d031745851d0d5d0605fbb12d04eb9bc3`: Controlled Width starts at 1280; supporting text echoes its current value.
  - **Uncontrolled** (`src/components/examples/forms/number-field/number-field-uncontrolled-example.tsx`) — Git blob `c4f1ff804a63bd6069928b955c583a1a938776eb`: Uncontrolled Width starts at 302.
  - **Validation** (`src/components/examples/forms/number-field/number-field-invalid-example.tsx`) — Git blob `d2c5ff481f69df0788524e94e72421b25f53635c`: Required Cookies field with FieldError and Submit; handler only prevents navigation.
  - **Disabled** (`src/components/examples/forms/number-field/number-field-disabled-example.tsx`) — Git blob `2deb91e6f589ee9a2bd2a98992cc1e3db9955da8`: Disabled Cookies field and muted stepper controls.

## Input OTP (`input-otp`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/forms/input-otp.mdx` — Git blob `856077fe1c035e8d7e46dfd23074e624eeabc08b`.
- Implementation/source files:
  - `src/components/ui/input-otp.tsx` — Git blob `e7fef868aa9815c09bc56a086ed5e6476af6f32c`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
**dependencies:** ["input-otp 1.5.0 (MIT; package-lock resolves this although package.json range starts at ^1.4.2)","@heroicons/react 20/solid","React use(context)","local Field Label/fieldStyles","cn utility"]
**defaults:** {"maxLength":"caller supplied; examples use 6","slotSize":"36px (size-9)","caretAnimation":"animate-caret-blink duration-1000","container":"shared fieldStyles"}
**appearance:** Six individual square 36px digit cells in a joined rounded segmented border; focused cell gains ring, ring-tinted fill and elevated stacking. A thin fake caret blinks in the active empty slot. Optional separator uses a small minus icon between groups.
**motion:** The only local motion is the fake caret's animate-caret-blink at a 1000ms duration. No local reduced-motion branch is defined; the caret is rendered only when input-otp context reports hasFakeCaret.
**interaction:** The input-otp package provides real input behavior, slot state, grouping and controlled value callbacks. Intent UI maps context slots to character, active state and fake caret; callers compose label, control, groups, slots, optional separator, field description and maxLength.
**limitations:** ["The local repository does not include the resolved input-otp package implementation, so package internals beyond the exposed context/props are not source-inspected.","The docs API excerpt declares containerClassName only for InputOTP and className/index for the slot; forwarded props preserve the underlying OTPInput API.","Validation/security-code examples do not verify or submit the code; the controlled demo echoes the entered code in visible descriptive text, unsuitable for a real secret OTP.","No explicit grouping layout or slot-count invariant is enforced by the wrapper; callers must keep maxLength and rendered slot indexes aligned."]
**flozioFit:** {"judgment":"candidate","context":"Short verification-code entry in a real sign-in, email confirmation or sensitive workflow step, with accessible field labeling and clear verification state.","avoid":"Do not echo a real one-time secret back into descriptive text as the controlled demo does; connect to server verification, expiration, resend and error handling."}
**tags:** ["one-time-code","segmented-digit-slots","blinking-caret","controlled-uncontrolled","optional-group-separator","field-label-description","input-otp-dependency","verification-not-implemented","secret-echo-in-demo","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/forms/input-otp/input-otp-example.tsx`) — Git blob `b7da813ca892b8ef4bf5dfb62d651885c4e122ea`: Six slots with a visible Code label and email delivery helper text; no verification handler.
  - **Separator** (`src/components/examples/forms/input-otp/input-otp-separator-example.tsx`) — Git blob `d8908f5e8c8b70a8c815924752dd4d17df1ebc05`: Six slots split into two groups of three by a centered minus icon; no label or description.
  - **Controlled** (`src/components/examples/forms/input-otp/input-otp-controlled-example.tsx`) — Git blob `68ccfd7809eaf942ec1831b73fc8b891db27c5d7`: Controlled six-digit value; helper text changes from prompt to echo of the entered code.

## Textarea (`textarea`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/forms/textarea.mdx` — Git blob `95e869bd38305ccb2ff27fc835fd99e940b2524c`.
- Implementation/source files:
  - `src/components/ui/textarea.tsx` — Git blob `3ec403c745b08d5b745faf08734f98e5ea0edc3d`
  - `src/components/ui/text-field.tsx` — Git blob `ecb7b07ff1e6c602b26e34e59592b5e78e884ec4`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/components/ui/menu.tsx` — Git blob `f777b7dadcc4c2fc8929520c732906b45b24bc42`
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
**dependencies:** ["react-aria-components TextArea/TextField/Autocomplete/Menu","local Field/Menu/Popover","textarea-caret (mention flavor)"]
**defaults:** {"minHeight":"4rem","sizing":"field-sizing-content","maxHeight":"none","resizePolicy":"not specified by local source"}
**appearance:** Full-width rounded multiline input with responsive padding/font, border/focus ring, invalid danger treatment, muted placeholder and disabled fill; grows with content via field-sizing-content.
**motion:** No custom textarea animation or reduced-motion branch; mention popover behavior is provided by the composed Menu/Popover.
**interaction:** React Aria TextArea and parent TextField provide multiline editing, value, disabled/read-only and validation context. Mention example is custom caret-anchored @ autocomplete.
**limitations:** ["No max height, character counter, length limit or explicit resize policy.","Validation demo prevents submit and does not persist data.","Mention flavor depends on textarea-caret and direct caret APIs; it is not built into Textarea."]
**flozioFit:** {"judgment":"candidate","context":"Longer-form project notes, user explanations or workflow instructions with field context and validation.","avoid":"Use Input for short values; only add mentions where real identities and selection behavior are wired."}
**tags:** ["multiline-text-input","content-sized-height","minimum-height-4rem","field-context","controlled-uncontrolled","validation","readonly-disabled","caret-anchored-mentions","external-textarea-caret-dependency","no-max-height-policy","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/forms/textarea/textarea-example.tsx`) — Git blob `6b197d907f6c305181cfb8bc083e077f34cb8b4e`: Empty Bio textarea with visible label.
  - **Description** (`src/components/examples/forms/textarea/textarea-description-example.tsx`) — Git blob `f671b4fec17e60acde27ad714645db6ba42e1727`: Address textarea with address helper text.
  - **Controlled** (`src/components/examples/forms/textarea/textarea-controlled-example.tsx`) — Git blob `2b259ebaad7469c87c141f5278a081c37e2e1746`: Controlled Address content echoed in description.
  - **Uncontrolled** (`src/components/examples/forms/textarea/textarea-uncontrolled-example.tsx`) — Git blob `74def0886cad974e6057841699b979b57d45ffa7`: Address begins Brooklyn New York, USA.
  - **Validation** (`src/components/examples/forms/textarea/textarea-validation-example.tsx`) — Git blob `448a98ef15bf909835a977c14d29c300e8f74873`: Required Address with FieldError; form submit is prevented and not saved.
  - **With autocomplete** (`src/components/examples/forms/textarea/textarea-autocomplete-example.tsx`) — Git blob `5b4d632728b8a666239e634d7c376dfc709f5e27`: Caret-anchored @ mentions filter 25 users and insert selected mention while preserving suffix/caret.
  - **Readonly** (`src/components/examples/forms/textarea/textarea-readonly-example.tsx`) — Git blob `527d55dd3ca619d50b4145f80411d033b2099bd4`: Address field marked read-only without separate local styling.
  - **Disabled** (`src/components/examples/forms/textarea/textarea-disabled-example.tsx`) — Git blob `ec67683b69eb72067ce2ad638d009b9048bef8d5`: Address field uses disabled muted styling.

## Slider (`slider`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/controls/slider.mdx` — Git blob `234b0bf9937603d4c3b706ce22859a1b7f5138f3`.
- Implementation/source files:
  - `src/components/ui/slider.tsx` — Git blob `5c71347bd2c871507ec983570cf3d66a080de86c`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["react-aria-components Slider family (1.22.1; implementation is not included in checkout)","cn utility and local cx primitive","local Field Label/Description in examples","@heroicons/react/24/outline in prefix/suffix example"]
**defaults:** {"orientation":"horizontal styling unless React Aria orientation overrides","track":"horizontal full-width, vertical flex track","thumb":"20px round white thumb with muted ring","fill":"primary","transition":"thumb width/height transition; no duration specified locally","valueRange":"no local minValue/maxValue/step defaults; forwarded React Aria props"}
**appearance:** Composed slider with label/output above or alongside a rounded secondary track, primary filled segment, and 20px white circular thumb with muted ring; disabled state dims the control. Vertical orientation uses a narrow full-height track. SliderGroup aligns prefix/suffix icons with a slider.
**motion:** Thumb width and height use a CSS transition with no explicit local duration. No other local animation or reduced-motion branch; drag, keyboard, focus and value behavior come from React Aria.
**interaction:** React Aria Slider supplies scalar or array range values, pointer dragging, keyboard operation, orientation and disabled handling. SliderTrack provides a render-prop state and defaults to SliderFill plus SliderThumb; range examples explicitly map state.values to indexed thumbs. Values, minValue, maxValue, step, formatOptions and accessibility props pass through.
**limitations:** ["React Aria 1.22.1 implementation is not present, so exact keyboard increments, value defaults, touch handling and ARIA internals are not independently source-inspected.","The Step example says ?Step in 10? but omits step={10}; it does not establish a ten-unit increment.","The controlled temperature demo passes both value and defaultValue; defaultValue has no effect in controlled mode.","Slider and SliderOutput require meaningful accessible labeling; wrappers do not create a label or output automatically.","No local reduced-motion handling or explicit value-range defaults are defined."]
**flozioFit:** {"judgment":"candidate","context":"Use for numeric controls such as image opacity, volume, temperature, date-range filters, or a compact equalizer when users benefit from direct manipulation and a visible current value.","avoid":"Use discrete buttons/selects for a small number of named choices; configure and disclose min/max/step, unit, keyboard access and label explicitly. Avoid a slider when precise numeric entry matters."}
**tags:** ["single-value-slider","range-slider","horizontal-vertical","pointer-drag","keyboard-control-via-react-aria","primary-fill-secondary-track","round-ring-thumb","live-value-output","prefix-suffix-icons","controlled-uncontrolled","disabled-state","step-demo-configuration-bug","react-aria-source-gap","no-local-reduced-motion","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/controls/slider/slider-example.tsx`) — Git blob `f551d85d49a5d0cdee3077b4770754b64c89100a`: Single Opacity value with Label and live SliderOutput; custom min/max/step omitted.
  - **Step** (`src/components/examples/controls/slider/slider-step-example.tsx`) — Git blob `da51ddafb415749eb75ad8fd8bebdaad5e391e31`: Progress-tracking label and ?Step in 10? description; source omits step={10}, so the claimed increment is not configured.
  - **Range** (`src/components/examples/controls/slider/slider-range-example.tsx`) — Git blob `858a3c49d18470ad4011dcc707eea2b01b41ae51`: Two thumbs initialized at [25, 75], with formatted per-thumb output joined by an en dash.
  - **Orientation** (`src/components/examples/controls/slider/slider-orientation-example.tsx`) — Git blob `b981c789fadb1b317ef4c41053474f289f549be1`: Responsive 5/10-column equalizer with ten controlled vertical sliders, -12..12 range, unit steps, dB description and visually hidden band labels.
  - **Prefix and suffix** (`src/components/examples/controls/slider/slider-prefix-suffix-example.tsx`) — Git blob `aba7dc920d5fca520ca0668c85e281b29f12d650`: Controlled 0..1 volume slider placed between speaker-off/on Heroicons in SliderGroup.
  - **Description** (`src/components/examples/controls/slider/slider-description-example.tsx`) — Git blob `10aad3cf547ee1965f871b0734ef39570bcf9704`: Opacity slider with ?Brightness of the image? helper description.
  - **Controlled** (`src/components/examples/controls/slider/slider-controlled-example.tsx`) — Git blob `bb4fbb1494503ec65f16e0bc877cc8d6f7f74c2f`: Controlled temperature scalar plus controlled [21, 86] saturation range, with outputs and descriptions; scalar also supplies an ignored defaultValue.
  - **Disabled** (`src/components/examples/controls/slider/slider-disabled-example.tsx`) — Git blob `dbed54e7795452f154dc841313a2896010bf9706`: Disabled single-value slider with dimmed track/thumb and output.

## Switch (`switch`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/controls/switch.mdx` — Git blob `3bf8f520ae26772aa62437a335eba3a58614865b`.
- Implementation/source files:
  - `src/components/ui/switch.tsx` — Git blob `9eead39a398216a881d196f54d960e25b7e1af0c`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/components/ui/card.tsx` — Git blob `1fdd9c6938ee13eb46ad189e8a7792b59c763294`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["react-aria-components Switch/SwitchField 1.22.1 (implementation absent from checkout)","local Field Label/Description","local Card header/title/description in description flavor","cn utility and local cx primitive"]
**defaults:** {"indicator":"40x24px, reducing to 32x20px at sm","thumb":"18px, reducing to 14px at sm","state":"unselected unless defaultSelected/value supplied","transition":"200ms ease-in-out on indicator and thumb","tapHighlight":"transparent on SwitchField"}
**appearance:** Label plus right-side rounded pill indicator in LTR, reversed for RTL; dark muted track when off, blue track when selected, white circular thumb translated to the end. Focus-visible adds a state ring; hover adjusts inset ring; disabled dims the group. At sm the indicator/thumb shrink. Custom children are supported; string children are wrapped in a local span Label.
**motion:** Indicator and thumb transition background/ring/translation over 200ms ease-in-out. No reduced-motion branch. React Aria provides switch selection, keyboard and focus semantics.
**interaction:** SwitchField wraps React Aria SwitchField and supplies field context; Switch wraps SwitchButton and composes its render-state into the indicator. `isSelected/onChange` supports controlled use; `defaultSelected` uncontrolled. `name` and `value` are forwarded for form semantics. Description and label are composed explicitly. CSS grid supports LTR/RTL indicator placement.
**limitations:** ["React Aria switch implementation is not included, so keyboard, form submission and ARIA internals are not independently source-inspected.","The uncontrolled and description demos toggle UI state only; they do not change the site theme, privacy, indexing or security configuration.","Custom-layout example uses LTR-specific grid selectors; RTL behavior for that override is not shown.","No local reduced-motion handling is defined."]
**flozioFit:** {"judgment":"candidate","context":"Use for binary settings with an immediate, reversible effect such as a real visibility preference, notification toggle or appearance setting; descriptions clarify consequential privacy choices.","avoid":"Do not present as a decorative toggle or imply a setting was saved/applied unless its onChange is connected to real state and persistence. Use a checkbox where changes are staged for a later form submission."}
**tags:** ["binary-setting","switch-field","controlled-uncontrolled","selected-default","label-description","ltr-rtl-composition","blue-selected-track","200ms-transition","disabled-state","privacy-settings-example","demo-actions-not-wired","react-aria-source-gap","no-local-reduced-motion","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/controls/switch/switch-example.tsx`) — Git blob `230b1ba5e445a035c43c44dc2530c6ded41961d3`: Single ?Switch Theme? label with form name; starts unselected.
  - **Description** (`src/components/examples/controls/switch/switch-description-example.tsx`) — Git blob `42555952dce302dddbfd60ed9e550963ac669398`: Privacy settings group with four independent switches, descriptions and two-factor authentication initially selected.
  - **Controlled** (`src/components/examples/controls/switch/switch-controlled-example.tsx`) — Git blob `9b334c54a9673fa63437776717c1bef40cf42704`: Controlled dark-mode switch reports enabled/disabled state in helper text.
  - **Uncontrolled** (`src/components/examples/controls/switch/switch-uncontrolled-example.tsx`) — Git blob `9240774f2192d38c03ec0adb624f77d6877ccf70`: Initially selected dark-mode switch with explanation; no application theme side effect.
  - **Disabled** (`src/components/examples/controls/switch/switch-disabled-example.tsx`) — Git blob `c6d2366e2e9ca96aa756bba62a8d0c438b588d07`: Disabled dark-mode switch.
  - **Custom layout** (`src/components/examples/controls/switch/switch-custom-layout-example.tsx`) — Git blob `2d92d293f6f529b44198368515d75118feb125b3`: Moves the switch indicator to the left of the text using LTR grid overrides; no description.

## Toolbar (`toolbar`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/controls/toolbar.mdx` — Git blob `9a907728e3abe7e134be4338f71d98143dc46597`.
- Implementation/source files:
  - `src/components/ui/toolbar.tsx` — Git blob `3d04fbc5ed19fbd48c990eaf11aa27f39bcbdc62`
  - `src/components/ui/toggle.tsx` — Git blob `68c416a2a4c99222d79505d7fbbe53e49222590a`
  - `src/components/ui/separator.tsx` — Git blob `d39082416d5ba1c52b406b566deeb518f5bb44e0`
**dependencies:** ["React Aria Toolbar, Group, Separator and composeRenderProps (1.22.1; internals absent)","local Toggle primitive (React Aria ToggleButton + tailwind-variants)","local Separator","cn utility and local cx primitive","Heroicons and local Button/Checkbox/Menu in default example"]
**defaults:** {"orientation":"horizontal","toolbarShape":"rounded-lg; rounded-full when isCircle","gap":"6px between controls/groups plus 6px internal padding","item":"Toggle size sm, outline intent, rounded-lg unless circle","separator":"vertical in horizontal toolbar, horizontal in vertical toolbar"}
**appearance:** Compact inline-flex group with overlay fill, border inset ring, 6px gaps/padding and hidden scrollbar. Horizontal aligns children; vertical stacks them. Optional circular shape propagates to toggle items. Groups orient with toolbar; separators rotate to remain perpendicular. Items inherit the shared Toggle styling and default to small outlined buttons.
**motion:** No toolbar-specific animation. Toggle focus/selected/hover styling comes from Toggle; no motion/reduced-motion behavior is specified locally.
**interaction:** React Aria Toolbar provides grouped toolbar keyboard navigation and orientation semantics; ToolbarGroup wraps Group and can disable contained items via local context. ToolbarItem is a Toggle with selected state, small/outline defaults and inherited circle/disabled values. ToolbarSeparator follows parent orientation. Other controls such as checkbox/menu trigger can be composed as direct toolbar children.
**limitations:** ["Toolbar/Group keyboard-navigation and roving-focus internals are in React Aria, absent from this checkout.","The default example uses placeholder editor controls: toggles update selection but are not wired to editor formatting, Spell Check is separate, and menu actions do not mutate a document.","ToolbarGroupContext declares an isCircle field but does not populate it; circular styling instead propagates from ToolbarContext.","No toolbar-specific overflow wrapping or responsive collapse behavior is defined; horizontal scrollbar is hidden.","No reduced-motion behavior is defined."]
**flozioFit:** {"judgment":"candidate","context":"Use for compact, related editing actions such as text formatting, table alignment, image adjustments or canvas tools, especially when toolbar keyboard navigation reduces tab stops.","avoid":"Do not imply actions modify content until connected. For unrelated or numerous actions, use a menu or standard button group and preserve clear labels for icon-only actions."}
**tags:** ["action-toolbar","react-aria-toolbar-keyboard-navigation","horizontal-vertical","toggle-items","group-disabled-propagation","orientation-aware-separator","circle-shape","hidden-scrollbar","editor-formatting-example","placeholder-actions","toolbar-overflow-not-handled","react-aria-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/controls/toolbar/toolbar-example.tsx`) — Git blob `240729b487d537aaa5a49b7e5021ac52693b4041`: Horizontal editor toolbar: four formatting toggles, separator, alignment toggles, an independent Spell Check checkbox, and an Options menu for undo/redo/insert actions. Actions are illustrative and not connected to an editor document.
  - **Orientation** (`src/components/examples/controls/toolbar/toolbar-orientation-example.tsx`) — Git blob `478a2c1d8b032ed4ab12dd68435b8bec7c151115`: Vertical orientation of the eight icon-only formatting/alignment toggles with a separator.
  - **Disabled** (`src/components/examples/controls/toolbar/toolbar-disabled-example.tsx`) — Git blob `eacd9d39a1f24c95c36c4dd1e71252e8e3b5848a`: Formatting group disabled as a whole; Bold starts selected. Render functions swap outline/solid Heroicons by selected state.

## Text (`text`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/surfaces/text.mdx` — Git blob `3140d33d34491b138e672dc134ad85c5f95875ed`.
- Implementation/source files:
  - `src/components/ui/text.tsx` — Git blob `163f4b46e5a6ac8c41cfcadd2b7f5a19b17083d8`
  - `src/components/ui/link.tsx` — Git blob `54ccab6e9a21b6bd0d58eaa18de97828ea5e91e8`
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["tailwind-variants for TextLink style","local Link wrapper around React Aria Link (1.22.1)","cn utility and local cx primitive"]
**defaults:** {"Text":"16px/24px muted; 14px/24px at sm","TextLink":"primary-subtle foreground and decoration; underline on hover","Strong":"font-medium","Code":"rounded small border, muted background, horizontal padding, medium 14px; 13px at sm"}
**appearance:** Text is a muted paragraph wrapper; Strong uses medium weight; Code is a compact inline bordered chip; TextLink inherits inline content and uses primary-subtle coloring with hover underline. All expose caller className and preserve native element props.
**motion:** Hover changes TextLink underline/decoration; no timed animation or reduced-motion branch.
**interaction:** Text and Code/Strong render native p/code/strong elements. TextLink composes local React Aria Link for anchor/navigation behavior and focus-visible outline.
**limitations:** ["Link example uses href=\"#\" and has no real destination.","The package does not define paragraph spacing or a type scale beyond the wrapper defaults; surrounding layout supplies rhythm.","Text, Strong and Code are typographic primitives rather than complete content layouts.","React Aria Link implementation is not in the checkout."]
**flozioFit:** {"judgment":"candidate","context":"Use for readable supporting copy, inline emphasis, code tokens and inline navigation links in real workflow panels, forms or explanatory product content.","avoid":"Do not rely on the muted paragraph style for primary titles or low-contrast critical instructions; use semantic heading components and verify text contrast in the chosen surface."}
**tags:** ["typography-primitives","paragraph-muted","responsive-font-size","inline-strong","inline-code-chip","inline-link","hover-underline","focus-visible-link","placeholder-href-demo","react-aria-link-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/surfaces/text/text-basic-example.tsx`) — Git blob `9e143bc488c8225800bcaa5484237810c1269c52`: Muted paragraph at responsive 16px/24px, reducing to 14px/24px from sm; neutral sample sentence.
  - **Text link** (`src/components/examples/surfaces/text/text-link-example.tsx`) — Git blob `a027c75098d25720f1fa1d60cf6bed1f964fe11b`: Inline primary-subtle text link with hover underline inside the same paragraph; href is placeholder #.

## Show More (`show-more`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/surfaces/show-more.mdx` — Git blob `523710ee9191d6af143220b0bbc668bea9d3306a`.
- Implementation/source files:
  - `src/components/ui/show-more.tsx` — Git blob `be08741da78f2eaeeda2fdfcef4d1670c733be8a`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
  - `src/components/ui/text.tsx` — Git blob `163f4b46e5a6ac8c41cfcadd2b7f5a19b17083d8`
**dependencies:** ["React Aria ToggleButton (1.22.1; implementation absent)","tailwind-variants","local Button style recipe","local Text component","cn utility"]
**defaults:** {"as":"button","orientation":"horizontal","buttonStyle":"circular outline small button","divider":"horizontal rails; vertical for orientation vertical"}
**appearance:** A divider-like wrapper with before/after border rails and a central trigger/label. Horizontal rails span available width; vertical mode creates flexing side rails. Button mode uses a small circular outline Button and user-supplied children. Text mode renders a paragraph label.
**motion:** Component itself has no content reveal animation. Default example rotates a chevron over 200ms; this motion is authored by the example, not ShowMore. No reduced-motion branch.
**interaction:** Button mode wraps React Aria ToggleButton and forwards toggle state props/render children. It only supplies a toggle control; it does not reveal or collapse content, which callers must conditionally render. Text mode is static: it renders Text with props.text and ignores toggle props/children.
**limitations:** ["The docs describe `as=\"text\"` as a text trigger, but implementation renders a static Text element and ignores `isSelected`, `onChange` and children. It is not an interactive trigger.","No content or expanded/collapsed region is managed; caller must wire selected state to content visibility.","Controlled example label semantics are reversed: ?Expand? displays while selected, ?Collapse? while unselected.","The horizontal/vertical rails are decorative borders and do not encode content grouping semantics.","No local reduced-motion handling."]
**flozioFit:** {"judgment":"candidate","context":"Use button mode as a compact toggle affordance when it controls caller-managed disclosure; use text mode as a static divider label such as ?Or? between sign-in choices.","avoid":"Do not assume it expands content by itself. Use a real disclosure primitive with expanded state and region semantics when revealing content."}
**tags:** ["toggle-button","caller-managed-disclosure","horizontal-vertical-divider","static-text-mode","docs-text-trigger-mismatch","controlled-demo-inverted-labels","chevron-rotation-example-only","react-aria-source-gap","no-content-management","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/surfaces/show-more/show-more-example.tsx`) — Git blob `889263f9da3634d94b37a1b499937447a887db72`: Button-styled ToggleButton whose text and chevron rotate between Show more/less from selected state; chevron has a 200ms transform transition.
  - **As text** (`src/components/examples/surfaces/show-more/show-more-as-text-example.tsx`) — Git blob `87b1d45dceef850a922e53792f6fd95fb60f3844`: Renders a centered label ?Or continue with? inside horizontal divider rails; this is display-only, despite docs calling it a text trigger.
  - **Controlled** (`src/components/examples/surfaces/show-more/show-more-controlled-example.tsx`) — Git blob `fda0a15752bb5570c339aa7aa0d4cf4689121901`: Parent-controlled selected value changes label and 200ms-rotating chevron; label mapping is inverted (?Expand? when selected, ?Collapse? when unselected).
  - **Orientation** (`src/components/examples/surfaces/show-more/show-more-orientation-example.tsx`) — Git blob `91868caea941d2143f93efcb602ebfed24d3909f`: Vertical divider rails sized h-56 around display-only ?Or? text.

## Separator (`separator`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/surfaces/separator.mdx` — Git blob `aa1d4b48291bf425eb4eb14b10dfb18588ff891a`.
- Implementation/source files:
  - `src/components/ui/separator.tsx` — Git blob `d39082416d5ba1c52b406b566deeb518f5bb44e0`
**dependencies:** ["React Aria Separator/useSeparator (1.22.1; implementation absent)","cn utility"]
**defaults:** {"orientation":"horizontal","horizontal":"1px high, full width","vertical":"1px wide, full height","color":"border token; forced colors ButtonBorder"}
**appearance:** Minimal 1px line using the border token, shrinking disabled; horizontal spans width, vertical spans height. Caller supplies dimension constraints for vertical separators.
**motion:** No local animation or transition.
**interaction:** React Aria Separator supplies separator semantics and orientation; implementation forwards its props and caller className.
**limitations:** ["React Aria semantic implementation is not included, so exact role behavior and orientation semantics are a dependency-source gap.","Vertical line uses 100% height and requires a parent with a defined height; demo adds h-32.","No spacing or grouping layout is included."]
**flozioFit:** {"judgment":"candidate","context":"Use to divide related panels, menu groups or toolbar actions where hierarchy benefits from a restrained line.","avoid":"Do not use a visual separator as the only indicator of section hierarchy; provide headings and spacing. Keep semantic orientation aligned with layout."}
**tags:** ["horizontal-vertical-divider","1px-border-token","forced-colors-buttonborder","react-aria-separator","caller-sized-vertical","no-spacing","no-motion","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/surfaces/separator/separator-example.tsx`) — Git blob `4b418f6f8a1015fb5a4ef130b81a9d47eed4a03e`: Full-width, 1px horizontal border-colored line; caller supplies its container.
  - **Orientation** (`src/components/examples/surfaces/separator/separator-orientation-example.tsx`) — Git blob `96f2f7abd04130a08c305e9966e08626c7e54020`: Vertical 1px line with explicit h-32 height.

## Heading (`heading`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/surfaces/heading.mdx` — Git blob `f24c5cba813e2bc26cf3687b3cc05965b1639b6a`.
- Implementation/source files:
  - `src/components/ui/heading.tsx` — Git blob `7a8b2ce726da322c67342a1744ddfcf8dcb57842`
**dependencies:** "cn utility"
**defaults:** {"level":"1 (h1)","h1":"20px/32px; 24px/32px at sm","h2":"18px/24px; 20px/32px at sm","h3":"16px/24px; 18px/24px at sm","h4":"16px/24px"}
**appearance:** Semantic h1-h4 output with display font, semibold weight, foreground color and tight tracking; font size/line-height decrease by heading level, with responsive scaling for h1-h3.
**motion:** No motion or transition.
**interaction:** Select `level` 1-4 to choose both semantic heading element and typography. Native heading props are forwarded.
**limitations:** ["Docs say headings inside Card default to level 3, but local Heading has no Card context and defaults to h1; that claim is unsupported by this implementation.","No levels beyond h4 are supported.","Size variants are coupled to semantics; no independent visual-size prop."]
**flozioFit:** {"judgment":"candidate","context":"Use for actual page, panel and card heading hierarchy, selecting levels according to document structure rather than appearance alone.","avoid":"Do not choose a heading level solely for font size; maintain one coherent semantic outline. Use typography primitives for decorative text that is not a heading."}
**tags:** ["semantic-h1-h4","display-font","semibold","responsive-heading-scale","tight-tracking","level-controls-element-and-size","card-level-doc-claim-mismatch","no-motion","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/surfaces/heading/heading-example.tsx`) — Git blob `00f93546cfe4f05e87f138014b76c8c26ee49f54`: Single level-2 sample heading.
  - **Heading levels** (`src/components/examples/surfaces/heading/heading-level-example.tsx`) — Git blob `40faffc5ab15f9b0cbfa274a9d4d1200c97673e4`: Displays h1 through h4 in sequence with 24px vertical gaps; h1 is default and sizes step down responsively.

## Description List (`description-list`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/surfaces/description-list.mdx` — Git blob `73e5b38d359f9419096099d1c7af13b847279eeb`.
- Implementation/source files:
  - `src/components/ui/description-list.tsx` — Git blob `403cb62f24d459e4f52d8d1149bb58a316e178bb`
**dependencies:** ["native dl/dt/dd semantics and CSS grid","cn utility","local Heading/Card/Button styles/Link in composed examples"]
**defaults:** {"layout":"one column; two columns at sm breakpoint","term":"muted foreground, top border except first, 12px top spacing","details":"foreground, 4px top and 12px bottom spacing; border at sm except second child"}
**appearance:** Semantic definition list in a responsive CSS grid. On narrow screens each muted term sits above its foreground value; at sm labels and details occupy separate columns, with row rules and generous vertical padding.
**motion:** No animation or transition.
**interaction:** Native dl/dt/dd semantics; component adds layout and typography. Content order is caller-controlled.
**limitations:** ["The paired-column layout assumes terms and details appear as alternating siblings; no validation or pair wrapper enforces this.","At narrow widths term and detail stack, increasing vertical height for many fields.","Card example Edit link uses href=\"#\"; no edit action is wired.","No responsive density option or explicit row-spacing prop is provided."]
**flozioFit:** {"judgment":"candidate","context":"Use for read-only structured facts such as project metadata, invoice values, account settings or product specifications.","avoid":"Use a real table when data is primarily tabular/comparable across records; avoid putting frequently editable values in this read-only presentation."}
**tags:** ["definition-list","key-value-data","responsive-one-two-column","native-dl-dt-dd","muted-terms","row-rules","read-only-details","invoice-product-metadata","placeholder-edit-link","alternating-sibling-assumption","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/surfaces/description-list/description-list-example.tsx`) — Git blob `6334f9e0e327cb0d93f477c5b7587830cb7e4db7`: Six invoice key/value pairs; terms and values stack in one column on narrow screens and form two columns from sm.
  - **With heading** (`src/components/examples/surfaces/description-list/description-list-heading-example.tsx`) — Git blob `75b08c9b2e7708228ec581cdfb3150e9e16a04cb`: Product details heading above five key/value pairs.
  - **With card** (`src/components/examples/surfaces/description-list/description-list-card-example.tsx`) — Git blob `d9d50ec896ffd1a737185d8f803d2b3ab10a4de2`: Five product fields inside Card content, with heading/description and an Edit link styled as a button; destination is #.

## Date Field (`date-field`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/date-and-time/date-field.mdx` — Git blob `7f3a05ebdf210728e32b96f83b35b398f7595cb0`.
- Implementation/source files:
  - `src/components/ui/date-field.tsx` — Git blob `da0149d0df0b1adac6bb8a674df840e08ad8f6b9`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
**dependencies:** ["React Aria DateField/DateInput/DateSegment 1.22.1 (implementation absent)","@internationalized/date in controlled/uncontrolled/date-time examples","@react-aria/i18n useDateFormatter in controlled example","local Field Label/FieldError","cn utility and local cx/fieldStyles"]
**defaults:** {"value":"none in wrapper; forwarded to React Aria","fieldWidth":"w-fit","input":"segmented inline span with responsive field padding and font","segment":"inline compact segments with focus/invalid/placeholder styles","theme":"dark color scheme hint"}
**appearance:** A fit-content labeled calendar-style field rendered as focusable date segments inside a rounded bordered control. Focus/open states add subtle primary fill and ring; invalid uses danger border/fill; disabled uses muted styling. Segments highlight on focus and retain literal separators.
**motion:** No custom timed animation or reduced-motion branch. Focus, open, invalid and disabled appearance changes are CSS state styles.
**interaction:** React Aria segmented date input handles date/date-time editing, with native segment labels, locale/time zone and validation props forwarded. Controlled values use @internationalized/date DateValue; examples also show uncontrolled defaultValue, required validation, readonly and disabled.
**limitations:** ["React Aria segment editing and calendar/date semantics are external dependency behavior, not source-inspected locally.","The docs copy for the Uncontrolled example incorrectly says controlled and not directly editable, while source uses defaultValue.","Validation form prevents submission without processing the date.","Controlled examples use `newValue!`; a nullable change value would violate that assumption.","No explicit min/max date, locale or format defaults are set by the wrapper; callers must configure them for the workflow."]
**flozioFit:** {"judgment":"candidate","context":"Use for structured event, deadline or appointment dates where segmented keyboard entry and locale-aware date values are useful; date-time variant supports a zoned timestamp with a 24-hour clock.","avoid":"Use a picker when users need calendar scanning; define timezone, allowed ranges, empty/clear behavior and persistence explicitly for consequential scheduling."}
**tags:** ["segmented-date-input","date-time","calendar-date","zoned-datetime","locale-aware-react-aria","controlled-uncontrolled","validation-readonly-disabled","24-hour-time","timezone-hidden-example","uncontrolled-doc-copy-mismatch","form-submit-inert","internationalized-date-dependency","react-aria-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/date-and-time/date-field/date-field-example.tsx`) — Git blob `44be55ebbf2a6862725be7e45ab1d9acd1fe27fa`: Empty labeled segmented Event date input; no explicit value, bounds, locale or format options.
  - **Date time field** (`src/components/examples/date-and-time/date-field/date-time-field-example.tsx`) — Git blob `98fd8bcbc7ca06a0d1086194857f80c42283ca4a`: Controlled current zoned date-time, 24-hour clock, timezone segment hidden; uses non-null assertion on onChange.
  - **Validation** (`src/components/examples/date-and-time/date-field/date-field-validation-example.tsx`) — Git blob `a34dd5299a6671c124bc9baa56ea882833a1d6d0`: Required date with FieldError in a form; submit handler prevents default and does not persist or process the date.
  - **Controlled** (`src/components/examples/date-and-time/date-field/date-field-controlled-example.tsx`) — Git blob `ce8b8cf477f40498239d7ddf984084b59de0dc07`: Starts at today as CalendarDate, controlled input; echoes localized full date and ISO-like date string above field.
  - **Uncontrolled** (`src/components/examples/date-and-time/date-field/date-field-uncontrolled-example.tsx`) — Git blob `3c47223be7b58dab9a774ee4ea48dd09ccbf132a`: Uncontrolled field initialized to today; docs description incorrectly calls this controlled.
  - **Readonly** (`src/components/examples/date-and-time/date-field/date-field-readonly-example.tsx`) — Git blob `11902998926abe0551fdad0942e6cdbda9466bf8`: Read-only labeled segmented date value; no initial value supplied in example.
  - **Disabled** (`src/components/examples/date-and-time/date-field/date-field-disabled-example.tsx`) — Git blob `839c7b56f3f4681554d1e436830ff92ea3791ec6`: Disabled labeled segmented date field.

## Date Picker (`date-picker`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/date-and-time/date-picker.mdx` — Git blob `1e610bc080ab0bfb9e129e685115be877cd49690`.
- Implementation/source files:
  - `src/components/ui/date-picker.tsx` — Git blob `daacf6f76264b55b38b874a43e614c8454f17418`
  - `src/components/ui/date-field.tsx` — Git blob `da0149d0df0b1adac6bb8a674df840e08ad8f6b9`
  - `src/components/ui/calendar.tsx` — Git blob `994f61da0d512cba5133f83a753cffff71361e46`
  - `src/components/ui/range-calendar.tsx` — Git blob `44d07f42d082ed336004cf6d46c0fc1feffadbfe`
  - `src/components/ui/dialog.tsx` — Git blob `86fcaa10062f830b3679caafae80da814909f6e0`
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
  - `src/components/ui/input.tsx` — Git blob `7cdc3863e7e29fa2a1767070d83efc2524778c17`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/hooks/use-mobile.ts` — Git blob `06bbe52af0e272b222f3cd457e65e74f111d3ee0`
**dependencies:** ["React Aria DatePicker/Popover/Dialog/Calendar and Group (1.22.1; internals absent)","@internationalized/date for date and zoned values","@react-aria/i18n for localized display example","@heroicons/react CalendarDaysIcon","local DateField, InputGroup, Calendar, RangeCalendar, Dialog, Popover, Field and mobile hook"]
**defaults:** {"overlay":"bottom placement, no arrow","calendar":"one visible month; pageBehavior visible","mobile":"Dialog sheet with close button disabled","desktop":"anchored Popover","trigger":"segmented date input plus calendar icon button"}
**appearance:** Joined segmented input and calendar icon button inside field styling. On desktop opens a bottom-anchored popover with one calendar month; mobile breakpoint <768px swaps to a bottom Dialog sheet with calendar centered in padding. Overlay fades/slides; Dialog can dim/blur background. Range mode composes a horizontally scrollable range calendar when used directly on the exported overlay.
**motion:** Desktop popover fades and slides from placement direction; Dialog overlay fades and content slides up on mobile, 300ms ease-out entering. Dialog backdrop blur is removed under reduced-motion. Local mobile mode initially renders desktop until client effect detects width, then swaps overlay type.
**interaction:** React Aria DatePicker composes segmented input with calendar trigger, selection, constraints and validation; local trigger is an accessible icon button within InputGroup. `useIsMobile` observes max-width 767px. Desktop popover accepts placement props; mobile Dialog branch currently does not forward overlay props. Custom validation, controlled/uncontrolled date values, required/disabled and date-time are demonstrated.
**limitations:** ["React Aria date selection, focus management, calendar keyboard navigation and ARIA internals are external source gaps.","Mobile Dialog branch does not spread DatePickerOverlay props, so caller configuration such as dismissability/open state or placement is ignored there; desktop does pass props to Popover.","Responsive overlay is initially rendered as desktop Popover until useEffect runs, then may swap to Dialog on mobile.","Validation examples prevent submission and do not persist/process values; controlled handlers non-null assert onChange.","Docs call this not a full-fledged date-time picker; date-time flavor only combines segmented date/time and no dedicated time selection panel.","RangeCalendar can be composed via DatePickerOverlay range/visibleDuration, but DatePicker?s documented `popover` prop is typed from PopoverProps and does not expose those extension controls directly."]
**flozioFit:** {"judgment":"candidate","context":"Use for appointments, deadlines and dates where users benefit from either segmented keyboard entry or visual calendar selection; mobile gets a bottom sheet and desktop an anchored popover.","avoid":"For date ranges use the dedicated Date Range Picker; define locale/timezone, bounds, unavailable dates, empty/clear behavior, validation and persistence. Account for the mobile prop-forwarding gap if customizing overlay behavior."}
**tags:** ["date-segment-input","calendar-popover","mobile-dialog-sheet","desktop-bottom-popover","breakpoint-768px","date-time-field","controlled-validation-required-disabled","one-month-default","300ms-enter-animation","reduced-motion-backdrop","mobile-overlay-prop-forwarding-gap","mobile-first-render-overlay-swap","internationalized-date","react-aria-source-gap","form-submit-inert","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/date-and-time/date-picker/date-picker-example.tsx`) — Git blob `ea2926927343719726e62f9b9c677de6aaf6ed99`: Labeled segmented Event date field with calendar icon trigger; no initial value.
  - **Date and time** (`src/components/examples/date-and-time/date-picker/date-time-example.tsx`) — Git blob `2b1a782a68e8e6ba16d7b99192f1ca9b45ee7f89`: Controlled current zoned date-time in a 24-hour segmented field; timezone segment hidden.
  - **Validation** (`src/components/examples/date-and-time/date-picker/date-picker-required-example.tsx`) — Git blob `0c9866a9ccc23317565fee34c1bfcf8c50eeaffa`: Required picker with FieldError; form submit prevented without processing.
  - **Custom validation** (`src/components/examples/date-and-time/date-picker/date-picker-custom-validation-example.tsx`) — Git blob `b8d2624eec4ed0763d9a8204f2552c792c89fb82`: Controlled value initialized at start of current year and custom validation rejects dates before today; submit still prevented.
  - **Controlled** (`src/components/examples/date-and-time/date-picker/date-picker-controlled-example.tsx`) — Git blob `7c6b9f28e9f5369a90b428c7589bf7a6b4dfc7be`: Starts at today, controlled segmented value and echoes localized/date string representation.
  - **Disabled** (`src/components/examples/date-and-time/date-picker/date-picker-disabled-example.tsx`) — Git blob `45d5ea4f2a5f3752230b0a834397a633febe80f9`: Disabled date input and calendar trigger.

## Date Range Picker (`date-range-picker`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/date-and-time/date-range-picker.mdx` — Git blob `9465f7fc5dfbdca981d30c0fc240b5328d5953ae`.
- Implementation/source files:
  - `src/components/ui/date-range-picker.tsx` — Git blob `df7f81edf95f398fd489f923edfbdc49577123e5`
  - `src/components/ui/date-picker.tsx` — Git blob `daacf6f76264b55b38b874a43e614c8454f17418`
  - `src/components/ui/date-field.tsx` — Git blob `da0149d0df0b1adac6bb8a674df840e08ad8f6b9`
  - `src/components/ui/range-calendar.tsx` — Git blob `44d07f42d082ed336004cf6d46c0fc1feffadbfe`
  - `src/components/ui/input.tsx` — Git blob `7cdc3863e7e29fa2a1767070d83efc2524778c17`
**dependencies:** ["React Aria DateRangePicker/RangeCalendar/Popover (1.22.1; internals absent)","@internationalized/date date values and durations","@heroicons/react CalendarDateRangeIcon","local DateInput/DatePickerOverlay/RangeCalendar/InputGroup/Field","mobile behavior inherited from local DatePicker overlay"]
**defaults:** {"visibleDuration":"{ months: 1 }","pageBehavior":"not defaulted or forwarded to DatePickerOverlay","desktop":"bottom popover via DatePickerOverlay","mobile":"Dialog sheet; range Calendar uses its own one-month default because overlay props are not forwarded","trigger":"start and end segmented inputs, dash, calendar-range button"}
**appearance:** Two segmented start/end date inputs in one rounded field, separated by a short dash, with a calendar-range icon trigger. Desktop opens range calendar in a bottom popover; mobile uses a bottom sheet. Calendar supports multiple months and snap scrolling on desktop when configured.
**motion:** Inherited desktop Popover fade/slide and mobile Dialog 300ms sheet transition. Mobile overlay branch ignores visibleDuration/pageBehavior props, so requested multi-month content may collapse to one month. Reduced-motion affects Dialog backdrop blur only.
**interaction:** React Aria DateRangePicker supplies controlled/uncontrolled range values, segmented endpoints, validation and calendar selection. Desktop overlay receives visibleDuration and `range`; DateRangePicker accepts `pageBehavior` but fails to pass it into DatePickerOverlay. Mobile Dialog branch in DatePickerOverlay does not forward props, losing visibleDuration and pageBehavior.
**limitations:** ["Custom validation demo claims a one-week maximum but uses `end.compare(start)\u003e7`; compare is an ordering comparison, not elapsed-day arithmetic, so it cannot enforce a seven-day duration.","DateRangePicker pageBehavior is declared by wrapper but not forwarded to DatePickerOverlay/RangeCalendar.","On mobile, DatePickerOverlay ignores props, so visibleDuration (including the documented three-month variant), pageBehavior and popover configuration are not honored; RangeCalendar falls back to one month.","React Aria range selection/focus/keyboard semantics are external dependency gaps.","Required form example prevents submission; custom validation and controlled samples do not persist; controlled handlers non-null assert values.","A source-only time-range example exists but is not linked in docs."]
**flozioFit:** {"judgment":"candidate","context":"Use for booking windows, reporting periods or date-range filters when users need direct selection of start and end dates with a month calendar.","avoid":"Do not use the sample custom validator for duration limits. Implement date arithmetic explicitly, configure bounds/timezone/empty states and verify mobile month navigation before relying on multi-month display."}
**tags:** ["date-range-segment-input","start-end-values","calendar-range-trigger","one-month-default","multi-month-visible-duration","desktop-popover-mobile-sheet","mobile-overlay-prop-forwarding-gap","page-behavior-not-forwarded","custom-duration-validation-bug","controlled-uncontrolled","required-disabled","form-submit-inert","timezone-and-locale-caller-configured","source-only-time-flavor","react-aria-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/date-and-time/date-range-picker/date-range-picker-example.tsx`) — Git blob `3f2ced0aaca90fdcc4db309007f3910c0099d98f`: Two segmented date inputs separated by a short dash and calendar-range trigger; no initial range.
  - **Validation** (`src/components/examples/date-and-time/date-range-picker/date-range-picker-validation-example.tsx`) — Git blob `22e0bda45f0fa7a9cdd8c2f5662cbdf18f7df1af`: Required date range in a form with FieldError; submit is prevented and not processed.
  - **Custom validation** (`src/components/examples/date-and-time/date-range-picker/date-range-picker-custom-validation-example.tsx`) — Git blob `c6511c82b147fca9d113dcdc0c03e5241670d638`: Uncontrolled today-to-two-weeks range; validation compares end.compare(start)>7, which is an ordering comparator rather than a duration and cannot represent days elapsed, so the intended one-week check is ineffective.
  - **Visible duration** (`src/components/examples/date-and-time/date-range-picker/date-range-picker-visible-duration-example.tsx`) — Git blob `acc2764fb4658b4f67fd71eef34e1ec7d756bfee`: Requests three visible calendar months; local mobile overlay ignores visibleDuration, so source does not apply this on the Dialog branch.
  - **Controlled** (`src/components/examples/date-and-time/date-range-picker/date-range-picker-controlled-example.tsx`) — Git blob `b02f9bad3826b2b749570201f2e652f14c5a3b3c`: Controlled today-to-12-days range with localized and string echo; handler non-null asserts new value.
  - **Disabled** (`src/components/examples/date-and-time/date-range-picker/date-range-picker-disabled-example.tsx`) — Git blob `3033984b59d21a5cf91df0fc0e651bc831188f2b`: Disabled range control with helper copy.
  - **Controlled zoned date/time** (`src/components/examples/date-and-time/date-range-picker/date-range-picker-time-example.tsx`) — Git blob `d8f830741f7b1df284b459532aa0de93e1116ebc`: Controlled range from local-zone now through 12 days later, parsed as zoned date-time, 24-hour cycle and hidden timezone label; non-null assertion assumes onChange never returns null.

## Range Calendar (`range-calendar`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/date-and-time/range-calendar.mdx` — Git blob `42ce49e64527d9adaeab6555f1517d294392be99`.
- Implementation/source files:
  - `src/components/ui/range-calendar.tsx` — Git blob `44d07f42d082ed336004cf6d46c0fc1feffadbfe`
  - `src/components/ui/calendar.tsx` — Git blob `994f61da0d512cba5133f83a753cffff71361e46`
**dependencies:** ["React Aria RangeCalendar/CalendarCell/CalendarGrid (1.22.1; implementations absent)","@internationalized/date for example ranges","local CalendarHeader and CalendarGridHeader","cn utility"]
**defaults:** {"visibleDuration":"{ months: 1 }","grid":"one calendar month","cell":"44px on narrow layout, 36px from sm","multiMonth":"horizontal scroll with snap, 24px gap (40px from sm)"}
**appearance:** Single month range calendar with month header, weekday header and date grid; selected start/end cells are solid primary pills, interior dates use subtle primary selection, today gets a dot. Multi-month calendars form a horizontal snap-scrolling strip. Cell size reduces from 44px to 36px at sm.
**motion:** No custom animated transitions; horizontal overflow uses CSS scroll-snap. React Aria handles view changes and selection.
**interaction:** React Aria RangeCalendar exposes controlled/uncontrolled ranges, selection, date constraints and keyboard navigation. Local wrapper renders `visibleDuration.months` calendar grids with month offsets, reusable month/weekday headers and styled cells. Callers should provide an accessible aria-label.
**limitations:** ["React Aria range selection, keyboard navigation, date constraints and ARIA internals are dependency-source gaps.","Wrapper uses only `visibleDuration.months` to decide how many grids to render; durations expressed as years/weeks/days do not control grid count even though API type accepts DateDuration.","Multi-month layout is horizontal overflow and may require users to scroll/snap to see every month.","No default aria-label is added; caller supplies accessible name."]
**flozioFit:** {"judgment":"candidate","context":"Use as a standalone month-grid selector for reporting, booking or scheduling ranges when users benefit from seeing start/end and intervening dates.","avoid":"Use DateRangePicker if segmented entry and popover trigger are needed. Configure bounds and announce accessible label; do not promise non-month duration display based on the broad type alone."}
**tags:** ["standalone-range-calendar","controlled-uncontrolled","one-month-default","multi-month-scroll-snap","selection-start-end-interior","today-dot","44px-to-36px-cells","aria-label-caller-required","duration-month-count-only","react-aria-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/date-and-time/calendar/range-calendar-example.tsx`) — Git blob `aa4eb211d75035bdd2ea65fbf047fd94fe0203b6`: Uncontrolled empty range calendar, aria-labeled; uses default one-month view.
  - **Controlled** (`src/components/examples/date-and-time/calendar/range-calendar-controlled-example.tsx`) — Git blob `29a0cab57bbfa199fc5984ce5f9ae8a50fbd678a`: Controlled range from today through +20 days, with centered header styling.
  - **Uncontrolled** (`src/components/examples/date-and-time/calendar/range-calendar-uncontrolled-example.tsx`) — Git blob `0ded20893db092e75bcbc4c34519278a8c3a6890`: Uncontrolled default range from today through +12 days, with centered header.

## Time Field (`time-field`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/date-and-time/time-field.mdx` — Git blob `4dab4b083e34515167ec7f187dc128a00109613a`.
- Implementation/source files:
  - `src/components/ui/time-field.tsx` — Git blob `7ee0779c95373d27f5316482888e543e2742f3d1`
  - `src/components/ui/date-field.tsx` — Git blob `da0149d0df0b1adac6bb8a674df840e08ad8f6b9`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/components/ui/switch.tsx` — Git blob `9eead39a398216a881d196f54d960e25b7e1af0c`
**dependencies:** ["React Aria TimeField (1.22.1; implementation absent)","@internationalized/date Time value","DateInput/DateSegment shared from local DateField","local Field Label/FieldError and Switch in hour-cycle flavor"]
**defaults:** {"value":"no wrapper default; example initializes midnight","width":"w-fit","input":"shared segmented DateInput styling","hourCycle":"locale/React Aria unless caller supplies 12 or 24"}
**appearance:** Fit-content segmented time field reuses date segment styling: rounded border, responsive padding/font, focus ring, invalid danger, muted disabled and per-segment focus highlight. Hour cycle controls localized 12/24-hour segments and may add an AM/PM segment in 12-hour mode.
**motion:** No custom animation or reduced-motion branch; focus, invalid and disabled styles are state-based CSS.
**interaction:** React Aria TimeField manages segmented time editing and validation; local TimeInput is just an alias for the shared DateInput. `value/onChange` controls a TimeValue; `defaultValue` is uncontrolled. `hourCycle` switches 12/24-hour display.
**limitations:** ["React Aria segment editing, locale-specific order, keyboard behavior and validation semantics are dependency-source gaps.","Wrapper defines no time-zone semantics; Time is a wall-clock value and must be paired with an explicit date/time zone for real scheduling.","Controlled example non-null asserts the updated value.","Required form example prevents submission without processing time.","No min/max time or step interval defaults are supplied."]
**flozioFit:** {"judgment":"candidate","context":"Use for meeting/event wall-clock entry or a time segment paired with DateField/DatePicker in scheduling workflows; choose 12/24-hour display according to locale or product requirements.","avoid":"Do not treat a wall-clock Time as an instant or persist without date/time-zone policy. Configure allowed ranges, granularity and validation explicitly."}
**tags:** ["segmented-time-input","wall-clock-time","12-24-hour-cycle","controlled-uncontrolled","readonly-disabled-validation","shared-date-segment-styles","time-input-alias","timezone-caller-defined","min-max-step-not-configured","form-submit-inert","internationalized-date","react-aria-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/date-and-time/time-field/time-field-example.tsx`) — Git blob `00cba324fe07f4c37bf70f0cfe6dcd64273bdad0`: Labeled uncontrolled Event time initialized to midnight with new Time().
  - **Hour cycles** (`src/components/examples/date-and-time/time-field/time-field-hc-example.tsx`) — Git blob `30fcff5845e92862871e15b44acee33d156c7d7a`: Controlled 13:45 value with a Switch toggling 12/24-hour formatting; state starts at 24-hour.
  - **Validation** (`src/components/examples/date-and-time/time-field/time-field-validation-example.tsx`) — Git blob `76c3f348d8b67fdeef3d459170a7df61c02d0ddc`: Required time and FieldError in a form; submit is prevented and not processed.
  - **Controlled** (`src/components/examples/date-and-time/time-field/time-field-controlled-example.tsx`) — Git blob `d5df1b0928cbd85b9605894524efb1c6a325ad3c`: Controlled 11:45 time with string echo; handler non-null asserts new value.
  - **Readonly** (`src/components/examples/date-and-time/time-field/time-field-readonly-example.tsx`) — Git blob `614ff039e9bf09bebf88523e95210e7c68a30139`: Read-only value initialized to midnight.
  - **Disabled** (`src/components/examples/date-and-time/time-field/time-field-disabled-example.tsx`) — Git blob `3b70ba26e51bafb1f3c40b48cf26fcf43014f97a`: Disabled labeled Event time field.

## Container (`container`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/layouts/container.mdx` — Git blob `3ee67b58412bae4e15de777b6d562ab58a2ca4d0`.
- Implementation/source files:
  - `src/components/ui/container.tsx` — Git blob `01704e88ed3d3a1e86c8e7e54fac18fd03973526`
**dependencies:** ["cn utility","Tailwind container breakpoint and spacing tokens"]
**defaults:** {"width":"100%, centered","maxWidth":"--breakpoint-xl via --container-breakpoint","horizontalPadding":"16px each side","constrained":"false; when true removes horizontal padding below sm and restores at sm+"}
**appearance:** Centered full-width content wrapper capped at the xl breakpoint. Default adds 16px inline padding at all sizes; constrained mode is edge-to-edge below sm and padded from sm upward. No color, border or vertical spacing is added.
**motion:** None.
**interaction:** Native div wrapper forwards HTML props and className; constrained only changes inline padding breakpoint behavior.
**limitations:** ["Only horizontal padding/max width are standardized; vertical rhythm, background and section spacing are caller-owned.","Constrained mobile layout intentionally removes all horizontal gutter, so content can touch viewport edges unless children provide their own inset.","No max-width variant or configurable gutter prop beyond className override."]
**flozioFit:** {"judgment":"candidate","context":"Use as a consistent centered content rail for page sections, forms and dashboards while preserving a shared max width.","avoid":"Do not use constrained mode for text-heavy or interactive content without child padding; it removes the mobile edge gutter."}
**tags:** ["centered-content-rail","max-width-xl","16px-horizontal-gutter","constrained-edge-to-edge-mobile","responsive-padding","native-div-wrapper","no-vertical-spacing","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Constrained** (`src/content/docs/components/layouts/container.mdx`) — Git blob `3ee67b58412bae4e15de777b6d562ab58a2ca4d0`: Only published inline snippet: <Container constrained />; removes mobile horizontal padding while retaining it at sm and above.

## Navbar (`navbar`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/layouts/navbar.mdx` — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`.
- Implementation/source files:
  - `src/components/ui/navbar.tsx` — Git blob `04fc4a2b66ae0ec1d117c1b40db75a63b0932d4c`
  - `src/hooks/use-mobile.ts` — Git blob `06bbe52af0e272b222f3cd457e65e74f111d3ee0`
  - `src/components/ui/sheet.tsx` — Git blob `c44db0721abe59d7c08cb1bf63fd0406d8a0c390`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
  - `src/components/ui/link.tsx` — Git blob `54ccab6e9a21b6bd0d58eaa18de97828ea5e91e8`
  - `src/components/ui/separator.tsx` — Git blob `d39082416d5ba1c52b406b566deeb518f5bb44e0`
  - `src/app/pre-blocks/navbar/app-navbar.tsx` — Git blob `cff099afa580fbd2530d327abb62699669251100`
  - `src/app/pre-blocks/navbar/user-menu.tsx` — Git blob `d961798f938cb2b65e003a8b521d8f547d54dcd2`
  - `src/app/pre-blocks/navbar/navbar-01/layout.tsx` — Git blob `cd33aeee46dde1c4efae32f418d3ac40e09a1a5c`
  - `src/app/pre-blocks/navbar/navbar-01/page.tsx` — Git blob `ab48932fea31e1fe5e3a6856b81201a386dd4e5f`
  - `public/images/navbar/navbar-light.png` — Git blob `5c4859fcc3f20e78b03f0b1f5b799bb39fa7b9e8`
  - `public/images/navbar/navbar-dark.png` — Git blob `ce170a5201f68a43884968c5b9000eb14436aa1d`
**dependencies:** ["motion/react LayoutGroup/motion for animated current marker","local useIsMobile hook at \u003c768px","local Sheet for mobile drawer","local Link/Button/Separator/Menu/Avatar in Navbar 01 preview","@heroicons/react icons","cn and local cx primitive"]
**defaults:** {"intent":"default","placement":"top","side":"left","isSticky":"false","providerOpen":"false","desktop":"horizontal centered bar, max-w-2xl content","mobile":"Navbar becomes side Sheet; NavbarMobile is fixed-layout responsive bar"}
**appearance:** Three desktop intents: default full-width background/bottom border; float inset card with page gutters and rounded surface; inset aligns bar with padded content surface. Items use responsive grid, hover/pressed states and current indicator. Mobile topbar is compact with px-4/py-2.5; open navigation appears in a left/right Sheet. NavbarInset gives main content a framed desktop panel.
**motion:** Active route indicator is a Motion layout span with spring stiffness 500/damping 40 and shared layout id; mobile Sheet uses inherited slide/stack animation. No local reduced-motion branch for route marker. `NavbarProvider` renders null until mobile hook resolves after mount.
**interaction:** Must be inside NavbarProvider; useNavbar throws otherwise. Provider supports defaultOpen or controlled isOpen/onOpenChange. Navbar chooses desktop bar vs Sheet at matchMedia breakpoint 768px; NavbarTrigger toggles Sheet; NavbarItem wraps Link and exposes aria-current. Supports sticky top/bottom placement, float/default/inset intents, side left/right, menus, sections, gap/spacer/separator, label and content inset.
**limitations:** ["NavbarProvider returns null until useIsMobile resolves in a client effect; if it wraps page content, the entire subtree is absent during SSR and first render until hydration effect runs.","Responsive mode uses JS media query at 768px and CSS md breakpoint; verify project breakpoint parity.","Desktop wrapper is a div, not a nav landmark; caller should provide navigation landmark/accessible label as needed.","Current indicator uses Motion spring but has no reduced-motion alternative.","NavbarProvider with onOpenChange but no isOpen calls callback without updating internal state; use it as a controlled pair.","Navbar 01 preview repeats NavbarProvider: its layout wraps AppNavbar in a provider while AppNavbar itself creates another provider.","Most preview destinations/actions use # and search/bag actions are inert; remote avatar depends on external image.","Docs say NavbarMobile is used inside a Sheet; actual Navbar component creates its own mobile Sheet around Navbar children."]
**flozioFit:** {"judgment":"candidate","context":"Use for site/workspace primary navigation with a desktop horizontal rail, compact mobile bar and drawer, with current route feedback and optional account/action menus.","avoid":"For dense application navigation, evaluate persistent sidebar layouts; provide real routes/actions and retain a nav landmark. Avoid wrapping all page content in a provider that returns null before hydration."}
**tags:** ["responsive-primary-navigation","default-float-inset-intents","sticky-top-bottom","desktop-horizontal-bar","mobile-sheet-drawer","left-right-side","provider-controlled-open","current-route-motion-indicator","spring-motion","sections-spacer-gap-separator","mobile-breakpoint-768px","provider-null-until-hydration","div-not-nav-landmark","placeholder-preview-actions","double-provider-in-preview","motion-reduced-motion-gap","registry-block-preview-navbar-01","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: The default horizontal desktop bar with content centered to max-w-7xl; mobile behavior is selected by the provider.
  - **Float** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: Adds outer page padding and a rounded/bordered floating surface; top placement adds top margin, bottom placement adds bottom margin.
  - **Inset** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: Aligns navbar with content and requires NavbarInset to form the inset page surface.
  - **Logo** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: Brand image/link at NavbarStart with nav items in NavbarSection.
  - **Current** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: `isCurrent` marks one NavbarItem with aria-current and animated current indicator.
  - **Sticky** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: `isSticky` pins top/bottom nav and styles mobile bar to match edge.
  - **Using icons** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: Icon plus NavbarLabel keeps text aligned in the item grid.
  - **Dropdown** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: MenuTrigger around NavbarItem opens grouped categories; chevron column depends on whether leading icon exists.
  - **Spacer** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: NavbarSpacer flexes to push sections apart.
  - **Gap** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: NavbarGap adds horizontal space between sections.
  - **Separator** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: NavbarSeparator provides vertical rule between actions.
  - **Responsive** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: Desktop Navbar plus NavbarMobile and NavbarTrigger; mobile drawer is composed automatically by Navbar.
  - **Sandbox Navbar 01** (`src/content/docs/components/layouts/navbar.mdx`) — Git blob `5b308b2fe73dc34ddef57373dd565dc8bb772820`: Linked registry block preview: default storefront header with brand/avatar, current Home item, Shop/Offers/Orders links, Categories menu, search/bag controls and user menu; sample destinations/actions are mostly # placeholders.

## Sidebar (`sidebar`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/layouts/sidebar.mdx` — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`.
- Implementation/source files:
  - `src/components/ui/sidebar.tsx` — Git blob `fd3a7fe2e49baa5dec870ded3508c1dc9cd85769`
  - `src/hooks/use-mobile.ts` — Git blob `06bbe52af0e272b222f3cd457e65e74f111d3ee0`
  - `src/components/ui/sheet.tsx` — Git blob `c44db0721abe59d7c08cb1bf63fd0406d8a0c390`
  - `src/components/ui/tooltip.tsx` — Git blob `3c9672698508017458100468a54a28fa4c89b41e`
  - `src/components/ui/tree.tsx` — Git blob `73881c5a94ee33a5990b01c92d40439cd3fc9644`
  - `src/components/ui/dialog.tsx` — Git blob `86fcaa10062f830b3679caafae80da814909f6e0`
  - `src/components/ui/link.tsx` — Git blob `54ccab6e9a21b6bd0d58eaa18de97828ea5e91e8`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
  - `public/images/sidebar/sidebar-light.png` — Git blob `fe3f1d23d3b985155f0644777deebb37decb1614`
  - `public/images/sidebar/sidebar-dark.png` — Git blob `efed3a507e89e00eacfbc51de1369db87482b112`
**dependencies:** ["React Aria Link, Disclosure/DisclosureGroup, NavigationTree, Separator and Button (1.22.1; internals absent)","local Sheet/DialogCloseIcon, Link, Button, Tooltip, TreeIndicator","local useIsMobile hook (767px max width)","cookie state in document.cookie; optional Next.js server cookie pattern in docs","theme CSS vars --sidebar, --sidebar-fg, --sidebar-primary, accent, border and ring"]
**defaults:** {"providerOpen":"true","shortcut":"Ctrl/Cmd+B","sidebarWidth":"17rem","dockWidth":"3.25rem","intent":"default","collapsible":"hidden","side":"left","closeButton":"true","mobile":"Sheet side drawer; sidebar width 18rem (23rem when containing calendar)"}
**appearance:** Desktop fixed left/right rail with 17rem width, layout gap, theme-variable surface, default border; dock mode compresses to 3.25rem; hidden mode removes it; float uses padded rounded bordered card; inset frames the main area. Mobile uses a 18rem side Sheet (23rem with calendar), close affordance, and full labels. Items have hover/current/focus states, optional badges, nested disclosure/tree, header/footer and separators.
**motion:** Desktop width/position transitions are 200ms linear; disclosure panel animates height over 200ms; chevron rotates over 200ms; state changes include CSS transitions. Sheet inherits slide/stack transitions. No global reduced-motion branch is visible for sidebar width/disclosures.
**interaction:** Must be inside SidebarProvider; useSidebar throws otherwise. Provider controls desktop open and separate mobile sheet state, persists desktop toggles in 7-day sidebar_state cookie, and registers Ctrl/Cmd+B default shortcut unless focus is input/textarea/contenteditable=true/role=textbox. SidebarTrigger toggles by viewport; collapsible hidden/dock/none; items expose active link, tooltip, badge slot, menu actions; disclosure and tree compositions support nesting.
**limitations:** ["SidebarProvider returns null until mobile hook resolves after mount, so wrapping a page omits its subtree during server/initial render until hydration effect.","`collapsible=\"none\"` branches before mobile logic, so it stays a fixed-width 17rem div rather than becoming a mobile Sheet.","Mobile Sheet hardcodes data-intent=\"default\" and its own width; desktop float/inset styling is not preserved on mobile.","SidebarItem API docs list a `badge` prop, but source SidebarItemProps has no badge field; badge is composed as a separate SidebarBadge child, so prop form is not implemented.","`SidebarRail` default button has tabIndex=-1; keyboard access relies on SidebarTrigger or caller-supplied children/alternate control.","Shortcut handling is global; checks input/textarea and a few editable roles but not every possible editing surface.","Controlled onOpenChange behavior expects paired isOpen; desktop cookie is still written from setter. Mobile open state is local and not persisted by this setter.","No sidebar example files exist under components/examples; docs show code snippets and link to several registry block previews. Those blocks require separate payload review.","CSS theme variables must be added/defined for intended sidebar colors."]
**flozioFit:** {"judgment":"candidate","context":"Use for dense workspace navigation with nested sections, tree, badges, account footer and a mobile drawer; dock mode preserves icon wayfinding when horizontal space is limited.","avoid":"For content-led sites prefer a simpler top nav. Ensure mobile navigation actions remain reachable, add nav landmarks, persist state deliberately and do not assume SidebarItem badge prop works."}
**tags:** ["workspace-sidebar","default-float-inset","hidden-dock-none","17rem-3.25rem-widths","mobile-sheet","left-right","controlled-uncontrolled","seven-day-cookie","ctrl-cmd-b-shortcut","active-links","disclosures-tree","tooltips-badges-menus","200ms-width-and-disclosure-motion","provider-null-until-hydration","none-mode-mobile-gap","mobile-intent-override","sidebaritem-badge-api-mismatch","sidebarrail-tabindex-minus-one","theme-css-vars-required","registry-block-previews-pending","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default intent** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Traditional side rail; default collapsible mode is hidden and defaultOpen is true.
  - **Inset intent** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Coordinates with SidebarInset to frame main content with background/border/radius.
  - **Float intent** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Inset border and page padding around the sidebar container.
  - **Collapsible hidden** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Closed sidebar moves fully outside viewport and its layout gap becomes zero.
  - **Collapsible dock** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Closed state narrows to 3.25rem and retains icons; tooltips reveal labels.
  - **Default open false** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Provider starts closed; collapsed appearance depends on each Sidebar collapsible mode.
  - **Sidebar section** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Grouped links; optional label renders as section heading while expanded.
  - **Disclosure group** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Nested expandable Support/Inventory groups; multiple groups may expand concurrently by default.
  - **Tree** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Hierarchical navigation with tree items, indentation, current/ancestor styling and expansion affordances.
  - **Menu actions** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Hover/focus action trigger exposes a menu beside an item; optional alwaysVisible bypasses hover-only opacity.
  - **Badge** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Counts appear as pill; in dock state the full count is replaced by an aria-hidden dot.
  - **Separator** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: SidebarSeparator adds a width-relative horizontal rule between groups.
  - **Tooltip** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Collapsed desktop items show immediate right-side tooltip; mobile/expanded hides it.
  - **Header** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Optional branding/actions area with state-sensitive spacing.
  - **Footer** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Optional bottom account/actions area; affects sidebar bottom padding.
  - **Side** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Left/right side changes fixed edge, border, rail cursor and inset offset.
  - **Put anything** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: SidebarContent may host arbitrary content, including range calendar/search field.
  - **Remember state** (`src/content/docs/components/layouts/sidebar.mdx`) — Git blob `dc3f86ce23cb43920eadefab3248bbc914086360`: Next.js layout reads `sidebar_state` cookie and passes boolean as defaultOpen.

## Disclosure Group (`disclosure-group`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/navigation/disclosure-group.mdx` — Git blob `ef919bdb7b8ce0f23549cb037290ee20ebb5d890`.
- Implementation/source files:
  - `src/components/ui/disclosure-group.tsx` — Git blob `77e6c3ac2e553111c66cf140275f20558af77eef`
**dependencies:** ["React Aria Disclosure/DisclosureGroup/DisclosurePanel/Button/Heading (1.22.1; internals absent)","cn and local cx primitive","Heroicons in nested/icon flavors"]
**defaults:** {"group":"single expanded unless allowsMultipleExpanded true","gutter":"16px","itemRadius":"theme lg radius","groupGap":"8px","triggerIndicator":"shown by default","panel":"height transition 200ms"}
**appearance:** Stacked rounded disclosure rows with 8px gaps. Collapsed rows use background/muted text; expanded/focused/hovered rows gain subtle secondary fill and border. Trigger has a plus/minus indicator made from two lines; panel content is padded muted text. Nested examples use custom chevrons and icons.
**motion:** Panel height transitions over 200ms; indicator vertical line rotates 90deg to form plus/minus over 300ms. Nested chevron examples rotate 90deg over 300ms. Root Disclosure has `duration-200` but no explicit transition property in local class list; no reduced-motion branch.
**interaction:** React Aria DisclosureGroup controls single/multiple expanded keys; Disclosure/Trigger/Panel compose semantics and controlled state. Disabled items remain in group but do not open. Default triggerIndicator can be disabled. Nested groups can have independent expansion policies.
**limitations:** ["React Aria disclosure keyboard, focus and ARIA behavior are dependency-source gaps.","Docs installation command uses @intentui/disclosure while the documented composition and registry item are disclosure-group; verify install name against generated registry.","The default docs anatomy shows keyed ids and defaultExpandedKeys; keys must match each Disclosure id.","Root background/ring classes include duration-200 but no explicit transition utility, so those changes may be immediate.","No reduced-motion override for panel/indicator transitions.","Three disclosure-only examples in same source folder belong to separate docs-only Disclosure page and are recorded there, not counted as group flavors."]
**flozioFit:** {"judgment":"candidate","context":"Use for FAQs, grouped settings or nested navigation details when users need to reveal secondary copy without leaving the current page.","avoid":"Do not hide primary actions or essential content in deep nested panels. Provide concise trigger labels, preserve heading hierarchy and constrain nested expansion complexity."}
**tags:** ["accordion-like-disclosure-group","single-multiple-expanded","default-expanded-keys","nested-disclosures","disabled-items","plus-minus-indicator","height-transition-200ms","indicator-rotation-300ms","subtle-expanded-surface","docs-install-name-mismatch","react-aria-source-gap","no-reduced-motion","disclosure-singleton-separate-doc","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/navigation/disclosure-group/disclosure-group-example.tsx`) — Git blob `616cdefc8e9981e0c4a6478b615242b173011283`: Four hosting FAQ panels; no initial expanded keys, so closed by default.
  - **Default expanded** (`src/components/examples/navigation/disclosure-group/disclosure-group-default-expand-example.tsx`) — Git blob `e5161fe412da7bb71c2599d7b5acef3c617f3767`: Five FAQs with key 1 expanded initially; only one open by default group behavior.
  - **Allow multiple expanded** (`src/components/examples/navigation/disclosure-group/disclosure-group-allow-multiple-expand-example.tsx`) — Git blob `ab28f73b9e406221db35a1c6bdde44704e73acd1`: Five FAQs, keys 1 and 2 initially expanded and allowsMultipleExpanded enabled.
  - **Nested** (`src/components/examples/navigation/disclosure-group/disclosure-group-nested-example.tsx`) — Git blob `7a84b49db9dc5e3b1ea4feced3656451979f76cf`: Clothing/electronics/home categories with nested multi-open panels and custom 300ms chevron rotation; top group starts expanded.
  - **With icon** (`src/components/examples/navigation/disclosure-group/disclosure-group-with-icon-example.tsx`) — Git blob `c989aacb8df386c78e9fd3fdc6891842599efd1a`: Department rows and nested course rows with icons; top row starts open and nested rows allow multiple open.
  - **Disabled** (`src/components/examples/navigation/disclosure-group/disclosure-group-disabled-example.tsx`) — Git blob `4b56c3318a26bd94dade4ef4f9ab3b3feee1d5c0`: Six FAQ rows with index 2 disabled.

## Disclosure (`disclosure`)

- Kind/status: `docs:component` / `source-reviewed`.
- Official documentation: `src/content/docs/components/navigation/disclosure.mdx` — Git blob `e8091d7d7a2d4068e4d04c25c1b3848c8b7ca30b`.
- Implementation/source files:
  - `src/components/ui/disclosure-group.tsx` — Git blob `77e6c3ac2e553111c66cf140275f20558af77eef`
**dependencies:** ["React Aria Disclosure/DisclosurePanel/DisclosureGroup/Button/Heading (1.22.1; internals absent)","cn and local cx primitive"]
**defaults:** {"expanded":"false","triggerIndicator":"true (plus/minus lines)","panel":"height transition 200ms","itemRadius":"theme lg token"}
**appearance:** Single disclosure row with muted collapsed label, subtle expanded surface/ring, plus/minus indicator and padded panel text. Focus and hover gain the expanded treatment.
**motion:** Panel height transitions over 200ms. Indicator vertical bar rotates 90deg over 300ms to switch plus/minus. Root style has duration but no explicit transition property; no reduced-motion branch.
**interaction:** React Aria Disclosure exposes uncontrolled or controlled isExpanded/onExpandedChange and disabled behavior. Trigger supplies button semantics and panel provides associated content. Optional triggerIndicator can remove the plus/minus mark.
**limitations:** ["No distinct registry item/source file; this is a published docs-only family reusing DisclosureGroup source.","React Aria keyboard/focus/ARIA details are not included in the checkout.","Docs? Accordion section points to Disclosure Group, so multiple coordinated panels require that family.","Disabled/controlled examples only change local disclosure state; no persistence is involved.","No reduced-motion override; root background duration lacks explicit transition utility."]
**flozioFit:** {"judgment":"candidate","context":"Use for one optional detail section, such as tax, billing or explanatory metadata, when a compact inline reveal is appropriate.","avoid":"Use DisclosureGroup for related accordion-like panels; keep essential steps and primary actions visible."}
**tags:** ["single-content-disclosure","controlled-uncontrolled","disabled","plus-minus-indicator","panel-height-transition","trigger-indicator-option","docs-only-family","shares-disclosure-group-source","react-aria-source-gap","no-reduced-motion","accordion-link-to-group","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/navigation/disclosure-group/disclosure-example.tsx`) — Git blob `0b6603badf7d5857e326f6315725db5a7ec6bdf2`: Single Add tax details disclosure with content; uncontrolled and initially closed.
  - **Disabled** (`src/components/examples/navigation/disclosure-group/disclosure-disabled-example.tsx`) — Git blob `00890a81f56143641c0d09d87cbca54b2ab59b7f`: Same tax-details content, but disclosure is disabled.
  - **Controlled** (`src/components/examples/navigation/disclosure-group/disclosure-controlled-example.tsx`) — Git blob `be531aa26d0f637f887e643a04bf4bc93e2a5a06`: Parent controls isExpanded; initially closed, exposes tax-details copy when expanded.

## Link (`link`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/navigation/link.mdx` — Git blob `dd04b227305d3b6319cf6e65b74b162fb1b270fa`.
- Implementation/source files:
  - `src/components/ui/link.tsx` — Git blob `54ccab6e9a21b6bd0d58eaa18de97828ea5e91e8`
**dependencies:** ["React Aria Link 1.22.1 (implementation absent)","local cx primitive","local Button style recipe in button-flavor example"]
**defaults:** {"font":"medium","color":"--text token","focus":"visible 2px outline with ring token","disabled":"default cursor and opacity 50%"}
**appearance:** Semantic anchor-like React Aria Link with medium text, theme text color and focus-visible outline; caller className can leave it minimal or apply full buttonStyles. Disabled dims and uses default cursor.
**motion:** No local transition or animation.
**interaction:** React Aria Link supplies navigation/press/disabled semantics. href is forwarded; local wrapper does not integrate Next/router automatically. To use router-specific navigation, docs direct consumers to client-side routing guidance.
**limitations:** ["React Aria Link interaction, keyboard and disabled semantics are external source gaps.","?Unstyled? flavor still receives local font/color/focus styling.","Button-styled examples remain links semantically but use placeholder # routes; do not use button appearance for non-navigation actions.","No internal/external destination policy, router adapter or target/rel defaults are added."]
**flozioFit:** {"judgment":"candidate","context":"Use for real navigation in content, menus, breadcrumbs and button-like route actions; preserve link semantics and visible focus.","avoid":"Use Button for actions that mutate state or submit forms. Provide real hrefs and router integration for SPA navigation."}
**tags:** ["semantic-navigation-link","font-medium-text-token","focus-visible-outline","disabled-state","unstyled-claim-still-has-base-style","button-style-link-variants","placeholder-hrefs","router-integration-caller-owned","react-aria-source-gap","no-motion","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/navigation/link/link-example.tsx`) — Git blob `7601c27c91603a166c6112e226ec66dd3f0082b1`: Basic text link to #basic; base wrapper applies medium font, text token and focus outline.
  - **Unstyled** (`src/components/examples/navigation/link/link-unstyled-example.tsx`) — Git blob `26e987c7845326e2f83bc958dd6a78ba067958a3`: No extra className; still receives wrapper font/color/focus styling despite docs calling it unstyled.
  - **Use as button** (`src/components/examples/navigation/link/link-button-example.tsx`) — Git blob `3b5407d1d1bf471aa455eb9ddeabaab1037d71b5`: Three links styled as default, outline and circular plain button variants; hrefs are placeholder fragments.
  - **Disabled** (`src/components/examples/navigation/link/link-disabled-example.tsx`) — Git blob `4100236e0cb98bfdfd0cd4b83d6a1c3681fa5455`: React Aria disabled link with href; appearance dims and cursor becomes default.

## Pagination (`pagination`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/navigation/pagination.mdx` — Git blob `d912bc0ee0503160903f6d4a2d70f6d4b730de3a`.
- Implementation/source files:
  - `src/components/ui/pagination.tsx` — Git blob `ccfdac8da063ea2dd8943f82d8b7141a8931d7ef`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
  - `src/components/ui/link.tsx` — Git blob `54ccab6e9a21b6bd0d58eaa18de97828ea5e91e8`
  - `src/components/ui/text.tsx` — Git blob `163f4b46e5a6ac8c41cfcadd2b7f5a19b17083d8`
  - `src/components/ui/container.tsx` — Git blob `01704e88ed3d3a1e86c8e7e54fac18fd03973526`
**dependencies:** ["local Link (React Aria Link 1.22.1)","local Button style recipe","local Text alias for PaginationInfo","local Container in default example","Heroicons embedded SVG arrows"]
**defaults:** {"status":"beta","navLabel":"pagination","itemSize":"sm","touchTarget":"minimum width 36px plus touch-target utility","gap":"8px between outer controls","sectionGap":"6px","currentIntent":"outline; other items plain"}
**appearance:** Centered navigation landmark with first/previous/next/last icon controls and page links. Current page uses outline intent, others plain; touch-target minimums and compact gaps. Main example switches from desktop page numbers with ellipsis to a narrow-screen 3/10 summary.
**motion:** No local motion or transition.
**interaction:** Links navigate through caller-provided hrefs; current state is supplied by isCurrent. First/previous/next/last are icon links with labels. Component does not calculate pages, update data or manage route state; caller supplies all destinations and visible numbers.
**limitations:** ["Beta per docs.","PaginationItem attempts to remove href when isCurrent, but later `{...props}` restores the original href; current item still navigates if href supplied despite aria-current=\"page\".","Examples use # hrefs and do not connect page state to content; mobile 3/10 labels are static.","PaginationFirst/Last default aria labels, but locale and page count are caller-owned.","No compact page-window calculation, total-page model, loading state or disabled first/last logic is included.","PaginationGap is always aria-hidden; do not rely on its ellipsis as a spoken page range."]
**flozioFit:** {"judgment":"candidate","context":"Use for paged search results, long task lists or report sections when real page URLs/state and total count are available; responsive number summary saves width on small screens.","avoid":"For infinite scroll or cursor-based feeds use an appropriate pattern. Fix/override current-item href behavior, wire summary state and provide real destinations."}
**tags:** ["pagination-navigation","beta","first-prev-next-last","page-window-caller-defined","desktop-page-numbers-mobile-fraction","current-aria-page","current-href-forwarding-bug","placeholder-routes","static-mobile-summary","touch-targets","aria-hidden-gap","no-page-state-management","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/navigation/pagination/pagination-example.tsx`) — Git blob `41993825f3717ab988d5d1b998f268ee5a2a9e33`: Desktop shows first/previous, page numbers 1?3?23?25 with page 24 current, next/last; mobile swaps number list for hardcoded 3/10 labels. All destinations are #.
  - **Simple** (`src/components/examples/navigation/pagination/simple-pagination-example.tsx`) — Git blob `106756eeb1f8f1935940024dcd9214cb4207402b`: Only first/previous, static 3/10 label, next/last; no page-number list or responsive alternative. All destinations are #.

## Snippet (`snippet`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/navigation/snippet.mdx` — Git blob `e889428a8068b0a890ded8c79f29b55e187da208`.
- Implementation/source files:
  - `src/components/ui/snippet.tsx` — Git blob `6a0ae23b12b25efd46d5a0cdc25c3700f470b5e8`
  - `src/components/ui/tabs.tsx` — Git blob `a7930e26ab0b021f4b8b4db5ba1521956eae8440`
  - `src/hooks/use-clipboard.ts` — Git blob `cf13010ce60f6f4be49ebe8b58097d94c3ac2322`
  - `src/components/examples/navigation/snippet/snippet-example.tsx` — Git blob `044726e4a1c18d5f7c7022813de3b0b210ce98d3`
**dependencies:** ["local Tabs/TabList/Tab/TabPanels/TabPanel (React Aria Tabs 1.22.1)","local Button","useClipboard hook and navigator.clipboard","React Aria slot context"]
**defaults:** {"orientation":"horizontal via Tabs","container":"full-width, rounded-md, border, background","tablist":"muted fill and bottom border","panel":"preformatted 14px text, truncate overflow","copyFeedback":"Copied state for 2 seconds"}
**appearance:** Bordered rounded code block with muted tab bar, selected-language tabs and one code panel. Panel uses compact monospace-like preformatted small text, dark secondary background in dark mode and a trailing copy icon button; long command is truncated.
**motion:** Inherited Tabs selected indicator uses motion-safe 200ms translation/width transition. Copy icon switches to check after success for 2 seconds; no explicit icon transition or reduced-motion behavior in Snippet itself.
**interaction:** React Aria Tabs manage selected language. SnippetTabPanels map matching ids. Each string-child panel gets a copy button that writes its text to Clipboard API, calls optional onCopy on success and resets copied feedback after 2 seconds; hook cleans timeout on unmount. Function children render a pre but omit copy button.
**limitations:** ["Clipboard API requires supported secure browser context; hook silently returns false on failure and has no fallback or visible failure status.","Non-function children are cast to string for clipboard; callers should supply string code, not arbitrary ReactNode.","Function-rendered panel children have no copy button.","Long content is `truncate`, not horizontally scrollable; long commands may be visually clipped.","Slot context is non-null asserted; SnippetTabsList must be inside Tabs/Snippet.","React Aria tabs keyboard/selection semantics are external source gaps."]
**flozioFit:** {"judgment":"candidate","context":"Use for code/config/install commands with selectable package-manager variants and one-click copy feedback.","avoid":"Do not use for long source files without a scroll/expand strategy; provide failure feedback or fallback clipboard handling in real product contexts."}
**tags:** ["tabbed-code-snippet","package-manager-tabs","copy-to-clipboard","copied-feedback-2s","clipboard-api-no-fallback","string-children-required-for-copy","render-function-no-copy","truncated-code","horizontal-tab-indicator-motion","react-aria-tabs-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Package manager commands** (`src/components/examples/navigation/snippet/snippet-example.tsx`) — Git blob `044726e4a1c18d5f7c7022813de3b0b210ce98d3`: Four matching tabs/panels for npm, pnpm, yarn and bun install commands; each panel copies its command text.

## Tabs (`tabs`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/navigation/tabs.mdx` — Git blob `fb260b221e8c6e2cb54148b75a4217645066f859`.
- Implementation/source files:
  - `src/components/ui/tabs.tsx` — Git blob `a7930e26ab0b021f4b8b4db5ba1521956eae8440`
**dependencies:** ["React Aria Tabs/SelectionIndicator/composeRenderProps (1.22.1; internals absent)","local cx/cn primitive","Heroicons in icon flavor"]
**defaults:** {"orientation":"horizontal","selectionIndicator":"true per TabList","indicator":"2px underline horizontal; 2px vertical bar in vertical mode","tabGap":"horizontal 10px inner gutters; vertical tabs full-width, min list width 14rem","panels":"flexible body, 14px/24px text"}
**appearance:** Muted tab labels with primary-subtle selected color and a sliding 2px indicator; horizontal list uses bottom border, vertical list uses left border and wider full-width rows. Optional scroll area allows horizontal overflow on narrow viewports.
**motion:** Selected indicator moves/resizes over 200ms with `motion-safe` transition; server omits indicator until hydration to prevent layout mismatch. Base tabs transition state styling. No other custom motion.
**interaction:** React Aria Tabs supply selection, tab/tabpanel linkage, orientation keyboard behavior, disabledKeys and optional link tabs. TabList defaults selectionIndicator true; caller may disable it. Tabs default horizontal. TabPanel provides focus-visible outline; TabScrollArea wraps an overflow-x auto region.
**limitations:** ["React Aria selection, keyboard, focus and ARIA semantics are external source gaps.","TabScrollArea accepts div props in its signature but only forwards children/className to its inner wrapper; other props and refs are dropped.","Vertical TabList uses physical border-left rather than logical border-start; RTL appearance may be inconsistent.","Link flavor has no panels and mixes local/external destinations; framework router integration remains caller-owned.","No responsive tab-to-select conversion or fade/scroll cues are added to TabScrollArea.","Hydration uses a no-op external-store subscription so active indicator appears only after hydration."]
**flozioFit:** {"judgment":"candidate","context":"Use for a small set of related, peer-level content panels such as recipe details, reports or settings sections; vertical mode suits a compact course/workspace navigation rail.","avoid":"Use route navigation for distinct pages and avoid tabs when a long or mobile list of sections needs a more discoverable navigation pattern. Ensure panels have stable ids and accessible tab labels."}
**tags:** ["horizontal-vertical-tabs","controlled-uncontrolled-react-aria","tab-panels","link-tabs","disabled-keys","icons","sliding-selection-indicator","motion-safe-200ms","hydration-delayed-indicator","scroll-area-prop-forwarding-gap","vertical-border-rtl-gap","no-mobile-select-conversion","react-aria-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/navigation/tabs/tabs-example.tsx`) — Git blob `545422658f5492f6b86e2ae7febfdaef613e6b59`: Three horizontally arranged recipe tabs with matching text panels.
  - **With icons** (`src/components/examples/navigation/tabs/tabs-icons-example.tsx`) — Git blob `58cf390e22bda0e98f8363aab2fdd61fdd0aad0f`: Three labeled tabs pair outline/solid-scale icons with simple matching panels.
  - **Orientation** (`src/components/examples/navigation/tabs/tabs-orientation-example.tsx`) — Git blob `405f87de9d3a254edac15b7421416b568cf6ffa4`: Vertical five-row course tab list with matching descriptive panels.
  - **Links** (`src/components/examples/navigation/tabs/tabs-link-example.tsx`) — Git blob `27d62da8af47bb7e8d818a4fab03c030e3861aa6`: Three tabs render as links to local and external destinations; there are no TabPanels.
  - **Disabled** (`src/components/examples/navigation/tabs/tabs-disabled-example.tsx`) — Git blob `3c5fec5f8bb3169a2ea7d43711d702e3c07eb445`: Contact and About tabs disabled by keys c/a; Overview remains active.

## Dialog (`dialog`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/overlays/dialog.mdx` — Git blob `e5f15130d468c918738329eff7aeb96ae010cb7e`.
- Implementation/source files:
  - `src/components/ui/dialog.tsx` — Git blob `86fcaa10062f830b3679caafae80da814909f6e0`
  - `src/components/ui/button.tsx` — Git blob `ba4dd17a5b8418e0d10e903fd9ecae132f1fc9e6`
**dependencies:** ["React Aria ModalOverlay/Modal/Dialog/DialogTrigger/Heading/Button (1.22.1; internals absent)","local Button and cx/cn primitives","@heroicons/react XMark close icon"]
**defaults:** {"size":"md; sm:max-w-md","role":"dialog","isDismissable":"true except alertdialog defaults false","closeButton":"true but rendered only when dismissable","mobile":"bottom-aligned full-width sheet with rounded top corners","desktop":"centered modal with rounded corners"}
**appearance:** Responsive modal with translucent blurred overlay, overlay surface, ring and drop shadow. On mobile content is bottom-anchored with rounded top edge; from sm it centers and rounds all corners. Size ranges 2xs to 5xl or fullscreen. Header/footer remain outside scrollable DialogBody; footer stacks buttons in reverse on mobile and rows from sm.
**motion:** Overlay fades in/out; dialog slides from bottom on mobile and zooms/slides on desktop with 300ms ease-out entrance. Reduced-motion removes only backdrop blur; dialog motion itself has no reduced-motion variant. Exit duration is not specified locally.
**interaction:** React Aria supplies modal focus/escape/dismissal and trigger semantics. Controlled isOpen/onOpenChange and DialogTrigger composition supported. Alertdialog defaults nondismissable, hiding both overlay dismissal and close icon; explicit response needed. DialogBody scrolls independently; DialogClose uses Button close slot.
**limitations:** ["React Aria focus management, escape handling and screen-reader behavior are external source gaps.","DialogHeader title/description props are read to render child components but also spread onto the div as DOM attributes.","className is applied to both Modal and inner PrimitiveDialog, so caller styles target two layers.","Alert example Revoke button has no action; controlled newsletter Sign Up and sticky Terms Accept buttons also have no action; default Save only closes without persisting.","Nested example confirmation opens the second dialog but does not close the registration dialog.","Reduced-motion only removes backdrop blur; content still slides/zooms.","Fullscreen size removes max-width and expands body minimum height but remains within viewport-padding/layout wrappers.","Mobile dialog can grow to viewport height; callers should keep content/scroll body composition."]
**flozioFit:** {"judgment":"candidate","context":"Use for focused rename/edit forms, confirmations, nested action confirmation and long-form terms when the task needs modal attention.","avoid":"Keep routine navigation inline; wire all confirmation actions, use alertdialog only for urgent explicit response, and provide scrollable body for long content. Avoid stacking dialogs when one flow can replace state."}
**tags:** ["modal-dialog","mobile-bottom-sheet-desktop-centered","2xs-to-5xl-fullscreen","controlled-triggered","alertdialog-nondismissable","header-body-footer","scrollable-body","300ms-fade-slide-zoom","reduced-motion-backdrop-only","nested-dialogs","menu-triggered-confirmation","inert-demo-actions","header-dom-prop-forwarding-gap","className-applies-two-layers","react-aria-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/overlays/dialog/dialog-example.tsx`) — Git blob `066596159f8494f7583d9c02ff9339febc0811e5`: Rename-project form in md dialog with title/description, scroll body, Cancel and Save; Save invokes close but does not persist a rename.
  - **Alert dialog** (`src/components/examples/overlays/dialog/alert-dialog-example.tsx`) — Git blob `b510c75b55d5a4a10db1992de7374ccc8f723f0d`: Revoke-access critical alert with explicit Cancel; destructive Revoke button has no action/close handler.
  - **Controlled** (`src/components/examples/overlays/dialog/dialog-controlled-example.tsx`) — Git blob `489920319772993b614c4045df370a0598748728`: Programmatic newsletter dialog; Sign Up has no handler and does not close, while dismiss/close updates controlled state.
  - **Sizes** (`src/components/examples/overlays/dialog/dialog-size-example.tsx`) — Git blob `844bef520e0ccd15f5827708df0b12a32f6c3ddb`: Grid of eleven size triggers from 2xs through fullscreen; controlled dialog size with Close/Confirm.
  - **Sticky body** (`src/components/examples/overlays/dialog/dialog-sticky-example.tsx`) — Git blob `e84b72d105c45a44429f2294bd9d75869b9546f3`: 2xl terms modal with long scrollable body and persistent header/footer; Accept has no action handler.
  - **Nested** (`src/components/examples/overlays/dialog/dialog-nested-example.tsx`) — Git blob `44d13e2bb9606322c8b0b6fd951236e50d146dd2`: Registration dialog can open a second profile dialog with form, toast success and typing-incomplete notice; confirming leaves first dialog open underneath.
  - **Triggered by menu** (`src/components/examples/overlays/dialog/dialog-triggered-by-menu-example.tsx`) — Git blob `9d839d8ef338f674a8981d86a5925a659779cc7d`: Delete/ban/restore menu actions open a controlled confirmation, disable action while simulated 2s wait runs, and toast result.
  - **Overlay blur variants** (`src/content/docs/components/overlays/dialog.mdx`) — Git blob `e5f15130d468c918738329eff7aeb96ae010cb7e`: Default overlay uses 1px blur; docs show per-instance blur-2xl, blur-none and removing default blur class.
  - **Alertdialog policy** (`src/content/docs/components/overlays/dialog.mdx`) — Git blob `e5f15130d468c918738329eff7aeb96ae010cb7e`: role="alertdialog" defaults to non-dismissable and suppresses close icon; explicit response buttons must be provided.
  - **Header as string** (`src/content/docs/components/overlays/dialog.mdx`) — Git blob `e5f15130d468c918738329eff7aeb96ae010cb7e`: DialogHeader string children are promoted to DialogTitle.
  - **Header props** (`src/content/docs/components/overlays/dialog.mdx`) — Git blob `e5f15130d468c918738329eff7aeb96ae010cb7e`: DialogHeader title/description props render DialogTitle/Description, though current implementation also forwards these custom props to the div.

## Popover (`popover`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/overlays/popover.mdx` — Git blob `c2350ac1d15789e0fd4bbfa05c8c21ee80c579e7`.
- Implementation/source files:
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
  - `src/components/ui/dialog.tsx` — Git blob `86fcaa10062f830b3679caafae80da814909f6e0`
**dependencies:** ["React Aria Components Popover/OverlayArrow/DialogTrigger (1.22.1; internals absent)","Intent UI DialogTrigger, DialogHeader/Title/Description/Body/Footer/Close and Button","Heroicons used in examples; local cx utility"]
**defaults:** {"trigger":"PopoverTrigger is a direct alias of React Aria DialogTrigger; uncontrolled by default","arrow":"false","offset":"8px without arrow; 12px with arrow unless caller supplies offset","placement":"React Aria default placement; docs demonstrate bottom/top/left/start/right/end","width":"min-width follows trigger; max-width xs; visual-viewport height constrained","dismissal":"React Aria trigger/popover semantics; controlled isOpen/onOpenChange supported"}
**appearance:** Compact floating overlay anchored to a trigger, with overlay-colored surface, subtle border ring and drop shadow. Width starts at trigger width and caps at xs unless overridden; inner content scrolls within the visual-viewport max height. Optional 12px SVG chevron arrow points toward the trigger. Placement-specific entry/exit translates by 1 unit away from/toward the trigger and fades.
**motion:** Tailwind React Aria entering/exiting state selectors fade and animate the surface; entrance translates one spacing unit from the opposite side of the trigger (left placement from right, right from left, top from bottom, bottom from top). No local duration/easing is specified; lifecycle/timing, collision adjustment and focus transitions are delegated to React Aria. No reduced-motion override is present in this wrapper.
**interaction:** DialogTrigger alias supplies trigger/open-state composition; supports controlled isOpen/onOpenChange and defaultOpen. React Aria Popover receives placement, triggerRef, offset and other primitive props. Arrow is opt-in and raises default offset from 8 to 12. Content can be a render function receiving primitive state. Docs recommend aria-labelledby empty plus aria-label when a separate accessible label is needed. Escape/outside dismissal is described in controlled-close docs; exact primitive internals are an external-source gap.
**limitations:** ["React Aria internals are not present in the pinned checkout, so focus management, collision policy, keyboard semantics and exact transition lifecycle are a dependency-source gap.","No reduced-motion-specific class appears in the popover wrapper; animation selectors remain active under reduced motion.","Docs say PopoverClose aliases DialogClose, but DialogClose uses React Aria slot=close; the documented basic Popover composition does not show a nested content-only Dialog. Controlled state setter is the unambiguous close path.","The example named Custom close is a controlled login form: Cancel closes and submit prevents navigation then closes; it does not use PopoverClose.","The placement demo\u0027s six buttons use separate uncontrolled triggers; its copy is static and no persistent form/action state is shown.","Controlled delete demo simulates work with 3s and 2s waits; it is illustrative local state, not a real deletion request, and leaves the action enabled during the success state.","Custom avatar trigger composes Pressable and Avatar with role=button; trigger labeling/semantics depend on React Aria composition and are not independently runtime-verified."]
**flozioFit:** {"judgment":"candidate","context":"Use for compact, trigger-local secondary details, notification summaries, contextual edit/login forms, or a short confirmation that benefits from keeping the surrounding page visible.","avoid":"Use a Dialog for long, blocking, or high-consequence workflows; keep popover forms compact and wire real submit/cancel outcomes. Prefer explicit labels for icon/avatar triggers and avoid relying on unverified reduced-motion behavior."}
**tags:** ["popover","anchored-floating-panel","optional-svg-arrow","six-placement-directions","trigger-width-minimum","viewport-constrained-scroll","fade-directional-slide","controlled-uncontrolled","contextual-form","notification-summary","reduced-motion-unspecified","react-aria-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/overlays/popover/popover-example.tsx`) — Git blob `e8135ba7f0c735894c287c0659171ff903a3a989`: Uncontrolled project-details panel with header, description, body and footer; explicit aria-label replaces inherited trigger labeling.
  - **Overlay arrow** (`src/components/examples/overlays/popover/popover-arrow-example.tsx`) — Git blob `75127db2ed4fd048976915032cba86457a464c8b`: Icon notification trigger with opt-in SVG arrow, explicit accessible label, 12px default offset, and widened panel.
  - **Controlled** (`src/components/examples/overlays/popover/popover-controlled-example.tsx`) — Git blob `1a24b6767d63a5d68b23cd0effbe415a8e855083`: Controlled destructive confirmation simulates 3s loading and 2s success, then closes; no server-side deletion.
  - **Custom close / login form** (`src/components/examples/overlays/popover/popover-custom-close.tsx`) — Git blob `af5f5a1aca6963ee8fa51d29df927eb22ee5acb8`: Controlled compact login form with autofocus email, required email/password, remember checkbox; Cancel and intercepted submit close the panel, while password field has FieldError.
  - **Placement** (`src/components/examples/overlays/popover/popover-placement-example.tsx`) — Git blob `9698ff06b4799e81e4ceb3ba6462b0d2b8e31e6e`: Six independent triggers demonstrate bottom/top/left/start/end/right placement; docs additionally list aligned variants such as bottom start and top right.
  - **Custom trigger** (`src/components/examples/overlays/popover/popover-trigger-example.tsx`) — Git blob `8245871edcad5b0840fafb01022f1c2a94247869`: Avatar inside React Aria Pressable is used as an account-details trigger; explicit aria-label on the popover, with login-link CTA.

## Preview (`preview`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/overlays/preview.mdx` — Git blob `7251b27c8f45e1c95b43d110bf305e994115a9ec`.
- Implementation/source files:
  - `src/components/ui/preview.tsx` — Git blob `8cc8c1ae5d67a64e24d7184e2c8c76b7617b06a9`
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
**dependencies:** ["React Aria Components PreviewTrigger and Popover (1.22.1; internals absent)","Intent UI Popover and local cx utility","Tailwind CSS React Aria state variants"]
**defaults:** {"delay":"600ms before open","closeDelay":"200ms before close","isDisabled":"false","placement":"bottom (inherited Popover primitive)","appearance":"p-4 max-w-xs added to Popover; caller className merged","activation":"hover, keyboard focus and touch long-press per docs"}
**appearance:** Nonmodal, interactive hover/focus preview rendered with the shared Popover surface: trigger-width minimum, max-w-xs, viewport-constrained height and scrollable content, plus 1-unit directional fade/slide. Preview adds 1rem padding and max-w-xs. Content can contain buttons and links.
**motion:** No motion implementation of its own; inherits Popover entering/exiting fade and placement-dependent 1-spacing-unit slide. PreviewTrigger defaults to 600ms open delay and 200ms close delay; delay=0 removes the open wait. Docs describe opening on hover/focus/long-press, keeping it open while pointer or keyboard focus enters the preview, and Escape closing/restoring focus. Timers and touch/keyboard implementation are external React Aria source, unavailable in checkout. No reduced-motion override in either wrapper.
**interaction:** PreviewTrigger is a direct React Aria alias. First child must be focusable; second is Preview. Supports delay, closeDelay, isDisabled and React Aria trigger props. Preview wraps shared Popover and forwards placement/arrow/accessibility props. Interactive content remains reachable on focus transfer according to docs. The custom trigger example uses React Aria Focusable around span[role=link].
**limitations:** ["React Aria PreviewTrigger/Popover internals are unavailable; exact hover-intent, timer cancellation, long-press threshold, touch dismissal, focus restoration and collision logic are not independently traced.","No reduced-motion handling is present in Preview or inherited Popover classes.","Default and no-delay demos use href=# and buttons with no handlers; issue copy and actions are illustrative, not navigation or workflow state.","Custom trigger uses a span role=link without href; React Aria Focusable provides the focus adapter, but native link semantics/navigation are absent.","Preview can contain interactive controls, so dense/long forms should use a Dialog or dedicated page rather than a hover panel."]
**flozioFit:** {"judgment":"candidate","context":"Use on issue IDs, collaborator names, linked resources, or compact workflow references to reveal concise details plus a small next action without leaving the current page.","avoid":"Keep content brief and optional; do not hide essential task information exclusively behind hover. Use native links/buttons as triggers where possible and ensure touch users can discover the preview. Wire example actions to real destinations."}
**tags:** ["interactive-hover-preview","nonmodal","hover-focus-long-press","600ms-open-delay","200ms-close-delay","focusable-content","escape-dismissal","issue-reference-card","popover-surface","directional-fade-slide","reduced-motion-unspecified","react-aria-source-gap","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/overlays/preview/preview-example.tsx`) — Git blob `ba982432752be74890802ca10feb553f463ccf7c`: Two inline issue references each reveal a title, summary and two action buttons; default 600ms delay and 200ms close delay.
  - **Without delay** (`src/components/examples/overlays/preview/preview-no-delay-example.tsx`) — Git blob `1862d2a83f00bffd03383bff8266421a9c7c3544`: Same two issue previews but both set delay=0 for immediate hover/focus opening; other behavior remains inherited.
  - **Custom trigger** (`src/components/examples/overlays/preview/preview-custom-trigger.tsx`) — Git blob `912ecea1ef8f56152fa8825de602ec414295d676`: Uses Focusable around two span[role=link] references instead of native Link triggers; preview content/actions otherwise match default.

## Sheet (`sheet`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/overlays/sheet.mdx` — Git blob `3c4588b906073d222911fde30e363b91400cfcc6`.
- Implementation/source files:
  - `src/components/ui/sheet.tsx` — Git blob `c44db0721abe59d7c08cb1bf63fd0406d8a0c390`
  - `src/components/ui/dialog.tsx` — Git blob `86fcaa10062f830b3679caafae80da814909f6e0`
**dependencies:** ["React Aria Components SheetOverlay/SheetBackdrop/SheetContent/Sheet/SheetTrigger (1.22.1; internals absent)","Intent UI Dialog header/body/footer/title/description/close and local cx","Tailwind CSS React Aria state variants","Required CSS keyframes sheet-backdrop and sheet-scale-back from docs; CLI adds CSS automatically"]
**defaults:** {"position":"bottom","isFloat":"false (edge-attached; overscrollPadding defaults true)","preventDismissal":"false","snapPoints":"undefined","backdrop":"z-50 black/15 with 300ms fade in/out; swipeAnimation sheet-backdrop","dragHandle":"shown only when dismissible bottom sheet","closeIcon":"none; explicit SheetClose action required","positions":"top/bottom max-width 800px; left/right/start/end 75vw capped at 20rem from sm; center width calc(100%-2rem), max-width 32rem"}
**appearance:** Modal surface with low-opacity dark backdrop, subtle border and shadow. Bottom/top sheets span width up to 800px with rounded inner edge; side sheets use 75vw capped at 20rem from sm; center is a responsive max-w-lg panel. Floating mode adds 8px edge margins, rounded corners and a ring. Dismissible bottom sheets show a centered drag handle. Content is flex-column and constrained to visual viewport; shared header/footer surround independently scrollable SheetBody.
**motion:** Sheet and trigger/backdrop motion are delegated to React Aria Sheet. Backdrop uses docs-required sheet-backdrop keyframes, 300ms opacity fade, also synchronized during swipe; sheet content uses swipeAnimation and snapPoints. Stacking uses sheet-scale-back: underlying sheets move 8px toward the opposite edge and scale to .95; @supports fallback sets equivalent static transform when view-timeline animation unsupported. Surface transitions transform; motion-reduce disables that transition, but backdrop fade and documented keyframe animation have no reduced-motion override. Snap points are pixel or percentage values; initial point is first; backdrop swipe range starts at final snap point when snaps exist.
**interaction:** SheetTrigger is a React Aria alias. Controlled isOpen/onOpenChange and render-function close state are supported. position accepts top/bottom/left/right/start/end/center; logical start/end mirror in RTL. preventDismissal disables outside/Escape/swipe dismissal while SheetClose remains available. snapPoints configure drag stops. Nested SheetTriggers stack panels and close returns to prior panel. isFloat disables overscroll padding; otherwise caller may set overscrollPadding. Overlay props are forwarded, with explicit position, snapPoints, preventDismissal and overlay class handling.
**limitations:** ["React Aria Sheet internals are not included; exact drag physics, snap transition lifecycle, focus management and dismissal handling are delegated.","Manual installs must add both CSS keyframes shown in the docs; the component references sheet-backdrop and sheet-scale-back animation names. CLI is documented to add them.","No built-in close icon. preventDismissal removes the bottom drag handle and requires an explicit SheetClose path.","Reduced motion only suppresses the Sheet transform transition; backdrop fade/keyframe behavior is not disabled.","Source writes data-slot=sheet-cintent on SheetContentPrimitive (likely a typo; recorded as source, not corrected).","Default settings Save uses close render prop and does not persist form values; controlled feedback Submit only closes; stacked sheet values are local demo state; profile links use href=# and menu actions are inert; float Save is inert; sticky Accept is inert.","The custom-close example\u0027s third notification checkbox duplicates SMS and lacks a value; Save Settings has no action.","Percentage snaps need explicit top/bottom sheet height according to docs; snap behavior is dependent on external React Aria implementation.","Sheet docs describe sticky behavior via SheetBody; actual fixed header/footer result depends on the shared flex composition and content sizing."]
**flozioFit:** {"judgment":"candidate","context":"Use for mobile-first task detail/edit flows, filters, settings, notifications, or progressive multi-step workspace configuration; side sheets suit compact desktop context panels, while snap-point bottom sheets suit itinerary/task summaries.","avoid":"Avoid nested stacks for routine actions and avoid presenting unsaved data as saved. Provide a clear close/submit path, install the animation CSS, keep body scroll bounded, and choose Dialog when the task must block all surrounding context."}
**tags:** ["modal-sheet","bottom-top-left-right-logical-center","mobile-drawer","desktop-context-panel","floating-edge-spacing","drag-snap-points","swipe-dismissal","stacked-sheets","8px-back-offset","scale-095","300ms-backdrop-fade","reduced-motion-partial","header-scroll-body-footer","requires-custom-keyframes","local-demo-actions","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default settings** (`src/components/examples/overlays/sheet/sheet-example.tsx`) — Git blob `6c8a7c854cb6c8ea3187b8a41e8c054742bec909`: Bottom settings sheet with username/email/notification fields; render-prop close closes Save without persisting values.
  - **Profile menu** (`src/components/examples/overlays/sheet/sheet-menu-example.tsx`) — Git blob `a8c901d67806f41f89efb662d1746d34a78c1c99`: Right profile drawer with avatar, grouped menu links and sign-out button; separate controlled status Dialog is shown alongside. Links/actions are illustrative; status Dialog Clear Status closes it.
  - **Stacking** (`src/components/examples/overlays/sheet/sheet-stacking-example.tsx`) — Git blob `280a1692cca41665f0499f5cc518cad1420da830`: Three nested bottom sheets for workspace, team access and member permissions; controlled names/access/checks persist in local component state, and close/back actions reveal the prior sheet.
  - **Controlled** (`src/components/examples/overlays/sheet/sheet-controlled-example.tsx`) — Git blob `8757ed704eff166e67feb28146c718dad69d0e3d`: Programmatic feedback sheet with controlled open state; Close and Submit both only dismiss, with no submit/persistence logic.
  - **Positioning** (`src/components/examples/overlays/sheet/sheet-position-example.tsx`) — Git blob `c1e150f9729e3f675e9bb2c74b9949c96ba1dbd4`: Seven buttons select physical/logical edge or center placement for one controlled sheet; current state starts left.
  - **Snap points** (`src/components/examples/overlays/sheet/sheet-snap-points-example.tsx`) — Git blob `b9e4a2ecc93941925d9b1d087f2189b44b1935d1`: Bottom itinerary sheet with 50% and 100% snap stops, 80dvh explicit height and scroll locked until expanded; docs state first stop opens initially.
  - **Prevent dismissal** (`src/components/examples/overlays/sheet/sheet-prevent-dismissal-example.tsx`) — Git blob `e5e4cb8e3d44a9a9710fd15548b227a764fcaa24`: Disables outside/Escape/swipe close; explicit Done SheetClose remains.
  - **Custom close** (`src/components/examples/overlays/sheet/sheet-custom-close-example.tsx`) — Git blob `d856a6ac78e293cfd2d3338e6e09f47c04925870`: Notification preference panel with checkbox group and explicit Cancel/Save Settings; contains duplicate SMS entry without value and Save has no handler.
  - **Float** (`src/components/examples/overlays/sheet/sheet-float-example.tsx`) — Git blob `c69a703cffb39f3e20bc6bd9bb387fed76a6693d`: Floating bottom sheet inset from viewport with rounded corners/ring; Cancel closes and Save is inert.
  - **Sticky content** (`src/components/examples/overlays/sheet/sheet-sticky-example.tsx`) — Git blob `cf92edaef8adda7344253668a2b6634b43fde992`: Long terms content in SheetBody with surrounding header/footer; Close works and Accept is inert.

## Tooltip (`tooltip`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/overlays/tooltip.mdx` — Git blob `fdcbf104b37175364079d178418f990273eb9552`.
- Implementation/source files:
  - `src/components/ui/tooltip.tsx` — Git blob `3c9672698508017458100468a54a28fa4c89b41e`
**dependencies:** ["React Aria Components Tooltip/TooltipTrigger/OverlayArrow (1.22.1; internals absent)","tailwind-variants and composeRenderProps","local cn/twJoin utility; Tailwind React Aria state variants","Heroicons/brand icon used in examples"]
**defaults:** {"placement":"top per docs","offset":"10px","arrow":"true; 12px SVG","inverse":"false; overlay surface","trigger":"React Aria TooltipTrigger; delay/closeDelay/open-state props are forwarded, exact primitive defaults not read from source"}
**appearance:** Small max-w-sm rounded tooltip with 1px muted border, 10px horizontal and 6px vertical padding, 14px/24px text, overlay surface and foreground text. Optional 12px SVG arrow points at trigger. Inverse variant uses foreground surface and background text. Strong child text receives medium weight. Placement-aware origin follows trigger anchor.
**motion:** Tailwind Variants applies fade and directional one-spacing-unit slide on React Aria entering/exiting state. Exit variant reverses fade direction and slides toward trigger. No local duration/easing or reduced-motion selector. Delay/closeDelay behavior belongs to external React Aria TooltipTrigger; the delay example sets delay=0.
**interaction:** TooltipTrigger is a direct React Aria alias; Tooltip renders primitive plus optional OverlayArrow. Trigger should be a focusable control. Supports React Aria placement and timing/open state props, offset, arrow, inverse, render-prop className and ReactNode children. Docs show six primary placements and their aligned variants. Tooltip should carry brief, non-interactive description; use Preview for rich actions.
**limitations:** ["React Aria internals are not included, so exact hover/focus timing defaults, keyboard behavior, dismissal, collision and announcement semantics cannot be independently verified from this checkout.","No reduced-motion handling is present in wrapper classes.","The exiting variant uses fade-in with direction-reverse rather than fade-out; actual resulting state depends on animation utility semantics and was not runtime checked.","Example tooltip copy says \u0027Follow me on X @irsyadadl\u0027 but trigger is a button labeled Duplicate; content is descriptive only and not an actual social action.","Use concise noninteractive content; tooltip should not be the only way to access required instructions or controls."]
**flozioFit:** {"judgment":"candidate","context":"Use for brief explanations of icon-only controls, unfamiliar actions, status abbreviations, or compact control constraints; inverse treatment can emphasize a warning label adjacent to an information icon.","avoid":"Do not put forms, links or essential instructions in a tooltip; do not use it as the only label on touch. Keep trigger natively focusable and test timing only if the use depends on a precise delay."}
**tags:** ["tooltip","short-description","hover-focus-trigger","top-default","six-placement-directions","optional-arrow","inverse-color-variant","10px-offset","fade-directional-slide","timing-react-aria-delegated","reduced-motion-unspecified","noninteractive-content","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default description** (`src/components/examples/overlays/tooltip/tooltip-example.tsx`) — Git blob `490fb4a3a63dbe9cb8b8480cb55cd00c9237cc28`: Outline Duplicate button with bold action label and compact explanatory paragraph.
  - **Placement** (`src/components/examples/overlays/tooltip/tooltip-placement-example.tsx`) — Git blob `cd0e7ab1f622438a21cb065321e7b96beeef4523`: Six independent buttons demonstrate bottom/top/left/start/right/end; docs list additional aligned placements.
  - **Inverse** (`src/components/examples/overlays/tooltip/tooltip-intent-example.tsx`) — Git blob `b65f4c0e1671af4566e38be8074a70dc6ce392c3`: Icon-only information button with accessible label and inverse foreground-background warning tooltip.
  - **Without arrow** (`src/components/examples/overlays/tooltip/tooltip-without-arrow-example.tsx`) — Git blob `d96f1ab49668d0782961b0d452f163f8f6af9db1`: Badge inside an accessible button with a two-line descriptive tooltip and arrow=false.
  - **No delay** (`src/components/examples/overlays/tooltip/tooltip-delay-example.tsx`) — Git blob `024f659d1577dba409ddb362687949c96f1efdf1`: Icon button with delay=0 for immediate display; content identifies the brand X account.

## Toast (`toast`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/statuses/toast.mdx` — Git blob `25eb2cc368ca0015e0a06e7052f8267dbe022d3e`.
- Implementation/source files:
  - `src/components/ui/toast.tsx` — Git blob `7cb1604d12b9605c5b68daad0ea26e769ded6e09`
  - `src/components/theme-provider.tsx` — Git blob `aa57ed354b552138469839d22f7e1c83fe27abf1`
**dependencies:** ["Sonner Toaster/toast APIs (registry declares sonner; internals absent)","Intent UI useTheme custom ThemeProvider context","cn/twJoin helper and Tailwind data selectors","Color tokens for overlay/success/danger/warning/info"]
**defaults:** {"mount":"Toast Toaster must be mounted in app layout","theme":"useTheme() from Intent UI ThemeProvider, defaults to system","richColors":"true","position":"Sonner default unless caller supplies position","duration":"Sonner default; docs show Infinity for persistent","layout":"stacking/interaction behavior delegated to Sonner"}
**appearance:** Sonner toast stack with theme from Intent UI's custom ThemeProvider, rich status colors, overlay normal surface, semantic success/error/warning/info surfaces, matching borders/text, blur on cards without a data-slot=note, transform optimization, and adjusted icon/action spacing. Sonner owns actual card layout, queue, stack, icons and transition visuals.
**motion:** All entrance, exit, stack rearrangement, swipe dismissal, durations and promise-state transitions are delegated to Sonner; wrapper adds will-change-transform and a selective backdrop blur, but no explicit animation or reduced-motion rule. Caller may set toast duration; docs demonstrate Infinity.
**interaction:** Mount Toast globally; invoke Sonner toast(), toast.success/error/warning/info, toast.promise; actions and cancel callbacks are provided in toast options. Supports Sonner ToasterProps through props spread, including caller overrides for theme/richColors/toastOptions/style. Docs/example positions are top-left, top-right, bottom-left, bottom-right, top-center and bottom-center. Theme changes follow custom useTheme context.
**limitations:** ["Sonner implementation is a dependency source gap; exact motion, announcement, swipe and queue behavior are delegated.","Toast wrapper calls Intent UI useTheme and throws without the custom ThemeProvider; docs\u0027 Next.js instruction to use next-themes alone does not satisfy this local hook contract unless adapted or provider is composed.","Docs say four toast positions, but example enumerates six, including top/bottom center.","Toast has no reduced-motion override in its wrapper; Sonner behavior remains external.","Status, action and cancel examples use alert() callbacks; promise examples use a 2-second local timeout and a 30% random rejection, not an actual API.","Default toast copy says registration succeeded but click-through target is not implemented.","Hiding icons globally also hides loading/promise indicators according to docs; action and infinite duration examples are snippets, not linked runnable demos.","Theme variables must exist in consumer design tokens; third-party assets/dependency license remain separate."]
**flozioFit:** {"judgment":"candidate","context":"Use for brief save/sync outcomes, validation errors, background job completion, undo/cancel windows, and nonblocking status updates in project workflows.","avoid":"Keep critical errors and required decisions inline or in a dialog; do not claim an operation succeeded before its actual result. Ensure a persistent user-dismissable message for important actions and wire actions to real handlers."}
**tags:** ["toast-notification","sonner","global-provider","success-error-warning-info","six-positions","description","action-cancel","promise-loading","rich-colors","theme-context-integration","infinite-duration-option","reduced-motion-delegated","random-demo-failure","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default** (`src/components/examples/statuses/toast/toast-example.tsx`) — Git blob `08bbfed1d86dda088348b6eeecdf041823836092`: Button raises one short registration-success toast; copy asserts success but no click-through interaction exists.
  - **Description** (`src/components/examples/statuses/toast/toast-description-example.tsx`) — Git blob `2154fa6a20847928045d7d8f8c57139eac43be43`: Cart update toast adds a description; wrapper selectors emphasize title when description exists.
  - **Action** (`src/components/examples/statuses/toast/toast-action-example.tsx`) — Git blob `e0cfbb082baba8c4d8e90e5aa9eb3173dc94b838`: Three variants expose View action, Cancel action, or both; handlers are blocking alert demos.
  - **Promise** (`src/components/examples/statuses/toast/toast-promise-example.tsx`) — Git blob `0d121b8fb3904b0e3fab66fb8518030833e20c0c`: Two promise toasts display loading then success/error after 2 seconds; 30% random failure, with alternate copy.
  - **Positions** (`src/components/examples/statuses/toast/toast-positions-example.tsx`) — Git blob `23dc95ec0999ba6d4fc597b3feecec8b3b577c14`: Six placement buttons (four corners plus top/bottom center); conflicts with docs statement that there are four.
  - **Status** (`src/components/examples/statuses/toast/toast-status-example.tsx`) — Git blob `3bf0e6890cf85e6635dedf2de7eb22fa8c92aa52`: Success/error/warning/info and a 2-second loading-to-success promise notification.
  - **App layout setup** (`src/content/docs/components/statuses/toast.mdx`) — Git blob `25eb2cc368ca0015e0a06e7052f8267dbe022d3e`: Mount Toast once in app layout and call toast() from controls; actual wrapper requires Intent UI ThemeProvider context.
  - **Expanded stack** (`src/content/docs/components/statuses/toast.mdx`) — Git blob `25eb2cc368ca0015e0a06e7052f8267dbe022d3e`: Toaster expand prop exposes expanded stack behavior delegated to Sonner.
  - **Hide icons** (`src/content/docs/components/statuses/toast.mdx`) — Git blob `25eb2cc368ca0015e0a06e7052f8267dbe022d3e`: Per-toast classNames hide icon and remove icon alignment gap; globally hiding icons also removes loading/promise indicators.
  - **Persistent with actions** (`src/content/docs/components/statuses/toast.mdx`) — Git blob `25eb2cc368ca0015e0a06e7052f8267dbe022d3e`: duration Infinity keeps notification open until dismiss/action; snippet uses alert-based Cancel/Delete callbacks.

## Progress Bar (`progress-bar`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/statuses/progress-bar.mdx` — Git blob `7f564015d6648fe8f7b70b1be2a7a01001be5d53`.
- Implementation/source files:
  - `src/components/ui/progress-bar.tsx` — Git blob `3ed30e63b4a8e593ca5961fe96e81cccb72d26bf`
**dependencies:** ["React Aria Components ProgressBar/ProgressBarRenderProps (1.22.1; internals absent)","local cn/cx utilities and primitive package","Field Label/Description composition in examples"]
**defaults:** {"layout":"full-width horizontal 6px track","track":"secondary background with primary fill, min-width 13rem","determinate":"width from React Aria percentage; 200ms linear width transition","indeterminate":"40%-width primary segment sweeps from start to end and back in 2000ms infinite ease-in-out","value":"React Aria value/valueText/percentage semantics; component does not set a default value"}
**appearance:** Compact horizontal rounded track (h-1.5), secondary background and primary determinate fill. Optional header aligns Label and ProgressBarValue; description/error message spacing is supplied through slot selectors. Value text comes from React Aria valueText. Indeterminate state uses a 40% primary segment against the track.
**motion:** Determinate fill transitions width over 200ms linear and disables that transition under reduced motion. Indeterminate fill animates inline-start 0% to 100% at 50% then back to 0% over 2000ms ease-in-out infinitely; no reduced-motion branch is applied to this loop. React Aria supplies value percentage and indeterminate semantics.
**interaction:** Wrap ProgressBarTrack and ProgressBarValue in ProgressBar context. Component passes standard ProgressBar props through and provides render values to function children. Track uses isIndeterminate/percentage from context; value displays context valueText. Label/Description are composed from shared Field primitives. React Aria handles semantics and accessible value text; exact internals not in checkout.
**limitations:** ["React Aria internals are unavailable, so role/ARIA defaults and value normalization are delegated rather than directly read.","Indeterminate animation loops indefinitely with no reduced-motion override.","ProgressBarValue and ProgressBarTrack use non-null context assertions and will fail if used outside ProgressBar.","ProgressBarTrack applies its className to the inner visual progress container, while other props/ref go to a nested flex wrapper; target may surprise consumers.","Source repeats the same header-to-track mt-2 selector twice; harmless duplication in class string.","Determinate demo increments 1 point every 200ms until 100, while its static description claims 50% completion; actual elapsed duration is about 19.8 seconds from 1 to 100.","Indeterminate demo passes value=30 together with isIndeterminate; displayed value text may remain numeric even though the bar communicates unknown completion."]
**flozioFit:** {"judgment":"candidate","context":"Use for real uploads, imports, long-running analysis, publishing, or data processing where progress is known; use indeterminate form when only activity is known.","avoid":"Never imply a percentage for unknown progress. Keep the label and state text accessible and use a truthful progress source; avoid continuous indeterminate motion under reduced motion without adding a consumer-side adjustment."}
**tags:** ["progress-bar","determinate","indeterminate","horizontal-track","200ms-linear-fill","2s-infinite-sweep","reduced-motion-partial","value-text","label-description-slots","theme-primary-secondary","context-required","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Determinate animated** (`src/components/examples/statuses/progress-bar/progress-bar-example.tsx`) — Git blob `d1e9731a5525ff44aec310a411b735631509203a`: Starts at value 1 and increments to 100 every 200ms; Label plus percentage text; static Description incorrectly says 50%.
  - **Indeterminate** (`src/components/examples/statuses/progress-bar/indeterminate-progress-bar-example.tsx`) — Git blob `27fff32b6b3232faef949a87d203bff3e6f3aeb7`: Sets isIndeterminate with value=30, shows label/value text and infinite sweep; no explanatory Description.

## Loader (`loader`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/statuses/loader.mdx` — Git blob `8ed77b011c347f16281b0ad7f82da3d421dc320d`.
- Implementation/source files:
  - `src/components/ui/loader.tsx` — Git blob `ec32eb50c60dd6ed85e132110f8f489a54a6fd82`
**dependencies:** ["React Aria Components ProgressBar indeterminate semantic wrapper (1.22.1; internals absent)","cn utility","No Heroicons actually imported by loader implementation"]
**defaults:** {"variant":"spin","isIndeterminate":"true","size":"16px (size-4)","accessibleLabel":"Pending...","formatOptions":"passed to ProgressBar; percentage prop declared but unused"}
**appearance:** Inline SVG status mark, 16px by default and currentColor-based. Ring is a thin circular outline with a short filled arc; spin is a ring of 12 radial strokes with varied opacity. Size uses caller className. Both are aria-hidden SVG visuals inside a React Aria indeterminate ProgressBar labeled Pending by default.
**motion:** Ring rotates through Tailwind animate-spin, whose duration/easing come from Tailwind defaults. Spin embeds SVG animateTransform rotating in 30-degree discrete steps through 12 keyTimes over 0.83333s, begins after 0.08333s, and repeats indefinitely. No prefers-reduced-motion handling is applied. React Aria ProgressBar gives status semantics around the SVG.
**interaction:** Accepts SVG props, className, variant ring|spin, isIndeterminate, percentage, and formatOptions. Unknown variants fall back to spin. The component always wraps in ProgressBar; aria-label defaults to Pending... and isIndeterminate defaults true. Pass accessible label and set isIndeterminate false only if using determinate semantics (though no value prop is forwarded).
**limitations:** ["Docs claim four variants and default ring-3, but source implements only ring and spin, defaults to spin, and the example shows only those two; bars in docs anatomy do not exist in LOADERS.","Docs list size variants but source exposes only className sizing; linked sizes are 16/24/32/40px.","percentage is declared but never destructured or used by ProgressBar; it falls through spinnerProps to the SVG as a percentage attribute. There is no determinate loader implementation.","Spin depends on inline SVG SMIL animateTransform; behavior on unsupported/disabled SVG animation is unknown from source.","Neither animation has a reduced-motion path.","aria-label applied to ProgressBar is \u0027Pending...\u0027 by default; consumers should set meaningful labels. SVG internals are aria-hidden for Ring and Spin does not explicitly set aria-hidden, though role=presentation is set by parent wrapper."]
**flozioFit:** {"judgment":"candidate","context":"Use as a compact inline wait indicator beside a button label or in a row while a real operation is pending; choose ring for a simple arc or spin for a segmented spinner.","avoid":"Do not use it as completion progress or leave it indefinite without a live status and cancellation/timeout path. Honor reduced motion at the consumer level and do not rely on unsupported documented variants."}
**tags:** ["loader-spinner","ring-arc","12-segment-spinner","16px-default","tailwind-spin","svg-smil-discrete-rotation","0833s-delay","8333ms-loop","aria-indeterminate-progress","no-reduced-motion","docs-variants-mismatch","percentage-unused","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default spin** (`src/components/examples/statuses/loader/loader-example.tsx`) — Git blob `b93a785b3d571e17337a47858daebe00520b2e71`: Bare default spinner; confirms variant defaults to spin, 16px, indeterminate and Pending label.
  - **Sizes** (`src/components/examples/statuses/loader/loader-size-example.tsx`) — Git blob `c4af20cce8cc619e75989e2e2deb37cfbee7af20`: Same default spinner at 16, 24, 32 and 40px via className; these are examples, not a size prop.
  - **Variants** (`src/components/examples/statuses/loader/loader-variant-example.tsx`) — Git blob `88601247bdb15019b5a803d36c4ed42205296df6`: Shows ring and spin side by side; source registry contains only these two variants, contrary to docs claim of four.

## Meter (`meter`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/statuses/meter.mdx` — Git blob `71c8382a40d0e417baa8735ecf6e7f6aafd65097`.
- Implementation/source files:
  - `src/components/ui/meter.tsx` — Git blob `28de5871565d16f6c9d7cc35ff9d1babc864876e`
**dependencies:** ["React Aria Components Meter/MeterRenderProps (1.22.1; internals absent)","local cn/cx primitive utilities and Tailwind state variants","Field Label/Description components in examples"]
**defaults:** {"range":"React Aria Meter default range (docs examples use 0-100)","format":"percentage by docs unless formatOptions set","color":"automatic: success below 50, warning from 50 to below 80, danger at 80 or above","track":"6px rounded secondary surface; fill 200ms linear width transition","header":"optional label/value row with description spacing"}
**appearance:** Full-width horizontal meter with a 6px rounded secondary track and rounded fill. Header aligns a label and formatted value; optional description/error spacing follows slot selectors. Fill color is automatic by threshold or caller-supplied CSS color; no legend accompanies the threshold.
**motion:** Fill width transitions over 200ms linear and honors reduced motion by disabling transition. Color updates immediately as value crosses the success (<50), warning (50-<80), and danger (>=80) thresholds. React Aria supplies percentage and valueText formatting.
**interaction:** Meter extends React Aria Meter; caller supplies label/value/minValue/maxValue/formatOptions as supported by primitive. MeterTrack and MeterValue consume context from Meter; optional color overrides threshold selection. MeterValue displays valueText, while fill width uses normalized percentage. Description and errors can be slotted via shared Field parts.
**limitations:** ["React Aria internals are unavailable; exact range normalization and accessible semantics remain dependency-delegated.","Automatic colors encode low values as success and high as danger regardless of metric meaning; for risk/satisfaction/quality scales this may be semantically backwards. Supply explicit color or use another scale.","Thresholds 50 and 80 are fixed and have no customization prop; there is no accompanying threshold legend.","MeterTrack and MeterValue use non-null context assertions and fail if rendered outside Meter.","Source duplicates the same header-to-track spacing selector.","Default example animates value from 1 to 100 every 50ms (about 4.95s), so it is a demo sweep rather than a live storage measurement; currency example shows $15 while fill normalizes the numeric value against the meter range."]
**flozioFit:** {"judgment":"conditional","context":"Use for resource quota/usage, storage consumption, completion scores or other measured values where range and threshold meaning are explicit.","avoid":"Do not reuse automatic green-yellow-red as a universal quality scale. For Flozio metrics, establish truthful min/max, units, and meaning; use explicit colors if low is harmful or high is positive."}
**tags:** ["meter","measured-range","horizontal-track","automatic-threshold-color","success-below-50","warning-50-to-79","danger-80-plus","200ms-width-transition","reduced-motion-aware","number-format-options","currency-format","color-override","context-required","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default storage usage** (`src/components/examples/statuses/meter/meter-example.tsx`) — Git blob `d81823b2adf8f1e2cf8785c341f5addf41f5253d`: Animates Storage space from 1 to 100 every 50ms, with formatted percentage, header, fill and description; illustrative sweep, not live data.
  - **Decimal format** (`src/components/examples/statuses/meter/meter-decimal-format-example.tsx`) — Git blob `fe483959b712acf1e96c512aab6ec4e4221a3e0e`: Static 75.25 with two decimal places and a Progress label; color threshold classifies it warning.
  - **Currency format** (`src/components/examples/statuses/meter/meter-currency-format-example.tsx`) — Git blob `0571abad81aa620594c2bc5d886bf486222c5b28`: Revenue value 15 with USD currency formatting and description; bar width remains numeric range percentage.

## Multiple Select (`multiple-select`)

- Kind/status: `registry:ui` / `source-reviewed-alpha`.
- Official documentation: `src/content/docs/components/pickers/multiple-select.mdx` — Git blob `d9a066d87af4ce270c9ea261f5b4282ef475fb4c`.
- Implementation/source files:
  - `src/components/ui/multiple-select.tsx` — Git blob `68f449545d67fbd5c9afc83d0d37cbbb8bbb37e9`
  - `src/components/ui/list-box.tsx` — Git blob `1f4616ec264c5befa0628b2f85f0293f79587376`
  - `src/components/ui/tag-group.tsx` — Git blob `fc995496ffb7bd2e34de9ff35b3aea70804278bf`
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
  - `src/components/ui/search-field.tsx` — Git blob `138daf74a09d93bc4a5f97aad18ce10aff982688`
**dependencies:** ["React Aria Select(selectionMode=multiple), Autocomplete/useFilter, ListBox, Popover, TagGroup and SearchField (1.22.1; primitive internals absent)","Local Button, Field styles, ListBoxItem, Popover, SearchField/SearchInput, Tag/TagGroup/TagList","Tailwind CSS React Aria variants"]
**defaults:** {"status":"alpha per docs","selection":"multiple","placeholder":"No selected items","searchFilter":"useFilter sensitivity=base","popover":"bottom anchored to triggerRef; no arrow; viewport constraints inherited","selectionDisplay":"selected items rendered as removable Tag chips"}
**appearance:** A bordered, padded trigger shows selected values as compact rounded tags, with a small square add button aligned at the end. Empty state shows muted italic placeholder. Opening creates a trigger-width bottom Popover containing an autofocus search field above a scrollable grouped ListBox. Items and check/selection affordances come from shared ListBoxItem.
**motion:** No motion logic of its own; opening, closing, selection transitions and focus behavior are delegated to React Aria Select/Popover/ListBox. Popover inherits directional fade/slide selectors; no reduced-motion-specific change is added here. Filtering uses React Aria useFilter with base sensitivity.
**interaction:** Generic items require id and name. MultipleSelectContent is a declarative null-rendering slot; parent extracts the first child whose type displayName is MultipleSelectContent, then uses its items and render function. Controlled value/onChange, defaultValue, required/invalid/disabled, name, searchValue/onSearchChange/searchPlaceholder and other Select props are forwarded. Selection appears as removable tags; onRemove filters keys from React Aria state.value. Search is internally filtered with base sensitivity. Other children before/after the slot pass through.
**limitations:** ["Docs mark the component alpha; treat API as subject to change.","The slot is found by direct element type displayName only and only the first matching child; wrapper/memo/fragment nesting or multiple slots are not interpreted as a slot.","The custom trigger uses a div ref as Select trigger anchor with a Button; keyboard/ARIA and popover focus behavior depend on React Aria internals unavailable in the checkout.","Search input is autofocus; large data sets are not virtualized by this wrapper. Parent may control searchValue but source still applies local useFilter.","Removal handler only changes state when state.value is an Array; exotic selection state shapes are ignored.","Records use name/id for chips and selection. Duplicate IDs or names can create ambiguous values/labels; consumers should supply stable unique keys.","Controlled example uses Key imported from react-aria-components/Breadcrumbs rather than a generic React Aria package entry; resolved type equivalence not checked at runtime.","Manual install docs list react-aria and Heroicons but wrapper directly imports react-aria-components and local component dependencies; registry provides its own dependency graph."]
**flozioFit:** {"judgment":"candidate","context":"Use for multi-label assignment, notification channels, team/resource filters, project tags, and compact settings where selected values need to remain visible as removable chips.","avoid":"Avoid for very large datasets without virtualization or for single-choice fields; provide a useful label, stable IDs, clear selected tags, and an empty state. Because alpha, pin version/source and review before adopting broadly."}
**tags:** ["multiple-select","alpha","searchable-popover","removable-tags","controlled-uncontrolled","case-insensitive-filter","autofocus-search","required-validation","disabled-invalid","not-virtualized","slot-extraction-displayName","react-aria-delegated","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default fruits** (`src/components/examples/pickers/multiple-select/multiple-select-example.tsx`) — Git blob `a2de2ddd71ba1119f914218f325bcc71fe71bb15`: Uncontrolled labeled fruit picker with 20 options and empty FieldError slot; no custom search placeholder.
  - **Controlled tags** (`src/components/examples/pickers/multiple-select/multiple-select-controlled-example.tsx`) — Git blob `5f8bb73d529148da3f4badcdda6b958bf31970b3`: Required controlled tag picker initialized to Food and Music with description and FieldError; callback list/logging described in docs isn't implemented beyond React state.
  - **Disabled** (`src/components/examples/pickers/multiple-select/multiple-select-disabled-example.tsx`) — Git blob `0d95c565b6fbe47b6af61b078909579ddc6da907`: Disabled fruit picker with one option and empty FieldError.
  - **Invalid / required** (`src/components/examples/pickers/multiple-select/multiple-select-invalid-example.tsx`) — Git blob `8646a7e31e6f59ac864160cd9881e23c1e27058d`: Required picker in React Aria Form with submit prevented; empty state exercises field validation display.

## Native Select (`native-select`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/pickers/native-select.mdx` — Git blob `11231fc8ba21e4a04caf7f7c78fb06f7be051d32`.
- Implementation/source files:
  - `src/components/ui/native-select.tsx` — Git blob `2adfbc8a4e905fe8c8e42bce55a6a3f3e3ecf94b`
**dependencies:** ["Native HTML div/select/option","Heroicons ChevronUpDownIcon","local cn utility and Field fieldStyles"]
**defaults:** {"control":"native browser select element","invalid":"isInvalid maps to aria-invalid=true","disabled":"native disabled; wrapper dims when descendant select is disabled","icon":"decorative ChevronUpDownIcon at physical right edge","responsive":"larger text/padding at base, smaller from sm"}
**appearance:** Field wrapper composes Label, select, Description or error text. Native select fills width with transparent themed surface, 1px border, rounded corners, responsive padding/type and focus ring. Browser arrow is hidden and replaced by an absolute pointer-events-none chevron at physical right. Options remain native OS/browser UI.
**motion:** No custom motion; focus/border/ring are CSS states, and popup/selection are browser-native.
**interaction:** NativeSelect wraps with shared fieldStyles and dims when descendant select is disabled. NativeSelectContent wraps real HTML select and forwards name/value/defaultValue/required/disabled/onChange/options; isInvalid maps to aria-invalid. Browser provides keyboard, touch, type-to-select and native option menu.
**limitations:** ["Native popup appearance varies by browser, OS and device; no custom search, multi-select or rich rows.","Chevron uses physical right rather than logical end, so RTL placement may be incorrect.","isInvalid sets aria-invalid and error styles, but consumer must render FieldError text.","Disabled opacity depends on descendant select[disabled].","Opened option list is browser-owned and may not match site styling."]
**flozioFit:** {"judgment":"candidate","context":"Use for straightforward role/status/priority/timezone choices where native keyboard, touch and form semantics matter more than a custom searchable picker.","avoid":"Do not use for multi-select, rich option rows or long searchable lists. Pair invalid state with visible FieldError and check RTL chevron placement."}
**tags:** ["native-select","browser-native-menu","single-choice","form-compatible","keyboard-touch-native","field-label-description-error","invalid-state","disabled-state","decorative-chevron","rtl-chevron-physical-right","no-custom-motion","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Basic timezone** (`src/components/examples/pickers/native-select/native-select-example.tsx`) — Git blob `9f60a82c746fafecb325873b204c69fe07f6cde9`: Bare named timezone select with five fixed options and no wrapper Label.
  - **Labeled timezone** (`src/components/examples/pickers/native-select/native-select-label-example.tsx`) — Git blob `b190029809da80d6f5ad58893bae9371786db7f6`: Visible Timezone label and same five options.
  - **Invalid role** (`src/components/examples/pickers/native-select/native-select-invalid-example.tsx`) — Git blob `72527f6fd6f55caf5f9864485b78b471f5e69a44`: Role select sets isInvalid and renders visible error slot; error text comes from consumer.
  - **Uncontrolled role** (`src/components/examples/pickers/native-select/native-select-uncontrolled-example.tsx`) — Git blob `1d23755b42e0414963665db83f69b9e693d0caa3`: defaultValue=member with four role options.
  - **Disabled role** (`src/components/examples/pickers/native-select/native-select-disabled-example.tsx`) — Git blob `65cc8290f3bda0b1211809feb10728a419a78647`: Disabled native role select; wrapper dims via descendant selector.
  - **Description** (`src/components/examples/pickers/native-select/native-select-description-example.tsx`) — Git blob `b09ae39ff2c346ae1ee0f77e40d5f23b1f8f64fe`: Role select includes helper text about default permission.
  - **Controlled role** (`src/components/examples/pickers/native-select/native-select-controlled-example.tsx`) — Git blob `48014b4547f21a6cec778c0bd20cb0567c1683af`: Controlled role select starts at member and updates React state from native change event.

## Note (`note`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/statuses/note.mdx` — Git blob `da8fd6d7a047d53e402ed4166773109f7aaa999c`.
- Implementation/source files:
  - `src/components/ui/note.tsx` — Git blob `48f508566b22d26a33c8dbcfe857e9d709479692`
**dependencies:** ["Heroicons solid information/exclamation/check icons","cn/twJoin utilities","Intent UI semantic info/warning/danger/success/muted tokens"]
**defaults:** {"intent":"default (muted/secondary surface); docs incorrectly state primary","indicator":"true; only renders for info/warning/danger/success icon variants","layout":"full-width two-column grid, rounded-lg border, p-4, backdrop blur"}
**appearance:** Context message card with a thin current-color border, rounded corners, 16px padding, subtle backdrop blur and semantic background/text color for info, warning, danger and success; default uses muted surface. Non-default intents add nested double-circle border medallion around solid info/exclamation/check icon. Text styling is pretty, inline links underline on hover, strong text medium weight.
**motion:** No animation or state changes; CSS hover underline only. No responsive behavior beyond base/sm typography and no reduced-motion concern.
**interaction:** Extends div props with intent default/info/warning/danger/success and indicator. Default has no icon; indicator=false suppresses status icon. Children may contain arbitrary React content, links and strong text. No role, live-region, dismiss control, or focus behavior is added.
**limitations:** ["Docs state default intent is primary, but API and implementation default to default/muted.","With default intent or indicator=false, icon is absent but child wrapper only moves to grid column 2 when a descendant svg exists; in the two-column grid it can occupy the auto first column rather than span full width.","The component has no role=note/alert/status or aria-live; consumers must choose semantic announcement behavior when content is dynamically inserted.","Indicator true has no effect for default intent.","The example\u0027s main/default card has no icon; the intent page shows all five colors but not indicator=false."]
**flozioFit:** {"judgment":"candidate","context":"Use for persistent inline context beside a form, setup step, workflow rule, warning or success explanation; semantic variants create a scannable treatment without a toast.","avoid":"Do not rely on color/icon alone for meaning or assume it announces dynamic content. Keep serious failures tied to the affected control and check text layout when using default or indicator=false."}
**tags:** ["inline-note-callout","info-warning-danger-success-default","double-ring-status-icon","persistent-context","backdrop-blur","no-live-region","no-motion","default-grid-column-risk","docs-default-mismatch","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Default note** (`src/components/examples/statuses/note/note-example.tsx`) — Git blob `c0c3fcf18e3e4b8e61a442d1f83e923fe82b51c8`: No-intent default muted note with migration-plan copy; icon absent.
  - **Intent palette** (`src/components/examples/statuses/note/note-intent-example.tsx`) — Git blob `41408a6af00ddb38104f73ce1c9a988eacf6fa36`: Five stacked variants: info, default, warning, danger, success; all use same startup migration copy and default indicator setting.
  - **Indicator suppression** (`src/content/docs/components/statuses/note.mdx`) — Git blob `da8fd6d7a047d53e402ed4166773109f7aaa999c`: API exposes indicator=false to remove status icon; no linked preview demonstrates its resulting no-icon grid layout.

## Progress Circle (`progress-circle`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/statuses/progress-circle.mdx` — Git blob `28a19783bb42227f055e7a94a21eeff4d2f3904a`.
- Implementation/source files:
  - `src/components/ui/progress-circle.tsx` — Git blob `51d450a7d6426729bc8a12a739586da96abce25c`
**dependencies:** ["React Aria Components ProgressBar/ProgressBarRenderProps (1.22.1; internals absent)","cn utility","Tailwind spin keyframes for indeterminate mode"]
**defaults:** {"size":"16px (size-4)","track":"3px currentColor stroke at 25% opacity","determinate":"single round-capped arc using normalized percentage; no explicit width transition","indeterminate":"fixed partial arc rotates continuously in 1s cubic-bezier(0.4,0,0.2,1) infinite","isIndeterminate":"React Aria default false unless caller sets it"}
**appearance:** 16px SVG circle with a low-opacity currentColor track and a round-capped currentColor progress arc. Determinate arc uses pathLength=100 and strokeDashoffset=100-percentage, rotated to start at top. Indeterminate arc uses a fixed 30% offset and rotates around its center. ClassName applies to SVG for size/color treatment; rest of props go to React Aria ProgressBar wrapper.
**motion:** Determinate arc updates directly from percentage with no explicit transition. Indeterminate arc rotates 360 degrees on a 1s cubic-bezier(0.4,0,0.2,1) infinite loop. No reduced-motion branch is present. React Aria provides value and indeterminate semantics.
**interaction:** Extends React Aria ProgressBar; accepts label/value/minValue/maxValue/isIndeterminate and standard ProgressBar props. className applies to SVG, while ref and other props attach to ProgressBar root. Set aria-label/label for accessible status. Color is controlled via currentColor/className, not a component color prop.
**limitations:** ["Docs claim a color prop, but component exposes standard ProgressBar props plus className only; examples change text color through className.","Docs say style can set circle size; style is passed to ProgressBar root, while SVG itself has size-4 class and className is the clear size override.","Indeterminate loop has no reduced-motion override.","Determinate value jumps directly; no interpolated progress animation.","Controlled example omits aria-label; color example omits accessible label; consumers should name the progress indicator.","Custom-size example sets isIndeterminate and value simultaneously; percentage is ignored while isIndeterminate is true.","React Aria internals are absent; exact accessible range/value normalization is delegated."]
**flozioFit:** {"judgment":"candidate","context":"Use as a compact status cue beside upload, publish, sync, or processing controls; determinate circle suits small spaces, indeterminate circle signals unknown duration.","avoid":"Do not use for long textual progress where a horizontal bar communicates more; add an accessible label, real progress source and reduced-motion alternative. Do not rely on documented color prop."}
**tags:** ["circular-progress","determinate-arc","indeterminate-rotating-arc","16px-default","custom-size-via-className","currentColor","1s-infinite-spin","no-reduced-motion","no-determinate-transition","docs-color-prop-mismatch","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Determinate animated** (`src/components/examples/statuses/progress-circle/progress-circle-example.tsx`) — Git blob `77bbbcf6d0f5914698259c3f351a4872e3a97ef3`: Starts at 1 and increments to 100 every 50ms (about 4.95s); accessible label supplied.
  - **Indeterminate** (`src/components/examples/statuses/progress-circle/progress-circle-indeterminate-example.tsx`) — Git blob `80dac420cf438b5295b02e108cef80f3ec1e7183`: Fixed partial ring rotates indefinitely with aria-label Loading.
  - **Custom size** (`src/components/examples/statuses/progress-circle/progress-circle-custom-size-example.tsx`) — Git blob `58b49e603c123a1f4f7113beff58b56258b1f7cc`: 40px indeterminate circle; also supplies value that has no effect in indeterminate mode.
  - **Controlled** (`src/components/examples/statuses/progress-circle/progress-circle-controlled-example.tsx`) — Git blob `227488ac0810f75b54c0d3be3dc8882ca5be8415`: 40px determinate circle tracks a controlled Slider; no accessible label supplied to the circle.
  - **Custom color** (`src/components/examples/statuses/progress-circle/progress-circle-color-example.tsx`) — Git blob `5cc3fdabd24d137efabdffe593789871a7acba60`: Three indeterminate indicators set via text-red-500, text-blue-500 and text-warning classes; not a color prop and no accessible labels.

## Select (`select`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/pickers/select.mdx` — Git blob `987095c8135185c06ca71253fec48ad36cc9711d`.
- Implementation/source files:
  - `src/components/ui/select.tsx` — Git blob `43170e81e36dd655a712a8fdba309591c8ab067f`
  - `src/components/ui/dropdown.tsx` — Git blob `d65fd48a8fbf9ddcd7274a3a0aca1f8e1c6af13d`
  - `src/components/ui/field.tsx` — Git blob `ee3553cca602d8f24fa12f3a2beb99205e80dda8`
  - `src/components/ui/popover.tsx` — Git blob `35529413b4c84474827053dca126d95cdfe9cea5`
**dependencies:** ["React Aria Select/Button/ListBox/Popover (1.22.1; internals absent)","Intent UI DropdownItem/Section/Label/Description/Separator and Field styles","Heroicons ChevronUpDown","Tailwind CSS React Aria state variants"]
**defaults:** {"selectionMode":"single; generic type also supports multiple","trigger":"field-style outline Button with SelectValue and logical chevron","placeholder":"React Aria placeholder passed through","popoverPlacement":"bottom","popoverWidth":"minimum trigger width, vertical stack, scrollable list","filtering":"not included in default SelectContent; searchable example composes Autocomplete separately"}
**appearance:** Outlined full-width trigger with value/placeholder, optional prefix, and logical-end chevron. The popover is at least trigger-width and contains a scrollable vertical ListBox with grouped rows, selection checkmark, optional icon/avatar and secondary description. Shared Dropdown styles provide responsive row padding, hover/focus/selected/disabled and forced-color treatment.
**motion:** Select adds no motion; Popover provides placement-dependent fade and one-spacing-unit slide. Selection/focus/popover lifecycle is delegated to React Aria. No reduced-motion branch is added by Select.
**interaction:** Generic Select supports single or multiple selection and controlled/uncontrolled props from React Aria. SelectTrigger is a React Aria Button; without children it renders SelectValue plus chevron, with custom children it replaces that default content; optional prefix is separate. SelectContent composes Popover + vertical stacked ListBox and accepts collection items/render function, className and popover props. DropdownItem wraps plain string children in DropdownLabel and infers textValue; sections, separators and option descriptions re-export shared Dropdown components. Searchable behavior is a separate Autocomplete/useFilter composition rather than built into SelectContent.
**limitations:** ["React Aria internals are unavailable, so typeahead, keyboard navigation, focus, selection announcements and collision handling are dependency-delegated.","SelectContent spreads popover props after building its default className and placement, so a caller-supplied popover.className can replace required min-width/overflow classes rather than merge; placement is overwritten twice but caller value wins.","Icon example sets defaultValue=desktop, which matches none of its Discord/GitHub/GitLab item IDs; no initial selection is represented.","Controlled example initializes value to empty string although type is Key|null; UI may begin placeholder-like; primitive internals not inspected.","Searchable example manually composes Popover/Dialog/Autocomplete/ListBox instead of SelectContent; its filter is case-insensitive base sensitivity, autofocuses search, and needs its own filtering composition.","Multiple selection is supported but default trigger displays React Aria SelectValue rather than removable tag chips; use MultipleSelect when chips are desired.","Avatar image examples require remote pravatar URLs and use fictional sample identities.","The Select docs API says selectedKey/onSelectionChange, while controlled example uses value/onChange; check pinned React Aria typings before choosing one API surface."]
**flozioFit:** {"judgment":"candidate","context":"Use for compact single-choice settings, ownership/status/role, project templates, or curated choices with sections, icons, avatars or short descriptions; multiple mode suits a plain multi-select list.","avoid":"Use NativeSelect for simple platform-native choices, MultipleSelect for removable chips, and a purpose-built searchable control for large data sets. Keep IDs stable, labels accessible, and correct the invalid desktop default in icon demo."}
**tags:** ["custom-select-popover","single-and-multiple-mode","grouped-sections","searchable-composition","avatar-option","icon-option","description-option","controlled-uncontrolled","required-validation","disabled","selection-checkmark","placement-popover-motion","popover-class-override-risk","example-invalid-default","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Cocktail default** (`src/components/examples/pickers/select/select-example.tsx`) — Git blob `573dae8542408c3b607ae44fbbd394dc7096b618`: Uncontrolled 10-option cocktail list with placeholder and aria-label.
  - **Grouped sections** (`src/components/examples/pickers/select/select-section-example.tsx`) — Git blob `34afefa61d4bd60593a36cf4c957570d4aa0d46b`: Country sections group cities; defaultValue=1, sections use local data and SelectSection title.
  - **Searchable** (`src/components/examples/pickers/select/select-searchable-example.tsx`) — Git blob `0e2716bcd17082756595c06185a30d2fb8832f36`: Nineteen-language case-insensitive Autocomplete search, autofocus input and scrollable options, manually composed outside SelectContent.
  - **Icons** (`src/components/examples/pickers/select/select-with-icon-example.tsx`) — Git blob `293142c29dc43b0943e9304a492d4ecee5628694`: Discord/GitHub icon rows, separator and plain GitLab row; defaultValue=desktop matches no item.
  - **Avatars** (`src/components/examples/pickers/select/select-with-avatar-example.tsx`) — Git blob `82176ee716bb118aa8174f0890983de880627a93`: Ten remote-avatar user options with explicit SelectLabel and textValue.
  - **Multiple selection** (`src/components/examples/pickers/select/select-multiple-example.tsx`) — Git blob `ef472a1c917ccde12b3806d0797107726daad7d3`: Controlled multi-value mood selection preselected as Excited/Adventurous; trigger uses standard SelectValue, no removable tag chips.
  - **Validation** (`src/components/examples/pickers/select/select-validation-example.tsx`) — Git blob `a8db8a025d7c68b312521c2406855e726053e8cb`: Required software picker inside Form with FieldError; submit is prevented and no backend action occurs.
  - **Option descriptions** (`src/components/examples/pickers/select/select-details-description-example.tsx`) — Git blob `cabb24ef0a2756910babe30c88d980b79c96ab46`: Five role rows carry title plus permission description and overall helper description.
  - **Controlled movie** (`src/components/examples/pickers/select/select-controlled-example.tsx`) — Git blob `58832bb84e8b88b24e1b318a34d175b55bcc2c83`: Controlled movie choice updates adjacent selected-value text; starts empty string.
  - **Uncontrolled movie** (`src/components/examples/pickers/select/select-uncontrolled-example.tsx`) — Git blob `cb23d48f5b2b988e2f1fb4ab8518d3550b9d5dc6`: Uncontrolled five-movie list starts with The Dark Knight selected.
  - **Disabled** (`src/components/examples/pickers/select/select-disabled-example.tsx`) — Git blob `6ec3c029cdf3e534dcbc6d8bc732b9b90c4f07d7`: Disabled required-style software picker, no value selection or interaction.

## Skeleton (`skeleton`)

- Kind/status: `registry:ui` / `source-reviewed`.
- Official documentation: `src/content/docs/components/statuses/skeleton.mdx` — Git blob `10d29067f673cfec6e672036fd82e026c6b6f315`.
- Implementation/source files:
  - `src/components/ui/skeleton.tsx` — Git blob `3e7438b87c53701096bc3db18f24a51d68c6a796`
**dependencies:** ["Local cn utility","Tailwind animate-pulse and relational selector support (:has)","Avatar and Text components in examples"]
**defaults:** {"isLoading":"false","loadingEffect":"pulse on selected leaf content, img and avatar nodes","loaded":"shrink-0 class only; children remain rendered","layout":"preserves supplied child layout and approximate text/image geometry"}
**appearance:** Not a standalone gray block; wraps real child content and, while loading, turns selected text transparent, paints rounded secondary surfaces, suppresses shadows/pointer events, and pulses image/avatar/leaf nodes. Existing child dimensions/layout determine placeholder geometry.
**motion:** While isLoading, targeted leaves and images use Tailwind animate-pulse indefinitely; no reduced-motion override. Turning loading off removes skeleton styles immediately; no crossfade or state timer.
**interaction:** Pass children and isLoading. Component renders a div with data-slot=skeleton and data-loading when active, forwarding other div props/ref. It preserves underlying content; selector rules target certain nested leaf elements, Avatar slots and img nodes. No loading state management or request integration is included.
**limitations:** ["The CSS masks visually but leaves real child text and links in the accessibility tree; no aria-busy, aria-hidden or status text is added.","Selector coverage depends on nested DOM depth, :has support and child shape; arbitrary components may not receive placeholders, and nested structure can produce inconsistent loading silhouettes.","No reduced-motion treatment for pulse.","Loading state preserves child text/image layout, which may expose content before data is actually ready if placeholder children contain real information.","Default isLoading=false only applies shrink-0; caller must provide a stable child layout.","Main example uses Avatar src=https://design.intentui.com/ (site root rather than a specific image path) and empty alt; dynamic example uses four identical remote photos with index alt labels."]
**flozioFit:** {"judgment":"candidate","context":"Use to preserve a real card/list/profile layout while matching geometry during loading, especially where content structure is predictable.","avoid":"Use neutral placeholder content rather than private real data, provide explicit accessible loading status and hide/defer unavailable content appropriately, and disable pulse for reduced-motion users. For simpler geometry, purpose-built skeleton blocks may be easier to control."}
**tags:** ["content-masking-skeleton","layout-preserving","animate-pulse","text-transparent","image-placeholder","avatar-slot","arbitrary-child-selectors","no-reduced-motion","accessibility-live-content","remote-demo-assets","source-reviewed","not-live-verified"]
**Published flavors and example differences:**
  - **Profile row** (`src/components/examples/statuses/skeleton/skeleton-example.tsx`) — Git blob `9f73d022908ccfcd6ab685d7963431e3edda3492`: Avatar plus name and description text, all wrapped in loading state; no dedicated shape markup.
  - **Dynamic content cards** (`src/components/examples/statuses/skeleton/skeleton-dynamic-content-example.tsx`) — Git blob `10223bb43b2d7e7e0f358267b3597e920b0ad990`: Four responsive linked image cards with title/description; loading styles mask/pulse images and leaf text but retain real link/content structure.

## sidebar-19 (`sidebar-19`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-19/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-19/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-19/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/card","http://localhost:3000/r/heading","http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-18 (`sidebar-18`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-18/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-18/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-18/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/heading","http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-17 (`sidebar-17`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-17/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-17/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-17/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-16 (`sidebar-16`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-16/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-16/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-16/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-15 (`sidebar-15`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-15/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-15/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-15/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/heading","http://localhost:3000/r/table","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-12 (`sidebar-12`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-12/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-12/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-12/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-09 (`sidebar-09`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-09/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-09/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-09/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-08 (`sidebar-08`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-08/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-08/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-08/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-07 (`sidebar-07`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-07/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-07/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-07/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-06 (`sidebar-06`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-06/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-06/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-06/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/heading","http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-05 (`sidebar-05`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-05/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-05/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-05/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/sidebar","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-04 (`sidebar-04`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-04/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-04/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-04/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/heading","http://localhost:3000/r/sidebar","http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-03 (`sidebar-03`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-03/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-03/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-03/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/heading","http://localhost:3000/r/sidebar","http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-02 (`sidebar-02`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-02/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-02/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-02/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/heading","http://localhost:3000/r/sidebar","http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## sidebar-01 (`sidebar-01`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/sidebar-01/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-01/app-sidebar-nav.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/sidebar-01/app-sidebar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/heading","http://localhost:3000/r/sidebar","http://localhost:3000/r/avatar","http://localhost:3000/r/breadcrumbs","http://localhost:3000/r/menu","http://localhost:3000/r/link"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["sidebar","registry-block","source-missing","not-live-verified"]

## navbar-05 (`navbar-05`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/navbar-05/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/navbar-05/app-navbar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/navbar-05/user-menu.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/container","http://localhost:3000/r/heading","http://localhost:3000/r/avatar","http://localhost:3000/r/button","http://localhost:3000/r/link","http://localhost:3000/r/menu","http://localhost:3000/r/navbar","http://localhost:3000/r/separator"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["navbar","registry-block","source-missing","not-live-verified"]

## navbar-04 (`navbar-04`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/navbar-04/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/navbar-04/app-navbar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/navbar-04/user-menu.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/container","http://localhost:3000/r/heading","http://localhost:3000/r/avatar","http://localhost:3000/r/button","http://localhost:3000/r/link","http://localhost:3000/r/menu","http://localhost:3000/r/navbar","http://localhost:3000/r/separator"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["navbar","registry-block","source-missing","not-live-verified"]

## navbar-03 (`navbar-03`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/navbar-03/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/navbar-03/app-navbar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/navbar-03/user-menu.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/heading","http://localhost:3000/r/avatar","http://localhost:3000/r/button","http://localhost:3000/r/link","http://localhost:3000/r/menu","http://localhost:3000/r/navbar","http://localhost:3000/r/separator"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["navbar","registry-block","source-missing","not-live-verified"]

## navbar-02 (`navbar-02`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/navbar-02/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/navbar-02/app-navbar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/navbar-02/user-menu.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/container","http://localhost:3000/r/heading","http://localhost:3000/r/avatar","http://localhost:3000/r/button","http://localhost:3000/r/link","http://localhost:3000/r/menu","http://localhost:3000/r/navbar","http://localhost:3000/r/separator"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["navbar","registry-block","source-missing","not-live-verified"]

## navbar-01 (`navbar-01`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/navbar-01/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/navbar-01/app-navbar.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
  - `registry/blocks/navbar-01/user-menu.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/container","http://localhost:3000/r/heading","http://localhost:3000/r/avatar","http://localhost:3000/r/button","http://localhost:3000/r/link","http://localhost:3000/r/menu","http://localhost:3000/r/navbar","http://localhost:3000/r/separator"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["navbar","registry-block","source-missing","not-live-verified"]

## chart-03 (`chart-03`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/chart-03/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/bar-chart","http://localhost:3000/r/card","http://localhost:3000/r/use-mobile"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["chart","registry-block","source-missing","not-live-verified"]

## chart-02 (`chart-02`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/chart-02/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/card","http://localhost:3000/r/line-chart","http://localhost:3000/r/use-mobile"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["chart","registry-block","source-missing","not-live-verified"]

## chart-01 (`chart-01`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/chart-01/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":[],"registry":["http://localhost:3000/r/area-chart","http://localhost:3000/r/card","http://localhost:3000/r/use-mobile"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["chart","registry-block","source-missing","not-live-verified"]

## auth-03 (`auth-03`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/auth-03/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":["react-aria-components"],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/button","http://localhost:3000/r/checkbox","http://localhost:3000/r/field","http://localhost:3000/r/input","http://localhost:3000/r/link","http://localhost:3000/r/text","http://localhost:3000/r/text-field"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["auth","registry-block","source-missing","not-live-verified"]

## auth-02 (`auth-02`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/auth-02/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":["react-aria-components"],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/button","http://localhost:3000/r/field","http://localhost:3000/r/input","http://localhost:3000/r/link","http://localhost:3000/r/text","http://localhost:3000/r/text-field"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["auth","registry-block","source-missing","not-live-verified"]

## auth-01 (`auth-01`)

- Kind/status: `registry:block` / `source-missing`.
- Implementation/source files:
  - `registry/blocks/auth-01/page.tsx` — unavailable: Referenced by pinned registry metadata but absent from the pinned Git tree; no hash available.
**dependencies:** {"npm":["react-aria-components"],"registry":["http://localhost:3000/r/avatar","http://localhost:3000/r/button","http://localhost:3000/r/checkbox","http://localhost:3000/r/field","http://localhost:3000/r/input","http://localhost:3000/r/link","http://localhost:3000/r/text","http://localhost:3000/r/text-field"]}
**appearance:** Unavailable; source payload absent.
**motion:** Unavailable; source payload absent.
**interaction:** Unavailable; source payload absent.
**limitations:** ["All implementation files listed by the registry item are absent from the pinned Git tree.","No behavior, visuals, variants, accessibility, responsiveness or Flozio fit can be inferred from dependency metadata alone."]
**flozioFit:** {"judgment":"not-assessed","context":"Not assessed without the block source.","avoid":"Do not adopt based only on the registry name; wait for recoverable source or a user-provided local payload."}
**tags:** ["auth","registry-block","source-missing","not-live-verified"]

## Default (`theme-default`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** ["tailwindcss-react-aria-components","tw-animate-css"]
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {"@import \"tw-animate-css\"":{},"@plugin \"tailwindcss-react-aria-components\"":{},"@layer base":{"*, ::after, ::before, ::backdrop, ::file-selector-button":{"border-color":"var(--border, currentColor)"},"*":{"scrollbar-width":"thin","scrollbar-color":"var(--border) transparent"},"html":{"-webkit-font-smoothing":"antialiased","-moz-osx-font-smoothing":"grayscale","-webkit-tap-highlight-color":"transparent"},"body":{"background-color":"var(--background)","color":"var(--foreground)"},"::-webkit-scrollbar":{"width":"4px"},"::-webkit-scrollbar-track":{"background":"transparent"},"::-webkit-scrollbar-thumb":{"background":"var(--border)","border-radius":"4px"}},"@utility touch-target":{"position":"relative","\u0026::before":{"content":"\"\"","position":"absolute","display":"block","top":"50%","left":"50%","transform":"translate(-50%, -50%)","width":"100%","height":"100%","min-height":"44px","min-width":"44px","z-index":"9999"}}}

## Blue (`theme-blue`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## Sky (`theme-sky`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## Indigo (`theme-indigo`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## Emerald (`theme-emerald`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## Teal (`theme-teal`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## Purple (`theme-purple`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## Pink (`theme-pink`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## Rose (`theme-rose`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## Green (`theme-green`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## Lime (`theme-lime`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## Cyan (`theme-cyan`)

- Kind/status: `registry:style` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** 
**appearance:** Semantic light/dark theme palette only; no component markup or motion. Shared theme mapping supplies Inter and Geist Mono font stacks, typography features, semantic foreground/background/surface/status/chart/navbar/sidebar roles and radius scale. This variant changes token values as recorded; exact role and contrast depends on each token pair and consumer composition.
**motion:** None; style tokens only. Base theme registry entry declares tailwindcss-react-aria-components and tw-animate-css dependencies and CSS plugin configuration.
**interaction:** Apply as design tokens to the consuming app; components reference the shared semantic roles. This item does not itself change React state or render components.
**limitations:** ["No separate CSS payload file; values are embedded in registry.json metadata.","Color contrast has not been recalculated or runtime/visual tested; do not assume every foreground/background pairing meets a target.","Theme names identify palette family, not verified brand suitability.","Variant\u0027s token differences from theme-default are stored explicitly; shared semantic token mapping remains common."]
**flozioFit:** {"judgment":"conditional","context":"Use as a starting palette for app surfaces, semantic status colors and chart series; adapt tokens to Flozio\u0027s established brand and verify contrast in the actual theme.","avoid":"Do not replace Flozio\u0027s source-of-truth brand palette without design review; don\u0027t assume color names alone map to product meaning."}
**tags:** ["theme-style","semantic-design-tokens","light-dark","oklch","status-colors","chart-colors","sidebar-navbar","radius-scale","metadata-only","not-live-verified"]
**cssPluginMetadata:** {}

## useClipboard (`use-clipboard`)

- Kind/status: `registry:hook` / `source-reviewed`.
- Implementation/source files:
  - `src/hooks/use-clipboard.ts` — Git blob `cf13010ce60f6f4be49ebe8b58097d94c3ac2322`
**dependencies:** ["React useEffect/useRef/useState","Browser Clipboard API"]
**defaults:** {"copied":"false","successReset":"2000ms","failure":"returns false and resets copied=false"}
**appearance:** No rendered output; exposes {copy,copied}.
**motion:** None. copied=true persists for two seconds after a successful write, then resets false.
**interaction:** copy(value) awaits navigator.clipboard.writeText; returns true on success or false on caught failure. Repeated successful calls clear prior timer. Unmount clears pending timer.
**limitations:** ["Requires navigator.clipboard availability and secure-context/user permission; no fallback path.","A rejected write is swallowed and only represented by false; caller must provide visible error handling.","Hook file lacks use client directive; consumer must call it within a client component boundary.","A copy resolving after unmount may still attempt state update; no mounted guard."]
**flozioFit:** {"judgment":"conditional","context":"Use for explicit copy-to-clipboard controls with visible success/failure feedback; do not silently imply copying succeeded.","avoid":"Check the input, lifecycle, time-zone and accessibility constraints recorded for this helper."}
**tags:** ["registry:hook","source-reviewed","not-live-verified"]

## useMediaQuery (`use-media-query`)

- Kind/status: `registry:hook` / `source-reviewed`.
- Implementation/source files:
  - `src/hooks/use-media-query.ts` — Git blob `93fa4df9c148e18573ab439ab63b06b85653ce87`
**dependencies:** ["React useEffect/useState","Window matchMedia/MediaQueryList"]
**defaults:** {"value":"undefined until effect runs after mount","query":"required caller string"}
**appearance:** No rendered output; returns boolean | undefined.
**motion:** None; updates on initial query match and MediaQueryList change events.
**interaction:** Constructs matchMedia(query) in effect, sets current matches, subscribes to change, removes listener on query change/unmount. Query string is effect dependency.
**limitations:** ["Server and first client render return undefined, so conditional UI must handle a third state to avoid hydration mismatch/flicker.","No support for older MediaQueryList addListener APIs.","matchMedia is read only in effect, which is SSR-safe; query changes clean up the old listener."]
**flozioFit:** {"judgment":"conditional","context":"Use for noncritical responsive affordances where undefined is handled explicitly; prefer CSS media queries for layout.","avoid":"Check the input, lifecycle, time-zone and accessibility constraints recorded for this helper."}
**tags:** ["registry:hook","source-reviewed","not-live-verified"]

## useIsMobile (`use-mobile`)

- Kind/status: `registry:hook` / `source-reviewed`.
- Implementation/source files:
  - `src/hooks/use-mobile.ts` — Git blob `06bbe52af0e272b222f3cd457e65e74f111d3ee0`
**dependencies:** ["React useEffect/useState","Window matchMedia/innerWidth"]
**defaults:** {"breakpoint":"768px; mobile iff innerWidth \u003c 768","initialState":"undefined state coerced to false on return","listener":"MediaQueryList change event then reads innerWidth"}
**appearance:** No rendered output; returns boolean.
**motion:** None. On mount sets value from innerWidth; changes at max-width 767px update state.
**interaction:** Registers matchMedia((max-width: 767px)) listener and cleans it up. Returns !!isMobile, so initial undefined is exposed as false.
**limitations:** ["No use client directive despite useState/useEffect; consumers need client boundary.","Initial SSR/hydration state is always false, then switches to true on narrow viewport after mount; can flash desktop-only UI.","Listener checks innerWidth rather than event.matches; normally aligned but media query truth is the direct signal.","Breakpoint is fixed and not parameterized."]
**flozioFit:** {"judgment":"conditional","context":"Use only when behavior must branch at 768px; use CSS for layout and avoid SSR-sensitive markup swaps.","avoid":"Check the input, lifecycle, time-zone and accessibility constraints recorded for this helper."}
**tags:** ["registry:hook","source-reviewed","not-live-verified"]

## Date formatting helpers (`date`)

- Kind/status: `registry:lib` / `source-reviewed`.
- Implementation/source files:
  - `src/lib/date.ts` — Git blob `7383c235b901d51a0d7a5d36b10dfa869fc2343e`
**dependencies:** "Built-in JavaScript Date/Intl APIs"
**defaults:** {"locale":"en-GB","timezone":"runtime local timezone","year":"omitted when date year matches current year"}
**appearance:** No UI. formatDate emits two-digit day, abbreviated month, optional year; formatDatetime adds 24-hour hour/minute and strips first comma; formatHumans returns just now, Xm, Xh or Xd ago.
**motion:** None.
**interaction:** formatDate(input?: string | Date) and formatDatetime(input?: string) default to now when omitted; formatHumans(date) compares with Date.now. Date/time formatting uses local runtime timezone and en-GB locale.
**limitations:** ["No locale or timezone override; outputs depend on user\u0027s runtime locale data and local timezone.","Future times yield just now because negative seconds satisfy s\u003c60; no future phrasing.","Invalid Date passed to formatHumans can produce NaN days ago; no invalid-input handling.","Relative format only has seconds/minutes/hours/days; no months/years and no timer for refreshing output.","String date parsing follows JavaScript Date parsing rules; timezone-less strings can be interpreted differently from explicit-Z strings."]
**flozioFit:** {"judgment":"conditional","context":"Use for compact English-localized timestamps only when runtime-local timezone is intended; use explicit Intl.DateTimeFormat options for product/account timezone requirements.","avoid":"Check the input, lifecycle, time-zone and accessibility constraints recorded for this helper."}
**tags:** ["registry:lib","source-reviewed","not-live-verified"]

## cx primitive (`primitive`)

- Kind/status: `registry:lib` / `source-reviewed`.
- Implementation/source files:
  - `src/lib/primitive.ts` — Git blob `60b54ebfb99c3bbf709dcd571fc706be6407d987`
**dependencies:** ["React Aria composeRenderProps","cn utility (clsx/tailwind-merge-style composition dependency; exact package source not included)"]
**defaults:** {"finalArgument":"string, render function or undefined is popped as the render-prop className","return":"string or function matching input render props"}
**appearance:** No UI; merges static utility classes with a caller-provided string or className render function.
**motion:** None.
**interaction:** cx<T>(...classes, finalClassName) pops final argument, then composeRenderProps invokes cn(classes, className) for static or render values. React Aria render props are preserved as dynamic className output.
**limitations:** ["The last argument is always treated as the render className; callers must pass an explicit final string/function/undefined when preceding arguments are all utility classes.","Passing an object as the last class argument would be treated as render className despite broad ClassNameValue typing in the rest tuple; rely on documented call convention.","React Aria and cn internals are dependency-source gaps.","No guard for misuse or no-argument calls."]
**flozioFit:** {"judgment":"conditional","context":"Use as an internal utility when composing React Aria render-prop classNames; not a standalone visual component.","avoid":"Check the input, lifecycle, time-zone and accessibility constraints recorded for this helper."}
**tags:** ["registry:lib","source-reviewed","not-live-verified"]

## All UI components aggregate installer (`all`)

- Kind/status: `registry:item` / `metadata-reviewed`.
- Implementation/source files:
  - `registry.json` — Git blob `551867ae9a56434e7e1cd673bb0f03cb50892fd6`
**dependencies:** {"registryItems":87,"registryNames":"All 87 registry:ui item names exactly once; no missing or extra names."}
**appearance:** No UI. Registry item title All UI components; description says it installs all UI components from this registry.
**motion:** None.
**interaction:** Aggregate metadata enumerates 87 registry:ui dependencies; it does not contain component implementation itself.
**limitations:** ["Registry dependency URLs in pinned metadata use http://localhost:3000/r/ui/...; installation relies on the serving registry to resolve/rewrite these development URLs.","Aggregate covers only registry:ui items, not docs-only pages, blocks, styles, hooks, libraries or the other registry:item records."]
**flozioFit:** {"judgment":"conditional","context":"Useful for scaffolding a local catalog/review environment that intentionally needs all 87 UI items.","avoid":"Do not add all dependencies to a production page by default; import only the components required by the design and check dependency/license terms."}
**tags:** ["aggregate-registry-installer","87-ui-items","metadata-only","source-reviewed","not-live-verified"]

## Explicit source/access gaps

All 26 registry:block records are individually listed with declared source paths and dependencies. Their 66 declared payload files are absent from the pinned Git tree. No visual form, behavior, variants, accessibility or Flozio fit is inferred. The official registry endpoint could not be retrieved with available web access.

Pinned hash reconciliation: 884 cataloged references across 650 unique paths; 0 missing/hash-mismatched tree entries compared against `999440debcd646054c293f926c61d313286b1419`. One source-only helper is included in the reference total.


