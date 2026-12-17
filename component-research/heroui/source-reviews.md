# HeroUI source reviews

## Badge â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the Badge compound implementation and export, Storybook stories, Tailwind Variants map, compiled CSS, and official docs. Exact file hashes are stored in the catalog.

### Rendered form and variants

Badge is a compact circular/pill marker positioned over a child inside `Badge.Anchor`, a relative inline-flex wrapper. With content it centers a number, short label, or icon; with no children it becomes a dot. The default medium marker has 28px minimum dimensions, rounded corners, 12px text, and a border matching the background. Small is 16px minimum with 10px text; large is 32px with 14px text. Four placements attach to the anchor's corners and offset outward by 25%. Five semantic colors (default, accent, success, warning, danger) combine with primary solid, secondary default-surface, or soft token treatments. The docs advise Chip for standalone labels.

### Behavior, semantics, and limits

- This is static composition: no state, event handlers, transition, timer, or autonomous motion. The anchor only establishes relative positioning; it does not provide notification behavior or live announcement semantics.
- Text and numeric root children are automatically wrapped in `Badge.Label`; arbitrary React children are passed through. An empty badge is intentionally a dot. The compound export also exposes `Root`, `Anchor`, and `Label`; slots accept DOM render props and class names.
- Root defaults are `color=default`, `placement=top-right`, `size=md`, and `variant=primary`. Styling is implemented through `tailwind-variants` and tokenized CSS. There is no responsive or reduced-motion branch because the component is static.
- Storybook compares all 3 variants Ã— 5 colors, 3 sizes, 4 placements, dot badges at 4 colors and 3 sizes, plus numeric, text, overflow-style `99+`, and icon content. Official docs separately cover Tailwind and global CSS customization. These are configurations of one implementation, not separate source flavors.
- Do not rely on color alone to convey a status. A badge rendered as a status indicator needs meaningful accessible text/semantics at the consuming UI level; decorative dots should not be announced as unexplained content. Keep count labels concise because no max-count formatting is built in.

### Dependencies and Flozio fit

- Runtime dependencies are React, `@heroui/styles` (including the `badgeVariants` map and token CSS), and `tailwind-variants`. The Storybook uses Avatar, Separator, `@iconify/react`, and a remote avatar image; those are demo content, not required Badge dependencies.
- **Candidate:** a truthful unread/count marker on an actual avatar or compact workflow control, or a small status dot with a separate accessible status label.
- **Conditional:** use a standalone Chip for a label; provide textual/accessible meaning where the badge communicates status, and verify contrast for the chosen theme tokens.
- **Reject:** using it as a toast, live notification, or interactive control; it has no notification lifecycle, announcement, or activation behavior.
- Tags: badge, notification-count, status-indicator, avatar, corner-overlay, dot, compact-label, static, semantic-color, dashboard, navigation.

No live/browser verification was performed.

## Breadcrumbs â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the compound wrapper and exports, Storybook stories, all seven official demo source files, style map/CSS, docs, and the HeroUI Link wrapper used by each item. Exact implementation, examples, and styles hashes are stored in the catalog.

### Rendered form and behavior

A compact horizontal navigation trail: muted 14px text links with 20px line height, 6px container gaps, and small 12px chevron separators. The current page link uses the link token color; hover underlines ancestor links. Separators point right in LTR and rotate for RTL. Each item is shrink-0, so long trails can overflow their host rather than wrap or truncate automatically. By default each non-current item gets a chevron; the last item without `href` is treated as current by React Aria and has no trailing separator.

- The root wraps React Aria's Breadcrumbs primitive and accepts its props, including `isDisabled`, DOM `render`, and `className`, plus a custom `separator`. Items wrap React Aria Breadcrumb and HeroUI Link; `href`, disabled state, `className`, children, and DOM render customization are exposed through their primitive props.
- Breadcrumbs' built-in semantics and keyboard navigation are delegated to React Aria. Docs describe a navigation landmark, `aria-current="page"`, keyboard support, and screen-reader context. The source wrapper itself adds no custom key handling or state.
- A custom React element separator is cloned and receives the component separator class and slot marker, replacing any prior values. A string or other non-element separator is returned as supplied, without those styles. `separator={null}` is falsy and selects the default chevron, so it cannot be used to suppress separators through this prop.
- Source caveat: the item wrapper supports a function child according to its type, but calls that child with an empty object cast to `any`, discarding the render props supplied by React Aria (including current/disabled state). Use ordinary children unless the wrapper is fixed or the function does not depend on those values.
- Official flavors compared: basic trail; 2- and 3-level hierarchy; disabled; custom SVG separator; root/item render functions; Tailwind and global CSS overrides. Storybook separately demonstrates default, 2/3 levels, custom separator, and disabled. All are configurations of one source implementation.
- No animation, timer, responsive branch, or reduced-motion rule exists. Keep breadcrumbs to real hierarchy; long labels can exceed narrow available space because the item wrappers do not shrink.

### Dependencies and Flozio fit

- Runtime: React, `react-aria-components/Breadcrumbs`, HeroUI Link, HeroUI chevron icon, `@heroui/styles`, and `tailwind-variants`. The custom-separator docs demo uses inline SVG; the Storybook alternative uses Iconify.
- **Candidate:** a compact path back through an actual Flozio workspace, product area, or nested workflow.
- **Conditional:** keep the final location clear, use concise hierarchy labels, provide real ancestor destinations, and choose an overflow strategy for narrow/mobile containers. Preserve navigation semantics if overriding DOM elements.
- **Reject:** using it as primary navigation, tabs, or a sequence/progress indicator; it expresses location in a hierarchy and does not implement those behaviors.
- Tags: breadcrumbs, hierarchy, navigation, current-page, ancestor-links, separator, compact, responsive-overflow, keyboard, screen-reader, RTL.

No live/browser verification was performed.

## ButtonGroup â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected ButtonGroup source/export, direct-child context behavior in Button, styles, Storybook stories, all nine official demos, and docs. Exact hashes for the component, Button bridge, style map/CSS, docs, stories, and demos are recorded in the catalog.

### Rendered form and group behavior

This is a joined control strip, not a selection widget: buttons touch with no gap, lose their individual radii, and regain rounding only at the outer ends. Horizontal is default; vertical stacks the buttons and moves the rounded ends to top/bottom. Optional `fullWidth` stretches the group. Direct child HeroUI Buttons inherit group size, variant, disabled, and fullWidth values when their own props are unset; each explicit Button prop wins. Only direct valid React element children receive the private marker/context behavior, so a Button nested inside a wrapper will not inherit those values.

- The root uses React Aria `Group`, with `isDisabled`; this component does not manage toggle/selection state or provide radio/segmented-control semantics. It reads a slotted React Aria ToggleButtonGroup orientation when present, otherwise uses its own orientation or horizontal default.
- Outline buttons have touching borders removed along the shared edges. ButtonGroup buttons suppress the individual pressed scale so the joined strip stays aligned. Focused buttons rise in stacking order so their focus ring remains visible over neighbors.
- `ButtonGroup.Separator` is an aria-hidden span placed inside a Button. It draws a 1px divider at the leading edge of that button (vertical in a horizontal row; horizontal in a vertical stack), using current text color at 15% opacity. The docs and stories add it manually to every button after the first. Omission is supported. Its CSS has a 150ms opacity transition and reduced-motion override, but no opacity-changing selector appears in this component stylesheet, so source does not show a triggered fade.
- Official flavors compared: six button variants (including outline and danger), three sizes, horizontal/vertical orientation, icon and icon-only controls, full-width, disabled with per-button override, with/without separators, and custom styling. Nine docs demos include composed action/dropdown, count, like, QR, navigation, and content-selection examples. Storybook additionally composes a dropdown action menu. These are configurations over one implementation; the demos' icons, labels, counts, merge copy, and fake handlers are not Flozio facts.
- Root inherits React Aria Group's render/DOM props. `orientation` is horizontal/vertical, `fullWidth` defaults false, and variant/size are optional context defaults. Separator accepts DOM render props/class. The group itself has no custom keyboard handling, timer, or animation loop; buttons delegate their own interaction and reduced-motion behavior to HeroUI Button/React Aria.
- The docs API table omits the `danger-soft` option available in Button's variant type, although ButtonGroup forwards any Button variant value. Treat that as a docs/API-table mismatch, not an implementation limitation.

### Dependencies, limits, and Flozio fit

- Runtime: React, React Aria `Group` and slotted `ToggleButtonGroupContext`, HeroUI Button, `@heroui/styles`, and `tailwind-variants`. Demos additionally use Dropdown, Chip, Description, Label, Iconify, and Gravity UI icon names.
- **Candidate:** a compact cluster of related real actions such as a workflow action with a secondary menu, or a tightly related previous/next pair.
- **Conditional:** use only for related actions that should visually read as one control cluster; make icon-only child buttons explicitly labeled; keep narrow layouts from forcing a long group offscreen; do not use it to imply mutually exclusive selection or toggle state.
- **Reject:** unrelated actions, primary site navigation, or a segmented selector; use a stateful selection primitive for the latter.
- Tags: button-group, action-cluster, joined-buttons, horizontal, vertical, separator, icon-button, dropdown-action, keyboard-focus, disabled, full-width, workflow.

No live/browser verification was performed.

## Calendar â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the compound Calendar and export, React Aria date primitives, custom year-picker implementation/context/styles, custom week/day grid helpers, calendar styles, Storybook and all 19 official demo files, and docs/API. Calendar behavior depends materially on the year-picker and day-view helper sources; their hashes are included in the catalog.

### Appearance and composition

The default is a compact fixed-width (252px) seven-column date grid with a month heading, previous/next controls, localized weekday labels, and square date cells styled as round controls. Today receives a soft accent fill; selection uses a solid accent; disabled and unavailable dates are muted/struck through; out-of-month dates fade. Hover/pressed/focus states apply to day and navigation controls. A tiny optional dot sits at the bottom of a day cell for supplied event metadata. RTL mirrors navigation chevrons. Root and all content are compound slots, so callers compose header, heading, navigation, grid header/body, and date cells themselves.

### Selection, navigation, and year picker

- Root delegates date selection, keyboard movement, focus, min/max, unavailable dates, disabled/read-only, locale formatting, and ARIA grid semantics to React Aria Calendar. Single selection is default; `selectionMode="multiple"` returns an array. Controlled and default values, focused value, and their callbacks are supported. `Calendar.Cell` defaults to the formatted day number and forwards React Aria cell render props for custom content; `CellIndicator` is aria-hidden and decorative.
- Default bounds are calendar-aware Jan 1, 1900 through Dec 31, 2099, with calendar-year offsets for listed non-Gregorian systems. Explicit bounds override them. `isDateUnavailable` can exclude arbitrary dates; it is separate from disabled/read-only state. The displayed locale/calendar follows React Aria's I18nProvider, while selected date types follow the supplied value/default value; the docs state that no-value callbacks remain Gregorian.
- Root supports `visibleDuration` in months (default), weeks, or days, `pageBehavior`, `selectionAlignment`, `weeksInMonth`, and `firstDayOfWeek`. Multiple month grids are composed using grid/heading `offset`. Month/week navigation advances the visible range; week/day views can page by one unit using `pageBehavior="single"`.
- Week view reuses the seven-column calendar grid with equal circular cells. Day view of 7+ days replaces the standard grid header/body with custom week-aligned helpers: a rolling date range is positioned in weekday columns, blanks pad partial weeks, and leading dates before the visible range are left for React Aria to disable. For fewer than seven days, the custom helper branch is not used. Weekday labels can be narrow/short/long through `Calendar.Grid weekdayStyle`.
- Optional year picker overlays the existing date grid rather than changing layout: a 3-column, scrollable year list is absolutely positioned to the date grid's measured top/height. Opening fades the day grid away, then fades years in; closing reverses visibility. Trigger chevron rotates 90Â°. Reduced-motion disables these transitions and cell/nav transitions. The year list focuses the selected/focused year on open; arrow keys move by 1 or 3, Home/End jump to bounds, Escape closes, and selecting a year closes the list and delegates date focus change to React Aria. Default year bounds create a 200-year list (1900â€“2099); `visibleYears` can narrow it.
- Calendar has no autonomous motion, timer, or custom touch gesture. Navigation/day/year cells use React Aria Button interactions. Focus management for year selection uses `requestAnimationFrame` and cancels it on cleanup.

### Published flavors and source caveats

Official demos and stories compare controlled/uncontrolled and focused values; disabled/read-only/invalid; min/max and unavailable dates; single/multiple selection; month length and first weekday; week/day and multi-month layouts; localized/non-Gregorian calendars; event indicators and a booking composition; custom nav icons; and year-picker default, styled, and custom cells. Tailwind/global CSS examples alter presentation. Storybook adds Today indicator, three months, custom unavailable dates, and additional year-picker compositions. These are configurations over the shared implementation, not distinct source flavors. Demo dates, bookings, event names, and button copy are illustrative only.

- Accessibility caveat: for day views of at least seven days, the custom `CalendarDayViewGridHeader` renders `<thead aria-hidden>`, hiding weekday labels from assistive technology. This is source-derived and should be addressed or separately tested before using that custom layout in production.
- Accessibility/locale caveat: the year picker computes `currentYear` with native Gregorian `new Date().getFullYear()` but compares it to years in the active international calendar. Its `isCurrentYear` render-prop marker can therefore be wrong in non-Gregorian calendars; the docs explicitly advertise international-calendar year picking.
- Bounds, locale, timezone, visible range, and input date calendar system should be kept consistent in the consuming workflow. The default 200-year picker is broad; narrow bounds or `visibleYears` when a focused selection is needed. Multi-month layouts use fixed-width grids and can overflow; official examples add horizontal scrolling.
- Keep custom cell content concise and preserve the provided date-cell semantics; `CellIndicator` itself has no accessible label or event description. Supply a separate legend/summary for event meaning.

### Dependencies and Flozio fit

- Runtime: React; React Aria Calendar, Button and locale contexts; `@internationalized/date`; `@react-stately/utils`; `react-aria/useCalendar` year hooks; HeroUI calendar/year-picker helpers and icons; `@heroui/styles`; `tailwind-variants`.
- **Candidate:** a real date filter, event planning view, or availability chooser when dates are first-class input to an existing Flozio workflow.
- **Conditional:** the standalone calendar does not include a date field, popover, submit flow, event-detail panel, persistence, or range selection. Use a date-range component for ranges; connect selected dates to real data and labels. Avoid day view until its weekday-header accessibility gap is resolved.
- **Reject:** a decorative dashboard calendar filled with invented events or bookings, or a substitute for a date input when users need a compact form control.
- Tags: calendar, date-picker, scheduling, booking, availability, date-filter, month-grid, week-view, day-view, multiple-selection, internationalization, year-picker, event-indicator, keyboard, accessibility.

No live/browser verification was performed.

## Card â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the compound implementation/export, Card styles and Tailwind Variants map, Storybook, all seven official demo files, docs/API, and the Surface context consumed by nested HeroUI components. Exact evidence hashes are in the catalog.

### Rendered form and variants

Card is a passive, rounded, vertical content container: relative positioning, 16px padding, 12px default gap, visible overflow, and a surface shadow. Header stacks its content vertically; title is 14px medium with 24px line height; description is muted 14px text with 20px line height; content flexes vertically; footer aligns children in a row. It has no built-in image, media crop, action area, hover affordance, or responsive layout. Those are composed by the consumer.

- `default` is the default variant and uses `bg-surface`; `secondary` uses `bg-surface-secondary`; `tertiary` uses `bg-surface-tertiary`; `transparent` removes background, border, and shadow. The docs describe the variant names as prominence roles but contain a prose/CSS mismatch: their bullets say default uses surface-secondary and secondary uses surface-tertiary, while source CSS maps default to surface and secondary to surface-secondary. Trust source for actual colors.
- Non-transparent cards provide a `SurfaceContext` so nested HeroUI components can select on-surface contrast. Transparent cards deliberately do not provide that context. Header, Title, Description, Content, and Footer are generic styled wrappers; root has a DOM render prop, and Title defaults to `h3`, Description to `p`. The component adds no article/card semantics by default.
- Official examples compare the four variants, horizontal product layout, author/avatar metadata, image cards and responsive image grids, a login form, and Tailwind/global CSS customization. Storybook covers default, variants, horizontal, avatar, images, and form. Images, prices, inventory, testimonials, customer names, and promotional copy in those demos are fictional/vendor assets, not Flozio facts.
- There is no state, event handler, transition, timer, loop, responsive branch, or reduced-motion behavior. An interactive card is a consumer composition; docs show `cardVariants` on an anchor but that is not a Card interaction implementation.

### Dependencies, limits, and Flozio fit

- Runtime: React, `@heroui/styles`, `tailwind-variants`, and HeroUI SurfaceContext. Story/demo compositions additionally use Avatar, Button, CloseButton, Form, Input, Label, Link, TextField, Iconify, and remote image assets.
- **Candidate:** a real, bounded summary of a workflow item, account, or product area when a distinct surface helps group related information and actions.
- **Conditional:** use headings in the right document order (Title defaults to `h3`), provide meaningful image alternatives, and make whole-card interaction an explicit accessible link/button at the consumer level. Use transparent for nested information only when contrast remains clear.
- **Reject:** empty decorative card grids or treating the passive container as a clickable card without adding semantics and behavior.
- Tags: card, content-container, surface, nested-surface, summary, product-card, horizontal-layout, image-card, form-card, passive, responsive-composition.

No live/browser verification was performed.

## Checkbox â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected Checkbox compound source/export, React Aria field/button primitives, primary/secondary styles, Storybook, all 15 official demos, and the CheckboxGroup context/style source that supplies inherited variants. Hashes are recorded in the catalog.

### Appearance and interaction

A small 16px square control with a rounded border and field shadow, followed by a 12px-spaced medium-weight label. Selected state fills an accent background and draws a compact checkmark; indeterminate draws a horizontal dash. The secondary variant removes the field shadow and changes the unchecked field fill for lower emphasis on surfaces. Description and error text are stacked below, indented to align with the label. Control size/shape can be customized; the examples show circular controls from 12px through 24px.

- Root wraps React Aria `CheckboxField` and exposes its controlled/uncontrolled selected state, indeterminate, disabled, read-only, invalid/required, validation, name/value, and form props. `Checkbox.Content` wraps the React Aria `CheckboxButton`, making its label/control area clickable and providing button render state. Use `Checkbox.Control` for the visual box and `Checkbox.Indicator` for the decorative mark. Put `Description` and `FieldError` beside `Content`, not inside it.
- A plain text child in Content supplies the accessible label. If control-only, supply `aria-label` on the root; an external Label can target the checkbox id. The default SVG marks are aria-hidden. Custom indicator content is also inside an aria-hidden wrapper, so it is decoration, not an accessible name.
- The checkmark uses SVG stroke dash values (66 unchecked, 44 selected) and the selected rule transitions dash offset over 150ms after 15ms. The control background scales from 70% to 100% and fades in; control/border/background transitions run 100â€“200ms. Hover, pressed, focus-visible, invalid, disabled, checked, and indeterminate styles are state-driven. No timer, loop, or autonomous motion exists.
- Reduced-motion is applied to the base checkmark transition and control/pseudo-element transitions. Caveat: the later selected checkmark rule sets `transition: stroke-dashoffset 150ms ...` without a reduced-motion override, so selecting still animates that stroke under reduced-motion preferences. This is a source-level override conflict.
- `CheckboxGroup` supplies group selection semantics through React Aria and provides a primary/secondary variant context to descendants; explicit Checkbox variant wins. It does not require Checkbox to be a direct child. Group styling stacks fields with 16px top spacing. A standalone Checkbox remains individually selectable.
- Official examples compare variants, rounded custom sizes, disabled, external/internal labels, descriptions, default/controlled state, indeterminate, invalid/validation, native form submission, root/content render props, and custom indicators. The feature/add-ons Storybook composition demonstrates card-like clickable rows. Those are configurations/compositions over one Checkbox implementation; demo marketing/notification copy is not Flozio product fact.

### Dependencies, limits, and Flozio fit

- Runtime: React, React Aria `CheckboxField`, `CheckboxButton`, and Label context, `@heroui/styles`, `tailwind-variants`, and HeroUI CheckboxGroup context. Descriptions/errors are separately composed field components.
- **Candidate:** a real preference, permission, filter, or acknowledgement that allows an independent on/off choice; use CheckboxGroup for a logically related multi-select set.
- **Conditional:** keep the label specific, put help/error siblings outside the clickable content, connect validation to a real rule, and do not use indeterminate as a third user-selectable value (it represents aggregate/partial state). Resolve the reduced-motion stroke transition before claiming strict reduced-motion support.
- **Reject:** mutually exclusive choices (use radio controls), an action that happens immediately on click without clear state meaning, or a decorative unchecked/checked illustration.
- Tags: checkbox, preference, permission, filter, multi-select, form, controlled-state, indeterminate, validation, disabled, reduced-motion, keyboard, accessibility.

