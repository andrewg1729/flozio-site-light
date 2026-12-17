# Cult UI direct source reviews

Pinned revision: `7f031dc812f7bda10213bab62752dd6d080297ff` (MIT). Source and examples are reviewed from the isolated checkout; this file distinguishes source-inferred behavior from live observation. No browser runs have been performed.

## text-animate

- **Appearance/use:** Splits text to individual characters and animates them as inline spans inside a large black/light-mode `h2`. `rollIn` and `whipIn` additionally split by word, applying `whitespace-nowrap` per word; other modes put every character in a flex row with overflow hidden.
- **Motion/trigger:** Eight presets: `fadeIn`, `fadeInUp`, `popIn`, `shiftInUp`, `whipInUp`, `calmInUp`, `rollIn`, `whipIn`. Fade/pop presets stagger letters (0.01‚Äì0.1s) with spring/0.5s movement; shift/whip/calm variants move from 100‚Äì200% below with 0.45‚Äì0.85s easing; roll/whip fade and move from 0.25/0.35em. Word groups stagger by 0.13s and letters by 0.025s in the two word modes. All modes use `initial="hidden"` and `animate="visible"` on mount; no scroll trigger/replay or reduced-motion path is active.
- **API/dependencies:** `text`, `type` default `whipInUp`, `delay?`, `duration?`, and Motion `div` props. Declared `delay`/`duration` are not read or applied. Depends on `motion/react`.
- **Flavor/example comparison:** One default flavor. Official demo shows all eight presets in a grid and has a refresh control that re-mounts the examples; it uses another `FadeIn` wrapper. Component variants differ in segmentation and movement, not just preset names. `rollIn`/`whipIn` render a hard-coded `h2` and ignore remaining props; other presets spread props on the motion heading.
- **Limits/accessibility:** Word and character spans are `aria-hidden` with no replacement accessible heading text in the `h2`; it can be announced empty. No reduced-motion switch. Per-character flex layout may separate normal word spacing and Arabic/complex grapheme clusters because `Array.from` segments code points, not grapheme clusters. The unused in-view refs and animation controller do not change behavior. Limit to short decorative headings and supply a real accessible text alternative.
- **Flozio fit:** Conditional use for a short headline reveal where motion explains emphasis; reject long product copy, body text, rapidly changing content and essential instructions.
- **Search tags:** ui, example, text, heading, character-stagger, entrance, fade, spring, slide, pop, mount-trigger, no-reduced-motion, accessibility-gap, motion.

## cosmic-button

- **Appearance/use:** Thick rounded, layered CTA with muted inner surface, deep inset/drop shadows, lime/green iridescent conic-gradient rim and a second translucent noise-like rotating gradient. It supports light/dark color treatments and child content.
- **Motion/trigger:** Two border layers rotate continuously via `animate-cosmic-spin` (3s clockwise linear loop) and `animate-cosmic-spin-slow` (5s counter-clockwise linear loop). On hover, layers expand 3px and shadows deepen over 300ms; active presses scale inner content to 0.98. Motion is always running, including when idle; there is no reduced-motion branch.
- **API/dependencies:** Generic `as="a"|"button"`, anchor default; accepts matching native props and `className`. If anchor, missing href defaults to `https://aisdkagents.com`, target `_blank`, rel `noopener noreferrer`. Requires app-defined `cosmic-spin` and `cosmic-spin-slow` keyframes/Tailwind utilities documented in a component comment; this CSS is not included in the registry file or its declared dependencies.
- **Flavor/example comparison:** One default rendering. Example uses a button with text ‚ÄúCosmic button goes brrr‚Äù; it does not demonstrate a link or override. The link-default points outside Flozio and should always be overridden.
- **Limits/accessibility:** Focus ring exists, but two perpetual animations have no pause/reduced-motion control and need the documented utilities or the rim will not animate. Anchor default can accidentally navigate to the library author's site. Keep icon/text contrast and do not use this high-energy visual for repeated actions.
- **Flozio fit:** Conditional standout CTA only where one primary action merits a luminous green rim; only after replacing default destination, supplying CSS keyframes, and honoring reduced motion.
- **Search tags:** ui, example, button, cta, conic-gradient, border-glow, infinite-rotation, hover, active-press, dark-mode, external-default-link, extra-css-required.

## texture-button

- **Appearance/use:** Layered tactile button: outer 1px gradient/border frame and inset inner gradient surface. Six variants: primary black/white, indigo accent, red destructive, neutral secondary, pale minimal, circular icon. Sizes are `sm`, `default`, `lg`, and `icon`; the first five variants are full width by default.
- **Motion/trigger:** CSS transitions last 300ms for outer/inner gradient changes on hover and active. No JS state or continuous animation. `disabled` is passed through as native button behavior; the classes do not provide an explicit disabled visual treatment.
- **API/dependencies:** `variant` defaults `primary`; `size` defaults `default`; forwards native button props/ref; `asChild` uses Radix Slot. Requires `class-variance-authority`, `@radix-ui/react-slot`, and local `cn` utility.
- **Flavor/example comparison:** Official example compares all six variants in small/default/large sizes (large rows are hidden in the narrow layout) and three icon actions. There are no alternative code flavors. Icon buttons rely on caller-provided accessible names.
- **Limits/accessibility:** Size icon does not set an accessible label; label must come from child/`aria-label`. Primary/accent/destructive colors are hardcoded instead of theme tokens. Several outer variants declare `w-full`, so compose in a width-controlled parent when intrinsic button width is intended. No reduced-motion override is authored.
- **Flozio fit:** Candidate for a small number of deliberate high-affordance actions; destructive red style must be reserved for genuine destructive operations, and ordinary Flozio actions should follow the site's restrained palette.
- **Search tags:** ui, example, button, six-variants, four-sizes, gradient, tactile, icon-action, active-state, hardcoded-color, reduced-motion-unhandled.

## texture-card

- **Appearance/use:** Two card shells: `TextureCardStyled` uses fixed 24px outer radius and four nested light/dark borders; `TextureCard` uses theme radius CSS variable with stepped nested borders and a token-based card/secondary gradient. Compound exports include Header, Title, Description, Content, Footer, Separator.
- **Motion/trigger:** Static geometry; no animation, event or state. Radius/border stack creates the tactile/recessed look.
- **API/dependencies:** Forwarded div props/ref on both shells and header/title/description/content/footer; `TextureSeparator` accepts no props. Uses local `cn`, no package dependency. `TextureCardStyled` has hardcoded styling; `TextureCard` tracks `--radius`.
- **Flavor/example comparison:** Single flavor, two shell options in source. Demo illustrates a dark/light signup panel using `TextureCardStyled`, social icon buttons, labeled fields and a Continue action. `TextureCard`'s theme-radius shell is not used by this demo. The form does not persist or submit.
- **Limits/accessibility:** Separator is a bare decorative `div` without semantic role; add `aria-hidden` if purely visual. Header is just a div, so heading hierarchy is caller-owned. Signup example social icons and Continue are inert; fields do not establish a real auth flow. Deep nested border stack may be visually busy beside a very restrained Flozio surface.
- **Flozio fit:** Conditional for a tactile compact form or settings card, using the theme-based shell where it aligns with existing visual language; don't use the fixed hardcoded shell without checking its palette against the actual page.
- **Search tags:** ui, example, card, compound, nested-borders, texture, light-dark, theme-radius, signup-form, static, no-persistence.

## timer

- **Appearance/use:** Rounded inline pill with clock icon and monospaced tabular time. Variants: default, outline, ghost, destructive; sizes sm/md/lg. Compound API exposes TimerRoot, TimerIcon, TimerDisplay; `Timer` combines them and `useTimer` exposes controls.
- **Motion/trigger:** `loading=true` resets by default and starts an RAF-backed elapsed timer; false stops it. Root-to-icon `loading` rotates the clock via `animate-spin`; no explicit reduced-motion rule. `start`, `stop`, and `reset` control the hook. Formats are `SS.MS`, `MM:SS`, `HH:MM:SS`; displayed centiseconds update at RAF cadence though actual seconds are monotonic-clock-derived.
- **API/dependencies:** Timer defaults to default/md, loading false, resetOnLoadingChange true, format SS.MS. `onTick(seconds,milliseconds)` is effect-driven whenever state changes and also fires initially. `useTimer` returns elapsedTime, milliseconds, formattedTime, isRunning, reset/start/stop. Dependencies: CVA, Lucide Clock, local cn.
- **Flavor/example comparison:** Demo includes running basic timer, all four variants, all three sizes, compound composition and a custom control panel using hook start/stop/reset. No alternate source flavor. Demo's custom controls are the only example of manual pause/reset; default `<Timer loading>` automatically starts.
- **Limits/accessibility:** `TimerRoot` marks the whole value `role=timer`, `aria-live=polite`, `aria-atomic=true`, but state updates each RAF, risking extremely frequent live announcements. `TimerDisplay` has label but is not itself live. Root's `loading` prop is destructured but not used. Hook exposes start/stop/reset separately; `Timer` is controlled only through `loading`. Consider throttled accessible announcements and reduced-motion behavior before using for a user-facing countdown.
- **Flozio fit:** Candidate for elapsed task/review timing only if that is a real workflow; not for artificial urgency. Use semantic countdown wording and update the accessible announcement rate.
- **Search tags:** ui, example, timer, elapsed-time, hook, raf, loading, spinner-icon, format, variants, sizes, live-region-frequency.

## shift-card

- **Appearance/use:** Fixed-width card with layered shadow, image/content at top and middle, with a lower details region that expands upward. Props supply `topContent`, `topAnimateContent`, `middleContent`, `bottomContent`; card is about 280px/300px wide and 300px minimum height.
- **Motion/trigger:** Mount fades/moves from y=20 to zero; hover scales to 1.02. Mouse enter/leave sets local expanded state; tap start opens and tap/cancel closes. Bottom area animates height 38‚Üí194 (or reverse), opacity, duration 300ms plus 100ms delay, `circIn`; `AnimatePresence` gates top/middle pieces. No reduced-motion path. Touch onClick sets expanded but `onTap` immediately resets, so persistent expansion on tap is not provided.
- **API/dependencies:** Requires Motion. Root accepts MotionProps except animation start/complete callbacks and four content slots; `ShiftCardHeader` is forwarded div; exported `ShiftCardContent` needs `isHovered`. Demo contains image, text and two TextureButton actions.
- **Flavor/example comparison:** Single source variant. The demo animates a mountain/product image between top and middle content and reveals description/author/actions below. Its text/button are hardcoded example content, not built-in card copy.
- **Limits/accessibility:** Root is a `motion.div` with click/tap behavior but no button role, keyboard activation, focus styling or `aria-expanded`; actions can be inaccessible on touch because tap closes. Fixed content heights can clip longer translations or text. Treat as pointer-hover reveal card only after adding a keyboard/touch state path and fluid sizing.
- **Flozio fit:** Conditional for a content card where hover reveals secondary detail on desktop; reject as the only access path for essential actions/content or touch-first mobile.
- **Search tags:** ui, example, card, hover-reveal, expanding-height, image, detail-panel, motion, touch-gap, keyboard-gap, fixed-height.

## minimal-card

- **Appearance/use:** Compound image/content card with rounded pale surface, layered shadows and subtle hover color; exports Image, Title, Description, Content, Footer. Demo renders a five-item editorial/product grid with same sample image path.
- **Motion/trigger:** No JS or motion dependency. Root changes background on hover; no click behavior.
- **API/dependencies:** Root and text pieces forward div/heading/paragraph props. `MinimalCardImage` requires `src` and `alt`, renders a plain `<img>` with fixed 200√ó200 attributes inside fixed 190px media box; code imports `next/image` but does not use it. Depends on local cn; source references Next only as an unused import.
- **Flavor/example comparison:** Single composition; demo maps five entries into image/title/description cards, using `/basic-img.png` for every entry and placeholder titles/copy.
- **Limits/accessibility:** No link semantics or hover action despite a no-underline style; caller must make the card interactive if intended. Native img rather than Next Image means no image optimization; repeated demo image and sample copy are fixtures. Provide meaningful alt or empty alt for decorative images and real crop sizes.
- **Flozio fit:** Candidate as a quiet editorial/project card when it can remain static and fit Flozio's layout; replace demo image/text and use a real anchor around navigable content.
- **Search tags:** ui, example, card, image-card, editorial-grid, static, subtle-hover, plain-img, demo-fixtures, no-link.

## cutout-card

- **Appearance/use:** Composable image card with rounded clipped media, gradient overlay, optional inset label and corner pin, content/footer, and an absolutely positioned action that appears on hover. `CutoutCorner` supplies a decorative curved SVG mask. Demo shows a mountain editorial card titled Alpine Adventures, lower author/time row, Featured/New labels and Read More button.
- **Motion/trigger:** Controlled/uncontrolled hover state (`hovered`, `defaultHovered=false`, `onHoveredChange`, `trackPointerHover=true`) is updated by root mouse enter/leave. Image scales to 1.05 over 700ms; root fades in at mount (0.36s, or 0.22 with reduced motion); action fades/slides from 8px over 0.24s (0.15 reduced). `useCutoutContentStaggerVariants` staggers 55ms with 60ms delay and spring 0.48s/bounce .14 plus blur/y; reduced-motion removes travel/blur and shortens to 0.2s. Action can be always visible with `revealOnHover=false`.
- **API/dependencies:** Compound root/media/image/overlay/content/footer/inset-label/pin/action/corner, required context hook and optional context hook. Uses `motion/react`, `useReducedMotion`, Radix controllable state, Next Image and local `cn`; `CutoutCardImage` defaults `fill=true`, alt empty, responsive sizes `(max-width: 768px) 100vw, 28rem`; media must have defined height and positioned parent. Stagger helper is opt-in for caller's motion children.
- **Flavor/example comparison:** One source flavor. Demo uses 288px media height, Next image `/placeholders/apple-wallpaper.jpg`, custom diagonal-looking corner cuts, labels, staggered title/body/footer and hover action.
- **Limits/accessibility:** Pointer state is mouse enter/leave only: no explicit focus/keyboard reveal, and root is a div. Hidden action uses opacity and pointer-events only, so keyboard focus may reach an invisible button; add focus-visible state or manage tab order. Root entrance respects reduced motion, but image's CSS hover scale and shadow transitions do not. Next image remote/asset config may be required.
- **Flozio fit:** Strong candidate for a truthful feature or workflow card where a real image and secondary action benefit from layered corner labeling; wire focus reveal and meaningful links, and avoid decorative hover motion on critical controls.
- **Search tags:** ui, example, card, cutout-corners, image, overlay, hover-action, controlled-state, stagger, reduced-motion-partial, keyboard-reveal-gap, next-image.

## dynamic-island

- **Appearance/use:** Black rounded capsule that expands between 14 size presets (reset/empty/default/compact/compactLong/large/long/minimalLeading/minimalTrailing/compactMedium/medium/tall/ultra/massive) to reveal different child content. Spring resize uses stiffness 400/damping 30; large presets adapt at viewport breakpoints <=640 and <=1024, with ultra/massive capped to 350px width and mobile heights 400/700px.
- **Motion/trigger:** Provider starts at default unless configured; `setSize` changes preset and updates previous state. `scheduleAnimation` queues `{size,delay}` steps, and `useScheduledAnimations` schedules on mount; demo cycles compact/large/tall/long/medium with 1‚Äì2.2s waits, and a manual action cycles states. Island dimensions/radius spring to preset, children enter/exit with spring opacity/scale/y and blur; transition duration is 0.5‚Äì0.8s. Component source has no reduced-motion handling; the demo imports `useReducedMotion` but does not use it.
- **API/dependencies:** Must wrap in `DynamicIslandProvider`; `DynamicIsland` takes required id and children, `initialSize` defaults default, provider accepts `initialAnimation`. Exports state/context hooks, scheduling hook, layout/content/title/description wrappers, size preset constants and numeric spring tuning. Depends on Motion.
- **Flavor/example comparison:** One source variant; demo maps the compact/large/tall/long/medium states to notification, loading, onboarding, long-text and login-like content, then offers manual cycling. Content is caller-defined, and sample brand/copy are fixtures.
- **Limits/accessibility:** It is an app mockup pattern, not a physical island integration. Direct `window.innerWidth` listener handles only resize, not orientation/device pixel specifics. Scheduled async waits have no cancellation on unmount or queue replacement. No reduced-motion branch; an all-black host and text styling are hardcoded. Keep critical controls reachable and expose state changes to assistive tech.
- **Flozio fit:** Conditional for a compact status/notification surface when an actual task expands into meaningful detail; do not use as novelty chrome or imply a native OS feature.
- **Search tags:** ui, example, dynamic-island, adaptive-capsule, spring-resize, scheduled-sequence, notifications, loading, onboarding, responsive-breakpoints, no-reduced-motion, async-cleanup-gap.

## direction-aware-tabs

- **Appearance/use:** Rounded pill tab strip in neutral gray with active inset bubble and a full-width content panel below. Default inner/outer radii are full; optional `rounded` and `roundedInner` class strings customize both. Demo shows four tabs (ocean, forest, default, sunset), each displaying three animated background buttons.
- **Motion/trigger:** Clicking a tab sets active ID and direction (right if greater, left if less); 300px horizontal slide, opacity, 4px blur on entry/exit; spring 0.4s/bounce .2. Active pill uses shared `layoutId="bubble"`, spring 0.4s/bounce .19. `react-use-measure` animates content panel height as selected content changes. It ignores click during transition using `isAnimating`; no reduced-motion branch.
- **API/dependencies:** `tabs: {id:number,label:string,content:ReactNode}[]`, className, rounded, roundedInner, `onChange?: () => void`. The callback receives no selected ID. Uses `motion/react`, `react-use-measure`, local cn.
- **Flavor/example comparison:** Single flavor; demo only covers four tab labels/content variants. This is not a native tab primitive; source renders buttons without tablist/tab/tabpanel roles, selected-state ARIA or arrow-key behavior.
- **Limits/accessibility:** Requires IDs comparable by numeric order and initial ID `0`; if first item differs from zero or IDs are strings, selected content can be empty and direction logic is wrong. `isAnimating` can block quick successive input, callback has no value, and focus/ARIA tab semantics are absent. Content width/height measured at mount and updates via useMeasure; ensure custom content isn't clipped. No reduced-motion path.
- **Flozio fit:** Conditional for a small, non-critical set of switchable visual examples; use an accessible tab implementation or add full tab keyboard/ARIA semantics before using for product navigation.
- **Search tags:** ui, example, tabs, directional-slide, blur, shared-layout-indicator, height-measure, spring, numeric-id-assumption, aria-tabs-gap, reduced-motion-unhandled.

## bg-animate-button

- **Appearance/use:** Layered button with a clipped animated conic-gradient rim around a raised, shadowed inner surface. Gradients: sunrise, ocean, candy, forest, sunset, nebula, default; radii full/xl/2xl/3xl/sm/xs/base; sizes sm/default/lg; shadows flat/soft/base/deep/deeper. Semantic-looking variant values primary/success/secondary/destructive/ghost are declared but never used to style output.
- **Motion/trigger:** Background rotates continuously at 2/4/8-second linear loops or pulses, and only renders when gradient is truthy. The component defaults gradient and animation to null, overriding CVA's forest/spin defaults; default instance has no gradient rim. showBackground is unused. No reduced-motion branch.
- **API/dependencies:** Native button props/ref, optional Radix asChild, gradient/animation/rounded/shadow/size; requires Radix Slot, CVA and local cn. Inner surface is a div.
- **Flavor/example comparison:** Demo tests five radii and four animation labels with several gradients, including ghost variant, but never tests the no-rim default or full shadow/size matrix.
- **Limits/accessibility:** Continuous motion can distract; no reduced-motion support. showBackground and variant are misleading no-op props; caller should check focus styles and child semantics.
- **Flozio fit:** Optional high-attention CTA after fixing the default/prop expectations and adding reduced-motion handling.
- **Search tags:** ui, example, button, conic-gradient, seven-gradients, five-shadows, four-animations, continuous-motion, props-no-op, default-rim-off, reduced-motion-gap.

## border-beam-button

- **Appearance/use:** Shadcn Button wrapped by BorderBeam's traveling luminous border. Regular and icon variants. Demo compares default/outline/secondary/ghost surfaces; colorful/ocean/sunset/mono palettes; sm/md/line beam sizes; static colors; and interactive play/pause.
- **Motion/trigger:** Beam behavior delegates to border-beam package. Wrapper defaults size sm and theme auto, forwards active, duration, radius, brightness, saturation, hue range, strength and activation callbacks. Demo disables motion for prefers-reduced-motion; wrapper does not.
- **API/dependencies:** Button props plus BorderBeam props; icon wrapper defaults size icon-sm. Requires border-beam, registry Button and local shadcn button/cn setup. Inspect pinned package version for exact animation defaults.
- **Flavor/example comparison:** One wrapper flavor and two exports; demo covers palette, shell size and Button variants plus pause and reduced-motion behavior.
- **Limits/accessibility:** Native Button semantics remain; icon action needs accessible name. Caller must reproduce reduced-motion guard. Package-level visual defaults are external to this source.
- **Flozio fit:** Candidate for one CTA or icon action when restrained, with a reduced-motion guard.
- **Search tags:** ui, example, button, icon-button, traveling-beam, border-glow, four-palettes, three-beam-sizes, reduced-motion-demo-only, external-package-defaults.

## family-button

- **Appearance/use:** Dark tactile plus control expands from 64x64 to a 200x250 rounded panel with caller content and floating close control. Demo uses a bottom-right music player sample with Apple Music/Spotify icon tabs.
- **Motion/trigger:** Click expands with spring stiffness 400/damping 25 before children appear; children fade after .3s over .4s. Plus/X rotates over .4s; collapse returns to 64px. No reduced-motion path.
- **API/dependencies:** children only; Motion and Lucide icons plus local cn. Clickable motion divs, not buttons.
- **Flavor/example comparison:** One flavor. Demo's music panel and direction-aware tab transitions are example content, not built-in behavior.
- **Limits/accessibility:** Toggle lacks button role, keyboard activation, labels and focus style. Fixed dimensions may clip content; no Escape/outside close, focus management or reduced-motion support.
- **Flozio fit:** Conditional secondary quick-action panel after replacing toggles with accessible buttons and adapting size/motion; not primary navigation/content.
- **Search tags:** ui, example, expandable-panel, plus-close, spring-resize, music-player-demo, fixed-size, keyboard-gap, semantics-gap, no-reduced-motion.

## side-panel

- **Appearance/use:** Compact left-side rounded dark panel (160px, 260px at md) expands to 97% width and reveals caller content. Height is measured and spring-animated. Demo provides open/close controls and a YouTube player in a large responsive frame.
- **Motion/trigger:** Controlled by panelOpen and handlePanelOpen; open width transition .3s with delayed/staggered children. Closed variant specifies no width target, so prior width may persist. Height uses .65s spring; content exits via opacity. No reduced-motion handling.
- **API/dependencies:** panelOpen, toggle callback, children, optional className and renderButton; videoUrl is declared but unused. Motion, react-use-measure and cn. Demo separately needs react-player and app Button.
- **Flavor/example comparison:** One component. Demo helpers and video behavior are outside SidePanel; component only measures and animates its content shell.
- **Limits/accessibility:** No dialog/region semantics, focus trap, Escape close or reduced-motion behavior; caller owns accessible control. Closed width omission is an integration risk. It expands near full viewport rather than a conventional drawer.
- **Flozio fit:** Could reveal optional details/media below a persistent action, after validating closed width and adding disclosure semantics.
- **Search tags:** ui, example, expanding-panel, measured-height, width-animation, video-example, controlled, unused-videoUrl, closed-width-risk, accessibility-gap.

