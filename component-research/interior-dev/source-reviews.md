# Interior.dev source reviews

Pinned source: `be95b4e59d600c0052751f41b92a359127663fb9`. Source-reviewed means the full hook and styled export were read; no live preview claimed.

## accordion

Accessible single/multiple accordion whose headless hook manages state, keyboard roving among headers and ARIA props; styled component measures content height and animates disclosure/chevron. useAccordion handles toggle, optional non-collapsible single mode, ArrowUp/Down wrapping, Home/End focus movement, aria-expanded/controls and region/labelledby props. useAutoHeight measures panel with isomorphic layout effect and ResizeObserver; disclosure spring stiffness480/damping40/mass.6. Chevron spring stiffness700/damping46/mass.5. Content fades in .18s/out .14s. Inert and aria-hidden on closed panel. useReducedMotion makes disclosure/fade/chevron transitions instant. Single mode allows one open at once and collapsible defaults true; multiple mode permits several. Headless useAccordion hook returns state/isOpen/toggle/headerProps/panelProps; styled Accordion composes same hook and AccordionRow. Controlled open/onOpenChange and uncontrolled defaultOpen both available. Items may add meta. Limits: No disabled item support; stale IDs can remain in uncontrolled open state if item records disappear, and changing type from multiple to single after mount does not normalize current state. Cached header binder map retains IDs after item removal though node refs are cleared. Closed panel inert is applied in effect, so initial pre-effect focusability depends on browser timing. Panels taller than 220px scroll internally. No source-provided variants beyond hook/styled composition and single/multiple behavior. Likely Flozio fit: Strong for FAQs, settings groups, and progressive disclosure where content should remain in the page. Use the headless hook if Flozio needs custom styling; keep native button/heading/ARIA and reduced motion. Tune max panel height for content density and reconcile item changes in controlled data.

## blur-up-image

A responsive image wrapper displays an optional blurred placeholder, then fades/deblurs/scales the real image into place after load and decode; cached images reveal instantly. The hook listens for image load/error, waits for decode when supported, detects cached completion, cleans listeners and guards late callbacks. Cached/reduced-motion paths skip blur/scale travel; normal path .65s. Hook returns readiness; styled component adds blurred placeholder and error glyph. Source edge: omitted src leaves loading/aria-busy indefinitely. See catalog for props and limits. No live render performed.

## collapsible-banner

A compact notice card can fold its description/children/action under a title row, then be dismissed with an announced confirmation; the hook additionally exposes restore. Hook supports open/folded/dismissed, controlled/default state, callbacks and restore; styled title toggles, Escape folds, close dismisses and a polite status announces. Body is inert folded and reduced-motion transitions are instant. Limits: dismissed card has no UI restore affordance; hook can restore externally; dismissed body is not inert. See catalog. No live render performed.

## command-palette

Pinned source: `components/interior/command-palette.tsx`, SHA-256 `c9b0021188e469c30f30eb3e1c15696d5ad853642db2f8fe6ae8f77cc3596b22`. Fully reviewed headless and styled exports. The scorer performs subsequence matching over labels/keywords and the component supports keyboard and pointer selection, optional portal overlay, outside dismissal, scroll lock, live result counts, and reduced-motion-aware transitions. Limits and adoption context are in the catalog analysis. No live preview performed.

## context-menu

Pinned source: `components/interior/context-menu.tsx`, SHA-256 `948a2a2843898b03a0d36509fb1098d6b50d9dfb9c9ce9e4b69af355cb98884d`. Fully reviewed headless and styled exports: right-click, keyboard opening, touch/pen long-press, bounded placement, roving/typeahead navigation, dismissal, focus, and callback behavior. Limits and Flozio fit are in the catalog analysis. No live preview performed.


## drawer

Pinned source: `components/interior/drawer.tsx`, SHA-256 `5edc07e72e4610ead30abc9b14fefaedf8019deba1bcdeba41e2673fc29dccf3`. Read full headless and styled exports, including viewport/parent modes, focus and modal lifecycle, drag threshold, reduced motion and limitations. Source-based review only; no live preview.