No live/browser verification was performed.

## CheckboxGroup â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected CheckboxGroup source/export, React Aria CheckboxGroup wrapper, variant map/CSS, Storybook and all ten demos, docs/API, and Checkbox's variant-context consumption. Supporting hashes are stored in the catalog.

### Rendered form and selection behavior

A plain vertical field group with no extra background or box of its own. The base class stacks content; each child Checkbox gets 16px top margin. It provides group-level label/description/error composition and shares the `primary` or `secondary` visual variant with descendant HeroUI Checkboxes. Each choice remains an independent checkbox, and the group selects a string array. It does not render the Checkbox children or their control/indicator for the caller.

- Root wraps React Aria `CheckboxGroup`, delegating controlled `value`, `defaultValue`, `onChange`, disabled/read-only/required/invalid state, form `name`, validation, group labeling, and keyboard/accessibility behavior. A React Aria render function can replace the root DOM element.
- The implementation provides `variant` through a React context to any descendant Checkbox; a Checkbox's own explicit variant takes precedence. This context flows through wrappers. `secondary` is intended for a Surface; the group class itself has no extra visual differentiation beyond the class, so the inherited Checkbox style produces the visible variant.
- `indeterminate` is not a built-in group selection mode or select-all action. The example composes a separate standalone Checkbox and manually updates group state between all values and an empty array; partial state is derived by the example.
- Official examples compare basic multi-select, Surface/secondary variant, controlled values, disabled, required/validation, root render function, custom indicator, feature/add-on row composition, and custom styling. Storybook also composes indeterminate select-all. These are layouts over one wrapper. Sample interests and notification plans are demo copy, not actual Flozio preferences.
- No component-specific motion, timers, responsive branch, or reduced-motion rule exists. Child Checkbox retains its own state/press feedback and reduced-motion caveat. The group CSS is static; consumers control narrow-screen spacing and wrapping of any custom content.
- Related limitation: the group is specifically an array-of-string choices field; use separate Checkbox components when choices are unrelated or need independent form semantics.

### Dependencies and Flozio fit

- Runtime: React, React Aria `CheckboxGroup`, HeroUI Checkbox context, `@heroui/styles`, and `tailwind-variants`; Label, Description, FieldError, and Form are composed from sibling field components.
- **Candidate:** a labeled set of related filters or preferences where users can choose several values and the application can persist the returned string array.
- **Conditional:** include a meaningful group label, explain whether zero selections are allowed, use required/validation only for a real rule, and give each item a stable unique value. Use the secondary variant within a Surface. Do not assume an indeterminate parent checkbox is automatically wired to the items.
- **Reject:** exclusive choices (use a radio/select control), independent toggles without shared group meaning, or a cosmetic list whose selections do not affect the workflow.
- Tags: checkbox-group, multi-select, preferences, filters, form, controlled-array, validation, disabled, group-label, surface, selection-state, keyboard.

No live/browser verification was performed.

## Chip â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected Chip implementation/export, Tailwind Variants map, CSS, Storybook and all seven official demo files, docs, and the optional vibrant-palette theme tokens. File hashes are stored in the catalog.

### Rendered form and variants

A small, static inline-flex label with compact horizontal padding, a 20px line box, medium weight, and a rounded-2xl shape. It can combine text with caller-supplied leading/trailing icons. Plain string/number children are automatically wrapped in `Chip.Label`; arbitrary children pass through. Colors are default/accent/success/warning/danger; sizes are sm/md/lg. `primary` uses solid semantic color for accent/success/warning/danger; `soft` uses matching soft tokens; `tertiary` has a transparent background; `secondary` adds no CSS beyond the base and foreground color. The default is `variant=secondary`, `color=default`, `size=md`.

- This is a label, not an interactive control. No selection state, close/remove affordance, event handler, transition, timer, responsive rule, or reduced-motion branch exists. The generic root can render as another DOM element, but links/buttons require consumer-provided semantics and behavior.
- The docs styling reference says secondary has a border, but compiled CSS contains no Chip border rule; it is visually the base default background, with the selected foreground token. Source CSS is authoritative.
- Storybook compares 4 variants Ã— 5 colors across 3 sizes, icon combinations, and status labels. Docs demos compare variants, status/icon examples, icons, custom styles, and a vibrant palette. The vibrant-palette demo relies on global theme selectors in `variables.css` under `[data-vibrant-palette="true"]`; the Chip component itself does not implement that palette. This is one styling implementation, not a separate Chip source flavor.
- Status names/icons are visible in the official examples, but color alone should not communicate the state. A Chip has no built-in accessibility behavior for status announcement beyond its text content.

### Dependencies and Flozio fit

- Runtime: React, `@heroui/styles`, and `tailwind-variants`. Icons in the examples come from Iconify or Gravity UI; those are optional caller content. The vibrant palette needs HeroUI's theme variables CSS.
- **Candidate:** a concise, truthful status/category label attached to a real project, workflow item, or filter summary.
- **Conditional:** choose text that explains the state, keep count/status meaning visible without color, and use a button/link wrapper only when there is a real action and an accessible name.
- **Reject:** using a static Chip for dismissible tags, selectable filters, notification badges, or actions; use a stateful primitive designed for those tasks.
- Tags: chip, label, status, category, metadata, semantic-color, compact, static, icon-label, dashboard, filter-summary.

No live/browser verification was performed.

## CloseButton â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected CloseButton wrapper/export, React Aria Button context, style map/CSS, Storybook, four official demo files, and docs. Supporting source hashes are in the catalog.

### Appearance and behavior

A compact 24px square muted button with a 16px close glyph, rounded corners, and a subtle default-surface background. A custom child replaces the default X icon. The only style variant is `default`; disabled and pending visuals use shared Button state styles. On hover-capable devices the background shifts to its hover token; press scales to 0.93. Transform, color, background, and shadow transitions are 100â€“250ms and disabled under reduced motion.

- This is a real React Aria Button with `type="button"`, so it does not submit a surrounding form. It does not close anything by itself: the consumer supplies `onPress` and wires the actual dismiss action.
- Accessible naming is handled: an explicit `aria-label` wins; otherwise it inherits `aria-labelledby` / `aria-label` from a slotted React Aria Button context when present; if neither exists, it defaults to the name â€œCloseâ€. Provide a more specific label when several dismiss controls are visible (for example, â€œClose notificationâ€).
- Controlled interaction, keyboard/press handling, focus, disabled/pending states, and button semantics are delegated to React Aria. There is no timer, animation loop, or touch gesture beyond button press.
- Official variants are default icon, interactive counter example, custom CircleXmark/Xmark icons, and Tailwind/global CSS customization. The Storybook mirrors default/custom icon/interactive. The counter is demo-only and does not implement close state.

### Dependencies and Flozio fit

- Runtime: React, React Aria Button and slotted ButtonContext, `@heroui/styles`, `tailwind-variants`, and HeroUI CloseIcon. Custom icon examples use Gravity UI/ Iconify.
- **Candidate:** dismiss a real notification, removable panel, or dialog only when the surrounding component owns a clear close action.
- **Conditional:** use a context-specific accessible name for ambiguous or repeated close buttons; ensure dismissing does not discard unsaved work without the workflow's own confirmation.
- **Reject:** a standalone decorative X or an implied close behavior without a wired action.
- Tags: close-button, dismiss, close-icon, notification, dialog, panel, accessible-name, keyboard, reduced-motion, pressed-feedback.

No live/browser verification was performed.

## ColorArea â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the compound source/export, React Aria ColorArea/ColorThumb wrapper contract, generated-background style plumbing, CSS, Storybook, all seven official demos, and docs/API. Source hashes for the component, examples, style map, and CSS are recorded in the catalog.

### Appearance and color behavior

A square 2D gradient surface (full width up to 224px) with an inset edge shadow and a draggable 16px circular thumb. The thumb has a thick white border and subtle inner/outer shadow so it remains visible against the selected color; while dragging it grows to 20px. The gradient is supplied by React Aria and copied from its render props into `--color-area-background`; the thumb's current color similarly feeds `--color-area-thumb-color`. `showDots` overlays a low-contrast white dot grid every 8px for precision. Caller styles are merged after those CSS custom properties and can override them.

- The surface maps the X and Y axes to color channels; default axes are saturation and brightness, with the remaining channels fixed by the current color. Docs/examples compare HSB, HSL, and RGB channel pairs. The primitive supports controlled `value`/`onChange`/`onChangeEnd` and `defaultValue`; values can be CSS strings or parsed Color objects. The channel-picker demo changes color space and resets axis defaults (HSB saturation/brightness, HSL saturation/lightness, RGB blue/green), then renders CSS/HSL/hex output.
- React Aria owns pointer/touch dragging, keyboard changes, slider semantics, focus, and disabled behavior. The wrapper adds no event handlers or custom drag math. There is no timer or autonomous animation. Thumb size transitions for 150ms and is disabled under reduced motion; the gradient itself updates with color state rather than a separate transition.
- The thumb is a child slot and should be included for an obvious current-position indicator. The root itself has no visible textual value or label; supply the accessible label/channel context required by the React Aria color-area primitive. Do not make the gradient alone carry the only readable color value when users need an exact color.
- Published configurations: default; dot overlay; controlled value with swatch/readout; HSB/HSL/RGB and custom axis pairs; disabled; root/thumb render functions; Tailwind/global styling. Storybook adds a color preview composition. These are configurations of one implementation, not source flavors.
- The optional dots variant is decoration and does not create quantization or snap points. `isDisabled` is forwarded to React Aria and styled with the shared disabled treatment. There is no built-in color text field, swatch, palette, save action, or reset control.

### Dependencies and Flozio fit

- Runtime: React, React Aria `ColorArea`/`ColorThumb`, `@heroui/styles`, and `tailwind-variants`; callers may use `parseColor` and ColorSwatch for value parsing/display.
- **Candidate:** a real theme/accent color customization workflow where users need to tune two color dimensions and the app also shows a readable exact value.
- **Conditional:** provide a clear accessible label and exact-value output, connect updates to persisted theme settings, and explain which axes are changing. The square is at most 224px by default and needs enough room for touch interaction.
- **Reject:** decorative gradient in a dashboard without a color-editing job, or as the only way to enter a precise brand color.
- Tags: color-area, color-picker, theme-customization, gradient, saturation, brightness, hue, RGB, HSL, HSB, draggable-thumb, touch, keyboard, reduced-motion.

No live/browser verification was performed.

## ColorField â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the ColorField React Aria wrapper/export, the separate ColorInputGroup/Input/Prefix/Suffix implementation and styles, Storybook, all 13 official demos, and the docs/API. The rendered field depends on the separately sourced group; its hashes are included in the catalog.

### Appearance and color editing

ColorField is a compact vertical form field rather than a complete input skin: root stacks its label, input group, description, and error with a 4px gap. Its composed ColorInputGroup provides the actual 36px field: inline input, border, field fill/shadow, optional color-swatch prefix or unit suffix, hover/focus/invalid/disabled states, and primary/secondary appearance. Primary uses the standard field tokens and shadow; secondary removes the shadow and uses a neutral surface fill. `fullWidth` can apply to the root and independently to the group.

- With no `channel`, the field edits a complete color (typically a hex string). With `channel` plus `colorSpace`, it edits one channel of a Color object: hue/saturation/brightness/lightness/red/green/blue/alpha. Multiple fields can share one controlled Color and update different channels; examples show HSL and RGB. `parseColor` creates typed values; `.toString("hex"/"rgb"/"hsl")` provides formatted output.
- Root wraps React Aria ColorField and passes through controlled/uncontrolled value, `onChange`, disabled/read-only/required/invalid, validation, `isWheelDisabled`, name, autofocus, accessibility, render props, and field semantics. The built-in clear/control/prefix/suffix do not persist, save, or submit by themselves. `ColorField.Group` is a separate React Aria Group; `Input` is the React Aria input; Prefix/Suffix are decorative caller content.
- The input group transitions background/border/shadow over 150ms and honors reduced motion. Its input supports hover/focus-within and validation; on invalid, the root CSS hides `Description` and leaves `FieldError` for the error message. If wheel changing is unwanted, set `isWheelDisabled`; otherwise it is part of React Aria's color field interaction.
- Official examples compare primary/secondary, on-surface, description, required, disabled, full-width, invalid, controlled, HSL and RGB channels, form submission, preset swatches, render function, and custom style. Storybook adds `AllVariations` with prefix/suffix and a simulated submit delay. Demo colors, presets, and brands are sample content only. These are configurations of one source implementation.
- The Storybook form example computes `isInvalid` as `value === null` and then passes `Boolean(isInvalid && value !== null)`, a condition that is always false. Do not copy that validation expression; derive invalid state from the actual validation result.
- No autonomous motion or timer is part of the control. The 1.5s form submit timeout and preset buttons are demo-level behavior. Form integration needs a real form and validation rule; the field alone does not choose a color palette or show a saved state.

### Dependencies, limits, and Flozio fit

- Runtime: React, React Aria `ColorField`, `Group`, and `Input`, `@internationalized/color` values exposed by React Aria Components, `@heroui/styles`, and `tailwind-variants`. Prefix previews use ColorSwatch; Labels/Description/FieldError/Form are sibling components.
- **Candidate:** an advanced theme editor where a user can set exact brand colors, edit channel values, or enter a color already being previewed elsewhere.
- **Conditional:** use a visible Label, show a swatch/readout for context, set `colorSpace` whenever editing channels, use realistic validation, and consider disabling scroll-wheel edits in a dense form. On mobile, stack channel inputs rather than keeping the desktop demo's fixed horizontal row.
- **Reject:** using raw channel fields as the only color-selection UI for nontechnical users, or implying a save/persistence action from onChange alone.
- Tags: color-field, hex-input, color-channel, RGB, HSL, HSB, theme-editor, form, validation, controlled-color, swatch-prefix, accessibility, reduced-motion.

No live/browser verification was performed.

## ColorPicker â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected ColorPicker compound source/export, React Aria ColorPicker/DialogTrigger/Popover wrappers, overlay-exit hold helper, styles, Storybook and all six official demos, docs/API, and its composed ColorArea/Slider/Swatch/Field examples. Hashes include the shared overlay helper and component demonstrations.

### Appearance and coordinated value

ColorPicker is a composition shell: a trigger button (caller supplies a color swatch and label) opens an anchored overlay. The popover is at least 248px wide, rounded, overlay-colored, scrollable, and arranged as a vertical stack with 12px gaps. Its children are caller-composed color controls; official examples combine a 2D HSB area, hue slider, swatch presets, channel fields, a color-space Select, and textual color output. The shell itself does not display a swatch or choose those controls.

- The root wraps React Aria ColorPicker and provides shared controlled/uncontrolled color state to compatible child color components. `value`, `defaultValue`, and `onChange` operate on a Color/string value. Any composed ColorArea, ColorSlider, ColorField, or ColorSwatchPicker inside the picker uses that same color context; app-level callbacks can mirror it to a preview or persistence layer.
- Root wraps the content in React Aria DialogTrigger and an inline wrapper. Trigger is a React Aria Button; Popover wraps React Aria Popover. This delegates opening, focus/keyboard behavior, placement, and overlay dismiss behavior. Default placement is `bottom left`; caller can control open props and customize trigger/popover classes.
- The popover entrance animates for 150ms with a placement-aware 95% scale/translation. Exit animates for 100ms. `usePopoverExitHold` retains the overlay through its actual exit animation, including a WebKit pending-animation fallback and skip-animation context. There is no autonomous motion.
- Reduced-motion caveat: trigger transitions honor `motion-reduce`, but the popover's entering/exiting keyframes have no reduced-motion override in this stylesheet. `shouldSkipAnimation` can be supplied through React Aria's popover behavior, but the local wrapper does not infer the OS reduced-motion setting for those keyframes.
- The Popover provides `SurfaceContext` with default surface variant so nested HeroUI components get on-surface contrast. No provider is added around the trigger. The shell has no save/reset behavior, preset palette, text display, or persistence.
- Official compositions: basic area + hue slider; controlled state with presets, shuffle action, and hex readout; preset swatches; HSL/HSB/RGB field editing; all-channel sliders including alpha; and styling overrides. Storybook additionally compares width-constrained fields and channel-specific controls. These are composition choices, not alternate ColorPicker source flavors. Preset values and randomized colors in the demos are examples only.

### Dependencies, limits, and Flozio fit

- Runtime: React; React Aria ColorPicker, DialogTrigger, Button, and Popover; HeroUI overlay-exit helper; `@heroui/styles`; `tailwind-variants`; and SurfaceContext. The demonstrated children are separate HeroUI ColorArea, ColorSlider, ColorSwatch, ColorSwatchPicker, ColorField, Label, Select, and ListBox components.
- **Candidate:** a real brand/theme color editor where one chosen color is synchronized across a visual area, sliders, exact channel fields, and preview.
- **Conditional:** provide a labeled trigger and accessible labels for each embedded control; ensure the chosen combinations fit a narrow popover/mobile viewport; connect the shared value to a real preview and save action. Resolve or explicitly skip the reduced-motion overlay animation before claiming strict reduced-motion support.
- **Reject:** a decorative color swatch with a fake picker, or using the shell without actual color controls/content.
- Tags: color-picker, popover, theme-editor, coordinated-color-state, color-area, hue-slider, swatch-presets, channel-fields, RGB, HSL, HSB, overlay, reduced-motion.

No live/browser verification was performed.

## ColorSlider â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the ColorSlider wrapper/export, runtime channel validation, track edge-color generation, React Aria slider render state, CSS, Storybook, all nine docs demos, and API docs. Source/style/demo hashes are on the catalog record.

### Track appearance and channel behavior

ColorSlider is a single-channel slider with a track, draggable/focusable thumb, optional label, and optional numeric output. Horizontal is default: label and output sit above a 20px track with 10px color caps on both ends; vertical puts output above and label below a tall track. The thumb is 16px with a white border and overlay shadow. The track's leading/trailing caps use the current color with the selected channel forced to that channel's minimum/maximum, so the gradient endpoints remain accurate. A checkerboard layer is composited beneath the primitive gradient to expose alpha transparency.

- The component supports HSL (`hue`, `saturation`, `lightness`, `alpha`), HSB (`hue`, `saturation`, `brightness`, `alpha`), and RGB (`red`, `green`, `blue`, `alpha`) channels. A Color value can be controlled/shared across multiple sliders, or initialized via `defaultValue`; `onChange` updates during movement and `onChangeEnd` fires at completion. The default Output displays React Aria's localized thumb value label.
- Runtime checks invalid `channel`/`colorSpace` pairs in development and corrects them: red/green/blue force RGB; lightness forces HSL; brightness forces HSB; hue/saturation with RGB switch to HSL. The correction logs a warning outside production. Correct pairings still matter because silent production auto-correction can otherwise surprise callers.
- React Aria supplies slider semantics, pointer/touch dragging, keyboard arrows/Home/End/PageUp/PageDown, focus, value formatting, disabled handling, and hidden form input. The wrapper adds state context for Output/Track/Thumb but no custom interaction loop.
- Thumb transform/shadow feedback transitions for 150â€“250ms and honors reduced motion. There are no autonomous animations or timers. Disabled state uses a neutral thumb and shared disabled styling.
- Official flavors compare hue/saturation/lightness, alpha/checkerboard, RGB channel sets, vertical orientation, controlled sharing, disabled, render-function output/track/thumb, and custom CSS. Storybook also includes a channel-without-label story using an explicit aria-label. These are settings/compositions of one source implementation.
- Provide an accessible Label or `aria-label` for each channel. The controls are useful together but do not expose a complete color readout unless caller composes Output/preview. Long labels and several stacked channel sliders need reflow in narrow layouts; the component itself has no responsive arrangement for a multi-slider panel.

### Dependencies and Flozio fit

- Runtime: React, React Aria `ColorSlider`, `ColorThumb`, and `SliderOutput`, `@heroui/styles`, `tailwind-variants`, and `@internationalized/color` Color operations exposed through slider state.
- **Candidate:** precise adjustment for a real color/theme editor, especially alongside a preview and exact text input.
- **Conditional:** label the channel clearly, keep all sliders controlled by the same color value when building a palette, show exact color text, choose a color space appropriate to the task, and account for reduced-motion thumb feedback.
- **Reject:** generic progress/value slider use; this is specifically a color-channel control.
- Tags: color-slider, color-channel, hue, saturation, brightness, lightness, RGB, HSL, HSB, alpha, transparency, keyboard, draggable, vertical-slider, reduced-motion.

