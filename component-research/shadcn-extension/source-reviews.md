# shadcn-extension source reviews

## Pinned scope and registry

Reviewed repository commit [`d678d7f5493aa480615b4e0200c0255ba92ad8c9`](https://github.com/BelkacemYerfa/shadcn-extension/tree/d678d7f5493aa480615b4e0200c0255ba92ad8c9), package at `apps/extension`. The official docs navigation and generated registry list ten user-facing extension components: Timeline, Tree View, File Upload, Multi Select, OTP Input, Carousel, Breadcrumb, Smart Datetime Input, Datetime Picker, and Tags Input. The registry includes an eleventh payload, `tree-view-api`, which is a supporting implementation imported by Tree View, not a separate docs component. The registry offers `default` and `new-york` style flavors. All sources and relevant examples/dependency wrappers are SHA-256 recorded in the manifest. License: MIT (`apps/extension/LICENSE.md`).

The base `src/registry/{default,new-york}/ui` components are shadcn primitives imported by the extension payloads; their roles are dependencies rather than additional extension catalog items. Registry entries list exact npm and local UI dependencies. Runtime behavior below is source-derived and was not live-tested.

## User-facing components

### Timeline

Composition of `Timeline`, `TimelineItem`, `TimelineDot`, `TimelineLine`, `TimelineHeading`, and `TimelineContent`. CSS grid supports `positions=left|right|center` (left default); items default to muted state; dots support default/current/done/error/custom glyph; headings default right/primary and can be secondary; content defaults right; line has `done=false`. Dot renders circle/check/x/custom child and status role; heading sets heading level 2 or 3. Static layout with no animation. It does not calculate progress or transition status. Strong fit for truthful setup/project stages, milestones, or history.

### Tree View

Hierarchical file/folder browser with folder accordion, select state, optional vertical indicator, expand/collapse-all button, and a virtualized top-level list. Top-level rows estimate 40px with overscan 5; nested children are rendered recursively. `elements` contain id/name/selectable/children; props seed initial selected/expanded IDs and `expandAll`. State is internal/uncontrolled after initialization. The tree API supplies Radix Accordion state and folder/file rows; labels identify folders and files. Fit for a real file/asset/navigation hierarchy. Note the public prop is spelled `initialExpendedItems` in source.

### File Upload

Controlled `FileUploader` composes `react-dropzone`, a preview/content region and individual removable items. Default accepts common image extensions, max size 4 MiB, unlimited max file count (`0`), multiple selection, and vertical orientation. `value` and `onValueChange` are required; `dropzoneOptions` configures accept/size/count. Horizontal/vertical layout, direction-aware keyboard selection/removal, per-file remove buttons, size/rejection state, and Sonner feedback are handled in source. If `maxFiles===1`, it forces reselect behavior. App code still owns actual transfer/storage. In `new-york`, horizontal layout uses invalid Tailwind token `flex-raw` instead of `flex-row`, so that flavor's horizontal direction class does not apply. Good fit for real user image/document attachment only with upload lifecycle connected.

### Multi Select

Controlled list of `{value,label}` choices (`values`, `onValuesChange`) backed by `cmdk` and local Command/Badge components. It keeps query/open/active-index state; matching values toggle in/out, query opens the menu, keyboard supports active navigation/selection and removal, and chosen values render removable badges with X controls. `loop` defaults false. No built-in async search or persistence. Source TODO says popup visibility is not exposed. Default/new-york preserve behavior; new-york tightens input text to small and changes item spacing. Fit for actual filters, audiences or recipients with real option data.

### OTP Input

Thin `react-otp-input` wrapper. Caller sets length/value/change/validation props; each digit renders the local shadcn Input; container centers and wraps. New York cells are 36px wide versus 40px in default. No added animation; library handles focus advance/paste behavior. Fit only for a real verification flow, never as decorative fake authentication.

### Carousel

Embla main carousel plus synchronized thumbnail rail, with context exposing active index, previous/next availability, thumb selection, orientation and direction. Defaults horizontal; Embla options and plugins pass through; thumb rail uses `containScroll=keepSnaps` and `dragFree=true`. Buttons disable at ends based on Embla selection/reInit state; keyboard arrows account for RTL. Default and New York differ in thumbnail rounding (rounded-lg vs rounded-xl) and pagination indicator widths. Source examples compose actual cards/images; the component does not provide slide content. Fit for browsable product screenshots, assets, or truthful work samples.

### Breadcrumb

Custom context-managed breadcrumb with horizontal default (vertical supported), current/previous path arrays, active index, overflow target, and a Radix Popover for collapsed crumbs. Arrow keys move active item according to orientation and RTL; clicking an item updates active selection; overflow trigger opens the hidden path choices. It uses shared shadcn button variants and Radix popover. Default/New York behavior is the same; import paths switch to the matching UI theme. Fit only when nested navigation genuinely exists.

### Smart Datetime Input

Composite controlled date/time input: natural-language text is parsed by `chrono-node`, local date/time formatting uses Date APIs/date-fns, and a popover calendar plus time selection supports structured editing. It accepts `value`, `onValueChange`, placeholder and a disabled boolean or date predicate; predicate disables matching dates and chooses a next valid base date, scanning up to 365 days. A local time string is maintained separately and combined with selected dates. Source uses browser-local timezone semantics; no explicit timezone selection. Treat ambiguity/timezone behavior as a product requirement before use. Default/New York behavior matches apart from themed UI imports.

### Datetime Picker

`timescape`-backed segmented inputs in date order month/day/year and time order hour/minute/AM-PM by default; callers can change formats, placeholders, options, Date value and callback. Each unit is a separate numeric segment with slash/colon separators; active segment gets a surface highlight. `dtOptions` defaults to current date and 12-hour clock. There is a source fallback that logs a selected Date if no `onChange` was supplied. The docs route's spelling is `datetime-picker`; source doc comment mistakenly links to OTP docs. No separate animation. Fit for a real scheduled date/time value only after local-time expectations are defined.

### Tags Input

Controlled string array via `value` and `onValueChange`; optional `maxItems` and `minItems` enforce add/remove bounds, defaulting to infinity and zero. Chips use the local Badge, with remove controls; text field handles keyboard interaction and clipboard paste. Paste splits on whitespace and common delimiters (newline, `#?=&`, comma, period, slash, hyphen), trims surrounding non-alphanumeric characters, skips duplicates/empty items, and caps at max. New York uses a smaller input font; other logic is the same. Fit for actual tags or labels that users manage.

## Supporting tree module

`tree-view-api` is a registry dependency for Tree View, not a separate listed component. It stores selected ID and expanded IDs, uses Radix Accordion to open folders, supplies folder/file icons and keyboard/click selection, optional vertical selected-item indicator, and expand/collapse button. Default/New York use matching local button and scroll-area primitives. The wrapper theme changes row height (36px default to 32px New York) and spacing. This flavor difference affects density, not the tree model.

## Flavor comparison

All 11 extension payloads have both `default` and `new-york` source versions. The behavior-bearing logic is otherwise shared: most changes only switch imports to the theme-specific base UI components. Material visual differences: Carousel thumbnail radius and indicator proportions; File Upload's New York horizontal class typo `flex-raw`; Multi Select's small input text and item spacing; OTP cell width 40px versus 36px; Tree View API row height 36px versus 32px. Timeline and Tree View source files are byte-identical. No other motion/API divergence was found in the direct comparison.

## Scope and evidence limits

Ten docs components plus their one supporting tree API are source-reviewed; no separate standalone behavior is attributed to the helper. The five base shadcn components used by the registry are dependencies; a user of an extension must install all registry/npm prerequisites. Motion is limited to CSS transitions/accordion/Embla interaction found in the source; most components are not animated. No mobile/runtime browser checks were run. Catalog source-complete means implementation and official examples are understood, not that dependency internals or rendered output were independently tested.
