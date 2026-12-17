# Ruixen UI direct source reviews

Review status is tracked in [`catalog.json`](catalog.json). These notes contain Codex's direct source analysis; official prose is supporting context, not a substitute for reading implementation and example code. No browser runtime behavior is claimed here.

## Halo Reel (`halo-reel`)

- **Status:** source-reviewed across all four published registry flavors; not live-verified. Source commit `f6b20860623fa39122ac2b5f0e5bd29a9eb10941`; implementation `registry/ruixenui/halo-reel.tsx`; example `registry/example/halo-reel-demo.tsx`.
- **What it looks like:** an overflow-clipped stage with image cards arranged around an ellipse. The default center is pinned to the left edge, leaving space for an optional label to the right. Cards on the near half grow while the far half shrinks; scale also determines stacking order. Cards are square-cornered, shadowed tiles. If an item has no image, it becomes a themed text tile with optional title/subtitle and per-item colors. Duplicates are added as needed to fill the ring; duplicate slides are hidden from assistive technology.
- **Motion and triggers:** one Motion value rotates the ring; each tile maps it to x/y, scale, and z-index without React rerenders. By default autoplay waits 1,000 ms, moves one slot over 700 ms with cubic-bezier `[0.4, 0, 0.2, 1]`, then schedules the next wait. It pauses while a card is hovered or while dragging. Pointer drag uses pointer capture and ellipse-normalized angles; release snaps to the nearest card over 500 ms with `[0.16, 1, 0.3, 1]`. ArrowLeft/ArrowRight step one card. A ResizeObserver recomputes radii and scales cards continuously to fit; no width breakpoint is used.
- **Reduced motion and input:** Motion's `useReducedMotion` disables autoplay and makes keyboard steps and drag settling immediate. Pointer events cover mouse and touch; `touch-pan-y` reserves vertical movement for page scrolling. The stage is a focusable `region` with carousel description and label; arrows are the keyboard path. Missing image alt text becomes an empty alt. No separate keyboard focus targets exist for individual cards.
- **Configuration and limits:** `items` is required. Each item accepts `src`, `alt`, `bgColor`, `textColor`, `title`, and `subtitle`. Defaults include 130×180 px front cards, `minScale=0.4`, radii 0.45×stage width and 0.36×stage height, `centerXRatio=0`, autoplay on, hover pause on, dragging on, `spread=1.2`, and `maxCards=64`. `centerLabel` is optional and `showCenterLabel` defaults true. The root defaults to `100dvh`; the official example overrides it to 560 px. Requires `motion`; no Radix primitive or external carousel package. Its repeated items can imply more unique content than the input provides, and a small image list will visibly repeat.
- **Flozio fit:** conditional candidate for a gallery or selected-work section with a real, sufficiently varied image set and a deliberately immersive stage. Avoid using it as an automatic hero ornament or with operational/product screenshots that users need to read: autoplay, cropping, repetition, and the default viewport-height footprint compete with comprehension. If selected, supply accurate alt text and disable autoplay when the imagery should be studied.
- **Search tags:** `gallery`, `image-carousel`, `ellipse`, `depth-scale`, `autoplay`, `drag`, `arrow-keyboard`, `reduced-motion`, `media-led`, `immersive-section`.
- **Flavor comparison:** the embedded implementation content is byte-for-byte identical in the Radix/Tailwind 4, Radix/Tailwind 3, Base UI/Tailwind 4, and Base UI/Tailwind 3 registry artifacts (MD5 `348d356827323110f6ed2d6d3ffe88c0` per generated content string). No Radix-dependent registry dependency is used, no Base UI wrapper is injected, and Tailwind conversion changes no classes for this item. All four registry artifacts were present at the pinned revision.

## Scroll Burn Text (`scroll-burn-text`)

- **Status:** source-reviewed across all four published registry flavors; not live-verified. Implementation `registry/ruixenui/scroll-burn-text.tsx`; example `registry/example/scroll-burn-text-demo.tsx`.
- **What it looks like:** a pinned, full-viewport dark/light theme frame where prose blocks approach from depth, grow past reading size, and burn away glyph by glyph to reveal the next block behind. The burn begins near each block's center with irregular pockets from two sine waves; red/cyan text shadows widen during the burn, and tiled SVG turbulence adds film grain. A lower-left numeric counter tracks the front block; an optional bottom scroll cue fades early. The visual glyph spans are `aria-hidden`; the full copy is exposed once in a screen-reader-only paragraph.
- **Motion and triggers:** native page or supplied container scrolling drives progress. A passive scroll handler schedules at most one `requestAnimationFrame`; each frame updates only the active block's progress. Glyph thresholds are measured from their actual wrapped positions, combining center-distance and two sinusoidal terms. CSS opacity compares those per-glyph thresholds to one block-level burn value. Block scale follows an inverse-distance perspective curve; alpha stages it in and dims the incoming layer. It ends with the last block whole. Resize recalculates glyph thresholds; a container ResizeObserver is used only when a container ref is supplied.
- **Reduced motion and input:** a custom `matchMedia` hook switches to a non-sticky static column containing all sections, and removes scroll-driven transformation. There are no pointer or keyboard controls; normal browser scrolling remains the interaction. The user-provided scroll container needs to actually scroll and be tall enough for the generated runway.
- **Configuration and limits:** required `sections: string[]`; defaults `hint="scroll down"` and `runway="170vh"` per section. `hint={null}` removes the cue; `container` tracks a bounded scroll ancestor; `className` styles the outer frame. This has no animation package or Radix dependency. The official docs recommend roughly 50–60 words per block; the demo has three long prose blocks. Empty sections produce no content while still rendering the normal runway/frame, so callers should provide at least one. The per-glyph DOM and layout measurement make this a deliberate editorial effect, not a general-purpose body-copy component.
- **Flozio fit:** conditional for a short, authored brand manifesto or a small number of narrative transitions where readers opt into a scroll-led story. Reject for product instructions, dense feature copy, or facts readers must scan: normal motion transforms and extinguishes text, and the experience reserves a long pinned scroll runway. Reduced-motion users see every paragraph statically.
- **Search tags:** `editorial-story`, `scroll-driven`, `pinned-section`, `glyph-reveal`, `burn-transition`, `perspective-zoom`, `rgb-fringe`, `film-grain`, `reduced-motion-static-fallback`, `long-form-copy`.
- **Flavor comparison:** the implementation body is identical across all four registry artifacts (MD5 `f29b1fd0f40d835fff68534ce284b73f`). No Radix primitive, Base UI wrapper, or Tailwind 3 source rewrite applies. All four artifacts were present.

## Coverflow Carousel (`coverflow-carousel`)

- **Status:** source-reviewed across all four published registry flavors; not live-verified. Implementation `registry/ruixenui/coverflow-carousel.tsx`; example `registry/example/coverflow-carousel-demo.tsx`.
- **What it looks like:** square, rounded, shadowed image covers form a perspective rack. The centered card faces forward; neighbors tilt outward (the reverse of a conventional inward-folding coverflow), recede in depth, and fade with distance. Looping folds card offsets around the ring and fades each card at the teleport seam. Optional caption below follows the selected title/subtitle/metadata; optional arrows overlay the rack and pagination dots sit below.
- **Motion and triggers:** drag updates a fractional center index, and pointer release throws at most two extra cards based on measured pointer velocity before easing to the nearest slide. A `requestAnimationFrame` loop advances 16% of remaining distance per frame (exponential ease-out, not a timed spring); each frame writes transforms/opacities/z-index directly to card DOM nodes. Arrow keys, optional prev/next buttons, and optional pagination navigate. Resizing remeasures the first card width and repaints. No autoplay.
- **Reduced motion and input:** no reduced-motion branch appears in the component; the JS settle and caption's 300 ms fade remain active. Pointer capture supports touch and mouse, while `touchAction: pan-y` preserves vertical page scroll. The frame is focusable and handles ArrowLeft/ArrowRight; navigation and pagination controls are native buttons with labels. Cards have slide role and ordinal label plus provided image alt text.
- **Configuration and limits:** `slides` requires image `src` and `alt`, with optional `title`, `subtitle`, `meta[]`. Defaults: rotate 44°, depth 0.6 card widths, perspective 3 card widths, falloff 0.56, fade 0.1, width `clamp(148px,22vw,260px)`, gap 0.05, loop on; caption, pagination, navigation off. Requires `lucide-react` for arrow controls and the local `cn` helper. The official docs recommend at least ten slides for the edge-to-edge loop to keep its far ends full. An empty slide list has no explicit guard and should not be passed. Caption depends on `showCaption` and a nonempty active title; metadata alone will not create the caption.
- **Flozio fit:** conditional for an image-led collection such as a work showcase when ordering and scanning images matters and the images carry meaningful content. Not a fit for small sets, text-heavy product screens, or essential interactions requiring a reduced-motion alternative; it has no reduced-motion behavior and horizontal drag is the main direct manipulation.
- **Search tags:** `image-carousel`, `coverflow`, `perspective`, `drag-throw`, `infinite-loop`, `keyboard-arrows`, `optional-caption`, `pagination`, `no-autoplay`, `no-reduced-motion-branch`, `portfolio-gallery`.
- **Flavor comparison:** implementation body is identical across all four artifacts (MD5 `d916a95720a6ecd15b188ff9adeb248b`). No Radix primitive, Base UI wrapper, or Tailwind 3 source rewrite applies. All four artifacts were present.

## Receding Text Plane (`receding-text-plane`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/receding-text-plane.tsx`; official page/example `content/docs/components/receding-text-plane.mdx` and registry example.
- **Appearance/behavior:** one centered paragraph of real selectable text is transformed as a single plane: default `rotateX(30deg) translateY(0) translateZ(10px)` inside a 200px perspective lens. The lower lines enlarge and crop past the frame while upper lines recede toward the vanishing point. The full-screen `h-screen` frame clips the overspill. It is static; there is no animation, scroll handling, or event behavior.
- **Configuration and limits:** required `children`; defaults `angle=30`, `offset=0px`, `perspective=200px`. The offset moves the text along the raked plane; it is a pixel value that needs retuning when copy/font/height changes. Angle above roughly 45° crops the near type; a long lens above roughly 600px flattens depth. The docs call for copy that wraps several lines, and heavy type. It has no animation dependency. Root forwards native div props and starts at `h-screen`, `bg-muted`.
- **Accessibility/Flozio fit:** because the source remains one actual `<p>`, text stays selectable and assistive-readable. Treat it as display typography, never sole carrier of load-bearing copy. Conditional for a one-off manifesto/hero typography moment with enough space to crop, not for body copy or product UI.
- **Tags:** `perspective-type`, `static-transform`, `receding-lines`, `display-copy`, `no-motion`, `editorial-hero`.
- **Flavor comparison:** all four implementation bodies match (MD5 `549bdffd56ef6f7817dace48b1d8b5b0`); no primitive wrappers or Tailwind source transformations.

## Perspective Text (`perspective-text`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/perspective-text.tsx`; example `registry/example/perspective-text-demo.tsx`.
- **Appearance/behavior:** a headline follows a computed SVG circular text path, bowing the baseline upward; the SVG then gets one 3D perspective/negative X rotation so letter tops project forward and baselines taper away. `stretch` compensates for foreshortening and exaggerates the height. SVG width is estimated at half an em per character, but the text itself is never scaled; the path over-runs the estimated width so glyphs can extend beyond the box without disappearing. No animation or input.
- **Configuration and limits:** `text` required; default `curve=.08`, `tilt=30`, `stretch=1.35`, Impact-based display stack, `as="span"`. `curve=0` makes a flat path; high tilt reduces readability. Font size/color come from parent styles; `fontFamily`, `as`, class, and style can be passed. Source computes descender room only for Latin `gjpqy`; the docs advise widening the box for other scripts. 3D transforms may rasterize softly on low-DPI screens; provide overflow space around the artwork.
- **Accessibility/Flozio fit:** SVG is a labeled `role="img"` with actual selectable `<textPath>` text. The default wrapper is a span, so use `as="h1"`/heading on-page. Conditional for a short, decorative but meaningful hero/section title; not paragraph copy, and keep the semantic heading level correct.
- **Tags:** `svg-text`, `curved-baseline`, `perspective-type`, `static-transform`, `headline`, `display-type`, `no-motion`.
- **Flavor comparison:** all four implementation bodies match (MD5 `a7e9883770f60d8b1fbb7b6f49f34602`); no primitive wrappers or Tailwind source transformations.

## Animated Link (`animated-link`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/animated-link.tsx`; example `registry/example/animated-link-demo.tsx`.
- **Appearance/behavior:** inline anchor whose thin `currentColor` pseudo-element underline reveals from left, right, or center over 300 ms with cubic-bezier `[0.4,0,0.2,1]`. By default an adjacent diagonal SVG arrow is drawn by transitioning its stroke dash offset from hidden to visible on group hover. The code does not translate or vertically lift the arrow despite that phrasing in the official prose. CSS only; no React state or JavaScript events.
- **Configuration and limits:** native anchor props are forwarded; supply `href`. `variant` defaults to `left` (also `right`, `center`), `showArrow=true`. Uses `cn`; no external animation/dependency package. Under reduced motion, underline and arrow transitions are disabled. The transforms are keyed to `hover`, not keyboard focus, so a keyboard user's focus does not get the same reveal; use an additional focus style if adopted.
- **Flozio fit:** candidate for text links and subtle outbound/contact links where an underline cue fits the type style. Do not use for primary buttons, and don't rely on the animation alone to communicate link state.
- **Tags:** `text-link`, `underline-reveal`, `css-transition`, `hover`, `left-right-center-presets`, `optional-arrow`, `reduced-motion`, `navigation`.
- **Flavor comparison:** all four implementation bodies match (MD5 `921d967a1d426105e6e71f5d2f1f0591`); no primitive wrappers or Tailwind source transformations.

## Flavor-wide source comparison (inventory evidence, not component reviews)

Direct comparison of each generated registry artifact with the pinned canonical source found:

- All 212 `registry:ui` records have all four flavor registry artifacts present.
- Direct comparison of all 848 UI flavor payloads confirms exactly seven Tailwind 3 source rewrites: `gradient-hero-showcase` drops two unsupported inset-shadow utilities; `pricing-feature-matrix`, `structured-hero-section`, `tabbed-hero-section`, and `split-hero-section` rewrite a primary-color reference inside `color-mix`; `staged-pricing` and `customer-story-stack` rewrite border-color variables inside gradient utilities. These are paint/style compatibility changes; component structure, content, and interaction logic stay the same.
- Base UI generation injects 17 distinct wrapper/support files across 44 item registries. Each wrapper and its affected item mapping was directly inspected in [`flavor-wrapper-audit.md`](flavor-wrapper-audit.md); the audit records wrapper hashes and source-derived differences. The two Radix/Base UI payload flavors of each component implementation match within the Tailwind target. Base UI wrappers can change primitive semantics, attributes, positioning, and interaction behavior; item-specific consequences are described in the audit and the component reviews.

These findings speed up comparison by identifying where source review must focus. They do not count as semantic review of the remaining 190 components or 2 blocks.

## Social Preview Dock (`social-preview-dock`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/social-preview-dock.tsx`; example `registry/example/social-preview-dock-demo.tsx`.
- **What it looks like:** a compact row of supplied social icon links and optional email-copy pill. Hovering/focusing a link opens one shared card panel above the row; the panel resizes and shifts to the active icon while card contents cross-fade. Built-in GitHub card has a 52×7 contribution grid and profile total; LinkedIn/X cards have overlapping avatar, short bio/role, and colored banner (X may use a cover image). The panel is clamped to a 12px viewport margin. Cards are width-capped against viewport for built-in layouts. Only the active preview is mounted.
- **Motion and triggers:** Motion springs animate panel x/width/height (move stiffness 620, damping 46, mass .8; size 700/54/.8); first reveal jumps to measured position. Card content cross-fades over .16s. Measurement runs in an isomorphic layout effect before paint. Hover or keyboard focus opens. Leaving the wrapper, focus leaving it, or Escape closes it. Heatmap tooltip is one delegated mouse tooltip (not 364 handlers). Email-copy state fades/blurs between labels, resets after 3s, and uses clipboard API.
- **Live data and dependencies:** by default, when `profile.username` exists and built-in items are used, two independent browser fetches request GitHub avatar and a public contribution mirror. `Promise.allSettled` lets one survive failure; cleanup ignores late results. `live={false}` skips requests and uses explicit `avatar`, `contributions`, and `levels` fallback. The username and visitor IP go to those external services; a site's CSP must allow their hosts. Custom `items` bypass all fetches and replace built-in profiles. Requires `motion`.
- **Visual shader behavior:** LinkedIn/X banner uses a local WebGL 1 fragment shader with four drifting anchors, inverse-distance color blending, and domain warp. A CSS gradient remains behind it if WebGL/context/shaders are unavailable. Reduced motion freezes shader time at zero (still renders a static shader). Canvas resolution is capped at 2× device pixel ratio and follows ResizeObserver. CSS color input is converted using a 2D canvas; theme class/style/data-theme changes retrigger parsing.
- **Source issue:** the default banner palette is passed as Tailwind class strings (`bg-chart-*`), but the color resolver accepts CSS color values or custom-property names; assigning those class tokens to Canvas `fillStyle` is invalid, so it retains its initialized `#888888`. The shader then repeats mid-gray for the palette and paints an opaque uniform gray over the intended CSS gradient. Explicit hex `bannerColors` (as in the demo) avoid this. This is a source-derived issue, not a live-tested observation. Also, docs say `email={null}` removes the pill, while the TypeScript prop is `email?: string`; callers should omit it or pass a falsey string to satisfy the declared type.
- **Accessibility and limits:** social destinations are real labeled anchors, preview also opens on focus, Escape dismisses; built-in inner profile buttons are removed from tab order because they duplicate the same destinations. Outer wrapper blur closes when focus leaves. The heatmap is one labeled `role="img"`; individual cells are aria-hidden and tooltip responds to mouse movement, not keyboard/touch. Email result uses an aria-live status. Custom cards should have fixed width; the source only caps built-in cards, so a too-wide custom card can overflow. Built-in email fallback navigates to `mailto:` when clipboard write fails. Items with no links produce no icon cards.
- **Flozio fit:** conditional for a people/contact panel on a portfolio or profile page, where real social identity and contribution data are appropriate and the external fetch is acceptable. Reject for Flozio product marketing if it would invent employee identities, live activity, or social proof; pass accurate truthful data, use `live={false}` for a static/controlled site, and correct the default palette with explicit colors if adopted.
- **Search tags:** `social-dock`, `hover-preview`, `focus-preview`, `single-resizing-panel`, `github-contributions`, `webgl-mesh-gradient`, `live-external-data`, `email-copy`, `escape-dismiss`, `reduced-motion-static-shader`, `external-csp`.
- **Flavor comparison:** all four component bodies match (MD5 `05ea29857e01aa1d08b798c532c14789`); no Radix primitive or Base UI wrapper is used and no Tailwind 3 source transform applies.

## Drilldown Menu (`drilldown-menu`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/drilldown-menu.tsx`; example `registry/example/drilldown-menu-demo.tsx`.
- **What it looks like:** a large, centered vertical list. Selecting a branch keeps its row visible as a muted breadcrumb with a back arrow; child rows appear one level indented. Leaves call callbacks. Row slots are absolute on a fixed em grid so list changes do not cause a whole-list reflow. New rows appear at their final position; the existing row moves to its breadcrumb slot.
- **Motion and triggers:** branch/leaf actions are button clicks or native keyboard activation. Rows use a near-critically damped spring (520/46/.9) for positional layout; the container height transitions over 300ms. Each label is split into spans: characters scale from 0 and unblur from 4px on a spring with 15ms stagger; exit is a faster 160ms tween with 8ms reverse stagger. CSS independently transitions the breadcrumb arrow. Exiting rows become pointer-inert and are removed on animation completion, with a 900ms timeout backstop.
- **Reduced motion and accessibility:** Motion's reduced-motion preference disables layout and character transitions and removes the CSS height/arrow transitions; navigation still works immediately. Every row is a button; breadcrumb labels announce “Back to …”; arrow is hidden from AT; row focus styling is present. The exiting button is pointer-inert until removed, but removal is important to keep it out of tab order.
- **Configuration and limits:** required recursive `items: {id,label,items?,onSelect?}[]`; optional `defaultPath` (outermost first), menu-level `onSelect(item, trail)`, and `className`. Leaf callback and menu callback both run. Defaults use large 2xl/sm:3xl text, 16/20rem min-height, 1.85em row pitch and .9em indent. `defaultPath` resolves once at initial state; later items changes do not re-resolve it. Keys in the flattened rendered row list are item ids, so IDs reused between a visible breadcrumb and its descendant collide despite docs only requiring uniqueness among siblings; use unique IDs across the displayed path. Requires `motion`.
- **Flozio fit:** candidate for compact multi-level settings or category selection where each choice is a short label and a clear leaf action. Conditional for a marketing section: its large type and single-path breadcrumb drill make it a navigation pattern, not an FAQ or feature list. Avoid very long labels (per-character spans/stagger) and ensure every leaf action has truthful behavior.
- **Search tags:** `drilldown-navigation`, `nested-menu`, `breadcrumb-trail`, `character-stagger`, `blur-scale-reveal`, `spring-layout`, `reduced-motion`, `keyboard-buttons`, `leaf-callback`.
- **Flavor comparison:** all four implementation bodies match (MD5 `c5d6c84f5326bc1ea34714fc496ff159`); no Radix primitive, Base UI wrapper, or Tailwind 3 source transform applies.

## Image Card Fan (`image-card-fan`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/image-card-fan.tsx`; example `registry/example/image-card-fan-demo.tsx`.
- **What it looks like:** a 5:7 stack of image cards fanned in a shallow arc, with one card lifted above the rest. Three columns place active title/counter on the left, fan in the middle, and active description on the right; under the `sm` breakpoint the columns stack. Hand cards are 72% scale; hover/focus lifts one and nudges neighbors aside. Selecting it lifts it into the central active position and the old active card returns to the fan. Cards have rounded borders/shadows and use the supplied photo as the entire face.
- **Motion and triggers:** first card (or `defaultActiveId`) is active at mount. Click or Enter/Space selects. On fine-pointer devices only, non-active cards can be dragged upward; release selects after travel exceeds half a card height or upward velocity exceeds 600 px/s, otherwise it snaps back and the trailing click is swallowed. The layout recalculates width with ResizeObserver, caps card width to 55% of center column, and derives card height/lifts/spacing from that width. Motion spring is stiffness 340, damping 30, mass .9. Text fades and rises 10px over .32s when the active id changes.
- **Reduced motion and mobile:** `useReducedMotion` changes card movement to a 160ms ease and makes text changes immediate; it does not remove all spatial movement. A mount-only `matchMedia('(pointer: coarse)')` gate disables drag on coarse-pointer devices, including touch phones; cards remain clickable/tappable, and keyboard selection still works. This is a source-observed mobile interaction limitation, not a mobile render failure.
- **Configuration/accessibility:** `cards` is an array of `{id,src,title,description?}`. Optional `activeId` makes it controlled; omit for internal state. `defaultActiveId`, `cardWidth=224`, `onSelect(card)`, `className`. Invalid controlled/default IDs fall back to the first card. Each item is a real button with `aria-pressed`, title label, and decorative empty-alt image; active description is polite-live. Uses `motion/react`; no autoplay. Empty arrays render no card. Callers should provide stable unique IDs.
- **Flozio fit:** candidate for a curated case-study/work sample gallery where one item at a time is the point and each image/title/description is accurate. Avoid using it to browse essential workflow choices on touch, because its drag gesture is intentionally off on coarse pointers; tapping remains available. The demo's fictitious titles/descriptions must not be reused as Flozio facts.
- **Search tags:** `image-gallery`, `card-fan`, `single-selection`, `drag-to-select`, `coarse-pointer-click`, `hover-peek`, `responsive-three-column`, `reduced-motion-short-ease`, `accessible-toggle-buttons`, `curated-portfolio`.
- **Flavor comparison:** all four implementation bodies match (MD5 `b254900ef17843fe225acf32c967dc35`); no Radix primitive, Base UI wrapper, or Tailwind 3 source transform applies.

## Deploy Region Globe (`deploy-region-globe`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/deploy-region-globe.tsx`; example `registry/example/deploy-region-globe-demo.tsx`.
- **What it looks like:** theme-aware card with heading/subtitle, a clipped 3D globe canvas, selected city and “p50” latency caption, collapsible region list, and full-width confirmation button. Regions become blue (customizable) markers. Default list has nine cloud-region examples. Globe theme switches light/dark via `next-themes`; canvas fades in over one second after creation.
- **Motion/interaction:** selecting a region row updates selection/callback and moves the camera to its lat/long over 650–1300ms depending on distance, using `easeInOutCubic`. A long flight pulls scale back by up to .4 at midpoint and settles at configured zoom. A selection during flight re-bases from the current camera angle; no spin queue. The `cobe` render callback continuously writes phi/theta/scale. A disclosure button toggles the list; native region buttons select; confirm calls `onConfirm(selected)`. No globe drag/rotation control.
- **Reduced motion and responsive source behavior:** no reduced-motion query or alternative exists; camera travel and one-second fade remain. ResizeObserver waits for nonzero canvas width, scales its backing buffer to at most 2× device pixel ratio, and destroys the globe on unmount. The square canvas is centered in a 5:4 viewport, so top/bottom are clipped. Theme and marker/region/zoom changes recreate the globe.
- **Configuration/limits:** optional title/subtitle, region list, `defaultRegionId`, change/confirm callbacks, labels, RGB marker triplet, zoom (default 1.5), and class. `Region` supplies unique id, name/code/city, `[lat,long]`, and latency. Requires `cobe`, `next-themes`, and `lucide-react`. Region list must be nonempty: source immediately reads `selected.location`; an unknown `defaultRegionId` falls back visually to the first row but does not reset `selectedId`. Clicking the already selected region still calls `onRegionChange`. Latencies and locations are caller-provided static values, not measured by the component; do not reuse demo values as factual service performance.
- **Accessibility/Flozio fit:** disclosure has `aria-expanded`/`aria-controls`; options are buttons assigned `role=option` in a `listbox`, but no arrow-key listbox navigation is implemented (Tab reaches each button). Confirm and options are keyboard-focusable buttons. Conditional for an actual, selectable geographic deployment/availability decision with verified region and latency data. Reject as a purely decorative globe or as a claim about Flozio infrastructure.
- **Search tags:** `interactive-globe`, `region-selector`, `map-markers`, `camera-flight`, `latency-caption`, `webgl-canvas`, `theme-aware`, `no-reduced-motion-branch`, `confirm-action`, `real-data-required`.
- **Flavor comparison:** all four implementation bodies match (MD5 `334d96af45a5b853e49b64f6e345c367`); no Radix primitive or Base UI wrapper is used and no Tailwind 3 transform applies.

## Toolbar Dock (`toolbar-dock`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/toolbar-dock.tsx`; example `registry/example/toolbar-dock-demo.tsx`.
- **What it looks like:** a dark/translucent rounded horizontal pill of circular icon buttons, optional badges, and a single tooltip rail above. One shared rail slides over the active icon and clips to reveal only its label and optional shortcut chips. A designated toggle stays pinned at the right; collapsing springs the icon-strip width to zero while its fixed outer footprint keeps the toggle from shifting.
- **Motion and triggers:** `onMouseEnter` or keyboard focus measures the item and reveals the rail. `mouseleave`, focus leaving the pill, Escape, or clicking the toggle hides it; toggle click also flips collapse state. The tooltip x spring is 650/44/.7 and clip spring 720/52/.7; opacity takes .18s. Strip width uses a 460/42/.9 spring; opacity .18s. First tooltip appearance jumps into place. Layout measurements use `offsetLeft/offsetWidth` before paint, avoiding transform-position drift. No viewport observer; metrics are measured on `items` changes.
- **Reduced motion and keyboard:** no reduced-motion branch. Focus reveals the tooltip and native button activation works, but the source's button has `outline-none` and no focus-visible ring class; its inner visual only has a hover color, so keyboard focus has no explicit visible indicator. `shortcut` chips are display hints only—there are no keyboard shortcut listeners. Collapsed non-toggle buttons are removed from tab order until expansion.
- **Configuration and limits:** optional `items` (otherwise six default demo items), each `{id,label,icon,shortcut?,badge?,toggle?,onClick?}`, plus `defaultCollapsed` and wrapper `className`. Exactly one toggle is the intended configuration, but code does not enforce it. With no toggle, setting `defaultCollapsed` true hides the whole non-toggle strip with no way to reopen; multiple toggles render multiple collapse controls. Default actions have no handlers. The icon/shortcut packages are `@hugeicons/react` and `@hugeicons/core-free-icons`; animation uses `motion`. Long custom labels or many icons increase dock/rail width; there is no wrap/scroll mode.
- **Flozio fit:** conditional for a real, compact app/editor action strip with meaningful supplied handlers, a persistent collapse affordance, and custom icons. Reject as a marketing-site nav or a decorative dock; fix keyboard focus visibility and honor reduced motion before production use.
- **Search tags:** `floating-toolbar`, `action-dock`, `shared-tooltip-rail`, `clip-path-reveal`, `spring-collapse`, `badges`, `keyboard-focus-reveal`, `shortcut-hints-only`, `no-reduced-motion`, `focus-ring-gap`.
- **Flavor comparison:** all four component bodies match (MD5 `1584e02ff1b036aa5a3eec3aa484c74a`); no Radix primitive, Base UI wrapper, or Tailwind 3 source transform applies.

## Wizard Stepper (`wizard-stepper`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/wizard-stepper.tsx`; example `registry/example/wizard-stepper-demo.tsx`.
- **What it looks like:** numbered circular step markers in a horizontal row or vertical column, with title/optional description and subtle completed connector progress. Completed/current circles are filled dark, pending circles pale; completed number becomes a check. Current step gets a faint springing outline. Optional loading state replaces the active number with a continuously rotating ring. It renders an indicator only; the demo supplies separate Back/Continue buttons and step content.
- **Motion and triggers:** clicking any step's wrapping `div` calls `onStepChange` (or updates internal state). Active outline enters with a 400/25 spring; connector fill uses 300/30; vertical connector animates to 36px with 300/25; circles scale on press with a 500/30 spring. Loading spinner loops 360° every .6s. Text color transitions over 200ms. No reduced-motion branch.
- **Configuration/state:** required `steps` (`id`, `title`, optional `description`); controlled `currentStep` or internal `defaultStep=0`; `onStepChange`, `loading=false`, `orientation='horizontal'`, native div props/class. Step indexes are not clamped/validated. `useWizard` and types are exported, but the component does not render caller children inside the provider, so `useWizard` cannot currently provide custom nested wizard content through this API. Requires `motion` and `lucide-react`.
- **Accessibility/limits:** each clickable step is a non-focusable `<div onClick>`, with no role, current-step announcement, or keyboard activation; the loading spinner has no explicit accessible label. It is therefore not keyboard-operable as supplied. Horizontal orientation has no wrapping/overflow adaptation; choose vertical for long sequences/narrow spaces. The inner step selection also has no guard against selecting future steps; gating must be supplied by the consuming flow if needed.
- **Flozio fit:** conditional as a visual progress indicator for a real multi-step setup/checkout/onboarding flow, paired with accessible native navigation/content and reduced-motion handling. Do not treat it as a complete wizard or use it for simple one-page marketing copy.
- **Search tags:** `stepper`, `progress-indicator`, `horizontal-or-vertical`, `completed-check`, `connector-fill`, `click-to-select`, `loading-spinner-loop`, `no-reduced-motion`, `keyboard-accessibility-gap`, `onboarding-checkout`.
- **Flavor comparison:** all four component bodies match (MD5 `23cc0635f86012c754ef19b75b00ea7e`); no Radix primitive, Base UI wrapper, or Tailwind 3 source transform applies.

## Milestone Stepper (`milestone-stepper`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/milestone-stepper.tsx`; example `registry/example/milestone-stepper-demo.tsx`.
- **What it looks like:** vertical timeline of small state-colored dots, connector lines, titles, optional descriptions/dates; `compact` reduces spacing and hides descriptions, `detailed` increases spacing. Custom icons replace dots. A horizontal mode aligns markers and short title blocks in a row with solid/dashed connectors.
- **Motion/trigger:** read-only indicator whose state is computed from `currentMilestone` (`index<current` completed, equality current, later upcoming). Each item enters with opacity and 4px x shift, spring 300/25, staggered 60ms by index. Current dot scales/gets an outline; custom icon circles spring to size; connectors fill with a 300/30 spring. No autoplay or interaction.
- **Configuration and limits:** required `milestones` (`id`, title, optional description/date/icon); `currentMilestone=0`, variants `default|compact|detailed`, `lineStyle=solid|dashed`; div props/class forwarded. Requires `motion`. Index isn't clamped. Empty list yields no items. Horizontal mode has no responsive stacking. Static dates/status must come from truthful workflow data.
- **Accessibility/Flozio fit:** this is passive content with headings and text but no list/timeline semantics or current-state announcement. Conditional for a real order/status timeline when a semantic ordered-list equivalent is added; useful inside product UI, not as a marketing section decoration. No reduced-motion branch: entry springs always play.
- **Tags:** `milestone-timeline`, `vertical-or-horizontal`, `completed-current-upcoming`, `solid-dashed-connector`, `staggered-entry`, `custom-icons`, `static-status`, `no-reduced-motion`, `order-tracking`.
- **Flavor comparison:** four component bodies match (MD5 `d12c9731d1b5f86760b1f9159c402359`); no primitive wrapper or Tailwind transform.

## Spark Chart (`spark-chart`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/spark-chart.tsx`; example `registry/example/spark-chart-demo.tsx`.
- **What it looks like:** compact responsive SVG sparkline: muted curve/area stays visible, with a colored curve and area over it. Pointer entry shows a vertical rule, colored point, and optional formatted value chip; scrubbing clips the colored layer to the x position. At rest the color layer is full. A `spark-draw` line animation draws it on mount.
- **Motion/math/input:** points are evenly spaced in a 400-unit SVG viewBox; y values normalize to the local min/max and use cubic Bézier smoothing (`t=.4`), not a zero baseline. Pointer x maps to a clamped normalized fraction, binary-searches the SVG path for the marker y, interpolates the underlying data value/index, updates DOM refs directly, and calls `onValueChange` on every pointer event. Enter/leave calls `onActiveChange`; leave resets colored clip to full. No keyboard interaction or reduced-motion branch.
- **Configuration/dependencies:** required `data:number[]`; defaults color `hsl(217,91%,60%)`, height 160px; optional formatter, value/active callbacks and classes. Requires at least two finite values for meaningful geometry; empty/singleton data do not have a path, and pointer interpolation on an empty array is invalid. It hides the system cursor (`cursor-none`) and sets `touch-none`, so touch can scrub but page scrolling is disabled while the pointer is over the chart. The dot's halo is hardcoded white, which may contrast oddly in dark themes.
- **Source dependency gap:** the component uses `animate-[spark-draw_0.8s_ease-out]`, but `@keyframes spark-draw` exists only in the vendor site's `styles/globals.css`; the generated registry item contains just the component TSX and does not install that keyframe. In a consuming app without the copied global keyframe, the line-draw effect is absent though the chart still renders. Reduced-motion users also still get the draw animation. The registry page's raw source lacks an accessibility label/keyboard route; provide a textual/semantic metric equivalent for real data.
- **Flozio fit:** conditional for a true compact metric sparkline with contextual units/time range and accessible value summary. Reject as a decorative curve or without a truthful dataset; normalization intentionally hides absolute scale and the UI provides no axis or labels.
- **Tags:** `sparkline`, `svg-cubic-curve`, `area-fill`, `pointer-scrub`, `interpolated-value`, `custom-tooltip`, `touch-action-none`, `external-keyframe-required`, `no-keyboard-path`, `reduced-motion-gap`, `metric-card`.
- **Flavor comparison:** all four component bodies match (MD5 `7b0be2500228def14d84c3c22ac6aa1c`); no Radix primitive, Base UI wrapper, or Tailwind transform applies.

