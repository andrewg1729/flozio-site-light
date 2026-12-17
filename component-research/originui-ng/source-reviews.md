# Origin UI NG example source reviews

Pinned source: `.component-lab-cache/originui-ng-source/` at `d785a610f510f5197a145f8c1a24249309bacd2d`, MIT. The registry manifest contains 175 published Angular example components across 25 categories. Every record has its source path and SHA-256 in `catalog.json`; each requires direct source review for rendered form, local behavior, dependencies/assets, limits, and Flozio fit.

## Current status

- Published reusable registry components: 25/25 source-reviewed in `shared-component-reviews.md`.
- Published examples: 175/175 source-reviewed.
- Live-verified: 0.
- Exact next example: none; all published examples are source-reviewed. Package-only wrappers are recorded separately.

The official repository describes this Angular fork as work in progress. It is not the React Origin UI library. The site README says tutorial/demo components may not be redistributed or resold; source remains ignored locally, and tracked records contain only hashes, links, and analysis.

## Alerts examples 1–6

All six source files were read and fingerprinted. They are fixed one-line alert skins: neutral amber warning icon, amber tinted warning, neutral red error icon, red tinted error, neutral emerald success icon, and emerald tinted success. Each uses inline Lucide SVG through lucide-angular, hides the icon with aria-hidden, and has no local state, close/action, role=alert, or live announcement. Alert 05 uses border-eborder, likely a misspelled utility. The messages are generic fixture copy; source provides no validated event or recovery workflow. Conditional only when actual message, severity and accessible announcement/action are supplied; reject as decorative status UI. No runtime/live verification.

Next exact cursor: accordion-01.

## Accordion examples 1–8, 11, 12, 17

All 11 published accordion source files were read and fingerprinted. They are single-open, collapsible Radix NG accordions; all set item 3 as the initial value. Variations cover default trailing chevron, trailing plus/minus, leading chevron/plus, leading category icons, title/subtitle settings rows, bordered card rows, and nested collapsibles. Examples 01–06 and 11/12 contain the same generic Origin UI FAQ fixture claims; examples 07/08 contain fixed account-settings claims. These are demo copy, not verified library capabilities or Flozio facts. Accordion 12 has a likely typo in its focus utility (ocus-visible:ring-0). Accordion 17 declares an inner open input but does not bind the fixture's open=true, so the nested item does not initialize open. No example adds product actions; shared primitive semantics and animation are covered in the shared-component audit. Source inference only; no live rendering checks.

Next exact cursor: avatar-01.

## Avatar examples 1–9

All nine avatar examples were read and fingerprinted. The family includes photo with initials fallback, initials-only, icon fallback, rounded-square photo, bottom-right online/offline dots, top-right online dot, verified seal, and numeric badge. Photo examples use the same fixed relative portrait path and sample alt; presence, verification and count states are static fixture values, not live account data. The examples have no local inputs or data bindings. Treat status and verification adornments as truthful only when backed by product state; count requires a clear meaning. Source inference only; no live rendering checks.

Next exact cursor: badge-01.

## Badge examples 1–7, 11

All eight badge sources were read and fingerprinted: base pill, more-rounded pill, zap icon, fixed numeric count, placeholder anchor, label with numeric suffix, outlined check, and selectable checkbox badge. All but #11 are static; #11 starts checked and toggles through the shared checkbox primitive. #05 uses href=# and is only a placeholder destination. Counts and check/status meanings are fixture values with no source of truth. The selectable example hard-codes its checkbox id, which can collide when repeated. Source inference only; no live verification.

Next exact cursor: breadcrumb-01.

## Breadcrumb examples 1–7

All seven breadcrumb sources were read and fingerprinted. Variants include an ellipsis dropdown for hidden ancestors, folder-icon overflow, icon-only Home, icon-plus-label links, slash and dot separators, and a bordered/shadowed container. The two dropdown examples expose a fixed Documentation/Themes/GitHub menu, not real route data. Every href is #. Breadcrumb 06's dot source appears mojibaked as “Â·”. For #05/#06, verify that custom separator content does not duplicate the shared separator's own glyph before reuse. Source inference only; no live checks.

