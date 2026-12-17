# Base UI source review

## Accordion

Pinned to Base UI v1.9.0, commit `ad7ecda5296b0295b41a51ecb01fce6204acd099` (MIT). The public compound API is `Root`, `Item`, `Header`, `Trigger`, and `Panel`. Root owns controlled/uncontrolled open values; Item composes shared Collapsible state, generated stable IDs, CompositeList registration and optional per-item cancellation callback; Header is a semantic h3; Trigger is a native button with expanded/controls linkage; Panel is a region labelled by its trigger and uses the collapsible panel's measured dimensions/state attributes.

Root values are arrays even when single-open mode is used. `multiple=false` replaces the prior value; `multiple=true` adds/removes independently. `onValueChange` and `onOpenChange` can cancel a proposed change through Base UI event details. Keyboard activation comes from the native button. The old `orientation` and `loopFocus` props are deprecated and no longer alter focus behavior. A missing Item value is generated. Closed panels are unmounted by default; `keepMounted` preserves them. `hiddenUntilFound` keeps panels mounted and uses the browser's `hidden="until-found"`, overriding `keepMounted={false}` so browser find-in-page can expose matching content.

The package itself is unstyled. Official hero examples show a thin bordered FAQ list with compact full-width triggers, a plus icon rotating 45 degrees on open (100ms), and panel height transitioning over 150ms. CSS Modules and Tailwind versions match behavior; Tailwind expresses state via data selectors. The CSS Modules version supplies system light/dark colors, hover only when hover is available, and focus-visible outline. Hidden-until-found and multiple-open demos are each published in both styling flavors. Demo content is generic Base UI copy and must not be reused as Flozio product facts. Inspected accordion styles do not include a reduced-motion alternative.

Useful fit: real help-center FAQ or progressive disclosure on onboarding/plan pages. Not a ready-styled card: Flozio must supply the visual design and real content. Preserve component state deliberately if panel inputs should survive closing.

Exact source and demo SHA-256 values, all four published example flavors, limitations and tags are in `catalog.json`. Source-derived analysis only; no live browser check was performed.

## Alert Dialog

Pinned implementation is `AlertDialog.Root` plus shared Dialog parts: Trigger, Backdrop, Portal, Viewport, Popup, Title, Description and Close. Root itself renders no element. It forces a modal `alertdialog` role and disables outside pointer dismissal; the topmost dialog still closes on Escape. Shared Dialog behavior manages focus, nested overlays, scroll locking and open state. A controlled consumer can veto state changes; `actionsRef` can close or coordinate an externally controlled exit animation. `createHandle()` supports detached triggers, typed payloads, programmatic open/close and trigger association. Calls made before its root is attached are ignored, and a remounted root starts fresh.

The hero demo is a centered 24rem confirmation panel above a dim black backdrop, title/description stack, and right-aligned Cancel/destructive action. Narrow width is capped to viewport minus 3rem. CSS Modules uses system light/dark colors and an explicit focus outline; backdrop fades over 150ms, popup fades/scales from .98 over 100ms. Tailwind reproduces the interaction and state styling. No reduced-motion branch appears in the reviewed demo styles. Other examples cover opening from a menu, simple and controlled detached triggers, trigger-specific payload text, and nested close confirmation when text would be discarded.

Fit: only for consequential actions such as deleting a project, discarding unsaved configuration or revoking an integration, with the consequences stated plainly. It does not perform the action itself; Flozio must supply safe/cancel and destructive handlers. Escape remains available even though backdrop dismissal is blocked. Detailed source/example hashes and comparisons are in `catalog.json`; live verification is 0.

## Autocomplete

Autocomplete is an unstyled combobox for suggestions without persistent selection. Its root delegates to shared AriaCombobox with selectionMode=none; the input can keep arbitrary user text, so the docs direct consumers to Combobox when selecting an actual value is required. Default mode=list filters items while arrows highlight; mode=both filters and temporarily completes from the highlighted item; inline leaves candidates static but completes; none leaves candidates static without completion. Default filtering is cached Intl.Collator search with base sensitivity and ignored punctuation, using the runtime locale. Callers can replace filtering, disable it, provide grouped or externally filtered items, cap result count, opt into grid navigation, and virtualize.

The compound parts expose input/value/trigger/clear, portal/backdrop/positioner/popup/arrow, list/row/item/group/label/collection, status/empty/separator. Shared Combobox source owns ARIA, focus, keyboard/pointer behavior, floating placement and form integration. Items need stable values/keys and non-null data. The default display is not styled: official CSS Modules/Tailwind examples supply the search field and anchored result list, dark mode, highlight rows and max-height scrolling.

All ten official scenarios were reviewed in both styling flavors: basic tag suggestions; local async movie lookup (simulated delay/errors, not network); inline completion; grouped tags; match-sorter fuzzy search; eight-result cap and hidden-count status; first-item auto-highlight; Dialog-hosted grouped command palette; five-column grid emoji insertion with caret restore; and 10,000-item TanStack virtualized list. The CSS Modules and Tailwind code uses the same behavior; their differences are styling/markup. Virtualized example adds @tanstack/react-virtual 3.14.13 with 32px estimates and 20-row overscan; fuzzy example adds match-sorter 8.3.0. No external image assets.

Fit: project/member/tag search or command lookup when free-form text is meaningful, or emoji insertion into user-authored content. Use Combobox for a persistent entity choice. Async results, real data, responsive styling and correct virtualizer geometry remain consumer responsibilities. Source observations and all 72 implementation/demo/dependency hashes are in catalog.json; live verification remains 0.