## Blurred Stagger Text (`blurred-stagger-text`)

- **Status:** source-reviewed across all four registry flavors; not live-verified. Source is `components/ui/blurred-stagger-text.tsx`. The registry has no dedicated docs page or example record; those absences are recorded rather than filled with invented vendor usage.
- **What it looks like/does:** a full-width paragraph whose supplied text appears as inline-block characters. Parent opacity reveals the line while each character individually goes from 10px blur/opacity 0 to clear/opaque. Children stagger by 15ms and each tween lasts 300ms; this is a one-time mount reveal, no loop or scroll trigger. Spaces become nonbreaking spaces. Text is plain content, no special imagery.
- **Configuration/limits:** only `text` is accepted, with runtime default "built by ruixen.com"; the TypeScript prop still marks `text` required, so omitting it is a type error despite the implementation default. `text.split("")` works by UTF-16 code unit, so emoji/complex grapheme sequences may be split across spans. Requires `motion/react`. No reduced-motion branch; long strings extend the overall stagger duration.
- **Flozio fit:** conditional for a short, nonessential title reveal where a one-time blur sequence has a clear purpose. Avoid essential instructions/body copy and respect reduced motion before use.
- **Search tags:** `text-reveal`, `character-stagger`, `blur-in`, `opacity-in`, `mount-trigger`, `one-shot`, `no-reduced-motion`, `source-without-docs-or-example`.
- **Flavor comparison:** all four embedded source bodies match (MD5 `fc10e5baf9e8821d81f9f1dd28fae42e`); no Base UI/Radix wrapper or Tailwind transformation applies. The absent official docs/demo is a catalog limitation, not missing implementation source.

## Staggered FAQ Section (`staggered-faq-section`)

- **Status:** source-reviewed across all four flavors; not live-verified. Section source `registry/ruixenui/staggered-faq-section.tsx`, attached `BlurredStagger` source, and example `registry/example/staggered-faq-section-demo.tsx` reviewed.
- **What it looks like:** spacious section with a two-fifths text/support column and three-fifths accordion column from `md`; it stacks on mobile. Heading and subtitle sit left; support text/link appears after the heading on desktop and below the FAQ on mobile. Each question uses a single-open, collapsible accordion. Answer copy fades/unblurs in per character through `BlurredStagger` when opened.
- **Configuration/interaction:** required `faqItems[]` of unique `id`, question, answer. Optional title, subtitle, support text/link/text, outer class, and `hideSupport`. Accordion state is internal, single open at once, and closable. Link uses Next `Link`. Default copy is Ruixen-specific and should be replaced; default title is `StaggeredFAQ`, while docs describe it as `StaggeredFAQSection`. Content and support strings are caller-provided.
- **Reduced motion/accessibility:** no reduced-motion branch in the answer's character blur/stagger or accordion expansion. Heading is an h2; each question trigger and accordion content inherit primitive semantics. The section itself is not labeled by the heading. If used, review the consuming primitive's focus/keyboard behavior and keep answers readable when motion is reduced.
- **Flavor comparison:** FAQ and BlurredStagger implementation bodies are identical in all four outputs (MD5s `db18e39fad003850c6161db308d8ada3` and `fc10e5baf9e8821d81f9f1dd28fae42e`). Radix/Tailwind variants install the `accordion` registry dependency. Base UI variants remove that registry dependency, add `@base-ui/react`, and inject `components/ui/accordion.tsx`. We read both pinned wrappers: Radix uses `AccordionPrimitive.Content` with state-driven `animate-accordion-up/down`; Base UI uses `AccordionPrimitive.Panel` with `data-starting-style`/`data-ending-style` height transitions and a different open-state selector (`data-panel-open`). The Tailwind 3 and 4 Base UI accordion wrapper contents are byte-identical (MD5 `da8aeba28128208cdc2a784fb73c18c4`). Thus content/state model is shared, but primitive and expand/collapse animation implementation differ; do not treat the flavors as wholly identical.
- **Flozio fit:** candidate when Flozio has a real FAQ section and truthful answers; adjust copy and support destination, and assess whether per-character entrance belongs on answer text. Avoid accordion FAQ for a small set of short answers that should be visible at once.
- **Tags:** `faq-section`, `two-column-to-stacked`, `single-collapsible-accordion`, `per-character-answer-reveal`, `support-link`, `radix-baseui-primitive-flavors`, `no-reduced-motion-branch`, `marketing-section`.

## Animated Theme Toggler (`animated-theme-toggler`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/animated-theme-toggler.tsx`; example `registry/example/animated-theme-toggler-demo.tsx`.
- **What it looks like/interaction:** a small icon button with an outlined sun that morphs into a crescent moon. The center circle grows 5→9 radius while a moving black SVG mask carves the crescent; eight rays fade/shrink/rotate away. Entire SVG rotates 270° when toggled. Button springs 1.1× on hover and .86× on press. A generated ~6ms 3.4kHz sine/noise click is played by default, throttled to one sound per 80ms; buffer/context are module-level cached. `sound={false}` disables audio.
- **Theme behavior and caveat:** on mount it reads only whether `document.documentElement` has a `dark` class. Click toggles that class directly and updates local icon state. It does not call a theme provider, update stored preference, or update `data-theme`. It can therefore desynchronize a state-managed theme (including a `next-themes` setup) or fail to change themes that rely only on a data attribute. The inline style supports dark ancestor class or `data-theme="dark"` for icon ink, but the toggler itself only mutates the class.
- **Motion/accessibility:** springs are 380/30 for morph and 400/25 for hover/tap; no reduced-motion handling. Native button has constant `aria-label="Toggle theme"`, but no `aria-pressed`/current-state announcement; its inline `outline:none` removes default outline and no focus-visible ring is provided. Sound is on by default and is not gated by reduced-motion/audio preference, though caller can turn it off.
- **Flozio fit:** conditional only when this owns theme state directly and is wired consistently with the site's theme architecture. For a state-managed theme, adapt it to call the provider rather than toggling DOM class. Add a visible focus indicator, state announcement, and reduced-motion policy before production use.
- **Search tags:** `theme-toggle`, `sun-moon-svg-morph`, `mask-crescent`, `spring-motion`, `optional-web-audio-click`, `direct-dark-class-mutation`, `state-sync-risk`, `no-reduced-motion`, `no-focus-ring`.
- **Flavor comparison:** all four implementation bodies match (MD5 `376e0548c683daca7b26a91ef5e52544`); only `motion` dependency, no primitive wrappers or Tailwind class transform.

## Feature Highlights (`feature-highlights`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/feature-highlights.tsx`; example `registry/example/feature-highlights-demo.tsx`.
- **What it looks like:** small centered uppercase section label, then desktop split layout (5:7 feature list and 16:9 image stage); mobile stacks image first, feature list below. List buttons show numbered title, expandable description, and a vertical track with a sliding active-height accent. Stage crossfades between full-bleed images with inactive layers blurred 6px and scaled .94; absent images render a muted title placeholder. Description expands using grid rows 0fr→1fr, then fades/slides in with 80ms delay.
- **Motion/triggers:** selecting a feature button swaps active index and transitions text/stage. By default a 5-second CSS progress bar fills inside the active button, loops to next index, and pauses on section mouse hover. `autoPlayInterval=0` disables it. Stage opacity/scale/blur transitions over .7s; indicator position/height .5/.4s; description .4s container and .3s text. ResizeObserver tracks active button size as description opens. All feature images remain mounted. No reduced-motion path.
- **Configuration and limits:** title defaults “Why we're different”; features default to four fabricated AI/analytics/integrations/infrastructure claims; `defaultActive=0`; interval seconds default 5; each feature has required title/description and optional arbitrary ReactNode image. State is internal, no controlled active API. One-item autoplay has no next distinct index and can stop after the first progress completion; empty/invalid `defaultActive` yields no active feature. Autoplay pauses on mouse hover only, not keyboard focus or touch. Feature list must use genuine Flozio claims and approved image UI; never reuse vendor copy, “sub-second” stats, or screenshots.
- **Accessibility:** actions are native buttons but have no `aria-current`/pressed state; section label is a paragraph rather than a heading. Inactive descriptions are visually collapsed/transparent but remain in DOM without `aria-hidden`, so they may still contribute to each button's accessible name. Focus does not pause autoplay. Pair with reduced-motion and focus-pause behavior before production use.
- **Flozio fit:** candidate for a real feature explainer where accurate product visuals map to a short set of supported claims and users can select the item directly. Conditional if autoplay would switch before users finish reading; disable it or pause on focus/touch. The repository's default feature claims are explicitly unsuitable as Flozio facts.
- **Search tags:** `feature-section`, `split-list-and-image`, `responsive-image-first-mobile`, `auto-advance`, `hover-pause-only`, `progress-bar`, `rack-focus-blur-crossfade`, `selectable-feature-buttons`, `no-reduced-motion`, `fabricated-default-copy`.
- **Flavor comparison:** all four source bodies match (MD5 `2ac6515c6a7670f5effe11e58dc4476d`); no external package or primitive wrapper and no Tailwind transformation.

## FAQ Scroll Accordion (`faq-scroll-accordion`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/faq-scroll-accordion.tsx`; example `registry/example/faq-scroll-accordion-demo.tsx`.
- **What it looks like:** centered heading/subtitle above a max-20rem nested scroll area with thin bordered question rows, a rotating inline chevron, and inline answer. Top/bottom 5% gradient masks plus a hidden scrollbar cue internal scroll. The page scroll is deliberately isolated: an IntersectionObserver uses the internal list as root and opens whichever row enters its center 20% zone.
- **Motion/triggers:** internal scrolling auto-sets active row; question click toggles open/closed, scrolls that row toward the container center smoothly, and suppresses observer changes for 3s. CSS grid rows animate 0fr→1fr over 450ms, answer fades/slides up 8px over .35s with 100ms delay, close fade/slide is .15s, and chevron rotates over .3s. `scrollDriven=false` leaves click behavior only. Mobile touch scrolls the inner region; no animation dependency.
- **Configuration/limits:** title/subtitle; `items` (question/answer, defaults to five Ruixen FAQ claims); `scrollDriven=true`; `defaultActive=0` or null; class. Uses index keys, no controlled-active API. There is no reduced-motion branch, including for programmatic smooth scrolling. Small content that doesn't exceed 20rem has no useful internal scroll affordance.
- **Accessibility:** question controls are native buttons but do not expose `aria-expanded` or an `aria-controls` relationship. Answers remain in the DOM inside a visually collapsed 0fr/overflow-hidden grid, without `aria-hidden`; assistive tech may encounter visually closed answers. Keyboard activation works for buttons but reading/announcement state needs improvement.
- **Flozio fit:** conditional for a large FAQ set only when the self-contained scroll panel is intentional. For short site FAQs, the nested scroller and scroll-triggered answer swapping make comparison harder; prefer a normal accordion or visible answers.
- **Search tags:** `faq`, `nested-scroll-panel`, `intersection-observer`, `center-zone-auto-open`, `click-to-center`, `scroll-pause`, `gradient-edge-mask`, `css-grid-expand`, `no-reduced-motion`, `aria-expanded-missing`.
- **Flavor comparison:** four implementation bodies match (MD5 `ab8ed94a700419f91666253b63db2958`); no third-party dependency, Radix/Base UI wrapper, or Tailwind transform.

## FAQ Auto Accordion (`faq-auto-accordion`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/faq-auto-accordion.tsx`; example `registry/example/faq-auto-accordion-demo.tsx`.
- **What it looks like:** centered h2/subtitle, narrow stack of question buttons, one active answer with a 3px vertical accent and a fine progress bar. Active accent travels between questions; answer height springs open/closed, text rises 6px while sharpening from 3px blur, and siblings reposition with FLIP layout springs.
- **Motion/triggers:** first item open. Click toggles it closed or selects another; the selected answer includes a CSS progress bar. A 6-second default JS timeout auto-advances, while the CSS bar fills linearly. Hovering the section pauses; leaving restarts the full interval. Clicking resets interval. Closing all items stops the timer. `autoInterval=0` disables timer/bar. Answers open with spring 300/30 and close 400/35; answer text opacity 250ms and blur 300ms after 40ms delay; accent 500/30; item layout 400/35. No reduced-motion branch.
- **Configuration/content limits:** title/subtitle; `items` question/answer (six default vendor claims, including a 7-day refund and Pro API claim); interval seconds and root classes. Internally controlled only, index keys, no unique item id. Empty items are not guarded: the timeout's modulo by zero can produce `NaN`; pass at least one. Copy defaults are fictional and must not be used for Flozio.
- **Accessibility/Flozio fit:** native question buttons expose `aria-expanded`; answer panel lacks an `aria-controls` relation. Keyboard can activate items, but hover is the only pause mechanism, so focus can move while the active answer auto-switches. Conditional for a real, short FAQ if autoplay is disabled or made focus-aware; otherwise the six-second rotation makes reading user-provided answers difficult. Use truthful claims and add reduced-motion support.
- **Search tags:** `faq`, `auto-advance`, `traveling-accent`, `spring-height`, `blur-deblur-answer`, `layout-flip`, `progress-bar`, `hover-pause-only`, `aria-expanded`, `fabricated-default-claims`, `no-reduced-motion`.
- **Flavor comparison:** all four source bodies match (MD5 `c6445b614cd9ce4fb8901e776324baeb`); `motion` dependency only, no primitive wrapper/Tailwind transform.

## FAQ Chat Accordion (`faq-chat-accordion`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/faq-chat-accordion.tsx`; example `registry/example/faq-chat-accordion-demo.tsx` uses built-in content.
- **What it looks like:** support-chat metaphor: questions are right-aligned dark bubbles, answers left-aligned muted bubbles, with a centered “Today” divider. Opening one question adds an answer bubble with three pulsing dots, then morphs those dots into answer text inside the same bubble; question press scales subtly.
- **Motion and triggers:** one item active at a time, starts closed. Clicking active closes it; clicking another clears prior typing timer, opens that question, and starts `typingDelay=400ms` before showing answer. `typingDelay=0` skips dots. Outer grid height transitions 400ms open/250ms close; inner dot/text grids crossfade over 300ms; text opacity 200ms; entrance uses y spring 380/26 and opacity, whileTap 500/30. Three dots bounce every 1.2s with 0/150/300ms offsets. Siblings move through normal flow. Timer clears on unmount.
- **Accessibility/limits:** question is a native button with `aria-expanded`, but no `aria-controls`; dot spans are not explicitly aria-hidden and collapsed answer remains in DOM within 0fr/overflow-hidden. No reduced-motion branch; typing dots loop indefinitely while waiting, and answer/height/press effects continue. It visually implies an actual conversational support exchange, which can mislead if the content is just static FAQ prose.
- **Configuration/Flozio fit:** title, `items` question/answer (five whimsical internet-related defaults), typing delay in ms, class. Requires `motion`; inline keyframes included. Conditional only for a genuinely conversational help exchange where a short “thinking” pause is honest. Reject for standard Flozio FAQ or any UI that pretends a human/agent is replying when no response is happening. Replace all defaults.
- **Search tags:** `chat-style-faq`, `right-question-left-answer`, `typing-dots`, `delayed-answer`, `one-active`, `css-grid-height`, `spring-entrance`, `while-tap`, `no-reduced-motion`, `conversation-metaphor`.
- **Flavor comparison:** four component bodies match (MD5 `92c58112189713c5a7e320e59aa54563`), `motion` dependency only, no wrapper or Tailwind transform.

## Grouped FAQ Section (`grouped-faq-section`)

- **Status:** source-reviewed across all four flavors; not live-verified. Section source `registry/ruixenui/grouped-faq-section.tsx`; example `registry/example/grouped-faq-section-demo.tsx` renders the built-in groups.
- **What it looks like:** 3xl-width FAQ block with a large left-aligned heading/description, then groups spaced vertically. Each group has an h3 label and its own accordion. Closed items use thin question underlines; an open item becomes a rounded, tinted card with ring/shadow and a transparent trigger border. Contact prompt/link closes the section.
- **Motion/behavior:** each group is an independent `type="single" collapsible` accordion, so one answer per group can be open simultaneously; clicking open row closes it. Expand/collapse animation is owned by Radix or Base UI wrapper. No extra section-level animation, no reduced-motion handling.
- **Configuration/data:** title, description, nested groups (`title`, `items[]` question/answer), contact prompt/CTA/href, class. Defaults include Ruixen-specific installation steps, MIT/240+ licensing claims, $59 Pro pricing, and example support destination; do not reuse those claims as Flozio content. Questions use index keys, groups use title keys (group titles should be unique). Requires shadcn accordion primitive and `cn`.
- **Flavor comparison:** section source bodies match (MD5 `54c134906615b5808bd3cf7d29dd4bbc`). Radix flavors depend on the `accordion` registry. Base UI flavors replace that registry dependency with injected `components/ui/accordion.tsx` and `@base-ui/react`. We compared these wrappers to the ones used by Staggered FAQ: Base UI changes `Content` to `Panel` and uses its starting/ending-style open animation; the Tailwind 3 and 4 Base UI wrapper contents match (MD5 `da8aeba28128208cdc2a784fb73c18c4`). The section itself styles accordion items with Radix `data-[state=open]` selectors, while the Base UI trigger wrapper uses `data-panel-open`; confirm open-card item selectors for the Base UI primitive before using that flavor because the section's visual state selector is not transformed.
- **Accessibility/Flozio fit:** semantic h2/h3 and primitive accordion buttons; contact is a real anchor. Candidate for a genuine FAQ with several topic categories, after replacing all vendor facts and choosing the correct contact route. No autoplay or decorative motion; keep claims accurate.
- **Search tags:** `categorized-faq`, `multiple-independent-accordions`, `single-open-per-group`, `card-on-open`, `heading-hierarchy`, `contact-link`, `radix-baseui-flavors`, `vendor-claims-in-defaults`.

## Editorial Accordion (`accordion-editorial`)

- **Status:** source-reviewed across all four published flavors; not live-verified. Implementation `registry/ruixenui/accordion-editorial.tsx`; the attached example renders the component with its defaults.
- **What it looks like:** quiet, borderless rows in a 36rem-wide column. Sentence-length titles start at low opacity and gain emphasis when hovered/open. The default open answer has a faint vertical rule and inset text, giving it a pull-quote/editorial treatment. The component hides the primitive's direct-child chevron.
- **Behavior and motion:** single item at a time, `restraint` open initially, and clicking it can close it by default. `items`, semantic `id`, `title`, and `content` are configurable; `defaultValue`/`value` and `onValueChange` support uncontrolled or controlled state. Title hover nudges one pixel and adjusts opacity over 500ms with cubic-bezier `(0.16,1,0.3,1)`; title opacity changes on open over the same duration. Answer height/visibility transition comes from the accordion primitive, not this component. Despite docs calling it spring-timed, the component's own easing is a CSS cubic-bezier, not spring physics.
- **Accessibility and limits:** trigger semantics and keyboard interaction are delegated to the primitive; content relationship/focus behavior is also primitive-owned. The component doesn't supply headings or labels, reduced-motion handling, or custom icon affordances. Default copy is design-philosophy sample text, not Flozio claims. IDs must be unique; an invalid default ID simply leaves all rows closed.
- **Flozio fit:** candidate for a compact, editorial FAQ or expandable principles list when subtle type hierarchy fits the page. Replace sample copy and make sure Base UI flavor state styling is corrected before selecting it.
- **Search tags:** `editorial-accordion`, `borderless-rows`, `low-contrast-title`, `pull-quote-answer`, `single-open`, `controlled-state`, `hover-micro-translation`, `css-cubic-bezier`, `primitive-owned-height-motion`, `baseui-open-style-mismatch`.
- **Flavor comparison:** implementation hashes match across all four flavors; Tailwind 3/4 source does not transform this component. Radix Tailwind 3/4 registry artifact hashes match, and Base UI Tailwind 3/4 hashes match. Base UI flavors inject the shared `components/ui/accordion.tsx` wrapper. This component's `group-data-[state=open]/item` selectors expect Radix state on the item; the Base UI wrapper's state marker is `data-panel-open` on the trigger, so the open-title emphasis is not equivalent there without adaptation. Accordion expansion itself remains delegated to the primitive.

## Indexed Accordion (`accordion-indexed`)

- **Status:** source-reviewed across all four published flavors; not live-verified. Implementation `registry/ruixenui/accordion-indexed.tsx`; the attached example renders defaults.
- **What it looks like:** six understated rows in a 32rem-wide column, separated by fine borders. Each title is paired with a generated two-digit, tabular monospace index. The active title and number become more opaque; answer copy sits under the title aligned to its text rather than its number. The primitive chevron is hidden.
- **Behavior and motion:** single-open accordion with `engineering` open initially and `collapsible=true`; index is derived from current array order, so reordering/inserting items renumbers rows. The same controlled/uncontrolled value API and `{id,title,content}` item shape as Editorial Accordion apply. Title opacity changes on hover over 300ms; number position/opacity and active emphasis use a 500ms cubic-bezier `(0.16,1,0.3,1)`. The code and docs call the reveal spring-timed, but the local effects are CSS easing; accordion panel motion is supplied by the chosen primitive.
- **Accessibility and limits:** native primitive trigger supplies keyboard behavior; numeric index is visual content inside the trigger and changes with ordering. No explicit heading hierarchy, reduced-motion branch, or custom focus treatment is added here. Sample descriptions contain unsupported software/engineering claims and must be replaced. Duplicate IDs break reliable accordion selection; duplicate keys also undermine React list identity.
- **Flozio fit:** candidate for process steps, capability lists, or a numbered FAQ where order is meaningful and understated hierarchy suits the page. Use only with accurate copy; do not use the vendor's claims as Flozio facts.
- **Search tags:** `indexed-accordion`, `auto-numbered-rows`, `two-digit-monospace-index`, `single-open`, `controlled-state`, `opacity-hierarchy`, `ordered-process`, `primitive-owned-height-motion`, `baseui-open-style-mismatch`, `vendor-claims-in-defaults`.
- **Flavor comparison:** component source hashes match across all four flavors; Tailwind 3/4 source does not transform this component. Radix Tailwind 3/4 artifact hashes match; Base UI Tailwind 3/4 artifact hashes match and inject the same Base UI accordion wrapper. As with Editorial Accordion, `group-data-[state=open]/item` targets the Radix item state and does not match the Base UI wrapper's trigger-level `data-panel-open` marker, so active number/title emphasis needs a Base UI-specific selector. The shared primitive controls panel expansion.

## Avatar Spring Stack (`avatar-spring-stack`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/avatar-spring-stack.tsx`; the example shows seven labeled portraits in default five-visible and a three-visible, smaller-size variation.
- **What it looks like:** portrait circles overlap by 32% of their diameter, with a `+N` overflow disk when needed. Hovering a portrait moves it up 6px, scales it to 1.08, and repels neighbors horizontally; farther neighbors move less by inverse index distance. Other portraits dim to 65%. The active label appears below it. The `+N` disk participates in the displacement field.
- **Configuration and motion:** required `avatars` list (`src`, optional `alt`, optional `label`), `maxVisible=5`, `size=44px`, and wrapper class. Coordinates, overlap, spread, and container width derive from size. Motion uses springs (x 500/30, y/scale 420/22; label 380/20). Hovering another avatar transfers the active index; leaving the whole stack resets it. Avatar UI primitive supplies image fallback; label initial is used, or `?`.
- **Accessibility and limits:** interactive-looking items are `motion.div`s with mouse handlers, not buttons and no keyboard/touch activation. No reduced-motion handling. Images without `alt` or label get empty alt text; useful only if portraits are decorative. Very narrow layouts can overflow because container width is derived from full size/count, not viewport. Index keys mean reordered data remounts identities. `maxVisible` is not clamped; zero can show only the overflow count, and negative values produce odd counts.
- **Flozio fit:** candidate for decorative team/member attribution when hover-only discovery is acceptable on a pointer device. Not sufficient as the only way to open a person profile or identify collaborators on touch/keyboard; use real accessible controls or a static list there.
- **Search tags:** `avatar-stack`, `magnetic-repulsion`, `hover-spread`, `overlapping-portraits`, `spring-motion`, `overflow-count`, `hover-label`, `pointer-only`, `nonsemantic-interaction`, `no-reduced-motion`.
- **Flavor comparison:** component source content hashes are identical in all four published registry artifacts; Tailwind 3/4 also match. Full artifact hashes differ between Radix and Base UI because registry packaging injects flavor-specific primitive files/dependencies, not because this component changes its avatar interaction.

## Avatar Quick Actions (`avatar-quick-actions`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/avatar-quick-actions.tsx`; the example shows four actions at 44px and three actions at 36px.
- **What it looks like:** a central avatar contracts to 92% as an outlined circular orbit appears; action buttons bloom radially from the center and settle around the ring, with a 40ms stagger per array index. Hovering one action slightly enlarges it, dims siblings, and reveals its text label above or below based on orbit position.
- **Configuration and motion:** required `items` with icon, label, optional click callback; optional avatar source/fallback, `size=44`, class. Action buttons are 70% of avatar size and orbit radius 95%; the overall canvas is sized to contain the ring. Spring values range 300/25 to 420/22; labels use 380/20. Open starts only on mouse enter over the avatar; moving out of the wrapper closes it. Callback clicks do not explicitly close the orbit. Avatar fallback uses first character or `?`.
- **Accessibility and limits:** although action controls are buttons, the component opens only on mouse hover and active dim/labels are mouse-only. Closed actions remain in the DOM without `inert`, `aria-hidden`, or disabled state; since their buttons retain tab stops, keyboard users can tab to visually collapsed actions. No Escape handling or reduced-motion branch. Zero items divides by zero while calculating angular step; duplicate labels collide as React keys. There is no keyboard/focus opening state. Do not ship without focus-driven disclosure and hidden-state management.
- **Flozio fit:** conditional for a compact contextual set of real actions around a user avatar on pointer-heavy desktop surfaces. For core navigation, mobile-first controls, or actions users must discover, prefer a standard accessible menu/popover with explicit activation.
- **Search tags:** `avatar-actions`, `radial-menu`, `orbit-layout`, `staggered-spring-bloom`, `hover-revealed-labels`, `avatar-context-menu`, `keyboard-focus-trap-risk`, `hidden-tab-stops`, `pointer-only-open`, `no-reduced-motion`.
- **Flavor comparison:** component source content hashes match across all four registry artifacts, and Tailwind 3/4 match. Artifact-level hashes vary by primitive flavor packaging; the source itself uses the shared avatar primitive plus Motion and has no Radix/Base UI behavior fork.

## Avatar Hover Card (`avatar-hover-card`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/avatar-hover-card.tsx`; the example exercises large/default/small trigger sizes, alignment, optional stats, description, and action slots.
- **What it looks like:** 32/40/48px avatar trigger expands beneath itself into a 280px profile card. The avatar uses Motion shared `layoutId` to travel into the card header; name and optional username slide/fade in, then optional biography, stats, and action ReactNode appear in 40ms stagger. Start/center/end alignment is relative to trigger. Card uses popover theme tokens and shadow.
- **Behavior and configuration:** required image URL and name; optional alt, username, description (clamped to two lines), stats, actions slot, size, alignment, and class. Hover-in waits 80ms to open and hover-out waits 100ms to close, allowing pointer travel into the card. Opening removes the trigger avatar from its in-flow slot while preserving the slot's dimensions; Motion matches it to the avatar in the card. Exit fade is 120ms; shared transition spring is 500/35.
- **Accessibility and limits:** the trigger is a `div`, not keyboard focusable or activatable; hover is the sole open mechanism, with no focus equivalent, Escape handling, or reduced-motion path. The profile data and custom action controls have no card/dialog semantics or relationship announced to assistive technology. Timer is not cleared by unmount cleanup. A fixed 280px card can extend beyond viewport at edges; no collision/flip logic. Stats values are strings, so formatting is caller-owned.
- **Flozio fit:** conditional for supplementary profile context on pointer devices where the same facts remain available elsewhere. Not suitable as the only way to access profile details or actions; adapt trigger to an accessible button and add touch/focus/collision behavior for production use.
- **Search tags:** `avatar-profile-card`, `hover-card`, `shared-layout-avatar-morph`, `profile-preview`, `delayed-open-close`, `staggered-content`, `stats-row`, `custom-actions-slot`, `pointer-only-trigger`, `fixed-width-no-collision`.
- **Flavor comparison:** component source content hashes match across all four artifacts; Tailwind 3/4 source and package artifacts match within each primitive family. The implementation uses the shared avatar and button primitives plus Motion; it does not import a Radix or Base UI popover, so its hover behavior is the same across flavors.

## Variable Text (`variable-text`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/variable-text.tsx`; example compares a large `h2` and muted explanatory line.
- **What it looks like/does:** text is split into per-character inline motion spans. A pointer acts as a focal lens: characters within a 100px radius gain weight (400→800) and scale (1→1.25), lift up to 6px, and remain fully opaque; farther characters lighten to weight 250, scale to .93, and opacity .45. The near falloff is quadratic; far falloff is linear to 200px. Each character has its own spring (400/28), and one spring value drives all four visual properties.
- **Configuration and behavior:** required plain string children; optional semantic tag among p/span/h1–h6 and class. Pointer coordinates are measured relative to the text element. Character centers are recalculated on window resize; mouse leave drives every character toward neutral. The code does not require a variable font, despite the docs' Geist-specific claim, though variable fonts make weight interpolation smoother.
- **Accessibility and limits:** text remains text in the DOM, but the effect is pointer-only, has no keyboard/touch equivalent, and has no reduced-motion handling. Parent sets `select-none`, preventing text selection. It creates one React component and several motion values per character and registers a window resize listener per character; large paragraphs can be unnecessarily expensive. Font loading or container reflow without window resize can leave cached character positions stale. `children` cannot be rich text/React nodes.
- **Flozio fit:** candidate for a short hero headline or single display phrase as decorative pointer response; avoid body copy, selectable text, and touch-critical content. Keep a static readable form and avoid using it across long strings.
- **Search tags:** `interactive-typography`, `cursor-proximity`, `variable-font-weight`, `character-splitting`, `spring-field`, `2d-falloff`, `pointer-only`, `select-none`, `per-character-motion-cost`, `no-reduced-motion`.
- **Flavor comparison:** component source hashes are identical across Radix/Base UI and Tailwind 3/4 artifacts; no primitive wrapper or utility-version change affects the behavior.

## Card Carousel Hero (`card-carousel-hero`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/card-carousel-hero.tsx`; example passes four remote/local card-image paths plus custom category, title, and subtitle.
- **What it looks like/does:** centered category pill, large headline, subtitle, then an overlapping horizontal fan of image cards. Cards animate from a small transparent center state: middle grows in first, then pairs expand outward to positions 120px apart per index, scaling down by .1 per distance. GSAP uses .6s `power3.out` tweens with .1s gaps. The component has no actual carousel controls or card selection; it is a one-time entrance reveal of a static card fan.
- **Configuration and limits:** optional category/title/subtitle and cards (`src`, `alt`). Defaults contain generic library-marketing copy and no images; empty cards produce five blank placeholders. `<Image fill>` requires valid Next Image configuration for remote hosts and a positioned image container. `activeIndex` is initialized and observed by the effect but never changed, so it is not a working active-slide state; cards prop changes do not trigger the animation. No keyboard controls, links, autoplay, reduced-motion branch, or GSAP cleanup/context is implemented. Category is rendered as a `Button` but has no action. Docs' prop table describes a different API (description/buttons and richer cards) and is stale relative to source. Hardcoded white/black backgrounds and gray text diverge from theme tokens; `animate-rainbow` depends on an external project style definition.
- **Flozio fit:** conditional visual reference for a static hero with image cards, not a functional carousel. Rebuild the interaction and use Flozio copy/assets before product use; avoid shipping it as-is because its visual affordances imply controls that don't exist.
- **Search tags:** `hero-section`, `static-card-fan`, `gsap-entrance-stagger`, `overlapping-image-cards`, `one-shot-reveal`, `no-carousel-controls`, `blank-default-cards`, `stale-docs-api`, `hardcoded-theme-colors`, `reduced-motion-missing`.
- **Flavor comparison:** source content hash is identical across all four published artifacts; no Radix/Base UI behavior fork and no Tailwind 3/4 transform for this component. Registry artifact hashes can still differ through packaging/dependency metadata.

## Scroll Portrait Wall (`scroll-portrait-wall`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/scroll-portrait-wall.tsx`; example supplies ten named speakers, hides captions, and customizes title/date/hint.
- **What it looks like/does:** a full-width scattered square portrait wall with grayscale/high-contrast photos, a large sticky centered white title using `mix-blend-exclusion`, and a scroll hint. Deterministic rows hold one portrait, with a second every third row; columns are assigned in a repeatable scattered pattern. Each portrait scales from 0→1→0 as it traverses the viewport, scrubbed to scroll progress. The hint fades during the first 40% viewport-height of scroll. Hover scales a photo slightly smaller. Default captions show name/role beneath each image.
- **Responsive and motion behavior:** desired columns default to four, then reduce to at most three below 1024px and two below 640px; empty grid cells preserve the scatter. `prefers-reduced-motion` skips ScrollTrigger and sets portraits to scale 1. GSAP is scoped to section via `useGSAP`, registered for ScrollTrigger in browser, and reverted when responsive column count changes. `speakers`, title/date/hint ReactNodes, columns, caption visibility, and root class are configurable.
- **Accessibility and limits:** section receives an aria-label only when title is a string; each image alt is the person's name and captions are optional. The title is visual sticky content, not a control. Large fixed square grid can be very tall; titles and captions overlap the scrolling art by design. Columns must be a positive integer (code clamps minimum to 1 but does not round fractions). Default speaker names/roles and demo affiliations are illustrative/fabricated and external portrait URLs cycle only five source images across ten people; replace them with permissioned real event data and owned assets. No links/profile actions are provided.
- **Flozio fit:** candidate for a campaign, event, or team showcase where portraits are meaningful atmosphere and the scroll sequence is a deliberate section-scale moment. Keep reduced-motion behavior and replace all sample people/remote assets; avoid on a task-focused product page where the very tall scroll treatment would interrupt flow.
- **Search tags:** `scroll-driven-gallery`, `portrait-wall`, `sticky-exclusion-title`, `gsap-scrolltrigger`, `scrubbed-scale-in-out`, `responsive-columns`, `deterministic-scatter`, `reduced-motion-supported`, `remote-demo-assets`, `illustrative-people-copy`.
- **Flavor comparison:** component source hashes are identical across all four artifacts; it imports no flavor-specific primitive. Tailwind 3/4 and Radix/Base UI do not change its core behavior.

