# ReactBits: source deep dive for the next 30 queue items

## Provenance and method

The source analyzed here is from the official ReactBits repository, [`DavidHDev/react-bits`](https://github.com/DavidHDev/react-bits), pinned in `component-research/reactbits/catalog.json` to commit `e12c22192ac7b4b452c5e2feb9b586d74765d696` (October 19, 2026). The isolated checkout is `.component-lab-cache/react-bits-source/`; its contents are ignored and are not copied into this report. Each catalog item records SHA-256 hashes for all four published source flavors: JS-CSS, JS-TW, TS-CSS, and TS-TW. The primary behavior read follows the JS-CSS implementation where available and cross-checks the catalog's per-flavor API, event, signal, dependency, and hash metadata. Descriptions below are source analysis under the agreed assumption that the published component renders and its supported mobile path works. They are not claims of personally observed browser behavior.

## 1. TiltedCard

**What it looks like.** A single rectangular image or child-content plane sits inside a perspective figure. Its layered construction includes a front face, optional reverse face, colored glare, a thin rim and edge, a separate soft shadow, optional raised overlay, and a caption outside/below the plane. The image is deliberately enlarged past its box so parallax does not uncover empty corners while it tilts. Defaults make a 300px image, 12-degree maximum tilt, 1.05 hover scale, white glare, and a 15px corner radius.

**What the motion does.** On mount/first intersection, the default intro begins from a slightly rotated, lowered, transparent pose and springs into rest (unless reduced motion is requested). Mouse/pen location maps to normalized X/Y and drives two rotational axes; hovering raises/scales the card, moves glare/shadow, and can reveal a caption. Touch press tracks the finger while down, then releases to neutral. Optional window tracking, gentle floating, gyroscope orientation, and parallax are separate switches. A click toggles the back face if one exists; a drag beyond six pixels suppresses that flip. Focus supplies a keyboard-visible lift; Enter/Space activates the button role. The spring engine sleeps when settled or off-screen. Reduced motion removes the intro and floating, reduces tilt amplitude, and uses faster settling.

**Use/context.** Best for one approved editorial or campaign image with a short caption. Keep essential product copy and controls outside the moving surface. Four flavors have matching extracted public prop/event metadata and React-only dependencies; CSS/Tailwind and JS/TS are separate source files, so hash identity is not parity evidence.

## 2. Masonry

**What it looks like.** A responsive masonry gallery places rectangular media cards into the currently shortest column. Item width can span multiple columns; supplied dimensions or image measurement determine height/aspect ratio. Each tile can contain an image, title/description, and link affordance. Captions may appear on hover, always, or never. A selected item expands into a viewport lightbox portal with caption, optional external link, close and previous/next controls.

**What the motion does.** Newly placed cards start from configurable bottom/top/left/right/center/random offsets (or no offset), stagger into position with a damped spring, and can blur-to-focus. Intersection/scroll reveal controls when an item starts; pointer hover chooses zoom/lift/tilt/none; optional parallax shifts media. Drag uses a floating ghost while other cards spring toward the candidate reorder slots; releasing commits order and invokes `onReorder`. Lightbox opening/closing moves and resizes the selected image between tile and centered viewer; Escape/arrows and buttons operate the viewer, and focus/scroll handling accompanies it. Reduced motion shortens or removes animated offsets. The Tailwind metadata uniquely reports CSS transitions in addition to RAF, unlike CSS flavors; treat exact transition timing as flavor-specific.

**Use/context.** An approved case-study or campaign-image gallery. It has materially more interaction and asset work than a static grid; avoid essential information in hover-only captions and inspect exact mobile gesture choices when adopting it.

## 3. GlassSurface

**What it looks like.** This is a wrapper around arbitrary children, not a card layout. A generated displacement map describes a rounded glass edge, and the content is layered with refractive RGB separation, soft blur, frosted sheen/rim, and optional traced outline glow/line. The surface can use a supplied backdrop node (image/video/canvas or referenced DOM media) to refract what sits behind it. It has three render paths: WebGL2 refraction when enabled and available, SVG displacement filtering when supported, then a frosted CSS fallback.

**What the motion does.** It has no user-triggered animation. The WebGL path samples/uploads the backdrop and displacement textures, redraws when dimensions/content/position/settings change, pauses when off-screen or the document is hidden, and wakes after visibility/context changes. Thus RAF/sampling here is rendering maintenance, not a floating or hover effect. Props alter displacement amount/scale, RGB channel offsets, blur, saturation, border geometry and render mode.

**Use/context.** A treatment for a small overlay, floating utility, or decorative media frame where text contrast remains high. Since the appearance depends on real content behind it, the surrounding page is part of the visual design; a transparent card alone will not communicate the effect.

## 4. DomeGallery

**What it looks like.** Images are tiled over a CSS 3D sphere/dome using a repeated set of X columns and alternating Y rows. The stage sizes a virtual radius against the available container; top/bottom edge fades and colored blurred overlays frame the sphere. Default imagery is grayscale, tiles have rounded corners, and the selected item becomes a larger image in a viewer frame over a scrim. This is an image-browser scene, not a conventional grid.

**What the motion does.** Pointer drag changes the sphere's X/Y rotation; vertical travel is clamped. On release, measured velocity feeds a friction/dampening inertia loop that decays to rest. Tile activation is delayed/suppressed around a drag so a swipe is not mistaken for a click; touch uses pointer-up tap selection. Opening animates the chosen tile toward the enlarged frame and closes the other layer; closing returns it. The viewer locks body scrolling and returns focus. Resizing recomputes radius, viewer placement and tile sizing. Tailwind flavors omit the explicit `onTileClick`/`onTilePointerUp` handler names that appear in CSS variants, so do not treat the four source flavors as behavior-identical based only on matching props/dependencies.

**Use/context.** An exploratory image portfolio or campaign gallery, especially where browsing approved artwork is the point. Its sphere orientation and grayscale treatment reduce scanability; do not place dense or essential product information in it.

## 5. ChromaGrid

**What it looks like.** A responsive CSS grid of image cards, normally 3 columns with 3:2 media, rounded corners, title/subtitle below/over media, accent rims, and an optional outer frame. Each image is present twice: a grayscale layer and a colored layer. A shared spotlight mask reveals the color layer around the pointer; a colored wash and card/media edge glow follow the same origin. Optional `reveal='card'` changes the reveal mode from a pointer spotlight to a card-oriented treatment.

**What the motion does.** Pointer movement/down positions a CSS-variable spotlight in root coordinates. A RAF spring-like exponential follower moves its center and fades its power in/out; leaving/canceling drives power toward zero. `damping`, `fadeOut`, radius, softness, grayscale amount, glow/border strengths tune its feel/shape. Under reduced motion the follower and fade snap to target. The grid also uses ResizeObserver to recalculate each nested reveal area's origin. Cards with URLs are anchors; otherwise they are articles.

**Use/context.** A restrained case-study or image-led feature grid where color is an added pointer cue, not the only way to understand a card. Touch receives pointer-down positioning but not a persistent hover, so information must already be visible.

## 6. Folder

**What it looks like.** A drawn folder envelope or a book-like file holder, controlled by `mode`. The tab is measured to fit its label. Inside are up to six paper/document tiles. The front, back, optional book cover/gutter, cast shadow, and optional translucent glass are distinct layers; solid/glass variants, theme, paper/folder colors, tab placement and spread/stack layout change the object. The glass variant uses a WebGL canvas to rasterize the actual folder/content layers and add refraction, rather than simply applying a blur to the whole component.

**What the motion does.** Click/Enter/Space toggles open, unless controlled via `open`; `openOn` and outside-click settings tune activation. A custom RAF spring engine moves the flap or book cover through rest/peek/receive/open angles, fans/spreads the papers, computes shadows/highlights and can gently tilt toward pointer. Items are keyboard and pointer activatable while exposed; optional drag/drop changes item order and calls callbacks. Intro, bounce, speed, frost, peek and click zoom are independently tunable. The source checks reduced motion; animation is resolved directly/quickly while keeping the open/close action available.

**Use/context.** A small resource bundle or download collection represented as a folder. Because opening is a metaphor, show a label and keep a clear item list/action path; it is a decorative content navigator, not a complex file manager.

## 7. StaggeredMenu

**What it looks like.** A header with logo and menu/close control, plus an off-canvas light panel sliding from left or right. Behind it are overlapping colored prelayers; the panel holds a large numbered link list and optional social-link group. Toggle text cycles between Menu/Close and a plus icon rotates into an X. Colors, accent, panel side, logo, numbering/socials, and fixed positioning are configurable.

**What the motion does.** GSAP creates a staged open timeline: prelayers enter one after another, then the panel moves in, link labels/numbering appear with stagger, and social content follows; icon and text animate alongside. Close moves panel/layers out and resets inner items. A separate outside mousedown listener can close the menu; open/close callbacks fire. The actual animation is driven by GSAP timelines/tweens, not requestAnimationFrame or a motion package. Source contains no reduced-motion preference branch, so the menu is not automatically simplified by OS setting. Tailwind flavors record CSS transitions, while CSS flavors do not; verify that implementation-specific detail if choosing a flavor.

**Use/context.** A full-screen campaign menu where the navigation itself can carry a dramatic reveal. It is a real navigation component: wire real links, preserve focus/escape behavior, and account for the GSAP dependency. Do not use its visual effect to obscure the active page or replace clear navigation labels.

## 8. ModelViewer

**What it looks like.** A transparent canvas stage sized by width/height, framing one imported 3D object against a configurable environment and lighting. The source detects file extension and loads GLTF/GLB, FBX, or OBJ through Three/Drei loaders, clones and measures the object, normalizes its largest dimension, centers it, then applies fit/offset/starting angle. Optional floor contact shadow, float, hover tilt, and automatic rotation sit around the model; renderer is demand-driven rather than continuously redrawing while idle.

**What the motion does.** Default `intro='rise'` moves the normalized model into place over a 1.3s intro; `intro='none'` skips it. Auto-rotation starts after a configurable delay; dragging rotates with a pitch clamp; turntable mode changes the rotation model; wheel zoom and two-pointer pinch zoom are bounded by min/max zoom; double-click recenters. Idle float/hover tilt are optional. `prefers-reduced-motion` is included in stage settings; it suppresses idle motion/intro behavior while keeping manual manipulation. IntersectionObserver invalidates only while visible.

**Use/context.** A true product-object viewer when Flozio has a specific approved model asset and the object needs 3D explanation. It requires React Three Fiber, Drei and Three; use compact optimized assets and preserve a static fallback/description.

## 9. Lanyard

**What it looks like.** A transparent Three.js scene with a textured woven strap, metal ring/eyelet/clamp and a rounded rectangular badge with front/back canvases. Orientation, card size, anchor, strap length/width/image/color, metal finish, badge colors/artwork and glossy/matte-like finish are configurable. The environment and custom foil shaders provide directional highlights, grain/weave and reflective metal without a CSS card behind them.

**What the motion does.** A custom fixed-step constrained simulation solves strap segments and badge rigid-body motion under gravity/damping/elasticity. Intro places the badge into its hanging position; optional breeze keeps it subtly moving; pointer drag grabs the simulated badge, and release lets it swing and settle. Pointer capture/cancel/lost-capture and touch start are handled; simulation sleeps when resting or off-screen. Reduced motion forces breeze to zero; interactive dragging remains independently configurable.

**Use/context.** A brand/event credential or decorative identity scene when real badge artwork is supplied. It is Three/WebGL and physics-heavy, so use one instance and avoid treating it as a functional login or access credential.

## 10. ProfileCard

**What it looks like.** A portrait/profile card built from a translucent frame, inset image tile, blurred backdrop, layered holographic spectrum/bars/grain, foil glow and glare, plus name/title/handle/status and a mail/contact action. Theme, avatar/icon/mini-avatar assets, backdrop, radius, status and holo/glare strengths configure the appearance. Text and button sit in a conventional card structure; tilt affects the composed card, not data logic.

**What the motion does.** Mouse position maps to normalized tilt and a light point; a spring engine smooths rotation, glare, holo intensity and parallax, then returns to rest on leave. Touch only tracks a touch when `enableMobileTilt` is on; orientation input is separately gated. Optional intro starts off-center then settles. Reduced motion sets rotation and parallax to zero. Contact remains a native button that calls `onContactClick`.

**Use/context.** A real team/contact profile with approved person and status data. The sample names/status are demo defaults; replace them and wire the button before use. Do not invent social proof or people.

## 11. Dock

**What it looks like.** A floating translucent toolbar attached to any viewport edge. It contains icon tiles, optional labels, badges, active dots and separators; placement, orientation, size, gap, tile color/material, labels and theme control density. Items are native buttons inside a toolbar role. An optional item menu is drawn as a custom-shaped popup whose pointer tail aims back at the triggering icon; it can contain checkable, disabled, separator and nested rows.

**What the motion does.** Pointer/focus proximity moves a magnification/lift wave across neighboring tiles; the RAF engine springs toward rest and can hide/reveal the dock as pointer/focus moves in/out. Context menu can open on right click or a long press (450ms) and is positioned/flipped against viewport edges; menu layers spring/fade in, focus is placed into the first enabled item, and arrows/Home/End/Enter/Escape navigate/select/close. Reduced motion selects direct/faster menu appearance and reduces dock dynamics. The Tailwind variants use CSS transitions in addition to the CSS flavor's RAF-driven style; actual timing can differ by flavor.

**Use/context.** A small persistent action toolbar for a genuine workspace or media preview, with labels for discoverability. It is not a replacement for primary site navigation and should expose only actions the product really supports.

## 12. GooeyNav

**What it looks like.** A row of normal semantic links, optionally inside a rounded glass frame, with an active pill behind/over the selected link. A WebGL2 canvas draws the pill and its soft shadow/hover overlay; a DOM fallback pill is present when the shader path is unavailable. Theme, active text/pill colors, item set, size, frame, and gooeyness/spread/wobble/particle parameters tune the look.

**What the motion does.** Clicking a link updates controlled or internal active index and calls `onChange`. The active pill moves toward the new link while small metaball/drop particles emit from the old position and travel/merge into the new pill; duration, particle count/time variance, spread and wobble set the transition character. Pointerover moves a separate translucent highlight under hovered links; pointer leave fades it. Resize/font completion recalculates link bounds. When reduced motion is set, `go` settles to the target instead of emitting/animating particles. Links retain actual href/navigation semantics.

**Use/context.** A short nav or tab-like set of sections where a fluid active state reinforces selection. Keep the underlying link labels readable and navigation fully clear without the canvas effect.

## 13. PixelCard

**What it looks like.** A rounded surface containing normal React children, a canvas pixel field, and a CSS focus ring. The 2D canvas lays out a grid of square/circular/diamond pixels; per-variant palettes specify pixel colors, spacing, glow and focus defaults. A radial/linear/surface reveal can expose the pixel field, while a spotlight and click pulses add localized color. `origin`, `gap`, pixel size, duration, opacity/fade, theme and variant tune it.

**What the motion does.** `trigger` selects hover, click, or always. Hover/focus activates and leave/blur deactivates; click mode toggles and outside pointer-down closes; Enter/Space toggles when the root is focused. A wave expands from center/pointer/selected origin across cells and eases into/out of active state; click pulse adds a ring propagating from the pointer. Touch leave holds then releases on a delayed path rather than expecting hover. `intro` can schedule initial reveal. Reduced-motion is detected in the canvas engine and skips/shortens continuous wave behavior; retain a static clear card either way.

**Use/context.** A single decorative feature or announcement card. The pixel canvas is an effect layer; children should supply all useful copy and actions.

## 14. Carousel

**What it looks like.** A single active content card with neighboring cards peeking beside it (unless fade/cube stacking), optional frame/glass rim, dots/bars/counter indicators, arrows and round-card mode. Items can be image URLs, objects with image/title/description/icon, or custom React content. Five motion geometries are computed by JS: tilt, slide, scale, fade and cube; sizing derives from base width/aspect ratio/peek/gap and a ResizeObserver.

**What the motion does.** Position is a continuous index with spring/damping; keyboard arrows/Home/End, buttons, pagination, horizontal wheel, and horizontal pointer drag adjust it. Drag ignores a predominantly vertical gesture, captures the pointer after a six-pixel threshold, samples velocity on release, and chooses the nearest/next slide; it suppresses the click after a drag. Optional autoplay waits at least 600ms per delay and can pause on hover/focus; `loop` wraps. `prefers-reduced-motion` prevents autoplay and simplifies navigation to direct state. `onChange` reports active slide.

**Use/context.** A short curated sequence where showing one story at a time improves comprehension. Keep all critical information reachable with visible controls and avoid auto-advancing important copy.

## 15. SpotlightCard

**What it looks like.** A conventional rounded card containing arbitrary children, overlaid by a radial light or horizontal beam, textured grain and a masked glowing border/edge. Theme supplies color defaults; spotlight size, intensity, softness, shape, border glow, grain and proximity tune it. The light is a CSS-gradient composition, not an image or canvas scene.

**What the motion does.** Pointer position moves the light. It appears fully when pointer is inside and can fade in within a configurable distance outside the card. Focus targets the center of the focused child, so keyboard focus gets a corresponding spotlight. Press creates a brief flare. `ambient` adds slow sinusoidal drift when nothing is near; spring-like smoothing and separate enter/exit fade constants shape movement. Under reduced motion follow/fade become direct and ambient time stops; press flare is disabled. RAF runs only until motion settles unless ambient mode remains active.

**Use/context.** A single decorative feature tile where focus remains legible without the highlight. Ambient mode should be opt-in; do not turn a normal content grid into many simultaneous moving lights.

## 16. BorderGlow

**What it looks like.** A child-containing card with dark/light surface detection, rounded border and seven radial gradient layers in a palette. A conical/angular edge light is clipped to the border region; edge sensitivity, cone spread, glow radius/intensity, fill opacity, background and color list tune its location and amount.

**What the motion does.** Pointer movement computes two values: how near the pointer is to the card edge and its angle from the card center. CSS uses those to intensify the nearest border portion and orient the cone. `animated=true` starts a one-shot sweep: glow strength rises over 500ms, hue/cone direction traverses across the edge through delayed 1.5s/2.25s phases, then fades over 1.5s. There is no reduced-motion check in the CSS implementation. Tailwind source has pointer-enter/leave handlers and transition signal absent from CSS variants, making this a real flavor-level behavioral difference to inspect when selecting code.

**Use/context.** A one-off accent on a featured card or CTA, not a border on every element. Keep it static by default unless the initial sweep has a clear purpose.

## 17. FlyingPosters

**What it looks like.** A WebGL2 canvas draws a perspective field of image planes from an atlas. Posters can stack in columns, alternate direction, bend around a radius, rotate around vertical/horizontal/diagonal axes, lean, shade/fade, and distort. Plane dimensions, camera FOV/Z, gaps and column count control the scene. This is image art, not DOM cards.

**What the motion does.** Wheel adjusts target scroll (enabled by default) and an easing loop interpolates the poster strip. Drag captures pointer and maps vertical drag into the same scroll coordinate; a short movement under six pixels/450ms is treated as a tap and invokes `onItemClick` for the poster under it. Optional page-scroll linkage adds document scroll deltas. Configurable speed adds autonomous travel; source checks reduced motion to stop/limit automated motion. The canvas/atlas is resized and paused by visibility intersection. `scrollEase` controls catch-up, so very low values make long glide; `distortion`, `lean`, `fade`, `shading` change pose and finish.

**Use/context.** An immersive approved-artwork strip. The default wheel capture prevents the page's normal wheel action over the canvas, so put it in a section where that tradeoff is intentional and provide a clear route through the content.

## 18. CardSwap

**What it looks like.** Up to `visibleCards` content cards overlap in a perspective stack. Each rear card is offset horizontally and vertically, reduced by depth scaling and skewed; inactive cards dim. User may supply item objects or custom child cards. Width/height, card spacing, depth, skew, radius, theme and visibility count determine the composition.

**What the motion does.** By default an autoplay timer waits `delay`, chooses an outgoing direction/pose, moves the top card out of stack with tilt, then brings the next card from the back and updates active order/callback. A per-frame spring-like integrator controls positions, rotation, scale, shade and intro; pointer motion gives front-card parallax/hover spread. Hover pauses autoplay; draggable pointer gestures and arrow keys can change order; callbacks report selection/click. Reduced motion is detected and shortens/settles these transitions while preserving manual stepping. Imperative `next`/`prev` are exposed by ref.

**Use/context.** A handful of short truthful examples or benefits. Autoplay can hide content; keep a pause/manual path and never put required copy solely on a card behind the stack.

## 19. GlassIcons

**What it looks like.** A responsive icon grid with one translucent rounded plate per item. The fragment shader simulates a bevel/refraction/shine using precomputed maps; tint, frost, refraction, dispersion, bevel, plate style (tilt/offset/circle/none), tilt angle, theme and per-item gradient tune each tile. Icons sit on glass and labels can appear on hover/always/never. CSS plates/DOM labels remain over the WebGL canvas; the shader isn't responsible for the icon glyph itself.

**What the motion does.** Intersection entry triggers a staggered tile reveal (tilt/bend/shine/face/glyph rise). Pointer movement selects one tile; hover can lift, float or press its plate, show a label, and shift icon/plate depth; pointer-down/up controls press state. An optional intro runs once. Reduced motion skips intro and changes to direct/settled motion while pointer interaction remains. WebGL/context support is checked and alternate liquid/frosted paths are prepared; canvas resizing follows layout.

**Use/context.** A compact action grid only when labels make actions clear. Use known glyphs, maintain accessible link/button wrappers, and keep an effect-free fallback.

## 20. DecayCard

**What it looks like.** An image and children inside a fixed-size card whose image treatment is a WebGL2 shader: seeded noise/fractal field, grain, chromatic separation/flow and a decaying alpha mask, with optional grayscale, radius and translation/tilt. It is a local visual effect on a supplied image; fallback can show the image when WebGL initialization/loading fails.

**What the motion does.** Pointer movement velocity determines a wanted decay amount; hover enforces at least `hoverDecay`. That target rises quickly and returns over configurable `recovery`. `scope='card'` confines normalized cursor coordinates and activity to hover; `window` tracks global cursor and can animate while idle. The same pointer location drives bounded position/rotation. `flow` keeps shader field moving while decay is active; idle value can sustain ambient evolution. Reduced motion zeros translation/rotation and suppresses idle/flow animation. Source throttles drawing and stops when settled/off-screen.

**Use/context.** A one-off artwork/photo reveal. It intentionally damages/distorts the image, so avoid UI screenshots, text-bearing artwork, or content that must remain faithfully recognizable.

## 21. FlowingMenu

**What it looks like.** A list of large horizontal menu rows with separators, optional index and arrow. Hovered row gains a colored band/overlay containing duplicated marquee text; its image can be clipped as pill/rounded/circle and either stay in the band or be carried near the cursor. Colors, alignment, dividers, row dimming, text speed, image shape, and follow/stretches tune the presentation.

**What the motion does.** Mouse crossing a row chooses its active band and records cursor velocity; the band glides/magnets to the row, can stretch in travel direction, and its text rolls continuously. The image layer can follow cursor and is recycled between active slots. Touch selects by pointer-down because there is no hover; keyboard focus selects a row and blur releases the band. Optional intro is stopped once interaction begins. `prefers-reduced-motion` is checked by the source helper and reduces/replaces marquee/follow motion. Anchors still perform actual navigation and `onItemClick` is supplemental.

**Use/context.** A short editorial/portfolio menu with one visual treatment per destination. Hover-dependent image should be secondary; links and labels must remain equally usable on touch and keyboard.

## 22. ElasticSlider

**What it looks like.** A custom range control, horizontal by default but also vertical. Track/fill, optional thumb, tick marks, start/end icons and a value above/in a bubble/inside/hidden compose the control. Thickness grows while active, value bubble follows thumb, and content fill/icons can recolor against the active range. It supports controlled `value` or `defaultValue`, start/max bounds, step, custom format and fill origin.

**What the motion does.** Click can jump to a value; pointer drag captures pointer and continuously commits range updates; releasing emits `onChangeEnd`. At/beyond endpoints, pointer travel is compressed by a rubber-band function and the thumb can stretch/pulse; spring integration returns the track/thumb/value bubble to target. Keyboard arrows adjust one step, PageUp/Down adjust a larger step, Home/End go to bounds. Optional wheel has debounced completion. Hover/focus enlarges the active track; reduced motion changes smoothing and keeps direct value operation.

**Use/context.** A genuine numeric preference/filter (for example a volume-like or visual range) with explicit current value. Use actual slider semantics and ensure icons/visual stretch do not replace accessible value/keyboard behavior.

## 23. Counter

**What it looks like.** A typographic number built from independently moving vertical strips, not a canvas or full-string transform. `Intl.NumberFormat` formats locale/grouping/currency/decimal parts; every digit has a ten-numeral vertical strip, while punctuation, signs, prefix/suffix and affixes retain separate slots. Width interpolation handles proportional numerals, and an invisible measurement row sizes strips. Screen readers receive a normal formatted label while the visual rolling strip is hidden.

**What the motion does.** Parent value changes determine digit targets. Each digit rolls in chosen up/down/shortest/auto direction using a spring, stagger wait, configurable duration/bounce, and optional vertical motion blur. Changing sign/grouping creates/removes affix slots with their own entrance/exit. Optional intro runs once when visible. Reduced motion cancels waits and writes digit positions immediately to the target. It has no independent user gesture: data/props are the trigger.

**Use/context.** Real, approved application counts or computed values, especially where a numerical change deserves emphasis. Never use to fabricate a metric, and don't label static content in a way that implies a live count.

## 24. InfiniteMenu

**What it looks like.** A GPU-rendered sphere carrying many image tiles (default count 160, arranged from a Fibonacci/golden-angle distribution), textured from an image atlas. Tiles fade by facing/frontness, have rounded corners and can be grayscale/dimmed; theme sets placeholder/tone. Active item can display a DOM information/action panel. A layout state switches between spherical/side/stacked positioning.

**What the motion does.** WebGL instanced drawing rotates sphere orientation. Drag updates quaternion orientation; release velocity decays through configured inertia. A front-facing tile becomes active and triggers `onActiveChange`; click/Enter activates and invokes `onItemClick`. When enabled, autoplay waits the configured idle interval, selects/rotates toward another target, and stops during hover or focus. Intro reveals the atlas/scene; resize changes camera/layout. Reduced motion sets spin speed to zero and disables autoplay but leaves manual selection/drag. There is no CSS/JS behavior split detected in the per-flavor API/events/dependencies metadata; source hashes remain distinct.

**Use/context.** A nonessential exploratory browser for a substantial set of approved images. It is deliberately dense and spatial; avoid as primary navigation or a readable data index.

## 25. Stepper

**What it looks like.** A framed wizard with a header/progress rail, numbered/dotted/custom indicators, current step content pane and Back/Continue/Complete footer. Horizontal mode can use caller-selected indicators; vertical mode uses a numbered rail and folds to a compact header below 520px container width. Theme/accent/frame/width/radius and custom footer/buttons/content classes shape it. Previous pane is rendered briefly behind the next for directional transition.

**What the motion does.** Step state can be controlled or internal. Next/back controls or reachable indicators set current step; linear mode prevents skipping past furthest reached step. Pane height is measured/reserved and progress glider follows the active marker. Slide/fade-like transition modes use prior/current panes and direction; resize updates compact/tight layouts. Final step calls `onFinalStepCompleted` and reveals completion content. Checkmark path uses Web Animations only when reduced motion is not requested; stylesheet/Tailwind transition signals differ, so flavor choice can affect movement details.

**Use/context.** A real multi-part request/onboarding/configuration flow. Content and validation belong to the caller; the Stepper supplies sequencing and progress chrome, not the workflow itself.

## 26. BounceCards

**What it looks like.** A fan of fixed-size overlapping image cards. Initial slots distribute cards horizontally around center, optionally raise side cards on an arc, and rotate them in an alternating pattern; a white border, rounded corners and two shadow levels separate layers. Caller can provide explicit transforms, image/alt pairs, dimensions, spacing, rotation and border appearance.

**What the motion does.** On mount, cards animate from scale zero into their fanned slots with per-card delay/stagger and spring bounciness. Pointer/focus chooses a top card; neighboring cards are pushed apart and selected card grows slightly. Clickable mode adds button role/tabindex and calls `onCardClick`; pointer click and Enter/Space also add a brief downward spring impulse. Reduced motion initializes at final size and suppresses active spring impulses, while the layout stays available. The effect is RAF-driven and settles to rest.

**Use/context.** An image collage for portfolio/campaign work. Stacked images conceal lower layers; provide meaningful alt text and don't put essential labels into the covered area.

## 27. FlyingButton

**What it looks like.** A real button face set in a small rocket-like craft, with optional multiple thruster pods, button/craft shadow, a smoke canvas and optional launch ramp. Size/theme/color, altitude, jets, smoke density/turbulence/wobble and cursor carry behavior tune the effect. The shader set simulates fluid/dye with advection, curl, vorticity, divergence and pressure passes; smoke is not a pre-rendered sprite.

**What the motion does.** Default hover must remain over the control for `hoverTime` (2.4s); then launch lifts the craft to altitude, tilts/accelerates it, and jets seed a turbulent plume. Cursor can carry it while hovered, then it returns/settles on pointer exit. `trigger` can switch to click; `ramp` makes click ride a ramp instead. Touch can trigger via pointerdown/click paths rather than hover. Native button callback runs on a resting click, but launch suppresses duplicate click. Reduced-motion handling in the engine gates the animated launch/ramp ride. The complex simulation is disposed on unmount and responds to container resizing.

**Use/context.** One playful secondary campaign CTA whose label/action stays clear while the rocket is decorative. High-energy motion and WebGL make it a poor default for primary purchase/security actions or repeated button grids.

## 28. Shredder

**What it looks like.** A short vertical list of item cards above a horizontal shredder slit, with a fall area below. A bottom-feed throat and paper-strip canvas show pieces emerging/falling. Item content is caller-rendered; the component snapshots the card DOM/images into textures so falling strips can reproduce the actual card rather than only a plain rectangle. Configurable size, slit/fall height, feed speed, bite, strip width/curl, colors, and ordering control the machine.

**What the motion does.** Pointer drag lifts a card, follows its transform and feeds it through the slit when dragged far enough; if not fed, it drops/returns. The feed takes bites into narrow strips that curl/flutter under gravity and fade as they fall. Items can reorder; `onReorder` and `onShred` report changes. Delete/Backspace is the keyboard shred action; with reduced motion the source consumes immediately, otherwise it starts the same staged carry/feed. `autoFeed` changes feeding assistance; `autoAnimate` runs a demo cycle and `loop`/`loopAfterDelete` can revive items. This is a stateful destructive interaction, not a hover effect.

**Use/context.** Only a reversible/low-stakes discard or demo metaphor. It should not represent irreversible customer, financial, or security data deletion unless an explicit confirmation and recovery path exist.

## 29. PaperCrumple

**What it looks like.** One rectangular image rendered as a lit 3D sheet with front/back materials, paper tint/roughness/texture, crease shadows and a soft cast shadow. A subdivided triangular mesh plus precomputed fold guides creates wrinkles; `detail` controls the mesh tessellation. The component presents a transparent keyboard hit button over the canvas and a fallback image/status while loading or failing. It requires a valid `src`; optional back image supplies reverse texture.

**What the motion does.** Hold pointer down or hold Space/Enter to crumple toward `crumpleAmount`; drag while held moves/rotates within `dragRadius`. Release can restore, keep crumpled or use configured release behavior, with separate crumple/release spring durations. Escape resets; keyboard arrows move a held sheet, Shift increases step. Seed makes the generated fold field repeatable. Three.js texture loading is CORS-sensitive, with loading/error callbacks and WebGL context loss handling. Reduced motion zeroes tilt when preference changes and source applies instant settling for requested motion phases; keyboard status text describes the interaction.

**Use/context.** A clearly disposable artwork/mockup. It needs an image and presents a physical simulation that can obscure it; not suitable for meaningful business records or as an unlabelled gesture.

## 30. TearTicket

**What it looks like.** A horizontal ticket by default, composed of main body and a separate stub. The edge is parametrically constructed as rounded outline plus a row of perforation holes, connecting bridges and optional seeded roughness; orientation swaps the tear axis. Main and stub can have different backgrounds, border, image/scrim, child content, hole count/size, notch, radii and stub size. The perforation is generated geometry, not a dashed CSS border.

**What the motion does.** Pointer-down on the stub establishes a hinge at the nearer ticket end; pointer movement changes hinge angle and records velocity. Once the perforation/bridge threshold snaps, phase changes to free; releasing then drops the detached stub under gravity with velocity/spin and fades it. Releasing before tear threshold returns the held stub to rest. `resistance`, tear angle/stretch, roughness and geometry parameters tune threshold/response. Once torn, controlled/uncontrolled state calls `onTear` and optional recenter shifts the main body. Enter/Space tears immediately; under reduced motion a drag beyond 28px completes immediately. Separate tilt springs add desktop pointer parallax unless disabled/reduced. The TS-TW dependency metadata is `motion`+React. All four source flavors have since been compared; styling-signal differences and verified implementation deltas are recorded in `source-flavor-comparison-next-124.md`.

**Use/context.** A campaign/event reveal or clearly illustrative ticket interaction. It must not imply a real reservation, coupon or entitlement unless the underlying offer exists.

## Flavor-level conclusions

The four flavors are published variants of each component, not four byte-equivalent files. For these 30, the catalog records a source hash and dependencies for every flavor. Extracted props/defaults/event/motion metadata match across most items. I compared the code behind the flagged deltas: DomeGallery's Tailwind file inlines the same tile-click and touch-pointer-up guards that the CSS file names as callbacks, so that handler-name mismatch is an extractor false negative. Masonry, Dock, GlassIcons, Stepper, and TearTicket retain their same main state/motion paths; Tailwind adds CSS transition utilities that can change presentation timing. Counter's Tailwind pointer-event signal is from style/input hit-testing metadata, not a new user interaction. StaggeredMenu keeps the GSAP timeline as its motion engine; Tailwind transition styling is secondary. BorderGlow is a real visual implementation difference: the CSS flavor updates CSS variables used by layered radial gradients and a conic edge light, while Tailwind builds a mesh-gradient/conic-mask border in React state and explicitly toggles hover visibility; both have the optional sweep, but the appearance/opacity path differs. Thus the behavior descriptions cover each component's core, while BorderGlow needs flavor-specific visual notes and the Tailwind utility transitions may alter small details in the other named items. Matching APIs never prove exact appearance parity.