## dropdown

Pinned source: `components/interior/dropdown.tsx`, SHA-256 `f937fb38b4dc40b5c3d88165fc674e362f4c0b402feb4e462456a39764ca2b93`. Fully reviewed hook and styled listbox, including controlled/uncontrolled values, keyboard/typeahead behavior, active/selected motion, and identified empty-state/Tab limitations. Source review only; no live preview.


## expanding-search

Pinned source: `components/interior/expanding-search.tsx`, SHA-256 `b611f91f566307bb15d12466e29a42945bb7d22fb78f1c4fe7d61e6cc90730a3`. Reviewed complete hook and styled implementation, query debounce/flush, controlled state, focus and blur behavior, responsive measurement, live results, and reduced-motion variants. Source review only; no live preview.


## filter-grid

Pinned source: `components/interior/filter-grid.tsx`, SHA-256 `ee43cd5745df2367ddb9a2dab55f2ce94536a9b362d03d6762aa8e6d396b14c2`. Reviewed complete hook and styled generic grid, predicate counts, roving radio navigation, exit-focus recovery, grid sizing and animation variants. Source review only; no live preview.


## floating-label

Pinned source: `components/interior/floating-label.tsx`, SHA-256 `ae6db66c15a14ecf9a9b606d17bbc30c4e576f2f7f332f3c65f9bb40d98f15c4`. Reviewed complete headless and styled input, value tracking, focus/disabled behavior, label spring, callbacks, constraints and accessible hint/count treatment. Source review only; no live preview.


## hold-to-confirm

Pinned source: `components/interior/hold-to-confirm.tsx`, SHA-256 `f6f4472954fef985f16a11b9aaec4be59a71b203fd71c2fe4842d637c6ac147a`. Fully reviewed headless timer/cancellation logic, pointer and keyboard activation, abort/commit callbacks, progress sweep, reduced-motion branch, haptics, reset behavior and accessibility tree. Source review only; no live preview.


## icon-morph

Pinned source: `components/interior/icon-morph.tsx`, SHA-256 `2debead252da7551a1773b2e42b1f583c4764aa6a0617806138995781550a2b1`. Reviewed all built-in presets, custom path normalization, controlled state, semantics, SVG animation and reduced-motion behavior. Source review only; no live preview.


## inline-validation

Pinned source: `components/interior/inline-validation.tsx`, SHA-256 `7cfd26aa5cc2aef85f96fc3320de6b7575319bac86a40656c0d6b4bee5ab603b`. Reviewed complete sync validation state machine, debounce/error timing, commit/reset, prop dependencies, ARIA and motion paths. Source review only; no live preview.


## loading-button

Pinned source: `components/interior/loading-button.tsx`, SHA-256 `204ea287294cb28de76c0a7fce5c83b5de9d798b9d8994439c075c662da5a22c`. Reviewed promise handling, duplicate-run protection, stale-result/reset cleanup, error callbacks, accessible state, reduced-motion spinner and visual faces. Source review only; no live preview.


## like-burst

Reviewed full pinned source and optimistic persistence, abort, rollback, callback, animation, and ARIA paths. SHA-256 `ec8118bf86546614bfce0acaa424df537a30ab87ff66af483465844524f290e3`. Source-only, no live preview.


## live-activity

Reviewed full controller and renderer, including lifecycle, progress, peeking and expansion triggers, dismissal/focus behavior, accessibility announcements, responsive measurement and motion. SHA-256 `1c61c694e69c67076977e13816f42b14b817f5cdc4907727463a062c339c7305`. Source-only; no live preview.


## load-more

Reviewed complete hook and view: IntersectionObserver setup, root options, auto-load cap/reset, busy/end/error/manual retry lifecycle, unmount guard, labels and accessibility/motion. SHA-256 `63123fd91950853760551973a813f00ff3f23e5c24f0157fc819dffbd8a17150`. Source-only; no live preview.