Next exact cursor: button-01.

## Button examples 1–5, 24, 83, 90, 91, 107, 109, 110, 114, 121

All 14 button-category sources were read and fingerprinted. The set includes default/disabled/pill buttons, leading icon and destructive styles, bookmark toggle, spinner states, single-select alignment groups, split Fork/options control, and four social sign-in styles. Actual local interactions exist only in #24 (local bookmark signal) and #91 (one-second simulated loading); toggle groups delegate to the shared primitive but are not bound to app content. #90 spins forever while unconditionally disabled. #114 and #121 are inert visual examples, not working fork/options/auth actions. #05 duplicates #04's Angular selector/class name. #24 also reuses that selector. Fixed social-provider SVGs do not authenticate. Source inference only; no live checks.

Next exact cursor: checkbox-01.

## Checkbox examples 1–4, 7

All five checkbox sources were read and fingerprinted: checked, indeterminate, indigo-themed checked, disabled, and terms acceptance. #02 initializes an indeterminate value but its change handler updates an unbound signal; state ownership is inconsistent. #03 combines static class and [class] binding on one wrapper. #07 hard-codes a checked consent box, has a template id that does not use its declared id property, and opens an external link with target=_blank but no rel. These examples are code patterns, not proof of reliable consent/state behavior. Source inference only; no live checks.

Next exact cursor: dialog-04.

## Dialog examples 04–05 and dropdown examples 01, 372

All four source files were read and fingerprinted. Dialog 04 is a long terms modal that unlocks I agree after its scroll handler reaches 99%; its denominator can be zero when content has no overflow, and the button only closes the modal without recording consent. Dialog 05 gates its close-only Delete button on exact project-name entry but implements no deletion. Dropdown 01 opens a fixed menu of inert options. Dropdown 372 implements a local single-choice framework radio group, but sets aria-hidden=true on the trigger button, hiding an interactive control from assistive technology. Source inference only; no runtime verification.

Next exact cursor: input-01.

## Input examples 1–3, 8, 14, 17, 20, 23, 24, 35, 51

All 11 input examples were read and fingerprinted; the character-limit helper for #35 was read too. The family covers plain/required/helper/disabled email fields, fixed and selectable protocol add-ons, trailing action icon, show/hide password, clear button, remaining-character count, and password-strength checklist. Source issues: #03 makes an unverified privacy promise and announces static helper text; #17 does not compose or validate the selected protocol + host; #20 mismatches Download icon with Subscribe label, has no action, and omits type=button; #23's aria-controls target is missing; #24's clear button also omits type=button; #35 counts code units and silently rejects values above max; #51's aria-describedby target is missing and strength is a simple four-rule heuristic. Source inference only; no runtime checks.

Next exact cursor: notification-11.

## Notification examples 11, 12, 21, 22

All four notification sources were read and fingerprinted. #11/#12 are static warning/error cards whose Learn more and close buttons are inert and whose examples add no live announcement. #21 uses ngx-sonner for a toast; Undo only logs to console. #22 renders a custom success toast: Undo and close dismiss it, View is inert, and the “undo” does not reverse any operation. The custom toast uses generated IDs and ngx-sonner injected props; its dot separator appears mojibaked as “Â·”. No runtime checks.

Next exact cursor: pagination-01.

## Pagination examples 1–6

All six pagination sources were read and fingerprinted. The set covers numbered ranges, first/last controls, Previous/Next with page count, direct page input, and joined outline styling. All use a fixed 100-item/10-per-page demo and start on page 2; none is connected to an actual result set. #02 icon-only buttons have no explicit labels and its page anchors have no href. #04 accepts text and calls Number directly without bounds/invalid-value handling. #01 icon SVGs are not explicitly aria-hidden. Source inference only; no runtime checks.

Next exact cursor: popover-01.

## Popover examples 1, 5, 7, 9

