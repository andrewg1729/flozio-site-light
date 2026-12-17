# JollyUI direct source reviews

Pinned checkout: `jolbol1/jolly-ui` at `aac97a84f8e0c2071a5e255c2f6ec190e238c1c2`, MIT. Source links and SHA-256 hashes for each published style are stored in `catalog.json`. The `default` and `new-york` directories are distinct source flavors. These notes describe source inference, not live rendering. The catalog records all 35 UI items, 274 examples and five blocks as source-reviewed. Shared UI records compare default/New York flavors; examples are single-published-flavor where only one file is listed. Every catalog source hash was rechecked against the pinned checkout (354/354 exact).

## Breadcrumbs (`default`, `new-york`)

**Appearance and structure.** `Breadcrumbs` wraps React Aria's generic Breadcrumbs collection with a compact wrapping flex row, muted small text, and responsive spacing. `BreadcrumbItem` creates inline link/separator groups. `BreadcrumbLink` changes foreground color on hover, fades disabled links, and restores current links. `BreadcrumbPage` renders an Aria Link without an `href` type and applies normal-weight foreground text. `BreadcrumbSeparator` is decorative/hidden from AT and defaults to a right chevron; `BreadcrumbEllipsis` is decorative/hidden and shows horizontal dots plus sr-only “More”. No animation beyond link color transition.

**Behavior/API.** Uses generic `AriaBreadcrumbsProps<T>`, `AriaBreadcrumbProps`, `AriaLinkProps`, and native span props. The React Aria collection provides breadcrumb semantics, current/disabled state and link behavior; client-side routers require root `RouterProvider`. The library intentionally does not add a navigation landmark: callers wrap it in `<nav aria-label>` when it is page navigation. Separator children may replace the default icon. No reduced-motion or responsive behavior branch beyond wrapping and spacing.

**Flavor comparison.** Both flavors preserve structure, class behavior, and API. Default uses Lucide `ChevronRight` and `MoreHorizontal`; New York uses Radix `ChevronRightIcon` and `DotsHorizontalIcon`. This changes icon dependency and rendered glyphs, not interaction or spacing. Source files are direct imports from each flavor directory.

**Dependencies and limits.** React Aria Components, local `cn`, and icon pack per flavor. Current page item is implemented as a link-like Aria Link without href (callers should use the intended current semantics and verify router integration in their app). Generic composition leaves child order and labels to the caller. No standalone `field.mdx`-style relation; docs exist at `content/docs/components/breadcrumbs.mdx` and link to the Breadcrumbs API.

**Flozio fit: candidate.** Useful for nested resource/product workflows and contextual subpages; keep to a short hierarchy and only add a navigation landmark when its role is navigation. Tags: breadcrumb, hierarchy, navigation, resource-detail, responsive-wrap, icon-variant.

### Breadcrumbs published examples

All six examples are single source files under `default/example/breadcrumbs/` and import the default style explicitly; no parallel New York example files are published. `breadcrumbs-demo` shows Home → Docs → current Breadcrumbs using href links and the current-page wrapper. `breadcrumbs-dropdown` replaces one ancestor with an interactive MenuTrigger/popover, but its Documentation/Themes/GitHub MenuItems have no destinations or action handlers, so they demonstrate menu composition rather than navigation. `breadcrumbs-disabled` sets `isDisabled` on the whole collection. `breadcrumbs-ellipsis` hides a middle hierarchy segment visually with the decorative ellipsis while retaining surrounding Docs and current page. `breadcrumbs-separator` overrides the default chevron with Lucide Slash. `breadcrumbs-items` renders a collection from local state and `onAction` truncates the hierarchy through the chosen item; its three sample labels are generic demo content. No example adds animation or changes the parent API. Each source file and hash is in the catalog.

## Button (`default`, `new-york`)

**Appearance and structure.** A React Aria Button styled as an inline-flex, centered, whitespace-preserving control. CVA supplies six variants (default, destructive, outline, secondary, ghost, link) and four sizes (default, small, large, icon). Hover changes fill/underline by variant; disabled state blocks pointer events and reduces opacity; keyboard focus gets a visible ring. It is a semantic button, not an anchor.

**Behavior/API.** `ButtonProps` extends React Aria `ButtonProps` and CVA variant/size props; defaults are `variant="default"`, `size="default"`. Render props are composed so caller class names work across React Aria render states. React Aria normalizes mouse, touch, and keyboard activation through `onPress`, `onPressStart`, `onPressEnd`, and `onPressChange`; loading is demonstrated by a separate example rather than built into Button. Disabled, focus-visible, hovered, and pressed states are driven by React Aria data attributes. No custom motion/reduced-motion code.

**Flavor comparison.** Both expose the same variants and API. New York removes ring-offset-background, uses a 1px focus ring without ring offset (default is 2px plus 2px offset), adds a small shadow to filled/destructive/outline/secondary variants, and reduces default size from h-10 to h-9, small h-9 to h-8 (with `text-xs`), large h-11 to h-10, and icon size 10 to 9. Default has no added shadow. These differences change weight/density and focus treatment; choose one style consistently with the host design.

**Dependencies and limits.** React Aria Components, CVA, local `cn`; no external assets. Use the Link component when navigation is intended, as the official docs explicitly distinguish button actions from links. The core source does not provide a loading state, icon sizing, or async feedback policy.

**Flozio fit: candidate.** Appropriate for real actions in setup, integrations, and resource workflows. Prefer explicit action labels and preserve visible keyboard focus. Tags: button, action, primary, destructive, outline, secondary, ghost, link-style, keyboard, touch.

### Button published examples

The ten registry examples all import `default/ui/button.tsx`; they demonstrate variant coverage rather than separate UI flavors. `button-demo` is the default primary. `button-secondary`, `button-destructive`, `button-outline`, and `button-ghost` each exercise one CVA variant. `button-icon` is an outline icon-only control and supplies `aria-label="Next"`. `button-with-icon` places a Mail glyph before the “Login with Email” label. `button-link` applies the Button's link variant classes to a React Aria Link, but supplies no `href`; it is a visual sample, not a working destination. `button-press` calls `alert` on the normalized `onPress` event. `button-loading` is simply disabled and contains an unconditional `animate-spin` Loader2 plus “Please wait”; there is no actual async operation, state transition, or reduced-motion guard. These are static/example states, not built-in Button modes. Hashes and registry mapping are in `catalog.json`.

## Calendar and RangeCalendar (`default`, `new-york`)

**Appearance and structure.** The exported `Calendar` and `RangeCalendar` are direct React Aria aliases. `JollyCalendar` and `JollyRangeCalendar` compose a month header, previous/next buttons, heading, weekday grid, and date cells. Cells are ghost Button styles with distinct disabled, selected, hovered range endpoint/interior, outside-month, current-day, unavailable, and invalid states. Range interiors use square joined cells; errors render through React Aria's `errorMessage` slot. Header arrows swap direction for RTL.

**Behavior/API.** Generic props inherit React Aria Calendar/RangeCalendar APIs, including controlled/uncontrolled value, min/max, selection granularity, visible range, date availability, locale, and validation. Wrappers add optional `errorMessage` and `className`; date math uses `@internationalized/date` and local timezone for today's highlight. React Aria owns focus, keyboard navigation, selection, locale and RTL semantics. No custom animation or reduced-motion branch. The two wrappers use render-prop class composition and do not add explicit default dates or selection state.

**Flavor comparison.** Same date logic and API. New York switches from Lucide chevrons to Radix icon components, imports the matching New York Button styles, and reduces weekday/header cells from w-9 to w-8 and day buttons from size-9 to size-8. This is a denser calendar, not a behavior fork. RTL-aware direction reversal is retained in both.

**Dependencies and limits.** React Aria Components, `@internationalized/date`, local `cn`, matching style's Button and icon pack. Calendar functionality is delegated to React Aria; this package's visual layer does not define availability rules or persistence. `CalendarCell` checks range state via `RangeCalendarStateContext`, so custom composition must preserve the context when relying on range-specific styles.

**Flozio fit: candidate.** Useful for scheduling/availability selection in a real workflow; choose single-date vs range based on the task and provide explicit locale, timezone, availability, and validation. Tags: calendar, date-picker, date-range, scheduling, availability, locale, rtl, keyboard.

## Checkbox and CheckboxGroup (`default`, `new-york`)

**Appearance and structure.** A React Aria Checkbox label row with a custom 16px square border and a Check or Minus glyph for selected/indeterminate state. Focus-visible, disabled, and invalid states are styled using React Aria data attributes. `CheckboxGroup` is an Aria alias; `JollyCheckboxGroup` adds optional Label, description, error message, and a vertical gap layout. Text is rendered as checkbox children, so the visible label remains caller-provided.

**Behavior/API.** `Checkbox` forwards React Aria `CheckboxProps`; it accepts render-prop children and tracks selected/indeterminate states from Aria. `JollyCheckboxGroupProps` inherits group selection and validation props and adds `label`, `description`, and string/function `errorMessage`. React Aria supplies native keyboard and assistive technology behavior; this implementation adds no custom state or animation. No reduced-motion branch.

**Flavor comparison.** Behavior and public API match. Default uses Lucide Check/Minus, ring-offset styling, a 2px focus ring plus offset, and removes both generic focus outlines. New York uses Radix CheckIcon/MinusIcon, shadow instead of ring-offset, 1px focus ring without offset, and keeps only focus-visible reset. Glyph package and small control finish change; selection, indeterminate, disabled, invalid behavior do not.