## Scramble Text (`scramble-text`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/scramble-text.tsx`; example uses a large heading and a smaller explanatory line.
- **What it looks like/does:** entering the text with a pointer replaces non-space characters with random letters, digits, and punctuation, then resolves them in an entry-direction wave. The side of entry determines left-to-right or right-to-left order. Unresolved glyphs sit 4px lower, scaleY .85, and dim to .35; resolved characters return to baseline and full opacity with independent springs (y 500/20, scaleY 600/24, opacity 400/28). Glyphs update every 30ms; resolution advances 1.4 ticks (~42ms) per character.
- **Configuration and behavior:** required string children, optional p/span/h1–h6 tag and class. One animation can run at a time; further entry while active is ignored. Spaces remain locked and do not scramble. Timer clears at end and on unmount; text changes reset displayed cells, but an active interval retains its old text closure until that run completes.
- **Accessibility and limits:** the DOM text is replaced by random glyph content during play, which can confuse assistive technology and users reading during the animation. Pointer-only trigger, no reduced-motion or keyboard activation. It uses `split("")` and `text.length`, so astral Unicode characters (emoji and some historic scripts) are split into UTF-16 surrogate halves. State replaces the entire character array every 30ms, making long copy costly. Best kept to very short decorative text.
- **Flozio fit:** conditional for short decorative labels/headlines where a brief cipher effect supports a concept such as security or decoding; never use on instructions, pricing, product facts, or long text. Replace text with an accessible static alternative for non-pointer users.
- **Search tags:** `text-scramble`, `hover-triggered`, `random-glyphs`, `directional-decode-wave`, `30ms-interval`, `per-character-spring`, `short-display-copy`, `pointer-only`, `unicode-surrogate-splitting`, `reduced-motion-missing`.
- **Flavor comparison:** all four component source hashes and full registry artifact hashes match. No flavor-specific primitive, Tailwind transform, or dependency variation.

## Gradient Hero Showcase (`gradient-hero-showcase`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/gradient-hero-showcase.tsx`; example supplies custom copy, two CTAs, and paired dark/light placeholder app screenshots.
- **What it looks like/does:** full-width dark multicolor radial-gradient field behind a centered white heading and subtitle, two CTA buttons, then a framed, rounded product screenshot with a top fade. The first screenshot is dark-mode-only and the second light-mode-only. Copy and CTAs reveal with blur/translate/fade springs, children stagger by 50ms after 750ms; screenshot frame is another reveal group. `AnimatedGradientBackground` defaults `Breathing=false`, so the gradient itself is static after a 2s opacity/scale entrance, despite running a requestAnimationFrame loop continuously. Its breathing option exists in the imported helper but this hero does not expose or enable it.
- **Configuration and limits:** title/description, buttons (`label`, optional href, optional default/gradient variant), and image pairs (`src`, `alt`). Defaults include generic innovation claims, `#` links, and placeholder screenshots; never use those as Flozio copy/proof. The rendered `AnimatedGradientBackground` and `AnimatedGroup` are imported from `components/AnimatedBackground` and `components/animated-group`, but neither helper is included in this public registry item's file list or registry dependencies. A standalone registry install therefore lacks two required local modules unless they are copied separately. Image URLs and CTA destinations are caller-owned. Images use `unoptimized`; default placeholder hosts need to be reachable.
- **Visual/flavor differences:** Tailwind 3 transforms `inset-shadow-2xs` and `dark:inset-shadow-white/20` off the screenshot frame, removing the inset effect. Radix and Base UI component bodies otherwise match; artifact hashes differ by injected button wrapper and package metadata. There is no reduced-motion branch. The two animation helpers and Motion are additional required source/dependency setup beyond the listed `button` registry dependency.
- **Flozio fit:** candidate layout for a hero with a real product screenshot and clear primary action if rebuilt around Flozio typography/colors and bundled helper code. Conditional as a drop-in because registry installation is incomplete, default claims are generic, CTA defaults are dead `#`, and Tailwind 3 loses inner shading.
- **Search tags:** `gradient-hero`, `static-radial-background`, `animated-entrance`, `staggered-blur-reveal`, `dark-light-screenshot-pair`, `screenshot-frame`, `product-preview`, `placeholder-assets`, `missing-helper-registry-files`, `tailwind3-inset-shadow-loss`, `no-reduced-motion`.

## Video Hero Showcase (`video-hero-showcase`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/video-hero-showcase.tsx`; example swaps the default remote video for a bundled demo MP4 and otherwise uses the wildlife copy/links.
- **What it looks like/does:** pale green gradient, very rounded contained hero, clickable badge, large headline and paragraph, two CTAs, and a wide video player with poster. This component itself has no entrance animation; motion is only within the separately imported player controls. The player supports play/pause, stop, ±10s seek, timeline scrub, mute/volume, fullscreen, and keyboard shortcuts while focused; controls auto-hide after 3s of playback inactivity and return on pointer movement.
- **Configuration and limits:** configurable badge text/link, title/subtitle, primary/secondary CTA labels/URLs, video source and poster. Defaults are wildlife copy and Ruixen routes, including a promotional “It's free” claim embedded in primary CTA text. Badge opens a new tab via `window.open` without setting `noopener` features; CTAs use Next Link. Video defaults to a large external MP4 and image; provide approved, optimized media and product-specific links. `VideoPlayer` helper is imported from `components/VideoPlayer` but is not present in this registry item's files or registry dependencies, so the advertised registry install is incomplete unless that helper is separately installed. The helper also needs `@radix-ui/react-direction`, `lucide-react`, `class-variance-authority`, and the shared class utility in addition to media source support.
- **Accessibility and layout:** button/anchor semantics for visible badge and CTAs, plus player control labels and keyboard shortcuts. Player wrapper is focusable and `playsInline`; video has inline controls implementation. Large headline starts at 6xl and only explicitly shrinks at max-sm, while hero has 40px horizontal padding and 4rem corner radius; very narrow screens can feel crowded. Green background, gray subtitle, and fixed rounding are hardcoded rather than Flozio theme roles. Player custom controls are source-derived; no separate observed playback claim.
- **Flozio fit:** conditional for a campaign/marketing hero where product video is the main proof and the surrounding copy is real. Not a direct drop-in until the missing video-player helper is packaged, mobile spacing is adapted, default promo claims/links/media are replaced, and media performance is considered.
- **Search tags:** `video-hero`, `embedded-video-player`, `wildlife-demo-copy`, `badge-link`, `primary-secondary-cta`, `keyboard-video-shortcuts`, `custom-player-controls`, `auto-hide-controls`, `missing-helper-registry-file`, `large-media-payload`, `fixed-rounded-container`.
- **Flavor comparison:** component content hashes match across all four flavors and Tailwind 3/4. Radix/Base UI artifact hashes differ from their wrapper packaging, but this hero consumes only shared button/badge and local VideoPlayer helpers; it has no direct accordion-style flavor logic. The helper itself is absent from the public item artifacts in every flavor.

## Split Feature Showcase (`split-feature-showcase`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/split-feature-showcase.tsx`; example renders its defaults.
- **What it looks like:** sharp, quiet two-cell bento: left cell is an illustrative conversation with sender/reply bubbles, read receipt, status dot, emoji reaction, and endlessly pulsing typing dots; right cell is a seven-label workflow list with center-out opacity hierarchy. On mobile the cells stack; at md they sit side by side. Each cell's visual art is marked `aria-hidden`, while concise text summaries sit below.
- **Motion and triggers:** mount entrance only. Cells rise 20px/fade in with spring 300/28, 120ms apart. Avatar pops, bubbles slide in from opposite sides, read receipt and reaction appear, typing dots begin; right-side labels lift/defocus to sharpness at 70ms intervals. Hovering the two chat bubbles lifts/scales them slightly (spring 500/30). Three typing dots loop at 1.4s with 150ms offsets. The keyframes are inline in a component style tag. No user action changes state.
- **Configuration and limits:** four titles/descriptions and class; the seven workflow labels, conversation, sender names, timestamps, read receipt, avatars, and typing state are hardcoded. The visual implies a live conversation and automated CRM pipeline; those are demo fiction, not component functionality or Flozio product proof. No reduced-motion support. `grid-rows-subgrid` alignment assumes browser subgrid support.
- **Flozio fit:** conditional for an illustrative two-part feature explanation when each side's content is honest. Replace both CRM-specific message mockup and pipeline labels; avoid presenting the perpetual typing dots as a live response or the fake conversation as customer evidence.
- **Search tags:** `split-bento-section`, `chat-product-mockup`, `workflow-list`, `mount-stagger`, `spring-entrance`, `typing-indicator-loop`, `illustrative-only`, `aria-hidden-demo-art`, `hardcoded-feature-copy`, `no-reduced-motion`.
- **Flavor comparison:** component source and artifact hashes match across all four published flavors. No external primitive or Tailwind 3/4 transformation changes this visual.

## Product Feature Hero (`product-feature-hero`)

- **Status:** source-reviewed across all four flavors; not live-verified. Section implementation `registry/ruixenui/product-feature-hero.tsx`; example renders defaults. Public page is under docs/sections, not docs/components.
- **What it looks like:** two-column product pitch: left h2, description, secondary copy, CTA; right framed command palette mockup with search, suggestions, recent files, and deployment/PR actions. Four configurable feature summaries sit below in a two-column mobile / four-column large-screen grid. Right preview is static decoration; its rows do not open commands or files.
- **Motion and behavior:** left copy rises 20px/fades with spring 300/28; right mockup rises 16px/fades with softer 260/24 spring and 120ms offset; each feature rises/fades in 80ms after the prior one. There is no interaction state; sample hover rows are only CSS hover styling.
- **Configuration and limits:** title, description, optional ReactNode secondary copy, CTA label/href, feature title/description list, and class. Default copy makes specific claims about an intelligent editor, local-only privacy, full-codebase context, and no configuration. Those are mock product assertions and must not be reused for Flozio. CTA defaults to `#`. The editor palette uses fixed commands, filenames, keyboard shortcuts, and actions unrelated to Flozio; no reduced-motion branch. Depends on Motion and Lucide icons. `mask-b-from-75%` and related modern utility syntax may have no effect in Tailwind 3, and source variants do not transform it.
- **Flozio fit:** candidate layout for a product explanation paired with a real, accurate product UI preview and four substantiated benefits. Rebuild the preview rows from actual Flozio workflows and supply truthful claims/CTA before use.
- **Search tags:** `product-feature-hero`, `two-column-copy-and-mockup`, `command-palette-preview`, `feature-grid`, `static-interface-art`, `staggered-spring-entrance`, `fake-editor-content`, `unsupported-default-claims`, `dead-cta-default`, `tailwind3-mask-compatibility-risk`.
- **Flavor comparison:** implementation hashes match across all four flavors; Tailwind 3/4 and Radix/Base UI variants have identical component source. They share the same motion and Lucide dependencies; no flavor-specific primitive is used.

## Product Card Hero (`product-card-hero`)

- **Status:** source-reviewed across all four flavors; not live-verified. Section source `registry/ruixenui/product-card-hero.tsx`; example uses defaults. Public docs are under docs/sections.
- **What it looks like:** left visual combines two faint, continuously scrolling rows of product-name/price text behind a masked account/menu card; right side contains a two-line pitch, description, and CTA. Four numbered feature statements follow below. Mobile stacks the hero columns; feature grid is two across, then four at large screens.
- **Motion and behavior:** hero visual and text fade/rise on mount (soft spring 260/24 and 300/28, offset by 80ms). Ticker rows each duplicate six items for a seamless loop; one travels right-to-left over 38s, the other left-to-right over 44s. Row labels and account/menu items have hover color changes but are plain divs and do not act. Tickers loop indefinitely without pause controls.
- **Configuration and limits:** title, description, CTA text/href, four features, and class are configurable. Left account names, menu items, product names, and prices are hardcoded. Feature defaults include unsupported guarantees/claims (sub-second build, <=50ms globally, end-to-end encryption, SOC 2, and source-code locality); none can be used as Flozio facts. CTA defaults to `#`. There is no reduced-motion handling or ticker pause on focus/hover; labels are not marked as decorative even though they resemble a live catalog/account menu. Continuous animation is ambient rather than functional.
- **Flozio fit:** conditional visual reference for a pitch plus ambient ecosystem/pricing ticker, only if the moving items are truthful, useful, and not mistaken for clickable controls. Better to remove or pause the endless ticker on a focused product page; rewrite all default claims and names.
- **Search tags:** `product-card-hero`, `dual-infinite-ticker`, `account-menu-mockup`, `ambient-horizontal-motion`, `two-column-hero`, `numbered-feature-grid`, `decorative-noninteractive-menu`, `unsupported-default-claims`, `dead-cta-default`, `no-reduced-motion`.
- **Flavor comparison:** all four published component source hashes match; no flavor-specific primitive, Tailwind transform, or dependency variation.

## Integration And Stats Section (`integration-and-stats-section`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/integration-and-stats-section.tsx`; example renders defaults. Its docs describe testimonials, integrations, logos, and a card stack, but the actual source is three dashboard/product feature tiles.
- **What it looks like:** an asymmetrical three-card grid: one full-width collaboration/mock-canvas tile above two lower tiles, one operational metrics chart and one AI prompt/skeleton response. Each card has an understated border/background and icon, short headline, and body. At small screens it is a single column; from `sm` it becomes two columns with the first card spanning both.
- **Motion:** cards fade/rise 10px using spring 280/32, 120ms apart. Internal elements use softer/snappier springs and staged delays: canvas document/cursor layers, metric count/bar cascade (38 bars, selected bars lower), and AI prompt/response skeleton. A dot/cursor blink loops continuously. Decorative mockup layers are marked aria-hidden. No controls or runtime data feed exists; every metric, person/cursor, text, state, and sequence is a static illustration. No reduced-motion behavior.
- **Configuration and limits:** no props; copy, fake metrics (`14.2k`, `+8.7%`, `23ms`, `89ms`, `0.02%`), collaboration claims, and AI-builder claim are hardcoded. Should not be presented as Flozio's feature, live telemetry, customer activity, or performance proof. The source's `grid` uses `sm:grid-cols-2`, so tile stacking is preserved for narrow screens.
- **Flozio fit:** conditional visual reference for three related product capabilities, after replacing the mockups and all copy with accurate shipped/vision-labeled Flozio examples. Do not use as evidence of real-time collaboration, live metrics, or AI generation.
- **Search tags:** `product-feature-bento`, `collaboration-mockup`, `metrics-chart-mockup`, `ai-prompt-mockup`, `staggered-card-entrance`, `38-bar-cascade`, `fake-live-metrics`, `unsupported-product-claims`, `nonconfigurable-section`, `no-reduced-motion`.
- **Flavor comparison:** source hashes match across all four published flavors; no primitives or Tailwind transforms are involved. Docs/features description does not match this source's actual composition.

## Rotating Gradient Right (`rotating-gradient-right`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/rotating-gradient-right.tsx`; example wraps defaults in a centered page.
- **What it looks like/does:** viewport-height, hardcoded white/dark-black section with two columns. A 40rem-tall rounded left panel holds a blurred conic rainbow that rotates every 8s behind a black build-status card; right side has a Ruixen pitch and two button-like controls. Status bar says 99/99 and 92%; Cancel and “Try Ruixen UI” have no click handlers, so this is a static illustration, not a working build flow or link.
- **Configuration and limits:** no component props; brand, progress, copy, background colors, button labels, and values are hardcoded. `theme(colors...)` arbitrary gradient utilities are project Tailwind-specific; docs ask users to add a `spin` keyframe even though the class uses Tailwind's named spin animation. No reduced-motion option or pause. Card/button use shared UI primitives; component also imports Lucide arrow. The rotating 8s glow can dominate content and the 40rem panel consumes substantial vertical space on mobile.
- **Flozio fit:** avoid as a drop-in product UI because the fake progress/cancel controls imply live work, with unsupported completion numbers and hardcoded Ruixen branding. The rotating blurred-gradient motif could be adapted for a real processing state, but only when it represents a real cancellable operation and honors reduced motion.
- **Search tags:** `rotating-conic-gradient`, `blurred-rainbow-glow`, `fake-build-progress`, `static-cancel-control`, `8s-infinite-rotation`, `hardcoded-brand`, `oversized-visual-panel`, `no-reduced-motion`, `nonfunctional-cta`.
- **Flavor comparison:** component source is byte-equivalent across all four flavors. No Tailwind transform or Radix/Base UI change; underlying Card/Button primitives are shared dependencies.

## Automated Tasks Panel (`automated-tasks-panel`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/automated-tasks-panel.tsx`; example adds a padded page wrapper and renders defaults.
- **What it looks like/does:** a two-column section with a 320px-high clipped card on the left. Five icon/text task rows are duplicated and scroll continuously upward over 14 seconds, with gradient fades at top/bottom. Right side has a workflow badge, automation pitch, and three badges. At mobile widths, columns stack.
- **Motion and data:** Motion loops the duplicated task list from y `0%` to `-50%` linearly forever. Data is a fixed list of claims about AI notifications, payroll, productivity, social campaigns, and reporting; right-hand copy claims reduced error/time and badges claim 100+ automations/enterprise readiness. There is no item interaction, pause control, data prop, or state update. It imports card/badge primitives, Motion, and Lucide icons.
- **Accessibility and limits:** the repeated rows are not hidden from assistive technology, so duplicate content may be read. Infinite motion has no reduced-motion or hover/focus pause. Icons have no explicit aria-hidden, while rows are noninteractive divs. Several claims and all examples are unsupported placeholders. Hardcoded gray colors, truncated at 320px, and recurring rows may be visually busy when embedded in dense product pages.
- **Flozio fit:** conditional for a real automation catalogue when rows are honest and preferably user-pausable; use static list under reduced motion and keep badges factual. Avoid default copy/badges entirely.
- **Search tags:** `automated-task-list`, `vertical-infinite-scroll`, `duplicated-list-loop`, `14s-linear`, `edge-fade-mask`, `workflow-feature-section`, `static-fake-tasks`, `unsupported-enterprise-claims`, `duplicate-screenreader-content`, `no-reduced-motion`.
- **Flavor comparison:** all four source hashes match; no flavor-specific primitive or Tailwind transformation changes the component body.

## Trusted Clients Showcase (`trusted-clients-showcase`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/trusted-clients-showcase.tsx`; the example supplies eight logo image nodes and a custom title.
- **What it looks like/does:** centered uppercase small heading above a text-or-logo grid: 2 columns by default, 3 at `sm`, 4 at `md`. Items begin transparent and blurred, then appear one by one with an 8px rise and 60ms per-item stagger once 10% of the section enters view. At rest they sit at 40% opacity. Hovering one gives it full opacity and a 2px lift while other logos dim to 20%; the hover dim state resets on leaving the grid.
- **Configuration and behavior:** title, clients (`name`, optional logo ReactNode, optional href), and class. Default client names include Vercel, Linear, Stripe, Notion, Figma, Raycast, Loom, and Pitch. The `Trusted by…` framing is a social-proof claim; these defaults are not evidence that those companies are customers. Custom linked items open a new tab with `noopener noreferrer`. IntersectionObserver disconnects after first entry; fallback sets in-view immediately if unsupported. Entrance timeout tracks client count.
- **Accessibility and limits:** linked entries get an aria-label and keyboard focus, but focus does not trigger spotlight/dim because state is mouse-only. Unlinked logo cells are spans/divs, not actions. Default names and the example's eight logos must never be presented as Flozio customers absent permission/proof. No reduced-motion branch; transition stagger can be long for large lists. Duplicate names collide as keys.
- **Flozio fit:** conditional for an actual approved customer/partner logo row. Strong layout candidate only after using real authorized logos and removing the false default trust claim; on keyboard focus, apply the same spotlight state or omit the dim effect.
- **Search tags:** `customer-logo-grid`, `social-proof-section`, `intersection-observer-reveal`, `staggered-blur-up`, `collective-hover-spotlight`, `responsive-2-3-4-column`, `mouse-only-highlight`, `default-customer-claim-risk`, `no-reduced-motion`.
- **Flavor comparison:** component source and artifact hashes match across all four flavors; no UI primitive, dependency, or Tailwind transformation changes it.

## Bordered Clients Grid (`bordered-clients-grid`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/bordered-clients-grid.tsx`; example replaces defaults with ten SVG wordmark nodes.
- **What it looks like:** 5-column desktop wordmark grid with border/dividers and a small crosshair centered over each outer corner; on mobile it becomes 2 columns, then 5 columns at `md`. Cells tint subtly on hover. Defaults are typographic approximations with per-brand weight, size, letter spacing, case, italic, and one serif face. Can use custom ReactNode logo instead.
- **Configuration and behavior:** optional logos array (`name`, label, font family/weight/size/letter-spacing, italic, uppercase, href, custom node) and class. There is no animation beyond CSS cell tint and wordmark opacity. Optional href is a real external anchor opening a safe new tab; no href means plain text. `aria-label="Trusted by"` labels the whole section.
- **Accessibility and limits:** custom nodes own their accessible text; an image node without alt may leave linked logos unnamed. Grid has no motion/reduced-motion concern. Ten default wordmarks include NVIDIA, OpenAI, GitHub, Tailwind, Vercel, Stripe, Linear, Cloudflare, Zapier, and Laravel; they imply customer trust without any actual customer data. The docs say columns collapse 5→4→3 at lg/md/sm, but actual source is 2 columns below md and 5 at md+; follow source. Demo uses external brand SVGs and should only be used with rights/authorization.
- **Flozio fit:** conditional for verified customer/partner logos or a neutral ecosystem grid where names are accurate. Replace defaults before any production use; do not turn brand approximations into social proof.
- **Search tags:** `bordered-logo-grid`, `typographic-wordmarks`, `corner-crosshair-markers`, `divided-cells`, `hover-tint`, `custom-logo-node`, `responsive-2-to-5-columns`, `default-customer-claim-risk`, `docs-breakpoint-mismatch`.
- **Flavor comparison:** component source hashes match all four flavors; Tailwind 3/4 and Radix/Base UI do not change the implementation.

## Client Carousel Showcase (`client-carousel-showcase`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/client-carousel-showcase.tsx`; example provides twelve logo images and hides section padding.
- **What it looks like/does:** heading over a horizontal logo marquee with 8% faded edges. Eight default text logos are tripled to fill the loop; CSS keyframe translates a full track by one third, continuously moving over 30s by default. Pointer entry pauses the track; pointer position adds a 200px proximity field to each logo (smoothstep, not Gaussian): up to 1.12 scale, 4px lift, and opacity 1 from .35 baseline. Field resets on mouse leave. `reverse` flips track direction; `speed` sets duration seconds.
- **Configuration and limits:** title, client `{name, logo?, href?}` list, speed, reverse, class. Linked logos are real safe new-tab anchors; non-linked logos are spans. Track duplicates three times; when hrefs exist, every copy becomes a separate keyboard/tab stop and assistive-technology link because duplicate sets are not hidden. Pointer pause/highlighting has no focus equivalent or touch behavior. Mousemove loops over every rendered copy and reads/writes each bounding box/style, so cost scales with 3× logo count; no requestAnimationFrame batching. Infinite motion has no reduced-motion default or user pause control for keyboard users.
- **Claim and docs caveats:** default `Trusted by leading teams` and brand list are unverified proof; replace before use. Docs describe doubled track and gaussian influence, while source triples the track and computes smoothstep. Demo SVGs are external brand assets and require authorization.
- **Flozio fit:** conditional for a truthful ecosystem/customer ticker where links and ongoing motion add value. Prefer a static grid where logos are proof, support keyboard/focus pausing, and hide duplicate track copies from assistive tech before shipping.
- **Search tags:** `logo-marquee`, `tripled-track`, `continuous-horizontal-drift`, `pointer-proximity-smoothstep`, `pause-on-pointer-hover`, `speed-direction-props`, `duplicate-links-accessibility`, `default-customer-claim-risk`, `docs-motion-mismatch`, `no-reduced-motion`.
- **Flavor comparison:** component source and artifact hashes match across all four flavors; it has no external UI primitive or Tailwind transform.

## Auto Scrolling Client Carousel (`auto-scrolling-client-carousel`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/auto-scrolling-client-carousel.tsx`; example supplies thirteen SVG logos.
- **What it looks like/does:** two logo ribbons move continuously in opposite directions, with 8% fade masks. Row one uses client order at `speed=35s`; row two reverses clients and scrolls the other way at 1.15× that duration. Each array is tripled and translates by one third for the loop. Logos remain full opacity but start grayscale; hovering a logo restores color and scales/lifts it 1.06/2px with a 400ms overshoot curve. Unlike Client Carousel Showcase, this one never pauses.
- **Configuration and limits:** title, clients (`name`, logo node, optional href), speed, class. A title/default data set claims those companies trust the product, but the names are placeholders and not proof. Demo brand SVGs also represent customers and need authorization. No reduced-motion, hover/focus pause, or accessible pause mechanism. Each logo is duplicated six times across two rows; when links are supplied, duplicates create many repeated keyboard stops and screen-reader links because the repeated copies are not hidden. Hover response is mouse-only.
- **Flozio fit:** conditional for actual authorized customer logos where continuous dual motion is appropriate. Prefer static grid or add pause/reduced-motion support and hide repeated copies from assistive tech before production. Replace the default trust claim/data.
- **Search tags:** `dual-logo-marquee`, `opposite-direction-ribbons`, `tripled-track`, `grayscale-to-color-hover`, `infinite-motion-no-pause`, `speed-prop`, `duplicate-accessibility-stops`, `default-customer-claim-risk`, `no-reduced-motion`.
- **Flavor comparison:** source hashes match across all four artifacts; no package, primitive, or Tailwind variation.

## Footer Pro (`footer-pro`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/footer-pro.tsx`; example exercises four nav columns, three socials, bottom links, and status indicator.
- **What it looks like:** understated full-width footer with top rule; brand mark/name and description at left; navigation columns to the right; bottom row with status, copyright, policy links, separator, and social links. Columns are 2/3/4 at default/sm/lg breakpoints, and the main layout switches from stacked to brand-plus-columns at lg.
- **Configuration and behavior:** custom mark/name/description, columns, social icon components/URLs/optional labels, bottom links, status text, copyright. Default links all point to `#`; default status says “All systems operational” without an actual health check; year is generated from current date. Status has a continuously pinging green dot. To hide status, pass an empty string: the code uses nullish fallback, so explicit `undefined` restores the default despite the source comment saying undefined hides it.
- **Accessibility and limitations:** semantic footer and lists/anchors, but column titles are paragraphs rather than headings, there is no nested `<nav>`, and social `aria-label` is optional so callers can make icon-only links unnamed. Infinite ping has no reduced-motion branch. Documentation's prop table is stale: it describes `logo` and `contact`, but implementation expects `brandMark`, `brandName`, `bottomLinks`, `statusText`, and omits contact. Replace all `#` destinations and verify status/copyright content.
- **Flozio fit:** candidate structural footer after replacing brand/copy/destinations and adding accessible heading/nav structure and meaningful social labels. Only render status if connected to truthful current system status.
- **Search tags:** `multi-column-footer`, `brand-and-navigation`, `status-indicator`, `footer-social-links`, `responsive-2-3-4-columns`, `default-dead-links`, `fake-operational-status`, `stale-docs-props`, `optional-social-accessible-name`, `infinite-ping`.
- **Flavor comparison:** implementation source hashes match across all four flavors; no Radix/Base UI or Tailwind transform affects it.

## Corporate Footer (`corporate-footer`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/corporate-footer.tsx`; example supplies four columns, three inline SVG social icons, and custom copyright.
- **What it looks like:** a large rounded, elevated card inset inside a padded page footer. Brand mark/name and tagline lead; a low-opacity geometric watermark sits behind content; a two/three/four-column navigation grid follows; copyright and optional social links sit at bottom. Link rows use subtle text tint and 0.5px horizontal hover nudge. At mobile the grid uses two columns; three from sm and four at lg.
- **Configuration and behavior:** custom mark/name/tagline, columns, social icon components/hrefs/optional labels, copyright. Defaults are Ruixen brand/copy and `#` nav destinations. It uses Next `Link`; no extra interaction or animation. Corporate style comes from rounded container, watermark, and denser column navigation; no status or bottom policy link field.
- **Accessibility and limits:** semantic `<footer>`, lists, and anchors; column labels are paragraphs, not headings, and there is no `<nav>`. Social `aria-label` is optional, so icon-only links can be unnamed. Watermark is correctly aria-hidden. Documentation is generic rather than a full API reference. All demo/default destinations and brand must be replaced.
- **Flozio fit:** candidate if an inset card footer suits the site's actual layout; use real navigation and brand, promote column labels to semantic headings/navigation landmarks, and provide labels for all social icon links.
- **Search tags:** `inset-card-footer`, `geometric-watermark`, `brand-tagline`, `multi-column-navigation`, `footer-social-links`, `responsive-2-3-4-columns`, `subtle-link-nudge`, `default-dead-links`, `optional-social-accessible-name`.
- **Flavor comparison:** source hashes match for all four flavors; no UI primitive or Tailwind transformation.

## Footer Enterprise (`footer-enterprise`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/footer-enterprise.tsx`; example shows five columns, three socials, and legal bottom links.
- **What it looks like:** edge-to-edge footer with large vertical padding. Brand mark/name and description sit at top beside optional socials; five navigation columns form the middle tier; copyright/legal links close the footer. Navigation uses two columns on mobile, three from sm, five at lg. Compared with Footer Pro, it uses a wider max width and more columns, and has no status display.
- **Configuration and behavior:** mark/name/description, columns, socials with icon component/href/optional label, bottom links, copyright. Defaults are Ruixen brand and all `#` destinations; no animation or runtime behavior. Links are Next `Link` elements.
- **Accessibility and limits:** semantic footer/list/anchors; column headings are paragraphs rather than headings and there's no `<nav>`. Optional social label can produce unnamed icon-only anchors. Sample company/product links are placeholders. Documentation only gives a vague description, not the actual prop contract.
- **Flozio fit:** candidate for a full sitemap footer with real, curated navigation. Replace every default link and brand; add semantic headings/nav and require labels for icon links.
- **Search tags:** `enterprise-footer`, `wide-sitemap`, `five-column-navigation`, `brand-and-social-row`, `responsive-2-3-5-columns`, `legal-bottom-links`, `default-dead-links`, `optional-social-accessible-name`, `no-motion`.
- **Flavor comparison:** source hashes match across all four generated flavors; no primitive or Tailwind transformation changes it.

## Wordmark Footer (`wordmark-footer`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/wordmark-footer.tsx`; example renders the default Ruixen wordmark.
- **What it looks like/does:** short, full-width charcoal band with a huge centered wordmark, faint horizontal hairline near the bottom, and a vertical luminance mask fading the lower letters. A radial white shine follows the pointer with a smoothed lerp at 60fps, written directly to the wordmark's `backgroundImage` without React state updates. Section height is `clamp(100px, 15.5vw, 215px)`; font size `clamp(64px,17vw,240px)` can be larger than the band, intentionally cropping the wordmark. `.wf` custom properties only slightly vary background/line when an ancestor signals dark theme.
- **Motion and configuration:** brandName only; IntersectionObserver starts a 16px rise/fade when 10% in view. Pointer move maps section coordinates to 0–100%, then rAF interpolates 10% toward target each frame; leaving returns shine to (50%,30%). RAF stops when pointer is absent and interpolation settles. Cleanup cancels latest frame. No other navigation or footer content.
- **Accessibility and limits:** decorative text has `user-select:none`, while section cursor says pointer despite no action. Effect is mouse-only with no touch/keyboard equivalent and no reduced-motion policy. It doesn't expose landmark/copyright/navigation content, so it is a branding strip, not a full footer. Very long brand names may crop more severely; component has no width/size props. Hardcoded charcoal/white palette largely ignores the host theme.
- **Flozio fit:** candidate as a decorative bottom-of-page brand signature when a dramatic oversized wordmark fits the brand system. Use a separate accessible brand/footer content area; ensure the wordmark remains legible on narrow screens and change the cursor from pointer if no action exists.
- **Search tags:** `wordmark-band`, `giant-brand-typography`, `pointer-tracked-radial-shine`, `lerped-requestanimationframe`, `vertical-mask-fade`, `intersection-reveal`, `decorative-not-footer-navigation`, `mouse-only`, `hardcoded-dark-palette`, `cursor-pointer-no-action`.
- **Flavor comparison:** core implementation hashes match all four artifacts. Tailwind and primitive flavors do not affect it; styling is mostly inline CSS plus scoped custom properties.

## Hover Gradient Navbar (`hover-gradient-navbar`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/hover-gradient-navbar.tsx`; example renders the fixed menu on a padded page.
- **What it looks like/does:** six-item bottom navigation, full-width at mobile and centered rounded glass-like pill at md+. Each fixed menu item has colored radial glow and flips its icon/label on hover: front face rotates away around its bottom edge while a back face rotates into view from its top; glow scales/fades in. Root nav also sets all descendants to the hover variant when any part is hovered, while each item has its own hover state. Items are Home, Messages, Settings, Profile, Help, Logout.
- **Configuration and behavior:** no props; labels, icons, gradients, colors, and all `href="#"` values are hardcoded. Springs use stiffness 100/damping 20 with 0.5s duration; glow opacity .5s and scale springs 300/25. `position:fixed` anchors bottom, overlays page content unless page reserves room. Mobile hides text labels and shows icons only.
- **Accessibility and limits:** each item renders two identical anchors (front and back) with the same target. The hidden/rotated face remains focusable, creating duplicate tab stops and announcements; mobile labels are CSS-hidden and there is no explicit accessible name on anchors. No focus-driven flip, reduced-motion path, or Escape/state behavior. Fixed bottom nav can overlap content. Links are placeholders; Logout is an anchor-shaped placeholder rather than a real sign-out button/action. Color glow conveys state but no current route indication exists.
- **Flozio fit:** conditional only after rewriting as real navigation, giving every item one accessible control/name, hiding the inactive face from focus/accessibility tree, providing active-route state, and reserving space below fixed nav. Consider using standard bottom nav only in a mobile app-like context.
- **Search tags:** `fixed-bottom-navigation`, `glass-pill`, `per-item-radial-glow`, `3d-flip-hover`, `mobile-icon-only`, `six-hardcoded-items`, `duplicate-focusable-faces`, `placeholder-hrefs`, `fixed-overlay-risk`, `no-reduced-motion`.
- **Flavor comparison:** source content hashes match all four registry variants. Radix/Base UI and Tailwind version do not alter behavior; component uses Motion and Lucide icons, not a UI primitive.

