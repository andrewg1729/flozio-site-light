# Animate UI source review

Pinned upstream: RMahammad/animate-ui, revision dec9850cf8684250d4c289af3e4b3865707ce986. Repository license: MIT + Commons Clause; commercial product use is allowed, while selling or redistributing components in original form is restricted. Review is from local pinned source and official docs; no live runtime check. React/Motion and Vue/Motion Vue are separate public flavors. The complete per-item source paths, hashes, props, examples and item notes are indexed in the catalog files.

## Coverage and exact comparisons

- 66 React CLI primitive adapter records: 62 installable exports across Radix UI, Base UI and React Aria, plus three documented preview helpers and one internal support directory. Every entry has a direct implementation summary in primitive-catalog.json; behavior remains upstream-controlled where the adapter is a pass-through. This is separate from the docs primitive set below.
- 50 documented Animate UI primitives: all 50 docs records have React and Vue implementation sources hash-pinned and direct flavor comparisons recorded in docs-primitives-catalog.json. Those are effect primitives/components (for example measured height, animated groups, tooltips, dialogs and backgrounds), not a one-to-one list of the shadcn adapter exports.
- 773 React/Vue animated icon pairs: 381 Hugeicons and 392 Animate UI icons. Each React source file is now recorded beside its Vue counterpart. All 773 have the same viewBox and an exactly canonicalized animation-variant object (AST comparison, including keyframes, times, transitions and named path constants). 770 pairs use identical literal SVG path data; Folder, Mail and Mail Open use matching named open/close path constants. Both flavors use the library shared icon wrapper for 28px default size, pass-through SVG attributes, context/standalone triggers, hover/tap/in-view activation, loops/delay/speed and reduced-motion handling. The wrappers are separately implemented in React and Vue; item-specific drawings and motion variants match.
- 14 non-icon Vue registry entries (nine animated backgrounds, four button families and Page Transition) have direct React/Vue source comparisons recorded in vue-catalog.json; the 773 icon pairs are separately compared.

## Vue/React icon flavor parity

The icon components are SVG illustrations that can play one of their named motion variants; they are not all static icons. The React/Vue source drawings, named animation variants, durations, easing and keyframe order match across each of the 773 pairs. Common triggers are explicit animate, hover, tap and in-view, with optional looping, delay, speed and initial/persist behavior supplied by IconWrapper. The SVG receives caller props and a default size of 28px. React and Vue use their matching Motion runtime and framework wrapper for event/lifecycle/context handling. Three geometry files use state names instead of literal path attributes: Folder morphs a closed/open front, Mail morphs body and flap, and Mail Open morphs the envelope back to closed; their named path strings and animation objects match across frameworks.

This establishes cross-framework source equivalence for the paired icon shapes and animation definitions. It is not a live-render claim. Searchable icon names, descriptions, categories and keywords remain on each Vue catalog record. Exact React source path and SHA, path comparison, animation comparison and this section reference are attached to each record.

## Direct React/Vue component pairs

The following 14 non-icon pairs were compared by reading the pinned React registry implementation, Vue registry implementation, docs/API and related shared primitives. Both code paths and the React source checksum are recorded on each Vue record. These notes distinguish actual implementation from claims made in prose.

### Backgrounds

- **Bubble:** five radial-color blobs use an SVG goo filter, different 20?40 second drift/orbit loops, and optional sixth spring-following bubble. Both flavors gate loops on in-view, visible tab and reduced motion. Both listen only to mousemove for the follower. Docs claim tap movement on touch, but neither source shows a touch/pointer handler for this behavior.
- **Fireworks:** same canvas rocket/particle simulation, randomized launches scaled by population, click-to-launch, resize-aware canvas capped at 2? DPR and hidden/offscreen pause. Reduced motion draws three still bursts. Frame-stepped physics means effective speed varies with refresh rate in both.
- **Glyph:** same WebGL grid of changing monospace characters, drifting glows, pointer trail and click waves. React/Vue use pointer movement/down, shared color defaults and reduced-motion/view/page gates; interaction has no keyboard path.
- **Gradient:** matching blue/purple/pink background-position loop, one 15 second round trip, paused outside viewport/when hidden, static under reduced motion.
- **Gravity Stars:** matching canvas particle drift/wrap/glow and pointer force, currentColor, responsive resize and still reduced-motion frame. Physics advances per frame, so 120Hz hardware changes effective speed.
- **Hexagon:** matching ResizeObserver-sized honeycomb with default 75px cells and 3px gutters. Hover light turns on immediately and fades back over 1s; no looping motion and no persistent tap interaction.
- **Hole:** matching canvas ring/particle tunnel and five-second aurora; responsive DPR sizing, view/page pause, reduced-motion static composition and no input action.
- **Stars:** matching three upward-moving star layers and spring parallax. Both source flavors use mousemove only; docs say tap moves the sky, which is not implemented by the source handler. Defaults are speed 50 seconds, factor .05, white stars, spring 50/20 and pointer events enabled.
- **Topography:** matching noise contour field, emphasized every fifth line, rise-in, pointer-following peak and pointer-down wave; WebGL with Canvas 2D fallback and reduced-motion interaction suppression. Uses pointer events in both frameworks.