**Dependencies and limits.** React Aria Components, Lucide (default) or Radix icons (New York), local `cn`, local Field/Label/Error components. The icon glyph is sized 16px inside a 16px square; ensure the chosen theme has sufficient contrast. Generic checkbox semantics depend on meaningful child labels; no label prop is added to the standalone control.

**Flozio fit: candidate.** Useful for multi-select preferences, permissions, and setup choices where independent on/off options make sense; use CheckboxGroup for related sets with a group label and validation. Tags: checkbox, selection, settings, permissions, form-validation, indeterminate, accessible.

## Color family (`default`, `new-york`)

**Appearance and structure.** This is a thin styled export set over React Aria color primitives: ColorPicker, ColorSlider, ColorField, ColorWheelTrack, SliderOutput, ColorWheel, ColorArea, SliderTrack, ColorThumb, ColorSwatchPicker, ColorSwatchPickerItem, and ColorSwatch. The area is fixed at 192px square; the slider track is 192px wide by 28px; the thumb is 20px and grows to 24px on keyboard focus; swatches are 32px. Swatch groups wrap with 8px gaps; selected, disabled, and focus-visible swatches have distinct border/opacity/ring states. The wheel defaults to outer radius 100 and inner radius 74.

**Behavior/API.** Most exports directly inherit React Aria props and state, including color formats, controlled/uncontrolled values, channel selection, keyboard/pointer handling, and accessibility. `ColorWheel` replaces required radii with optional `outerRadius`/`innerRadius` defaults and forwards the remaining wheel props. No local color state or custom animation is implemented; no reduced-motion branch.

**Flavor comparison.** The two `color.tsx` flavor files are byte-identical at this pinned commit: same exports, dimensions, defaults, dependencies, and styling. This is actual file identity, not assumed parity. Examples are separately published once under the default registry and still need inspection.

**Dependencies and limits.** React Aria Components and local `cn`; no image/icon assets. The package imposes fixed area/slider/swatch dimensions, while the underlying primitives own the active color model and interaction behavior. Provide labels and an appropriate format in the picker composition.

**Flozio fit: conditional.** Good for an actual theme/brand-color editor in workspace or site settings; overkill as a static color swatch decoration. Tags: color-picker, color-area, color-wheel, color-slider, swatches, theme-editor, customization.

### Color published examples (15)

All examples are separate one-off default-style source files; the New York style has no paired example artifacts. `color-area` composes the fixed two-axis area and thumb with underlying Aria defaults; `color-slider` supplies a red HSL value and a hue channel; `color-wheel` composes wheel, track, and thumb; `color-swatch-picker` controls a six-color set from initial `#A00`, updating selected color state. The 11 dialog picker examples share a swatch-button → popover → dialog shell, HSB saturation/brightness plane, hue strip, and five fixed swatches unless noted:

| Example | Distinct source configuration and behavior |
| --- | --- |
| `color-picker-hex` | Starts at `#f00`; one `ColorField` configured with `colorSpace="hsb"` is labeled “Hex”, so the label does not match the field's HSB model. |
| `color-picker-hexa` | Starts at `#FF000050`; adds HSB alpha strip with checkerboard background, default color field labeled Hex, and a separate alpha field. |
| `color-picker-hsb` | Starts at `hsb(120, 100%, 100%)`; generates numeric/text fields from HSB channels. |
| `color-picker-hsba` | Starts at HSBA and adds hue/alpha strips, but its numeric channel fields are generated from HSL (plus alpha), so the “HSBA” label and chosen channel model diverge. |
| `color-picker-hsl` | Starts at HSL yellow; uses HSB plane/hue strip while numeric fields represent HSL channels. |
| `color-picker-hsla` | Starts at HSLA blue with alpha .8; adds HSB alpha checkerboard strip and HSL fields plus a separate alpha field. |
| `color-picker-rgb` | Starts at RGB green; uses HSB plane/hue strip and editable RGB channel fields. |
| `color-picker-rgba` | Adds alpha strip/checkerboard and RGBA channel fields. Its initial source string supplies alpha `80` in `rgba(230,0,255,80)`; whether the pinned React Aria parser accepts/clamps that value requires a dependency-level targeted check, so treat the initial alpha as questionable. |
| `color-picker-slider` | Starts at HSL yellow; a controlled select switches RGB/HSL/HSB channel-slider set, each with label and live SliderOutput, plus a separate alpha slider. |
| `color-picker-multi` | Starts at HSL yellow; keeps the visual HSB plane/hue strip, lets the user switch RGB/HSL/HSB editable numeric fields, and uses swatches. Unlike the slider version, it has no alpha control. |
| `color-picker-eye` | Same multi-space picker plus a feature-detected EyeDropper button; absent browser API removes the button. On success it parses returned sRGB hex into picker state. It does not catch user cancel/rejection or API errors. |

The picker examples hold value in local React state and use React Aria's ColorPicker context for synchronizing areas, sliders, fields, and swatches. Trigger/button/dialog/select primitives supply interaction; no example adds custom motion or reduced-motion logic. The explicit source mismatches in Hex/HSBA and the out-of-range-looking RGBA seed are retained as source findings, not silently normalized. See per-record hashes in `catalog.json`.

## ComboBox (`default`, `new-york`)

**Appearance and structure.** A labeled vertical field contains a bordered FieldGroup with text input and ghost icon button, followed by optional description/error and an anchored list popover whose width tracks the trigger (`--trigger-width` + 4px). The list box scrolls and clips to the inherited max height. `Combobox`, item/header/section/collection pieces are aliases to React Aria or the library's ListBox wrappers; `JollyComboBox` composes the common field layout.

**Behavior/API.** Generic `JollyComboBoxProps<T>` inherits Aria ComboBox props except children, then requires children as ReactNode or item render function; adds optional label, description, and string/function validation message. Aria owns controlled selection/input, filtering, keyboard navigation, listbox semantics, and popup behavior. Input forwards Aria props and styles disabled state. No local state, custom animation, or reduced-motion branch.

**Flavor comparison.** Structure and behavior match. Default uses Lucide `ChevronsUpDown`; New York uses Radix `CaretSortIcon`. Both use the selected flavor's Button, Field, ListBox, and Popover through local imports.

**Dependencies and limits.** React Aria Components, local `cn`, Button, Field, ListBox, Popover, and one flavor's icon package. The icon trigger has no explicit text label in the wrapper; confirm the accessible name from the ComboBox/trigger composition when integrating. Caller owns option data, filtering/rendering policy, async loading, and persistence.

**Flozio fit: candidate.** Strong fit for searchable workspace/project/member pickers where choosing from a large set is useful; require labels, empty/loading states, and real result data. Tags: combobox, searchable-select, autocomplete, options, form-validation, async-picker.

### ComboBox published examples (11)

All examples use default flavor and explicit React Aria child composition. `combobox-demo` is a static six-animal list; `combobox-content` passes nine majors through `defaultItems` and a typed render function; `combobox-description` adds required named form value and description; `combobox-disabled` disables the whole picker; `combobox-links` gives four list items external href/target blank (client-side app routing needs RouterProvider per docs); `combobox-menu-trigger` repeats the same animal list for `input`, `focus`, and `manual` open policies; `combobox-reusable` demonstrates `JollyComboBox` with required flavor choices plus label/help text; `combobox-sections` uses static Fruit/Vegetable groups; `combobox-sections-dynamic` maps grouped `defaultItems` via `ComboboxSection` and `ComboboxCollection`; `combobox-text-slots` gives three options explicit accessible label/description text slots and textValue; `combobox-validation` places a required named field in a Form with FieldError and Submit. No examples implement remote loading despite the docs describing data-backed collections as a supported pattern; no custom animation is present. All defaults and unique handlers are described here by exact registry ID, and hashes are attached in the catalog.

## Disclosure and DisclosureGroup (`default`, `new-york`)

**Appearance and structure.** React Aria Disclosure wrapped in a minimum-width group. A header is a heading containing a trigger button with label and a chevron that rotates 180° over 200ms when expanded. A panel clips overflow and applies small text plus vertical padding. When nested in a DisclosureGroup, each disclosure receives bottom-border separation except the last. Group and panel primitives delegate state to React Aria.

**Behavior/API.** `Disclosure` and `DisclosureGroup` forward React Aria props; custom header only accepts children and className; custom panel accepts Aria panel props plus required children, with its className applied to the inner padded div. React Aria provides expansion state and keyboard semantics. Source includes `transition-all` on the panel and chevron transform, but no explicit custom height/keyframe implementation. No reduced-motion branch. Group state is read through `DisclosureGroupStateContext` to alter separators.

**Flavor comparison.** Same behavior/API; New York imports its Radix chevron and adds `text-sm` to header text plus muted color to the chevron. Both retain the 200ms rotation utility and same focus ring declarations.

**Dependencies and limits.** React Aria Components, local `cn`, icon package. Header does not expose all trigger ButtonProps; callers configure disclosure state via parent Aria props. Panel's `className` targets its inner content; the outer panel class is fixed. Do not claim a measured panel expand animation from class names alone.

**Flozio fit: candidate.** Useful for compact progressive detail such as FAQ, settings groups, and secondary technical information; keep content order stable and avoid hiding required next steps. Tags: disclosure, accordion, progressive-disclosure, faq, settings, expand-collapse.

## Tree (`default`, `new-york`)

**Appearance and structure.** Wraps React Aria's explicitly `UNSTABLE_Tree`, `UNSTABLE_TreeItem`, and content alias. Items indent from `--tree-item-level`, use child-row-specific spacing, and show an expand chevron that rotates 90° over 200ms. An Info button is exported alongside each item; it carries a hardcoded accessible label. The tree scrolls vertically and items have focus, disabled, and hierarchy styling.