## Autocomplete

Autocomplete is an unstyled combobox for suggestions without persistent selection. Its root delegates to shared AriaCombobox with selectionMode=none; the input can keep arbitrary user text, so the docs direct consumers to Combobox when selecting an actual value is required. Default mode=list filters items while arrows highlight; mode=both filters and temporarily completes from the highlighted item; inline leaves candidates static but completes; none leaves candidates static without completion. Default filtering is cached Intl.Collator search with base sensitivity and ignored punctuation, using the runtime locale. Callers can replace filtering, disable it, provide grouped or externally filtered items, cap result count, opt into grid navigation, and virtualize.

The compound parts expose input/value/trigger/clear, portal/backdrop/positioner/popup/arrow, list/row/item/group/label/collection, status/empty/separator. Shared Combobox source owns ARIA, focus, keyboard/pointer behavior, floating placement and form integration. Items need stable values/keys and non-null data. The default display is not styled: official CSS Modules/Tailwind examples supply the search field and anchored result list, dark mode, highlight rows and max-height scrolling.

All ten official scenarios were reviewed in both styling flavors: basic tag suggestions; local async movie lookup (simulated delay/errors, not network); inline completion; grouped tags; match-sorter fuzzy search; eight-result cap and hidden-count status; first-item auto-highlight; Dialog-hosted grouped command palette; five-column grid emoji insertion with caret restore; and 10,000-item TanStack virtualized list. CSS Modules and Tailwind use the same behavior; differences are styling/markup. Virtualized example adds @tanstack/react-virtual 3.14.13 with 32px estimates and 20-row overscan; fuzzy example adds match-sorter 8.3.0. No external image assets.

Fit: project/member/tag search or command lookup when free-form text is meaningful, or emoji insertion into user-authored content. Use Combobox for a persistent entity choice. Async results, real data, responsive styling and correct virtualizer geometry remain consumer responsibilities. Source observations and all 72 implementation/demo/dependency hashes are in catalog.json; live verification remains 0.

## Avatar

Root is a span that shares image loading status with Image and Fallback. Default Image preloads src/srcSet with browser Image and mounts the actual img only after load; it reports idle/loading/loaded/error state. Fallback is visible until loaded and has delay=0 by default (hero uses 600ms). keepMounted opts into rendering the img immediately, enabling loading=lazy/next-image/custom render; it uses the element load/error events, keeps fallback accessible until success, and marks pending/error image aria-hidden. Cached images skip a replayed entry animation. Fallback timers and preload callbacks clean up on update/unmount.

The library is headless. Official demo styling makes a 32px clipped circle with gray/dark background, centered initials and object-fit portrait. CSS Modules and Tailwind versions share behavior. Docs explain stacking the fallback first and image second, hiding pending/error images with visibility (not display:none), and using keepMounted for optimizer-generated URLs. Hero uses a remote Unsplash portrait; it is not bundled source art.

Fit: real members/collaborators in a team list or activity stream, with real avatar or name-derived fallback. Flozio must supply dimensions, accessible name/alt, crop and identity-safe image source. keepMounted supports lazy/optimized image loading; default preload does not. Exact hashes and source-only evidence are in catalog.json; no live visual check was performed.

## Button

Button renders a native button by default and delegates disabled/focus behavior to useButton. With nativeButton=false it can render a non-button element while supplying role=button and keyboard activation, but it should not wrap an anchor: links need their own native navigation semantics. Disabled is not focusable by default; focusableWhenDisabled preserves focus for pending/loading updates. The API also supports render composition, native button/form props and data state. The docs call out that type=submit must be specified explicitly when submission is intended.

The official baseline is an unstyled action control. CSS Modules/Tailwind examples show a compact 32px bordered button with hover/active, disabled and focus-visible states, system dark mode and no animation. The loading example changes the accessible label from Submit to Submitting, disables the button, keeps it focusable and resets after a local 4-second timer; it does not show a spinner and does not represent a real network operation.

Fit: actual save/submit/retry/destructive actions in forms and workflows. Use an anchor for navigation and connect loading/busy state to the actual task. Source hashes and distinctions are in catalog.json; live verification is 0.

## Checkbox

Checkbox Root defaults to a span with checkbox role/ARIA state and a visually hidden native input for form submission and validation. It supports controlled `checked` or `defaultChecked=false`, indeterminate, required, disabled, readOnly, value/name/form, callbacks that can cancel the proposed update, Field integration, CheckboxGroup parent/child state and an optional native-button rendering mode. The default non-button root supports a wrapping label. For sibling labels, docs use a native button; a render callback keeps the hidden input outside the wrapping label. Space toggles; Enter does not toggle and may submit the form. Indicator is a separate span that mounts only while checked/indeterminate unless `keepMounted` is enabled.

The package is headless. CSS Modules/Tailwind demo adds a sharp 16px square border, 16px inline check glyph, contrasting checked/mixed fill, compact label and focus outline. Docs also show wrapping labels, native-button and render-callback patterns, and using Field for form name/validation. There are no bundled icons or default styles.

Fit: preferences, consent, filters and settings with independent options; use CheckboxGroup for related choices and supply labels/help/error semantics. The hidden input supports actual form values, but the visible root owns accessible checkbox behavior. Source and demo hashes are cataloged; live verification is 0.

## Checkbox Group