## bg-media

- **Appearance/use:** Full-width 500‚Äì1000px-tall cover backdrop; image or autoplay muted inline MP4. none/light/dark overlays apply 30% white/black; image has rounded bottom-right corner; video has play/pause button.
- **Motion/trigger:** Video autoplay and button toggle through ref; state does not listen to native events or handle rejected autoplay promises. Image eager-loads. No motion beyond opacity transition class.
- **API/dependencies:** src required; type image/video defaults image; variant none/light/dark defaults light; image alt defaults empty. CVA and cn; video source is always typed video/mp4.
- **Flavor/example comparison:** Demo uses one light-overlay paper-plane video; it does not cover image, other overlays or playback edge cases.
- **Limits/accessibility:** Video aria-hidden and muted; image alt caller-owned; button has play/pause name. No captions/audio controls/poster; autoplay may fail while UI says playing. Fixed minimum height can dominate small screens; image has no responsive source/optimization.
- **Flozio fit:** Strong decorative hero backdrop when asset is approved and contrast checked; preserve static fallback and keep foreground content legible.
- **Search tags:** ui, example, hero-background, image-video, overlay, autoplay-muted, play-pause, decorative-media, eager-image, state-sync-gap, fixed-min-height.

## three-d-carousel

- **Appearance/use:** Fixed 500px-high 3D cylinder of 14 square photo tiles, width 1800px desktop/1100px at <=640px, perspective 1000px. Selecting opens a fixed translucent dark lightbox with shared-layout image transition.
- **Motion/trigger:** Horizontal drag rotates; release adds velocity-based spring (stiffness 100/damping 30/mass .1). Tiles blur in over .15s. Selection stops rotation and opens overlay; overlay click closes and reactivates drag. Images are Picsum URLs keyed by city/night keywords. No reduced-motion path.
- **API/dependencies:** No props; hard-coded image set and console logging. Motion dependency; internal media-query hook is not an exposed data API.
- **Flavor/example comparison:** Single demo-only flavor; example only adds a dashed 500px-minimum frame.
- **Limits/accessibility:** Click-only tiles/lightbox; no dialog semantics, focus handling, Escape or button controls. Alt embeds index/URL, fixed height, placeholder external images, no reduced motion.
- **Flozio fit:** Decorative portfolio carousel only after curated assets and keyboard/dialog support; not for essential workflow content.
- **Search tags:** ui, example, photo-carousel, 3d-cylinder, drag, inertial-spring, lightbox, shared-layout, fixed-images, placeholder-assets, keyboard-gap, no-reduced-motion.

## tweet-grid

- **Appearance/use:** Responsive CSS multi-column layout (1‚Äì5 columns) of white/dark mock social cards with initial avatar, handle, copy and reaction counts; spacing sm/md/lg.
- **Motion/trigger:** Static. tweets accepts IDs, but MockTweet only prints each ID in placeholder text; it does not fetch/embed posts.
- **API/dependencies:** tweets string array, columns, spacing, className; CVA and cn. Demo passes ten IDs, two columns and large gaps under a gradient heading.
- **Flavor/example comparison:** One visual flavor. Demo cards repeat hard-coded user/copy/counts except ID.
- **Limits/accessibility:** Emoji strings are mojibake in source encoding. Cards are static divs with no links. This is a mock layout, not real tweets or validated testimonials; never use placeholder content as Flozio customer evidence.
- **Flozio fit:** Layout pattern only for verified, approved social proof after replacing cards with real linked source content.
- **Search tags:** ui, example, social-proof-layout, masonry-columns, responsive-columns, static, mock-content, not-embedded, mojibake, testimonial-integrity-risk.

## gradient-heading

- **Appearance/use:** h3 wrapper with gradient-clipped text; four color treatments, ten responsive sizes and six weights. asChild delegates outer element to Radix Slot.
- **Motion/trigger:** Static. xll uses 0.5rem desktop line-height, potentially causing clipping/overlap.
- **API/dependencies:** children, variant/size/weight, asChild, className and forwarded props/ref; CVA, Radix Slot, cn.
- **Flavor/example comparison:** Demo loops over three palettes, four sizes and five weights (60 combinations); omits secondary, six sizes and one weight.
- **Limits/accessibility:** Default h3 may disrupt heading outline; caller chooses semantics. Light gradients can lack contrast on light surfaces. weight base maps to font-base which may be unconfigured. xll line-height is suspect.
- **Flozio fit:** Useful for selective editorial/marketing headings after contrast and hierarchy checks; avoid oversized dashboard text.
- **Search tags:** ui, example, heading, gradient-text, four-palettes, ten-sizes, six-weights, static, contrast-check, heading-level, xll-line-height-risk.

## typewriter

- **Appearance/use:** Inline text in a demo iMessage bubble with blinking vertical cursor. Reveals a starting phrase then loops through changing strings.
- **Motion/trigger:** baseText types over 1s after delay; repeated sequence waits delay+1, types/reverses over 1s with 1s repeat delay, advances and loops. Cursor blinks every second. Counter targets fixed 60, truncating longer phrases. No reduced-motion option.
- **API/dependencies:** delay and texts required; baseText defaults empty; Motion. A defaultTexts constant is unused, and texts remains required. No pause/trigger/ARIA props.
- **Flavor/example comparison:** One flavor. Demo uses four short phrases and "Yo " in a chat bubble; shell is external example framing.
- **Limits/accessibility:** Changing text may be announced character-by-character; cursor is not aria-hidden. Empty texts risk invalid cycling; fixed 60 truncates long strings. No reduced motion/pause. Use only decorative phrases with a stable accessible alternative.
- **Flozio fit:** Conditional for short illustrative hero copy with static accessible fallback; avoid essential instructions, navigation or status.
- **Search tags:** ui, example, typewriter, rotating-copy, blinking-cursor, infinite-loop, fixed-60-character-limit, aria-gap, no-reduced-motion, decorative-copy.

## rolling-number

- **Appearance/use:** Bare inline number that springs between values; formatter supports locale grouping, currency, precision or custom strings. Typography/layout belong to caller.
- **Motion/trigger:** Defaults mass .8, stiffness 75, damping 15. onAnimationStart fires in value effect; completion subscribes to spring changes and can fire repeatedly when value remains exactly at target. No reduced-motion handling.
- **API/dependencies:** value required; spring tuning, precision=0, formatter defaults to toLocaleString, start/completion callbacks; Motion. Demo shows precision, dollar formatting, callbacks/toasts and adjustable spring controls inside Texture Cards.
- **Flavor/example comparison:** One flavor; demo uses four cases. Formatter can add any text; locale/currency config is caller-defined.
- **Limits/accessibility:** No live-region/reduced-motion policy; changing digits may be repeatedly announced. toFixed then parseFloat removes trailing zeros unless formatter restores them. Demo needs app Button/Slider, sonner, TextureCard and GradientHeading beyond Motion.
- **Flozio fit:** Appropriate for real changing quantities with reduced-motion/static path and careful announcements; never use for fabricated metrics.
- **Search tags:** ui, example, number-animation, spring, formatter, precision, callbacks, dynamic-value, no-reduced-motion, completion-callback-repeat-risk, metric-integrity.

## sortable-list
- **Appearance/use:** Dark vertical reorder checklist with numbered rows, checkbox-marked delete state, drag reordering and optional expanded caller content. Item shape includes text/checked/id/description; description is not rendered by the base row.
- **Motion/trigger:** Motion Reorder.Group animates y-order/layout; row opacity/height follow presence and measured content. Pointer-down drag control uses snapToCursor. Checked rows disable dragging and reveal an animated trash action.
- **API/dependencies:** Controlled items/setItems/onCompleteItem/renderItem; row API adds item/order/remove callback/renderExtra/isExpanded/className/handleDrag. Motion, react-use-measure, Lucide, shadcn Checkbox, cn.
- **Flavor/example comparison:** Demo includes add/reset, detail expansion, checked delete-state and reorder. Caller renders details; no persistence.
- **Limits/accessibility:** Drag handle is an empty pointer target with no keyboard reorder. Checkbox label is generic. Checked means marked for deletion, not completed. Dark styles, no reduced motion.
- **Flozio fit:** Useful editable workflow checklist after adding keyboard reorder, clear delete semantics, accessible labels, confirmation and persistence.
- **Search tags:** ui, example, sortable-list, drag-reorder, checklist, delete-marking, expandable-details, keyboard-gap, no-reduced-motion.

## dock
- **Appearance/use:** Floating row of square gradient/image buttons with proximity zoom, blurred backplates and alternate icons while active. Demo uses external mesh gradients, geometric Lucide icons and divider.
- **Motion/trigger:** Hover proximity springs buttons from 48px to about 80px; click toggles alternate child and starts infinite vertical bounce (-24px/0 each .5s), second click stops it. Tap scale .95. Dock tracks global mouse position.
- **API/dependencies:** Dock wraps children; DockCard requires numeric-string id and children; DockCardInner requires src/id and optional active content; DockDivider/useDock/useMousePosition exported. Motion and cn.
- **Flavor/example comparison:** One dock composition, demo filters items for mobile; root positioning is left-3/4 rather than conventional bottom center.
- **Limits/accessibility:** Card is a button but primitive provides no label. Hover effect has no touch equivalent; infinite bounce lacks reduced-motion. Global pointer/resize listeners and external fixture assets. Divider is draggable but not a separator control.
- **Flozio fit:** Compact tool launcher only with labels, focus proximity, mobile behavior and reduced motion.
- **Search tags:** ui, example, dock, proximity-zoom, spring-scale, infinite-bounce, global-pointer, numeric-ids, mobile-gap, external-assets.

## lightboard
- **Appearance/use:** Canvas-rendered dot-matrix text marquee, block or seven-segment font, with dim lavender lights and brighter drawn pixels. Columns are based on container width.
- **Motion/trigger:** Text scrolls while not hovered; mouse/touch drawing paints brightness levels 0‚Äì3. Two independent requestAnimationFrame loops both advance offset/draw, so scrolling is doubled. updateInterval throttles only one loop.
- **API/dependencies:** Required text; rows=5, lightSize=4, gap=1, updateInterval=10, font, colors, disableDrawing=true, controlled draw/hover states and callbacks. Canvas only. onDrawStateChange is declared but unused.
- **Flavor/example comparison:** Demo shows controlled board with custom colors and drawing, disabled-drawing sample and alternate font.
- **Limits/accessibility:** Canvas has no accessible text fallback; drawing is not keyboard accessible. Duplicate RAF loops waste work and accelerate marquee. Unsupported glyphs become blanks; edits are local.
- **Flozio fit:** Decorative pixel marquee only, after fixing rate and adding textual equivalent.
- **Search tags:** ui, example, canvas, dot-matrix, marquee, drawing, touch, seven-segment, double-loop, unused-callback, accessibility-gap.

## canvas-fractal-grid
- **Appearance/use:** Full-container glowing dot field, radial pointer wave, optional animated radial-gradient layers, SVG noise and mouse glow. Default 4px dots/20px spacing, 30 wave intensity, 200px radius; gradient off, noise/glow on.
- **Motion/trigger:** Continuous canvas render; global mousemove updates normalized coordinates. Optional gradient reverses across configured gradients; FPS monitor switches low/medium/high detail. Dot size/spacing adapt to viewport. Fade-in lasts 1.5s.
- **API/dependencies:** Extensive controls for dot density/color, gradients, wave, noise, glow and performance; Motion plus canvas/SVG. Source has many commented old implementations, not published variants.
- **Flavor/example comparison:** Demo is a config studio with sliders, gradient editing, toggles and copyable config; requires app shadcn controls/toast.
- **Limits/accessibility:** Decorative, no text equivalent; continuously renders and measures FPS even offscreen. Global pointer listener, no touch interaction or reduced-motion/visibility pause. Check local coordinate normalization and text contrast.
- **Flozio fit:** Low-contrast hero decoration with static fallback and performance limits; keep away from forms/copy.
- **Search tags:** ui, example, canvas, fractal-dots, pointer-wave, gradients, noise, mouse-glow, fps-adaptation, continuous-render, no-reduced-motion.

## bg-animated-fractal-dot-grid
- **Appearance/use:** Configurable animated dot-wave/noise/mouse-glow background, sibling of CanvasFractalGrid without its gradient controls.
- **Motion/trigger:** Canvas continuously responds to pointer and animates; demo uses dense 5.5px dots at 13px spacing, intensity 99, medium performance; noise/glow off.
- **API/dependencies:** Motion and canvas; dot size/spacing/opacity, wave/colors/noise/glow/performance. Compare source individually; shared look does not establish API parity.
- **Flavor/example comparison:** Demo tuning panel exposes configuration sliders and copy-config action; no content variants.
- **Limits/accessibility:** Decorative canvas lacks equivalent text; continuous render and mouse-only behavior cost battery and exclude touch/reduced-motion use. Demo requires app shadcn/toast.
- **Flozio fit:** Subtle low-density decoration only with static fallback and pause support.
- **Search tags:** ui, example, canvas, fractal-dot-grid, wave, noise, mouse-response, configurable, continuous-render, accessibility-gap.

## bg-animated-gradient
- **Appearance/use:** Absolutely fills a positioned parent with configurable radial gradients. Each includes color stops and center coordinates.
- **Motion/trigger:** Infinite linear reverse cycle over animationDuration (demo defaults 5s); begins on mount, restarts when config references change. No reduced-motion.
- **API/dependencies:** gradients, animationDuration and className; Motion only; parent must set size/position.
- **Flavor/example comparison:** One visual flavor. Demo edits colors/stops/centers, adds/removes gradients and copies config; app UI dependencies are separate.
- **Limits/accessibility:** Continuous CSS gradient animation may be costly/distracting; no pause/static mode or contrast guarantee.
- **Flozio fit:** Restrained decorative background only with reduced-motion/static treatment and verified text contrast.
- **Search tags:** ui, example, radial-gradient, infinite-reverse, configurable-stops, absolute-fill, no-reduced-motion, contrast-risk.

## bg-image-texture
- **Appearance/use:** Repeating PNG texture overlay over children. Variants: fabric-of-squares, grid-noise, inflicted, debut-light, groovepaper, none; opacity defaults .5.
- **Motion/trigger:** Static, aria-hidden and pointer-events-none.
- **API/dependencies:** variant/opacity/className/children; cn. Requires five root-relative PNG assets under /textures.
- **Flavor/example comparison:** Demo compares five assets plus none, adjusts opacity and downloads assets.
- **Limits/accessibility:** Image files are not included in component source; absent files silently remove texture. Default opacity may overwhelm product UI. Wrapper doesn't set dimensions.
- **Flozio fit:** Small subtle surface grain only after checking/copying assets and lowering opacity if needed.
- **Search tags:** ui, example, texture-overlay, repeating-png, external-assets-required, opacity, static, visual-noise.

## popover
- **Appearance/use:** Compound note/action popover morphs from trigger into fixed 364x200 panel with textarea, label, footer, close/submit. Demo also composes swatches/action menu.
- **Motion/trigger:** Shared layout spring .3s/bounce .05. Opens by trigger, closes on document mousedown outside, Escape or close action. Submit calls callback then clears/closes note.
- **API/dependencies:** Root/Trigger/Content/Form/Label/Textarea/Footer/Header/Body/Close/Submit/Button; context owns state. Motion, Lucide X, cn.
- **Flavor/example comparison:** Demo feedback form, color selection, quick actions; callbacks only log and do not persist.
- **Limits/accessibility:** No dialog role, expanded/controls relationship, focus trap/restore or focus placement. Escape listener exists even while closed; outside listener only handles mousedown. Fixed panel can overflow mobile. No body scroll handling.
- **Flozio fit:** Useful contextual note/action pattern after adding popover semantics, focus management and responsive bounds.
- **Search tags:** ui, example, compound-popover, shared-layout, textarea, outside-click, escape, fixed-size, focus-gap, mobile-overflow.

## floating-panel
- **Appearance/use:** Compound overlay morphs from trigger rectangle into sheet with blurred backdrop, title/content/form/textarea/footer and close/submit/action controls. Demo shows add-note, swatches and quick actions.
- **Motion/trigger:** Spring .4s/bounce .1; trigger hover/tap scale 1.05/.95; overlay blurs backdrop and staggers content. Escape/outside close. Source includes a large commented duplicate implementation.
- **API/dependencies:** Root/Trigger/Content/Form/Label/Textarea/Header/Body/Footer/Close/Submit/Button; Motion, Lucide, cn. Root owns note/title/trigger rectangle/open state.
- **Flavor/example comparison:** Demo callbacks log only; each form/swatch/action is composition, not a separate source flavor.
- **Limits/accessibility:** Trigger and close are buttons; overlay lacks dialog semantics, focus trap/restore, and reduced-motion mode. Check viewport bounds and outside-click event details before integration.
- **Flozio fit:** Contextual create/edit surface after dialog semantics, focus handling, mobile bounds and reduced motion.
- **Search tags:** ui, example, expanding-overlay, shared-layout, spring, backdrop-blur, note-form, focus-gap, no-reduced-motion.

## color-picker
- **Appearance/use:** Button opens popover containing saturation/lightness plane, hue slider, text input, preview and 12 swatches. Controlled color/onChange; component emits HSL.
- **Motion/trigger:** Popover open is controlled; content fades/scales .95‚Üí1 over .2s; swatches scale on hover/tap. Plane only handles click, not drag.
- **API/dependencies:** color and onChange required; Motion, Lucide and shadcn Button/Input/Label/Popover. Demo additionally uses Poline to generate theme palettes.
- **Flavor/example comparison:** One picker; demo integrates into generated theme palette with locked anchors, copy/reset controls.
- **Limits/accessibility:** Plane is mouse-click only, no keyboard/touch coordinate handling or slider semantics. HSL validation regex is malformed, so valid HSL text does not pass; six-digit hex does. Swatches lack accessible names/selected state. hslToHex is unused, and input/output color formats differ.
- **Flozio fit:** Useful settings control after fixing HSL parsing and accessible plane/swatches; not a drop-in tested color system.
- **Search tags:** ui, example, color-picker, hsl, hex, hue-slider, theme-builder, malformed-hsl-regex, pointer-only, accessible-label-gap.

## shader-lens-blur

- **Appearance/use:** WebGL canvas overlays a continuously morphing multicolor shader with shape modes square, solid circle, hollow circle and triangle. Mouse/touch position inverts or accentuates a lens-like region; theme adjusts tint. Defaults use pastel green/blue/pink/cyan, 100% width and 400px height.
- **Motion/trigger:** Shader time advances in requestAnimationFrame continuously; pointer/touch movement updates uniforms; config changes rebuild renderer/scene/material. ResizeObserver scales renderer to capped device pixel ratio 2. Container fades in over .5s.
- **API/dependencies:** No component props; global Jotai configAtom owns variation/colors/hover/invert/width/height. Requires Three.js, Jotai, Motion and next-themes provider. Demo provides a control panel with four shapes, colors, interaction flags and dimensions.
- **Flavor/example comparison:** Four shader shape variations are configured globally; demo exposes them as controls. No separate source flavors.
- **Limits/accessibility:** WebGL unsupported/device loss has no fallback; continuous GPU/RAF use, including when hidden. Component rebuilds on config changes and may leave geometry/material undisposed. Canvas is purely decorative with no reduced-motion or static mode; click/touch interaction has no meaningful semantic output.
- **Flozio fit:** Decorative hero accent only with a static fallback, GPU budget and reduced-motion pause; avoid on forms or low-end mobile.
- **Search tags:** ui, example, webgl, threejs, shader, four-shapes, pointer-lens, touch, jotai-config, continuous-gpu, no-fallback, no-reduced-motion.

## edge-blur

- **Appearance/use:** Fixed top or bottom viewport edge receives five stacked backdrop blur layers (1,2,3,6,12px) with a directional transparent mask. Height defaults 75px. Convenience exports BottomBlur/TopBlur.
- **Motion/trigger:** Static fixed effect; pointer-events-none leaves content interactive. Demo pins the layers over scroll regions, including 72px top/96px bottom and 56px variants.
- **API/dependencies:** position top/bottom and height; no package dependency.
- **Flavor/example comparison:** EdgeBlur supports both positions; convenience components fix each direction. Demo demonstrates clipped scroll-frame composition and each helper.
- **Limits/accessibility:** Fixed to viewport, not a local panel unless transformed containing-block context is supplied. Multiple backdrop filters can cost GPU; stacking context/z-index 40 may overlay content. Doesn't itself fade content semantically.
- **Flozio fit:** Helpful for persistent page-edge scroll affordance only if it matches actual page layout; prefer local wrapper for nested scrolling.
- **Search tags:** ui, example, fixed-edge, backdrop-blur, five-layers, gradient-mask, top-bottom, static, gpu-cost, stacking-context.

## dither-image

- **Appearance/use:** Compound figure applies CSS Bayer dot-matrix dither to an image, with optional crisp-image masked overlay for partial reveals. Frame supports xs through 2xl dither cell presets, arbitrary aspect ratio, grayscale/contrast/brightness/blur/opacity, rounded corners and dark-mode inversion. Overlay mask directions: four axes, four diagonals and radial.
- **Motion/trigger:** CSS-only static dither; reveal is a fixed mask composition, not an animated transition. Demo shows nine Ghibli-style local images, six mask directions and varying from/to thresholds.
- **API/dependencies:** DitherImage figure, Frame, Reveal, Overlay, Content and Caption. Requires dither-plugin plus Tailwind v4 import and Next Image; caller supplies image sources and Next config. Dither plugin class must wrap media; caption stays outside filtered surface.
- **Flavor/example comparison:** One compound system with cell sizes/filters, aspect presets and nine reveal masks. Demo compares six masks and image grids; local image assets are required.
- **Limits/accessibility:** Requires plugin build setup; without it component renders unprocessed image. Overlay duplicates same source and may require remote image config; alt text must be coordinated so duplicate clean/dither layers are not read twice. Strong 1-bit contrast is stylized and can reduce legibility; no animation needed.
- **Flozio fit:** Strong decorative editorial/media treatment for selected product visuals, with proper source/alt and enough clean detail; don't dither screenshots with essential text.
- **Search tags:** ui, example, image, bayer-dither, css-only, six-cell-sizes, partial-reveal, nine-mask-directions, next-image, tailwind-plugin-required.

## popover-form

- **Appearance/use:** Trigger morphs into fixed-position compact form with title, optional top notch close, custom open content or success state; includes submit loading button, success mark and separator/cutout SVG helpers. Default size 364x192px, trigger wrapper area min-height 300px.
- **Motion/trigger:** Shared layoutId morph; success enters from y=-32 with spring/blur; open content exits y=8. PopoverFormButton swaps text/spinner with y transition; close outside via mousedown/touchstart.
- **API/dependencies:** Controlled open/setOpen, openChild/successChild, showSuccess, width/height, showCloseButton, title; helper exports. Motion/Lucide. Required showSuccess/title types though defaults are declared for title. Demo uses async newsletter simulation.
- **Flavor/example comparison:** Demo shows newsletter form with idle/loading/success transitions and custom children; sample timers simulate success and close but do not contact a service.
- **Limits/accessibility:** Trigger is button but content lacks dialog roles/focus trap/restore and Escape is caller-managed (demo adds handler). Outside click closes during form interaction only if outside. fixed default dimensions can clip mobile content; loading button keeps submit semantics but lacks disabled behavior/aria-busy.
- **Flozio fit:** Signup/feedback panel pattern only after focus/accessibility management and mobile sizing; never imply newsletter is connected based on demo.
- **Search tags:** ui, example, popover-form, shared-layout, async-success-demo, loading-state, svg-cutouts, focus-gap, mobile-overflow, simulated-submit.

