# Subframe `@subframe/core` source reviews

## Pinned scope

Reviewed `SubframeApp/subframe` at commit `c391ed54c264dce63541433ce17c0df2bdc85f40`, package `@subframe/core` v1.155.0. The package declares ISC (not MIT). Its public entry point exports 20 component modules and seven groups of direct Radix re-exports. The design-editor app and customer-generated component exports are separate, and no public free catalog of generated templates is included. Fifty relevant source/style/package files are SHA-256 recorded in `catalog.json`; each component record also has its own source file hashes. Live verification is 0.

## Repeated behavior and dependency context

The package is a thin React layer over Radix, Recharts, React Day Picker, and utility packages. Most modules forward library props and refs, add local CSS classes, and otherwise inherit interaction and accessibility behavior from the named dependency. It is not a ready-made visual design system in every case: several controls deliberately leave shape, size, color and content styling to the consumer. `package.json` lists Recharts, Day Picker, `react-virtualized-auto-sizer`, Tailwind merge, and many Radix packages as dependencies/peers. Exact upstream interaction details remain delegated to declared dependency version ranges.

## Twenty core component modules

- **AreaChart:** monotone multi-series areas with blue default palette, vertical per-series gradient fill, active dots, optional stacking, and configurable grid/axes/tooltip/legend/children slots. Inputs: categories, data, index; colors default to six blues; optional dark, stacked, layout, sync ID, margin, stack offset. Recharts animation is explicitly disabled. AutoSizer wrapper enforces 300×200 minimum. Fit: truthful trend/composition data, not decorative metrics.
- **BarChart:** multi-series bars with optional shared stack, same default blue palette and default grid/axes/tooltip/legend; gray low-opacity tooltip cursor. Props add gap/size/max-size and reverse-stack controls. Animation disabled; same 300×200 minimum. Fit: actual category comparisons.
- **LineChart:** monotone colored lines, no inactive dots, 5px active hover dots, rounded 2px strokes, configurable chart slots and layout/sync/margin. Animation disabled; same responsive wrapper and minimum. Fit: real changes over time.
- **PieChart:** full sweep from 90° to −270°, 75% inner radius (donut), data-driven cells with palette cycling, tooltip/legend. Requires numeric category and label/index keys; animation disabled; 300×200 min. Fit: truthful share-of-whole values. Center content is not supplied.
- **Shared chart utilities:** context maps category names to cyclic palette colors and dark theme. AutoSizer sets min-height 200/min-width 300; bounded parent dimensions are required. Default X axis removes baseline/tick lines, pads 20px and preserves equidistant start; Y axis removes lines and is width 40; Cartesian grid defaults horizontal only; default tooltip and legend render colored dots/series labels, tooltip animation off, legend right/top. Consumer may override axes and slots.
- **Calendar:** `react-day-picker` wrapper; defaults `showOutsideDays=true`, substitutes Feather chevron icons, forwards DayPicker props/classNames. No added motion or behavior. Fit: actual date selection; visuals depend on supplied class names/CSS.
- **Collapsible:** Radix Root/Trigger/Content with Slot-based Chevron. Open state rotates Chevron 180° over 200ms; content animates measured height over 200ms. Radix provides state/keyboard semantics. No reduced-motion branch. Fit: progressive disclosure of real supplementary details.
- **CopyToClipboard:** clones exactly one child and merges refs; click copies optional `clipboardText` (optional format) then calls `onCopy`, then invokes the original child click. Without text it still invokes the child's click. Without child it returns null. It does not render its own button or success UI; caller owns label and feedback. Fit: copying real identifiers/snippets.
- **Dialog:** controlled/uncontrolled Radix dialog root; portal; fixed viewport overlay; hidden title defaults empty; asChild content; `initialFocusRef` can override Radix autofocus; `aria-describedby` defaults undefined to suppress missing-description warning. Radix supplies modal focus/dismiss behavior. Caller builds trigger/content/close visuals. Fit: focused task/detail dialog.
- **Drawer:** same Radix Dialog portal/root and fixed full-viewport overlay, hidden title, asChild content; no drawer placement/direction/animation styles or initial-focus helper. Caller supplies panel geometry and accessible contents. Fit: contextual mobile/secondary task panel after layout is added.
- **FullScreenDialog:** Radix portal and overlay; content fills 100% width/height with vertical scrolling; `Root` props are forwarded to the overlay/content composition. No hidden title helper. Caller provides accessible name and close mechanism. Fit: a genuine immersive workflow.
- **IconWrapper:** ref-forwarding inline-flex span, vertically aligns child and prevents shrink. Caller supplies SVG and sizing/color.
- **Icon:** resolves generated icon exports by `name`; `null` renders nothing, `empty` renders a 1em blank SVG spacer, valid names render wrapped generated SVG. Invalid names warn and render an empty wrapper. Caller must provide an accessible label where icon is meaningful; decorative icons should be hidden from assistive technology. All generated icon assets are enumerated in the package exports, not distinct interaction components.
- **Loader:** one-em circular spinner; 0.2em border with transparent top, caller sets color and size (via font size). Rotates linearly every second forever; no status semantics or reduced-motion branch. Pair with accessible loading text.
- **Progress:** Radix semantic progress root and indicator; context fallback is 0; indicator translates across the full width using a 660ms cubic ease. Caller supplies track geometry/color and accessible label. Fit: truthful measured task progress.
- **Select:** Radix select composition and portal; popper placement and side offset 4 by default; value wrapper ignores children and forwards placeholder; menu min width is max(trigger width,128px) and max height follows Radix available viewport; item removes highlighted outline. Keyboard/typeahead semantics come from Radix; caller composes trigger/items and must preserve visible focus.
- **Skeleton:** caller-sized generic block with opacity pulse 1→0.5→1 every 2 seconds, infinitely. No semantic busy state or reduced-motion rule. Use only as a placeholder for actual loading content.
- **Slider:** Radix slider root/track/range/thumb composition; root uncontrolled default `[27]`, supports Radix controlled state/keyboard semantics; CSS positions track/range and sets `touch-action:none`. Little visual styling is included, so caller defines geometry/colors and one thumb per value.
- **Switch:** Radix switch Root and Thumb; thumb transitions from left 0 to 100% on checked state over 120ms. Radix button semantics and keyboard behavior; caller styles root track and thumb sizes/colors.
- **ToggleGroup:** Radix Root defaults to `type="single"`; Item is directly re-exported. No built-in visual CSS. Radix manages roving focus and selection. Root's public type models single-selection props; caller composes and styles items.