**Behavior/API.** Generic Tree and TreeItem forward React Aria props; TreeItemContent is a direct alias. TreeItemExpandButton forwards ButtonProps and uses the Aria `chevron` slot so React Aria controls expansion. TreeItemInfoButton accepts ButtonProps in its signature but does not spread `...props` onto the rendered Button, so caller event/disabled/slot props are lost; it hardcodes `aria-label="Info"`. Aria owns tree keyboard/focus/selection/expansion behavior. No reduced-motion branch.

**Flavor comparison.** Same underlying unstable API and structural behavior. New York adds `text-sm` to the tree, muted color to disclosure/info icons, and switches Info to Radix `InfoCircledIcon`; chevron remains the same package/source in this pair. Focus styling otherwise matches.

**Dependencies and limits.** React Aria Components unstable tree API, local `cn`, icon package. Unstable API may change upstream. The info helper's dropped props are a material integration limitation; use a separately wired button if an action must work. Tree semantics depend on proper nested collection data and item render content.

**Flozio fit: conditional.** Use for genuinely hierarchical resources, folders, categories, or settings; avoid for flat navigation, and replace/fix the info action before adopting it. Tags: tree, hierarchy, file-browser, navigation, expansion, selection, unstable-api.

### Disclosure examples (2)

`disclosure-demo` is a single collapsed System Requirements row with one text panel. `disclosure-group` composes Personal Information and Billing Address panels under a DisclosureGroup with the first key expanded initially; both panels are illustrative form placeholders, not actual forms. These examples establish independent disclosure and grouped default-expanded state. The official docs label React Aria Disclosure alpha. No custom animation beyond the source chevron transition.

### Tree example (1)

`tree-demo` supplies a recursive Files collection (Documents → Project → Weekly Report; Photos → Image 1/Image 2) in a fixed 250px width tree, enables multiple selection, adds Checkbox in the Aria selection slot, and renders the expand helper only for non-leaves. It also renders `TreeItemInfoButton` on every row without an event handler; the helper itself drops caller props, so it is an inert-looking Info action in this example. Official docs label React Aria Tree beta. The example uses default flavor; no separate New York demo source is published.

## DatePicker and DateRangePicker (`default`, `new-york`)

**Appearance and structure.** Each wrapper builds a vertical labeled field, ghost date input and calendar-icon button, optional description/error, and a popover dialog containing the shared Calendar or RangeCalendar composition. Range mode displays start and end date inputs separated by a decorative hyphen, with one calendar icon. Popover content becomes a two-column layout at `sm` and above when the dialog width permits.

**Behavior/API.** Generic wrappers forward React Aria DatePicker/DateRangePicker props and add label, description, errorMessage; date values, constraints, locale, calendar opening, keyboard interaction, and validation are owned by React Aria. DatePickerContent forwards Dialog props and adds `popoverClassName`; its `className` styles the dialog. It does not add default date values or custom state. No local animation/reduced-motion branch.

**Flavor comparison.** Same composition and behavior. New York uses Radix CalendarIcon, and imports its own FieldGroup and Popover directly to ensure style consistency; matching Button, Calendar, DateInput are local imports. No date parsing/conversion difference is visible in this source pair.

**Dependencies and limits.** React Aria Components, local `cn`, style-matched Button/Calendar/DateInput/Field/Popover, and icon package. Provide locale, timezone/value constraints, and real validation rules. This source composes one month by default; multi-month and availability rules must be supplied through Aria props or further composition.

**Flozio fit: candidate.** Good for scheduling and date filters when a precise date or range is part of a real workflow. Tags: date-picker, date-range, scheduling, form, validation, locale, calendar-popover.

### Calendar and RangeCalendar published examples (17)

The eight `calendar-*` examples use a single named appointment-date month unless noted: `calendar-demo` is the basic grid; `calendar-disabled` sets `isDisabled`; `calendar-readonly` pins today's value and sets `isReadOnly`; `calendar-validation` adds today as `minValue`; `calendar-unavailable` disables weekends plus three relative date ranges; `calendar-error` controls today's value and toggles invalid/message state for weekends; `calendar-multi` requests three visible months and renders offsets 0/1/2 inside a horizontally scrollable flex row; `calendar-reusable` uses `JollyCalendar` with an error string but no explicit invalid value. The nine `range-calendar-*` examples parallel these for trip dates: basic, disabled, read-only with a one-week selected range, min-date validation, unavailable ranges, reusable wrapper, multi-month horizontal layout, custom non-contiguous weekends, and error. Two sample range-length checks are wrong: both the dynamic error's `range.end.compare(range.start) > 7` and the date-range picker equivalent compare an ordering result to 7, so they can never report a range over seven days. `range-calendar-unavailable` only disables the shown relative intervals; its source imports but does not use `Text`. The shared examples use the default source flavor; the paired New York component style difference remains the calendar dimensions/icon package described above. No custom motion appears in these examples.

### DatePicker and DateRangePicker published examples (19)

The nine `datepicker-*` examples cover a base calendar popover; required form submission with minValue; custom weekend validation; description/help text; an actual reusable `JollyDatePicker`; unavailable weekends plus relative ranges; timezone-aware default values; and granularity demonstrations at `second` and `day` precision. The timezone example seeds a Los Angeles `ZonedDateTime`; the granularity example uses an absolute timestamp converted to local time and documents a React Aria type mismatch with `@ts-expect-error`.

The ten `date-range-*`/`date-range-picker-*` examples use start/end segmented fields and RangeCalendar: base range; description; required submit validation with `startName`/`endName`; min-date plus named form fields; custom range-length validation; day vs second granularity on one controlled range; reusable required `JollyDateRangePicker`; zoned start/end defaults around a daylight-saving date; unavailable ranges with disabled dates and an overlap validation message; and non-contiguous weekends. Range-picker examples set a 320px minimum field group. Both “over 7 days” custom validators compare `CalendarDate.compare()` with 7; that method yields an ordering result, so the condition is always false. The unavailable-range DateRangePicker's separate overlap validator uses interval comparisons and is the working example of custom range validation. All use the default source style and contain no custom animations. React Aria built-in required/min/max validation remains delegated to the library.


## DateField and TimeField (`default`, `new-york`)

**Appearance and structure.** React Aria DateField and TimeField are direct aliases. `DateInput` renders editable date/time segments using Aria DateInput; focused segments receive accent fill, placeholders are muted, disabled segments fade, and invalid segments use destructive colors. The wrapper composes field-group border/ring variants and small type. `JollyDateField` and `JollyTimeField` add vertical label, optional description and validation error.

**Behavior/API.** `DateInput` forwards DateInput props except caller children (segments are always rendered by an internal function) and accepts FieldGroup `variant`. `JollyDateField<T>` and `JollyTimeField<T>` forward generic React Aria field props and add label/description plus string/function errorMessage. Date segment editing, keyboard navigation, locale, calendar/timezone values, granularity, and validation are owned by React Aria. No custom motion or reduced-motion branch.

**Flavor comparison.** `datefield.tsx` is byte-identical in default and New York at this commit. TimeField and DateField share one registry UI record and one file; the `timefield.mdx` page is documentation for those exports, not a second style implementation.

**Dependencies and limits.** React Aria Components, `class-variance-authority` through FieldGroup, local `cn` and Field/Label/Error helpers. The wrappers add no date/time default, timezone conversion, or value validation policy. Caller supplies meaningful granularity and values. Description slot formatting differs slightly: DateField applies muted small text; TimeField sets only the description slot class supplied by React Aria.

**Flozio fit: candidate.** Useful for structured date/time entry in appointments, availability, or scheduling forms when segmented input is more efficient than a picker. Tags: date-field, time-field, segmented-input, scheduling, granularity, timezone, validation.

### DateField and TimeField published examples (15)

The seven `datefield-*` examples are: base Birth date segmented field; required Appointment date with description; `JollyDateField` reusable required wrapper; required Form submit; required minValue=today Form validation; timezone comparison between `parseZonedDateTime` in Los Angeles and an absolute timestamp parsed to local time; and controlled day-vs-second granularity examples. That granularity example controls both fields with the same state and also passes `defaultValue` even though `value` makes it controlled; it carries `@ts-expect-error` for a React Aria type issue.

The eight `timefield-*` examples show a basic Event time, description, required reusable `JollyTimeField`, required form submission, min/max 9–17 with an initial default of 8 (out of range), custom 15-minute validation seeded at 09:25, second precision from an absolute timestamp, and a Los Angeles zoned-time value. `name="time"` is supplied on form min/max and required examples for submission. All TimeField demos reuse the `DateInput` adapter from this same file. No custom motion/reduced-motion behavior is present.

## Dialog and Modal (`default`, `new-york`)

**Appearance and structure.** `Dialog`/`DialogTrigger` are React Aria aliases. The library supplies a black translucent full-screen overlay (opacity 80%), centered max-width-lg modal with border/shadow and fade/zoom/slide entry/exit, plus four side-sheet variants. Sheets are fixed full-height panels: top/bottom span viewport width with border; left/right use 75% width, max-sm width at small breakpoints. Header, footer, title, and description helpers style common content regions. A close X button is shown by default, positioned top-right with sr-only “Close”.

**Behavior/API.** `DialogOverlay` forwards Aria ModalOverlay props and defaults `isDismissable=true`. `DialogContent` combines React Aria Modal and Dialog; it inherits Modal props except children, supports optional children render function, `role`, `closeButton=true`, and CVA side. Render props receive `close`; the built-in close button calls it. React Aria owns focus, modal semantics, keyboard dismissal and restoration. Entry durations are 500ms for sheets and 200ms for centered panels; exits are 300ms; overlay fades. No reduced-motion branch. DialogDescription is a native `p` and does not assign a description slot/id in this helper, so consumers should ensure the dialog's descriptive relationship if relying on it for accessible naming.