## expandable

- **Appearance/use:** Expandable card/content compound with controlled/uncontrolled root, measured width/height and rich cards (meeting/event/product). Directions vertical/horizontal/both, optional replace/push setting; card default 320x211 collapsing and 480xcontent expanded. Content presets fade, slide in four directions, scale, rotate, and three blur levels.
- **Motion/trigger:** Spring (stiffness 200/damping 20/bounce .2) for measured dimensions; content height animates through useMeasure and spring. Trigger is keyboard-operable role=button div. Optional hover expansion uses setTimeout delays. Demo has meeting/event/product examples, stagger and mounted-hidden sections, and imports useReducedMotion but doesn't use it.
- **API/dependencies:** Expandable supports expanded/onToggle, direction, behavior, durations/easing/delay and start/end callbacks; ExpandableCard sizing/hover delays; ExpandableContent preset/custom animation/stagger/keepMounted; trigger/header/content/footer. Motion, react-use-measure, cn.
- **Flavor/example comparison:** Demos compare three card types and content presets. Source has controlled root as well as internal state. expandBehavior is stored but unused; onExpandEnd/onCollapseEnd are not called; animateIn options are declared but getAnimationProps ignores their initial/animate values.
- **Limits/accessibility:** Hover timeouts are not canceled on pointer leave/unmount and can toggle at stale times. Generic trigger label and nested interactive buttons inside role=button card create semantic/event conflicts. expand direction/card sizing interplay is complex; no reduced-motion path.
- **Flozio fit:** Rich disclosure cards can fit feature/detail exploration after fixing hover scheduling, callbacks, nested interaction semantics, and reduced motion.
- **Search tags:** ui, example, expandable-card, measured-size, vertical-horizontal-both, nine-presets, stagger, controlled-state, unused-props, hover-timeout-risk, nested-interactive-conflict.

## logo-carousel
- **Appearance/use:** Two or more columns of large brand SVG marks, cycling every two seconds; default columnCount=2, demo uses three. Fourteen hard-coded brands include Apple, Supabase, Vercel, BMW, Claude, Next.js, Stripe, OpenAI and others.
- **Motion/trigger:** Columns enter from y=50 with stagger; active logo enters from y=10%/blur and exits y=-20%/blur. A 100ms interval advances shared time; each column offsets its cycle by 200ms. Logos are randomly shuffled on mount and shorter columns padded with random duplicates.
- **API/dependencies:** columnCount only; Motion. All logo data/marks are embedded and non-configurable.
- **Flavor/example comparison:** One flavor, demo sets three columns and adds heading/link. No custom logo API.
- **Limits/accessibility:** Marks appear to be SVG images without name text/alt; random shuffle means nondeterministic order and duplicate marks. Always cycles and rerenders every 100ms; no pause/reduced-motion. Demo headings claim companies are already here, which cannot be reused as Flozio customer proof.
- **Flozio fit:** Avoid using brand logos as customer proof without authorization; could reuse cycle layout for explicitly illustrative partners only after making data configurable and motion accessible.
- **Search tags:** ui, example, logo-carousel, brand-marks, random-shuffle, duplicate-fill, two-second-cycle, infinite-motion, nonconfigurable, customer-proof-risk.

## loading-carousel
- **Appearance/use:** Embla carousel of image-led tip cards, text either over/under image, optional gradient overlay, progress indicators/navigation, video/square/wide ratios. Five default tips link to Cult product pages.
- **Motion/trigger:** Autoplay via Embla Autoplay (default 4500ms, looping, does not stop on interaction). Slide transitions x/opacity .8s, outer entrance .8s; progress matches interval. useReducedMotion suppresses transitions/progress animations, but autoplay continues.
- **API/dependencies:** tips{text,image,url}, interval, nav/indicator/progress toggles, ratio, text position, callback, background flags, shuffle. Requires Next Image, Embla autoplay, shadcn Carousel, Motion and cn.
- **Flavor/example comparison:** Demo compares default, wide/top text, indicators off, faster interval/navigation and background-tip variants. Defaults include hard-coded library promotional content and local image paths.
- **Limits/accessibility:** Auto-advances despite reduced motion; image alt repeats all tip copy, may over-announce. Shuffle is captured only at initial state, so later tips prop changes won't update display. Duplicate tip keys collide. Image priority on every slide increases eager loading. Does not persist user choice.
- **Flozio fit:** Useful for genuinely useful onboarding tips or product walkthrough, but turn autoplay off or honor reduced motion, provide curated images/alt, and keep controls discoverable.
- **Search tags:** ui, example, image-carousel, autoplay, embla, progress-indicators, configurable-ratio, reduced-motion-partial, eager-images, demo-copy.

## hover-video-player
- **Appearance/use:** Responsive inline video with thumbnail, hover/paused/loading overlays and optional playback controls (play, volume, PiP, progress). Supports HTML video and Vimeo, playback range/cropping, hover delay and unload/restart flags.
- **Motion/trigger:** Desktop hover starts/pauses; mobile tap toggles control visibility; IntersectionObserver loads near viewport and pauses outside. Video events sync loading/progress. Demo uses Vimeo in a card that grows from half to full width on hover; reduced motion in demo makes it expanded without hover.
- **API/dependencies:** videoSrc required; optional thumbnail/overlays, delay, range, mute/loop/preload, callbacks, controls, crop percentages and Vimeo. Requires Motion, Lucide, app Button/Slider and Vimeo SDK dynamically; source includes substantial video state/context/control exports.
- **Flavor/example comparison:** One player with native/Vimeo branching and optional controls; demo illustrates a Vimeo hover preview and externally animated container.
- **Limits/accessibility:** Complex player and third-party Vimeo SDK; playback depends on browser autoplay policies. Hover-only default is not obvious; mobile tap toggles controls, and source defaults muted=false which can block autoplay. Need inspect actual Vimeo permissions and provide captions. No claim of site-independent control semantics without testing.
- **Flozio fit:** Video preview can suit product demonstrations if muted preview, keyboard controls, captions, reduced-motion and privacy/third-party loading are handled.
- **Search tags:** ui, example, video-player, hover-play, mobile-tap, intersection-observer, vimeo, picture-in-picture, playback-range, captions-required, browser-policy.

## neumorph-eyebrow
- **Appearance/use:** Small 24px-high pill label with inset/outset neumorphic shadow; default warm cream palette plus blue primary and green secondary.
- **Motion/trigger:** Static; no interaction or animation.
- **API/dependencies:** children, intent default/primary/secondary, className and div props; CVA only.
- **Flavor/example comparison:** Three intent colors shown by demo; no sizing/motion variants.
- **Limits/accessibility:** Hardcoded warm/blue/green colors and unusual warm-white shadow persist for all intents, likely mismatching dark contexts. Renders generic div; semantics are caller-owned.
- **Flozio fit:** Can label a section or status if palette fits, but use semantic text and adapt tokens; not a button/badge interaction.
- **Search tags:** ui, example, eyebrow, pill, neumorphic-shadow, three-intents, static, hardcoded-palette, generic-div.

## neumorph-button
- **Appearance/use:** Raised tactile button with inset lower edge and colored surface; intents default/primary/secondary/danger, sizes small/medium/large, optional fullWidth. Medium labels uppercase. Loading icon appears with text dimmed.
- **Motion/trigger:** Native motion.button scales 1.02 hover and .98 tap with spring stiffness 400/damping 10; loading disables button and spins Loader2. Demo shows variants, sizes, width, disabled and simulated two-second loading.
- **API/dependencies:** Motion button props plus CVA variants, children and loading. Motion, CVA, Lucide Loader2.
- **Flavor/example comparison:** Demo matrix covers all four intents, three sizes, full width, disabled and loading state.
- **Limits/accessibility:** No reduced-motion override; loading status has spinner without accessible status label/aria-busy. Hardcoded colors/shadows and uppercase medium labels diverge from theme. Active transform on disabled may still depend on Motion event handling.
- **Flozio fit:** Tactile button candidate where it matches Flozio palette; replace hardcoded tokens and add accessible loading announcement/reduced motion.
- **Search tags:** ui, example, button, neumorphic, four-intents, three-sizes, loading, hover-tap-spring, hardcoded-colors, loading-aria-gap.

## feature-carousel
- **Appearance/use:** Dark feature story card with four sequential steps, caption/title/description, layered Next images and cursor-following radial border glow. Caller supplies a fixed ImageSet of light/dark screenshots for step 1‚Äì4 plus alt text and image-position classes.
- **Motion/trigger:** Auto-advances every 3s, manual click advances/resets timer. Images crossfade/scale or slide under spring presets. Pointer position updates CSS variables on desktop. No reduced-motion branch in component.
- **API/dependencies:** title/description/image set plus per-image classes; Motion, Next Image, clsx, react-wrap-balancer, cn. Requires extra global .animated-cards CSS included only as source comment; demo includes responsive position classes.
- **Flavor/example comparison:** Exactly four steps with three animation presets (fadeInScale, slideInRight, slideInLeft); one demo composes a sequence of screenshot layers. The visuals require seven assets.
- **Limits/accessibility:** Always auto-advances; step controls are clickable generic elements rather than semantic buttons (source uses onClick cards; check exact section), no reduced motion/pause. Dark styling and decorative customer/product screenshots are hardcoded sample material. Mobile detection mixes width and user agent.
- **Flozio fit:** Strong product walkthrough pattern with real Flozio screenshots, but make step navigation semantic, add pause/reduced-motion and supply all CSS/assets.
- **Search tags:** ui, example, feature-story, four-steps, auto-advance, manual-next, screenshot-layers, cursor-glow, next-image, css-required, no-reduced-motion.

## choice-poll
- **Appearance/use:** Compound selectable poll with title/description, radio-like or checkbox-like option indicator, optional animated result bars/percentages and vote total.
- **Motion/trigger:** Selection via semantic buttons; optional result bar width animates through requestAnimationFrame and CSS transition .5s. Selection is controlled or internal, single/multiple; selection is blocked when disabled or hasVoted.
- **API/dependencies:** Root props value/defaultValue, change callback, multiple, disabled, showResults, votes and hasVoted; Option plus Header/Title/Description/Options/Indicator/Label/Progress/Percentage/Footer. Radix controllable state, CVA, Lucide, cn.
- **Flavor/example comparison:** Demo has integration poll cards and compact quick poll; shows single/multiple, vote results and disabled options. Counts and submitted state are locally supplied; component is not backend.
- **Limits/accessibility:** Result visibility is showResults AND hasVoted; totals from votes object. Caller must coordinate controlled selection and vote submission; no backend, anonymity or duplicate-vote protection. Confirm option roles/aria in consumer composition. Number rounding may sum to 99/101.
- **Flozio fit:** Useful research or preference poll after connecting trusted vote handling and showing clear privacy/provenance; not a feature-voting backend.
- **Search tags:** ui, example, poll, single-multiple-select, controlled-state, animated-results, vote-counts, radix-state, local-only, persistence-needed.

## feature-poll
- **Appearance/use:** Compound feature-priority poll with title/description, selectable options, indicator, result progress/percentage and footer count.
- **Motion/trigger:** Same controlled single/multiple selection and animated percentage behavior as ChoicePoll. Unlike ChoicePoll, showResults is true when showResults OR hasVoted, so explicit showResults exposes bars before a vote.
- **API/dependencies:** Parallel API/components to ChoicePoll; Radix controllable state, CVA, Lucide, cn.
- **Flavor/example comparison:** Demo covers basic feature selection, results and multiple choices. Source is structurally near-identical to ChoicePoll with naming changed; result gating differs.
- **Limits/accessibility:** No persistence/backend/eligibility enforcement; caller supplies results. Different result gating can reveal data unintentionally. Labels/counts depend on composition and rounds percentages.
- **Flozio fit:** Feature-priority card only when poll data and privacy are real; choose this only if pre-vote results are intentional.
- **Search tags:** ui, example, feature-poll, selection, multiple, animated-results, choice-poll-sibling, result-gating-difference, local-only.

## feature-voting
- **Appearance/use:** Headless compound feature request list: root list, optional sorted group, item, upvote toggle, count, title and description; consumer controls layout.
- **Motion/trigger:** No animation in base primitive. Native button toggle increments/decrements a vote count; per-voter Set prevents duplicate vote per feature within current component state; group can sort ascending/descending.
- **API/dependencies:** Controlled/default vote record and votedFeatures set with change callbacks; disabled, item value, sortBy. Radix controllable state and React. Demo builds styled feature request list and compact/sorted versions.
- **Flavor/example comparison:** One headless API, several demo layouts. Vote data is local state; no service/authentication or persistence.
- **Limits/accessibility:** Upvote buttons use aria-pressed and generic labels; list has aria-label. Sorting inspects direct child props and may not sort when children are wrapped. Client-side set is not security or duplicate-vote protection. No motion is intrinsic.
- **Flozio fit:** Strong pattern for real feature requests when backed by authenticated server votes; keep visual treatment restrained and data truthful.
- **Search tags:** ui, example, feature-requests, voting, headless, controlled-state, sort-by-votes, aria-pressed, local-only, not-secure.

## vote-tally
- **Appearance/use:** Headless generic tally list with item-level vote toggle, count/title/description and optional vote sorting; demo provides styled feature rows and compact tally.
- **Motion/trigger:** No intrinsic animation. Native button toggles local count and per-item voted set; sort order can be votes ascending/descending.
- **API/dependencies:** Mirrors FeatureVoting root/item/group/trigger/count/title/description, but names state votedItems rather than votedFeatures and labels simply Vote/Remove vote. Radix controllable state/React.
- **Flavor/example comparison:** One composition API, two example layouts. Source behavior is nearly duplicated from FeatureVoting; label wording and naming differ.
- **Limits/accessibility:** Local client state only, no persistence/auth or protection. Sort only examines direct React children. Generic labels can lack entity context; provide surrounding item name.
- **Flozio fit:** Generic poll tally only when persistent server-side vote rules exist; use FeatureVoting when domain is explicitly product requests.
- **Search tags:** ui, example, tally, voting, headless, sort-by-votes, feature-voting-sibling, local-only, generic-labels.

## poll-widget
- **Appearance/use:** Feature-complete poll composition in inline, popover or dialog mode: question/description, selectable choices/icons, results bars, success state, submit and vote-count trigger. Options are supplied as id/label/optional description/icon.
- **Motion/trigger:** Selection supports single/multiple. Submit enters voting phase, waits 400ms, calls onVote(selected), then results; after autoCollapseDelay (default 2500ms) success appears; after successDuration (default 1500ms) popover/dialog closes, inline resets. Motion transitions animate options/results.
- **API/dependencies:** Controlled values/open state, vote counts, submitted state, disabled, mode, timing and success copy; many compound parts. Radix controllable state, CVA, Lucide, Motion, shadcn Button/Dialog/Popover, cn.
- **Flavor/example comparison:** Demo shows inline, popover and dialog; source supports four phases idle/voting/results/success. No backend; demo supplies local sample options/counters.
- **Limits/accessibility:** Radix dialog/popover provide semantics; option composition has keyboard/list semantics. Timers are untracked/not canceled on unmount or mode changes; autoCollapseDelay label says collapse but actually delays success, then successDuration delays collapse. onVote isn't awaited, and component does not mark hasVoted itself; parent must sync result data. No reduced-motion path.
- **Flozio fit:** Strong poll UI when connected to real vote persistence and carefully explain privacy; fix timer lifecycle and prop timing semantics.
- **Search tags:** ui, example, poll-widget, inline-popover-dialog, results, success-state, controlled-state, local-demo-data, timer-cleanup-gap, async-callback-gap.

## prompt-library
- **Appearance/use:** Searchable prompt shelf in a popover with grouped prompt rows, hover preview, last-selected state, custom prompt creation/removal dialog and footer action.
- **Motion/trigger:** Radix Popover/Command/Dialog interactions; selecting either calls onInsert with prompt text or copies to clipboard, closes popover and then calls onSelect. No substantial custom motion.
- **API/dependencies:** Prompt objects id/title/description/prompt/category/isCustom; root accepts prompt list, change/select/insert and open callbacks. Compound Trigger/Content/Search/List/Empty/Group/Separator/Item/Title/Description/Preview/Footer/CreateDialog. Hugeicons and shadcn Button/Command/Dialog/HoverCard/Input/Popover/Textarea.
- **Flavor/example comparison:** Demo groups Development/Testing/Documentation/Custom; custom prompt forms can add/remove entries and clipboard or input insertion are distinct selection paths.
- **Limits/accessibility:** Uncontrolled custom prompts live only in component state; no persistence. Clipboard failure only console-logs and closes anyway. Prompt text may contain sensitive instructions; user should know whether it is inserted/copied. HoverCard preview may be unavailable on touch.
- **Flozio fit:** Internal writing/template shelf could be useful in a content editor, only with explicit data storage and safe copy/insert behavior.
- **Search tags:** ui, example, prompt-library, search, categories, custom-prompts, clipboard, insert-callback, local-state, no-persistence.

## ai-instructions
- **Appearance/use:** Searchable instruction picker with grouped rows, custom instruction create/remove, preview and active-count trigger; selected instructions toggle independently.
- **Motion/trigger:** Radix Popover/Command/Dialog interactions; item selection toggles active ID rather than copying content. Preview exposes full instruction content via hover card.
- **API/dependencies:** Instruction id/title/description/optional content/isCustom; controlled active ID list, instruction source list, change callbacks and open state. Compound API closely parallels PromptLibrary but has active selection and no insert/copy behavior. Hugeicons + same shadcn Command/Dialog/HoverCard/Input/Popover/Textarea/Button dependencies.
- **Flavor/example comparison:** Demo supplies instruction definitions and active toggles, plus custom creation/removal. Source largely siblings with PromptLibrary, but the selection model and displayed full content differ.
- **Limits/accessibility:** Active choices/custom records are in-memory unless caller persists them. Hover preview has touch limitations. Generic instruction content can affect agent behavior; caller should make active state clear and review source text.
- **Flozio fit:** Useful for selectable writing/workflow rules in an authoring tool, backed by explicit saved settings and visible active instructions.
- **Search tags:** ui, example, ai-instructions, search, multi-select, active-state, custom-instructions, hover-preview, local-state, sibling-to-prompt-library.

## intro-disclosure
- **Appearance/use:** Multi-step feature tour: desktop modal with step list/progress and mobile bottom drawer with media, next/previous/skip, swipe and optional action. Step supports title/copy/media/action. Dismissal persists per featureId and desktop/mobile variant in localStorage.
- **Motion/trigger:** Step content fades/slides .3s; desktop dialog enters; mobile drawer supports horizontal drag threshold ¬±100px and directional next/previous. Focus moves to Next on open/step change; keyboard arrows advance/retreat. Completing last step closes and calls onComplete; skip calls onSkip; checkbox stores ‚Äúdon't show again‚Äù on Next.
- **API/dependencies:** steps/featureId/open/setOpen, callbacks, showProgressBar and forceVariant. Motion, Next Image, Radix UI dialog/drawer, aspect ratio, checkbox, progress, button, cn.
- **Flavor/example comparison:** Desktop and mobile variants differ substantially; demo shows both plus reset/storage debug. Responsive mode chosen at 768px; mobile includes media and swipe, desktop sidebar list.
- **Limits/accessibility:** localStorage access can throw in restricted environments; hidden state is per-device/browser and variant. Step index/completed state is not reset when steps/features change. Check action button label semantics and video media controls; card media missing alt defaults empty. Initial no-visibility render briefly hides until hydration. Reduced-motion isn't handled.
- **Flozio fit:** Good first-run workflow education when dismissal persistence and real product steps are appropriate; use storage-safe fallback and respect reduced motion.
- **Search tags:** ui, example, feature-tour, desktop-dialog, mobile-drawer, swipe, keyboard-arrows, focus-management, localstorage, per-variant-dismissal, no-reduced-motion.

## text-gif
- **Appearance/use:** Responsive heading text filled with an animated GIF through CSS background-clip; color fallback displays while image loads or on error. Props select size (10 scale names), weight (six), font (default/serif/mono), GIF URL and fallback color.
- **Motion/trigger:** GIF itself runs continuously as background; loaded/error state toggles clipped transparent text, with configurable 300ms background/color transition. Hidden Next Image preloads URL. Four remote Giphy URLs and a PreloadGifs helper are embedded, but helper is not exported/used.
- **API/dependencies:** gifUrl, text, size, weight, font, className, fallbackColor, transitionDuration; CVA, Next Image, cn.
- **Flavor/example comparison:** Demo shows selected remote GIF wordmarks/prices and variants; source accepts arbitrary remote source and size/font/weight choices.
- **Limits/accessibility:** Requires remote image config; priority preload can eagerly load large animation. GIF motion cannot be stopped and has no reduced-motion alternative. Text remains real text, though dynamic background may lower contrast.
- **Flozio fit:** Limited decorative short headline; use approved/licensed assets, provide static/reduced-motion path and check contrast.
- **Search tags:** ui, example, gif-text, background-clip, remote-gif, ten-sizes, six-weights, three-fonts, autoplay-motion, no-reduced-motion.

## stripe-bg-guides
- **Appearance/use:** Full-screen or contained grid of vertical guide columns with fine solid/dashed lines and colored luminous streaks. Defaults four columns, random active subsets (max three), glow in accent color.
- **Motion/trigger:** Light beam travels top/bottom or both, with 62s duration and stagger; every 9s randomizes active columns. Direction top-to-bottom/bottom-to-top/both/random, easing linear/easeIn/easeOut/easeInOut/spring. Responsive mode derives columns from minColumnWidth.
- **API/dependencies:** column count, solid line positions, animated/randomized, duration/delay, glow color/size/opacity, direction/easing, responsive min width/max active count, darkMode, contained. Motion only.
- **Flavor/example comparison:** One grid system with configuration variants; demo shows contained/fixed backdrop setup. No reduced-motion toggle.
- **Limits/accessibility:** Decorative wrapper aria-hidden; random CSS layout and 9s interval keep work running indefinitely. responsive parseInt assumes pixel-like minColumnWidth. Fixed mode uses negative z-index; confirm stacking context.
- **Flozio fit:** Subtle page architecture backdrop only if opacity is restrained and motion pauses for reduced-motion/hidden tab.
- **Search tags:** ui, example, grid-guides, vertical-columns, animated-glow, random-subset, responsive, fixed-contained, aria-hidden, no-reduced-motion.

## svg-shapes
- **Appearance/use:** Static SVG shape library with 26 exports: basic polygons/rounds/panels, sacred-geometry motifs, 3D wireframes, golden spiral and torus. All accept className and flip none/vertical/horizontal/both; several panels expose aspect/shape-specific props. stroke/fill uses currentColor, viewBox 2400x1000.
- **Motion/trigger:** Static vector paths; no runtime dependency or interaction. Demo tiles group fundamentals, panels, sacred geometry and wireframes.
- **API/dependencies:** Individual named SVG exports, cn helper. Most include SVG title; caller controls sizing/color through CSS classes.
- **Flavor/example comparison:** 26 named geometries, no animation; line-art bracket and wireframe forms have distinct stroke-only treatment. Demo presents labeled gallery and some flip variants.
- **Limits/accessibility:** SVG <title> names are useful but generic; decorative use should be aria-hidden so it does not add noise. The highly wide base viewBox may distort if forced into nonmatching dimensions. Many motifs are dense and may lose detail at small mobile size.
- **Flozio fit:** Useful original section masks/illustrations and abstract product accents; choose geometry intentionally and keep ornamental shapes out of controls.
- **Search tags:** ui, example, svg-library, 26-shapes, static, geometry, sacred-geometry, wireframe, currentColor, flip-variants, title-accessibility.