## Seven Radix re-export groups

These are direct upstream exports with no Subframe-specific visual wrapper, defaults or interaction changes. The exact public aliases/parts are listed in the source catalog and implementation hashes.

- **Checkbox:** Checkbox/Root/Indicator plus long aliases; inherits Radix checked, unchecked and indeterminate states, keyboard/pointer handling and indicator behavior.
- **RadioGroup:** Root/Item/Indicator and long aliases; inherits single-choice selection and roving keyboard focus.
- **Tooltip:** Root/Trigger/Portal/Content/Arrow/Provider plus long aliases; inherits hover/focus activation, delay and positioning from Radix.
- **HoverCard:** Root/Trigger/Portal/Content/Arrow plus long aliases; inherits hover-intent and focus behavior from Radix.
- **Popover:** Root/Trigger/Anchor/Portal/Content/Arrow/Close plus long aliases; inherits anchored positioning, focus and dismiss behavior.
- **DropdownMenu:** Root/Trigger/Portal/Content/Group/Label/Item/checkbox/radio/submenu/separator/arrow parts; inherits menu keyboard navigation and state from Radix.
- **ContextMenu:** Root/Trigger/Portal/Content/Group/Item/checkbox/radio/submenu/separator/arrow parts; inherits pointer context-menu behavior and keyboard navigation from Radix.

## Exclusions and limits

The design editor/export flow is the product, not a free public component catalog. Account-generated customer components are excluded. The `radix/` directory is not treated as one opaque component; all seven wrapper modules are source-reviewed separately. No live or rendered behavior was tested. Source-goal status is complete for the pinned public package surface; this does not claim all upstream Radix/Recharts internals were vendored and audited, and it does not grant use of customer-generated content.
