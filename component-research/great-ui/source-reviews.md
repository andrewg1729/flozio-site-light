# Great UI source review

Pinned upstream: Saurabh-2607/GreatUI, revision b419aa4da51476b594f5ada5da0fb2537fa0a796. Source review uses component implementations, registered previews, and lib/registry.ts; no live browser checks. The official repository README advertises MIT, but its pinned LICENSE is a custom license with limits on redistributing the library as a library/template.

## Inventory and license

The registry has 52 published records across Navigation (5), Carousels (2), Page Transitions (11), Typography (8), Visuals (6), Social Cards (5), Layout & Cards (8), Buttons (3), and Theme Transitions (4). All 52 point to component and preview source files. The source tree also has four component files absent from the registry (AnimatedSelect, AsciiImage, FrostedGlassReveal, PageTransitionShader) and nine unregistered preview files; the catalog records their paths/hashes and treats them as source-only or example-only until publication status is established. No paid boundary is marked in the registry. The visible license permits product use but bars redistribution as a standalone/derivative UI kit.

All 52 registry preview references have matching local poster assets. Registry props and descriptions are compared with source declarations as the item review proceeds.

## Source-reviewed records (1?10)

- **Fluid App Dock:** SVG shelf deforms under cursor proximity while app icons magnify/lift on spring values; ResizeObserver tracks dock size. Mouse-only interaction; caller supplies items/actions. Good for a desktop tool switcher, with touch and routing supplied separately.
- **Fluid Dock Carousel:** full-screen media carousel with floating thumb dock, direction-aware slide state, keyboard/wheel/touch navigation and resize-aware measurement. The wheel/touch capture can conflict with page scrolling; use only for finite media sequences.
- **Pixel Swipe Page Transition:** canvas pixel/noise cover-and-reveal; trigger key starts it and callback fires at full cover so caller can swap content. Canvas DPR is capped at 2. Provider captures internal links. No reduced-motion handling was found in the reviewed source.
- **Pixel Swipe Text:** canvas pixel wipe with a second trail color reveals DOM text; begins when 20% visible, playOnce defaults false, and an optional click replays it. Fixed cell/band dimensions and no reduced-motion branch; best as a short headline accent.
- **Animated Path:** SVG path draw then fill, accepts path records or raw SVG. Its parser handles only g, path, rect, and circle plus a small attribute set; complex SVG features are lost. Conditional brand-mark treatment.
- **LinkedIn Card:** profile/action card with separate mouse-driven 3D tilt for card and link; uses spring 300/20. Preview name and connection values are examples, not Flozio proof. Touch/focus behavior must accompany hover.
- **Twitter Card:** same profile/tilt pattern with a static-card option; preview account data is illustrative. Use only for a real destination/profile.
- **Facebook Card:** profile card with bio/friend counts and independent card/link tilt; all displayed counts are caller data, not trust metrics. Hover is not a touch substitute.
- **Instagram Card:** gradient avatar ring with profile counts and separate card/link tilt; sample stats are illustrative. Suitable only for a real social profile link with an accessible non-hover path.
- **Radial Gooey Menu:** central toggle opens radial action items; an SVG goo filter blends shapes while pointer position is spring-followed. Each item can call its own action and the selection callback. Mouse-only magnetic behavior and SVG-filter performance limit use to a compact optional action menu.

Live verification remains 0. Exact per-item source paths, hashes, props, preview assets, dependencies, limitations and tags are in catalog.json.


## Source-reviewed records (11?20)