**Flavor comparison.** Same API, layout, dismissal, and animation. Default uses Lucide X; New York uses Radix Cross2Icon. The glyph source changes only.

**Dependencies and limits.** React Aria Components, CVA, Tailwind animation utilities, local `cn`, one icon package. The close button is not labeled with a custom label but has sr-only “Close”. Alert examples with `isDismissable=false` still close from explicit buttons. The Delete buttons are demonstrations and do not delete anything. DialogDescription is not programmatically connected by this helper alone.

**Flozio fit: candidate.** Candidate for short, task-focused forms or confirmations with clear consequence and real actions; use side sheets for contextual edit tasks. Avoid claiming a destructive action completed when the sample handler only closes. Tags: dialog, modal, alert-dialog, confirmation, form, side-sheet, overlay, focus-management.

### Dialog and Modal published examples (8)

Four `dialog-*` examples: `dialog-demo` opens a sign-up form, auto-focuses First Name and closes on Save; `dialog-alert-demo` is an alertdialog with outside dismissal disabled and Cancel/Delete both closing without performing the named action; `dialog-sheet` uses the right-side sheet for the same two-field edit form; `dialog-popover` is actually a separate React Aria Popover/PopoverDialog “Help” surface, so it demonstrates a related non-modal anchored overlay rather than DialogContent. Four `modal-*` examples: `modal-demo` repeats the sign-up form; `modal-sheet` repeats the right sheet; `modal-dismissable` uses alertdialog and disables outside dismissal but leaves explicit Cancel/Delete close actions; `modal-keyboard-dismissable` blocks keyboard dismissal while leaving default outside-click dismissal in place, and the same buttons close it. Form examples are visual only; Save has no persistence or submit form handler. All examples import default flavor; no custom animation beyond Dialog source transition states.

## DropZone (`default`, `new-york`)

**Appearance and structure.** A dashed 300×150 centered drop target. While Aria reports `data-drop-target`, it becomes solid, primary-bordered, and accent-filled; keyboard focus gets a 2px ring plus offset. Otherwise it is a static rounded panel with small text.

**Behavior/API.** Thin wrapper forwarding `DropZoneProps` and render-state class names; React Aria supplies drop events, accepted item model, keyboard semantics, focus and active target state. No custom state or animation. No accepted-type policy, upload handler, or result display is added by the core. No reduced-motion branch.

**Flavor comparison.** The default and New York source files are byte-identical.

**Dependencies and limits.** React Aria Components and local `cn`; no custom assets. Fixed 300×150 dimensions need a host override for narrower layouts. Consumer must define allowed types, processing, errors, and storage.

**Flozio fit: conditional.** Useful where people really add assets or documents; require accepted formats and a real processing/upload flow rather than presenting a drop target as complete upload behavior. Tags: dropzone, file-upload, drag-and-drop, file, keyboard, upload-workflow.

### DropZone published examples (2)

`dropzone-demo` changes its copy from “Drop files here” to “Successful drop!” on any drop, without reading payloads. `dropzone-file` filters dropped items to files and lists their names; a nested FileTrigger with `allowsMultiple` offers a selection-button path (useful where direct drag/drop is unavailable), then it lists selected names too. Neither example uploads or validates/reads file contents. FileTrigger selection uses `@ts-expect-error` around `Array.from(e)`. Both examples use default style; no motion.

## Field and form helpers (`default`, `new-york`)

**Appearance and structure.** `Label` is a React Aria Label with 14px medium text and disabled/invalid group states. `FormDescription` is Aria Text in the description slot with muted small text. `FieldError` is Aria FieldError in destructive small/medium text. `FieldGroup` is an Aria Group; default variant is a 40px-high, full-width bordered inline container with background, horizontal padding, and focus-within ring; `ghost` removes its extra frame. Disabled groups reduce opacity.

**Behavior/API.** All wrappers forward their corresponding Aria props and merge classes. Label uses CVA state selectors. FormDescription deliberately fixes the slot to `description`; FieldError leaves Aria validation-state visibility to its context. FieldGroup extends Aria Group props with CVA `variant` (`default`/`ghost`). React Aria Form drives submit and validation behavior; the field file itself adds no form state or animation.

**Flavor comparison.** Both flavors keep the same API and aria state rules. New York makes descriptions and errors `0.8rem` instead of `text-sm`; default FieldGroup is h-9 instead of h-10, transparent instead of background-filled, py-1 instead of py-2, uses shadow-sm/transition-colors instead of ring-offset background, and focus-within 1px ring without offset instead of 2px plus offset. Ghost variant stays empty.

**Dependencies and limits.** React Aria Components, CVA, local `cn`; consumed alongside each control's own label/input/error composition. `FieldGroup` is a generic group, not itself a labelable form control. Pair fields with the correct `slot="description"` and FieldError context.

**Flozio fit: candidate.** Shared visual/validation helpers for account, workspace, and scheduling forms; choose one style consistently and connect validation/submission to actual data. Tags: form, field, label, description, validation, input-group, aria.

### Form published examples (3)

`form-demo` shows required email TextField with label, Input, FieldError, and submit button; it demonstrates browser/native validation default. `form-validation` passes server-style `validationErrors` to a named Username field and renders FieldError. `form-validation-behavior` sets `validationBehavior="aria"`, seeds `admin`, and adds a field validator that rejects that value with “Nice try.” Docs specify that this mode announces validation while editing and does not block submit like native behavior. All three examples use default flavor and no custom motion.

## GridList (`default`, `new-york`)

**Appearance and structure.** Scrollable vertical collection in a rounded bordered popover-colored surface with shadow, 8px gap and inset padding. Items have hover/selected accent fill, disabled opacity, focus ring and reduced opacity while dragging. Consecutive selected rows lose adjoining corner radii through scoped `.jolly-GridList` CSS; drop indicators get a primary outline. Empty state centers its content in padded space. If Aria enables dragging, each row renders a drag-grip button; if selection is multiple/toggle, it adds the matching flavor Checkbox.

**Behavior/API.** Generic GridList forwards Aria GridList props; GridListItem forwards item props and computes `textValue` from string children (caller-provided `textValue` can override via spread). React Aria owns selection, keyboard movement, row actions, links and drag/drop semantics. The style layer inserts a drag grip for `allowsDragging` and a Checkbox only for `selectionMode="multiple"` with toggle behavior. No custom animation; dragging state changes opacity and the dependency manages drop targets.

**Flavor comparison.** Same selection, drag, data, and layout behavior. New York switches Lucide GripHorizontal to Radix DragHandleHorizontalIcon and imports the New York Checkbox implementation. This affects icon glyph/selection-control style only.

**Dependencies and limits.** React Aria Components, local `cn`, matching Checkbox, icon pack; drag/drop examples use React Stately `useListData` and Aria `useDragAndDrop`. Consumer owns stable keys, item data, server mutations, accepted item types, cross-list move/copy rules, and action handlers. Drag-and-drop global CSS is required for selected corners and drop indicators. Browser/keyboard support is delegated to Aria and not separately live-tested.

**Flozio fit: candidate.** Strong for sortable resource/file collections, selected integrations, and dense asset lists when ordering, selection, row actions, or move operations are real workflow needs. Tags: grid-list, collection, multi-select, reorder, drag-and-drop, file-manager, row-actions, links.

### GridList published examples (15)

`grid-list-demo` renders a static four-Pokémon multiple-select list. `grid-list-content` renders four file/program rows from a typed dynamic `items` collection. `grid-list-single-select` uses single selection; `grid-list-multi-select` preselects keys 1 and 3; `grid-list-disallow-empty` starts key 1 selected and prevents clearing the final selection; `grid-list-replace` uses replace selection, with touch still toggling per docs. `grid-list-row-actions` compares toggle and replace list-level `onAction` handlers that alert; `grid-list-direct-row-actions` attaches an alert to every row itself, and docs state both row/list action handlers can fire. `grid-list-links` turns rows into external links opening new tabs. Disabled examples include per-row `isDisabled`, `disabledKeys=[3]` for dynamic items, and `disabledBehavior="selection"`, which leaves focus/drag/action available while disabling selection. `grid-list-empty` renders “No results found.”

The two DnD examples use local `useListData`: `grid-list-drag-drop` reorders a single selected list by moving dragged keys before/after the target. `grid-list-drag-between` renders two lists, serializes both custom app JSON and plain text, accepts only the custom type, always requests move, inserts before/after or on an empty root, reorders internally, and removes items from the source after an external move. Both demos mark the React Aria DnD API's typing issues with `@ts-expect-error`; global CSS from the docs is required. The examples are default-flavor only; no component-specific animation is present.

## Link (`default`, `new-york`)

**Appearance and structure.** React Aria Link is unstyled when no Button variant is given; when supplied, it reuses the variant/size classes from the matching flavor's Button. This keeps anchor semantics with optional button-like appearance.

**Behavior/API.** `LinkProps` extends React Aria LinkProps and CVA Button variant/size. It forwards `href`, target, disabled, press, and router props; React Aria handles link semantics and focus/disabled states. Client-side routing requires a root RouterProvider. No custom animation or reduced-motion branch.

**Flavor comparison.** `link.tsx` source is byte-identical between styles and imports relative `./button`, so variant visuals resolve to the matching style flavor. The actual default/New York sizes, shadows, and focus rings inherit Button's distinct flavor comparison.