No live/browser verification was performed.

## ColorSwatch â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the React Aria ColorSwatch wrapper/export, size/shape variant map and CSS, Storybook and all eight official demos, and docs/API. The primitive's color description/name behavior and render props are preserved; hashes are recorded in the catalog.

### Appearance and behavior

A static square color sample with an inset outline and a 16px checkerboard beneath any transparency. Default is 32px with a rounded-square/circle-like `circle` shape (16px radius), not a mathematically circular disk. `square` remains slightly rounded. Sizes are 16, 24, 32, 36, and 40px. The selected color is written to `--color-swatch-current` and composited over the checkerboard, so alpha is visible. No state, pointer/keyboard action, transition, timer, or responsive/reduced-motion behavior is added by the wrapper.

- Root wraps React Aria ColorSwatch and forwards its color value, accessibility props, render function, and state. `colorName` can override the generated accessible color name; `aria-label` can add context such as the role/use of the swatch. It is a visual preview, not a selectable swatch button; use ColorSwatchPicker for selection.
- The `style` prop may be an object or render function receiving the parsed color; this allows color-derived shadows/borders. Caller style is merged after the generated CSS variable. Sizes/shapes are pure styling variants.
- Official flavors compare all 5 sizes, circle/square shapes, alpha levels, explicit color names and contextual labels, render-function styling, and Tailwind/global CSS. Storybook adds all size/shape/color combinations and custom border/shadow examples. These are configurations over one implementation.
- A swatch without a meaningful accessible label may announce only a generic/generated color value; use `colorName` or `aria-label` when context matters. Do not imply clickability: the component itself has no press semantics or selection state.

### Dependencies and Flozio fit

- Runtime: React, React Aria `ColorSwatch`, `@heroui/styles`, and `tailwind-variants`.
- **Candidate:** a compact actual-color preview beside a theme field, color picker trigger, or saved brand token.
- **Conditional:** provide a contextual accessible name and preserve transparency contrast; use ColorSwatchPicker when the user should choose among options.
- **Reject:** fake color controls or a status signal that relies on hue alone.
- Tags: color-swatch, color-preview, alpha, transparency, palette, theme-token, compact, static, accessible-color-name.

No live/browser verification was performed.

## ColorSwatchPicker â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected picker/item/swatch/indicator wrappers and exports, React Aria selection primitive, shape/layout/size map, CSS, Storybook and all ten official demos, and docs/API. The color-dependent checkmark logic is also reviewed and hash-pinned.

### Appearance and selection behavior

A palette of selectable swatches in a wrapping row/grid or vertical stack. Default item is 32px with a round shape; sizes are 16, 24, 32, 36, and 40px, with circle or rounded-square shapes. Selecting a color draws an outer border in that color with shadow and scales the inner swatch to 77%, leaving a ring; a centered checkmark scales from 0 to full size. Hover (hover-capable devices only) scales the swatch to 110%. `ColorSwatchPicker.Indicator` is aria-hidden decoration and defaults to a checkmark; custom children can replace it.

- The root wraps React Aria ColorSwatchPicker. It exposes controlled `value`/`onChange` or `defaultValue`, and delegates selection, focus/keyboard, and disabled item behavior to the primitive. Each Item takes a color and optional disabled state; only one color is selected. The root can supply a render function and receives `layout`, `size`, and `variant` (`circle`/`square`) visual configuration.
- Grid is a wrapping flex row, not a fixed-column CSS grid. Stack changes to a vertical flex column. Size affects both the item hit target and inner swatch; callers can adjust gaps/classes for a dense palette.
- The default indicator chooses black or white based on a computed channel-weighted RGB threshold. Source caveat: despite the comment calling it relative luminance, it does not apply the sRGB linearization transfer function and ignores alpha/compositing. Near the threshold, or for translucent swatches, automatic checkmark contrast can be wrong. Supply a custom indicator/contrast treatment when needed.
- The selected ring, inner scale, checkmark scale, and hover scale transitions are 100â€“150ms and all have reduced-motion overrides. No timer or autonomous animation exists.
- Official variants compare circle/square shapes, five sizes, grid/stack layouts, disabled, default and controlled values, custom indicator, render functions, and custom styles. Storybook also includes an extended multi-hue palette. Example colors are sample palettes, not Flozio brand decisions.
- A visible/accessible label for the picker and meaningful item names are still needed for the choice context; a bare color grid should not be an unexplained control. The indicator is decorative, not a text label.

### Dependencies and Flozio fit

- Runtime: React, React Aria `ColorSwatchPicker`, `ColorSwatchPickerItem`, and `ColorSwatch`, `@heroui/styles`, `tailwind-variants`, and Color methods exposed by React Aria.
- **Candidate:** a compact fixed set of actual accent/brand colors where each option has a truthful name and selected value drives a real theme preview.
- **Conditional:** name the palette and choices accessibly, use a custom high-contrast selected indicator if swatches include light/translucent colors, and persist the selected color through the real theme workflow.
- **Reject:** an unlabeled decorative rainbow or implying that the offered colors are available brand choices when they are not.
- Tags: color-swatch-picker, palette, color-selection, selected-state, theme-customization, grid, stack, shape, size, keyboard, reduced-motion, contrast.

No live/browser verification was performed.

## AvatarGroup â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the group/context implementation, AvatarGroup and Avatar style maps, overlap CSS, docs, and all Storybook compositions including the Storybook-only overlap playground. Hashes are recorded in the catalog.

### Layout and overlap mechanisms

Default layout is a horizontal inline-flex row with avatars overlapping by 8px. The default `clip` overlap constructs a crescent cut from layered gradient masks on each non-final avatar; the seam is transparent and follows each avatar's own radius/size, including RTL positioning. `ring` overlap uses a 2px box-shadow seam colored from the surrounding `--background`. With `isGrid`, avatars wrap with 12px gaps and overlap mode has no effect. Size is inherited from the group (md default; sm/md/lg); fallback color and default/soft variant are inherited too.

### Count and child behavior

- `max` is omitted by default (show every avatar); when set, it truncates the avatar children, clamps negative limits to zero, and appends a generated `+N` AvatarGroup.Count only when items were omitted.
- Explicit `AvatarGroup.Count` elements are separated from the avatar list and rendered after visible avatars. If any explicit count exists, generated overflow count is suppressed; explicit counts do not contribute to the `max` calculation.
- The component filters out non-element children, treats any valid element other than the Count component as an avatar child, and clones each visible child with the private direct-child marker. The Avatar component then inherits group style props only for those marked children; explicit Avatar props win. Supply Avatar children directly rather than arbitrary wrappers/fragments if inheritance/truncation is expected.
- Count is an Avatar with group-level styles and fallback content; its own color/size/variant override group values.

### States, motion, and limits

This is static layout: no behavior, transition, timer, or motion is built into the group. There is no custom responsive branch; consumers choose size and grid layout. The Storybook-only overlap playground animates a striped backdrop with a 2.8s infinite CSS keyframe solely to expose the transparent clip seam, and has no reduced-motion branch. That animation is not part of AvatarGroup and is not an implementation flavor.

The root is a generic DOM div and adds no list/group semantics or accessible summary. When the cluster communicates membership, supply appropriate surrounding label/list semantics and ensure each meaningful Avatar image has alt text; decorative duplicate faces can use empty alt when names are already present in text.

### Published examples and Flozio fit

Docs compare max truncation, explicit count, sizes, grid, and clip vs ring overlap. Storybook additionally compares fallback colors, soft/default variants, and a Storybook-only interactive playground toggling clip/ring, optical fallback centering, background stripes, and size. These are presentations of one grouping implementation.

- **Candidate:** a compact, real collaborator/assignee cluster on a project or activity item, with `+N` for hidden participants.
- **Conditional:** use max only when a truthful remaining count is available; add textual context for assistive technology. Grid fits a bounded participant chooser, not a tight inline row.
- **Reject:** decorative groups that imply nonexistent customer/team participation.
- Tags: avatar-group, participants, collaborators, overlap, clip-mask, ring-outline, overflow-count, grid, RTL, static-layout.

No live/browser verification was performed.

## Avatar â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the HeroUI compound wrapper, Radix Avatar primitive use, variant map, avatar stylesheet, Storybook, docs examples/API, and the direct-child AvatarGroup context contract. Hashes are on the catalog row.

### Appearance, fallback, and variants

Avatar is a clipped square media frame with a rounded-3xl-derived radius, default 40px size. Small is 32px with smaller fallback text; large is 48px with larger fallback text. A loaded square image fills the frame; a fallback fills the same frame with centered initials or an icon. Default fallback has a neutral surface; the `soft` variant removes the base fill and gives the fallback a soft status-colored background. Colors are default/accent/success/warning/danger and affect fallback, not the actual photograph.

### Loading and interaction

- The root wraps Radix UI Avatar Root; image and fallback wrap Radix Image/Fallback. Radix controls whether the image has loaded and when fallback becomes visible. `delayMs` on fallback can prevent a brief fallback flash; the Storybook default uses 600ms in image examples and `WithDelay` varies it.
- Image opacity transitions over 250ms, with `motion-reduce:transition-none`. There is no loop, interaction, autonomous animation, pointer action, or custom touch behavior.
- Image props include `src`, `srcSet`, `sizes`, `alt`, `loading`, `crossOrigin`, `onLoad`, `onError`, and `asChild` for an alternate image implementation such as Next Image. If an image cannot load, Radix reveals the fallback according to its primitive state.
- A direct Avatar child of AvatarGroup may inherit size, color, and variant. Child props win when set; nested avatars do not inherit because the group marks only direct valid element children.

### Examples and constraints

Storybook compares default mixed fallback/image content, fallback delay, five fallback colors, text/icon fallback, sizes, and a grid combining five colors with regular/soft letter, icon, and photo appearances. Docs show custom image component usage plus Tailwind/global CSS overrides. These are configurations over one implementation, not separate source flavors. Sample portraits/people are remote demo assets, not Flozio identities.

- **Candidate:** real profile images or initials for collaborators, owners, assignees, or comment authors when identity matters.
- **Conditional:** provide meaningful `alt` for informative portraits; use empty alt for redundant/decorative images when adjacent text already names the person. Ensure a stable fallback for missing/failed media and avoid implying fictional collaborators.
- **Reject:** decorative people thumbnails without real users or an identity-related job.
- Dependencies: React, `@radix-ui/react-avatar`, `@heroui/styles`, `tailwind-variants`; group context is shared with AvatarGroup.
- Tags: avatar, profile-image, initials, fallback, collaborator, assignee, image-loading, reduced-motion, identity.

No live/browser verification was performed.

## Autocomplete â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected `autocomplete.tsx`, its Storybook file, `autocompleteVariants`, compiled `autocomplete.css`, the official docs/API, and shared `usePopoverExitHold` / `useOverlayExitHold` behavior. Hashes for this evidence are in the catalog.

### Rendered form and data behavior

This is a select-like field with a trigger/value, optional clear control, and chevron indicator. Opening it displays a trigger-width-matched popover containing a separate SearchField and ListBox. It is a searchable selection control, not itself a free-text text input: users choose from supplied collection items. The selected value can be customized through a render function, including avatars or multiple selected tags. Single or multiple selection is supported.

The default primary trigger is a bordered field with field shadow; secondary removes the shadow and uses a default surface fill for lower emphasis. It supports full-width. Value text is larger below `sm` and compact at/above `sm`. The popover is rounded, overlay-colored, anchored to the trigger, and caps the list at 320px with scroll/overscroll handling. A resize observer tracks the trigger width and writes `--trigger-width`; the list's flex sizing permits shorter constrained viewports to expose options rather than clip them. Items and filter content are consumer supplied.

### Interaction, filtering, and motion

- Root wraps React Aria Select with a FieldSlotsGate; filtering wraps React Aria Autocomplete. The wrapper provides selection, keyboard navigation, focus management, screen-reader announcements, disabled options, and form integration through those primitives.
- Clicking the trigger toggles the open state except when the event target is inside the clear button. The indicator uses a React Aria Button and its chevron rotates 180 degrees when open.
- Filtering may use the supplied React Aria filter (`useFilter`, with locale sensitivity), or controlled `inputValue`/`onInputChange`. Async examples use `useAsyncList`, pass its AbortSignal to `fetch`, and display Spinner/empty state. That story queries the external Star Wars API; it is only demo code.
- The popover enters over 250ms with a placement-specific 95% scale/translation and exits over 100ms; the exit hold waits for CSS animation start/finish and handles interruption. `shouldSkipAnimation` disables that hold through the shared helper. The pinned Autocomplete CSS has reduced-motion overrides for trigger and clear-button transitions, but no `motion-reduce` override for popover entry/exit keyframes. This is a source limitation, not a live observation.
- ClearButton clears selected keys, then invokes root `onClear`, then its own click callback. It is hidden from assistive tech and opacity-zero while the selection is empty; it has `tabIndex=-1` even while shown, so it is not a keyboard tab stop. Do not make it the only keyboard clearing path.
- Popover placement defaults to bottom and accepts the React Aria placement values. No drag/gesture logic is implemented by HeroUI.

### Props and implementation edges

- Root inherits React Aria Select props: single/multiple `selectionMode`, controlled/uncontrolled value, open state, `disabledKeys`, `isDisabled`, `isRequired`, `isInvalid`, form `name`, `allowsEmptyCollection=false`, `fullWidth=false`, and `variant` (`primary` default or `secondary`). `items` is generic collection data; the stories place `ListBox` in the compound tree.
- `Autocomplete.Value` accepts render props (default children, placeholder flag, selection state/items/text); `Filter` accepts `filter`, `inputValue`, `onInputChange`; `Popover` accepts placement/open props; ClearButton accepts callbacks and ref. Indicator accepts a replacement icon.
- Clear selection is a separate button element with a fixed accessible label and `tabIndex=-1`. Its button pointer handler guards the outer trigger from toggling.
- Source imports `react-aria/private/collections/Hidden`; this is an internal React Aria path and couples this version to its pinned dependency family. `@react-aria/utils` supplies merged refs and resize observer.
- No HeroUI component-specific custom touch path exists; mobile popover sizing and scroll behavior are CSS/React Aria behavior.

### Published examples and flavor comparison

Storybook contains 21 compositions: basic filtered single-select; clear button; `onClear`; primary/secondary variants; multiple select with removable TagGroup chips; full-width; description; sections; disabled options; custom indicator; required field; controlled selection; controlled open state; async remote filtering with loading/empty UI; 1,000-item virtualized list with fixed 50px rows; disabled; custom rendered user selection with Avatar; multiple user selection; location search; removable tags; and email recipients. The docs additionally show allowed empty collections, controlled multiple mode, custom selected-value rendering, in-surface secondary styling, CSS customization, and `useFilter` options. These are configurations of one implementation; no alternate framework implementation is published in this React scope.

### Flozio fit

- **Candidate:** searchable project/resource/user picker when the actual choice list can be supplied and selection state matters.
- **Conditional:** prefer single select for constrained metadata; use removable chips for a modest multiple selection. Virtualize only large lists; remote filtering needs real endpoint, cancellation, empty/loading/error states, and honest results. Preserve keyboard access to clear selection.
- **Reject:** arbitrary text capture or a command palette without adapting the select semantics; this is collection selection, not a general search box.
- Tags: autocomplete, searchable-select, collection, filtering, async-search, multi-select, chips, virtualization, form-field, keyboard-navigation, popover, reduced-motion-gap.

No live/browser verification was performed.

## AlertDialog â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the compound implementation, alert-dialog variant map and CSS, Storybook stories, official docs/API/accessibility notes, and `useOverlayExitHold` helper used to manage close animation lifecycle. Source and docs hashes are in `catalog.json`.

### Appearance, placement, and sizing

This is a modal confirmation surface built from trigger, full-viewport backdrop, positioning container, and a dialog with optional close button, status icon, heading, body, and action footer. The dialog is a rounded, overlay-colored card with shadow and clipped corners. Width presets are xs/sm/md/lg; cover fills the available height and width. The default `auto` placement is bottom-aligned on smaller screens and centered at the `sm` breakpoint. Explicit top/center/bottom placements are available. The body scrolls independently with contained overscroll and touch momentum, while the footer remains separate.

Backdrop styles are opaque by default, transparent, or blurred. The blur style disables backdrop-filter on coarse/no-hover pointers while preserving the dim scrim to avoid expensive mobile GPU filtering. Status icons default to danger and support default/accent/success/warning/danger; status changes the icon tile palette.

### Trigger, dismissal, and state

- Root composes React Aria `DialogTrigger`; the stock trigger can be a HeroUI Button. `AlertDialog.Trigger` supports a custom visual child through React Aria Pressable and a div with `role="button"`.
- Backdrop defaults `isDismissable=false` and `isKeyboardDismissDisabled=true`, requiring an explicit action. These can be changed. Escape is therefore disabled unless enabled; outside click does not dismiss by default. Backdrop stops click propagation before invoking a supplied handler.
- State may be uncontrolled through DialogTrigger, controlled with `isOpen`/`onOpenChange`, or driven with `useOverlayState` (`open`, `close`, `toggle`, `setOpen`). CloseTrigger and action buttons assigned `slot="close"` close through React Aria. Dialog render props expose `close()` so callers can validate or perform work before closing.
- The Dialog explicitly sets `role="alertdialog"`; its Heading uses React Aria Heading with `slot="title"`. The library documents focus trapping, tab cycling, screen-reader semantics, scroll lock, and explicit-action defaults as part of the underlying React Aria overlay pattern.

### Motion and lifecycle

- Backdrop fades in over 150ms and out over 100ms. Container enters over 250ms with a placement-specific 105% translation/scale keyframe and exits over 100ms. `auto` uses a vertical entry direction that changes at `sm`; top, center, and bottom have separate names. All are CSS animations triggered by React Aria `data-entering` / `data-exiting` state; no looping or idle work.
- `motion-reduce:animate-none` disables entry and exit animations. The trigger has a 250ms press transform and 150ms background/shadow transitions, also removed for reduced motion.
- `useOverlayExitHold` observes active CSSAnimation instances, waits for their `finished` promises, and holds the overlay until the exit animation is actually running. If the browser reports no running animation yet, it checks next frame and listens for animation end/cancel, with a duration-plus-50ms timeout fallback. It pins opacity before synchronously releasing the hold to prevent a flash. If computed duration is zero (including reduced motion/no stylesheet animation), it releases immediately. Cleanup removes listeners and clears timers/RAF; reopening restores opacity it had pinned.
- No custom drag behavior or component-owned gesture exists. The example portal can target a custom element; its stacking context and clipping are the consumer's responsibility.

### Examples and variants compared

The docs and stories cover default dangerous confirmation; all five icon statuses; auto/top/center/bottom placement; xs/sm/md/lg/cover sizing; controlled React state and `useOverlayState`; custom icon and custom trigger; opaque/transparent/blur backdrops; outside/keyboard dismissal behavior; `slot="close"` and render-prop close methods; two custom enter/exit motion recipes (kinematic scale and fluid slide); and a custom portal. Those animation recipes are custom class overrides, not built-in variants. The blur backdrop has the coarse-pointer override described above. Multiple statuses/sizes/placements share the same implementation and styling system.

### Dependencies, constraints, and fit

- Core: React, React DOM (`flushSync` for exit lifecycle), `@react-aria/utils` (`mergeRefs`), `react-aria-components` Dialog/Modal/Pressable primitives, `@heroui/styles`, HeroUI CloseButton and icons, and shared overlay helper.
- **Candidate:** a genuinely consequential confirmation such as deleting a resource or discarding unsaved work, where the user must choose a clear cancel/confirm action.
- **Conditional:** provide a descriptive heading and consequence-focused body; keep a safe cancel action available; leave dismissal disabled for destructive confirmation unless the workflow deliberately supports it. Large body content scrolls inside the dialog.
- **Reject:** routine informational notices or lightweight confirmations; use Alert or a standard dialog appropriate to the task instead.
- Tags: alert-dialog, confirmation, destructive-action, modal, overlay, focus-trap, keyboard, controlled-state, bottom-sheet-mobile, reduced-motion, responsive-placement.

No live/browser verification was performed.

## Alert â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected `alert.tsx`, its compound export, Storybook composition, `alertVariants`, `alert.css`, and the official Alert docs/API. Exact source and docs hashes are recorded in `catalog.json`.

### Rendered form and statuses

