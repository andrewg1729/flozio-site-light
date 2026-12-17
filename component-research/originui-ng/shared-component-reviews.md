# Origin UI NG shared component source review

Pinned source commit: d785a610f510f5197a145f8c1a24249309bacd2d. Source files and SHA-256 values are in catalog.json. These are one Angular implementation per component, backed by Radix NG and Angular-native primitives; there are no published framework flavors.

All 25 registry:ui components have been read and source-reviewed. Three additional component packages (calendar-rac, cropper, collapsible) exist in the checkout but are absent from the pinned registry:ui manifest; they are separately marked package-only and are not counted as published components.

## accordion

Compound disclosure rows with heading/button triggers and Radix NG content. Border-bottom list, semibold text, chevron rotates 180° over 200ms; content animates height open/closed using accordion-up/down utilities. Root forwards orientation, single/multiple type, value/defaultValue, collapsible, dir and disabled. Trigger toggles its item; content presence/state and height animation are delegated to Radix NG.

**API/defaults:** Root primitive owns value/type defaults; item owns value/disabled. Styling inputs are class/classTrigger/classContent. No local controlled state.

**Limits and Flozio fit:** Uses h3 for every trigger; heading level is fixed. Motion utility availability depends on Tailwind animate keyframes. No reduced-motion override in wrapper. Candidate for short expandable FAQ or secondary settings; reject when key content must remain visible or nested workflow needs more space.

**Tags:** disclosure, accordion, height-animation, click, keyboard, faq, settings

## avatar

Circular avatar composition with image and delayed fallback parts. 32px circular clipped image by default; fallback fills the circle with secondary surface and centered small text. Radix Avatar root/image/fallback provide loading/failure and presence state; wrapper itself has no local state or animation.

**API/defaults:** Avatar/image/fallback accept class; image requires src and optional alt. Root/fallback class optional.

**Limits and Flozio fit:** No initials generation, image source or alt validation; absent alt is passed as undefined. Fallback content supplied by caller. Candidate for real team/member/account identity; avoid fictional people imagery as customer proof.

**Tags:** avatar, identity, image, fallback, team, account

## badge

Inline status/label chip directive with four surface variants. Compact rounded-full bordered inline label with optional icon; default primary, secondary muted, destructive red, or outline. Static. Transition only color/shadow on hover/focusable children; anchors get variant hover style.

**API/defaults:** variant default, secondary, destructive, outline; defaults default. class optional.

**Limits and Flozio fit:** No semantic status role, live state, dot, or status copy; meaning is supplied by content. Candidate for truthful task/status/category labels; conditional for small metadata; reject for unsupported confidence/AI badges.

**Tags:** badge, status, label, color, metadata

## breadcrumb

Semantic breadcrumb parts for nav/list/items/links/current page/separators/ellipsis. Responsive wrapping inline list with small gaps, muted links and ChevronRight separators by default. Static navigation; links are native anchors supplied by caller. Link text color transitions on hover.

**API/defaults:** nav label is hard-coded to breadcrumb; page sets aria-current=page and aria-disabled=true; separator hides from assistive tech; each part accepts class.

**Limits and Flozio fit:** aria-label is English-only; page is span role=link rather than heading/current link; ellipsis is aria-hidden and cannot expand a menu itself. Candidate for nested app navigation with real routes; reject as decoration on a single-page marketing section.

**Tags:** breadcrumb, navigation, hierarchy, links

## button

Button styling directive with six semantic variants and four sizes. Inline control with icon-aware spacing/focus ring; default, destructive, outline, secondary, ghost, link; default/sm/lg/icon sizes. Applies styles to an existing native button/anchor; no click/state logic. CSS transitions color/shadow.

**API/defaults:** variant default; size default; class optional; consumer owns element, type, disabled, href and handler.

**Limits and Flozio fit:** The directive class is not exported from package entry in the file; confirm public barrel exports. Does not enforce native semantics or button type. Candidate for real actions; action semantics remain caller-owned.

**Tags:** button, action, control, focus

## checkbox

Radix NG checkbox wrapper with tri-state visual indicator and hidden form input. 16px rounded-square control with primary checked fill, white checkmark or horizontal indeterminate mark. Checked model false by default, supports true/false/indeterminate; emits Radix onCheckedChange; native hidden input provides form integration. Focus ring and disabled/invalid styling.

**API/defaults:** id optional, checked model false, disabled false (boolean attribute coercion), class/className.