**Dependencies and limits.** React Aria Components, CVA VariantProps, local `cn`, same-folder Button variants. Source composes `cn(variant && buttonVariants({variant,size,className}))`; with no variant, even a caller-provided className is not passed into the result. Docs show unstyled use, but arbitrary custom classes are therefore not reliably applied by this wrapper. Supply a variant or modify the wrapper when styling a plain Link.

**Flozio fit: candidate.** Use for true navigation, including a button-styled link; do not use a button for navigation or a link for an action. Tags: link, navigation, anchor, button-variant, client-router, disabled-link.

### Link published examples (2)

`link-demo` points to the Link docs path and applies the link variant with zero padding. `link-variants` displays seven styled variants plus an unstyled Link, then repeats all seven variants with `isDisabled`. The destinations are internal docs paths. No custom motion. Example imports default style; New York behavior remains the same and its visuals inherit New York Button styles.

## ListBox (`default`, `new-york`)

**Appearance and structure.** A scrollable rounded bordered popover-colored collection surface with padding/shadow; empty state becomes centered and padded. Items are rows with focus/hover accent, disabled opacity and reserved selection gutter; selected rows show an absolute Check glyph. Section headers use bold text and align with the marker gutter. React Aria Section/Collection aliases support static and dynamic collection composition.

**Behavior/API.** Generic ListBox and items forward React Aria collection props; ListBoxItem accepts generic Aria item props and derives `textValue` from string children only when the caller did not supply a truthy value. `ListBoxSection`, `ListBoxCollection`, and Header wrap Aria primitives. Aria owns selection, disabled keys, keyboard/typeahead, link navigation, drag/drop, and focus. No custom animation; selection only reveals the check glyph and state classes.

**Flavor comparison.** New York swaps Lucide Check for Radix CheckIcon, moves selection gutter/indicator from left to right (`pl-8`/`left-2` → `pr-8`/`right-2`), and uses React Aria `Section` instead of `ListBoxSection` as its alias. Header shifts from left-indented (`pl-8 pr-2`) to symmetric padding (`px-2`). Behavior and API stay the same; source does not dynamically flip this marker placement for RTL.

**Dependencies and limits.** React Aria Components, local `cn`, icon package. Drag/drop examples require React Aria `useDragAndDrop`, React Stately `useListData`, and documented global drop-indicator CSS. Ensure dynamic items have stable IDs and non-string renderers receive a meaningful textValue. A source example below sets the same `textValue` on three distinct labels, breaking item text identity/typeahead.

**Flozio fit: candidate.** Use for static or dynamic option/resource lists where selection, grouping, link navigation, or reordering is part of a task; use ComboBox when search/filtering is needed. Tags: listbox, collection, selection, menu-options, links, sections, drag-and-drop, resources.

### ListBox published examples (13)

`list-box-demo` is a single-select animal list with controlled selected key Cat and no change handler; `list-box-content` is a nine-animal dynamic single-select collection. Multiple static sandwich examples show individual disabled item, disabledKeys for dynamic IDs, static section headings (Veggies/Protein/Condiments), and replace selection. `list-box-selection-replace` selects one row at a time on click, with modifier-key multi-select documented; `list-box-links` contains four external links with navigation-only default behavior; `list-box-links-replace` adds replace-selection semantics (single activation selects, double click/Enter navigates, as docs state). `list-box-dynamic` controls a `Selection` Set for dynamic Australian/American sections. `list-box-text-slot` composes label/description fields, but all three items specify `textValue="Read"` while their actual labels are Read, Write, Admin, so their collection text identity is wrong for Write/Admin. `list-box-empty` renders “No results found.” `list-box-drag-drop` uses `useListData` for internal reorder of five items; `list-box-drag-between` uses the same custom serialized type/move policy, inserts/reorders across two collections and removes items after external move as the GridList counterpart. DnD examples include `@ts-expect-error` for React Aria type mismatches and require the documented global CSS. No custom motion. All source examples import default style.

## Checkbox and CheckboxGroup published examples (13)

The five standalone examples cover a basic labeled choice (`checkbox-demo`), disabled, indeterminate, read-only with a selected state, and invalid. The eight group examples cover a three-option sports group, description text, one disabled item, a wholly disabled group, read-only with Baseball preselected, a reusable labeled/required group with description, group-level required form validation with `name="condiments"`, and individual required constraints on each of three policy checkboxes. The group-level required demo accepts a non-empty selection; the individual-required demo requires each policy checkbox. Form examples use React Aria Form, FieldError and a submit Button. These examples add no custom motion. All import the default flavor; paired New York source changes the icon pack and small surface/focus treatment only. The UI registry exposes one Checkbox record (including its CheckboxGroup exports); there is no separate registry UI item for CheckboxGroup.

## Menu (`default`, `new-york`)

**Appearance and structure.** The source wraps React Aria Menu and MenuTrigger with a SelectPopover-derived auto-width surface, clipped/max-height collection, focus/hover/disabled row states, selection markers, submenu chevrons, section headers, separators, and optional right-aligned keyboard hints. `MenuItem` derives textValue only when children are a string; complex labels should pass textValue. `MenuHeader` supports inset and an optional separator (default true). `JollyMenu<T>` composes the trigger Button, min-width popover, and Menu, exposing React Aria menu/trigger props plus Button variant/size and a label.

**Behavior/API.** React Aria owns trigger semantics, keyboard navigation, focus, selection, disabled handling, links, long-press, nested submenu behavior, and collection rendering. The wrapper exports `MenuSubTrigger` as MenuTrigger and re-exports ListBox section/collection primitives. No custom motion or reduced-motion handling appears in this wrapper. Dependencies are React Aria Components, local `cn`, CVA Button variants, matching local Button/ListBox/SelectPopover styles, and the flavor's icon package.

**Flavor comparison.** Default uses Lucide Check/ChevronRight/Circle and a 2-unit filled selected dot. New York uses Radix CheckIcon/ChevronRightIcon/DotFilledIcon, with a 4-unit dot glyph. Other wrapper structure and classes match; this is a glyph/package and selected-dot size difference, not a behavior change.

**Limits and Flozio fit.** This is a menu/action primitive, not a general navigation or form-select control. Ensure meaningful accessible trigger names, stable keys and textValue for complex items, real action handlers, and router integration for in-app links. Candidate for resource actions, editor commands, view controls, and contextual menus. Tags: menu, actions, command-menu, selection, submenu, contextual-actions, keyboard, long-press.

### Menu published examples (15)

The examples cover basic icon-triggered actions (handlers only alert); dynamic seven-action collection; per-item disabled Paste and dynamic `disabledKeys` for IDs 4/6; external links opening new tabs; long-press trigger for image-edit actions while the trigger also has its own Crop action; reusable `JollyMenu` Button composition; static Styles/Align sections with one header separator disabled; dynamic Window sections with controlled multiple selection and child collections; controlled single Align selection and multiple View toggles; explicit separators in a file-action list; nested static Share → Email submenus and equivalent recursive dynamic submenu data; and label/description text slots with keyboard shortcut hints. The submenu examples do not attach action handlers. Selection demos only maintain in-memory selection state. All example source is default-flavor, and no example adds its own animation. The docs recommend root `RouterProvider` for client-side routing. Example-specific IDs and their pinned hashes are recorded in `catalog.json`.

## Meter (`default`, `new-york`)

**Appearance and structure.** `Meter` composes a full-width React Aria Meter with caller/render-prop content followed by a rounded horizontal track and a fill whose percentage is rendered as a negative X translation. `barClassName` and `fillClassName` target those layers. `JollyMeter` provides a vertical label/value header; `showValue` defaults true.

**Behavior/API.** React Aria owns min/max/value, localized `valueText`, and accessible meter semantics. The fill uses `transition-all`; no custom duration/easing or reduced-motion branch appears. Sources depend on React Aria Components, local `cn`, and Field's Label/labelVariants. Caller supplies values, value formatting, and useful label; the reusable wrapper permits `label` to be omitted, which can leave the meter without meaningful text.

**Flavor comparison.** Same API, geometry logic, label/value layout, and transition. Default track is 16px high with secondary fill; New York is 8px high with primary at 20% opacity. Both fill with primary color.

**Flozio fit.** Candidate for labeled storage, quota, capacity, and completion indicators where the quantity has a known bounded range; use a progress indicator for task progress instead. Tags: meter, capacity, quota, storage, measurement, value-formatting.

### Meter published examples (4)

`meter-demo` starts storage at 13 and changes to 66 after 500ms with a cleanup timer, exposing React Aria's formatted value; `meter-reusable` uses `JollyMeter` for storage at 80; `meter-value-format` formats 60 as JPY currency; `meter-custom-format` supplies the literal label `54 of 60GB` for value 54. All constrain width to 3/5, use default flavor, and rely on the shared fill transition. The custom-label example's displayed string is caller-authored rather than derived from a separate max value.

## NumberField (`default`, `new-york`)

**Appearance and structure.** A React Aria NumberField is composed from a flexible input within FieldGroup and a right-side vertical stepper rail, with up/down icon buttons and a dividing rule. Input has a fit-content width and flexible minimum; `NumberFieldSteppers` is positioned to the group's right. `JollyNumberField` adds label, optional description, validation error, and the grouped input/steppers.

**Behavior/API.** React Aria owns localized number editing, keyboard operations, stepping, bounds, validation, and `formatOptions`. The input, steppers, and stepper wrappers forward their Aria props and compose classes. `JollyNumberField` adds optional `label`, `description`, and string/function `errorMessage`; no defaults for value/min/max/step/format are imposed. Stepper buttons use the shared Button. No explicit custom motion or reduced-motion branch.

