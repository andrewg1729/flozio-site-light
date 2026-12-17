# Avenra component research

## Evidence and limits

Official docs: https://docs.avenra.online/docs/liquid-glass/components. Repository: https://github.com/DevSam7t3/liquid-glass. Package metadata identifies `@avenra/liquid-glass` 1.2.0, MIT, zero runtime dependencies. The raw GitHub component wrappers are readable at branch `main`:

- [LiquidButton TSX](https://raw.githubusercontent.com/DevSam7t3/liquid-glass/main/registry/components/button/index.tsx)
- [LiquidSlider TSX](https://raw.githubusercontent.com/DevSam7t3/liquid-glass/main/registry/components/slider/index.tsx)
- [LiquidSwitch TSX](https://raw.githubusercontent.com/DevSam7t3/liquid-glass/main/registry/components/switch/index.tsx)
- [package.json](https://raw.githubusercontent.com/DevSam7t3/liquid-glass/main/package.json)

The three raw wrappers, all 14 exported UI factories and relevant shared core/math/filter/styles/types paths were directly read from `main`. The page payload does not provide a commit SHA or local files for hash pinning. `spring.ts` is listed in the official source tree but its payload was not retrievable, so exact spring equations/time constants are not verified. Source-level loops and targets are described where visible. The official code uses Chromium SVG refraction and specular layers with CSS blur/saturate fallback in Firefox/Safari; these are source inferences, not live-tested output. Component-source understanding is complete for the accessible `main` snapshot, but formal source completion remains open until the revision is pinned, hashes recorded and missing spring source recovered.

## LiquidButton — wrapper source reviewed; engine pending

Renders an otherwise empty native `<button>` host and delegates its label/effect to `createLiquidButton`. It forwards standard `ButtonHTMLAttributes` except native `onClick`; callers provide required `label`, optional engine `options`, and typed `events`. The wrapper creates the engine once on mount, destroys it on unmount, and calls `setLabel` when the label changes. Options are mount-time only. The factory sets missing native button `type` to `button`, inserts a `.lg-button-text` span, and adds the glass layers. CSS gives it inline-flex centering, 20px radius, 160×48px minimum dimensions, white bold letter-spaced text and pointer cursor. Hover targets 1.05 scale, stronger displacement and shadow; press targets 0.9 scale, reduced displacement and a different shadow. Mouse enter/leave/down/up and touch start/end kick spring RAF loops that stop once settled. Native button keyboard activation/click remains available, but the source has no keyboard-specific press animation. No reduced-motion branch was found.

The engine maps a 1D Snell refraction profile into a 2D rounded-rectangle displacement image and combines it with an SVG filter for blur, displacement, saturation and specular image. Chromium with SVG `backdrop-filter:url()` gets refraction; the source-detected fallback uses CSS `blur(8px) saturate(1.4) brightness(1.05)`. A `ResizeObserver` rebuilds maps when dimensions change. Shared defaults: bezelWidth 20, glassThickness 80, refractiveIndex 1.5, convexSquircle, blur 0.5, saturation 1.3, specularSlope 0.8, screen blend, auto dimensions and CSS-derived radius. Conditional Flozio fit: a single true CTA where the material is deliberate, not a default treatment. No local/browser visual claim is made.

## LiquidSlider — wrapper source reviewed; engine pending

Renders a `<div>` host and delegates control rendering and interaction to `createLiquidSlider`. `min`, `max`, and `value` are required; `options` and an event-handler map are optional. Initialization passes `{ min, max, value, blur: 0, ...options }`, so explicitly provided options can override blur. The effect skips initialization if the host already has children. Later `value` changes update the engine value; changes to min/max clamp the currently supplied value into the new bounds. Event handlers are detached by their original function identity. The forwarded ref is the host div.

Source builds a 330×18px rounded track, blue gradient fill, and 90×60px white thumb (scaled to 0.6 idle). The liquid thumb uses a composite SVG filter, refractive bezel and spring response: while dragging it expands to scale 1, fades toward translucent white, and increases displacement; after release it settles to idle. Pointer down captures the pointer; window pointer movement maps horizontal position to a clamped, stepped value and emits `input` only on changes; pointer up emits `change`. Assigning value updates it without emitting. CSS/JS geometry is fixed at 330px and no responsive media query is present. Source uses divs and does not implement keyboard handlers or ARIA slider semantics; this is a substantial accessibility limitation, not assumed away. Conditional Flozio fit: only a real setting with room for fixed-width control and a separate accessible interaction path if adapted.

## LiquidSwitch — wrapper source reviewed; engine pending

Renders a `<div>` host and delegates the toggle to `createLiquidSwitch`. `checked` makes it controlled; `defaultChecked` defaults false when uncontrolled. The wrapper forwards engine `change` to `onCheckedChange`, syncs controlled values into `instance.checked`, and removes its handler/destroys the instance during cleanup. `options` are applied at mount only. Its ref returns the engine handle, unlike Button/Slider refs, which expose their host elements.

Source builds a 160×67px dark inset track and an oversized 146×92px thumb scaled to 0.65. The thumb refracts the background; dragging compresses it, changes opacity/shadow and stretches it, while the track moves from faint white to vivid violet as state changes. Spring animation updates position, scale, opacity, track color and displacement; the RAF loop stops after springs settle and restarts on interaction. Mouse and touch can drag the thumb; tapping the track toggles. Touch movement prevents default scrolling. The host and track are divs with no role/keyboard handlers or ARIA state in these sources; no reduced-motion branch was found. Flozio fit is conditional on adding an accessible semantic interaction layer and using it for an actual binary preference.

## Other package factories — direct source review

The package entry point exports 14 unique UI factories. The three already described above (`createLiquidButton`, `createLiquidSlider`, `createLiquidSwitch`) also power the three React shadcn wrappers; the remaining 11 are documented here. All use `createLiquidGlass` and the shared spring/event cleanup utilities unless called out otherwise. The imperative flavor exposes its own setter/getter handles; it is not identical to React props. Shared Spring exact coefficients/equations are pending `spring.ts` retrieval.

### Cursor

`createLiquidCursor(container, {size=90, ...glassOptions})` appends a circular glass orb, makes a static container relative, and sets `cursor:none`. Mousemove follows local coordinates with x/y springs; hover scales to 1.6, mousedown to .7, and leave fades it. Destroy removes the orb and restores the container cursor. It has no touch path and should not replace the cursor for general site navigation. Flozio fit: reject except for a dedicated desktop canvas interaction.

### Input

`createLiquidInput(target, {placeholder='', value='', type='text', ...glassOptions})` creates a native input in a 340×60 host. Focus targets 1.05 scale and blur 1; each input adds opposing x/y spring velocity to create a small wobble, then emits value. Handle supports value/focus/blur. The API has no label/name/required/disabled options, and the returned handle does not expose the child input as a form integration API; provide labels and verify form wiring before use. Flozio fit: conditional for a real short field only if integration requirements can be met.

### Textarea

`createLiquidTextarea(target, {placeholder='', value='', rows=4, ...glassOptions})` creates a native textarea in a 340px grid/ghost wrapper with a rows-derived minimum height. The source actually resets and reads `scrollHeight` on every input, sets a definite wrapper/input height, and mirrors content into `data-replicated-value`; focus scales 1.02, typing wobbles and resizes, blur emits change. Source comments mention a CSS ghost measurement method, but the actual implementation also uses synchronous layout reads. It lacks built-in label/name attributes and reduced-motion handling. Flozio fit: conditional for a real feedback field with host-provided labeling.

### Select

`createLiquidSelect(target, {options=[], value='', placeholder='Select…', ...glassOptions})` is a custom glass shell around a full-size transparent native `<select>`, preserving native keyboard selection. It draws the selected label and a chevron; focus grows to 1.03 and rotates the chevron 180°, blur resets; change syncs value/label and emits both. Fixed 340×60 host; caller must provide accessible name and form attributes. Flozio fit: candidate for real constrained choices when correctly labeled.

### Checkbox

`createLiquidCheckbox(target, {checked=false, label='', ...glassOptions})` draws a 36px rounded glass box and white SVG checkmark; an optional text label sits beside it. It sets `role=checkbox`, `tabindex=0`, and `aria-checked`, toggles on click, Space, or Enter, updates ARIA and springs the checkmark/box, and emits change. It is not a native input and has no form name, disabled or indeterminate state. Flozio fit: candidate for preferences/acknowledgements only if form semantics are supplied.

### Radio group

`createLiquidRadio(target, {options=[], value='', ...glassOptions})` creates a vertical group of labeled 28px refractive circles with spring-scaled selection dots. Each item has `role=radio`, `aria-checked`, and roving tabindex; click/Space/Enter selects, arrow keys cycle focus, and handle can read/set value or replace options. The inspected code sets item roles but no outer `role=radiogroup`; it has no native form submission. Flozio fit: candidate for mutually exclusive onboarding/configurator choices when semantics are completed.

### File upload

`createLiquidFileUpload(target, {accept='', multiple=false, placeholder='Drop files here or click to browse', ...glassOptions})` creates a responsive-width (max 340px), 160px-high glass dropzone with upload glyph, prompt and filename area. A transparent native file input spans the host; accept/multiple pass through. Drag enter highlights and scales to 1.04; drop or native input change updates names and emits the FileList. Handle exposes files and `clear()`. It does not validate size/count or upload files; caller supplies real upload workflow and accessible focus treatment. Flozio fit: candidate for genuine user media/doc uploads only.

### Date picker

`createLiquidDatePicker(target, {value='', placeholder='Select date', min='', max='', ...glassOptions})` renders a 340×60 glass field and 304px dark frosted calendar dialog with month arrows, weekday headings and seven-column day buttons. ISO strings initialize/return the value; min/max dates disable unavailable days. Click toggles; outside click closes; selected date emits Date and ISO string; popup springs from y−6px/97% to rest. The display div has `aria-haspopup` and `aria-expanded`, but no tabindex/trigger role or focus management was found; navigation/day controls are buttons, but there is no calendar keyboard model. Flozio fit: conditional only after keyboard/focus semantics are addressed.

### Dial

`createLiquidDial(target, {value=0, ...glassOptions})` draws a 140px circular glass knob and white indicator. Pointer capture and polar-angle deltas rotate it continuously across the ±180° seam; a spring scales to 1.05 while dragging and settles at 1; each pointer move emits accumulated degrees. No range/step/keyboard/ARIA value or explicit touch behavior is provided. Flozio fit: reject as a normal setting; conditional for a specialized creative control with a mapped range and accessible alternative.

### Tooltip

`createLiquidTooltip(target, {trigger, text='', ...glassOptions})` positions a fixed 140×46px absolute glass pill 14px above the trigger. It starts hidden at y+20 and half scale; mouseenter/focus shows and mouseleave/blur hides with a spring, and the handle also exposes show/hide/toggle/setText. It requires a correctly positioned parent and has no tooltip role/`aria-describedby` wiring; nowrap risks clipping. Flozio fit: conditional for short contextual help with accessible description association.

### Progress

`createLiquidProgress(target, {value=0, ...glassOptions})` creates a glass overlay and animated fill for values clamped to 0–100. Setting value targets a progress spring, adds vertical squash velocity and emits change; the frame loop stops when settled. It is not interactive and source does not add `role=progressbar` or ARIA min/max/current values. Flozio fit: conditional for truthful upload/task progress after adding accessible status semantics.

## Variation and adjacent APIs

The official shadcn registry enumerates exactly the three React wrappers above. The package public API exports 14 UI factories total; the additional 11 are each directly source-reviewed above. `createLiquidGlass` is a shared surface engine and `init()` is a data-attribute initializer, not additional UI components. No React wrappers are published in the registry for the other 11. The factory and React flavors share behavior-bearing engines but differ in lifecycle and API shape; the React wrappers initialize once, synchronize selected props, and clean up on unmount.

Other Avenra products listed on the docs home are React Step Form (multi-step form toolkit) and MetadataX (SEO utilities). They are separate products and not counted in Liquid Glass component inventory.

## Pinned source, demo and completion

The reviewed checkout is the official MIT repository `DevSam7t3/liquid-glass`, detached at commit `3092b5b57f2b8a4253e3bf15a2c7a39e75394d1b` (2026-08-11; package version 1.2.0). The manifest records SHA-256 hashes for the 14 factory implementation source, shared engine/math/filter/spring/emitter/types/entry/init, all three React wrappers, registry, CSS, package metadata, license, and consolidated official demo. Package metadata reports zero runtime dependencies.

The official demo invokes all 14 factories and shared glass utility. It confirms the intended sample configuration for each: button interaction/event logging; switch initialized on; slider 0–100 at 30 with input/release events and a timed programmatic update to 60; three glass presets (convex squircle and convex circle, with differing thickness/index); cursor size 90; input/textarea focus and input events; dial angle readout; tooltip show/hide; progress controls for decrement/increment/random; four select choices; three checkbox states; three radio choices; multi-image upload; and date picker constrained to 2020–2030. These are official code examples, not runtime observations.

`spring.ts` uses explicit Euler integration: force is `(target - value) * stiffness`, drag is `velocity * damping`, velocity and value are advanced by `dt`; defaults are stiffness 300 and damping 20. Settled means both absolute target distance and velocity are below 0.001. This confirms the component descriptions' spring behavior. The demo and source do not add a reduced-motion branch.

Current: 14/14 unique package UI factories source-reviewed; 3/3 React registry flavors compared; official example/configuration, shared implementation paths, support files, license, dependencies, limitations, Flozio fit and tags recorded. Source-goal complete; live-verified 0. React Step Form and MetadataX are separate products and out of scope.