**Limits and Flozio fit:** Component host itself contains button and input; confirm accessible naming and form association at call site. No validation beyond ARIA styling. Candidate for preference and selection forms with explicit label and state handling.

**Tags:** checkbox, selection, tri-state, form, keyboard

## dialog

Template-driven modal content composition around Radix NG dialog. Centered max-400px scrollable bordered card with 80% black backdrop, title/header/footer parts and built-in close X. Trigger takes a TemplateRef and optional Radix dialog config; effect binds template/content/backdrop. Radix owns portal, modal/focus/dismiss state; close directive dismisses. Subtle hover/focus opacity on X.

**API/defaults:** Required template trigger; optional dialog config; content and parts accept class. Footer stacks reverse on narrow screens, horizontal/end-aligned from sm.

**Limits and Flozio fit:** No public root primitive in this wrapper; all content must be a template supplied through trigger. Close button is always inserted and uses physical right/top positioning. No explicit reduced-motion. Candidate for focused confirmation or compact settings with real actions; prefer side panel for long workflows.

**Tags:** dialog, modal, template, overlay, form, focus

## dropdown-menu

Compound dropdown and submenu parts: trigger, content, items, labels, separators, checkbox/radio options and shortcuts. Popover surface min-width 10rem, rounded bordered shadow; submenus use tighter radius; highlighted row accent; optional indicator/check icons. Radix NG handles open state, focus and menu keyboard navigation. Trigger exposes placement offsets and open-change; content supports Escape policy; item select callback; radio/checkbox groups have values/checked events. Open/close fade+zoom and side-directed 2px slide classes.

**API/defaults:** Trigger placement and disabled forwarded; item disabled false and inset false; label inset false; checked/radio values via host primitive. Classes customizable.

**Limits and Flozio fit:** No root wrapper exported here; consumers compose package Radix root. Shortcut glyph positioning uses physical ml-auto; no reduced-motion override. Candidate for compact contextual action menus; avoid hiding primary workflow actions in menus.

**Tags:** menu, dropdown, submenu, keyboard, selection, overlay

## input

Native input directive with normalized type, value-change and focus-change outputs. Full-width 36px bordered text field, placeholder/focus/disabled/invalid styles; specialized native file/search styling. Requires type input, writes native type attribute, listens to input/focus/blur and emits string value or boolean focus. Does not maintain an Angular model itself.

**API/defaults:** type required; class empty; outputs valueChange and focusChange.

**Limits and Flozio fit:** No value binding/control-value-accessor or built-in validation; caller must wire forms and accessible label. Candidate for actual search, login and settings forms when validation and state are connected.

**Tags:** input, text-field, search, form, focus

## label

Radix NG label directive with disabled-peer styles. 14px medium foreground label, unselectable; dims and blocks pointer for disabled peer. Static native label semantics delegated to RdxLabelDirective; forwards htmlFor/id.

**API/defaults:** class optional; htmlFor/id primitive inputs.

**Limits and Flozio fit:** Disabled-peer selectors require correct sibling/peer structure; no required marker or error relation built in. Candidate for every real form control label; pair with explicit id/error text.

**Tags:** label, form, accessibility, disabled

## pagination

Compound pagination navigation with page links, previous/next/first/last and ellipsis. Centered full-width nav; current link uses outline button style, other pages and arrows ghost; icon/text sizing follows shared button variants. Radix NG owns page calculations and state; root forwards defaultPage/page/itemsPerPage/showEdges/siblingCount/total and emits updatePage.

**API/defaults:** Root class optional, aria-label hard-coded pagination; links accept page value/size/active; navigation controls accept class/size and variant where applicable.

**Limits and Flozio fit:** Hard-coded English nav label and ellipsis SR text. Component only pages provided data if parent reacts to updatePage; no data fetch. Candidate for real tables/lists with known total and connected page state; reject if infinite scroll suits the task better.

**Tags:** pagination, navigation, table, list, pages

## popover

Small overlay surface with animated directional entrance/exit. 18rem-wide bordered popover card with padding, muted surface and shadow. Content class includes open/close fade+zoom 95 and side-dependent 2px slide; however the trigger directive maps to RdxTooltipTriggerDirective, not a Popover primitive. No popover root/portal is provided in this source.

**API/defaults:** Trigger has no inputs; content class optional.