A static horizontal surface card with a left indicator and a vertical content column. The content supports title and description; callers can also place buttons or other content in either the content slot or as root siblings. It has a rounded-3xl-limited shape, surface background, padding, and surface shadow. Status variants are default, accent, success, warning, and danger. They retain the same layout/background and change title/indicator foreground token; the default icon is info for default/accent and status-specific success, warning, or danger for the other statuses. A supplied indicator child replaces the default icon.

### Behavior and semantics

- The base component has no interaction, state, timer, animation, or dismiss behavior. CloseButton is a separately composed component in one story; Alert itself does not own its state.
- Root and slots are generic DOM wrappers. The root defaults to a `div`; title to a `p`; description to a `span`. The implementation does not add `role`, `aria-live`, or an announcement policy. A consumer needing an announced status/error must choose the appropriate semantics for its real workflow.
- `status` defaults to `default`; the rest of each slot's props, class, and children are passed through. Custom indicators are caller-provided.
- The component wraps its subtree in a default SurfaceContext so nested HeroUI components use on-surface contrast.
- There is no reduced-motion branch because this static component has no motion. It is responsive through normal layout; the Storybook example positions actions beneath content on small viewports and at the row end from `sm` upward.

### Examples and flavor comparison

Storybook's single composed story demonstrates all five statuses, action buttons, status-specific button variants, details/list content, success without description, a custom Spinner indicator, closability via CloseButton, and an alert with no close button. The public docs provide a basic preview and Tailwind/global CSS customization. These are composition/style variations over one static implementation, not alternate source flavors. Story copy and sample amounts/events are fictional and must not be used as Flozio claims.

### Dependencies, fit, and limits

- Core dependencies: React, `@heroui/styles`, `tailwind-variants`, and HeroUI's shared SurfaceContext and icon components. Story examples use Button, CloseButton, and Spinner from HeroUI.
- **Candidate:** a persistent inline notice explaining a real Flozio state, such as saved progress or a workflow issue, with a clear next action when needed.
- **Conditional:** map status only to truthful state and add announcement semantics at the application layer where required. Long details and interactive controls should remain understandable at narrow widths.
- **Reject:** transient toasts or modal-level urgent alerts; use components designed for those behaviors instead.
- Tags: alert, inline-notice, status, feedback, success, warning, error, action, static, responsive-layout.

No live/browser verification was performed.

## Accordion â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected `packages/react/src/components/accordion/accordion.tsx`, its Storybook stories, `packages/styles/src/components/accordion/accordion.styles.ts`, compiled `packages/styles/components/accordion.css`, and the official Accordion MDX page.

### Rendered form and variants

This is a compound list of disclosure rows. Each row has a heading/trigger, a trailing chevron indicator, and an expandable panel containing a padded body. Thin separators sit between items, except after the last item. The `surface` variant adds a rounded surface background, inset separator lines, first/last-row corner treatment, and context for readable on-surface colors. `hideSeparator` removes row lines. These are CSS/source descriptions; no live capture was run.

### State and motion

- The root wraps React Aria `DisclosureGroup`; each item wraps `Disclosure`, the heading wraps `Heading`, the trigger wraps a React Aria `Button`, and the panel wraps `DisclosurePanel`. Multiple expansion, controlled expanded keys, item IDs, disabled state, and focus/keyboard behavior are delegated through those primitives.
- `allowsMultipleExpanded` defaults to false. It can be set true; the root also accepts controlled `expandedKeys` / `onExpandedChange` or `defaultExpandedKeys`. Items support their own ID, disabled state, default/controlled expansion, and callback.
- Expanded state drives `data-expanded`. The panel animates height from the disclosure panel's `--disclosure-panel-height` and opacity over 200ms (height uses `ease-out-quad`; opacity uses `ease-out`). Collapsed opacity is 0 and the panel clips overflow. The indicator rotates 180 degrees when expanded, with a 250ms transition.
- `motion-reduce:transition-none` disables transitions for panel, indicator, and trigger. State still changes; there is no repeated or autonomous motion.
- Trigger hover is limited to `@media (hover: hover)`; expanded rows suppress the hover fill. Focus and disabled states use shared utilities. No drag or custom touch gesture is implemented.
- `variant="surface"` wraps the contents in `SurfaceContext`; the docs explain this supplies contrast-aware nested colors.

### Props, examples, and limits

- Root: `allowsMultipleExpanded=false`, `defaultExpandedKeys`, `expandedKeys`, `onExpandedChange`, `isDisabled=false`, `variant` (`default` or `surface`), `hideSeparator=false`, `className`, children/render props. Item: ID, disabled, default/controlled expanded state, callback, children/render. Trigger accepts press and render behavior; Indicator accepts a custom icon child; Panel/Body accept content, class, and render props.
- Official variants compared: basic; surface; no separators; multiple expanded; disabled root; controlled keys; custom indicator; render function; grouped FAQ layout; Tailwind class overrides; global CSS overrides. Storybook adds default/multiple, surface, custom FAQ, and no-separator stories. These are configurations of one implementation, not different source flavors.
- Example icons use `@iconify/react` and Gravity UI icon names; icons/content are consumer-supplied. FAQ sample text is fictional demo content, not Flozio facts.
- It relies on `react-aria-components`, React, `@heroui/styles`, and `tailwind-variants`. The surface variant relies on HeroUI's Surface context.

### Flozio fit

- **Candidate:** compact, independently expandable explanations in a real onboarding, feature detail, or FAQ area.
- **Conditional:** use it when readers benefit from opening answers in place; avoid placing long, essential sequential workflows behind collapsed panels. Keep headings descriptive and item IDs stable when controlling expansion.
- **Reject:** decorative FAQ rows without actual answer content.
- Tags: accordion, disclosure, FAQ, expandable-content, onboarding, product-detail, keyboard-navigation, controlled-state, reduced-motion, surface-variant.

### Evidence and hashes

Implementation, story, docs, variant map, and CSS SHA-256 hashes are recorded on the Accordion catalog row. No live/browser verification was performed.

## Button â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the component, ButtonGroup context, `buttonVariants`, compiled component CSS, Storybook stories, and official docs examples. Exact hashes are in `catalog.json`. The pinned package source is React 19 / React Aria Components with Tailwind CSS v4 styles.

### Rendered form

The root renders a semantic React Aria button: a compact inline-flex control with centered content, rounded pill shape, optional icons, and responsive sizing. The default is a medium primary button. Variants use theme tokens: primary accent, secondary/default, tertiary/default, transparent ghost, bordered outline, danger, and soft danger. Small/medium/large and full-width variants are available. Icon-only buttons become square and require an accessible name.

The stylesheet sets default height to 40px and 36px at `md`; small uses 36px and 32px at `md`; large uses 44px and 40px at `md`. Default icons are 20px and then 16px at `sm`; small buttons use 16px icons. These are direct CSS utility values, not live measurements.

### States and motion

- Interaction and semantic press behavior are delegated to `react-aria-components/Button`. The wrapper adds no timer, mount effect, loop, or autonomous animation.
- Hover changes the background only in `@media (hover: hover)`, keyed by `:hover` or `data-hovered`.
- Active/pressed state changes to the pressed background token and scales to 0.97; small scales to 0.98 and large to 0.96. Transform transitions for 250ms; background and shadow transition for 100ms.
- `motion-reduce:transition-none` removes transitions under reduced motion; state feedback remains.
- Focus-visible, disabled, and pending states use shared `status-focused`, `status-disabled`, and `status-pending` utilities. Those utilities were not separately evaluated here.
- No component-specific drag or touch path exists. React Aria supplies keyboard/focus behavior; this was inferred from the wrapper's primitive, not runtime exercised.

### API and group behavior

- Style props: `variant` defaults to `primary` (`secondary`, `tertiary`, `outline`, `ghost`, `danger`, `danger-soft`); `size` defaults to `md` (`sm`, `lg`); `fullWidth=false`; `isIconOnly=false`.
- Remaining props are inherited from React Aria Button: including `isDisabled`, `isPending`, `onPress`, `slot`, `style`, `render`, and press-state render props.
- A direct valid child of ButtonGroup is cloned with a private marker and may inherit `size`, `variant`, `isDisabled`, and `fullWidth`. Explicit child values win; nullish child values fall back to the group. Nested descendants do not receive the marker.
- The example's loading-state timeout is local demo state; the production component does not start or stop pending state itself.

### Published example flavors compared

Basic; seven visual variants; three sizes; leading icons; icon-only controls; pending/loading with Spinner; locally timed loading state; full-width; disabled; social-provider icons; custom render function; Tailwind-Variants extension; third-party ripple composition; component Tailwind override; global CSS override. These are example configurations over one implementation and one style map, not separate component source flavors. The ripple requires external `m3-ripple` and its stylesheet; icon examples import `@gravity-ui/icons` or `@iconify/react`.

### Fit for Flozio

- **Candidate:** real form submission, upload, navigation, or workflow action. Use primary for the main action, secondary/outline for lower emphasis, and danger only for destructive actions.
- **Conditional:** icon-only needs an accessible name; pending must correspond to an actual operation. Ripple is optional and should only be used when it supports the interaction.
- **Reject:** a button is an interaction control, not a hero visual or a substitute for an end-to-end workflow.
- Tags: button, action, form, navigation, primary-action, secondary-action, destructive-action, icon-button, loading-state, pressed-feedback, keyboard-focus, reduced-motion, React-Aria.

No live/browser verification was performed.

## ComboBox â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the component implementation and compound exports, React Aria primitive wiring, style variants, compiled CSS, all 24 official demo modules, Storybook composition, and the official docs/API. Source and demo SHA-256 hashes are recorded on the catalog row.

### Appearance and behavior

A compact field pairs an editable text input with a trailing chevron. Opening it reveals an anchored, surface-colored listbox whose width follows the trigger, with scrolling options, optional group headings/separators, descriptions, and selection indicators. The trigger icon rotates 180 degrees. Popover entry is a 150ms placement-aware scale/translation; exit is 100ms and coordinated by the shared exit-hold helper. There is no autonomous animation or custom gesture. The chevron transition respects reduced motion; this component's popover animation rules do not define their own reduced-motion override.

The wrapper composes React Aria's ComboBox, state context, value, popover, button, and group primitives. React Aria owns editable-combobox semantics, focus/keyboard navigation, selection, list filtering defaults, and validation behavior. The HeroUI root defaults `menuTrigger` to `focus`; `input` and `manual` are also documented. It supports controlled/uncontrolled selected keys and input text, custom filtering, disabled keys, read-only, empty collections, required state, native/ARIA validation, custom values, and form submission as key (default) or text. Multiple mode must be set on both ComboBox and its nested ListBox; `ComboBox.Value` can render the selected values.

`InputGroup` extracts valid React element children, treats the last valid element as the trigger, and injects earlier valid element siblings into the visual input group. This explains the official anatomy (`Input` followed by `ComboBox.Trigger`) and is a composition constraint: arbitrary text or an unexpected child order is not a safe substitute.

### Published flavors compared

All documented forms were compared: default, full-width, descriptions, required and disabled states, disabled options, sectioned options, controlled selection, controlled input text, paginated async loading, default selected key, arbitrary custom value, custom indicator, custom rendered value, custom filtering, root render function, all three menu triggers, key/text form values, native versus ARIA validation, custom validation, read-only, multiple selection, and the lower-emphasis `secondary` variant on Surface. Tailwind/global CSS customization is documented. These are one implementation with composition/configuration variants, not separate source flavors.

The async demo uses `useAsyncList`, a public SWAPI request, cursor pagination, an empty state, and a load-more spinner. Its endpoint and sample dataset are illustrative; a product integration needs its own data source and error policy. Icons/options/descriptions in examples are caller-composed content.

### Dependencies, limits, and Flozio fit

- Core: React, `react-aria-components`, HeroUI styles/Tailwind Variants, HeroUI's shared popover exit helper. Typical compositions also use HeroUI Input, Label, ListBox, Description, FieldError, and Surface. The async example adds `@react-stately/data`.
- **Candidate:** searchable selectors for real Flozio entities such as workflow templates, integrations, or a long list of known destinations, especially where an editable query is materially faster than scrolling.
- **Conditional:** keep the label and option text descriptive; align multi-selection modes at both levels; decide explicitly whether arbitrary custom input is accepted; use controlled input/selection when coupled to remote data; add endpoint error/loading states beyond the example.
- **Reject:** very short lists where a native/simple select is clearer, or free-form text that must be constrained to known IDs without validation.
- Tags: combo-box, autocomplete, searchable-picker, form-control, filtering, async-search, single-select, multi-select, grouped-options, custom-value, validation, keyboard-navigation, anchored-popover.

No live/browser verification was performed; this is source-grounded analysis, not a claim of observed rendering.

## DateField â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the React Aria wrapper and compound exports; shared DateInputGroup implementation, variants and CSS; the official DateField docs; Storybook; and all 16 published demo modules. Exact hashes are on the catalog row.

### Appearance, input model, and motion

DateField renders a localized segmented date or date-time entry inside a compact, bordered field. The visible group can include a calendar icon prefix and/or decorative suffix, plus an outer label, description, and error message. Each locale-generated segment (month, day, year, hour, etc.) has its own focus/selection highlight; literals and placeholders use muted styling. The group is horizontally scrollable when its segment string exceeds the available width. `primary` is the default group treatment with field shadow; `secondary` removes the shadow and uses a lower-emphasis surface fill.

This is direct segment editing, not a calendar popup. React Aria DateField provides locale-sensitive segment order, keyboard editing, value interpretation, focus, and validation semantics. The HeroUI DateField root adds a minimal vertical field wrapper and `fullWidth`; the shared DateInputGroup supplies most of the input visual style. There is no component-specific motion. The group transitions its background, border, and shadow over 150ms and turns those transitions off under reduced motion.

Values use `DateValue` types from `@internationalized/date` (such as `CalendarDate`, `CalendarDateTime`, or `ZonedDateTime`), not JavaScript `Date`. The root supports controlled/uncontrolled values, placeholder value, min/max, per-date unavailable callback, custom validation, required/invalid, disabled/read-only, native or ARIA validation, form `name` (serialized as ISO 8601), locale-granularity, 12/24 hour cycle, timezone display, forced leading zeros, focus-on-mount, and a custom root render function. The docs specify day granularity for date values and minute for date-time values unless overridden.

The compound `DateField.Group`, `Input`, and `Segment` share implementations with the library's time-input group and delegate the proper primitive based on parent context. `Prefix` and `Suffix` are pointer-events-none decoration. `InputContainer` supports horizontally overflowing grouped inputs, including range composition.

### Published flavors compared

Compared basic date, prefix/suffix/both icon compositions, primary/secondary variants, Surface placement, descriptions, required, disabled (empty and preset), full-width, invalid/error, granularity control for day/hour/minute/second, controlled value with set-today/clear actions, min-date validation, form submission with simulated pending state, root/group/input/label render functions, and Tailwind/global CSS customization. These are composition and configuration flavors of one segmented field implementation. The sample form's 1.5-second timer and sample business rule are demo logic, not built-in component behavior.

### Dependencies, limits, and Flozio fit

- Core: React, `react-aria-components/DateField`, HeroUI styles/Tailwind Variants, and the shared DateInputGroup. Date/time values require `@internationalized/date`; standard forms compose HeroUI Label, Description, FieldError, Form, and Button.
- **Candidate:** scheduling, due dates, or date/time preferences where precise keyboard entry and localized segment order are useful.
- **Conditional:** pair with DatePicker when users also need calendar browsing; use timezone-aware values for appointments that represent a real instant; state bounds and validation clearly; preserve enough width for localized segments.
- **Reject:** free-form date text or a calendar-grid visual. This field is not a calendar and does not display one.
- Tags: date-field, segmented-input, localized-date, date-time, form-field, validation, timezone, granularity, internationalization, keyboard-editing.

No live/browser verification was performed; findings are source-based.

## DatePicker â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the DatePicker implementation and exports, its compiled styles, all 10 official demo modules, Storybook stories, and the docs/API. It composes with the already reviewed DateField and Calendar; relevant source and demo hashes are on the catalog row.

### Appearance, behavior, and motion

DatePicker is an orchestration shell, not a prebuilt date-input panel. The published composition places a localized segmented DateField in a rounded field group, with a calendar-icon button inside the suffix. Activating it opens an anchored, rounded overlay containing caller-composed Calendar navigation, weekday labels, day cells, and an optional year picker. The root also supports alternate compositions through render props and styling slots. A custom trigger indicator can replace the calendar icon.

React Aria DatePicker owns date selection and popup behavior. HeroUI stores open state to track keyboard focus restoration: when a non-modifier key occurs while open, closing schedules focus back to the trigger on the next animation frame. The trigger ref is merged with the caller's ref. Popover defaults below the trigger, wraps content in default Surface context, holds exit through the shared overlay helper, and forwards accessible dialog naming from React Aria's Dialog context without an extra wrapper. Entry is a placement-aware 150ms animation; exit is 100ms. The CSS applies `motion-reduce:transition-none`, but the keyframe animations themselves have no explicit reduced-motion override.

Value APIs use `@internationalized/date` DateValue objects. Controlled/uncontrolled value and open state, min/max bounds, required/invalid/disabled state, form name, and DateField formatting options are available through composition. Under an alternate `I18nProvider` calendar, the UI displays the locale-selected calendar, but `onChange` returns the calendar system associated with the supplied value/default value (Gregorian when neither is provided).

### Published flavors compared

Compared default; disabled; controlled value; min-date/custom validation; format choices for granularity/hour cycle/timezone/leading zeros; simulated form submit/pending; custom trigger indicator; root and nested render functions; locale calendar override; and Tailwind/global CSS examples. Calendar itself has its own navigation and year-picker variants and is separately cataloged. Example form timers and validation rules are local demo code, not built-in DatePicker behavior.

### Dependencies, limits, and Flozio fit

- Core: React, React Aria DatePicker/Button/Popover and dialog/slot contexts, `mergeRefs`, HeroUI styles, shared popover exit helper, DateField, Calendar, Surface, calendar icon, and `@internationalized/date`. Locale override uses React Aria `I18nProvider`.
- **Candidate:** date selection in a scheduling or due-date form where users benefit from both direct segmented entry and a visual calendar.
- **Conditional:** compose every part explicitly, including an accessible Calendar label; pick a timezone-aware value type for instants; set bounds from real workflow rules. Prefer a direct DateField if the popup calendar adds no value.
- **Reject:** a calendar overview or date-range selector; this component selects a single date, while range selection is a different composition.
- Tags: date-picker, calendar-popover, date-input, date-selection, localized-calendar, internationalization, date-field-composition, form-control, validation, keyboard-focus, overlay, year-picker.

No live/browser verification was performed; this is source-based analysis.

## DateRangePicker â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the implementation, compound exports, style map and compiled CSS, docs/API, Storybook, and all 12 official demo modules. It reuses DateField/DateInputGroup and composes RangeCalendar; source and example hashes are cataloged.

### Appearance, behavior, and motion

The standard presentation is a segmented start date and end date in one field group, separated by a muted â€œ - â€ and paired with a calendar trigger. `DateField.InputContainer` makes the two endpoints horizontally scrollable in narrow fields. The trigger opens a rounded anchored overlay containing a caller-composed RangeCalendar with navigation, month grid, and optional year picker. A documented advanced variant adds start/end TimeFields inside the overlay. The library itself supplies the picker shell and range separator, not the calendar layout.

React Aria DateRangePicker handles range values, segment editing, calendar selection, focus, and validation. The wrapper follows DatePicker's keyboard focus restoration behavior and merged trigger refs. `RangeSeparator` is aria-hidden and defaults to â€œ - â€; the default calendar indicator is also aria-hidden and may be replaced. Popover provides default Surface context and accessible dialog labeling. Entry/exit are 150ms/100ms with the shared exit-hold helper. As with DatePicker, a reduced-motion transition utility exists but does not explicitly suppress the keyframe animations.

Values use `@internationalized/date` DateValue endpoints and can be controlled or uncontrolled. Start/end form values have separate names. Bounds, required/invalid/disabled, locale calendar, granularity, hour cycle, timezone, and leading-zero formatting are available. Display locale can differ from value calendar system; the change callback retains the calendar type supplied in the value/defaultValue (Gregorian absent one).

### Published flavors compared

Compared default, disabled, controlled range, min-date/custom validation, format choices, form submission with simulated pending state, custom trigger icon, root/nested render functions, alternate locale calendar, and the `InputContainer` flavor. That last example couples the two date endpoints to independently controlled start/end TimeFields through DateRangePicker render-prop state and expands the popover to fit; this is a composition recipe, not an automatic date-time range feature. Tailwind and global CSS customization are also documented.

### Dependencies, limits, and Flozio fit