All four popover sources were read and fingerprinted. They cover checkbox filters, a step-by-step hint, share links, and a moving-anchor product tour with arrow. #01's trigger has no accessible label and its Clear/Apply buttons are inert (and omit type); #05/#09 advance fixed fixture steps but offer no finish/dismiss control; #07's social/copy controls are inert and URL is fixed. #09 stores step icons but never renders them and has mojibaked shortcut text. The shared component audit flags uncertainty in trigger directive mapping, which applies to all four examples. No runtime verification.

Next exact cursor: radio-01.

## Radio examples 1–5, 8, 13, 15, 16

All nine radio examples were read and fingerprinted. They cover simple/themed/disabled groups, descriptions, conditional expansion, card rows, selection tiles, plan selection and star rating. Source issues: #01/#02/#03 repeat Option 2 for the third label; #05 calls its second option a checkbox; #13 defaults to r1 while binding item ids radio-13-r1 etc., so no option matches the initial value; #15 contains fictional pricing and no checkout integration; #16’s visual rating signals are not bound to the radio group and hover interaction is pointer-driven. Source inference only; no runtime checks.

Next exact cursor: select-01.

## Select examples 1, 2, 4–6, 11, 13–15

All nine select sources were read and fingerprinted. Eight are native select styling/examples: basic, disabled placeholder, helper text, colored ring, error, optgroups, overlapping floating label, and inset label. #04 helper and #06 error are static; #06 always announces invalid even with no state. #02/#13/#14 lack required validation for empty placeholders. #13/#14 labels are fixed-position, not value/focus-aware. #15's custom Radix select has an empty content container and no options, so it is not selectable. Source inference only; no runtime checks.

Next exact cursor: slider-01.

## Slider examples 1, 3–7, 10, 11, 20, 22, 265

All 11 slider sources were read and fingerprinted; the use-slider-with-input helper for #265 was read too. Variants include thumb styling, scale labels/ticks, tooltip, dual range, vertical orientation, increment buttons, and a price histogram with fields. Most are uncontrolled default-value examples with no bound product state. #03/#11 initial values do not align to step 10. #20 uses defaultValue while buttons update a signal, risking thumb desynchronization; it also labels a single slider “Dual range slider.” #265's helper has validation/clamping, but its input handler only updates draft strings and never calls validateAndUpdateValue, so typed edits do not affect the slider/count; both fields say minimum price and Show items is inert. Source inference only; no live checks.

Next exact cursor: stepper-01.

## Stepper examples 1, 5, 7, 10, 14–17

All eight stepper sources were read and fingerprinted. Variants cover horizontal/vertical numbering, titles, descriptions, separators and Previous/Next controls. Most roots use a fixed value=1 or 2 despite triggers; some declare unused signals/handlers, so app-level progression is not consistently controlled. #05 and #15 allow Next at the final valid step and can advance out of range; #05 also simulates a one-second loading step. No step-specific content or actual workflow is included. Source inference only; no runtime checks.

Next exact cursor: switch-01.

## Switch examples 1–14

All 14 switch sources were read and fingerprinted. Variants cover size/shape/color, disabled and prechecked states, Sun/Moon theme controls, animated icon/text tracks, and descriptive settings cards with logos. Only #07–10 visibly bind a switch state signal; #08’s adjacent clickable labels are spans and pointer-only, #11 binds a signal without updating it, and #12–14 declare no functional setting state. No example changes or persists an actual Flozio preference. #11 has malformed min-w-78flex classes. #14 reuses fixed SVG IDs that can collide when duplicated. Source inference only; no runtime checks.

Next exact cursor: table-01.

## Table examples 1, 3, 9, 11, 12, 14, 17, 18

All eight table sources were read and fingerprinted. They range from static account/key-value tables to browser comparison, remote TanStack tables with row selection, sorting/resizing, expandable notes, and paginated results. Table 01/03 footer says $2,500 while listed balances total $1,500. Table 11 has undated browser/version claims. Table 12/18 selection controls call selection methods but table configuration omits row-selection state/model setup. Table 14/17/18 fetch remote JSON without loading/error handling; table17 expander label stringifies the whole row object. Table18 duplicates fetched rows and renders cell strings through innerHTML (Angular sanitizer still applies). These examples do not represent Flozio data. Source inference only; no live verification.