### Buttons and route transition

- **Flip Button:** front/back faces occupy one grid cell and rotate on X/Y according to top/bottom/left/right; hover swaps faces and press scales. Reduced motion removes rotation/offset but preserves opacity swap. React forwards arbitrary motion props to root/faces. Vue SFCs declare selected props but do not explicitly bind arbitrary fallthrough attributes, so aria/event/style forwarding should be checked when integrating.
- **GitHub Stars Button:** shares a GitHubStars primitive for caller-supplied count or a GitHub API fetch, triggered in view; number counts up and the star/particle layers animate. Both wrappers support the same repository, value, delay, visibility, variant and size controls. Vue defaults delay to 0; React delegates its undefined default to the primitive. Vue explicitly forwards arbitrary attrs.
- **Liquid Button:** gradient fill rises from bottom using CSS custom properties; hover fill and optional hover scale, press scale; reduced motion removes scale but retains color fill. Vue exposes only declared props/class and does not explicitly bind arbitrary attrs or caller style; React spreads button props and merges style.
- **Theme Toggler:** externally controlled light/dark/system cycle; icon swap uses popLayout and opacity/blur/scale with optional rotation. Both wait a frame after mount, call setTheme after consumer click unless prevented, and remove rotation under reduced motion while keeping fade. Vue explicitly forwards attrs and click listeners.
- **Page Transition:** effect family includes fade/slide/push/zoom/iris/wipe/bands/stack/flow/chop/random, with navigation-origin aware effects and fade-only reduced motion. React is Next App Router pathname-specific; Vue has Vue Router/Nuxt helpers and its own AnimateView integration, so their route APIs are framework-specific rather than interchangeable.

Flozio fits, motion, props and limitations for every pair are stored as structured flavorComparison data on the corresponding vue-catalog.json records. The 50 docs records also link both flavor docs, examples, implementation imports and asset references; missing local image examples are recorded in docs-primitives-catalog.json. All 14 direct pairs and all 50 docs source comparisons are complete. No live-render check was run.


## V1 source review: Animate UI components

These records are separate from the current V2 registry and use the same pinned repository revision. The V1 evidence ledger is [v1-catalog.json](v1-catalog.json). Source review coverage: 73/73 component docs, 81/81 primitives, 260/260 icon records (259 glyphs plus shared icon support), 159/159 demos, 5/5 hooks and 1/1 helper. All 579 source and 579 registry hashes match; external and registry dependencies resolve; no missing files or paid/unreleased/stale/unavailable entries were found in the published V1 inventory. One overview page is excluded as not a component. Live verification remains 0.

