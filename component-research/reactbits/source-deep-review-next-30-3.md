# ReactBits source-first review: queue entries 61â€“90

**Pinned version:** `e12c22192ac7b4b452c5e2feb9b586d74765d696`. This batch contains one Micro control followed by 29 GPU/canvas backgrounds. The initial catalog notes were source-first drafts. Direct source follow-ups have now traced all 30 selected implementations in this batch: 19 JS-CSS and 11 TS-TW, covering SquishSwitch and all 29 Backgrounds. Findings are source-derived, not live observations; polished-library rendering/mobile is assumed. All four source flavors have since been compared; see `source-flavor-comparison-next-124.md` for verified differences. Formal `reviewStatus` remains unchanged.

## Review notes

| Component | Source-derived design and behavior | Flozio fit and practical limits |
|---|---|---|
| SquishSwitch | Labeled binary switch with thumb stretch/squash and track color transition. Pointer flick speed affects the spring; controlled/default state and change callback are exposed. | Suitable for a named preference. Keep switch semantics and state readable without color or animation. |
| GradientASCII | Canvas glyph field combines configurable ASCII characters with soft gradient color; pointer scrambles the local glyphs and click can ripple. | Decorative contained backdrop. Glyphs can interfere with copy; use a stable contrast layer and semantic HTML text. |
| FluxLines | Glowing fluid-like filaments deform/reveal around the pointer and swirl on click; flow, glow, direction and pause are configurable. | Subtle hero accent. Strong glow/line movement can compete with copy. |
| PatternWaves | OGL halftone dots/lines/glyphs form a draped wave surface; cursor, pattern, fade and preset options shape the effect. | Sparse visual section only. OGL shader background needs contrast controls and a quiet fallback. |
| MicroSlats | OGL perspective slats create rolling waves and glinting crests; cursor strength, trail, lean and preset configure the response. | Abstract hero background; high element count and moving highlights can distract. |
| ShapeWaves | VGPU mixed-shape field brightens/grows along waves; pointer/scroll lifecycle and text/shape parameters are exposed. | Decorative geometry, not meaningful text/data. Keep essential copy in HTML. |
| AeroShards | VGPU layered glass-like shards/ribbons with edge light, depth and markers; pointer parallax, click pulse and hold-to-gather are available. | High-impact visual for one hero. Default 1,300 shards, GPU demand and translucent contrast are material constraints. |
| GhostFibers | Layered fine glowing ribbons twist/fold through depth of field; cursor focus and click pulse change the scene. | Soft abstract backdrop for short copy; avoid dense thread/glow settings under text. |
| CRTWarp | Canvas plasma receives curved CRT, scanlines, aperture mask, flicker, interference and phosphor persistence; pointer warp/click variation are available. | Bounded retro illustration; scanlines/flicker reduce readability and should stay away from core copy. |
| MoltenMetal | Caustic filaments have hot cores; pointer heats/deforms the field and click flares it. | Dramatic but decorative hero accent. Bright cores/haze dominate easily. |
| GradientWaves | Satin-like waves rise from a horizon; pointer moves the light and click swells the surface. | Broad backdrop with sparse copy on stable contrast. Haze/relief can wash out text. |
| WebThreads | Glowing woven paths converge at pinch points; pointer lights nearby paths and click sends pulses. | Network metaphor only, not telemetry. Avoid suggesting actual connections or product data. |
| Topography | Contour-line terrain rises around pointer and carries click pulses across the GPU scene. | Abstract exploration/layer motif. Do not imply geographic data or map accuracy. |
| LightTunnel | Fiber-optic points race through depth; pointer steers the tunnel. | Short transition or bounded visual. Continuous forward motion can be distracting for reading. |
| SlicedWaves | Glowing bars form depth-stacked waves and a cursor-directed focus region. | Decorative strip/hero; tune brightness and preserve quiet text area. |
| AcidSquares | Glossy squares roll and ripple under two drifting colored lights; implementation tracks pointer and viewport input. | Abstract section backdrop; moving highlights compete with foreground content. |
| Scanner | Interference lines and CRT finish sit under a sweeping beam; pointer lenses the field and click pings it. | Could illustrate a real search/scan workflow, but must not imply actual scanning when merely decorative. |
| Ferrofluid | Glossy magnetic-fluid surface grows spikes/crown under pointer influence. | High-impact contained visual. The metaphor is illustrative, not a fluid measurement/simulation. |
| Lightfall | Streaks fall through a curved tunnel, bend around the pointer, and stretch into warp trails while held. | Short transition/accent. Hold warp is intense; reduced-motion and context-loss branches exist in source. |
| LiquidEther | WebGL fluid field receives cursor force; color follows flow, with optional click burst and automatic demo movement. | Interactive experiment or contained accent. GPU cost and auto-demo motion can distract. |
| Prism | Configurable spectral prism rotates or uses another animation mode; hover affects it when interactive. | Small visual accent. Color/glow are decorative; maintain reduced-motion settle. |
| DarkVeil | Dark silky light drifts and warps around pointer; shader quality, sheen and pause are configurable. | Dark-hero atmosphere only if it fits Flozio's actual palette; check contrast and still fallback. |
| LightPillar | Vertical swirling light column ignites on load, leans to pointer and pulses on click. | Composed hero accent. Can compete with copy and crop at narrow widths; place text separately. |
| Antigravity | GPU particles magnetize into a ring around the pointer and burst outward on click; ambient motion is configurable. | Interactive decoration, not a real target/system visualization. Default particle count is 1,500. |
| Silk | Satin folds and glossy highlights turn toward pointer; click ripples the field. | Soft background with restrained sheen; tune to brand colors and keep copy legible. |
| FloatingLines | Fine ribbons drift in selectable wave bands; pointer bends them and click curls them. | Flow motif behind concise copy. Dense lines can create noise. |
| SideRays | Colored shafts fan from a selected edge/corner; mouse-follow tilts the rays. | Directional hero light. Keep source glow away from text and maintain contrast. |
| LightRays | Volumetric ray field with source glow, haze, cursor steering/shadow and optional click pulse. | Sparse atmospheric accent. Beam/haze can wash out important content. |
| PixelBlast | Dithered pixel cloud includes floor perspective, hover reveal, ripples and twinkle. | Pixel-art accent. Keep semantic copy separate; tune pixel density for small screens. |
| ColorBends | Three.js shader creates flowing color bands with warp/iteration controls; pointer influence and resizing are wired. | Decorative, nonessential visual area. RAF motion is present and no reduced-motion signal was extracted. |