CheckboxGroup renders a labeled group container and controls a string array across composed Checkbox.Root items. It supports controlled/uncontrolled state, inherited disabled and Field validation, can contribute eligible checked child values to native form submission, and exposes onValueChange cancellation. For parent selection, allValues enumerates children and a Checkbox.Root with parent=true derives checked/mixed state. Toggling the parent selects or clears eligible options while retaining checked disabled items; nested parent groups can aggregate sub-options. Child IDs feed aria-controls, and the group should be named with aria-labelledby/Fieldset rather than assigning the group name to an arbitrary checkbox.

The docs show a vertical compact checklist, a select-all parent with check/indeterminate glyph, nested permission groups, Field/Fieldset integration, native-button and wrapping-label patterns. CSS Modules and Tailwind are parallel for the basic group; parent and nested state demonstrations are CSS Modules only. The package is headless; styling/labeling and controlled state synchronization in nested groups belong to the app.

Fit: real grouped preferences, network protocols, workspace permissions and multi-select settings. Keep allValues and nested arrays synchronized with actual enabled choices. Source hashes and example flavor differences are in catalog.json; no live checks were done.

## Collapsible

Collapsible is a single disclosure group: Root owns controlled/uncontrolled open state and disabled status; Trigger is a native button with expanded/controls semantics; Panel is a region with generated ID and measured width/height CSS variables. It defaults closed, unmounts closed content, and supports keepMounted. Panel-level hiddenUntilFound keeps content in the DOM with hidden="until-found" so browser find-in-page can reveal it; this overrides keepMounted=false.

The headless package supplies state, not visuals. CSS Modules and Tailwind hero versions use a narrow security-detail disclosure, right caret rotating 90 degrees over 100ms, measured panel height transition over 150ms, dark-mode and focus styling. The find-in-page doc pattern is a separate behavior example. No reduced-motion branch appears in the inspected styles. The displayed recovery-like strings are demo content only.

Fit: one optional block of help or security detail; use Accordion for a related multi-panel set. Keep critical security/recovery content accessible and use product-safe content. Exact source hashes and evidence status are in catalog.json; live verification is 0.

## Combobox

ComboboxRoot wraps shared AriaCombobox in single or multiple selection mode. Unlike Autocomplete, the input is restricted to the provided selectable items; selected value and typed filter are separate states. Default value is null for single selection and an empty array for multiple. `createItems()` maps source records to unique primitive values/labels while preserving render data; static collections belong at module scope and dynamic collections should be memoized. Filtering uses locale-aware Intl.Collator search; grouped data, externally filtered items, result limits, grid navigation and virtualized rendering are supported.

The 26 public parts cover Label/Value, input/group/trigger/icon/clear, removable Chips, Popup/Portal/Positioner/Backdrop/Arrow, list/row/item/indicator/group/collection/empty/status/separator. Shared source handles combobox semantics, focus, keyboard/pointer navigation, equality, form integration and popup placement. Single-select fruit; ID-mapped collection; multi-select chips; input-inside-popup country selector; grouped produce; async single and multi reviewer search; creatable label with explicit dialog confirmation; and 10,000-item virtualized list are documented in both CSS Modules and Tailwind flavors. Async examples keep selected items in the result source and guard stale queries; they are demo data, not a backend. Virtualization uses TanStack React Virtual 3.14.13 with 32px estimates/20-row overscan and explicit index/ARIA position. Source/docs hashes for 111 files are in catalog.json.

Fit: actual known workspace/member/integration selection, reviewer assignment, tags, permissions and multi-select saved filters. Use Autocomplete when arbitrary query text is valid and Select when no input is needed. Supply real data, labels, async state and responsive styling. Live verification is 0.

## Context Menu

Root wraps shared Menu state without rendering an element; Trigger renders a div and uses pointer position as its anchor. It opens on the native contextmenu/right-click event or a single-finger long press of 500ms; movement beyond 10px and multitouch cancel. The native browser context menu is prevented within the active surface. Positioner uses pointer coordinates and collision handling; submenus position against their trigger. The exposed menu parts include normal/link/checkbox/radio items, groups, separators and nested submenus, whose navigation/selection logic comes from shared Menu.

The headless package supplies no menu styles. CSS Modules/Tailwind demos show a compact light/dark floating menu; the nested example adds a cascading submenu. The strongest demo pairs the context menu with a visible Menu button that exposes the same actions. Official guidance says context menus must be an enhancement because right-click is undiscoverable and touch/assistive technology may not expose long-press. Use both input paths and do not hide critical actions here.

Fit: secondary actions on an existing project/member/file surface, with a visible overflow menu as fallback. Demo image/copy are illustrative only. Source, menu inheritance and demo hashes are cataloged; live verification is 0.
## Dialog

Dialog is a headless overlay, not a predesigned modal. Official examples cover centered notification UI; controlled/uncontrolled state; opening from menus; nested layers and close confirmation; custom focus targets; outer and inner scroll; uncontained popup content; and detached triggers with typed payload. CSS Modules and Tailwind variants add backdrops, popup layout, action buttons, focus styles, light/dark states and transitions while retaining the same interaction model.

Root defaults closed and modal. Modal `true` traps focus, locks document scrolling and blocks outside pointer interaction; `false` permits interaction outside; `'trap-focus'` traps focus but leaves outside pointer/scroll available. Escape, outside press and Close request state changes; `disablePointerDismissal` blocks outside dismissal (and, for nonmodal dialogs, focus-out dismissal). `onOpenChange` includes a reason and may cancel; close-confirmation keeps the parent open until a child Alert Dialog confirms discarding text. Popup `initialFocus` and `finalFocus` can be refs, `false` or interaction-aware functions. Modal content needs a visible Close control for touch screen-reader users.