- **Avatar Group** ? the wrapper makes caller-provided avatars a 48px-high overlapping strip, defaults inverted stacking, and lifts the hovered or tapped avatar by -30% with a 300/17 spring. Tooltip labels appear through the shared tooltip primitive; wrapper defaults the tooltip above the avatar with a 25px offset and zero delays. Good for a real team/member strip; caller supplies images/fallbacks and meaningful accessible labels. Hover and tap are source-declared.
- **Code** ? composition of a provider-backed code string, optional header/icon/copy button, and Shiki-highlighted code block. Typing is opt-in (writing=false by default), reveals Unicode code points across duration (default 5s) after delay, starts only in view, scrolls as it writes, and calls progress/done callbacks. Shiki is dynamically imported and invoked as visible text grows. Suitable for a product walkthrough or truthful code/config example; avoid long snippets due repeated highlighting/timers.
- **Code Tabs** ? language/variant keyed code snippets with a tab highlight, eager async Shiki highlighting, theme-aware colors and optional copy (default on). Initial selected tab follows controlled value/default/first key, but local state is not synchronized if value changes after mount. Useful for real integration examples with a few short variants; high variant/code counts multiply eager highlighting work.
- **Cursor** ? bundled filled SVG cursor scales/fades into pointer position, optionally followed by a label on a spring. Global mode tracks the window; local mode tracks the provider parent and sets it to position: relative when static. Hides the native cursor while active. Pointer-driven desktop demo affordance; touch-only interaction and reduced-motion alternatives are not supplied, so restrict use to optional interactive previews.
- **GitHub Stars Wheel** ? masks a scrolling number with top/bottom fades, rounds repo stars to the nearest step (100 default), and shows particles at completion. Fetches public GitHub API after a configurable delay. Source defect: when both value and username/repo are supplied, the effect exits before clearing isLoading, leaving the wheel hidden. With value alone it still tries to fetch undefined/undefined. Reject for Flozio proof/marketing because it presents third-party popularity and has network/rate-limit and source-state risks.
- **Tabs** ? styled segmented tab list with a moving active highlight and panel composition over the Animate tabs primitive. Root/list/trigger/content APIs are re-exported; tab values and panel content are caller-owned. Appropriate for switching among a few related views within a real Flozio workflow. The wrapper itself doesn't promise height-transitioning panels.
- **Tooltip** ? primary-colored bubble with arrow and layout-aware content; mouse enter/focus opens and mouse leave/blur closes in the primitive, with motion scale/opacity/placement and configurable delay/side/alignment. Wrapper defaults open delay to 0 and side offset to 10px. Conditional fit for short supplemental labels; essential instructions must remain visible and touch discovery is not a reliable primary path.

### V1 license scope

The pinned repository LICENSE.md is MIT plus the Commons Clause: commercial use inside an application/product is permitted, while selling or redistributing the components in original form, alone or bundled, is restricted. Include the copyright and permission notice in copies/substantial portions. This is stricter than describing the source simply as MIT; see the pinned [license](../../.component-lab-cache/animate-ui-source/LICENSE.md).

- **Radix Accordion** ? the V1 wrapper styles compact disclosure rows, rotates a Chevron, and delegates state/keyboard behavior to Radix. Its local primitive mirrors controlled or uncontrolled values into item context and animates forced-mounted panel height, opacity, mask and vertical offset (350ms easeInOut); caller may keep content rendered. Good for FAQs or secondary detail, with labels and panel text supplied by Flozio.
- **Radix Alert Dialog** ? semantic confirmation modal with action/cancel slots, focus handling and Escape forwarded to Radix. Overlay fades and deblurs over 200ms; panel flips in 3D from a configurable edge, scales from .8 and springs to rest (150/25). Use for consequential confirmation only; no reduced-motion branch is specified.
- **Radix Checkbox** ? Radix form state/keyboard semantics with default/accent surface and three sizes. Motion scales on hover/tap; checked path draws over 200ms after a 200ms delay, while indeterminate draws a horizontal stroke. Caller owns label and truthful aggregate state.
- **Radix Dialog** ? compound modal with portal, backdrop, panel and semantic title/description/close slots. Radix supplies modal focus/escape/outside behavior; Motion applies a blurred fade overlay and configurable directional perspective flip/scale panel spring. Suitable for focused forms/tasks; caller owns responsive panel sizing and close path.

- **Radix Dropdown Menu** ? compound keyboard menu with action/destructive rows, checkbox/radio state, nested submenus and shortcut text. Radix manages semantics/focus; V1 adds scale/opacity entrance and animated selected markers; submenu arrow rotates. Strong for compact, real contextual actions; don't overload it with long forms.
- **Radix Files** ? nested folder/file presentation with expandable folders, shared selection/hover highlight and icon transitions. Folder state is a caller-managed id set; icons scale/fade over 150ms. Conditional fit for resource selection/navigation; this is not filesystem persistence or a full accessible treeview model.
- **Radix Hover Card** ? portal preview around a link/trigger with pointer/focus delays, arrow and spring scale/fade (300/25). Useful for concise contextual previews when information is already available; touch discoverability and long content are weak fits.
- **Radix Popover** ? click/trigger-anchored portal panel with Radix open/focus/placement behavior and Motion scale/fade spring (300/25), plus optional arrow/close. Good for short contextual filters or controls; use a dialog for a longer task.