**Flavor comparison.** Number entry, layout, sizing, props, classes and field composition match. Default uses Lucide ChevronUp/ChevronDown; New York uses Radix CaretUpIcon/CaretDownIcon.

**Dependencies and limits.** React Aria Components, local `cn`, matching Button and Field styles, icon pack. Set meaningful bounds, step and locale/format deliberately; the visual up/down buttons do not replace keyboard operation. The reusable label is optional and should be supplied for an understandable control.

**Flozio fit.** Candidate for editable quantities, capacities, pricing, dimensions, and numeric filters, especially where locale-aware formatting and bounded increments help. Tags: number-field, numeric-input, currency, percentage, unit, stepper, validation, form.

### NumberField published examples (12)

The 12 examples cover: width=1024 with min 0; reusable required Cookies field with description; required named Width with a centimeter description; disabled controlled value 25; read-only controlled value 32; decimal/sign formatting for exposure (one minimum, up to two maximum fractional digits); EUR currency using code and accounting sign; percentage with underlying value 0.05 (formatted as 5%); inches with long unit display; unbounded step 10; step 3 with min 2 and then min 2/max 21; min 0 age validation; and required named width inside a Form with FieldError and submit. (The basic width/minimum case and validation min-age are distinct examples.) Formatting and validation are delegated to React Aria/Intl. All use default flavor; no custom example animation.

## Popover (`default`, `new-york`)

**Appearance and structure.** `PopoverTrigger` aliases React Aria DialogTrigger. `Popover` wraps Aria Popover with a default 4px offset, z-50 rounded bordered popover surface, shadow, and placement-sensitive entry/exit fade/zoom/slide classes. `PopoverDialog` wraps Aria Dialog with 16px padding. These provide anchored content, not a modal backdrop.

**Behavior/API.** React Aria owns positioning, collision handling, focus, dismissal, and trigger semantics; props such as placement, offset, crossOffset, shouldFlip, and containerPadding pass through. Entry/exit animation is utility-driven; no custom duration/easing or reduced-motion branch is present. New York source is byte-identical to default.

**Dependencies and fit.** React Aria Components and local `cn`; examples compose local Button and sometimes Switch. Useful for compact settings, contextual help, or anchored filters. Keep content short, make triggers named, and use Dialog/Modal for modal tasks. Tags: popover, anchored-overlay, positioning, settings, contextual-help, focus.

### Popover published examples (6)

`popover-demo` opens a compact settings panel with two initially selected Wi-Fi/Bluetooth switches and an unselected Mute switch; the controls are uncontrolled and are not connected to application settings. `popover-position` demonstrates logical start/end plus top/bottom placements with icon-like emoji triggers. `popover-offset` sets 50px main-axis offset; `popover-cross-offset` sets 100px cross-axis shift. `popover-flipping` contrasts default bottom placement (which may flip) with `shouldFlip=false`. `popover-container-padding` uses top placement and 50px container padding. All use default flavor and inherit Popover's entry/exit classes.

## Progress (`default`, `new-york`)

**Appearance and structure.** `Progress` composes a full-width React Aria ProgressBar with caller/render-prop content, then a rounded track and fill translated by the current percentage. `barClassName` and `fillClassName` target the two visual layers. `JollyProgressBar` adds a label/value header and defaults `showValue=true`.

**Behavior/API.** React Aria owns determinate/indeterminate semantics, range, value text, and localized formatting. The fill has `transition-all`, with no custom duration/easing or reduced-motion branch; source calculates X translation from `percentage || 0`. The reusable wrapper adds optional label and showValue, but no task state/default value. Dependencies are React Aria Components, local `cn`, and Field Label/labelVariants.

**Flavor comparison.** Both flavors share API, fill math, and transition. Default track is 16px with secondary background; New York track is 8px with primary at 20% opacity. The fill is primary in both.

**Flozio fit.** Candidate for task, upload, or onboarding progress when progress can be measured and the task has a known range; use Meter for capacity/quantity. Tags: progress, progress-bar, loading, task-status, upload, percentage, value-formatting.

### Progress published examples (4)

`progress-demo` moves from 13 to 80 after 500ms with a timeout cleanup and shows formatted value; `progress-reusable` renders labeled Loading at 80; `progress-value-format` formats value 60 as JPY while labeling the task Sending; `progress-custom-format` supplies `30 of 100 dogs` as its custom valueLabel and labels the operation Feeding. The examples use default flavor, 3/5 width, and the shared fill transition; no actual asynchronous work is connected to the demo timers.

## RadioGroup (`default`, `new-york`)

**Appearance and structure.** The group is a vertical, wrapping React Aria RadioGroup with row layout for horizontal orientation. Each Radio is a text-sized label row with a 16px circular border and selected glyph; focused-visible, disabled, and invalid states are styled. `JollyRadioGroup` adds a group label, child layout, optional description, and FieldError.

**Behavior/API.** React Aria owns mutual exclusion, selection, arrow-key navigation, orientation, read-only/disabled state, required validation, and form semantics. The wrapper accepts standard RadioGroup props plus optional `label`, `description`, and string/function `errorMessage`. No custom animation or reduced-motion handling.

**Flavor comparison.** Default selected state uses a filled Lucide Circle, no shadow, and a 2px focus ring with offset. New York uses a Radix check glyph inside the circle, adds shadow, and a 1px ring without offset. API and interaction remain the same.

**Flozio fit.** Candidate when a workflow requires exactly one choice from a short mutually-exclusive set: billing cadence, plan, or scheduling preference. Tags: radio-group, single-choice, form, validation, orientation, accessibility.

### RadioGroup published examples (8)

`radio-group-demo` presents three pet options without a default; description adds a Wizard/Dragon avatar pair and explanatory text; disabled freezes a whole three-sport group; disabled-individual disables Baseball only; orientation lays two avatar options horizontally; read-only starts Wizard selected; reusable wrapper creates a required sports group with description; validation puts a required named pet group in a Form with FieldError and submit. The demo form has no custom submit handler. All examples use default style and add no motion.

## SearchField (`default`, `new-york`)

**Appearance and structure.** The core wrappers provide a SearchField group, flexible input, and clear Button that fades on hover and is invisible while empty; the 40px field group contains a leading magnifier and trailing X. Disabled group opacity and focus-within ring are styled. `JollySearchField` composes label, fixed `Search...` placeholder, search icon, clear button, optional description and FieldError.

**Behavior/API.** React Aria owns query state, submission/change/clear semantics, validation and accessibility. The clear button is present but visually hidden when the field is empty. Core group/input/clear wrappers forward their Aria props. `JollySearchField` adds optional label, description and string/function errorMessage; no filtering, data loading, or search request is implemented. `transition-opacity` is the only explicit custom transition; no reduced-motion branch.

**Flavor comparison.** Structure, classes, behavior and dimensions match. Default uses Lucide SearchIcon/XIcon; New York uses Radix MagnifyingGlassIcon/Cross2Icon.

**Limits and Flozio fit.** The field collects a query but does not search by itself; connect it to local filtering, an indexed library, or a debounced remote request. Candidate for component catalog filtering, workspace resources, and settings lists. Tags: search-field, query, filter, clear, form, validation, component-catalog.

### SearchField published examples (6)

`searchfield-demo` is a 200px labeled query field with clear control; description example makes it required and adds copy about an order-contact email (copy does not match a search query); disabled locks the field; readonly displays `jolly-ui`; reusable wrapper sets label, required state, and a components description; validation places a required search in a Form with FieldError and submit. No example connects query changes to actual search or handles submit. They import default flavor; no custom animation beyond clear-control opacity transition.

## Select (`default`, `new-york`)

**Appearance and structure.** The wrapper composes React Aria Select with a full-width button trigger, clamped selected value, chevron/caret, a trigger-width anchored Popover, and scrollable ListBox. It exports aliases for item, section/header, dynamic collection, and selected value. `JollySelect<T>` composes label, trigger/value, optional description/error, Popover and ListBox; it accepts optional iterable `items` and required static or render-function children.

**Behavior/API.** React Aria owns selection, keyboard/typeahead, disabled options, validation/form state, links, focus, popover positioning and dismissal. Default Popover offset/animation is inherited. The selected value hides description slots inside itself. `JollySelect` requires a label for an accessible field and has no default selection. For client navigation through href items, docs require a root RouterProvider.

**Flavor comparison.** Default trigger is h-10 with background fill, 2px focus ring and offset, plus Lucide down chevron. New York is h-9, transparent with shadow, 1px focus ring without offset, whitespace-nowrap, and Radix sort caret. ListBox/Popover semantics and surface sizing match.

**Limits and Flozio fit.** This is a single-select picker, not a searchable ComboBox. A published example labeled disabled omits `isDisabled`, so it is actually enabled. Candidate for compact bounded choices such as project, plan, or status when search is unnecessary. Tags: select, single-choice, options, collection, sections, validation, form, links.

### Select published examples (11)

`select-demo` is a static six-animal picker; `select-content` is a dynamic nine-major collection; `select-description` is a required animal field with help text; `select-disabled` is named “disabled” in the docs but has no `isDisabled` prop, so its frequency choices are enabled; `select-disabled-items` sets disabled keys Cat and Kangaroo in a six-item static list; `select-links` gives only Create new an external href/target blank while Proposal/Budget/Onboarding are ordinary options; `select-reusable` is a required Ice cream flavor `JollySelect`; `select-sections` groups static fruit and vegetables; `select-sections-dynamic` maps dynamic fruit/vegetable child collections; `select-text-slots` composes label/description values for Read, Write, Admin with explicit unique textValue; and `select-validation` wraps a required animal picker in a Form with FieldError/submit. No actual submit or route handling is implemented in examples. All are default flavor; Popover entry/exit classes apply.