Detached triggers use `Dialog.createHandle()`: multiple triggers pass typed payload and ID to a shared Root; imperative open calls work only while a matching Root is mounted, and state/payload do not persist across unmount. A menu example opens a controlled dialog from a menu item. Portal `keepMounted` and root close lifecycle support DOM retention and coordinated exit animations. This is not gesture-driven; docs direct swipe/snap cases to Drawer.

The outer-scroll variant lets a tall popup extend below the viewport; the inner-scroll variant keeps popup framed and scrolls its body. The uncontained example keeps outside-looking controls within Popup for tab order/announcements. No bundled media/font; optional Field, Fieldset and ScrollArea are used by demos. Fit: focused create/edit, feedback and confirmation workflows; long or multi-step processes likely belong on a page. Pinned component source and official demo files are SHA-256 recorded. Live verification: 0.
## Drawer

Drawer layers gesture and snap behavior over Dialog. Official examples compare CSS Modules/Tailwind across a bottom-sheet hero; top/left/right placement; nested stacks; snap points; keyboard-aware form; app indent; nonmodal sheet; mobile navigation; edge swipe-to-open; close confirmation; action sheet; and detached triggers/payload. The styles position a rounded sheet, handle, backdrop, fixed header/footer and scroll area; the component is headless.

Root defaults to closed, modal, and downward swipe-to-dismiss. Direction accepts up/down/left/right. Snap points use viewport fractions 0–1, pixel numbers above 1, or px/rem strings; uncontrolled state starts at the first point and closing returns to it. Fast flicks may skip points; `snapToSequentialPoints` disables velocity-based skipping. `onSnapPointChange` can cancel updates. Swipe CSS variables describe movement, snap offset, progress and release strength, but app CSS maps them to transforms/timing. `SwipeArea` enables edge-drag opening. `data-base-ui-swipe-ignore` blocks a region from swiping, optionally only along x or y. Drawer.Content allows mouse text selection without swipe capture.

`VirtualKeyboardProvider` realigns focused fields and adds keyboard inset for bottom-sheet forms; it needs a `Drawer.Viewport`, and the demo’s sticky footer uses a `0px` fallback. Nested stack height/scale and app indent are coordinated by Provider state and CSS variables. Close confirmation cancels any requested close—including swipe—while nested confirmation is pending. Detached handles mirror Dialog and only work while matching Root is mounted.

Fit: mobile filters, quick edit, task details, action sheets and navigation where peeking or gesture dismissal helps. Preserve visible open/close controls, keyboard operation and equivalent paths; gestures should not be the only affordance. Use Dialog where no gesture/snap is needed. Pinned source and official demo files are hashed; live verification 0.
## Field

`Field.Root` wraps a single registered control and coordinates generated label/description/error associations, native Constraint Validation state and optional Form/Fieldset context. The official hero is a required Name input with conditional `valueMissing` error and helper copy; CSS Modules and Tailwind differ in styling syntax only. Root tracks disabled, touched, dirty, valid, filled and focused; invalid/dirty/touched may also be controlled. Control accepts standard input attributes and supports controlled or uncontrolled value. `Field.Error` matches browser validity categories; `Field.Validity` render-prop exposes value, initial value, error list, validity flags and transition status.

Validation defaults to onSubmit, with onBlur/onChange modes and per-field override of Form mode. A custom validator receives value and form values and may return message(s), empty/null/void or a Promise. onChange debounce defaults to 0ms. Submit mode validates on submit and revalidates edits after submission; asynchronous custom validation does not block submission in that mode. Imperative `actionsRef.validate()` is available. Disabled fields suppress computed browser/custom validity; externally controlled invalid state or Form errors may still flag invalid.

Fit: accessible project/member/contact forms with explicit labels, inline native/custom error and helper text. Use Form for submission/cross-field policies. One control per Field; compose complex widgets carefully. No assets. Pinned source and both official style flavors are hashed; live verification 0.
## Fieldset

`Fieldset.Root` renders native `<fieldset>` and Legend renders `<legend>`. The legend’s generated ID is wired to the fieldset’s `aria-labelledby`; disabled state propagates through nested Fieldsets and descendant Field controls. CSS Modules/Tailwind demos show a compact Billing details group with Company and Tax ID fields; behavior is identical. It provides native grouping and a `disabled` prop (default false), not validation/submission logic.

Fit: bundle related settings/contact/billing inputs under one accessible legend. Do not use it as a generic card. Headless, no assets. Source and style-demo variants hashed; live verification 0.
## Form

`Form` renders a native form with `noValidate`, registers named Base UI Fields, coordinates validation and feeds server errors back by field name. Official CSS Modules/Tailwind hero is a required Homepage URL field with pattern/native validation, inline error and a disabled-but-focusable pending submit button. Other demos show React `useActionState`/Server Function with FormData, `onFormSubmit` object values, and Zod `safeParse` errors flattened into field errors.

Default validation mode is onSubmit; onBlur/onChange are available and Field overrides Form. On submit, registered fields validate; if invalid, submission is prevented and first invalid focusable control is located by DOM order (input text is selected). Async field validators do not block submission. `errors` syncs server errors into fields and edits clear that field’s existing error. Native `onSubmit` remains caller-controlled; `onFormSubmit` prevents default and receives an object of named registered Fields plus event details. `actionsRef.validate()` can validate all or one named field. Native action props support Server Functions.

