# COSS UI source reviews

Pinned source: `cosscom/ui` revision `3d8ca28e7d90123e9e0f44665944dc240b026ccb`. Current UI/particle source is under the repository's MIT-licensed `apps/ui`; source stays in the ignored isolated checkout. All appearance and interaction notes below are source-derived, not live-verified.

## Shared primitives

### Accordion (`apps/ui/registry/default/ui/accordion.tsx`)

Thin styled wrappers around Base UI Accordion Root, Item, Header, Trigger and Panel; `AccordionContent` aliases Panel. The UI is a stack of rows with bottom rules, a left-aligned label and built-in 16px Lucide down chevron. On open, the chevron rotates 180 degrees; the panel height animates over 200ms ease-in-out. Root/parts forward Base UI props, so control, multiple-open mode, disabled state and keyboard semantics are delegated to Base UI. Default is closed; particle 1 opens item 3 with `defaultValue`, particle 3 enables `multiple`, and particle 4 controls `value`/`onValueChange` and opens the first two from an external button. There is no explicit reduced-motion styling in the COSS wrapper. Requires `@base-ui/react`, Lucide, Tailwind theme tokens and the local `cn` utility. The exact default and keyboard behavior follows [Base UI's Accordion API](https://base-ui.com/react/components/accordion#api-reference).

### Alert (`apps/ui/registry/default/ui/alert.tsx`)

Static `role="alert"` div with CSS grid slots for optional icon, title, description and action. Its five variants are default, error, info, success and warning; semantic variants tint border/background/icon. On narrow screens action content moves below the message. The component owns no state or motion; buttons need consumer handlers. It accepts normal div props and a `variant` prop, with `default` as the default variant. Depends on CVA, theme color tokens and local `cn`. Treat role=alert as assertive announcement semantics; do not use it for routine/high-frequency content. Particle 3's “Dismiss” and “Ok” buttons have no handlers.

### Alert Dialog (`apps/ui/registry/default/ui/alert-dialog.tsx`)

Base UI Alert Dialog wrappers with a portaled backdrop and popup. Desktop popup is centered, rounded and bordered over a dark blurred backdrop; 200ms opacity/scale transitions. With `bottomStickOnMobile` (default true), the narrow layout becomes a full-width bottom sheet with a short vertical transition, no side borders and square bottom corners. Header/footer are responsive; footer defaults to a muted top-bordered strip, with a `bare` option. Root, trigger, close, title and description forward Base UI props. Popup additionally accepts `portalProps`; aliases include Content/Overlay, and the primitive/createHandle are re-exported. No reduced-motion override is present. Example close buttons dismiss only; they do not execute deletion. Use only for an actual consequential action after wiring its real operation. Requires Base UI and theme tokens.

### Autocomplete (`apps/ui/registry/default/ui/autocomplete.tsx`)

Base UI owns query/selection state, filtering, keyboard/ARIA behavior and popup state. COSS styles a portal-positioned suggestion menu with a rounded border, subtle shadow, scroll-fading list, highlighted options and empty/status slots. Popup defaults to bottom/start with a 4px side offset, minimum anchor width and available-width/height bounds. Input extends the local Input with sm/default/lg sizing, optional startAddon, chevron trigger and clear X. Coarse-pointer CSS gives trigger/clear controls at least 44px target dimensions. Root, trigger, collection, value and filter hook are re-exported; Popup and parts expose Base UI props plus placement/portal options. The popup transitions scale/opacity without a reduced-motion override. Dependencies include Base UI, Lucide, local Input/ScrollArea/cn and theme tokens. See [Base UI Autocomplete docs](https://base-ui.com/react/components/autocomplete#api-reference).

### Avatar (`apps/ui/registry/default/ui/avatar.tsx`)

Base UI supplies image loading/error states and fallback visibility. The root is a clipped, circular inline frame defaulting to 32px; image fills with object-cover and initials/icon fallback centers on a border-colored surface. One inherited `--avatar-size` drives frame, type, overlap, gap and fallback nudge; direct `size-*` changes only the frame. Image accepts `keepMounted` and loading status callback; fallback accepts delay. Group overlaps children and uses a data-URI circular mask with mask-composite subtraction when supported. `topmost` chooses first/last stacking and updates RTL cut direction. GroupCount composes a fallback avatar. No motion. Interactive root via Base UI `render` must have an accessible name, especially fallback-only. External images and all sample identities/statuses are demo content.

### Badge (`apps/ui/registry/default/ui/badge.tsx`)

Static compact inline label built with CVA, Base UI `useRender` and `mergeProps`; default element is span, `render` supports native link/button. Eight variants (default, destructive, error, info, outline, secondary, success, warning), three sizes (sm/default/lg), compact SVG defaults, focus ring, disabled styling, and touch-target enlargement when rendered as button/link. No internal state or animation; selectable/removable particles compose a real Checkbox or button. Requires semantic theme color tokens. Badges are not live regions by default and should not imply truthful status from styling alone.

### Breadcrumb (`apps/ui/registry/default/ui/breadcrumb.tsx`)

Custom semantic navigation stack: nav with `aria-label="breadcrumb"`, wrapping ordered list, list items, navigable anchors via Base UI `useRender`, `aria-current="page"` current item, presentation-only separator (default Lucide chevron) and ellipsis. Link has color hover transition, no spatial motion. Ellipsis itself is only an indicator; menus for collapsed path levels are composed by the example. Replace all docs demo routes with actual Flozio hierarchy.

### Button (`apps/ui/registry/default/ui/button.tsx`)

CVA + Base UI `useRender`/`mergeProps` button with seven variants and ten sizes. Default native type is `button`; render prop allows links. It sets coarse-pointer hit area to at least 44px and visible keyboard focus ring. Built-in `loading` adds Spinner, marks data-loading/aria-disabled and native disabled, while text becomes transparent to preserve width. Spinner uses CSS `animate-spin`; no reduced-motion override is present. Link render prop requires care: anchors do not implement native disabled semantics. Source includes shadow/hover/pressed styling and responsive 32px/36px default button heights. Exact variants, sizes and per-particle behavior are in catalog entries.

### Checkbox and Checkbox Group (`checkbox.tsx`, `checkbox-group.tsx`)

Checkbox is a Base UI Root wrapper with an 18px square default (16px sm+), primary check fill, custom SVG check/minus Indicator, visible focus ring, invalid/destructive and disabled styles. State, semantics, form participation and keyboard behavior come from Base UI. CheckboxGroup wraps Base UI shared selection state and adds a vertical start-aligned column with 12px gaps. Both are static except a shadow transition. Parent/indeterminate selection requires a correct `allValues` set and, for nested groups, application-level synchronization. Docs advise Field/Fieldset for labels and validation. The form particles only wait 800ms and alert form data; no backend is involved.

### Collapsible (`apps/ui/registry/default/ui/collapsible.tsx`)

Base UI root/trigger/panel wrappers; state and trigger semantics are delegated. Panel clips overflow and animates height via Base UI's panel-height variable over 200ms. The COSS trigger has no built-in visual styling or icon, so consumers supply those. No reduced-motion override.

### Combobox (`apps/ui/registry/default/ui/combobox.tsx`)

Base UI Combobox owns filtering, selection, keyboard semantics and open state. COSS adds a searchable field with optional start icon, trigger/clear buttons, an anchored portal popup, highlighted items with selected-check column, grouped/empty/status slots and scroll area. In multiple mode it uses a shared context ref to anchor popup to the chips container; selected values appear as removable chips around a flexible input. Default popup is bottom/start with 4px offset; scale/opacity CSS transition, no reduced-motion override. Root exports create-items/filter helpers and forwards generic value/item types. Timezone demos call `Intl.supportedValuesOf("timeZone")`; country, fruit and team values are demo data.

### Context Menu (`apps/ui/registry/default/ui/context-menu.tsx`)

Base UI provides context-menu opening on right-click/long-press, pointer anchor, menu semantics and keyboard behavior. Popup is portaled, compact, rounded, bordered, shadowed and scrollable, default bottom/center with 4px gap. Styled rows cover regular/destructive items, links (closeOnClick default true), checkbox and radio choices, grouping, separators, shortcuts and nested submenus. Checkbox switch variant has animated track and thumb (200ms background/shadow, 150ms translate, press stretch); no reduced-motion override. Touch users need a discoverable alternative to the context gesture.

### Dialog (`apps/ui/registry/default/ui/dialog.tsx`)

Base UI modal with portaled blurred backdrop, centered desktop panel and default mobile bottom sheet. COSS adds 200ms opacity/scale, nested-modal depth scaling and mobile translation; `motion-reduce` reduces popup motion to opacity and `motion-safe` gates scale/translate. Backdrop opacity transition remains. Popup defaults to close X and mobile bottom-stick; optional `closeProps`, `portalProps`, `bottomStickOnMobile`, `showCloseButton`. Header, Footer (`default` bordered/muted or `bare`) and scrollable Panel (ScrollArea, fade default on) are composable. User content/forms and save/discard semantics remain the caller's responsibility.

### Drawer (`apps/ui/registry/default/ui/drawer.tsx`)

Base UI Drawer with COSS position map (`bottom` default, `top`, `left`, `right`) deriving swipe direction and context. Bottom/top span width; side panels are viewport width minus 3rem, max 448px. Default rounds inner edge; straight removes rounding; inset adds desktop margins/rounding. Swipe progress drives panel transform, backdrop opacity, nested scale/peek; settling uses 450ms cubic-bezier with duration adjusted by swipe strength, and duration is zero while swiping. Bottom uses VirtualKeyboardProvider and supports snap points (bottom only). Exposes drag bar, edge SwipeArea, optional ScrollArea panel, safe-area aware footer, selection wrappers and an extensive DrawerMenu family (items, groups, check/radio/switch/submenu). No reduced-motion override is present in drawer transitions. Provide a visible/keyboard equivalent to swipe-only affordances.

### Calendar (`apps/ui/registry/default/ui/calendar.tsx`)

DayPicker v10 wrapper, default single selection and outside days shown. Styles month navigation, chevrons, selected/today/disabled/outside and range states; cell CSS variable defaults 40px then 36px at sm+. Merges consumer classNames with COSS defaults and merges custom components over the Chevron override. Dropdown month formatter uses abbreviated month. All remaining DayPicker props pass through. It supplies selection and view state, not timezone policy, availability, persistence or booking. No calendar slide animation or explicit reduced-motion branch; day styling has a short border-radius/box-shadow transition.

### Card (`apps/ui/registry/default/ui/card.tsx`)

Static polymorphic div composition using Base UI useRender/mergeProps. Card is a rounded surface with border, tokenized fill and subtle shadow; Header uses a two-row grid with action slot, Panel flexes, Footer aligns content. CardFrame supplies an outer inset frame that clips/joins nested Card surfaces and table containers; separate CardFrameHeader/Action/Footer support framed layouts. All parts accept className/render. No implicit landmark/heading semantics or motion; caller chooses elements and behavior.

## Published particle examples

| Particle | Source-grounded look/configuration | Difference / behavior | Flozio fit |
| --- | --- | --- | --- |
| `p-accordion-1` | Three FAQ rows generated from item data; third row starts open. | `defaultValue=["3"]`; primitive disclosure animation. | Conditional: real secondary FAQ/help content. |
| `p-accordion-2` | Same three FAQ rows, all closed. | Uncontrolled single-panel example. | Conditional: real secondary FAQ/help content. |
| `p-accordion-3` | Same rows and initial closed state. | Adds `multiple`, so panels may remain open together. | Conditional: when users benefit from comparing details. |
| `p-accordion-4` | FAQ plus “Open First Two” button and open-value readout. | Controlled string-array state; external button changes state. | Conditional: only if programmatic opening is a real need; readout is demo UI. |
| `p-alert-1` | Plain title and description. | No icon/action; static. | Conditional: real current status. |
| `p-alert-2` | Neutral alert with Info icon. | Icon-led neutral form. | Conditional: real information/status. |
| `p-alert-3` | Icon, title, description and two action buttons. | Buttons have no callbacks; they are visual placeholders. | Conditional after replacing copy and wiring truthful actions. |
| `p-alert-4` | Blue info tint with labeled Information icon. | `variant="info"`. | Conditional: real product guidance. |
| `p-alert-5` | Green success tint with labeled check icon. | `variant="success"`. | Conditional: real successful outcome. |
| `p-alert-6` | Amber warning tint with labeled warning icon. | `variant="warning"`. | Conditional: actual actionable warning. |
| `p-alert-7` | Red error tint with labeled error icon. | `variant="error"`. | Conditional: actual failure state. |
| `p-alert-dialog-1` | Destructive account-deletion confirmation with standard bordered footer. | Cancel/Delete buttons close; no delete callback. | Conditional: only for a real irreversible action with wired behavior. |
| `p-alert-dialog-2` | Same dialog content with bare footer. | Only material flavor change is `AlertDialogFooter variant="bare"`, removing footer border/background. | Same conditional use; choose footer treatment to match context. |
| `p-autocomplete-1` | Ten local fruit choices, search input, empty state and menu. | Basic local filtering. | Conditional: real searchable options. |
| `p-autocomplete-2` | Same fruit search with root disabled. | Disabled state. | Conditional: unavailable selection state. |
| `p-autocomplete-3` | Same choices with compact input. | `size="sm"`. | Conditional: dense form contexts. |
| `p-autocomplete-4` | Same choices with larger input. | `size="lg"`. | Conditional: prominent search field. |
| `p-autocomplete-5` | “Fruits” label linked by `useId`. | Adds explicit associated label. | Conditional: form search field. |
| `p-autocomplete-6` | Same choices with `mode="both"`. | Enables Base UI inline autofill plus popup selection mode. | Conditional: when inline completion is appropriate. |
| `p-autocomplete-7` | Same choices with first match automatically highlighted. | `autoHighlight`. | Conditional: only where unintended selection is prevented. |
| `p-autocomplete-8` | Same options with clear X. | `showClear`. | Conditional: editable search values. |
| `p-autocomplete-9` | Same options with chevron trigger and clear X. | `showTrigger` + `showClear`. | Conditional: when explicit menu/reset controls help. |
| `p-autocomplete-10` | Status, Priority and Team group headings/separators. | Group + Collection rendering; broad Team set. | Conditional: real categorized choices. |
| `p-autocomplete-11` | Controlled search over 24 language tags; max seven results and count of remaining matches. | Custom case-insensitive filter and result limit. | Conditional: real large option set. |
| `p-autocomplete-12` | Movie title/year search with spinner, count, empty/error messaging. | Debounced local mock; randomized latency and 1% simulated failure; ignores stale completion. Not a live API. | Conditional: only after replacing with a real service. |
| `p-autocomplete-13` | Required labeled fruit field, validation slot, Submit/loading button. | Artificial 800ms submit then browser alert; no backend. | Conditional: real form field after replacing data and submit. |
| `p-autocomplete-14` | Search icon as leading addon. | `startAddon` and explicit input label. | Conditional: real search affordance. |
| `p-autocomplete-15` | Pill-shaped input. | Radius CSS-variable override only. | Conditional: only if rounded input matches Flozio's field system. |
| `p-autocomplete-16` | Location search with two-line truncated suggestions and status row. | Debounced abortable Google Places request when configured; otherwise local fallback. Needs a restricted public key; source resets session token at selection without requesting Place Details. | Conditional: genuine address workflow; complete API/session handling first. |
| `p-avatar-1` | Circular photo with initials fallback. | Image plus fallback. | Conditional: real member identity. |
| `p-avatar-2` | Initials-only circular fallback. | No image request. | Conditional: real member identity. |
| `p-avatar-3` | Image and fallback rows at five sizes, 16–48px. | `--avatar-size` keeps frame/type geometry aligned. | Conditional: real member list. |
| `p-avatar-4` | Rounded-md, rounded-xl and circle shape comparison. | Shape-only variation. | Conditional: if shape fits product visual system. |
| `p-avatar-5` | Three overlapping images with +2 count. | Default first-on-top group. | Conditional: real collaborators. |
| `p-avatar-6` | User icon fallback. | Icon instead of initials. | Conditional: generic missing profile image. |
| `p-avatar-7` | Green lower-right online dot with sr-only label. | Static status markup. | Conditional: only with actual presence data. |
| `p-avatar-8` | Muted lower-right offline dot with sr-only label. | Static offline variant. | Conditional: only with actual presence data. |
| `p-avatar-9` | Rounded-square photo with upper-right online dot. | Changes shape and indicator position. | Conditional: actual presence data. |
| `p-avatar-10` | Circular photo with small count badge. | Composes Badge. | Conditional: truthful count. |
| `p-avatar-11` | Rounded-square photo with count badge. | Shape/inset variation. | Conditional: truthful count. |
| `p-avatar-12` | Photo with custom verified-seal/check SVG and accessible “Verified” label. | Static SVG overlay. | Conditional: only with real verification. |
| `p-avatar-13` | Three 24px overlapping portraits. | Small `--avatar-size`. | Conditional: real participant group. |
| `p-avatar-14` | Three 48px overlapping portraits. | Large `--avatar-size`. | Conditional: prominent participant group. |
| `p-avatar-15` | Three standard-size portraits, last item topmost. | `topmost="last"`. | Conditional: real participant group. |
| `p-avatar-16` | Three portraits, last topmost, +2 count. | Combines stacking and overflow count. | Conditional: real participant group. |
| `p-avatar-17` | Portrait rendered as labeled button with focus outline. | Base UI render prop; no click handler in demo. | Conditional: real profile action with handler. |
| `p-avatar-18` | Portrait rendered as labeled anchor to `#people`. | Rendered link target is placeholder fragment. | Conditional: real profile link. |
| `p-avatar-19` | Three member rows with 40px avatars, names and roles; last falls back to initials. | Local mapped data and truncation. | Conditional: truthful team/member listing. |
| `p-avatar-20` | Portrait with name tooltip. | Tooltip composed around avatar trigger. | Conditional: only when label is otherwise unavailable. |
| `p-avatar-21` | Overlapping avatars, individual name tooltips and +2 count. | Tooltip per mapped participant; count has no tooltip. | Conditional: real participant group. |
| `p-badge-1` | Default primary filled label. | Baseline. | Conditional: truthful compact label. |
| `p-badge-2` | Outlined neutral label. | Outline treatment. | Conditional: neutral category/status. |
| `p-badge-3` | Secondary fill. | Secondary treatment. | Conditional: secondary label. |
| `p-badge-4` | Destructive fill. | Destructive treatment. | Conditional: real destructive classification. |
| `p-badge-5` | Pale info fill. | Info treatment. | Conditional: accurate information state. |
| `p-badge-6` | Pale success fill. | Success treatment. | Conditional: actual success state. |
| `p-badge-7` | Pale warning fill. | Warning treatment. | Conditional: current warning. |
| `p-badge-8` | Pale error fill. | Error treatment. | Conditional: actual error. |
| `p-badge-9` | Small size. | `size="sm"`. | Conditional: dense layouts. |
| `p-badge-10` | Large size. | `size="lg"`. | Conditional: emphasis. |
| `p-badge-11` | Outline with check icon and Verified label. | Icon is decorative/aria-hidden. | Conditional: only actual verified state. |
| `p-badge-12` | Badge rendered as Next Link to `/`. | Native link semantics; placeholder destination. | Conditional: real linked label. |
| `p-badge-13` | Circular badge with number 7. | Full-round shape. | Conditional: real count. |
| `p-badge-14` | Circular text badge. | Full-round shape, non-count text. | Conditional: compact category. |
| `p-badge-15` | Outline Notifications label with bold count 5. | Count is static child, not live-updated. | Conditional: truthful notification count. |
| `p-badge-16` | Outline Paid label with green dot. | Static dot is decorative. | Conditional: actual payment state. |
| `p-badge-17` | Outline Pending label with amber dot. | Static status. | Conditional: actual pending state. |
| `p-badge-18` | Outline Failed label with red dot. | Static status. | Conditional: actual failure. |
| `p-badge-19` | Selectable badge with checkbox and check icon. | Checkbox toggles checked styles; keyboard operable. | Conditional: real selection control, verify accessible interaction in context. |
| `p-badge-20` | Primary label with trailing remove X. | X click unmounts local badge; no persistence/exit animation. | Conditional: dismissible item with real removal callback. |
| `p-breadcrumb-1` | Home, ellipsis menu trigger, Components and current page. | Labeled menu supplies Docs/Particles hidden levels. | Candidate for real nested navigation. |
| `p-breadcrumb-2` | Text Home / Components / Breadcrumb. | Slash separator. | Candidate for real nested navigation. |
| `p-breadcrumb-3` | Accessible Home icon link, Components and current page. | Icon-only first crumb with aria-label. | Candidate if labels/routes are real. |
| `p-breadcrumb-4` | Home, folder menu trigger, Components/current. | Alternate icon trigger opens same docs menu. | Candidate for actual hidden route levels. |
| `p-breadcrumb-5` | Home and Components links have icons plus text. | Icons supplement visible link names. | Candidate for real hierarchy. |
| `p-breadcrumb-6` | Home icon and text route trail with middle dots. | Dot separator variant. | Candidate if it fits Flozio navigation styling. |
| `p-breadcrumb-7` | Databases parent then a Select for Orion/Sigma/Dorado. | Base UI Select acts as location/context switcher. | Candidate for real workspace/database context selection. |

Button examples span base/outline/secondary/destructive/ghost/link treatments; xs through xl and icon sizes; disabled; icon+label and icon-only; link render; manually and automatically loading; toggling label/count; keyboard controls; grouped actions; avatar/counter content; clipboard feedback; motion icons; and a simulated download operation. The catalog records each of the 40 published files individually, including source hash and specifics. Notable exceptions: `p-button-19` changes “Show more” text but expands nothing; p22/p24/p27/p33/p38 have no functional handlers; p26's star count is local fictional state; p34's dot pings indefinitely without a reduced-motion branch; p35/36 depend on clipboard permission and only log write errors; p37/39 animate glyph state without reduced-motion handling; p40's report progress/failure/cancel is randomized local simulation and never downloads; p41 only waits one second.

Checkbox particle comparisons are recorded individually in the catalog: unchecked/disabled/description/card/form and checkbox-group basic/disabled/controlled parent/nested parent/form. Group 3 synchronizes a parent selection to three children; group 4 manually synchronizes top-level Manage Users with four nested permissions and computes partial/indeterminate state. These are example state models, not Flozio's permission model.

All 20 `p-combobox-*` entries are recorded individually. Main distinctions: 1–8 single-select sizes/label/auto-highlight/clear/grouped tags; 9 and 14 multi-select chips with initial selections (14 adds search icon); 10 searchable country trigger; 11–12 required form fields with fake 800ms submits; 13 leading search icon; 15 pill radius; 16 timezone list sorted by offset with London selected; 17 trigger-style timezone picker computes but does not use a default; 18 trigger-style fruit picker; 19–20 controlled team assignment with remove buttons and differing selected-list card vs divided-list styling. All embedded data is sample data; no backend persistence. In p19/20 selected user priority/weights and avatars are fictional.

Context menu examples 1–8 cover simple actions; route links; nested Share submenu; checkbox items; labeled groups; icon/shortcut/destructive rows; radio group; and switch-style checkbox items. All menu entry is right-click/long-press on a dashed target; actions are mostly unwired examples. The switch is the only custom animated control in this batch and lacks reduced-motion handling.

Dialog examples 1–6 cover edit form/default footer; opening a controlled dialog from a menu; nested team-member edit; unsaved-message discard confirmation; scrollable long terms; and bare footer. Profile Save is not persisted, menu/item content is illustrative, compose does not send, and legal text is vendor filler. The unsaved-changes example intercepts any close request when text is nonempty and opens a confirmation; its Send action only clears local state.

Drawer examples 1–15 include bottom notifications with bar; footer variation; right straight panel; inset and straight variants across all four edges; long scrolling content; nested multistep drawers; nested right edit; 300px/full snap points; default/bare side footer; left navigation; responsive Drawer-on-mobile/Dialog-on-desktop editor; responsive mobile Drawer/desktop Menu context actions; nonmodal left edge swipe; and a Composer chat drawer. Profile Save is inert, links use `#`, action menus are demos, snap/scroll boxes are placeholders, and chat submit clears text without sending. The responsive action menu differs structurally on mobile (nested drawers) and desktop (menus). Detailed per-example notes and hashes are in the catalog.

Calendar examples 1–25 are all source-reviewed in the catalog: basic single, range and multi-date; native/custom Select/searchable Combobox month/year navigation; disabled dates/weekends/range exclusion; rounded and gradient range treatments; week numbers/fixed weeks; external month/today buttons; date and time input integrations; slot picker; single/range presets; two/three-month layouts; random mock-price day cells; and a custom quarter-hour time autocomplete with numeric parsing. Important limits: p18 time is not combined into the selected Date, p19 slots are static/unbookable, p24 generates random mock prices and availability, and p25 has no timezone or reservation service.

Card examples 1–11 compare standalone Card form/login layouts, divided header/footer, nested Card in CardFrame, frame vs CardFrame, frame footer/header variants, a radius seam override, and a framed project empty state. Demo deploy/login submissions are prevented or unwired, `#` is placeholder navigation, and security copy is fictional.

`p-collapsible-1` adds a “Show recovery keys” text trigger, down chevron (rotates 180 degrees when open), and three monospaced fake codes in muted rows. Base UI toggles the disclosure and the shared panel height transition runs 200ms. No copy/regenerate/security behavior exists; the literal codes are not real secrets.

Particle source files import their shared published primitives through registry dependencies; the examples use vendor/Base UI placeholder copy. Replace it with accurate Flozio content. Particle and shared primitive hashes are in `catalog.json`; no live preview was triggered.

### Composer (`apps/ui/registry/default/ui/composer.tsx`, `lib/composer-editor.ts`, `hooks/use-composer-editor.ts`)

Structured message editor, not merely a textarea skin. The default multiline contenteditable surface renders mention/action tokens inline, with optional icon chips; a textarea render is supported but intentionally loses token/suggestion support. Stacked and adaptive layouts grow from one/two rows through four/eight rows and cap at half the viewport; adaptive controls sit beside one-line drafts and reflow below multiline drafts using measured content and ResizeObserver. Base UI Popover anchors suggestion lists to the frame. Suggestions support disabled options, cyclic arrow navigation, Enter selection, Escape/Tab dismissal, ARIA active-descendant and live result-count announcement. Trigger definitions can use local filtering or externally supplied query/status results; item action invokes `onAction` after removing its query. Structured callbacks include value/query/submit; form integration emits a hidden plain-text value and responds to reset.

The hook reconciles controlled/uncontrolled content, tracks selection/history (up to 100 snapshots), coalesces consecutive text edits, supports undo/redo, IME composition, trigger insertion, plain-text and token-preserving custom clipboard handling, paste/drop and native form reset. Submit is consumer-owned and does not clear draft automatically. Popup uses opacity transition without explicit reduced-motion handling. Requires Base UI and local COSS editor/document/clipboard/ScrollArea/Button utilities. All 11 `p-composer-*` examples are recorded individually in the catalog: baseline mentions/actions; 500ms simulated local search; drawer chat with decorative message placeholders; plain textarea; prefix-filtered teammate mentions; icon chips; adaptive layout; adaptive textarea; rounded circular actions; explicit trigger shortcut buttons; and compact adaptive send. Attachment controls only show local notices, sample recipients/actions are fixed data, and demo sends only clear or display local text; no real uploads, directory lookup or message delivery.

### Command (`apps/ui/registry/default/ui/command.tsx`)

Command palette composed from Base UI Dialog and the shared COSS Autocomplete. Centered max-xl dialog over a blurred backdrop, large search input, grouped scrollable results, auto-highlighted selection, empty state, shortcut kbd labels and footer hints; standalone bordered CommandPanel also works. Command supplies Autocomplete defaults (`inline`, `open`, `autoHighlight="always"`, `keepHighlight=true`), while dialog focus/dismissal and autocomplete search/navigation are delegated. It does not execute selected commands or implement routing/shortcuts by itself. Dialog and backdrop use 200ms CSS transitions without an explicit reduced-motion override. Requires Base UI and local Autocomplete/cn/theme utilities. The two published particles are compared individually: p-command-1 has mock app/command groups and a global Cmd/Ctrl+J listener, but clicking a result only closes; p-command-2 adds keyword search and an Ask AI panel, but its 1.5s timeout returns a fixed response and links regardless of query. No model/API call occurs, and displayed routes/shortcuts are examples.

### Date Picker particles (`p-date-picker-1` through `p-date-picker-9`)

All nine source examples compare calendar popover compositions individually: basic single date; single range; labeled date field with searchable month/year dropdowns and 1900-to-current bounds; responsive quick presets; native date input synchronized to calendar; close-on-select; multi-date selection summarized by first-three badges plus overflow; select-like trigger; and two-month range calendar. Shared dependencies are DayPicker-backed Calendar and COSS Popover/Button, with Combobox/Field for p3, date-fns for formatting/parsing, InputGroup for p5, Badge for p7 and SelectButton for p8. These examples own only local date state; none includes timezone, availability, booking or persistence. p5 parses native ISO input on each change and only updates selected Date for valid input, so invalid text can temporarily disagree with the prior selection. Preset dates in p4 are based on the render-time `today` value.

### Empty state (`apps/ui/registry/default/ui/empty.tsx`)

Static centered container with responsive vertical padding and composed header/media/title/description/content slots. `EmptyMedia` has transparent/default and bordered icon-tile variants; icon mode adds two rotated/offset backing tiles behind its content. Components have no state or motion and are presentation-only divs. Source caveats: `EmptyDescription` takes paragraph props but renders a div; `EmptyMedia` spreads the same props onto both its outer wrapper and inner media element, which can duplicate IDs, roles or handlers. The published p-empty-1 displays “No upcoming meetings,” a Route icon, explanation, Create meeting and View docs buttons; both buttons are inert, the content is sample-only and the icon has no explicit aria-hidden. Use as a specific truthful empty state with semantic heading/status decisions and connected actions.

### Field (`apps/ui/registry/default/ui/field.tsx`)

Styled Base UI Field Root, Label, Item, Description and Error plus direct FieldControl/FieldValidity aliases. Root/parts coordinate label association, control registration, disabled state and validity; no local state or animation. Field can render as Fieldset for grouped fields. All 18 published examples were reviewed and compared: simple name/password/disabled email/error/validity; email input-group action; Autocomplete, single Combobox, multi-select chips, textarea maxLength, country Select, consent Checkbox; checkbox/radio Fieldset groups; Switch, Slider and NumberField; and a multi-control Form. Notable issues: the password required star/error are static, validity JSON is diagnostic, subscribe action has no handler, “Country” labels a numeric Slider, and full-form submit only waits 800ms then alerts FormData. Every example is a pattern reference, not shipped Flozio behavior.

### Fieldset (`apps/ui/registry/default/ui/fieldset.tsx`)

Thin Base UI Fieldset Root and Legend wrappers; only the legend gets COSS semibold foreground styling, while root layout is consumer-controlled. Native group semantics come from Base UI; no state or motion. Sole particle groups Company and Tax ID inputs under Billing Details, each with helper copy. No form submission, validation or persistence is present. Use to organize genuinely related controls.

### Form (`apps/ui/registry/default/ui/form.tsx`)

Direct Base UI Form wrapper with no default layout classes, state or motion. It forwards ordinary form props, error maps and submit handling. Consumer controls spacing and implements schema/server validation; documentation shows `className="contents"` for an overlay panel/footer form wrapper. Both examples use an 800ms local wait followed by blocking alert (the second validates name/positive numeric age with Zod and surfaces errors through Base UI Field). Neither submits to a server or persists data. `p-form-2` uses a text input with number coercion rather than a native number input.

### Frame (`apps/ui/registry/default/ui/frame.tsx`)

Static muted outer frame with inset spacing, rounded bordered content panels, and separate header/footer slots. Adjacent FramePanels receive a small gap; p-frame-3 compares two separate panels while p-frame-4 divides one panel internally with a Separator. Four examples reviewed: baseline header/panel/footer; collapsible header with chevron and inert Delete button; two separated panels; one internally stacked panel. Only p-frame-2 adds motion through the shared Collapsible primitive (height disclosure and chevron rotation); the Frame itself has no state or motion. Content is placeholder copy.

### Kbd (`apps/ui/registry/default/ui/kbd.tsx`)

Static compact keycap badges; KbdGroup arranges them into shortcut sequences. Both are native kbd elements with forwarded props; they do not register or adapt shortcuts. Sole particle displays four isolated keys and three key combinations; all labels are visual examples only.

### Group (`apps/ui/registry/default/ui/group.tsx`)

Role=group visual-control container with horizontal/vertical layout, joined borders/radii, overlapping focus-ring stacking, and separator styling keyed to adjacent focus/hover/pressed states. GroupText provides a muted bordered inline prefix/suffix; GroupSeparator wraps Separator with focus-sensitive accent behavior. Aliases export ButtonGroup equivalents. Child controls preserve their own Tab behavior; Group does not implement roving focus or action state. All 22 cataloged published source examples reviewed (numbered 1–20, 22, 23; no p-group-21 source/catalog record): action/menu groups and size/disabled/default variants, clipboard URL copy with 2s check icon reset, domain prefix/suffix, vertical zoom, nested pagination, fork popover, message composer shell, subscription menu, currency/amount, protocol/IP/domain/TLD search/input combinations, add-item, email subscribe, numeric range, and searchable multi-member filter. Most example action buttons are inert; p-group-2 copy and p-group-23 local member selection/clear are functional. p-group-23 uses external Unsplash avatars. The catalog lists each variant and limitation.

### Input (`apps/ui/registry/default/ui/input.tsx`)

Base UI Input inside a styled span shell with focus/invalid/disabled/autofill styling and responsive compact/default/large dimensions. `unstyled` removes the visual shell; `nativeInput` uses a raw native input instead of Base UI (and drops functional style callbacks). Numeric `size` maps to the HTML size attribute; file/search receive specific browser-control styling. No custom interaction or motion beyond transitions/focus state; the unusually long background-color transition is an autofill workaround. All 19 published examples reviewed: size/disabled/file variants, associated label, grouped send, URL prefix/info popover, password visibility toggle, pill URL with favorite and static security warning, search shortcut hint, disabled loading spinner, required/optional labels, muted shell, read-only value, live remaining-character counter, and pill styling. Most examples do not submit data; the security message and processing spinner are not backed by real connection/task state. See per-example descriptions/limits in the catalog.

### OTP Field (`apps/ui/registry/default/ui/otp-field.tsx`)

Base UI OTPField wrapper styled as a row of real bordered input slots, with default/lg dimensions, focus/invalid/disabled rings and optional separator. Root length must exactly match input-slot count in DOM order; Base UI supplies aggregation, focus movement, input validation/normalization, controlled state and masking. Field/FieldLabel names the control; later slots get character labels. Nine source examples compare six-digit default, four-slot large, 3+3 separator, visible label/description, custom 0–3 normalization with aria-live invalid feedback, local exact-code validation (`123456`), alphanumeric recovery, focus-hidden bullet placeholders, and masking. p-otp-field-6 uses a 400ms invalid style pulse; the live message stays until the next accepted value change. p-otp-field-7's “verified” state checks a hard-coded value locally. **Sequence exception:** p-otp-field-5 does not exist in the pinned docs, source checkout or registry payload directory; tracked in catalog summary outside the denominator.

### Input Group (`apps/ui/registry/default/ui/input-group.tsx`)

Unified bordered/focused input shell with addons inline-start/end or block-start/end; block addons switch to stacked layout. InputGroupInput/Textarea delegate to local Input/Textarea with their individual shell removed. Addon mousedown focuses the first input/textarea when the target is noninteractive; controls such as buttons/selects are excluded. Docs recommend placing addons after input in DOM for focus order even if CSS places them visually first. 28 published source examples reviewed: basic search/email; URL and username prefix/suffix; combined protocol/domain; currency/number field; password requirement tooltip; clipboard URL; action/button/badge/kbd adornments; inner label; small/large/disabled/loading; textarea toolbars, menus and format toggles; leading tooltip; clear button; simulated search spinner; character counter; password strength; code textarea/language selector/copy; message and chat composers. Many buttons are illustrative and inert. p-input-group-23's 500ms spinner is only a local timer; p-input-group-26's strength meter is four regex rules and has a 500ms color/width transition. Examples 18–24 and 26–29 exist as public registry payloads but lack docs preview references. **Sequence exception:** p-input-group-25 has no pinned source or registry record and is outside the denominator.

### Label (`apps/ui/registry/default/ui/label.tsx`)

Base UI useRender/mergeProps wrapper, defaulting to a native label with compact medium-weight typography and optional inline marker/control gap. Props include htmlFor and render; changing render to a non-label element removes native association semantics unless the consumer supplies another relationship. No state or motion. Docs advise FieldLabel when using Base UI Field context and validation; the already reviewed label example uses htmlFor association.

### Meter (`apps/ui/registry/default/ui/meter.tsx`)

Base UI Meter wrappers with stacked root, optional automatically rendered track/indicator, label and formatted value. The track is 8px; primary indicator animates width for 500ms when the bounded value changes (no reduced-motion override). Base UI provides range semantics; examples show default range, max=5 rating, and min=500/max=1000 bandwidth. Published example values are static. Use for bounded measurements, not task progress.

### Menu (`apps/ui/registry/default/ui/menu.tsx`)

Base UI menus with a portaled positioned rounded scrollable popup, highlighted/disabled rows, separators, groups, labels, checkbox/radio items, links and nested inline-end submenus. Root handles state/focus/keyboard/dismissal; components mostly style/forward Base UI props. `MenuPopup` defaults bottom/center and 4px offset; `MenuSubPopup` defaults inline-end/start. Menu links close on click by default. Nine examples compare broad media/actions menu with nested playlists, hover trigger, checkbox default state, theme radio group, Next links, labeled groups, nested submenu, close-on-click rows and switch checkboxes. Actions/shortcuts are largely illustrative. Switch-style check indicator animates color/translate/press scale (150–200ms) without a reduced-motion override. Use for concise real contextual actions/preferences.

### Number Field (`apps/ui/registry/default/ui/number-field.tsx`)

Base UI NumberField with shared group surface, plus/minus buttons, centered tabular input, sm/default/lg sizing, and optional ScrubArea label/cursor. Root creates an id and passes it through context; ScrubArea throws if used outside the COSS root. Base UI handles numeric value, format, constraints, keyboard/button adjustment and scrubbing. Eleven examples compare sizes, disabled state, external label, drag scrub, min/max, USD formatting, step 10 vs 0.1, pill styling and form integration. The Zod form checks 1–100 and returns errors, but never passes those errors to Form; invalid input has no displayed feedback. Valid submit only waits 800ms and alerts. Use for actual bounded quantities, not identifiers.

### Pagination (`apps/ui/registry/default/ui/pagination.tsx`)

Semantic nav/ul/li wrappers with active page anchor (aria-current), previous/next chevrons, responsive text hiding and an accessible ellipsis. These are presentational; routing/state/results must be supplied by consumers. Three Pagination examples reviewed: static page numbers all at `#`; previous/next link pair with disabled boundary buttons and fragment route; and result-range Select with local previous/next state. Three segmented `p-navigation` examples are also source-reviewed at default/sm/lg sizes: fragment links update local aria-current only, with no section content in the particle. p-pagination-3’s range generator can exceed totalResults if totalPages is inconsistent and its initial prop is not synced after mount.

### Popover (`apps/ui/registry/default/ui/popover.tsx`)

Portaled positioned popup with rounded border/shadow and clipped/scrollable viewport; calendar content adjusts width/padding. Positioner transitions placement; popup transitions dimensions/scale/opacity; viewport crossfades current/previous payloads. Base UI owns focus, dismissal and detached handles. `tooltipStyle` applies compact fit-width text/radius but wrapper source does not render an arrow, despite docs claim. No reduced-motion override. Four examples: feedback form that discards submit, notification text with two close controls, detached notification/profile triggers whose payload swaps and popup resizes/moves (fictional profile/Unsplash avatar/inert logout), and booking occurrence checkboxes whose selected actions only close the panel. Use true Tooltip for transient hover-only help.

### Preview Card (`apps/ui/registry/default/ui/preview-card.tsx`)

Base UI PreviewCard alias styled as a 16rem portaled link-preview surface with 4px side offset, rounded border/shadow and scale/opacity entrance/exit. Base UI owns hover/focus preview timing; no local state. One example shows COSS URL, description, TypeScript, star/fork counts. Counts and marketing copy are hard-coded sample data, not independently verified. Transition has no reduced-motion override. Keep previews supplemental to actual accessible link/content.

## Resume cursor

- Shared UI: 56/56 source-reviewed. Complete for the current `apps/ui` registry scope.
- Particles: 529/529 source-reviewed. Complete for published current UI particles.
- Legacy Origin: 0/646 source-reviewed. Next `accordion`.
- Live-verified: 0.

### Progress (`apps/ui/registry/default/ui/progress.tsx`)

Base UI progress root with a default 6px rounded track and primary indicator; custom children require explicit track and indicator. Label/value wrappers expose Base UI formatting, and the fill transitions over 500ms without a reduced-motion override. All three examples reviewed: random timed increments (illustrative only), static 60% export with formatted percent, and static 502/512 upload with custom count formatting. The samples do not perform real work; connect values to actual operation state and provide a visible task label.

### Radio Group (`apps/ui/registry/default/ui/radio-group.tsx`)

Base UI mutually exclusive radios in a default vertical stack with checked dot, focus/invalid states, disabled styling and label association. Ten examples compare basic and disabled lists, descriptive options, full card choices, fake form submission, SVG theme previews, three radio-backed segmented-control sizes, and a 12-palette swatch picker with tooltip labels. Selection is local only: form example waits 800ms then alerts; theme/palette choices do not change a real setting. Segmented examples vary size (sm/default/lg), while radio group itself is the common primitive. Use for genuine mutually exclusive preferences and connect selected values to actual application state.

### Scroll Area (`apps/ui/registry/default/ui/scroll-area.tsx`)

Base UI native scroll surface with themed vertical/horizontal custom bars and corner; bars fade in during hover/scroll. Props add edge fade, scrollbar gutter, fill sizing, min-width clamp and overscroll containment. Five examples cover vertical tags, horizontal tiles, simultaneous two-axis overflow, edge fade and reserved gutter. The docs explain fill for flex layouts and why clampContentMinWidth defaults true. Parent constraints must allow overflow; horizontal contents should declare width where needed. Use for bounded navigation, lists, tables, logs and nested panels.

### Select (`apps/ui/registry/default/ui/select.tsx`)

Base UI single/multi-select with size variants, aligned portal popup, grouped options, selected check, scroll arrows, form semantics, separators and custom object value display. SelectButton uses render composition to style other trigger types consistently. All 24 examples reviewed: sizes/disabled/alignment, groups, multi-value summary, icon and rich-content options, required form, disabled choices, computed timezone list, colored statuses, pill/muted/fit-width triggers, labels, country/user/plan pickers and palette swatches. Several are presentation-only; form sample uses a fake 800ms wait/alert, timezone data depends on runtime Intl and current date, and avatars use remote sample images. For large searchable sets use Combobox instead.

### Segmented Control (`apps/ui/registry/default/ui/segmented-control.tsx`)

Render-prop presentation layer for radio choices, current-page links, or pressed toggles; the underlying rendered element supplies semantics and behavior. Root/item sizes are sm/default/lg. A ResizeObserver and MutationObserver track direct child active state and geometry; a sliding inset pill animates over 200ms and honors reduced motion. Existing Radio Group examples 7–9 and navigation examples 1–3 compare all sizes; examples 7–9 share the same Monthly/Yearly radio-backed behavior, with p-navigation showing current-page navigation styling. Root/item do not independently implement Tabs or selection behavior.

### Separator (`apps/ui/registry/default/ui/separator.tsx`)

Base UI semantic separator styled as a 1px horizontal rule by default or 1px vertical divider. The one example places a horizontal divider between a product blurb and inline navigation labels separated vertically. The labels are plain divs rather than links; the example shows composition/spacing, not functional navigation.

### Sheet (`apps/ui/registry/default/ui/sheet.tsx`)

Base UI Dialog styled as a portal sheet with dark blurred backdrop, 200ms edge slide/fade, right/left/top/bottom placements, desktop inset variant, close button and scrollable SheetPanel. Three examples compare default right profile edit, inset profile edit and all four opening directions. In both edit examples the form prevents submit but does not save; Cancel closes. Long body content scrolls with edge fade and overscroll containment. Motion has no reduced-motion override.

### Skeleton (`apps/ui/registry/default/ui/skeleton.tsx`)

Custom div with a muted surface and moving diagonal gradient shimmer; caller controls shape/size. Two examples: a profile-row placeholder that swaps to hard-coded profile content on arbitrary 3–4 second timers (inert Follow actions), and a static matching placeholder. No built-in aria loading status or reduced-motion handling; pair with accessible loading context and real request state.

### Slider (`apps/ui/registry/default/ui/slider.tsx`)

Base UI scalar/range/multi-thumb slider with edge-aligned thumbs, generated accessible thumb labels, 0–100 default bounds, horizontal/vertical orientation, custom values and consumer children. All 23 examples reviewed: default/value, disabled (docs mislabel it as range), bounds/ticks/steps, ranges and collision modes, controlled audio/experience displays, synchronized NumberFields, vertical/equalizer, XYZ/reset, histogram price filter and mock form. Examples 14/21 have real local state controls; many do not connect to external effects, and the form only waits then alerts. Pair with exact numeric entry for precision.

### Spinner (`apps/ui/registry/default/ui/spinner.tsx`)

Lucide Loader2 ring with continuous CSS rotation and default role=status/aria-label=Loading. One standalone example renders it alone; the docs also reference reviewed input/button placements. It has no task-specific message or reduced-motion branch, and forwarded props can override its default accessible status name. Use for brief waits with nearby task context.

### Switch (`apps/ui/registry/default/ui/switch.tsx`)

Base UI binary switch with responsive thumb sizing, checked/unchecked track colors, subtle press stretch and RTL-aware thumb movement. All nine examples reviewed: basic/disabled, described setting, selectable card, mock form submission, compact unlabeled control, and three weekly-availability editor refinements. p-switch-7/8/9 share local schedule CRUD and copy-to-days behavior; p9 adds associated From/To labels. None persists or validates timezone/conflicts; p5 only delays/logs/alerts.

### Sidebar (`apps/ui/registry/default/ui/sidebar.tsx`)

Responsive application navigation composition with desktop offcanvas/icon/fixed modes, floating/inset variants, mobile Sheet, grouped menus, submenus, action/badge slots, collapsed-only tooltips and loading skeletons. Provider controls desktop/mobile open state and Cmd/Ctrl+B shortcut; writes but does not read its seven-day cookie. Desktop geometry animates over 200ms; mobile delegates to Sheet. No dedicated docs page or p-sidebar example exists in the pinned checkout, so this is a full source review without example-flavor coverage. Note Cookie Store API dependency, possible shortcut conflicts, random skeleton width and lack of source-wired mobile route close.

### Table (`apps/ui/registry/default/ui/table.tsx`)

Native table wrappers with default row rules or card-row treatment, horizontal overflow, caption and footer. Eight examples compare static project table, Frame/CardFrame shells, card rows, TanStack project selection and TanStack flight sorting/pagination. Shared Table itself adds no data behavior. Selection and sorting examples are locally functional but use fictional data; one project variant imports column visibility without exposing controls. TableProps currently route props to inner table while render targets outer wrapper, so custom outer props are not separated cleanly.

### Tabs (`apps/ui/registry/default/ui/tabs.tsx`)

Base UI tabs with default rounded indicator or underline style, sm/default/lg sizes, horizontal/vertical orientation, associated panels and an animated active indicator that honors reduced motion. All 15 examples reviewed: baseline, underline, vertical, vertical underline, pill surface, icon+text, icon-only with accessible names, stacked icons, counts/badges, tooltip supplement and sizes. Most panels contain placeholder text; badge counts are static. Use for related same-page panels, not as a substitute for links, radio choice or clearable toggles.

### Textarea (`apps/ui/registry/default/ui/textarea.tsx`)

Native textarea in Base UI Field.Control with styled wrapper, responsive min-height, default content sizing, sm/default/lg and native form/read-only behavior. All 15 examples reviewed: size, disabled, associated/required/optional labels, Field/Form, muted/read-only, 280-character counter, fixed two-row composer and left/right inert Send layouts. Two source/API discrepancies: numeric `size` is not mapped to `rows`, and `unstyled` only removes wrapper surface classes while inner textarea styles remain. Form sample waits then alerts; Send samples have no handlers.

### Toast (`apps/ui/registry/default/ui/toast.tsx`)

Two Base UI lanes: six-position stacked viewport and anchored notification tied to a trigger. Supports type icons, actions, promise transitions, dedupe/upsert, swipe, hover/focus expansion and reduced-motion behavior. Thirteen examples cover basic/types/loading, Undo, Promise, stacked variable heights, clipboard, anchored submit error, cancellable download, dedupe success/error and anchored save success/error. Several use random/artificial outcomes; p8 always fails and p9 simulates a download without generating a file. Mount the appropriate provider and keep critical errors in-page as well.

### Toggle and Toggle Group (`apps/ui/registry/default/ui/toggle.tsx`, `toggle-group.tsx`)

Toggle is an independent pressed button with default/outline and sm/default/lg styling. Toggle Group shares values and styles across horizontal/vertical items, supports disabled states and multi-select, plus joined outlines/separators. All eight Toggle and nine Toggle Group examples reviewed: icon/text, sizes, disabled, formatting toolbar, bookmark with anchored toast, exclusive/multiple groups and tooltip labels. These are action states, not tabs or preference switches; the bookmark sample is local-only and does not persist, and formatting controls do not edit content.


## Legacy Origin source review (pinned Radix registry)

All 646 `apps/origin` registry source files exist in the pinned COSS checkout and match catalog SHA-256 records. This is a separate older Radix-based product from current COSS UI. One default flavor is published for these entries; no alternate flavor is inferred. Registry component source is reviewed directly; live verification remains 0.

### Accordion (`apps/origin/registry/default/ui/accordion.tsx`)

Rows use bottom borders, full-width semibold triggers and a right-side 16px chevron that rotates 180 degrees when open. Content clips and animates its height with the registry's accordion-down/up 200ms ease-out keyframes. Radix owns single/multiple selection, keyboard behavior, controlled/uncontrolled state, disabled items and collapsibility. Props are forwarded from Root/Item/Trigger/Content. Requires `radix-ui`, `lucide-react`, local `cn` and matching Tailwind keyframes. No reduced-motion branch. It fits short FAQs or progressive disclosure; keep content concise and do not use it as navigation.

### Alert Dialog (`apps/origin/registry/default/ui/alert-dialog.tsx`)

The portal renders a black/80 overlay and centered rounded, bordered panel (max-width 25rem), bounded and scrollable within the viewport. Header centers on narrow screens and left-aligns at `sm`; footer stacks in reverse order on narrow screens and aligns actions to the end at `sm`. The overlay fades and the panel fades/zooms from 95% over 200ms. Radix supplies modal focus/keyboard behavior and prevents outside-click dismissal; there is no reduced-motion branch. Action/Cancel compose with default/outline Button variants. Requires `radix-ui`, local `cn`, button helper and enter/exit Tailwind utilities. Use for consequential confirmations with accurate copy; no action or persistence is implemented.

### Avatar (`apps/origin/registry/default/ui/avatar.tsx`)

A 32px circular, overflow-hidden frame holds a full-size square image or centered secondary-color fallback. Radix switches image/fallback based on image status and accepts fallback delay and loading-status props. No custom motion or reduced-motion branch. Root/Image/Fallback forward Radix props; size can be overridden. Requires `radix-ui` and local `cn`. The consumer supplies identity, image URL, accessible naming and group layout; remote image failure controls fallback visibility. Useful for real team identity, not decorative customer proof.

### Badge (`apps/origin/registry/default/ui/badge.tsx`)

CVA makes a compact rounded inline label with four variants: primary, destructive, outline and secondary. It transitions color/shadow only and has a focus ring; there is no internal state or reduced-motion branch. `asChild` uses Radix Slot so an anchor/button retains its own semantics. Requires `class-variance-authority`, `radix-ui` and local `cn`/theme tokens. Static by default; it is not a live region or action, and color alone must not carry status. It fits compact metadata/category labels.


### Breadcrumb (`apps/origin/registry/default/ui/breadcrumb.tsx`)

The component provides an explicitly labeled `nav`, wrapping ordered list, compact inline hierarchy links, muted 14px text, current-page foreground text and decorative 16px chevrons. Ellipsis is a static MoreHorizontal glyph; it does not collapse or hide content. Links transition color on hover and can use Radix Slot for router links. Current page is a `span` with `aria-current=page`, `aria-disabled=true`, and `role=link`; separators are hidden from assistive technology. Native props are forwarded. Requires Lucide, Radix Slot and local `cn`. Consumer owns hrefs, current hierarchy and any responsive truncation.

### Button (`apps/origin/registry/default/ui/button.tsx`)

CVA composes six variants (default, destructive, ghost, link, outline, secondary) with four sizes (default, icon, large, small). Default height is 36px, small 32px, large 40px; icon square is 36px. Focus ring, disabled styling and SVG sizing are shared. CSS transitions color/shadow only. `asChild` uses Radix Slot; otherwise it is a native button. Native props are forwarded. Requires CVA, Radix Slot, local `cn` and theme tokens. Use anchors for navigation and only one compatible child with Slot.

### Calendar (`apps/origin/registry/default/ui/calendar.tsx`)

This is the `react-day-picker` flavor. Day cells are 36px; caption is centered between ghost previous/next buttons, weekday labels are compact, and a small dot marks today. Selected values use primary fill. Range endpoints remove their inner rounding; middle days join into a continuous band. Disabled/outside days mute and disabled dates strike through. Props come from DayPicker; `showOutsideDays` defaults true, caller `classNames` merge with defaults and a supplied Chevron can replace Lucide icons. Cell styles transition color/shape over 150ms; month paging itself is not animated by this wrapper. Requires react-day-picker, Lucide, local Button variants and `cn`. Consumer owns selection, range, locale and form labeling.

### Calendar RAC (`apps/origin/registry/default/ui/calendar-rac.tsx`)

This is a distinct React Aria API, not a style flavor of DayPicker. It exports single-date `Calendar` and `RangeCalendar`, with a built-in header and 36px month grid. React Aria handles selection, keyboard/focus, disabled/unavailable dates and range validity. Selected days use primary fill; ranges join with rounded endpoints and invalid endpoints become destructive. A dot marks `today(getLocalTimeZone())`; cell styles transition over 150ms. The wrapper initializes no selection and exposes the underlying React Aria props. Requires `react-aria-components`, `@internationalized/date`, Lucide and local `cn`; caller owns value, constraints, locale/time zone and form relationship. Neither calendar provides time selection.


### Checkbox (`apps/origin/registry/default/ui/checkbox.tsx`)

A 16px Radix checkbox with 4px corners, input border/shadow, primary checked fill, focus ring, disabled fade and invalid border/ring. It draws a tiny inline check or intended indeterminate dash. Radix provides control/uncontrolled state and keyboard/form semantics; only shadow is transitioned. A source-specific caveat: the icon branch checks `props.checked === "indeterminate"`, so an uncontrolled indeterminate value supplied through `defaultChecked` may render the ordinary check. Requires `radix-ui` and local `cn`/theme. Use with a real label; verify controlled indeterminate for select-all.

### Checkbox Tree (`apps/origin/registry/default/ui/checkbox-tree.tsx`)

Headless recursive proof of concept, explicitly labeled by source as demo-only and not production-tested. It renders no rows, checkbox, tree role, indentation or styling. A render callback receives each node, derived checked/indeterminate state, toggle callback and recursive children. Internal Set initializes once from defaultChecked leaves; toggling recursively adds/removes descendants, while parent status derives from children. It has no controlled state, keyboard/focus behavior, animation or reduced-motion path. It will not resync if tree props change, and parent defaultChecked does not cascade on initialization. Requires only React. Do not use for production until rebuilding accessible tree/checkbox semantics and persistence.

### Collapsible (`apps/origin/registry/default/ui/collapsible.tsx`)

Unstyled Root/Trigger/Content wrappers over Radix; source only adds data-slot attributes and forwards props. Radix supplies open state, activation and disclosure semantics. It has no supplied visual states, content animation or reduced-motion branch. Requires `radix-ui`. Consumer must supply accessible trigger text, focus/expanded styling and any animation.

### Command (`apps/origin/registry/default/ui/command.tsx`)

cmdk renders a rounded, full-size popover surface with bordered search row, 20px search glyph, scrollable 20rem result area, compact group headings, active-row accent, dividers and right-aligned shortcut keycaps. CommandDialog wraps it in the local Dialog, uses screen-reader-only default title/description, limits width to 32rem and hides the visible close button. cmdk owns filtering, empty result state, arrow/Enter keyboard selection and item semantics; Dialog supplies modal open/close and fade/zoom motion. No command-specific animation or reduced-motion branch. Requires cmdk, Lucide, local Dialog and cn. Consumer owns command actions, labels and shortcut truth; preserve keyboard dismissal when the close icon is hidden.


### Cropper (`apps/origin/registry/default/ui/cropper.tsx` + `@origin-space/image-cropper@0.1.9`)

The Origin wrapper makes a full-width move-cursor viewport; host supplies height. Image fills with `object-cover`; a 3px white crop border and 30% dark outside mask define the selection, with a white ring when the root is focused. Upstream API supports mouse/touch panning, pinch and wheel zoom, arrow-key panning, fixed aspect ratio and crop calculation. Defaults are ratio 1, 25px crop padding, zoom 1?3, wheel sensitivity .005 and keyboard pan step 10. `onCropChange` reports pixel `{x,y,width,height}` against the original image or null; controlled zoom uses `zoom`/`onZoomChange`. Required `CropperDescription` links instructions through `aria-describedby`. No custom motion/reduced-motion branch. The COSS lock pins 0.1.9; the upstream README/API was reviewed, but the dependency implementation is not in the pinned COSS tree. Requires a root height, image, crop-output processing and accessible description. It does not export/upload/persist the crop.

### DateField RAC (`apps/origin/registry/default/ui/datefield-rac.tsx`)

Wraps React Aria DateField and TimeField. Segments follow locale order and receive individual focus/accent states; default DateInput is a 36px bordered row with focus-within ring, while `unstyled` removes that frame. React Aria owns segment editing, keyboard navigation, locale, validation and controlled value behavior. No custom motion beyond focus transitions. A source caveat: `DateSegment` spreads props and then unconditionally adds `data-invalid`, so invalid styling selectors may engage for valid fields. Requires React Aria Components and local `cn`; caller supplies labels/errors, locale/time-zone policy and persistence. This is not a calendar popup.

### Dialog (`apps/origin/registry/default/ui/dialog.tsx`)

Portal modal with black/80 overlay and centered rounded bordered panel, 25rem max width, viewport-bounded scrolling and 24px padding. A top-right 28px close control includes screen-reader ?Close?; header centers on small screens, footer reverses/stacks then aligns right at `sm`. Overlay fades and panel fades/zooms from 95% over 200ms. Radix owns focus trap/restore, keyboard and dismiss behavior. No reduced-motion branch. Requires Radix, Lucide, `cn` and Tailwind animate utilities. Source currently gives DialogHeader/Footer `data-slot="alert-dialog-header/footer"`, despite these being normal Dialog wrappers. Consumer owns meaningful title/description and actual action behavior.

### Dropdown Menu (`apps/origin/registry/default/ui/dropdown-menu.tsx`)

A portal popover with 10rem minimum width, border/shadow and compact rows. It composes default/destructive items, inset labels, checkbox marks, radio dots, shortcut keycaps and nested submenu chevrons. Radix owns menu semantics, roving focus, selection, checked/radio state and submenu behavior. Open/close uses side-aware 8px slide, fade and 95% zoom state utilities; this source does not specify duration or reduced-motion behavior. A pointer-close ref prevents default autofocus after mouse dismissal; keyboard close keeps Radix focus restoration, and a caller `onCloseAutoFocus` replaces the workaround. Content sideOffset defaults to 4px. Requires Radix, Lucide, local cn and animate-in/out utilities. Use for short contextual action sets, not persistent navigation.


### Hover Card (`apps/origin/registry/default/ui/hover-card.tsx`)

A 16rem popover panel with border, rounding, padding and shadow; centered alignment and 4px side offset default, with optional Radix arrow. Radix owns delayed hover/focus opening and dismissal. State classes use side-aware 8px slide, fade and 95% zoom; duration/reduced-motion are not set in this wrapper. Requires Radix, local `cn` and animate utilities. Keep essential actions keyboard-reachable and do not rely on hover alone.

### Input (`apps/origin/registry/default/ui/input.tsx`)

Native full-width 36px input with 12px horizontal padding, transparent background, border, rounded corners and subtle shadow; visible focus ring, muted placeholder, disabled and aria-invalid styling. Search hides browser search decorations; file input gets a separate padded file button treatment. Native behavior is unchanged; only color/shadow transition. Props/type forward. Requires local `cn` and theme tokens. A label, autocomplete/inputMode, error relationship and upload handling remain consumer-owned.

### Label (`apps/origin/registry/default/ui/label.tsx`)

Radix label wrapper with compact 14px medium foreground text and tight line-height. It disables text selection and fades/disables pointer behavior when a peer/group is disabled. No custom motion. Props forward. Requires Radix and local cn/theme. It supplies association, not help text or validation.

### MultiSelect (`apps/origin/registry/default/ui/multiselect.tsx`)

A searchable token multi-select: 38px-minimum outlined field, wrapping 28px chips with X controls, expanding input and a bordered shadowed popup of grouped cmdk rows. It supports selected-value removal by X or Backspace/Delete when input is empty, Escape-to-blur, local filtering, sync/async search, grouping, creatable values, loading/empty indicators, max selection, fixed chips and clear-all. Search debounce defaults to 500ms; chips fade in and popup fades/zooms, with no reduced-motion branch. Source caveats: `fixed` chips still have an active remove button; focus search can invoke async onSearch twice when triggerSearchOnFocus is enabled; `delay=0` becomes 500ms; asynchronous requests are not cancelled and errors can leave loading true; all remove buttons announce the same generic name; declared imperative ref is not exposed via forwardRef. Requires cmdk, Lucide, local Command/cn. Consumer handles async races, labels and persistence.


### Navigation Menu (`apps/origin/registry/default/ui/navigation-menu.tsx`)

A horizontal max-content list with 36px triggers, accent open/hover state and a 12px chevron rotating 180 degrees over 300ms. By default content appears inside a shared Radix viewport that measures content dimensions and shows a diamond indicator; `viewport=false` makes each content panel an individually bordered popover. Radix handles keyboard/focus, trigger and link semantics. Direction-aware panels slide 208px and fade; viewport zooms. Only the non-viewport panel specifies 200ms duration. No reduced-motion branch. Requires CVA, Radix, Lucide, local cn and animate utilities. It does not include a mobile drawer; caller supplies real destinations and mobile treatment.

### Pagination (`apps/origin/registry/default/ui/pagination.tsx`)

Centered nav/list. Active link is outline and sets `aria-current=page`; other links are ghost; Previous/Next are text buttons with arrows; ellipsis is a decorative More glyph. It is stateless and has no custom motion. A source defect: `isDisabled` is declared but never used to set disabled semantics or omit href; it is spread on an anchor and does not reliably disable it. Requires Lucide and local Button variants/cn. Consumer supplies page window, URLs and explicit disabled behavior; no data fetching or page math is included.

### Popover (`apps/origin/registry/default/ui/popover.tsx`)

Portal-mounted 18rem anchored surface with border, rounding, padding and shadow; center alignment and 4px side offset default, optional arrow. Radix manages anchor positioning, focus, open state and dismissal. Side-aware 8px slide/fade/95% zoom are utility-driven; duration/reduced motion are not set here. Requires Radix, local cn and animation utilities. Use for brief anchored edit/filter/help; choose Dialog for modal tasks.

### Progress (`apps/origin/registry/default/ui/progress.tsx`)

Full-width 8px rounded track with translucent primary fill and solid indicator translated by `-(100-value)%`. Radix provides progressbar semantics; transition-all changes the bar with no explicit duration or reduced-motion branch. The wrapper does no local clamp; missing/falsy value maps to zero transform. Requires Radix and local cn/theme. Caller adds a useful accessible name and textual progress/task context; the bar alone is ambiguous.


### Radio Group (`apps/origin/registry/default/ui/radio-group.tsx`)

A 3-gap grid of 16px circular controls with input border/shadow, focus ring and disabled/invalid states. Selected item fills primary and contains a 6px dot. Radix handles single choice, arrow-key movement and form semantics; only shadow transitions. Requires Radix and local cn/theme. Consumer supplies labels and choice meaning; no layout beyond the grid is added.

### Scroll Area (`apps/origin/registry/default/ui/scroll-area.tsx`)

Relative root with full-size rounded viewport, always-included vertical 10px scrollbar, border-colored thumb and corner filler. Exported scrollbar also supports horizontal orientation (10px high); no animation is authored. Radix manages scrolling and thumb behavior. Root forwards props but sets no dimensions and automatically inserts a vertical scrollbar. Requires Radix/local cn. Consumer defines height/width and should preserve touch/keyboard usability.

### Native Select (`apps/origin/registry/default/ui/select-native.tsx`)

Native full-width 36px select with border, rounded corners and custom decorative down chevron for single selection; `multiple` changes to padded multi-row styles with selected-option accent and no chevron. Native browser handles menus, keyboard, touch and form submission; no custom motion. Props/children forward. Requires Lucide and local cn/theme. Option styling is platform-dependent; consumer provides label, choices and validation. Native picker can be preferable on mobile.

### Select (`apps/origin/registry/default/ui/select.tsx`)

Radix custom single-select: 36px bordered trigger with value/icon, portal menu with popover surface and shadow, maximum height bounded by 24rem or available viewport, matching trigger width in popper mode, checkmarks, group labels, separators and scroll arrows. Radix owns listbox semantics, keyboard/typeahead, selection and disabled behavior. Side-aware slide/fade/95% zoom states are utility-based; no duration/reduced-motion branch is supplied. Content defaults to `position="popper"`. Requires Radix, Lucide, local cn/theme and animation utilities. It is not a searchable ComboBox; caller supplies value, options, label and validation.


### Slider (`apps/origin/registry/default/ui/slider.tsx`)

Radix track is 6px with primary range and 16px bordered thumbs; horizontal fills width, vertical uses full height with 11rem minimum. Optional tooltip appears above horizontal or right of vertical thumb. Radix owns pointer/touch/keyboard changes and constraints; tooltip opens on pointerdown and closes on document pointerup only, so keyboard focus does not expose it. Source initializes local thumb count from `value`, `defaultValue`, or `[min,max]`, but passes undefined defaultValue to Radix when omitted; this may render two thumbs against the primitive default. It does not handle pointer cancellation. Defaults min 0/max 100. Requires Radix, local Tooltip and cn. Supply an explicit scalar/range value and label it accessibly.

### Sonner Toaster (`apps/origin/registry/default/ui/sonner.tsx`)

Theme-aware host maps normal toast background/border/text to popover tokens and descriptions to muted text. Sonner owns rendered layout, queue, duration, dismissal and motion. next-themes provides current theme, defaulting system. All ToasterProps forward; caller `toastOptions` replaces rather than merges the preset. Requires next-themes and sonner. Caller supplies truthful messages, timing, actions and placement.

### Stepper (`apps/origin/registry/default/ui/stepper.tsx`)

Composable horizontal/vertical flow with 24px numbered circles, connecting separators, titles/descriptions, completion checkmark and active loading spinner. value/defaultValue selects active step; ordinary trigger clicks emit a step; items accept completed/disabled/loading. Completed digits scale/fade for a check; loader spins continuously. No reduced-motion branch. Source defect: `StepperTrigger asChild` drops activation, disabled state and forwarded props; `StepperIndicator asChild` remains a span rather than using Slot. Requires Lucide, Radix Slot and local cn. Consumer wires step content, validation, step bounds and current-step accessibility.

### Switch (`apps/origin/registry/default/ui/switch.tsx`)

40x24px rounded track contains 20px thumb. Track changes input/primary color; thumb translates 16px and reverses in RTL. Radix supplies switch semantics, checked state, keyboard activation and form behavior. Thumb has transform transition and track transition-all; no reduced-motion branch. Requires Radix and local cn/theme. Pair with a visible label and describe an immediate setting effect.

### Table (`apps/origin/registry/default/ui/table.tsx`)

Native table wrapped in horizontally scrollable full-width div. Header cells are 48px/muted; rows have separators, hover fill and optional `data-state=selected` fill; footer has top border/muted fill; cells use 12px padding; caption follows below. No sorting, data state, grid keyboard interaction or reduced-motion path. Native props forward. Requires local cn/theme. Consumer supplies caption, header scope, actions and responsive behavior beyond horizontal overflow.


### Tabs (`apps/origin/registry/default/ui/tabs.tsx`)

Root is a vertical stack with 8px gap; List is an intrinsic-width muted capsule; active trigger gains background, foreground and subtle shadow; content fills remaining space. Radix handles values, keyboard focus/activation, orientation and disabled tabs. Trigger transitions all styles; panels have no added transition/reduced-motion branch. Props forward. Requires Radix and local cn/theme. Use for short peer sections in one context, not route navigation.

### Textarea (`apps/origin/registry/default/ui/textarea.tsx`)

Native full-width multiline input with 78px minimum height, border, rounding, transparent background, padding, shadow, focus ring, muted placeholder and disabled/invalid states. Native editing, resize, keyboard and form behavior remain; color/shadow transition only. Native props forward. Requires local cn/theme. No auto-resize or character counter; caller supplies label, length policy, validation and persistence.

### Timeline (`apps/origin/registry/default/ui/timeline.tsx`)

Composable vertical-by-default or horizontal sequence with date/header/title/content, 16px decorative marker and thin separator; completed separators turn primary. Current step defaults to 1 and item is complete when `step <= activeStep`. Although context contains `setActiveStep` and API accepts `onValueChange`, no exported child uses the setter; uncontrolled published timeline cannot advance and callback is not reached. Marker/separator are aria-hidden and no ordered step semantics are supplied. No animation. `TimelineIndicator asChild` is declared but ignored. Requires Radix Slot/local cn. Best suited to static activity history or milestones unless consumer provides semantic order and controlled state.

### Toast (`apps/origin/registry/default/ui/toast.tsx`)

Viewport stacks reverse at top-right on narrow screens and bottom-right from `sm`, capped at 400px from `md`. Cards have border/shadow/rounding, default/destructive variants, title, description, action and top-right close. Radix handles live announcement, duration, focus and swipe. Open slides from top on narrow screens/bottom at `sm`; close fades and exits in swipe direction; active swipe has no transition and cancelled swipe resets. No reduced-motion branch. Requires Radix, CVA, Lucide, local cn/theme and animation utilities. Use truthful noncritical feedback with a real action; provide a persistent channel for critical errors.


### Toggle (`apps/origin/registry/default/ui/toggle.tsx`)

Radix pressed control with transparent default or outline variant; sizes are 32/36/40px. On state uses accent fill/text, focus/disabled/invalid states and 16px SVG defaults. Radix owns pressed state and keyboard activation; transitions color/shadow only. Requires CVA, Radix and local cn/theme. Use for reversible state, not submit/navigation; label icon-only controls.

### Toggle Group (`apps/origin/registry/default/ui/toggle-group.tsx`)

Joined horizontal Toggle buttons share default/outline and sm/default/lg variants; adjoining corners/borders collapse, focus raises z-index. Radix owns single/multiple selection and keyboard behavior. No custom motion beyond Toggle transitions. Group variant/size flows through context with per-item override. Requires CVA, Radix, local Toggle/cn. Caller chooses single/multiple semantics and whether empty selection is valid.

### Tooltip (`apps/origin/registry/default/ui/tooltip.tsx`)

Portal text surface with border, rounding, compact padding, 17.5rem max width and optional arrow. Radix supplies hover/focus/keyboard behavior; Provider delay defaults 0ms and Tooltip wraps each Root in a Provider. Side-aware fade/zoom/slide utility states have no explicit duration or reduced-motion branch. Requires Radix, local cn and animation utilities. Keep content brief and supplemental; tooltips do not replace labels or focusable help.

### Tree (`apps/origin/registry/default/ui/tree.tsx`)

Adapter for `@headless-tree/core`: vertical list with 20px default per-level indentation, focus/selected/search/drag-target treatments, folder chevron and drag insertion line. Headless core owns expansion, focus, selection, search and DnD. Folder chevron rotates on collapse; labels transition color only. Tree consumes `getContainerProps`; item consumes `getProps`, item metadata and state queries; drag line consumes `getDragLineStyle`. Requires headless-tree core, Radix Slot, Lucide and local cn. Consumer configures data, roles, keyboard, DnD and persistence. Caller props are spread before core props, so core values override conflicts.


### useCharacterLimit (`apps/origin/registry/default/hooks/use-character-limit.ts`)

Hook returns string/count/maxLength/change handler. It accepts new strings only while `.length <= maxLength`; longer values leave state unchanged rather than truncating. `.length` counts UTF-16 code units, so emoji may count as two. Initial value is one-time state and does not resync. Requires React. Consumer wires native maxLength, accessible counter/error and input semantics.

### useFileUpload (`apps/origin/registry/default/hooks/use-file-upload.ts`)

Hook-only upload state/action API: file selection and drop, drag target state, MIME/wildcard/extension and size checks, max count, duplicate filtering, preview URLs, remove/clear/errors and callbacks. Multiple mode defaults false; limits default unlimited; object URLs are generated for every File. Source caveats: cleanup revokes URLs only for image MIME, leaking non-image previews; initialFiles is one-time; getInputProps replaces caller onChange and lets rendered accept/multiple differ from hook validation settings; batch duplicates are not checked against each other; maxFiles counts raw candidates before duplicates/validation; single mode clears prior items before validating replacement; callbacks are called inside a state updater. Requires React browser File/URL APIs. Consumer owns actual upload, persistence, secure server validation and accessible UI.

### usePagination (`apps/origin/registry/default/hooks/use-pagination.ts`)

Pure range helper returns page numbers and booleans for left/right ellipses. It returns all pages when total fits; otherwise centers and shifts a range near boundaries. No state or animation. Requires positive, coherent currentPage/totalPages/display count but does not validate or clamp arguments. Consumer renders controls, labels and navigation.

### useSliderWithInput (`apps/origin/registry/default/hooks/use-slider-with-input.ts`)

Hook coordinates numeric slider array and text input strings, clamped validation, ordered two-thumb values, reset-to-default and reset visibility. Defaults min 0/max 100 and one initial/default value. Empty or lone minus commits zero immediately, even when minimum exceeds zero; parseFloat can accept trailing junk if validator is called without the input regex path; initial props do not resync. Requires React. Consumer handles commit timing, range labels and keyboard/accessibility.

### useToast (`apps/origin/registry/default/hooks/use-toast.ts`)

Module-global toast store/listeners with generated numeric string ids, reducer add/update/dismiss/remove, and a queue limit of one. Dismiss sets `open=false` then schedules removal after 1,000,000ms (about 16m40s) unless Toast closes it earlier. Hook listeners clean up on unmount, but memory state is shared across instances and timer map is global. Requires React and local Toast types. The very long fallback delay and singleton make it unsuitable across isolated SSR/test/app boundaries without adaptation.

### cn (`apps/origin/registry/default/lib/utils.ts`)

Pure variadic helper: `clsx` combines conditional class values and `tailwind-merge` removes conflicting utility classes. No UI/state. Requires clsx and tailwind-merge; custom utility groups may need matching merge configuration.


### Input example variants (`apps/origin/registry/default/examples/comp-01.tsx` through `comp-08.tsx`)

All eight use `useId` to connect the shared Input and Label; all are email fields and have no motion or submission. `comp-01` is the basic Email field. `comp-02` adds required native validation and a visible required asterisk. `comp-03` adds muted helper copy, marked polite live/region but not wired to the input with `aria-describedby`. `comp-04` places an Optional hint at the label row end. `comp-05` overrides the ring token to indigo with a dark-mode shade. `comp-06` is prefilled with invalid email, sets `aria-invalid`, and shows a role=alert message; that message is not programmatically associated with the input. `comp-07` uses muted fill, transparent border and no shadow. `comp-08` demonstrates native disabled state. These are presentational field examples; consumer handles persistence, real validation and error relationships.


### Input add-on examples (`comp-09.tsx` through `comp-16.tsx`)

These remain labeled `useId`-linked shared Inputs, without submission, parsing or animation. `comp-09` puts a decorative AtSign at inline start; `comp-10` puts a Mail glyph at inline end. `comp-11` overlays `https://` at start and reserves input padding; `comp-12` overlays `.com` at end. `comp-13` overlays `?` and `EUR` around an amount input. `comp-14` joins a bordered external `https://` prefix; `comp-15` joins a bordered `.com` suffix; `comp-16` combines inline `?` and attached `EUR`. Decorative overlays are pointer-inert; some are aria-hidden, while text prefixes/suffixes are visible but not explicitly hidden. Caller must preserve URL/currency meaning for assistive technology and implement validation, parsing and submission.


### Input select/action examples (`comp-17.tsx` through `comp-24.tsx`)

`comp-17` joins a native protocol selector (https/http/ftp/sftp/ws/wss) before an IP input; `comp-18` joins a native `.com/.org/.net` suffix selector after a domain input. Their Label only targets the text input, leaving the native select without an explicit label/name. `comp-19` adds an end Send glyph button named Subscribe, but has no handler. `comp-20` joins a Download glyph button also named Subscribe, with no handler and a label/glyph mismatch. `comp-21` uses a visible Send button and `comp-22` a separate outline Send Button; neither submits or acts. `comp-23` toggles password/text type and has changing accessible label/pressed state, but `aria-controls="password"` does not match the generated input id. `comp-24` is controlled text with a conditional Clear button that empties and refocuses the input. None provide backend behavior; the two native selectors and password control need the noted accessibility fixes.


### Search, number and label examples (`comp-25.tsx` through `comp-32.tsx`)

`comp-25` adds a static ?K keycap hint; no shortcut handler is present. `comp-26` adds search glyph and submit arrow, but no form/handler; the leading Search SVG lacks explicit aria-hidden. `comp-27` simulates a 500ms spinner while typing; its Press to speak mic is not wired to speech. `comp-28` is React Aria NumberField default 2048/min 0 with decrement/increment slots; `comp-29` formats default 99 as EUR accounting currency with stacked chevrons and no min/max. Both include static ?Built with React Aria? copy marked polite live region. `comp-30` is a styled native file picker with no accept or upload. `comp-31` uses a static overlapping label above a 40px email field. `comp-32` floats the label from center to top on focus or nonempty value using CSS state selectors and a placeholder space; transition-all is used, with no reduced-motion branch. None provides submit/persistence; wire actual search, voice, upload and numeric constraints before production use.


### Inset, character-count and date/time examples (`comp-33.tsx` through `comp-40.tsx`)

`comp-33` uses a disabled email input in a bordered container with label inside its upper edge. `comp-34` puts a live 0/50 count inside the input; `comp-35` shows 8 characters left below. Both use the character-limit hook/native maxLength and aria-describedby live status. `comp-36` is a segmented React Aria DateField; `comp-37` a TimeField using DateInput; each includes static live-region ?Built with React Aria? attribution. `comp-38` adds a leading clock with matching input padding. `comp-39` puts a clock at end but does not reserve right padding, so it can overlap the final segment. `comp-40` combines date and time with minute granularity and 24-hour cycle. React Aria owns segment behavior; no custom motion. All are examples without persistence/submission; the shared DateSegment wrapper adds data-invalid unconditionally.


### Date pickers, OTP and payment inputs (`comp-41.tsx` through `comp-48.tsx`)

`comp-41` is React Aria DatePicker with segmented field, calendar button and single-calendar popover. `comp-42` joins start/end DateInputs and RangeCalendar. `comp-43` adds weekends and three today-relative unavailable windows, prevents past dates with minValue=today and rejects overlapping windows with validate. Popovers use entering/exiting fade/zoom/placement slide utilities, with no explicit duration/reduced-motion branch; DateInput inherits the unconditional data-invalid attribute issue. `comp-44` is four joined OTP cells; `comp-45` is six split 3+3 by a decorative dash. input-otp owns focus, paste and slot states; active slot gets a ring. `comp-46` is controlled international phone input with a country flag/calling-code native selector and forced LTR; label copy contains a PhoneIcon typo. react-phone-number-input owns country/number formatting. `comp-47` and `comp-48` use react-payment-inputs props for card number and expiry, with card icon on number; they are not connected to payment submission. All include static live-region library attribution. No example submits, persists or sends a code/payment.


### Payment, password, clipboard, mask and tag examples (`comp-49.tsx` through `comp-56.tsx`)

`comp-49` is CVC with react-payment-inputs formatting. `comp-50` combines card number/brand detection, expiry and CVC; its `legend` is outside a fieldset and the three controls lack matching labels/IDs, so do not use as-is for accessible checkout. `comp-51` evaluates four password rules (8 chars, digit, lowercase, uppercase), maps 0-4 to text/color, and animates bar width over 500ms; visibility button has mismatched `aria-controls=password`. `comp-52` is a focusable/submittable read-only prefilled email. `comp-53` copies a read-only install command, swaps Copy to green Check and resets after 1.5s; Clipboard API is unawaited/unhandled and timer lacks cleanup. `comp-54` applies mask AA99 AAA; `comp-55` applies 99:99:99 but accepts no semantic hour/minute/second range. `comp-56` uses emblor for three initial tags with input above and custom tag/close styles. External packages own those specific behaviors. Payment examples do not submit or process data.


### Tag/OTP and textarea examples (`comp-57.tsx` through `comp-64.tsx`)

`comp-57` is an inline emblor tag editor with one Red chip and focus-ring container. `comp-58` is a four-cell OTP layout with 8px gaps; input-otp owns focus/paste and active-cell styling. `comp-59` is basic Leave a comment textarea; `comp-60` adds required state and visible star. `comp-61` adds helper copy marked polite-live but not associated via aria-describedby. `comp-62` adds an Optional hint beside label. `comp-63` changes focus ring to indigo by theme. `comp-64` preloads Hello!, sets aria-invalid and shows a destructive min-10-character alert, but does not connect the alert to the textarea. These examples have no submission/persistence.


### Textarea style/action examples (`comp-65.tsx` through `comp-72.tsx`)

`comp-65` uses muted gray fill/transparent border/no shadow; `comp-66` shrinks to two rows by removing min-height; `comp-67` is disabled. `comp-68` puts an outline Send button below at left, `comp-69` aligns it right and `comp-70` makes it full width; none has a handler. `comp-71` overlaps a static label across the top border. `comp-72` floats a label on focus/nonempty via CSS transitions and a placeholder space; its `has-aria-invalid` selectors are placed on the label and do not inspect the sibling textarea. These examples contain no persistence or submission.


### Textarea inset/counter and button examples (`comp-73.tsx` through `comp-80.tsx`)

`comp-73` uses an inset label inside a rounded bordered field with 70px textarea. `comp-74` adds a right-aligned 180-character remaining counter linked by aria-describedby; the shared hook counts UTF-16 units. `comp-75` disables resize; `comp-76` is read-only with muted background; `comp-77` uses CSS field-sizing-content to grow to content up to about 118px, with no JS fallback. `comp-78` is the default primary Button, `comp-79` disabled, `comp-80` overrides corners to a full pill. No custom behavior or persistence is added.


### Button icon examples (`comp-81.tsx` through `comp-88.tsx`)

`comp-81` primary + Archive; `comp-82` destructive + Trash; `comp-83` secondary + X; `comp-84` outline + Sparkles trailing; `comp-85` ghost + left arrow that shifts left 2px on hover; `comp-86` primary + right arrow shifting right 2px; `comp-87` secondary Email with Mail and shifting ArrowRight; `comp-88` primary with static down chevron. All glyphs are decorative and 16px; only the two arrow examples add motion. No button has an action handler; text supplies accessible names.


### Button group/loading/profile examples (`comp-89.tsx` through `comp-96.tsx`)

`comp-89` pairs ghost Cancel with primary Save. `comp-90` is disabled with continuous spinner. `comp-91` overlays a spinner, hides label and disables for a simulated one-second operation; no actual request or timer cleanup. `comp-92` shows Messages with static count 18. `comp-93` shows Print and ?P, but no shortcut binding/action. `comp-94` puts hardcoded @georgelucas beside an aria-hidden profile image. `comp-95` composes Avatar/fallback/chevron as an inert profile trigger. `comp-96` responsively hides Add new visually at max-sm while preserving screen-reader text and Plus glyph. All remain examples; no data or action is connected.


### Icon toggles and vote controls (`comp-97.tsx` through `comp-103.tsx`)

`comp-97` is an accessible round Plus action. `comp-98` toggles aria-expanded/name and rotates Plus 135 degrees over 500ms with overshooting easing; it has no menu content. `comp-99` adds a zero-delay tooltip to Plus but says only ?Tooltip.? `comp-100` morphs three SVG hamburger strokes into a close mark over 300ms with custom easing and aria-expanded state; it has no menu content. Neither motion example has reduced-motion handling. `comp-101` is controlled bookmark Toggle with indigo selected state and tooltip copy switching between bookmark/remove. `comp-102/103` are joined square/pill up/down vote controls around static count 235; neither changes count nor state. Only visual/source behavior is supplied.


### Volume, toolbar and toggle-group examples (`comp-104.tsx` through `comp-110.tsx`)

`comp-104` controls a local 0?6 volume number with disabled endpoints, tiered speaker icon and polite announcement; it does not change audio. `comp-105` shows copy/check feedback for 1.5s, but the Clipboard write is commented out, so it copies nothing. `comp-106` is inert flip-horizontal/vertical toolbar. `comp-107` controlled single alignment group starts Center, exposes four labeled icons and ignores empty values. `comp-108` is inert Files/Media/ellipsis segmented toolbar. `comp-109` is an uncontrolled Left/Center/Right outline single group; `comp-110` controlled equal-width group starts Left and ignores empty selection. Radix supplies toggle semantics; no extra motion.


### Split and directional action examples (`comp-111.tsx` through `comp-118.tsx`)

`comp-111` pairs QR and Sign in; `comp-112` Preview and external-link icon; `comp-113` chevron Options and Pinned; `comp-114` Fork with hard-coded 18 and inert Options. These are visual split-button patterns, not wired actions. `comp-115`/`116` are Previous/Next buttons with inset tinted directional icon rails and RTL-aware placement, but no navigation. `comp-117` is an inert Like action with static 86 count; `comp-118` inert Star with static 729. All counts and handlers need app data/wiring.


### Social login, disclosure, navigation and avatar upload (`comp-119.tsx`?`comp-126.tsx`)

`comp-119` is a wrapping row of four icon-only outline provider buttons; `comp-120` makes their cells equal-flex and adds light-theme provider colors; `comp-121` stacks labeled outline buttons; `comp-122` stacks filled brand-color buttons. All are decorative login examples without auth actions. `comp-123` toggles Show more/less and `aria-expanded`, but references `expandable-content` absent from this snippet. `comp-124` is an inert Go back link-style button. `comp-125` gives an avatar preview/default icon, picker button, filename and text remove action; `comp-126` uses a square clickable preview with overlaid X. Both upload examples use shared `useFileUpload`, accept images, and show one item.


### Direction controls, notification/theme patterns and checkbox states (`comp-127.tsx`?`comp-134.tsx`)

`comp-127` is a labeled four-way camera keypad but has no pan handlers. `comp-128` is a Talent Agency navigation row with supporting copy and a subtle hover-only chevron shift; its button is inert. `comp-129` notification badge starts at 3 and click clears it, without opening a notification view; 99+ cap is dormant. `comp-130` crossfades Sun/Moon and changes its accessible destination label but does not apply theme to the document. `comp-131` is a functional radio dropdown whose selected merge strategy changes the split-button label, but the main merge action is unwired. `comp-132` is an uncontrolled unchecked labeled checkbox; `comp-133` controlled indeterminate; `comp-134` default-checked with local indigo token overrides (including dark-context ring).


### Checkbox layout and behavior examples (`comp-135.tsx`?`comp-142.tsx`)

`comp-135` disabled, `136` todo checkbox with checked strike, `137` round emerald animated strike (has misspelled `line-throgh` utility, while pseudo-element still supplies the line), `138` inline terms link, `139` three independent framework choices, `140` right-aligned setting, `141` linked description, `142` checkbox-controlled animated extra input that focuses when enabled. `comp-142` uses a hard-coded input id that collides across repeated instances, omits `aria-expanded`, and its collapsed content is visually hidden but not removed from the accessibility tree. `comp-138` nests a link inside the label and deserves app-level interaction validation.


### Checkbox selection rows, grids and chips (`comp-143.tsx`?`comp-150.tsx`)

`comp-143` is the right-aligned checkbox counterpart to 141. `comp-144` makes a descriptive bordered row fully clickable through an absolute checkbox pseudo-element; `145` adds decorative inline Mastercard SVG; `146` adds a Supabase SVG whose fixed clipPath/gradient IDs can collide across copies. `comp-147` is a two-column four-tool multi-select with Palette initially selected. `comp-148` renders nested Natural Wonders using the already-reviewed CheckboxTree proof-of-concept, retaining its parent/controlled-state limits. `comp-149` makes seven round weekday chips with hidden full names, initial weekdays selected and Sunday disabled; fixed no-wrap flex can overflow narrow layouts. `comp-150` checkbox icon theme toggle changes local state only and places `legend` outside a fieldset.


### Radio choices, conditional detail and filters (`comp-151.tsx`?`comp-158.tsx`)

`comp-151` is a vertical three-framework independent checkbox list (no fieldset title). `comp-152` is a three-option radio group defaulting to Option 1; `153` adds scoped indigo tokens; `154` disables a group defaulting to Option 2. `comp-155` uses descriptive Small/Large radio rows with linked descriptions. `comp-156` expands/fades and focuses an additional field for the first selected radio; it uses a hard-coded input id that collides across instances, omits `aria-expanded`, and the visually collapsed region remains in the accessibility tree. `comp-157` is a review rating filter with static counts and accessible star labels. `comp-158` is a blue-default seven-color radio swatch row with fieldset/legend and slightly inconsistent lowercase aria labels.


### Selectable radio cards and pricing choices (`comp-159.tsx`?`comp-166.tsx`)

`comp-159` is a full-hit-area pair of descriptive radio cards. `comp-160` adds inline Mastercard/Visa artwork; `161` Supabase/Vercel; both keep generic placeholder copy and their fixed SVG definition IDs may collide across instances. `comp-162` turns Palette/Brush/Eraser/Cut into a two-column single-choice radio grid, contrasting with checkbox multi-select comp-147. `comp-163` is a compact Card/PayPal/Apple Pay method tile row. `comp-164` selects CPU counts in six tiles, with 16 CPU disabled. `comp-165` is a wrapping server-location card set (USA initially selected). `comp-166` is a stacked four-plan selector with Plus selected/Popular; prices are hard-coded demo content and must not be treated as Flozio pricing.


### Satisfaction, theme, pricing and switch examples (`comp-167.tsx`?`comp-174.tsx`)

`comp-167` offers five emoji satisfaction radios with Neutral selected. `comp-168` is a joined 0?5 likelihood scale with endpoint copy; despite its recommendation wording this is not a standard 0?10 NPS scale. `comp-169` selects Light/Dark/System using 88?70 preview assets from `/origin/ui-*.png` and selected check/minus markers. `comp-170` is a monthly/yearly radio toggle with a 300ms custom-eased sliding pill; yearly is initially selected and the green 20% claim is static. `comp-171` is a five-star rating with mouse hover preview, click/tap and radio keyboard selection; hover scales stars and leave restores selected score. `comp-172` is a default off switch with only an accessible hidden label; `173` is a reduced RTL-aware switch; `174` is default-on with scoped indigo tokens.


### Switch shapes, labels and theme examples (`comp-175.tsx`?`comp-182.tsx`)

`comp-175` disabled. `176` squares track/thumb corners; `177` is a very thin outlined-thumb M2 style; `178` M3-like transparent unchecked track with smaller thumb and RTL-aware positioning. `comp-179` is controlled and displays On/Off text. `comp-180` adds clickable Off/On text endpoints around the switch, but these are mouse-only spans, not keyboard-operable controls, and carry misleading aria-controls. `comp-181` swaps Sun/Moon based on controlled state (initially on); `182` flanks the switch with clickable dimmed inactive icons. The icon variants do not actually apply a global theme; 182's endpoint spans have the same keyboard/ARIA issue.


### Segmented switches, switch cards and native selects (`comp-183.tsx`?`comp-190.tsx`)

`comp-183` is a two-cell Moon/Sun switch with 300ms custom-eased thumb movement; `184` translates/hides the inactive icon too; `185` uses Off/On text. These are controlled local states and do not update app theme. `comp-186` is a descriptive full-card switch row, `187` adds inline Mastercard artwork, `188` Supabase artwork whose fixed SVG definition IDs collide across instances. `comp-189` is a basic native framework select; `190` starts empty with a disabled placeholder and quantity ranges. Native menu rendering remains browser-owned.


### Native select examples (`comp-191.tsx`?`comp-198.tsx`)

`comp-191` adds a noninteractive leading clock icon and static time choices. `comp-192` adds helper text (announced region but static and not linked by describedby). `comp-193` scopes an indigo ring token; it does not directly recolor border. `comp-194` hard-codes aria-invalid and a static alert unrelated to chosen option. `comp-195` uses muted fill; `196` disables the control; `197` displays a red required asterisk but omits the actual `required` attribute; `198` puts the select in a `w-fit` wrapper. All remain browser-native controls, so menu presentation/keyboard paths come from the browser and SelectNative.


### Grouped, timezone and custom selects (`comp-199.tsx`?`comp-206.tsx`)

`comp-199` uses native `optgroup` categories. `comp-200` generates a large timezone list with `Intl.supportedValuesOf`, GMT labels and Europe/London default; offset parsing drops minute precision, sorts by truncated offset, reflects only current-date/DST offset and assumes API availability. It also recreates `timezones` each render, weakening `useMemo`. `comp-201` uses an overlapping label and disabled empty placeholder; `202` places the native control in a focus-within wrapper with inset label. `comp-203` starts a custom Select on React; `204` shows a placeholder; `205` adds a pointer-transparent clock icon; `206` defaults to Astro with static unlinked helper text. The latter four delegate popup/keyboard interaction to the shared Radix-backed custom Select rather than the browser.


### Custom Select variants (`comp-207.tsx`?`comp-214.tsx`)

All use the shared Radix-backed custom Select (distinct from native comp-189?202). `comp-207` scopes indigo focus-ring tokens; `208` shows a static `aria-invalid` state/alert not connected to selection; `209` muted trigger; `210` disabled root; `211` passes required=true and shows an asterisk; `212` sizes trigger with `w-auto min-w-48 max-w-full`; `213` groups options with headings; `214` adds a separator between those groups. The examples share the same custom menu and keyboard handling provided by the primitive.


### Custom Select option and label variations (`comp-215.tsx`?`comp-222.tsx`)

`comp-215` disables React/Astro options; `216` overlaps the label and shows placeholder; `217` nests the trigger in a focus-within frame with inset label; `218` repeats the timezone generator and all of comp-200's Intl/date/offset issues. `comp-219` moves the selected check marker to the logical right. `comp-220` adds colored status dots and five static statuses; `221` adds fixed ?Language:? prefix; `222` adds Remix provider icons in trigger/options and defaults Gatsby. All share the custom Radix Select behavior.


### Rich Select options and searchable comboboxes (`comp-223.tsx`?`comp-230.tsx`)

`comp-223` adds framework logos and right-side check; `224` adds plan descriptions that are hidden in the selected trigger but visible in menu; `225` groups emoji-flagged countries by continent. `comp-226` shows small user avatars, but every image alt name conflicts with the visible name (Frank Allison vs Jenny Hamilton, Xavier Guerra vs Paul Smith, Anne Kelley vs Luna Wyen); requires three `/origin/avatar-20-*` assets. `227` uses colored initial squares instead; `228` uses larger circular portraits plus usernames, with matching alt names and `/origin/avatar-40-*` dependencies. `comp-229` is a 15-framework Popover+Command searchable combobox: controlled open/value, filter, select closes and selecting current clears. `230` does the same for two organizations, but its separated New organization button is inert.


### Search, multi-selection and listbox patterns (`comp-231.tsx`?`comp-238.tsx`)

`comp-231` searchable timezone combobox filters only timezone IDs even though it displays GMT offsets, so offset queries fail; it also inherits comp-200 generator risks. `comp-232` searches emoji-flag countries grouped by continent. `comp-233` searches ten service categories with Lucide icons and static counts. `comp-234` shows first two selected framework chips, hides placeholder/clear-all and disables Nuxt/Eleventy; it passes `value` but no `onChange`, relying on the shared component's local state behavior. `comp-235` starts empty with placeholder and clear-all available. Both MultipleSelector labels lack explicit htmlFor association. `comp-236` is a browser-native multi-select with platform modifier-key behavior. `comp-237` is a React Aria single listbox with Svelte selected/Angular disabled; `238` is a scrollable multiple listbox with React/Vue selected. React Aria is an additional dependency.


### Grouped listboxes and slider variants (`comp-239.tsx`?`comp-246.tsx`)

`comp-239` is a scrollable React Aria multi-select food listbox grouped into Veggies/Protein/Condiments, with Lettuce/Tuna selected. `comp-240` basic single-thumb range 25; `241` disabled; `242` square thumb with step 10; `243` solid primary thumb; `244` narrow/tall thumb; `245` min 5/max 35 with decorative 5/20/35 GB captions and value 15; `246` 0?12 range with decorative tick marks every unit and numbers every two, but no snapping to those marks. Slider keyboard/pointer/touch handling comes from the shared Radix primitive.


### Slider outputs, tooltips and input sync (`comp-247.tsx`?`comp-254.tsx`)

`comp-247` keeps a single numeric output synchronized; `248` adds Low/High captions with step 10; `249` adds tooltip; `250` is dual-range; `251` outputs both endpoints; `252` frames volume value with speaker icons but changes no actual audio; `253` uses three thumbs with percentage tooltips; `254` couples a 0?2, .01-step temperature slider to a decimal input and Reset. Shared tooltip opens on thumb pointerdown and closes on document pointerup, so keyboard adjustment has no tooltip. The input hook validates/clamps on Enter/blur, updates while dragging, and restores default 1; its invisible opacity-zero reset remains keyboard focusable and blank input commits to zero.


### Slider plus text/step controls and vertical range (`comp-255.tsx`?`comp-262.tsx`)

`comp-255` pairs a 0?100 slider/input; `256` maps a 1?5 slider to Awful?Amazing text; `257` adds matching emoji and pointer-triggered word tooltip. `258` synchronizes two 0?200 inputs with a dual slider (50?150); the shared hook's blank/minus fast path writes 0 without enforcing thumb ordering, so clearing the upper value can invert the range. `259` joins a 5-step credits slider to +/- buttons, but its accessible name incorrectly calls the one-thumb slider dual-range. `260` formats a $5?$1,240+ range and has an inert Go button. `261` is vertical 0?10; `262` is vertical 0?100 with decimal input and removes the shared vertical min-height.


### Vertical range, multi-slider and alert rows (`comp-263.tsx`?`comp-270.tsx`)

`comp-263` is a vertical 0?10 dual slider (2/7), with pointer-only tooltips. `comp-264` combines X/Y/Z sliders and numeric inputs (-10..10; initial -2/4/2, reset 0); text accepts decimals while sliders retain default step 1. `comp-265` is a 40-bin dual-range price filter over 120 local examples (80?900), initially 200?780, with inputs and Show count. The final histogram bin excludes exact max 900 due `< rangeMax`; Show button is inert. `comp-266` is a five-band vertical equalizer UI (-5..5) with pointer-only tooltips, but no audio wiring. `comp-267/268` are neutral/amber warning rows; `269/270` neutral/red error rows. Message rows are static and lack live alert semantics.


### Success and detailed message rows (`comp-271.tsx`?`comp-278.tsx`)

`comp-271/272` pair neutral/accented green success; 271's `border-eborder` token has no definition in pinned Origin CSS, leaving only the generic border. `273/274` pair neutral/blue information. `275/276` warning rows with a right Link/arrow whose arrow shifts on hover; both use `href="#"`, and 275 misspells `shrink-0` as `hrink-0`. `277/278` detailed password error with two bullets; ?Inlcude? is misspelled in both. All are static visual messages with no role=status/alert or validation wiring.


### Notification-card variants (`comp-279.tsx`?`comp-286.tsx`)

`comp-279?282` are compact warning, error, success and info cards with X controls. `comp-280` uses a CircleCheck success icon for error copy (red color only changes hue). `comp-283?286` add a right-side Link with an arrow that shifts on hover. Every close control is inert, every Link uses `href="#"`, and `z-50` does not position the card; the source comment explicitly says the host must add fixed positioning if desired. None has toast lifecycle or live alert semantics.


### Expanded notification and consent cards (`comp-287.tsx`?`comp-294.tsx`)

`comp-287` is a short success ?You?ve made changes!? card with Undo; `288` Message sent with View/Undo. `289?292` expand warning/error/success/info into title, description and Learn more. `293` is a cookie-consent card with Accept/Decline; `294` a version-update card with Install/Later. Every CTA and X close control is inert; these are static cards with no toast lifecycle/live announcement and are not fixed-positioned by default. Consent/update choices need real actions and persistence.


### Toast systems and notification banners (`comp-295.tsx`?`comp-302.tsx`)

`comp-295` is a user mention card with avatar, project links, timestamp and inert Accept/Decline/close controls. `296` is a static ?Live in 27 hours? card with stale-prone date/time and inert Notify me. `297` triggers COSS `useToast` with a Try again action but no retry callback. `298` is the richer COSS Toast: 5s auto-dismiss, pause/resume on primitive focus/hover hooks, left swipe, close, Undo action and 100ms linear progress bar; it restarts 150ms after a repeated trigger, but that timeout lacks unmount cleanup and Undo is unwired. `299` triggers Sonner with Undo that only logs. `300` custom-renders Sonner; Undo/X dismiss, View is inert. `301` is a responsive but unwired cookie banner. `302` is a dark inline announcement with `#` link and hover arrow.


### Announcement strips and countdown (`comp-303.tsx`?`comp-310.tsx`)

`comp-303/304` are static dark upgrade/release strips with `#` links and hover arrow. `305?309` add working local close state, but Download/Learn more/Try now actions remain inert; variants change wrapping, centering, pill shape or add a rocket mark. `comp-310` has a genuine one-second countdown and auto-hides at expiry, plus close; Buy now is inert. Its target is module-load time +9h45m24s while copy says the sale lasts 24 hours, and interval keeps running after close/expiry until unmount.


### Newsletter, update and long-content dialogs (`comp-311.tsx`?`comp-318.tsx`)

`comp-311` is a static newsletter strip with 10% claim and `#` link. `312` simulates an update: button swaps to spinning loader/Updating for 2s, then resets; no real download. `313/314` are Radix AlertDialogs; Cancel/Okay/Confirm close but have no operation callback (including account deletion). `315` FAQ dialog has native scrolling body and stationary Cancel/Okay footer; `316` wraps title/body/footer in ScrollArea so footer scrolls too; `317` keeps title outside scrolling body and has Okay footer; `318` native scrolling body with bordered sticky footer. FAQ demo text contains fictional pricing, security, 24/7 support and compatibility claims; do not reuse as Flozio facts.


### Scroll-gated terms, feedback and auth dialogs (`comp-319.tsx`?`comp-326.tsx`)

`comp-319` locks I agree until scroll reaches 99%; when the body does not overflow its division yields NaN, so it cannot unlock; acceptance only closes and state persists on reopen. `320` requires typing `coss-ui` to enable Delete, but Delete does nothing. `321` newsletter, `322` feedback and `325/326` auth surfaces have form-like fields but buttons are `type=button` without submit handlers; links are `#`. `323` uses a 0?8 difficulty radio scale and feedback textarea, but Send is inert, ?difficult? is misspelled, fixed ids can collide and its label is unlinked. `324` uses `input-otp`, four slots and simulated 100ms verification against hard-coded code 6548?which the helper copy reveals; correct state focuses Close, wrong state announces an error, and Resend is `#`. These are UI patterns, not working consent, delete, signup, signin, feedback or secure verification flows.


### Invite, payment, profile, onboarding and command examples (`comp-327.tsx`?`comp-334.tsx`)

`comp-327` invites multiple emails, focuses new rows, offers read-only magic link; blank email values are duplicate React keys, send is inert, clipboard feedback is optimistic and uncaught. `comp-328` uses react-payment-inputs for card formatting/type image but Save/default checkbox are not persisted and validation meta is unused. `comp-329` adds yearly-default plan, coupon reveal/focus and payment fields; coupon is never applied and Subscribe performs no payment. `comp-330` selects Standard among static plan cards; Change plan is inert and includes example guarantee/price claims. `comp-331` profile modal combines cover/avatar upload and 180-char bio counter, but Save only closes. `comp-332` advances four onboarding steps, resets to first on open and uses `/origin/dialog-content.png`; no back/current-step semantics. `comp-333` command palette supports Ctrl/Cmd+K and cmdk search, but listed commands are inert and ?N/I/B badges are unbound; trigger always prints ?K and shortcut handler does not ignore focused text inputs. `comp-334` is a single collapsible FAQ accordion initially opening item 3; its performance/accessibility claims are sample copy, not Flozio facts.


### Accordion icon and secondary-label flavors (`comp-335.tsx`?`comp-342.tsx`)

All are single/collapsible four-item accordions with item 3 open initially. `335` right plus/minus (200ms rotate/crossbar fade); `336` left chevron and indented answer; `337` left plus/minus; `338` per-topic icons plus right chevron; `339` topic icons plus right plus/minus; `340` title/subtitle plus chevron; `341` title/subtitle plus plus/minus; `342` title/subtitle plus circular topic icon and chevron. Variants using `AccordionTrigger` inherit the shared chevron motion; direct Radix triggers implement plus-minus transitions. FAQ/settings copy includes unsupported performance/accessibility, SSO, guarantees and support claims; comp-342 contains literal ?ClockIcon? text artifact and fictional email.


### Accordion card and table layouts (`comp-343.tsx`?`comp-350.tsx`)

`343` completes icon/subheading settings rows with plus-minus. `344?347` are separate rounded FAQ cards with right chevron, right plus-minus, left chevron, and left plus-minus respectively; the ?Tabs? headings are mislabeled?the source is an accordion. `348?350` connect FAQ items into table-like rows with shared borders, using right chevron, right plus-minus or left chevron. Shared chevrons rotate; custom plus/minus direct Radix triggers animate crossbar/rotation for 200ms. Every set is single/collapsible with item 3 initially open and repeats fictional COSS performance/accessibility copy.


### Nested accordions and tooltip variants (`comp-351.tsx`?`comp-358.tsx`)

`351` is the table-row left plus/minus flavor. `352` nests independently toggled Collapsible questions inside single/collapsible outer FAQ sections; outer third and first inner item start open. `353` adds icons at both levels, preserving the same state model and animation. `354` basic tooltip with zero delay; `355` forces dark panel; `356` adds arrow; `357` rich title/body; `358` rich title/body plus globe icon. Tooltip uses Radix hover/focus with delay 0; shared primitive supplies placement and semantics. `357` copy claims click/dropdown behavior via a trigger prop that the example does not implement. Nested accordion FAQ copy includes unsupported product claims.


### Rich tooltips, hover cards, and menu entry (`comp-359.tsx`?`comp-366.tsx`)

`359` embeds a local image in a tooltip. `360` lays out four icon buttons as a directional pad with independent top/left/right/bottom shortcut tooltips; it does not implement camera actions and shortcut captions are hints only. `361` is a static four-metric summary; `362` is a static chart-point breakdown. `363` is an avatar profile preview, `364` a richer profile with mutual friends, and `365` an image-triggered article preview with arrow. They use shared Radix HoverCard with default timing/placement; profile/article links are `#` and data is illustrative. `366` begins dropdown menu examples: circular ellipsis trigger and four inert options.


### Dropdown menu variants (`comp-367.tsx`?`comp-374.tsx`)

`367` plain four-option menu sized to trigger; `368` action entries with icons; `369` groups and destructive style; `370` adds labels; `371` controlled local framework checkboxes (SvelteKit checked and disabled); `372` a controlled framework radio group (Next.js default, SvelteKit disabled); `373` a nested ?More? action submenu with shortcut labels; `374` settings composition combining nested framework radio and notification checkboxes. Radix menu primitives provide interaction/focus behavior. Most menu entries and all shortcuts are display-only with no action handlers; selection state is local and does not persist.


### Account/action menus and popovers (`comp-375.tsx`?`comp-382.tsx`)

`375` compact signed-in account menu; `376` adds avatar and icon-backed sections; `377` uses an avatar-plus-chevron trigger. `378` is a help links menu and `379` an add-block menu, both static. `380` is a local Light/Dark/System selector; its ?system? preference is simulated as light and it does not change the app theme. `381` is a labeled checkbox filter form in a popover, but Apply/Reset are not wired to filter state. `382` is a local notification center with unread badge, mark-all-read, and individual read state; sample records are hard-coded. These examples demonstrate composition and state patterns, not connected account/help/editor/filter/notification services.


### Guided popovers and avatar (`comp-383.tsx`?`comp-390.tsx`)

`383` is an avatar/message notification center variant with local mark-read state. `384` is a static top-positioned CTA callout. `385` cycles through three onboarding tips; `386` adds bounded previous/next controls and five tips. `387` lays out share/embed choices and copies a fixed URL from an input via Clipboard API; other share actions are inert and clipboard errors are not handled. `388` is a feedback textarea/form with no submit handler. `389` anchors an arrowed, alternating-side callout to four numbered cards, resetting on open and cycling steps; imported icon metadata is unused. `390` is a standalone image avatar with initials fallback. Most onboarding content is illustrative rather than connected to an application.


### Avatar fallbacks and badges (`comp-391.tsx`?`comp-398.tsx`)

`391` initials fallback only; `392` icon fallback; `393` square portrait; `394/395` bottom-right online/offline indicators with screen-reader labels; `396` square avatar with top-right online state; `397` inline verified rosette/check; `398` numeric count badge. Images use `/origin/avatar-80-07.jpg`. Presence, verification and count are static in these examples, not live states.


### Avatar stack spacing variants (`comp-399.tsx`?`comp-406.tsx`)

`399` is a square avatar with fixed count badge. `400`?`406` show the same four local portraits in overlapping stacks, with negative gaps of 0.375, 0.45, 0.525, 0.6, 0.675, 0.75, and 0.9rem. These are static image compositions with generic numbered alt text; only overlap density varies.


### Avatar stack compositions and badge base (`comp-407.tsx`?`comp-414.tsx`)

`407/408` extend avatar overlap to 1.2/1.5rem. `409` adds circular +3 count; `410/411` wrap image stack and +3 in muted or bordered capsules; `412` pairs a smaller stack with ?Trusted by 60K+ developers? (unsubstantiated sample proof). `413/414` show default and squarer Badge radius. All are static; +3 buttons have no handler.


### Badge flavors (`comp-415.tsx`?`comp-422.tsx`)

`415` adds Zap icon; `416` is numeric count; `417` demonstrates `asChild`; `418` pairs count with a muted descriptor; `419` is outline/checkmark verified; `420?422` are outline dot statuses in emerald, amber and red. All examples are static labels; badges do not inherently provide behavior or trusted status.


### Interactive badges and tabs (`comp-423.tsx`?`comp-430.tsx`)

`423` is a checkbox-backed selectable badge; `424/425` dismissible filled/outline badges hide themselves on X (only 425 labels its remove button). `426` standard three tabs; `427` muted active tab; `428` primary pill; `429` compact underline row; `430` spaced underline row. Tab state/panels come from shared Radix Tabs and default to tab 1; panel copy is placeholder.


### Connected, scrollable, and icon tabs (`comp-431.tsx`?`comp-438.tsx`)

`431` connected borders, `432` full-width tabs over a baseline, `433` horizontally scrollable icon tabs with counts/labels, `434` pill tabs in a scroller, `435` connected icons in a scroller, `436` underlined icons in a scroller, `437` six scrollable icon tabs with badges, and `438` icon-above-label underlined tabs. Each uses shared Radix Tabs and changes among panels; badges and panel copy are static examples.


### Compact and vertical tabs; breadcrumb start (`comp-439.tsx`?`comp-446.tsx`)

`439` centered compact tabs; `440` horizontal icon-only tabs with immediate tooltips; `441` vertical icon rail with right-side tooltips; `442` basic vertical text list; `443` left-rail variant; `444` vertical icon+label list; `445` alternate spaced text list. `446` begins breadcrumb examples: Home, overflow ellipsis menu, Components, current page; menu links are `#`. Tabs use shared Radix state and placeholder panels.


### Breadcrumb variants (`comp-447.tsx`?`comp-453.tsx`)

`447` folder-icon overflow dropdown; `448` icon-only Home; `449` icons with Home/Components labels; `450` slash separators; `451` centered-dot separators; `452` rounded bordered capsule; `453` adds native database select with leading icon. Most example links use `#`; the menu links in 447 also have no real destinations. `453` select is local/static.


### Pagination controls (`comp-454.tsx`?`comp-461.tsx`)

`454` basic previous/next; `455` hover-shifting arrows; `456` adds a polite live page summary; `457` centers it between controls; `458` aligns summary left and controls right. `459` adds a page window and ellipses, `460` adds first/last controls, and `461` joins the page links into a compact strip. The latter use shared `usePagination` with configurable visible count (default five); all examples derive hash links from supplied currentPage/totalPages and require the parent/router to update state. Disabled boundary links are visual/ARIA states.


### Pagination integrations and data tables (`comp-462.tsx`?`comp-469.tsx`)

`462` combines numbered pages with a page-size select; `463` adds rows/page, first/last, and a hard-coded range; `464` provides a select over every page but does not wire its value to navigation; `465` adds an unhandled Go-to-page text field. In all, consumer state/router remains external and links are demo hash paths. `466` basic five-row financial table with footer; `467` adds avatar/name cell; `468` removes horizontal row dividers; `469` adds stripe fills, padding and rounded row edges. Table data is static.


### Table layouts and first TanStack table (`comp-470.tsx`?`comp-477.tsx`)

`470` vertical column rules; `471` wide programming-language catalog; `472/473` checkbox table variants whose checkboxes are not wired to row selection; `474` compact profile key/value table; `475` scrollable records with sticky blurred header; `476` grouped Desktop/Mobile feature matrix; `477` TanStack data table with controlled row selection, selection checkboxes and formatted cells, seeded asynchronously in an effect. All non-TanStack examples use fixed sample data; 477 also includes demo-only data/empty-state behavior.


### Faceted keyword analytics table (`comp-478.tsx`)

A TanStack feature-composition example with row selection, sortable columns, keyword text search, intent select from faceted unique values, and numeric min/max filters for volume, CPC and traffic. Initial sort is traffic ascending; sort headings respond to click and Enter/Space. Intent initials are colored badges, numeric values use compact formatting, and an empty result row is included. It uses static data and no pagination. The displayed external URL is not wired?the anchor href is `#`; sortable headers are focusable divs with key handlers but no explicit button role.


### Advanced data tables and number-range inputs (`comp-479.tsx`?`comp-486.tsx`)

`479` remote JSON-backed sortable/resizable users table (first five records); `480` adds pin-left/right menu; `481` adds dnd-kit horizontal column reordering; `482` selectable expandable rows; `483` selectable/sortable paging with page-size control; `484` adds numbered page window; `485` combines search, status facet/counts, row selection, column visibility, confirmed local deletion, row action menus, sorting and paging; `486` is a standalone From/To numeric input pair. The remote-table samples lack fetch loading/error/cancellation handling. In 485 only deletion is wired; other row actions are placeholders. Numeric range inputs in 486 have no filtering integration.


### Calendar implementations and selection modes (`comp-487.tsx`?`comp-494.tsx`)

`487` React Aria single date initialized to today in local timezone; `488` React Aria range seeded through +3 days; `489` React Aria range with locale-aware weekend, today, and selected future dates unavailable and minimum today. `490` DayPicker single date; `491` DayPicker range seeded through +3 days; `492` range mode with disabled intervals and `excludeDisabled`; `493` multi-date with four selected dates; `494` single-date with round day buttons. React Aria uses DateValue/@internationalized/date; DayPicker examples use JS Date and date-fns. Their interaction/keyboard support comes from the respective calendar primitives.


### DayPicker calendar controls (`comp-495.tsx`?`comp-502.tsx`)

`495` custom gradient range fill with rounded endpoints; `496` right-aligned month navigation; `497` month/year dropdown selectors bridged to DayPicker; `498` year dropdown; `499` fixed six-week grid with week numbers; `500` ?Current month? changes visible month only; `501` ?Today? changes month and selected date; `502` synchronizes calendar and native date input. `502` parses date-only input using `new Date(yyyy-mm-dd)` then formats locally, which can shift a day in west-of-UTC timezones. Date captions and attributions distinguish the DayPicker implementation.


### Calendar scheduling, presets, and price views (`comp-503.tsx`?`comp-510.tsx`)

`503` date calendar with independent time input; `504` custom scrollable year chooser (1980?2030) and month grid; `505` date plus availability/time-slot booking; `506` single-date quick presets; `507` date-range presets; `508/509` two- and three-month ranges; `510` two-month travel-price calendar with generated day prices and <$100 ?good price? styling. Booking slots and presets are local demo data; 510 prices are randomized per mount and dates without mock prices are disabled.


### Date popovers and steppers (`comp-511.tsx`?`comp-518.tsx`)

`511` single-date popover button; `512` date-range popover. `513` numbered four-step progress; `514` minimal indicators; `515` compact ring style; `516` controlled Prev/Next; `517` adds delayed loading; `518` mixes completed/loading/custom icon indicators. `516/517` disable Next only when currentStep is already greater than four, so one click can advance past the last valid step; `517` timeout is not cleaned up. Date pickers have no initial selection and format the chosen value into the trigger.


### Labeled and vertical stepper layouts (`comp-519.tsx`?`comp-526.tsx`)

`519` bar indicators with titles/descriptions; `520` controlled arrow navigation with correctly bounded controls; `521` adds ?Step X of 4? and bounded Prev/Next; `522` places title/description above indicators; `523` responsive title placement; `524` adds descriptions; `525` reorders label relative to indicator; `526` vertical rail. Several descriptions are hidden at mobile breakpoints; responsive layouts are inferred from source classes, not live-rendered.


### Vertical steppers and timelines (`comp-527.tsx`?`comp-534.tsx`)

`527` controlled vertical Prev/Next stepper repeats the out-of-range Next bug (allows advancing from step 4 to 5). `528/529` are vertical title-only/title+description steppers. `530` basic milestone timeline; `531` responsive date column; `532` date/title/description inline; `533` places dates below content; `534` adds checkmarks to completed indicators. The shared Timeline's defaultValue drives completed/active visual classes only; its item components are display divs, not interactive controls.


### Timeline layouts and interactive event calendar (`comp-535.tsx`?`comp-542.tsx`)

`535` icon-coded Git activity; `536` card timeline; `537` alternating left/right milestones; `538` divided activity rows; `539` action-icon feed with relative timestamps; `540/541` horizontal timeline layouts. Shared Timeline controls visual completed/active styles but items are not interactive. `542` is a full EventCalendar with 13 date-relative sample events and local add/update/delete callbacks. It supports meaningful event-management interactions but persists only in component state and depends on the registry EventCalendar implementation.


### File upload components (`comp-543.tsx`?`comp-550.tsx`)

These share `useFileUpload` for browse/drop handling, previews, file-size/type validation, drag state, errors, removal and optional multi-file limits. `543` is a circular image/avatar uploader; `544/545` large single-image previews (5MB generic image vs 2MB SVG/PNG/JPEG/GIF allowlist); `546` six-image thumbnail grid; `547` six-image list; `548` generic single-file zone at 10MB; `549` multi-file icon list with max 10 and code limit 100MB despite a stale 10MB comment; `550` fuller manager with max ten files and 10MB each. Seeded file metadata uses example.com URLs, so it is illustrative rather than uploaded content.


### File manager and image cropper variants (`comp-551.tsx`?`comp-558.tsx`)

`551` multi-file manager adds open/download, remove and clear-all; `552` six-item thumbnail grid supports mixed previews but creates object URLs in the preview helper without revocation; `553` mixed-type file list. `554` image/avatar crop workflow: upload, pan/zoom, Canvas crop output, apply/cancel/remove; crop failures are not surfaced. `555` base draggable cropper; `556` fixed 16:9; `557` blue crop border; `558` custom translucent mask on dark background. Cropper uses `@origin-space/image-cropper`; examples load remote image assets.


### Cropper controls and headless tree start (`comp-559.tsx`?`comp-566.tsx`)

`559` thick blue crop frame; `560` circular frame; `561` external zoom slider; `562` zoom bounds 2?10; `563` live crop rectangle coordinates; `564` applies crop through Canvas and previews output (revokes prior object URLs, but does not surface crop errors). `565` company hierarchy tree with engineering/frontend/design-system expanded, keyboard hotkeys and indentation guides; `566` adds a label-row background treatment. Tree uses `@headless-tree/core`/React with sync data loader.


### Interactive headless tree variants (`comp-567.tsx`?`comp-574.tsx`)

`567` folder/file icons; `568` adds trailing carets; `569` multiselect and drag/drop; `570` F2 rename plus search; `571` search highlight/expand; `572` filters rows and has clear/empty state; `573` custom double-click folder expansion; `574` Expand all/Collapse all buttons. All use `@headless-tree` with a local company hierarchy and initially expanded branches; hotkey/selection/drag behaviors are source-derived.


### Project trees and navbar compositions (`comp-575.tsx`?`comp-582.tsx`)

`575` interactive project-file tree with selection and local folder/file reorder; `576` documentation tree with current page/expanded ancestors, though all links are `#`. `577` responsive basic marketing nav; `578` desktop mega menus; `579` active link treatment; `580` search/commerce nav (search field has no handler); `581` app nav composes info, notifications, and user menus; `582` dashboard nav adds tooltips, theme toggle, language select and user menu. Main navigation hrefs are placeholders; language selection is not wired to localization.


### Workspace and product navbar variants (`comp-583.tsx`?`comp-590.tsx`)

`583` account/project selector; `584` basic search/notifications navbar; `585` community icon navigation; `586` voice-search affordance and theme toggle; `587` Home/Inbox/Insights app nav; `588` compact CTA variant; `589` account-type/project selectors and settings; `590` team switcher and creator navigation. Search/voice/create controls are presentational unless wired by the consuming product; sample routes are `#`. Selectors update local display state but do not switch actual workspace/localization contexts.


### Final navbar and checkable tree examples (`comp-591.tsx`?`comp-599.tsx`)

`591` AI model selector (demo-only model labels); `592` utility toolbar; `593` date/filter analytics header; `594` team/app/export workspace header; `595` collaboration header with history/save/invite and avatar presence stack; `596` operations/power header with static status badges and local switch. Several buttons are presentational only. `597` tri-state checkbox tree with row-end controls; `598` leading checkboxes; `599` leading checkboxes plus folder/file icons. Tree checkbox feature propagates selection through parent/descendant hierarchy. All nine records have source-grounded appearance, interactions, dependencies/limits, flavor comparison, fit and tags.