## Separator (`default`, `new-york`)

A direct React Aria Separator wrapper defaults to horizontal and applies a one-pixel border-colored line (`h-px w-full`); vertical orientation uses `w-px` and relies on caller-provided height. The two flavor files are byte-identical. React Aria supplies separator semantics/orientation; no custom motion, dependencies beyond React Aria and local `cn`, or additional visual variants are present. Use between adjacent content groups or inline navigation items, not as a decorative substitute for spacing. Tags: separator, divider, horizontal, vertical, layout.

### Separator published example (1)

`separator-demo` divides a small library title/description from an inline Blog / Docs / Source row. The horizontal line receives `my-4`; vertical lines sit in a 20px-high inline row. It demonstrates both orientations in one static composition, default flavor, with no animation.

## Slider (`default`, `new-york`)

**Appearance and structure.** The React Aria Slider is a touch-disabled, relative flex region, horizontal by default. Track orientation selects a rounded 8px horizontal or vertical secondary-color rail; `SliderFillTrack` reads SliderStateContext and sizes the filled region from thumb index 0; `SliderThumb` is a centered circular handle with focus-visible ring. `SliderOutput` uses shared label typography.

**Behavior/API.** React Aria owns pointer/touch/keyboard input, value/range/step, orientation and disabled state. The wrapper exports Slider, Track, FillTrack, Thumb, and Output separately so callers compose their layout and label. `SliderFillTrack` assumes a Slider context and visualizes only first thumb percentage; a multi-thumb range needs a different fill implementation. Thumb uses a color transition but has no reduced-motion branch.

**Flavor comparison.** Default rail is 8px secondary; handle 20px, 2px primary border, and 2px focus ring with offset. New York rail is 6px primary/20%-opacity; handle 16px, 1px primary/50%-opacity border, shadow, and 1px focus ring without offset. Range/step semantics match.

**Flozio fit.** Candidate for continuous preferences such as opacity, capacity thresholds, or bounded amount when exact text entry is not primary. Include a visible or programmatic label and output; candidate range slider requires testing the fill helper. Tags: slider, range-input, preference, amount, value-output, vertical, accessibility.

### Slider published examples (5)

`slider-demo` sets opacity to 30 and displays SliderOutput; `slider-values` constrains Cookies to Buy from 50–150 with default 100; `slider-step-values` selects USD amount 0–100 in steps of five; `slider-vertical` is an aria-labeled vertical opacity slider, max 1 and step .01, with no output; `slider-disabled` freezes a value of 25 for Cookies to share and still renders output. All default flavor, single-thumb only; no example-specific animation beyond the thumb color transition.

## Switch (`default`, `new-york`)

React Aria Switch is styled as an inline text-and-track control. The track changes from input-colored to primary when selected; a circular knob translates horizontally. Disabled/read-only/focus-visible states are represented in group data selectors. The default track/knob are 44×24 / 20px and move 20px; New York is 36×20 / 16px and moves 16px, adding track shadow. Both use transition-colors on the track and transition-transform on the knob, with no reduced-motion branch. React Aria owns checked state, keyboard and switch semantics; caller provides a clear label and connects state to a real setting. Candidate for binary workspace settings. Tags: switch, toggle-setting, binary, preference, accessible-control.

### Switch published examples (3)

`switch-demo` is an uncontrolled off Low power mode setting; `switch-disabled` disables Airplane Mode; `switch-readonly` displays Bluetooth on and read-only. All source examples use default flavor and the shared track/knob transitions, with no data persistence or external action.

## Tabs (`default`, `new-york`)

**Appearance and structure.** Tabs wraps React Aria Tabs in a flex column (or row for vertical orientation). TabList is a rounded muted segmented strip with compact Tab buttons; selected tab gets background/foreground and shadow. TabPanel has top margin and a focus-visible ring. React Aria controls active panel association and keyboard navigation. No custom content transition is present; tabs and panels have `transition-all` utility classes.

**Flavor comparison.** Default list height 40px, rounded-md, tab rounded-sm with 6px vertical padding and selected shadow-sm. New York list height 36px, rounded-lg, tab rounded-md with 4px vertical padding and selected shadow. Both share orientation, disabled, focus and panel semantics. No reduced-motion branch.

**Flozio fit.** Candidate for a few related views sharing one task context, such as overview/activity/settings; avoid hiding essential workflow steps behind unlabeled tabs. Tags: tabs, navigation, content-switcher, dynamic-tabs, orientation, keyboard.

### Tabs published examples (7)

`tabs-demo` switches three Roman-history passages and supplies an aria-label; `tabs-focus` places a text input in Jane Doe's panel and static text in the others; `tabs-dynamic` supports adding/removing tab data, retains at least one item, and renders panels from the same collection; `tabs-vertical` shows three vertical chat-history panels; `tabs-disabled` disables all three input-setting tabs; `tabs-disabled-items` disables only Gamepad; `tabs-disabled-dynamic` supplies collection `disabledKeys=[2]` for Keyboard settings. Examples are default flavor and have no content-specific motion; dynamic tab data is local component state only.

## Table (`default`, `new-york`)

**Appearance and structure.** React Aria table wrappers provide full-width table/caption styling, bordered rows, hover/selected backgrounds, 48px default column header, muted header text, padded cells, and optional resizable container/column handles. Sorting-enabled headings show a sort glyph. Row hover/selection use a color transition. Table is explicitly marked beta in Jolly docs.

**Behavior/API.** React Aria owns table semantics, keyboard navigation, selection, sorting descriptors, dynamic rows and resizing. `Column` extends Aria props with `isResizable`; a resizable column must be inside `ResizableTableContainer`. Default source includes empty-body height/centered empty text and last-row border removal; New York omits the empty-state styling. No reduced-motion branch.

**Flavor comparison.** Default columns are 48px high, header group 40px with 16px horizontal inset, cells 16px padding, and Lucide ArrowUpDown. New York columns are 40px, group 36px with 8px inset, cells 8px, and Radix CaretSort. NY also omits the default empty-state sizing/alignment. Both keep React Aria behavior.

**Limits and fit.** Docs mark the primitive beta; sorting and resize demos are minimal. Candidate for dense structured inventory/usage data after validating real data loading, empty/error states, responsive overflow, and required selection actions. Tags: table, data-grid, rows, sorting, resizing, selection, beta.

### Table published examples (3)

`table-demo` is a static four-row Files table with row-selection checkboxes in header and cells, inside an overflow wrapper; it imports but does not use `ResizableTableContainer`. `table-resizable` wraps the same data in the resizing container and marks Name/Type resizable; Date Modified stays fixed. `table-sortable` fetches Star Wars people from the public SWAPI endpoint via `useAsyncList`, exposes sort descriptors for name/height/mass/birth year, and sorts the loaded items client-side. Its fetch/status/error UI is not rendered; comparator uses a loose parseInt-or-string comparison and returns 1 for equal values, so it is illustrative rather than robust production sorting. All examples default flavor; docs note beta.

## TagGroup (`default`, `new-york`)

**Appearance and structure.** `TagGroup` directly aliases React Aria; `TagList` is a flex-wrapped, 8px-gap list with empty-state text styling. Tags render as pill badges with selection-dependent primary/secondary colors, focus ring, disabled opacity, and an optional trailing remove X when removal is allowed. `JollyTagGroup<T>` composes label, list, optional description/error and supports dynamic items/renderEmptyState.

**Behavior/API.** React Aria owns tag focus/navigation, selection, removal, disabled state and href behavior. `Tag` supplies textValue from string children only; complex content should provide textValue. Removable button is conditional on Aria's `allowsRemoving`, and consumers must provide an onRemove state mutation. New York/default have API parity. Tag color is inferred from selection mode and selected state, not an exposed variant prop. The remove button's className reuses outer Tag `className`, which can unintentionally apply badge classes to the nested button. No reduced-motion branch.

**Flavor comparison.** Default tags are rounded-full with ring-offset and 2px focus ring plus offset, default/destructive variants without shadow; New York is rounded-md, has 1px ring without offset, and adds shadow for default/destructive. Default remove glyph is Lucide X; New York uses Radix Cross2. Both use transition-colors on tags and transition-opacity on remove button.

**Flozio fit.** Candidate for editable filters, categories, selected facilities, and compact removable chips when keyboard interaction and clear removal behavior matter. Tags: tag-group, chips, filters, categories, selection, removal, links, collection.

### TagGroup published examples (10)

`tag-group-demo` shows four categories with multiple-selection enabled; `tag-group-selection` controls five amenity tags with Parking preselected; `tag-group-reusable` is a single-select ice-cream group; `tag-group-links` contains four external brand links; `tag-group-disabled-items` disables Tuna Salad in a multiple-selection sandwich group; `tag-group-disabled-keys` disables dynamic IDs 2 and 4 (Travel and Shopping); `tag-group-empty` passes an empty collection and custom “No categories.” state; helper/error examples add description or error text to static categories; `tag-group-remove` uses `useListData` to remove selected keys and suppresses an Aria typing mismatch with `@ts-expect-error`. Removal is only enabled by the group's removal props/handler; the helper has no standalone remove control unless Aria enables it. All examples default flavor and add no custom motion.

## TextField (`default`, `new-york`)

**Appearance and structure.** The library exports React Aria TextField and styled Input/TextArea. Input is a 40px single-line border/background control; TextArea is full-width with 80px minimum height. Both style focus, disabled and placeholder states. `JollyTextField` composes Label, input-or-textArea, optional description and FieldError.