- **Radix Preview Link Card** ? screenshot of a linked website inside an anchored hover preview, generated through api.microlink.io unless caller supplies an image. Source preloads a 240?135 image from a mobile-emulated viewport by default and uses a 300/25 spring. Conditional fit: disclose the third-party request, provide meaningful alt text and fallback handling, or use a local image.
- **Radix Progress** ? accessible Radix root with a primary bar translated by -(100?value)% and a 100/30 spring. Value is treated as a 0?100 percentage; caller must add a label and show only progress grounded in real task state.
- **Radix Radio Group** ? single-choice Radix group with keyboard semantics and animated indicator; wrapper defaults to a vertical grid with 12px spacing. Good for a few mutually exclusive, clearly labeled settings; not for multi-select.
- **Radix Sheet** ? modal edge drawer with animated overlay/panel, side selection and header/footer/close slots. Defaults to right side, 350px edge dimension and visible close control; caller must set narrow-screen sizing/scroll behavior and accessible title.
- **Radix Sidebar** ? 811-line app-shell system with expanded/collapsed desktop modes, three visual variants, mobile Sheet presentation, menu groups/submenus, hover highlight and cookie-backed state. Defaults 16rem, 3rem icon rail, 18rem mobile; shortcut B; one-week cookie. Strong for workspace navigation, but imports workspace controls/hooks and needs adaptation.

- **Radix Switch** ? binary Radix control with spring thumb (300/25), tap state, optional icon that fades/scales, and default/accent styling. Pair it with a text label; no reduced-motion branch.
- **Radix Tabs** ? accessible Radix selection, spring-following highlight (200/25), blur/fade panel transition (.5s), and optional AutoHeight spring (200/30). Keep to a few related views.
- **Radix Toggle** ? two-state Radix button with .95 tap scale and optional active highlight. Suitable for an immediate labeled preference/action.
- **Radix Toggle Group** ? single- or multi-selection toggle buttons with shared highlight spring (200/25) and .95 tap scale. Use a short set and make selection mode clear.
- **Radix Tooltip** ? focus/pointer tooltip with arrow, portal, scale/fade and optional cursor tracking (follow spring 200/17); wrapper delay 0. Use for short secondary help only.

## V1 Base UI component wrappers

These use the pinned `@base-ui-components/react` 1.0.0-beta.4 package, not the Radix packages above; compound-part APIs differ.
- **Base Accordion** ? disclosure rows with a rotating chevron and animated panel height/opacity/mask/y (.35s easeInOut); optional keepRendered. Good for secondary detail.
- **Base Alert Dialog** ? Base UI response modal with blurred backdrop and directional perspective popup spring (150/25). Use only for consequential choices; no explicit reduced-motion branch.
- **Base Checkbox** ? default/accent checkbox in three sizes; check and indeterminate strokes draw in 200ms, with hover/tap scale. Caller supplies accessible label.
- **Base Dialog** ? portal modal with Base UI focus/dismissal and blur/fade, directional flip/scale spring. Caller owns panel sizing and content.
- **Base Files** ? folder/file display with accordion state, shared row highlight and 150ms icon transition; no file persistence or complete treeview semantics.
- **Base Menu** ? nested keyboard action menu with checkbox/radio entries, shortcuts and animated marks. Its API is distinct from Radix Dropdown Menu; keep actions concise.

- **Base Popover** ? anchored Base UI panel with optional backdrop/arrow/close and a .5?1 scale/fade spring (300/25); useful for short contextual controls, not long modal tasks.
- **Base Preview Card** ? hover/focus preview with optional pointer-follow x/y spring (200/17) and popup spring (300/25). Keep supplemental and concise; touch discovery is weak.
- **Base Preview Link Card** ? screenshot preview using Microlink unless an image is supplied; defaults 240?135, mobile viewport capture, 3? size, spring300/25. External request and lack of source fallback require consideration.
- **Base Progress** ? semantic progress fill animates width on spring100/30 and optional numeric text on 80/20; 0?100 value and accessible label are caller-owned.
- **Base Radio** ? single-choice Base UI group with springing dot (200/16) and hover/tap scale. Caller provides labels; not multi-select.

- **Base Switch** ? Base UI binary switch, animated thumb spring300/25, optional fading/scaling thumb icons; caller labels it, and no reduced-motion branch appears.
- **Base Tabs** ? Base UI Tab/Panel parts with selection highlight spring200/25, blurred panel fade .5s and optional auto-height spring200/30. Small related panels only; Base part names differ from Radix.
- **Base Toggle** ? two-state Base UI button with .95 tap scale and optional fading highlight. Use for an immediate labeled preference/action.
- **Base Toggle Group** ? Base UI single/multi toggles with a springing shared highlight (200/25) and .95 press scale. Keep the option set short and selection semantics clear.
- **Base Tooltip** ? Base UI focus/pointer hint with optional x/y cursor following, follow spring200/17, popup spring300/25 and zero wrapper delay. Short supplemental text only.

## V1 Headless UI component wrappers