## logo-marquee

Reviewed complete hook and renderer: sizing/copies, RAF motion, viewport gating, hover/focus pause and reveal, reduced-motion mode, duplicate ARIA and item forms. SHA-256 `011a99f6edeca9cb5cdc2065511ffd8d5a9eb8ad79360a64bf9b858df6dce19c`. Source-only; no live preview.


## long-press

Reviewed full hook and button: press timing, pointer/key activation, movement/cancel/visibility handling, haptics, completion/reset, reduced motion and accessible instruction. SHA-256 `726ce952a7350ed8b479756bbf9f937c1973ed0abba8a1735d830ce345fd8661`. Source-only; no live preview.


## modal

Reviewed full hook and view: portal, focus lifecycle/trap, inert background, nested escape/scroll behavior, backdrop dismissal, sizing, labels and motion. SHA-256 `4ea9cad96c2685dcc4e24c31b04753a2890cbeaca74779d39bd4744551e01c0e`. Source-only; no live preview.


## new-items-pill

Reviewed hook and pill, including top/bottom pin detection, append behavior, reading-position preservation, jump/focus/scroll, label cap and delayed announcement. SHA-256 `ad608bdc4067d61d32de1c1328954478dcf52b516f1f9d378e844fa946181b63`. Source-only; no live preview.


## otp-input

Reviewed complete hook and styled OTP cells: sanitization, paste/keyboard distribution, focus management, completion callback timing, length/mode changes, status/focus behavior and reduced-motion visuals. SHA-256 `63c469181b3e322c48d5b673b7d41ce66d089582d764e0986e17604466b7dc56`. Source-only; no live preview.


## pagination

Reviewed range algorithm, state control/clamping, direction, animated slots, boundary semantics and live announcement. SHA-256 `dcd773ba6f3fca544d528649fd835451c3657967b5a790385d2bd952d520af7d`. Source-only; no live preview.


## password-strength

Reviewed rule scoring/pattern heuristics, custom rule/label behavior, announcement timing, accessible meter and animated requirement list. SHA-256 `083c8c53bb01388c4efd2b3e6201c474c0ffb8c3bb67da5934b49ce8667e966e`. Source-only; no live preview.


## copy-button

Reviewed clipboard hook and visual button, including API/fallback selection behavior, error/null cases, timeout, status animation and ARIA. SHA-256 `909f649e6c364000a4c2cfa0a602b049d02e5be004632b30847e554cef6cac13`. Source-only; no live preview.


## hide-on-scroll

Reviewed full hook and wrapper: scroll thresholds/direction, top/pin handling, target setup, RAF/resize observation, focus pinning, visual layout and reduced-motion. SHA-256 `eeae80262a4bf245240693dd9bb30802e8fc41010c6bc99694c89594c2670a11`. Source-only; no live preview.


## lightbox

Reviewed full zoom/pan hook and portal Stage: pointer-centered wheel, drag limits, keys/double-click, dismiss rules, focus/scroll lock, origin transition, zoom status and image limitations. SHA-256 `4cfffe45e6e8dfdaab9fe6f1a5f67f06ef52f52790ef12ec310b77a87a3eb8fd`. Source-only; no live preview.


## poll-results

Reviewed hook and UI: count/share/winner math, controlled voting, result reveal, fill/tick timing, delayed announcement and edge cases. SHA-256 `25df8a7380623fdabf06fb119f98d18185b02dac46be8234b3710b067afb1bea`. Source-only; no live preview.


## popover

Reviewed positioning hook and component: geometry, side flip/clamp, arrow, resize/scroll scheduling, focus, outside/Escape/blur dismissal and transitions. SHA-256 `440a8f42027bbbb53515c8bd4debff236db6a8c1886a7db836dec9050affcf3e`. Source-only; no live preview.


## presence-avatars

Reviewed ordering/count hook and UI, including image fallback, overflow action, summary/live announcement, geometry and motion. SHA-256 `3fed8e9c4740b385a2aec1073892da2cd08d01620b25e79e58dacced14ce8dd4`. Source-only; no live preview.