## svg-shapes-animated
- **Appearance/use:** 39 animated counterparts/additions: fundamental/panel/sacred geometry, wireframes, spiral/torus plus diamond, trapezoid, octagon, parallelogram, ribbon, scallop, notch, ogee, chevron, cross, pill and inverted arch.
- **Motion/trigger:** Most use Motion path drawing/reveal. Sacred geometry helpers use whileInView once at 25% visibility, pathLength 0‚Üí1, duration .72s and 9ms stagger; useReducedMotion sets path duration to zero. Basic geometry also imports reduced-motion support. No endless animation.
- **API/dependencies:** Named SVG components, className/flip; animated file adds Motion and cn. Shape-specific controls include reticle center circle. Demo is a labeled gallery, including additions absent from static file.
- **Flavor/example comparison:** 26 static names overlap, while animated source adds 13 geometries; motion reveal differs from static but no parameterized style family. Compare each exported path, not just component label.
- **Limits/accessibility:** Decorative SVG paths need aria-hidden at composition; in-view reveal may leave path initially hidden until scrolled. Motion support required. Need avoid scaling complex sacred patterns too small.
- **Flozio fit:** Select one intentional line-art reveal in a section transition or illustration, with static/reduced-motion render and correct visibility/contrast.
- **Search tags:** ui, example, svg-library, 39-animated-shapes, path-draw, while-in-view, once, reduced-motion-supported, sacred-geometry, wireframe, extra-shapes.

## svg-bands
- **Appearance/use:** 25 exports for section separators, hero/corner frames, notches, angled/wavy bottoms, castle/sawtooth edges and generic path builder. SVG uses currentColor with fill/background theme; flip none/vertical/horizontal/both.
- **Motion/trigger:** Static vectors. Path helper builders generate castle-wall tooth count and zigzag teeth; reject counts less than one. Demo compares labeled band and frame compositions, including generated paths.
- **API/dependencies:** BandShape takes closed SVG path/viewBox/flip/className/title; 24 preset/helper exports; cn only. Decorative helpers render titled SVGs.
- **Flavor/example comparison:** 25 code exports cover single-edge trim, framed panels, top/bottom bands and parametric teeth; no motion or separate flavors.
- **Limits/accessibility:** Generic title defaults to ‚ÄúDecorative section shape‚Äù; caller should hide purely decorative SVG from accessibility tree. Preset viewBox expects wide area; exact fit and responsive fill are composition-owned. Generated tooth count has no upper cap.
- **Flozio fit:** High-value section masks/panel shapes when original site layout needs a bespoke silhouette; use sparingly and preserve content clipping/tap targets.
- **Search tags:** ui, example, svg-bands, 25-exports, section-divider, panel-frame, generated-paths, flip, static, currentColor, wide-viewbox.

## grid-beam
- **Appearance/use:** Canvas grid with moving horizontal/vertical luminous beams crossing at intersections, over SVG dividers and beneath content slot. Four palettes (colorful/mono/ocean/sunset), each light/dark; default rows=3, cols=4, dark theme.
- **Motion/trigger:** Canvas continuously draws moving segments, intersection glows and optional breathing pulse; duration 3s, strength 1, breathe true, active true. active=false fades over about 600ms but RAF continues clearing. ResizeObserver scales canvas to device pixel ratio. Auto theme uses prefers-color-scheme.
- **API/dependencies:** GridBeam composition or hook plus Dividers/Canvas/Content primitives; rows/cols clamp to minimum 2; palette/theme/active/duration/strength/breathe and border radius. Canvas only/React and cn.
- **Flavor/example comparison:** Four palettes x two schemes, customizable grid geometry and active/breathe variants; demo exposes palette, theme, toggling and custom primitive composition.
- **Limits/accessibility:** Canvas and dividers aria-hidden, suitable decoration; continuous RAF still runs inactive/offscreen, no reduced-motion/visibility pause. Bright intersection activity may distract; canvas pixel density uses raw devicePixelRatio without cap.
- **Flozio fit:** Better restrained architectural grid background than noisy particles, but use low strength and pause/static state for reduced motion and hidden sections.
- **Search tags:** ui, example, canvas, grid-beam, four-palettes, light-dark, moving-beams, intersections, breathing, auto-theme, continuous-raf, no-reduced-motion.

## youtube-video-player
- **Appearance/use:** Thumbnail card with play/title/maximize and fixed expanded overlay with YouTube iframe/backdrop/close. Accepts ID or YouTube/youtu.be URL, optional thumbnail and class overrides.
- **Motion/trigger:** Play loads iframe; maximize overlays; Escape minimizes; hover reveals controls. Motion animates card/backdrop.
- **API/dependencies:** videoId required, optional title/defaultExpanded/customThumbnail and styling slots; exports controls helper. Motion, Lucide, shadcn Button, cn.
- **Flavor/example comparison:** Demo compares custom thumbnail, styling and multiple players; states are collapsed/expanded.
- **Limits/accessibility:** Third-party YouTube privacy/autoplay policies apply; title can be undefined. No consent/caption enforcement. Expanded overlay needs focus restore/scroll management.
- **Flozio fit:** Product demo preview with consent/privacy, title, captions and keyboard focus handled.
- **Search tags:** ui, example, youtube, thumbnail, expanded-overlay, iframe, escape-close, third-party, focus-gap.

## toolbar-expandable
- **Appearance/use:** Numbered horizontal step bar expands into measured-height content above it. Demo uses deployment setup, configuration, database and action panels.
- **Motion/trigger:** Step click expands; height springs with .25s/bounce .1; outside mouse/touch closes; active step scrolls into view through custom masked scroll-area.
- **API/dependencies:** steps, badge, controlled expanded/activeStep callbacks; Motion, Radix ScrollArea, Badge, cn. Step has id/title/description/icon/content.
- **Flavor/example comparison:** One toolbar with multiple steps and touch/desktop scrolling; demo provides four panels.
- **Limits/accessibility:** Buttons lack selected/tab semantics; icon prop is not rendered in visible step controls. No Escape close; no persistent state.
- **Flozio fit:** Short setup flow after adding selected state and keyboard dismissal/focus handling.
- **Search tags:** ui, example, step-toolbar, measured-expand, horizontal-scroll, outside-close, touch-scroll, icon-prop-unused, aria-gap.

## texture-overlay
- **Appearance/use:** Static absolute CSS gradient overlay with 12 patterns: dots, grid, noise-like dots, crosshatch, diagonal, scattered dots, halftone, triangular, chevron, paper grain, horizontal/vertical lines and none.
- **Motion/trigger:** Static and pointer-events-none; demo compares patterns and opacity .3/.6/1.
- **API/dependencies:** texture required, opacity/className optional; cn only.
- **Flavor/example comparison:** Twelve pattern choices; none returns null. Gradients are black translucent patterns, not random noise.
- **Limits/accessibility:** Empty decorative div isn't aria-hidden; caller owns parent sizing/clipping/stacking. Opacity 1 can dominate.
- **Flozio fit:** Low-opacity surface texture after contrast check.
- **Search tags:** ui, example, texture, twelve-patterns, css-gradient, static, black-overlay, opacity.

## squiggle-arrow
- **Appearance/use:** Curved SVG arrow, three path profiles (wavy/bouncy/smooth), four directions, caller dimensions/stroke/color. Defaults 200x100, right and stroke 2.5.
- **Motion/trigger:** Static SVG; name does not mean motion. Direction rotates the path.
- **API/dependencies:** width/height/strokeWidth/className/direction/variant; cn.
- **Flavor/example comparison:** Three profiles by four rotations; demo compares each and sizes.
- **Limits/accessibility:** Generic SVG title; hide when decorative or give contextual name. Rotation/padding is caller-owned.
- **Flozio fit:** Directional cue only when layout/copy doesn't already explain movement.
- **Search tags:** ui, example, svg-arrow, three-paths, four-directions, static, currentColor.

## code-block
- **Appearance/use:** Dark/light code panel with optional file tabs, animated underline and copy button. Accepts tabs or code/language.
- **Motion/trigger:** Tab click directional slide/fade/blur; underline springs. Clipboard action changes icon/text for two seconds.
- **API/dependencies:** tabs of label/code/language or code/language; className. Motion, Lucide, cn. No syntax highlighter.
- **Flavor/example comparison:** Demo includes single and multi-tab snippets; language is label/metadata only.
- **Limits/accessibility:** Clipboard rejection unhandled; timeout not cleaned up. Tabs have roles/selected but no arrow-key roving, controls relation or tabpanel. Code is plain text.
- **Flozio fit:** Technical docs snippet after improving tab keyboard behavior and announcing copy result.
- **Search tags:** ui, example, code-block, tabs, clipboard, plain-text, directional-transition, aria-tabs-gap.

## mock-browser-window
- **Appearance/use:** Decorative browser frame with four sizes, optional sidebar in four positions, minimal/full header, generic/Chrome/Safari marks, address bar and theme prop.
- **Motion/trigger:** Static; chrome controls are decorative.
- **API/dependencies:** children, size, sidebar position/items, header style, variant, theme, URL; cn.
- **Flavor/example comparison:** Demo control studio compares browser type, header, size, sidebar and URL.
- **Limits/accessibility:** Theme branches use identical classes; theme has no visual effect. Browser controls don't work. Empty children give blank window. This is mock UI, not browser security chrome.
- **Flozio fit:** Illustrative product screenshot framing only; label as example UI.
- **Search tags:** ui, example, mock-browser-frame, four-sizes, sidebar-positions, static, theme-noop, mock-controls.

## metal-button
- **Appearance/use:** Shadcn Button or icon button wrapped in animated liquid-metal ring. Presets chromatic/silver/gold; ring variants button/circle; supports theme, glow, reflections, strength and scale.
- **Motion/trigger:** Shader effect continuously runs unless paused; demo has pause and reduced-motion guard.
- **API/dependencies:** Button props plus MetalFx parameters and normalizeHostStyles; requires metal-fx, shadcn Button, CVA, cn.
- **Flavor/example comparison:** Two wrapper exports, three presets/two shapes and strength matrix; demo covers reduced motion.
- **Limits/accessibility:** Reduced-motion guard belongs to demo, not wrapper. GPU cost and package defaults external. Filled host styles can hide shader ring when normalization disabled; icon buttons need accessible names.
- **Flozio fit:** Single premium emphasis action with pause/reduced-motion and performance fallback.
- **Search tags:** ui, example, button, icon-button, liquid-metal, three-presets, shader, gpu-cost, reduced-motion-demo-only.

## morph-surface
- **Appearance/use:** Feedback pill expands into fixed textured card with textarea, submit hint and success indicator; custom trigger/content/indicator renderers and dimensions supported.
- **Motion/trigger:** Spring morph from 44px high to 200px; width defaults 360px both collapsed/expanded. Click opens, outside closes; Ctrl/Meta+Enter submits. Success closes and clears after 1.5s.
- **API/dependencies:** Dimensions/spring, labels/icon/placeholder, async onSubmit(FormData), callbacks, controlled open, render props; Motion/cn.
- **Flavor/example comparison:** Demo shows defaults, custom labels/dimensions and controlled mode; API is simulated.
- **Limits/accessibility:** Outer clickable motion div isn't keyboard/button-semantic; internal trigger exists. Fixed width can overflow mobile; success timeout not cleaned up. Submission errors need handling before production.
- **Flozio fit:** Feedback capture with accessible trigger, real submission/error UI and responsive bounds.
- **Search tags:** ui, example, feedback-form, morphing-surface, textarea, async-submit, render-props, fixed-width, simulated-api.

## distorted-glass
- **Appearance/use:** Translucent ripple bar with repeating radial background, backdrop and SVG fractal turbulence displacement. Demo places it above scroll/parallax content.
- **Motion/trigger:** Component is spatially distorted but static; demo adds independent looping text and scroll parallax.
- **API/dependencies:** className only; cn and styled-jsx.
- **Flavor/example comparison:** One style; demo scrolls moving content beneath glass.
- **Limits/accessibility:** Hidden below xl by default. Fixed SVG filter ID may collide across instances. Requires SVG filter/style support. Demo motion has no reduced-motion branch.
- **Flozio fit:** Large-screen decorative bar with mobile fallback and unique filter IDs.
- **Search tags:** ui, example, glass-effect, svg-displacement, fractal-noise, xl-only, filter-id-collision, demo-parallax.

## family-drawer
- **Appearance/use:** Vaul bottom drawer, rounded max-width 361px, overlay, measured height, animated view transitions, title/description/header, close and actions; supports named view registry.
- **Motion/trigger:** Vaul manages open/close; height animates .27s; view switches fade/scale .96‚Üí1 with .15‚Äì.27s duration based on content height.
- **API/dependencies:** Root controlled/default open/view, registry/callbacks; trigger asChild, portal, overlay/content, animated wrapper/content, title/description/header/close/actions/view renderer. Motion, useMeasure, Vaul, Radix Slot, cn.
- **Flavor/example comparison:** Demo compares inline views and registry views; missing view falls back to default. Title is documented required for every view.
- **Limits/accessibility:** Vaul provides drawer semantics, but each view must render Title and icon-only controls need labels. Controlled open without onOpenChange cannot update parent. No reduced motion.
- **Flozio fit:** Mobile settings/actions drawer with titles, safe-area spacing and reduced-motion support.
- **Search tags:** ui, example, bottom-drawer, multi-view, measured-height, vaul, controlled-open, title-required, no-reduced-motion.

## expandable-screen
- **Appearance/use:** Compound card-to-viewport expansion: trigger surface shares a Motion layout ID with a fixed, rounded, scrollable full-screen panel. Optional trigger/content background slots let callers switch surfaces by state; close affordance is an icon button.
- **Motion/trigger:** Clicks the trigger content to expand; shared-layout morph uses configurable duration (0.3s default), while content fades in after 150ms. Close button collapses. Body overflow is set to `hidden` while open, then to `unset` when closed.
- **API/dependencies:** Root accepts `defaultExpanded`, callback, shared `layoutId`, trigger/content radii, duration, `lockScroll`; trigger/content/background compound pieces; close toggle/class and exported hook. Motion, lucide-react.
- **Flavor/example comparison:** Paired demo shows a project-like full-screen form with text, labels, select/textarea and close, plus trigger/content states. It demonstrates composition rather than a second animation flavor.
- **Limits/accessibility:** Trigger is a clickable div, not keyboard-operable semantic control; lock-scroll overwrites prior body overflow and does not restore the previous value on unmount. `defaultExpanded` is uncontrolled only. No reduced-motion branch. Caller must keep shared layout IDs unique across instances.
- **Flozio fit:** Expand a compact project/task preview into a focused detail workspace; use a button trigger, restore body style, unique IDs and reduced motion.
- **Search tags:** ui, example, shared-layout, fullscreen, expandable-card, morph, form, body-scroll-lock, nonsemantic-trigger.

## pixel-heading-character
- **Appearance/use:** Interactive heading where each non-space character is its own span and uses one of five Geist Pixel fonts (Square/Grid/Circle/Triangle/Line); wrapper supports h1ñh6, optional static prefix and per-character font isolation. A small live label reports mode/font.
- **Motion/trigger:** Default `multi` starts from deterministic golden-ratio font assignment and staggers changes per character; `wave` shifts font index across the text; `random` hashes each character/tick; `uniform` cycles whole heading font. Hover/focus starts a 50ms internal clock; autoplay starts on mount. Enter/Space advances elapsed time by one cycle interval.
- **API/dependencies:** `mode`, `cycleInterval` (150ms), `staggerDelay` (50ms), `defaultFontIndex`, `onFontIndexChange` (uniform only), `showLabel` (actual default false), `autoPlay`, `prefix`, `prefixFont`, `isolate`, standard heading props. Geist font package/CSS variables and local `cn` utility.
- **Flavor/example comparison:** Demo exposes all four modes, editable heading/prefix, cycle/stagger timing, heading level, label, default font, isolated characters and reset. The example enables autoplay and uses longer timing than component defaults.
- **Limits/accessibility:** Font variables and Tailwind mappings must be installed or class names have no effect. It extracts text from children and reconstructs per-character spans in non-uniform modes, so rich React children are not preserved. Same-character isolate mapping applies everywhere. Focus starts cycle; reduced motion is not implemented. `tabIndex=0` makes a heading focusable, but it's not an action control.
- **Flozio fit:** A restrained hero/section-title accent for a playful product surface; avoid dense copy and honor reduced motion.
- **Search tags:** ui, example, typography, pixel-font, per-character, hover, autoplay, wave, random, isolate, geist-fonts.

## pixel-heading-word
- **Appearance/use:** Whole heading (h1ñh6) uses a single Geist Pixel font at once, with optional font label. Two modes: swap between configured initial/hover font, or cycle all five pixel-font styles.
- **Motion/trigger:** Hover and focus swap immediately in swap mode; cycle mode advances at `cycleInterval` (300ms default) while hovered. Enter/Space advances one font in cycle mode. Blur/mouse leave restores initial font for swap mode.
- **API/dependencies:** `initialFont` or `defaultFontIndex`, optional `hoverFont`, `cycleInterval`, callback, label (actual default false), disableHover, disableCycling, heading level and native props. Geist fonts and local `cn`.
- **Flavor/example comparison:** Example exposes text, all five start fonts, fixed hover-font swaps or cycle-all, heading level, and label. It defaults square to triangle swap; selecting cycle omits `hoverFont`.
- **Limits/accessibility:** Requires Geist Pixel font variables/Tailwind classes. Focus in cycle mode marks active but does not start the interval; blur marks idle but does not stop a timer started by pointer if focus/pointer overlap. `startCycling` can create stacked intervals on repeated starts; reduced motion absent. Focusable heading is not an action control.
- **Flozio fit:** Small, deliberate title treatment to add personality to a feature/empty-state headline; don't use for long body content.
- **Search tags:** ui, example, typography, pixel-font, heading, swap, cycle, hover, focus-timer-gap, geist-fonts.

## pixel-paragraph-words-inverse
- **Appearance/use:** Entire paragraph defaults to Square pixel type; configured words/phrases are rendered in sans or mono spans, creating inverse emphasis. Wrapper can be p/span/div.
- **Motion/trigger:** Static; no animation or interaction. Matching splits text case-sensitively, longest phrase first, by literal substring (not word boundaries).
- **API/dependencies:** Required text; `plainWords=[]`, pixelFont Square, plainFont Sans, wrapper tag, per-highlight class, native paragraph props. Geist Pixel/Sans/Mono variable setup and `cn`.
- **Flavor/example comparison:** Demo edits paragraph, comma-separated plain-word phrases, pixel and plain font, and wrapper tag; starts with `animated` and `shadcn/ui` as plain escapes.
- **Limits/accessibility:** Uses `text` string rather than children; matching is case-sensitive/sub-string. Empty-string entries in a caller-provided phrase array produce zero-length regex matches. Requires font variables; no motion/reduced-motion concern. Default pixel treatment for all prose can hurt readability at scale.
- **Flozio fit:** Short decorative one-line statement or hero eyebrow, with key product terms escaping into readable sans; not dense explanatory copy.
- **Search tags:** ui, example, typography, paragraph, pixel-font, phrase-match, inverse-highlight, static, case-sensitive.

## pixel-paragraph-words
- **Appearance/use:** Normal paragraph with selected words/phrases switched into one of five Geist Pixel fonts; wrapper supports p/span/div and highlighted-word classes.
- **Motion/trigger:** Static style change, no interaction. Literal case-sensitive substring matching with longer phrases taking precedence.
- **API/dependencies:** Required text; `pixelWords=[]`, font Square, wrapper tag, highlight class, native paragraph props. Geist font variables and `cn`.
- **Flavor/example comparison:** Demo edits paragraph, comma-separated pixel phrases, font and wrapper; marks `animated` and `shadcn/ui` and defaults remaining copy to readable muted sans.
- **Limits/accessibility:** Same regex substring/empty-string caveats as inverse variant. Requires Geist Pixel font setup; no rich children. Keep pixel spans short for legibility.
- **Flozio fit:** Highlight a short product term inside otherwise readable supporting copy, or use as an accent in an empty state.
- **Search tags:** ui, example, typography, paragraph, pixel-word, phrase-match, static, case-sensitive, geist-fonts.

## onboarding
- **Appearance/use:** Headless composable flow shell with rounded bordered root, conditional numbered steps, header, back/next/complete controls, progress indicator, radio ChoiceGroup (horizontal/vertical/grid), FeatureCarousel, and TipsList. Dots and pill indicator variants.
- **Motion/trigger:** User-driven state transitions. Root tracks 1-based step and optional step-1 substeps; next/back navigate; completion calls callback. Feature items select index; the demo wraps flow in a Dialog and adds delayed question transitions.
- **API/dependencies:** Controlled/default step and substep values/callbacks, totalSteps, maxStepValue, `canGoNext` predicate, `onComplete`; Step/header/navigation; StepIndicator variants; ChoiceGroup controlled radio values; FeatureCarousel controlled index; TipsList title/items. Radix controllable state, CVA, shadcn Button registry dependency, `cn`.
- **Flavor/example comparison:** Demo shows 3-step onboarding: feature carousel with images, role + goal radio choices, tips list; progress title, validation gating and modal presentation. It uses responsive column-to-row layouts but its images/text are example AI SDK product content.
- **Limits/accessibility:** `totalSteps` and indices are caller-managed and unvalidated. Substep return-to-step-1 behavior is special-cased around step 2. ChoiceGroup is native radio input inside labels; ensure visible focus treatment since the input is `sr-only`. Indicator uses progressbar semantics plus decorative child divs. FeatureCarousel is not an auto-rotating carousel. No persistence or reduced-motion logic; demo's `setTimeout` transitions are not canceled.
- **Flozio fit:** Product onboarding, setup wizard or preference collection, with actual Flozio steps and explicit save/completion behavior.
- **Search tags:** ui, example, onboarding, wizard, multi-step, feature-carousel, radio-group, step-indicator, tips-list, controlled-state.

## gradient-button-group
- **Appearance/use:** Dense tactile navigation tray: four icon-only square dashboard buttons, layered recessed/raised wells, neon green/aqua spinning gradient ring around the active item, plus a theme toggle. Dark/light palettes.
- **Motion/trigger:** Click selects a nav item; shared Motion layout IDs spring-move the recessed well/ring; gradient spin runs via CSS class; overlay border fades. Separate button toggles `next-themes` light/dark mode.
- **API/dependencies:** No props; internal fixed Dashboard/Analytics/Layers/Storage destinations and active state. Theme provider (`next-themes`), Motion, local `cn`; requires CSS `animate-gold-spin` and theme context.
- **Flavor/example comparison:** The paired demo is just the component centered in a clipped 320px-high stage; no alternate flavor or item configuration.
- **Limits/accessibility:** Hard-coded sample nav, no hrefs or state callback, icon-only controls depend on aria-label; nav has `aria-current` but not tab semantics. `resolvedTheme` undefined is treated as dark. Fixed min-width and 0.72ñ1 scale can clip on narrow screens because wrapper parent clips overflow. No reduced-motion handling; app-wide theme toggle is an unusually broad side effect for a nav demo.
- **Flozio fit:** Visual reference for a compact workspace switcher, adapted to real routes/state, configurable items, accessible labels and reduced motion; don't import the demo's unrelated global theme side effect blindly.
- **Search tags:** ui, example, navigation, icon-tabs, theme-toggle, spring-layout, gradient-ring, fixed-items, responsive-clipping.