- Core: React, React Aria DateRangePicker/Button/Popover, dialog and slot contexts, `mergeRefs`, HeroUI styles and exit-hold helper, shared DateField/DateInputGroup, RangeCalendar, Surface, and `@internationalized/date`. TimeField is needed only for the advanced date-time range example.
- **Candidate:** booking windows, reporting periods, or date-bounded workflow filters where both endpoints matter.
- **Conditional:** include explicit start/end labels or accessible context; explain bounds and timezone assumptions; ensure both endpoints remain reachable in narrow layouts; use the time-range composition only if time-of-day is a real requirement.
- **Reject:** single-date entry; use DatePicker or DateField for that simpler need.
- Tags: date-range-picker, range-calendar, date-range, booking-dates, segmented-input, localized-calendar, form-control, start-end-date, time-range-composition, validation, overlay.

No live/browser verification was performed; findings are source-based.

## Description â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the wrapper, export, slot-readiness helper, style map and compiled CSS, both official demos, and the documentation/API. Hashes are recorded in the catalog.

### Appearance and behavior

A small muted line of supporting text, usually below a form control. It wraps long copy and has no internal state or animation. It renders React Aria `Text` with `slot="description"`, so a parent React Aria/HeroUI field can connect it to the input. A standalone example explicitly connects `id` and `aria-describedby`.

The component forwards text/DOM props and consumer children. It returns `null` during hidden collection-tree rendering when used beneath HeroUI's `FieldSlotsGate` and React Aria has not yet provided the visible description slot; outside that gate it renders normally. This prevents slot-based text from appearing in hidden collection construction.

### Published flavors, dependencies, and fit

The two examples cover basic email guidance and class customization. Docs also show direct composition with TextField and a global CSS override. They are styling/context variants of one static primitive. Dependencies are React, React Aria Text, HeroUI styles/Tailwind Variants, and the shared slot-readiness hook.

- **Candidate:** concise, actionable input guidance such as format requirements, consequences, or a short hint.
- **Conditional:** associate explicit standalone text with `aria-describedby`; do not put essential instructions in small muted text; make sure invalid-state styling does not hide information users still need.
- **Reject:** dynamic success/error announcements or a field-control replacement; use suitable status/error semantics and the actual input component.
- Tags: description, helper-text, form-guidance, supporting-copy, React-Aria-Text, static-content, form-accessibility.

No live/browser verification was performed.

## Disclosure â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the compound implementation/exports, React Aria wiring, style map and CSS, official docs, both demos, and Storybook examples. Source hashes are cataloged.

### Appearance and behavior

A single collapsible panel with a trigger row, optional semantic heading wrapper, trailing chevron, and padded body. The trigger's layout and content are caller supplied; examples style it as a button-like row for a QR preview or product details. The panel animates measured height and opacity as it expands; the chevron rotates 180 degrees. Both transitions turn off for reduced-motion preferences. There is no autonomous motion or gesture.

React Aria Disclosure, Heading, Button, and DisclosurePanel provide the state, trigger semantics, expansion behavior, focus, and keyboard handling. State may be controlled with `isExpanded`/`onExpandedChange`, and `isDisabled` is supported. `Disclosure.Trigger` sets the React Aria trigger slot and accepts button props/render content. The indicator defaults to a HeroUI chevron; a valid React element child is cloned and receives the expanded state and slot styling. `Disclosure.Body` adds a body wrapper plus an inner customization container.

### Published flavors, dependencies, and Flozio fit

Compared controlled basic QR preview, product-detail disclosure, render functions on root/content, and Tailwind/global styling examples. They share one single-disclosure implementation. The QR image and product facts are example content, not component behavior. Dependencies are React, React Aria Disclosure/Heading/Button, HeroUI styles/Tailwind Variants, and HeroUI's shared icon/DOM utilities.

- **Candidate:** optional supporting detail that can stay collapsed until needed, such as a short feature explanation or secondary product metadata.
- **Conditional:** keep the trigger label explicit and avoid hiding information required to complete the primary workflow; manage sibling expansion yourself when only one panel should be open.
- **Reject:** a multi-item FAQ/accordion with group-level expansion rules; use Accordion for that pattern.
- Tags: disclosure, expandable-panel, collapsible-content, product-details, onboarding, keyboard, reduced-motion, controlled-state.

No live/browser verification was performed.

## DisclosureGroup â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected implementation, exports, bundled `useDisclosureGroupNavigation` hook, style/CSS, docs, both demos, and Storybook examples. Hashes are on the catalog record.

### Appearance and behavior

DisclosureGroup is a full-width coordination wrapper with no visible panel/card design of its own. Child Disclosure items, headings, buttons, separators, and active styling create the visual composition. The group uses CSS layout/style containment. Child panels supply the actual expansion motion and reduced-motion behavior.

React Aria DisclosureGroup coordinates child expanded keys, disabled state, and single-versus-multiple expansion (multiple is false by default). The group can be controlled with `expandedKeys`/`onExpandedChange` or initialized with `defaultExpandedKeys`. HeroUI also exports `useDisclosureGroupNavigation` for external Previous/Next controls. It accepts controlled expanded keys and a caller-maintained ordered `itemIds`, then returns current index, disabled states, and change handlers. In single mode it replaces the selected key; in multiple mode it adds the target without collapsing existing keys. If multiple items are expanded, the helper navigates relative to the first expanded ID in the supplied list.

### Published flavors, dependencies, and Flozio fit

Compared the basic coordinated group, controlled expansion with external next/previous controls, multiple-expansion behavior, and CSS customization. Examples compose QR preview/download disclosures and separators; those content details are illustrative. Dependencies: React, React Aria DisclosureGroup, HeroUI styles, Disclosure children, and the optional navigation hook.

- **Candidate:** a set of related expandable sections where the product needs a single-open or multiple-open rule, or explicit external navigation between steps.
- **Conditional:** assign stable unique IDs and keep item order synchronized with the rendered children; do not expect the helper to discover items or add arrow-key navigation; style the child disclosures explicitly.
- **Reject:** a standalone visible accordion treatment without styling work; use the more fully designed Accordion if its visual language fits.
- Tags: disclosure-group, coordinated-expansion, single-open, multiple-open, external-navigation, controlled-state, layout-containment.

No live/browser verification was performed.

## Drawer â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected compound source and exports, drag-target utility, style variants/CSS, all nine demos, Storybook, and docs/API. Hashes are recorded on the catalog row.

### Appearance, behavior, and motion

A modal panel slides from one viewport edge. Bottom/top placement spans the viewport width and caps panel height at 85vh, rounding the exposed edge. Left/right placements fill viewport height and are 20rem wide (24rem at `sm`), capped at 85vw. A fixed backdrop can be opaque (default), blurred, or transparent. The dialog composes optional handle and close button, header/title, vertically scrollable body, and footer actions.

React Aria DialogTrigger/ModalOverlay/Modal/Dialog/Button provide modal semantics, focus behavior, and close slots. The root may own trigger state or receive `useOverlayState`; alternatively Backdrop accepts controlled open props. Outside click and drag dismissal default on; `isDismissable=false` disables both, while Escape dismissal has its own switch. Buttons using `slot="close"` and `Drawer.CloseTrigger` close the panel.

Backdrop fades in 250ms/out 200ms; panel slides in 250ms/out 200ms, all disabled for reduced motion. On coarse-pointer devices, the blur variant removes `backdrop-filter` but keeps the dim scrim. Custom drag begins only after an 8px move and only from handle/header/footer-owned space; inputs, buttons, links, selects, body, and nested drawer targets are excluded. A drag dismisses if it crosses 30% of panel dimension or a 0.5px/ms flick velocity; otherwise it snaps back in 300ms. Body uses vertical pan behavior and native scroll to avoid fighting the drag gesture.

### Published flavors compared

Compared four placements, three backdrop treatments, non-dismissable mode, scrollable long content, controlled state via React state or useOverlayState, form editing, navigation content, close/handle/footer compositions, and styling examples. These reuse one modal drawer system; navigation or form content is caller-built.

### Dependencies, limits, and Flozio fit

- Core: React, React Aria DialogTrigger/Button/ModalOverlay/Modal/Dialog, `mergeProps`, HeroUI styles, optional `useOverlayState`, CloseButton/Surface, and drag-target helper.
- **Candidate:** focused edit forms or secondary navigation where users need to keep page context while viewing a panel; bottom placement for compact/mobile workflows, side placement for wider editing tasks.
- **Conditional:** give the modal a meaningful heading/name and clear close path; put overflow in Drawer.Body; disable drag/outside close when accidental dismissal would lose important work; respect the coarse-pointer blur fallback.
- **Reject:** non-modal supplemental inline content or a long multi-step route better represented as a page.
- Tags: drawer, modal-sheet, side-panel, bottom-sheet, mobile-workflow, form-panel, navigation, drag-to-dismiss, overlay, focus-trap, responsive-placement, reduced-motion.

No live/browser verification was performed.

## Dropdown â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected wrapper/compound exports, MenuItem and MenuSection integrations, styles/CSS, all 17 demos, Storybook and docs. Exact source and demo hashes are cataloged.

### Appearance and behavior

A trigger button opens a compact, rounded, scrollable popover menu with grouped action rows. Compositions support icons, descriptions, disabled rows, separators, selection indicators, shortcut badges and nested submenus. Nested submenus reuse the same popover/menu primitives, anchored to their own trigger. The popover enforces a practical mobile width floor while capping its width to the viewport.

React Aria MenuTrigger/Menu/Popover/SubmenuTrigger provide menu semantics, keyboard navigation, focus handling, action dispatch, and selection state. The root accepts React Aria trigger behavior including `trigger="longPress"`; menu supports single/multiple selection, controlled selected keys, disabled keys, sections and `onAction`. HeroUI items/sections/indicators wrap the shared MenuItem and MenuSection components. The popover supplies default Surface context and each nested submenu owns its own exit-hold state.

Entry uses a 150ms placement-aware scale/translation; exit is 100ms. On coarse-pointer devices, HeroUI skips entry motion and makes the placed popover visible because React Aria's delayed keyboard check can otherwise keep the menu hidden long enough for another touch to close it. The custom exit helper reveals a clipped/masked overlay before exit. Trigger press transitions respect reduced motion; the popover keyframe animation does not have an explicit reduced-motion override.

### Published flavors compared

Compared icons, descriptions, disabled items, sections/separators, single and multiple selection, controlled selection, externally controlled open state, custom selected indicator, section-level selection, keyboard shortcuts, nested and custom-indicator submenus, custom trigger, long-press trigger, and CSS customization. These are variants/compositions over the same menu system. Item IDs/text values, visual content, and action callbacks come from the consumer.

### Dependencies, limits, and Flozio fit

- Core: React, React Aria Menu primitives and collection/selection APIs, HeroUI styles, shared MenuItem/MenuSection/Surface, and shared popover exit helper.
- **Candidate:** compact contextual actions for a record, workflow step, or settings area; nested actions when there is a real hierarchy.
- **Conditional:** label the trigger, give collection items stable IDs and text values, avoid over-nesting, and reserve selection mode for persistent choices rather than one-time actions. Touch devices intentionally omit entry animation.
- **Reject:** primary navigation or a complex multi-step flow; use navigation structures or a dedicated panel instead.
- Tags: dropdown, action-menu, context-menu, menu, submenu, selection, keyboard-shortcuts, long-press, popover, keyboard-navigation, touch.

No live/browser verification was performed.

## ErrorMessage â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected wrapper/export, shared slot-readiness helper, style/CSS, both demos, and the official docs/API. Hashes are recorded in the catalog.

### Appearance and behavior

A compact danger-colored line of error text, intended for non-form collection widgets such as TagGroup or Calendar. It wraps long content. Opacity and height transition as the owning component exposes or hides the message; transitions are disabled for reduced motion.

It is a low-level React Aria `Text` with `slot="errorMessage"`. The parent owns invalid state and the error copy. HeroUI's shared `useHasTextSlot` guard suppresses the element during hidden collection-tree construction when the visible error slot is not yet available under `FieldSlotsGate`. It does not compute invalidity, submit forms, or provide a standalone live-announcement policy.

### Published flavors, dependencies, and fit

The two demos show a required multi-select TagGroup error when no tags are selected, plus class customization; docs show a global CSS override. The example's selection count/state is application logic. Dependencies: React, React Aria Text, HeroUI styles/Tailwind Variants, and the shared slot-readiness hook.

- **Candidate:** an error explanation for a non-form collection or selection widget with explicit invalid state.
- **Conditional:** use FieldError for form controls; let the parent connect and reveal the error appropriately. Do not assume the message itself calculates or announces errors.
- **Reject:** general warning/notice copy or field validation without a field-aware integration.
- Tags: error-message, collection-validation, non-form-error, TagGroup, danger-text, accessibility, React-Aria-slot.

The docs describe the base class as truncating text, but the inspected CSS wraps long words and does not apply truncation. No live/browser verification was performed.

## FieldError â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected wrapper/exports, styles, docs/API, both demos, and field-level usage in checkbox/toggle stories. Hashes are recorded in the catalog.

### Appearance and behavior

Compact danger-colored error copy beneath a form control. Its CSS transitions opacity over 150ms and height over 350ms; reduced-motion disables both. Checkbox, Switch, and Radio selectors force the message into static, always-visible muted text because collapsing its height breaks their stacked layout. Long words wrap.

The wrapper renders React Aria FieldError, which can display static content or a render function over the parent validation result. The parent field supplies validation and association. The HeroUI wrapper assigns `data-visible` and forwards props; the stylesheet expands and fades the message when that attribute is present. This source detail appears to conflict with the docs' claim that the error only appears when the parent is invalid, because the wrapper sets the attribute unconditionally before the prop spread. Exact internal behavior depends on React Aria FieldError's own rendering and is not in this isolated source snapshot, so treat conditional visibility as something to confirm at integration if it matters.

### Published flavors, dependencies, and fit

Compared basic minimum-length validation, dynamic validation render function, custom validation, multiple errors, customization, and toggle-field usage. The component itself does not validate; application state or React Aria field validation supplies the errors. Dependencies: React, React Aria FieldError, HeroUI styles/Tailwind Variants, and a parent validation context.

- **Candidate:** a concise validation message attached to an invalid form field.
- **Conditional:** associate it through the parent field, preserve enough space for the message, and ensure the field actually controls invalidity. For toggle/radio groups, the source intentionally changes the styling to static muted text.
- **Reject:** non-form collection error copy; use ErrorMessage for that case.
- Tags: field-error, form-validation, error-copy, React-Aria-FieldError, reduced-motion, checkbox-error.

The docs say long messages truncate with ellipsis, but the inspected CSS wraps long words and contains no truncation utility. No live/browser verification was performed.

## Fieldset â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected polymorphic root and compound exports, React Aria disabled-context forwarding, style map/CSS, four demos, Storybook, and official docs. Hashes are in the catalog.

### Appearance and behavior

A semantic native `fieldset` arranged as a vertical flex stack, with native `legend`, optional group wrapper for related fields, and action row. The base design is intentionally minimal; borders, backgrounds, card styling and grid arrangements are supplied by the consumer. FieldGroup defaults to full width and vertical field spacing; Actions aligns controls horizontally.

When `disabled` is true, the native fieldset handles native form controls, and HeroUI additionally sets `data-disabled` and provides React Aria disabled context to Button, CheckboxGroup, Link, RadioGroup, Slider, ToggleButton and ToggleButtonGroup. This bridges the native fieldset behavior to React Aria controls that render as non-native wrappers or whose internal disabled render state would otherwise remain false. It does not own validation or form submission.

### Published flavors, dependencies, and Flozio fit

Compared profile settings form, Surface placement, Tailwind and global CSS customization. The profile example combines TextField/TextArea, validation, Description, FieldError, submit and reset buttons; those form behaviors come from the composed controls and Form. Dependencies are React, React Aria Provider/control contexts, HeroUI styles, and DOM/render utilities.

- **Candidate:** group related controls under a programmatic legend, such as a profile section or a set of workflow preferences.
- **Conditional:** preserve the native fieldset/legend semantics when rendering polymorphically; check disabled propagation for custom controls that do not consume one of the supplied contexts; style it explicitly if it needs to read as a card.
- **Reject:** a decorative container around unrelated content.
- Tags: fieldset, form-group, semantic-grouping, legend, disabled-controls, form-layout, accessibility.

No live/browser verification was performed.

## Form â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the wrapper/export, official docs/API, all three demos, and compositions with field controls. This component has no styles file; source and demo hashes are cataloged.

### Appearance and behavior

A native `<form>` element with no HeroUI BEM class or visual styling. The consumer supplies layout, gaps, surface/background and width through `className` or app CSS. Nested controls supply their own appearance.

The implementation directly forwards props to React Aria Form. Form delegates validation context, native/ARIA validation behavior, server `validationErrors`, submit/reset events, and invalid-focus management to React Aria. Consumers can use native `action`/`method` or handle `onSubmit`; the example reads `FormData` after preventing default. The wrapper itself does not submit data to an API or serialize it beyond native form behavior.

### Published flavors, dependencies, and fit

Compared the basic validated email/password form, custom `render` element, and CSS customization. The example's regex, length and password rules are application validators. Dependencies: React and React Aria Form; actual validation features depend on React Aria field controls inside it.

- **Candidate:** a real submission/reset boundary for related inputs with validation and form data.
- **Conditional:** provide styling and semantic labels; choose native versus ARIA validation behavior intentionally; handle server errors through the documented validation map or application state.
- **Reject:** a visual form card by itself; this wrapper does not create layout or input styling.
- Tags: form, native-form, validation-context, submission, FormData, reset, server-validation, React-Aria.

No live/browser verification was performed.

## Input â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected React Aria wrapper, exports, context-based variant resolution, variant map/CSS, all six demos, and official docs/API. Hashes are cataloged.

### Appearance and behavior

A rounded single-line input with field fill, border, placeholder, and inset shadow. Primary is the default; secondary removes the shadow and uses default/surface tokens. Full-width is optional. Hover, focus, invalid, disabled, and browser autofill states are styled. The input can render standard native types such as email, number, and password.

The root wraps React Aria Input and accepts its HTML/input state props. Styling variant resolves in this order: explicit `variant`, inherited TextField variant, then inherited ComboBox variant. `fullWidth` and HeroUI styles are applied by the wrapper. Controlled and uncontrolled values work through the React Aria primitive. The browser-autofill rule paints an immediate inset cover over the user agent's autofill fill and uses an extremely long background transition to prevent the UA highlight fading through; it is a paint workaround, not a visual effect.

### Published flavors, dependencies, and Flozio fit

Compared primary/secondary, surface, full width, email/number/password types, controlled value, and CSS customization. These are a single input primitive. It does not create a label or field-level validation by itself. Dependencies: React, React Aria Input, HeroUI styles/Tailwind Variants, and optional TextField/ComboBox variant context.

- **Candidate:** a standard single-line field within a real form.
- **Conditional:** compose a visible Label and TextField for validation/description/error association; explicitly set `secondary` on surfaces where appropriate; use semantic types and autocomplete hints.
- **Reject:** multiline copy or segmented date/time entry; use TextArea or the relevant date/time field.
- Tags: input, text-input, form-control, email, password, number, controlled-input, autofill, validation, focus-ring, surface-variant.

No live/browser verification was performed.

## InputGroup â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected implementation/exports, style map/CSS, all 19 demos, Storybook stories and docs/API. Source/example hashes are cataloged.

### Appearance and behavior

A single bordered field shell that unifies a text input or textarea with optional prefix and suffix content. Common compositions add currency/protocol text, icons, copy or password buttons, spinner, badge, or keyboard-shortcut badge. Prefix/suffix dividers align flush with the outer shell. Focus, hover and invalid states live on the group; TextArea makes the group auto-height and aligns affixes at the top. Primary has a shadow; secondary is lower-emphasis and inherits from TextField unless overridden.

React Aria Group wraps React Aria Input/TextArea. A click anywhere outside a descendant `<input>` focuses the first `input` under the group, then calls the consumer `onClick`. The implementation uses `querySelector("input")`; despite supporting `InputGroup.TextArea`, it does not focus a textarea when the user clicks an affix in a textarea-only group. The autofill CSS maintains one background across input and affixes with a clipped inset fill and long UA-paint workaround. Field transitions are 150ms and honor reduced motion.

### Published flavors compared

Compared primary/secondary, Surface, loading suffix, required/disabled/full-width, text and icon prefixes/suffixes, combined icons/text, copy button, icon plus copy, password visibility toggle, Kbd suffix, badge, invalid state, and multiline textarea with prefix. They are caller compositions over the same input-group shell; copy/password/loading behavior is not supplied by InputGroup itself.