## Floating Navbar (`floating-navbar`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/floating-navbar.tsx`; example renders it inside a small main wrapper.
- **What it looks like/does:** fixed pill navigation with white/dark neutral surface and a spring-animated translucent blue oval beneath the active button. Seven icon buttons show Home, Search, Alerts, Profile, Saved, a second Profile, and Settings; labels are CSS-hidden below `sm`. Active item changes only when clicked; no route, page content, or search/alert action changes.
- **Motion/configuration:** no props. Initial active index is Home. On active change or window resize, component measures selected button and container and animates indicator width/left with spring 400/30. Six Lucide icons plus duplicate Profile. Fixed wrapper includes `mb-64`, pushing the nav substantially above its declared bottom-4 anchor; this does not behave like a conventional bottom-pinned bar. It also has `z-50` and can overlap page content.
- **Accessibility and limits:** native buttons, but no `aria-current`/pressed state. Labels are `display:none` on small screens and there is no explicit aria-label, leaving icon-only mobile controls without reliable names. Duplicate Profile id creates duplicate React keys. Buttons only switch highlight, not navigation or action. Indicator only recalculates on window resize, not arbitrary content/zoom/container changes. No reduced-motion branch.
- **Flozio fit:** conditional only as decorative in-page tab selection where button labels map to real content. Rebuild as real navigation/actions, make mobile names accessible, resolve duplicate item, report active state semantically, and remove/justify the 16rem bottom offset.
- **Search tags:** `floating-nav`, `active-pill-indicator`, `icon-button-tabs`, `spring-measure-and-slide`, `fixed-position`, `mobile-icon-only`, `duplicate-profile-item`, `duplicate-react-key`, `no-real-destinations`, `large-bottom-offset`, `no-reduced-motion`.
- **Documentation mismatch:** docs describe show/hide based on scroll direction, but source has no scroll listener and remains rendered.
- **Flavor comparison:** implementation hashes match all four artifacts; no wrapper or Tailwind transformation.

## Expandable Menu Navbar (`expandable-menu-navbar`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/expandable-menu-navbar.tsx`; example uses the grouped menu defaults.
- **What it looks like/does:** a 56px pill inside a fixed-height host expands into a scrollable, centered grouped directory. A dim/backdrop-blurred scrim covers the host; header presents mark, brand, shortcut chip, Menu/Close text and rotating chevron. Groups have mono uppercase headings, labels with right-aligned metadata and hover-revealed chevrons. Footer has a pinging status dot and version.
- **Motion and interaction:** accessible button toggles `aria-expanded` and controls panel; Escape closes. Height springs 280/32 to measured host height minus 32px. Scrim fades over .22s, panel over .18s; section headers and links fade/rise with 40ms group and 22ms item staggers; status appears after .36s. ResizeObserver updates available panel height and disconnects on unmount. Scroll position resets to top each time it opens. External items use target blank plus `noopener noreferrer`.
- **Configuration and limits:** brand node/name, sections/items (`label`, optional `meta`,`href`,`external`), status, version, shortcut, host height, class. Most default items have no href and therefore render as `#`; `external` affects target/rel only. “Available” status/version are static text despite the pulsing dot. Escape works, but no focus restoration is handled if Escape is pressed while focus is on a panel link. Empty/malformed section arrays are accepted; no route-active state. No reduced-motion branch; continuous status ping.
- **Flozio fit:** candidate for a contained grouped directory/portfolio menu when host-height behavior suits the page. Populate real destinations, make status truthful or remove the ping, provide current-page semantics, and return focus to toggle when Escape closes from a link.
- **Search tags:** `expandable-grouped-menu`, `spring-height-disclosure`, `scrollable-panel`, `grouped-navigation`, `escape-to-close`, `aria-expanded-controls`, `metadata-trailing-values`, `fixed-height-host`, `placeholder-hrefs`, `static-status-pulse`, `no-reduced-motion`.
- **Flavor comparison:** source hashes are identical across Radix/Base UI and Tailwind 3/4; this is a Motion-only section without primitive wrappers.

## Luma Bar (`luma-bar`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/luma-bar.tsx`; example renders six fixed items.
- **What it looks like/does:** centered fixed bottom glass-like bar, translucent white/dark backdrop, six 56px icon buttons, and a large blurred blue-purple glow behind the selected slot. Selected icon scales to 1.4; hover scales to 1.2; hovering reveals a small tooltip above it. Active state changes only by click, with no page navigation/content action.
- **Motion and layout:** Motion shared-layout id `active-indicator`; glow's `left` is calculated as equal sixths of the container and springs at 500/30. Buttons spring-scale on hover and selection. Parent has fixed gap 24px and padding, so total intrinsic width is about 500px and can exceed narrow viewport width; no responsive gap/size adjustment.
- **Accessibility and limits:** buttons have no explicit accessible labels or selected-state attributes; tooltip is a sibling shown via mouse hover and isn't connected by `aria-describedby`. Lucide-only icon content may not produce a meaningful button name. No keyboard tooltip, route/action, Escape, reduced-motion handling, or space reservation for fixed bar. Glow positioning assumes equal slots despite padding/gaps, so its computed sixth-based center may not align exactly with button centers. `layoutId` is constant and item list is fixed.
- **Flozio fit:** conditional for app-like tab controls after adding accessible labels/pressed state, real actions, responsive width, keyboard tooltip behavior, and content offset. Avoid treating the demo's selected icon as route navigation.
- **Search tags:** `glass-bottom-bar`, `blurred-active-glow`, `selected-icon-scale`, `hover-tooltip`, `fixed-six-item-tabs`, `no-accessible-labels`, `no-real-navigation`, `mobile-width-overflow-risk`, `no-reduced-motion`.
- **Flavor comparison:** all four component content hashes match. No Radix/Base UI or Tailwind transform.

## Promote Header (`promote-header`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/promote-header.tsx`; example renders its non-configurable defaults.
- **What it looks like:** full marketing header with announcement strip, sticky translucent desktop bar, brand image, active route links, resource hover/focus mega-menu, search field, theme toggle, sign-in/get-started CTAs, plus a slide-in mobile dialog with search, nav, quick links, CTAs, theme toggle, and contact row. `usePathname` drives active links (local pathname fallback outside router). No Motion library; CSS transforms/opacity transition the burger, dropdown, and drawer.
- **Behavior and claims:** all copy/routes/resource entries, announcement, logo URL, and CTAs are hardcoded to Ruixen. Search fields have no filtering or submit behavior; resource dropdown is disclosure-by-hover/focus-within but its button has no expanded/control state. Theme reads localStorage key `theme` or system preference, mutates `documentElement.classList`, and writes localStorage directly; it can conflict with providers such as `next-themes`, doesn't watch later system preference changes, and doesn't sync other tabs. Active route uses `startsWith`, which can mark prefix-collision paths active.
- **Accessibility and limits:** includes skip-to-content link, `aria-current` on active desktop/mobile links, labeled menu toggle, and role=dialog/aria-modal. But the dialog lacks an accessible label, focus trap, initial/return focus, and Escape handler. When closed it uses `aria-hidden` and pointer-events-none but does not remove descendants from keyboard tab order, so offscreen inputs/links remain focusable. Theme controls are desktop and mobile, but no current-state pressed/announcement. Static hero logo loads from external CDN. Announcement comment says optional but no prop exists. Main styling uses hardcoded zinc instead of design-system tokens; no reduced-motion preference for the drawer transition.
- **Flozio fit:** candidate structural reference for a responsive SaaS header because it includes nav, resource menu, CTAs, and mobile drawer. Not a drop-in: make content configurable, wire search, use Flozio's actual routes/assets, integrate theme provider, add complete dialog focus/keyboard behavior, and prevent closed drawer tab stops.
- **Search tags:** `sticky-marketing-header`, `announcement-bar`, `desktop-mega-menu`, `mobile-slide-drawer`, `theme-toggle`, `skip-to-content`, `route-aware-nav`, `nonfunctional-search`, `direct-document-theme-mutation`, `closed-dialog-tab-stops`, `focus-management-missing`, `hardcoded-brand-and-links`.
- **Flavor comparison:** component hashes are identical across all four artifacts; Tailwind 3/4 and Radix/Base UI do not alter source behavior. It depends on Next navigation/link and Lucide icons, not a UI primitive.

## Pricing Plans (`pricing-plans`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/pricing-plans.tsx`; example renders defaults.
- **What it looks like/does:** centered pricing heading/copy, monthly/yearly two-button pill with sliding half-width indicator, then three vertically stacked mobile / side-by-side md plan cards. Cards fade/rise 20px in 400ms with 100ms stagger; Pro is visually emphasized by ring/shadow. Each shows tier pill, price/type suffix, description, CTA, and checked feature list.
- **Configuration and state:** no props; all three offerings are hardcoded agency services: $1,999 one-time setup, Pro $499 monthly or $4,999 yearly, and custom enterprise. Toggle updates billing and the matching button text/price/type; first and third plan remain fixed. Action buttons have no handlers or destinations. Cards import Motion and Lucide check marks; manifest also lists button/card registry dependencies even though the implementation renders its own elements and doesn't import them.
- **Truth/accessibility limits:** prices, delivery timelines, promises, unlimited-library access, support, and services are vendor claims, not Flozio facts. Toggle buttons have no `aria-pressed`, radio/switch role, or programmatically exposed selection; indicator is decorative. CTAs are inert buttons. `/one-time` is shown as a price suffix for Sprint. No reduced-motion branch. Default appearance hardcodes white/zinc rather than semantic theme roles.
- **Flozio fit:** conditional layout reference after replacing the complete offer/pricing matrix with approved, current Flozio terms and wiring CTAs. Use a native radio group or button pressed state for billing and semantic headings; never reuse price/feature claims.
- **Search tags:** `three-tier-pricing-cards`, `monthly-yearly-toggle`, `sliding-billing-indicator`, `popular-plan-highlight`, `staggered-card-entrance`, `agency-services-defaults`, `inert-cta-buttons`, `billing-state-not-announced`, `unsupported-price-and-scope-claims`, `no-reduced-motion`.
- **Flavor comparison:** all four component hashes match; no flavor-specific primitives or Tailwind transforms.

## Pricing Comparison (`pricing-comparison`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/pricing-comparison.tsx`; example replaces defaults with two custom plans/categories.
- **What it looks like:** large centered heading, Pricing badge, descriptive paragraph and onboarding/support notice above a feature matrix. Desktop layout reserves one label column and three plan columns; plan cards show name, price, description, and CTA, then category bars and check/minus/string cells. One icon/button per plan uses shared Button. Example uses two plan objects, exposing a fixed-layout mismatch: source always styles category header `col-span-4` and has a 4-column desktop grid, so plans other than exactly three don't align with the declared matrix. At mobile, only `md:grid-cols-4` applies; feature labels/values flow as ordinary implicit grid items rather than a responsive table/scroll matrix.
- **Configuration and behavior:** plans and feature categories are configurable. Each plan has name, price string, description, CTA text, icon, button variant, and boolean/string feature map; categories define title and `{key,label}` rows. No billing toggle, currency math, or CTA callbacks. The default footnote promises free onboarding, Slack support, and monthly updates; plans claim SSO, encryption, AI, collaboration, backups, deployment, monitoring, and support at fixed prices. These are sample facts, not Flozio proof. Every CTA is a button with no handler.
- **Accessibility and limits:** div-grid rather than `<table>`/row/column header semantics, so assistive technology won't understand comparison relationships. Check/minus glyphs have no explicit accessible text; color/icon alone communicates inclusion. Button actions are inert. `plans.map` with index keys and categories/items with index keys can destabilize when reordered. `/ month` is hardcoded for every plan, including custom prices. Default values are unverified feature claims. No reduced-motion issue because source is static.
- **Flozio fit:** conditional if rebuilt as a real responsive comparison with approved plans/claims, semantic table headers or equivalent associations, and working per-plan CTA. Current layout works only for exactly three plan columns at desktop and is not mobile matrix-ready.
- **Search tags:** `pricing-feature-matrix`, `plan-cards-plus-feature-rows`, `boolean-feature-checks`, `custom-plan-data`, `fixed-three-plan-layout`, `mobile-grid-flow-risk`, `div-grid-no-table-semantics`, `inert-plan-ctas`, `hardcoded-monthly-suffix`, `unsupported-pricing-claims`.
- **Flavor comparison:** all four source hashes match and source uses shared Button. No Radix/Base UI or Tailwind flavor transform.

## Pricing Feature Matrix (`pricing-feature-matrix`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/pricing-feature-matrix.tsx`; demo renders the design-system defaults.
- **What it looks like:** sticky feature-name column plus plan columns, each with icon/name at the top, check/X/custom-value cells, and CTA link at the bottom. Desktop is built for one feature column plus exactly three plan columns; final plan gets a right divider. Mobile switches to a two-column grid but hides every plan header and all CTA controls, so values no longer identify their plan and purchase actions disappear. The matrix itself has no heading/intro.
- **Configuration and behavior:** categories (title/description/icon/features), plans (name/icon/highlight, keyed feature map, CTA label/href/variant), and class. Feature descriptions add per-row question-mark tooltip. Actual source flattens category features and never renders category titles, descriptions, or icons, despite accepting them and docs describing categories. Plan data has no price field, so this is a feature matrix rather than full pricing comparison. Defaults claim extensive design-token counts, Figma integration, collaboration, code generation, analytics/accessibility audits, unlimited quotas, and free trial; use only verified facts.
- **Accessibility/layout limitations:** div-based grid rather than semantic table; plan/feature associations are not announced as row/column headers. Tooltip trigger's accessible text is only `?`. Mobile hides plan names and CTA. Fixed desktop structure assumes exactly three plans, though props permit any count. All default links are `#`. No motion/reduced-motion issue. Requires Hugeicons packages and shadcn Tooltip primitive; custom CTA variants are raw anchors, not shared Button.
- **Flavor comparison:** Tailwind 3 transforms the highlighted CTA's `var(--color-primary)` mix color to `hsl(var(--primary))`; Radix and Base UI artifact bodies otherwise match within each Tailwind version, with shared Tooltip wrapper packaging. The Tailwind 3 change is a color-syntax compatibility change and should be reviewed along with theme variables.
- **Flozio fit:** conditional for a real feature matrix after adding actual plan names on mobile, semantic relationships, working links, and showing category headings. Rebuild from accurate feature availability; do not copy design-system claims or trial CTA.
- **Search tags:** `pricing-feature-matrix`, `sticky-plan-headers`, `check-cross-value-cells`, `feature-description-tooltips`, `category-props-not-rendered`, `no-price-field`, `three-plan-desktop-assumption`, `mobile-plan-labels-hidden`, `mobile-cta-hidden`, `div-grid-no-table-semantics`, `tailwind3-primary-variable-transform`, `unsupported-plan-claims`.

## Subscription Plans (`subscription-plans`)

- **Status:** source-reviewed across all four flavors; not live-verified. Source `registry/ruixenui/subscription-plans.tsx`; example passes Basic/Premium/Team custom text and prices.
- **What it looks like:** first two plan cards side by side at md (stacked on mobile), with square corners and hover shadow; a third plan, when present, appears as a separate full-width card underneath. The recommended top card gets a thicker green outline and “Recommended” label. Cards show title, price/billing, bulleted checks and CTA.
- **Configuration and limits:** optional array of title/price/billing/features/button/recommended; no per-plan href or CTA destination. First two entries are `slice(0,2)`; only `plans[2]` is rendered as the third card, so entries after index 2 are silently dropped. All buttons route to the same hardcoded Ruixen URL. The enterprise button wraps a Next Link inside Button without `asChild`, producing nested interactive elements; first two correctly use `asChild`. Defaults make Ruixen component-count, licensing, update, support, pricing, and team-size claims; never copy those into Flozio.
- **Accessibility/Flozio fit:** headings/lists and intended links are present, but check icons have no explicit aria-hidden/label; card landmarks are straightforward. Candidate visual structure for two main offers plus optional enterprise tier after replacing facts and adding destination per plan. Fix CTA destination API and third nested Button/Link before shipping.
- **Search tags:** `subscription-pricing-cards`, `two-primary-plus-enterprise`, `recommended-tier`, `responsive-stacked-cards`, `custom-plan-copy`, `hardcoded-shared-cta-url`, `third-card-nested-interactive`, `plans-after-third-dropped`, `unsupported-license-and-price-claims`.
- **Flavor comparison:** source hashes match across all four flavors; Tailwind and Radix/Base UI do not change component source.

## Pricing Flow (`pricing-flow`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/pricing-flow.tsx`; example supplies Basic/Premium custom data and starts annually.
- **What it looks like/does:** centered pricing header, monthly/annual toggle switch, and one/two-column plan cards. Highlighted plan may add blue border and blurred glow. Switching billing updates every price and billed-period line; price text exits upward and fades then enters from below over .2s, as does billing label. Cards include description, CTA, and feature rows.
- **Configuration/state:** plans include id/title/description/monthly and annual numeric prices, optional badge, CTA text, features, and link; optional `defaultBillPlan` initializes monthly/annually state. This is an initial value, not controlled state. Toggle works but exposes no `aria-checked`/pressed/current semantics and is not associated with its Monthly/Annually labels. CTA defaults use `#`; button is rendered as Button containing an anchor (nested interactive elements). Heading copy describes AI content generation and default plans make Ruixen component-count, licensing, support, Figma, team, and project claims.
- **Accessibility and limits:** decorative price/billing motion has no reduced-motion branch. Feature checks and badges are not semantically labeled beyond their adjacent copy. Prices are numeric dollars only; no currency/locale, discount calculation, or disclosure of yearly savings. `plan.badge` controls highlight style and badge glow but badge text itself is not visibly rendered in current source. Claims/defaults and dead links require replacement.
- **Flozio fit:** conditional as a pricing layout after using verified terms, exposing an accessible billing toggle, fixing CTA markup/targets, showing actual badge text or removing the badge field, and respecting reduced motion.
- **Search tags:** `monthly-annual-pricing-toggle`, `animated-price-transition`, `two-column-plans`, `badge-highlight`, `numeric-price-props`, `billing-toggle-state-not-announced`, `nested-button-anchor`, `badge-text-not-rendered`, `default-dead-links`, `unsupported-plan-claims`, `no-reduced-motion`.
- **Flavor comparison:** component content hashes match across all four flavors; no primitive or Tailwind transformation.

## Pricing with User Scaling (`pricing-with-user-scaling`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/pricing-with-user-scaling.tsx`; docs describe seat-based pricing and the example substitutes five custom tiers with three users selected initially.
- **What it looks like/does:** a pricing section with an annual/monthly pill control and user-count stepper above five equal-width cards. Each card shows title, multiplied price, billing period, animated billed-period caption, CTA, and check-list. Monthly/annual selection switches price and caption; plus/minus changes the count. Caption transitions slide/fade vertically over 200ms through Motion.
- **Configuration and limits:** caller can pass plans, `defaultBilling`, and `defaultUsers`. Those defaults initialize local state only. Each entered price is multiplied by users; annual values are annual totals (the default calculates monthly × 12 × 0.8). The grid stays `md:grid-cols-5` even if a custom plan array has a different length. Increment has no maximum; decrement clamps to one, but initial `defaultUsers` is not clamped. All card CTA buttons are inert. No heading or intro is included.
- **Accessibility/truth limits:** billing buttons do not expose selected state; stepper icon buttons have no accessible names; count is plain text. No reduced-motion branch. Defaults/demo assert prices, “volts,” personal/commercial licenses, integrations, analytics, support, and product features that are not Flozio facts. Annual copy says “Save 20%” regardless of custom plan data.
- **Flozio fit:** conditional visual reference for per-seat pricing only after using verified price/billing rules, making the plan grid count-aware, adding heading/intro and real destinations, and labeling/semantically exposing the controls.
- **Search tags:** `seat-based-pricing`, `monthly-annual-toggle`, `annual-discount`, `user-count-stepper`, `per-seat-price-multiplication`, `five-column-plan-grid`, `inert-ctas`, `unlabeled-icon-buttons`, `billing-state-not-announced`, `initial-only-default-state`, `unsupported-volts-and-license-claims`.
- **Flavor comparison:** implementation content matches across all four. Registry artifacts differ in dependency packaging for Base UI; no component behavior or Tailwind source transform found.

## Pricing Cards with Tooltips (`pricing-cards-tooltip`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/pricing-cards-tooltip.tsx`; the attached example uses defaults.
- **What it looks like/does:** clean two-tier comparison with uppercase labels, large prices, pill CTAs, explanatory copy, and divided feature lists. Optional info icons reveal short feature explanations in tooltips. The highlighted tier receives a rose gradient CTA. Six decorative X marks can frame the section.
- **Configuration and behavior:** accepts arbitrary `tiers`, `showCornerMarks`, and container `className`; each tier accepts label, price/suffix, CTA label/URL, description, features with optional tooltip, and highlight boolean. Layout becomes two columns at `md` regardless of tier count. CTA is a real anchor but absent URL falls back to `#`. There is no billing state or motion.
- **Accessibility/truth limits:** info icon button has no accessible name; tooltip content depends on that trigger. Feature check icons do not expose explicit status text. Docs claim corner marks default true, while source defaults false. Defaults include unsupported project counts, API limits, response SLAs, team seats, and “unlimited” claims. Feature rows use array indexes as keys.
- **Flozio fit:** conditional layout reference after replacing all offer facts, correcting accessible tooltip triggers, deciding how non-two-tier counts should flow, and wiring real destinations.
- **Search tags:** `two-column-pricing-cards`, `feature-list-tooltips`, `highlighted-tier`, `decorative-corner-marks`, `custom-tier-data`, `icon-only-tooltip-trigger`, `fallback-hash-cta`, `fixed-two-column-layout`, `docs-default-mismatch`, `unsupported-pricing-and-sla-claims`.
- **Flavor comparison:** component implementation matches across all four; Base UI flavors package a different shared Tooltip primitive. No component-level Tailwind transformation.

## Staged Pricing (`staged-pricing`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/staged-pricing.tsx`; reviewed docs and four-tier demo.
- **What it looks like/does:** centered heading/description, sliding monthly/annual segmented control, then one-to-four responsive plan cards framed by fine grid lines and crosshairs on large screens. Featured plan gets a ring and filled CTA. CSS transitions move prices vertically and crossfade the billed-period caption; toggle pill moves over 500ms. No motion package is used.
- **Configuration/variations:** title and description accept React nodes; plans configure name, audience line, feature list, monthly and annual display values, optional savings percent, CTA, highlight, and price caption. Grid adapts to 1–4 plans at large breakpoints; counts above four fall back to four columns without validation. `defaultCycle` initializes uncontrolled state; `hideToggle` freezes that initial selection. Annual price is documented as per-user/month billed annually, not an annual lump sum; caller provides any savings percentage rather than the component calculating it. `priceCaption` replaces the cycle-aware caption.
- **Accessibility/truth limits:** billing buttons use `aria-pressed`; inactive price/caption spans are hidden from assistive technology. A CTA with `href` uses Button `asChild` and Next Link; without `href` it renders an inert button with a span. No reduced-motion branch. Demo/default copy claims pricing, growth stages, SSO/SCIM, SOC 2, support, analytics, and feature availability; treat as sample text only. The section emits an `h1`, which may conflict with page heading hierarchy.
- **Flozio fit:** conditional section pattern for real tiered offers after confirming price semantics, reducing heading level to fit page hierarchy, supplying verified feature copy and CTA destinations, and honoring reduced-motion preferences.
- **Search tags:** `staged-pricing-section`, `monthly-annual-toggle`, `slide-up-price-transition`, `crossfading-billing-caption`, `decorative-grid-frame`, `one-to-four-plan-layout`, `highlighted-tier`, `annual-savings-badge`, `pressed-state-toggle`, `inert-cta-without-href`, `sample-enterprise-claims`, `tailwind3-border-variable-transform`, `no-reduced-motion`.
- **Flavor comparison:** Radix and Base UI component bodies match within each Tailwind version. Tailwind 3 rewrites three `var(--color-border)` gradient uses to `hsl(var(--border))`; this is a theme-variable compatibility transform. Registry package hashes differ by primitive wrapper/dependency metadata.

## Case Study Tabs (`case-study-tabs`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/case-study-tabs.tsx`; demo supplies three testimonial-only examples.
- **What it looks like/does:** embossed star row, logo-only brand tabs on a softly masked border, a thin underline colored per brand, and a quote/author panel. Cases can add a larger headline and a “read case study” link above the quote. With only quote and author, the content centers and the tab bar centers; top-block cases use left alignment. Underline position/width are measured from the active tab and animate over 300ms; ResizeObserver keeps measurements current.
- **Configuration/variations:** required case list with unique ID, accessible brand name, logo ReactNode, optional accent color, quote/author and optional headline/CTA; optional default active ID and star count. Avatar supports image or initial fallback. Tab state is internal and initialized from `defaultCaseId`; bad initial IDs fall back to the first panel for content but still pass the bad value into the tab primitive. Empty case lists return null.
- **Accessibility/truth limits:** selection and keyboard behavior come from the shared Tabs primitive; tab triggers receive the brand name. Decorative stars are not explicitly hidden from assistive technology. Demo and docs include fabricated company names, endorsements, and outcome claims; do not reuse as proof. No reduced-motion branch for the underline.
- **Flozio fit:** conditional trust-story pattern after inserting only approved customer evidence, checking `defaultCaseId` against the supplied IDs, and deciding how to treat decorative stars and motion preferences.
- **Search tags:** `customer-case-study-tabs`, `brand-logo-tabs`, `accent-colored-underline`, `resizable-indicator-measurement`, `quote-and-author`, `optional-case-study-cta`, `decorative-star-row`, `fictitious-customer-proof`, `reactnode-branding`, `tabs-accessibility-inherited`.
- **Flavor comparison:** all four component artifacts match byte-for-byte; no component or Tailwind transform detected.

## Customer Story Stack (`customer-story-stack`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/customer-story-stack.tsx`; reviewed docs and three-case demo.
- **What it actually looks like/does:** one centered story at a time in a thin framed surface with corner crosshairs: company logo, large serif-quoted testimonial, author avatar/name/role, and optionally two metrics below. Prev/next circular buttons and labeled dots sit beneath; a “read more” link is optional. Changing stories remounts the keyed card for a 500ms fade-in. Touch listeners compare horizontal movement; a swipe beyond the configurable 50px threshold changes story.
- **Docs mismatch and variations:** docs claim layered ghost cards, vertical prev/next navigation, a vertical swipe threshold, and a five-icon metrics treatment. None exists in the implementation. It is a single card with controls beneath, has only a pair of metric columns, and tests horizontal `dx` while `touchAction` is `pan-y`; consequently vertical scrolling remains available while horizontal swipes navigate. Empty data returns null. Read-more destination is caller-provided; demo uses `#`.
- **Accessibility/truth limits:** prev/next and story dots have labels; the selected dot has `aria-current`. No keyboard arrow handler is implemented. Demo names real-world brands and invents quotes, people, and performance statistics; these are sample claims, not evidence. No reduced-motion branch.
- **Flozio fit:** conditional for a genuine customer-story module after correcting the docs discrepancy in any fork, using approved evidence, and considering keyboard navigation/reduced motion.
- **Search tags:** `customer-testimonial-carousel`, `single-framed-story`, `touch-swipe-navigation`, `previous-next-controls`, `two-story-metrics`, `keyed-fade-transition`, `docs-implementation-mismatch`, `horizontal-swipe-despite-doc-label`, `fictitious-customer-metrics`, `hash-read-more-link`.
- **Flavor comparison:** Tailwind 3 changes two border-gradient references from `var(--color-border)` to `hsl(var(--border))`. Radix/Base UI component bodies match within each Tailwind version.

## Featured Portrait Testimonial (`featured-portrait-testimonial`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/featured-portrait-testimonial.tsx`; the five-item demo fills portrait, quote, author, company mark, and favorite tags.
- **What it looks like/does:** responsive two-column module: the active soft-tinted quote/author/favorites card on the left and a horizontal strip of inactive portrait cards on the right. Inactive photos are grayscale and lift slightly on hover. Clicking a selector promotes it; the outgoing quote crossfades over 450ms, and portraits slide/reposition over 650ms. Previous/next buttons and ArrowLeft/ArrowRight keyboard handling are present; the containing carousel region uses `aria-live="polite"`.
- **Configuration/variations:** supports eyebrow/heading/description, initial index, favorites caption, inactive card width, item quote/author/image/company/favorites and per-item background classes. Empty lists return null; initial index is clamped. Component source only exposes `inactiveCardWidth` (default 240px); docs describe `activeWidth` and `cardHeight`, which are not implemented, and cite a 280px default. The selector track uses a fixed pixel width and its parent clips overflow; inspect fit for narrow layouts rather than assuming the docs' responsive-width claim.
- **Accessibility/truth limits:** inactive buttons and nav controls are named and keyboard focus styles exist; keyboard arrows work on the focusable carousel wrapper. The active portrait selector is hidden only with opacity and `pointer-events:none`, leaving its button keyboard-focusable. No reduced-motion alternative. Demo/testimonials and implied customer outcomes are fictional sample data.
- **Flozio fit:** conditional for editorial testimonial proof after swapping in verified statements, fixing hidden-focus behavior, aligning documented/API props, fitting the track to available width, and respecting reduced-motion settings.
- **Search tags:** `portrait-testimonial-carousel`, `grayscale-portrait-selector`, `expanded-active-quote-card`, `multi-item-horizontal-track`, `crossfade-and-slide-motion`, `keyboard-arrow-navigation`, `aria-live-carousel`, `fixed-pixel-inactive-card-width`, `hidden-active-focusable-card`, `docs-props-mismatch`, `fictitious-testimonials`, `no-reduced-motion`.
- **Flavor comparison:** all four component artifacts match; Base UI flavor registry metadata changes the shared Avatar packaging, not this component body.

## Slide To Delete Button (`slide-to-delete-button`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/slide-to-delete-button.tsx`; demo logs confirmation to console.
- **What it looks like/does:** compact glass-like 220×44 horizontal track, draggable 40px thumb with trash glyph, red fill that follows the thumb, and instruction text that fades as it moves. Drag end confirms after the thumb passes 85% of the available travel; then the thumb disappears and the confirmed label remains. Optional synthesized tick sound defaults on.
- **Configuration/variations:** `label`, `confirmedLabel`, `onConfirm`, `sound`, and inline `style`. Confirmation is one-way; there is no reset or controlled state. Track/drag values are hardcoded, while external styles can override dimensions and disrupt the internal geometry.
- **Accessibility/reuse limits:** despite its name/docs, the track is a `div` and draggable thumb is a motion `div`, with no button semantics, keyboard confirmation, or accessible instruction. Styling and sound are not reduced for user preferences. A sound-enabled confirmation can fail where Web Audio is unavailable. Docs list unsupported props (`icon`, `dragLimit`, `className`, `onClick`, `deletedLabel`) and omit actual `confirmedLabel`, `sound`, `style`, `onConfirm`. The action is destructive: only wire it to an explicit, reversible confirmation flow appropriate to the consequence.
- **Flozio fit:** only as a deliberate destructive-action affordance after adding keyboard/screen-reader support, a reset path, preference handling, correct prop docs, and a clear undo/recovery model.
- **Search tags:** `destructive-action-confirmation`, `horizontal-drag-threshold`, `motion-value-progress-fill`, `one-way-confirmed-state`, `optional-generated-tick-sound`, `fixed-220px-track`, `custom-inline-css`, `not-semantic-button`, `pointer-only-interaction`, `docs-props-mismatch`, `no-reduced-motion`.
- **Flavor comparison:** all four artifact hashes match; component has no UI primitive or Tailwind flavor adaptation.

## Glow Link Button (`glow-link-button`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/glow-link-button.tsx`; demo shows Ruixen and GitHub destinations.
- **What it looks like/does:** glass pill anchor with cursor-following radial highlight, subtle external-arrow nudge and spring scale on hover/tap. Default spring is stiffness 500/damping 30 for the pill and 400/20 for the arrow. Click plays a short generated tick unless `sound={false}`.
- **Configuration/limits:** supports `label`, `href`, `sound`, and inline `style`; defaults to “Explore on GitHub,” `#`, and sound on. It always sets `target="_blank"` with `rel="noopener noreferrer"`, even for internal destinations and `#`. Glow position is tracked from mouse movement, so touch has no equivalent follow effect. Each instance injects a style block and embeds hardcoded glass colors, with `.dark`/`[data-theme=dark]` selectors rather than semantic theme tokens.
- **Accessibility/truth limits:** semantic anchor retains keyboard activation and text label; `outline: none` removes the default outline without adding a focus-visible replacement. Motion/hover has no reduced-motion handling. Docs claim a `className` prop and a different default label; actual source provides `style`, `sound`, and default label above. Default `#` opens a new blank tab.
- **Flozio fit:** conditional CTA treatment after using a real destination, deciding internal vs external navigation, adding visible focus and reduced-motion behavior, and replacing the sound default with an intentional preference.
- **Search tags:** `external-link-cta`, `cursor-following-radial-glow`, `spring-hover-scale`, `arrow-nudge`, `optional-generated-click-sound`, `new-tab-anchor`, `default-hash-target`, `custom-inline-css`, `docs-props-mismatch`, `no-reduced-motion`.
- **Flavor comparison:** all four artifact hashes match; no component or Tailwind transformation.

## Circular Stepper Input (`circular-stepper-input`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/circular-stepper-input.tsx`; demo is a 0–100 “Volume” control at step 5.
- **What it looks like/does:** glass panel with circular progress ring, centered numeric value and “of max” caption, +/- controls, and min/max labels. Pointer position around the SVG maps to a value; spring animation updates the ring and the number crossfades/scales. Buttons clamp step changes to min/max. Wrapper enters with a 350ms fade/rise; optional tick sound defaults on.
- **Configuration and limits:** min/max/step/defaultValue/size/label/onChange/sound/style. Diameter defaults to 140px in source (docs claim 120). Value state is uncontrolled; changing `defaultValue` later has no effect. Initial value is not clamped, max=min can divide by zero in progress calculation, and arbitrary min/step combinations are not validated. Pointer mapping rounds `raw / step` instead of aligning steps relative to min.
- **Accessibility/truth limits:** ring is a pointer-operated SVG with no slider role, keyboard support, focusability, or announced value. +/- buttons show only symbols. Custom geometry assumes caller style does not override dimensions in unexpected ways. Hardcoded inline glass colors and generated sound have no reduced-motion/audio preference path. Docs omit real `sound` and `style` props.
- **Flozio fit:** conditional for a dial-style numeric control after implementing a semantic keyboard-operable slider, labels/announced value, validated range math, preference handling, and controlled-state option.
- **Search tags:** `circular-range-control`, `pointer-ring-scrubbing`, `increment-decrement-buttons`, `animated-ring-progress`, `animated-numeric-value`, `fixed-pixel-diameter`, `ring-not-keyboard-operable`, `unlabeled-controls`, `default-only-state`, `web-audio-tick`, `custom-inline-css`, `no-reduced-motion`.
- **Flavor comparison:** all four component artifact hashes match; no primitive or Tailwind transform.