## press-depth

Reviewed hook and button: pointer ID/tracking/re-entry, keyboard press, callbacks, origin tilt math, layered depth and reduced motion. SHA-256 `c541742a65bed30f9ae6e085edcd87fa1baf73ff49770fd7fea527f3c999f49e`. Source-only; no live preview.


## progress-bar

Reviewed determinate/indeterminate logic, value/max/ARIA math, labels, live completion status, fill/sweep motion and reduced-motion behavior. SHA-256 `ef57be7f15465ea3d84644c65a13987ef82fae52849980ac5ecca77ff05899ea`. Source-only; no live preview.


## reading-progress

Reviewed hook and renderer: target/scroller/document progress geometry, quantization, resize/scroll observers, time estimate math, ARIA and completion motion. SHA-256 `1dd8ece7e3a556fc477182b7d552ce5ea26295d41d6e24b3364b2e0087a7a2d7`. Source-only; no live preview.


## reorder-list

Reviewed hook and generic list, including keyboard grab/move/drop/cancel snapshot, pointer Reorder callbacks, commit semantics, stable IDs, disabled behavior and live announcements. SHA-256 `56e1a353f6f05819ce08f651e3cbc2410c93ab8b281d638c38397462a9582f1e`. Source-only; no live preview.


## ripple

Reviewed headless pulse engine and button: pointer/key triggers, corner-cover size, concurrent cap, hold/minimum visibility/fade timers, cleanup and reduced-motion behavior. SHA-256 `474c6080703baf70115da11c18b27ea00cf1c6711e3c5be3bae977a7ee635692`. Source-only; no live preview.


## scroll-spy

Reviewed active-section measurement, root/window scrolling, jump geometry, scroll lock/cancel, focus behavior, anchor handling and announcements. SHA-256 `1ec84464a6048a4dc0ff3a252951da0508418ad617329022965e7cd8123e1bb0`. Source-only; no live preview.


## segmented-control

Reviewed complete source and all actual variants. The file has no headless hook; it implements controlled/default selection, radio keyboard movement, disabled options and animated active mask itself. SHA-256 `b44fd3a988b76a30c7100faf98dbca58eaefc7781639ae268c11d7f54c2bf43f`. Source-only; no live preview.


## show-more

Reviewed headless measurement and styled disclosure: line/full-height calculation, resize observation, max-cap scrolling, button/control states, scroll reset, and hidden descendant accessibility. SHA-256 `30fbf9a18c78fa81399148a8f404a1d1be6eb52105c175561c7bb4a53b4cc37d`. Source-only; no live preview.


## skeleton-swap

Reviewed hook and renderer: delayed appearance/minimum visibility timers, fast-load cleanup, fixed reserve, custom/default skeleton, scroll detection, ARIA and reduced-motion swap. SHA-256 `5437a2fbec2aa5e7f3254a276577895269f83246977502a6a212a0826ebe7086`. Source-only; no live preview.


## slider-detents

Reviewed full controlled hook/component: pointer mapping/snap/detents, keyboard adjustments, controlled emissions, haptics, ARIA and track/knob motion. SHA-256 `511da120af711ea229a128a7d2ac64a5637bb60d3139e4b4bae6c3cde170b39f`. Source-only; no live preview.


## snap-carousel

Reviewed hook and styled viewport: width/gap measurement, momentum/flick projection, edge bounce, controls/dots, inert slide semantics, peeking, and zero-slide limitation. SHA-256 `134f01aae958a97a3c97759c82f5761bb3839ab722387968486fdce69897fd20`. Source-only; no live preview.


## sortable-table

Reviewed sort model and table: comparator/tie/empty handling, toggle cycle, row motion/stagger, marked-row mode, ARIA roles and live announcement. SHA-256 `32f32ac9f0e586cee5dc1a681c87462a833ba51e755faca91b89c7b0947774ec`. Source-only; no live preview.


## sticky-header