Next exact cursor: tab-01.

## Tab examples 1, 4, 6–8, 17–19

All eight tab sources were read and fingerprinted. The set includes basic/underline/raised/joined horizontal tabs, icon/badge tabs and three vertical-list treatments. All use fixed default tab-1 and generic placeholder panels; badge count/new state in #08 is static. #19 looks like navigation but changes only in-page tab content, not routes. Source inference only; no live verification.

Next exact cursor: textarea-59.

## Textarea examples 59, 67, 68, 77

All four textarea sources were read and fingerprinted. They cover basic/disabled fields, a Send-button arrangement, and JavaScript auto-growth. #68's “left button” is actually below the field and has no handler; #77 measures height on input only, sets no maximum by default, and parses computed line-height as an integer (which can fail if it resolves to normal). No live checks.

Next exact cursor: tooltip-01.

## Tooltip examples 1–3, 7

All four tooltip sources were read and fingerprinted. #01–03 are immediate compact tooltip variants (default, dark and arrow) attached to already labeled buttons with generic duplicate copy. #07 arranges four camera-pan icon buttons and directional tooltips/shortcut hints; buttons have no handlers, so the promised controls do not work. Shortcut glyphs appear mojibaked. Source inference only; no runtime checks.

Next exact cursor: file-upload-01.

## File-upload examples 1–5, 13 and shared helper

All six file-upload examples and the shared useFileUpload helper were read and fingerprinted. Variants include avatar picker/preview, circular and large drop zones, 5 MiB image validation, and a multi-file queue with simulated progress. Helper details: validates MIME/extension and size, creates object URLs, and exposes drag/drop/picker actions; removing a file does not revoke its object URL. #02 nests remove button inside upload button; #03/#04 assign role=button to drop surfaces without keyboard focus/activation. #13 accepts images but includes ZIP/audio initial fixtures, removes the first file regardless of clicked row, and progress timers are not cancelled because the helper ignores the cleanup callback returned by onFilesAdded. Its progress is simulated, not an upload. Source inference only; no runtime checks.

Next exact cursor: calendar-01.

## Calendar example 01 and package-only calendar source

Read the example and package-only calendar-rac implementation. It renders a bordered month grid with weekday labels, month navigation, today/selected marking and dimmed outside dates. It initializes to today in the visitor's local timezone. The wrapper delegates to Radix NG calendar primitives and accepts fixedWeeks/value through its host directive, but the demo only one-way binds [value] and stores no selection change. The implementation exists in packages/components/calendar-rac but is not a published registry:ui item at this revision; it is nevertheless used by this example. Source inference only.

Next exact example cursor: cropper-00. Package-only component cursor: cropper.

## Cropper examples 00–02, 10 and package-only primitive

All four cropper examples and the package-only cropper wrapper were read and fingerprinted. #00 is an image-upload/crop modal with zoom and canvas JPEG output; #01/#02 are interactive crop areas without save/output handling (02 fixes 16:9); #10 generates a cropped preview blob. The wrapper delegates image transforms, crop geometry, zoom and keyboard behavior to Radix NG and exposes crop/zoom events. #00's Cancel arrow is inert, and its canvas path depends on remote CORS. Both cropper examples that create blob URLs have incomplete cleanup registration (Angular effect callback is returned, not registered). Shared file-upload helper also leaks preview URLs on removal. Source inference only; no live checks.

Published example coverage: 175/175. Package-only components reviewed: 2/3. Exact next package-only cursor: collapsible.

## Package-only component review completed

All three source-present but registry-ui-absent wrappers (calendar-rac, collapsible and cropper) were read and described in package-only-component-reviews.md. They remain excluded from the 25 published shared-component count; published examples that use them are included in the 175 example reviews.

Source goal complete: 25/25 shared registry components, 175/175 examples, 3/3 package-only source wrappers. Live-verified: 0.