Pinned dependency: `@headlessui/react` ^2.2.6.
- **Headless Accordion** ? Disclosure state/keyboard and rotating arrow; panel is motion.div but has no default animation values, so caller must provide motion props.
- **Headless Checkbox** ? accessible state, drawn check/indeterminate mark (.2s) and hover/tap scale; caller provides accessible label.
- **Headless Dialog** ? focus-managed modal with blurred overlay and directional 3D panel spring (150/25); caller owns sizing/close path.
- **Headless Popover** ? anchored accessible panel, optional backdrop/arrow and scale/fade spring (300/25); keep content compact.
- **Headless Switch** ? accessible binary control with springing thumb (300/25) and optional animated icon; caller labels it.
- **Headless Tabs** ? focus-managed tabs, highlight spring (200/25), blur/fade panel (.5s), optional auto-height spring (200/30).

## V1 animated buttons

- **Button** ? semantic Motion button with seven visual variants and four sizes; hover/tap defaults 1.05/.95, overridable.
- **Copy Button** ? writes content via navigator.clipboard, swaps copy/check icon (250ms), and resets after 3s. No permission-denied fallback and timer cleanup is absent; add production handling.
- **Flip Button** ? front/back faces rotate on hover with spring280/20 and press scaling. Keep essential copy accessible without hover.
- **GitHub Stars Button** ? in-view fetch of third-party star count, sliding number and particle completion. Reject for Flozio trust proof; V1 source repeats a value+username+repo early-return that leaves loading true.

- **Icon Button** ? square variant/size button with click-triggered particle burst. Caller supplies accessible name; particles are optional decorative feedback.
- **Liquid Button** ? CSS fill grows from a bottom line to full surface on hover; defaults delay .3s, scale 1.05/.95. Touch has no hover reveal and reduced-motion preference is not handled.
- **Ripple Button** ? click-position ripple grows/fades over .6s, removed after 600ms; hover/tap scale. `Date.now()` IDs can collide on same-millisecond rapid clicks; treat as decorative.
- **Theme Toggler** ? next-themes mode cycle with Sun/Moon/Monitor and 700ms clip-path View Transition; browser fallback sets theme directly. Requires theme-provider/global class integration; reveal lacks reduced-motion gate.

## V1 Backgrounds

- **Bubble Background** ? goo-blurred radial color fields drift/rotate over 20?40s; optional sixth blob follows mouse via spring100/20. No reduced-motion/offscreen pause.
- **Fireworks Background** ? continuous random canvas launches/bursts via timers and RAF; population1 and configurable speed/size/color ranges. No click trigger or pause; reserve for short-lived celebration states.
- **Gradient Background** ? blended color field moves through an infinite 15s easeInOut cycle. No reduced-motion/pause branch.
- **Gravity Stars** ? 75-star canvas physics defaults; mouse attract/repel and optional bounce/merge collisions, DPR capped2. Continuous loop; contain and disable when motion is unnecessary.
- **Hexagon Background** ? responsive honeycomb whose tiles change neutral color on CSS hover; no JS animation. Pointer hover is the interaction; use behind uncluttered content.
- **Hole Background** ? continuous canvas tunnel plus 5s repeating aurora/scanline layers; no input or pause/reduced-motion handling. Bounded use only.
- **Stars Background** ? three randomized star layers drift at speed multiples; optional mouse parallax defaults on. Infinite looping and random geometry; disable pointer response if needed.

## V1 Community components

- **Flip Card** ? profile front/back rotates on hover (.5s) and toggles by click on detected touch devices. Caller supplies name/image/bio/counts/links. Fixed dimensions and no keyboard flip; only use truthful profile data.
- **Management Bar** ? expanding action toolbar and SlidingNumber pagination, but current page 1/10 and labels/actions are hard-coded; reject for direct use, reuse structure only with live app state.
- **Motion Carousel** ? Embla slide snapping with active scale and spring pill dots (240/24), previous/next controls; caller supplies slide array/options and content. No autoplay source behavior.
- **Notification List** ? three hard-coded build/install/lint cards expand from a hover stack on spring300/26. Illustrative data only and hover-first interaction; requires real data/touch behavior to productize.
- **Pin List** ? caller items animate between pinned and unpinned sections via LayoutGroup. Local state copies props once and does not synchronize/persist/report changes; clicks append to pinned or prepend to unpinned.
- **Playful Todo List** ? three fixed jokey tasks; checkbox toggles local state and draws a hand-sketched strike in 1s. Demo only, with fixed SVG sizing and no generic data API.