## Cross-cutting source observations

- These backgrounds are GPU/canvas visual layers, not product capabilities or data displays. Their use should not imply a real simulation, network, scan, map, or progress signal unless wired to that meaning.
- Most expose pointer interaction, intro, pause/visibility, and reduced-motion pathways in source; the catalog retains exceptions. WebGL/VGPU/OGL dependencies, device-pixel-ratio and quality controls matter for cost.
- The catalog records four flavor paths and hashes for every item. Hash or extracted metadata similarity does not establish behavior parity; these notes do not claim parity or live mobile behavior.
- No formal review status was changed. The next queue cursor is the next item after ColorBends.

## Direct source follow-up: first two Backgrounds components

### GradientASCII

- Implementation is a multi-pass WebGL2 pipeline, not DOM text: a shape/noise field writes visible color plus auxiliary reveal/scramble data; a generated canvas character atlas maps field luminance to glyphs; optional downsampled halo is blurred in two passes; a composite adds gradient, glyphs, glow and grain.
- Four shader field modes are horizon, pinch, rise, and eclipse. Configurable characters/font, cell size, palette, density, glyph opacity, depth of field, flicker, softness, scale, flow, grain, variation, light/dark output and DPR shape the result.
- Canvas is aria-hidden. Optional global pointer movement stores up to 24 fading trail points; pointerdown adds up to four decaying click waves/bursts. ResizeObserver resizes field/halo targets; IntersectionObserver and document visibility drive pause/wake. Atlas rebuilds after font load.
- Reduced motion is sampled once at mount: it skips intro, pointer trail/click interaction, flicker and animated field time. However `busy` remains true whenever reduced motion is enabled, so the RAF continues rendering. Missing WebGL2 or shader failure yields no content fallback.
- Flozio fit: atmospheric creative/developer backdrop, with all copy and useful visuals in DOM over it. Keep canvas area and DPR bounded; reduced-motion does not stop its continuous render loop.