Fit: settings/onboarding forms needing first-invalid focus, server errors and typed values handed to a schema/request layer. Pending state, network behavior and retry messaging remain app decisions. Zod and server-action behavior are integrations, not included validator dependencies. Demo server calls are simulated, not real APIs. Source and all official demo flavors hashed; live verification 0.
## Input

`Input` is a thin wrapper around `Field.Control`, rendering a native `<input>` and inheriting its label wiring, form registration, native validation and state attributes when placed in `Field.Root`. It can also be used inside a native `<label>` without Field context, as the hero does. CSS Modules/Tailwind examples render a compact bordered Name field with focus outline and light/dark contrast; Tailwind includes a touch-pointer font-size adjustment. The component ships no styling.

Standard input props pass through; `value`/`defaultValue` support controlled/uncontrolled operation, and `onValueChange` returns the string plus change details. It does not render an accessible name or error on its own: pair it with visible label and, for coordinated errors/help, Field. Use Textarea for long text and NumberField for numeric spin controls.

Fit: short project/member attributes, names, URLs and search text. No assets. Pinned source and both style flavors hashed; live verification 0.
## Menu

Menu is a headless, keyboard-navigable dropdown action system. Official examples/styles cover a song-action hero, hover opening, checkbox and radio settings, group labels, cascading submenu, navigation LinkItem, menu-to-Dialog handoff, close-on-click control, arrow, detached/shared triggers and animated trigger-specific content. CSS Modules/Tailwind variants alter styling only. Compound parts include Portal/Positioner/Popup, Item/LinkItem, Group/Separator, Checkbox/Radio items, Submenu, and optional filter Input/Clear/Empty/List/Viewport.

Top-level Root defaults closed, vertical, looped focus, hover highlight and Escape close; modal defaults true. Native menu semantics support keyboard navigation/typeahead, trigger restoration and collision-aware positioning. Item closes on click by default; CheckboxItem stays open by default. Submenus open on hover by default after 100ms and remain keyboard accessible. Detached top-level triggers share a mounted Root and can pass typed payload for dynamic content; submenus cannot detach. `Viewport` exposes current/previous content and activation direction for animated changes between trigger-specific menus. Nested menus ignore `modal`.

FilterProvider is explicitly Preview. It searches item text or provided labels case/accent/punctuation-insensitively, accepts custom or controlled external filters, and can auto-highlight results. Empty appears for no matches; nonmatching groups use `hidden` but stay mounted. Click/keyboard opening focuses the labeled search input; hover/touch/pen does not open the software keyboard. Arrow keys move highlight, Tab closes, Shift+Tab returns to trigger. Query normally resets on popup close. Give the search input an accessible name.

Fit: concise project/member row actions, toggles and short action lists; use a command menu for broad search and retain a visible route/control for critical actions. Filtering is a preview, detached triggers require a mounted Root, and demo actions are illustrative. No bundled assets. All pinned source and official flavors hashed; live verification 0.
## Menubar

`Menubar` is a headless desktop command-bar container; individual dropdowns are Base UI Menu roots. The hero shows a horizontal application bar with compact triggers, anchored bordered popups, separators, a nested submenu and a disabled menu. CSS Modules/Tailwind versions differ in styling syntax and light/dark colors. Menubar provides role=menubar, orientation and shared keyboard coordination, not command items.

Orientation defaults horizontal, focus loops, Home/End are enabled, modal is true and disabled false. Arrow keys move between top-level triggers; when a menu/submenu is open, hover can switch between top-level menus. Individual Menu parts provide item, link, checkbox/radio, submenu, focus/highlight, popup and dismissal behavior. Menubar can be vertical, non-looping or disabled. It is semantically different from ordinary website navigation.

Fit is conditional: a dense desktop workspace/editor with File/Edit/View-style commands. Do not use for Flozio marketing navigation or mobile primary nav; visible links, toolbar or overflow menu better match those tasks. Source and both style flavors hashed; live verification 0.
## Meter

Meter is a read-only scalar range display, not an activity progress bar. The CSS Modules/Tailwind hero labels a thin Storage Used track, filled to 24 on the default 0–100 range with a visible formatted value. Root renders role=meter with required numeric `value`, accessible label and aria min/max/now/text; min/max default 0/100. Indicator width clamps to the range. Visible Value is aria-hidden and defaults to localized percentage of the range; Intl format/locale or `getAriaValueText` customize it. Track/Indicator provide no default styling.

Fit: storage/quota/seats/budget/capacity consumption where the numeric range is meaningful. Use Progress for uploads/onboarding/work completion. No user interaction, no assets. Source and both style flavors hashed; live verification 0.
## Navigation Menu

Navigation Menu is the website-navigation counterpart to Menu/Menubar: a headless horizontal nav with hover/click triggers and flyout content. The styled hero has simple Releases/GitHub links plus a Product mega menu containing audience tabs, explanatory copy and link cards, and a Guides panel. Responsive nested submenu changes orientation at a demo breakpoint. CSS Modules/Tailwind implement the same behavior. Nested examples compare a separate portal flyout with an inline second-level list/viewport. Framework links can be supplied with the Link `render` prop.

Root `value`/`defaultValue` null means closed; hover delay and close delay are both 50ms; orientation defaults horizontal. Triggers maintain active content and the root exposes available-space/size variables for animation. Link navigates, Trigger opens. The Root renders `<nav>` at top level and `<div>` nested. Large menus must be constrained to available height and compressed or scrolled; docs recommend ScrollArea to keep scrollbars/arrow placement clean. A custom JS closing animation must call preventUnmountOnClose in onValueChange and then actionsRef.close().