**Behavior/API.** React Aria owns label/description association, value, required, validation, disabled/read-only state, and form integration. `JollyTextField` adds optional label/description/errorMessage plus `textArea` switch; arbitrary native/Aria TextField props pass through. No custom motion; New York input uses transition-colors, while default input and both textareas do not add transitions.

**Flavor comparison.** Default input is 40px, background-filled, 2px focus ring with offset, and no shadow. New York input is 36px, transparent, shadow-sm, 1px ring without offset, and transition-colors. TextArea styling is identical across flavors (80px min-height, 2px focus ring with offset).

**Flozio fit.** Candidate for account/workspace forms, comments and other text capture; use appropriate input type, name, constraints and actual submit handlers. Tags: text-field, text-input, textarea, form, validation, description, accessibility.

### TextField published examples (7)

`textfield-demo` is a labeled First name input; `textfield-description` is Email with fit-content input and helper copy whose text refers to order contact; `textfield-disabled` locks Email; `textfield-readonly` displays `abc@adobe.com`; `textfield-multiline` composes a Comment textarea; `textfield-reusable` shows required Name input and Review textarea with descriptions; `textfield-validation` is a required named email field inside a Form with FieldError and Submit. No custom submit handler is shown. Examples are default flavor and introduce no motion.

## Toggle (`default`, `new-york`)

**Appearance and structure.** A React Aria ToggleButton has CVA default/outline variants and default/sm/lg sizes, with hover, selected, disabled and focus-visible states. It is transparent until selected (accent background); outline adds border. ToggleButtonGroup lays toggles horizontally or vertically and stretches children full-width in vertical orientation. Both toggle and group are exported from the shared `toggle.tsx`, which is also the source installed for the separate ToggleGroup registry record.

**Behavior/API.** React Aria owns pressed/selected state, keyboard semantics, and single/multiple coordinated selection in groups. Caller should provide `aria-label` for icon-only controls. Selection and hover use utility classes; no custom animation beyond transition-colors. Default/New York source differ visually but not interaction.

**Flavor comparison.** Default base uses ring-offset-background and 2px ring with offset; sizes h10/9/11 and horizontal padding 12/10/20px. New York omits ring offset, outline variant adds shadow, and sizes h9/8/10 with padding 12/8/12px. Both use matching group layout.

**Flozio fit.** Candidate for editor formatting, view modes, or compact preferences; use ToggleGroup for a related choice set rather than independent unrelated actions. Tags: toggle, toggle-button, pressed-state, editor-toolbar, variant, size.

### Toggle published examples (6)

`toggle-demo` shows a Bold glyph but labels the control “Toggle italic” (the accessible label conflicts with the rendered icon); `toggle-with-text` is an Italic icon plus text; `toggle-outline`, `toggle-sm`, and `toggle-lg` show outline/small/large variants; `toggle-disabled` uses an Underline glyph with the same “Toggle italic” label and disabled state. All icons are decorative and controls have no editor action; default flavor only.

## ToggleGroup (`default`, `new-york`; shared source `toggle.tsx`)

ToggleGroup is the coordinated selection container exported as `ToggleButtonGroup` from the same flavor-specific `toggle.tsx`; it has no distinct visual implementation or separate component file. It forwards React Aria group props, lays items with 4px gaps, and switches to a column for vertical orientation. Group semantics support single or multiple selection and arrow-key navigation. Its item appearances and flavor differences are those documented for Toggle. Fit: mutually exclusive text alignment/view-mode controls or multi-select formatting tools. Tags: toggle-group, single-selection, multiple-selection, orientation, keyboard, editor-controls.

### ToggleGroup published examples (3)

`toggle-group-demo` selects Left by default among Left/Center/Right; `toggle-group-multiple` allows Bold/Italic/Underline together; `toggle-group-orientation` lays Grid/List/Gallery choices vertically. State remains internal to React Aria and no actions are connected. All use the default Toggle flavor.

## Tooltip (`default`, `new-york`)

React Aria TooltipTrigger is re-exported; Tooltip gets a 4px default offset and placement-sensitive overlay styles. It fades/zooms/slides on entry/exit using utility classes, with no reduced-motion branch. Default is a bordered popover-colored 14px tooltip with shadow; New York uses primary background/foreground at 12px, no border or shadow. Trigger timing, focus/hover semantics, positioning, and dismissal belong to React Aria. Use concise supplemental descriptions, never as the sole required label/action. Tags: tooltip, hover, focus, contextual-help, overlay, placement.

### Tooltip published examples (5)

`tooltip-demo` puts “Edit” above an Edit-labeled icon button; `tooltip-disabled` disables that trigger; `tooltip-position` shows logical start/end and top/bottom placements on text buttons; `tooltip-offset` uses top placement plus 50px main-axis offset; `tooltip-cross-offset` uses bottom placement plus 60px cross-axis offset. Default flavor examples inherit tooltip animation; the cross-offset file imports unused MoveUp/Pencil icons, while its actual trigger uses MoveRight.

## Toolbar (`default`, `new-york`)

A thin React Aria Toolbar wrapper lays a control set with 8px gaps horizontally, switching to a column when orientation is vertical. It adds no toolbar-specific styling for borders, backgrounds, or separators; compose Buttons, Toggle, Checkbox, Group, and Separator as needed. React Aria owns toolbar role and arrow-key navigation; no custom motion. The two flavors are byte-identical. Candidate for cohesive editor or canvas control strips with an accessible toolbar name. Tags: toolbar, controls, editor, canvas, orientation, keyboard-navigation.

### Toolbar published examples (2)

`toolbar-demo` groups Bold/Italic/Underline toggles, Copy/Paste/Cut buttons, vertical separators, and Night Mode checkbox under “Text formatting”; `toolbar-vertical` groups three selection and two drawing icon buttons, separated horizontally, in a vertical “Tools” toolbar. These are illustrative controls without connected edit/copy/drawing behavior; icon buttons have explicit labels. Both use default flavor, with no added animation.

## Ancillary published examples without standalone UI registry records

`file-trigger-button-demo` wraps Button in React Aria FileTrigger, converts selected FileList to filenames, and renders the names; it has no upload/validation and does not configure multiple selection. `file-trigger-input-file` uses the styled TextField Input with `type=file`, a matching Picture label/id, and native browser file-picker behavior. These examples have no separate FileTrigger UI registry source; the trigger primitive is imported from React Aria.

`group-demo` composes TextField, FieldGroup, a raw React Aria Input, and an Add email icon Button in one bordered field group; no add handler exists, and the child raw input bypasses the styled Input wrapper. `group-label` demonstrates a labeled FieldGroup with three raw segment inputs for a serial number, explicit group label association, and per-segment aria labels/placeholders; the group does not implement concatenation, validation, or segmented keyboard behavior. FieldGroup's implementation/flavor differences are already documented under Field and form helpers. Tags: file-picker, file-input, input-group, segmented-entry, ancillary-example.

## Published Blocks (`default`, `new-york`)

All five free block records were read in both flavors; block source hashes and component dependencies are in `catalog.json`. New York blocks retain layout/content and switch import paths to NY primitives; `dashboard-01` also imports `Input` from NY TextField without using it. Rendering/mobile behavior is inferred from source and CSS, not live-observed.

### Authentication blocks (4)

`authentication-01` is a centered, max-sm card with Login heading/copy, required email and password fields, and full-width Sign in button. It has no Form, submit handler, or persistence; button default type is not explicitly set. `authentication-02` adds Forgot password and Sign up links, a Login button, and outlined Login with Google button in a centered card; both links use `#`, and neither action is wired. `authentication-03` is a card sign-up form with two-column first/last name fields, email, password, Create account and GitHub buttons, plus Sign in link. Its password input is not marked required unlike email/names; all account/provider links and buttons are placeholders without form submission. `authentication-04` is a two-column login composition with centered 350px form at left and `/placeholder.svg` cover image at right on large viewports; image has generic alt “Image,” forgot link points to `/forgot-password`, sign-up is `#`, and no submit flow exists. At small widths the image column is hidden. The first three use 600px preview height, fourth 800px. Flavor comparison for all four is import-path-only (NY button, field, textfield and, for first three, Card); appearance inherits each installed primitive's flavor styles. Candidate layouts for authentication but they need real form semantics/actions, real routes, and product-specific copy/assets before production.

### Dashboard block (`dashboard-01`)

Source composes a full-height responsive application shell: sticky 64px header with desktop brand/navigation, a left-side modal nav trigger below `md`, search field, account action menu; main area has four KPI cards (revenue, subscriptions, sales, active users), a transaction table, and recent-sales list with avatars. Grid changes from 1 to 2/4 KPI columns and transaction/recent-sales 2/3-column compositions across md/lg/xl breakpoints. At narrow widths transaction columns are selectively hidden. Header links mostly use `#`; search has no query handler/action; account menu items are inert; mobile menu items also use `#`. KPI amounts, names, dates, percentages and sales are hard-coded demo data, not product claims. Recent-sales avatar files are local `/avatars/01.png`–`05.png`; side panel uses local component assets. No live data, filtering, routing or responsive rendering was tested.

**Flavor comparison.** Both flavors keep the same 825px preview setting, shell, copy/data, responsive classes and component structure. New York changes all registry import paths and adds an unused TextField `Input` import; the actual differences come from the installed NY button/dialog/menu/search/table/card/avatar/badge/link primitives. Default import list includes unused `Search`. Treat dashboard values as illustrative only. Candidate as a broad admin-shell reference, but not directly a Flozio homepage section: it is a generic back-office dashboard with fabricated commerce metrics and brand identity.