## terminal-animation
- **Appearance/use:** Compound terminal-window presentation with optional gradient/image backdrop, animated viewport entrance, command prompt typing, line-by-line simulated output, blinking cursor, trailing prompt and scenario tabs. Output supports custom line renderer.
- **Motion/trigger:** On root mount/tab change, types command one character every randomized 25ñ60ms after 300ms, then reveals lines using each line delay (default 100ms); clears scheduled timeouts on tab switch/unmount. Window slides up when 10% visible. Tabs restart playback.
- **API/dependencies:** Root requires nonempty `tabs[{label,command,lines[{text,color,delay}]}]`, supports controlled/default tab, callback, background image, alwaysDark, cursor policy. Container/window/content/background/command/output/tab/trailing prompt slots; `renderLine`. Radix Slot and controllable-state hook; `cn`; blinking cursor also needs consumer CSS `animate-caret-blink`.
- **Flavor/example comparison:** Demo provides four simulated terminal scenarios (install/build/deploy/test), dark image backdrop, custom line styling, refresh remount and tab triggers; outputs are illustrative text and do not execute shell commands.
- **Limits/accessibility:** Empty `tabs` leaves `currentTab` undefined and output dereferences lines; caller must supply at least one. Tab triggers set tab roles but omit keyboard roving/associated tabpanel IDs. The live log updates line-by-line; cursor utility is external. Demo's build/install claims and deployment URL are placeholders/example text. No reduced-motion branch.
- **Flozio fit:** Explain an actual workflow with safe simulated commands/results clearly framed as illustrative; avoid fake success claims, provide static/reduced-motion rendering, real tab keyboard behavior.
- **Search tags:** ui, example, terminal, typewriter, simulated-output, tabbed-scenarios, scroll-in, aria-live, illustrative-content.

## hero-dithering
- **Appearance/use:** Responsive split hero: large heading/subtitle, paragraph, CTA, tech badges, and animated Dithering shader visual. Desktop visual sits in a right column; mobile shader is a lower full-width decorative background with gradient fade. Exposes compound slots plus convenience composition.
- **Motion/trigger:** Paper Design Dithering shader continuously animates; desktop defaults to black/blue swirl 4x4 at speed 1, mobile translucent-back/blue swirl speed .85. Props can independently tune desktop/mobile shader. No interaction trigger.
- **API/dependencies:** Root defaults title/subtitle/description/CTA/badges and shader props, children are composable; custom CTA/badge renderers; title/description/actions/visual/mobile visual and convenience Hero. `@paper-design/shaders-react`, local Button/Badge and `cn`.
- **Flavor/example comparison:** Example compares convenience defaults with manually composed configured variant (purple shader, copy, tech stack). Demo default CTA/copy points to AI SDK Agents; replace all illustrative brand copy, URLs and stack claims.
- **Limits/accessibility:** Continuous shader can be costly and has no reduced-motion/static mode in wrapper. Desktop hidden below lg; mobile uses a separate shader instance. Defaults include external AISDKAgents URL and unsupported generic marketing assertions if reused without replacing. Requires WebGL-capable shader support/package.
- **Flozio fit:** Product hero with a custom abstract shader, accurate Flozio copy and CTA; prefer still/paused mobile fallback and reduced-motion control.
- **Search tags:** ui, example, hero, shader, dithering, responsive, mobile-background, CTA, tech-badges, continuous-motion.

## hero-color-panel
- **Appearance/use:** Same responsive composable split-hero architecture as Hero Dithering, but visual is flowing multi-color ColorPanels shader (magenta, aqua, lime, purple); desktop right-side orb and mobile lower background fade.
- **Motion/trigger:** Continuous shader, no interaction trigger; default speed 4, rotation 180, density 5.03, with matching mobile defaults. Props separately override desktop/mobile shader.
- **API/dependencies:** Root title/subtitle/description/CTA/badges and custom render slots, composed into responsive Hero; shader prop types from Paper Design ColorPanels. `@paper-design/shaders-react`, local Button/Badge and `cn`.
- **Flavor/example comparison:** Paired demo has convenience default and manual configured variant with explicit full ColorPanels parameters and purple/multi-tech marketing content. Catalog ID is singular `hero-color-panel`, source exports plural `HeroColorPanels`; docs page inventory lists plural name separately.
- **Limits/accessibility:** Same continuous-motion/WebGL/reduced-motion and replacement-copy caveats as Dithering. Desktop visual appears from lg; mobile uses separate shader instance. Default root copy/CTA are AI SDK Agents example content.
- **Flozio fit:** Use as an energetic hero visual when Flozio's actual palette/content warrants it; provide still/reduced-motion fallback and tune to Flozio brand colors.
- **Search tags:** ui, example, hero, shader, color-panels, responsive, mobile-background, continuous-motion, registry-docs-name-mismatch.

## hero-static-radial-gradient
- **Appearance/use:** Responsive split hero with copy/CTA/tech badges and a dotted, grainy radial-gradient shader visual in pink/lime/aqua, shown as desktop side illustration and a separate mobile lower backdrop. Compound slots support custom content/layout.
- **Motion/trigger:** `StaticRadialGradient` is parameter-driven and has no speed/animation trigger; static visual. Defaults tune radius/falloff/mixing, transparent background and grain overlay.
- **API/dependencies:** Root copy, accessible title, CTA/badge visibility/custom renderers, separate mobile/desktop shader props; convenience component and granular parts. `@paper-design/shaders-react`, local Button/Badge/CN.
- **Flavor/example comparison:** Demo's default plus manual composition with same three-color shader and custom marketing copy; no distinct motion flavor.
- **Limits/accessibility:** No reduced-motion need for static shader, but relies on shader dependency/WebGL. Visual hidden below lg; mobile uses its own shader instance. Default CTA/copy/Next.js+AI SDK badges refer to AI SDK Agents and must be replaced.
- **Flozio fit:** Brand-color radial texture behind an accurate product hero, especially where a still visual suits the page.
- **Search tags:** ui, example, hero, static-shader, radial-gradient, grain, responsive, mobile-backdrop, custom-layout.

## hero-heatmap
- **Appearance/use:** Responsive split hero whose right-side shader maps the Cult UI icon through a seven-stop blue/green/lime/yellow/orange/pink heatmap; mobile gets a separate lower backdrop. Standard title, paragraph, CTA and technology badges.
- **Motion/trigger:** Paper Design Heatmap runs at speed 1 desktop / .85 mobile; no user trigger. Angle/contour/noise/inner-outer glow/scale and source image tune the look.
- **API/dependencies:** Composable root and convenience component, copy/CTA/badges, `desktopShaderProps`, `mobileShaderProps`, with root-level Heatmap props also exposed for quick overrides. Paper shaders package, local button/badge/CN.
- **Flavor/example comparison:** Demo covers defaults, direct shader-parameter shorthand (including external diamond image), and manually composed customized copy/layout. These are configuration flavors of one hero.
- **Limits/accessibility:** Continuous canvas/shader has no reduced-motion/static mode; mobile is a separate shader. Example references external Paper shader image; default CTA/copy/technology claims are AI SDK Agents sample content. Desktop visual starts at lg.
- **Flozio fit:** Abstract data/insight hero visual if the content actually concerns analytics; replace image/colors and add motion controls or a static fallback.
- **Search tags:** ui, example, hero, heatmap-shader, animated, responsive, image-input, mobile-backdrop, analytics-visual.

## hero-liquid-metal
- **Appearance/use:** Responsive split hero with a metallic, distorted image/silhouette in a teal tint, beside large copy, CTA and stack badges; mobile gets a separate bottom visual.
- **Motion/trigger:** Paper `LiquidMetal` shader animates at speed 1; no interaction trigger. Distortion .4, contour .4, six repetitions, red/blue channel shift, softness .8; mobile scale .68 versus desktop .6.
- **API/dependencies:** Root-level copy/custom CTA/badges, composed slots/convenience component, image and shader controls including colorTint, repetition, softness, distortion, fit, scale and desktop/mobile overrides. Paper shaders package and local Button/Badge/CN.
- **Flavor/example comparison:** Demo includes default hero, direct props (external diamond image), and custom marketing content with independent desktop/mobile color/scale/speed overrides.
- **Limits/accessibility:** Continuous shader, no reduced-motion branch; external image in demo and local `/cult-icon.svg` default require available assets. External sample AI SDK Agents CTA/copy/tech badges must be replaced. Visual hidden under lg and separate shader used on mobile.
- **Flozio fit:** Polished hero treatment for a product/brand mark or abstract metal object; use Flozio-specific asset and reduced-motion/static image option.
- **Search tags:** ui, example, hero, liquid-metal, image-shader, distortion, animated, responsive, custom-image.

## base-select
- **Appearance/use:** Styled Base UI Select compound primitives: rounded pill trigger, portal popup with frosted/glass blur, selected-item check, group labels/separators and scroll arrows. Handles long lists in a trigger-width-aligned, height-bounded popup.
- **Motion/trigger:** Opens through Base UI Select interaction; popup fades/scales in/out with side-aware slide utilities when not aligned to trigger. Keyboard/value selection behavior is delegated to Base UI.
- **API/dependencies:** `Select` root plus Group, Value, Trigger (`sm`/default size), Content (position/alignment options), Label, Item, Separator and scroll buttons. `@base-ui/react`, Hugeicons core/free/react, local `cn`.
- **Flavor/example comparison:** No separate registry example record in the pinned manifest; source is the reusable primitive set itself. Official registry description positions it as support for Halo Select.
- **Limits/accessibility:** Relies on Base UI for accessible select state and interactions; use with Base UI's supported controlled/uncontrolled props and value semantics. Popup uses CSS utility animation tokens and backdrop-filter. No motion-specific JS or reduced-motion branch. No dedicated demo config/assets.
- **Flozio fit:** Dense filter, status, or workspace selection where a custom select is justified; keep native/accessible keyboard behavior intact and verify project Tailwind supports its utility syntax.
- **Search tags:** ui, select, base-ui, compound-primitives, portal, frosted-glass, keyboard-selection, no-registry-demo.

## base-tooltip
- **Appearance/use:** Base UI Tooltip wrapper with portal-positioned compact dark pill, arrow, configurable placement and keyboard-aware trigger composition (`asChild`). Provider handles warm/cold delay.
- **Motion/trigger:** Base UI opens on its normal hover/focus timing; default wrapper provider delay is 0 when supplied, while `delayDuration` can set provider delay. Open/close opacity/scale and side-aware slide are CSS utilities.
- **API/dependencies:** Tooltip, optional Provider, Trigger (`asChild`), Content with side/sideOffset/align/alignOffset and forwarded Base UI props. `@base-ui/react`, Radix Slot, `cn`.
- **Flavor/example comparison:** No separate registry example item in the pinned manifest; description says primitive is used by Apple Pro Display XDR, but no branded context is included in this source file.
- **Limits/accessibility:** Accessible trigger/tooltip behavior is delegated to Base UI; ensure trigger is focusable and tooltip content remains supplementary. Styling depends on animation utilities. No reduced-motion CSS branch. Avoid interactive content in tooltip.
- **Flozio fit:** Brief supplementary labels on icon controls or uncommon terms; never the only place to put essential instructions.
- **Search tags:** ui, tooltip, base-ui, portal, delay, keyboard-focus, arrow, no-registry-demo.

## gateway-endpoint-illustration
- **Appearance/use:** Custom 264◊120 SVG drawing with central gateway/logo node, four surrounding provider icon bubbles and connecting radial lines/circles. Defaults include OpenAI, Anthropic, xAI and ìmoreî symbols; each quadrant can accept a replacement icon.
- **Motion/trigger:** Static SVG illustration, no event/motion handlers. Optional radial circles toggle on/off.
- **API/dependencies:** SVG width/height/colors/background, center/logo/icon and line colors, icon box fills/strokes, radial-circle flag, four optional provider icons; uses `useId` to generate unique clip/path IDs. React SVG and local `cn`; no package dependency.
- **Flavor/example comparison:** Demo renders defaults at max-width 264px; no alternate flavor. Card-grid default also embeds it as its first illustration.
- **Limits/accessibility:** Static, source-shaped illustration for an AI model gateway; default provider marks and concept should not imply Flozio integrations. Ensure meaningful accessible labeling if informative; use decorative aria-hidden at caller when purely decorative. Fixed viewBox scales with explicit SVG dimensions.
- **Flozio fit:** Reuse the source pattern of a hub-and-spoke process diagram with Flozio-native nodes/icons; do not copy AI vendor marks as product capability claims.
- **Search tags:** ui, example, svg, gateway-diagram, hub-spoke, static, replaceable-icons, useId.

## gateway-route-illustration
- **Appearance/use:** Static 264◊120 SVG: central gateway node connected by circular directional arcs to top/left/right provider icons, with optional colored gradient ring and custom icon slots.
- **Motion/trigger:** No state or animation code. `showGradientRing` controls a static clipped gradient accent.
- **API/dependencies:** SVG dimensions, background/border/logo/center/arc/icon colors, top/left/right icons, ring toggle/color; `useId` makes clip paths unique. React SVG and `cn`; no external package.
- **Flavor/example comparison:** Demo renders one default; IllustrationCardGrid uses it in the last default card. No alternate showcase flavor.
- **Limits/accessibility:** Static, vendor-specific AI gateway metaphor; illustration itself carries no semantic description. Use an accessible label only when conveying information, or hide it from assistive technology when decorative. Replace provider iconography and meaning for Flozio.
- **Flozio fit:** Static route/decision-flow diagram pattern with Flozio steps and colors; useful in explaining assignment/routing only if that is an actual product workflow.
- **Search tags:** ui, example, svg, routing-diagram, circular-flow, static, gradient-ring, custom-icons.

## gateway-svg-illustration
- **Appearance/use:** Static top-down gateway/network SVG with central hub, three node boxes and connecting paths over optional subtle grid; dimensions default 264◊120. Custom line, hub and icon colors/slots.
- **Motion/trigger:** No animation or interactive behavior. Source forms static clipped SVG paths and IDs from `useId`; grid defaults enabled.
- **API/dependencies:** Width/height, background/border/line/logo/icon colors, background-grid toggle, three node icons; React SVG, `useId`, local `cn`, no external package.
- **Flavor/example comparison:** Demo simply turns on the default background grid; IllustrationCardGrid uses it in its second default card.
- **Limits/accessibility:** Static illustration and vendor-specific gateway framing; no intrinsic title/description semantics. Decorative use should be hidden from assistive technology; meaningful diagrams need an adjacent textual explanation. Replace the vendor/product model.
- **Flozio fit:** Visualize a real Flozio workflow or collaborators/services around a hub, with descriptive copy and original icons.
- **Search tags:** ui, example, svg, network-diagram, top-down, static, background-grid, custom-icons.

## illustration-card-grid
- **Appearance/use:** Responsive bordered section containing two columns for exactly two items and otherwise three desktop columns, single-column on small screens. Each card stacks heading and description above a bottom-aligned, pointer-inert illustration; default three cards use the gateway SVG set.
- **Motion/trigger:** Static layout, no handlers or transitions. Responsive CSS grid only.
- **API/dependencies:** `items` with ReactNode title/description/illustration plus per-item card/content/title/description/visual classes; matching global class overrides. Defaults to endpoint/routing/overhead illustrations; imports those three local source files.
- **Flavor/example comparison:** Demo renders only default items. Caller supplies alternate item records; no built-in animation or selectable card variant.
- **Limits/accessibility:** For >3 items, desktop still has three columns; zero items renders empty section. Cards have fixed 450px height at lg and illustration area is `pointer-events-none`/`select-none`. Default AI gateway claims are example content and should not be reused as Flozio facts.
- **Flozio fit:** Product-led feature grid with one real workflow illustration per benefit; adapt item count/grid rules for 4+ items and use accurate claims.
- **Search tags:** ui, example, feature-grid, responsive, static-illustrations, custom-items, gateway-demo-copy.

## illustration-cursor
- **Appearance/use:** Collaboration scene made from six name-labeled colored pointer SVGs gently floating around a miniature ìLive collaboratorsî card; seeded placement/colors make the arrangement deterministic.
- **Motion/trigger:** Each visible cursor follows a perpetual requestAnimationFrame sine/cosine drift with random per-instance phase, speed and 2ñ8px/2ñ6px amplitude. Cursors after the first two fade/deblur in at 800ms; cleanup cancels RAF and delayed timeout.
- **API/dependencies:** `CursorSvg(flip)`, `Cursor({name,color,side,style,delay})`, `CursorDemo`. React hooks only. Demo is fixed sample with six people, colors and placement; no live collaboration/network state.
- **Flavor/example comparison:** Paired registry demo wraps CursorDemo; no props on the scene itself. Cursor primitive accepts custom labels/color/side/position/delay.
- **Limits/accessibility:** Continuous RAF never pauses when offscreen and has no reduced-motion preference; fixed demo says ì6 onlineî without real presence data. Cursors are pointer-inert, SVG hidden, labels remain text. Seeded placement but motion phases use `Math.random` when each cursor mounts.
- **Flozio fit:** Decorative collaborator-presence illustration for an actual collaboration surface, with truthful presence data or clearly illustrative labeling and a reduced-motion/static mode.
- **Search tags:** ui, example, cursor, collaboration, floating-animation, requestAnimationFrame, illustrative-presence, reduced-motion-needed.

## illustration-comment-bubble
- **Appearance/use:** Static collaboration comment card: colored initial avatar, author name, optional device/browser pictograms, rounded message surface and optional overlay cursor. `Code` renders inline monospace code pills.
- **Motion/trigger:** No animation or event handlers; user controls the optional cursor element externally.
- **API/dependencies:** `CommentBubble` requires user/color/message children and accepts deviceIcons (`desktop`, `chrome`, `phone` icon keys) and cursor; separate Avatar/Icon/Code/demo exports. React only, inline styles/CSS variables.
- **Flavor/example comparison:** Paired demo uses Jane, desktop/Chrome/phone glyphs and a beta rollout message with inline `Code`; no alternative layout.
- **Limits/accessibility:** Device glyph spans have no accessible labels; add hidden text or mark them decorative. Default typography names Geist fonts but does not load them. Color alone identifies avatar; max width 300px.
- **Flozio fit:** Comment/review annotation or compact collaboration feedback, provided names/devices/comments represent real or explicitly illustrative data.
- **Search tags:** ui, example, collaboration, comment-card, avatar, inline-code, device-icons, static.

## illustration-fluid-rendering
- **Appearance/use:** Static 448◊195 SVG process diagram: browser/request card enters a central fluid-rendering/logo node, colored connector streams fan to Shopify, BigCommerce, Contentful and storefront destination rows. Cards have placeholders, labels and tiny brand glyphs.
- **Motion/trigger:** No event handlers or animation; dashed connector paths and colors are static flow depiction.
- **API/dependencies:** Width/height; card/placeholder/line/connector/text palette; four custom endpoint icon slots. Internally uses `useId` for filter and image-mask IDs and supplies title. React SVG + local `cn`; no other package.
- **Flavor/example comparison:** Demo simply centers the default diagram in a bordered stage. The demo component imports the actual SVG with explicit dimensions only.
- **Limits/accessibility:** Hard-codes commerce/content providers and explanatory flow; do not imply unsupported Flozio rendering integrations. It has a title but no rich per-node descriptions. Brand icons are built-in; colors/custom icon slots support adaptation.
- **Flozio fit:** Static explanation of data/content flowing through a real Flozio workflow, replacing the commerce nodes and copy with accurate concepts.
- **Search tags:** ui, example, svg, flow-diagram, ecommerce, static, themed, custom-icons, useId.

## illustration-globe-vercel
- **Appearance/use:** Large semicircular wireframe globe with six small nodes rising along curved trajectories; node glyphs can be dots, Vercel triangles, infra symbols or custom path icons. A bottom status/replay pill reads deploying/deployed/failed.
- **Motion/trigger:** SVG SMIL animates node markers and radial-gradient sweeps along each trajectory every 4.5s by default. Error state colors red and suppresses route beams. Replay changes keyed SVG subtree; callback fires. Status itself is prop-driven.
- **API/dependencies:** `status`, configurable nodes `{id, trajectory:[[meridian,row]], icon}`, accentColor, duration, className, onReplay. Built-in glyphs triangle/server/database/globe/shield/zap/cloud/hexagon or custom SVG path/viewBox. React hooks, SVG, `cn`.
- **Flavor/example comparison:** Showcase controls three status values, four node presets (dots/Vercel/infra/custom) and five accent colors; Vercel triangle is initial. Custom node trajectories are separately editable in source API.
- **Limits/accessibility:** Native SVG animation has no reduced-motion/static option; duplicate node IDs can collide in generated gradient IDs. Demo stage sets min-width and 100vh, making it unsuitable to copy as a narrow embed. Empty or malformed trajectory arrays break path endpoint calculations. Replay is labelled; globe itself lacks descriptive text beyond visual status.
- **Flozio fit:** Deployment/process progress or distributed-work visualization if backed by real states; provide static state and honest status language.
- **Search tags:** ui, example, deployment-globe, svg-smil, route-pulses, replay, status-states, custom-trajectories, reduced-motion-needed.

## illustration-graph
- **Appearance/use:** Static dashboard chart card with a pale grid, compact header/footer, sampled line, shaded error/highlight region and red ì5xxî badge. Default depicts API error rate spiking then recovering.
- **Motion/trigger:** No animation/interaction. Path points and highlight/error regions are recomputed from supplied data and x-bounds.
- **API/dependencies:** SVG dimensions 450◊185, background/card/grid/primary/error/highlight/text colors, badge/header/footer, y-axis labels, dataPoints, errorRegion `{start,end}`, showHighlightArea, custom badge icon. React `useId` for filter IDs and local `cn`.
- **Flavor/example comparison:** Example renders default chart centered on card/50 stage; source supports custom data/color/labels, but registry demo exposes no controls.
- **Limits/accessibility:** SVG title says API error rate graph, so custom data needs a matching accessible title/description; several label defaults are API-specific. Data line is straight-segment interpolation and x-domain/bounds are not normalized or validated. Static chart alone should not carry critical value data.
- **Flozio fit:** Small chart/incident summary illustration with actual data, accurate title/labels and an accessible textual summary.
- **Search tags:** ui, example, chart, svg, error-rate, static, data-points, highlighted-region, dashboard.

## tabs-illustration-vercel
- **Appearance/use:** Editorial ìGenerate anythingî feature section: left title and three stacked Text/Image/Video buttons with descriptions, right custom chat/demo panel that changes by tab. Vercel-inspired white/dark surface.
- **Motion/trigger:** Tabs auto-advance every 6s with a countdown/progress ring/bar; manual selection resets cycle. Panel remount key restarts content. Text streams 2 chars per 16ms; image panel has 8s progress; video-like panel has animated bars/clock; decorative SVG path glows and transitions animate.
- **API/dependencies:** Default export `GenerateAnything({title, features})`; feature shape `{id,title,description,badge?}`. Internal panels/content hard-coded to three IDs (text/image/video), custom inline SVG and CSS, no third-party dependency.
- **Flavor/example comparison:** Registry demo is a thin wrapper around default export. Core has one responsive? hand-authored fixed horizontal presentation and three internal feature panels, not generic arbitrary content despite `features` prop.
- **Limits/accessibility:** Custom feature IDs can produce blank panel because renderer switches only known IDs; empty list breaks auto-advance. Interactive tab buttons need accessibility/keyboard semantics inspection at integration; continuous timers/RAF and streaming have no reduced-motion or pause-on-hover. Fixed row layout/large paddings may overflow on narrow containers. Copy speaks as Vercel, not Flozio.
- **Flozio fit:** Feature tabs with one visual per actual workflow, modified to honor reduced motion, pause/resume and robust custom feature content; replace all Vercel copy/logos.
- **Search tags:** ui, example, feature-tabs, autoplay, progress-indicator, streaming-text, illustration-panels, custom-features-limited, reduced-motion-needed.