- **Radial Intro** ? caller image tiles lift in after250ms, then arrange around the stage and orbit continuously every30s. Requires licensed/meaningful images; no pause/reduced-motion path.
- **Radial Menu** ? SVG wedge context menu with Base UI ContextMenu semantics, spring420/32 opening and .05s wedge response; callbacks provide selection. Keep option count low and verify focus/touch sizing.
- **Radial Nav** ? supplied items at explicit angles, pointer rotates on spring220/26, buttons expand 40?140px on hover/tap. Novel layout needs a conventional accessible navigation equivalent.
- **Share Button** ? expands fixed GitHub/X/Facebook icon choices with staggered spring entry; callback only, no native share or URL action. Consumer must implement real destinations and touch activation.
- **User Presence Avatar** ? six hard-coded named users/images move between online/offline groups on click, LayoutGroup spring200/25. Reject as-is for product proof; replace fixture identities/images with consented real data and persistence.

## V1 Animate primitives beyond component wrappers

- **Motion Grid** ? advances bitmap frames every200ms by default, mapping [x,y] cells to activeProps/inactiveProps. Provide validated in-bounds coordinates; interval continues independently of transition settling.
- **Pinned List** ? compound pinned/unpinned sections use LayoutGroup and layout ids; onPinnedChange reports item id but consumer owns reordering/persistence. Stable unique IDs required.
- **Scroll Progress** ? Motion useScroll for global/nested x/y progress, spring250/40/bounce0, and width/height/scaleX/scaleY output. Local mode needs the real scroller wrapped by ScrollProgressContainer.
- **Animate Slot** ? internal asChild helper turns one child into Motion-capable element, merges refs/classes/styles and gives slot props priority. Not a visible component; child must accept merged refs/handlers.
- **Spring** ? draggable child connected to viewport-fixed SVG coil spring; 8 coils, amplitude8?20, spring200/16 and dragElastic.2. Layout changes beyond resize/scroll may leave anchor stale; optional demo affordance, no reduced-motion path.

- **Radix Collapsible** ? standalone disclosure compound with Motion height/opacity/mask/y reveal (.35s), optional keepRendered, Radix controlled state.
- **Base Collapsible** ? Base UI Panel with matching animated mask/height reveal and keepRendered; hiddenUntilFound supports browser find. Pinned beta API; focus/heading remains caller-owned.

## V1 text primitives

- **Counting Number** ? spring count-up from0 by default; formatting supports explicit decimals/separator/zero padding but not locales. Text is written imperatively; no reduced-motion path.
- **Gradient Text** ? clipped gradient travels from 0/0 to500/100 over an infinite 50s linear cycle; add fallback contrast and consider motion sensitivity.
- **Highlight Text** ? background band sweeps 0?100% over2s easeInOut; default inView=false means start immediately. One-shot emphasis, no reset/reduced-motion.
- **Morphing Text** ? grapheme-aware shared-letter morph via AnimatePresence, blur/scale and spring125/25/.4; optional phrase loop/holdDelay2500. Fallback segmentation is less robust for composed emoji; changing text has no live-region handling.
- **Rolling Text** ? per-character 3D flip, .5s plus stagger, whitespace preserved and screen-reader-only original text. Stagger lengthens with copy; Array.from is not full grapheme segmentation.
- **Rotating Text** ? phrase cycles every2s, old/new text vertically exits/enters in .3s; optional view gate. Caller needs stable height and accessible announcement strategy.

- **Scrolling Number** ? masked wheel in four directions; step-based number range and spring90/30. DOM range scales with target/step; assumes nonnegative values, positive step and en-US formatting.
- **Shimmering Text** ? per-character color loop (1s) with optional wave; stagger/repeat delay scale with text length. Infinite, no reduced-motion/view pause; character splitting may break emoji.
- **Sliding Number** ? per-digit reels, count spring90/50 and reel spring200/20/.4; optional start/decimals/padding and callback. Simple decimal, not locale format; no reduced-motion branch.
- **Splitting Text** ? chars/words/manual lines stagger from x150/opacity0; .05/.2/.3s default stagger and .7s easing. Node count/reveal time grow with copy; disableAnimation is explicit.
- **Typing Text** ? string/sequence types every100ms, optional 1s hold/erase loop; cursor blinks at1s. UTF-16 substring can split emoji; no reduced-motion or aria-live policy.

## V1 Effects: reveal primitives