### Dependencies, limits, and Flozio fit

- Core: React Aria Group/Input/TextArea, HeroUI styles/Tailwind Variants and TextField variant context. Examples compose HeroUI Button, Spinner, Badge/Chip and Kbd plus icons.
- **Candidate:** cohesive inputs for units, URL prefixes, password reveal, or a relevant inline action such as copy.
- **Conditional:** label interactive suffix controls and make their behavior explicit; test the focus helper for any composite suffix; use TextField for validation and description; workaround textarea click-to-focus gap if needed.
- **Reject:** merely decorative affixes with no semantic value or a second action that competes with the input's main purpose.
- Tags: input-group, input-affix, prefix, suffix, currency-field, copy-button, password-toggle, textarea, form-control, validation, focus-within.

No live/browser verification was performed.

## InputOTP â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected implementation/compound exports, variant map/CSS, all 11 demos, Storybook, documentation/API, and the package-provided regex patterns. Source and demo hashes are recorded in the catalog.

### Appearance and behavior

A segmented one-time-code input: separate rounded character boxes can be grouped in threes with a small divider. Active slot receives focus treatment and a blinking fake caret; filled slots use focus fill and each new character rises/fades into place. Secondary styling removes slot shadows and uses surface tokens. Reduced motion disables character entry and field transitions, though the fake caret's blink has no component-local reduced-motion override.

The visible boxes are a presentation over `input-otp`'s hidden real input. That package manages capture, cursor/slot state, keyboard entry and paste. HeroUI maps its context into Group, indexed Slot and Separator, and exposes disabled/invalid attributes. Props support value/defaultValue, onChange/onComplete, maxLength, allowed-character pattern, paste transformer, mobile inputMode, placeholder, autofocus and form name. Validation props are bridged into React Aria FieldErrorContext; the app determines validity and verification.

### Published flavors compared

Compared six and four digits, grouped/un-grouped arrangement, primary/secondary, Surface, disabled, controlled and clear, completion callback, letters-only pattern, validation, form submit/pending, and customization. These are configurations/compositions over one primitive. Exported patterns allow digits, letters, or alphanumeric characters. The form demo hardcodes `123456` and simulates a request; real authentication verification belongs on a trusted service.

### Dependencies, limits, and Flozio fit

- Core: React, `input-otp`, React Aria FieldErrorContext, HeroUI styles/Tailwind Variants and slot/data-attribute utilities.
- **Candidate:** a genuine verification-code field in an authentication or account security workflow, paired with backend verification.
- **Conditional:** label the code purpose, preserve keyboard and paste input, use numeric inputMode where appropriate, and avoid treating the client-side `onComplete` callback as proof of authentication.
- **Reject:** ordinary short values where a standard Input is clearer, or any workflow that would trust only client-side code comparison.
- Tags: input-otp, one-time-password, verification-code, two-factor-auth, segmented-input, paste, numeric-keyboard, auth-form, controlled-input, reduced-motion.

No live/browser verification was performed.

## Kbd â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected implementation, exports and fixed key maps, styles/variants, all six demos, Storybook, and docs/API. Hashes are recorded in the catalog.

### Appearance and behavior

A compact inline keycap with muted text, rounded default background and fixed 24px height; `light` removes the background. Compose semantic `<kbd>` with `Kbd.Abbr` for predefined modifier/navigation/special glyphs and `Kbd.Content` for ordinary key text. Abbr sets a title label for the key. It has no state, keyboard handler, or animation; it only describes a shortcut.

The mapping is fixed, not platform-aware: `command` and `win` both display the Command glyph even though their title labels differ; `option` and `alt` likewise share a glyph. Windows/Linux users may therefore see a Mac-style glyph unless the consumer supplies a manual alternative.

### Published flavors, dependencies, and Flozio fit

Compared default/light shortcut pills, navigation keys, inline copy/paste and instruction text, special keys, and CSS customization. All are typography compositions over one component. Dependencies: React, HeroUI styles/Tailwind Variants, DOM utilities and key glyph maps.

- **Candidate:** concise instructions for real keyboard shortcuts in a power-user UI or editor.
- **Conditional:** localize the displayed shortcut for OS/platform; include a textual explanation for uncommon symbols; implement the actual shortcut separately.
- **Reject:** a control or interactive keyboard tutorial; this component is purely presentational.
- Tags: kbd, keyboard-shortcut, keycap, instructional-copy, navigation-keys, command-hint, static-typography.

No live/browser verification was performed.

## Label â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected wrapper/export, React Aria Label integration, style map/CSS, both demos, and official docs/API. Hashes are cataloged.

### Appearance and behavior

Native label text at 14px, medium weight, foreground color. Optional modifiers dim it when disabled and use danger color when invalid. Required state adds a small danger asterisk through CSS. The required selector excludes radiogroup/checkboxgroup and individual radio/checkbox options to avoid duplicating a marker on each choice.

The wrapper renders React Aria Label and forwards its props; association can use `htmlFor` or React Aria field composition. `isRequired`, `isDisabled`, and `isInvalid` are visual state modifiers on the label only. They do not set the corresponding state on the field. The field must receive its own real required/disabled/invalid props to provide correct behavior and programmatic accessibility.

### Published flavors, dependencies, and Flozio fit

Compared basic label/input, state modifier documentation, Tailwind class customization, and global CSS override. These are styling variants of one semantic label. Dependencies: React, React Aria Label, HeroUI styles/Tailwind Variants.

- **Candidate:** the visible name of any form field or control group.
- **Conditional:** associate it using `htmlFor` or the parent field context; set state on the field itself, not just the label; keep required marker meaning consistent with actual validation.
- **Reject:** placeholder-only labeling or using the visual asterisk as the sole required signal.
- Tags: label, form-label, field-accessibility, required-indicator, disabled-state, validation-state, static-text.

No live/browser verification was performed.

## Link â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected React Aria wrapper/exports, style map/CSS, all six demos, Storybook, and official docs/API. Hashes are on the catalog row.

### Appearance and behavior

An inline-flex semantic anchor in the link color, medium weight and no underline at rest. Hover, pressed and focus-visible states reveal an underline; transitions are 100â€“150ms and disabled under reduced motion. `Link.Icon` is optional; if included without a child it renders HeroUI's small external-arrow glyph. Icon opacity increases on interaction. The icon is decorative (`pointer-events: none`) and the component does not inspect the target URL to determine whether it is external.

React Aria Link supplies anchor navigation and press/focus/disabled semantics. Standard href, target, rel and download props are inherited. For routing frameworks, the docs show using `linkVariants` or its base/icon classes on the framework's own link element, or use the render function where compatible.

### Published flavors, dependencies, and Flozio fit

Compared trailing and leading icon, custom icon, default/always/no underline and offsets, render-function link, and router integration. These are compositional/style variants of one link. Dependencies: React, React Aria Link, HeroUI styles/Tailwind Variants, DOM utilities and ExternalLinkIcon.

- **Candidate:** inline navigation or contextual â€œlearn moreâ€ link with a clear destination.
- **Conditional:** use a meaningful label and correct href/rel/target; include the icon explicitly only when it communicates a destination; make disabled state come from React Aria rather than styling alone.
- **Reject:** primary actions that should be buttons or links without a real destination.
- Tags: link, anchor, navigation, external-link-icon, router-integration, hover-underline, disabled-link, keyboard-focus.

No live/browser verification was performed.

## ListBox â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected ListBox root and compound exports, shared item/indicator and section implementations/styles, all 10 demos, Storybook, and docs/API. Source and demo hashes are recorded.

### Appearance and behavior

A compact list of option rows, often with avatar/icon, label and description, optional section headings/separators, and a trailing selection check. The container supplies width, clipped overflow, padding and inter-child spacing, but no standalone card/border; callers often compose it inside Surface or an overlay. Rows have soft hover, keyboard focus, press scale and disabled treatment; item `danger` styles label/indicator as destructive. The default indicator is a decorative checkmark SVG driven by the row's selected state.

React Aria ListBox provides listbox/option semantics, keyboard navigation, typeahead, selection, disabled-state and focus management. `selectionMode` defaults to single; `none` enables action-only rows, and `multiple` supports multiple keys. Items support stable IDs, textValue, disabled state, render functions and default/danger variant; sections wrap React Aria sections. The item indicator can be replaced with a child or render function.

Virtualization composes React Aria Virtualizer and ListLayout. The published example uses a 400px-high scroll box of 1,000 user rows and `rowHeight: 50`. The base CSS intentionally avoids `display:flex`/gap on direct children because virtualization renders a positioned wrapper with a large explicit height. Variable row sizes need appropriate layout estimates.

The root variant map exposes `default` and `danger`, but the inspected `list-box.css` contains no `.list-box--danger` style rule. Child-item `danger` styling is present, so use it on the item where a destructive option is intended.

### Published flavors compared

Compared avatar/description rows, disabled keys, grouped sections and a danger item, multi-select, controlled selection and custom indicator, 1,000-row virtualization, custom check icon, root/item render functions and Tailwind/global CSS. These are configurations of one listbox collection. Item data and decoration are caller-owned.

### Dependencies, limits, and Flozio fit

- Core: React, React Aria ListBox and collection APIs, optional Virtualizer/ListLayout, HeroUI styles/Tailwind Variants, and shared ListBoxItem/Section plus Label, Description, Header and Separator.
- **Candidate:** choosing a workflow, integration, teammate, or set of categories when keyboard navigation and selection semantics are useful; virtualization when the collection is large.
- **Conditional:** give the list an accessible name, stable IDs and text values; bound the scroll viewport and provide accurate row geometry for virtualized lists; use `selectionMode="none"` plus onAction for actions rather than choices.
- **Reject:** a menu of transient commands better expressed as Dropdown, or an unbounded display-only text list.
- Tags: list-box, option-list, single-selection, multi-selection, typeahead, virtualization, grouped-options, disabled-items, selection-indicator, keyboard-navigation, danger-action.

No live/browser verification was performed.

## Meter â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected implementation/exports, style variants/CSS, all six demos, Storybook, and official docs/API. Source hashes are cataloged.

### Appearance and behavior

A compact horizontal meter places the label at upper left, formatted output at upper right, and rounded track/fill below. Small/medium/large track heights are 4/8/12px. Accent is default fill; default, success, warning and danger colors are available. React Aria Meter computes percent and value text from the numeric value/range and Intl formatting. `Meter.Output` defaults to that formatted value text. `Meter.Fill` derives its inline width from percentage; caller style can customize other properties, but state-derived width takes precedence.

The meter is read-only: it reports a quantity within a known range, rather than letting users adjust it. Fill width transitions over 300ms and disables under reduced motion. The root supports React Aria render props. Provide a visible Label or an `aria-label` when the label is omitted.

### Published flavors, dependencies, and Flozio fit

Compared three sizes, five colors, no-visible-label with accessible name, currency formatting over a custom 0â€“1000 range, render props and CSS customization. These are variants of the same meter. Dependencies: React, React Aria Meter, HeroUI styles/Tailwind Variants, DOM utilities and Label.

- **Candidate:** known-range status such as storage/quota usage or a current measured amount.
- **Conditional:** label the metric and communicate a truthful range; do not rely on color alone or use it to imply task completion without matching data.
- **Reject:** adjustable settings or workflow/task progress with user actions; use a slider or task-progress pattern instead.
- Tags: meter, progress-indicator, storage-usage, quota, revenue, known-range, status, accessible-progress, reduced-motion.

No live/browser verification was performed.

## Modal â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected implementation/compound exports, overlay state/exit helpers, variant map and full CSS, all 14 demos, Storybook, and docs/API. Source and demo hashes are recorded in the catalog.

### Appearance, behavior, and motion

A rounded dialog over a viewport backdrop. Default medium size centers on desktop and sits toward the bottom on small screens; explicit top, center and bottom placements are available. Sizes xs/sm/md/lg set dialog maximum widths; cover fills the view while preserving margins/rounded corners; full occupies the viewport without margins, radius or shadow. The composition includes an optional close button and icon, header/title, body and footer. Backdrop treatments are opaque (default), blur, or transparent.

React Aria DialogTrigger/ModalOverlay/Modal/Pressable/Dialog/Heading supply overlay state, focus handling, dialog semantics, dismissal, title association and close slots. Root can manage its trigger state or receive `useOverlayState`; Backdrop can also receive controlled open props. Outside-click and Escape dismissal are independently configurable. Modal.Trigger uses React Aria Pressable around a `div` with button role. Modal.Dialog provides default Surface context; heading sets the title slot; close/action buttons use the close slot.

Backdrop fades in 150ms/out 100ms. Container enters over 250ms with placement-aware scale/slide and exits over 100ms; full mode uses an unscaled entry. CSS disables keyframe motion for reduced-motion preferences. On coarse-pointer devices the blur filter is removed while the dim scrim remains. Custom motion examples override entry/exit classes.

With `scroll="inside"` (default), dialog height is constrained and Modal.Body scrolls with overscroll containment. `scroll="outside"` leaves body/dialog overflow visible and moves scrolling to the backdrop while the overlay container is pointer-events-none outside the dialog. This preserves outside-click detection and permits long modal content to scroll on the page.

### Published flavors compared

Compared six sizes, four placements, inside/outside scrolling, controlled state (React state/useOverlayState), form, custom trigger, three backdrops, custom backdrop, independent click/Escape dismissal, close methods, custom animations, custom portal, and CSS customization. These are compositional variants over one modal shell. The included sample form and motion recipes are consumer code, not built-in behavior.

### Dependencies, limits, and Flozio fit

- Core: React, React Aria DialogTrigger/ModalOverlay/Modal/Pressable/Dialog/Heading, `mergeProps`, HeroUI styles/Tailwind Variants, optional `useOverlayState`, CloseButton/Surface, and the shared overlay-exit helper.
- **Candidate:** focused confirmation, editing or focused workflow step that needs temporary attention while keeping the current page behind it.
- **Conditional:** provide a descriptive heading or accessible name; keep a clear close path; choose dismissal rules based on real consequences; place long content in the intended scroll region; choose full/cover carefully for small screens.
- **Reject:** routine inline status or content that does not need a modal interruption; use Alert, Drawer, or page content as appropriate.
- Tags: modal, dialog, overlay, confirmation, form-panel, responsive-placement, scroll-inside, scroll-outside, focus-management, dismissal, backdrop, reduced-motion.

No live/browser verification was performed.

## NumberField â€” source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected component/compound exports, CSS/variant map, all 17 demos, Storybook and official docs/API. Hashes are cataloged.

### Appearance and behavior

A labeled numeric field inside one bordered shell. Optional 40px decrement/increment controls flank the tabular-numeric input; either or both buttons can be omitted. Default icons are minus/plus. Primary is a shadowed field; secondary uses lower-emphasis tokens. The docs also show custom chevrons stacked vertically, assembled from ordinary button slots and caller classes.

React Aria NumberField handles numeric parsing/editing, locale-aware display, keyboard behavior, validation, constraints and stepper state. It supports value/defaultValue and onChange, min/max, step, Intl formatting (currency, percent, decimal, unit), locale, required, disabled, read-only, invalid, custom validation, form name and render props. Percentage values are fractions (0.5 formats as 50%). Group becomes a grid sized for the controls present. Custom stepper icon children must be valid React elements; otherwise the wrapper falls back to HeroUI plus/minus.

### Published flavors compared

Compared primary/secondary and Surface, helper/required/disabled/full-width, validation, controlled value, three step sizes, EUR accounting/USD currency/percentage/decimal/unit formats, form submission, custom validation, custom icons, vertical chevrons, render functions and CSS customization. Application rules and form submission are demo logic, not part of NumberField.

### Dependencies, limits, and Flozio fit

- Core: React Aria NumberField/Group/Input/Button, HeroUI styles/Tailwind Variants and plus/minus icons, React Aria validation and internationalized formatting.
- **Candidate:** quantities users enter precisely or adjust in steps, such as capacity, counts, currency, percentage or unit-based values.
- **Conditional:** choose appropriate bounds and step; select locale and format that match stored semantics; make the percent fraction model clear; allocate enough width for localized currency/unit strings.
- **Reject:** arbitrary text or date/time segment entry; use the relevant text/date/time field.
- Tags: number-field, numeric-input, stepper, currency, percentage, unit-format, validation, increment-decrement, localized-number, form-control.

No live/browser verification was performed.

## Pagination - source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the compound exports, React implementation, Tailwind variant map, component CSS, all nine English docs demos, Storybook flavors, and official API/accessibility docs. Supporting source hashes are recorded in `catalog.json`.

### Appearance and behavior

Composable navigation with a result summary at the left and compact page controls at the right on wider layouts; at small widths the root stacks the two rows and aligns them to the start unless caller classes change alignment. Page buttons are rounded ghost controls, the current page gets a filled neutral background, and size `sm`, `md` (default), or `lg` changes button and summary scale. Previous/Next can show labels and directional chevrons; ellipsis is muted and decorative. RTL styles reverse the nav chevrons.

This is a presentation shell, not a pagination engine. The consumer computes page windows and summaries, owns current page/data state, wires `onPress`, and marks boundary controls disabled. Number controls are React Aria Buttons rather than href links. Root is a `nav`/`navigation` landmark with generic default label `pagination`; set a distinct `aria-label` if there are multiple navigation landmarks. Summary uses `dir="auto"` to avoid mixed number/text reordering in RTL context. Current page is marked `aria-current="page"`; ellipsis and icon spans are hidden from assistive technology.

### Published flavors compared

Compared nine docs demos: basic numbered navigation, three sizes, disabled example, previous/next-only with range summary, controlled page state, generated ellipses, summary plus page window, custom icons, and class-based customization. Storybook repeats the principal variants. The wide Storybook controlled/summary examples use a 640px minimum-width wrapper; the docs ellipsis example instead allows horizontal scrolling on a narrow container. These wrappers are examples, not a fixed constraint in the component.

### Dependencies, limits, and Flozio fit

- Core: React, HeroUI `paginationVariants`/Tailwind Variants and styles, React Aria Components Button.
- **Candidate:** paged transaction or invoice tables, search results, or long resource directories with a result-range summary.
- **Conditional:** derive page count, active marker, range summary and boundary disabled state from one real data model; use URL/router navigation if pages must be bookmarkable or support browser history. Ellipsis itself cannot expand omitted pages.
- **Reject:** short lists that fit without paging, or live feeds where continuous scrolling/load-more better preserves context.
- Tags: pagination, page-navigation, data-table, result-list, controlled-state, ellipsis, summary, responsive-layout, react-aria, rtl.

No live/browser verification was performed.


## Popover - source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected compound exports, React implementation, React Aria exit lifecycle integration, variant map, CSS, six English demos, Storybook, and official API/accessibility docs. Supporting implementation/demo hashes are in `catalog.json`.

### Appearance and behavior

A rounded overlay surface anchored to a trigger, with neutral overlay fill, soft shadow and a padded Dialog. Optional SVG arrow points toward the trigger and rotates based on placement. Placement can be top, bottom, left, or right, with React Aria collision handling and configurable offset. The component supports controlled and uncontrolled visibility, custom trigger composition, interactive dialog content, and a custom DOM render function.

Root uses React Aria DialogTrigger; Content uses Popover. A HeroUI Button can be the direct trigger, or `Popover.Trigger` wraps a custom Pressable element. Include `Popover.Dialog` and a Heading (wired to the title slot) or another accessible naming path. The custom Trigger renders a div with button role. Content can take its own render function or slotted React Aria render. Arrow custom children must be a valid React element or the implementation falls back to its default SVG.

The panel enters over 150ms with placement-aware fade/scale/translation and exits over 100ms with fade. HeroUI's exit-hold helper keeps the panel mounted until its CSS exit animation can run, including a WebKit pending-animation fallback that avoids a one-frame opacity flash. Trigger color/background/shadow transitions respect reduced-motion preferences; overlay keyframes have no explicit reduced-motion override.

### Published flavors compared

Compared basic text, arrow with custom offset, four placements, interactive profile/follow action, custom DOM render, and Tailwind customization. The interactive state is local-only and avatar assets are remote demo URLs. These examples show composition and variants, not server-backed persistence.

### Dependencies, limits, and Flozio fit

- Core: React Aria DialogTrigger, Popover, OverlayArrow, Pressable, Dialog and Heading; HeroUI styles/Tailwind Variants, Surface context, and overlay-exit helper.
- **Candidate:** compact team-member previews, resource metadata, or overflow actions that need a trigger-anchored panel while keeping page context visible.
- **Conditional:** use dialog/title semantics and an accessible trigger name; keep content short; use real persistence for actions; choose Modal/Drawer for long forms or sustained decisions. A custom render function owns the resulting DOM semantics.
- **Reject:** long or multi-step editing and content needing persistent visibility.
- Tags: popover, anchored-overlay, contextual-panel, profile-preview, quick-action, placement, collision-flip, overlay-arrow, dialog-semantics, reduced-motion-limit.