## Color Picker Input (`color-picker-input`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/color-picker-input.tsx`; demo starts pink at 80% opacity and logs changes.
- **What it looks like/does:** 300px glass panel with color preview, six-column swatches, opacity strip/knob, uppercase 8-digit hex output, and copy button. Swatch selection animates a check; opacity updates on pointer drag; panel fades/rises in and copy icon swaps to a check for 1.5 seconds after success. Generated tick sound defaults on.
- **Configuration and limits:** custom `colors`, `initialColor`, `initialOpacity`, `onChange(color, opacity)`, `sound`, and inline `style`. The initial values seed uncontrolled state only. Conversion appends alpha bytes to the supplied string; input colors are not validated and should be six-digit hex. Opacity is not clamped at initialization. Fixed width may exceed a narrow parent; styles are inline rather than semantic theme tokens.
- **Accessibility/truth limits:** swatches have no accessible color names or selected state, copy icon button has no label/status announcement, and opacity strip is a non-focusable pointer-only div. Clipboard failures are silently swallowed. Docs incorrectly recommend installing `lucide-react` and `md5`; this component imports neither. No reduced-motion path.
- **Flozio fit:** conditional color-control pattern after adding a keyboard-operable labeled slider, accessible swatch names/selection, copy confirmation/error feedback, robust color validation, responsive sizing, and corrected install instructions.
- **Search tags:** `color-swatch-picker`, `opacity-control`, `hex-alpha-output`, `copy-to-clipboard`, `animated-swatch-selection`, `pointer-only-opacity-slider`, `unlabeled-color-swatches`, `unlabeled-copy-button`, `initial-only-values`, `fixed-300px-panel`, `web-audio-feedback`, `docs-dependency-mismatch`, `no-reduced-motion`.
- **Flavor comparison:** all four component artifact hashes match; no primitive or Tailwind transformation.

## Gravatar Email Input (`gravatar-email-input`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/gravatar-email-input.tsx`; demo pre-fills a sample address and logs edits.
- **What it looks like/does:** compact glass email field with circular avatar preview, placeholder silhouette, optional hint, and focus border. Wrapper enters over 350ms; avatar fades in over 300ms once the remote image loads. A short generated tick plays on focus by default.
- **Configuration and data flow:** label, placeholder, initialValue, hint, onChange, sound, and inline style. Initial value is uncontrolled. For every value containing `@`, code trims/lowercases and MD5-hashes the string, then constructs a remote Gravatar URL with that hash and requests it as an image; there is no debounce. This sends a stable hash derived from the entered email to Gravatar and should be disclosed to users.
- **Accessibility/truth limits:** visible label is a span with no `htmlFor`/input association; the field has no name, autocomplete, or explicit accessible name. Malformed addresses containing `@` still trigger lookup. Remote failure leaves the avatar blank; no user-facing load/error status. Docs say label default is “Enter your email”; source default is “Email.” Motion and focus sound have no preference branch.
- **Flozio fit:** conditional only with explicit disclosure/consent appropriate to the product, associated accessible label, debounce/validation, privacy review, and reduced-motion/audio behavior.
- **Search tags:** `email-field-with-avatar-preview`, `gravatar-md5-lookup`, `remote-third-party-image`, `request-per-keystroke`, `email-privacy-disclosure-needed`, `unassociated-visible-label`, `focus-border-transition`, `entry-fade-rise`, `uncontrolled-initial-value`, `sound-on-focus`, `docs-default-mismatch`, `no-reduced-motion`.
- **Flavor comparison:** all four component artifact hashes match; no primitive or Tailwind transform.

## Correct Number Input (`correct-number-input`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/correct-number-input.tsx`; demo uses Quantity with 0–999 bounds.
- **What it looks like/does:** glass text field with a floating label, optional hint, and stacked up/down chevrons. Wrapper fades and rises in over 350ms. Stepper buttons increment/decrement and valid typed numbers update immediately; values clamp to optional min/max.
- **Configuration/limits:** label, hint, defaultValue (0), min/max, step (1), onChange, sound and inline style. Text input uses `inputMode="numeric"`, not numeric type. Default value initializes local state; no controlled value API. Clearing it or typing only `-` resets internal value to zero without invoking `onChange`; zero then renders as blank when blurred. Initial default is not clamped. Optional sound defaults on; no reduced-motion or sound preference path.
- **Accessibility/truth limits:** floating label is a visual span not associated with the input; stepper buttons contain only chevron SVGs and have no accessible names. Docs recommend lucide-react, but implementation draws inline SVGs. “Use arrows or type a number” in demo hint is imprecise: no custom arrow-key handler is implemented.
- **Flozio fit:** conditional form control after adding associated label/description, accessible stepper names, consistent clear/change callbacks, validation, controlled state if needed, and reduced-motion/audio preference behavior.
- **Search tags:** `numeric-text-field`, `floating-label`, `increment-decrement-controls`, `min-max-clamping`, `motion-entry`, `zero-value-empty-display`, `unassociated-label`, `unlabeled-step-buttons`, `uncontrolled-default`, `empty-input-callback-gap`, `hardcoded-inline-theme`, `web-audio-feedback`.
- **Flavor comparison:** all four component artifacts match; no primitive or Tailwind transform.

## Better Time Picker (`better-time-picker`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/better-time-picker.tsx`; demo uses defaults.
- **What it looks like/does:** glass time card with separate hour/minute columns, up/down chevrons, and a two-row AM/PM selector in 12-hour display mode. Digits fade/slide on change; AM/PM selection pill springs between positions; wrapper enters with fade/rise. There is no dropdown despite docs describing one.
- **Configuration and behavior:** defaultHour=12, defaultMinute=0, use24=false, minuteStep=5, onChange, sound and style. Time state is local and initialized only once. Hours wrap 0–23. Minute steps wrap modulo 60 independently; crossing an hour boundary does not change the hour. AM/PM toggle adjusts the stored 24-hour hour. No date, timezone, locale, or validation API.
- **Accessibility/truth limits:** chevron buttons have no accessible names; AM/PM buttons do not expose selected state; current time has no live announcement. Docs call the controls accessible dropdown menus and claim 24-hour display in the default feature list, but source renders increment/decrement columns and defaults to 12-hour mode. Docs also recommend lucide while source uses inline SVG. Optional sound defaults on; no reduced-motion.
- **Flozio fit:** conditional time selector after adding accessible labels/selection semantics, keyboard/time-field behavior, minute carry and range validation, controlled state, and preference handling.
- **Search tags:** `time-picker`, `hour-minute-steppers`, `12h-24h-display-mode`, `ampm-segment-toggle`, `animated-digit-values`, `minute-step-wrapping`, `unlabeled-chevron-buttons`, `unannounced-period-selection`, `default-only-time`, `hardcoded-inline-theme`, `web-audio-feedback`, `docs-accessibility-overclaim`.
- **Flavor comparison:** all four component artifacts match; no primitive or Tailwind transform.

## Inline Copy Input (`inline-copy-input`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/inline-copy-input.tsx`; demo uses the default install command.
- **What it looks like/does:** glass pill with monospace value, truncation plus user-select-all, and a trailing square copy control. Copy icon changes to check with color feedback for 1.5 seconds; wrapper enters with fade/rise. Optional generated tick sound defaults on.
- **Configuration and behavior:** `value` defaults to `npm install ruixen-ui`; optional label, sound, inline style. Clipboard writes current value; failure is silently ignored and there is no fallback or error message. The value is rendered as a span, not an input.
- **Accessibility/truth limits:** copy button has no accessible name or announced success, and lacks `type="button"`, which can submit a surrounding form. Label is not programmatically associated with the value. No reduced-motion/sound preference branch; each instance injects its own CSS style block.
- **Flozio fit:** conditional for copyable IDs/commands after adding accessible action name and live status, failure fallback, form-safe button type, responsive wrapping, and reduced-motion/audio preferences.
- **Search tags:** `inline-copy-command`, `monospace-truncated-value`, `clipboard-action`, `animated-copy-success`, `icon-only-copy-button`, `silent-clipboard-failure`, `span-not-input`, `button-default-submit-risk`, `initial-value-prop`, `optional-sound`, `docs-markup-mismatch`, `no-reduced-motion`.
- **Flavor comparison:** all four component artifact hashes match; no primitive or Tailwind transform.

## Clean Tag Input (`clean-tag-input`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/clean-tag-input.tsx`; demo starts with React and TypeScript chips.
- **What it looks like/does:** wrapping glass input containing animated tag chips and a text field. Enter adds trimmed, nonempty text; Backspace on empty input removes the last tag; each chip has an X control. Add/remove animates opacity/scale and layout reflow with spring transitions. Wrapper fades/rises in.
- **Configuration and limits:** label, hint, placeholder, defaultTags, onChange, sound, inline style. defaultTags initializes local state only; duplicate text is allowed. IDs include `Date.now()` and text, so same-text additions in the same millisecond could collide. Callback receives a string array on add/remove. Optional sound defaults on; no controlled-state API or reduced-motion behavior.
- **Accessibility/truth limits:** visible label is not associated to the text input. X buttons have no accessible name and omit `type="button"`, risking form submission. Docs recommend lucide-react although source uses inline SVG. The Enter behavior does not provide a separate explicit add button or live announcement.
- **Flozio fit:** conditional for tags/filters after adding label association, named delete controls, form-safe button types, announcements, duplicate policy, stable IDs, controlled value support, and preference handling.
- **Search tags:** `tag-entry-field`, `enter-to-add`, `backspace-removes-last-tag`, `animated-reflow-tags`, `duplicate-tags-allowed`, `remove-button-unlabeled`, `unassociated-field-label`, `default-only-tags`, `button-submit-risk`, `docs-dependency-mismatch`, `web-audio-feedback`, `no-reduced-motion`.
- **Flavor comparison:** all four artifacts match; no primitive or Tailwind transformation.

## Nested Dashboard Menu (`nested-dashboard-menu`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/nested-dashboard-menu.tsx`; demo simply renders it.
- **What it looks like/does:** horizontal menubar with six static sections (Dashboard, Projects, Team, Tasks, Reports, Settings), each opening sample menu rows and some nested submenus. Interaction and keyboard semantics are inherited from the imported Menubar primitive.
- **Configuration and limits:** there are no component props; menu hierarchy and labels are hardcoded. Items have no href, callback, or action, so this is a structure/demo rather than working dashboard navigation. Docs claim `menuItems`, `collapsed`, and `onItemClick`, none of which exist. `MenubarSeparator` is imported but unused.
- **Flozio fit:** conditional as a primitive/menu hierarchy reference after making the menu data configurable and connecting items to real navigation/actions. Do not treat sample dashboard labels as shipped Flozio routes.
- **Search tags:** `nested-dashboard-menubar`, `multi-section-navigation`, `nested-submenus`, `shared-menubar-primitive`, `hardcoded-menu-data`, `no-navigation-destinations`, `docs-props-not-implemented`, `unused-dependency-import`.
- **Flavor comparison:** component body matches across Tailwind variants. Base UI registry artifacts differ in shared Menubar wrapper/dependency packaging.

## Drawer Inner Content (`drawer-inner-content`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/drawer-inner-content.tsx`; demo starts open in a 400px relative preview and supplies Actions/Edit sections.
- **What it looks like/does:** absolute bottom sheet with rounded top edge, dark backdrop, centered grab handle, section headings, hairline separators, and icon/label rows. Backdrop fades over 200ms; sheet springs up/down. Rows stagger with a 30ms delay cadence. Drag dismissal fires when downward velocity exceeds 300 or offset exceeds 100px; backdrop click closes. Optional tick defaults on, rate-limited to 80ms.
- **Configuration/limits:** controlled `open`, `onOpenChange`, required sections of optional title + items, and sound. Item can carry icon, label, callback, and danger flag; danger only changes text color. Items without callback still look interactive. `open` must be hosted in a positioned parent because backdrop/sheet are absolute and no portal is used.
- **Accessibility/layout limits:** no dialog/sheet role or accessible name, focus trap, Escape close, focus restoration, or focus management. Rows are clickable divs, not keyboard-operable buttons/links. Whole sheet sets `touchAction: none`, limiting native scrolling for long content. No max-height/overflow handling. Backdrop is clickable but has no button semantics. Demo’s Delete action has no confirmation logic. Motion/sound preference branches are absent.
- **Flozio fit:** conditional bottom-sheet visual pattern only after adding dialog semantics/focus management, keyboard actions, scrolling and safe-area handling, real item actions, and destructive-action confirmation.
- **Search tags:** `gesture-bottom-sheet`, `spring-open-close`, `velocity-dismiss-threshold`, `staggered-menu-items`, `sectioned-action-list`, `backdrop-dismiss`, `nonsemantic-clickable-rows`, `no-focus-trap-or-escape`, `absolute-position-no-portal`, `touch-action-blocks-scroll`, `no-dialog-semantics`, `optional-audio-tick`.
- **Flavor comparison:** all four artifact hashes match; no primitive or Tailwind transformation.

## Centered Feedback Drawer (`centered-feedback-drawer`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/centered-feedback-drawer.tsx`; demo opens by default and logs submitted feedback.
- **What it looks like/does:** centered, max-320px feedback panel over a fading dark backdrop. Three emoji faces appear first; selecting one springs it larger, dims the others, reveals its rating label and a contextual textarea, then focuses the textarea after 220ms. Enter submits unless Shift is held. “Thank you” appears for 1.2 seconds before `onOpenChange(false)` and reset.
- **Configuration and behavior:** controlled `open`/`onOpenChange`, optional `onSubmit({rating:1–3,label,message})`, optional sound (default true). Selection and message are internal. Submit works with an empty message. Rating choices are fixed. Backdrop click closes/reset; no visible close button.
- **Accessibility/layout limits:** no dialog role/name, focus trap/restoration, Escape handling, or portal. Emoji buttons have no explicit names or pressed state; textarea has contextual placeholder but no label. The absolute backdrop/panel need a positioned host and cover only that parent. Delayed focus/reset timers are not cleaned up. No reduced-motion preference.
- **Flozio fit:** conditional feedback prompt after adding proper modal semantics/focus behavior, accessible rating controls and field label, cleanup, placement strategy, and motion/audio preferences.
- **Search tags:** `centered-feedback-modal`, `three-face-sentiment-rating`, `contextual-feedback-textarea`, `rating-triggered-focus`, `spring-panel-and-face-motion`, `delayed-submit-close`, `no-dialog-semantics`, `emoji-buttons-unlabeled-state`, `textarea-placeholder-only`, `unassociated-panel-focus`, `optional-audio-tick`, `no-reduced-motion`.
- **Flavor comparison:** all four artifact hashes match; no primitive or Tailwind transform.

## Bottom Drawers (`bottom-drawers`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/bottom-drawers.tsx`; demo illustrates a now-playing panel with staged mock content.
- **What it looks like/does:** parent-relative bottom sheet with rounded top, handle, backdrop, and three fixed snap heights: 96px peek, 240px half, 400px full. Drag chooses an adjacent snap when velocity exceeds 300px/s or the nearest snap by offset; spring settles. Backdrop opacity progresses from 0 to .15 to .35, and backdrop click returns to peek. `peek` is always shown; `half` and `full` content fade in at their levels.
- **Configuration and limits:** required peek, optional half/full, defaultSnap (0/1/2), sound. State is uncontrolled after initialization; there is no callback or close state. Heights and offsets are hardcoded to a 400px sheet and are not viewport-aware. Sheet is absolute in the caller’s positioning context, `overflow:hidden`, and sets `touchAction:none` on the entire surface.
- **Accessibility/truth limits:** no dialog semantics, focus management, Escape close, or keyboard snap controls. Contents hidden only through opacity and `pointer-events:none`, so descendant controls may remain keyboard-focusable. Fixed geometry can clip tall content and prevent natural scrolling. Sound defaults on; no reduced-motion path.
- **Flozio fit:** conditional visual sheet pattern after adding viewport/safe-area-aware geometry, content scrolling, keyboard access, dialog/focus semantics, controlled state, and motion/audio preferences.
- **Search tags:** `three-snap-bottom-sheet`, `peek-half-full-content-stages`, `velocity-aware-drag`, `progressive-backdrop`, `spring-snap-transition`, `fixed-400px-drawer`, `hidden-content-remains-focusable`, `absolute-position-no-portal`, `no-dialog-semantics`, `touch-action-blocks-scroll`, `backdrop-collapses-to-peek`, `optional-audio-tick`, `no-reduced-motion`.
- **Flavor comparison:** all four component artifact hashes match; no primitive or Tailwind transform.

## Input With Select (`input-with-select`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/input-with-select.tsx`; demo uses USD/EUR/INR.
- **What it looks like/does:** compact glass amount field with a horizontal segmented option selector and sliding spring pill. Wrapper fades/rises in. Selecting a different option or typing calls `onChange(value, option)`; tick sound defaults on.
- **Configuration/limits:** label, placeholder, option array, defaultOption (USD), defaultValue (empty input), callback, sound, inline style. Both values initialize local state only. The field uses `type=text` and decimal inputMode; it accepts arbitrary strings and does not validate numeric/currency input. Empty option list or defaultOption absent from the list gives `activeIdx=-1`, making indicator geometry invalid.
- **Accessibility/truth limits:** visible label is not associated with input; selection buttons lack `aria-pressed` and omit `type="button"`, risking form submit. Docs misdescribe `defaultValue` as selected option and list a `step` prop that source does not support; source’s `defaultOption` selects the unit. No reduced-motion branch.
- **Flozio fit:** conditional for price/unit entry after adding actual numeric/currency validation, label and selected state semantics, form-safe buttons, controlled values, and clear localization/currency rules.
- **Search tags:** `amount-field-with-segment-select`, `animated-segment-indicator`, `currency-unit-switcher`, `decimal-inputmode-only`, `initial-only-values`, `unassociated-label`, `missing-selected-state-semantics`, `button-submit-risk`, `invalid-default-option-position`, `docs-prop-mismatch`, `optional-audio-feedback`, `fixed-inline-theme`.
- **Flavor comparison:** all four artifacts match; no primitive or Tailwind transformation.

## URL Input (`url-input`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/url-input.tsx`; demo uses defaults.
- **What it looks like/does:** glass text field with static `https://` prefix, globe placeholder icon, and a favicon preview when parsing succeeds. The component appends `/favicon.ico` to the parsed origin; image fades in after load and returns to globe fallback on error. Wrapper fades/rises in.
- **Configuration/data flow:** label, placeholder, defaultValue, hint, onChange, sound, style. State initializes from defaultValue and is uncontrolled. Parsing supports values with or without scheme only to choose favicon; input validity is not reported. Every valid origin may receive an external favicon request during typing, with no debounce. Entering a full URL while the visual protocol prefix remains can look duplicated.
- **Accessibility/truth limits:** visible label is a span unassociated with the input. Favicon URL request can reveal the domain being entered to that origin. Focus plays optional sound by default. No reduced-motion branch or explicit load/error status.
- **Flozio fit:** conditional URL field after adding semantic label/error/validation states, deciding protocol display behavior, debouncing/controlling remote preview requests, and motion/audio preferences.
- **Search tags:** `url-entry-with-live-favicon`, `origin-favicon-request`, `https-protocol-prefix-decoration`, `url-parser-for-preview-only`, `remote-domain-request-per-keystroke`, `unassociated-label`, `uncontrolled-default`, `full-scheme-visual-duplication`, `focus-entry-animation`, `web-audio-on-focus`, `no-url-validation`.
- **Flavor comparison:** all four component artifact hashes match; no primitive or Tailwind transform.

## Password Field (`password-field`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/password-field.tsx`; demo uses default behavior.
- **What it looks like/does:** 340px glass panel with floating password label, visibility toggle, optional generator, strength bar and four live requirement rows. Checklist: 8+ characters, uppercase, number, special character. Four score levels animate color; wrapper fades/rises. Checklist appears only once a value exists.
- **Configuration and limits:** label, placeholder, showChecklist, allowGenerate, onChange, sound, style. Starts empty, has internal state. Generator chooses 16 characters from a fixed set via `Math.random`; it is not cryptographically secure and does not guarantee all checklist conditions. Strength is only count of four regex checks, not entropy or breach resistance.
- **Accessibility/security truth limits:** label is not associated with the input; reveal/generate icon buttons lack accessible names/state. Docs promise copy-to-clipboard and className, neither is implemented; actual props include sound/style. Hardcoded 340px width. Do not present generated values as secure. No reduced-motion branch.
- **Flozio fit:** conditional after implementing a semantic label, accessible toggle/generator names, cryptographically secure generation with guaranteed policy, correct strength guidance, and responsive sizing.
- **Search tags:** `password-reveal-control`, `heuristic-strength-meter`, `four-rule-checklist`, `16-character-password-generator`, `math-random-not-cryptographic`, `icon-only-actions`, `unassociated-label`, `no-copy-button-despite-docs`, `fixed-340px-panel`, `initial-empty-state`, `docs-api-mismatch`, `no-reduced-motion`.
- **Flavor comparison:** all four artifacts match; no primitive or Tailwind transformation.

## Notification (`notification`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/notification.tsx`; demo renders four sample cards.
- **What it looks like/does:** stack of up to four glass toast cards, with descending scale, opacity and blur. Only top card is draggable; swipe/flick right past 100px or 500px/s to dismiss. Exit flies right and remaining stack springs into new depth positions. Cards show title, time, single-line body, and a status-colored dot.
- **Configuration/state:** items, onDismiss, sound. With supplied items, this is controlled: parent must remove the item inside onDismiss; otherwise it remains. Without items, internal state copies four defaults and removes locally. Items beyond four are not rendered. Width is fixed at 340px.
- **Accessibility/truth limits:** no live region/alert role, keyboard dismissal, or visible close button. Success/error conveyed only by dot color; body/title/time truncate. Demo defaults make fictitious deployment/payment/build claims and timestamps. Sound defaults on; no reduced-motion branch.
- **Flozio fit:** conditional toast pattern after adding live announcement and accessible dismissal, severity text, small-screen width, clear timing/lifecycle, verified event content, and preference handling.
- **Search tags:** `stacked-toast-cards`, `depth-scale-blur-opacity`, `swipe-right-to-dismiss`, `spring-stack-reflow`, `controlled-or-internal-list`, `four-visible-item-limit`, `fixed-340px-width`, `no-live-region`, `severity-color-only`, `sample-production-notifications`, `optional-audio-tick`, `no-reduced-motion`.
- **Flavor comparison:** all four component artifact hashes match; no primitive or Tailwind transformation.

## Notifications Carousel (`notifications-carousel`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/notifications-carousel.tsx`; demo uses eight sample events.
- **What it looks like/does:** 360px masked vertical list centers one full-brightness notification and fades/scales neighboring rows by proximity. Wheel, pointer drag, and arrow keys navigate; tap selects. Focused row can be dragged horizontally past 80px in either direction to dismiss, with a color zone and spring exit; dots show position. Up to three rows on each side are mounted.
- **Configuration/state:** items, onDismiss, onSelect, sound. Without items it copies default samples into local state; with external items, parent must remove the dismissed entry in `onDismiss`. Optional callbacks report dismissal/selection. Default data includes deployment/security activity, names, location, and invoices as illustrative content only.
- **Accessibility/truth limits:** container is keyboard focusable and handles arrow keys, but dots have no accessible names or current state; rows do not expose a complete list/item or selection model. No live announcements. Touch-action restrictions and fixed 360px width limit small-screen use. No reduced-motion branch.
- **Flozio fit:** conditional inbox preview after responsive sizing, accessible row/dot selection and dismissal, live announcement strategy, and verified event data.
- **Search tags:** `vertical-notification-carousel`, `center-focused-card`, `wheel-pointer-keyboard-navigation`, `horizontal-swipe-dismiss`, `proximity-fade`, `controlled-or-internal-notifications`, `unlabeled-pagination-dots`, `fixed-360px-width`, `sample-sensitive-notification-content`, `no-live-region`, `optional-audio-tick`, `no-reduced-motion`.
- **Flavor comparison:** all four artifact hashes match; no primitive or Tailwind transform.

## Notifications Filter (`notifications-filter`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/notifications-filter.tsx`; demo uses defaults.
- **What it looks like/does:** 360px glass panel with horizontally scrollable uppercase filter pills, a spring sliding selected background, divider, and list rows. Filtered rows fade/scale in and out with 30ms index staggering; list area scrolls up to 320px. Empty categories show “No notifications.”
- **Configuration and behavior:** accepts items, categories and sound. First category initializes active. Exact category string `All` means no filter; other categories use exact equality. There is no item selection, click action, or dismissal. Default categories/events are static examples.
- **Accessibility/truth limits:** filter buttons do not expose `aria-pressed`/selected state; event rows are static divs, not actionable controls. No live region. Titles and bodies truncate to one line. Fixed width 360px. Optional sound defaults on; no reduced-motion handling.
- **Flozio fit:** conditional filtered notification panel after adding selection semantics, a responsive width, meaningful actions/status announcement, and current event data.
- **Search tags:** `notification-category-filters`, `spring-sliding-pill-indicator`, `staggered-filtered-list`, `scrollable-category-strip`, `empty-filter-state`, `hardcoded-sample-events`, `category-selection-not-announced`, `fixed-360px-width`, `noninteractive-notification-rows`, `optional-audio-tick`, `no-reduced-motion`.
- **Flavor comparison:** all four artifacts match; no primitive or Tailwind transformation.

## Glass Form (`glass-form`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/glass-form.tsx`; demo combines account fields, preferences, toggle, segments, and two action buttons.
- **What it looks like/does:** grouped translucent form rows with thin separators, hover surfaces, labels aligned left, values right, password visibility control, iOS-style switch, segmented option controls, and primary/glass/text action styles. Outer form enters with fade/rise; toggles/segments animate their knobs. FormGroup supports title/footer; exported parts are composed as children.
- **Configuration and behavior:** GlassForm accepts children/onSubmit/sound/style; FormField supports label/type/placeholder/value/defaultValue/onChange/disabled/autoFocus; FormToggle checked/defaultChecked/onChange; FormSegment options/value/defaultValue/onChange; FormButton variant/type/onClick/disabled. Form submit prevents navigation then invokes callback. Toggle/segment treat presence of onChange as controlled mode: if callback exists without checked/value, they do not update internal state. Field passes both value and defaultValue through when both supplied.
- **Accessibility/form limits:** FormField’s `<label>` is a sibling of its input and has no `htmlFor`, so it is not programmatically connected. FormSegment buttons omit `type="button"`, so they submit a containing form. FormButton defaults to submit regardless of variant; demo’s “Already have an account? Sign in” text button will submit the form. Custom role=switch is focusable and handles Space/Enter, with aria-checked; segment selection lacks pressed semantics. Inline styles/CSS and sound default true; no reduced-motion branch.
- **Flozio fit:** conditional visual system for grouped settings forms after fixing field associations, controlled-state contracts, segment button type, action button type/semantics, keyboard selection semantics, and preference handling.
- **Search tags:** `glass-form-design-system`, `grouped-form-rows`, `text-email-password-fields`, `show-hide-password`, `switch-control`, `segmented-options`, `submit-and-variant-buttons`, `partial-controlled-state-api`, `unassociated-field-labels`, `segment-buttons-submit-form`, `text-button-default-submit`, `default-preferences-demo`, `sound-on-interaction`, `no-reduced-motion`.
- **Flavor comparison:** all four artifacts match; no primitive or Tailwind transformation.

## Motion File Tree (`motion-file-tree`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/motion-file-tree.tsx`; demo is a small expanded source/public tree.
- **What it looks like/does:** indented recursive file/folder hierarchy with folder/file icons, disclosure chevrons, hover and selected-row styling. Folder children animate height/opacity over 250ms. Clicking any node marks it selected and calls `onSelect`; clicking a folder also toggles it.
- **Configuration and limits:** required data tree (`id`, `name`, `type`, optional children), defaultExpanded map, onSelect. Expansion and selection are local state initialized once. No controlled-state API or built-in file action.
- **Accessibility limits:** has tree/treeitem/group roles and `aria-expanded` on folders, but every node is independently tabbable; there is no roving focus, arrow-key navigation, or `aria-selected`. Enter/Space toggles folders only, without selecting them; files do nothing on keyboard. No reduced-motion path.
- **Flozio fit:** conditional file explorer pattern after implementing complete tree keyboard behavior, selected state semantics, controlled state, file actions, and reduced-motion.
- **Search tags:** `hierarchical-file-tree`, `animated-folder-expansion`, `single-selected-node`, `onselect-node-callback`, `aria-tree-role-incomplete`, `tabstop-per-node`, `folder-only-keyboard-toggle`, `initial-expanded-state`, `motion-height-opacity`, `file-folder-icons`.
- **Flavor comparison:** all four artifact hashes match; no primitive or Tailwind transform.

## Magic Tree (`magic-tree`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/magic-tree.tsx`; demo uses the component’s built-in data.
- **What it looks like/does:** indented folder/file rows; clicking a folder opens children with a 300ms height/fade transition, while selection highlights the row and replaces its icon with a star. Hover scales to 1.03 and tap to .97.
- **Configuration and limits:** optional recursive data and onSelect, defaulting to a tiny “magical” folder tree. Selection and expanded state are internal. `MagicNode` includes `sparkle?: boolean`, but implementation never reads it: no per-node sparkle behavior exists despite docs/feature text.
- **Accessibility limits:** no tree/treeitem roles, focusability, keyboard navigation, `aria-expanded`, or selected-state semantics. Nodes are pointer-only clickable divs. No reduced-motion path.
- **Flozio fit:** conditional for an ornamental file tree only after adding real tree semantics/keyboard access; drop or implement the unused sparkle prop.
- **Search tags:** `animated-file-tree`, `click-to-expand-folders`, `selected-star-icon`, `hover-tap-scale`, `sparkle-prop-unused`, `no-tree-semantics`, `pointer-only-interaction`, `hardcoded-default-tree`, `onselect-callback`, `purple-nested-border`.
- **Flavor comparison:** all four artifact hashes match; no primitive or Tailwind transform.

## Tree Node Tooltip (`tree-node-tooltip`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/tree-node-tooltip.tsx`; demo recursively renders a sample source tree.
- **What it looks like/does:** one recursive node at a time: tooltip-enabled full-width button with folder/file icon and label, then indented child rows when a folder is expanded. Child height/opacity transition lasts 200ms. Tooltip opens through shared Tooltip primitive on hover/focus.
- **Configuration and limits:** accepts one node with id/name/type/optional tooltip/children; caller recursively supplies top-level nodes. File buttons have no click action; folders toggle children. A missing tooltip yields empty tooltip content. Component-local `demoData` is unused; demo defines its own data.
- **Accessibility/dependency limits:** buttons are keyboard operable but there is no tree role, `aria-expanded`, or selected state. Every recursive node creates a TooltipProvider. Radix/Base UI variants differ in shared Tooltip packaging; source body otherwise matches. No reduced-motion branch.
- **Flozio fit:** conditional nested explorer item after defining file actions and tree semantics, removing redundant providers, and documenting tooltip behavior.
- **Search tags:** `recursive-file-tree`, `hover-focus-tooltip-per-node`, `click-expand-folders`, `animated-nested-children`, `single-node-component-api`, `demo-data-not-prop`, `no-tree-semantics`, `file-node-button-no-op`, `tooltip-provider-per-node`, `docs-requires-tooltip-dependency`.
- **Flavor comparison:** component body matches across Tailwind versions; Base UI artifacts use the corresponding shared Tooltip wrapper/dependency package.

## Event Scheduler (`event-scheduler`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/event-scheduler.tsx`; demo seeds three sample events.
- **What it looks like/does:** compact Today/date card, scrollable sorted timeline, and inline add row. Pick one of 11 hour pills (8am–6pm) and one of four quarter-hour pills, type a title, then Add or Enter. New events spring into the sorted list; removed rows animate left. Delete is an X at each row’s right edge.
- **Configuration/state:** events, onAdd, onRemove, sound. Input events initialize internal state; callbacks report add/remove but do not make the component controlled. Date is generated at render and formatted `en-US`; there is no selected date/calendar. Creation UI only offers the limited 8am–6pm/00,15,30,45 slots even though the public event type permits any 0–23 hour/minute.
- **Accessibility/truth limits:** delete X has no accessible name or `type="button"`; title and slot controls lack a visible/associated field label and selected state semantics. No validation for duplicate IDs or event time. Default sound on; no reduced-motion branch. Demo entries are samples, not Flozio events.
- **Flozio fit:** conditional task timeline for a real one-day schedule after adding date navigation, locale/timezone rules, full/validated time input, semantic labels and selected states, callback/state contract, and accessible delete action.
- **Search tags:** `inline-day-scheduler`, `quarter-hour-slot-picker`, `sorted-event-timeline`, `animated-add-remove`, `manual-event-title-entry`, `fixed-day-and-hours-window`, `onadd-onremove-with-internal-state`, `unlabeled-delete-button`, `default-only-events`, `english-us-date-copy`, `optional-audio-tick`, `no-reduced-motion`.
- **Flavor comparison:** all four artifact hashes match; no primitive or Tailwind transformation.

## Glass Image Editor (`glass-image-editor`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/glass-image-editor.tsx`; demo composes all five exported pieces inside `ImageEditor`.
- **What it actually does:** compound local-image viewer/gallery. `ImageEditor` context owns images/active index/zoom/rotation/pan; `ImageDropZone` accepts dropped or browsed image files; `ImageCanvas` shows a 280px-high contained preview; `ImageStrip` shows 48px thumbnails and add control; `ImageBar` rotates, zooms, and removes. Zoom is 1–5 by wheel or buttons; pointer drag pans only above 1×. Rotation increments 90°. Selecting/removing images resets transforms. Wrapper enters fade/rise; image switch fades.
- **Configuration/data:** editor accepts children/sound/style/onChange. DropZone accept/multiple; ImageStrip showAdd/accept. Files are MIME-filtered to `image/*`, read via FileReader into base64 DataURLs, and passed as the onChange image string array. No controlled initial images. There is no crop, pixel edit, export, or download operation, so “editor” means view/transform preview only.
- **Accessibility/performance limits:** drop area is a clickable div around a hidden file input, with no keyboard activation/role/label. Thumbnail buttons have no accessible names/selected state. Toolbar buttons do have names. Canvas consumes wheel events even at minimum zoom; pointer interactions have no keyboard alternative. FileReader error is not handled, no size/count limits, and DataURLs remain in component state. The 280px canvas and thumbnails can constrain small screens; no reduced-motion branch.
- **Flozio fit:** conditional for a local preview gallery after adding keyboard upload/select/pan, accessible thumbnail selection, file size/count/error feedback, responsive canvas, and real crop/export capability if the UI calls itself an editor.
- **Search tags:** `client-side-image-gallery`, `local-file-reader-dataurls`, `zoom-pan-rotate-preview`, `thumbnail-image-strip`, `wheel-zoom`, `pointer-pan-when-zoomed`, `image-only-mime-filter`, `no-export-or-crop`, `keyboard-inaccessible-dropzone`, `unlabeled-thumbnail-buttons`, `unbounded-file-size-count`, `fixed-280px-canvas`, `onchange-image-dataurls`, `optional-audio-feedback`.
- **Flavor comparison:** all four artifacts match; no primitive or Tailwind transformation.