- **Auto Height** ? observes measured child/box dimensions and animates height on spring300/30; remeasurement accepts explicit deps. Inner wrapper can affect layout/selectors; initial measurement is zero.
- **Blur** ? 10px?0 blur on view spring200/20; optional list staggering.
- **Fade** ? opacity0?1 spring200/20; list delay increases by holdDelay.
- **Slide** ? configurable up/down/left/right 100px offset to rest, spring200/20 and optional list stagger.
- **Zoom** ? scale.5?1 spring200/20, optional in-view and list stagger.
- **Effect** ? opt-in composition of slide/fade/zoom/blur with per-effect options; defaults all off, spring200/20.
- **Theme Toggler** ? detailed behavior and next-themes/View Transition dependency are shared with the Theme Toggler Button analysis above.

These reveal primitives use `inView=false` to treat the element as immediately active; setting it true enables IntersectionObserver-based gating. None automatically checks reduced-motion.

## V1 Effects: pointer and feedback primitives

- **Click** ? document/scoped pointerup creates one of five portal effects; 400ms default; checks prefers-reduced-motion and disables itself for reduced motion.
- **Highlight** ? shared overlay follows active bounds; spring350/35, click on/hover off, 200ms exit delay. Parent mode tracks scroll; dynamic geometry may need forced bounds refresh.
- **Image Zoom** ? pointer-origin scale up to3x with fine-pointer hover/click and coarse-pointer touch; no pinch/pan and an accessible image label is caller-owned.
- **Magnetic** ? pointer attraction within120px, strength.5, spring100/10/.5; disabled for touch by default, no keyboard/reduced-motion equivalent.
- **Particles** ? six nodes radiate 30px over .8s with 50ms stagger; count drives DOM cost and no reduced-motion gate.
- **Shine** ? translucent skewed band sweeps for1200ms; always starts unless hover/tap mode is opted in; supports loop and cleans timers/RAF. No reduced-motion handling; host is clipped/positioned.
- **Tilt** ? mouse maps to ?10deg X/Y within perspective800 and spring300/25/.5; no touch/keyboard or reduced-motion alternative.

## V1 animated icon source pass

Pinned V1 registry revision `dec9850cf8684250d4c289af3e4b3865707ce986`. Shared `icons/icon` implementation reviewed: bare icons are static unless `animate`, `animateOnHover`, `animateOnTap`, or `animateOnView` is passed, or an `AnimateIcon` context supplies activation. Defaults are all triggers off, `animation="default"`, loop false, delay 0; wrapper size 28. Official gallery opts into hover. Each record below has its own source-linked review of glyph geometry, authored animation variants/targets/keyframes, Flozio contexts, dependencies, limits and evidence status. Source descriptions are not live render checks.

- **1?10, reviewed:** Accessibility, Activity, Airplay, Alarm Clock, Arrow Down/Left/Right/Up, Arrow Up Down, Audio Lines. Captured distinctive limb rotations, line draw/erase timelines, arrow morph/out behaviors, battery? none; Audio Lines has an authored infinite repeat once triggered.
- **11?20, reviewed:** Axe, Axis 3D, Badge Check, Battery Charging/Full/Low/Medium, Bell, Bell Off, Bell Ring. Recorded path-stagger draw, status-specific bar/strike reveals and the bell body/clapper/ring components separately.
- **21?30, reviewed:** Between Horizontal End/Start, Between Vertical End/Start, Binary, Blend, Blocks, Bot, Bot Message Square, Bot Off. Directional insertion cues, independent transforms, path topology morph, and robot eye/head variants documented.

Current exact cursor: **Animate UI V1 and V2 source goals complete; all 4,047 source and registry hash references match; live verification remains 0.** Catalog records retain `liveStatus=not-performed`; descriptions are source-derived, not live render checks.

- **31?40, reviewed:** Brush/Cleaning, Cast, CCTV and Bar/Column charts. Noted separate tool pivots, staggered casting signal arcs, camera sway and path-built bars; source exposes counterintuitive directional variant keys on named chart exports (documented per record).
- **41?50, reviewed:** Chart Line, No Axes Column variants, Scatter, Spline, Check, Check Check, Check Line, Cherry. Recorded source-mapped trend path drawing, specific export/variant-key mismatches, five staggered scatter dots, check-stroke reveals and cherry group pivot.
- **51?60, reviewed:** Chevron Down/Left/Left Right/Right/Up/Up Down, Circle Check/Check Big/Plus/X. Individual direction offsets, paired path moves, check reveals and rotating plus/cross strokes recorded.
- **61?70, reviewed:** Circuit Board, Clapperboard, Clipboard/Check/List, Clock, Clock 1/10/11/12. Captured trace drawing, slate group pivots, separate content/check strokes and per-hand clock pivots; clock hands are decorative, not live time.
- **71?80, reviewed:** Clock 2?9, Cloud Download, Cloud Drizzle. Each fixed clock face?s hand position and common hand animation reviewed; download group bobs; six drizzle strokes use a custom-index stagger and infinite opacity pulse.
- **81?90, reviewed:** Cloud Hail/Lightning/Moon/Moon Rain/Rain/Rain Wind/Snow/Sun/Sun Rain/Upload. Distinguished finite sun/ray sequences from infinite particle opacity pulses (which do not translate as real falling rain/snow) and upload/download direction.