Fit: complex product/documentation navigation with concise categories and link groups. Avoid over-nesting in Flozio marketing and design a simpler mobile path. Demo breakpoint/content is illustrative, not built-in. No bundled media assets. All source and official style flavors hashed; live verification 0.
## Number Field

Number Field is a localized numeric spinbutton with increment/decrement buttons and optional pointer scrubbing. The CSS Modules/Tailwind hero labels an Amount control, drag/scrub area with custom cursor, numeric input, plus/minus buttons. Root integrates Field/Form and formats with Intl; a hidden input submits numeric value. Defaults: `step=1`, Alt small step `0.1`, Shift large step `10`, `min/max` unset, null initial value, required/disabled/readOnly false. Arrow keys step; Home/End reach bounds. Wheel scrubbing is opt-in. ScrubArea defaults horizontal with 2px sensitivity. `snapOnStep` and `allowOutOfRange` default false; step actions clamp, while allowOutOfRange permits direct text entry outside range for validity. `step="any"` disables step validation but interactive default remains 1.

`onValueChange` fires as the number changes; `onValueCommitted` follows blur or pointer release for text/scrub/button, but runs with change for keyboard/wheel. Locale/format supports currency/unit/percent. Inline SVGs only. Fit: exact seat count, quantity, budget, duration or threshold increments. Keep visible stepper and direct input options; wheel and scrub need care. Use Slider for continuous adjustment. Source and style flavors hashed; live 0.
## OTP Field

OTP Field represents a verification string as individual one-character inputs. The hero is six labeled numeric slots with helper text; other official variants accept alphanumeric recovery codes, group slots 3+3 with separator, retain placeholders until focus, uppercase/custom-normalize with invalid-character pulse/live feedback, or mask values. CSS Modules/Tailwind provide styling only. Root requires `length`, defaults numeric validation, `autocomplete=one-time-code`, unmasked, and no auto-submit.

Typing/autofill advances slots; paste strips whitespace, filters invalid characters and distributes up to configured length. Keyboard editing/navigation, controlled state, alpha/alphanumeric/none modes and custom idempotent normalization are supported. `onValueInvalid` reports rejected characters; `onValueComplete` fires when complete (including a completed-value paste), then optional `autoSubmit` calls owning form `requestSubmit()`. A hidden named validation input integrates with Field/Form. Label the first input through the group label and add per-character accessible labels for every later slot; connect a useful delivery description.

Fit: SMS/email login challenge, recovery/invite code. Completion only means input is full, not server verification. Pair with resend, expiry, error, retry and actual verification flow. Auto-submit can submit immediately and must match product intent. No built-in delivery or auth. Source/all demos hashed; live verification 0.
## Popover

Popover is an anchored content panel, distinct from action Menu or brief Tooltip. The CSS Modules/Tailwind hero is an arrowed Notifications panel with title and short status description. Other scenarios add opt-in hover, detached/shared triggers with payload, controlled trigger identity, and animated content switching via optional Viewport. The panel is nonmodal by default. `modal=true` blocks outside pointer/page scroll (on touch, page remains scrollable unless popup spans almost the viewport); focus trapping occurs only with a Close part. `trap-focus` also requires Close for touch screen-reader escape.

Root starts closed; trigger hover is off by default, and when enabled opens after 300ms with 0ms close delay. Click/focus and controlled/imperative paths remain. Detached handles require a mounted Root and can display trigger-specific payload. Viewport is only needed to animate different content between triggers; freeze Positioner width/height with measured CSS vars during transition to avoid resizing/side flips.

Fit: contextual help, notification summary or small anchored explanation/edit content. Use Menu for action lists and Dialog/Drawer for focused workflows. Accessible title/description and styled geometry are app work. No external assets. All source/demo flavors hashed; live verification 0.
## Preview Card

Preview Card is a visual progressive enhancement on a real anchor, not an interactive popover. The hero wraps “typography” in a link and reveals an arrowed preview with a remote Rotterdam photo and short definition. Other scenarios share a popup across multiple links and animate trigger-specific content. CSS Modules/Tailwind differ in appearance only. Mouse hover and keyboard focus open after 600ms; close delay is 300ms and safe-polygon movement allows pointer travel into the popup.

The preview is deliberately not touch/keyboard/screen-reader navigable, preserving reading context. The link remains the accessible interface and all previewed information must be on the destination. Keep essential, unique or actionable content out of the popup. Detached handles can pass payload but matching Root must be mounted. Optional Viewport animates different trigger content; freeze measured Positioner width/height during transitions.

Fit is conditional: a nonessential visual preview on a project/template/document link. The remote Unsplash image is not bundled and requires external availability/licensing review. No built-in preview media. All source, styles and docs are hashed; live verification 0.
## Progress

Progress is for long-running tasks, unlike Meter’s capacity/usage range. CSS Modules/Tailwind hero shows a labeled Export data bar and percentage. It begins at 20, then a one-second timer adds random amounts until 100; this is demo-only simulation, not a real export. Root requires numeric or null value, defaults range 0–100, emits role=progressbar, label and aria values. Finite values clamp to range and expose progressing/complete (complete only at max). Null/nonfinite becomes indeterminate, omits aria-valuenow and announces indeterminate progress. Value defaults to localized range percent; format/locale/custom aria text can change it. Track and Indicator are unstyled.

Fit: real upload/export/import tasks or onboarding when truthful progress is known. Connect value to the operation and represent stalled/error/canceled state outside this primitive; never present the randomized hero timer as product telemetry. No assets or interaction. Source and style flavors hashed; live verification 0.
## Radio

