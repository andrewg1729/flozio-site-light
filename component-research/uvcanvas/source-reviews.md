# UVCanvas source reviews

## Pinned scope and inventory

Reviewed official repository commit [`e0ab64089c33ef0251932e2dafc99f82c5feff1b`](https://github.com/latentcat/uvcanvas/tree/e0ab64089c33ef0251932e2dafc99f82c5feff1b). The core package is `uvcanvas` v0.3.0 and declares MIT. It exports eight canvas shader components (Lumiflex, Zenitho, Novatrix, Velustro, Tranquiluxe, Opulento, Venturo, Xenon) and the presentation component Slides. The active documentation gallery lists seven shaders: it omits Venturo, although Venturo has a docs page and is exported by the package. Slides has its own docs page explicitly labeled unfinished. Five additional pages (Luminastra, Grandeurio, Artiflexa, Serenex, Quilluxe) are placeholder/stub names and are neither package exports nor active gallery entries; they are not component records. Source SHA-256 values and links for implementation, shader, style, examples, exports, dependency metadata and support files are in `catalog.json`.

## Shared shader runtime

All eight canvas effects mount an OGL `Renderer`, full-canvas `Triangle`, `Program`, and `Mesh`; append the generated WebGL canvas to a 100%-width/height div; draw continuously through `requestAnimationFrame`; resize on the global `window` resize event; and on unmount cancel the latest frame, remove the listener/canvas, and request `WEBGL_lose_context`. They have no pointer or click interaction, no visibility pause, no `prefers-reduced-motion` path and no IntersectionObserver pause. They resize to host dimensions only when the window resizes, not when a parent-only layout change changes host size. Consumers need a host with a definite nonzero height. These are source-derived details; no local runtime or live visual verification was performed.

Most OGL shaders capture input props only when the mount effect runs (`[]`). Later `color` prop changes do not update uniforms. Several exported props are inert or source-unimplemented as listed below. Continuous WebGL rendering has a real GPU/battery cost; use one deliberately contained effect rather than stacking many.

## Canvas effects

### Lumiflex

The fragment shader combines UV coordinates with a cosine phase (`0.5 + 0.3*cos(...)`) and adds an RGB tint. It reads as a continuously shifting, smooth multicolor field rather than a geometric object or user control. Default tint is `[0.3, 0.2, 0.5]`. It declares shared `time`, `speed`, `paused`, and `onReady` props plus `color`; time and speed are read from a current-props ref, but `paused` is never used and `onReady` is never called. `color` initializes a uniform once and is not synchronized after mount. Best Flozio fit: a contained, quiet backdrop behind a real product preview. Reject as a standalone section or where text contrast suffers. Tags: `gradient`, `cosine-field`, `animated`, `webgl`, `background`, `tint`.

### Zenitho

Creates a separate Stripe-derived Gradient renderer with four explicit colors: magenta `#ef008f`, cyan `#6ec3f4`, violet `#7038ff`, and gold `#ffba27`. The engine builds a multicolor layered noise wave field, tilts/deforms the surface, shades wave crests, and runs a continuous RAF loop. It uses viewport dimensions rather than the component host dimensions, listens for window resize, and pauses/restarts around scrolling through its own debounce path; the source's intersection-observer gating is commented out. There are no component props for color, speed, or pause. Cleanup disconnects the gradient and WebGL context. Strong fit only for a colorful launch/hero composition with matching palette; likely too expressive for Flozio's restrained product surfaces. Tags: `gradient`, `noise-waves`, `multi-color`, `scroll-pause`, `webgl`, `hero-background`.

### Novatrix

The full-screen triangle shader maps coordinates by aspect ratio and runs an eight-step cosine/sine recurrence, then remixes the phase into color. The result is a highly animated, fluid/moire-like abstract field. Its `color` prop is typed and used to seed `uColor`, but `uColor` is not read in the fragment shader, so changing it has no visual effect; the mount-only effect also means later prop changes do not update uniforms. It runs every frame with elapsed seconds, no controls. Conditional use behind a real focused hero; avoid adjacent dense text and interactive content. Tags: `abstract`, `moire`, `cosine-recurrence`, `continuous-motion`, `webgl`.

### Velustro

The shader defines hash helpers and a sinusoidal field, iteratively follows the field gradient, and colors the resulting velocity vector. The active `vector_mode` is constant zero; helper code for arrow visualization/mode one is dead in the final `main`, so the effect is color flow rather than visible vector arrows. It uses aspect-corrected host coordinates and elapsed seconds, with a continuous loop. The exposed `uColor` uniform is not used in the fragment output; no reduced-motion or pause path exists. This is among the heavier shader sources (303 GLSL lines and repeated field iterations). Conditional only for a single atmospheric background where active GPU cost and motion are justified. Tags: `flow-field`, `procedural`, `ribbon-like`, `shader-heavy`, `animated`, `webgl`.

### Tranquiluxe

Builds smooth value noise from a hash, layers several rotated/scaled noise octaves with unequal weights, then recursively warps the input through nested FBM. A piecewise RGB map converts the field into softened flowing cloud/plasma patches. `uTime` advances at elapsed seconds; the `color` prop and `uColor` uniform are not referenced by the fragment shader, so color customization is ineffective. No input interaction; continuous RAF. Good candidate for a subdued preview backdrop/section transition only if actual content remains legible. Tags: `fbm`, `noise-warp`, `cloud`, `plasma`, `animated`, `webgl`.

### Opulento

Implements a triangular-lattice contour field based on simplex noise. It derives isolines and contour points through marching-triangle interpolation, shades individual cells, overlays triangle grid and fine contour dots/lines, then mixes two stretched noise layers for a rough pencil/paper feel. The viewport pattern is rotated 15 degrees, drifts diagonally at `uTime/16`, and receives a vignette and gamma correction. `color`/`uColor` are not used in the final shader. No input control; high shader cost relative to simple gradient fields. Strong candidate for a data/process/editorial background where topographic meaning is relevant; reject behind dense form content. Tags: `topographic`, `contour-lines`, `triangular-grid`, `pencil-texture`, `slow-drift`, `webgl`.

### Venturo

Exported from the package and documented on its own route but omitted from the active component navigation/gallery. The fragment shader uses three fixed horizontal color stops (violet, pink, coral) and simplex noise with time-dependent x/y inputs to vary a height surface; this produces a softly undulating, colored wave field. It has the shared `time`, `speed`, `paused`, and `onReady` prop types: time/speed are read, but pause and ready are not implemented. Its `uColor` uniform is unused. The mount-only OGL lifecycle and window-only resize behavior apply. Conditional use as a brand-matched hero/launch wash. Tags: `noise-gradient`, `wave`, `violet-pink-coral`, `animated`, `exported-not-gallery-listed`.

### Xenon

Uses a fixed green-to-turquoise-to-blue vertical color ramp and modulates it with dense horizontal cosine scanlines (`sin(vUv.y*200 + time*3)`); brightness also increases with vertical position. The result is a retro raster/monitor surface, not a noise texture despite a stale source comment mentioning noise. It renders a WebGL 2 shader (`#version 300 es`) and supplies a custom vertex shader. The component exposes no documented props; `uColor` is initialized but unused. It runs continuously and cleans up its frame/listener/context on unmount. Conditional for deliberate technical/retro treatment; avoid if scanlines conflict with text or brand. Tags: `scanlines`, `retro`, `raster`, `color-ramp`, `webgl2`, `animated`.

## Slides (beta, source reviewed; unfinished)

`Slides` creates an isolated Jotai provider and a responsive 16:9 stage, derives a width-based `--svw` unit, and renders the current evaluated MDX module with `currentPage`, `totalPage`, `currentStep`, and `totalStep` constants plus a caller-supplied component map. `sliceMdxString` splits source at lines containing `---` and synchronously evaluates each segment as MDX with React JSX runtime. The default component map supplies styled H1/list renderers, Cover, and a black absolute Background wrapper. Per-slide metadata `step` controls left/right progression; `SlidesActionButton` invokes that same state transition. Left/right hotkeys step or change page; F toggles fullscreen and double-click toggles fullscreen. `children` can contain external controls/overlays.

The docs explicitly label Slides unfinished. It assumes a nonempty MDX array (current metadata is dereferenced), does not provide touch navigation or focus management, and its clickable div action control has no built-in keyboard semantics. The hotkeys are attached to the stage ref, so users must focus the stage before keyboard use as docs describe. Fullscreen promises are not caught. Metadata state is set from `useMemo`, and page/step atoms are scoped to this component's provider. Fit: conditional for internal deck/pitch authoring only if the unfinished status and accessibility gaps are acceptable; do not infer a production-ready customer-facing presentation feature. Tags: `mdx`, `slides`, `16:9`, `build-steps`, `keyboard-navigation`, `fullscreen`, `beta`.

## Completion and evidence limits

Source coverage is 8/8 exported canvas shaders plus 1/1 public beta Slides component. The active docs page lists seven canvas effects; Venturo is an exported/documented eighth effect not in that gallery. Five placeholder docs stubs are not exports and are not counted. All hashes and source paths are in `catalog.json`. Live verification is 0; all visual descriptions are inferred from JSX/CSS/GLSL source and official example code, not observed screenshots or runtime behavior.