## circuit-board
- **Appearance/use:** Wide dark/light-responsive circuit-board hero illustration: parallel blue and orange traces converge on a raised central CPU labeled ìPowered Byî; below are three external-link cards for React, Turbopack and SWC.
- **Motion/trigger:** SVG gradient traces sweep via repeating `animateTransform`; particles travel trace paths and pulse. Card group uses Motion stagger/fade-up, individual card glows pulse every 4s. No user trigger.
- **API/dependencies:** `CircuitBoard()` has no props. `useId` scopes SVG gradients. Motion, lucide-react ArrowUpRight; SVG SMIL and inline keyframes.
- **Flavor/example comparison:** Demo centers the complete one-layout illustration; cards are fixed external links/claims, no customizable content API.
- **Limits/accessibility:** Continuous decorative motion lacks reduced-motion handling. CPU text is aria-hidden while SVG is labeled; three live external links/tech claims should be replaced with accurate Flozio details. SMIL support/performance is browser-dependent; width scales within max 891px.
- **Flozio fit:** Decorative workflow/technology convergence motif, only after replacing the fixed stack with actual Flozio architecture and adding a motion-safe state.
- **Search tags:** ui, example, circuit-board, animated-svg, data-pulses, chip, technology-cards, external-links, reduced-motion-needed.

## fluid-ai-workloads
- **Appearance/use:** Static 448◊195 SVG diagram: a browser-like prompt/request card feeds a central Cult logo node and four colored horizontal workload/output streams; resembles the sibling FluidRendering composition but with AI workload rows.
- **Motion/trigger:** Static geometry and lines; no handlers, animation or auto-play.
- **API/dependencies:** Dimensions (demo uses 400◊200), colors for cards/bubbles/logo/four flows/connector/dots; React SVG and local `cn`; internally creates shadow/clip IDs. No extra package.
- **Flavor/example comparison:** Paired demo centers the SVG in a card container, clips overflow and sets width/height; no alternate mode.
- **Limits/accessibility:** Source labels/brand concept tie it to AI workloads/Cult; replace icons and meanings before reuse. A diagram title/accessible text should explain the relationship if informative; no live data behavior despite ìworkloadsî name.
- **Flozio fit:** Static map of real workflow inputs branching into Flozio processing states or outputs, clearly separate from live operational telemetry.
- **Search tags:** ui, example, svg, ai-workload-diagram, flow, static, theme-colors, custom-flow-colors.

## security-checkpoint
- **Appearance/use:** Fixed 444◊200 browser-verification scene: centered rounded Vercel/security card over six horizontal rails; blue rails draw in while red rails sweep/terminate at card boundary, suggesting a security challenge.
- **Motion/trigger:** Mount sets `mounted=true`; blue rail widths expand over 1s with stagger. Red line components measure/animate toward card edges; window resize remeasures. No user trigger.
- **API/dependencies:** title/subtitle/message and custom `{id,color:'blue'|'red'}` line records; exported line layers and card subcomponents permit composition. React hooks and local `cn` only.
- **Flavor/example comparison:** Demo simply centers defaults; source exposes alternate copy/line sequence but no status or response controls. Default says Vercel Security Checkpoint.
- **Limits/accessibility:** Brand/verification language can imply a real security check when purely decorative; label as example or adapt honestly. Fixed 200px scene and card may need responsive scaling. Resize listener cleaned up; no reduced-motion mode. Red/blue cues are color-dependent.
- **Flozio fit:** Security/status illustration only if representing a genuine Flozio security step; otherwise adapt line/card metaphor to a real product transition and reduce motion as needed.
- **Search tags:** ui, example, security-illustration, scan-lines, mount-animation, resize-measure, static-card-copy, reduced-motion-needed.

## merging-bubbles
- **Appearance/use:** Static SVG two overlapping circles joined by a narrow bridge, with centered plus and optional left/right icons; muted fill, layered outline/glow. Four fixed sizes xs/sm/md/lg.
- **Motion/trigger:** Despite the name, the default source has no motion or interaction; it depicts merged/converging bubbles in a fixed shape.
- **API/dependencies:** Size, className, optional startIcon/endIcon, showPlus; exports Next/Vercel marks too. React `useId` for logo gradient IDs and `cn`.
- **Flavor/example comparison:** Demo supplies source's fixed pair (Next + Vercel) and exposes no controls; component API accepts alternative icons and hides plus.
- **Limits/accessibility:** Thematic default logos should not suggest actual Flozio integration. SVG has no accessible title/role in shown component; provide a label or hide decorative graphic. Absolute icon placements depend on viewBox scaling.
- **Flozio fit:** Static visual for two real inputs/services merging into one workflow, with accurate labels outside the image.
- **Search tags:** ui, example, svg, merge-diagram, static, plus-sign, size-variants, custom-icons.

## ai-blob-warp
- **Appearance/use:** Circular 32px avatar-like clipped Warp shader in pink/purple/cyan/blue checks, with a slight animated scale/tilt pulse; intended as AI avatar/status embellishment.
- **Motion/trigger:** Motion pulse repeats over 5.2s and shader speed is 1 only when =20% in view and reduced motion is not requested; offscreen/reduced-motion sets shader speed 0 and transform rests.
- **API/dependencies:** `AiBlobWarpAvatar` forwarded div ref/props/className and merged `warpProps` (className separated, custom speed retained as base). Paper Warp shader and Motion's `useInView`/`useReducedMotion`.
- **Flavor/example comparison:** Paired demo shows a row/avatar-context example; one component flavor with configurable shader params.
- **Limits/accessibility:** Component is aria-hidden visual; pair with a real textual/status label. `useReducedMotion` pauses shader, though Motion transition repeat array resolves to resting transforms; WebGL package still required. Default size is only 32px, and enlarged use needs explicit class.
- **Flozio fit:** Small decorative AI/assistant activity avatar, paired with truthful accessible state; pause/fallback behavior is already source-built.
- **Search tags:** ui, example, avatar, warp-shader, in-view, reduced-motion, paused-offscreen, aria-hidden, motion.

## folded-card
- **Appearance/use:** Compound card with clipped, angular folded top-right corner, layered paper-like fold, fine border and preview/footer areas. Demo preview draws a gridded chat exchange with user/AI icons, prompt bar and ìChatbot / Next.jsî description.
- **Motion/trigger:** Static clip-path/fold details; clickable `FoldedCardLink` adds a subtle shadow on hover. No scripted animation.
- **API/dependencies:** `FoldedCard`, `FoldedCardLink`, fold/border/preview/grid/footer/heading/title/badge/description and chat-tail SVG. Grid rows/columns (default 4◊4), link href, chat-tail side/light, native div/link props. Next Link and local `cn`; example additionally Lucide arrow.
- **Flavor/example comparison:** Showcase uses one card with grid overlay, bilateral message bubble tails and CTA; compound parts can be independently arranged. No alternate skin listed.
- **Limits/accessibility:** `clip-path: polygon` requires modern CSS; card max-width defaults 24rem. Link is semantic but interior preview is illustrative rather than an actual chat. SVG details are decorative. Corner/fold geometry is fixed regardless of dimension.
- **Flozio fit:** Feature/article card with folded-paper corner and a compact process preview; use real Flozio workflow content and ensure links are genuine.
- **Search tags:** ui, example, folded-corner, card, clip-path, paper, grid-preview, compound, static.

## shadow-card
- **Appearance/use:** Composable poster/marketing card system: dark/picture backdrop, glow layers, L-shaped bevel/extrusion, optional 10◊10 pastel pixel-gradient field, vertically set text and anchored footer.
- **Motion/trigger:** Source primitives are static styled layers; no hover or JS animation on their own. Integrator chooses backdrop/gradient/colors/content.
- **API/dependencies:** Root `ShadowCard` supports `asChild` via Radix Slot; Backdrop, Glow, Bevel, PixelGradient (row-major color matrix, default pastel 10◊10), VerticalText and Footer. Radix Slot plus `cn`.
- **Flavor/example comparison:** Demo presents two fixed compositions side-by-side: an art-directed gradient/vertical-copy poster and a two-part pixel-gradient/editorial card. These are composition examples, not props-driven variants.
- **Limits/accessibility:** No responsive card sizes built in; demo uses fixed 280◊420 cards and baked-in fictional design brand/copy. Pixel gradient renders each color as DOM cell; large user matrices add nodes. `asChild` root relies on child semantics.
- **Flozio fit:** Editorial case-study/feature poster for a real Flozio workflow; adapt dimensions for mobile and use exact product claims.
- **Search tags:** ui, example, marketing-card, bevel, extrusion, glow, pixel-gradient, vertical-type, composition.

## organic-card
- **Appearance/use:** Composable editorial card with stone/surface fill, optional linked root, image, eyebrow, title, body, irregular organic SVG band and bottom CTA. Root max width 617px.
- **Motion/trigger:** Child image/eyebrow/title/description/footer elements fade-up on mount with 150ñ350ms stagger via CSS utility classes; organic band reshapes on parent hover over 300ms. No explicit JS state.
- **API/dependencies:** Root accepts href (link) or div and shared `backgroundColor`; Body/Image/Eyebrow/Title/Description/Band/Footer/Label/Icon slots. Next Image/Link, Lucide ArrowRight, local `cn`; animation utilities must exist in app.
- **Flavor/example comparison:** Demo builds a linked North product-update article, uses external Unsplash image, hard-coded editorial copy, and disables entrance animation with `animate-none opacity-100`; band/hover remain.
- **Limits/accessibility:** Correct root semantics depend on providing href only when clickable; avoid nested interactive elements inside linked card. Component image defaults to generic alt, so set meaningful alt or empty decorative alt. CSS path interpolation/animation utility support required. Default content is not Flozio evidence.
- **Flozio fit:** Product-update or feature story card; use accessible image alt, actual update and functional link.
- **Search tags:** ui, example, editorial-card, organic-band, hover-morph, staggered-entrance, image, linked-card.

## organic-card-small
- **Appearance/use:** Compact article card with photo and category/date/title, warm stone surface, sculpted footer cut-out and arrow. Parent link labeled by title.
- **Motion/trigger:** Hover or keyboard focus activates the cut-out morph, shadow/image scale and arrow shift; tap scales card. Motion's reduced-motion preference disables tap/hover scaling and switches path morph to a short 120ms transition.
- **API/dependencies:** Required image/category/date/title, optional alt/href/surfaceColor/className. Motion, Next Image, Lucide ArrowRight, local `cn`; `useId` ties `aria-labelledby` to title.
- **Flavor/example comparison:** Demo has one external-image engineering article with placeholder `href="#"`; no size variants beyond responsive image height.
- **Limits/accessibility:** Link keyboard focus triggers active state. `imageAlt` defaults to ìCard imageî rather than tailored text. Surface body uses fixed stone color despite `surfaceColor` applying to cutout band; custom colors may mismatch. Reduced motion shortens rather than fully removes path movement.
- **Flozio fit:** Clickable product-story/update card with accurate content, app palette and valid destination.
- **Search tags:** ui, example, article-card, organic-cutout, hover-focus, path-morph, reduced-motion, link.

## organic-button
- **Appearance/use:** Anchor-based CTA composed from fixed SVG curved end caps and sloped cut-outs; main pill label with an adjacent icon bay. Hover opens up icon-side spacing and rotates/scales default arrow.
- **Motion/trigger:** Hover-driven CSS padding and icon transform; active press scales to .96. Animation speed variants set 300/400/500ms CSS variable.
- **API/dependencies:** Label, href, optional icon/asChild/class; size sm/md/lg; color primary/secondary/dither/toggleOff; speed slow/normal/fast. External URLs automatically use `_blank` plus `noopener noreferrer`. Radix Slot, CVA, Lucide arrow, `cn`.
- **Flavor/example comparison:** Demo shows default, three size settings and primary/secondary colors; custom dither/toggleOff colors are source-only variants.
- **Limits/accessibility:** Always anchor semantics; no disabled state though forwarded class mentions disabled. `asChild` should receive a link-compatible child and href is expected. Fixed end-cap proportions/whitespace label may be too wide on mobile. No reduced-motion override for hover/active transitions.
- **Flozio fit:** Primary CTA or pill-like filter control when the custom silhouette matches the Flozio visual language; use real href and reduced-motion CSS.
- **Search tags:** ui, example, CTA, organic-shape, anchor, size-variants, color-variants, hover-motion, external-link.

## fluted-glass
- **Appearance/use:** Thin wrapper over Paper Design FlutedGlass shader, producing ribbed, streaked refraction/distortion over a supplied image; defaults to flowers, line pattern, prism distortion, cover fit, transparent back and restrained shadows/highlights.
- **Motion/trigger:** Passes shader settings straight through; wrapper adds no interaction or timer. Visual behavior beyond the shader API is external to pinned source.
- **API/dependencies:** Exports `FlutedGlass`, defaults object and upstream `FlutedGlassProps`. Paper Design shader package plus `cn`. Demo controls image, custom URL, preset, line/distortion shape, fit, colors, distortion/size/shadow/highlights/angle/edges/blur/stretch/shift/grain/margin with reset.
- **Flavor/example comparison:** Demo uses five sample photos, package-provided presets and parameter sliders; root wrapper merges user props after defaults, so every prop can override defaults.
- **Limits/accessibility:** Needs shader/WebGL package and image access; demo uses remote Paper/Unsplash URLs. Image meaning is visual-only; provide nearby text if informative. No local motion/pause/reduced-motion controls in wrapper; shader speed behavior is delegated upstream.
- **Flozio fit:** Glass-like product screenshot/photo treatment where image distortion serves a visual purpose; supply owned/licensed image and a low-motion/static fallback.
- **Search tags:** ui, example, image-shader, fluted-glass, refraction, distortion, presets, sliders, external-image.

## speech-bubble
- **Appearance/use:** Rounded high-contrast text bubble with an asymmetrical lower-right SVG tail; optional block cursor after heading text, suggesting a typed quote/chat prompt.
- **Motion/trigger:** Cursor pulses continuously via `animate-pulse`; no user trigger. Cursor is hidden below md breakpoint.
- **API/dependencies:** Convenience `SpeechBubble(children, showCursor=true)` plus Root/Body/Tail/Text/Cursor primitives accepting native element props/classes. Tail fill references foreground. Local `cn` only.
- **Flavor/example comparison:** Demo shows default cursor and no-cursor variant. No typing state; text is immediate.
- **Limits/accessibility:** Text primitive is an `h1`, so multiple bubbles can create incorrect heading hierarchy unless changed through the lower-level Text slot. Tail/cursor are decorative; no reduced-motion suppression for pulse. Mobile breakpoint hides cursor.
- **Flozio fit:** Short user/system message or hero statement; use a semantically appropriate heading/paragraph slot and disable/decorrelate cursor motion as needed.
- **Search tags:** ui, example, speech-bubble, chat, pulsing-cursor, heading-slot, responsive, static-text.

## apple-iphone-17-pro
- **Appearance/use:** CSS phone mockup with titanium frame, black bezel, screen, status bar, Dynamic Island, side controls and home indicator. Frame colors graphite/silver/gold/blue; Island has five size presets with spring morph and custom content when expanded.
- **Motion/trigger:** Tap island toggles default?expanded unless callback provided; screen click also falls through to island toggle unless `onScreenTap` is set. Island morphs via Motion spring; inner content crossfades/scales. No automatic device animation.
- **API/dependencies:** Children screen, island size/content, frame color, show/hide status/home indicator, time/battery/signal, island/screen callbacks and class. Motion, lucide icons and `cn`.
- **Flavor/example comparison:** Demo cycles default/expanded/large/ultra on island callback, displays screen content and chooses graphite/gold/blue (silver source option omitted); status/time shown at 9:41/94%/2 bars.
- **Limits/accessibility:** Mock is decorative, not a usable device; when no `onScreenTap`, screen area has pointer click but no keyboard role/action, island clickable div also lacks button semantics/label. Prop-to-state sync occurs only when callback exists and does set state during render. Frame height caps at `min(700px,85vh)`; device proportions remain tall.
- **Flozio fit:** Device-frame showcase for a real mobile Flozio screen; provide valid interactive semantics for island controls and ensure screen content fits viewport.
- **Search tags:** ui, example, device-mockup, phone-frame, dynamic-island, spring-morph, frame-colors, screen-content.

## apple-keyboard
- **Appearance/use:** Static silver Apple-style compact keyboard illustration with function/media row, Touch ID, number row, QWERTY rows, modifiers, arrows and wide spacebar; key caps depress visually on pointer press.
- **Motion/trigger:** Each key is a `<button>` with CSS `:active` scale/deeper shading for 75ms transition; no key values/handlers or keyboard events. Press feedback only.
- **API/dependencies:** `AppleKeyboard()` has no public props. Internal Key supports key width unit, symbol/secondary label/icon/corner classes; Tabler icons and local `cn`.
- **Flavor/example comparison:** Demo centers the one keyboard mockup without controls; no layout/color variants.
- **Limits/accessibility:** Each decorative key is focusable and exposed as an unlabeled/partially labeled button but performs no action, creating many meaningless tab stops. Some key glyphs are visible labels, icon keys may lack accessible name. Better render as a single labeled decorative figure unless functional key input is intended. Responsively scales key widths at breakpoints.
- **Flozio fit:** Product/shortcut explainer mock only; if decorative, mark whole keyboard hidden from assistive tech and remove inert buttons; if interactive, wire key behavior and labels.
- **Search tags:** ui, example, keyboard-illustration, static-device, press-state, inert-buttons, shortcut-visual, responsive.

## apple-watch-ultra
- **Appearance/use:** Detailed Apple Watch Ultra face/hardware mock with orange action button, ridged crown, rugged case/band, analog compass ring, digital clock/weather and four small UV/temperature/compass/altitude complications.
- **Motion/trigger:** Crown click rotates compass by 15∞; action button flashes briefly; clicking a complication crossfades its detail into the center for 2s. Motion layout spring morphs; reduced-motion preference shortens spring to 0.01s. No ticking clock.
- **API/dependencies:** No public props; all internal sample data. `useReducedMotion`, AnimatePresence/LayoutGroup/Motion, lucide Compass/Mountain/Sun/Thermometer, `cn`.
- **Flavor/example comparison:** Demo only centers the component. Four complications and two hardware controls are internally interactive; source includes no customization API.
- **Limits/accessibility:** Outer shell is a clickable div, crown/complications need explicit button semantics/names and keyboard support; action/crown timeout not consistently cleaned up. Fixed informational sample readings are fictional. Reduced motion addressed for layout transitions but 2s detail hold remains.
- **Flozio fit:** Decorative compact operational/status widget only if wired to real data; convert clickable targets to accessible controls and clearly label illustrative values.
- **Search tags:** ui, example, watch-mockup, complications, compass, press-interactions, spring-morph, reduced-motion-partial, hardcoded-data.

## mac-screen
- **Appearance/use:** Static original Macintosh hardware frame with an image/GIF composited into the screen window; responsive overlay coordinates are percentages of the supplied frame asset.
- **Motion/trigger:** Any motion comes from the supplied GIF/image; no component-controlled animation.
- **API/dependencies:** `gifUrl` and screen `alt`. Depends on `/component-frames/apple-computer-img.png` and an external GIF by default; no package dependency.
- **Flavor/example comparison:** Demo uses default Giphy URL and centers the machine. Only custom media URL/alt are configurable.
- **Limits/accessibility:** Fixed public asset path must be carried with component; machine image has fixed descriptive alt and overlay media has caller alt. Remote Giphy dependency can fail or be blocked; responsive proportions rely on correct base image dimensions. GIF has no pause/reduced-motion option.
- **Flozio fit:** Retro product screenshot/animation frame for a deliberately nostalgic section; host approved media locally and provide reduced-motion still.
- **Search tags:** ui, example, device-frame, retro-mac, image-overlay, gif, responsive-percent-position, external-asset.

## apple-pro-display-xdr
- **Appearance/use:** Tall aluminum Apple Studio/Pro Display frame around one of four fake screen modes: color-grading UI, local wallpaper asset, photo-editing UI or abstract gradient. Includes camera/light, stand/base, macOS dock and app tooltip treatments.
- **Motion/trigger:** Dock selection and screen tap cycle among built-in screens; selected screen/glow changes. Hover on camera area shows camera hot/recording LED briefly; dock icons animate with Motion and tooltips. Reduced-motion preference is read for component motion.
- **API/dependencies:** `className`, custom `screenContent` replacing modes, `initialMode` (grading/wallpaper/photo/gradient); updates initial mode when prop changes. Motion, Tabler icons, Base UI Tooltip from registry, `cn`, local product image.
- **Flavor/example comparison:** Registry demo is simply the device; default begins on wallpaper. Source-only screen modes and custom-content override are available, but no demo controls.
- **Limits/accessibility:** Large 1,071-line fixed device scene; branded Apple hardware and fake software UI should not be presented as Flozio product or actual Apple integrations. Dock needs keyboard/focus semantics; screen click cycles only when built-in modes are active. Requires `/product-images/apple-wallpaper.jpg` and tooltip registry dependency.
- **Flozio fit:** Large-frame product visual for a real Flozio screen; replace wallpaper/modes and labels, or use custom screen content to avoid passing off fake interface as shipped UI.
- **Search tags:** ui, example, monitor-mockup, dock, screen-modes, tooltip, custom-content, local-image-asset, motion.

## marketing-hero-analytics
- **Appearance/use:** Vercel-style analytics hero: left oversized headline and two CTA pills; right/behind them a green-to-orange visitor line chart over technical grid, mouse hover crosshair/tooltip, floating live-log panel and top-referrer list. Grain-like precise data-dashboard aesthetic.
- **Motion/trigger:** Mount reveals grid/chart/copy, then timed log/referrer rows appear; hover across chart selects data point and moves vertical guide/tooltip. No periodic changing data or network activity.
- **API/dependencies:** Section accepts chart data, sources, logs, timestamp and copy/CTA labels; exports reusable chart, grid, tooltip, app logs/top sources/copy/visual and vendor icon helpers. React only, CSS/inline SVG, `cn`.
- **Flavor/example comparison:** Demo is a centered default hero only. Data can be replaced via props; defaults are hard-coded Vercel-style visitor numbers, sources and API logs.
- **Limits/accessibility:** Visual sample numbers/traffic logs are not live metrics or Flozio proof; CTA buttons have no navigation or handlers. Hover chart behavior lacks keyboard equivalent; data line has title but dynamic tooltip state may be inaccessible. Layout uses absolute overlays and min heights and may need mobile redesign. Reveal is timed and no reduced-motion mode.
- **Flozio fit:** High-quality product analytics hero template once connected to actual Flozio metrics or labeled as illustrative; wire CTAs and provide accessible non-hover chart summary.
- **Search tags:** ui, example, analytics-hero, dashboard-chart, hover-crosshair, floating-panels, logs, static-sample-data, responsive-redesign-needed.

## marketing-feature-code
- **Appearance/use:** Marketing section for network policies: centered eyebrow/title/body, four icon-led benefits beside a syntax-highlighted code panel with top-right copy button. Responsive stacks to one column.
- **Motion/trigger:** Copy button writes predefined snippet to clipboard, swaps Copy?Check for 1.8s; otherwise static. CSS hover/press treatments on copy control.
- **API/dependencies:** `NetworkPolicySection({features?})` accepts feature records `{icon,title,description}`; all other section content and code snippet are hard-coded. Lucide icons and local `cn`.
- **Flavor/example comparison:** Demo renders only default content. Caller can change features, but cannot replace headline/description/snippet through public API.
- **Limits/accessibility:** Clipboard access may be unavailable outside secure/permission contexts; timeout is not cleared on unmount. Default sample claims network isolation/credential brokering and code is Vercel sandbox-oriented; must not be reused as Flozio functionality. Code wrapping is present.
- **Flozio fit:** Feature explanation plus copyable real API snippet, but first expose copy/title/description/snippet as props and use confirmed Flozio API/security claims.
- **Search tags:** ui, example, marketing-section, code-sample, clipboard-copy, feature-list, responsive, hardcoded-security-copy.