`Radio.Root` is an option, not a group-level state manager. The official Radio Group hero (Radio has no standalone docs page) renders three labeled fruit options with selected inner indicator. CSS Modules/Tailwind style checked, focus and disabled states. Root requires a unique value; defaults enabled/editable/not-required and renders a span so the radio can sit inside a wrapping label. For a sibling `<label htmlFor>`, use `nativeButton` and render as a button. Inside RadioGroup it exposes role=radio/aria-checked and group keyboard behavior; Space selects, Enter is suppressed. A hidden native radio input handles form submission/Field integration. Indicator unmounts when unchecked unless `keepMounted`.

Fit: one option in a clearly labeled RadioGroup for a small set such as plan or billing choice. Radio has no independent selected state; use Select for many options. Group labeling/options and native-button label structure must remain accessible. Source/docs scope gap is recorded (no dedicated Radio page); package, type metadata and Radio Group examples supply evidence. Pinned source and both style flavors hashed; live 0.
## Radio Group

RadioGroup renders an accessible radiogroup and shares one controlled/uncontrolled selected value among Radio.Root options. The official hero is a vertical Best apple selector with Fuji/Gala/Granny Smith options and selected inner dot. CSS Modules/Tailwind style spacing, focus, selected and dark states. Additional docs compare wrapping labels (default span root), sibling labels with native button rendering, custom render callback to avoid invalid nested markup, and Field/Fieldset/Form integration.

Each Radio.Root needs its own value. Group arrows move and select; Space activates. `Field.Label` or `Fieldset.Legend`/`aria-labelledby` names the group; each choice needs visible text. `disabled`, `readOnly`, `required`, name and form can be supplied; hidden native radio inputs participate in validation and submission. Blur leaving group marks touched and commits onBlur validation. Fit: small mutually exclusive plan/billing/storage/privacy settings with all choices visible. Use CheckboxGroup for independent options and Select for long lists. No bundled assets. All group/radio source and official variants hashed; live 0.
## Scroll Area

Scroll Area keeps a native scrolling viewport and adds optional custom scrollbar parts. CSS Modules/Tailwind hero is a prose panel with slim vertical thumb; Both adds horizontal/vertical bars and Corner for a 100-item grid; Scroll Fade uses viewport overflow CSS vars in a mask, with an SSR fallback; Tabs example renders the tab List as viewport so mask and overflow share one element.

Root monitors scroll/resize/overflow and publishes edge/size variables. Viewport remains native; Content wraps measurable content. Scrollbar defaults vertical and Thumb supports pointer dragging; add second horizontal bar/Corner for two-axis layout. `overflowEdgeThreshold` defaults 0. It temporarily disables CSS scroll snap during thumb drag and restores it on release. This is not virtualization and has no default styles.

Fit: long dialog/mega-menu panels, tables, or horizontal category strips where a custom thumb/fade helps. Keep native wheel/touch/keyboard paths and visible affordance. Masks can obscure edge content; variables do not automatically inherit to children, and SSR needs fallback. No assets. Source/all style examples hashed; live verification 0.
## Select

Select is a predefined-option listbox, not a filterable text search. The CSS Modules/Tailwind hero is an Apple trigger with placeholder, five varieties, check indicator and scroll arrows; additional demos cover grouped options, multiple selection and object values. It supports primitive or object value, items-to-label mapping, custom Value render, controlled/uncontrolled state, native hidden input and Field validation. Keyboard navigation/typeahead highlights options; long lists are not text-filtered, so docs recommend Combobox.

Defaults: null value, closed, single selection, hover highlight, enabled, editable, optional. `Select.Label` or trigger aria-label names the control. Placeholder is not clearable; include a null-valued item to clear in-popup. Positioner `alignItemWithTrigger=true` (default) overlaps trigger to line up selected text for mouse opening; touch disables it, limited available space/20px screen edge falls back, and side/align props are ignored while active. Use false for ordinary placement. Group labels/separators and scroll arrows help long lists. Exit animation retains popup until complete.

Fit: compact finite plan/status/theme/cadence choices. Use radio options for a very small visible set and Combobox for long/filterable lists. Multi-select needs a clear summary. Demo icons are inline. Pinned source/all flavors hashed; live 0.
## Separator

Separator is a semantic divider, not a styled line. It renders `role=separator` with `aria-orientation`, horizontal by default and optionally vertical. CSS Modules/Tailwind hero splits inline nav links from login/signup actions with a vertical rule. App CSS supplies thickness, color, spacing and dimensions; vertical separators need height, horizontal separators width. It has no interaction or state.

Fit: small navigation/action clusters or distinct list sections where separation communicates grouping. Avoid ornamental overuse; use aria-hidden styling for a purely decorative rule if semantic separator announcement is unnecessary. No assets. Pinned source and both styles hashed; live 0.
## Slider

Slider is a range input with track, filled indicator, one or more thumbs and optional value/marks. CSS Modules/Tailwind hero shows a styled horizontal track; examples add dual-thumb range, steps, marks, edge alignment and vertical orientation. Defaults: range 0–100, step 1, large step 10, horizontal, initial value min, centered thumb, push collision. Track press/drag update; keyboard arrows and Shift/PageUp/PageDown adjust. `onValueCommitted` reports completed interaction separately from `onValueChange`. Hidden range inputs integrate with forms.

Range thumbs support minimum distance and push (default), swap or none collision. Every thumb needs a distinct accessible name; range thumbs need numeric `index` for SSR. Marks do not control step values. `thumbAlignment=edge` uses a prehydration script; edge-client-only waits until hydration and may shift. Step origin is min. Form example uses Fieldset for shared label.