### FluxLines

- WebGL2 fragment shader constructs two animated, multiscale value-noise fields, smoothly unions their contours, derives a narrow line rim from field gradients, then adds shimmer, core, palette, glow and alpha/light-mode compositing.
- Props control palette, speed, scale, turbulence, fluidity, rim width, sharpness, shimmer/glow, line width, direction, opacity, mouse magnet strength/radius/damping, click swirl, intro, transparency/background, pause and DPR.
- Canvas is aria-hidden. Global pointer movement eases a local field magnet; pointerdown creates a decaying swirl when enabled. ResizeObserver updates dimensions, IntersectionObserver and document visibility pause offscreen/hidden work. The RAF sleeps after the field settles.
- Reduced motion is sampled once: freezes field time, suppresses intro and click swirl, but pointer magnet relaxation may still animate. Requires WebGL2, with no fallback.
- Flozio fit: restrained abstract technology backdrop behind DOM copy/product UI. Disable global mouse effects for a static treatment and cap canvas size/DPR.

Source-level comparison of all four flavors is recorded in `source-flavor-comparison-next-124.md`; see the catalog for each flavor path/hash. These source notes are not live runtime or visual observations, and they do not claim runtime parity.

## Direct source follow-up: Prism, SideRays, and ColorBends

### Prism

- WebGL2 fragment shader ray-marches up to 100 steps against a triangular pyramid distance function and accumulates sinusoidal color bands; optional 64-sample palette texture is built from up to eight custom colors. Hue shift, saturation/noise, glow, scale and resolution affect treatment.
- Animation modes are rotating, 3D rotation, pointer-hover pose, and static. Interactive pointer pose uses inertia; optional intro ramps glow over 1.4s. ResizeObserver/IntersectionObserver and page visibility drive canvas sizing/wake.
- Reduced-motion preference is read once at mount: freezes time, skips intro and disables pointer aim; RAF settles after reveal/pose. No context fallback or preference-change listener.
- Fit: a single bounded prism visual in a creative/technical hero. Lower resolution/DPR because shader cost scales with pixels. Keep all meaning in surrounding DOM.

### SideRays

- WebGL2 shader creates a two-fan angular field with animated noise shafts, radial falloff, blended colors, optional glints/motes, glow and light/dark alpha grading. Configurable source can sit in any corner or either side.
- Global pointer tracking aims the fan and boosts a narrow angular focus. Canvas dimensions are capped by both `maxRatio` and a 2.4-megapixel budget. Intersection/page visibility pause rendering. Context loss stops RAF and restoration increments generation to rebuild.
- Reduced motion is sampled at mount, advances time at 30% during reveal, disables mouse tracking and shaft sway, and normally settles after reveal; no preference-change listener. Initialization failure has no fallback.
- Fit: a nonessential edge/corner light wash; never attach information to the pointer focus. Pixel budget is bounded, but this remains an animated shader surface.

### ColorBends

- Three.js plane uses a custom fragment shader: normalized coordinates are rotated, warped repeatedly, then folded color bands accumulate across up to eight configured colors, with optional transparent alpha and noise.
- Local pointer movement updates a target that is eased in RAF; rotation/auto-rotation and shader speed tune motion. ResizeObserver is used with window-resize fallback.
- There is no reduced-motion handling, visibility pause, context-loss recovery, or RAF sleep. The loop renders continuously even if shader speed is zero. Core shader prop changes recreate the renderer; a separate effect synchronizes uniform props.
- Fit: a small abstract wash behind a creative product hero. Integration should cap instances/area and provide a static substitute when motion/WebGL is unavailable; the component itself has no such fallback.

These entries cover only the pinned default JS/CSS source. Other compiled flavor sources still need behavior-bearing comparison before parity can be claimed.

## Direct source follow-up: Scanner and LightTunnel

### Scanner