No live/browser verification was performed.

## ProgressBar - source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected compound exports, React Aria implementation, size/color map, CSS, all seven English docs demos, Storybook, and API/render-prop docs. Supporting implementation/demo hashes are recorded in `catalog.json`.

### Appearance and behavior

A two-row grid places a label and formatted output above a rounded full-width track. The filled portion maps the configured value to the min/max range. Track heights are 4px, 8px, and 12px for small/medium/large. Five color roles map to default, accent, success, warning, and danger tokens. Output uses tabular numerals; visible label may be omitted when an accessible name is supplied.

React Aria supplies progress semantics and formats `valueText`; Output uses that by default. Fill calculates width from the state percentage, or leaves width unset for indeterminate progress. A determinate fill transitions width over 300ms with reduced motion disabling the transition. Indeterminate mode moves a 40%-width fill across the track in a 1.5s cycle; reduced motion disables the animation.

### Published flavors compared

Compared sizes, five colors, visible/no label, indeterminate, custom value scale and Intl currency/percent/decimal/unit formatting, class customization, and the interactive Revenue example. That example changes value/min/max/format locally using NumberField and Select. API and Storybook also expose render props. The example is a visualization of supplied values, not a connected revenue process.

### Dependencies, limits, and Flozio fit

- Core: React Aria Components ProgressBar, HeroUI progressBarVariants/Tailwind Variants, and optional HeroUI Label.
- **Candidate:** measurable upload/import, generation, or long-running task progress in Flozio.
- **Conditional:** bind determinate values to real operation state; use indeterminate when no reliable measure exists; provide an accessible task name; derive the displayed range and value consistently. Color should reflect actual status.
- **Reject:** static ratios that do not track an operation; use a Meter or status label instead.
- Tags: progress-bar, task-progress, upload-progress, determinate, indeterminate, operation-status, formatted-value, reduced-motion, accessible-status, color-state.

No live/browser verification was performed.

## ProgressCircle - source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected compound exports, React Aria progress state, variant map, SVG/CSS implementation, all seven English demos, Storybook, and official API/render-prop docs. Supporting source and demo hashes are recorded in `catalog.json`.

### Appearance and behavior

A compact SVG ring uses a muted track circle with a colored progress arc. Default geometry is a 36x36 viewBox, center 18, radius 16 and 4px stroke; the arc starts at the top and proceeds around the ring. Small, medium and large render at 20px, 28px and 36px. Color supports default, accent, success, warning and danger roles. There is no value text inside the circle; the label example places “75% Complete” alongside it.

The determinate arc transitions strokeDashoffset over 300ms, with reduced-motion disabling the transition. Indeterminate mode uses a quarter-length arc and spins the track once per second; reduced motion disables the spin. React Aria ProgressBar supplies range/value semantics, formatting and render state. Track, TrackCircle and FillCircle are composable SVG parts.

### Published flavors compared

Compared three sizes, five colors, determinate/indeterminate, external label, custom SVG geometry, and CSS classes. The custom geometry demo changes viewBox, radius and stroke width for thin and thick rings. FillCircle calculates dash length from the fixed default geometry before applying caller SVG props, so changing only radius/viewBox can make the arc dash calculation inconsistent; coordinate dash attributes when customizing.

### Dependencies, limits, and Flozio fit

- Core: React Aria Components ProgressBar state/semantics, HeroUI progressCircleVariants/Tailwind Variants.
- **Candidate:** compact upload, background sync, or task completion in dense workspace rows.
- **Conditional:** bind to real measurable progress; add adjacent accessible operation/value text where needed; preserve or recalculate SVG geometry and dash lengths together.
- **Reject:** large displays or situations needing an easily read exact value; use ProgressBar.
- Tags: progress-circle, circular-progress, task-status, upload-progress, determinate, indeterminate, svg, reduced-motion, accessible-status, compact-indicator.

No live/browser verification was performed.

## RadioGroup - source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected both the RadioGroup wrapper and the separately implemented Radio compound parts, React Aria primitives, both style maps/CSS files, all 12 English docs demos, Storybook variants, and API/accessibility docs. Hashes for group, Radio, styles, docs and demos are in `catalog.json`.

### Appearance and behavior

Single-choice list with circular controls, small selected dot, label, and optional description. Primary is the default control style; secondary removes its shadow and uses a lower-emphasis fill for Surface. Vertical is default; horizontal uses a wrapping row. The rich delivery/payment examples turn each choice into a selectable card with caller-supplied borders, surfaces, icons, prices and selected/focus treatments.

RadioGroup wraps React Aria RadioGroup. Radio is a separate RadioField/RadioButton composition. `Radio.Content` is the clickable label area; put `Description` and `FieldError` as siblings within Radio so they remain outside the clickable label and get the intended helper/error relationship. The group-level Label/Description/FieldError are also children of the group. Indicator is aria-hidden; an empty Indicator gets the default dot, while custom children replace it. Render props expose selection, disabled, invalid, hover, press and focus states.

Control border/fill transitions run 200ms and press scale 100ms; dot transitions run 200ms. These honor reduced motion. Vertical CSS adds top margin to items; horizontal layout wraps with a 1rem gap.

### Published flavors compared

Compared basic plans, horizontal orientation, primary/secondary, Surface, disabled, controlled selection, uncontrolled selection with observed updates, required form validation and submit, delivery/payment option cards, custom checkmark indicator, render function, and custom classes. Cards are consumer compositions, not built-in radio styles. Delivery/payment examples are static sample data.

### Dependencies, limits, and Flozio fit

- Core: React Aria RadioGroup, RadioField, RadioButton and Label context; HeroUI radio/radio-group variants, Label, Description and FieldError.
- **Candidate:** mutually exclusive project setup, plan/billing cadence, delivery/notification mode, or task policy selection.
- **Conditional:** persist the stable option value; add a clear group name and concise helper copy; use secondary on Surface; choose Select/ComboBox for large dynamic option sets.
- **Reject:** independent toggles or long/high-cardinality selections; use CheckboxGroup or a searchable picker.
- Tags: radio-group, single-choice, plan-selection, delivery-method, payment-method, form-validation, controlled-selection, surface-variant, accessible-forms, option-cards.

No live/browser verification was performed.

## RangeCalendar - source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the compound implementation, shared calendar-year-picker and day-view helpers, React Aria range/calendar primitives, CSS, all 20 docs demos, Storybook, and the full API/accessibility/locale documentation. Implementation, shared helper, styles, docs and demo hashes are cataloged.

### Appearance and behavior

Composable seven-column date grid with localized weekday headings, month/year header and previous/next controls. A selected range forms a soft-accent band with strong accent start/end caps; today is softly highlighted. Unavailable and outside-month dates are muted, and CellIndicator adds a small dot for custom event metadata. Layout supports one or multiple months, week views and rolling-day views. An integrated year trigger toggles a three-column sliding year selector.

React Aria manages range selection, keyboard navigation, locale/calendar display, focus, validation and availability. `isDateUnavailable` receives the candidate date and the current range anchor. `allowsNonContiguousRanges` controls whether a range may cross unavailable dates. Value/defaultValue, focus, min/max, locale week start, fixed rows, read-only/disabled/invalid and controlled/uncontrolled year picker state are available. Dates use `@internationalized/date`; display locale/calendar can differ from the date type returned by onChange. With no explicit value type, docs state Gregorian return values; localized display follows the provider.

The year picker adds localized trigger text, Escape close and controlled/uncontrolled open state. Multi-month compositions use `offset` on each grid/heading. Week/day view helpers preserve a seven-column grid. The docs day/week selector keys the calendar by duration, so changing that selector remounts the calendar and resets its internal selection/focus.

Cell hover/focus/press and nav changes use short CSS transitions; reduced-motion disables them. No month-page crossfade is present. Year-picker visuals have their own styles.

### Published flavors compared

Compared 20 demos covering default/controlled ranges, year picker, bounds, unavailable and anchor-limited dates, fixed six-week rows, week/day windows, non-contiguous selection, read-only, invalid state, controlled focused date, date indicators, booking, multiple months, Indian calendar locale and style overrides. The booking demo uses fixed day-of-month fixtures (so they repeat in each month) and its Book button only echoes the selected dates; there is no inventory or checkout implementation.

### Dependencies, limits, and Flozio fit

- Core: React Aria RangeCalendar and calendar grid primitives, `@internationalized/date`, React Stately controlled state, HeroUI year-picker/day-view helpers and styles.
- **Candidate:** real resource scheduling/booking or a date-range analytics filter with authoritative availability.
- **Conditional:** choose a calendar/timezone and date-value convention deliberately; set business-specific bounds; revalidate availability on submit; decide whether blocked dates may lie inside a range; make multiple months responsive.
- **Reject:** ordinary task due dates or workflows without selectable availability; use DatePicker or a simple date input.
- Tags: range-calendar, date-range, booking, availability, reservation, date-picker, internationalization, multiple-months, week-view, day-view, year-picker, unavailable-dates, cell-metadata.

No live/browser verification was performed.

## ScrollShadow - source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected the component and detection hook, variant map, CSS masks/scroll-timeline implementation, seven English demos, Storybook, and API/CSS-variable docs. Source and example hashes are recorded in `catalog.json`.

### Appearance and behavior

Scrollable container with soft edge fades that signal more content. Vertical is the default axis; horizontal uses inline scrolling. Fade size defaults to 40px, offset to zero, native scrollbar remains visible unless hidden. It composes with cards and long text panels. Horizontal RTL gradient direction is reversed in CSS.

In auto mode, supported browsers derive fade position directly from CSS scroll timelines, so the mask is correct on first paint. Other engines rely on a passive scroll listener plus ResizeObserver and a subtree MutationObserver, with updates batched through requestAnimationFrame. The hook calculates scrollable content before/after the current viewport and exposes state through data attributes and onVisibilityChange. Manual visibility can force both edges, a single edge, or none; isEnabled disables automatic detection.

Auto scroll-timeline mode always establishes a mask, even when the content does not overflow, so the root becomes a stacking context and containing block for fixed descendants. The scroll-driven CSS uses `animation`; an `animate-*` utility on this same root replaces that animation and removes the fade, so animate a wrapper instead.

### Published flavors compared

Compared default vertical text, vertical/horizontal axes, size 80 versus default 40, card-contained terms, hidden scrollbar, callback state for both axes, and custom gradient styling. The card rail demo uses remote image assets. The component does not bound its own size; examples set height/width constraints externally.

### Dependencies, limits, and Flozio fit

- Core: React scroll/resize/mutation observers, React Aria mergeRefs, HeroUI safe layout effect and scrollShadowVariants, CSS masks and scroll timelines.
- **Candidate:** contained terms/help content, a horizontal resource rail, or a bounded activity/comment list.
- **Conditional:** constrain the scroll axis; keep discoverable scroll affordance; avoid fixed descendants inside the auto-mode root; use manual visibility only when application state owns it; validate horizontal RTL behavior where relevant.
- **Reject:** page-level content that should grow naturally or content that should not be clipped.
- Tags: scroll-shadow, overflow-cue, scroll-container, vertical-scroll, horizontal-scroll, edge-fade, content-list, card-content, rtl, css-scroll-timeline, resize-observer.

No live/browser verification was performed.

## SearchField - source-reviewed at `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`

Inspected compound exports, React Aria SearchField/Group/Input integration, variant map, CSS, all 15 English docs demos, Storybook, and full API/validation docs. Source, docs and demo hashes are in `catalog.json`.

### Appearance and behavior

Labeled form field with a 36px bordered group: magnifier at left, flexible search input, optional close/clear control at right. Primary has a field fill and shadow; secondary is flat and suited to Surface. Hover, focus, invalid, and disabled states update the group. The clear button fades and becomes noninteractive while empty; `fullWidth` stretches root and group.

React Aria SearchField owns query state, validation and input semantics. Compose optional SearchIcon, Input and ClearButton; ClearButton uses HeroUI CloseButton in React Aria's `clear` slot. Native browser search-cancel controls are hidden. Root hides Description while invalid, so use FieldError for an invalid message. Valid React-element custom icons are cloned into the icon slot; otherwise default magnifier renders.

Group background/border/shadow transitions are 150ms and respect reduced motion. Autofill uses an inset cover and very long background transition to suppress browser autofill flash.

### Published flavors compared

Compared primary/secondary, Surface, helper description, required, disabled with/without a value, full width, invalid/error, controlled state and external set/clear, form submit, controlled custom validation, custom icons, keyboard shortcut, custom render, and CSS customization. The form example simulates a 1.5-second request, logs locally and clears state; there is no backend. The Shift+S example adds a global listener but does not skip other editable controls, so it needs production hardening.

### Dependencies, limits, and Flozio fit

- Core: React Aria SearchField, Group and Input; HeroUI CloseButton/clear slot, IconSearch, variants, Label, Description, FieldError and Form.
- **Candidate:** filtering workspace projects/tasks, people, activity/resources, or docs with a clear reset affordance.
- **Conditional:** connect query to real results and empty/loading/error states; choose debounce/submit behavior; use a visible Label; scope global shortcuts to avoid intercepting text entry.
- **Reject:** small static options or structured multi-field filtering; use Select/ComboBox or dedicated filter controls.
- Tags: search-field, query-input, search, filter, clear-button, validation, form-control, keyboard-shortcut, controlled-input, surface-variant.

No live/browser verification was performed.

## Select - source-reviewed at revision b2c65a5b5236550526f23d475b1ad0c6e5eab1a2

Inspected compound exports, React Aria Select integration, FieldSlotsGate, clear-button and keyboard handling, popover exit lifecycle, variant map/CSS, all 19 English demos, Storybook and full API/accessibility docs. Hashes are cataloged for implementation, overlay helper, styles, docs and demos.

### Appearance and behavior

Labeled select with a 36px minimum-height bordered trigger, current value or placeholder, a chevron that rotates open, and optional clear icon. Primary has field fill/shadow; secondary is flatter for Surface. The rounded overlay popover has trigger-width minimum, scrolls internally and contains a ListBox. It supports sections, disabled choices, multiple selection, custom selected-value content, and async loading.

React Aria provides listbox selection, typeahead, keyboard/focus, validation, form name and popup state. Compose Label, Trigger, Value, Indicator, Popover and ListBox; provide unique stable item keys and textValue for custom content. ClearButton is an aria-hidden span because it lives inside the trigger button; pointerdown stops menu opening and primary click clears. It cannot receive focus. When composed, Backspace/Delete clears a nonempty selection while the menu is closed, providing the keyboard/screen-reader path; without the clear part, the field is not clearable. onClear fires after reset.

Popover enters over 150ms and exits over 100ms with placement-aware motion; the exit-hold helper handles WebKit animation timing. Trigger state transitions are 150ms; visible clear fade honors reduced motion, but overlay keyframes have no explicit reduced-motion override.

### Published flavors compared

Compared single/multi selection, primary/secondary, Surface, full width, helper description, required form validation, disabled root/options, sections, controlled single/multi/open state, cursor-based async loading, custom indicator/value, clear, render callback, and custom styling. Async demo fetches PokeAPI with an abort signal and load-more item; it has no error-state handling. Form demos only show local alert/form behavior.

### Dependencies, limits, and Flozio fit

- Core: React Aria Select/Popover/Button, HeroUI ListBox, FieldSlotsGate, overlay exit helper, CloseIcon/chevron and select variants; React Stately async-list only for the async example.
- **Candidate:** fixed-choice workspace configuration such as project/status/owner/priority; multiple labels/teams; user selection with custom value display.
- **Conditional:** use stable keys and textValue; connect to real state/server; implement async errors/empty/loading; provide a visible Label; explain clear behavior. Use Autocomplete/ComboBox for long searchable choices.
- **Reject:** free text or new arbitrary values.
- Tags: select, single-choice, multi-select, option-picker, form-control, disabled-options, sections, async-loading, clear-selection, controlled-state, surface-variant.

No live/browser verification was performed.

## Separator - source-reviewed at revision b2c65a5b5236550526f23d475b1ad0c6e5eab1a2

Inspected the React Aria wrapper/context behavior, variant map, CSS, all eight English docs demos, Storybook and API/accessibility docs. Supporting source hashes are in the catalog.

### Appearance and behavior

A static 1px divider line. Horizontal spans its container; vertical is 1px wide and self-stretches, so it needs a parent with height. Default, secondary and tertiary token variants control contrast. It works between stacked content, inline navigation, Surface/card sections, or rows.

The wrapper inherits orientation, element type and render function from React Aria slotted context when not supplied directly. Semantic mode exposes separator role/orientation. isDecorative adds aria-hidden and presentation semantics; a decorative horizontal hr is rendered as a div, and custom render receives the adjusted props and ref. Variant does not read Surface context; Surface examples set matching variants explicitly.

### Published flavors compared

Compared horizontal/inline vertical, all three contrast variants, default/secondary/tertiary/transparent Surface compositions, content rows, decorative mode, render function, and CSS overrides. The with-content demo uses ordinary list rows with separators between them; text/icons stay in the surrounding row layout.

### Dependencies, limits, and Flozio fit

- Core: React Aria Separator and slotted context; HeroUI separatorVariants/Tailwind Variants.
- **Candidate:** settings section boundaries, inline navigation dividers, and subtle separation between dense card/action rows.
- **Conditional:** choose semantic versus decorative behavior and contrast per surface; give vertical orientation a bounded parent height; use headings/spacing for meaningful sections.
- **Reject:** decorative rules without layout purpose or as the only cue for important content grouping.
- Tags: separator, divider, section-boundary, layout, surface-contrast, vertical-divider, horizontal-divider, decorative, aria-separator.

No live/browser verification was performed.

## Sheet - source-reviewed at current branch revision b2c65a5b5236550526f23d475b1ad0c6e5eab1a2

Inspected all compound source parts, React Aria Sheet integration, lifecycle/drag/snap helpers, CSS variants, all 14 docs demos, Storybook and API docs. Implementation, helper, CSS, docs and demo hashes are cataloged. Sheet is in the newer source/docs branch; npm publication remains unconfirmed.

### Appearance and behavior

Mobile-first dialog panel that slides and scroll-snaps from the bottom by default, or top/left/right. Top/bottom use full width with capped height; side sheets default to 24rem/96vw. Attached sheets round only the joined edge; detached mode adds margin and rounds every corner. Backdrop can dim, blur, or stay clear. Dialog composition includes optional grip, title/header, body and action footer. Snap points reveal partial stages before implicit full expansion.

React Aria owns modal focus, Escape/outside dismissal, native touch swipe, scroll-snap, and nested stack. Partial snaps expand when swiped; body scrolling starts only at full expansion. Handle also supports pointer/mouse dragging. Custom pointer release uses a 500ms cubic-bezier, chooses nearest/directional detent by velocity, and dismisses without snap points after 25% visible travel or velocity above 0.4px/ms when dismissable. Reduced-motion makes handle release immediate and backdrop/content animations 1ms. Nested parents scale back; only bottom-most backdrop dims.

Root visibility callbacks occur on request, while onAnimationEnd reports lifecycle completion. Trigger must be a direct Sheet.Trigger child for automatic trigger wiring. NestedRoot requires a parent. Provide Heading or an explicit dialog name; Handle is aria-hidden and decorative. Sheet.Close wraps a pressable; CloseTrigger is a standalone button. isDismissable=false blocks outside, Escape and swipe but explicit buttons still close.

Snap point numbers are pixels; strings are CSS lengths relative to the panel. First point is initial; full expansion is implicit. A trailing full-size sentinel is removed. SheetLifecycle retains and restores scroll position across close/reopen and waits for scroll exit before reporting completion. Backdrop isExiting can retain content after modal behavior/focus containment has ended.

### Published flavors compared

Compared four placements, detached, opaque/blur/transparent backdrops, staged/sequential/custom fade snap points, non-dismissable, long scrollable content, edit form, controlled state without a trigger, handle drag, three-level nested sheets, and a searchable virtualized professions picker. Picker options are local static data. The edit form Cancel and Save buttons both only close the sheet; neither submits or persists.

### Dependencies, limits, and Flozio fit