**Limits and Flozio fit:** Primitive mapping appears inconsistent with the name and content wrapper: inspect Radix NG wiring before using as an actual popover. No reduced-motion branch. Conditional only after the trigger/root integration is verified and corrected; do not rely on it for production overlay behavior from this source alone.

**Tags:** popover, overlay, source-ambiguity, trigger, animation

## radio-group

Radio group root and item with a circular selection indicator. Vertical grid by default, 16px radio ring with primary selected fill and focus/invalid rings. Radix NG controls value, orientation and disabled; emits onValueChange. Items use required value, optional id/disabled/required and hidden input.

**API/defaults:** Root class optional; item value required, disabled/required optional, forId defaults empty.

**Limits and Flozio fit:** Item duplicates forId onto button and hidden input; ensure unique nonempty IDs and labels. No form-level validation. Candidate for mutually exclusive settings/plans; choose select when options are numerous.

**Tags:** radio, single-selection, form, settings, keyboard

## select-native

Native HTML select with custom trailing chevron for single-select mode. 36px native select-like control with appearance-none, border/focus/error states; overlay chevron hidden in multiple mode. Uses native select change event and emits Event; receives value input. Browser supplies keyboard, option and form behavior.

**API/defaults:** id empty, value undefined, multiple false with boolean coercion, className empty.

**Limits and Flozio fit:** No value accessor or selected option content; parent must bind value. Multiple-select has different styling; native popup stays platform-specific. Candidate for stable small option lists that need native accessibility; use searchable custom select only for large lists.

**Tags:** native-select, form, options, browser-control

## select

Only select trigger and value display wrappers are implemented in this package file. Rounded-lg 36px full-width trigger with down-chevron; value uses Radix placeholder. Radix select trigger/value directives are used, but the intended root component is commented out. No options/content/item wrapper appears in the package source.

**API/defaults:** Trigger has no exposed class/placement props; placeholder literal is English “Select a fruit…” in the value component.

**Limits and Flozio fit:** The root and options list are missing from this package component source, and placeholder is hard-coded/demo-specific. Do not treat as a complete reusable select. Reject as a complete production select until root/content/item composition is added and placeholder becomes configurable.

**Tags:** select, incomplete, options, source-limit

## slider

Radix NG horizontal/vertical range slider with optional tooltip during pointer drag. Track with primary range and 20px outlined thumb; tooltip displays first current value. Model defaultValue is number[] initially empty; min0/max100/step1/horizontal defaults. Radix emits valueChange, mirrored to onValueChange. Pointer-down opens tooltip until document pointerup.

**API/defaults:** defaultValue model [], min 0, max 100, step 1, orientation horizontal, showTooltip false.

**Limits and Flozio fit:** Tooltip shows only currentValue()[0] for multi-thumb; pointerup listener lacks pointercancel/blur cleanup; model is named defaultValue though two-way model updates. No reduced-motion. Candidate for bounded numeric settings with visible value; conditional for continuous data controls after touch cancellation and multi-thumb cases are considered.

**Tags:** slider, range, numeric, drag, tooltip

## sonner

Toast notification host wrapping ngx-sonner. Theme-token toast surfaces with action/cancel buttons and description; position top-right by default. Actual toast queue, timing, dismissal and announcements are provided by ngx-sonner; this component only renders/configures toaster.

**API/defaults:** theme system; position top-right; custom style {}, class; toast options set theme classes by default.

**Limits and Flozio fit:** No toast action API or default announcements in wrapper; callers must use ngx-sonner service API. Angular dependency differs from React Sonner. Candidate for transient success/error feedback after real user actions; do not use for persistent errors or action confirmation that must be read.

**Tags:** toast, notification, feedback, status

## stepper

Radix NG stepper composition with orientation, step state, loading indicator and labels. Horizontal/vertical steps with 24px numbered circles, check on completed, spinner on current loading step and completed-colored connector. Root supports orientation, value/defaultValue, direction and linear mode, emitting valueChange. Items support disabled/completed/step; trigger is primitive-controlled. Loading is local boolean per step and spinner only when its step is active.

**API/defaults:** Root defaults are delegated to Radix; item loading false; indicator asChild false; title/description class only.

**Limits and Flozio fit:** Spinner loops continuously with no reduced-motion branch; loading does not itself block navigation. All visual state must correspond to actual workflow progression. Candidate for a real multi-stage onboarding/setup flow; reject as decorative progress when steps do not represent actual gates.