- Fragment shader builds a four-wave sinusoidal signal, periodic contour bands and a moving sweep with head/tail; line width and RGB spread react to sweep, pointer lens, and up to six ping rings. Vignette, scanline, grain and light/dark alpha treatments are shader outputs.
- Pointer motion drives a smoothed attract/repel lens. Global pointerdown adds a ping when enabled; unlike some sibling components, it does not ignore clicks on foreground links/buttons. ResizeObserver and IntersectionObserver/page visibility manage size and RAF.
- Reduced motion is sampled at mount, freezes sweep/wave, suppresses ping creation and intro, but cursor lens/presence still eases. RAF sleeps after pings/presence settle. There is no WebGL fallback or preference-change listener.
- Fit: simulated scan/diagnostic atmosphere, never evidence of actual telemetry. Keep interactive foreground clear because global pointerdown can trigger ping beneath a click.

### LightTunnel

- Fragment shader bends a tunnel by depth, renders neighboring randomized cable strands, and places probability-gated pulse packets along them. Palette, flow direction, count, thickness, rim, sway, pulse length/density, glow, fades and light mode tune the scene.
- Global pointer movement steers bend; pointerdown resets a traveling surge, with no interactive-target exclusion. Intro takes 1.8s and surge runs up to 2.4s. ResizeObserver, IntersectionObserver, and visibility pause/wake the WebGL2 canvas.
- Reduced motion is sampled at mount: freezes tunnel time/drift, skips intro, steering and click surge; it still advances surge age until settled, then RAF sleeps. No WebGL fallback or preference-change listener.
- Fit: contained data-flow/perspective atmosphere, not a representation of real activity. Foreground controls may trigger the global click surge; keep semantics and product UI in DOM.

Source-level comparison of all four flavors is recorded in `source-flavor-comparison-next-124.md`; see the catalog for each flavor path/hash. These source notes are not live runtime or visual observations, and they do not claim runtime parity.

## Direct source follow-up: DarkVeil and GhostFibers

### DarkVeil

- WebGL2 field pass evaluates a fixed CPPN matrix network into a downscaled texture; a second pass samples its mip chain for glow/sheen and applies tint, grain, brightness, fade, opacity and light-mode grading. `quality` is clamped and the target has a 900,000-pixel cap; float render targets are optional with RGBA8 fallback.
- Optional global pointer motion changes field distortion and light location; the implementation also tracks pointer/drag state when mouse interaction is off or reduced motion is active, so some drag disturbance can persist despite intended pointer touch influence being disabled.
- Intro is 1.8s. Reduced motion freezes field clock, completes intro and disables intended pointer effect; the RAF otherwise settles when paused/reduced. Resize/visibility observers handle sizing and offscreen suspension.
- Fit: bounded abstract color veil. Keep DOM text above it; cap area/quality and account for the residual pointer-driven drag under reduced motion. Requires WebGL2 and has no static fallback.

### GhostFibers

- Instanced vertex shader constructs 3D parametric ribbon sheets as many glowing beads/segments, with up to three layers, configurable twist/wave/width/flow, depth of field, twinkle, tip/fold highlight, and click pulse. Separate instanced dust particles sit around the ribbons.
- Render pipeline draws scene, extracts bright pixels, runs five downsample levels plus upsample bloom, then composites. Defaults can mean roughly 72 threads × 260 beads × three layers plus dust. Longest render dimension is capped at 2400px; float targets fall back to RGBA8.
- Pointer moves can part ribbons, change focus depth and camera look. Click searches sampled ribbon points and emits a pulse, except for common interactive DOM targets. Reduced motion/paused freezes time, skips intro and active hover/click, then RAF settles after interaction decays. Canvas is aria-hidden and offscreen/hidden work pauses.
- Fit: only when fibers meaningfully reinforce a systems/network story; high instance count plus five-level bloom makes it a costly decorative surface. Use conservative threads/density/layers/particles and keep all meaning in DOM.

Source-level comparison of all four flavors is recorded in `source-flavor-comparison-next-124.md`; see the catalog for each flavor path/hash. These source notes are not live runtime or visual observations, and they do not claim runtime parity.

## Direct source follow-up: CRTWarp