## feature-sticky-section
- **Appearance/use:** Sticky side navigation synchronized to tall content panels by IntersectionObserver; trigger click smoothly scrolls to indexed panel. Generic compound primitives plus included styled OSS showcase composition (sidebar, split panels and images).
- **Motion/trigger:** Active index tracks highest visible intersection ratio across panels; click selects and scrolls, temporarily suppressing observer updates for 800ms. No reveal animation in generic primitives; showcase changes active opacity/grayscale.
- **API/dependencies:** Controlled/default index and callback, `asChild` root/list/item/trigger/content/panel, wrapper. `OSSSection({projects})` uses prebuilt project records. Radix Slot, controllable state, Next Image, `cn`.
- **Flavor/example comparison:** Registry demo is intentionally generic three-panel Overview/Details/Summary with sticky nav; source also ships a ready-made Vite/Vitest/Rolldown/Oxc OSS showcase with sticky project sidebar and image cards.
- **Limits/accessibility:** Requires IntersectionObserver and `scrollIntoView`; fixed 800ms click lock can desynchronize for long scrolls/reduced motion. `ratioMap` may retain stale ratios for nonintersecting panels. Trigger is a button with `aria-current` but no tab/listbox semantics. Default OSS showcase embeds stars/contributor claims and remote/local image paths; verify before reuse.
- **Flozio fit:** Long workflow/features story with clickable sticky index and genuinely aligned panels; prefer native reduced-motion scroll and robust active-panel semantics.
- **Search tags:** ui, example, sticky-navigation, scrollspy, intersection-observer, controlled-state, compound, oss-showcase, scroll-lock-timing.

## analytics-chart
- **Appearance/use:** Compact line-chart card with date/value axes, gradient stroke, softly filled underlay and tooltip cards at pinned points; additional tooltip appears near pointer-selected sample. Direct SVG chart with responsive viewBox.
- **Motion/trigger:** Mount draws line by stroke-dashoffset and staggers grid/points; hover snaps to nearest point within 48px and updates tooltip. ResizeObserver updates chart geometry.
- **API/dependencies:** Data `{date,label,value}`, gradient stops, dot overrides, grid count, height, pinned tooltip indices and unit label. Exposes tooltip/chart parts and format helpers; React hooks/ResizeObserver/`cn` only.
- **Flavor/example comparison:** Demo switches among ecommerce clicks, signups and revenue datasets/colors, remounting chart to replay entrance. All three are sample data; tabs are buttons.
- **Limits/accessibility:** SVG has role=img/name, but mouse-only hover has no keyboard equivalent and interactive datapoints are not semantic controls. Empty data and `gridLines=1` need guardrails; ResizeObserver needed. No reduced-motion option for 1s draw. Demo uses viewport-height stage and fake metrics.
- **Flozio fit:** Compact KPI trend chart using actual Flozio values and a text equivalent; add keyboard selection and reduced-motion/static draw.
- **Search tags:** ui, example, analytics, line-chart, gradient, tooltip, hover, animated-draw, resize-observer, sample-data.

## kanban-board
- **Appearance/use:** Export is a reusable Kanban `Column` plus card/status/tag data types, not a complete data-owning board. Columns have status icon/count, tags, assignee avatar/date cards, drop target and animated insertion/removal.
- **Motion/trigger:** Native HTML drag events move card across columns; Motion layout animates reflow, card entrance/exit and drag-over highlight. Reduced-motion only removes stagger delay; card hover/tap and layout animation remain.
- **API/dependencies:** `Column({column,onDrop,dragState,setDragState})`, typed `ColumnData/CardData/CardTag/Assignee/DragState`, status/tag enums and spring. Motion and `cn`.
- **Flavor/example comparison:** Demo owns 3 local columns and 6 sample marketing tasks; moving between columns appends to end. No persistence or same-column reorder.
- **Limits/accessibility:** Drag-only movement has no keyboard alternative or live status announcement. Drop-leave timer cleanup missing; status data and demo people/dates are illustrative. Root board behavior/data updates are consumer responsibility.
- **Flozio fit:** Real task board with persistence, keyboard move actions, live-region feedback, and custom status/tag data; use column primitive as visual base.
- **Search tags:** ui, example, kanban-column, drag-and-drop, motion-layout, local-state-demo, no-keyboard-drag, sample-tasks.

## agent-suggest-card-stack
- **Appearance/use:** Static 400◊200-ish SVG illustration of two stacked AI suggestion cards: Vercel agent badges, titles, progress/success/error meters, eye icon and ìcommit/applyî button. Palette/header/labels/data are customizable.
- **Motion/trigger:** No state, click or animation; statuses are encoded by supplied progress/status colors in drawn bars.
- **API/dependencies:** SVG dimensions, palette, header/title/badge, suggestions `{id,title,progress,status,mixedProgress}`, button label, custom logo node. React SVG and `cn` only.
- **Flavor/example comparison:** Demo sets 320◊220, three suggestion records (success 100, mixed 65 with 2/1, error 0), Suggestions/3 and Apply. SVG illustrates first two card rows; third does not create a third visible card.
- **Limits/accessibility:** ìCommit/Applyî is decorative SVG, not a functional button; progress values are not necessarily clamped. Accessible title/description missing; text may scale poorly at small widths. Does not run or judge agent work despite status-like graphic.
- **Flozio fit:** Static representation of actual review suggestions only if connected to a real task/action; make apply interactive and explain the visual as illustrative otherwise.
- **Search tags:** ui, example, agent-suggestions, svg, progress-bars, mixed-status, static-illustration, nonfunctional-apply.

## collab-avatar
- **Appearance/use:** Small circular initials avatar with a translucent highlight, tinted fill, thin color border and restrained ring/shadow.
- **Motion/trigger:** On mount fades/scales from .92 to 1 over 220ms; `useReducedMotion` removes entrance duration.
- **API/dependencies:** Required `name`/color hex, optional pixel size (24 default) and class. Derives up to two initials; Motion and `cn`.
- **Flavor/example comparison:** Demo shows four named colors at 32px and a 24/40/56px size comparison. Names are sample collaborators.
- **Limits/accessibility:** Uses `role=img`, aria-label and title; invalid CSS color may break tints built by appending alpha hex. Single-word names use first two letters, multi-word uses first initials. No image/avatar URL support.
- **Flozio fit:** Lightweight named collaborator identity where initials are sufficient; use trusted name/color and provide stable color assignment.
- **Search tags:** ui, example, avatar, initials, color, mount-animation, reduced-motion, accessible-label, size-variant.

## collab-toolbar
- **Appearance/use:** Compact floating pill toolbar on a white/dark rounded surface, with grouped 16px monochrome device/browser/chat/inbox/toggle/layer/upload/menu icons, thin separators, or overlapping 24px collaborator photos.
- **Motion/trigger:** No animated motion. Icon buttons only change color/background on hover; avatar groups are static. Toolbar actions have no handlers in this source.
- **API/dependencies:** `groups: (IconKey[] | "avatars")[]` required; `avatars` optional `{name,color?,imageUrl?}[]`. Exports icon/divider primitives and icon map. Uses inline SVG only. Avatar fallback requests `i.pravatar.cc` by name; supplied `color` is not consumed.
- **Flavor/example comparison:** Paired demo shows toolbar groups for editing controls and a three-person stack. Only the one layout is shown; icons list and group arrangement are configurable. All buttons remain inert in demo/source.
- **Limits/accessibility:** Icon-only buttons have readable `aria-label` but labels are raw icon keys; wire actual functions and domain labels. Avatar images depend on a remote service unless `imageUrl` supplied. Repeated string group keys may collide; divider detection compares values, so repeated `"avatars"` groups do not divide as intended.
- **Flozio fit:** Candidate for a real collaboration/record-detail command bar only when each action is wired; reject as fake collaboration decoration without actual collaborator data/actions.
- **Search tags:** ui, example, collaboration-toolbar, grouped-actions, collaborator-avatars, icon-buttons, static, remote-avatar, inert-demo.

## halo-dropzone
- **Appearance/use:** Large rounded frosted upload surface with animated multicolor rim/blobs, dotted/animated border trail, upload prompt, format hint, then success copy and optional image thumbnails/file-type SVG badges. Exports upload rows/list, file-key/size helpers, file-kind inference and placeholder art alongside `HaloDropzone`.
- **Motion/trigger:** Drag enter/leave/drop updates active rim; hover/focus emphasizes rim; choosing or dropping files calls `onFiles`, sets success, then clears uploaded files and success after `successResetMs` (default 2400ms; `0` keeps it). Crossfades are 200ms; trail loops 5250ms while hovered/focused/dragging. Reduced motion shortens crossfade and suppresses moving trail. Demo adds a separate fake queue whose progress rises on a 95ms interval with random increments; that is demo-only simulation, not upload/network logic.
- **API/dependencies:** `accept`, `multiple=false`, `disabled=false`, `translucent=true`, `onFiles(File[])`, `successResetMs`, idle/success labels, idle icon, `formatHint`, `showSuccessThumbnails=true`. Uses Motion, lucide, `cn`, local inline Office/PDF/Markdown/JSON/CSS/HTML SVGs and browser `File`/Object URLs; URLs are revoked on replacement/unmount. File rows accept queued file/progress/done and removal callback.
- **Flavor/example comparison:** Demo enables multiple images/docs, hides inside thumbnails, keeps success 4s and renders separate queue rows. Component itself only selects and emits files; it does not upload, validate size/type, or calculate progress. `accept` constrains picker UI but drop path forwards all dropped files.
- **Limits/accessibility:** Supports pointer drag/drop and Enter/Space activation through focusable label; announces selected file names through label. The hint says ‚Äúup to 10MB‚Äù by default, but no size enforcement exists. Caller must implement validation, upload, errors, server handling, and truthful progress. Object URL preview only for image MIME types; file-kind inference additionally uses extension.
- **Flozio fit:** Strong candidate for an actual document/image intake workflow if connected to a real upload and explicit validation/errors; never show the demo's simulated percentage as real progress.
- **Search tags:** ui, example, upload-dropzone, drag-drop, file-picker, animated-rim, success-state, thumbnails, file-type-icons, fake-progress-demo, validation-needed.

## halo-search
- **Appearance/use:** Full-width pill search field with layered animated pink/violet/cyan/blue blurred gradient rims, optional translucent frosted surface, trailing clear/loading control and small shader-warp orb avatar. While loading, it hides the query and staggers a loading phrase; on full clear, the old query ghosts out with a blur/clip deletion treatment.
- **Motion/trigger:** Gradient blobs loop continuously (idle loops 4‚Äì6s; deletion swaps warmer 1.65‚Äì2.35s loops). Focus/translucency changes opacity. Input activity drives a 420ms typing-burst orb speed; loading speeds orb and replays staggered text on each loading transition. Clearing by keyboard or trailing X plays per-character reveal/deletion then tears down roughly after sweep/glyph duration plus 160ms; reduced motion bypasses the deletion overlay and supplies reduced transitions. The shader orb animates only in view and when motion is allowed.
- **API/dependencies:** Extends native input props with `onClear`, `blobTranslucent=false`, `isLoading=false`, `loadingText="Searching‚Ä¶"`, stagger and glyph duration controls; controlled via `value`+`onChange`, otherwise internal text. Also exports `DeletedTextBlurReveal` and `AiBlobWarpAvatar` APIs. Requires Motion and `@paper-design/shaders-react` shader (`Warp`) plus `cn`.
- **Flavor/example comparison:** Paired demo controls a controlled query, fakes a 4.8s search on nonempty Enter, resets that timer on clear, and toggles frosted fill. The demo's request lifecycle is illustrative only; consumer owns real search and loading state.
- **Limits/accessibility:** Native input semantics are inherited, but caller should supply an accessible name. Clear control has clear action semantics. Continuous decorative gradient motion is not visibly tied to search state; reduced-motion branch matters. Shader package/WebGL availability adds weight/compatibility considerations. Don't promise search results from the input itself.
- **Flozio fit:** Conditional candidate for an actual project/document search with connected results; visual language can work in a command/search surface, but animated shader and gradients may be too expressive for the current restrained homepage.
- **Search tags:** ui, example, search-input, animated-gradient, frosted-glass, loading-state, animated-placeholder, deletion-effect, shader-avatar, reduced-motion, controlled-input.

## globe
- **Appearance/use:** Source file contains a COBE WebGL globe with glowing dots, optional great-circle arcs and anchored DOM labels, plus hero composition with headline, orbiting text, scanline center title, and entrance text. Dataset helpers define 13 named showcase sets: globe hero, CDN, stickers, labels, satellites, polaroids, live badge, flights, interactive, analytics, pulse, weather and bars; markers/arcs/configs differ by set. `MarketingHeroGlobe` is a second exported hero composition.
- **Motion/trigger:** Default showcase rotates continuously with `requestAnimationFrame`, only while in viewport; reduced-motion stops automatic rotation but keeps drawing. Pointer drag pauses auto-spin, changes phi/theta, then applies damped inertial velocity and clamps/springs theta to ¬±0.4. Pointer enter/leave adjusts speed. Canvas cleanup cancels RAF and destroys COBE. Text reveals on mount with Motion and reduces/omits entrance animation under reduced motion. Demo is a duplicate of the default globe implementation and shows anchored labels for default markers/arcs.
- **API/dependencies:** `DefaultShowcaseGlobe` accepts class, `globeSize=520`, center title, orbit phrase and `hideCenterTitle`; `MarketingHeroGlobe` accepts heading/subtitle, accessible title, orbit phrase, size and eyebrow control. Showcase data/config getters are exported. Depends on `cobe`, Motion, `next-themes`, CSS theme variables and browser WebGL/canvas APIs.
- **Flavor/example comparison:** Dataset helpers cover 13 data/color presets, but the paired registry demo renders only `default`; don't count the data presets as 13 independently demonstrated component variants. The named `MarketingHeroGlobe` changes composition/content; no paired demo controls or showcases the whole preset set.
- **Limits/accessibility:** Source infers visuals from canvas and hard-coded illustrative geographic/sample markers; no live geography/data integration. Canvas is pointer-draggable with `touch-none`, but not keyboard-operated; provide an accessible textual equivalent and meaningful real data if used. Requires WebGL, theme tokens, client rendering and a large square canvas; generated labels use CSS anchor positioning.
- **Flozio fit:** Conditional candidate for a real geographically distributed team/service footprint or global operations story; reject fictional locations or as generic spinning hero ornament.
- **Search tags:** ui, example, 3d-globe, webgl, cobe, map-markers, arcs, labels, auto-rotation, drag-inertia, hero, reduced-motion, theme-aware, data-presets.

## file-icons
- **Appearance/use:** Static inline SVG brand glyph collection for file/code ecosystems (keys include language and tool marks); helper maps JSON and CSS to their glyphs, JS/JSX/TS/TSX/TypeScript to the TS mark, and all other languages to generic lucide `FileIcon`.
- **Motion/trigger:** No animation or interaction. Icons are purely presentational.
- **API/dependencies:** Exports `Icons` object and `getIconForLanguageExtension(language)`; each icon accepts HTML SVG attributes. Only external dependency is `lucide-react` fallback.
- **Flavor/example comparison:** Demo renders every icon key in a responsive grid and only illustrates JSON/CSS/TS helper outcomes. No size/theme/behavior flavors beyond caller-applied SVG props/classes.
- **Limits/accessibility:** Helper uses exact lowercase cases (no normalization) and has no mappings for most extensions; arbitrary language strings fall back generically. Consumers should label/decorate icons in surrounding UI; demo hides them from accessibility tree and displays names separately.
- **Flozio fit:** Candidate for actual file/language labels in code or attachment interfaces; derive labels from trusted file metadata and keep text labels alongside unfamiliar glyphs.
- **Search tags:** ui, example, file-icons, language-icons, inline-svg, static, extension-map, generic-fallback, code-block, attachments.

## halo-button
- **Appearance/use:** Rounded pill action with layered animated blurred gradient rim and frosted/high-contrast fill, subtle border/inset shadow, focus/hover emphasis and optional trailing spinner. String labels stagger by character; loading copy replaces the label.
- **Motion/trigger:** Gradient layers loop on 4‚Äì6s cycles; hover/focus adjusts glow and fill. `isLoading` disables the Base UI button, sets `aria-busy`, swaps label and expands layout; spinner reveals after layout completion, with 480ms timeout fallback. Character label animates on change; reduced motion skips/shortens stagger and shows spinner without waiting. Demo simulates async work with 2.2‚Äì2.4s timers.
- **API/dependencies:** Extends Base UI Button props; requires children, `translucent=true`, `isLoading=false`, `loadingText="Working‚Ä¶"`, loading stagger/duration controls, `staggerLabel=true`. Accepts normal button props/disabled; motion and `cn` dependencies.
- **Flavor/example comparison:** Demo shows translucent and solid, async loading, custom faster loading text, and non-string children where stagger is skipped. The apparent mutation is fake timer state, not a real save.
- **Limits/accessibility:** Native/Base UI semantics and disabled/loading state are handled. String-by-code-unit stagger may not match grapheme clusters for complex emoji. Continuous rim motion deserves reduced-motion/visual restraint; wire loading to actual operation and handle errors outside the component.
- **Flozio fit:** Candidate for a real submit/save/continue action whose operation has an honest loading state; avoid decorative use on every CTA.
- **Search tags:** ui, example, action-button, loading-state, animated-gradient, staggered-label, spinner, reduced-motion, async-demo, frosted-surface.

## copy-button
- **Appearance/use:** Compact icon button swaps copy glyph for checkmark on success; can live inline or in an absolute code-block corner. Demo places it in two bordered rows containing a package command and URL.
- **Motion/trigger:** Click copies provided string using Clipboard API, falling back to hidden textarea + `execCommand`; successful copy switches icon/ARIA label for 2s, then resets. Motion scales/fades/blurs icon in/out with 300ms spring; reduced motion makes icon swap immediate. Failed copy shows no visible error state.
- **API/dependencies:** Wraps project `Button` and accepts its props, required `value`, `layout="inline"|"overlay"` (default inline), optional `tooltip`/`src` fields (not consumed in shown implementation), variant defaults ghost. Uses lucide icons, Motion, browser clipboard and `cn`; paired registry dependency `button`.
- **Flavor/example comparison:** Demo exercises inline in code and URL rows; overlay is documented for code blocks but not shown. Both examples are text-only copy values, no source-fetch behavior.
- **Limits/accessibility:** Button exposes dynamic aria label and polite live announcement. Clipboard can be denied/unavailable; failure has no message/callback. `src` and `tooltip` are accepted in the local type but unused. The legacy method relies on deprecated `execCommand` fallback.
- **Flozio fit:** Candidate for copying real invite links, IDs, or code snippets where users need a clear success response; don't use to imply copying succeeded when the browser rejects it.
- **Search tags:** ui, example, copy-to-clipboard, icon-swap, success-feedback, code-snippet, overlay, inline, clipboard-fallback, reduced-motion.

## halo-card
- **Appearance/use:** Composable frosted card with rounded 16px shell, layered shadows and three blurred gradient blobs behind a thin surface; optional animated color trail travels around the perimeter. Exports header/title/description/action/content/footer slots and `HaloCardButton`.
- **Motion/trigger:** Gradient blobs loop (nominal 4‚Äì6s); interactive focus-within/hover changes glow and launches/brightens perimeter trail. Trail loops every 5250ms only while hovered/focused and interactive. Reduced motion suppresses trail and makes blob tweens near-instant/nonrepeating. Button primary has same rim; secondary is quieter muted pill; both respond to hover/focus and press scaling (CSS motion-reduce rule).
- **API/dependencies:** Card accepts native div props, children, `translucent=true`, `interactive=true`, padding `none|sm|md|lg` (md default), aria-label default "Card". Compound slots mostly accept corresponding HTML props; button extends Base UI Button with primary/secondary and default/icon size. Uses Motion, Base UI, `cn`.
- **Flavor/example comparison:** Demo shows full header/action/content/footer composition and a minimal title/description card; action/footer include secondary and primary buttons. Only examples of slot arrangements; rendering behaviors share one implementation.
- **Limits/accessibility:** Card root is `role=group`, not itself interactive; it gets default accessible label but embedded actions need their own names. `interactive` affects visual hover/focus emphasis, not click behavior. Continuous decorative gradients consume motion/paint; reduced-motion removes the moving trail.
- **Flozio fit:** Candidate for a real workflow summary/detail panel when hierarchy benefits from card chrome; use static/quiet settings for dense information and avoid treating the card itself as clickable.
- **Search tags:** ui, example, card, compound-slots, frosted-glass, animated-border, hover, focus-within, action-button, reduced-motion.

## border-beam-card
- **Appearance/use:** Card compound API wrapped by a one-pixel shell and external `BorderBeam` perimeter highlight, with concentric rounded corners, inset rim highlight and low-contrast layered shadow. Header/action/content/footer reuse project Card primitives; title/description add balanced text wrapping.
- **Motion/trigger:** Animated beam behavior is delegated to `border-beam` dependency; wrapper passes theme, color variant, static-color option, duration, delay and beam sizing props through. No local event/state trigger. Demo includes a strength slider and active checkbox, plus colorful/mono/ocean/sunset color presets; mono uses `staticColors`.
- **API/dependencies:** `BorderBeamCard` extends `BorderBeam` props except children/size, adding children, card density `size="default"|"sm"`, `beamSize="sm"|"md"|"line"`, `cardClassName`, deprecated `contentClassName`. Radius can override beam/card geometry. Requires `border-beam` and registry `card` primitives.
- **Flavor/example comparison:** Demo compares default vs small density, strength/active controls, four color variants, and normal compound slots. Wrapper deliberately sets overflow visible to prevent beam bloom clipping; user content can still affect clip/rounded behavior.
- **Limits/accessibility:** Border is decorative and pointer-events-free; card semantics/actions remain caller's responsibility. Verify dependency's actual motion semantics when implementing. Avoid multiple competing animated rims. Radius override adds 1px to outer shell to keep inner beam/card curves concentric.
- **Flozio fit:** Conditional candidate as one restrained emphasis card for a real featured workflow/status, provided animation communicates hierarchy; use mono/static option if accent colors compete with product.
- **Search tags:** ui, example, card, border-beam, animated-border, color-presets, density-variant, compound-card, static-colors, dependency-driven-motion.

## halo-tabs
- **Appearance/use:** Base UI tabs styled in either thin bottom-border underline with pink/violet/cyan glowing active bar, or muted translucent pill list with a glassy/gradient active pill. Content is plain text panel styling; root supports vertical orientation layout.
- **Motion/trigger:** Base UI manages activation and panel selection; indicator transitions between active tab geometry over 300ms. Underline animates left/width; pill animates top/left/width/height. `motion-reduce:transition-none` removes indicator transition. No other component motion.
- **API/dependencies:** Compound `HaloTabs`, `HaloTabsList` with `variant="underline"|"pill"` (underline default), `HaloTabsTrigger`, `HaloTabsIndicator` with matching variant, `HaloTabsContent`; root forwards Base UI controlled/uncontrolled tab props. Requires `@base-ui/react/tabs` and `cn`.
- **Flavor/example comparison:** Paired demo shows three-panel project/billing tabs in underline form and design/code/preview tabs in pill form. Both use uncontrolled defaults and matching list/indicator variants; vertical orientation is supported by source but not demoed.
- **Limits/accessibility:** Keyboard, focus and tab semantics are delegated to Base UI; ensure indicator variant matches list variant because the two props are independently selected. Content width is min-width-safe, but tab list wraps and content strings are illustrative placeholders.
- **Flozio fit:** Candidate for actual parallel views such as Overview/Activity/Files or design/build states when each panel has distinct useful content; avoid tabs that conceal essential next-step information.
- **Search tags:** ui, example, tabs, underline-indicator, pill-indicator, base-ui, keyboard-tabs, reduced-motion, vertical-orientation, content-panels.