## Glass Image Compare (`glass-image-compare`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/glass-image-compare.tsx`; demo uses a remote Unsplash image and its desaturated variation.
- **What it looks like/does:** glass-framed before/after viewport with clipped image layers, vertical divider/dual-arrow knob, and floating side labels on hover/drag. A small info bar mirrors comparison position. Pointer drag updates the split from 2–98%; double-click springs it to 50%. Wrapper fades/rises in. Empty state presents two side-by-side upload zones; compare view appears only after both images exist.
- **Configuration and limits:** before/after source strings, labels, initialPosition, sound, inline style, and onPositionChange. Source props update the local sources; initialPosition seeds the motion value and is not clamped. Each drop side accepts one image; FileReader converts to DataURL. Loading only one side does not show that image yet, only changes drop label styling. Fixed max width 480, height 320 with both images or 200 empty.
- **Accessibility/truth limits:** divider is a pointer-driven viewport handler, not a focusable slider and has no keyboard alternative/value semantics. Upload zones are clickable divs with hidden inputs and no keyboard semantics. FileReader errors, image size limits, and format feedback are absent. Motion/audio preference path is absent. The demo fetches external Unsplash assets.
- **Flozio fit:** conditional visual compare after making divider a labeled keyboard-operable slider, adding keyboard upload actions and per-side previews, validating/reporting files, responsive height, and reduced-motion behavior.
- **Search tags:** `before-after-image-comparison`, `draggable-clip-divider`, `motionvalue-position-callback`, `double-click-center-reset`, `two-side-file-upload`, `single-image-dataurl-drop`, `hover-floating-labels`, `pointer-only-slider`, `not-keyboard-operable`, `initial-position-unclamped`, `fixed-320px-viewport`, `file-reader-no-error-handling`, `optional-audio-feedback`, `no-reduced-motion`.
- **Flavor comparison:** all four component artifact hashes match; no primitive or Tailwind transformation.

## Video Player Pro (`video-player-pro`)

- **Status:** source-reviewed across all four flavors; not live-verified. Implementation `registry/ruixenui/video-player-pro.tsx`; demo uses a local MP4.
- **What it looks like/does:** custom HTML video with spring glass control bar, play/pause/replay, time, progress bar, inline volume, speed pills (0.5×/1×/1.5×/2×), fullscreen, and error/retry overlay. Controls appear on activity and auto-hide after 3 seconds; a center play/replay control appears when paused and hidden. ResizeObserver reduces controls below 480px and 360px container widths.
- **Configuration/behavior:** required src, optional poster, sound. Source changes reset error/playback state and call `load()`. Player handles time/metadata/play/pause/ended/errors. Hardcoded `<source type="video/mp4">` and `crossOrigin="anonymous"`; non-MP4 types may be mislabeled, and remote media must permit anonymous CORS or may fail. `requestFullscreen` errors are silently ignored.
- **Accessibility/input limits:** no native video controls fallback; icon controls lack accessible names/pressed states. Progress and volume are mouse-only, not touch-pointer or keyboard-operable sliders. Several buttons omit `type="button"`, so embedding inside a form can submit. Speed state has no selected semantics. No reduced-motion path; optional generated sound defaults on.
- **Flozio fit:** conditional video presentation after supporting source types/CORS intentionally, adding keyboard/touch sliders and named controls, form-safe button types, caption support/native fallback, and reduced-motion/audio preferences.
- **Search tags:** `custom-html5-video-player`, `auto-hiding-glass-controls`, `mouse-progress-scrubber`, `mouse-volume-slider`, `playback-speed-pills`, `fullscreen-toggle`, `playback-error-overlay`, `responsive-control-density`, `crossorigin-anonymous-requirement`, `unlabeled-icon-controls`, `mouse-only-seeking-and-volume`, `hardcoded-mp4-source-type`, `sound-on-interaction`, `no-reduced-motion`.
- **Flavor comparison:** all four artifact hashes match; no primitive or Tailwind transformation.

## Cloud Background (`cloud-background`)

- **Status:** source/shader, docs, demo, and all four flavors reviewed; not live-verified. Implementation `registry/ruixenui/cloud-background.tsx`; demo renders the canvas directly.
- **What it looks like/does:** full-bleed WebGL cloud field generated by a fragment shader: five-octave layered noise, moving sine/cosine bands, secondary glow, soft highlight, and animated grain. Light blue or dark navy/cyan palette. Runs continuously via requestAnimationFrame; canvas is absolute, full size, pointer-events none, and `aria-hidden`.
- **Configuration/hosting:** `darkTheme`, `resolutionScale` (clamped .5–2, default 1), `className`. Parent must provide nonzero width/height and appropriate positioning/layering. ResizeObserver updates drawing buffer and DPR; device DPR capped at 2.
- **Performance/reuse limits:** resolutionScale controls GPU fill cost. RAF continues when offscreen/backgrounded; no reduced-motion or WebGL fallback. Theme is a manual boolean rather than connected to app theme. Cleanup cancels frame and observer but does not explicitly dispose OGL mesh/program/renderer or release WebGL context.
- **Flozio fit:** conditional atmospheric layer behind static content after adding WebGL fallback, visibility/reduced-motion pause, theme integration, and full GPU resource disposal.
- **Search tags:** `webgl-cloud-noise-background`, `animated-layered-fbm-shader`, `manual-light-dark-theme-prop`, `resolution-scale-control`, `responsive-parent-resize`, `decorative-aria-hidden-canvas`, `continuous-animation-loop`, `missing-webgl-cleanup`, `no-webgl-fallback`, `no-reduced-motion`, `ogl-dependency`.
- **Flavor comparison:** all four artifacts match; no primitive or Tailwind transform.

## Ripple Distortion (`ripple-distortion`)

- **Status:** shader/component, docs, demo, and all four flavors reviewed; not live-verified. Implementation `registry/ruixenui/ripple-distortion.tsx`; demo uses an external Unsplash image.
- **What it looks like/does:** Three.js plane textured with the supplied image. Fragment shader computes circular sine ripples from current mouse UV, with frequency, amplitude, and speed props. Uses cover-style UV scaling. Transparent WebGL renderer fills configurable width/height; RAF advances time continuously.
- **Configuration and limits:** required imageSrc, width/height (100% defaults), frequency 30, amplitude .02, speed 5, className. Image changes reinitialize WebGL effect. Parent sizing is caller-controlled. TextureLoader has no error callback or visible failure state.
- **Accessibility/performance limits:** mouse-only movement; no touch/pointer update. Shader canvas has no alternative image description or accessible fallback. No WebGL fallback, visibility pause, or reduced-motion handling. Resize listens to window resize only, so parent-only layout changes are not measured even though docs promise responsive adaptation. GPU work runs continuously.
- **Flozio fit:** conditional decorative image motion after adding accessible/static fallback, touch/pointer behavior, resize observation, image load errors, and reduced-motion/visibility pause.
- **Search tags:** `threejs-image-ripple`, `mouse-following-distortion`, `shader-based-wave-field`, `frequency-amplitude-speed-props`, `cover-crop-texture-scaling`, `fixed-render-loop`, `window-resize-only`, `no-touch-interaction`, `canvas-image-no-alt`, `texture-load-no-error-feedback`, `no-reduced-motion`, `threejs-dependency`.
- **Flavor comparison:** all four artifact hashes match; no primitive or Tailwind transformation.
## Particle Text Dots (`particle-text-dots`)

- **Status:** implementation, demo, docs, and all four published flavors reviewed; source-inferred, not live-verified. Source: `registry/ruixenui/particle-text-dots.tsx`.
- **Appearance and behavior:** text is rasterized to an offscreen canvas, sampled into randomized colored dots, and animated into glyph positions. Dots drift/twinkle continuously, repel from the pointer, then spring back. Dark/light palettes and responsive canvas sizing are supported.
- **Configuration and limits:** `text`, `variant` (`dark` default or `light`), `className`. Empty/whitespace text falls back to “3”. Minimum height scales 260/320/360px. ResizeObserver rebuilds the particle field. No touch-specific interaction, accessible text alternative, reduced-motion mode, or pause while offscreen.
- **Flozio fit:** conditional decorative headline/hero treatment when the headline remains available to assistive technology and motion can be reduced or paused.
- **Tags:** interactive particle typography, canvas text mask, cursor repulsion, spring return, ambient twinkle, dark/light variant, continuous animation, resize observer, no reduced motion, canvas without accessible text.
- **Flavor comparison:** all four registry hashes match; no flavor-specific source variation.

## Dual Tone Rain Background (`dual-tone-rain-background`)

- **Status:** implementation, demo, docs, and all four published flavors reviewed; source-inferred, not live-verified. Source: `registry/ruixenui/dual-tone-rain-background.tsx`.
- **Appearance and behavior:** full-screen black backdrop built from tiled radial-gradient streaks with a slow (150-second) infinite CSS background-position animation. Teal accent sits behind a tight dot-grid overlay with blur/brightness treatment. The demo renders only the background; documentation shows foreground content separately layered above it.
- **Configuration and limits:** no props or children. Accent requires overriding `.rain-container` CSS; name/docs claim dual-tone teal/cyan, but source uses one teal accent. Global class selector can collide with other uses. No reduced-motion option.
- **Flozio fit:** conditional atmospheric dark hero background, only where content contrast remains strong and motion preferences are respected.
- **Tags:** CSS rain background, layered radial gradients, teal accent, moving pattern, grid overlay, 150-second CSS animation, full-viewport height, fixed color, decorative background, no reduced motion.
- **Flavor comparison:** all four registry hashes match; no flavor-specific source variation.

## Magnetic Tabs (`magnetic-tabs`)

- **Status:** implementation, demo, docs, and all four published flavors reviewed; source-inferred, not live-verified. Source: `registry/ruixenui/magnetic-tabs.tsx`; dependency `motion`.
- **Appearance and behavior:** frosted pill strip with a spring-animated indicator following hover and selection; selection uses a stiffer spring. Optional synthesized short noise tick plays on selection. Active content fades and slides into a lightly framed panel. A ResizeObserver recalculates indicator geometry.
- **Configuration and limits:** `items` (value/label/optional content), `defaultValue`, `onChange`, `sound` (true), `className`. Uncontrolled after initialization. CSS variables adapt to `.dark`/`[data-theme="dark"]`. Despite the tabs label/docs, buttons lack tab roles, selected semantics, arrow-key navigation, and `type="button"`; hover can preview a different pill position from active panel. No reduced-motion path.
- **Flozio fit:** conditional compact settings/feature selector after implementing expected tab semantics, keyboard navigation, form-safe buttons, hover/touch parity, and reduced-motion behavior.
- **Tags:** spring-animated tabs, hover-following pill, animated content panel, optional audio tick, light/dark CSS variables, responsive measurement, items array, uncontrolled default value, missing tab keyboard model, audio context on selection.
- **Flavor comparison:** all four registry hashes match; no flavor-specific source variation.
## Wheel Pagination (`wheel-pagination`)

- **Status:** source, demo, docs, and all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** frosted narrow vertical window of page numbers; central number is brighter/larger, edges fade through a mask. Spring transitions and top/bottom arrow buttons. Mouse wheel over the number window accumulates delta until 40, then moves one page; clicking a number jumps directly.
- **Configuration/limits:** `totalPages=50`, `visibleCount=5`, `onChange`, `sound=true`. Internal zero-based state; callback receives zero-based index. No drag despite docs/cursor. Wheel handler prevents page scrolling while over it. Number rows are clickable divs without keyboard/role; arrows are unnamed; no reduced motion. Flavor hashes match.
- **Flozio fit/tags:** conditional ornamental pager for compact content; wheel pagination, visible window, glass, spring, audio tick, click targets without semantics.

## Scroll Pagination (`scroll-pagination`)

- **Status:** source, demo, docs, and all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** compact frosted pill with arrows, direction-sensitive vertical number flip/blur, progress underline, total count. Wheel navigation accumulates delta to 40.
- **Configuration/limits:** `totalPages=20`, `onChange`, `sound=true`; zero-based callback. Docs claim a 150ms throttle, but implementation has a 40 delta threshold and no timer. Whole control prevents wheel default. Arrows are unnamed; no live announcement, keyboard wheel equivalent, or reduced motion; buttons omit `type`; docs list nonexistent `className`.
- **Flozio fit/tags:** conditional small pager in demos or compact result views; flip counter, progress, wheel, glass, sound, unlabeled arrows.

## Icon Pagination (`icon-pagination`)

- **Status:** source, demo, docs, and all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** frosted horizontal pill with colored circular dots. Mouse proximity makes nearby dots lift and brighten; active dot scales and gains a colored ring. Prev/next arrows and page count.
- **Configuration/limits:** `totalPages=8`, `maxVisible=9`, `onChange`, `sound=true`; zero-based state/callback. Displays a centered moving window, no ellipsis. Mouse-only hover. Dots and arrow buttons have no accessible names or selected semantics; buttons omit `type`. Docs falsely claim square icons, tooltips, ellipses, wrapping, and different defaults; `className` is unsupported.
- **Flozio fit/tags:** conditional for small bounded carousels; proximity wave, colored dots, moving window, active ring, missing labels/selection semantics.

## Gooey Pagination (`gooey-pagination`)

- **Status:** source, demo, docs, and all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** glass pill, gray dots, spring-moving active dot, SVG blur/color-matrix filter that merges dots into a gooey shape; arrows and page count.
- **Configuration/limits:** `totalPages=7`, `onChange`, `sound=true`; zero-based state/callback. Width grows linearly with page count. Dots are clickable divs with no keyboard/selected state; unnamed arrow buttons omit `type`. Docs list unsupported `className` and overstate animation details.
- **Flozio fit/tags:** conditional for short, bounded onboarding or feature sequences; gooey SVG filter, spring indicator, fixed all-pages width, nonsemantic dot controls.

## Stack Pagination (`stack-pagination`)

- **Status:** source, demo, docs, and all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** small frosted 80x100px cards layered with progressive scale, opacity, blur, and vertical offset. Up to five upcoming pages appear; top card advances, lower card jumps, arrows and wrapper arrow keys navigate. Exiting card slides/rotates out.
- **Configuration/limits:** `totalPages=10`, `onChange`, `sound=true`; five-card count is fixed; callback is zero-based. Docs incorrectly claim 3D flip/back content/perspective/ellipses and a `visibleCount` prop. Cards are clickable divs; wrapper hides its outline and lacks label/current-page semantics; buttons omit `type`.
- **Flozio fit/tags:** conditional playful pagination for short workflows; layered card stack, depth blur, keyboard wrapper, nonsemantic clickable cards.
## Animated Number Flip (`animated-number-flip`)

- **Status:** implementation, demo, docs, all four flavors reviewed; not live-verified. Motion and registry Card primitive.
- **Appearance/behavior:** 96px square Card with a 40x48px overflow-hidden number slot. New value enters from above with rotateX and opacity; old value exits downward, 300ms.
- **Configuration/limits:** `value`, `className`. Key changes immediately on `value`; a delayed `displayValue` state is scheduled but never rendered. Fixed slot risks clipping multi-digit, negative, decimal, and large numbers. Docs say Framer Motion, source imports `motion/react`. No reduced-motion/live announcement.
- **Flozio fit/tags:** conditional for compact counters with bounded values; flip counter, rotateX, fixed-width clipping risk, dead delayed state.
- **Flavor comparison:** four registry hashes match.

## Morphing Page Dots (`morphing-page-dots`)

- **Status:** implementation, demo, docs, all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** frosted horizontal pill of dots; selected dot springs from 8px to 28px. Arrow buttons and pointer-captured horizontal drag scrub pages; dot click jumps. Optional generated audio tick.
- **Configuration/limits:** `total=5`, `initialPage=0`, `onPageChange`, `sound=true`; uncontrolled after initialization. The selected dot's page-number span is empty, so the active pill displays no numeral. No ripple despite docs. Dots are click-only divs, arrow buttons unnamed and not disabled; no reduced motion.
- **Flozio fit/tags:** conditional for short carousel paging after labeling/keyboard improvements; morphing dot, pointer scrub, blank active pill, glass, audio.
- **Flavor comparison:** four registry hashes match.

## Sliding Pagination (`sliding-pagination`)

- **Status:** implementation, demo, docs, all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** frosted horizontal strip; first/last pages and ellipses surround a computed number window. LayoutId pill slides under selection; proximity increases number brightness. Arrow buttons, wrapper arrow keys, and wheel threshold navigate.
- **Configuration/limits:** `totalPages=20`, optional controlled `currentPage` (one-based), `maxVisiblePages=7`, `onPageChange` (one-based), `sound=true`. Otherwise internal zero-based state. Wheel prevents page scroll; wrapper removes focus outline and has no replacement; arrows are unlabeled; no `aria-current`. Docs list nonexistent `className` and auto-measurement.
- **Flozio fit/tags:** conditional for result lists if focus/current-page semantics and wheel behavior are corrected; sliding pill, smart ellipses, one-based controlled API, arrow keys, wheel, focus outline hidden.
- **Flavor comparison:** four registry hashes match.
## AI Chat Input (`ai-chat-input`)

- **Status:** source, example, docs, and all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** 48px rounded input with rotating prompt overlay every three seconds and a submit arrow that materializes as text appears. Enter or click submits immediately; text then rasterizes into a fixed 800x800 canvas and pixel particles drift upward/shrink/fade until the value clears.
- **Configuration/limits:** `placeholders`, `onSubmit(value)`, `onChange(event)`, `className`. Internal uncontrolled value; submission ignored while the particle run is active. Samples 320,000 canvas pixels per submission; fixed canvas/scaling can clip or mishandle long text. Input has no label/aria-label, icon submit has no accessible name and no `type="button"`. Placeholder is an overlay, not input placeholder. No reduced-motion path.
- **Flozio fit/tags:** conditional conversational prompt only after adding label/name, visible submit name, form-safe button, and static reduced-motion submission; vanishing input, rotating prompts, canvas particle dissolve, fixed canvas, accessibility gaps.
- **Flavor comparison:** all four registry hashes match.
## Claude Chat Input (`claude-chat-input`)

- **Status:** implementation, demo, docs, and all four registry flavors reviewed; not live-verified. Lucide plus six UI primitives.
- **Appearance/behavior:** restrained rounded chat composer with optional serif greeting and Claude starburst, auto-growing textarea (384px max), suggestions, model popover with thinking toggle, attachment/paste cards, and terracotta send button. Enter sends, Shift+Enter adds a line. File select/drop/paste adds previews; >300-character paste becomes a separate card. Submit callback returns message, File records, pasted content, model, and thinking then clears state.
- **Configuration/limits:** placeholder, models/defaultModel, suggestions, greeting, className, onSubmit. Upload status is simulated with a timer; there is no upload transport. “More models” has no handler. Invalid default model remains callback value while UI falls back to first model. Object URLs are not revoked; no attachment limits/accept filter. Icon buttons lack accessible names; Switch is nested inside a button. Source uses Claude icon and close trade dress; adapt generic ideas to Flozio identity.
- **Flozio fit/tags:** conditional chat interface with bespoke identity and real upload semantics; multi-modal composer, model selector, thinking toggle, drag/drop, paste cards, object URL leak, simulated upload, Claude trade dress.
- **Flavor comparison:** component source matches across all four. Radix flavors reference six UI primitives; Base UI variants bundle five wrapper primitives and add `@base-ui/react`. Tailwind version does not alter this component.
## Animated Highlight Text (`animated-highlight-text`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** prose remains inline while selected words receive a marker wash and inline icon. Heart, Sparkles, MousePointerClick, Rocket SVG paths draw once in a stagger; heart adds a fill reveal. Optional image tooltip follows local pointer x and centers on keyboard focus.
- **Configuration/limits:** outer `as` supports paragraph/heading/etc. `Highlight` takes icon, color, before/after, image, imageAlt, autoPlay, className and span props. Honors reduced motion by skipping draw and tooltip scale transitions. Tooltip lazy-loads image; `imageAlt` defaults blank. Focusable spans have no interactive role/action despite pointer cursor; tooltip may overflow at narrow edges.
- **Flozio fit/tags:** strong for restrained editorial/product copy; keep highlights nonfocusable unless they have an action, and retain reduced-motion support. Inline highlight, SVG stroke draw, focus/hover, cursor tooltip, built-in icon set, reduced motion, focusable static span.
- **Flavor comparison:** four hashes match; no flavor-specific changes.
## Scroll Image Tunnel (`scroll-image-tunnel`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** sticky full-screen photo stage. Each image enters from a small centered point, rises/scales to cover its frame, and grades from over-contrasted/saturated to normal across its scroll segment. Only the current image is visible. Custom scroll container supported.
- **Configuration/limits:** images `{src, alt}`, hint, `stepHeight="200vh"`, optional scroll ref, className. Tracks scroll via RAF; custom container uses ResizeObserver. Reduced motion replaces pinning with a static alt-text gallery. No image loading/error fallback; many images create a very long scroll section; sticky containment should match host layout.
- **Flozio fit/tags:** strong for editorial/product story sequences; scroll-pinned imagery, center expansion, color grading, custom scroller, static reduced-motion gallery, meaningful alt.
- **Flavor comparison:** all four hashes match.
## Chapter Scrubber (`chapter-scrubber`)

- **Status:** source, 20-chapter demo, docs, all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** vertical rail of uniform ticks becomes a raised-cosine magnification wave around pointer/focus. One motion value drives the rail. Preview card follows active chapter and flips sides when viewport space is short; shows meta/title/description.
- **Configuration/limits:** chapter `{id,title,description?,meta?}`; side, peak/rest lengths, rowHeight, radius, currentIndex, onActiveChange, onSelect, label, className. Listbox/options with roving button tabindex, current marker, aria-selected and names. Arrows/Home/End navigate; Enter/Space select. Reduced motion removes springs but keeps spatial change. Touch gesture conflict is unverified; card is fixed 260px wide and edge logic does not account for scroll clipping/vertical space.
- **Flozio fit/tags:** strong for chaptered case studies, transcripts, and agent histories; wave scrubber, contextual preview, keyboard listbox, current marker, reduced-motion support.
- **Flavor comparison:** all four hashes match.
## Smart Paste Input (`smart-paste-input`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified. Button, Dialog, Textarea primitives.
- **Appearance/behavior:** rounded composer grows with text, keeps send button pinned. Pasting >=320 characters OR >=8 lines creates a card (max 4); card title derives from first meaningful line. Card opens accessible editor with character count; Save writes back, Remove deletes; Escape/backdrop discard. Enter sends; Shift+Enter preserves newline; IME composition is guarded.
- **Configuration/limits:** controlled/default text and attachments, callbacks, thresholds/cap, editable, disabled, maxInputHeight, accent, label, className. Despite “attachment” name, no file or drag-drop support. Read-only dialog still has Remove. Send and card-remove Buttons omit `type="button"`, so may submit an enclosing form. Global counter generates IDs.
- **Flozio fit/tags:** strong for long briefs/specs users need to attach without filling the prompt; thresholds, editable card, accessible dialog, controlled API, inline fallback at cap, no file attachment.
- **Flavor comparison:** component logic same; Base UI variants bundle five UI wrappers plus `@base-ui/react`, Textarea remains registry dependency. Tailwind version does not alter source.
## Ruixen Gradient Footer (`ruixen-gradient-footer`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified.
- **Appearance/behavior:** footer content is followed by a fixed, aria-hidden SVG rainbow glow. Nine blurred bell-curve columns rise from the viewport floor as page-end scroll approaches; footer reserves matching height.
- **Configuration/limits:** children, gradientHeight, minReveal, bars, blur, peak, valley, stops, className/style. Source tracks document window scroll, not an arbitrary element scroller as docs suggest. Scroll handler updates React state on every event without RAF throttle. Transformed/filtered ancestors can capture fixed layer. No reduced-motion setting. Demo contains sample brand/copy and inert links/Join action; component itself only wraps caller content.
- **Flozio fit/tags:** conditional decorative footer for original Flozio content; fixed SVG gradient, scroll reactive glow, bell curve, customizable palette, aria-hidden art, window-only progress, per-scroll rerender.
- **Flavor comparison:** all hashes match.
## Gradient Chat Input (`gradient-chat-input`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified. Motion, Lucide, Button/Input primitives.
- **Appearance/behavior:** single-line rounded field; Enter/send adds local user bubble and schedules a canned bot bubble after 650ms. Recent bubble stack enters/exits on springs; three-column blurred spectrum reveals behind it. Send/receive chimes are synthesized with Web Audio.
- **Configuration/limits:** placeholder, canned `autoReply`/delay, maxVisible, sound, gradientColors, onSend, className. `null` or empty reply disables. Not a streaming or connected AI chat. Plus button is inert. No live region/list semantics; bubbles are pointer-events-none. Shift+Enter sends too. No reduced-motion path. Timers and AudioContext are cleaned on unmount.
- **Flozio fit/tags:** conditional for a tiny local interaction demo; not a production messaging surface without real transport, attachments, accessible message announcements, and motion preference support.
- **Flavor comparison:** Base UI flavors bundle Button/Input wrappers and add `@base-ui/react`; Radix variants use registry dependencies. Component logic same across Tailwind versions.
## Gooey Dock (`gooey-dock`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified. Motion dependency.
- **Appearance/behavior:** horizontal 40px icon cells grow to 58px near a cursor within 150px, spring-lift into an arch, and brighten. Hovered label rises above; optional active dot and synthesized tick.
- **Configuration/limits:** items `{icon,label,onClick?,active?}`, sound=true. No actual gooey filter. Items are clickable divs with no keyboard/role/accessible name/current state; interaction and labels are mouse-only. Shared AudioContext is never closed. No reduced-motion support.
- **Flozio fit/tags:** conditional desktop utility dock after keyboard/touch and semantics; proximity magnification, spring arch, hover labels, active dot, audio, nonsemantic divs.
- **Flavor comparison:** hashes match.
## Morphing Expandable Menu (`morphing-expandable-menu`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified. Motion/Lucide.
- **Appearance/behavior:** 44px pill expands to 200px dock then spring-morphs to fixed search/player/timer/note panels with blur/fade. Outside click collapses; Escape steps panel to dock to pill. Timer is functional local 25-minute countdown; notes are ephemeral.
- **Configuration/limits:** no props. Search rows are static; music metadata/progress fixed, play only changes icon, skip inert; note Save inert. Timer remains “running” at zero. Icon buttons and search lack accessible names; no dialog/focus trap or reduced-motion path. Panel anchored right of 44px root can overflow viewport.
- **Flozio fit/tags:** conditional decorative floating widget after replacing mock actions and fixing semantics/responsive placement; pill morph, multi-panel, local timer, static search/player, ephemeral note.
- **Flavor comparison:** all four hashes match.
## Music Player Card (`music-player-card`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified. Native Audio/Lucide.
- **Appearance/behavior:** square album art, title/artist, social/action pills, progress track, time, and transport row. Uses native `Audio`; pointer movement seeks. Track advances on end; shuffle only affects manual next.
- **Configuration/limits:** track objects include src, cover, text, caller-supplied duration/counts. Repeat closure is stale because the audio effect depends only on trackIndex; repeat toggle may not work. Duration not read from media. Seeking has no keyboard/ARIA; play/load errors swallowed. Like is local, social/save/share controls are inert. Shuffle/repeat lack pressed state. Pointer listeners may remain until pointerup after unmount.
- **Flozio fit/tags:** conditional audio card after repairing playback state and controls; HTML audio, pointer seek, stale repeat closure, inert social actions, source/error handling.
- **Flavor comparison:** all hashes match.
## Live Waveform (`live-waveform`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified.
- **Appearance/behavior:** rounded canvas bars; idle low-opacity, processing sine-wave animation, or active frequency bars from microphone `getUserMedia` + AnalyserNode. Configurable geometry, color and fade.
- **Configuration/limits:** `active`, `processing`, bar/height/fade/sensitivity props, `onStop`. Parent controls `active`; Stop only calls callback. Permission errors only log, and visual remains idle-looking. AudioContext is not explicitly resumed after async permission; browser suspension could leave levels flat. Stream/context cleanup is present. RAF runs even idle; no visibility/reduced-motion or accessible text representation. Active requests actual microphone permission.
- **Flozio fit/tags:** conditional voice capture only with explicit user action, clear permission/error state and accessible status; microphone frequency, processing wave, canvas, continuous RAF, audio-context uncertainty.
- **Flavor comparison:** all four hashes match.
## Visualizer Button (`visualizer-button`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified. Motion/Lucide/Web Audio.
- **Appearance/behavior:** glass play/pause pill with canvas rounded equalizer bars from media frequency data; sine-wave fallback while playing, dim bars while idle. Optional synthesized click chime.
- **Configuration/limits:** audioSrc, bars/width/gap/radius/height, sound, style. Docs list nonexistent className and omit sound/style. Changing audioSrc after analyser setup leaves MediaElementSource bound to previous Audio. Remote crossOrigin=anonymous requires CORS. Playback failure is swallowed while UI flips to playing. Button has no name/pressed state and removes focus outline. RAF runs idle; contexts not closed; no reduced motion.
- **Flozio fit/tags:** conditional small audio action after source lifecycle, accessible state, focus and error handling; equalizer canvas, Web Audio, CORS, stale source bug.
- **Flavor comparison:** hashes match.
## Hover Preview Button (`hover-preview-button`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified.
- **Appearance/behavior:** glass label button scales on hover/tap; mouseenter reveals spring fade/lift preview below and plays one synthesized tick; mouseleave hides it.
- **Configuration/limits:** label, previewContent, sound=true, style. Docs claim className and omit sound/style. Button has no action callback, preview is mouse-only, pointer-events-none, and not described by ARIA; focus outline removed. Button omits `type="button"`. Fixed 200px minimum preview has no viewport flip; no touch fallback. AudioContext singleton not closed.
- **Flozio fit/tags:** conditional decorative hover hint only after adding keyboard/touch behavior, tooltip semantics, and real button action separation; hover preview, custom content, noninteractive popup, missing focus.
- **Flavor comparison:** all four hashes match.
## Confetti Button (`confetti-button`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified.
- **Appearance/behavior:** glass button launches 24 random circle/square particles in six colors, spring-scattering upward while rotating/shrinking/fading. Clears after 900ms. Optional synthesized tick and click callback.
- **Configuration/limits:** label (default “Celebrate”), onClick, sound=true, style. Docs incorrectly claim className, “Submit”, 20 particles, five colors, 800ms. Button omits `type="button"` and removes outline. Rapid retrigger can reuse keys and earlier timeout can clear newer particles. Timer/context cleanup absent; no reduced motion.
- **Flozio fit/tags:** strong small success decoration alongside text confirmation; 24-particle burst, upward scatter, randomized shape/color, audio tick, retrigger key/timer risk.
- **Flavor comparison:** hashes match.
## Badge Button Combo (`badge-button-combo`)

- **Status:** source, three-state demo, docs, all four flavors reviewed; not live-verified.
- **Appearance/behavior:** glass button with text label and optional rounded inline badge; badge spring-scales/fades when its value changes. Default synthesized tick on click.
- **Configuration/limits:** label, badge string/number, onClick, sound=true, style. Badge renders for zero; docs claim it hides. Docs also invent size/className and omit sound/style/onClick. Button removes focus outline and omits type. Count is visible to assistive tech but not announced live. AudioContext singleton not closed.
- **Flozio fit/tags:** candidate for inbox/notification actions with focus/form fixes and optional sound disabled by default; count button, animated badge, numeric/text, zero visible, audio.
- **Flavor comparison:** hashes match.
## Badge Morph (`badge-morph`)

- **Status:** source, interactive/static demo, docs, all four flavors reviewed; not live-verified. Motion.
- **Appearance/behavior:** dark pill morphs across idle/loading/success/error labels with spring sizing, icon fade/scale, glow; idle dot pulses, success/error SVG paths draw, success briefly scales. Loading spinner references `badge-morph-spin` keyframes.
- **Configuration/limits:** required status, optional label/className. Spinner keyframes exist only in repository global CSS, outside registry component, so must be copied into consumer CSS. Idle pulse loops; no reduced-motion. No `role=status`/live announcement. Text supplements color.
- **Flozio fit/tags:** candidate for task/deployment state with live status semantics, reduced motion and standalone spinner CSS; status pill, spring morph, drawn icon, glow, missing live region, global keyframe dependency.
- **Flavor comparison:** hashes match.
## Banner Announcement (`banner-announcement`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified.
- **Appearance/behavior:** centered bordered announcement with optional badge/action, single shimmer sweep. Double-RAF mount then 500ms grid-row reveal; dismiss fades/translates and collapses in 300ms; callback at 350ms.
- **Configuration/limits:** children, badge, action, dismissible=true, onDismiss, className. Dismiss control is named. Collapsed content remains in DOM and focusable (no inert/aria-hidden). Shimmer keyframe exists only in repo global CSS, outside component artifact. No reduced-motion; timeout not cleaned.
- **Flozio fit/tags:** candidate for an accurate, time-bound product announcement after keyboard/focus hiding and reduced-motion handling; shimmer banner, badge, action link, grid collapse, global keyframe dependency.
- **Flavor comparison:** hashes match.
## Banner Cookie (`banner-cookie`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified.
- **Appearance/behavior:** max-340px card with consent copy and Accept/Decline. Mount rises/fades/scales in over 500ms; click fades/translates/shrinks and unmounts after 300ms, then calls selected callback.
- **Configuration/limits:** description, onAccept, onDecline, className. No persistence or consent-management logic/preferences categories. Rapid double-clicks can schedule duplicate callbacks. Enter/leave keyframes live only in repository global CSS, outside registry component; no reduced motion/dialog semantics. Surface is opaque theme card, not frosted glass. Buttons are named and form-safe.
- **Flozio fit/tags:** conditional only as UI after real consent policy, persistence, and options are implemented; cookie notice, accept/decline, global keyframes, repeat callback risk, no preference storage.
- **Flavor comparison:** all four hashes match.
## Banner Newsletter (`banner-newsletter`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified.
- **Appearance/behavior:** wide title + morphing email pill (256px input → 160px loading → 136px success); check draws; success auto-dismisses at 2s. Async failure returns to input, shakes, refocuses. Entrance expands; dismissal collapses.
- **Configuration/limits:** title, async onSubscribe(email), onDismiss, className. Demo callback only delays 1.5s. Input has placeholder only, no accessible label; icon submit unnamed; states not live-announced. Form remains keyboard-focusable while hidden and after collapse. Keyframes `nl-spin/check/land/shake` exist only in repo global CSS. No reduced motion; timeouts not cleaned; can close during request and request completion continues.
- **Flozio fit/tags:** conditional true signup after actual privacy/data flow, hidden-control handling, status announcements and standalone motion; morphing form, async callback, validation, shake/refocus, global keyframes, focusability gaps.
- **Flavor comparison:** all hashes match.
## Banner Countdown (`banner-countdown`)