**Tags:** stepper, progress, multi-step, loading, sequence

## switch

24x40px toggle switch using Radix NG switch root/thumb. Rounded track transitions input→primary; 20px white thumb translates four units and mirrors in RTL. Radix owns checked/disabled/required and emits onCheckedChange; thumb transition-transform.

**API/defaults:** Only class is directly declared; root exposes id, required, checked, disabled via host directive.

**Limits and Flozio fit:** Accessible label and descriptive text must be composed by caller; no native persistence or service behavior. Candidate for actual on/off preferences with explicit label and immediate state feedback.

**Tags:** switch, toggle, preference, rtl, form

## table

Native semantic table-part directives for table/header/body/footer/row/head/cell/caption. Full-width compact table; headers 48px muted; cells 12px padding; row hover/selected color and separators. Static styling only; sorting, pagination, selection and responsive overflow must be composed by caller. Row color transition 150ms via transition-colors.

**API/defaults:** Each native part forwards attrs and accepts class; table part selectors constrain elements.

**Limits and Flozio fit:** No data model or accessible sorting behavior; caller supplies table semantics/caption and overflow container. Candidate for dense real project/usage tables with explicit mobile overflow and row actions.

**Tags:** table, data, rows, columns, list

## tabs

Radix NG tabs root/list/trigger/content compound parts. Muted pill-like list with active white surface/shadow; triggers compact and focus-ringed. Root forwards defaultValue/orientation and emits onValueChange; Radix manages roving focus and panel selection. Transition-all on tabs is visual.

**API/defaults:** Root has no class input; list/trigger/content accept class; trigger/content require value via primitive.

**Limits and Flozio fit:** Root wrapper does not expose controlled value in host mappings; no custom activation mode or panel ARIA additions beyond Radix. Candidate for a small mutually exclusive section switch where users benefit from preserving page context.

**Tags:** tabs, navigation, segmented-control, keyboard

## textarea

Native textarea styling directive. Full-width bordered textarea with minimum 78px height, padding, resize default from browser, focus/error/disabled styles. No local state or outputs; native textarea behavior remains.

**API/defaults:** class optional.

**Limits and Flozio fit:** No character count, auto-grow, validation, label or resize policy. Candidate for real comment/description forms when connected to validation and action.

**Tags:** textarea, text-entry, form

## toggle-group

Radix NG single/multiple toggle-group with each item inheriting group variant and size. Horizontal flex group with 4-10 sizing variants and default/outline toggle treatments. Group forwards type/value/disabled; item forwards value/disabled. Styling context factory snapshots parent size/variant; no local selection state.

**API/defaults:** Group default variant/size default; item can override variant/size but context values win; gap-1.

**Limits and Flozio fit:** Context values are read when factory creates context, so verify updates when parent signal changes. No explicit orientation prop or reduced-motion. Candidate for compact view density/alignment choices; conditional when single vs multiple selection semantics are clear.

**Tags:** toggle-group, segmented-control, selection, toolbar

## toggle

Button toggle with default/outline variants and three sizes. Compact button; hover muted, pressed accent fill/foreground; focus and invalid rings. Radix NG pressed state is controlled from input and emitted through onPressedChange; component does not internally update pressed.

**API/defaults:** variant default, pressed false, size default; className; output onPressedChange.

**Limits and Flozio fit:** Caller must echo pressed updates; no native aria-pressed handling beyond primitive. Transition color/shadow. Candidate for one independent boolean view option or pin control; use toggle-group for mutually-related options.

**Tags:** toggle, pressed-state, button, setting

## tooltip

Radix NG tooltip root and portal content with optional arrow. Popover-token compact max-width 280px content with border, optional arrow and directional entrance motion. Root forwards delayDuration, open, skipDelayDuration, closeDelay, disabled and controlled-state flag. Content portals, positions via side/offset, and fades/zooms/slides 2px. Trigger must be separately composed.

**API/defaults:** side top; sideOffset 5; showArrow false; class and contentClass; root primitive defaults.

**Limits and Flozio fit:** Trigger and accessible naming are caller-owned; no reduced-motion branch. Avoid putting interactive content in tooltip. Candidate for short supplemental labels on icon-only controls; reject for critical instructions or interactive menu content.

**Tags:** tooltip, disclosure, hover, focus, overlay, animation

## Next cursor

Example source review begins with `alert-01`. No live browser verification was performed.