## halo-segmented
- **Appearance/use:** Single-select, compact horizontal option track with animated pill selection, soft frosted fill and moving pink/violet/cyan perimeter glow. Selected indicator measures its item‚Äôs position/width with `ResizeObserver`; items include label and disabled state.
- **Motion/trigger:** Choosing a segment moves/changes the indicator using a spring (`stiffness 420`, source spring includes damping/mass values) and updates controlled/uncontrolled selection; glow layers loop continuously. Reduced motion sets the indicator transition to zero. Parent resizes recalculate selection bounds.
- **API/dependencies:** `items: {value,label,disabled?}[]`, controlled `value` or `defaultValue` (defaults to first item), `onValueChange`, `className`, `translucent=true`, `disabled=false`. Uses Base UI ToggleGroup single mode, Motion, `cn` and `ResizeObserver`.
- **Flavor/example comparison:** Demo is a controlled week/month/year selector, initially week. Source has no second visual style; choosing another value is the sole interactive state.
- **Limits/accessibility:** Native toggle-group semantics/keyboard behavior are delegated to Base UI; test with labels/content appropriate to the task. The measured indicator depends on browser `ResizeObserver`; continuous ambient gradient has no explicit reduced-motion branch even though selection spring does.
- **Flozio fit:** Candidate for a small mutually exclusive time-range or view choice; use only where one selected value is meaningful and labels remain short.
- **Search tags:** ui, example, segmented-control, single-select, sliding-indicator, controlled-state, keyboard-toggle-group, resize-observer, reduced-motion-partial.

## halo-toggle-group
- **Appearance/use:** Same source behavior and visual form as `HaloSegmented`: frosted grouped choices with animated measured selection pill and multicolor ambient rim.
- **Motion/trigger:** Its behavior-bearing implementation matches `HaloSegmented` exactly: Base UI single selection, spring-moving indicator, ResizeObserver measurement, continuously looping glow and zero-duration selected-indicator transition under reduced motion.
- **API/dependencies:** Same item, controlled/uncontrolled, callback, translucent and disabled API as `HaloSegmented`, with `HaloToggleGroup*` names. Uses Base UI ToggleGroup, Motion and `cn`.
- **Flavor/example comparison:** Direct source diff against `halo-segmented.tsx` shows only renamed exports/types. Paired demo uses the same controlled week/month/year values and state as the segmented demo; this is a naming duplicate, not a distinct style or interaction flavor.
- **Limits/accessibility:** Same Base UI semantics and reduced-motion limitation as `HaloSegmented`; storing both as separate catalog entries is useful for discovery but not two unique implementations.
- **Flozio fit:** Same candidate context as `HaloSegmented`; search tags should not imply any unique capability.
- **Search tags:** ui, example, toggle-group, segmented-control, single-select, sliding-indicator, duplicate-implementation, controlled-state, reduced-motion-partial.

## halo-notification
- **Appearance/use:** One compact polished notification card with rounded glass surface, animated gradient rim/trail, title and optional description revealed character-by-character, and optional dismiss control. Can slide/fade into a containing stack from top or bottom.
- **Motion/trigger:** Glyphs stagger by 18ms with 160ms duration; description delay is derived from title length. Default entry is 200ms ease-out from 12px offset; reduced-motion duration is 120ms. `HaloPolishedNotification` is a Motion wrapper with caller-overridable `initial`, `animate`, `exit`, and `transition`; demo mounts/unmounts it and can cycle sample messages/direction. Rim can use default/success/destructive accent and trail activates on focus/hover when dismiss interaction is enabled.
- **API/dependencies:** `HaloPolishedToastSurface` accepts title/description, status/alert politeness and aria-live, `onDismiss`, `rimVariant`, className; `HaloPolishedNotification` adds Motion div props and `slideFrom` top/bottom. Uses Base UI button, Motion, lucide and `cn`.
- **Flavor/example comparison:** Demo presents one dismissible notification at a time, allows reset/cycle and direction controls. This is inline/stack-compatible notification composition; it is not a global queue/provider.
- **Limits/accessibility:** Source sets `role=status` or `alert` and live politeness; dismiss button has explicit name. Avoid repeated live announcements for lengthy character-by-character content; announcement text is not separately reduced to a static concise summary. Caller owns stack placement, queueing, expiration and persistence.
- **Flozio fit:** Candidate for an important in-context success/error/update tied to a real workflow; use `rimVariant` to match truthful status and provide external queue/dismiss behavior if needed.
- **Search tags:** ui, example, notification, status-message, dismissible, entrance-slide, staggered-text, live-region, success-error-variants, reduced-motion.

## halo-toast
- **Appearance/use:** Same design language as Halo Notification‚Äîa glassy card with animated rim/trail and staggered title/description‚Äîbut packaged as a Sonner toast provider/helper with success, error, info, warning and loading entry points.
- **Motion/trigger:** `showPolishedToast` creates a Sonner toast; default timeout is 4000ms unless caller duration supplied. Sonner manages queue, lifecycle, dismiss and enter/exit; card text glyphs stagger, description delay follows title, and perimeter/glow behavior mirrors notification. Reduced motion changes text/rim and Sonner transition timing.
- **API/dependencies:** Exports `PolishedToastSurface`, `showPolishedToast(options)`, `PolishedToaster`; accepts title/description, status `politeness`, `rimVariant`, duration, position and Sonner toast options. Depends on `sonner`, Motion, lucide, project Button and `cn`; registry dependency `button`.
- **Flavor/example comparison:** Demo fires default/success/destructive/info and loading examples, cycles message content and positions toasts at top/bottom; the provider is required once in host UI. Unlike Halo Notification it has a real toast queue and auto-dismiss behavior via Sonner.
- **Limits/accessibility:** `showPolishedToast` wraps a description/title key to avoid duplicates and defaults to 4s. Validate that destructive/error announcements use alert semantics and avoid overly long character-by-character live announcements. Do not mount multiple providers accidentally; host owns provider lifecycle and meaningful copy.
- **Flozio fit:** Candidate for real save/upload/action feedback when a transient toast is appropriate; use persistent inline notification for errors requiring user action.
- **Search tags:** ui, example, toast, sonner, notification-queue, auto-dismiss, status-feedback, loading-toast, position-variants, animated-text.

## halo-switch
- **Appearance/use:** Compact rounded track with a colored/gradient active state and draggable thumb that moves between endpoints; two sizes (`default`, `sm`). Includes a slightly enlarged hit area and focus styling.
- **Motion/trigger:** Base UI Switch handles click, keyboard and checked state; Motion thumb can be dragged, uses measured track geometry (ResizeObserver) and springs to checked/unchecked positions. Drag and click both update state/callback. Reduced motion disables spring duration. Demo shows checked ‚ÄúNotifications‚Äù and smaller unchecked ‚ÄúCompact mode.‚Äù
- **API/dependencies:** Extends Base UI switch root props, supports controlled `checked`/`onCheckedChange` or `defaultChecked`, disabled and `size="sm"|"default"`; exports thumb prop type. Uses `@base-ui/react/switch`, Motion, `cn` and ResizeObserver.
- **Flavor/example comparison:** Only size and checked states vary; same behavior and track styling. Demo uses one controlled default-checked and one controlled default-unchecked switch.
- **Limits/accessibility:** Semantic switch and keyboard behavior come from Base UI. Caller must pair with a visible or programmatic label; do not use as a substitute for choosing among multiple modes. Drag handling should be checked on touch if host CSS/pointer gesture handling interferes.
- **Flozio fit:** Candidate for an immediate binary preference with clear label (e.g. a real notification preference); never imply persistence unless caller stores it.
- **Search tags:** ui, example, switch, boolean-setting, draggable-thumb, spring-motion, resize-observer, small-size, reduced-motion, controlled-state.

## halo-input
- **Appearance/use:** Text input and resizable textarea inside a one-pixel rounded shell with animated pink/violet/cyan gradient rim, frosted inner surface, icons/addons and invalid-state treatment. Input uses Base UI Input; textarea is native.
- **Motion/trigger:** Gradient blobs loop continuously (main 6s, accents 5s/4s); there is no reduced-motion hook in this file. Surface border/background reacts to focus/invalid state using CSS transitions. No custom typing animation or asynchronous behavior.
- **API/dependencies:** `HaloInput` wraps Base UI input and supports input props, leading/trailing addon slots, invalid flag plus shell/inner-row classes and normal input class. `HaloTextarea` has native textarea props plus invalid, shell and inner classes; resize-y, min-height and content-sizing styles. Needs Base UI input, Motion and `cn`.
- **Flavor/example comparison:** Demo shows controlled name and notes fields, leading icon/label-like adornments and a textarea. Two exports are separate control shapes, not style variants; invalid state is available through prop or aria-invalid.
- **Limits/accessibility:** Pair each control with a real label; decorative icons should be hidden. Infinite rim motion lacks a reduced-motion branch in this implementation. `field-sizing-content` support and host design tokens/Tailwind classes are assumed. Invalid visual state does not validate data.
- **Flozio fit:** Conditional candidate for one prominent form field where a polished rim is purposeful; prefer quiet native styling for dense multi-field forms and add actual validation/labels.
- **Search tags:** ui, example, input, textarea, form-control, animated-border, leading-trailing-addon, invalid-state, controlled-field, no-motion-preference-branch.

## halo-field
- **Appearance/use:** Thin wrapper applying Cult‚Äôs label/content/description/error/title spacing and muted typography to Base UI Field context; exports aliases for Base UI subcomponents rather than recreating behavior.
- **Motion/trigger:** No animation or custom state. Field context coordinates validity, required/disabled and error presentation through Base UI.
- **API/dependencies:** `HaloField` forwards Field props/className; exports `HaloFieldContent`, Description, Error, Label and Title as Base UI aliases. Requires registry `field` dependency; demo composes with `HaloInput`/`HaloTextarea`.
- **Flavor/example comparison:** Demo shows an email field with a toggled validation error and a bio textarea with description. The regex/error toggle is demo-local; field wrapper itself performs no validation.
- **Limits/accessibility:** Accessible association and invalid messaging depend on Base UI context and consumer wiring. Caller must supply labels/descriptions/error conditions; sample email regex is simplistic and should not be treated as robust validation.
- **Flozio fit:** Candidate for coherent form semantics and error/description layout when paired with real validation; use instead of inventing label/error spacing per field.
- **Search tags:** ui, example, form-field, label, description, error-state, base-ui-field, validation-layout, no-motion.

## halo-progress
- **Appearance/use:** Rounded thin progress track with soft tinted surface, moving ambient gradient glow and a pink-to-cyan active fill; optional label/value row. Null value uses a moving indeterminate bar.
- **Motion/trigger:** Controlled value changes animate fill scale with spring; indeterminate bar sweeps continuously. Outer glow loops at 5.5s; reduced motion disables/reduces loops and makes determinate transitions immediate. Base UI computes accessible value/label semantics.
- **API/dependencies:** Extends Base UI Progress props; `value` number or null, `min/max`, optional `label`, `showValue`, `trackClassName`, `indicatorClassName`; exports label/value aliases. Uses Base UI progress, Motion, `cn`.
- **Flavor/example comparison:** Demo has determinate simulated interval progress, reset button and separate indeterminate instance; timer is demo behavior only. Source supports min/max normalization and custom label/track/indicator styling.
- **Limits/accessibility:** It visualizes a caller-supplied value and does not measure a task. Do not use a fake timer for production feedback; provide text/context and only indeterminate state when total progress is unknown. Motion is partly reduced.
- **Flozio fit:** Candidate for real upload/import/processing progress once backed by actual task status; avoid decorative progress or invented percent completion.
- **Search tags:** ui, example, progress-bar, determinate, indeterminate, animated-fill, loading-state, accessible-label, reduced-motion, real-data-required.

## border-beam-input
- **Appearance/use:** Focusable single field wrapped in animated border-beam track; also exports a compound input group with beam shell plus addon, button, input, text and textarea slot wrappers.
- **Motion/trigger:** Delegates beam timing/color/activation to `border-beam`; exposes `onActivate`/`onDeactivate` callbacks. Source wrapper itself contains no state machine. Focus interaction is based on the dependency's activation semantics; inspect dependency contract before relying on callback details.
- **API/dependencies:** `BorderBeamInput` wraps Base UI Input; `BorderBeamInputGroup` wraps project InputGroup; both support `beamSize="line"` default, color variant, staticColors, duration, theme/radius/beam class, activate/deactivate callbacks and forwarded control props. Exports all group slot wrappers. Needs `border-beam`, Base UI input, registry `input-group`.
- **Flavor/example comparison:** Demo contrasts a single line-beam input and two compound groups (pill and auto-theme) with icons/text add-ons. These are layout compositions; beam engine is shared.
- **Limits/accessibility:** Give each nested input an accessible label and avoid relying on animation alone to signal focus. Additional dependency controls actual loop/activation behavior. Decorative border should not compete with keyboard focus ring; caller must validate supported beam size/theme/radius values.
- **Flozio fit:** Conditional candidate for one prominent search/command field when branded emphasis helps; animated border on every form control would add unnecessary visual noise.
- **Search tags:** ui, example, input, input-group, border-beam, animated-focus-frame, addon-slots, theme-variant, dependency-driven-motion.

## halo-badge
- **Appearance/use:** Inline rounded status chip across inherited badge variants; chromed variants add ambient underglow and gradient rim, optional pulsing ‚Äúlive‚Äù dot, and slight press scale when interactive. Plain variants retain normal badge surface styling.
- **Motion/trigger:** `live` dot opacity loops every 1.15s (reduced motion stops pulse); chrome layout transitions respond to content/size changes, and hover/focus emphasis alters rim. Optional `interactive` press scales to 0.96; `layout=false` disables layout animation. No autonomous status/data behavior.
- **API/dependencies:** Extends CVA Badge variant props plus `live`, `layout`, `interactive`, `translucent`, `tabularNums`, status/rim controls and Motion span props. Uses Motion, `class-variance-authority`, `cn`; existing Badge variant system.
- **Flavor/example comparison:** Demo cycles a number badge on click, shows live outlined, default/destructive, and ghost with layout disabled. Distinct variants change color/chrome; only the demo counter is interactive.
- **Limits/accessibility:** A live dot is a visual pulse, not an ARIA live region. Give textual status; avoid using pulsing as sole indication. Motion preference suppresses pulse and layout. Interactive press feedback does not itself imply a navigation/action.
- **Flozio fit:** Candidate for concise truthful statuses (Draft, Synced, Needs attention) beside relevant workflow objects; reserve live pulse for a genuinely changing status.
- **Search tags:** ui, example, badge, status-chip, live-indicator, variant-styles, count-badge, layout-animation, reduced-motion, static-label.

## halo-select
- **Appearance/use:** Composable frosted pill trigger with animated multicolor gradient edge; dropdown is a rounded listbox whose options rise/fade/deblur in a capped stagger. Trigger trailing control changes among chevron, loading spinner and brief selection-success check; selected label replays its character reveal.
- **Motion/trigger:** Trigger focus/open shifts rim strength. Opening starts list-entry burst; option index controls 55ms stagger capped at 9 items, 220ms glyph/row reveal. Selection optionally flashes the check for 560ms and label-staggers; loading suppresses selection flash and disables opening. Reduced motion disables glyph reveals, flash and rotation and shortens crossfades. Base UI manages selection/open, controlled or default value.
- **API/dependencies:** Compound root extends Base UI Select with children, `translucent=false`, `isLoading=false`, `showSelectionFlash=true`, placeholder and callback with Base UI event details. Exports trigger/value/trailing indicator/content/item plus group/label/scroll controls. Supports object values with `isItemEqualToValue`. Needs `@base-ui/react/select`, Motion, lucide, `cn` and project button in demo.
- **Flavor/example comparison:** Demo shows controlled environment selection (one disabled option), loading toggle simulated for 2s, selection flash and separate empty-list placeholder case. No alternate appearance beyond translucency and indicator state.
- **Limits/accessibility:** Base UI supplies select/listbox keyboard/focus semantics; use stable item equality for object values. Demo values are sample deployment environments, not Flozio data. The full list animation can become noisy/slow at long lists, though stagger is capped; empty state content is consumer-owned.
- **Flozio fit:** Candidate for choosing a real project/environment/category from a finite option set; for searchable or very large sets choose a combobox/search pattern instead.
- **Search tags:** ui, example, select, dropdown-listbox, animated-options, loading-state, selection-feedback, controlled-object-value, empty-state, reduced-motion.

## prompt-composer
- **Appearance/use:** Wide rounded frosted multi-line message box with nested animated rim, ambient drifting color backdrop and small shader-warp avatar at left; trailing action swaps between send and loading spinner and an optional attachment control. Placeholder/loading text staggers into the textarea; area can auto-grow.
- **Motion/trigger:** Focus and translucent/loading state emphasize animated gradients; typing drives a faster orb pulse/warp until 420ms idle. Loading reveals per-character `loadingText`, makes textarea read-only, hides typed text and replaces send with spinner; send control activates only with trimmed content and not disabled/loading/read-only. Cmd+Enter or Ctrl+Enter sends; attach callback is independent. Reduced motion changes/disables background drift, glyph/slot transitions and orb animation. Auto-grow measures `scrollHeight` and caps at `maxAutoGrowPx`.
- **API/dependencies:** Extends textarea props; controlled or internal value, `blobTranslucent`, loading text/stagger/duration, `onSend`, `onAttach`, `showAttach`, `autoGrow`, `maxAutoGrowPx`; exports `PromptTextarea` alias and `AiBlobWarpAvatar`. Uses Motion, Base UI Button, `@paper-design/shaders-react`, lucide and `cn`.
- **Flavor/example comparison:** Demo sends on button/shortcut but only simulates a 4.2s request; attachment callback is a placeholder. Source supports ordinary textarea props, optional attachment and configurable growth; no independent visual presets.
- **Limits/accessibility:** Defaults accessible name to ‚ÄúMessage,‚Äù send button has hidden ‚ÄúSend message,‚Äù but attachment affordance needs appropriate label. Shader/WebGL is extra runtime weight. Loading does not execute a send, store a message or report success; consumer must implement real request/error lifecycle. Ensure textarea `aria-label`/label can be localized.
- **Flozio fit:** Conditional candidate for an actual user-to-agent/message composer if Flozio ships that workflow; do not imply a shipped agent chat or attach feature. Would be inappropriate on the current homepage without a real workflow.
- **Search tags:** ui, example, prompt-composer, message-textarea, send-action, keyboard-shortcut, attachment-slot, auto-grow, loading-state, shader-avatar, reduced-motion, real-submit-required.

## wizard-expandable
- **Appearance/use:** Expandable multi-step form/overview: horizontally scrolling row of step tabs with progress/active styling, expanding measured content panel, step title/description/content and back/next/finish footer. Animated menu/card uses layered surfaces; content and footer items stagger on step changes.
- **Motion/trigger:** Selecting a tab opens/closes or switches step; outside click/Escape collapses. ArrowLeft/ArrowRight cycle tab focus, Home/End jump, Enter/Space activate through button semantics. Forward/back/complete buttons call navigation gate; backward validation skips by default. Blocked moves call `onNavigateBlocked` with from/to/index context. Content height/width use ResizeObserver measurements; scroll brings active tab into view. Spring/layout and content stagger are reduced under reduced-motion; tab bar supports horizontal touch pan.
- **API/dependencies:** Required steps `{id,title,description?,icon?,content}`; optional controlled/uncontrolled `expanded` and `activeStep`, callbacks, validation `canNavigateToStep`, `skipValidationForBackward=true`, `onNavigateBlocked`, `canGoNext`, `showNavigation=true`, button labels and `onComplete`. Context hook exposes active step/index/total/canGoNext/goNext/back/complete. Uses Motion, Radix controllable-state, project Badge/Button/Input/Label/Textarea and local measure/click-outside/scroll hooks.
- **Flavor/example comparison:** Demo is a five-stage account/profile/organization/plan/review workflow, validates the account before advancing, focuses invalid fields on blocked navigation, supports controlled open/current step, and shows `onComplete` result. This illustrates an actual form flow but its sample content/validation is demo-only.
- **Limits/accessibility:** Navigation logic trusts caller validation and does not validate field data itself. Step IDs must be stable and unique; empty step arrays/current IDs need guarding by caller. Large step sets scroll horizontally rather than fitting. Confirm role/tab-panel semantics and focus restoration in the host; source implements keyboard arrows/Home/End and Escape but content focus policy depends on consumer. Use truthful validation and completion actions.
- **Flozio fit:** Strong candidate for a real onboarding/setup workflow with ordered fields and explicit blockers; reject for a simple short form or as a decorative expandable panel.
- **Search tags:** ui, example, multi-step-wizard, onboarding-form, validation-gate, step-tabs, keyboard-navigation, touch-scroll, animated-panel, controlled-state, reduced-motion.

## dither-image-demo-upload
- **Appearance/use:** Interactive editor/preview for the `DitherImage` compound stack: left/source controls accept sample assets, pasted remote/data URLs or a local image; large preview shows dither-only or clean-image masked reveal; tuning panel exposes cell size, aspect crop, grayscale/contrast/brightness/blur/opacity, reveal direction and from/to thresholds. Provides reset-to-sample and reset-settings controls.
- **Motion/trigger:** Component effect is static CSS dithering and CSS mask; controls update React state immediately with no transition animation. Local file drop/picker previews the first `image/*` file using an object URL; prior URL is revoked and final URL cleaned on unmount. Loading remote URL changes preview source; preset controls load curated remote GIF/still URLs.
- **API/dependencies:** Demo props only `initialSrc?` and `initialLabel?`; initial remote URL derives a short label. Uses `DitherImage`, `DitherImageFrame`, `DitherImageReveal`, `DitherImageOverlay`, `DitherImageContent`, `DitherSize`/direction types, project inputs/buttons/sliders/selects and `cn`. Requires same Tailwind dither plugin, Next Image setup/assets, plus remote image host configuration for external samples. No upload is sent to a server.
- **Flavor/example comparison:** This 936-line editor is an additional official source-backed example beyond the 318-line static grid/reveal demo. It adds live parameter editing, source swapping, drop/picker, URL/presets, and reset flows; the original demo illustrates six size/crop examples and six reveal directions. These are example-level flavors, not separate rendering algorithms.
- **Limits/accessibility:** Local-file acceptance checks image MIME only, not size or dimensions; only the first selected/dropped file is used. URL parsing accepts http(s) and data URLs, but remote hosts must be configured for Next Image; local blob/data preview uses unoptimized rendering. Remote URLs/preset sources can disappear or block cross-origin loading; no remote fetch/proxy. Drop is supplementary to a labeled file input. The tool is illustrative and does not persist settings/export generated markup.
- **Flozio fit:** Useful internal visual exploration for deciding whether dither treatment suits a real editorial image; source-of-truth images need licensing/brand review and essential interface text should remain crisp. Don't present this demo editor as a Flozio capability.
- **Search tags:** example, image-editor, bayer-dither, local-file-preview, image-url, gif-preset, live-controls, mask-reveal, css-filter, no-animation, next-image, no-upload-backend.