- **91?100, reviewed:** Cog, Compass, Contrast, Copy, Crop, Cross, Disc 3, Download and both Ellipsis variants. Named animation differences and deliberate infinite-spin/jump behavior recorded.
- **101?110, reviewed:** Equal Not, EV Charger, Expand, External Link, Fan, Fingerprint, Forklift, Frame and both gallery layouts. Fingerprint?s two initial stroke-opacity flavors and gallery zoom/collapse transitions examined.
- **111?120, reviewed:** Gallery stacks, Gauge, Gavel, Hammer, Heart, House Wi-Fi, shared icon provider, Kanban and Key. Provider is classified support infrastructure; 259 records are glyphs.
- **121?130, reviewed:** Layers, dashboard layout, bulbs, links (including link/unlink/burst modes), List and two Loaders. Loader infinite repeat vs external trigger documented.
- **131?140, reviewed:** Locks/open/unlock variants, log-in/out, map pins, maximize. State transitions and transform variants recorded.
- **141?150, reviewed:** Menu plus message-circle family. Bubble, code, heart, status, question/warning and more/typing flavors compared; looping dot behavior captured.
- **151?160, reviewed:** Message-square family. Quote, share-arrow, text/write, warning/close, off/plus and ellipsis flavors documented.
- **161?170, reviewed:** Minimize, moon/night, message and four move-arrow families. Explicit out/morph keys and non-stateful decorative behavior recorded.
- **171?180, reviewed:** Move arrows, NFC, Orbit, Paintbrush, bottom/left panels. Panel divider and arrow springs/directions captured.
- **181?190, reviewed:** Left/right/top panels, Paperclip, Party Popper, Pause. Directional panel open/close motions and confetti burst documented.
- **191?200, reviewed:** Phone Call, Pickaxe, Pin, Play, Plug Zap, Plus, Radio/Tower, Refresh and Scissors. Generated signal paths, opposing blade motion and finite vs loop transitions compared.
- **201?210, reviewed:** Refresh variants, Route, Router, Scissors Line Dashed. Refresh springs distinguished from infinite loops; route drawing and generated router status waves recorded.
- **211?220, reviewed:** Search, Send variants, Settings, Shrink, Signal-strength series. Sent-item segment timing and shared path-draw staggering recorded.
- **221?230, reviewed:** Slider orientations, Sparkle variants, four Square Arrow directions and Kanban boards. Separate track endpoints and fill variants captured.
- **231?240, reviewed:** Square Plus/X, Star, Sun family, Terminal and Thumbs reactions. Ray staggering, cursor blink and hand pivot/timelines recorded.
- **241?250, reviewed:** Timer, Toggle, Trash variants, Unplug, Upload, User/Profile. Timer hands are decorative; destructive/transfer actions are not wired.
- **251?260, reviewed:** Users, Volume and Wi-Fi strength/state series, X. Multi-user entrance, wave pulses, mute/no-signal strike and plus morph documented.


## V1 demos and support-source pass

All 159 published demo records are source-reviewed in [v1-catalog.json](v1-catalog.json), with each record annotated for composition, interaction/state, variants, defaults, dependencies, limits and source-only evidence. All five hooks and the `getStrictContext` helper were read from pinned source files and annotated with behavior and edge cases. Aggregate V1 source-review count is 579/579; all 1,158 source and registry hash references were verified, dependency edges resolve, and the published inventory exclusions are reconciled. Live verification is 0.


## V2 CLI adapter coverage and remaining API detail

All 66 CLI adapter/support records have pinned source summaries, source hashes, direct dependency imports, searchable tags and Flozio-fit judgments in [primitive-catalog.json](primitive-catalog.json). The wrappers preserve upstream Base UI, Radix UI or React Aria prop/state APIs while adding the motion called out per record. Exported symbols, locally declared wrapper prop types/default expressions, external package dependencies and inherited upstream API boundaries are now recorded for every adapter. Upstream libraries own the remaining inherited prop surfaces; the wrapper source hash and package reference are indexed per item. Live verification remains 0.