Reviewed scroll hook and panel: internal scroll range, condensed threshold, title/plate transforms, slots and reduced motion. SHA-256 `5a8bd7d740148d0875ed10d0d4638f114ca7f2834d2bfb69de425a607ee8b96e`. Source-only; no live preview.


## streaming-text

Reviewed hook and renderer: char tokenizer/rate, RAF timing, status/control lifecycle, reset/replay, accessibility and reduced-motion completion. SHA-256 `5858dd357ff6c203d23317c438446a84f6ab474157aa289b7b5d03f5f2d83023`. Source-only; no live preview.


## swipe-deck

Reviewed hook and deck renderer: state/callback/undo flow, drag threshold/flick, intent preview, stacking/exit/re-entry, keyboard and reduced-motion behavior. SHA-256 `62029704f5f5ee2bae0c5dfbf2ca48e86d46da5e5569f9106ef75b8300abf72c`. Source-only; no live preview.


## tabs

Reviewed full hook/component: state and activation modes, keyboard focus, disabled/fallback edge cases, indicator measurement, panel mounting and ARIA references. SHA-256 `53542b1779cab5f70cc74b7eb1e77835372f9465ae8ae54fd40d667c5f34f72e`. Source-only; no live preview.


## tag-input

Reviewed hook and chip UI: separator parsing, paste batches, duplicate/limit/validator flow, IME/keyboard delete navigation, focus behavior, announcements and animation. SHA-256 `8891f34b76bbc20bd615101872f3f040514bf889eb07434074b8e55d7ac8e08e`. Source-only; no live preview.


## task-steps

Reviewed pure status hook and renderer: index/error derivation, active spinner/shimmer, completion/meta, delayed/immediate live announcements and reduced-motion coverage. SHA-256 `6170cb7db78907dc8faff49bfd5443beb53c94f6e2849c8b7048e8e0ff89e567`. Source-only; no live preview.


## text-reveal

Reviewed hook and renderer: segmentation/whitespace, in-view gating/replay, stagger duration, complete screen-reader string and reduced-motion path. SHA-256 `52cb3aa2ad494bfe4b20a27100db8205be454c227dd706f4770df08ccae21eaa`. Source-only; no live preview.

## tooltip-group

Reviewed hook and styled tooltip/group behavior: delay store, warm/skip transitions, pointer/focus/Escape dismissal, group reset on blur/hidden document, event chaining and reduced-motion layout morph. SHA-256 `92c6dea9ac216942529ad67992ecef7bd2794ca9b8aa865fbc1cdab052744f16`. Source-only; no live preview.

## tree-view

Reviewed flattening, controlled expansion/selection, roving focus, arrow/Home/End and one-character typeahead, recursive row rendering, ARIA tree roles, metadata and reduced-motion disclosure. Noted unique-ID and large-tree rendering constraints. SHA-256 `91026b1b0c42c2067bb48144de8d7e47142c1149b94fb2399b4c53d58bbe1b31`. Source-only; no live preview.

## typing-indicator

Reviewed presence hook (ping expiry, 900ms minimum visibility, clear/send/reset and timers) and presentation (three-dot 1.25s wave, typist label, send transition, delayed live announcement and reduced motion). SHA-256 `98d8eca66d5fb18b8fff8992fb1b2f3fec411ae72d0d6683c4a801b6db96c720`. Source-only; no live preview.

## value-flash

Reviewed generic comparator hook, direction and hold timer, numeric renderer, value roll/tint/glyph, formatting and delayed live announcement. SHA-256 `9758bfbacd2eb73c44b619044495988d0eff7cba071d74ae28f3ed1ac3029010`. Source-only; no live preview.

## wizard-steps

Reviewed controlled/uncontrolled index, clamping, furthest-step access, callbacks, focus restoration, animated rail/panel, keyboard controls and externally controlled completion flag. SHA-256 `82bba1df775b9b528c270d6f7f1ca6bab590fe5367d02dea82fc44b45aff14ad`. Source-only; no live preview.