CRTWarp uses a feedback content grid, glow extraction, horizontal and vertical blur passes, then a CRT display composite. The final shader adds screen curvature/corners, aperture mask, scanlines, RGB separation, noise/flicker/interference, vignette, pointer magnet and timed roll/tear/static channel flip. It exposes controls for grid columns/levels, persistence, mask, color, effect strengths, DPR and FPS.

Pointer is spring-tracked locally; global left click can flip the channel, excluding common interactive targets. Under reduced motion, field time and persistence/flicker/intro/pointer are suppressed, while a click changes the channel immediately. The frame loop is throttled by `fps` and sleeps after its transition/intro/magnet work settles. It is decorative WebGL2 output with no fallback; keep it to a bounded retro terminal/device treatment, not ordinary UI.

## Direct source follow-up: Lightfall

Lightfall ray-intersects a sphere-like surface to place seeded moving streaks and glints, then runs four downsample/bloom levels and composites. Controls cover palette, streaks, flow/travel, twinkle, depth, bloom, background glow, mouse lens, pointer strength/damping, intro, hold-to-warp, DPR and pause. Context restoration rebuilds the renderer; float targets fall back to RGBA8.

Pointer motion applies a damped lens/magnet, while holding inside the canvas can accelerate warp. The 2.6s intro also accelerates travel. Reduced motion freezes travel, skips intro/hold acceleration, disables mouse engagement, then allows transient settling before RAF sleeps. This is a decorative WebGL2 scene, not real signal data; keep it bounded and place meaningful content in DOM.

## Direct source follow-up: LiquidEther

LiquidEther is a GPU fluid solver, not a visual loop over a sprite: pointer strokes splat velocity, then passes smooth viscosity, calculate divergence, run pressure iterations, project velocity and advect with persistence before palette display. It adds click impulse, intro sweep and optional idle autoDemo. Canvas backing size is bounded by a 2.4M pixel budget; grid max is 1024 per dimension.

Reduced motion disables intro, idle autoDemo and click bursts, but direct pointer strokes still affect the simulation. The component requires WebGL2 and float/half-float color-buffer support; it returns without rendering when those are missing. The default idle demo can imply fake activity, so disable it for Flozio product surfaces. Use only when interactive fluid itself serves the story.

## Direct source follow-up: Silk

Silk renders a warped sinusoidal textile field into a quarter-resolution WebGL2 target, then shades the composite from sampled gradients for relief/specular light, optional mipmapped bloom and faded edges. Pointer contact can bend/light the cloth and click adds up to four ripple rings. Intro unfolds over 2.2s with a speed rush; ripples decay over 1.6s.

Reduced motion freezes flow, completes intro, suppresses pointer engagement/click ripples, then RAF settles. Resize/visibility observers suspend offscreen work; DPR caps at 2. It is decorative and aria-hidden, with no WebGL fallback. Use only if a textile metaphor supports the section.

## Direct source follow-up: FloatingLines

FloatingLines draws up to three independently positioned sine-wave line fields (up to 24 lines each) with configurable palette, solid/dotted/dashed style, glow/depth focus and edge fade. Pointer can bend/parallax the field; click adds up to three local swirls. The shader creates the lines analytically and composites glow in one WebGL2 pass.

Reduced motion freezes animation time, skips the intro and blocks click swirl; pointer influence eases to zero. The frame function nevertheless requests another RAF continuously while visible, even at rest. This is decorative only, without WebGL fallback; constrain area, line counts and glow, and account for ongoing rendering.

## Direct source follow-up: SquishSwitch

SquishSwitch is a native button with switch role/aria-checked and optional associated visible label/ariaLabel. Tap toggles; pointer drag starts after a 4px mouse/8px touch slop and commits when crossing the midpoint; pointer cancel/Escape restores press-time state. Disabled is `aria-disabled`, not native disabled, so it stays focusable even though activation handlers are guarded.

Thumb position springs to an endpoint; velocity drives inverse horizontal/vertical squash, with hover swell and color fade. Reduced motion removes stretch, jumps to the endpoint and reduces CSS color transition to 1ms. Use for a named binary preference, not an action. All four flavors have since been source-compared; see `source-flavor-comparison-next-124.md` for verified differences.

## Direct source follow-up: Topography