Fit: coarse continuous controls like a budget range, time window or density; pair with visible values and practical step. Use NumberField for exact amounts/many discrete choices. No media assets. Pinned source/all styles hashed; live verification 0.
## Switch

Switch is an immediate binary setting control. Hero shows an on Notifications pill with circular thumb and inline label; CSS Modules/Tailwind differ in styling only. Root exposes role=switch/aria-checked, defaults off, and toggles by click/Space. A hidden native checkbox integrates with Field/Form; checked submits `on` by default, unchecked is omitted unless `uncheckedValue` is supplied. Root renders span to permit wrapping label; sibling label requires nativeButton/button rendering and id. Disabled, required and readOnly default false; controlled checked/onCheckedChange is supported.

Fit: immediate binary preferences like notifications, auto-save or visibility. If a choice belongs in a form with explicit submit, Checkbox may be clearer. Must have a visible accessible label and clear on/off state. No assets. Pinned source and both style flavors hashed; live 0.
## Tabs

Tabs switches among related panels on the same page. CSS Modules/Tailwind hero uses Overview/Projects/Account tabs, active indicator and framed panel. Animated example slides panel from activation direction. The indicator follows active tab and an edge alignment prehydration script avoids initial shift. Root defaults to horizontal and value 0; set defaultValue to the chosen tab. Click/Space and arrow navigation select tabs. Disabled/missing selection falls back to first enabled; explicit disabled initial default is honored. Inactive panels unmount by default (state may reset); keepMounted is available on panel.

`data-starting-style`, `data-ending-style`, and activation direction support transitions. Tab can render as framework anchor with `nativeButton=false`; use that carefully where tabs represent views, not routes. A List can render as ScrollArea.Viewport for overflow fade. The prehydration script may need CSP consideration; client-only alignment can shift after hydration.

Fit: closely related workspace views where one panel at a time improves focus. Use routes for distinct workflows. Source and official style/animation/link variants hashed; live verification 0.
## Toast

Toast is a managed transient notification queue, not just a popup. The hero stacks cards with title/description and Dismiss; the CSS Modules/Tailwind variants style a frontmost card and collapse/expand older cards. Other official flavors cover anchored “Copied” notices with arrow, custom position, undo action, promise loading→success/error, typed custom data, same-id dedup/upsert and varying-height stacks.

Provider defaults to 5000ms timeout and limit 3. Timeout 0 disables auto-dismiss; loading toasts do not expire before promise settles. Queue excess remains mounted inert with `data-limited`, not removed. Manager/hook APIs add/close/update/promise; optional global manager works outside React tree. Toasts can swipe-dismiss in four directions; F6 jumps to viewport; hover/focus expands stack; interactive elements ignore swipe automatically. Use separate providers for anchored and stacked notifications. CSS variables expose index, offsets, dimensions and swipe movement. `updateKey` can replay attention animation after upsert.

Fit: concise save/copy/export success, undoable action and async operation status. Keep critical errors persistent/inline, do not report success before promise resolves, and only offer undo when rollback exists. Timeouts/action copy need care for accessibility. No media. All pinned source and official scenario/style files hashed; live verification 0.
## Toggle

Single two-state native button; hero swaps inline heart outline to filled using render state. CSS Modules and Tailwind are equivalent styling flavors. aria-pressed mirrors state; click toggles unless disabled, and onPressedChange receives cancellable details. Controlled/uncontrolled; ToggleGroup value controls group pressed state. defaultPressed=false, disabled=false; grouped toggles need explicit unique values. It does not participate in form validation. Fit: reversible favorite/pin or display preference, with accessible name and visible pressed state.

## Toggle Group

Shares string values across child Toggle buttons. Hero is a left/center/right alignment segmented control; the Multiple example permits several active values. Exclusive by default, multiple=false; value/defaultValue are arrays (default empty), horizontal orientation, loop focus enabled. Arrow/Home/End roving focus; disabled state propagates. CSS Modules/Tailwind compare styling. Child values must be unique and explicit; empty selection remains allowed in exclusive mode. Fit: compact related settings such as alignment, chart range or density.

## Toolbar

Horizontal command strip mixes alignment toggles, currency/percent actions, separators, font Select and timestamp link. Parts: Root, Button, Link, Input, Group, Separator. Root role=toolbar is a roving-focus composite; horizontal default, disabled items excluded and focus wraps by default. Integrates popup triggers and NumberField through render composition. Docs advise sparse inputs at end of horizontal toolbar because arrow keys conflict with text editing. CSS Modules/Tailwind are styling flavors. Fit: contextual editor/chart/table commands, not site navigation; responsive overflow is app-owned.

## Tooltip

Small arrowed label beside formatting icons on hover/focus. Provider coordinates delay; Trigger hover delay defaults to 600ms, click closes, touch is intentionally disabled. Supports controlled state, position, cursor tracking, close delay, hoverable popup, detached handles, multiple triggers with typed payload, and animated content switching with direction/current/previous markers. CSS Modules/Tailwind plus detached, controlled, multi-trigger and animated examples. Docs explicitly designate tooltips visual-only: provide an equivalent accessible trigger name, do not hide critical descriptions, use Popover for interactive infotips and Toast for contextual announced feedback. Detached calls require mounted Root. Fit: nonessential hints for dense icons only.

All four records include implementation and official example hashes at pinned Base UI v1.9.0. Base UI now has 38/38 components source reviewed; live-verified remains 0.