- Core: React Aria Sheet/SheetOverlay/SheetBackdrop/SheetContent/SheetTrigger, React Aria mergeProps/mergeRefs, HeroUI lifecycle/snap/drag helpers, Surface, CloseButton, and sheet styles.
- **Candidate:** mobile task detail/edit, staged workflow panels, searchable owner/project pickers, or focused profile editing.
- **Conditional:** connect saves/state to real Flozio operations; provide accessible dialog naming and keyboard close controls; choose snap points for actual content; account for partial-detent versus full-content scrolling; respect reduced motion and nested overlay behavior. Confirm the package release boundary before production use.
- **Reject:** brief confirmations that fit an AlertDialog or desktop flows better handled inline.
- Tags: sheet, mobile-drawer, task-detail, snap-points, drag-dismiss, nested-overlay, form-panel, mobile-workflow, scrollable-dialog, virtualized-picker, reduced-motion.

No live/browser verification was performed.
## Skeleton

- **Evidence:** component API/DOM helper, variant definitions and CSS, global animation keyframes/default variable, Storybook, English docs, all eight official documentation demos, and demo registry. Hashes are recorded in `catalog.json`.
- **Appearance:** a non-interactive rounded tertiary-surface block with no intrinsic dimensions. Consumer classes define silhouette/size; official examples compose text rows, avatar/profile, repeated list entries, card image/content, and three-column grid placeholders.
- **Flavors:** shimmer (default, globally configurable), pulse, or static none. `animationType` per instance overrides `--skeleton-animation`. A synchronized shimmer can be applied at a parent with `:has(.skeleton)` and child skeletons set to none.
- **Motion/triggers:** shimmer is a 2-second linear infinite translated gradient; pulse uses Tailwind `animate-pulse`; none has no motion. Nothing is triggered by user input and the component does not track loading. The caller swaps it when its actual request/data state changes.
- **API/dependencies:** `animationType`, `className`, and passthrough intrinsic div props. Depends on React, HeroUI DOM/CSS-variable helpers, `@heroui/styles`, and Tailwind Variants. Width, height, radius, arrangement, and loading lifecycle are consumer-owned.
- **Limits/accessibility:** the primitive does not set region-level `aria-busy`/status, announce loading, or render eventual content. The containing region must communicate the pending state. Component CSS has no explicit reduced-motion rule; select `none` when motion should be suppressed. Parent synchronized shimmer relies on `:has()` plus a positioned/clipped parent context.
- **Flozio fit:** strong for genuinely pending task/project/member/dashboard/analytics content when matching final geometry prevents layout shift. Pair with accessible region status and real async state; avoid decorative skeletons when content is already available.
- **Live status:** source-reviewed; no browser/live verification performed.
## Slider

- **Evidence:** component API and React Aria composition, styles, Storybook, English docs, all documented slider demos and demo registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** horizontal or vertical track; accent fill with one thumb or a two-thumb range; label and formatted output; optional value marks and decorative step dots. Demos compare default, disabled, vertical, range, controlled, currency formatting, custom output, custom render/styles, fractional steps, uneven labels, and vertical range indicators.
- **Interaction/motion:** React Aria provides pointer/touch drag, keyboard (arrows, Home/End, Page Up/Down), focus, accessible value announcements and form inputs. `onChange` reports updates; `onChangeEnd` marks drag completion. Thumb/mark transitions have reduced-motion overrides; the component does not animate autonomously.
- **API/dependencies:** controlled/uncontrolled number or number-array values, bounds, step, orientation, formatting, disabled state, accessible naming and render function. Compound `Slider.Output/Track/Fill/Thumb/Steps/Marks/Mark`; range render children create a thumb per value. Depends on React Aria Slider, locale state, HeroUI styles and Tailwind Variants.
- **Limits:** supply an accessible label; a vertical slider needs a bounded-height parent. Marks are labels only and out-of-range/non-finite marks disappear. Decorative step dots are aria-hidden and omitted for invalid ranges or more than 1,000 dots. Keep dot density usable and display explicit units in formatted output.
- **Flozio fit:** strong for continuous numeric preferences and dashboard filters (e.g. workload threshold or time-window size). For a few named workflow statuses, a select or segmented control communicates choices better.
- **Live status:** source-reviewed; no browser/live verification performed.
## Spinner

- **Evidence:** React component and unique SVG gradient IDs, style variants/CSS, Storybook, English docs, and all five documentation demos. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** compact inline SVG ring with two fading current-color gradients. Four sizes (16/24/32/40px) and five colors (accent default, current, success, warning, danger); demos add slow/default/fast rotation and custom styles.
- **Motion/accessibility:** rotates continuously every 0.75s by default; base CSS disables motion for reduced-motion users. Speed examples use 1.5s/0.4s and also honor reduced motion. Wrapper is `role=status`, defaults to `aria-label="Loading"`; SVG is hidden from assistive technology. No direct interaction.
- **API/dependencies:** size, color, className, and passthrough span props; React, HeroUI styles/Tailwind Variants. Caller controls when it appears. Contextual status text can replace the generic label.
- **Limits:** indeterminate only; no async state/progress or action disabling. For longer operations name what is loading; use Skeleton for content-shaped placeholders and ProgressBar for measurable completion.
- **Flozio fit:** good for brief save/filter refresh or inline panel waiting states where the affected action is clear.
- **Live status:** source-reviewed; no browser/live verification performed.
## Surface

- **Evidence:** component/context API, semantic variants and CSS, Storybook, English docs, all four demos and demo registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** static relative block with foreground text and one of default, secondary, tertiary, or transparent background roles. It adds no padding, radius, border, shadow, or layout. Examples show a content panel, four variants, form controls, and a customized billing panel.
- **Behavior:** wraps children in exported `SurfaceContext` carrying the selected variant; consumers must explicitly read that context. No interaction or motion.
- **API/dependencies:** required children, variant (default default), className, and passthrough div props. React and HeroUI styles/Tailwind Variants.
- **Limits:** spacing, dimensions, border/elevation and responsive layout are caller-owned. Transparent backgrounds and nested surfaces require deliberate contrast/layering.
- **Flozio fit:** useful foundation for task/project sections, filters, settings forms, and dashboard modules when tonal hierarchy helps; do not turn every region into a card.
- **Live status:** source-reviewed; no browser/live verification performed.
## Switch

- **Evidence:** Switch compound API, React Aria field/button composition and LabelContext, SwitchGroup source/styles, switch styles, Storybook, English docs, all documentation demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** compact horizontal track/thumb beside clickable label; 3 sizes, on/off, label before/after, optional state icon in thumb, optional description/error, controlled/uncontrolled, disabled/read-only/required/invalid, and visual horizontal/vertical collections.
- **Interaction/accessibility:** React Aria owns switch field/button semantics, keyboard/focus/pressed state, form integration, and selection callbacks. The Content slot is the clickable label area. Provide a visible label or accessible name. Description and FieldError belong as siblings of Content. Motion transitions track color/shadow and thumb position; motion-reduce disables them.
- **API/dependencies:** selection/default selection, boolean onChange, size, validation/disabled/read-only, name/value, and render props; Control/Thumb/Icon are visual anatomy. React Aria and HeroUI styles. SwitchGroup is only a layout wrapper and does not provide shared state or a semantic selection group.
- **Limits:** one switch is an independent boolean, not a mutually exclusive selector. Save persistence and grouped state are caller-owned. Icon examples use optional external icon assets.
- **Flozio fit:** good for independent notification/privacy/task-alert preferences with clear label and save feedback; unsuitable for workflow stages or mutually exclusive modes.
- **Live status:** source-reviewed; no browser/live verification performed.
## Table

- **Evidence:** compound API and React Aria wrappers, all table style slots, Storybook, English API docs, all 13 documentation demos and demo registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** semantic table with optional horizontal scroller, header/body/rows/cells/footer; primary card-like or secondary flat styling. Demos cover sorting, selection, expandable rows, pagination, empty state, load-more, column resizing, virtualization, custom cells and TanStack integration.
- **Behavior:** React Aria provides table navigation/semantics, selection, sortable columns and resizing. Dynamic collections map records to rows. `LoadMore` is a sentinel that invokes app callback when visible. Expansion, pagination, sorting model/data, fetching, empty messaging and persistence are composed by the application; footer is generic content.
- **API/dependencies:** row/column primitives plus SortableColumnHeader, Collection, ColumnResizer, ResizableContainer, LoadMore and Footer. Core React Aria Table and HeroUI styles; optional TableLayout/Virtualizer and TanStack integration.
- **Limits:** name the table and designate row headers. Stable row IDs and caller-managed data/state are required. Scrolling can make mobile data hard to scan; adapt columns/actions rather than assuming a wide grid. Virtualization/resizing need measurements and configuration; load-more needs consumer loading/error/dedup guards.
- **Flozio fit:** strong for dense task/project/member operations and reporting with a deliberate mobile fallback. Keep critical actions visible and connect sorting/paging/loading to real data.
- **Live status:** source-reviewed; no browser/live verification performed.
## Tabs

- **Evidence:** compound API, React Aria composition, overflow scrolling implementation, CSS variants/transitions, Storybook, English docs, all 11 demos and demo registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** horizontal or vertical tab strip with matching panel. Primary uses filled/pill indicator; secondary uses underline/border. Align start/center/end; optional separators; disabled/controlled/default-selected variants. Optional ListContainer adds scroll shadow, fades and directional chevrons for overflow.
- **Interaction/motion:** React Aria supplies tab navigation, keyboard/focus and selection. IDs link tabs to panels; List needs an accessible label. The selected indicator animates after a hydration-ready frame. CSS transitions honor reduced motion; overflow arrows scroll by 80% of viewport and account for vertical and RTL horizontal layout.
- **API/dependencies:** selectedKey/defaultSelectedKey/onSelectionChange, orientation, variant, align; List/Tab/Panel/Indicator/Separator/ListContainer. React Aria Tabs, HeroUI ScrollShadow and styles.
- **Limits:** panels and route persistence are caller-owned. Use for peer content within a context, not route navigation or linear steps. Overflow arrows supplement but do not fix unclear labels or mobile information architecture.
- **Flozio fit:** useful for adjacent project/task detail views or settings categories users switch among in place.
- **Live status:** source-reviewed; no browser/live verification performed.
## TagGroup

- **Evidence:** group and Tag/remove-button composition, React Aria collection, group/tag CSS, Storybook, English docs, all 11 demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** wrapping tag list with default/surface variants and small/medium/large sizes; text/icon/avatar prefixes, disabled tags, selection and close buttons. Optional field Label, Description, ErrorMessage and empty state.
- **Interaction:** React Aria provides focusable collection navigation and none/single/multiple selection. Controlled or default key sets, disabledKeys, and group disabled state. `onRemove` triggers an automatic per-tag remove button; custom `Tag.RemoveButton` replaces it. Caller removes data in callback. For icon/avatar content, provide a meaningful `textValue`.
- **API/dependencies:** TagGroup.List supports static or dynamic items/render functions. Size/variant flow through context to Tag; React Aria TagGroup, HeroUI Tag/CloseButton and styles.
- **Limits:** stable IDs and accessible naming are needed. Selection only filters data if application wires it to queries. Removal does not persist or animate out by itself.
- **Flozio fit:** useful for project/task filters, member/label assignment and removable category chips where choices wrap naturally; make persistence and resulting filters clear.
- **Live status:** source-reviewed; no browser/live verification performed.
## TextArea

- **Evidence:** React Aria wrapper and TextField context, styles/variants, Storybook, English docs, six docs demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** native multiline field with primary (shadow) or secondary (lower-emphasis/surface) appearance; optional full width, row count/size, and native resize. Examples cover surface, controlled text with character count, variants, and 3/6-row input.
- **Behavior/API:** standard textarea props and native editing; controlled/uncontrolled value. `variant` inherits TextField context when unset; `fullWidth` toggles width. React Aria TextArea and HeroUI field styling.
- **Motion:** hover/focus field transitions last 150ms and honor reduced-motion; otherwise no component-specific animation.
- **Limits:** no built-in label, description, validation, character counter, or save. Use TextField for validation/helper composition and provide an accessible label. Resize, rows, maxLength, and persistence are caller-owned.
- **Flozio fit:** task descriptions, project updates, meeting notes and feedback; choose a mobile-friendly height and pair with visible field labeling.
- **Live status:** source-reviewed; no browser/live verification performed.
## TextField

- **Evidence:** React Aria wrapper/context, styles, Storybook, English docs, all 12 demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** minimal vertical stack; Label/Input or TextArea/Description/FieldError provide their own visuals. FullWidth propagates to controls. Examples cover variants, surface, controlled text/counters, required, disabled, validation, server/client errors, native input types and multiline content.
- **Behavior:** React Aria coordinates accessible labeling/descriptions, field state, validation, focus, disabled/read-only, form naming and controlled/uncontrolled value. `variant` context flows to Input/TextArea; invalid CSS hides Description so FieldError can replace it. Focus-within reflects child focus.
- **API/dependencies:** fullWidth, variant context, string value/default/onChange, required/invalid/custom validation/behavior/errors, disabled/read-only, name and render props. React Aria TextField with separate HeroUI composition primitives.
- **Limits:** root alone does not make a complete labeled field; compose Label plus Input/TextArea. Placeholder is not a name. Async validation/persistence/submission/counters and save feedback are caller-owned. Child controls and FieldError have their own styling/API.
- **Flozio fit:** core for task/project creation and editing; pair controls with clear validation and save feedback.
- **Live status:** source-reviewed; no browser/live verification performed.
## TimeField

- **Evidence:** TimeField wrapper and shared date-input-group segments/prefix/suffix, styles, Storybook, English docs, all demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** labeled vertical field with locale-ordered editable time segments, optional prefix/suffix icon, helper/error message, and full-width option. Supports hour/minute/second granularity, 12/24-hour cycle, controlled value, disabled/required/invalid, min/max bounds, and form composition.
- **Interaction:** React Aria supplies segment-level keyboard entry/focus and accessible validation. Value uses `@internationalized/date` TimeValue. `minValue`/`maxValue` and custom validation enforce bounds; demo adds Set Now/Clear controls and a local simulated 9am–5pm form submit.
- **Limits:** this is segmented text entry, not a popup picker. Use visible Label/FieldError. Decide date/timezone interpretation in the application; avoid persisting a bare local clock time without that policy. Demo backend is simulated.
- **Flozio fit:** good for due-time, meeting scheduling and working-hours settings when timezone/date context is explicit.
- **Live status:** source-reviewed; no browser/live verification performed.
## Toast

- **Evidence:** provider/compound parts, queue adapter/timers, constants, React Aria unstable primitives, styles, Storybook, English API docs, all 11 demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** floating card stack in six top/bottom placements and five semantic variants. Collapsed stack expands on pointer/keyboard focus; rich/simple content, actions, custom indicators, promise state, queue updates and isolated queues are demonstrated.
- **Motion/timing:** 4s auto-dismiss default (0 persistent), 300ms exit retention, 12px gap, 3-toast visual cap, 0.05 stack scale. Motion-reduce suppresses animations. Timers pause while pointer/focus is in region and while page is hidden. Alt+T focuses the region; Escape collapses it. Touch does not trigger expansion.
- **Behavior/API:** global `toast`, semantic helpers, `.promise`, `.update`, close/clear/pause/resume; custom ToastQueue; Provider placement, cap, hotkey, spacing, expansion and custom render. Promise resolves/rejects by updating same toast; countdown starts after settle. Older queued toasts beyond visible cap remain queued. Dismiss callback precedes exit completion.
- **Limits:** implementation uses React Aria UNSTABLE Toast and adapts Stately timer/internal notification shape, so upgrade compatibility must be rechecked. This is transient in-memory feedback, not a notification history. Use page-level persistent treatment for critical errors; avoid flooding.
- **Flozio fit:** concise save, assignment, undoable delete and sync feedback; include useful recovery action and keep consequential errors available outside toast.
- **Live status:** source-reviewed; no browser/device live verification performed.
## ToggleButton

- **Evidence:** React Aria wrapper, group-size context, variants/CSS, Storybook, docs, all seven demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** rounded default or ghost button, selected/unselected, small/medium/large, icon+text or square icon-only. Real-world demo shows like, save/bookmark and pin actions.
- **Interaction/motion:** React Aria selection/keyboard/focus; controlled `isSelected/onChange` or `defaultSelected`. Press scales slightly; state colors and transform transition and honor reduced-motion.
- **API/dependencies:** selected/default, disabled, size, variant, `isIconOnly`, render-prop content. Size can inherit from group context unless directly set. React Aria ToggleButton and HeroUI styles.
- **Limits:** icon-only requires accessible name; persistence and action effects are caller-owned. Use only for independent reversible booleans.
- **Flozio fit:** favorite/bookmark/pin and compact independent filters; communicate state and persist it.
- **Live status:** source-reviewed; no browser/live verification performed.
## ToggleButtonGroup

- **Evidence:** React Aria group/context wrapper, child toggle interaction, group/button styles, Storybook, docs, all group demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** attached segmented row/column with joined edges and optional separators, or detached spaced buttons; full-width and small/medium/large. Single or multiple selection, disabled, controlled, and non-empty selection.
- **Interaction:** React Aria provides group keyboard/selection behavior. Each child needs a unique id. Group propagates size and disabled state; child can override disabled. It may adopt an enclosing slotted toolbar context; source adjusts role/orientation semantics accordingly.
- **Motion/API:** orientation, fullWidth, isDetached, size, selectionMode, selected/default keys, onSelectionChange and disallowEmptySelection. Selection styling inherits ToggleButton; separator opacity transitions honor reduced motion.
- **Limits:** suitable for related modes/options, not unrelated actions. `disallowEmptySelection` needs a maintained valid selection. Long labels may make full-width groups crowded.
- **Flozio fit:** task list modes (list/board/calendar), compact filters, or priority choices with few options; individual like/save/pin actions remain separate.
- **Live status:** source-reviewed; no browser/live verification performed.
## Toolbar

- **Evidence:** React Aria wrapper, orientation contexts for nested toggle groups/separators, styles, Storybook, docs, all five demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** horizontal or vertical grid-flow set of controls; optional attached rounded surface/padding/shadow. Demos combine toggle groups, button groups and separators.
- **Interaction:** React Aria provides composite toolbar keyboard navigation. Orientation is propagated to ToggleButtonGroup and to separators (perpendicular axis). Toolbar needs `aria-label` or `aria-labelledby`.
- **API/dependencies:** orientation and isAttached plus children/render props. Styling shell only; child controls implement actions and state.
- **Limits:** no action logic, shortcuts, persistence, or responsive overflow management. Keep toolbar controls coherent and icon-only controls named; provide mobile wrapping/overflow as needed.
- **Flozio fit:** focused task/project actions or view controls in a panel, especially frequent related actions.
- **Live status:** source-reviewed; no browser/live verification performed.
## Tooltip

- **Evidence:** trigger/content/arrow implementation, React Aria focus/overlay behavior, exit-hold and CSS-variable helpers, styles, Storybook, docs, all six demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** small positioned bubble with optional SVG arrow, four sides/aligned placements, custom trigger, hover/focus, controlled open state and CSS-configurable delays. Default delay 1500ms, close delay 500ms; offset 3px or 7px with arrow.
- **Interaction/motion:** React Aria provides delayed hover/focus opening, close delay, keyboard focus, and collision placement. Enter 150ms placement-aware; exit 100ms with overlay hold. CSS transitions honor reduced motion, but exit hold is not directly keyed to reduced-motion preference; keep policy in mind. Trigger is a focusable `div role=button`.
- **Limits:** supplemental content only; do not put essential instructions/actions solely in tooltip. Ensure touch users can discover critical help, and custom trigger children do not create nested interactive roles. Theme delay variables can be overridden per root.
- **Flozio fit:** concise secondary labels for unfamiliar controls or icon-only toolbar actions; essential names/help stay visible/accessibly connected.
- **Live status:** source-reviewed; no browser/live verification performed.
## Typography

- **Evidence:** semantic React Aria Text wrapper, type/slot variants, Prose CSS, Storybook, English docs, all six demos and registry. Hashes are recorded in `catalog.json`.
- **Appearance/flavors:** h1-h6, body/base/sm/xs, inline code, default/muted color, four weights, four alignments, one-line truncation; convenience Heading/Paragraph/Code wrappers and a Prose container for rich HTML.
- **Behavior:** each type maps to a semantic p/code/h1-h6 element by default; render may override. Prose styles regular headings, paragraphs, lists, links, blockquotes, code/pre, images and rules without changing their HTML semantics. Static; no motion.
- **Limits:** preserve heading order for document hierarchy; truncation can hide content; use Prose for editorial content, not all app UI. Reserve xs body for metadata.
- **Flozio fit:** core for task/project hierarchy, metadata, description prose and inline code.
- **Live status:** source-reviewed; no browser/live verification performed.