Topography generates deterministic multiscale terrain from lattice noise, projects it in perspective, and draws glowing contour lines, optional markers, fog/depth and four bloom levels. CPU ray picking uses the same terrain function to locate the pointer; hover can lift, light or trace, while click emits up to four pulses or sculpts a peak (the sculpt path needs `EXT_color_buffer_float`).

Intro raises the field over 2.8s; speed moves the terrain, morph changes relief, glitch adds occasional bands. Reduced motion freezes travel/morph/glitch and camera parallax, but hover remains active and click pulse/peak is still allowed (no reduced-motion guard on pointerdown). Global clicks are not filtered from foreground controls. This is a high-cost, decorative WebGL2 visual; fit is strongest for mapping/geospatial/infrastructure sections. Keep content in DOM and cap surface/markers.

## Direct source follow-up: AcidSquares

AcidSquares uses an indexed tessellated plane mesh (150/210/280 cells per side) and vertex shader to form soft 3D tiles with wave deformation, recurring pulses, click ripples, hover press/lift, camera perspective and glossy split lighting. CPU ray unprojection maps pointer/click coordinates to the ground plane. It is decorative WebGL2 output.

Intro reveals over 3s, ambient waves pulse, and click ripples ignore common interactive controls. Reduced motion finishes intro and freezes the field, hover, and clicks. The render loop's `moving` condition only checks `paused` and reduced-motion, so it keeps rendering continuously when unpaused even if speed is zero. Use bounded canvas/detail and a static fallback outside the component if needed.

## Direct default-source follow-up: remaining entries (batch 1)

The following findings come from direct source inspection of the pinned TS-TW implementation. All four flavors have since been compared; see `source-flavor-comparison-next-124.md`. Behavior is source-derived, not live-observed.

| Component | Code-level behavior and limits |
|---|---|
| MicroSlats | OGL perspective slats overlay a 96Ã—96 GPU fluid field. Movement queues velocity/color splats; clicks form a three-jet burst. Reduced motion freezes time and blocks new input; WebGL2 is required and float targets gate ripples. A sized parent and contrast-safe fallback are needed. |
| ShapeWaves | VGPU/WGSL builds a shape field from a canvas text mask and storage-buffer CPU ripple simulation. Text is aria-hidden artwork, not accessible copy. The live reduced-motion preference stops ambient flow/intro but pointer splashes remain active. GPU failure calls onError and leaves no artwork fallback. |
| AeroShards | WebGPU simulates/depth-sorts 1,300 default seeded shards across ribbon paths. Pointer parallax, click rings and >180ms press-and-hold gathering are source-defined; reduced motion freezes travel and blocks those inputs. GPU failure calls onError; no fallback is drawn. |
| WebThreads | Custom WebGL2 shader forms tapered threads and animated surges. A control-filtered click can pulse up to three paths; reduced motion stops travel/intro/surges but not pointer focus easing. Loop sleeps after transient activity; no WebGL2 fallback. |
| SlicedWaves | Projected bars are composited with glow/grain; pointer selects depth focus, with no click action. Reduced motion freezes and suppresses focus after a mount-time preference check. WebGL2 required; missing float targets dim light processing. |

| Ferrofluid | Ray-marched texture-state simulation forms glossy magnetic spikes. Cursor influence remains enabled under reduced motion; the mount-time preference only freezes ambient flow/intro and suppresses click pulses. WebGL2 is required. |
| LightPillar | Ray-marched column with bloom, adaptive render scale and up to three pointer-axis pulses. Reduced motion freezes spin/intro and blocks pulses; context restore is handled, but there is no rendering fallback. |
| Antigravity | 1,500 default instanced particles follow a cursor-centered magnetic ring and burst on release. Reduced motion stops auto-animation and click bursts but slows residual rotation to 30%; direct pointer motion and a continuous visible RAF remain. |
| LightRays | Eight configurable ray origins, mouse-steered direction, cursor shadow and up to four click pulses. Reduced motion skips intro/shadow/pulses but still animates at 35% speed. |
| PixelBlast | Bayer-dithered pixel field with pointer reveal/grow and click ripple history. Reduced motion stops time/drift/automatic and new click ripples, while pointer hover easing persists; offscreen pausing is configurable and enabled by default. |