- **Status:** source, demo, docs, all four flavors reviewed; not live-verified.
- **Appearance/behavior:** title, optional action, dismiss and pairs of rolling digits for days (only when >0), hours/minutes/seconds. Digits independently roll in/out with 350ms blur/fade keyframes; colon opacity alternates each second. One-second interval reaches zero, calls `onExpire` once, then stops.
- **Configuration/limits:** title, endDate, action, onExpire, onDismiss, className. `expiredRef` never resets if endDate changes after expiry. Days >99 overflow fixed two-digit slots. Dismissing keeps interval running; collapsed banner contents remain focusable. No accessible timer/live semantics or reduced motion. `digit-in/out` keyframes live only in repo global CSS.
- **Flozio fit/tags:** candidate for factual campaign deadline when focus state, announcements and post-expiry behavior are implemented; countdown, odometer digits, colon heartbeat, expiry callback, global keyframes, ticking while hidden.
- **Flavor comparison:** all four hashes match.


## Breadcrumb Separator (`breadcrumb-separator`)

- **Status:** source, demo, docs, official previews and all four flavors reviewed; not live-verified.
- **Appearance/behavior:** breadcrumb row with chevron/slash/dot/arrow/dash separator options. Hovering a link fades later path items to 40%, shifts them 2px, and springs its following separator to 1.2x; mouse leave resets.
- **Configuration/limits:** `items`, `separator`, `className`; cn utility. Semantic nav/ol and current page; mouse-only effects, no reduced-motion branch.
- **Flozio fit/tags:** candidate for workspace/project hierarchy; breadcrumb, hierarchy, hover cascade, five separators, mouse-only.
- **Flavor comparison:** all four hashes match.

## Breadcrumb Icon (`breadcrumb-icon`)

- **Status:** source, demo, docs, official previews and all four flavors reviewed; not live-verified.
- **Appearance/behavior:** optional Lucide icons with default Home; a low-contrast pill slides/resizes under hovered links, and hovered icon scales to 1.18.
- **Configuration/limits:** `items`, `showHomeIcon`, `iconOnly`, `className`; lucide-react and cn. Hover-only; pill geometry updates only on hover and may stale on resize/wrap. `iconOnly` removes text without aria-labels, yielding unnamed links. No reduced-motion branch.
- **Flozio fit/tags:** candidate if labels stay available; breadcrumb, Lucide, magnetic pill, icon-only accessibility gap.
- **Flavor comparison:** all four hashes match.

## Breadcrumb Dropdown (`breadcrumb-dropdown`)

- **Status:** source, demo, docs, official previews and all four flavors reviewed; not live-verified.
- **Appearance/behavior:** first and last path segments persist while middle items collapse behind an inline ellipsis button. Click reveals middle segments with 50ms stagger and morphs dots to a dash.
- **Configuration/limits:** `items`, `maxVisible=3`, `className`; cn utility. `maxVisible` at 2 or lower has surprising slice behavior; opacity-hidden staggered links remain keyboard-focusable. No reduced-motion branch.
- **Flozio fit/tags:** candidate for deep workspace paths after count/focus handling; breadcrumb, inline disclosure, stagger, deep paths.
- **Flavor comparison:** all four hashes match.


## Progress Button (`progress-button`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** glass button, loading progress fill, label crossfade, drawn check, timed reset. It simulates completion; `onClick` is synchronous and does not supply task progress.
- **Configuration/limits:** label/loadingLabel/doneLabel/duration/onClick/sound/style; motion/react. Docs list several nonexistent props and claim spinner/ARIA/disabled behavior. Outline removed; no status semantics/reduced motion; timers and audio context persist.
- **Flozio fit/tags:** decorative demo or task-bound action only after real state/focus fixes; simulated progress, glass, drawn check, docs mismatch.
- **Flavor comparison:** all four hashes match.

## Icon Label Subtext Button (`icon-label-subtext-button`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** glass action with square icon tile, main label, secondary subtext, spring hover/tap, optional generated tick.
- **Configuration/limits:** icon/label/subtext/onClick/sound/style; motion/react. Docs claim badge/tooltip/variants/loading/success/disabled that source does not implement. Button name derives from text; focus outline removed; no reduced motion; audio context persists.
- **Flozio fit/tags:** candidate for export/download rows where secondary text carries format or size; icon-label, action detail, glass, focus gap.
- **Flavor comparison:** all four hashes match.

## Invert Tabs (`invert-tabs`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** rounded segmented selector with an exclusion-blend pill sliding/springing beneath the active label; optional synthesized tick.
- **Configuration/limits:** items/defaultValue/onChange/sound/className; motion/react, ResizeObserver, Web Audio. Plain buttons lack tab semantics and arrow-key model; changing items can stale selection. No reduced motion; audio context persists.
- **Flozio fit/tags:** category filter/segmented selector, not content tabs without tab panels/ARIA; blend pill, spring, keyboard gap.
- **Flavor comparison:** all four hashes match.

## Drag And Drop Tabs (`drag-and-drop-tabs`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** reorderable translucent pill tab bar, dragged item lifts/scales, pill tracks selected item, active content fades in. Pointer activation after 5px; dnd-kit horizontal sorting.
- **Configuration/limits:** items/defaultValue/onChange/sound/className; motion/react and @dnd-kit/core/sortable. PointerSensor only, no keyboard drag/announcement or tab semantics; touchAction none; items are copied at mount; docs claim velocity-aware snap unsupported by source. No reduced motion.
- **Flozio fit/tags:** candidate for customizable workspace navigation after keyboard/reorder accessibility and controlled state; sortable tabs, active pill, dnd-kit.
- **Flavor comparison:** all four hashes match.


## Three D Wall Calendar (`three-dwall-calendar`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** 7-column grid styled as a paper calendar with stack layers, lifted/shadowed selected/today/hover days and perspective rotateX month changes. Selecting a date reveals event list/add/remove panel.
- **Configuration/limits:** initial events/onAdd/onRemove/sound; motion/react + cn. ~360px grid may overflow narrow phones. Numeric-only date button names, unnamed ?, placeholder-only input; no reduced motion. Local events do not resync from later prop updates.
- **Flozio fit/tags:** candidate for date-based task/events; calendar, paper stack, page flip, event entry, fixed width, date semantics gap.
- **Flavor comparison:** all four hashes match.

## Calendar Planner (`calendar-planner`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** vertical scroll stream with faded past, today accent, inline event labels; day selection opens an inline add field; month changes slide the stream and attempt to center today.
- **Configuration/limits:** initial events/onAdd/onRemove/sound; motion/react + cn. Clickable day rows are divs; unlabeled month arrows/removal ?; placeholder-only field; timers not cleaned; local initial-only event state; no reduced motion.
- **Flozio fit/tags:** schedule/roadmap day stream; timeline, today marker, inline events, keyboard semantics gap.
- **Flavor comparison:** all four hashes match.

## Calendar Twin (`calendar-twin`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** two fixed 7-column month grids; a continuous rounded band highlights the chosen range. Click start, hover preview, click end; month window slides.
- **Configuration/limits:** defaultStart/defaultEnd/onRangeChange/sound; motion/react + cn. ~576px fixed width may overflow mobile; hover-only preview; day names expose only numbers with no selected-state semantics; navigation arrows unnamed; no reduced motion.
- **Flozio fit/tags:** date selection for pricing/scheduling after responsive/accessibility work; dual month, range band, hover preview.
- **Flavor comparison:** all four hashes match.


## Chrono Select (`chrono-select`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** 280px date card expands to month grid; animated month/grid transitions, selected fill, today dot, Today shortcut; outside mousedown and Escape close.
- **Configuration/limits:** value/onChange/placeholder/sound; motion/react + cn. External falsy value does not clear internal selection; cells lack date/grid semantics and nav labels; no focus management/reduced motion; fixed width.
- **Flozio fit/tags:** simple date field after controlled reset and date accessibility fixes; inline calendar, outside close, Escape, today shortcut.
- **Flavor comparison:** all four hashes match.

## Calendar Lume (`calendar-lume`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** animated 12-year / month / day zoom levels, heading drill-up, date selection, staggered spring transitions.
- **Configuration/limits:** value/onChange/sound; motion/react + cn. `value` only initializes, then internal state owns selection. Fixed 320px; no date/grid semantics, labeled nav or reduced motion.
- **Flozio fit/tags:** dramatic date picker after controlled updates and semantics; year-month-day zoom, 12-year range, spring stagger.
- **Flavor comparison:** all four hashes match.

## Calendar Scheduler (`calendar-scheduler`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** conversational sentence with month/day/time tokens that open animated selection panels and a Confirm action emitting date + 12-hour time label.
- **Configuration/limits:** onConfirm/startHour/endHour/interval/sound; motion/react + cn. Generates all slots without availability; interval is unvalidated (zero can lock render); no timezone/disabled slots; fixed 380px; no picker semantics/labels/reduced motion.
- **Flozio fit/tags:** booking visualization only until connected to real availability/timezone rules and input validation; synthetic slots, interval risk, date-time panels.
- **Flavor comparison:** all four hashes match.


## Notification Inbox Popover (`notification-inbox-popover`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** frosted 340px inbox panel with unread count, mark-all, scroll list; cosine cursor proximity lifts rows using RAF/direct DOM writes.
- **Configuration/limits:** items/onMarkRead/onMarkAllRead/sound; motion/react. No popover trigger/open state; rows are clickable divs; mark-all timers lack cleanup; fixed width, mouse-only effect, no reduced motion.
- **Flozio fit/tags:** inbox panel only, with keyboard activation/data integration; unread count, wave hover, fixed width.
- **Flavor comparison:** all four hashes match.

## Credit Card Dialog (`credit-card-dialog`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** minimal ruled payment form with monospace inputs, card-brand label, autoformat/focus advance, amount button.
- **Configuration/limits:** onSubmit/amount/sound. It sends raw card number/CVC to callback and does no tokenization or charge; checks lengths only, not Luhn/expiry validity. Placeholder-only fields; autofocus; no reduced motion.
- **Flozio fit/tags:** avoid for production payments; visual reference only. Sensitive card handling, no processor/tokenization, weak validation.
- **Flavor comparison:** all four hashes match.

## Verification Input (`verification-input`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** six animated digit cells grouped 3+3, one hidden numeric OTP field, auto-complete callback and optional Resend.
- **Configuration/limits:** length/onComplete/onResend/sound/style; motion/react. Hidden single field has accessible name; no completion announcement/cooldown/disabled state; autofocus; cell width scales with length; no reduced motion.
- **Flozio fit/tags:** candidate for one-time verification after server verification, focus/status and cooldown UX; OTP, paste, autocomplete, resend.
- **Flavor comparison:** all four hashes match.


## Loading Circle (`loading-circle`)

- **Status:** source, demo, docs, registry CSS metadata and four flavors reviewed; not live-verified.
- **Appearance/behavior:** eight translucent inset circles, 150ms stagger; scale/shadow pulse keyframe loops at 2s.
- **Configuration/limits:** no props/deps. Registry supplies `loading-circles` keyframe, but manual docs define unrelated `ripple`; fixed 250px, no status semantics or reduced motion.
- **Flozio fit/tags:** decorative loader only with separate status text; eight circles, scale pulse, CSS keyframe docs mismatch.
- **Flavor comparison:** all four hashes match.

## Load Ripple (`load-ripple`)

- **Status:** source, demo, docs, registry CSS metadata and four flavors reviewed; not live-verified.
- **Appearance/behavior:** five translucent circles expand from scale .2 to 1 and fade, staggered 200ms on 2s loops.
- **Configuration/limits:** no props/deps. Registry keyframe is `load-ripple`; manual docs show unrelated `ripple`; fixed 250px; no status semantics/reduced motion.
- **Flozio fit/tags:** decorative loading motif plus accessible status; expanding fade, stagger, docs mismatch.
- **Flavor comparison:** all four hashes match.

## Ripple Circles (`ripple-circles`)

- **Status:** source, demo, docs, registry CSS metadata and four flavors reviewed; not live-verified.
- **Appearance/behavior:** five nested rings pulse scale 1?1.3 and deepen shadow with 200ms stagger.
- **Configuration/limits:** no props/deps. Correct keyframe metadata exists; manual docs give unrelated `ripple`; fixed 250px; no reduced motion/status.
- **Flozio fit/tags:** decorative status companion; pulse, five rings, docs mismatch.
- **Flavor comparison:** all four hashes match.

## Mouse Spark (`mouse-spark`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** canvas emits three random colored particles per mousemove; each moves radially, slows by friction, then is removed.
- **Configuration/limits:** width/height/theme. RAF runs continuously and is not canceled on unmount; splice during forEach can skip particles; no resize/DPR/touch/cap/reduced motion; canvas not aria-hidden.
- **Flozio fit/tags:** desktop cursor garnish only after RAF cleanup and performance/accessibility fixes; canvas, particles, mouse-only.
- **Flavor comparison:** all four hashes match.

## Neon Circle Grid (`neon-circle-grid`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** repeated SVG donut pattern, layered glow/highlight, directional mask blending, 38s drift and 7s glow pulse.
- **Configuration/limits:** radii/gap/colors/fade direction/fade thresholds plus div attributes; useId unique IDs, cn. Color helper accepts hex only; numeric geometry unvalidated; needs positioned parent; aria-hidden with no reduced-motion handling.
- **Flozio fit/tags:** candidate for restrained technical backdrop; SVG donut field, mask fade, glow, ambient drift, hex-only.
- **Flavor comparison:** all four hashes match.


## Add To Cart Button (`add-to-cart-button`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** dark CTA morphs to quantity stepper; quantity/price use vertical slot flips, spring layout.
- **Configuration/limits:** price/currency/maxQuantity/onQuantityChange. No cart action integration; re-add resets to one; plus/minus unnamed; quantity not announced; no reduced motion.
- **Flozio fit/tags:** candidate only after connection to real cart/stock/pricing; add-to-cart, quantity, no cart callback.
- **Flavor comparison:** all four hashes match.

## Floating Toolbar (`floating-toolbar`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** compact dark filter tabs with underline/cursor glow; search morphs in, focuses, sends each query; Ctrl/Cmd+K opens, Escape dismisses and clears.
- **Configuration/limits:** tabs/onTabChange/onSearch; motion/react. No actual floating placement or toolbar actions. Tabs lack tab semantics; shortcut global and hijacks focused inputs; search placeholder-only; no reduced motion.
- **Flozio fit/tags:** compact filter/search control; toolbar, filter tabs, inline search, command shortcut.
- **Flavor comparison:** all four hashes match.

## Fine Tune Slider (`fine-tune-slider`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** dark value panel, glow thumb/ticks; drag horizontally to adjust, pull vertically to increase precision, with multiplier and elastic tether.
- **Configuration/limits:** min/max/step/defaultValue/onChange; motion/react. Pointer-only custom div, no slider semantics/keyboard; invalid zero step; default not clamped; no reduced motion.
- **Flozio fit/tags:** numeric tuning after accessible keyboard slider and bounds validation; precision drag, tether, pointer-only.
- **Flavor comparison:** all four hashes match.

## Scroll Ruler (`scroll-ruler`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** edge-masked ruler with ticks/value; pointer drag scrubs, wheel moves one step, spring snapping, detent audio varies by major/label.
- **Configuration/limits:** min/max/step/value/defaultValue/suffix/sound/intervals/onChange. Custom div lacks slider role/focus/keyboard; wheel always prevented; step zero invalid; controlled caller must update; no reduced motion.
- **Flozio fit/tags:** tactile numeric scrubber after keyboard/ARIA and input validation; ruler, detents, controlled mode, keyboard gap.
- **Flavor comparison:** all four hashes match.


## Drum Picker (`drum-picker`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** masked 3D text cylinder; vertical pointer drag rotates, rubber-bands at limits then snaps; wheel accumulates 50px before one detent; short tick sound.
- **Configuration/limits:** items/value/defaultValue/onChange/sound; motion/react. No keyboard/listbox semantics; touchAction none; empty/invalid items are unsafe; no reduced motion.
- **Flozio fit/tags:** candidate for compact time/unit selector after keyboard/boundary work; 3D drum, wheel, drag, detents.
- **Flavor comparison:** all four hashes match.

## Scrub Datetime (`scrub-datetime`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** inline two-row date/time text; each date segment drags or wheel-scrubs; AM/PM toggles; day clamps for month/year.
- **Configuration/limits:** Date value/defaultValue/onChange/sound/minYear/maxYear. Spans are not keyboard controls; wheel is intercepted; local-time Date semantics; no reduced motion required.
- **Flozio fit/tags:** compact datetime edit after keyboard access; inline scrub, date/time, local time.
- **Flavor comparison:** all four hashes match.

## Range Calendar (`range-calendar`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** compact floating-number calendar with continuous per-row range capsule, hover preview, directional month slide, today dot and duration.
- **Configuration/limits:** controlled/uncontrolled DateRange, onChange, sound; motion/react + cn. Day divs not keyboard accessible; arrows unlabeled; controlled changes do not shift view; hover-only; external date values should be local midnight.
- **Flozio fit/tags:** candidate scheduling range after keyboard/date semantics; range capsule, preview, duration.
- **Flavor comparison:** all four hashes match.

## Calendar Wave (`calendar-wave`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** month grid with 110px cosine cursor field lifting nearby cells up to 8px; selection spring-pop; directional month change.
- **Configuration/limits:** ISO value/onChange/sound. `value` only initializes; React state on every mouse move; no touch wave, date labels/selection semantics, unlabeled arrows, fixed 340px, no reduced motion.
- **Flozio fit/tags:** interactive calendar treatment after controlled state/accessibility; cosine wave, selection pop, fixed width.
- **Flavor comparison:** all four hashes match.


## Calendar Crest (`calendar-crest`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** two adjacent month grids; hover previews a continuous range and endpoint/interior cells rise via proportional scale/shadow; confirmed range rises more than preview; month window slides.
- **Configuration/limits:** defaultStart/defaultEnd/onRangeChange/sound; motion/react + cn. No controlled value; ~576px fixed width; date buttons lack selection semantics and keyboard range UX; hover-only; no reduced motion.
- **Flozio fit/tags:** date ranges after responsive/accessibility work; dual month, elevated crest, range preview, fixed width.
- **Flavor comparison:** all four hashes match.

## Share Button (`share-button`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** idle Share opens three staggered icon targets, reverse closes, every selection displays Copied/check then resets; cursor glow.
- **Configuration/limits:** onShare(target); motion/react. No built-in clipboard/email/X behavior; callback-only and success label says Copied for all; hard-coded targets; lock timeout not cleaned; no reduced motion.
- **Flozio fit/tags:** shell only after target actions and truthful completion state; share menu, stagger, callback-only, status mismatch.
- **Flavor comparison:** all four hashes match.

## Rising Glow (`rising-glow`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** random solid circles rise/fade in a clipped container with randomized X/size/delay and 3?5s loops.
- **Configuration/limits:** width/height/particleCount/particleColor/className. Docs claim child text glow/color/spread; source does not implement those. Infinite motion, no reduced-motion/status; random durations reset on render.
- **Flozio fit/tags:** decorative particle strip only; source/docs mismatch, particle backdrop, not text glow.
- **Flavor comparison:** all four hashes match.

## Add Task Sheet (`add-task-sheet`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** modal scrim and frosted ~400px panel; title, priority pills, Add. Focuses on open; Escape/backdrop close; Enter submits. Parent controls close/reset.
- **Configuration/limits:** open/onOpenChange/onSubmit/sound. Dialog lacks accessible name, focus trap/restore/background inertness; priority lacks pressed state; placeholder-only title; fixed width; no reduced motion.
- **Flozio fit/tags:** quick task add after modal semantics/responsive work; task entry, priorities, keyboard submit, focus gaps.
- **Flavor comparison:** all four hashes match.


## Pricing Tiers (`pricing-tiers`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** centered heading/description, glass plan cards with badge/price/period/feature list and Get Started CTA; static render.
- **Configuration/limits:** plans/heading/subheading. Source imports Next Link and shadcn Button, but registry manifest omitted Button dependency; CTA href is `#`, no plan-specific action. Four plans in demo meet a three-column md grid.
- **Flozio fit/tags:** pricing layout reference only with approved real claims, links and dependency setup; glass tiers, feature list, missing dependency, placeholder facts.
- **Flavor comparison:** all four artifact hashes match.

## App Menu Bar (`app-menu-bar`)

- **Status:** source, demo, docs, Radix/Base UI wrapper artifacts, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** five labeled icon menus (Projects/Teams/Calendar/Notifications/Files), one nested team submenu; all sample entries inert.
- **Configuration/limits:** no props; lucide-react + Menubar. Docs instead claim File/Edit/View/Help, shortcuts and actions. Radix flavors depend on external Menubar; Base UI flavors bundle per-menu Base UI roots with plain outer div, so keyboard/menu coordination differs.
- **Flozio fit/tags:** desktop application nav after action wiring and mobile alternative; menubar, nested submenu, inert items, primitive difference.
- **Flavor comparison:** Tailwind3/4 hashes match within each primitive family; Radix vs Base UI differ.

## Account Menu (`account-menu`)

- **Status:** source, demo, docs, Radix/Base UI wrapper artifacts, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** static person/name trigger, account list, Theme radio submenu, notification checkboxes, Logout.
- **Configuration/limits:** no props. Name hard-coded; rows and Logout inert; radio value fixed to light with no update handler; docs overclaim profile/email/support/customization. Radix external dropdown/button deps; Base UI bundles wrappers.
- **Flozio fit/tags:** visual scaffold after wiring real user, preferences and actions; static account menu, fixed radio, primitive-family difference.
- **Flavor comparison:** Tailwind variants match within engine; Radix/Base UI artifact hashes differ.

## Action Toolbar (`action-toolbar`)

- **Status:** source, demo, docs, Radix/Base UI wrapper artifacts, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** compact wrapping gradient toolbar with label/icon/count controls; active items fill primary; optional dropdown chevron opens choices.
- **Configuration/limits:** required buttons/compact/className; primitive deps button/dropdown-menu/badge. Main clicks toggle internal state + callback with no aria-pressed; dropdown items only console.log; chevron unnamed; indexed local state may drift on prop reorder; docs omit required buttons. Radix external deps vs bundled Base UI wrappers.
- **Flozio fit/tags:** contextual editing actions only after real dropdown callbacks/active semantics; toolbar, counts, inert actions, Base UI/Radix difference.
- **Flavor comparison:** Tailwind variants match within engine; Radix/Base UI hashes differ.


## Smart Breadcrumb (`smart-breadcrumb`)

- **Status:** source, demo, docs, and Radix/Base UI primitive artifacts reviewed; not live-verified.
- **Appearance/behavior:** breadcrumb list with configurable separator and optional path truncation.
- **Configuration/limits:** items/showEllipsis/separator/maxVisible=4/className. Ellipsis flag never set, so `...` becomes href-less link; default visible count is 5, `isCurrent`/icons ignored; docs prop/default mismatch. Radix references breadcrumb dependency; Base UI bundles wrapper.
- **Flozio fit/tags:** candidate only after ellipsis/current/icon behavior fixed; breadcrumb, hierarchy, broken ellipsis, primitive difference.
- **Flavor comparison:** Tailwind variants match per engine; Radix/Base UI hashes differ.

## Progressive Flux Loader (`progressive-flux-loader`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** blue/cyan glow fill, flying phase label, per-letter reveal, sweeping sheen; controlled progress or timed loop; threshold labels and one completion callback.
- **Configuration/limits:** value/phases/duration/loop/showLabel/gradient/classes/onComplete; motion/react + cn. Reduced-motion removes sheen/depth and makes fill immediate; semantic progressbar. Bind controlled mode to actual progress for truthful use.
- **Flozio fit/tags:** strong candidate for real measured long-running work with reduced-motion path; progressbar, phases, completion, glow.
- **Flavor comparison:** all four hashes match.

## Solar Loader (`solar-loader`)

- **Status:** source, demo, docs, registry CSS metadata and four flavors reviewed; not live-verified.
- **Appearance/behavior:** central sun plus eight 3D orbiting planets, Saturn ring, diagonal axis; 2?9s per-planet periods and system tilt.
- **Configuration/limits:** size=40/speed=1/className. Docs default says 80; registry CSS metadata lists unused keyframes; actual global keyframes injected once and never removed. Axis fixed at top-40; speed zero invalid; no reduced motion/status.
- **Flozio fit/tags:** decorative loader only with accessible status/motion control; 3D solar system, keyframe mismatch, global injection.
- **Flavor comparison:** all four hashes match.

## Container Text Scroll (`container-text-scroll`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** long scroll section drives framed card tilt/scale/rise and title overlay rise/scale from scroll progress; scale range changes at 768px.
- **Configuration/limits:** titleComponent/children; motion/react. Docs claim className and framer-motion, absent from source. Title overlays children; long fixed section/card; no reduced-motion option.
- **Flozio fit/tags:** candidate for scroll-led product showcase after content contrast and motion preference support; 3D card, title overlay, package docs mismatch.
- **Flavor comparison:** all four hashes match.


## Tag Cloud Select (`tag-cloud-select`)

- **Status:** source, demo, docs, and four flavor artifacts reviewed; not live-verified.
- **Appearance/behavior:** searchable popover with a 208px scroll area and wrapping rounded tag buttons; popularity sets each font size linearly between min/max after clamping. Selection toggles and selected badges appear below.
- **Configuration/limits:** options/value/label/popularity/color; placeholder, onChange, defaultSelected, minFontSize=12, maxFontSize=28, showSearch=true. Uncontrolled initial selection; fixed 300/320px widths. Remove X is a clickable SVG without button semantics/name; choices lack aria-pressed. Docs API is incompatible (tags/selectedTags/maxSelections/className) and overclaims keyboard accessibility. Registry lists unused select and omits input; source imports Popover/Button/Input/ScrollArea, lucide-react and cn.
- **Flozio fit/tags:** conditional tag/skill filters after accessible removal and responsive sizing; popularity-coded typography, searchable multi-select, fixed widths.
- **Flavor comparison:** Radix artifacts refer to shadcn primitives; Base UI artifacts bundle Base UI wrappers and add @base-ui/react. Main component source is identical; Tailwind variants match within primitive family.

## Color Emotion Select (`color-emotion-select`)

- **Status:** source, demo, docs, and four flavor artifacts reviewed; not live-verified.
- **Appearance/behavior:** single-choice select options show a 12px circular color swatch, optional emoji, and label; selection emits the chosen value. Demo presents mood values; docs also show priority/status examples.
- **Configuration/limits:** options (value/label/color/emoji), optional group label, placeholder, onChange, uncontrolled defaultValue. No controlled value or customized selected value display. Demo passes selected state back as defaultValue, which does not control updates. Color should not carry meaning alone.
- **Flozio fit/tags:** candidate for actual task priority/status choice with text labels; single-select, color indicator, emoji, mood, priority, status.
- **Flavor comparison:** Tailwind variants match within primitive family; Radix artifacts reference dependencies, Base UI artifacts bundle @base-ui wrappers, so primitive keyboard/overlay details differ.


## Structured Hero Section (`structured-hero-section`)

- **Status:** source, demo, docs, and four published flavors reviewed; not live-verified.
- **Appearance/behavior:** static centered announcement pill, responsive oversized headline, description and dual links; optional up-to-three overlapping portrait cards with light/dark images and gradient fades; optional responsive logo strip. No motion. Empty cards are blank muted panels; no rotation or skeleton.
- **Configuration/limits:** title required; announcement defaults to ?New release available?; optional description/actions/cards/trustedBy/className. Cards support label/light/dark image. Next Link dependency is omitted by docs zero-dependency claim. Real images and authorized logos/proof required; unlabeled images use empty alt. Docs claim rotation and skeleton behavior absent from source; demo uses blank cards and library-specific claims.
- **Flozio fit/tags:** conditional hero reference only with real product imagery and approved copy; announcement, dual CTA, overlapping previews, logo strip.
- **Flavor comparison:** layout/render behavior matches; Tailwind 3 rewrites primary-color references inside the CTA?s `color-mix` ring. This affects color compatibility only; layout and interaction match.

## Grid Frame Hero (`grid-frame-hero`)

- **Status:** source, demo, docs, and four flavors reviewed; not live-verified.
- **Appearance/behavior:** static framed hero with slim side rails, headline, optional description/CTA/microcopy and two responsive feature cards inside a bordered 10-column grid. Default cards show category chips and a static chat mock.
- **Configuration/limits:** required title; description/action/microcopy; features is a fixed two-card tuple; each has title/highlight/description and optional icon/illustration. Default illustration includes hard-coded sample avatars, ?847 tasks processed? and operational/deployment claims plus inert composer controls; illustrative content is aria-hidden. Needs Next Link, lucide-react, utility and three local avatar assets. Docs omit Next Link, claim CSS dither pattern absent from source; demo CTA is `#`. Responsive stack below sm, no motion/reduced-motion branch.
- **Flozio fit/tags:** conditional framing/layout reference; replace sample product narrative and imagery with approved Flozio workflow. Framed hero, paired features, responsive grid, theme tokens, static product illustration.
- **Flavor comparison:** all four artifact hashes match.


## Sales AI Hero (`sales-ai-hero`)

- **Status:** source, demo, docs and four flavors reviewed; not live-verified.
- **Appearance/behavior:** centered oversized title (40px mobile to 80px xl), optional announcement pill, description, portrait + 2:1 landscape media row (stacked on mobile), and optional divider-flanked trust line/logo strip. Static. Missing media shows ?Replace media.?
- **Configuration/limits:** required title; optional ReactNode description, announcement `{label, href?, icon?}`, media ReactNodes, trustedBy prefix/highlight/suffix/logos and className. `trustedBy` cannot be `false` although docs advertise that. Announcement without href is a div but still shows arrow. Next Link is a runtime dependency missing from docs claim; lucide-react icons. Demo uses external images and unsubstantiated sample claims/logos. Docs claim 44/88px vs actual 40/80px and says fallback labelled despite aria-hidden. Use real media, meaningful alt, approved copy and authorized marks.
- **Flozio fit/tags:** conditional hero reference with genuine product media and approved copy; announcement, large type, paired media, trust strip, responsive.
- **Flavor comparison:** all four artifact hashes match.

## Scroll Over Hero (`scroll-over-hero`)

- **Status:** source, demo, docs and four flavors reviewed; not live-verified.
- **Appearance/behavior:** sticky viewport stage pins headline/actions while media frame rises from below the measured text and scales 0.95?1; title fades, shrinks to .92 and lifts 48px across progress 0?.35; media reaches top by .5. Progress is read from the component's owner window scroll/resize, RAF-coalesced and cleaned up. Reduced-motion or insufficient room for a 120px media peek chooses a normal stacked layout.
- **Configuration/limits:** title required; optional eyebrow/description/actions/media/className; scrollLength defaults `220vh`. No effect after halfway, so remaining section scroll is inert. Custom length is unvalidated and short values may prevent completion. Layout is measured on resize, not content/font resize. Requires motion/react. Demo buttons are inert and remote image/copy are example content.
- **Flozio fit/tags:** conditional genuine workflow-preview reveal; scroll-driven overlap, pinned hero, reduced-motion fallback, needs pacing review before page use.
- **Flavor comparison:** all four artifact hashes match.


## Phone Scroll Hero (`phone-scroll-hero`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** token-themed 9:19.5 phone frame (13/15/17rem responsive widths, black camera island, bezel and side buttons) rises over a headline. Scroll progress rotates X 22??0, scales .94?1, moves title -24px and lifts phone by `overlap` percent of its own box.
- **Configuration/limits:** titleComponent required; children screen content; overlap=20, tilt=22, className. Progress uses owner-window scroll/resize, RAF coalescing and cleanup; reduced motion removes listener and keeps phone flat/static. Fixed section height 60rem/80rem unless caller overrides. Overlap is not clamped. Demo loops/mutes/autoplays an external landscape clip cropped into the portrait screen. Requires motion/react.
- **Flozio fit/tags:** conditional real mobile product-screen showcase; 3D phone, scroll lift, video, reduced-motion path, long fixed section.
- **Flavor comparison:** all four artifact hashes match.

## Preview Switch Hero (`preview-switch-hero`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** responsive hero with tab rail, mounted media panels fading over 500ms, headline/badge/ratings, email form and CTAs, avatars/social text, and logo strip that scrolls horizontally on small screens. Click updates active panel; inactive panels are opacity-hidden, aria-hidden and pointer-disabled.
- **Configuration/limits:** required title/tabs; optional badge, description, ratings, email label/placeholder, submit callback, CTAs, avatars/socialProof/logos. `showEmail` defaults true. Tabs use tablist/tab and aria-selected but no arrow-key/roving tabindex, controls/IDs or panel label; no reduced-motion branch. All panels remain mounted; tabs must be nonempty, active index is not reconciled if list changes. Form prevents default and calls optional onSubmit; primary CTA without href submits, but without callback only prevents submission; email isn't required. Requires Next Link and lucide-react. Demo has fake ratings/social proof/logos and `#` links.
- **Flozio fit/tags:** conditional real workflow preview switcher; wire actions/form, add complete tab keyboard behavior/reduced motion, use truthful approved proof.
- **Flavor comparison:** all four artifact hashes match.


## Arc Reveal Hero (`arc-reveal-hero`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** viewport-height foreground-colored overlay cycles eight centered greeting words (620ms hold, fade/lift), then a quadratic SVG arc curtain rises from below to above over 1.5s with ease-in-out; underlying children become the landing. Default sequence plus reveal takes about 7.2 seconds.
- **Configuration/limits:** greetings with optional lang, greetingHold=620, revealDuration=1500, class names, optional sessionStorage key, children. Reduced-motion and stored-complete checks set phase done in an effect, so initial overlay may flash briefly; no skip control. Empty greeting list produces blank intro delay. Storage access is caught. Requires motion/react. Docs say skips straight through; effectively post-mount.
- **Flozio fit/tags:** conditional intentional brand intro only if users can skip and delay is acceptable; greeting cycle, arc curtain, session replay, reduced motion. Too blocking for a routine product hero.
- **Flavor comparison:** all four hashes match.