- **Floating Dock Menu:** expandable dock with active pill, item toggles and nested menus; active index and menu state are local, with callbacks on tab changes. Use when the compact navigation hierarchy is real; validate keyboard/focus behavior and narrow-screen fit.
- **Accordion:** single-open animated disclosure; second row starts open (activeIndex 1), and the 300ms height/opacity panel toggles on click. Short arrays may start with no valid selected row; no controlled/multiple-open API is exposed.
- **Button:** conventional native button with variants, sizes, icon slots, disabled and loading state; source uses no Motion animation. Caller provides action and accessible label for icon-only form.
- **Mobile Mockup:** phone-frame chat scene with staged timer-driven message/typing reveal and replay. This is illustrative UI, not a functioning chat. Caller can supply messages and disable autoplay.
- **Macbook Mockup:** laptop/device-frame chat scene with a staged conversation, typing/audio visual cues and replay. It is a visual product-story mockup, not a real integration or conversation.
- **Deployment Checklist:** scripted Git/Install/Build/Deploy statuses with animated running indicator; task sequence is local simulation, not connected to CI. Component imports framer-motion while registry lists motion; lockfile includes framer-motion transitively via motion, a standalone install should declare the direct import.
- **Floating Menu:** capsule trigger opens a full-screen Next.js navigation overlay with staggered links. Next Link makes the source framework-specific; verify focus management, Escape, scroll lock and focus return in the host.
- **Vinyl Album Card:** disc slides out 140px and rotates 180? on hover (spring 80/15), with secondary spring styling; color treatment uses ThemeProvider. Default cover is remote ImageKit media. It imports framer-motion although metadata lists motion; treat as a direct dependency for copy/paste.
- **Animated Link:** 13 exact hover flavors: underline, centerUnderline, overline, verticalLines, revealLine, fadeUpLine, dashHover, clipFillY, clipFillX, clipCenter, clipDoodle, wavy and textRise. Uses Next Link and 0.5s easing; add keyboard focus equivalents to hover-only treatments.
- **Terminal Loader:** 5x60 monospace grid default, setInterval advances a moving block-density trail every 50ms. Decorative only, no reduced-motion or real progress input; avoid presenting it as task status.


## Source-reviewed records (21?30)

- **Image Hover Reveal:** grayscale image with directional edge wipe or a narrow cursor-following slice. Source uses mouse events only and defaults to remote ImageKit media; ensure a touch/focus alternative and meaningful image text.
- **Minimal Buttons:** native button or Next Link with restrained style variants; no motion runtime. Keep anchor/action semantics and focus styling.
- **Aceternity Button:** layered gradient/spotlight-like CSS hover button; no Motion runtime, but uses Next Link for href mode. Adapt colors and keep focus visible.
- **Avatar Stack:** overlapping participants tilt and rise with cursor spring and hover state. Caller-owned people data/images need alt/focus access; preview values are illustrative.
- **Diagonal Marquee Carousel:** three CSS-keyframed diagonal tracks, duplicated image rows, default duration 120s (neighboring rows 105s/135s), pauses on hover. It has no reduced-motion branch; cards are cursor-styled but have no click handler. Image URLs default to remote ImageKit.
- **Revision Timeline:** major/minor history markers, active selection, pointer date detail, and width/overflow measurement. Selection ignores disabled entries; add keyboard/focus behavior for hover dates.
- **Card:** generic Motion div with hover-animated accent line and forwarded motion props. It does not supply link/action semantics.
- **Text Reveal:** scroll progress maps to text color/blur/opacity through word/character wrappers. Long copy creates many scroll-linked spans; retain complete accessible copy and contrast.
- **GitHub Card:** fetches public profile from api.github.com and contribution history from github-contributions-api.jogruber.de; uses last 119 contribution entries and tilt spring 300/20. It accepts injected contribution data, otherwise network/rate failures are silently ignored. Third-party contribution values must not be presented as Flozio proof.
- **Team Section:** data-driven member showcase with active/previous selection and animated card/detail transitions. Use real staff data and supply keyboard/mobile selection; preview people are illustrative.



## Source-reviewed records (31?40)

- **Scrambled Install Command:** npm/pnpm/yarn/bun choice updates a real command; scramble animation uses timers and clipboard copy clears its success state after two seconds. Supply the actual command and announce copy status accessibly.
- **Text On Path Scroll:** SVG textPath startOffset follows spring-smoothed scroll progress. Use as a short decorative heading with ordinary text fallback and responsive path sizing.
- **Multilingual Quote:** caller-provided quote selection crossfades/blurs/moves the selected language copy. It does not automatically rotate. Only use authorized factual quotes; support language/direction labels.
- **Pixel To ASCII Image:** hover progress is spring-smoothed and updates the pixel/ASCII rendering through Motion frame callbacks. Character grids can be costly; use a static image fallback and touch/reduced-motion alternative.
- **Staggered Page Transition:** trigger runs full-screen panel cover, onViewSwap, then exit; route provider captures navigation. Lifecycle uses timers and has no reduced-motion branch found.
- **Color Wipe Page Transition:** staggered colored bands cover/reveal the page, optionally with leading/trailing strokes; callback fires while covered. Timer and route synchronization matter; no reduced-motion branch found.
- **Split Line Fly In:** measured lines move from alternating sides while blur/spacing settle against scroll progress. Font/width changes can invalidate measured line breaks.
- **Blur Scroll Reveal:** opacity/blur/y/scale are mapped across scroll progress by word or line; line mode measures layout. No reduced-motion branch found and long copy increases nodes/work.
- **Word Focus Scroll:** each word scales from 0.85, sharpens from 6px blur, and fades as it reaches its scroll range. Keep for short display copy; no reduced-motion branch found.
- **Swipe Theme Change:** provider wraps theme state update with document.startViewTransition and flushSync; directional wipe, duration defaults 650ms. It is a global theme provider using the browser View Transition API, so coordinate it with the site's theme owner and fallback.