## Image Stream Hero (`image-stream-hero`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** paired mirrored rails of cropped images travel from a central vanishing point outward, growing, turning on Y and sweeping into a bent 3D corridor. Per-instance CSS keyframes are sampled at 24 stops; negative delays pre-fill the loop. CSS animation runs continuously (default 18s/card, nine cards per rail, axis at 55%). Reduced-motion pauses each card mid-flight.
- **Configuration/limits:** images required; cards=9, speed=18, axis=55, optional CorridorPath geometry, children/className and div props. Uses `cqw` container query units and inline-size container. Empty image array renders empty cards; values are unvalidated. Corridor is aria-hidden so image alts do not reach AT; no interaction/pause control. Registry includes null dependency metadata entry.
- **Flozio fit/tags:** conditional image-led editorial showcase only; ongoing motion can overpower product story, add user pause before adoption. Perspective gallery, CSS keyframes, mirrored, loop, reduced-motion pause.
- **Flavor comparison:** all four hashes match.


## Service Ledger (`service-ledger`)

- **Status:** source, demo, docs and four flavors reviewed; not live-verified.
- **Appearance/behavior:** long-form service section with heading, sticky horizontally scrolling code/duration strip, scroll-spy, then ordered detail panels (title/description/deliverables, optional 16:9 image or video, optional CTA). Active strip item updates when panel top crosses strip-bottom + 20px. Scroll listener captures owner-document scroll and coalesces with RAF; click calls `scrollIntoView`.
- **Configuration/limits:** title/description and entries (default four); each entry code/meta/title/description/items/image/video/poster/cta. Reduced motion changes smooth scrolling to auto and turns video autoplay off while exposing controls; videos stay muted/loop. Needs lucide-react and Next Link. Scroll click prevents default, so docs claim of hash updating is false; panels have IDs for direct hashes. Bottom fallback reads document scroller, not nested scroller; entry state is keyed by index and only length changes retrigger effect. Empty entries can yield active=-1 at page bottom. Demo uses invented service claims/images and `#` links.
- **Flozio fit/tags:** candidate for truthful process or service sequence with authentic media; scroll-spy, sticky nav, long-form list, image/video, reduced motion.
- **Flavor comparison:** all four hashes match.


## Multi-Media Testimonial (`multi-media-testimonial`)

- **Status:** source, demo and four flavor artifacts reviewed; not live-verified.
- **Appearance/behavior:** responsive testimonial wall greedily distributes cards into 1/2/3 JS columns using estimated card heights; cards have quote, thumbnail or video preview, headline, body, avatar/name/role. At collapsedHeight=900px, measured grid is clipped with fade and expandable Show more/less control. `ResizeObserver` measures real height; CSS `motion-reduce` disables height/fade transitions.
- **Configuration/limits:** required `items` (name/designation/title/profile/content/mediaUrl/thumbnail), heading/description/eyebrow, collapse labels/height. Video opens shadcn Dialog and VideoPlayerPro. Needs lucide, Avatar/Button/Dialog and `video-player-pro` registry component. Radix/Base UI wrapper artifacts differ; shared implementation is the same within primitives. Docs claim CSS masonry, but source uses JS column distribution/estimated heights; docs claim native-video rewind behavior not implemented here (delegated player). Demo contains fabricated customer quotes/company names and media: never use as proof.
- **Flozio fit/tags:** conditional genuine consented testimonials only; video wall, masonry-like columns, lightbox, expand/collapse, reduced-motion transition.
- **Flavor comparison:** Tailwind hashes match within engine; Radix and Base UI artifacts differ in wrappers/dependencies.

## Pricing Landing Hero (`pricing-landing-hero`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** centered offer hero with phone mockup above title, optional description, price/original strike-through, availability line, CTAs and logo strip. Phone sheet rises after 120ms; multiple items cycle every 2.8s as new sheet slides from below over prior card (0.95s cubic-bezier); outer phone sheet also rises on mount.
- **Configuration/limits:** title; optional description/phone `{time, items, cycleMs}`, price, availability, actions, trustedBy logos. No reduced-motion branch or pause; phone is aria-hidden. Empty `items` causes undefined item access; cycle interval not validated. Needs Next Link/lucide. Docs call motion crossfade/spring, but source is slide-over; demo has invented price/deadline/product claims and prominent third-party marks. Scarcity and social proof need truthful approval.
- **Flozio fit/tags:** conditional offer layout with real price/action only; animated phone, cyclic content, scarcity slot, price display, logo strip.
- **Flavor comparison:** all four hashes match.


## Tabbed Hero Section (`tabbed-hero-section`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** left-aligned hero with optional masked light/dark background images, title/description/dual links; clickable equal-width tab rail above one blank gray ratio panel; optional centered trust statement/logo grid. Clicking only changes tab surface styling; no content changes.
- **Configuration/limits:** title required; optional text/actions/tabs/activeTab/backgrounds/trustedBy. activeTab initializes uncontrolled state only. Tab buttons lack tab semantics and selected state; labels are hidden on mobile, leaving potentially unlabeled icon buttons. No panel per tab. Next Link dependency omitted and registry metadata has null entry. Docs overstate tabbed content showcase and zero deps. Demo has `#` links and unsubstantiated proof/third-party marks.
- **Flozio fit/tags:** reject as functional preview; conditional layout reference after adding real media and accessible tab labels/state. Static tabs, blank preview, background mask, CTA, logo strip.
- **Flavor comparison:** Tailwind 3 changes the primary color expression inside the CTA?s `color-mix` ring. It affects ring color compatibility only; CTA layout and interaction match. Radix/Base UI implementation bodies match within each Tailwind target.

## Split Hero Section (`split-hero-section`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** responsive left-copy/right-illustration hero. Right side is two overlapping analytics/metrics skeleton cards under an 800px perspective, rotated by 5/6/-4 degrees and radial mask. Optional two-column stat list and four-column logo strip. Static; no reduced-motion path.
- **Configuration/limits:** title required; optional description/actions/stats `{value,unit,label}`/trustedBy logos. Skeleton cannot be replaced through props and is aria-hidden. Stat values/proof require substantiation. Next Link dependency omitted (registry null entry). Docs call it an app screenshot, though source is static skeleton. Demo claims 99.9% uptime and 3ms latency and uses brand marks; do not reuse.
- **Flozio fit/tags:** conditional only with truthful stats and real Flozio UI; split hero, metrics, perspective mock, static cards, logo strip.
- **Flavor comparison:** Tailwind 3 rewrites the CTA?s primary color expression inside its `color-mix` ring. The change affects ring color compatibility only; layout and interaction match. Radix/Base UI implementation bodies match within each Tailwind target.


## Hero Title Animation (`hero-title-animation`)

- **Status:** source, demo, docs and four flavors reviewed; not live-verified.
- **Appearance/behavior:** fixed phrase ?Make your websites feel premium instantly.? First words fade in centered then shift to measured position; final words lift/deblur, then a dark rounded highlight bar sweeps left-to-right and text inverts. Timers: move 1.2s, reveal 1.8s, highlight 2.5s, done 3.1s after sequence start; CSS transitions perform each phase.
- **Configuration/limits:** className only; copy is hard-coded. Measures one time on mount; no resize/font remeasure or reduced-motion path. Hidden sizing h1 is aria-hidden, visible phrase remains in DOM throughout transitions. Type uses NodeJS.Timeout. No replay control. Docs only list className and omit the behavior details.
- **Flozio fit/tags:** reject for direct use because copy cannot be set and no reduced-motion behavior; phrase animation, blur reveal, highlight sweep, phased timing, responsive type.
- **Flavor comparison:** all four artifact hashes match.


## Pricing Section Vertical (`pricing-section-vertical`)

- **Status:** source, demo, docs and four flavors reviewed; not live-verified.
- **Appearance/behavior:** desktop two-column section: left narrative groups Services, Custom Solutions and Support separated by rules; right three vertically stacked plan cards. Middle plan has primary border/stronger shadow; hover deepens shadow. Features use checkmarks. Static otherwise.
- **Configuration/limits:** no props. All plan names/prices/features/copy are hard-coded; Get Started buttons have no handlers or links. Dependencies: Card/Button/Separator and lucide-react. Docs describe `plans`/`title` props, popular badge, custom CTA and callbacks that do not exist. Demo only renders fixed copy.
- **Flozio fit/tags:** reject direct use due fixed invented prices/service promises and inert actions; visual ref only if fully data-driven with truthful approved facts. Stacked plans, two-column narrative, feature lists, hover shadow.
- **Flavor comparison:** all four hashes match.


## Card Stack (`card-stack`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** perspective fan of image cards; signed offset controls x and z rotation, depth and downward arc, active card lifts/scales. Motion spring transitions. Active card x-drag navigates by distance/velocity; click selects; focused stage ArrowLeft/Right navigate; dots select; optional interval autoplay pauses on hover.
- **Configuration/limits:** items; initialIndex=0, maxVisible=7, 520x320, overlap=.48, spread=48?, perspective=1100/depth=140/tilt=12?, active lift=22/scale=1.03, inactive=.94, spring 280/28, loop=true, autoplay=false, interval=2800, pauseOnHover=true, dots=true, callback/custom render. Reduced motion suppresses entrance state, drag navigation and autoplay, but spring state transitions remain. Empty list returns null. Default card ignores item.tag/ctaLabel; href is a separate new-tab link by dots, not card CTA. Card divs are not semantic buttons; pause is hover-only. Requires motion, lucide and Next Link. Demo content/links are placeholders.
- **Flozio fit/tags:** conditional image-led gallery with authentic assets and user-controlled pause; 3D fan, drag, arrow keys, dots, autoplay, reduced motion.
- **Flavor comparison:** all four hashes match.

## Glass AI Card (`glass-ai-card`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** 320px-min/400px-max glass panel with configurable skeleton lines, staggered 2.4s shimmer and pink/purple CTA border cycling hue every 4s. Tap scales .96; click pulses to 1.04 and calls onAction. Optional default-on 3ms low-gain noise via lazily created/reused AudioContext (audio, not haptic).
- **Configuration/limits:** lines, actionLabel (actual default ?Generate?, docs say ?Summarize?), onAction, sound=true, inline style. No reduced-motion branch. Repeated style tags define global `gc` class/keyframes; timeout not cleaned on unmount; audio context not closed. Fixed min-width 320 may overflow smaller parent. Requires motion/react; CSS/SVG inline.
- **Flozio fit/tags:** conditional only for a real generation action with explicit sound/motion control; glass, skeleton shimmer, hue loop, click pulse, audio.
- **Flavor comparison:** all four hashes match.


## Phone Mockup Card (`phone-mockup-card`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** rounded-top phone mockup (max 340px) with status bar/dynamic island, app nav, body copy and three-column metrics. Outer card fades/lifts 24px/blur 10?0 in .7s; inner sections stagger by 80ms after 250ms and clear 8px blur over .5s.
- **Configuration/limits:** title/bodyText/highlight/secondaryText/metrics/className; first matching substring is emphasized. No reduced-motion, replay or controls; three-column grid remains even if metrics count differs. motion/react and react-icons/io5. Demo only uses defaults.
- **Flozio fit/tags:** conditional real mobile UI illustration only; phone mockup, staggered entrance, blur reveal, metrics, no reduced motion.
- **Flavor comparison:** all four hashes match.

## Glass Shipment Flow (`glass-shipment-flow`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** two translucent stacked shipment cards connected by SVG traveling dashed request/response rails (3s blue/3.5s orange); status dot pulses every 2s; cards rise/fade on mount over .7s.
- **Configuration/limits:** style only. Min width 620px, min height 480px and 104px card gap; can overflow narrow host. Order IDs, monetary amounts, status, location and timing are fixed illustrative data. No control/reduced-motion. Repeated global `af-flow` keyframes and duplicate SVG filter IDs `af-gb`/`af-gg` across instances. Motion/react listed although ongoing motion is CSS. SVG connector aria-hidden; card facts remain exposed.
- **Flozio fit/tags:** reject for actual shipping status due invented state; conditional static visual pattern with truthful events and responsive geometry. Glassmorphism, data flow, loops, status pulse, narrow layout.
- **Flavor comparison:** all four hashes match.


## Navbar Simple (`navbar-simple`)

- **Status:** source, demo, section docs and four flavors reviewed; not live-verified.
- **Appearance/behavior:** 56px bordered header; brand and nav links grouped left, action buttons right. Active link gets foreground color. At widths below md, entire link nav disappears; no mobile menu.
- **Configuration/limits:** logo, links `{label,href,active}`, actions, className. Defaults are placeholder logo/links and inert Sign In/Get Started buttons. No active `aria-current`, sticky behavior or motion. Needs Next Link + shadcn Button; registry lists button and null dependency metadata.
- **Flozio fit/tags:** conditional desktop nav reference; add mobile navigation, real route state and wired actions. Simple bar, left links, hidden-mobile nav.
- **Flavor comparison:** Tailwind variants match within engine; Radix Button vs bundled Base UI Button wrapper/dependency differs.

## Navbar Centered (`navbar-centered`)

- **Status:** source, demo, section docs and four flavors reviewed; not live-verified.
- **Appearance/behavior:** 56px bordered header, brand left, actions right, links absolutely centered at 50%; nav disappears below md without alternative. Static.
- **Configuration/limits:** same logo/links/actions/className and inert defaults as Navbar Simple. Active only changes text color; no aria-current. Absolute nav needs positioned containing block (demo adds `relative`) and long content can collide. Needs Next Link + Button; null dependency metadata.
- **Flozio fit/tags:** conditional desktop bar after mobile navigation and actions are addressed; centered links, responsive-hidden, static.
- **Flavor comparison:** Tailwind variants match per engine; Radix/Base UI Button wrapper differs.


## Navbar With Search (`navbar-with-search`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** bordered 56px header with brand/links left and search/action right. Search updates local text and fires `onSearch` on every keystroke. Displays shortcut hint only; no shortcut listener, submit, clear, or mobile search.
- **Configuration/limits:** logo/links/placeholder/shortcut/onSearch/actions/className. Default links/logo and inert Sign In. Input lacks label; links have no aria-current. Needs Next Link, lucide-react, Button. Docs call placeholder `searchPlaceholder` and imply keyboard shortcut behavior; source uses `placeholder` and no listener.
- **Flozio fit/tags:** conditional desktop pattern after real search, mobile behavior and command shortcut are supplied; search input, live callback, responsive-hidden field.
- **Flavor comparison:** Radix vs Base UI Button wrapper/dependency differs; Tailwind variants match within family.

## Navbar User Menu (`navbar-user-menu`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** bordered 56px header, brand/links left, bell/count and avatar/name dropdown right. Menu shows user identity, Profile, Settings, Log out. Links hidden below md.
- **Configuration/limits:** logo/links/user `{name,email,avatar?,initials?}`/notificationCount/onLogout/className. Only logout can call a handler; profile/settings and bell are inert. Bell has no accessible label. Default John Doe identity is sample data. No active aria-current/mobile menu. Requires Next Link, lucide, Button/Avatar/DropdownMenu. Docs omit initials/onLogout.
- **Flozio fit/tags:** conditional actual app header after real auth/notifications/actions and accessible bell/mobile navigation; user dropdown, badge, profile menu.
- **Flavor comparison:** Radix/Base UI generated Button/Avatar/DropdownMenu wrappers and dependency graph differ; Tailwind variants match within family.


## Navbar Status (`navbar-status`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** bordered 56px header with brand/nav left; optional uptime/latency plus status dot/label right. Nav and metrics hidden below md. Static, no polling or live updates.
- **Configuration/limits:** logo/links/status `{label,state: online|offline|busy}`/metrics `{uptime?,latency?}`/className. Defaults show sample Online, 99.9%, 45ms. Dot colors green/muted/yellow but label is independent. No live region. Requires Next Link/lucide. Docs claim operational/degraded/down and realtime updates; neither matches source.
- **Flozio fit/tags:** conditional only for actual monitoring data, plus mobile navigation and accessible status announcement; status bar, uptime/latency, static data.
- **Flavor comparison:** all four hashes match.

## Navbar Breadcrumb (`navbar-breadcrumb`)

- **Status:** source, demo, section docs and four flavors reviewed; not live-verified.
- **Appearance/behavior:** bordered 56px bar with brand and md-up breadcrumb links/plain-text final item, chevron separators, bell/count and avatar. Breadcrumb nav hidden on mobile; static.
- **Configuration/limits:** logo, breadcrumbs `{label,href?}`, user `{name,avatar?,initials?}`, notificationCount, className. Last crumb lacks aria-current; bell icon button is inert and unnamed; avatar is not interactive. Docs falsely claim actions prop and all crumb hrefs required. Requires Next Link, lucide, Button/Avatar.
- **Flozio fit/tags:** conditional hierarchy bar after current-page semantics, accessible notifications and mobile path are addressed; breadcrumbs, hierarchy, notification badge, avatar.
- **Flavor comparison:** Radix/Base UI Button and Avatar wrappers differ; Tailwind variants match within each primitive family.


## Navbar Floating (`navbar-floating`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** padded wrapper holds a 48px max-width pill with translucent surface, blur and shadow; brand, links, action. Links hidden below md. Not fixed/floating despite name.
- **Configuration/limits:** logo/links/actions/className; inert default Get Started; no mobile nav/current-page semantics or motion. Requires Next Link/Button; null dependency metadata.
- **Flozio fit/tags:** conditional pill nav style only with mobile route/action support; rounded, backdrop blur, hidden-mobile links.
- **Flavor comparison:** Radix vs bundled Base UI Button wrapper differs; Tailwind variants match within primitive family.

## Navbar Tabs (`navbar-tabs`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** two row header: logo/actions in 56px top row, then horizontal route links with bottom active border and optional count badges. No primary links row.
- **Configuration/limits:** logo/tabs `{label,href,active?,count?}`/actions/className. Links are routes, not ARIA tabs, and omit aria-current; second row lacks mobile overflow strategy. Default New Report action is inert. Docs prop `links` is incorrect; needs Next Link/Button; null dependency metadata.
- **Flozio fit/tags:** conditional secondary route bar with mobile overflow and real action; two-tier, route tabs, underline, badges.
- **Flavor comparison:** Radix vs bundled Base UI Button wrapper differs; Tailwind variants match within family.


## Navbar Minimal (`navbar-minimal`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** simple 56px bordered header with brand/two links left and ghost Button-wrapped CTA link right. Links hidden below md.
- **Configuration/limits:** logo, links `{label,href}`, CTA `{label,href}`, className. CTA is object, not ReactNode; docs incorrectly claim link active state. Defaults use `#`. Requires Next Link/Button; null dependency metadata.
- **Flozio fit/tags:** conditional minimal desktop header with mobile and real links/CTA added; brand, sparse nav, single CTA.
- **Flavor comparison:** Radix/Base UI Button wrapper differs; Tailwind variants match within each engine.

## Navbar Split (`navbar-split`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** brand + left link group on left; right link group and Get Started Button on right. Logo is not centered, contrary to docs. Both groups hidden below md; CTA inert.
- **Configuration/limits:** logo/leftLinks `{label,href,active?}`/rightLinks `{label,href}`/className. No mobile menu/current route semantics. Next Link/Button; null registry dependency metadata.
- **Flozio fit/tags:** conditional split link grouping with mobile navigation and live CTA; split navigation, right action, static.
- **Flavor comparison:** Radix/Base UI Button wrapper differs; Tailwind variants match within family.

## Navbar Icon Links (`navbar-icon-links`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** brand/nav left (nav hidden below md), GitHub/Twitter icon buttons and CTA right. External anchors open new tabs with noopener and aria-label.
- **Configuration/limits:** logo/links/socials `{icon: github|twitter,href,label}`/cta `{label,href}`/className. Docs mention LinkedIn/actions, absent from source. Defaults point to `#`; links lack aria-current. Requires Next Link, lucide, Button; null metadata dependency.
- **Flozio fit/tags:** conditional only for intended actual social profiles with mobile nav; icon controls, new-tab links, CTA.
- **Flavor comparison:** Radix/Base UI Button wrapper differs; Tailwind variants match within family.


## Button Copy (`button-copy`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** glass pill with hover/tap scale 1.04/.96. Clipboard success swaps icon to spring-drawn check and label to ?Copied?/green for 2s, then resets.
- **Configuration/limits:** value, label=Copy, copiedLabel=Copied, showLabel=true, sound=true, style. Clipboard errors silently swallowed. Icon-only has no accessible name; status isn't announced. Timeout not cleaned on unmount. Default sound emits 3ms generated noise; AudioContext not closed. No reduced-motion. Requires motion/react and clipboard availability. Docs variant/size/className props are stale.
- **Flozio fit/tags:** conditional copy control after failure feedback and accessible label/status; clipboard, success state, sound, icon-only.
- **Flavor comparison:** all four hashes match.

## Button Dropdown (`button-dropdown`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** glass trigger, chevron rotates 0?180; popup fades/scales/slides y=-4 with spring; options enter y=-6/opacity staggered 30ms. Outside mousedown and Escape close; item callback then closes; destructive option turns red.
- **Configuration/limits:** label, items `{label,onClick?,destructive?}`, sound=true, style. No menu roles, expanded state, arrow/focus management or restoration; Escape doesn't restore focus. Sound is 3ms generated audio, default-on; no reduced-motion; AudioContext persists. Docs options/value/onSelect API and keyboard-navigation claim do not match source.
- **Flozio fit/tags:** conditional after full menu accessibility and sound/motion controls; dropdown, stagger, outside click, Escape.
- **Flavor comparison:** all four hashes match.

## Button Split (`button-split`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** glass two-zone pill with primary callback, divider, chevron trigger and right-aligned popup; chevron rotates, popup spring fades/scales/lifts, options stagger. Outside mousedown/Escape close; option callback then close.
- **Configuration/limits:** label/onClick/options `{label,onClick}`/sound=true/style. Chevron is unnamed; no menu role/expanded/focus/arrow-key handling; no reduced motion. Default sound is generated 3ms audio. Docs API (`value`, onPrimaryClick, onOptionSelect, variants) is wrong; demo matches source. Requires motion/react.
- **Flozio fit/tags:** conditional real primary + secondary action after accessible menu and audio controls; split action, dropdown, spring.
- **Flavor comparison:** all four hashes match.

## Button Badge (`button-badge`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** glass native button with optional top-right badge. Badge mount/change springs scale .4?1 and opacity; button hover/tap scale 1.04/.96.
- **Configuration/limits:** children/badge number|string/onClick/sound=true/style. Badge not live-announced; child names button. Click runs optional callback and default-on 3ms generated sound; no reduced-motion; AudioContext not closed. Docs claim icons/variants/className absent from API. Requires motion/react.
- **Flozio fit/tags:** conditional factual notification/action count with separate accessible announcement if needed; badge, count, spring, sound.
- **Flavor comparison:** all four hashes match.


## Checkbox Simple (`checkbox-simple`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** native checkbox represented by rounded 18px square; check path draws over 200ms; unchecked border hover and tap scale .92. Optional label/description; dark mode.
- **Configuration/limits:** checked/defaultChecked=false/onCheckedChange/label/description/disabled/id/className. Controlled or uncontrolled; native input retains keyboard/form semantics. Visual focus ring mirrors input focus. No reduced-motion override. Requires motion/react.
- **Flozio fit/tags:** candidate standard consent/filter option; native checkbox, label, description, check draw, disabled.
- **Flavor comparison:** all four hashes match.

## Checkbox Indeterminate (`checkbox-indeterminate`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** 18px rounded native checkbox; checked draws check; indeterminate draws minus, both on dark fill. DOM `indeterminate` property set by effect. Clicking indeterminate changes to true; then toggles false.
- **Configuration/limits:** checked/defaultChecked false or `indeterminate`, onCheckedChange, label/disabled/id/className; controlled/uncontrolled. Demo derives parent state from children. No reduced-motion override; requires motion/react.
- **Flozio fit/tags:** candidate select-all control for real child groups; indeterminate, select-all, native form state.
- **Flavor comparison:** all hashes match.

## Checkbox Colored (`checkbox-colored`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** native labeled checkbox with rounded 18px square/check path; seven checked palettes and matching hover/focus ring/dark colors; tap scale .92.
- **Configuration/limits:** controlled/uncontrolled checked state, label, color default, disabled/id/className. No label means unnamed input. Color supplements check/label state; no reduced-motion. Requires motion/react.
- **Flozio fit/tags:** candidate category selection with textual meaning; color variants, check draw, dark mode, focus ring.
- **Flavor comparison:** all four hashes match.

## Checkbox Todo (`checkbox-todo`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** round check control draws check; selected label dims and a 1px strike grows left-to-right in 250ms (100ms delay on checking); tap scale .88.
- **Configuration/limits:** controlled/uncontrolled state, required label, animated=true, disabled/id/className. `animated=false` disables strikethrough only. Native input semantics; no reduced-motion. Demo controlled task list. Requires motion/react.
- **Flozio fit/tags:** candidate real task completion list; todo, strikethrough, checkmark, toggle animation.
- **Flavor comparison:** all four hashes match.


## Checkbox Terms (`checkbox-terms`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** inline native checkbox/check square followed by consent sentence and terms/privacy links; check path draws in .2s. Required prop maps native `required` and adds asterisk.
- **Configuration/limits:** controlled/uncontrolled checked state, text/link props, required/disabled/id/className. Anchors are nested inside label (invalid interactive nesting); clicks stop propagation, but label activation may vary. Defaults link to `#`; no validation message or reduced-motion. Needs motion/react.
- **Flozio fit/tags:** conditional after separating links from label and providing real policy paths; consent, required field, inline links.
- **Flavor comparison:** all four hashes match.

## Checkbox Group (`checkbox-group`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** vertical stack or horizontal wrapping of native checkboxes with animated check path; optional option descriptions/disabled state.
- **Configuration/limits:** options/value/defaultValue/onValueChange/label/orientation/className; controlled/uncontrolled. Inputs derive IDs solely from option.value, causing duplicate document IDs when groups repeat a value. Group label is plain span, not fieldset/legend. No reduced-motion; requires motion/react.
- **Flozio fit/tags:** candidate multiselect after unique IDs and group semantics; orientation, descriptions, disabled options.
- **Flavor comparison:** all four hashes match.

## Checkbox Tree (`checkbox-tree`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** recursively indented hierarchy. Branch disclosure rotates 0?90?, children animate height/opacity over 200ms; branches start expanded. Parent state derives from descendant IDs; toggling branch adds/removes it and all descendants. Native checkbox visual uses check or minus.
- **Configuration/limits:** nodes/value/defaultValue/onValueChange/className. Parent visual mixed state is not assigned native `indeterminate` or aria-checked=mixed. Icon-only disclosure button has no aria-label/expanded; no tree semantics/arrow navigation, disabled option, or reduced-motion. IDs must be unique or selections collide. Requires motion/react.
- **Flozio fit/tags:** conditional real hierarchy filter after mixed semantics, keyboard navigation and motion support; nested selection, expand/collapse.
- **Flavor comparison:** all hashes match.

## Comment Thread (`comment-thread`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** composable Accordion root/item/trigger/content wrappers. Nested replies indent 32px with connecting pseudo-line; avatars show image or up to two initials; body/header typography are styled. Collapse/expand and keyboard behavior come from underlying primitive.
- **Configuration/limits:** forwards Accordion props; Comment/CommentAvatar(name/src/color)/Header/Body/Toggle/Replies accept wrapper props. This is presentation, not comment state/actions. Demo uses sample people/times/content and three nested levels. Radix/Base UI Accordion wrappers differ in semantics/keyboard/dependencies.
- **Flozio fit/tags:** candidate discussion/reply presentation when supplied real comments, timestamps, moderation/actions. Threaded, nested, collapsible, thread line, initials.
- **Flavor comparison:** primitive wrappers differ; Tailwind variants match within engine.


## Profile Card (`profile-card`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** full-bleed 3:4.5 portrait card with bottom 80% water-glass blur, overlay identity/stats/Follow and heart favorite; or half layout with image ~2/3 then bio/stats/follow. Image zooms 3% on hover. Verified badge shown by default.
- **Configuration/limits:** variant/image/name/bio/followers/posts/verified=true/onFollow/onFavorite/className. Follow only calls callback; no internal follow state. Favorite is internal and reports callback, but exists only in full variant. Heart icon-only button lacks accessible name/aria-pressed. Next/Image may require host config. Demo profile/counts are fictional; verification is a trust claim.
- **Flozio fit/tags:** conditional genuine profile data with wired follow and accessible favorite; full bleed, waterglass, half layout, hover zoom, verified.
- **Flavor comparison:** all four hashes match.

## Scroll Text Rise (`scroll-text-rise`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** 500px self-scroller with a 3x-height runway and sticky centered responsive text. Each word?s foreground layer moves y=20?0 and opacity 0?1 over its own 3% scroll-progress segment, above a faint ghost copy. Progress tracks internal container; page scrolling alone does nothing. Scrollbar hidden.
- **Configuration/limits:** required text/className/textClassName. Splits on literal spaces, so repeated whitespace creates empty spans. No reduced-motion fallback. Requires motion/react.
- **Flozio fit/tags:** conditional editorial paragraph reveal only when nested scroll is intended; word reveal, ghost text, hidden scrollbar, internal scroll.
- **Flavor comparison:** all four hashes match.

## Scroll Tilted Grid (`scroll-tilted-grid`)

- **Status:** source, demo and four flavors reviewed; not live-verified.
- **Appearance/behavior:** two-column editorial gallery. Each tile progresses from below/tilted/blurred/dim to centered/sharp/bright, then exits upward tilted away. Default transforms: y +100?0?-100%, z 300?0?300, rotateX +70??0?-70?, side-dependent x ?40%, blur 8?0?8px, brightness 0?1?0, contrast 4?1?4; inner image scaleY 1.8?1. Reduced-motion renders static image tiles.
- **Configuration/limits:** images default to 12 remote Pinterest URLs; loop=false, initialCycles=3, maxCycles=Infinity, aspect ratio 3/4, width lg, gap10, perspective900, maxTilt70, maxBlur8, rounded, optional container ref/sectionPadding/className. Loop adds two cycles when sentinel approaches within 1500px and can grow without bound. Per-tile listener/ResizeObserver. Static backgrounds have no alt semantics; use licensed assets.
- **Flozio fit/tags:** conditional only with approved image assets and user-controlled loop; intense scroll gallery, 3D tilt, focus/blur, static reduced-motion fallback.
- **Flavor comparison:** all four hashes match.


## Scroll Header (`layouts-scroll-header`)

- **Status:** pinned official source, routes, helper and dependencies reviewed; source-reviewed, not live-verified. MIT. Single block implementation; no separately published flavor set.
- **Appearance/behavior:** fixed spark mark at upper left and sticky horizontal tab rail. Page scroll drives logo scale 1 to .8 over 33px and tab x 0 to 40px over 80px through a spring (500 stiffness, 50 damping, .5 mass). Hover/focus creates a pale rounded plate around the tab; active route gets a 2px underline; these use 150ms ease-out. Danger Zone changes plate/underline red. Four routes share one skeleton body solely to create scroll distance.
- **Configuration/dependencies:** no public props; four hard-coded links. `useTabs` accepts tabs, initialTabId, optional onChange and returns selected-index/direction state plus tab/content props. Uses Next Link/usePathname, Motion, lucide, shared ModeToggle and Skeleton. ModeToggle cycles next-themes, morphs sun/moon with a spring, scales on hover/tap, and synthesizes a quiet tick throttled at 80ms.
- **Limits/accessibility:** no reduced-motion branch; tab labels are anchors and focus reveals hover treatment. Horizontal overflow is enabled. Tab DOMRects are read during render while callback refs mutate an array; initial selected underline may wait for a later rerender to obtain geometry. Active route is computed only in the initial state initializer, so an external route transition that preserves this layout can leave stale selection. Theme toggle has an accessible name.
- **Flozio fit/tags:** conditional for concise persistent product sub-navigation with real destinations; keep narrow-screen overflow usable and add reduced-motion support. Not a full marketing header. Tags: sticky navigation, scroll spring, tab underline, hover plate, focus feedback, theme toggle, sub-navigation.

## Calendar (`layouts-calendar`)

- **Status:** pinned official source, preview composition, helper files and dependencies reviewed; source-reviewed, not live-verified. MIT. Single block implementation; no separately published flavor set.
- **Appearance/behavior:** full calendar workspace with left mini-month/search/upcoming/calendar sidebar, top date/view toolbar, 24-hour center grid and all-day lane, optional right event-detail surface, context menus and cmdk command dialog. Timed cards use seven color roles and overlap columns. All-day/multi-day items occupy stacked span rows. Day and week modes are present; the mode labeled month still renders a seven-day grid. The preview seeds fictional events and sample calendars.
- **Configuration/data:** composed layout rather than one isolated widget. `WeekView` accepts view/currentDate/events and callbacks for selection, background click, date and visible days, event changes, sidebar docking/close, and prev/next. Event shape includes id/title/start/end, all-day, color, calendar, description/location/timezone, recurrence display string, reminders, busy/free, visibility and account email. Preview state is local mock state, not persisted or connected to a calendar provider. The event-detail editor includes time parsing and local edits; recurrence is descriptive text.
- **Interaction/motion:** mouse-only timed-event move and top/bottom resize use window mouse listeners; 4px drag threshold, 15-minute snap, 15-minute minimum, preserve duration when moving, and cross-day resize with 60px vertical auto-scroll zone (up to 12px/frame) plus edge navigation after 500ms, then each 800ms. All-day spans use mouse move/edge resize and preserve local time; all-day resize converts to all-day based on duration over 24h, while move preserves the prior flag. Horizontal-dominant wheel input accumulates until 150ms idle, snaps to day columns with 200ms transition; programmatic date navigation uses a 200ms slide. ResizeObserver measures dimensions and popover boundaries. No reduced-motion branch or touch/pointer drag path. The cmdk dialog supports arrow/enter/escape through its primitive; page-level shortcut map navigates and changes views.
- **Limits/accessibility:** there is no timezone conversion/DST model despite timezone display fields; dates use local Date arithmetic. Mobile detection is present, but event manipulation remains mouse-only. Several command items are explicitly disabled and labeled Soon; no event creation/provider sync/persistence is implemented. Mini-calendar selected value is initialized to today even if currentDate differs, and its displayed month follows visible-day changes rather than every external date update. Treat mock events, attendee/calendar names, locations and statuses as fictional. This is a dense workspace, not decorative marketing UI.
- **Flozio fit/tags:** conditional only for a real schedule/availability workflow and truthful data. Prefer a focused schedule preview if that workflow exists; production adaptation needs touch/keyboard manipulation, timezone/DST policy, persistence and reduced-motion support. Tags: calendar workspace, scheduling, day/week, seven-day month-labeled mode, overlapping events, all-day spans, mouse drag, resize, snapping, mini calendar, search, command palette, keyboard shortcuts, mock data.