## Source-reviewed records (41?52)

- **Circular Theme Provider:** uses browser View Transition API to reveal a theme change through a circle; reduced-motion preference is checked and fallback updates theme without the same mask. Global provider ownership and browser support are integration constraints.
- **Split Theme Provider:** same global theme/context approach with horizontal/vertical center split and in-to-out/out-to-in modes; supports reduced-motion and fallback. Avoid competing with another theme owner.
- **Curtain Page Transition:** full-page horizontal/vertical curtain cover, mid-transition view swap and reveal; route helper intercepts links. Uses timer choreography; no reduced-motion branch found.
- **Interlocking Page Transition:** grid of rows/columns enter from opposite sides to form interlocking cover; callback occurs at full cover. No reduced-motion branch found.
- **Sweep Page Transition:** multiple colored overlapping sheets sweep across the page with stagger. Route helper and callback mirror other transitions; no reduced-motion branch found.
- **Pixel Page Transition:** randomized pixel-cell grid dissolves across the viewport; cell size 40, duration .2, stagger .4 defaults. Grid complexity and missing reduced-motion branch make it a rare-use transition.
- **Sine Wave Page Transition:** 20 panels follow a normalized sine stagger with top direction, duration .5, max delay .4; callback at full cover. No reduced-motion branch found.
- **Cascade Page Transition:** 14-column V-pattern panel order, configurable in-to-out/out-to-in and optional edge strokes; route helper coordinates handoff. No reduced-motion branch found.
- **Venetian Blinds Page Transition:** 20 slats rotate/scale from center with linear stagger; horizontal default. No reduced-motion branch found.
- **Blur Fade Theme Transition:** browser View Transition cross-fade/blur for light/dark; defaults 500ms and 16px blur. Unlike most page effects, source checks prefers-reduced-motion.
- **Cross Blur Page Transition:** outgoing/incoming views cross-blur over .6s, max blur 20px; trigger and onViewSwap callback control the handoff. No reduced-motion branch found.
- **Scroll Flying Cards:** sticky card sequence maps scroll to x/y/rotation/opacity/scale/blur, with default offset 300, rotation 10, scale .85 and blur 20. Keep the sequence short and images optimized.

All 52 registry records are source-reviewed. Full item APIs, defaults, dependencies, source hashes, previews and Flozio fit are stored in catalog.json. Live verification remains 0.


## Source/API and scope audit

A TypeScript AST pass extracted component parameter defaults and direct external imports for all 52 registry entries. Nine registry/source default differences are recorded per item: seven substantive differences (Pixel Swipe Text playOnce; Vinyl Album Card cover URL; Image Hover Reveal source default alias vs stale URL; Diagonal Marquee duration; Revision Timeline padding days; Color Wipe truncated ten-color arrays; Interlocking Page Transition duration/ease/direction) and two quote-format-only cases. Source implementations are authoritative. Component, preview and registry hashes match the pinned checkout; all 52 local poster and WebM assets exist and hash-match. No missing references.

Direct imports also expose integration caveats: Deployment Checklist and Vinyl Album Card import framer-motion while the registry says motion and the repo lacks a direct framer-motion manifest entry; Floating Menu and Animated Link import Next.js; Diagonal Marquee declares motion but uses React/CSS only. The custom Great UI license conflicts with the README MIT claim and bars redistributing a standalone/derivative component library.

Four files absent from the published registry were source-reviewed but excluded from the 52 published count: Animated Select (animated themed dropdown), ASCII Image (WebGL luminance-to-glyph image), Frosted Glass Reveal (mouse-following refractive image lens), and Page Transition Shader (four WebGL modes). The latter has four unregistered example flavors (ripple, glitch, vortex, liquid). Nine unregistered previews are accounted for, including a second Revision Timeline history example. Preview/sample copy is not treated as product evidence. Catalog records include props/defaults, local hashes, source imports, limitations and tags.

Standout: **Revision Timeline** layers a dated vertical activity history with major/minor markers and an active revision detail panel; source supports selecting revisions and hover details, and the source padding default is 31 days (registry says 30). It can present Flozio task or client activity history when populated with real events. The alternate Document History preview is separately recorded; its sample claims remain illustrative.

Source-goal coverage is complete at 52/52; live verification is 0.
