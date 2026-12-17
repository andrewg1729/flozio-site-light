# Remocn direct source reviews

## Pinned inventory

Repository `Remocn/remocn` is pinned at `7aebcbe6514ed9e54e3a4a6786f83f8425a4a9af`; repository `LICENSE` is MIT. Four registry manifests publish 432 component records (282 Remocn motion elements, 45 Remocn UI elements, 100 animated icons, 5 video templates) and 6 `registry:lib` support records. No per-item paid labels or alternate implementation flavors are present in these manifests. Payload files, supplemental `config.ts`/preview files and hashes are captured in `catalog.json`; the separate main `registry.json` is an empty generated shell, so the four included registries are the actual inventory source. Direct source review is complete: 432/432 components and 6/6 support libraries; the saved cursor is at the end of the catalog.

## Soft Blur In (`soft-blur-in`)

**Source flavor:** one published Remotion implementation; no alternate flavor. The official `config.ts` provides `text` (“Think different.”), blur 12 (1–30), font size 72 (12–160), color `#171717`, weight 600 (400/500/600/700), 600×100 customizer bounds, 60-frame composition and white preview backdrop. Implementation also exposes `speed` (default 1; absent from customizer controls) and `className`.

The source splits text with `Array.from` and independently renders each code point as an inline-block span. Over 27 frames, characters fade from 0 opacity and blur 12px to crisp/opaque using cubic Bezier `(0.22,1,0.36,1)`, staggered one frame apart; vertical travel from 16px to 0 completes in 9 frames. The wrapper centers content in a transparent absolute full-inset div; typography uses tight `-0.05em` tracking and Geist/system sans. Every property derives deterministically from `useCurrentFrame() * speed`; it settles and does not loop or respond to user input. The 60-frame customizer duration leaves time after the final character settles.

`text` is required in TypeScript despite its customizer default; no line-wrap, responsive-font, reduced-motion, pointer, keyboard or touch branch is implemented. Complex grapheme clusters may split across code points. `fontSize`, blur and speed accept arbitrary runtime values beyond customizer ranges. Fit: conditional fit for a short, high-contrast launch/title card rendered in a Remotion composition; do not use as an interactive DOM headline or alongside dense body copy.

**Tags:** `remotion-per-character-title-reveal`, `27-frame-opacity-and-blur-settle`, `9-frame-16px-rise`, `one-frame-character-stagger`, `bezier-0-22-1-0-36-1`, `centered-geist-tight-tracking`, `settles-no-loop-no-user-trigger`, `speed-public-prop-hidden-from-customizer`, `codepoint-not-grapheme-segmentation`, `video-composition-only`.

## Per Character Rise (`per-character-rise`)

**Source flavor:** one published implementation. Config defaults: “One more thing.”, distance 32px (0–120), font 72 (12–160), `#171717`, weight 600 with 400/500/600/700 options, 570×100, 60 frames, white backdrop. Public source also has `speed=1` and `className`; speed is not exposed in the config controls.

Each `Array.from(text)` code point is a separate inline span. Local frame is global frame×speed minus one frame per character. Opacity moves 0→1 over 21 frames with cubic `(0.2,0.8,0.2,1)`; vertical offset moves configurable distance→0 over 10 frames with a distinct `(0.2,0.8,0.6,0.85)` travel easing. Letters remain sharp (no filter); layout is the same centered transparent absolute wrapper, Geist/system sans and tight tracking. Deterministic frame animation settles; no looping, event trigger or user interaction exists.

Required source prop `text` is only given a customizer default. No responsive typography, wrapping strategy, reduced-motion or input handling is encoded, and customizer limits are not runtime clamps. Unicode combining/emoji sequences can separate. Fit: conditional fit for crisp kinetic launch/section-title footage in Remotion when restrained per-character entrance is useful.

**Tags:** `remotion-crisp-per-character-rise`, `configurable-distance-32px-default`, `21-frame-fade-and-10-frame-travel`, `one-frame-stagger`, `separate-opacity-and-travel-beziers`, `sharp-no-blur`, `speed-prop-hidden-from-customizer`, `settles-no-loop`, `video-composition-only`.

## Bottom Up Letters (`bottom-up-letters`)

**Source flavor:** one published implementation. Config defaults: “Shift”, 3-frame stagger (1–12), distance 46px (0–120), font 72 (12–160), `#171717`, weight 600 (400/500/600/700), 190×100, 60 frames, white backdrop. Source also exposes `speed=1` and `className`; config does not expose speed.

The wrapper centers a single tight-tracked Geist/system sans line. `Array.from` creates individual spans; character *i* starts at frame `globalFrame*speed - i*staggerDelay`. Each fades from 0→1 over 12 frames and rises from `distance`→0 over 7 frames, using cubic `(0.18,1,0.32,1)` with clamped extrapolation. At the default stagger, the motion creates a pronounced staircase/cascade and settles within the 60-frame composition; it has no loop, click/hover trigger or interactive behavior.

Text is a required API prop despite the config default. No auto-fit/wrapping, reduced-motion branch or runtime validation of ranges is present; narrow 190px customizer bounds can clip long copy. Character segmentation is by code point, not grapheme. Fit: conditional fit for one short word or compact logo/title beat in a Remotion video; its 3-frame default stagger is visually stronger than the other two reviewed titles.

**Tags:** `remotion-staggered-bottom-up-title`, `3-frame-default-character-stagger`, `12-frame-fade-and-7-frame-travel`, `46px-default-rise`, `cubic-0-18-1-0-32-1`, `190px-customizer-canvas`, `speed-prop-hidden-from-customizer`, `settles-no-loop`, `codepoint-not-grapheme-segmentation`, `video-composition-only`.

## Top Down Letters (`top-down-letters`)

**Source flavor:** one implementation. The config defaults to “Signal”, 3-frame stagger, 46px distance, 72px font, weight 600, dark gray, 230×100 canvas, 60-frame duration and white backdrop; source also takes speed (1) and className, with speed omitted from controls. It directly mirrors Bottom Up Letters: per-code-point spans, 12-frame fade, 7-frame travel and shared `(0.18,1,0.32,1)` easing, but starts at `-distance` and falls toward baseline. With 3-frame default stagger it cascades one glyph at a time and settles. No loop, input interaction, responsive font sizing, wrapping strategy or reduced-motion branch. Uses absolute centered composition and fixed default 72px typography. Fit: conditional fit for a short downward-arriving title in a Remotion clip; choose this or its bottom-up counterpart based on the intended visual direction, not both in one heading.

**Tags:** `remotion-staggered-top-down-title`, `3-frame-stagger`, `12-frame-fade-and-7-frame-drop`, `46px-default-distance`, `same-easing-as-bottom-up-letters`, `speed-prop-hidden-from-customizer`, `settles-no-loop`, `video-composition-only`.

## Spring Scale In (`spring-scale-in`)

**Source flavor:** one implementation. Config default is “Fast. Crisp. Fluid.” with scaleFrom 0.7 (0.1–1 by .05), word stagger 3 frames, 72px font, weight 600, dark gray, 720×100, 60 frames and white backdrop; source also accepts speed (1) and className (speed is not configurable in UI). It splits on literal spaces and scales/fades each word from 0.7/transparent to 1/opaque over 11 frames using cubic `(0.34,1.56,0.64,1)`, an overshooting easing rather than a physics spring. Words are inline-block with 0.25em right margin, center-aligned in transparent full-inset absolute wrapper; tracking is `-0.03em`. The sequence settles and does not repeat or respond to input.

Consecutive/leading spaces become empty word spans and every word gets a trailing margin; use short clean copy. Customizer range is not runtime validation. There is no responsive wrapping control or reduced-motion branch. Fit: conditional fit for a short multiword product statement in Remotion, where the slight overshoot adds emphasis; it is not a true spring simulation.

**Tags:** `remotion-per-word-scale-in`, `11-frame-opacity-and-scale`, `0-7-default-scale-start`, `3-frame-word-stagger`, `overshoot-bezier-not-physics-spring`, `literal-space-splitting-and-trailing-word-margin`, `speed-prop-hidden-from-customizer`, `settles-no-loop`, `video-composition-only`.

## Micro Scale Fade (`micro-scale-fade`)

**Source flavor:** one implementation. Config default “Welcome to motion.”; scaleFrom 0.96 (range 0.8–1, 0.01 steps), font size 72, weight 600, `#171717`, 680×100 canvas, 60 frames, white backdrop. Source exposes speed (1) and className beyond controls. Unlike Spring Scale In this animates the entire string as one inline block: opacity 0→1 and scale .96→1 over 18 frames with cubic `(0.32,0.72,0,1)`. No per-character/word stagger, blur, bounce, trigger or looping. Centered transparent wrapper, Geist/system sans, `-0.03em` tracking.

Source has no wrapping/auto-fit, reduced-motion or responsive font branch. No runtime clamp for scaleFrom or speed. Fit: candidate for restrained legibility-preserving entry on a compact title or label within a Remotion sequence; less conspicuous than individual-letter treatments.

**Tags:** `remotion-whole-string-micro-scale-fade`, `18-frame-fade-and-0-96-to-1-scale`, `single-cubic-ease-no-stagger`, `font-size-72-default`, `speed-prop-hidden-from-customizer`, `settles-no-loop`, `video-composition-only`.

## Scale Down Fade (`scale-down-fade`)

**Source flavor:** one implementation. Config: “Quietly refined.”, 72px, weight 600, `#171717`, 600×100 canvas, 90 frames, white backdrop. Code also accepts speed 1 and className. Entire text enters over 16 frames (opacity 0→1, y 8→0, scale 1.04→1; cubic `(0.22,1,0.36,1)`) then exits during the last 11 composition frames (opacity fades, y 0→−8, scale subtracts 0.06; cubic `(0.64,0,0.78,0)`). `exitStart=max(16,duration−11)` prevents entrance/exit overlap for very short durations up to a point. It is a finite title beat, not a loop or user-triggered transition.

Animation uses `useCurrentFrame()*speed` but reads raw `durationInFrames` for exit scheduling; non-default speed therefore moves the exit relative to the composition boundary. Very short durations may produce an invalid reversed interpolation range when `exitStart > duration`. No responsive wrap/auto-fit, reduced-motion or input-interaction branch. Fit: candidate for concise title card that should clear itself at clip end; verify duration/speed pairing when customizing.

**Tags:** `remotion-whole-string-enter-and-exit`, `16-frame-1-04-scale-and-8px-enter`, `last-11-frame-fade-up-and-0-06-scale-down`, `duration-aware-finite-title`, `speed-can-desynchronize-exit-from-duration`, `no-loop-or-input-trigger`, `video-composition-only`.

## Blur Out Up (`blur-out-up`)

**Source flavor:** one implementation. Config: “Clear in, airy out.”, one-frame word stagger (0–8), 72px, weight 600, dark gray, 720×100, 90-frame duration and white backdrop. Source also accepts speed, not exposed in config. `text.split(" ")` creates word spans with 0.25em trailing margin. Each word enters over 17 frames, 10px below and 6px blur to clear baseline, then exits staggered near composition end: opacity fades across 14 frames, blur grows 0→8px, and it rises −14px only during exit frames 8–14. Enter and exit use separate ease-out curves `(0.22,1,0.36,1)` and `(0.64,0,0.78,0)`. Exit begins after the whole staggered entrance and is aligned so the final word completes at clip end for the default speed.

Literal-space splitting yields empty spans for repeated spaces; no wrapping or grapheme awareness, responsive font sizing, reduced-motion branch or pointer behavior. As with other components, `speed != 1` shifts frame progression against unscaled duration and can leave the exit early/unfinished. Fit: conditional fit for a short multiword line that should dissolve upward at the end of a Remotion scene.

**Tags:** `remotion-per-word-blur-enter-and-exit`, `17-frame-clear-in-with-10px-rise`, `staggered-14-frame-exit-last-word-at-clip-end`, `exit-blur-8px-and-rise-14px`, `literal-space-splitting`, `speed-can-desynchronize-end`, `no-loop`, `video-composition-only`.

## Focus Blur Resolve (`focus-blur-resolve`)

**Source flavor:** one implementation. Config default “Focus resolves clearly.”; blur 14 (1–30), 72px, weight 600, dark gray, 870×100, 90 frames, white backdrop. Public source also accepts speed=1 and className. Whole string enters over 23 frames: blur 14px→0, opacity 0→1, y 14→0, scale 1.01→1. It exits in the final 16 frames: opacity 1→0, blur 0→10px, y 0→−10; scale stays at the entrance-completed 1. Both phases use the shared enter/exit cubic curves. Finite frame-driven composition effect, with no repeat or user trigger.

Exit timing reads raw duration while current frame is multiplied by speed, so speed changes alter the endpoint; custom short compositions can create a reversed range because `exitStart` is clamped only to `enterDur`. Fixed CSS pixel font and no reduced-motion or responsive branch. Fit: candidate for a short heading/word that should sharpen into focus and dissolve when the Remotion shot ends.

**Tags:** `remotion-whole-string-focus-resolve-and-blur-exit`, `23-frame-14px-blur-and-14px-rise`, `final-16-frame-10px-blur-and-10px-rise-out`, `1-01-to-1-enter-scale`, `composition-duration-aware-exit`, `speed-can-desynchronize-end`, `no-loop`, `video-composition-only`.

## Lens Zoom (`lens-zoom`)

**Source flavor:** one exported Remotion `TransitionPresentation`, not a normal in-scene title. The API is the broadest reviewed so far: separate in/out scale, FOV, blur and rotation endpoints; anticipation, lens-step count, blur-sample count/gain/fade; shake amount/frequency/cycles/translation/rotation; RGB channel scales; letterbox aspect; render width/height and distortion center. Customizer only exposes lensSteps (9, range 4–32), blurSamples (7, 2–32), shakeAmount (50, 0–300) and shakeTranslatePx (73, 0–80). `LENS_ZOOM_DURATION_IN_FRAMES=28`; official snippet runs two 70-frame scenes with this transition, which renders Scene A exiting in transition half 1 and Scene B entering in half 2.

Default exit transforms prior scene from scale 100→150, FOV 0→160°, blur 0→60, rotation 0→−15°; the incoming scene uses scale 135→100, FOV 135→0, blur 45→0, rotation 345→360°. It builds fisheye-like radial magnification rings by solving radius with 24 bisection steps and clips nested repeated scene layers to generated circular SVG paths. Motion blur adds weighted, overscaled copies; defaults differ for red/green/blue scales (1.01/1/0.99), so each transition half renders channel-separated scene copies with SVG color matrices and screen blending. Deterministic smooth value-noise shake is seeded, fps-scaled, and enveloped through four transition-progress stops. Optional letterbox bars are computed from target aspect.

This is visually dramatic, computationally heavy (ring copies × blur samples × three RGB channels by default), and depends on Remotion Transitions, CSS `clip-path:path()`, SVG filters and blend modes; it is suited to rendered video rather than ordinary page UI. The SDK integration is mandatory: call `lensZoom()` from a `TransitionSeries.Transition` with linear timing; `useCurrentFrame` also reads a scene child potentially rendered repeatedly. Anticipation only activates when `anticipateScale < inScaleFrom`; default values make it inactive. No pointer/keyboard/touch trigger: the sequence follows transition progress. Fit: conditional fit as a single cinematic scene cut in a launch or product film, not for frequent site navigation or a performance-sensitive web surface.

**Tags:** `remotion-transition-presentation-scene-cut`, `28-frame-two-half-exit-then-enter`, `fisheye-radial-ring-clipping-and-magnification`, `weighted-layer-motion-blur`, `default-rgb-chromatic-fringe`, `seeded-progress-enveloped-shake`, `optional-letterbox`, `heavy-scene-multiplication-per-render`, `css-path-svg-filter-and-screen-blend-dependencies`, `customizer-exposes-only-four-of-many-props`, `cinematic-video-only`.

## Line By Line Slide (`line-by-line-slide`)

**Source flavor:** one implementation. Config text defaults to two lines (“Think different.” / “Do more.”), distance 48px (0–160), font 72, weight 600, 600×200 canvas, 90 frames, white backdrop; source adds speed and className. It splits on literal newline and renders a left-aligned stack of block lines inside a centered composition. Each line fades in over 27 frames while sliding from −48px to 0 over 14 frames; enter lines stagger four frames. Near the composition end, each line fades and exits right by `distance` over 18 frames, with translation during exit frames 8–18 and two-frame exit stagger. Exit starts no earlier than the full entrance. Cubics are `(0.22,1,0.36,1)` for enter and `(0.64,0,0.78,0)` for exit.

Large line counts can push the ending beyond the 90-frame config; speed changes frame progression but exit scheduling uses unscaled duration. Leading/trailing newlines make blank rows. Text wraps naturally within layout but there is no sizing/overflow policy, reduced-motion or pointer response. Fit: candidate for a short two-to-four-line manifesto or feature statement in a Remotion clip where reading order matters.

**Tags:** `remotion-multiline-left-aligned-entrance-and-exit`, `newline-per-line-blocks`, `27-frame-fade-14px-enter-from-left`, `four-frame-enter-stagger`, `18-frame-staggered-exit-to-right`, `exit-is-duration-aware`, `many-lines-can-exceed-config-duration`, `speed-can-desynchronize-exit`, `video-composition-only`.

## Per Word Crossfade (`per-word-crossfade`)

**Source flavor:** one implementation. Config swaps “Beautifully simple.” to “Designed for focus.” with 72px type, weight 600 and 720×100 canvas; source also accepts speed and className. Two independently centered text layers overlap. From-words split on spaces, start visible, then fade out over 15 frames with one-frame stagger and lift 6px only during the last nine frames. To-words begin below (8px) and transparent, arrive over 21 frames with two-frame stagger. New start is derived from the from-text word count and constants: a nominal five-frame overlap plus 2-frame microdelay yields a 3-frame overlap between end of the outgoing sequence and first incoming word. Both use their own easing curves. This is a fixed frame swap, not content-aware word matching; it crossfades whole word runs rather than pairing changed words.

No useVideoConfig duration alignment exists, so caller must leave enough frames for the longer incoming word sequence; the stack may outlast the intended shot. `split(" ")` retains empty spans for repeated spaces and adds a margin after every token. Speed changes frame timing while newStart remains an unscaled constant. No reduced-motion or user-input branch. Fit: candidate for a deliberate two-phrase copy change in a Remotion title card, not live text updates in the Flozio site.

**Tags:** `remotion-two-phrase-per-word-crossfade`, `15-frame-staggered-outgoing-word-fade`, `21-frame-incoming-fade-and-8px-rise`, `three-frame-default-overlap-after-microdelay`, `whole-words-no-semantic-diff-matching`, `literal-space-splitting`, `no-composition-duration-alignment`, `video-composition-only`.

## Word Stream (`word-stream`)

**Source flavor:** one implementation. Config text is three pipe-separated phrases; font 72, word gap 6 frames, hold 18, drift 2px/frame, 700×110 canvas, 100-frame duration. Each phrase appears centered with each word fading over three frames at the configured gap. While visible, the full phrase drifts horizontally from right toward center; prior phrases slide left over five frames before the next phrase. The last phrase remains visible indefinitely. Phrases split on `|`, trim, and split on literal spaces.

`wordStreamLength()` returns the last word's reveal completion but omits phrase hold and prior phrase exit, so it is not a sufficient sequence-duration estimate. Speed affects frame timing but the helper has no speed parameter. Single-line no-wrap layout can clip long phrases. Fit: candidate for a three-beat product positioning title sequence in Remotion, after extending the composition duration for the hold and exit.

**Tags:** `remotion-multi-phrase-word-stream`, `pipe-separated-phrases`, `three-frame-word-opacity-reveal`, `configurable-word-gap-and-hold`, `small-linear-drift-through-phrase`, `previous-phrase-exits-left`, `720p-customizer-canvas`, `duration-helper-omits-hold-and-exit`, `literal-space-width-margin`, `no-loop-after-last-phrase`, `video-composition-only`.

## Word Push (`word-push`)

**Source flavor:** one implementation. Default phrase is “move at your own pace”, 72px, word gap 10 frames, acceleration multiplier 0.8, 760×110 canvas, 90-frame config. Words fade over two frames; reveal intervals shrink geometrically. The entire line drives left over 12 frames, while each unrevealed word starts offset right by half an em and moves into place over 12 frames. `wordWidth` is estimated as half an em per codepoint plus a 0.22em space, not measured from the actual font, so proportional fonts can cause incorrect push spacing. `wordPushLength` ignores speed; no exit or hold is scheduled. Empty trimmed text produces no words.

Fit: short kinetic tagline in Remotion when later words should arrive progressively faster; keep copy short because its layout calculation estimates rather than measures widths.

**Tags:** `remotion-accelerating-word-reveal`, `2-frame-word-opacity`, `12-frame-leftward-line-drive`, `geometric-word-gap-acceleration`, `estimated-half-em-word-width`, `overshoot-word-offset`, `duration-helper-ignores-speed`, `long-copy-width-estimate-can-drift`, `no-loop`, `video-composition-only`.

## Sheen Slide In (`sheen-slide-in`)

**Source flavor:** one implementation. “Introducing” defaults at 72px in a 620×120 white-backed, 70-frame preset. Text starts 1.8em plus 0.28em to the right (both exponential settling terms), fades in over four frames, and a blue gradient overlay sweeps across the glyphs from frame 0 to 48, then fades out by frame 58. At `exitAt=60`, it scales to 90% and disappears in four frames. `exitAt` is configurable but `speed` is accepted by the component and hidden from the customizer. The source returns a transparent empty canvas once exit completes; it has no interactivity or loop.

Fit: one short product-name reveal in a Remotion launch clip; align `exitAt` and speed with the scene duration because the preset exit begins near the end of the 70-frame sample.

**Tags:** `remotion-text-sheen-sweep`, `initial-exponential-horizontal-settle`, `blue-sheen-default`, `sheen-sweep-0-to-48-frames`, `fade-in-four-frames`, `exit-at-configurable-frame`, `four-frame-scale-down-clear`, `hidden-speed-control`, `text-shadow-layer-aria-hidden`, `fixed-70-frame-preset`, `video-composition-only`.

## Squeeze In (`squeeze-in`)

**Source flavor:** one implementation. “Remocn” defaults to 72px, three-frame character stagger, 0.03em extra gap and a 620×110, 60-frame white preset. It renders codepoints as inline-blocks and reveals the full string with a CSS clip-path wipe from right to left. After the last character's scheduled start (`characterCount × stagger`), letter gaps shrink toward zero over 16 frames; a matching negative horizontal anchor counteracts the total spacing change. There is no per-character opacity, translation, exit, or speed-aware length helper. `squeezeInLength()` returns `characterCount × stagger + 16`, one stagger longer than the final start plus squeeze tail; complex grapheme clusters are split into codepoints, not graphemes.

Fit: brief wordmark or compact heading reveal in Remotion; allow for the stagger and 16-frame squeeze tail when setting composition duration.

**Tags:** `remotion-character-mask-wipe`, `unicode-codepoints-via-arrayfrom`, `three-frame-default-character-stagger`, `sixteen-frame-letter-spacing-squeeze`, `configurable-extra-gap-em`, `clip-path-reveals-whole-text`, `duration-helper-one-stagger-too-long`, `no-opacity-or-exit`, `no-speed-aware-length-helper`, `video-composition-only`.

## Fog Rise (`fog-rise`)

**Source flavor:** one implementation. “Remocn” defaults to 304px blue type, white background, 90 frames, with per-character center-out stagger (5 frames/ring), 0.17em blur, 55° initial 3D tilt, 5×font-size perspective, 0.85em rise, spring mass 1.3/stiffness 60/damping 13, and 0.07em inter-character spread. Center characters start first; outer rings fade in over 18 frames. A Remotion spring drives the whole word from lifted/tilted to settled. `resolveFrames` is exposed but does not affect this spring calculation; it only influences blur interpolation. `exitAt` triggers constant-acceleration downward travel, not a fade/clear. Continuous `drift` moves the title down every frame. `fogRiseLength()` estimates only the outer-ring delay and `resolveFrames`, omitting fade tail and exit; default size is unusually large for a title and codepoints may split graphemes.

Fit: dramatic single display title on a large Remotion canvas. Keep it short, size it deliberately, and include the entire drift/exit in scene timing.

**Tags:** `remotion-center-out-character-convergence`, `frame-based-physics-spring`, `per-character-opacity-and-blur-stagger`, `3d-rotate-x-perspective`, `font-size-304-default`, `continuous-downward-drift`, `quadratic-downward-exit-no-fade`, `resolveframes-prop-does-not-drive-spring`, `length-helper-omits-fade-tail`, `codepoints-not-graphemes`, `video-composition-only`.

## Caret Swap (`caret-swap`)

**Source flavor:** one implementation. Demo changes “Executing it?” to “That's where everyone quits” at frame 20; a gradient caret leads the transition by seven frames, expands to cover the old phrase over six frames, collapses over seven, idles seven frames, then types the replacement with geometrically accelerating character intervals (`TYPE_ACCEL=0.96`). The caret blinks every eight frames after typing completes. It uses fixed 0.52em character-width estimates to reposition the typed phrase; differing glyph widths can shift the centering. `typeSpeed` controls timing while source's frame-based schedule is deterministic video playback, not an editable input. Config uses a 100-frame preset and long replacement strings can outlast it; length helper includes the main sequence but not the post-type blink.

Fit: scripted before/after phrase in a Remotion explainer; treat it as editorial replacement rather than a live text input and keep replacement copy concise.

**Tags:** `remotion-text-replacement-via-caret-wipe`, `7-frame-caret-lead`, `6-frame-expand-and-7-frame-collapse`, `accelerating-character-type-on`, `gradient-caret-blink`, `fixed-0-52em-character-width-estimate`, `long-copy-center-shift-can-drift`, `customizer-100-frame-preset`, `frame-based-not-live-input`, `video-composition-only`.

## Zoom Words (`zoom-words`)

**Source flavor:** one implementation. “Still piecing together tools” defaults to 64px lavender, zoom 2.2, 12 frames/word, 0.5 anchor, 0.04em initial blur, and 75 frames against a dark-to-violet gradient. The clipped viewport contains a scaled horizontal line; a camera translation follows estimated cumulative word widths as a phrase eases in. Each word fades, sharpens, and shifts from a small down-right offset; global blur also clears over 60 frames. Width is estimated from codepoint count at 0.52em plus 0.3em per word, so camera framing can drift for proportional fonts. `zoomWordsLength()` ignores speed; no hold or exit occurs, and content remains a one-line no-wrap sequence.

Fit: short slogan or statement in a Remotion video when a camera scan is useful; 2.2× zoom and single-line clipping call for concise copy.

**Tags:** `remotion-zoomed-horizontal-word-reveal`, `camera-pan-follows-revealed-phrase`, `configurable-anchor-and-global-zoom`, `initial-global-and-per-word-blur`, `word-fade-plus-small-diagonal-offset`, `estimated-font-width-camera-travel`, `literal-whitespace-normalized`, `duration-helper-ignores-speed`, `no-hold-or-exit`, `video-composition-only`.

## Centered Word Build (`centered-word-build`)

**Source flavor:** one implementation. “everything we learn from” defaults to 52px warm cream on a red/orange radial background, 75 frames. First two word gaps are even; following gaps shrink by factor 0.75. Each new word rises 0.18em while the assembled phrase gains 0.035 scale per word. At frame 51 the phrase exits using a left-to-right mask (opaque region advances from the right); default exit lasts 12 frames. If the last word appears after `exitAt`, it can be hidden or clipped by the exit. Sequence-length helper chooses the greater of last reveal plus settle and exit end, but not a speed-adjusted duration. It is a centered single-line phrase inside overflow-hidden clipping.

Fit: short editorial phrase build in Remotion; delay `exitAt` or reduce word count to avoid the mask cutting off the final words.

**Tags:** `remotion-accelerating-centered-word-build`, `two-even-initial-beats-then-geometric-acceleration`, `per-word-rise-and-camera-scale-step`, `last-word-can-overrun-fixed-exit`, `left-to-right-gradient-mask-exit`, `customizable-exit-at-and-duration`, `duration-helper-accounts-fixed-exit`, `single-line-overflow-hidden`, `video-composition-only`.

## Inline Pill Takeover (`inline-pill-takeover`)

**Source flavor:** one implementation. A sentence with an inline pill starts as a short dash, expands to 260px over 12 frames, reveals pill copy from frame 3, and grows another 8%×16% from frames 12–36. Surrounding text starts fading and blurring at frame 2, finishing by frame 18. At the same time, a camera scale begins at frame 12, eases to 1.25 before frame 23, then jumps to 86% of the configured takeover scale at frame 24 and settles over six frames (default final 2.15x). Defaults are 52px cream text over a warm radial background, 45-frame preset. `expandFrames`, `pillGrow*`, `outerExitFrames`, `takeoverAt`, `takeoverScale`, and blur/color controls customize the choreography. There is no explicit sequence length helper or disappearance after the takeover; text widths flex around a fixed pill, then the whole composition is scaled and clipped.

Fit: a single strong inline feature callout in a Remotion product film; useful where the pill phrase becomes the focal point, but not as an interactive page control.

**Tags:** `remotion-inline-pill-feature-takeover`, `12-frame-dash-to-pill-expand`, `pill-text-appears-at-frame-3`, `pill-grows-through-frame-36`, `surrounding-copy-blurs-and-exits`, `camera-zoom-takeover`, `45-frame-preset`, `no-sequence-length-helper`, `video-composition-only`.

## Typed Split Wipe (`typed-split-wipe`)

**Source flavor:** one implementation. The 75-frame, dark-backed preset defaults to “Introducing X Ads MCP”. Initially the concatenated full string is progressively exposed by character across `typeFrames=30`; once `exitAt=50`, the presentation switches to separately rendered prefix, anchor, and suffix. Prefix clips away from the right over 20 frames, anchor narrows from both edges over the final six frames and shifts left by 72px, while suffix words are clipped from left to right with a four-frame stagger. `getTypedSplitWipeText()` reveals by floor of interpolated character count and always shows at least one character at frame zero; it splits codepoints, not grapheme clusters. It doesn't render a caret, and the initial typing phase isn't segment-aware. If `exitAt` precedes type completion, the typed phase is cut off. Speed changes animation progression while the phase thresholds remain frame constants.

Fit: scripted product name or phrase reveal followed by a segmented exit in a Remotion explainer; align `typeFrames`, `exitAt`, and sequence duration to avoid cutting off the first phrase.

**Tags:** `remotion-segmented-typed-reveal-and-wipe`, `whole-string-codepoint-reveal`, `segment-layout-after-exitAt`, `prefix-right-edge-wipe`, `anchor-collapses-and-shifts-left`, `suffix-word-staggered-wipe`, `no-visible-typing-caret`, `exit-can-preempt-type-on`, `75-frame-customizer-preset`, `video-composition-only`.

## Shadow Sweep Text (`shadow-sweep-text`)

**Source flavor:** one implementation. “are abandoned” defaults to 96px gray text on nearly black, 37 frames. Text enters with a vertical 96px rise plus 16px left drift, while a broad blurred radial shadow/field sweeps horizontally and a moving CSS mask reveals the glyphs. It rests briefly around frames 23–26; a reverse-direction mask exits by frame 36. The field appears only during entrance/exit and fades at both ends. Softness controls both field size and blur; zero disables softness. Source uses Arial, fixed no-wrap text, no state/input, and a fixed `shadowSweepTextLength=37`; `speed` is accepted. Empty text returns only the background. Fit: compact dramatic section title or transition beat in rendered video, especially on dark surfaces; the sweep/blur footprint is large and should be a deliberate focal moment.

**Tags:** `remotion-shadow-field-and-text-mask-sweep`, `37-frame-fixed-sequence`, `96px-default-rise-and-left-drift`, `broad-blurred-radial-field`, `entrance-rest-exit-phases`, `reverse-mask-exit`, `softness-controls-field-and-blur`, `arial-no-wrap`, `dark-video-title-treatment`, `video-composition-only`.

## Outline Fill Track Text (`outline-fill-track-text`)

**Source flavor:** one implementation. Oversized “Keep” enters from 240px below while a glow field travels upward; an outlined “1000000000%” appears at frame 34, its fill wipes in over 38 frames beginning at frame 24, and the pair tracks horizontally from frame 16 to 72. Defaults use 368px white type, dark purple background/glow, 3px outline and 80-frame duration. Value width is measured with a canvas text context (SSR fallback estimates 0.56em/codepoint); lead width and configurable gap determine travel, with optional `trackDistance` override and right-edge padding correction for long values. `useMemo` caches measurements by text/font inputs. `speed` is clamped nonnegative. Components use CSS mask/clip-path and Webkit text stroke; text is no-wrap and the large font/canvas show a composition-specific billboard effect rather than a responsive page heading.

Fit: a purpose-built oversized statistic or promise beat in a Remotion brand film; Flozio should only use this treatment for illustrative copy with evidence behind any displayed number and should never reuse the demo's numeric claim as fact.

**Tags:** `remotion-oversized-outline-to-fill-value`, `lead-text-rises-through-vertical-mask`, `outlined-number-enters-and-fills`, `horizontal-text-track`, `canvas-measured-width-with-ssr-estimate`, `trailing-overflow-correction`, `368px-default-display-type`, `80-frame-sequence`, `example-number-is-not-flozio-proof`, `video-composition-only`.

## Gradient Scale Cut Text (`gradient-scale-cut-text`)

**Source flavor:** one implementation. “Introducing” begins at a giant 520px display scale on black with an orange-to-white gradient revealed by a soft horizontal mask. It travels left over the first 12 frames (default `cutFrame=13`), then the source makes a hard conditional swap to a 132px compact copy at frame 13; the compact version settles from 160px leftward travel and 12px blur over eight frames. The shared gradient reveal continues through frame 33. The preset is only 36 frames, so there is little hold. `speed` is clamped nonnegative. Both font sizes, anchor, travel, cut, mask softness, blur, colors, and weight are configurable. No responsive measurement exists; both variants stay no-wrap inside overflow hidden. This is a deliberate smash-cut scale contrast, not one continuously interpolated size transform.

Fit: a short dramatic product-name beat in Remotion where giant-to-compact scale jump is intentional; account for the hard cut and limited hold.

**Tags:** `remotion-giant-to-compact-hard-cut`, `horizontal-soft-mask-gradient-reveal`, `giant-phase-left-travel`, `conditional-scale-cut-at-cutFrame`, `compact-eight-frame-blur-settle`, `36-frame-duration`, `speed-nonnegative`, `fixed-no-wrap-overflow-hidden`, `video-composition-only`.

## Rush Type (`rush-type`)

**Source flavor:** one implementation. Repeats one whitespace-delimited phrase word by word, default “gone before you look”; each word blasts in from a perspective-orbit/hang, stretches vertically up to 7× with horizontal smear, then rests for 12 frames and departs over four before the next cycle. Per-word cycle length defaults to 26 frames, so the helper computes 104 frames for four words. The visual is a custom WebGL fragment shader: 28 temporal shutter samples, separate RGB sampling (chromatic spread), bloom, exposure, CRT mask/scanlines/hum, ground glow, orbit/rotation, and motion blur. `restDuration`, `peakHoldDuration`, `verticalStretch`, `chromaticSpread`, text/font, colors, and speed are exposed. It rasterizes the current/before/after words into a GPU texture atlas, loads the requested web font, and calls Remotion `delayRender` until initial font/render setup is ready. When WebGL context/shader setup fails it intentionally falls back to the current word as plain centered text, losing the motion treatment. It is a repeating animation whose default four-word duration is one cycle through the phrase, not a static title. Browser/GPU/WebGL and font availability are real runtime dependencies; rendering is much more expensive than CSS text effects.

Fit: a centerpiece word transition in a high-energy Remotion product film, not everyday site UI or page navigation; use only when the GPU-heavy CRT/chromatic motion earns its cost. No paid flavor or alternate renderer is declared.

**Tags:** `remotion-webgl-looping-word-blast`, `26-frame-default-word-cycle`, `perspective-orbit-and-vertical-stretch`, `28-sample-shutter-motion-blur`, `rgb-chromatic-separation`, `bloom-crt-scanline-and-ground-glow`, `font-rasterized-to-texture-atlas`, `delayRender-font-and-gpu-setup`, `webgl-failure-static-word-fallback`, `high-gpu-cost`, `video-composition-only`.

## Extrude Pop (`extrude-pop`)

**Source flavor:** one implementation. “WIN” is rendered in SVG on a 1920×1080 viewBox, with 200 repeated body-color text glyphs layered along a -58.6° vector and a white face at the extrusion tip. The extrusion radius grows from zero to the configured 80px by frame 48 with an ease-out curve, then holds through the 90-frame preset. Width is measured via canvas when available and font size shrinks to fit a maximum width; SSR uses scale 1. This is a pseudo-3D layered text extrusion, not a live 3D mesh or a word entrance. Colors, text, angle, radius and end frame are configurable; customizer leaves width/height, font, weight, base position, fit width, step count, and start frame at source defaults. `extrudeSteps=200` means 201 SVG text elements per frame; very long custom copy can incur significant SVG work, and the source has no explicit duration helper.

Fit: short one-word or logo accent on a Remotion title card; the static raised extrusion is visually emphatic, and its long held tail supports a title hold.

**Tags:** `remotion-svg-layered-text-extrusion`, `200-depth-steps-default`, `angle-and-radius-configurable`, `extrusion-eases-through-frame-48`, `holds-through-90-frame-preset`, `canvas-measured-font-fit`, `201-svg-text-layers`, `short-copy-best`, `video-composition-only`.

## Fade Through (`fade-through`)

**Source flavor:** one implementation. The 90-frame preset swaps “Calm transitions.” to “Fade through content.” at 72px/600 weight on white. Old copy fades and lifts 4px over eight frames; the new phrase starts at frame 9 (one-frame gap after exit), enters over 13 frames from 6px below and 0.99 scale while clearing 2px blur. Both are separately centered full-frame layers, and the incoming one remains visible for the rest of the composition. Despite its name, constants give a sequential fade with no temporal overlap. Only text, size, color, and weight are configurable; speed is accepted by source but not exposed. There is no input trigger, semantic phrase mapping, responsive multiline policy, or reduce-motion branch.

Fit: restrained fixed copy change in a Remotion explainer; not a live site transition, and use short copy to avoid clipping the single-line centered spans.

**Tags:** `remotion-two-phrase-sequential-fade`, `8-frame-old-copy-fade-and-lift`, `one-frame-gap-before-new-copy`, `13-frame-new-copy-blur-rise-and-scale`, `no-actual-crossfade-overlap`, `new-copy-holds`, `speed-hidden-from-customizer`, `video-composition-only`.

## Shared Axis Y (`shared-axis-y`)

**Source flavor:** one implementation. “Layered navigation.” exits by word over four-frame intervals staggered two frames apart, using `Easing.step1` (discrete opacity change, no positional movement); the replacement “Hierarchy made clear.” starts after the last outgoing word plus a one-frame gap and enters word by word at two-frame intervals over five frames each, also step-eased. Both lines are separately centered, 72px, 600 weight on white; 90-frame preset leaves the new phrase on screen. Despite the shared-axis label, no vertical translation is applied; the effect is staggered word opacity. Text splits on literal spaces and always adds margin after each word. Long phrases can overlap/clamp or exceed the 90-frame preset. Only text, size, color, and weight are exposed; speed exists in source but is not in config.

Fit: low-motion scripted copy switch in a Remotion product explainer when a stepped reveal is desired; do not describe it as a vertical slide.

**Tags:** `remotion-word-stagger-copy-swap`, `step-eased-discrete-opacity`, `two-frame-word-stagger`, `4-frame-exit-and-5-frame-enter`, `no-vertical-translation`, `one-frame-gap-after-final-exit`, `literal-space-tokenization`, `90-frame-preset`, `video-composition-only`.

## Shared Axis Z (`shared-axis-z`)

**Source flavor:** one implementation. “Zooming between states.” exits over 11 frames with opacity falling and scale growing 1→1.06 while blur rises 0→1px. “Elevate and settle.” starts at frame 9 (three-frame configured overlap with a one-frame microdelay) from 0.9 scale and 2px blur, clearing over 16 frames as opacity rises. Both are centered full-frame text layers at 72px/600 on white, and the replacement holds. This shares the center point but doesn't translate along Z; depth is represented by opacity, mild scale, and blur. 90-frame preset, no reduced-motion or interactive trigger; speed is accepted by the component, not exposed in the customizer.

Fit: restrained short copy change in a Remotion explainer where slight zoom/softness suggests depth; more subtle than big camera or perspective motion.

**Tags:** `remotion-overlapping-zoom-blur-copy-swap`, `11-frame-outgoing-scale-up`, `16-frame-incoming-scale-settle`, `3-frame-configured-overlap`, `centered-layers-no-z-axis`, `outgoing-and-incoming-opacity`, `90-frame-preset`, `video-composition-only`.

## Short Slide Right (`short-slide-right`)

**Source flavor:** one implementation. “Move with intent.” defaults to 72px/600 on white. The whole centered phrase translates from 24px left to rest over eight frames and the group blur clears from 1.2px over 16 frames. Words fade individually over six frames at a three-frame stagger. `distance` and stagger delay are customizable, as are text and typography. It splits literal spaces, adds trailing right margin to every word, and has no exit or explicit sequence helper; 60-frame preset simply holds after entry. On a many-word phrase, the final word's opacity can complete later than the group travel/blur. No pointer, keyboard, or live state trigger.

Fit: concise section heading in a Remotion product sequence, especially when a short leftward settle and word rhythm support the content.

**Tags:** `remotion-short-phrase-left-slide`, `24px-default-travel-over-8-frames`, `group-blur-clears-over-16-frames`, `per-word-six-frame-fade`, `three-frame-configurable-stagger`, `no-exit-or-duration-helper`, `trailing-word-margin`, `60-frame-preset`, `video-composition-only`.

## Kinetic Morph Text (`kinetic-morph-text`)

**Source flavor:** one implementation. “Hello | Make it move | Shape what's next” defaults to mint characters on saturated violet, 100px, three phrases, 54-frame transitions plus 42-frame holds. It parses pipe/newline phrase boundaries, measures Arial grapheme widths with canvas, fits phrase width to 82% of the composition, then pairs identical graphemes by nearest horizontal position before pairing remaining replacements. Letters fly on deterministic noise-seeded orbital paths, rotate and scale; changed glyphs cross-blend with an SVG blur/color-matrix melt, and up to three low-opacity outline echoes create trails. `spread`, rotation, melt strength, trails, transition/hold, loop, speed, typography, and colors are configurable. SVG supplies per-letter filters and accessible `role=img`/phrase label. A first phrase enters from invisible glyphs; subsequent phrases hold and morph; non-loop mode holds the last phrase, loop mode cycles. Duration helper accounts for `count × (transition + hold)` and speed. Layout is built in a client layout effect with no Remotion `delayRender`, so render capture depends on the layout having committed before the target frame. Font is hard-coded Arial rather than inherited page font; it is animation footage, not selectable live text.

Fit: standout hero moment or transition in a Remotion launch film when phrases can be authored as short discrete beats. Strong source-grounded visual distinction, though per-glyph blur/trail filters increase SVG rendering work.

**Tags:** `remotion-grapheme-aware-kinetic-letter-morph`, `nearest-position-identical-grapheme-matching`, `noise-seeded-orbit-and-rotation`, `svg-blur-melt-for-replacements`, `three-outline-echo-trails`, `54-frame-transition-42-frame-hold`, `measured-aria-labeled-svg`, `duration-helper-counts-phrases-and-speed`, `loop-and-final-hold-modes`, `client-layout-measurement-without-delayRender`, `video-composition-only`.

## Kinetic Warp (`kinetic-warp`)

**Source flavor:** one implementation. Default “REM\nOCN” is white on a 1920×1080 transparent canvas with `Passion One` loaded from a Google Fonts stylesheet. The source text is painted once into an offscreen 2D canvas; a second canvas resamples strips through monotone spline mappings to produce a mesh-like geometric warp. Six frame stops at 0,20,40,60,80,100 move the middle column right, hold, left, hold, then home, while the middle row holds, moves down, holds, moves up, then home. Default mesh is 2 rows ×4 columns with 4px resampling; source duration is 120 frames, so final 20 frames sit at rest. `delayRender` waits for the selected font. Props expose text, font URL/family/weight/size, tracking/leading, canvas positioning, mesh, keyframe stride/easing and sampling step, but customizer exposes only text/color/font and stride. Canvas dimensions must suit the design; finer resampling means more drawImage work. If font loading or canvas context fails, no deliberate text fallback is rendered.

Fit: a branded wordmark/monogram or kinetic logo in a Remotion opener, not general information text. It depends on browser fonts/canvas and high-frequency 2D canvas resampling.

**Tags:** `remotion-canvas-mesh-text-warp`, `middle-column-and-row-keyframe-motion`, `monotone-spline-resampling`, `4px-default-strip-sampling`, `external-google-font-url`, `delayRender-font-load`, `120-frame-final-rest`, `many-implementation-controls-hidden-from-customizer`, `canvas-work-per-frame`, `video-composition-only`.

## Kinetic Center Build (`kinetic-center-build`)

**Source flavor:** one implementation. “Words push left.” enters each word from an 88px right offset into a centered phrase. The first word begins at frame 0 with a 10-frame fade, mild 0.992 scale and blur; later words start every 13 frames, move into their new rightmost positions in seven frames, and fade/clear 3.5px blur over the full 13-frame entry. Existing words reflow left each time a new word appears and briefly blur during the push. Canvas text measurement places words using system sans metrics; SSR/context fallback estimates 0.55em per character. Customizer exposes text/entry offset/type; implementation accepts speed but it is not exposed, and there is no duration helper. The default 60-frame preset covers “Words push left.”; longer copy can run beyond it. Layout is a single no-wrap line and literal `split(" ")` preserves empty entries for repeated spaces.

Fit: concise section title in Remotion where the phrase physically assembles toward center as words push the existing copy aside.

**Tags:** `remotion-words-enter-from-right-and-reflow`, `10-frame-first-word-entry`, `13-frame-later-word-stagger`, `7-frame-position-travel`, `brief-blur-on-reflow`, `canvas-measured-word-width`, `ssr-width-estimate`, `duration-not-adaptive`, `literal-space-splitting`, `video-composition-only`.

## Short Slide Down (`short-slide-down`)

**Source flavor:** one implementation. “Build from above.” becomes a centered vertical stack of words, one row per token, with 12px line gaps. First word begins 14px above its target and enters over 11 frames; each following word starts 15 frames later from 28px above its assigned row, fades/scales from 0.992 and clears 2.4px blur over its 15-frame entry. Each previously placed word shifts to its newly centered row as the stack grows, with a short 0.7px blur during reflow. 72px/600 on white, 60-frame preset. `entryOffset` and typography/copy are configurable, but speed is hidden. No duration helper, exit or input; long word lists can exceed 60 frames, and `split(" ")` retains blank words from repeated spaces.

Fit: short stacked list or headline beat in a Remotion explainer when words should assemble from above; it is still one word per line rather than an ordinary multiline layout.

**Tags:** `remotion-vertical-word-stack-assembly`, `first-word-rises-14px`, `later-words-enter-from-above`, `15-frame-later-word-stagger`, `dynamic-stack-recenters-and-reflows`, `brief-reflow-blur`, `single-word-per-row`, `60-frame-preset`, `video-composition-only`.

## Typewriter (`typewriter`)

**Source flavor:** one implementation backed by the `remocn-ui` `useTypewriter` timeline hook and shared `Caret`. Defaults to typing `console.log('hello, world')` at 22 characters/second, 48px in source (config sets 72px) on white. The hook converts local Remotion frames to a character count using fps and CPS, exposes text/count/done/typing, and slices the source string by JavaScript UTF-16 code units. It reveals deterministically from frame zero with no real keyboard input, backspace or looping. Cursor is a thin 0.08em ×1em bar; `Caret` blinks at one cycle/second only when typing has finished, using composition fps and speed. Config exposes cursor visibility/color and CPS, text/size/color/weight; source accepts speed, which is passed to hook and caret. Preset is 120 frames: at 30fps and default 22 CPS, default text takes about 26 frames to type and then leaves a long static hold with blinking caret. Long strings may exceed duration; emoji/surrogate pairs can appear one code unit at a time because reveal slicing is not grapheme-aware.

Fit: editorial faux code or a short scripted product prompt in a Remotion video, not a live code editor or accessible user input. Supporting hook and caret behavior must be considered with this component.

**Tags:** `remotion-frame-driven-typewriter`, `22-characters-per-second-default`, `utf16-code-unit-reveal`, `shared-remocn-ui-typewriter-hook`, `shared-caret-blinks-after-typing`, `fixed-script-no-keyboard-input`, `speed-passed-to-hook-and-caret`, `120-frame-preset`, `long-copy-duration-limit`, `video-composition-only`.

## Inline Highlight (`inline-highlight`)

**Source flavor:** one implementation. “Ship faster with remocn.” renders as one centered 72px line on white; `before`, `highlight`, and optional `after` are adjacent text spans. Only the highlight changes from base to highlight color over frames 20%–70% of the parent composition duration, then remains highlighted. Defaults black→coral, source size 48px (customizer 72px); no movement, marker underline, or input. Timing is composition-duration aware but speed scales the sampled frame. The outer text stays base color and the inner span interpolates. Text wrapping follows inline layout; there is no specific line-wrap or overflow rule. Flozio should use only original substantiated copy, not the demo's “ship faster” claim as product evidence.

Fit: understated single keyword emphasis in a Remotion explainer title or product promise where a color shift alone is sufficient.

**Tags:** `remotion-inline-keyword-color-emphasis`, `duration-relative-20-to-70-percent-transition`, `base-to-highlight-color-interpolation`, `single-centered-text-run`, `no-motion-or-marker`, `customizer-72px`, `copy-claims-must-be-verified`, `video-composition-only`.

## Stretch In (`stretch-in`)

**Source flavor:** one implementation, `opentype.js` plus fetched Anton TTF. “REMOCN” defaults to white 510px glyphs on a 1920×1080 dark canvas. The component parses font outlines, flattens quadratic/cubic contours to eight sample steps, then moves each contour vertex horizontally from a 1500px right offset to its final location; each letter starts three frames after the previous, and each glyph's vertices lag across its width by 3.5 frames, creating a stretched/smeared contraction into place. `travelFrames=33`, `entryStart=0`, font URL, size, letter spacing, baseline, fill/stroke and curve detail are props; customizer exposes only text/fill/size/stagger/travel/vertex lag. It uses `delayRender` while fetching/parsing; on fetch failure render continues with `font=null`, so component returns blank rather than a fallback. Dense outline flattening can create many SVG path points. 60-frame preset gives a hold after the wordmark settles.

Fit: strong typographic logo/wordmark reveal in a Remotion opener, not a standard responsive heading. Font URL/network access and full font outline source are required.

**Tags:** `remotion-opentype-outline-stretch-contraction`, `external-anton-ttf-fetch`, `opentype-js-font-parsing`, `8-step-curve-flattening`, `letter-stagger-and-vertex-lag`, `1500px-default-horizontal-travel`, `delayRender-font-fetch`, `fetch-failure-renders-blank`, `many-svg-outline-points`, `video-composition-only`.

## Strikethrough Replace (`strikethrough-replace`)

**Source flavor:** one implementation. Default sample strikes `$49/mo` then replaces it with `Free`: a coral line draws left-to-right during the first 40% of the composition; between 40–60%, old text fades and new text rises 8px while fading in; final 40% holds the new value. The line thickness is 8% of font size (at least 2px), overlaid at midline. Both labels remain centered in separate inline spans, so differing widths can alter apparent alignment. Timing follows `useVideoConfig().durationInFrames` and source speed, so unlike fixed-frame variants it adapts proportionally. Font and labels/colors are configurable. Flozio must treat pricing/product claims as illustrative and replace with verified facts only.

Fit: source-grounded before/after copy or an evidenced price change in a Remotion product explainer; the red strike clearly communicates supersession.

**Tags:** `remotion-strike-and-replace-copy`, `composition-relative-timing`, `strike-draws-through-first-40-percent`, `crossfade-and-rise-40-to-60-percent`, `final-value-holds`, `line-thickness-8-percent-font-size`, `demo-price-not-flozio-fact`, `video-composition-only`.

## Staggered Fade Up (`staggered-fade-up`)

**Source flavor:** one implementation. “Ship faster with remocn” appears centered in 72px text on white; each word independently fades from zero and rises 20px over 12 frames, with four-frame default stagger. `distance` and stagger, size, text, color, weight are exposed. It uses literal-space tokenization and trailing 0.25em margin after every word. It has no exit, hold calculation, speed-aware duration helper, or input. The 90-frame preset leaves a long hold after a short phrase; long copy can extend the stagger tail beyond the composition. Fit: simple kinetic entrance for a compact title/subhead in rendered video; not novel enough to use when the copy doesn't benefit from staged reading.

**Tags:** `remotion-word-stagger-fade-up`, `12-frame-opacity-and-vertical-settle`, `20px-default-rise`, `4-frame-word-stagger`, `no-exit-or-duration-helper`, `literal-space-tokenization`, `trailing-word-margin`, `90-frame-preset`, `video-composition-only`.

## Mask Reveal Up (`mask-reveal-up`)

**Source flavor:** one implementation. Default two-line centered heading “Designed to move. / Built to focus.” enters with a 30px upward travel, 6px blur and opacity over 23 frames, three-frame line stagger. Near composition end it fades/blurs over 16 frames, with the last 8 frames translating upward by 22px and two-frame line stagger. Exit start is calculated from duration and line count but never begins before all lines finish entering. 72px/600, 640×200 canvas, 90-frame white preset. Source splits only on newline; one very long line won't wrap by custom policy. Many lines can push entrance and exit timing past a short composition. `distance`, text, color/size/weight are configurable; speed accepted but hidden. Fit: a compact multiline hero statement that needs a staged intro and an intentional clear-out at shot end.

**Tags:** `remotion-multiline-rise-and-clear`, `newline-per-line-layout`, `23-frame-fade-rise-and-blur`, `three-frame-line-stagger`, `duration-relative-exit-start`, `16-frame-exit-with-late-upward-travel`, `many-lines-overrun-preset`, `speed-hidden-from-customizer`, `video-composition-only`.

## Tracking In (`tracking-in`)

**Source flavor:** one implementation. “tracking in” defaults to 96px bold black on white. A Remotion spring (fps-aware, damping 18/stiffness 90) contracts tracking from +0.5em to -0.03em and blur from 12px to 0; independent opacity fade reaches full by frame 15. Spring starts at frame 0, has no configured explicit duration, and settles into a long hold in the 90-frame preset. Text is centered and no-wrap; font size, start tracking/blur, text/color/weight are configurable. Speed scales the spring frame, but there is no exit/loop/input or length helper.

Fit: bold short heading or wordmark in a Remotion opener when broad-to-tight letter spacing creates the reveal; test long labels against the fixed preview canvas.

**Tags:** `remotion-spring-letter-spacing-contraction`, `0-5em-to-minus-0-03em-tracking`, `12px-default-blur-resolve`, `15-frame-independent-opacity-ramp`, `fps-aware-spring`, `centered-no-wrap`, `90-frame-hold-preset`, `no-exit-or-duration-helper`, `video-composition-only`.

## Shimmer Sweep (`shimmer-sweep`)

**Source flavor:** one implementation. “Generating” defaults to 96px bold dark gray on white, with a second transparent-text layer clipped to glyphs and a pale diagonal 110° gradient. Gradient background position sweeps from 200% to -100% over 80% of composition duration, then clamps; the base text remains visible throughout. It is one composition-relative sweep, not a repeated shimmer or loading-state loop. 120-frame preset; text/base/shine color and typography configurable. Source draws both layers as adjacent-position overlays and leaves the bright band fixed after the sweep. No reduced-motion or live async state connection. Fit: one authored emphasis sweep over a label in a Remotion feature video; not a real loading indicator because it doesn't reflect loading progress and doesn't loop.

**Tags:** `remotion-single-shimmer-highlight-pass`, `composition-relative-to-80-percent`, `diagonal-clipped-text-gradient`, `base-text-always-visible`, `clamps-after-pass`, `120-frame-preset`, `not-an-async-loading-state`, `video-composition-only`.

## Marker Highlight (`marker-highlight`)

**Source flavor:** one implementation. A yellow highlight rectangle grows horizontally from the left behind an inline word after a 15-frame delay, using fps-aware spring (damping 14); text color interpolates from base to highlighted color as the spring crosses 0.5–0.8 progress. Default sentence “Made for builders.” uses a 72px dark line and marker inset extends 0.1em beyond the highlighted word. This is a spring expansion, not a drawn SVG brush texture; marker color, before/highlight/after strings, colors and typography are customizable. 90-frame preset leaves the emphasized phrase visible. Delay and spring tuning are not configurable; long copy follows natural inline wrapping without a dedicated line-wrap treatment. Fit: concise emphasis word or phrase in a Remotion title where a clear marker block improves hierarchy.

**Tags:** `remotion-inline-marker-block-expansion`, `15-frame-delayed-fps-aware-spring`, `marker-grows-from-left`, `text-color-follows-marker-progress`, `0-1em-inline-bleed`, `marker-color-configurable`, `90-frame-hold-preset`, `not-a-drawn-brush-texture`, `video-composition-only`.

## Slot Machine Roll (`slot-machine-roll`)

**Source flavor:** one implementation. `$99` rolls to `$199` in per-character columns; each column uses its own fps-aware spring delayed by four frames, translating a two-glyph vertical strip up by one line height. The two strings are left-padded to equal UTF-16 length, so newly introduced leading characters roll in first; this animates every corresponding character, not digit-only numeric value changes. Each strip is fixed at 0.7em wide and clips overflow, which can clip wide glyphs. Source default is 120px/700 on white, though customizer chooses 120px too, with 90-frame duration and no exit. Text, typography/color are configurable; no explicit duration helper or validation that this is a monetary value. Fit: before/after price or metric only when the underlying change is accurate; visual is clear mechanical column roll.

**Tags:** `remotion-per-character-slot-roll`, `4-frame-column-stagger`, `fps-aware-spring-strip-translation`, `left-pad-to-match-string-length`, `all-characters-roll-not-digits-only`, `fixed-0-7em-columns-can-clip`, `90-frame-hold-preset`, `demonstration-pricing-must-be-verified`, `video-composition-only`.

## Matrix Decode (`matrix-decode`)

**Source flavor:** one implementation. “DECRYPTED” resolves left-to-right in green 72px mono on white over 60 frames, with undecoded positions showing symbols from a configurable charset. Each unrevealed position samples Remotion's deterministic `random` from `${index}-${floor(frame/2)}`, so symbols change every two frames yet are stable for a given render/frame. Reveal frame is proportional to UTF-16 string length; first character is final from frame zero, spaces are preserved and reveal immediately. After last reveal, text stays settled for the rest of 90-frame preset. Empty charset can cause an undefined character; surrogate pairs are split into code units. No extra motion or input; `speed` is accepted but hidden. Fit: security/decryption metaphor in a scripted feature reveal, with care not to imply actual security behavior.

**Tags:** `remotion-deterministic-matrix-character-decode`, `left-to-right-proportional-reveal`, `random-symbols-update-every-two-frames`, `configurable-charset`, `monospace-green-demo`, `spaces-immediate`, `utf16-code-unit-splitting`, `empty-charset-edge-case`, `not-security-proof`, `video-composition-only`.

## RGB Glitch Text (`rgb-glitch-text`)

**Source flavor:** one implementation. “GLITCH” stays as a centered dark text base; from frame 20 for eight frames, red/green/blue duplicate text layers appear with independently seeded horizontal offsets up to ±6px and vertical offsets up to ±2.4px, using multiply blend. `seed` makes each axis/frame sample deterministic for reproducible rendering; offset changes each sampled frame, then returns to zero abruptly at the end. Text stays 96px bold on near-white. Config exposes start, duration, intensity, seed, text/color/weight; speed is accepted in source. No scanlines, distortion, sound or repeated glitch. 90-frame preset holds the clean text after event. Fit: one brief emphasis in a launch film or demo cut where controlled RGB separation reinforces a transition; avoid on long/static copy where it can suggest visual instability.

**Tags:** `remotion-seeded-rgb-channel-offset-glitch`, `red-green-blue-overprint`, `8-frame-default-event-at-frame-20`, `6px-horizontal-and-2-4px-vertical-range`, `deterministic-seed-per-frame-axis`, `abrupt-clean-return`, `no-scanline-or-distortion`, `90-frame-preset`, `video-composition-only`.

## Infinite Marquee (`infinite-marquee`)

**Source flavor:** one implementation. Three identical copies of a text strip slide horizontally at four pixels per frame, with offset `-(frame × speed × pixelsPerFrame mod approximateWidth)`, producing a repeating loop. Approximate width is `text.length × fontSize × 0.55`; this is not measured typography, so seamless wrap depends on the estimate matching actual font metrics. Each copy adds 0.4em trailing padding; there is no clipping on the outer frame. The source and config encode the default separator as the valid UTF-8 middle dot in `ship · build · animate · `. 120px, weight 900 source default (config weight 700), 180-frame preset. Optional outlined mode uses transparent fill and fixed 2px WebKit text stroke. Speed and pixels/frame multiply, so effective speed is their product. Fit: ambient looped capability or partner ticker in rendered footage only when it contains genuine items; not a page animation with interactive links.

**Tags:** `remotion-three-copy-horizontal-marquee`, `approximate-width-modulo-loop`, `4px-per-frame-default`, `speed-multiplies-pixel-rate`, `three-repeated-text-runs`, `0-4em-copy-padding`, `optional-outline-mode`, `source-default-separator-mojibake`, `no-interactive-item-list`, `video-composition-only`.

## Shader Mesh Gradient family (`shader-mesh-gradient`, `-dusk`, `-lagoon`, `-peach`)

All four registry entries use the same Remotion wrapper around `@paper-design/shaders-react`'s `MeshGradient`: source sets the upstream component's internal speed to zero and supplies an explicit frame-derived millisecond clock (`frame / fps × speed × 1000`), with `fit="cover"` and composition dimensions. A callback waits for two browser animation frames before releasing Remotion `delayRender`. Base implementation uses neutral indigo colors, distortion 0.6, swirl 0.1; customization config exposes speed/distortion/swirl while the general prop type supports the shader package's additional options. It's an animated full-frame GPU shader background, not an interaction or text component. Runtime depends on the paper-design WebGL shader package and browser rendering; preview takes the entire composition.

Flavor comparison:

- **Shader Mesh Gradient** is the neutral base (`#12121a`, `#232338`, `#3a3a5c`, `#52527a`), restrained distortion 0.6 and swirl 0.1.
- **Dusk** sets indigo/violet through coral/peach (`#1a1446`, `#5b2a86`, `#f2709c`, `#ff9472`, `#2b1e5c`), distortion 0.9, swirl 0.3 and rotation 200°; adds richer warm twilight motion.
- **Lagoon** uses pale aqua, bright blue, teal and deep navy (`#d6f5ff`, `#2bb3ff`, `#00d4c0`, `#0b3d91`), distortion 0.7, swirl 0.35 and rotation 90°; cooler/high-contrast water palette.
- **Peach** uses cream, peach and coral (`#fff1e6`, `#ffb38a`, `#ff7a59`, `#f9d5a7`), distortion 0.6, swirl 0.15, grain overlay 0.08, rotation 45° and scale 1.2; adds subtle grain and slightly magnifies the warmer mesh.

Each preset merges caller props over its preset, then applies caller `speed` multiplicatively with preset speed (currently all 1). Since props can override preset fields, color count, palette, distortion, swirl, rotation, grain, scale and additional upstream shader controls remain tunable. `presetConfig` derives each flavor's controls from the base config plus its preset metadata. Official source defines appearance; no additional rendering captures were made. Fit: full-bleed, abstract backdrop in a Remotion product film, including restrained environmental texture under titles; choose Dusk for warm/dark launch mood, Lagoon for cool/technology feel, Peach for warm optimism, base for neutral dark. Avoid using moving shader fill behind dense reading; no live site interaction is present.

**Shared tags:** `remotion-paper-design-webgl-mesh-gradient`, `frame-clock-in-milliseconds`, `two-animation-frame-render-gate`, `full-composition-cover-background`, `gpu-shader-runtime-dependency`, `speed-multiplies-preset-speed`, `caller-props-override-flavor`, `not-an-interactive-control`, `video-composition-only`.

**Flavor tags:** base `neutral-indigo-palette`, Dusk `violet-coral-dusk-rotation-200`, Lagoon `aqua-teal-navy-rotation-90`, Peach `peach-cream-grain-rotation-45-scale-1-2`.

## Shader Mesh Gradient additional flavors (`-aurora`, `-lavender`, `-ember`, `-mint`)

These four components are wrappers around the same reviewed frame-driven `ShaderMeshGradient` base and use the same caller-prop merge and `speed` multiplication described above. Their differences are preset-level visual treatments:

- **Aurora:** near-black/slate, teal, cyan, violet, back to dark; distortion 1.0, swirl 0.8, rotation 270°. Highest swirl/distortion of the reviewed set, with a luminous aurora-like ribbon feel.
- **Lavender:** lilac/purple with pink (`#e9e4ff`, `#b8a6ff`, `#7f6bff`, `#ffd6f2`); distortion 0.9, swirl 0.1, `grainMixer=0.2`, rotation 135°. Mostly soft color fields rather than vigorous swirl.
- **Ember:** dark oxblood through molten orange/amber; distortion 0.8, swirl 0.5, rotation 320°, scale 0.8. Compact, high-contrast warm treatment.
- **Mint:** pale mint, sky blue, green core; distortion 0.8, swirl 0.2, rotation 180°. Airier pastel palette, less twist than Aurora.

`presetConfig` inherits the same base customizer settings. Fit: Aurora for expressive technology/AI footage; Lavender for calm creative/focus themes; Ember for energetic launch moments; Mint for constructive/light product mood. All remain GPU-rendered abstract backgrounds, not evidence of live data or interactive status.

**Flavor tags:** Aurora `near-black-cyan-violet-high-swirl-rotation-270`; Lavender `lilac-pink-grainMixer-0-2-low-swirl-rotation-135`; Ember `oxblood-orange-scale-0-8-rotation-320`; Mint `pastel-mint-sky-green-low-swirl-rotation-180`.

## Shader Mesh Gradient final flavors in this batch (`-synthwave`, `-ink`)

Both reuse the `MeshGradient` frame-driven base and caller prop/speed merge described above. **Synthwave** uses a near-black→purple→dusty coral→peach sunset palette, distortion 0.9, swirl 0.3, 160° rotation, and shifts its shader offsetX to -0.2; compared with Dusk it leans darker/purpler and shifts the field. **Ink** is near-black, silver and charcoal, distortion 1, swirl 0.25, grain overlay 0.15, rotation 90°; this is the monochrome/grain option and preserves strong light-dark contrast. `presetConfig` inherits base controls. Fit: Synthwave for retro-futurist launch footage; Ink for restrained monochrome editorial footage. Both remain abstract GPU backgrounds.

**Flavor tags:** Synthwave `near-black-purple-coral-sunset-offsetX-minus-0-2-rotation-160`; Ink `monochrome-charcoal-silver-grain-0-15-distortion-1`.

## Shader Grain Gradient (`shader-grain-gradient`, `-sunrise`)

The base component wraps `@paper-design/shaders-react` `GrainGradient` with a Remotion frame clock in milliseconds, `speed=0` on the package and two requestAnimationFrame waits before `continueRender`. It fills the composition with `fit="cover"`; base defaults are slate/lavender-gray shades on dark indigo (`#12121a`), softness 0.6, intensity 0.2, noise 0.15. Customizer exposes speed, softness, intensity, noise, background; colors and other package props remain in type/API. This is a distinct shader from MeshGradient: explicitly controls grain/noise and soft color field, with potential additional shape and color options inherited from the package.

**Sunrise flavor** uses `shape="wave"`, deep plum background, coral/gold/yellow colors, softness 0.8, intensity 0.2, noise 0.2. Compared with neutral base it is warmer, brighter, and more wave-shaped with slightly more softness/noise. Caller props override preset except effective speed is caller × preset speed. Fit: base for subdued editorial/background texture; Sunrise for warm optimistic dawn-like product footage. Keep copy clear against either backdrop; GPU shader output is decorative, not an interaction/status indicator.

**Tags:** base `remotion-paper-design-webgl-grain-gradient`, `frame-clock-in-milliseconds`, `two-animation-frame-render-gate`, `softness-intensity-noise-controls`, `dark-muted-neutral-palette`, `gpu-shader-runtime-dependency`, `video-composition-only`; Sunrise `wave-shape-coral-gold-plum-palette`, `softness-0-8-intensity-0-2-noise-0-2`, `warm-sunrise-flavor`.

## Shader Grain Gradient flavors (`-nebula`, `-orb`, `-horizon`, `-blush`)

These all reuse the `GrainGradient` Remotion/WebGL wrapper, two-frame render gate, and caller override/speed composition described above. The base's neutral colors/shape and controls remain the shared starting point; each variant sets a distinct shape and palette:

- **Nebula:** `corners` shape, near-black space, violet/magenta/cyan; softness 1, intensity 0.7, noise 0.2, scale 0.6. Strongest saturation/intensity of this group and concentrated corner bloom.
- **Orb:** `sphere` shape on near-black, periwinkle/violet/pink; softness 0.6, intensity 0.3, noise 0.15. Distinct spherical centerpiece with a little more intensity than neutral.
- **Horizon:** `wave` shape with navy background and coral/gold/pale sky band; softness 0.9, intensity 0.15, noise 0.25, rotation 180°. Wider atmospheric horizon treatment with extra grain.
- **Blush:** `blob` shape on warm off-white, pastel pink/apricot/lavender; softness 0.9, intensity 0.2, noise 0.12. The lightest palette and softest organic blob treatment in this group.

All support caller overrides, so these shape/palette presets can be tuned. Fit: Nebula for dramatic technology footage, Orb for a focused central accent, Horizon for dawn/transition scenes, Blush for gentle creative or human-centered product mood. Maintain contrast; decorative shader backdrop does not show data or user activity.

**Flavor tags:** Nebula `corner-glow-violet-magenta-cyan-intensity-0-7-scale-0-6`; Orb `sphere-periwinkle-violet-pink`; Horizon `wave-navy-coral-gold-sky-rotation-180-noise-0-25`; Blush `blob-warm-white-pastel-pink-apricot-lavender`.

## Shader Grain Gradient additional flavors (`-tide`, `-arcade`, `-dune`, `-ultraviolet`)

These inherit the shared grain-gradient shader and wrapper. **Tide** uses ripple form on deep sea green with teal/mint, softness 0.6, intensity 0.3, noise 0.2, scale 0.7: a restrained aquatic ring. **Arcade** uses dots on black with orange/yellow/green, softness 0.8, intensity 0.6, noise 0.35, scale 0.6: strongest retro speckled treatment of this batch. **Dune** uses wave on dark brown with sand/caramel/rust, softness 1, intensity 0.35, noise 0.45, rotation 90°, scale 0.8: warm desert texture with the most grain/noise so far. **Ultraviolet** uses blob on deep violet-black with electric blue/magenta/cyan, softness 0.5, intensity 0.45, noise 0.25: sharp neon contrast and low softness. Caller props can override each preset. Fit: Tide for calm infrastructure/network scenes, Arcade for playful retro feature footage, Dune for warm editorial/commerce film, Ultraviolet for high-energy AI/product reveal. As with the entire family, these are abstract backdrops rather than evidence/status.

**Flavor tags:** Tide `ripple-teal-mint-dark-core-scale-0-7`; Arcade `dots-retro-orange-yellow-green-high-intensity-noise`; Dune `wave-sand-caramel-rust-high-noise-rotation-90`; Ultraviolet `blob-electric-blue-magenta-cyan-low-softness`.

## Shader Warp (`shader-warp`, `-silk`, `-sunset`, `-ocean`)

The base wraps `@paper-design/shaders-react` `Warp` with an explicit Remotion millisecond frame clock and two animation-frame `delayRender` gate, dimensions from composition, and cover fit. Neutral base uses slate-purple repeated colors, proportion 0.5, softness 1, distortion 0.2, swirl 0.4. It fills the frame with an animated shader field. Customizer exposes speed, distortion, swirl, softness and proportion; upstream Warp props add shape, shapeScale, swirlIterations, rotation, color, etc. Dusk/silk presets can pass the full set through.

Flavor comparison so far:

- **Base:** neutral dark slate/indigo field, restrained distortion and medium swirl.
- **Silk:** slow violet/pink liquid folds; edge shape; speed 2, distortion 0.15, swirl 0.6, eight swirl iterations, 0.5 shapeScale.
- **Sunset:** marbled wine/coral/peach liquid with checks shape; speed 3, swirl 0.8, ten iterations, 0.2 shapeScale. Strongest swirl and fastest authored motion so far.
- **Ocean:** dark-to-pale aqua stripes with glossy current feel; speed 2, distortion 0.3, swirl 0.5, six iterations, 0.6 shapeScale and 30° rotation.

Presets merge caller props over defaults, with effective speed as caller speed × preset speed; customizer presets derive from base config. Use Silk for soft expressive product background, Sunset for energetic launch footage, Ocean for infrastructure/network footage. All are abstract animated backgrounds with WebGL dependency; maintain title contrast and don't imply system status.

**Shared tags:** `remotion-paper-design-webgl-warp`, `frame-clock-in-milliseconds`, `two-animation-frame-render-gate`, `full-composition-cover`, `shape-swirl-distortion-controls`, `gpu-shader-runtime-dependency`, `caller-speed-multiplies-preset-speed`, `caller-props-override-flavor`, `video-composition-only`.

**Flavor tags:** base `neutral-slate-indigo-warp`; Silk `violet-pink-edge-fold-swirl-0-6`; Sunset `wine-coral-peach-checks-swirl-0-8-speed-3`; Ocean `aqua-stripes-rotation-30-scale-0-6`.

## Shader Warp additional flavors (`-marble`, `-acid`, `-cream`, `-deep-sea`)

All are wrappers around the same full-frame `Warp` shader; each can be overridden by caller props and caller speed multiplies the preset speed.

- **Marble:** cream/stone/charcoal edge bands, proportion 0.3, softness 0.4, distortion 0.25, swirl 0.9 with ten iterations, shapeScale 0.8, speed 2. Highest swirl of family reviewed so far; high-contrast veined stone.
- **Acid:** lime/cyan on black, checks form, speed 3, softness 0.3, swirl 0.7/eight iterations, small 0.3 shape scale. Loud, fast, intentionally high-energy color.
- **Cream:** pale peach-to-coral edge treatment, proportion 0.55, softness 1.5, very low distortion 0.1, swirl 0.4/five iterations, scale 0.7, speed 2. Softest and most muted of this group.
- **Deep Sea:** midnight blue with teal diagonal stripes, proportion 0.6, softness 1, distortion 0.15, swirl 0.3/four iterations, full shape scale and 60° rotation, speed 4. Cool and fast-moving with restrained local distortion.

Fit: Marble for elegant editorial footage, Acid for playful experimental feature reveals, Cream for soft warm product copy, Deep Sea for infrastructure/technical scenes. All are abstract moving visual layers with GPU cost and no data semantics.

**Flavor tags:** Marble `cream-stone-charcoal-edge-high-swirl-0-9`; Acid `lime-cyan-black-checks-speed-3`; Cream `soft-peach-coral-high-softness-low-distortion`; Deep Sea `midnight-teal-stripes-speed-4-rotation-60`.

## Shader Warp additional flavors (`-rose-gold`, `-storm`)

Both use the same Warp base and caller override/speed composition. **Rose Gold** uses dark brown/rose/coral checks, speed 3, swirl 0.9 (six iterations), softness 1, low distortion 0.1, very small shapeScale 0.25 and scale 2: satin-like rose folds with a strong swirl. **Storm** uses deep violet/lavender edge form, speed 3, maximum swirl 1 with ten iterations, distortion 0.3, shapeScale 0.4: more forceful and electric than Silk. Fit Rose Gold for warm premium/editorial launch imagery; Storm for dramatic dark technology footage. Both are animated shader backdrops only.

**Flavor tags:** Rose Gold `rose-charcoal-checks-swirl-0-9-small-shapeScale-scale-2-speed-3`; Storm `deep-violet-lavender-edge-max-swirl-speed-3`.

## Shader Swirl (`shader-swirl`, `-candy`)

The base wraps `@paper-design/shaders-react` `Swirl` in the same frame-clock/render-gate wrapper: millisecond frame derived from fps, two requestAnimationFrame waits, composition dimensions and cover fit. Neutral is a dark indigo background with muted violet bands, bandCount 4, twist 0.1, softness 0.2. Config exposes speed, band count, twist, softness and background. It differs from Warp's edge/checks/stripes flow by organizing color into concentric twisted bands. **Candy** is the first flavor: pastel pink/lilac/sky-blue spiral on pale pink, three bands, twist 0.15, softness 1, noise 0. Caller props override preset and caller speed multiplies preset speed. Fit base for muted ambient swirl behind dark/light titles as contrast allows; Candy for playful light creative footage. Both need WebGL and provide no state or interaction.

**Tags:** base `remotion-paper-design-webgl-swirl-bands`, `dark-neutral-four-band-palette`, `twist-0-1-softness-0-2`, `frame-clock-and-two-frame-render-gate`, `gpu-shader-runtime-dependency`, `video-composition-only`; Candy `three-band-pastel-pink-lilac-sky`, `twist-0-15-softness-1-noise-0`.

## Shader Swirl flavors (`-sunburst`, `-hypno`, `-neon`, `-tide`)

Each uses the reviewed shared Swirl WebGL/frame-clock wrapper and caller prop/speed override semantics.

- **Sunburst:** orange background, cream/amber two-band palette, twist 0.3, center x=0.2, softness 0.2, no noise, y offset 0.9. Warm retro bands pushed toward the lower edge.
- **Hypno:** black background with white, six bands, twist 0.25, center default, zero softness/noise. Highest hard-edge monochrome contrast; strongest literal spiral/hypno character.
- **Neon:** deep violet-black background, cyan/purple/pink, four bands, twist 0.25, softness 0.6, noise 0.2, center default. Neon vortex with soft edges.
- **Tide:** deep blue background with pale-to-mid blue bands, five bands, twist 0.2, softness 1, noise 0.3 at frequency 0.4. Softest/most noisy, cool underwater treatment.

Fit: Sunburst for optimistic retro feature cards, Hypno as brief deliberate transition only, Neon for high-energy tech/AI film, Tide for calm infrastructure or oceanic product mood. These are decorative backgrounds; avoid extended hypnotic motion behind readable copy.

**Flavor tags:** Sunburst `orange-cream-amber-two-bands-offset-lower`; Hypno `black-white-six-band-hard-edge`; Neon `cyan-purple-pink-dark-vortex-noise`; Tide `cool-blue-five-band-soft-noisy-whirlpool`.

## Shader Swirl additional flavors (`-citrus`, `-ember`, `-lilac`, `-retro`)

These continue to reuse the common Swirl shader wrapper and caller speed/prop override rules.

- **Citrus:** cream background, three yellow/pink/green bands, twist 0.25, softness 0.4, no noise. Bright playful palette and moderately sharp edges.
- **Ember:** dark-red core, four gold/orange/crimson bands, twist 0.3, softness 0.8, noise 0.3; warmest, most textured fiery treatment.
- **Lilac:** plum-dark background with lilac and baby blue, only two bands, twist 0.1, softness 1, noise 0.15; slow, soft, dreamy and low-contrast.
- **Retro:** cream backdrop with terracotta/apricot/teal/deep blue, four bands, twist 0.2, zero softness/noise; the hardest-edge, 1970s palette option.

Fit: Citrus for optimistic creative footage, Ember for energetic launch moments, Lilac for calm/reflection, Retro for playful editorial branding. Use contrast and movement intentionally; none represents user activity or page controls.

**Flavor tags:** Citrus `cream-yellow-pink-green-three-band`; Ember `dark-core-gold-orange-crimson-textured`; Lilac `plum-lilac-baby-blue-two-band-soft`; Retro `seventies-terracotta-apricot-teal-hard-edge`.

## Shader Water (`shader-water`)

One implementation wrapping `@paper-design/shaders-react` `Water`; Remotion frame is converted to package milliseconds, shader's own speed is fixed to zero, and the shared two-animation-frame render gate releases `delayRender`. Fills composition with `fit="cover"`. Default dark slate water, muted highlight, low highlights 0.06, waves 0.3, caustics 0.08; customizer exposes speed/waves/caustic/highlights/background, upstream props expose other shader settings. It is a full-screen animated water-surface texture with no pool/container or interaction. Fit: ambient water-like visual only if the story needs it; likely less directly useful for Flozio's team/project workflows than the mesh/wave alternatives. GPU rendering required.

**Tags:** `remotion-paper-design-webgl-water`, `dark-slate-low-highlight-water`, `waves-0-3-caustic-0-08`, `two-frame-render-gate`, `full-composition-cover`, `gpu-shader-runtime-dependency`, `video-composition-only`.

## Shader Spiral (`shader-spiral`)

One implementation wraps `Spiral` with the same frame-based shader clock/render gate. Dark indigo background and muted violet foreground, density 1, stroke width 0.5, softness 0.2. Controls include speed, density, stroke width, softness, and background; foreground and other package props remain available. This is a continuously animated line-based spiral field rather than stacked color bands, with density controlling repetitions and softness controlling edge treatment. Fit: stylized transition or a contained abstract technology background; source contains no DOM text/content/interaction, and it requires WebGL.

**Tags:** `remotion-paper-design-webgl-spiral-lines`, `dark-muted-violet-on-indigo`, `density-1-stroke-0-5-softness-0-2`, `frame-clock-and-two-frame-render-gate`, `gpu-shader-runtime-dependency`, `video-composition-only`.

## Shader Liquid Metal (`shader-liquid-metal`)

One implementation wraps the upstream `LiquidMetal` shader, still using explicit frame milliseconds, zero internal speed, two-frame render gate and full composition cover. Defaults charcoal gray background/tint, distortion 0.1, repetition 1.5, contour 0.4, softness 0.05, shape none. Config exposes speed, distortion, repetition, contour, background/tint; shape/softness and further package props remain available in source. Expected effect is a shifting metallic/liquid surface with contour repetition, not a button/material for actual UI controls. Fit: one polished product logo or metallic material beat in a rendered launch film; poor fit as a general background unless brand palette supports it. GPU shader dependency.

**Tags:** `remotion-paper-design-webgl-liquid-metal`, `charcoal-silver-default-tint`, `low-distortion-repeated-contours`, `shape-none-default`, `frame-clock-and-render-gate`, `gpu-shader-runtime-dependency`, `video-composition-only`.

## Shader Color Panels (`shader-color-panels`)

One implementation wraps `ColorPanels`; dark indigo base and four muted blue-violet colors, density 3 and length 1.1. It animates a full-screen arrangement of colored panel-like shapes, composition-scaled through the same Remotion millisecond clock and two-frame render gate. Config exposes speed, density, length, and background; `colors` plus extra upstream shader props can tune the palette. Fit: geometric product-film backdrop or title transition when rectangular/panel rhythm supports the content; it is a moving GPU image, not actual dashboard cards or controls.

**Tags:** `remotion-paper-design-webgl-color-panels`, `four-muted-violet-colors-on-indigo`, `density-3-length-1-1`, `frame-clock-and-two-frame-render-gate`, `full-composition-cover`, `not-real-dashboard-controls`, `gpu-shader-runtime-dependency`, `video-composition-only`.

## Shader Neuro Noise (`shader-neuro-noise`)

One component wrapping upstream `NeuroNoise`; full-screen, cover-fit animated field with dark-indigo background, muted mid/front colors, brightness 0.05 and contrast 0.3. Remotion supplies deterministic millisecond frame time, package speed zero, composition dimensions and two-frame render gate. Config exposes speed/brightness/contrast/background/mid, while front color and extra shader props remain in source. Use as a restrained abstract atmosphere behind title copy; it is not content or user data and requires GPU shader support.

## Shader Perlin Noise (`shader-perlin-noise`)

Wraps upstream `PerlinNoise` with same frame-time/render gate. Dark indigo to muted lavender, proportion 0.35 and softness 0.1 yield a smooth low-contrast noise field; proportion and softness are configurable. Distinct from neuro noise's three-color/brightness/contrast model: simpler front/back organic terrain-like noise. Fit as quiet atmospheric texture or transition background; preserve text contrast.

## Shader Simplex Noise (`shader-simplex-noise`)

Wraps `SimplexNoise`, same full-frame GPU frame-clock path. Four muted violet colors, stepsPerColor 2 and softness 0.1; config changes step count and softness. The stepped color progression gives more banded/chromatic regions than Perlin's two-color field. Palette is configurable through inherited props even though not in base config. Fit as a more colorful technical abstract background, not an indicator.

## Shader Voronoi (`shader-voronoi`)

Wraps `Voronoi` with two muted violet colors and dark gap color, distortion 0.4, cell gap 0.04 and zero glow. This produces cellular/tessellated regions rather than continuous noise; gap, glow and distortion are controls. Fit for a geometric data/technology texture in Remotion, but do not use it as a map or imply actual categorized data. All four shader noise entries set package speed to zero and derive frame from Remotion fps, wait two animation frames before continuing render, use composition size/cover, and depend on `@paper-design/shaders-react` GPU rendering. No flavor sets or UI interactions are declared.

**Tags:** Neuro `three-color-neural-noise-field-brightness-contrast`; Perlin `two-color-smooth-noise-proportion-softness`; Simplex `four-color-stepped-noise-steps-per-color`; Voronoi `two-color-cellular-gap-field-distortion`; shared `frame-clock-two-frame-render-gate-gpu-only-video-background`.

## Shader Dot Orbit (`shader-dot-orbit`)

Wraps Paper Design `DotOrbit` with composition cover, explicit Remotion clock and two-frame delayRender gate. Dark indigo base with three muted lavender colors, size 1, spreading 1. It is a full-frame orbiting dot field; size and spreading control visual scale/distribution, speed controls frame rate. Fit as a particle-like abstract technology background or transition; source has no objects/data/interaction.

## Shader Dithering (`shader-dithering`)

Wraps Paper Design `Dithering` using dark indigo and lavender front colors, wave shape, 4×4 dither type and size 2. The pixelated/ordered-screen treatment is appropriate for retro digital footage rather than polished product UI. Config exposes speed, dot size and colors; shape/type remain source props. Common GPU frame-clock and two-frame render gate.

## Shader God Rays (`shader-god-rays`)

Wraps `GodRays`; dark indigo background, muted-to-white ray colors, intensity 0.8, density 0.3 and bloom 0.4. Full-frame luminous beams/bloom animate from package frame. Config controls intensity, density, bloom, speed and background; further palette/position props remain available. Fit as a one-shot reveal or atmospheric hero backdrop where light rays support the story. Shader is abstract; don't use it to imply a real spotlight or system state.

## Shader Smoke Ring (`shader-smoke-ring`)

Wraps `SmokeRing`; dark indigo background and pale gray smoke, radius 0.25, thickness 0.65 and scale 0.8. The source specifies a single ring geometry shader rather than freeform smoke plumes. Radius/thickness/scale and speed configurable; palette can be overridden. Fit for a centered transition or contained ethereal brand moment, not practical UI.

These four use the same `@paper-design/shaders-react` dependency, frame-in-milliseconds mapping, zero package speed, `fit="cover"`, composition sizing, and two-animation-frame render gate. Each is a distinct shader primitive with one published configuration and no alternate flavor set.

**Tags:** Dot Orbit `dark-lavender-orbiting-dot-field`; Dithering `wave-shaped-4x4-retro-dither`; God Rays `white-lavender-volumetric-rays-and-bloom`; Smoke Ring `single-pale-ring-dark-background`; shared `paper-design-remotion-frame-clock-delayRender-gpu-shader`.

## Shader Metaballs (`shader-metaballs`)

Wraps Paper Design `Metaballs` with 10 moving forms, size 0.83, muted violet three-color palette and dark background. The shader receives frame time in milliseconds from Remotion, uses `speed=0` internally, covers the composition and waits through two animation frames with `delayRender`. Count and size configurable; colors available through upstream props. Fit as an organic technology texture/transition, not a plot of real data. GPU background only.

## Shader Pulsing Border (`shader-pulsing-border`)

Wraps `PulsingBorder`; dark base with muted violet colors, roundness 0.25, edge thickness 0.1, intensity 0.2, bloom 0.25. It is a full-frame border-like shader, not a CSS border around arbitrary child content; the interface exposes upstream shader geometry via props. Config controls thickness/roundness/intensity/background/speed. Fit around an authored product shot or scene frame in Remotion, but it doesn't express actual focus, selection, error, or status.

## Simulated Cursor (`simulated-cursor`)

Standalone frame-based mouse-pointer visual, not a shader. Default points (200,150)→(800,360)→(1050,560), with 24-frame linear travel per leg and configured destination holds; click point adds a 14-frame spring press and 24-frame expanding/fading SVG ripple. White cursor is a 32px custom SVG pointer with black outline and pointer-events disabled. Position coordinates are absolute composition pixels; config preview canvas is 890×450, so defaults are authored for that size, and no responsive coordinate scaling exists. Source accepts point list/color/size/speed; customizer exposes only color/size, leaving fixed demo path. Empty points crash (`points[0]` access), and points beyond frame range leave cursor at final destination. Fit: scripted in-product tutorial/demo; use an approved authored path and label it as simulation, not live user activity.

## Swirl Dissolve (`swirl-dissolve`)

This is a Remotion `TransitionPresentation`, not a standalone React section or CSS route transition. Its `swirlDissolve()` factory returns a presentation to use in Remotion `TransitionSeries`. During entering only, a muted purple shader swirl sits behind the entering child; band count defaults to 10, softness 0.35. Twist ramps from 1 to 0 over progress 0.1–0.42, remains low through 0.64, then rises to 1. Entering child becomes visible only at 77% progress, scales 0.3→1 and clears 10px blur by 93%; exiting child fades to transparent over only the first 13% progress. Default backdrop dark gray. Config snippet points to official example, 116-frame sample; props are colors/background/band count/softness/speed. Integrates previously reviewed ShaderSwirl/paper shader and Remotion Transitions presentation API. Fit only between authored scenes in rendered product film; not a webpage route transition.

**Tags:** Metaballs `moving-ten-form-violet-organic-blobs`; Pulsing Border `full-frame-rounded-pulsing-edge-not-child-border`; Simulated Cursor `authored-pixel-path-linear-travel-click-ripple-no-real-input`; Swirl Dissolve `TransitionSeries-presentation-enter-only-shader-background`; shared shader entries `paper-design-frame-clock-two-frame-render-gate-gpu-only`.

## Dither Dissolve (`dither-dissolve`)

Transition-presentation factory for `TransitionSeries`, using the previously reviewed ShaderDithering. Incoming transition fields default to seven shape choices (simplex/warp/dots/wave/ripple/swirl/sphere), dark backdrop, lavender ink, speed 1.5. The shader cover opacity rises from 0→1 over progress 0–0.3, holds through 0.65, and clears by 1; dither size grows 1.6→2.8. Outgoing child fades quickly from 0.28–0.36; incoming child appears at 0.58–0.66. Thus incoming shader field masks the outgoing scene before new child appears. Shape/colors/speed pass through to shader, while size is progress-derived. Config example preset length 100 frames. Fit: explicitly stylized scene transition in Remotion when a pixelated reveal suits the brand; not a live UI dissolve.

## Perlin Dissolve (`perlin-dissolve`)

Transition-presentation factory around ShaderPerlinNoise. Entering shader's `proportion` grows 0→1 over first half of progress with sinusoidal easing; exiting child disappears quickly over 0.06–0.13, incoming appears 0.48–0.60 over the full-frame noise background. Defaults dark charcoal/lavender, softness 0.1, speed 1. Unlike Dither Dissolve there is no separate overlay opacity envelope and no entering scale/blur; the incoming noise field itself shifts as `proportion` advances. Config sample is 116 frames. Fit: softer, simpler organic scene transition in Remotion, especially if the noise dissolve should be calmer than a visible pixel-grid effect.

## Smoke Dissolve (`smoke-dissolve`)

Transition-presentation factory around ShaderSmokeRing. Entering ring evolves radius 0→1, scale 1→2 and thickness 1→1.5 over progress. Outgoing child disappears by 13%; incoming child begins appearing at 55%, scales 0.3→1 through finish and clears 10px blur by 75%. Default lavender-gray ring on dark gray, speed 1. Config's control is named `ringColor`, but presentation prop is `colors` array; inspect integration mapping before relying on that control. Example length 116 frames. Fit: centered cinematic ring/portal-like scene change in a Remotion film; ring is shader geometry, not a real interface modal/portal.

## Wave Wipe (`wave-wipe`)

Transition-presentation factory using ShaderGrainGradient in `wave` shape. Incoming field fades in from progress .18–.45, drifts vertically from 0 to .7 and scales by default zoom 1.16; incoming child rises from +100% to -3.5% by .82, then settles to zero, giving a wave/underlay entry. Outgoing child independently moves upward as far as 70% and fades over .3–.5. Defaults are slate/violet colors on charcoal, intensity .2, softness .7, noise .4, speed 1; config exposes intensity/softness/noise/background. Fit: a more directional bottom-up transition between scenes in a Remotion film, not a page scroll/route effect.

**Transition comparison:** all reviewed presentations (Swirl, Dither, Perlin, Smoke, Wave, Ripple Zoom, Grain, Warp) use Remotion `TransitionPresentation`/`TransitionSeries`, not standalone UI widgets. Swirl animates twist with late scale/blur; Dither uses shape-selectable pixelated shader cover; Perlin changes noise proportion; Smoke expands a ring; Wave combines grain-wave underlay with vertical scene travel; Ripple Zoom enlarges a ripple field while scaling the incoming content; Grain fades/softens old scene and brings new scene through a blob-like field; Warp melts/scales old scene into a distortion field. Each has one published implementation, no Base/Radix/UI flavor set; supplemental scene-integration examples are recorded in manifest.

## Whip Pan (`whip-pan`)

Remotion `TransitionPresentation`, direction flavor is `left`/`right`/`up`/`down` (default left), blur 24. A bezier-eased travel moves outgoing scene 0→110% along selected axis and incoming from -110% to 0; sign follows direction. A sine envelope peaks at midpoint, scales the axis by 1.12 and adds up to 24px blur, creating the whip smear. Direction, blur customizable; 114-frame example. This is a bidirectional scene transition and supports four direct directional variants, not a standalone page motion component. Fit for fast cuts in a product film; choose direction to support continuity and avoid frequent disorienting motion.

## Push Through (`push-through`)

Scene transition with zoom/blur, default zoom 2.4 and blur 14px. Outgoing child scales 1→2.4 by progress .65, blurs 0→14 between .15-.6, then fades .4-.62. Incoming child starts at .3 with scale .68, grows to 1.02 then settles at 1, fades in .3-.5, and clears 70% of configured blur by .75. Config range zoom 1.5–4 and blur 0–30. The old content exits before new content is fully legible, producing a forward-through-camera feel. Fit for occasional dramatic transition between product scenes, not page navigation.

## Focus Pull (`focus-pull`)

Bidirectional scene presentation, default blur 16px. Outgoing scene slightly scales to 1.05, brightens 1→1.3, blurs 0→16 by .55 and fades .42-.68. Incoming appears .32-.52, scales .97→1, starts at blur16 and brightness1.25, and resolves by .9. Config lets blur range from 4–32. The paired blur/brightness shift communicates optical refocus, not a camera zoom through the scene. Fit for a composed attention shift to a new product detail, used sparingly.

## Zoom Blur (`zoom-blur`)

Simple symmetric transition, default blur 16px and optional rise 0. Incoming fades opacity 0→1 while scaling .9→1; outgoing fades 1→0 and scales 1→1.12, both across progress. Blur clears on entry and builds on exit; if `rise>0`, incoming slides down by the configured pixel value while entering, and outgoing moves up by the same amount. Config blur0–40 and rise0–160; 114-frame example. Compared with Push Through's large zoom, this is small, straightforward, no third-party shader, and predictable; Fit for restrained title/section scene changes in Remotion.

**Transition comparison:** four additional presentation styles, all requiring `TransitionSeries`: Whip Pan has four directional variants with a mid-transition smear; Push Through uses large forward scale and blur; Focus Pull pairs mild zoom and brightness/blur refocus; Zoom Blur uses a modest symmetric scale/blur crossfade with optional vertical rise. These are authored video edits, not interactive site motion.

## Rolodex Flip (`rolodex-flip`)

Inline list value rotator. A hidden sizer holds width to the longest item; each item is absolutely stacked in a 420px perspective span. Current item rotates out toward +85° and moves up 20px while fading; next item starts halfway through the prior interval, comes from -85°/20px down, and settles over a 10-frame cubic-eased flip. Default interval 20 frames, `from=0`; the first item has no entrance, each successive item overlaps its predecessor by half the flip. Text, starting offset and styles are props; customizer exposes interval and flip duration. The 110-frame preset can stop partway through a long list. It doesn't loop or adapt to `items.length`; no validation for empty items and `reduce` then sizes to empty string. Fit for rotating a short fixed status/benefit phrase in a Remotion title, but use accurate labels and keep it non-interactive.

## Value Swap (`value-swap`)

Frame-scheduled inline copy swap with `values[]`, one or more `at` frame values, duration default 10, distance 12px and direction up/down. Count is capped to `min(values.length, at.length+1)`, so surplus values are silently unused; absent schedule means only first value renders. Each swap eases in/out over configured duration; outgoing moves opposite direction while incoming enters from requested direction; hidden longest-string sizer avoids width jumping. 100-frame example; values and schedule are authored props, not real-time inputs. Fit for short scripted product-state copy in rendered video, not data-bound UI. Direction has two source flavors and should be compared as up vs down.

## Chat to Preview Layout (`chat-to-preview-layout`)

Composite Remotion composition with injectable `chat` and `preview` ReactNode slots. Default left dark chat panel has four static demo messages; right side is a white mock browser with decorative traffic lights, landing-page copy and a CTA. At 10–70% composition time, the left chat width eases from 50% to 25%, while the right preview grows and fades in/slides left 40px. Outer shell is padded 32px with 16px gap and rounded clipped columns; inner content holds fixed minimum widths 520px/720px to prevent text reflow but can be clipped in narrower compositions. `startChatRatio`, `endChatRatio`, speed configurable. Source demo's “Ship faster” and fastest-launch claims are illustrative only and must not be represented as Flozio shipped features or facts. Fit: strong authored AI-assisted workflow explainer if replaced with accurate real Flozio screens and copy; it does not run a chat or build a preview itself.

## Animated Line Chart (`animated-line-chart`)

SVG line chart with 4 horizontal grid intervals and one vertical grid per data segment, 60px padding. Defaults to nine sample values and a green path with leading dot; values are min/max normalized to available height, so it shows shape but no numeric labels/axes. Analytical polyline length drives dash offset; an fps-aware high-damping spring reaches full path by 85% of composition duration; optional dot tracks along measured segments while progress is between 0 and 1 then disappears. Width/height, data, colors, stroke width, dot and speed are source props; config exposes only colors/stroke width/dot, not data. Empty arrays and single-element data produce invalid point math; constant values handled with range fallback 1. Fit for a real, evidence-backed trend visualization in a Remotion product walkthrough only when accompanied by source labels/context; sample values are not Flozio metrics.

**Comparison:** Rolodex and ValueSwap both stabilize text width and schedule copy, but Rolodex uses a 3D card flip on a fixed interval, while ValueSwap uses per-swap timestamps and small vertical crossfade; ValueSwap has explicit up/down direction. ChatToPreview is a two-panel workflow composition with injected content. AnimatedLineChart draws a normalized qualitative trend with no scale labels. These are one published source implementation each except ValueSwap's direction variants.

## Animated Bar Chart (`animated-bar-chart`)

SVG chart with baseline, 8 default values and bars colored blue. Values normalize to max (no y-axis scale or numeric labels), each bar rises from zero with an fps-aware spring staggered six frames, and labels are optional text beneath bars. Config exposes color/gap/stagger but not data, dimensions or labels; source props allow real arrays. It fits a 1000×500 canvas with 60px padding. Zero/negative values are not validated; empty data gives invalid max/bar geometry, all-zero values divide by zero. Fit for a real labeled trend/category breakdown in a Remotion walkthrough only with verified data; demo values are arbitrary.

## Terminal Simulator (`terminal-simulator`)

Fixed 900×480 macOS-like terminal window with chrome dots, centered project title, dark terminal background and eight visible lines. Lines are frame-authored typed chunks with four semantic colors; command rows get green prompt. Defaults make an eight-line build transcript with per-line delays, and lines ending `...` automatically pause 18 frames after typing unless `pause` overrides. `charsPerFrame` controls reveal pace and `chunkSize` bursts; a 2Hz cursor appears while typing. Overflow scroll is a step jump of exactly one line when each extra line begins. Total schedule accumulates delay + estimated typing frames + pauses, and each Remotion Sequence starts at normalized offset. Config exposes lines indirectly only via source (not editor control), prompt/title/background/chrome/size/rate/chunk. It is a scripted simulation, not a shell; default build logs and 4.2s claim must not be treated as Flozio execution/proof. Fixed width, font and eight-line viewport can clip when heavily customized; source accepts speed but division/sequence scheduling assumes positive speed.

## Terminal Cursor Zoom (`terminal-cursor-zoom`)

Composes the Terminal Simulator inside a fixed 1280×720 stage, then zooms and translates the entire stage to keep the simulated command caret near canvas center as the command types. Defaults to a 2.8× zoom on the command `npx shadcn add @remocn/terminal-cursor-zoom`, 20px type, `$` prompt and project title; cursor x is estimated at 0.6em per revealed code unit. Command reveal uses the same chunk sizing as the simulator and starts at frame 10. Config exposes command/zoom/size/prompt/title; frame timing speed and chunk config remain source props. This does not run a command or show an actual cursor glyph; it frames a predetermined typing script. Coordinate stage is hard-coded, so composition sizing other than intended 1280×720 may leave empty regions or misalign the crop. Replace demo installation command with an accurate approved install path before use.

## Glass Code Block (`glass-code-block`)

Dark translucent code-editor card, default 760×460, 16px mono, 16px backdrop blur, 1px gradient border, deep shadow and optional traffic-light chrome. Each source line staggers in over eight frames with opacity and 4px rise; `staggerFrames` controls each line offset. Minimal regex color treatment recognizes whole-line comments, quoted strings, integer numbers and a keyword allowlist; it is explicitly not a real syntax highlighter and doesn't parse inline comments/multiline strings. Blank lines retain a half-height spacer. Optional slow blurred blue/purple `BackdropAura` is source-only (`aura` default false, not customizer exposed). Config exposes title, card width/height, font, glass color, stagger and traffic lights; code itself remains a prop. 180-frame preset holds once all lines appear. Long code or wide lines can clip because card overflow is hidden and no scroll/wrap exists. Fit as illustrative code in a product explainer, after replacing sample snippet with accurate Flozio-facing code; don't imply the sample's feature has shipped.

**Comparison:** Animated Line and Bar Charts are generated visual data sketches without axes/labels; Line emphasizes a continuous trend with a moving marker, Bar compares categories with staggered vertical blocks and optional labels. Terminal Simulator is a fixed scripted command window; Terminal Cursor Zoom reframes one typed command with a camera move; Glass Code Block is a glass-style syntax-colored source card whose content appears line by line. These all create illustrative media and need accurate product content before Flozio use.

Direct source review in progress: 128/432 component records reviewed; 0/6 support library records reviewed. Transition presentations, shader families/primitives, cursor demo, Gooey Morph, copy rotators, workflow composition, charts and code/terminal compositions reviewed. Live verification: 0.

## Glass Code Walk (`glass-code-walk`)

Camera treatment around Glass Code Block on a fixed 1280×720 stage. It tracks line centers through the supplied code while holding a 2.6× zoom, then eases back to 1× over 24 frames; scan interval is `(lineCount - 1) × staggerFrames / speed`. Defaults: 880×420 card, 18px text, 10-frame line spacing, title `scene.tsx`; customizer exposes title, zoom (1–4), font (10–28), stagger (1–30), width and height, but not code or speed. It imports GlassCodeBlock, so its regex syntax coloring and clipping limitations apply; no scroll, fit-to-content or empty-code guard is added. 150-frame preset. Use short, accurate code in a Remotion explainer.

## Perspective Marquee (`perspective-marquee`)

Three copies of a default eight-brand row translate by frame × 2px with modulo wrapping, then rotate in perspective (X 8°, Y −28°) to create a tilted infinite wordmark strip. Each word’s estimated horizontal distance from a fixed 1280px center controls up to 6px blur and 40% opacity loss; two edge vignettes blend to `#050505`. Props cover list, typography, speed, travel, perspective, tilt and fade, while customizer exposes styling/motion but not item content or speed. Approximate widths derive from character count and may produce imperfect spacing/wrap with proportional fonts or mixed lengths. 240-frame preset; use approved integration names only.

## Perspective Squeeze (`perspective-squeeze`)

Two default lines (`REMOCN` / `BEST`) appear in SVG as heavy white type, with textLength forcing each line to 990px. Independent vertical scale tracks and three-point per-corner shape tracks deform each block; the component solves an 8-parameter projective homography by Gaussian elimination and applies it via CSS `matrix3d`. Rest→mid→end corner morph uses a custom cubic easing over frames 0/45/70; scales interpolate over six frames from 0 to 225, and the whole 1920×1080 design stage is uniformly fitted to Remotion’s composition. Text, font, fill and line gap are customizable, but geometry, positions and scale curves are source props rather than controls. Large authored geometry and font sizes make it a title-card effect, not responsive page typography. 225-frame preset.

## Ecosystem Constellation (`ecosystem-constellation`)

Transparent 1280×720 composition: a 96px center tile pulses gently while 3–8 fixed satellite logo tiles assemble from far offscreen with staggered Remotion springs, then orbit on expanding elliptical paths. Purple connectors pulse in sequence every 30 frames and the active satellite scales to 1.1×. The `satelliteCount` is clamped to 3–8; labels and accent color are configurable. Eight logos and their brand tile colors are hard-coded (GitHub, Vercel, Stripe, Slack, Linear, Figma, Notion, Discord), and there is no prop for custom nodes/edges; source-only speed is absent from the customizer. 240-frame preset. Since logos visually imply integrations, replace them or omit the composition unless those integrations are accurate for Flozio.

**Comparison:** Glass Code Walk is a camera move through code; Perspective Marquee is a continuous tilted brand strip with distance blur; Perspective Squeeze is a bespoke two-line projective typography deformation; Ecosystem Constellation depicts a fixed set of real-brand integration satellites. The latter two are composition-specific art direction, while the former two accept more reusable text content.

Direct source review in progress: 128/432 component records reviewed; 0/6 support library records reviewed. Live verification: 0.

## Earlier uncovered source records (indices 44–47)

### Slot Machine Roll (`slot-machine-roll`)

Renders a centered string on a white full-stage background. It pads the shorter `from`/`to` strings on the left, creates one fixed-width (0.7em) clipped vertical column per UTF-16 code unit, and moves each two-glyph column with a Remotion spring staggered four frames after the previous one. Defaults are `$99`→`$199`, 120px bold dark text; the customizer exposes both strings and typography, while source-only speed is not exposed. The 90-frame preset leaves the terminal value stationary. It is a one-way comparison animation, not a repeating slot reel; variable glyph widths can look uneven because every cell has the same width.

### Matrix Decode (`matrix-decode`)

Shows centered green monospace text on white; non-space characters begin as deterministic random symbols from the configurable punctuation charset and reveal left-to-right across `revealDuration` (60 frames by default). Each still-hidden position changes its seeded character every two frames; `text`, charset, style and reveal duration are customizer controls. It uses UTF-16 code-unit indexing, preserves spaces, and has no final hold/exit behavior beyond the reveal; an empty charset produces an undefined lookup. 90-frame preset. The effect is visual shorthand only, not evidence of encryption/security.

### RGB Glitch Text (`rgb-glitch-text`)

Displays a base text copy plus red, green and blue duplicates whose channel positions jump deterministically during a short frame window. Defaults start at frame 20 for eight frames, with six-pixel horizontal and 2.4px vertical maximum offsets; the three glitch colors are fixed, while base color, text, size, weight, start, duration, intensity and random seed are configurable. Outside the window the duplicates are hidden. Source-only speed is not a customizer control; 90-frame preset. Use for a brief stylized emphasis, not as an incident/status signal.

### Infinite Marquee (`infinite-marquee`)

Repeats the same text three times in a horizontal row, translated left by frame × 4px with modulo wrapping based on `text.length × fontSize × 0.55`. Text, typography, speed, and optional 2px outline are props; customizer exposes all except speed. Default phrase appears as `ship Â· build Â· animate Â· ` in the checked source bytes, so replace it before use. Width estimation does not measure actual glyphs; a short phrase may expose an empty wrap gap and proportional fonts can drift. 180-frame preset. This is Remotion-frame animation rather than a responsive/infinite DOM marquee.

**Comparison:** Slot Machine Roll maps corresponding characters between two values with spring timing; Matrix Decode resolves a string from deterministic random glyphs; RGB Glitch Text is a brief three-channel displacement burst; Infinite Marquee repeats one phrase continuously. Only the marquee loops, and none represents live data or real security behavior.

## Live Code Compilation (`live-code-compilation`)

Dark split-screen composition with a staged code editor on the left and a button preview on a checkerboard on the right. A hard-coded eight-event timeline types a fixed Button component from frame 8 at 1.6 characters/frame, pausing five frames between fragments; preview style fields switch only after the corresponding fragment completes. The button’s CSS is applied directly without transition. A regex token painter colors a few token classes, but no parser, compiler, HMR connection or dynamic execution exists: the `Preview · HMR` label is just copy. `accentColor` is the only exposed prop/control; 260-frame preset. Use only as an illustrative code-to-interface story, and do not suggest Flozio has live compilation unless it actually does.

## Infinite Bento Pan (`infinite-bento-pan`)

Moves a camera diagonally across a fixed 3500×2500 canvas containing 46 pre-authored dashboard cards: synthetic charts/bars, generated counters and percentages, code-shaped skeletons, gradients and abstract logo tiles. Card values evolve deterministically from sine waves and frame; all labels and placements are fixed. A dark radial vignette masks the edges. Pan runs from the top-left toward the bottom-right across the composition duration; `panSpeed` scales the displacement but is capped at 1 despite a customizer max of 3, while a separate source `speed` accelerates card changes and pan progress. Only pan speed and accent color are configurable; 300-frame preset. The component name says “infinite,” but the camera motion is duration-bounded and does not wrap. Synthetic dashboard metrics are not product evidence.

## GitHub Sponsors (`github-sponsors`)

270-frame Remotion thank-you story: a heart outline draws over 40 frames, pulses, then docks smaller into a header as a responsive-count sponsor avatar grid fades/rises in with blur and grayscale settling. “Thank you,” “Powered by N sponsors,” a fixed “Become a sponsor” CTA and `github.com/sponsors/{account}` follow. Sponsor records are props; default data is 24 sample GitHub accounts loaded as remote avatars with initial-letter fallback. Light/dark theme and accent are customizable, as is account; sponsor list is not in the customizer. The CTA is a visual pill, not a link. Uses Remotion Google Manrope plus the registry SoftBlurIn and BlurOutUp components. Requires valid avatar access for real captures; only use genuine supporters and an authorized destination.

## GitHub Stars (`github-stars`)

Shows a repo label/avatar and an odometer count alongside a dated stargazer list. The star count ramps monotonically through 80% of the composition duration; the list scroll uses an elastic easing and settles on its final row. It downsamples supplied data to at most 60 evenly spaced entries while preserving endpoints, formats dates with date-fns, adds a fade mask and emphasizes the last row. Horizontal 1280×720 puts count left/list right; vertical 720×1280 centers count above a tall list. Both orientations support light/dark theme. Default total, repository, sample dates and avatars are illustrative; avatars come from GitHub and repository owner imagery falls back to `unavatar.io`. Customizer exposes repo, total, orientation, accent and theme; the stargazer records and image URL are source props. Dependencies include Remotion, date-fns, Remotion Google Fonts and registry `number-wheel`. 120-frame preset. Must use verified data and approved image URLs for any real growth claim.

**Comparison:** Live Code Compilation stages one CSS button as code is typed but does not compile; Infinite Bento Pan surveys a synthetic fixed dashboard canvas; GitHub Sponsors and GitHub Stars tell data-driven people/community stories. Stars alone has horizontal/vertical layout flavors; both community compositions rely on supplied records and remote avatars, so their defaults are not Flozio facts.

Direct source review in progress: 132/432 component records reviewed; 0/6 support library records reviewed. Live verification: 0.

## Number Wheel (`number-wheel`)

Centered monospace mechanical digit columns roll toward a target over 80% of the composition duration with a monotone ease. The current value is rounded/nonnegative; each place uses a 30-frame damped spring when its fractional value crosses the final 10% before the next digit, and higher places fade in around their decimal threshold. The column template is the largest rounded endpoint, grouped with en-US commas; caller supplies `from`, `to`, font size and color. Speed is a source prop but absent from the customizer. JetBrains Mono is loaded with Remotion Google Fonts. Default 0→24,813 is a demo value; 112-frame preset.

## Rolling Number (`rolling-number`)

Also renders stacked digit wheels, but computes travel per place from the difference between endpoints, so a place can complete multiple digit turns and count downward. A quartic ease-out reaches the target by 80% duration; high places rise/fade in as the interpolated current value crosses a 40%-to-100% threshold band. It uses spaces between groups instead of Number Wheel’s literal locale commas. Endpoints are rounded and clamped nonnegative; `from`, `to`, typography and color are props/customizer controls, but speed is source-only. JetBrains Mono; 150-frame preset. Default target is illustrative only.

**Number comparison:** Number Wheel uses a damped spring as each next place approaches its rollover threshold, while Rolling Number plans a direction-aware per-place digit path and reveals leading places sooner. Both are deterministic Remotion counters rather than live counters; source verified figures are required for business proof.

## X Follow Card (`x-follow-card`)

Builds a detailed social-profile mock in a white/light X-like card: cover and avatar, verified badge, bio and metadata, action/message buttons, Posts/Replies/Media/Likes tabs and a fictional post. Card springs down from 60px while nine groups reveal with 8px blur/offset. A separate cursor path waits, travels to the Follow button at frame 110 and simulates a click; the label swaps to Following over 10 frames. This is authored animation with no real pointer action, network call or follow state. Horizontal/vertical presets alter the 600/660px card, cover/avatar sizes and button placement; no dark theme prop exists, although theme constants define one. Default copy/location and sample post engagement figures are not facts; avatar/cover image props fall back to monogram/gradient on load error. Depends on registry Cursor and use-cursor-path. 165-frame preset.

## X Followers Overview (`x-followers-overview`)

Cycles one supplied notification at a time, rotating the username/verified badge through a 3D flip while the “followed you · time” suffix stays fixed. At 30fps, each 13-frame slot is about 0.43 seconds and holds for 45% before the flip. After notifications exhaust (or at 82% of composition duration), the notifications fade away; a total count, handle/avatar and 160-particle Confetti reveal with blur, slide and spring. Horizontal/vertical layouts adjust type, perspective and stage geometry. Although a dark theme palette is declared, the renderer fixes the light theme and exposes no theme prop/control. An empty notification array falls back to hard-coded sample names; default 1,709 followers, names, timestamps and avatar are illustrative. Requires registry Confetti; 360-frame preset.

**Comparison:** X Follow Card is a full profile mock with a synthetic cursor click and a static sample post; X Followers Overview is a short notification rotation ending in a follower total and confetti. Both offer horizontal/vertical compositions but their dark palettes are unreachable in the published props, and all social proof must be replaced with verified Flozio information.

Direct source review in progress: 136/432 component records reviewed; 0/6 support library records reviewed. Live verification: 0.

## Claude Chat (`claude-chat`)

Warm off-white chat composer in an 860px card with a typed prompt, model/tier labels, add and mic controls, and a terracotta voice-waveform circle that springs into a send arrow as typing begins. The composer fades/rises and springs into place; shared `useTypewriter` starts at frame 42 and reveals at 22 cps. The source hardcodes the light theme despite exporting a dark palette, and `greeting` appears as a customizer control/default but is never destructured or rendered. Placeholder, prompt, model, tier and accent affect output; no assistant, voice or message sending exists. Depends on Remotion, Google Fonts Inter, registry Caret and `remocn-ui`. 150-frame preset.

## ChatGPT (`chat-gpt`)

Light 820px pill composer with heading, prompt typewriter, plus and mic icons; a blue waveform button morphs into the dark send-arrow button, while three hard-coded suggestion chips (image creation, writing/editing, web lookup) fade out as the prompt types. Heading/pill/chips have staged fade-up and a spring entrance. It exports a dark palette but fixes `t` to light and provides no theme prop. Greeting, placeholder, prompt and accent are configurable; suggestion copy is fixed. No image generation, search, chat, voice or send behavior is implemented. Uses Inter, shared typewriter/Caret, Remotion; 150-frame preset.

## v0 (`v0`)

Dark 880×150 composer with separate greeting, typed multiline prompt, v0 mark/model label, project label and mic-to-arrow send tile. The frame-42, 22-cps prompt reveal and button spring are scripted; no generated page or project state exists. Although both theme palettes are declared, rendering fixes the dark palette and exposes no theme toggle. Greeting/placeholder/prompt/model/project are configurable in the source/customizer, but `accentColor` is not. The sample prompt references pricing and testimonials as fictional generated output; it is not customer proof. Uses Inter and shared Caret/typewriter; 150-frame preset.

## Claude Code (`claude-code`)

Dark terminal-window welcome mock with title bar, dashed intro panel, username, mascot, model/cwd text, fixed What's New bullets, and a prompt that types after frame 48 at 18 cps with a blinking block caret. Entrance groups fade/rise inside a springing 1280×720 stage. Source defines a light palette but fixes the dark one; no theme prop exists. Title/name/model/cwd/placeholder/prompt/accent are configurable, while What's New copy is fixed. It does not start a shell, run the example command, invoke an agent, or edit files. The default build version/model/update statements are mock copy; confirm before reusing. Uses JetBrains Mono, Remotion, Caret and `remocn-ui`; 160-frame preset.

**Comparison:** The four compositions share a deterministic prompt typewriter and a voice/send affordance morph, but differ in layout and staged surrounding UI: Claude Chat is a compact warm composer, ChatGPT adds suggestions, v0 uses a dark textarea/project card, and Claude Code is a terminal welcome mock. Their controls and themes are inconsistent (Claude Chat has an unused greeting control; ChatGPT/v0 declare but do not use one theme; Claude Code has hardcoded What's New content). None connects to its named AI service or performs the depicted actions.

Direct source review in progress: 140/432 component records reviewed; 0/6 support library records reviewed. Live verification: 0.

## OpenCode (`opencode`)

Centered dark TUI welcome composition with a fixed SVG OpenCode wordmark, blue-accent prompt box, typed query, agent/model/provider labels and static Tab/ctrl+p command hints. Staged logo/box/hint fade-ups sit behind a small card spring; query types from frame 48 at 20 cps with a caret. The source exports both themes but hardcodes dark; wordmark and shortcut text are fixed, and model/provider/agent labels are text props only. It does not invoke OpenCode, inspect a project or execute commands. Inter/JetBrains Mono font? Source imports JetBrains Mono through Remotion Google Fonts and shared Caret/typewriter. 150-frame preset.

## Chromatic Wave (`chromatic-wave`)

Large centered kicker/headline/kicker typography is refracted through a descending traveling wave. The component constructs a grayscale SVG band map as an encoded data URI, animates the band’s map position and turbulence offset from Remotion frame time, then applies repeated SVG filter passes with displacement, blur and color matrices for channel-separated RGB fringes. Defaults: 1920×1080, `MUSIC`/`APPLES`, seven bands, three color passes, 39px maximum displacement; extensive layout, wave and filter props exist but the customizer exposes only text/fill and a few effect strengths. `channelOrder` determines each pass color; iterations beyond three fall back to red. At default 30fps, the map takes 150 frames to travel from y=31 to 1560 while preset lasts 100 frames, so the complete travel is not seen in the default composition. Filter work is comparatively heavy and should be a deliberate title sequence effect.

## Radial Burst (`radial-burst`)

Composes a small center dot into 4–16 rounded spokes, bends them into thick contoured ribbons, closes the gaps into an orbiting ring, then expands the ring past the canvas. A tilt/translation plane, accent coloring, energy swell and up to five lagged outline echoes make the burst feel sculptural rather than a flat star. Geometry is generated as SVG paths; ribbon outlines are sampled along a cubic curve with local curvature-based width limits to avoid folds. Time is normalized to 30fps. Default finite state clears by frame 114; `loop` wraps a 120-frame cycle, and the config derives composition duration as 120/speed for positive speed. Controls include segment count, radius, thickness, rotation, intensity, twist, echoes, palette and loop. 120-frame default. Good contained launch/transition media.

## Confetti (`confetti`)

Overlay generates a deterministic seeded set of rectangular particles using mulberry32, then sends them outward from normalized origin coordinates with initial velocity, per-particle drift/spin/flutter and downward gravity. Opacity fades in over four frames and out across the final 30% of the chosen lifetime. Defaults: 140 pieces, center origin, frame 0, 90-frame lifetime, power 17 and gravity 0.45; customizer exposes count, power, gravity, size and seed, while colors/origin/start/lifetime remain props. Empty palette falls back to six defaults. The particle set is regenerated on each frame render but remains identical from the seed. `pointerEvents: none`; meant to compose above other scenes. No loop or event listener—parent chooses trigger frame.

**Comparison:** OpenCode is a static branded terminal/composer mock; Chromatic Wave is a filter-heavy typographic refractive effect; Radial Burst builds one authored geometric brand beat with finite/loop modes; Confetti is a reusable deterministic overlay triggered by a parent timeline. Only Radial Burst exposes an intentional loop option; OpenCode’s prompts/hints are not active command behavior.

Direct source review in progress: 144/432 component records reviewed; 0/6 support library records reviewed. Live verification: 0.

## Backdrop (`backdrop`)

Static Remotion composition wrapper with a full-frame solid color, CSS gradient, or Remotion `Img` fill (cover by default, optional contain) and optional child scene inside a clipped rounded frame with shadow. The source `fill` can also be a React element, though the customizer serializes the three data fill types and generates an import/usage snippet. Padding and corner radius are percentages of composition width, so portrait proportions can feel unexpectedly large; padding defaults 4%, radius 1%, and empty shadow disables the box shadow. 150-frame configuration is a static utility. Use it to present an approved product screen with controlled framing.

## Drift (`drift`)

Wraps child content in an AbsoluteFill and linearly scales from 1 to `1 + grow` over the enclosing composition duration. Default grow is 3.5%; negative values pull back, as allowed by the customizer range −0.1 to 0.15. It adds no translation, spring, easing, masking or standalone UI; child must be supplied. 90-frame preset. Suitable as subtle motion over a static product shot.

## Stage (`stage`)

Presents arbitrary child content as a rounded flat plane in a 3D studio, with an entrance settle, perspective tilt, adjustable simulated studio highlight/reflection/contact shadow, optional seeded handheld shake and timeline camera control. `contentSize` determines plane aspect; it uses 84% of composition width, then computes its focus point from normalized x/y key positions. `moves` are sorted and duplicate frame keys collapse to the last item; x/y clamp to 0–1 while zoom/rotation interpolate using the arriving key’s easing (expo default). The component's own default `moves=[]` means no tour; the four named presets (`smooth-descent`, `site-tour`, `hero-push`, `section-hop`) are keyframe arrays in the published example helper. The customizer’s “preset” control is used to generate a snippet with those keys, it is not a Stage prop. Stage content has `pointerEvents: none`, appropriate for rendered footage/screenshots and not live interaction. Uses registry `scene-motion`; 300-frame example preset.

## Logo Enter (`logo-enter`)

Displays overlapping circular chips that arrive one by one with a Remotion spring, scaling from 0.5 and rising 22px before holding. Defaults to four built-in Claude, Codex, Cursor and Grok marks; callers can replace `logos` with ReactNode marks/background colors, but the customizer does not expose the logo array. Horizontal/vertical flavor changes stack direction, overlap axis and travel direction; diameter, overlap, ring color, orientation and stagger are controls. Default cards have a white 5px ring and pronounced shadow. 90-frame preset. Replace the sample providers with accurate and approved brand marks before presenting them as integrations.

**Comparison:** Backdrop, Drift and Stage are composition wrappers with different roles: background/content framing, subtle scale motion, and 3D camera movement across a child plane. Stage’s preset camera paths exist in the accompanying example code. Logo Enter is a separate entrance motif for an approved set of marks, with horizontal and vertical arrangements.

Direct source review in progress: 148/432 component records reviewed; 0/6 support library records reviewed. Live verification: 0.

## Handwrite (`handwrite`)

Reveals a string in quantized stop-motion poses, defaulting to 1.6 code points per three-frame pose, with each glyph assigned deterministic individual ±3.2° slant and ±1.8px baseline jitter. Newly revealed glyphs pop to 1.06 scale before settling. It uses `Array.from` (Unicode code points, not full grapheme clusters) and Caveat through Remotion Google Fonts; text, size, color, delay, per-step count, weight, alignment, family and pose duration are source props, while the customizer omits delay/family. Exports `handwriteDuration` based on code-point length and pose count. 120-frame preset, but long text can outlast it. Uses registry `stop-motion` for quantization/seeded jitter.

## Ink Underline (`ink-underline`)

Builds a gently wobbled cubic spine from x=2 to width−2, samples it at 40 points and reveals a pressure-shaped brush ribbon over `durationSteps × step` frames. Defaults: olive ink, 9px stroke, full opening pressure, 0.15 release, grain 1, five poses at three frames/pose. Seed controls spine wobble and brush texture; `grain=0` removes the filter. Uses registry `brush` plus `stop-motion`. The outer SVG expands by brush reach around the requested width, while the containing div remains only the requested width/height; allow overflow in the parent. Customizer exposes width/color/pressure/thickness/release/grain/duration/seed/step. 120-frame preset.

## Paper Wobble (`paper-wobble`)

Wraps any children in an inline-block whose transform receives deterministic per-pose x/y/rotation jitter from `paperJitter`. Defaults are subtle (1.4px position amplitude, 0.35° rotational amplitude, three frames per pose); seed makes the authored jitter reproducible. Existing `style.transform` is preserved and followed by the wobble transform. Requires child content and registry `stop-motion`; 90-frame preset. It changes the visual wrapper only, not the child layout or input behavior.

## Ink Arrow (`ink-arrow`)

Draws a seed-wobbled cubic shaft between caller-supplied `from` and `to` coordinates, sampled to 40 points and rendered as a pressure-shaped brush ribbon. After the shaft’s 36-frame default reveal, two arrowhead arms reveal in sequence over a default 12-frame span (four quantized poses), using the shared grain filter. Curvature, color, width, pressure/release, grain, delay, draw/head durations, head size, seed and step are configurable. Geometry helpers calculate cubic controls, head placement, arm width and an SVG viewport with brush reach; viewport dimensions extend for positive endpoint coordinates, but negative points are not translated into a positive origin. Uses registry `brush` and `stop-motion`; 150-frame preset. Use endpoints in the intended local positive coordinate system.

**Comparison:** Handwrite reveals actual text characters as stop-motion poses; Ink Underline and Ink Arrow draw seeded pressure-shaped strokes; Paper Wobble applies small seeded transforms to arbitrary child content. The two brush marks share texture/pressure mechanics, with the arrow adding explicit endpoints and a second staged arrowhead.

Direct source review in progress: 152/432 component records reviewed; 0/6 support library records reviewed. Live verification: 0.

## Paper Sticker (`paper-sticker`)

Wraps child text/content in a lightly bordered paper chip. It first appears after the first nonzero quantized pose, grows at 1.12 scale across a two-pose slap, settles to 1×, and keeps a deterministic seeded tilt plus small three-frame-quantized jitter. Defaults use warm paper, graphite border and 10px/16px padding. `at`, seed, padding, paper color, maximum tilt and pose interval are configurable; `borderColor` exists only as a source prop. Uses registry `stop-motion`. The published example staggers five technology labels by six frames with label-specific seeds; replace those terms with accurate Flozio copy. 120-frame preset.

## Polaroid (`polaroid`)

Frames arbitrary child content inside a 4:3 media well (620×349 at base width 652) with an instant-photo border and caption band. Width scales pad, media dimensions, caption band and default caption size together; the media region clips overflow over a dark background. Optional caption is composed with Handwrite, starts at `captionAt`, and uses 1.4 characters per quantized pose. The sample uses a generated moving gradient; the generated usage snippet instead demonstrates Remotion `OffthreadVideo`, so it can hold a screenshot, clip or other Remotion scene. Customizer exposes caption timing/size/step and width, but not frame or caption colors. Caption text is not auto-fit to the fixed proportional band and can overflow. Depends on Handwrite and `stop-motion`; 150-frame preset.

## Hand Count (`hand-count`)

Renders a count as Caveat handwriting whose numeric value advances on quantized poses, with each current character receiving a seed/pose/index-specific slant and baseline offset. It supports `from`/`to`, delay, duration in poses, 0–2 decimals, prefix/suffix, font styling, alignment, font family, seed and step; easing flavors are cubic in/out, cubic out, or linear. Default is 0→1,284 over 18 three-frame poses; after its settled pose, jitter freezes and the value holds. A helper returns duration through the settled quantized pose. Source accepts signed values, while customizer min values are nonnegative. Caveat font is loaded through Remotion Google Fonts. 90-frame preset; any shown count must be sourced rather than treated as live analytics.

## Brush (`brush`)

Shared Remotion SVG utility, not a standalone configured scene. `sampleLine`/`sampleCubic` build a spine; `brushRibbon` offsets left/right edges from central-difference normals and joins them with cubic segments to create a variable-width filled ribbon. Width tapers linearly from pressure to release. A seeded `BrushGrain` filter uses three-octave fractal noise displacement, with `brushReach` estimating the SVG margin needed beyond half the stroke width. Progress truncates the source spine to partial segments. Empty/one-point input is not validated, so consumers should sample at least two points. Hashing comes from registry `stop-motion`; used by the reviewed Ink Arrow and Ink Underline.

**Comparison:** Paper Sticker is a two-pose appearance with persistent tilt/jitter; Paper Wobble only jitters an existing child; Polaroid frames media and can handwrite a caption; Hand Count rewrites numbers in stepped poses; Brush supplies the underlying pressure-shaped ribbon machinery for the two ink marks. All are deterministic Remotion composition tools, not interactive browser elements.

Direct source review in progress: 160/432 component records reviewed; 1/6 support library records reviewed. Live verification: 0.

## Crumple Toss (`crumple-toss`)

Turns an arbitrary fixed-size child into a deterministic multi-facet paper wad over four default stop-motion poses, then tosses/shrinks/spins it along a gravity-shaped arc over five poses. It partitions the original rectangular area into seeded radial wedges and nested fold layers; each clipped piece gets independent displacement/scale/rotation plus lit/dark crease gradients. The child is rendered through each facet and remains mounted behind the animation; after the finite toss phase, the wrapper returns `null`. Timing, direction/distance/spin, segment/layer count, randomness, wad size and seed are configurable; `randomness=0` removes fold tilt but other geometry/segment variation remains. Uses registry `stop-motion`, default three frames per pose; preview 90 frames. This is an authored paper crumple/toss, not physics simulation.

## Scribble Circle (`scribble-circle`)

Builds a seeded rough ellipse centered near the requested width/height midpoint, sampling 48 points per lap with ±3.5% radial variation and default 1.15 laps. A shared brush ribbon draws around the loop over ten quantized poses with a tapered pressure profile and optional SVG grain displacement. Color, stroke width, pressure, grain, delay, pose count, laps, seed and step are props; customizer exposes all except delay. The containing layout box stays at requested dimensions while the SVG expands by brush/filter margin. Depends on registry Brush and `stop-motion`; 150-frame preset.

## Check List (`check-list`)

Stacks hand-written labels beside hand-drawn checkbox outlines. Plain string records default to checked; object records can set `checked:false`. Box outlines enter per item, each label is written with Handwrite, then after the last label is complete checked items receive sequential tick strokes and matching strike-through strokes; unchecked rows remain open and uncrossed. `itemGap`, `closeGap`, row gap, width, typography, colors, per-step rate, stroke width, seed and step control layout/timing. A helper computes schedule and full duration from the actual text, but config preview remains fixed at 360 frames, so longer/more items can finish late. Row height is font-size-based and fixed, so long text can wrap/clip or a large list can overflow its scene. Example claims (“No watermark,” “Every component MIT”) are library demo copy, not Flozio facts. Depends on Handwrite and `stop-motion`.

## Page Turn (`page-turn`)

Remotion TransitionPresentation that lifts and rotates the outgoing scene upward around a configurable hinge (`18% 100%` default), traveling 1.28× canvas height; the entering scene is returned unchanged underneath. Progress is cubic-eased then quantized into 2–16 pose buckets (default eight), creating a notebook/page motion rather than smooth 3D paper physics. `angle`, `origin`, and `poses` are source props; customizer exposes angle/poses, and the example composes a 24-frame linear transition in `TransitionSeries` between two 76-frame pages. Requires `@remotion/transitions`; not a standalone UI widget. Config preview duration 128 frames.

**Comparison:** Crumple Toss removes a whole bounded child by faceted crush and flight; Scribble Circle marks a region with a rough brush ellipse; Check List animates a multi-row handwritten sequence with checked/unchecked states; Page Turn transitions between complete scenes by lifting only the outgoing layer. The three ink-like visuals depend on the same deterministic stop-motion/brush primitives; Page Turn is the sole Remotion transition presentation in this group.

Direct source review in progress: 160/432 component records reviewed; 1/6 support library records reviewed. Live verification: 0.

## Supporting library: Stop Motion (`stop-motion`)

MIT repository utility that supplies the shared three-frame quantized clock, deterministic hashing, seeded paper jitter and stepped spring/ramp used by several paper/ink components. `qf` floors an absolute frame to a multiple of the chosen step; `qstep` maps a frame to its pose index. `steppedRamp` quantizes the absolute frame before clamping/interpolating, so a non-step-aligned `from` boundary begins on the next quantized frame. `hash01` uses a string hash plus integer avalanche to generate a stable 0–1 value; `paperJitter` derives x/y/rotation from seed and quantized pose. `steppedSpring` delegates to Remotion spring at the quantized post-delay frame. Depends on Remotion; no visual output or alternate flavor. This is an internal utility, not a standalone catalog component.

## ASCII Dissolve (`ascii-dissolve`)

Remotion transition presentation with two modes. Generic mode raises a deterministic full-frame ASCII noise field over the outgoing scene, holds it as a readable near-black/text cover, then dissolves the grid as the incoming scene resolves. Text mode requires an `AsciiTextSpec` matching the incoming text’s exact family, size, weight, letter spacing, color and offset; it measures the actual loaded font via canvas, derives a 2× supersampled mask, and gates rendering on `document.fonts.ready` with `delayRender`. Six entry styles are published: `fade` is a plain staggered dissolve; `clearing` opens a randomized cavity near the masked headline; `halo` thins nearby glyphs into a dark well; `wave` sends an outward circular clearing/bright pulse; `focus` blurs/dims the field as real text resolves; `lime-echo` flashes a sparse accent ring. Only clearing/halo/wave/lime-echo need the text-zone mask; focus is a field blur treatment. Defaults use 22px cells, ` .:-=+*#%@` density ramp, 5% accent share and ~18.9px glyph font. At 1280×720 this iterates roughly 60×34 cells per rendered frame and builds one or more text rows; the mask and font metrics are memoized. Config preview is generic mode (dark background, 22px cell); the generated example uses a 40-frame transition. Requires `@remotion/transitions`.

## Caret Wipe (`caret-wipe`)

Transition presentation where a glowing vertical caret is the boundary between scenes. Rightward mode reveals the incoming left side while retaining the outgoing right band; leftward mode mirrors the clips. The outgoing band lifts 6px and blurs up to 4px as it is consumed; the incoming band enters 3px low and clears a 2px blur. The eased caret fades in/out at transition edges. Controls include direction, caret color and width; source-only caret height is a fraction of frame height. Requires `TransitionSeries`/`@remotion/transitions`; example uses a 40-frame linear transition. This is authored scene compositing, not a live input caret.

## Icon Scatter (`icon-scatter`)

Transition presentation with 4–30 deterministic inline line icons (15 default, chosen from 11 paths: star, heart, zap, sparkles, moon, play, crown, circle, rounded square, triangle and plus). A seeded jittered grid places them; each icon draws on with a back-eased scale, spins, then flies radially away. A near-black cover peaks around the scene swap while outgoing content fades/shrinks/blurs and incoming content resolves. Count, stroke color, cover color and flight distance are customizer controls; cover opacity, stroke width and seed are source-only. Source inspection found both scene scale CSS strings append an extra literal `)`, making the `scale` values invalid; this likely drops the intended scene-level scale in browsers while the icons’ independent SVG transform scale remains syntactically valid. Requires `@remotion/transitions`; example uses a 40-frame linear transition. Fix before relying on the scene scale treatment.

**Comparison:** ASCII Dissolve creates a field of readable glyph density and supports six incoming-text treatments; Caret Wipe uses one strong typographic boundary in either horizontal direction; Icon Scatter draws and scatters a seeded icon field over a cover layer. All are Remotion transition presentations and must be composed inside `TransitionSeries` with a deliberate transition duration.

Direct source review in progress: 163/432 component records reviewed; 1/6 support library records reviewed. Live verification: 0.

## Shader Caustics (`shader-caustics`)

Full-frame custom WebGL background. Four iterative trig-warp passes accumulate reciprocal-distance caustic veins, then sharpen them into luminous branching filaments over a near-black floor. Filaments intensify toward the bottom, fade at frame corners, and can blend from a light color toward an accent; deterministic grain is quantized from shader time. Defaults: floor `#0a0a0a`, light `#2e2e33`, accent `#7F57FF` at 0%, spatial scale 5.2 and intensity 1. Canvas matches Remotion composition pixel dimensions; time is `frame / fps × speed`, no wall-clock animation. The customizer exposes speed/scale/intensity/accent amount and accent; floor/light palette is source-only. It creates a WebGL context and delays Remotion rendering, but has no fallback or cleanup if context creation fails, and shader compile/link status is not checked; a missing WebGL context leaves the delay handle unresolved. Use only where WebGL is supported and keep foreground text clear.

## Shader Gem Smoke (`shader-gem-smoke`)

Wrapper around `GemSmoke` from `@paper-design/shaders-react` (pinned repository dependency version 0.0.76). It supplies Remotion frame time in milliseconds while setting package `speed={0}`, sizes the effect to the composition, uses cover fit, and accepts the package’s remaining props such as an optional image mask through `...rest`. Defaults use two neutral blue-gray colors, near-black backplate, size 0.8, inner/outer distortion 0.8/0.6 and inner/outer glow 1/0.55. Customizer exposes speed, background, distortion and size; palette, glow and image remain source props. The wrapper has a Suspense fallback of null and its own render gate releases after two requestAnimationFrames from the outer div; it does not explicitly wait for a supplied image-processing signal itself. Rendering internals belong to the external Paper Design package, not this registry source. Its redistribution license was not reconciled in this repository catalog, so verify that dependency’s terms before redistributing the composition/source.

## Shader Strata (`shader-strata`)

Custom WebGL background of fine horizontal sediment bands. Four-octave FBM displaces layer edges; deeper layers drift faster, and each band gets a subtle deterministic brightness/edge shadow. Four ordered colors shade the depth, while an optional accent rises from the bottom with a squared vertical mask. Defaults: 14 layers, amplitude 0.16, dark four-stop palette, purple accent disabled. Time is frame/fps×speed; grain comes from shader time. Customizer exposes speed/layers/amplitude/accent/amount, not the four-stop palette. Same WebGL wrapper behavior as Caustics: no fallback if context creation fails, unresolved delayRender path on context failure, and no compile/link status checks. Good restrained depth texture behind infrastructure content.

## Shader Weave (`shader-weave`)

Custom WebGL field of thin vertical warp and horizontal weft ridges. A four-octave FBM field domain-warps normalized UVs, alternating over/under brightness by grid-cell parity; FBM sheen passes over a four-stop dark fabric palette and optional accent tint weights toward thread pixels. `scale` controls thread density (22 default), `warp` curvature (0.03), and speed advances the domain/sheen/grain by Remotion frame time. Although the source comment says the grid never moves, `u_time` is included in the FBM domain warp, so the thread lattice shifts subtly as well as the light. Palette is a four-color tuple; customizer exposes scale/warp/speed/accent/amount. Same no-WebGL-fallback and unresolved-delay risk as other custom shaders.

**Comparison:** Caustics is a high-contrast refracted-light web, Strata is layered sediment with depth tint, and Weave is an interlaced thread texture with moving domain warp; Gem Smoke delegates a glassy, logo-shaped smoke treatment to a separate package. The three local shaders share a custom WebGL lifecycle and no-fallback limitation. Gem Smoke’s package and license need separate dependency review.

Direct source review in progress: 167/432 component records reviewed; 1/6 support library records reviewed. Live verification: 0.

## Reel (`reel`)

Centers a fixed card and layers caller-provided Remotion `Img` sources in array order, with later images at higher z-index. Each image appears at `i × step` and opens from a center point (50% inset) to full card over `reveal` frames with cubic ease-out; image scale settles from 1.08× to 1×. Defaults are 1180×676, 16px radius, 20-frame image spacing, 13-frame reveal and top object position. Width/height/radius/step/reveal are customizer controls; images, object position and background are source props. Example displays six bundled demo images and generated code shows caller `staticFile` assets. There is no automatic duration adjustment based on image count: default 160-frame preview may cut off long arrays. Uses Remotion `Img`, so images are assets and not fetched as ordinary CSS backgrounds.

## Slide Swap (`slide-swap`)

Single-scene-at-a-time Remotion sequencer. Scene durations are per-record or 70-frame default; horizontal/vertical entry springs from 28% of the canvas dimension with overshoot clamped, fades in over 24 frames, then holds. Exit translates the outgoing scene in the opposite direction by 10% with a fifth-power acceleration and quadratic opacity loss over 22 frames. Scene definitions include React content and optional names; `loop` wraps the sequence. Config exposes axis, in/out distance and entry window, with other spring/fade timings source-only. The timeline helper does not guard an empty scene list or a zero total duration; valid nonempty scene data is required. Preview is 210 frames (three default 70-frame scenes). This is its own sequencer, not a TransitionSeries presentation.

## Spring Settle (`spring-settle`)

Another single-scene sequencer with an explicit default one-frame blank gap. Each scene holds for 70 frames, then the group scales toward 0.84 and fades during its final six frames. New scene children wrapped in `SpringSettleItem` enter from 1.24× with an index-based seeded compressing stagger and spring settle; unwrapped content remains grouped and receives no item stagger. Background colors blend around scene changes over four frames. Optional looping covers the last-to-first boundary. Config exposes enter scale, stagger, exit scale and exit frames; spring, fade, gap, jitter, per-scene duration and background are source props. No empty-scenes guard exists. Preview duration 213 frames matches three 70-frame scenes plus three 1-frame slots. Uses registry `scene-motion`.

## Supporting library: Scene Motion (`scene-motion`)

MIT repository utility for shared Remotion timing. Exports left/right clamp options, exponential-bezier and quadratic fade easings, three spring easing functions (`SETTLE`, `SETTLE_SOFT`, `SETTLE_MARK`), a `stagger` delay and `fadeIn` ramp. `stagger(index, base=5, power=0.8, jitter=1.5, seed="remocn-stagger")` uses Remotion’s deterministic keyed random; it clamps delay at zero. `fadeIn` uses the shared quadratic-out easing and configurable delay/duration. No component output or customizer UI. Used by Stage and Spring Settle; depends on Remotion.

**Comparison:** Reel is a center-opening stack of image assets; Slide Swap replaces one whole scene at a time with a directional spring/accelerating exit; Spring Settle inserts a blank beat, then independently settles wrapped items over the new scene. The sequencers need different scene markup/timing choices and are not interchangeable with transition presentations. `scene-motion` supplies shared timing primitives rather than a visual treatment.

Direct source review in progress: 170/432 component records reviewed; 2/6 support library records reviewed. Live verification: 0.

## Canvas Presentation support library (`canvas-presentation`)

Shared HTML-in-canvas infrastructure for Remotion transitions and scene filters. It feature-detects the browser's HTML-in-canvas support and uses a caller-provided CSS fallback when that API is unavailable. The supported path captures the child DOM at paint time into an `OffscreenCanvas`, sizes the surfaces to device pixels, and draws a full-frame WebGL2 quad. Transition factories pass captured outgoing/incoming scenes, progress, dimensions and props into shader callbacks; filter factories pass one scene plus Remotion frame/time. It manages `delayRender`, resize/paint listeners and WebGL resources. This is support code with no standalone visual output. The feature check does not guarantee WebGL2 or a 2D context can be created: those failures throw and do not route to the CSS fallback. Dependent effects therefore share this rendering constraint, while their fallbacks vary in fidelity.

## Ember Burn (`ember-burn`)

Remotion `TransitionSeries` presentation with a seeded FBM patch field that sweeps across the outgoing/incoming scene boundary. The front darkens a trailing char band, blooms a molten glow, distorts nearby pixels with heat shimmer and emits sparse bright embers. `contentBias` weights the field by outgoing-scene luminance so brighter areas recede earlier. Defaults: five patches, 0.07 edge softness, 0.6 content bias, 0.5 heat, orange `#ff7a2f`, 0.5 ember amount; the customizer exposes all six (patches 2–16). Its 80-frame preset example uses a 40-frame linear transition between 60-frame scenes. In unsupported HTML-in-canvas browsers the fallback is a glow flash and entering-scene fade; it does not simulate burn, with exiting content passed through. It requires `@remotion/transitions`, HTML-in-canvas and WebGL2 for the shader version.

## Displacement (`displacement`)

Remotion transition divides the frame into hashed cells; each gets an independent delay and direction. The cells shear out, hand scene content over near each local midpoint, and return to alignment. Red and blue channels split along the travel direction, with progress-stepped grain and a slight darkening at peak shear. Defaults: grid 60, cell aspect 1, shift 1, aberration 1, grain 0.5, stagger 0.45. The example is an 18-frame linear transition between 45-frame scenes. Customizer exposes all six controls; code clamps grid minimum to 4, cell aspect minimum to 0.25, and stagger to 0–0.85. If HTML-in-canvas is unavailable, fallback is a simple directional opacity reveal with a small horizontal jolt, not the cell map. Requires the shared canvas pipeline, WebGL2 on its supported path and `@remotion/transitions`.

## Hologram (`hologram`)

Whole-scene Remotion filter that turns child content into a cyan projected display. It shifts scan rows sideways by a frame-quantized hashed offset, adds a small displaced ghost double, estimates edge intensity from neighboring luminance samples, creates an eight-tap halo around bright regions, alternates scanline brightness and modulates low-rate frame-based flicker. Defaults are cyan tint with glow/ghost/flicker/intensity all 1; each is a customizer control, and the 90-frame preview demonstrates a HUD. Published recipes contrast a steady console/HUD with a boot example that temporarily increases ghosting, flicker and glow. This is authored-video treatment, not a live monitoring visualization. Unsupported HTML-in-canvas gets a simplified desaturated tint and scanline overlay; it does not preserve edge glow, halo or displaced ghost. Requires WebGL2 on the supported path.

**Comparison:** Ember Burn carries the image content through one continuous brightness-weighted advancing burn front; Displacement fragments the entire image into independently timed, visibly misregistered cells; Hologram filters a scene continuously as projected cyan light and scanline interference. Ember Burn and Displacement are scene transitions in `TransitionSeries`; Hologram wraps a whole scene. Their shared canvas layer uses the same feature gate, but CSS fallback detail differs substantially. The shader visuals are deterministic from transition progress/frame-derived values.

Direct source review in progress: 173/432 component records reviewed; 3/6 support library records reviewed. Live verification: 0.

## Security Cam (`security-cam`)

Continuous full-scene compression treatment: luma averages into one block grid, chroma into a coarser two-times grid, color resolution and tonal levels fall with `compression`, blacks crush, and seeded frame-clocked grain rises in shadows. A very small frame-periodic pump moves brightness. Defaults: compression 0.7, 10px block size, noise 0.6 and intensity 1. Block size is normalized separately by composition width and height. CSS fallback only desaturates, increases contrast and adds a radial vignette. This is a stylized camera effect, not captured or authenticated surveillance footage.

## TV Power Off (`tv-power-off`)

Full-scene shutdown sequence: image contracts vertically into a bright line, pinches horizontally to a center phosphor dot, then fades to black. Shader samples 32 points along the collapsing frame, adds an 8-tap vertical-column bleed while the beam forms, and a configurable center afterglow. Frame progress is `(frame-delay)/duration`, clamped; defaults are duration 18, delay 0, gain/afterglow 1 and pale-blue phosphor. The 90-frame customizer preview has separate timeline configuration, so callers should set delay/duration to align the collapse. Fallback uses CSS scale, brightness and radial bloom to approximate the collapse; no column accumulation. Whole-scene filter.

## Camera Lens (`camera-lens`)

Continuous full-frame lens treatment bends the view inward toward corners, softens via a six-neighbor spiral average, adds an eight-tap bright-sample bloom, separates red/blue radially, and darkens toward the edge. Defaults: softness/bloom/aberration/vignette 0.5 and distortion 0.05. These five props are source-only (no customizer config file was published). Fallback duplicates the child for a blurred additive bloom and overlays vignette, omitting lens warp, channel fringe and source-space softening. Useful for an intentionally filmed-through-optics product shot, not evidence of real capture.

## Underwater Ripple (`underwater-ripple`)

Full-scene refraction from three analytical cosine layers. Their summed gradient bends the sampling coordinates; red/blue offsets increase with local gradient strength to create dispersion. Amplitude is divided by composition height, scale controls wave frequency, and phase advances by `frame / duration × speed × 2π`; integer speed completes an integer cycle at the composition endpoint. Defaults are amplitude 7px-equivalent, scale 1, speed 2 and dispersion 1. The browser fallback is the untouched scene, so the actual water refraction exists only on the HTML-in-canvas/WebGL path.

## Halftone Print (`halftone-print`)

Converts the entire frame into CMY print separations over a configurable paper tint. Each channel has its own rotated screen and small directional misregistration. Dot radius follows the square root of channel ink density; the output preserves scene alpha. Defaults: 10px dots, 0° base angle, 1.2px misregistration and warm paper `#f4efe4`. Dot size, angle, misregistration and paper tint are public controls. CSS fallback passes through the scene unchanged. Print texture is best behind larger artwork or short captions; small product UI details disappear into the dot screens.

## ASCII Render (`ascii-render`)

Full-scene raster-to-glyph conversion. A 3×3 sample average per cell selects a character by luminance from a generated fixed-width glyph atlas. Default charset progresses from space through punctuation to `@`; monochrome uses the default mint ink `#9dff9d`, while `colored` uses the original sampled color. Default glyph size 26, with cell width derived from monospace aspect 0.545. The atlas caches per WebGL context and regenerates if charset changes; empty charset falls back to the default. Customizer controls glyph size, charset, color mode, ink and intensity. Unsupported-browser fallback is pass-through. Glyphs intentionally remove detail; use on a legible terminal/data scene rather than dense interface copy.

## Pixelate Region (`pixelate-region`)

Fixed rectangular mask for a scene, in composition-pixel coordinates. Inside each region it averages a grid of source samples; outside remains unchanged. Default cells are 24px. One shader instance supports at most eight regions; a ninth throws instead of silently dropping the rest, and nested filters are suggested for additional rectangles. Coordinates are divided by current composition width/height; no automatic movement or content detection exists. The unsupported-browser fallback draws opaque `#14161c` rectangles rather than pixelation. It may cover a known stationary field in an authored clip, but it is not a verified privacy redaction system—moving data requires frame-by-frame review.

## Sustained Glitch (`sustained-glitch`)

Schedules short, deterministic broadcast corruption bursts over a full scene. Slots are about `30/frequency` frames (minimum 4); seeded hashes decide whether a 2–5-frame burst fires and when. During a burst, horizontal slices tear, RGB channels split, 16-column blocks jump to other image fragments and a purple tint appears. It rests clean between bursts. Defaults: intensity 1, frequency 1, 24 slices and seed 1. Fallback builds 2–6 React slice copies with seeded offsets and alternating red/cyan tint, but lacks shader block replacement and fine channel sampling. The entire scene is affected.

## CRT Screen (`crt-screen`)

Full-scene tube treatment bends the picture with barrel curvature, spreads bright areas with a five-sample horizontal bloom, lays a screen-coordinate RGB phosphor mask and 240 scanlines over it, adds subtle frame-timed brightness flicker and cuts the warped edge to black. Defaults: curvature 1, scanlines 1, mask scale 2, vignette 1. The customizer exposes all four. Fallback retains contrast/saturation, scanline overlay and vignette but omits curved geometry, phosphor subpixels and highlight bloom. Strong stylization makes it useful for retro terminal imagery, not faithful current UI footage.

## VHS Filter (`vhs-filter`)

Analog tape treatment on the complete scene: row-dependent motion and jitter wobble the frame, six YIQ samples bleed chroma to the left, a narrow head-switch zone tears the bottom, luma scanlines and deterministic grain texture the image. Defaults set bleed, wobble, noise and intensity to 1. The CSS fallback uses the Remotion frame-seeded random helper for horizontal shifts/flicker, adds a chromatic ghost layer and scanlines, and inserts a bottom tear strip. It approximates the look but does not do per-sample YIQ separation. `u_time` comes from frame/fps, keeping animation tied to the render frame.

**Comparison:** Security Cam reduces color resolution and quantizes blocks; VHS shifts rows and smears chroma; CRT Screen adds curved glass and phosphor; Camera Lens uses radial optical aberration and bloom; Underwater Ripple bends samples in moving waves; Halftone Print converts color to screen-angled dots; ASCII Render converts luminance to glyphs. TV Power Off is a finite end action, Sustained Glitch is intermittent corruption, and Pixelate Region is a spatially bounded static mask. Each is a full-scene filter and inherits the shared HTML-in-canvas/WebGL support path; fallback fidelity ranges from pass-through (ASCII/halftone/underwater) to approximate multi-layer DOM treatments. Pixelate's opaque fallback covers the rectangle but does not follow moving content.

Direct source review in progress: 183/432 component records reviewed; 3/6 support library records reviewed. Next catalog record: `grid-wave` (index 186). Live verification: 0.

## Grid Wave (`grid-wave`)

Remotion transition that raises a grid of image tiles as a moving front passes, exposing the next scene cell-by-cell. Tiles grow and lean around the wave, their top faces brighten with a chosen tint, and their edge/side regions darken; the image handover happens locally on the same front. Direction supports a radial center ripple or left/right/up/down sweeps. Defaults: 90px tile size, 0.16 wave width, lift 2, gap 0.12 and pale blue tint. Example uses an 84-frame preset. Fallback only fades/scales the entering whole scene, so it loses the raised tile structure. `TransitionSeries` plus shared canvas/WebGL path required for the full treatment.

## Particle Dissolve (`particle-dissolve`)

Transition dissolves a scene into a field of gray dust, while image fragments drift and the incoming scene resolves through them. A mixed FBM/spatial field controls local ordering; radial reveal or one of four cardinal directions bias the wave. Bright outgoing content travels farther, with channel splitting, desaturation, a granular mote cover and small progress-driven sparkles. Defaults: 4px particle size, 0.08 scatter, 0.6 shimmer, 0.5 aberration, radial reveal, 0.55 stagger. Its 84-frame preview uses the shader presentation; unsupported-browser fallback is blur, desaturation and opacity only. `TransitionSeries`/HTML-in-canvas/WebGL required for particles.

## Glitch Cut (`glitch-cut`)

One-shot broadcast corruption transition with row-specific hard handoff thresholds. Corruption energy peaks around midpoint, when horizontal bands tear, RGB separates, 16-column blocks shift or leak the opposite scene and a small purple cast appears. A 22-step progress clock keeps the shader deterministic. Defaults: intensity 1, 24 slices, RGB split 1 and block noise 0.6; the 78-frame preset uses the shared WebGL transition wrapper. Fallback gives a coarse 2–6 band cut with deterministic shifts and colored overlays, but not displaced image blocks. This is a cut treatment rather than a recurring filter like Sustained Glitch.

## Search Reveal (`search-reveal`)

Authored 1280×720 scene: paired construction circles expand and collapse into a tilted white search pill; a grapheme-aware text sequence types with a blinking caret; then an optional purple graphic panel unfolds with orbital and geometric accents. Defaults to “remocn”, field width 464, 34px type, 4 frames per character, panel and construction guides on. Customizer provides palette, width/type/typing speed, panel/guides and reduced motion. `Intl.Segmenter` counts grapheme clusters; the duration helper scales for text length and playback speed, with 18 frames final hold. `reducedMotion` jumps to the final pose. Search imagery is presentation only—no user input, query, result data or search behavior.

## Cursor Gravity (`cursor-gravity`)

Authored scene draws a CTA-shaped rounded rectangle entering from the right, then a custom triangular SVG pointer approaches, attaches by a thin tether, makes three increasingly loaded tugs that stretch the button's neck/body, recoils and leaves. The helper computes a closed-form damped spring and scales reference geometry from 1280×720. Defaults: “Create something”, tension 1, cream cursor/button, plum text/background. Caller children can replace label and arrow; customizer exposes label, tension and colors, not the source `speed` prop. At 30fps the main motion is 151 frames with a helper-calculated 30-frame hold; zero speed gives one frame. It depicts pointer activity but has no actual pointer events or click handler.

**Comparison:** Grid Wave lifts discrete scene tiles; Particle Dissolve suspends fragments in dust; Glitch Cut hands over in corrupted horizontal bands. Search Reveal and Cursor Gravity are complete designed scenes rather than reusable site interactions: one types a pretend query into an ornamental search pill, the other stages a pointer pulling a button off-screen. They are useful as authored storytelling elements but should not be treated as live site controls. The first three use the shared canvas transition fallback; the latter two are frame-driven DOM/SVG compositions.

Direct source review in progress: 188/432 component records reviewed; 3/6 support library records reviewed. Next catalog record: `type-fossil` (index 191). Live verification: 0.

## Type Fossil (`type-fossil`)

Typography scene shows one readable revision at a time; each has many offset accent outlines that spread into a layered “fossil” or contour history. Phrases wipe into one another, then the stack compresses into the final solid word. Default final “Form”; default drafts `Idea | Maybe | Try | Almost | Again | Closer`. Draft parser accepts `|` or newline, trims/collapses spaces and keeps at most 12; duration helper adapts to draft count. `layers` 4–24 controls outlines, `depth` 50–150 reference pixels controls their spread; font/palette are caller controls. Fixed responsive-fit 1280×720 SVG. Drafts are authored editorial stages, not actual saved revision history.

## Shader Seam (`shader-seam`)

Remotion transition based on the original @remocn OpenShaders hero field: a stationary magenta/violet silk-like shader/halftone material arrives, becomes opaque, the outgoing/incoming scene swaps beneath it, then the material dissolves in place using its brightness plus static multi-scale organic noise. Dark material disappears first and bright folds linger. Defaults softness 0.18, detail 0.65, speed 0 (static material), timeOffset 0; accepts a custom OpenShaderSource field and optional post-process pass. The adapter accepts only standard source uniforms and scene/field samplers; it rejects extra texture samplers without a custom adapter. WebGL2 is required and errors explicitly cancel rendering; unlike canvas-presentation components it does not use HTML-in-canvas and has no CSS fallback. Embedded OpenShaders material attribution is present, but the repository's MIT license does not by itself establish the upstream shader's reuse terms.

## Shader Text Reveal (`shader-text-reveal`)

One word or newline-grouped phrase at a time is rasterized to a text canvas and filled with the same original OpenShaders hero field/halftone. A diagonal wet-light wave refracts the glyph edges as they appear, then the active word resolves to clean white; previous words leave through a diagonal dark wave, and the final word remains. Defaults “Your product”, 400px max type, Arial, weight 500, 30 frames per word, shader intensity 1. Customizer exposes text, size, word duration and intensity; font family/weight remain source props. It waits on `document.fonts.load` before rasterizing, requires WebGL2, and cancels rendering on font/GPU errors. No fallback is published. Embedded upstream OpenShaders code needs its own license determination.

## Inline Word Roll (`inline-word-roll`)

Frame-driven headline with fixed prefix and suffix and one measured word rolling vertically through a clipped/masked slot. A leaving word moves upward and fades while the next rises from below. Text entries split on `|`/newline. Browser font loading and computed font widths determine a centered layout fitted to the widest adjacent pair; render waits for measurement. Default list cycles through leads/customers/subscribers/appointments/demos/quotes/registrants/trials/conversions, with 12-frame initial interval, acceleration 0.9 (later gaps shorten, bounded 0.5–1), and 6-frame transition. Duration helper calculates the sequence length; final word holds without looping. Strong for authored headline examples, but listed outcomes are not observed metrics.

## Shader Light Tunnel (`shader-light-tunnel`)

Full-frame Remotion/WebGL2 background based on the OpenShaders hero field. It reprojects the looping luminous material into an inward-moving spiral tunnel; the camera remains centered while generated coordinates flow toward the vanishing point and integer repeats create ribbon spirals. The original material's hue/breath cycle is held at its initial phase to keep the tunnel bright. A mipmapped intermediate buffer softens the center. Controls: speed 1, twist 0.7, 3 spirals, glow 1, depth 1 and timeOffset 0; maximum ranges are clamped in renderer code. The component initializes WebGL under `delayRender`, cancels on GPU/context failures and has no CSS fallback. It is GPU-intensive and should sit behind limited copy. Upstream shader attribution is explicit but the repository MIT license does not establish upstream shader redistribution terms.

**Comparison:** Type Fossil shows a typography object's authored alternatives collapsing into a final imprint; Inline Word Roll changes one live-looking slot in a composed headline; Shader Text Reveal uses luminous shader texture inside text and leaves the last phrase; Shader Seam uses that material as a full-frame layer to hand off scenes; Shader Light Tunnel transforms the same material into a moving background. The three shader-source consumers embed the OpenShaders field and therefore carry both WebGL2 render requirements and upstream licensing questions. Type Fossil and Inline Word Roll are DOM/SVG authored scenes with font-measurement/rasterization requirements.

Direct source review in progress: 193/432 component records reviewed; 3/6 support library records reviewed. Next catalog record: `shader-spiral-pass` (index 196). Live verification: 0.

## Shader Spiral Pass (`shader-spiral-pass`)

WebGL2 Remotion transition that reuses the Light Tunnel renderer for an inward dive. The tunnel fades up, outgoing scene grows slightly, shader speed accelerates without a phase jump, then the incoming scene appears through a feathered circular aperture that expands from the center to the full composition. Zoom defaults 14 (clamped 2–24), softness 0.12, twist 0.7, three spirals, speed 1 and timeOffset 0. The HTML scene itself is masked in screen coordinates to keep it clipped inside the reveal. Shader/context errors cancel the render; no fallback. Uses the same attributed OpenShaders source as Shader Light Tunnel, with upstream reuse terms still unconfirmed.

## Truchet Flip (`truchet-flip`)

Flat responsive SVG pattern of corner arcs that connect at tile edges into continuous Truchet lines. A seeded maze turns tile-by-tile through quarter turns with small overshoot, then resolves to concentric rings, a diagonal field or centered circular silhouette. Wave order may be radial, diagonal or seeded-random; geometry may be outline strokes or filled sectors. Default 10 tiles, 2 passes, radial/rings/stroke, white, speed 1. A loop adds a return pass to the seeded initial maze and closes seamlessly; zero passes jumps directly to resolve. Transparent overlay, no image/font/shader. Tile sizing is based on the short composition dimension and remains centered at landscape/square/portrait ratios. Strong geometric background, not an interactive tile control.

## Mondrian Split (`mondrian-split`)

De Stijl motion poster that procedurally cuts a composition into a deterministic grid, fills selected cells with primary color planes, then slides shared boundaries like rubber as one cell expands until it owns the frame. Defaults seed 7, 7 splits, 14px lines, selected cell 0 (largest), black/red/yellow/blue, and red final field. Optional child scene can be clipped inside the expanding cell and becomes the scene handoff without scaling; no child means the selected cell becomes a flat field. Transparent open cells reveal the parent backdrop. Controls include seed, 3–12 splits, line weight, expand cell and colors; duration adapts. Geometry derives from composition pixels and recomposes to landscape/square/portrait. A complete authored transition poster rather than a site grid.

## Bauhaus Build (`bauhaus-build`)

Responsive SVG motion poster assembled from nine flat shapes (large/small circles, semicircle, quarter circles, squares and bars). Pieces enter one at a time on a seeded dependency-respecting order, each chain of quarter turns hinged around grid corners; the final turn overshoots and settles. After the first frieze holds, shapes tumble again into upper/lower groups around a clear central band for a headline. Seed also selects one of four horizontal/vertical mirror orientations. Controls are scale, seed, four shape-role colors and optional ping-pong loop; the component supplies neither background nor title. The helper exposes the clear title area from the timeline, with the band clear at frame 116 by default. Parent should provide the backdrop. Strong authored opener when palette and title copy are chosen deliberately.

## Squiggle (`squiggle`)

Frame-derived SVG accent line over the caller's scene. A head draws the flat path, its crests travel forward while amplitude relaxes, then the tail erases toward the end after an optional hold. Four path shapes: wave, miter-joined zigzag, loops and coil. Default path starts at 37.5% frame width / 50% height, length 320 reference pixels, 14px amplitude, 48px wavelength, 3px weight; it scales with composition height/720. Speed, delay, hold and erase inform its duration helper. It paints no background and ignores pointer input. Useful for short underlines/connectors near a visual beat; align x/y/length against the composition geometry.

**Comparison:** Shader Spiral Pass turns the OpenShaders tunnel into a central scene passage; Truchet Flip turns a whole flat pattern toward a resolved motif; Mondrian Split builds a colored grid and lets one cell take the scene; Bauhaus Build constructs a poster around an empty text band; Squiggle is a lightweight line accent. The four SVG pieces are deterministic, responsive and need no GPU; the two OpenShaders treatments require WebGL2 and have separate upstream licensing questions.

Direct source review in progress: 198/432 component records reviewed; 3/6 support library records reviewed. Next catalog record: `speed-lines` (index 201). Live verification: 0.

## Speed Lines (`speed-lines`)

Frame-driven SVG kinetic accent with two modes. `trail` puts seeded streaks behind an object moving from a normalized `from` toward `(x,y)` and coordinates the object travel with stretch, squash, bounce and settle. `focus` sends radial rays from a point through launch/release/retraction. Geometry is responsive to composition height through a 720px reference scale. Defaults: 12 streak/rays, 2px weight, 96px spread, 14-frame travel, white, seed 1; delay/speed supported. Optional children can be moved in trail mode. The effect is rendered motion graphics, not an input cursor or actual performance reading.

## Trim Burst (`trim-burst`)

SVG ring of short rays built with line-segment timing rather than an opacity pop. Stroke starts are held as each head races toward the outer reach, then catches up to close; rays have seeded scale/angle variation and stagger. Optional dots pop at ray tips and shrink; cap may be round or butt. Defaults: center, 8 rays, inner radius 16, reach 64, stroke length 56, weight 2, full 360° spread, jitter 0.5, dots off, round caps. Count, position, geometry, colors, jitter/seed, delay and speed are configurable; duration includes the ray stagger and a 24-frame hold. Transparent lightweight accent, useful beside a meaningful beat.

## Keystroke (`keystroke`)

Authored keyboard-shortcut scene made from rendered physical-style keycaps. `mod` maps to Command on Mac or Ctrl on Windows; named keys (Shift, Return, arrows, etc.) use icon legends; modifiers are held before ordinary characters press and release. Keycaps rise, depress, rebound and exit in configured sequence. Default script is `mod+k`, then `g i`, then `shift+mod+p`; each action has a frame `at` and optional hold. Customizer switches Mac/Windows and light/dark, changes size/position/accent/linger. This does not receive keystrokes or execute shortcuts. For Flozio tutorial footage, set only shortcuts the product really supports.

## Code Morph (`code-morph`)

Code-editor composition transitions between supplied code versions. It normalizes source, tokenizes syntax-like categories, matches token sequences and animates surviving tokens to new line/column while removed tokens fade out and additions fade in; changed rows can highlight. Editor chrome includes filename, optional window dots and line numbers, with dark/light themes and accent. Defaults illustrate invoice fetching with React state/`fetch`, then a switch to `useSWR`; this is supplied sample code, not necessarily a Flozio implementation. The customizer changes presentation and morph timing but not code step bodies; callers pass those. Duration follows the sequence and morph length.

## Agent Run (`agent-run`)

Detailed synthetic agent-run scene: prompt bubble, Thinking status/plan, plan completion, tool calls with spinners/checks and authored timers, source chips, then a markdown answer streamed in deterministic irregular token bursts. The answer renderer supports headings, lists, inline emphasis/code, citations and fenced code; theme may be light/dark. `run` is an authored object with prompt/plan/tool names/durations/source labels/answer; seed and compression affect stream cadence, speed scales playback. It has no actual tool/model/data connections. **Default demo contains fabricated claims**: checkout conversion 3.4% to 2.7%, a 21% decline, Safari-specific figures and a supposed release root cause. Those claims and citations must be replaced with verified material before any public use. Good as visual grammar for a real Flozio agent workflow only after every detail is accurate.

**Comparison:** Speed Lines and Trim Burst are focused SVG accents; Keystroke shows a simulated keyboard action; Code Morph narrates exact supplied code changes; Agent Run builds a complete assistant workflow panel. All are deterministic Remotion scenes. Keystroke/Agent Run are simulations without actual input/tool integrations, and Code Morph's default code is an example. Agent Run's sample numerical/evidence claims are fabricated and unsafe to reuse as proof.

Direct source review in progress: 203/432 component records reviewed; 3/6 support library records reviewed. Next catalog record: `selection-snap` (index 206). Live verification: 0.

## Selection Snap (`selection-snap`)

Design-tool selection metaphor for a word: loose corner brackets appear, shrink into a tight selection, text weight moves from 100 to 900 and tint shifts toward the accent. Eight selection handles pop in; an optional blue badge counts the word's measured final-font pixel width/height. Defaults: “Frame”, 150px, white, Inter, orange accent, blue selection, badge on; settles at 38 frames, speed-adjustable. It loads Inter and delays rendering until a canvas text width is measured. This is a presentation of selection/formatting, not an actual design editor control.

## Echo Stack (`echo-stack`)

Centered word first focuses from blur and slight scale. Thin outlined copies unfold above/below, separate from the center word and drift around a repeating cycle; far echoes fade with distance and near copies are hidden behind the solid word. Direction can drift up or down; echo count/opacity/stroke/color and cycle period are adjustable. Entrance settles in 26 frames, but the echo continues moving indefinitely. Uses a loaded Inter variable font and SVG morphology to make cleaner echo contours. Good for a short emphasis card, not dense reading.

## Type Wall (`type-wall`)

Full-frame wall repeats one text token with a separator across rows that slide in alternating directions at seeded phases/speeds. The central row is solid on a color band that grows outward; other rows cycle solid Inter, condensed Anton and outlined Inter. Defaults word “MOTION”, 64px, dot separator, neutral white/charcoal with terracotta accent. Seed changes row travel. Responsive token count attempts to cover each row; font sizes scale with composition height. Intended as kinetic typography backdrop, not an event/data ticker.

## Ring Text (`ring-text`)

Three-dimensional cylindrical text band built from individual measured glyph panels, repeated enough times to close the circumference and evenly spaced to fit. The tilted cylinder spins continuously; per-letter shading reduces brightness on the rear hemisphere. It fades/scales/turns into its motion over the first 30 frames, then continues at a period-based spin with a small tilt wobble. Defaults “Type in motion”, bullet separator, 210px radius, 40px type, Inter 800, 38° tilt and 240-frame revolution. Text/panel layout waits for loaded-font measurement, expanding ring radius if one token itself exceeds circumference. Decorative title treatment, with back-side text intentionally less legible.

## Period Drop (`period-drop`)

Compact word reveal where glyphs rise individually with a two-frame stagger, then a separate colored circular dot falls from above at frame 20, hits the baseline after 12 frames and performs two damped bounces with squashed/stretching scale before resting. Defaults “remocn”, 160px Inter 800, cream text, terracotta dot at 0.2em, 47-frame settle, 720px-reference scaling. Dot size/color and text/font/speed are source controls. Since the circle is appended after the literal text, caller should omit a trailing period to avoid duplicate punctuation.

**Comparison:** Selection Snap tightens framing and increases typographic weight; Echo Stack creates a single focused word amid drifting outlines; Type Wall repeats tokens as a full-bleed row texture; Ring Text wraps repetitions around a perspective cylinder; Period Drop turns one punctuation mark into a physical landing. Google-font-based scenes wait for font availability and measurement. Selection handles, ring type and cursor-like effects are visual metaphors, not working editor interfaces.

Direct source review in progress: 208/432 component records reviewed; 3/6 support library records reviewed. Next catalog record: `outline-trace` (index 211). Live verification: 0.

## Outline Trace (`outline-trace`)

Draws each glyph's outer vector contour first, then inner counters, letter-by-letter; a filled-color wipe rises inside after the outline has mostly drawn. Optional keepStroke leaves the completed outline visible. Font is loaded and parsed with `opentype.js` from a default Inter ExtraBold TTF URL. `stagger` controls per-character start; helper computes total frames. Important layout limit: characters are looked up individually with kerning but without full OpenType GSUB shaping; ligatures and complex scripts may be incorrect. Good for a short Latin wordmark or heading.

## Glyph Anatomy (`glyph-anatomy`)

Illustrative font-editor construction scene. Baseline/guides draw, vector anchors pop in around each glyph contour, then Bézier handles pull from straight chords toward the curve with overshoot; fill resolves while scaffolding fades. `guides` toggles construction lines; `keepPoints` preserves anchor/control geometry. Default word Glyph, loaded Inter ExtraBold TTF, font size 200. Uses opentype.js and per-character glyph layout without full shaping. This visualizes glyph anatomy but does not edit or save a font.

## Stripe Type (`stripe-type`)

Splits measured word ink into horizontal bands that slide together from alternating sides. `settle="striped"` leaves visible gaps, while `solid` closes them after the bands land. Optional exit sends the bands through and off the opposite side; otherwise the word holds. Defaults: “Launch”, Inter 800, eight stripes, gap 0.35, striped settle, 30-frame hold and exit enabled. It loads/measures the font and its duration helper accounts for stripe count, settle/exit, hold and speed. Use solid mode when legibility is more important than segmented stripe texture.

## Path Ride (`path-ride`)

Text letters ride a drawn vector curve: the line draws first, glyph centers follow its sampled positions and tangents behind the head, then the curve pulls taut into a straight baseline while the line erases. Default path is an S-curve in a 1280×720 reference frame. Source samples 400 positions/tangents along path using `@remotion/paths`; font widths are measured after Inter loads. Controls include text, path, font, line and speed. Short copy and a path sized for the composition produce the clearest result; the curve expresses direction or connection rather than a live route map.

## Type Repeater (`type-repeater`)

One solid lead word unfolds into a stack of transformed copies behind it, breathes briefly, then folds back into the original by frame 90. Three geometry modes: fan alternates copies around a lower pivot, spiral rotates/scales asymmetrically, and tunnel recedes in scale. Copies fade toward accent; an SVG morphology option creates outline silhouettes. Defaults: 12 copies, tunnel, Inter 800, outlined, 110px, white with terracotta accent. It is a finite one-shot Remotion title scene, not an infinite loop.

**Comparison:** Outline Trace draws actual font contours; Glyph Anatomy exposes anchors/handles as a teaching visualization; Stripe Type moves horizontal slices; Path Ride carries glyphs along and straightens a curve; Type Repeater multiplies one word into spatial copies. The font-path tools depend on per-glyph OpenType parsing and do not fully shape complex writing systems; the Inter-based scenes wait for the font or measured metrics before rendering.

Direct source review in progress: 213/432 component records reviewed; 3/6 support library records reviewed. Next catalog record: `caption-core` (index 216). Live verification: 0.

## Caption Core (`caption-core`, supporting library)

Shared runtime for Remocn caption treatments, using `@remotion/captions` to turn caller-supplied timed captions into TikTok-style pages. Unless a caller explicitly supplies page breaks, punctuation ends a page and speaker changes split pages. It calculates word/token combine windows, token start/end progress from Remotion frames, default 600ms hold (silence break minimum 300ms), whether a page ends in silence, prior page for roll transitions, and the permitted fade-out window. Helpers group tokens into words, normalize keywords and measure page word rectangles for moving highlight/underline layers. It does not transcribe audio or generate timing. Actual caption text and timestamps are required; style output belongs to dependent components.

## Caption Karaoke (`caption-karaoke`)

Standard timed caption line; active token gets a yellow (configurable) fill that wipes from left to right using that token's progress, with original text retained underneath. Page enters with a 160ms slight rise and fades near silence for up to 220ms. Defaults: 64px white 800-weight text, 1200ms token-combine window, 600ms hold, active `#facc15`, legibility shadow on. Requires caller timestamps; no transcription.

## Caption Highlight Box (`caption-highlight-box`)

Tracks a rounded colored box beneath the active word, measuring each current page word rectangle and gliding from the previous word to the next over 120ms. Text in the box switches to a dark active color; the box grows under the first word. Defaults yellow, dark text, 0.16em radius, 0.14em padding; page entry/exit mirrors karaoke. Measurement and positioning assume the rendered word spans stay in the component layout.

## Caption Active Pop (`caption-active-pop`)

Active word springs up to a configurable scale (1.12 default) and changes to yellow. When the next word activates, the prior word releases with a separate softer spring; older words return to base style. This is per-word emphasis, not page animation alone. Uses shared 1200ms grouping, 600ms hold, 160ms page entrance and silence-aware exit.

## Caption Word Pop (`caption-word-pop`)

Whole page scales in from 0.6 via one spring; words are not individually highlighted. Defaults 96px bold text and a zero-millisecond combine window, which can result in single-token pages unless timing explicitly groups them. Each page fades at start and during silence. Useful for deliberate very short punch words, oversized for dense UI narration by default.

## Caption Bounce In (`caption-bounce-in`)

Each token enters independently at its timestamp from 0.35em below and 0.7 scale, with an opacity rise over 90ms. A `bounce` control maps damping from 22 (subtle) down to 7 (more overshoot); page opacity exits during silence. Dense speech can layer multiple word springs at once, so use moderate bounce.

## Caption Blur In (`caption-blur-in`)

Each word appears when spoken and sharpens from a configurable blur (12px default) to crisp over 220ms, with opacity resolving on the same interval. Page then fades in a silence window. If word durations are short, successive blur resolves can overlap; a lower blur is calmer for rapid narration.

## Caption Rise (`caption-rise`)

Each timed token rises from 1.6em below through a padded clip window over 260ms with an ease-out. No per-word color or scale. Page fades near silence, optional shadow aids contrast. Distinct from Caption Bounce In: it uses a longer controlled vertical reveal and avoids spring overshoot.

## Caption Typewriter (`caption-typewriter`)

Reveals characters inside the active timed token while transparent unrevealed text preserves the line's geometry. A vertical caret tracks the current token and blinks every 500ms while typing and after completion. `caret` and shadow are optional. Character slicing uses `Array.from` code points rather than grapheme clusters, which may split some combined emoji/diacritics. Page fades during silence.

## Caption Slot (`caption-slot`)

Whole caption page is a one-line slot machine: previous page exits upward while the next rolls in from below over 260ms. The viewport is fixed at 1.3em line height and clips overflow, so multi-line/long pages can be cut off. It can color the currently active token but otherwise moves page-level content; combine window defaults to 800ms.

## Caption Subtitle (`caption-subtitle`)

Conventional balanced sentence/page captions with no active-word highlight. Text wraps as a phrase; optional cloned background box defaults to black at 72% opacity with padding, and `boxDecorationBreak: clone` carries it across wrapped lines. Without box, a shadow supplies legibility. First page fades in over 120ms; silence exit up to 160ms. Combine window defaults to 2500ms—longer than most word-led styles—so captions remain sentence-like.

## Caption Dim Progress (`caption-dim-progress`)

All words remain in place; each starts at configurable dim opacity (0.35 default) and brightens to full over 90ms at its token start time. Page has the standard slight rise and silence fade, with optional shadow. This provides a low-motion reading-progress cue rather than a color wipe or moving underline.

## Caption Underline (`caption-underline`)

Measures each word rectangle and draws a rounded colored bar under the active word. It grows to the first active word, then glides from previous word bounds to current bounds over 120ms. Thickness and offset are em-scaled; values near descenders can collide depending on font. Page enters/rises and exits on silence like the progressive styles.

## Caption Scramble (`caption-scramble`)

Active token resolves from changing uppercase letters, digits and symbols into actual caption characters, left-to-right, within at most 300ms. Unresolved glyphs change every two frames using deterministic Remotion randomness keyed by page/token/progress. A transparent original token preserves width. It uses codepoint splitting, not grapheme clusters; treat as a stylized decode effect rather than ordinary accessibility-first captions.

## Caption Weight (`caption-weight`)

Highlights the active word by interpolating variable font weight from the base weight to an active weight over 150ms; the previous word releases over 220ms when speech advances. Only current and just-spoken word receive emphasis. A hidden max-weight copy reserves width to minimize layout shift. Requires a variable font for genuinely smooth weight changes; default base is 400 and active 900.

**Comparison:** Karaoke fills the active token, Highlight Box moves a pill behind it, Active Pop springs it forward, Word Pop scales entire pages, Bounce/Rise/Blur animate each arriving token in different ways, Typewriter reveals characters, Slot rolls complete pages, Subtitle preserves phrase-level reading, Dim Progress brightens words, Underline tracks the active word, Scramble temporarily substitutes glyphs, and Weight changes font emphasis. All consume caller-supplied timed captions from the shared support core. Timings, grouping window and hold therefore materially change how each appears; no component performs audio transcription. Scramble/Typewriter code-point splitting and HighlightBox/Underline DOM measurement are notable limitations to retain in searchable tags.

Direct source review in progress: 227/432 component records reviewed; 4/6 support library records reviewed. Next catalog record: `caption-emoji` (index 231). Live verification: 0.

## Caption Emoji (`caption-emoji`)

Each grouped caption word can trigger a mapped decorative glyph above it. The lookup normalizes both caption text and emoji-map keys, so punctuation and case do not need exact matching. A matching emoji springs in from the token start; the caption page itself rises over 160ms and fades during silence. Defaults are no emoji map, size 0.9em and legibility shadow. This consumes caller-timed captions and does not classify meaning.

## Caption Speaker (`caption-speaker`)

Uses SpeakerCaption metadata to color the current page by speaker. Explicit speakerColors take priority; otherwise first-seen speaker IDs receive unused colors from a four-color palette, with palette reuse once exhausted. Individual tokens brighten from upcomingOpacity 0.4 over 100ms, while the page rises in and fades out. It does not print a speaker name; missing IDs use the base text color. Reordering captions can alter auto-assigned colors.

## Caption Stack (`caption-stack`)

Builds a centered vertical stack with two ordinary words per row. If keywords are provided, each matching keyword is isolated as an enlarged 1.7em yellow row; without a nonempty list it isolates the longest normalized word instead. Each word fades and rises 0.3em over 120–220ms; combine window is 1600ms. Large emphasized words and long token pages can make the stack tall. It shares the caption engine but uses no explicit page entrance motion.

## Caption Outline (`caption-outline`)

Renders the full caption line with a black text stroke (strokeWidth 0.12 is multiplied by two, giving 0.24em CSS stroke width). The active word changes from base white to yellow over 70ms, while the page rises 0.14em and fades at silence. It uses caller timings and has no alternate stroke or layout mode; thick strokes can crowd small text.

## Caption Marker (`caption-marker`)

Draws a slightly tilted rounded solid band behind matching keyword words, revealing it left-to-right over the greater of token duration or 220ms; the word fill changes to markerTextColor as the band arrives. Defaults are yellow marker, near-black text, 0.12em horizontal padding, and no marked words unless keywords match. This is a geometric CSS block, not a textured brush. The whole caption page has a 160ms rise-in and silence fade.

## Caption Stamp (`caption-stamp`)

Selects supplied matching keywords, or the longest normalized word when no nonempty keyword list is given. The selected word gets a deterministic, slightly rotated red outline seal: an original-text fade, 90ms slam from 1.8 scale, 170ms settle, and 50ms ink fade. SVG turbulence/displacement/grain distress is enabled by default and can be disabled with texture; shadow is also optional. It stamps text visually and makes no claim validation.

## Caption Handwrite (`caption-handwrite`)

Reveals each timed word through a left-to-right CSS mask with a 22% moving soft edge and at least 200ms duration. Per-word and per-character tilt/lift are deterministic from Remotion random seeds and scaled by wobble (default 1). Glyphs remain the selected font, not a drawn stroke or handwriting font; Array.from splits code points rather than grapheme clusters. The overall caption enters and exits with the shared page treatment.

## Caption Redact (`caption-redact`)

Each word begins hidden under a rounded bar and is revealed left-to-right as the bar contracts from its right edge over the greater of the token duration or 180ms. Bar defaults to near-black; text shadow is optional, and page entrance/exit follow the shared caption treatment. This is a visual wipe only; it does not redact or protect underlying content.

## Caption Prosody (`caption-prosody`)

Computes each word’s token-duration-per-letter, compares it with the median pace for the current caption page, and maps the log2 ratio to a clamped visual scale. Defaults are 0.75–1.6 scale, yellow active word, and 180ms fade/rise. This encodes provided timing as a pace proxy only; it does not inspect audio or measure linguistic stress. Extremely short or zero-duration timings collapse toward the guarded baseline behavior.

## Caption Timeline (`caption-timeline`)

Places timed caption text along a horizontally scrolling track with a fixed playhead (default 35% across a 1100px viewport) and 260px-per-second scale. Adjacent chunks merge into words when they do not begin with whitespace; word widths are measured after layout, with a character-count estimate used initially, and layout pushes overlapping words right. It has an 80ms upcoming-light cue and edge mask. It uses Remotion’s frame clock but does not invoke caption-core page grouping.

## Caption Teleprompter (`caption-teleprompter`)

Builds pages from supplied caption timings with a 1500ms combine window and shared hold behavior, then scrolls lines to keep the current line centered in a three-line window. Adjacent lines dim to 0.35, upcoming words brighten from 0.55, and line movement eases for at most 320ms, shortened when timing gaps are close. DOM line rectangles correct the nominal layout; edge fading is masked. This is a scripted display, not transcription or live prompting input.

## Caption Knockout (`caption-knockout`)

Shows a solid plate (white by default) with glyph-shaped transparent holes that fill as each timed token advances from upcoming opacity 0.15 to fully punched out over 120ms. SVG mask text is positioned using shared DOM-measured word rectangles; a measured-layout pass is therefore needed before the plate appears. Plate color and corner radius are configurable; text color is intentionally absent because the words are holes. This is a visual caption treatment, not masking of protected data.

## Caption Slice (`caption-slice`)

For each timed token, keeps an invisible copy for layout and animates top and bottom clipped halves in opposite horizontal directions, then reunites them into ordinary text over 240ms. Opacity ramps over the first 90ms; distance defaults to 0.6em. It slices tokens, not individual glyphs, and applies the shared silence exit. During motion the duplicated text layers can create a busy, fragmented look.

## Caption Cube (`caption-cube`)

Transitions whole caption pages as two faces of a 3D horizontal-axis cube, using perspective 10em and a turn capped at 320ms; the current page can rotate away during a 280ms silence exit. The previous page is shown as the outgoing face. Active-token tint is optional (yellow default), with shadow enabled. Fixed 1.3em line height and nowrap faces favor compact phrase pages over multi-line transcript blocks.

## Caption Split Flap (`caption-split-flap`)

Presents each code point as a fixed 0.78em by 1.2em tile and runs a deterministic 3–6 glyph mechanical flip sequence toward the target character, staggering each character’s settlement across at least a 350ms word window. Intermediate glyphs come from uppercase A–Z and digits, while the final glyph preserves the supplied character. Tiles are dark by default with a center seam; punctuation, accented text and emoji may not fit the fixed tile geometry. Shared page rise and silence fade remain.

**Caption-family comparison:** Compared directly across these caption treatments, all consume caller-provided timed captions through the shared Remocn caption core unless noted. Emoji decorates mapped words; Speaker colors by speaker metadata; Stack isolates a keyword or longest word in a vertical stack; Outline strokes the line and colors the active word; Marker draws a solid marker behind chosen words; Stamp applies a distressed seal to chosen/longest word; Handwrite masks each word with seeded glyph wobble; Redact reveals words from behind a shrinking bar; Prosody sizes words from supplied duration-per-letter; Timeline scrolls words horizontally under a fixed playhead; Teleprompter scrolls caption pages vertically; Knockout punches text-shaped holes through a plate; Slice splits each token into moving halves; Cube turns whole pages in 3D; Split Flap flips each code point in a tile. No style transcribes audio. There are no separately published alternate flavors for these records.

Direct source review in progress: 242/432 component records reviewed; 4/6 support libraries reviewed. Next catalog record: `caption-label-maker` (index 246). Live verification: 0.

## Caption Label Maker (`caption-label-maker`)

Turns each timed caption word into a dark embossed tape segment, with a short lead and tail. Characters appear progressively across their word duration; every revealed character briefly scales from 0.92 to 1 over 50ms like a pressed key. Tape defaults to near-black, and the whole label tilts slightly. It splits with Array.from code points, not graphemes, and the default combine window is 1000ms.

## Caption Drop (`caption-drop`)

Each timed word drops from 1.4em above and lands on a Remotion spring, with seeded tilt up to six degrees and an 80ms opacity ramp. On silence, words fall below the baseline in a stagger over an exit window capped at 360ms. bounce (0.6 default) changes spring damping, not displacement. Shadow is optional; words do not retain a stable conversational layout during the exit.

## Iris Wipe (`iris-wipe`)

Implements a Remotion TransitionPresentation: the outgoing scene is clipped by a circle that rushes inward, lingers as a small dot, then closes; the incoming scene opens from the configured center. Defaults center the iris at (0.5, 0.5), use black outside and holdRadius 12% of the frame diagonal; a 150% circle covers the frame. centerX/centerY change the focal point, color changes the closed field. There are no alternate direction styles.

## Venetian Blinds (`venetian-blinds`)

Outgoing footage is divided into horizontal slats that rotate around their horizontal axes with perspective; shadeColor darkens the faces as they turn. Defaults are 12 slats, top-down order, 0.55 stagger share and black shading. direction supports top-down, bottom-up or center-out order; entering footage separately scales from 1.06 to 1. Slat count is rounded and clamped to at least one; a one-pixel overlap hides seams. This is an @remotion/transitions TransitionPresentation.

Direct source review in progress: 246/432 component records reviewed; 4/6 support libraries reviewed. Next catalog record: `paper-tear` (index 250). Live verification: 0.

## Paper Tear (`paper-tear`)

A TransitionPresentation that strains the outgoing image, tears a seeded 44-point seam downward, flashes and shakes at impact, then peels both halves away with perspective while revealing the next scene. Defaults: impact 1, seed 7, white fiber edge, roughness 0.5, dark peel shadow. It emits 28 deterministic scraps; impact 0 disables the impact shake/flash/debris and reduces the incoming punch. Shape and debris are recomputed for composition dimensions and seed; complexity is suitable for authored cuts, not frequent interface transitions.

## Pixel Sort (`pixel-sort`)

Outgoing and incoming scenes render through 40 vertical clipped columns (minimum two). Outgoing columns begin at seeded times and stretch down around bright streak lines; incoming columns drop from above and overshoot-snap into place. Seed defaults to 5 and streak color to white. Each strip contains the full child scene clipped to its column, so the transition multiplies scene layers by column count.

## Light Leak (`light-leak`)

The TransitionPresentation overlays five drifting radial flares using screen blending and CSS color-mix, warms and brightens the scene, then flashes toward the last palette color near the midpoint. The outgoing scene is hard-cut at 0.5 and the incoming scene owns the second half under the blowout. Defaults are orange/red/amber/cream, origin left and intensity 1; origin supports all four edges. Empty colors fall back to defaults.

## Orbit Lock (`orbit-lock`)

Three default moons trace tilted 3D-like orbits with tapered SVG trails, tighten over 30 frames, collide with a colored core and release a ring burst. A spring reveals the supplied lockup (otherwise a generic Remocn placeholder). Colors, moon count, tilt and speed are configurable; tilt clamps to 0–85°, count to at least one. It assumes a Remotion composition and its fixed placeholder typography is only a demo fallback.

## Puzzle Snap (`puzzle-snap`)

Three core SVG pieces (quarter circle, dot and wedge), plus an optional square, travel from deterministic seeded offsets, drift inward and snap over three frames with sparks. The final contact drives a small mark overshoot, then an optional supplied wordmark slides into the lockup; without children the mark stays centered. Defaults enable the square and use red/white on dark. It is a fixed branded animation primitive, not user-controlled puzzle UI.

Direct source review in progress: 251/432 component records reviewed; 4/6 support libraries reviewed. Next catalog record: `spotlight` (index 255). Live verification: 0.

## Spotlight (`spotlight`)

A large SVG light cone swings from 14% to 27% to 74% of frame width, then springs to center; a floor pool follows it and the logo brightens as the beam lands. Around frame 38 an ambient house-light cue raises stage brightness. Beam/stage colors, unlit dimness and speed are configurable; an absent child renders a Remocn placeholder. The beam and blur are composition-sized SVG effects, not a site spotlight control.

## Neon Sign (`neon-sign`)

Draws an SVG tube path and lights each subpath on a seeded stagger; each segment stutters during a seven-frame ignition, followed by a brief whole-sign dropout/buzz around frames 29–32. Three glow/core strokes plus an unlit tube form the neon appearance. Defaults use a handwritten “hello” path, red glow, dark wall and 0.62 fit. @remotion/paths supplies subpath and bounds calculations; custom paths can set viewBox, thickness, fit, seed and speed.

## Inflate (`inflate`)

An abstract red body puffs in on an underdamped spring, then squashes and wobbles with a decaying sinusoid; a circular center dot springs in later, with an inset gloss highlight. At frame 22 an optional wordmark slides into the lockup and is clipped/revealed. Mark size is 22% of the composition’s shorter side. Colors and speed are configurable; no semantic icon or actual product UI is included.

## Liquid Fill (`liquid-fill`)

A droplet falls into a clipped SVG mark, creating a decaying wavy surface; six deterministic outline bubbles rise until the mark fills around frame 34, then its outline changes from white to liquid color. An optional wordmark begins sliding in around frame 36. The shape accepts 100x100 SVG path data (default rounded square); background, liquid, outline, bubble colors and speed are configurable. It is a scripted one-shot mark animation, not a live progress indicator.

## Accordion Unfold (`accordion-unfold`)

A centered card opens from six alternating 3D pleats that start at an 82° fold; a frame-based spring flattens the panel sequence and shading changes with face orientation. Dimensions scale from composition width/height; panel count rounds and clamps to at least two. Children supply the print; otherwise a generic Remocn lockup appears. This is a scripted logo-card reveal, with CSS preserve-3d transforms and no user interaction.

Direct source review in progress: 256/432 component records reviewed; 4/6 support libraries reviewed. Next catalog record: `anamorphic-flare` (index 260). Live verification: 0.

## Anamorphic Flare (`anamorphic-flare`)

A bright horizontal core streak crosses the frame from left to right from frames 4–26, with a screen-blended bloom, tinted ghost orbs mirrored around center and a residual line. A moving CSS mask reveals the lockup behind the streak; defaults are red tint, white core, four seeded ghosts and y=0.5. children can replace the generic Remocn placeholder. The one-shot effect scales with composition dimensions and speed.

## Pendulum Wave (`pendulum-wave`)

Fifteen pendulums share a loop but have consecutive integer cycle rates (10 through 24 by default), so they realign after 450 frames. A Catmull–Rom curve connects the bob positions, with a four-frame six-sample smear and optional faint tracks/ticks. Count clamps to at least two; colors, count, cycles, loopFrames, speed and guides are configurable. This is a deterministic SVG animation with no controls.

## Flow Field (`flow-field`)

Builds a seeded vector field from four sinusoidal waves and sends 300 particles along its flow, drawing age-bucketed trails with 10% in an accent color. Particle lifetimes are arranged to divide a 300-frame loop; each default trail lasts up to 72 frames and grows/drains rather than popping. Paths are regenerated by stepping each particle through its history on every frame, so cost grows with particle count and trail/lifetime settings.

## Isometric Build (`isometric-build`)

A 5×5 isometric block field rises in diagonal order, front rows first, using per-block springs and seeded timing. Heights form a compact mound, with one seeded accent tower rising above neighboring blocks; true isometric projection and shaded side faces give depth. Grid, height, stagger, color, floor marks and gap are configurable. The frame geometry is fit to composition dimensions and it makes an illustrative city, not a data-driven map.

## Life Grid (`life-grid`)

Runs Conway’s Game of Life from a seeded 24% initial density on a 48-column grid with aspect-derived rows and wraparound edges. Each generation holds five frames; newborns pop in as accent tiles then settle to the main color, while dying cells shrink. Generations are computed as pure seed/grid functions and cached, but resolution and duration determine memory and computation; speed scales the frame clock.

## String Art (`string-art`)

Strings 200 lines between numbered points on a circle, then morphs the multiplier from 2 (cardioid) toward 4 (three-cusp epicycloid), pausing briefly on integer forms. Construction defaults to 60 frames; the morph takes 240 frames after a 24-frame delay. A red accent sweep rides the stringing head and continues around the ring; a numeric label is on by default. Pin count clamps to at least eight; more pins increase SVG path generation.

## Topo Lines (`topo-lines`)

Synthesizes one to three seeded moving terrain peaks and ripples, then extracts 16 contour thresholds with marching squares. One contour is highlighted and every fourth is heavier; the field loops over 300 frames. Resolution defaults to 90 sampling cells across the short side, with higher values increasing smoothness and per-frame work sharply because samples are processed across every contour level. It is an SVG rendering, not geographic map data.

## Phyllotaxis (`phyllotaxis`)

Places 420 dots on a golden-angle (137.508°) square-root-radius spiral, reveals them from the center over 60 frames with a small overshoot, and slowly rotates the field. Every 21st seed forms an accent arm with an outward Gaussian pulse repeating every 45 frames. Count, dot size, growth, arm spacing, rotation, speed and palette are configurable. Dots are batched into SVG path strings; count affects geometry generation.

Direct source review in progress: 264/432 component records reviewed; 4/6 support libraries reviewed. Next catalog record: `hyperspace` (index 268). Live verification: 0.

## Hyperspace (`hyperspace`)

An @remotion/transitions presentation with a seeded 260-star field. The outgoing scene spools into a quartic hyperspace surge through 62% progress, optionally flashes white, then the next scene arrives slightly zoomed and blurred before settling while sparse streaks fade. Defaults use white streaks, red accent on 14% of stars and flash on. Star count/color/ratio/flash can be configured; 260 individually rendered SVG lines plus child scenes make this a cinematic cut, not a persistent background.

## Parallax Depth (`parallax-depth`)

Sorts full-frame content layers from far to near, then translates and scales each according to its depth while the camera trucks laterally and pushes in over a 60-frame eased move. Defaults travel 0.5 frame widths and push 0.16 depth units; greater depth values move less. Without custom layers it generates a seed-based sun and three sine-wave hill layers. Direction controls left/right movement; it is a finite camera move, not a seamless loop.

## Dolly Zoom (`dolly-zoom`)

Builds an SVG corridor with receding alternating floor/wall panels and a red door while changing camera distance and focal length together so the central subject remains constant size (dolly zoom). Motion runs from frames 4–36; intensity 1 controls the move and reverse flips its direction. Children replace the default standing silhouette; palette and speed are configurable. It is a stylized camera illusion rather than a 3D scene or product preview.

## Turntable (`turntable`)

Rotates a thick, rounded rectangular card through one eased 360° turn between frames 6 and 64, with front and back faces, four edge slabs, perspective, a floor shadow, sheen and face shading. Front/back children can carry actual design; defaults are abstract red/white/dark card placeholders. Tilt defaults to 8° and thickness to 22px at 720p. This is a one-shot 3D CSS card animation, not a user-interactive carousel.

## Gravity Pile (`gravity-pile`)

Precomputes a 150-frame pile with Verlet motion, 10 substeps per frame, four overlap-solving iterations, gravity, bounce and contact friction, then interpolates stored positions during render. Thirty seeded circles/squares/triangles fall onto a floor; optional React nodes replace the final bodies but collide as circles. One body is accented. Simulation is memoized per component instance and dimensions/count/seed/gravity/item count; pairwise work grows quadratically with body count.

## Cloth Reveal (`cloth-reveal`)

A 40×24 Verlet cloth starts wrinkled over a soft center bump, then a pinched corner lifts and yanks the sheet away. Direction supports right/left/up/down, with right default; delay is six frames and seed makes the folds reproducible. Motion is precomputed for 72 frames using five substeps and 12 constraint passes; each frame projects and shades hundreds of mesh quads with SVG filters. Supplied children sit beneath; otherwise a generic placeholder lockup is revealed. This is one of the heaviest scene reveals in the reviewed set.

## Exploded View (`exploded-view`)

Shows a four-layer isometric slab stack that opens from the top, draws leader lines and labels beside each layer, then closes with a small impact knock. Defaults name the layers Interface, Engine, Storage and Hardware and highlight the second slab red; these are generic demo concepts, not verified Flozio architecture. Layers clamp from two to six, labels are top-first, and highlight is indexed from the top. The 30fps-normalized frame timeline lets the sequence scale with composition fps.

## Tiny Planet (`tiny-planet`)

A procedural two-row skyline strip bends into a small planet between frames 8 and 40, then rotates at 0.7 degrees per 30fps frame. Defaults create 26 near and about 21 far buildings with seeded widths, heights, spires and near-row windows; a red sun and dark sky complete the scene. The curved ground uses 160 samples. Building count, seed, spin and palette are configurable; this is synthetic scenery, not mapped geography.

Direct source review in progress: 272/432 component records reviewed; 4/6 support libraries reviewed. Next catalog record: `impact-shake` (index 276). Live verification: 0.

## Impact Shake (`impact-shake`)

The default word LAUNCH falls from above and strikes around frame 7, squashing with a spring, while a decaying camera jolt, brief red/blue color-separated subject copies, white flash and 36 deterministic dust chips/puffs sell impact. Children can replace the demo word and preserve their silhouette through SVG color matrices. Intensity scales shake/split/dust; impact frame, palette, seed and speed are configurable. This is a one-shot authored hit, not a reusable site haptic response.

## Riso Print (`riso-print`)

Prints a subject through two SVG-filtered ink plates over warm paper. The dark key plate presses in over eight frames; the accent plate springs in from off-register, rotates to a small residual offset and jitters deterministically every four frames. Grain controls ink speckle and paper tooth; marks default on. Without children it uses built-in geometric poster artwork. Plate color separation is channel-threshold based, so dark tones may appear in both inks by design.

## Line Boil (`line-boil`)

Samples a closed SVG path at 160 points, draws the outline over 22 frames, then pops in the fill from frames 28–40. Three deterministic perturbed drawings cycle every three frames to create a retraced cel-animation boil; default is a red-filled five-point star with black outline on white. Path, size, amplitude, line weight, colors, cadence and drawing count are configurable. It relies on @remotion/paths for path length and sampling; complex paths are reduced to the fixed sample count.

## Blueprint (`blueprint`)

Over 45 frames, wipes a product scene into a blue technical drawing with a grid, extracted white linework, extension/dimension marks, title block and red callout leader/bubble. Custom children are outlined using SVG morphology/color filtering; without children the component draws a generic rounded red device. Default dimensions (71.6 mm × 147.5 mm), SENSOR label and drawing title are example copy, not Flozio facts. box and calloutAt are frame fractions; labels and palette are configurable.

Direct source review in progress: 276/432 component records reviewed; 4/6 support libraries reviewed. Next catalog record: `duotone-beat` (index 280). Live verification: 0.

## Duotone Beat (`duotone-beat`)

Turns a supplied portrait image (or a built-in generic head-and-shoulders SVG) grayscale, remaps tones to a two-hex-color ink pair and applies an optional SVG halftone screen. Four palettes cycle on each beat; with default 15-frame beats this is 120 BPM at 30fps, and each first beat in a bar gets a larger punch (0.07 default). A four-box beat indicator and BPM label show by default. `bpm` overrides beatFrames; custom palettes require hex colors, and halftone pitch 0 disables dots. Config exposes beatFrames/bar/punch/halftone/indicator, while source additionally allows image, BPM and palette.

## Comic Panels (`comic-panels`)

Cracks a white comic page along slanted gutters into paper/ink panels; a supplied hero lockup moves into the upper area while the right panel slides and a large red/white starburst grows late. Fifty-six seeded speed wedges and a red halftone field add print texture; optional `word` (customizer default POW) sits in the burst. `comicPanelsLength` is 36 frames, while the customizer holds a 66-frame composition. The supplied example renders a custom lockup, so the built-in placeholder is not the normal example appearance.

## Long Shadow (`long-shadow`)

A flat supplied icon (or default red check badge) scales in as a long shadow grows along a light direction springing from 45° to 135°. Ten SVG filter offset/merge passes expand the alpha silhouette through up to 1,023 unions; optional fade masks the far end. Default background is white and shadow pale gray. `longShadowLength` is 48 frames, although the customizer composition is 70 frames. Complex children or large frame dimensions can make the filter costly.

## Synthwave (`synthwave`)

Builds a retro sunset: 70 seeded stars, a striped gradient sun, two jagged mountain ranges that slide up from the horizon, and a neon perspective floor. The sun and mountains reach their positions by 40 frames; the floor rows continue a seamless loop at gridSpeed (default 2). `horizon` defaults to 0.6 frame height, sun stripes are on, and the palette is customizable. The component exports a 40-frame intro length but customizer composition is 120 frames. Its snippet wraps Synthwave as a scene background without product UI.

## Brick Mosaic (`brick-mosaic`)

Builds a centered 24×14 grid of beveled, studded toy-brick-like cells. The default pattern is a filled circle; custom patterns may be character rows mapped to colors (spaces/unknown symbols empty) or direct 2D CSS-color arrays. Rows assemble bottom-up with three-frame row spacing and seeded per-cell delay, seven-frame fall and five-frame hop. `getBrickMosaicLength` adapts duration to grid size, delay and speed; the customizer exposes grid, delay and baseplate but not custom pattern/color map.

## X Ray Scan (`x-ray-scan`)

A bright scan bar moves across (default horizontal, optionally vertical) a centered phone-sized object from frames 5–32, revealing a dark field of white internal linework behind it while the remaining exterior stays ahead. A clipped glow band and trail emphasize newly exposed area. Callers can supply separate outside/inside React content; otherwise the built-in phone exterior and schematic appear, including sample `Li-ion 4500 mAh` text and a highlighted SoC that must not be read as verified device data. `xRayScanLength` is 32 frames and the supplied example uses the defaults.

Direct source review in progress: 282/432 component records reviewed; 4/6 support libraries reviewed. Next catalog record: `remocn-ui` (index 286). Live verification: 0.

## Shared support: Remocn UI Core (`remocn-ui`, catalog index 286)

Shared Remocn UI runtime and theme/color core: frame/seconds conversion; frame-based typewriter and state timeline helpers; light/dark OKLCH theme context; color parsing/conversion/mixing through culori; reusable cubic easing and three spring presets; typed state steps. The timing/text helpers count JavaScript UTF-16 code units and can split surrogate pairs; CSS var(...) colors cannot be resolved in Remotion and deliberately fall back to black with a development warning. Provider theme merges over the chosen base, component overrides merge last. Many UI components call useRemocnTheme(..., "light"), which forces the light base despite provider mode. useStateTransition returns linear progress data; components supply visual easing themselves. Depends on Remotion and culori; source and hash are retained in the isolated repository manifest.

Support library source review in progress: 5/6 support libraries reviewed. Next catalog record: `spinner` (index 287); 282/432 component records reviewed. Live verification: 0.

## Spinner (`spinner`)

A 24-unit SVG ring rendered as a round-capped partial arc, rotated by 6° per composition frame times speed (180°/second at 30fps, a full turn every two seconds). Defaults are 20px, 2.5px stroke and currentColor. It is frame-driven and has no async status, reduced-motion handling or implicit loop logic beyond continuous frame rotation. Customizer exposes size and stroke width.

## Caret (`caret`)

Renders a rounded inline span caret, default 2×18px/currentColor; the customizer preview uses 3×28px. Optional blink toggles opacity at 1Hz by frame/fps, with blinkPerSecond and speed controls; explicit opacity overrides the blink result. A nonpositive blink rate falls back to 1Hz. The preview demonstrates it beside static “Type something” copy; it does not accept keyboard input.

## Button (`button`)

A compact 32/40/48px button style with default, secondary, destructive, outline and ghost variants. Explicit state chooses idle, raised hover, compressed press, loading spinner, or success check; state defaults to idle in source but customizer defaults to loading. It imports the shared Spinner. `useButtonTransition` interpolates style through an eight-frame default eased transition, but the component itself only renders the supplied snapshot and has no click handler or async action. Component theme call forces the light base; provider/user overrides merge on top.

## Accordion (`accordion`)

A fixed 440px question card with title, chevron and clipped answer panel. Default variant has a border and a stronger muted open background; ghost removes the border and uses a subtler fill. Open state sets content height/opacity to full and rotates chevron 180°. Source defaults closed; customizer defaults open. The separate hook eases a state change over 14 frames. The header is a div (not a button) and no event handler or ARIA accordion roles are supplied; its sample accessibility claim is not evidence of implemented accessibility.

## Alert Dialog (`alert-dialog`)

A 400px centered destructive confirmation card over a black overlay up to 50% opacity. Defaults say “Delete account?” and permanently remove data; action uses the destructive theme color. Open state sets overlay/popup opacity and scale; closed is 0.95 scale and 8px down. `useAlertDialogTransition` interpolates over 12 frames with ease-out. Source defaults closed but customizer defaults open. Buttons have no handlers; no dialog role, focus management, Escape handling or modal semantics are implemented.

## Dialog (`dialog`)

A 440px profile-edit card with close icon, title/description and cancel/save buttons over a dim overlay. It uses the theme primary action rather than alert destructive styling. Open/closed style snapshots match AlertDialog (closed scale 0.95, translateY 8px); its separate hook transitions over 12 frames. Customizer defaults open while component source defaults closed. The close icon and buttons are inert; no dialog roles, focus trapping or form state are present.

## Sheet (`sheet`)

A full-height, fixed 400px panel anchored to the right with a left border and shadow; its closed state is shifted 400px right. A black overlay fades to 50%. It shows profile-edit demo text, an x icon and cancel/save buttons. `useSheetTransition` eases state over 12 frames; component source defaults closed, customizer defaults open. All controls are inert, and the fixed width, absolute overlay and missing modal/focus semantics make it a visual snapshot rather than a complete responsive sheet.

## Drawer (`drawer`)

A 320px-high bottom panel with rounded top corners, centered grabber, profile-edit copy and footer actions. Closed state translates down by 320px while the overlay fades. `useDrawerTransition` eases over 12 frames; customizer shows opened by default although component defaults closed. The grabber is decorative and the buttons have no handlers; there is no drag, responsive-height or modal/focus implementation.

## Checkbox (`checkbox`)

A 16/20/24px rounded square with theme border/fill and a check path whose style supports opacity, scale and dash draw. Optional label and start/center/end alignment; source defaults unchecked while customizer defaults checked. `useCheckboxTransition` blends fill/border in OKLCH and animates check properties over ten frames. Rendered control is a span, not a native checkbox and exposes no role, tab focus or change callback.

## Radio (`radio`)

A 16/20/24px circular ring with a center dot that scales from 0.4 and fades in on checked state; theme primary colors the checked ring/dot. Optional label. A ten-frame hook eases ring-color and dot values. Source defaults unchecked, customizer checked. It is a pair of spans with no native radio semantics, group behavior or event handler.

## Switch (`switch`)

A pill track in three sizes (36×20, 44×24, 52×28px) with a circular thumb that shifts across its calculated travel. Unchecked uses theme input color; checked uses primary. A ten-frame hook eases background color and thumb offset. Source defaults unchecked, customizer checked; the render is a span with no role, keyboard interaction or state handler.

## Input (`input`)

A 320px (or full-width) styled field with placeholder, scripted value reveal and decorative Caret; sizes are 36/40/48px. Six states change border/ring/background and caret/placeholder/value visibility, including red invalid styling but no error text. `useInputTransition` eases these values over eight frames; source defaults idle while customizer defaults typing. The rendered structure contains div/span elements only, no HTML input, focus or event handling. Reveal slices UTF-16 code units via the shared helper.

**Control-family comparison:** Spinner is a rotating indicator; Caret is a decorative text cursor; Button and Input have scripted multi-state appearances; Accordion/dialog/sheet/drawer are static open/close presentations; Checkbox, Radio and Switch render selection states as styled spans. Their hooks return interpolated values for a Remotion frame timeline. The registry config chooses preview states that often differ from source defaults (loading/open/checked/typing); these records are not evidence of complete interactive web controls.

Direct source review in progress: 294/432 component records reviewed; 5/6 support libraries reviewed. Next catalog record: `blur-in` (index 299). Live verification: 0.

## Blur In (blur-in)

Wraps one child in a directional reveal: hidden state combines opacity 0, default 8px blur and 12px offset; revealed state removes blur/offset and reaches opacity 1. Direction selects up/down/left/right. `display` defaults to inline-block. A separate 18-frame ease-out hook interpolates the style; this is timeline state, not scroll or entrance event wiring. Preview defaults revealed although source defaults hidden; controls expose direction, blur, distance and state. It requires children and has one implementation, with no separately published flavor.

## Field (field)

Exports FieldGroup, Field, FieldLabel, FieldControl and FieldDescription layout primitives. Group and field stack vertically with 16px and 6px gaps; label is 13/18 medium, description 12/16 muted, and control is a relative 40px-high slot. The label is a div rather than a semantic label, so this is only a visual composition primitive. Label and description force light theme colors; no alternate flavor or customizer config is published.

## Select Item (select-item)

A 260px option row (default Banana) supports idle, hover, press and selected looks; selected uses accent treatment and a check, press scales to .98. Its hook interpolates in eight eased frames. The source default is idle while the config preview defaults selected; the config only exposes state and label and omits width. It is a styled row without native option/listbox semantics or interaction. One flavor.

## Select (select)

Shows a 260px trigger and a dropdown of Apple, Banana, Orange and Grape. State controls panel visibility; selected, highlighted and pressed indices style rows, and `itemStyles` can override row styles. The 12-frame hook interpolates panel/chevron only, not option selection. Source defaults closed with Banana selected; config preview defaults open, selected index 1 and no highlight. The trigger is a styled div and has no events, ARIA or keyboard behavior. No alternate flavor; config does not expose custom options or item styles.

## Select Menu (select-menu)

A 300px menu with default New Game, Continue, Settings and Quit rows; soft and solid are the published visual variants. Selection/highlight indicators, row proximity styling and press scale/color are driven by string or index state. The 14-frame transition hook interpolates state, and `computeSelectMenuClick` authors a press/select sequence (40% press rise, 60% selection, optional hold and 8-frame decay). Source defaults to the first option; config defaults selectedIndex 1, soft, 300×202 and a 128-frame sequence. Static Remotion composition with no actual click or listbox behavior.

## Dropdown Menu Item (dropdown-menu-item)

A menu row (default Profile, width 240px) has idle, hover and press snapshots. Hover uses an accent background; press shifts to a tinted background and scale .98. An eight-frame hook interpolates the states. Source defaults idle while config previews hover; config exposes label/state but not width. The implementation is a div with no event or menu semantics; one published look family.

## Tabs (tabs)

A fixed 440px tab strip demonstrates Account, Password and Settings with matching panels. `pill` moves a surface capsule across a muted track; `underline` moves a 2px primary underline across a bordered track. Active text and panel opacity derive from index proximity, allowing fractional transition crossfade. The 14-frame hook eases the selected title state. Defaults: 40px nav, 16px gap before 72px content. Source uses spans and has no event handlers or ARIA tab semantics. Config only exposes the three demo choices and the two variants; content and titles are not configurable.

Direct source review in progress: 301/432 component records reviewed; 5/6 support libraries reviewed. Next catalog record: dropdown-menu (index 306). Live verification: 0.

## Dropdown Menu (dropdown-menu)

Composes a 240px Options trigger with Profile, Billing, Settings and Log out rows. Open state fades/scales the panel from .96 and lifts it from -4px while rotating the chevron 180°; highlighted and pressed indices style rows and per-row styles can override. Its 12-frame ease-out hook interpolates only the panel/chevron. Config previews opened, highlight 0 while component defaults closed and -1. It reuses Button and DropdownMenuItem styles, forces light theme, and renders div snapshots without button/menu semantics or handlers. One visual flavor.

## Cursor (cursor)

Draws an SVG arrow or hand pointer with configurable size (default 28px), theme fill/stroke and an optional circular ripple. `useCursorPath` animates explicit x/y waypoints (24-frame default travel, configurable easing/duration); click triggers a 16-frame fading ripple and eight-frame scale dip, while `press` holds the pointer reduced between waypoints. It is absolutely positioned and pointer-events:none, so it visualizes a scripted cursor rather than tracking user input. Config exposes arrow/pointer, size and ripple color; source also permits theme/style. Two shape variants.

## Toast (toast)

A 356px notification card with status icon, required title, optional description, and default/success/error variants. Success uses green, error uses destructive theme color, and default uses muted icon color; visible state is opacity 1, y0, scale1, hidden is opacity0, y16, scale.97. The 12-frame hook eases the state. Source defaults hidden/default while customizer shows visible/success with “Changes saved” and profile-update sample copy. Static divs: no timeout, dismissal, or live-region semantics. Three icon/color variants.

## Command Menu Item (command-menu-item)

A 360px default Settings row combines one of four line icons (search/settings/user/file), label and optional kbd shortcut. Idle, hover, press and selected states alter background/text/icon colors; press scales .98 and colors interpolate in an eight-frame ease-out hook using OKLCH mixing. Source defaults idle, customizer previews selected; config exposes label/icon/shortcut/state, source also width/theme. Shortcut glyph is platform-specific sample text. Rendered as div, with no command-item semantics or behavior. Four icon choices and four states.

## Command Menu (command-menu)

A 440px palette panel appears over a dimming black backdrop, with search icon, scripted query/caret, divider and filtered command rows. Defaults: Profile, Settings, New File and Search docs with icons/shortcuts. `revealCount` progressively displays query text and filters rows by case-insensitive label substring; no results shows a message. `selectedIndex`, `highlightedIndex`, `pressedIndex` map row states; custom item styles override. The 12-frame hook animates backdrop/panel open/close. Source defaults closed, empty query and no selected/highlight; config previews open with highlight 0 and exposes query/revealCount/indices, not custom items. Search is a styled span, not input; no events or dialog/option semantics. One layout, item icon variants inherited from CommandMenuItem.

Direct source review in progress: 306/432 component records reviewed; 5/6 support libraries reviewed. Next catalog record: tooltip (index 311). Live verification: 0.

## Tooltip (tooltip)

A dark foreground pill with white text, one-line label and 10px rotated-square arrow; side supports top, bottom, left and right and changes the reveal translation direction. Hidden defaults opacity0, scale.96, translate4; visible is neutral. The eight-frame ease-out hook interpolates it. Source defaults hidden/top while customizer previews visible/top (“Add to library”). No trigger/anchor, events, keyboard behavior, or aria-describedby relation is included; one shape with four placement-direction variants.

## Progress (progress)

A rounded 12px track with primary fill; default width 320px and optional right-side integer percent label. Values are clamped to 0–100. `progressValueAt` and its hook tween step values over 24 frames by default with selectable easing; the visual itself reads a value/style. Config preview is 62%, width320, label on, while source defaults 0%, width320, label off. Static divs without progressbar semantics; one styling, with width/label props.

## Skeleton Block (skeleton-block)

One rounded block (source defaults 120×16, radius6) whose gradient highlight loops across a 200%-wide background every 60 frames; speed scales the frame clock. Base defaults to theme muted, highlight is a 13% OKLCH mix toward foreground, both may be set explicitly; flexShrink is also supported. Config preview defaults 240×20 radius6 but does not expose speed/colors. It loops independent of a state hook and has one visual treatment.

## Skeleton (skeleton)

Overlays a shimmer placeholder above children: loading shows placeholder and hides content; loaded crossfades them. Built-in `lines` placeholder has three 260/240/160px lines; `card` has a 48px circle and 180/120px text bars. Callers can supply custom placeholder and content; nested SkeletonBlocks loop every 60 frames, and the placeholder has pointer-events:none. State hook is a 12-frame ease-out. Source defaults loading/lines while config previews loading/card; static layers provide no loading semantics. Two layout variants.

## Slider (slider)

A 320px default horizontal 8px track, primary filled range and 24×16px white thumb; optional numeric bubble appears above. Value clamps to 0–100; idle/hover/press enlarge the thumb 1/1.1/1.15 and toggle a ring. The 18-frame default hook interpolates value and thumb state independently, allowing separate step tracks. Config previews 40%, idle, 320px and value label on; source defaults 0%, label off. It renders divs only, with no input, drag or ARIA semantics.

## Combobox (combobox)

A 280px fruit chooser combines a styled 40px input snapshot with placeholder/value/caret, then a dropdown of Apple, Banana, Orange and Grape. Query can be revealed by character count and filters items by case-insensitive substring; no match shows “No results found.” Selection/highlight/press indices style rows; the 12-frame hook animates only the panel. Source defaults closed, empty and unselected; customizer previews open with highlight0. Config does not expose custom items/item styles; source also accepts custom options and Input style. It is static div/span composition, not an interactive combobox.

## Popover (popover)

A bordered, shadowed content card (default width288, padding16) with optional title, description and children. `side` top/bottom/left/right only chooses the sign of a fixed six-pixel reveal offset; the component is not anchored to a trigger or positioned around screen edges. Open is opacity1/scale1, closed opacity0/scale.97; 10-frame ease-out hook. Source defaults closed/bottom; preview/config default opened/bottom with “Dimensions” sample copy. No click/dismissal or popover semantics. Four directional variants.

## Context Menu (context-menu)

A 200px bordered panel lists Back, Reload, Save As… and Inspect with dropdown-item rows; highlighted and pressed indices style them. Open/closed state interpolates opacity, .95 scale and -4px y over 10 frames. Source defaults closed and no highlight; customizer previews open with row1 highlighted. It is positioned as a standalone panel with top-left transform origin, not at a pointer or target, and has no contextmenu handler, dismissal or menu semantics. One visual family; items are customizable.

## Toggle Group (toggle-group)

A muted segmented track with a white surface indicator and labels/icons; default options Monthly/Yearly. `default` uses 36px height, 88px segments and 4px inset; `sm` uses 32px height, 72px segments and 3px inset. Selection is a string value mapped to an integer indicator offset; 14-frame hook eases it between options. Items, icons, size and alignment are source props; config exposes only state and size and hardcodes the two options. Fixed segment widths do not adapt to label length. Span rows with no button/selection semantics. Two sizes.

## Stepper (stepper)

Defaults to Account → Plan → Done. Each 36px circle fills toward the primary color, its number fades into a drawn checkmark, and a 64px connector fills as position advances. Fractional position creates an in-between active step; the 24-frame hook eases between integer index steps. Config previews activeIndex1 while source defaults0 and only exposes active index; labels/steps are source props. Although `orientation` accepts horizontal/vertical, source ignores it and always renders horizontal. Snapshot divs/spans without progress semantics.

Direct source review in progress: 316/432 component records reviewed; 5/6 support libraries reviewed. Next catalog record: resizable (index 321). Live verification: 0.

## Resizable (resizable)

A 440×240 bordered split view defaults horizontal at 50/50, clamped to 15–85%; vertical stacks the panes. Default placeholders read Panel one/Panel two, or callers can replace either with React content. The 1px divider has a 24×4 grip horizontally or 4×24 vertically; idle/hover/press scale it 1/1.15/1.25 and toggle a ring. The 18-frame hook independently interpolates ratio and handle state. Config exposes ratio/state/direction but not dimensions, children or min/max. No drag/keyboard input or separator role; one split layout with two orientations.

## Signup Flow (signup-flow)

A fixed 1280px stage centers a 376×580 account card. Card and header/name/email/password/confirm/button blur-reveal in staggered steps; a scripted pointer visits each field while Input snapshots switch active→typing→blur, then the Create account Button goes hover→press→loading→success and a success Toast appears then hides. Sample content is John Doe, m@example.com, masked password and generic contact/password guidance. `googleLabel` and `signinText` props exist but are destructured nowhere and do not render. No registry config; internal timeline is hardcoded. Inputs and button remain styled compositions rather than functioning form controls; one fixed story.

## Ai Prompt Flow (ai-prompt-flow)

A fixed 1280px composition places a 520×92 prompt input, 200×64 Generate button and 560px answer region. Prompt styles as typing from frame0; button hovers, presses and loads, then the answer skeleton appears and transitions to loaded response text, followed by a success toast. The placeholder mirrors answer line count with 18px shimmer bars and a 70%-width last line. Defaults “Summarize this thread” and a fabricated Q3-roadmap response are demonstrative only. No per-component config; all timing is hardcoded and actual generation/input is absent. Theme props are shared with primitives.

Direct source review in progress: 319/432 component records reviewed; 5/6 support libraries reviewed. Next catalog record: checkout-flow (index 324). Live verification: 0.

## Checkout Flow (checkout-flow)

A fixed 1280px stage centers a 420×420 plan checkout card. Header and sections blur in; a scripted pointer chooses yearly, types a card number, checks terms, presses Pay, then a success toast appears. The Monthly/Yearly toggle updates to its second plan; a 4242… card placeholder, $49 price, purchase success and generic terms are demo copy, not claims or working payment. Props customize title/description/plans/card/terms/pay/toast strings and theme. No config; timeline is hardcoded. Source components are styled snapshots, with no payment, validation or actual form semantics. One storyboard.

## Onboarding Stepper Flow (onboarding-stepper-flow)

A fixed stage places a three-step Account→Plan→Settings Stepper above three overlapping panels, whose opacity follows stepper position: email input, Pro radio choice, then email-notification switch. The active index advances at frames64 and104; button snapshots press at each boundary and end in success at156, with label changing Next→Finish. Props customize steps, email, plans and button labels; defaults are demo values. No cursor/config; transitions are hardcoded. The stacked panels are opacity-crossfaded, and controls are noninteractive source snapshots, not a real multi-step form. One flow.

## Settings Toggle Flow (settings-toggle-flow)

A fixed 1280px canvas builds a bordered settings card with Notifications switch, Theme select (System/Light/Dark), Volume slider, Save settings button and success toast. Content reveals in stages while a scripted pointer checks the switch, opens/selects the last theme item, drags volume from20 to80 and saves; button/toast use success snapshots. `rows`, `selectItems`, labels and theme are customizable, but the coordinate timeline is fixed and depends on the three-row/order geometry; arbitrary row/options changes can desynchronize the pointer path. No config or real state persistence; all controls are visual primitives. One scripted flow.

Direct source review in progress: 322/432 component records reviewed; 5/6 support libraries reviewed. Next catalog record: message-bubble (index 327). Live verification: 0.

## Message Bubble (message-bubble)

Full-width wrapper aligns incoming bubbles left (muted background) or outgoing right (primary background), with rounded 24px body, breakable content and configurable maxWidth default80%. Optional reaction chip sits below one corner and shares hidden/visible state; hidden is opacity0, y12, scale.94. The main 14-frame hook interpolates bubble entry; reaction style is separate and state can interpolate opacity/scale. Source defaults hidden/incoming; no config/example attached to the record. Content is caller-provided ReactNode; static div with no chat semantics. Two alignment/color variants.

## Typing Indicator (typing-indicator)

Renders three circular dots by default, staggered in a sinusoidal vertical wave; opacity cycles 0.45→1. Frame period is video FPS divided by cyclesPerSecond (default1.1), and dot count, size8, gap5, amplitude5, speed and color are configurable. `typingDotOffset` exposes per-frame math. There is no visibility/state prop, text label or live-region semantics, so visibility must be controlled by a parent. One dot animation; count/timing/appearance are tunable.

## Chat Flow (chat-flow)

A themeable chat conversation up to 460px wide: optional contact header/avatar, message history, and bottom composer with scripted character reveal, blinking caret and send pulse. Default three-message exchange alternates me/them; outgoing text types at 2.2 frames/character (clamped18–86), incoming messages show a typing bubble for 34–70 frames, then reveal; reactions pop in later. `chatFlowSchedule` and `chatFlowDuration` calculate timing from caller-provided messages; speed scales the frame. Contact avatar falls back to initial; header says “online” whenever contact exists. UI includes inert plus/send icons. No config; fully source-authored. Message copy/reaction defaults are sample dialogue, not product evidence; no network or actual input. One visual flow with arbitrary message/contact/accent props.

## Telegram Chat Flow (telegram-chat-flow)

A Telegram-inspired chat screen uses hardcoded #3390ec blue, white incoming bubbles, Today pill, timestamps, outgoing double-checks, bubble tails, optional contact/avatar, typing status and composer toolbar icons. Default three-message storyboard uses character-paced outgoing typing and incoming typing intervals, then spring entrance/reaction pop. Timing is calculated by `telegramChatFlowSchedule` (2.2 frames/character, clamped message/typing durations); custom messages, times, contact, accent and speed are supported. Max width460. Most UI colors remain hardcoded Telegram-like values despite accentColor. Source has no config, no actual chat/network or working toolbar/input; sample names/times/dialogue are illustrative. One branded visual flavor.

Direct source review in progress: 326/432 component records reviewed; 5/6 support libraries reviewed. Next catalog record: imessage-chat-flow (index 331). Live verification: 0.

## iMessage Chat Flow (imessage-chat-flow)

An iMessage-inspired chat composition up to 460px wide: translucent header with contact/avatar and video icon, left/right bubbles, optional reactions, bottom composer with character-by-character typing and send pulse. Default three-message schedule uses the same 2.2 frames/character pace (18–86 clamp), incoming typing intervals (34–70), spring reveal and reaction pop as sibling chat flows. Last outgoing message shows Delivered only if the final message is outgoing, after the reveal delay. Colors are mostly hardcoded iMessage/system blue and iOS-like grays despite accentColor changing the outgoing bubble; uses lucide-react icons. Messages/contact/accent/speed are props; no config, messaging or functioning toolbar/input. Sample dialogue/reactions are illustrative; one branded visual flow.

## Icon Animation Core (icons-core, support library)

Shared icon animation runtime exports IconAnimationProps (draw/action/both, loop, speed, size, color, strokeWidth), timing overrides, timeline calculation and reusable path drawing. Default animation draws in 14 frames, waits 2, then runs the icon action over 20 frames; animation=action starts action immediately, draw suppresses action, both runs sequentially. Loop repeats only the action phase. A spring scales the SVG in during draw; `staggeredProgress` supports overlapping multi-path sequencing; `drawnPathProps` delegates stroke evolution to @remotion/paths. No UI or flavor itself; icon records supply unique paths and action transforms/timings. Potential limit: defaults and source frame math are video-frame oriented and do not create event-triggered web animations.

Direct source review in progress: 327/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-check (index 333). Live verification: 0.

## Icon Check (icon-check)

Draws a single rounded check path in a 24×24 SVG. Shared icon core defaults to 14-frame draw, 2-frame delay, 18-frame action; action gives a brief 18% pop and eases rotation from −4° to neutral. Spring scale-in composes with the action. Props include draw/action/both, loop, speed, size48, color=currentColor and strokeWidth2. Separate CheckIconStatic draws the finished path without motion. Single non-looping default timing; optional core loop replays action.

## Icon Check Circle (icon-check-circle)

Draws an outlined 24×24 circle first, then a smaller check begins at 60% of a linearized draw progress; circle reaches full by 85%. Shared core draw duration is 20 frames, followed by 2-frame delay and 18-frame action, whose pop scales 12%. Spring scale-in is also applied. Supports core animation/loop/speed and size/color/stroke props; static export renders circle plus check. One success icon, no published outline/fill variants.

## Icon X (icon-x)

Draws two diagonal rounded strokes as separate paths, with the second starting at 29% of the linearized draw and completing by 86%, creating a staggered X. Core timing: 14-frame draw, 2-frame delay, 18-frame action; action rotation wiggles 0→−8°→6°→−3°→0, with spring scale-in. Shared animation/loop/speed and SVG appearance props; XIconStatic renders the finished mark. One default no-loop action.

Direct source review in progress: 330/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-activity (index 336). Live verification: 0.

## Icon Activity (icon-activity)

A single ECG-like zig-zag stroke draws over 14 frames, then the icon scales to a subtle double beat (1.07 and 1.05 peaks early in a 45-frame action cycle). Unlike the shared non-loop default, this icon defaults `loop=true` in its component props and timing. `animation=draw` leaves the path drawing; action/both proceed into the beat. Size48/currentColor/stroke2 defaults and static export are provided. One path silhouette, continuous default loop.

## Icon Alert Triangle (icon-alert-triangle)

Draws a rounded warning triangle, then progressively draws its exclamation stem and pops the dot late with back easing. Shared action starts after the 16-frame draw plus 2-frame delay; over 24 frames the exclamation group blinks twice (opacity 1→.25→1→.25→1) and stem squashes to .85 on each dim. Spring scale-in; animation/loop/speed and size/color/stroke props, plus static export. One non-looping warning shape.

## Icon Info (icon-info)

Draws the circular outline through 70% of linearized progress, pops the dot between 50–65%, then reveals the vertical stem from 70–100%. Shared draw is 20 frames followed by 2-frame delay and 16-frame action; action bobs the dot group upward 2px and back. Defaults 48px/currentColor/stroke2; static export included. One non-looping icon.

## Icon Loader (icon-loader)

Draws a single open circular arc over 10 frames with 0.9→1 entrance scale, then rotates 360° over each 40-frame action cycle. Component defaults animation=both; its timing marks looping true, so omitted `loop` continues indefinitely. Core animation action mode starts rotation immediately; draw suppresses it. Size48/currentColor/stroke2 and static arc export. One open-arc loader silhouette.

## Icon Refresh Cw (icon-refresh-cw)

Two opposing circular arcs draw to 85.7% progress, with top and bottom arrow strokes popping in at 60–71.4% and 76–85.7%. Shared draw is 14 frames plus 2-frame delay; action duration55 and loop defaults true. In loop mode the icon rotates 360° with a custom bezier over 44 of each 55-frame cycle; `loop=false` instead uses a single spring-driven 360° turn. Scale-in and static export are included. One refresh silhouette, with looping and one-shot action modes.

Direct source review in progress: 335/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-search (index 341). Live verification: 0.

## Icon Search (icon-search)

Draws an 8-unit-radius magnifier circle first (to 85.7% draw progress), then its handle (57.1–100%). After 14-frame draw+2 delay, a 40-frame action shifts the whole mark through a subtle scan path: x 0→−3→3→−1→0 and y 0→−2→−1→2→0. Defaults 48px/currentColor/stroke2; core animation modes and optional loop/speed, plus static finished SVG. One non-looping search icon.

## Icon Bell (icon-bell)

Draws the bell body through 85.7% of progress, then the clapper; action rotates the assembled bell around its top pivot through 0→14°→−11°→7°→−3°→0° over 30 frames, after the 14-frame draw and 2-frame delay. Core spring scale-in; size48/currentColor/stroke2; animated/static exports with shared animation/loop/speed props. One non-looping bell.

## Icon Download (icon-download)

Draws a tray to 71.4% progress, then arrow shaft/head from 42.9–100%; arrow fades in during that onset. During the 18-frame action after 14-frame draw+2 delay, the arrow bobs 0→−4→3→0px and tray briefly squashes to .94. Shared scale-in; size48/currentColor/stroke2; static export draws completed down-arrow/tray. One non-looping icon.

## Icon Upload (icon-upload)

Mirrors Download with an upward arrow emerging from a tray: tray draws to 71.4%, then shaft/head from 42.9–100% with fade. The 18-frame action launches arrow 0→−5→1→0px while briefly compressing tray to .96. Shared core draw14+delay2 and scale-in; size48/currentColor/stroke2; static export included. One non-looping icon; motion reverses the download direction.

## Icon Copy (icon-copy)

Draws the rear offset document first (through 71.4%), then the foreground rounded rectangle from 28.6–100%. After 14-frame draw+2 delay, the front sheet shifts up-left by 2px through 35–65% of its 20-frame action and returns. Shared spring scale-in; defaults size48/currentColor/stroke2, static export included. One non-looping overlapping-pages icon.

Direct source review in progress: 340/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-settings (index 346). Live verification: 0.

## Icon Settings (icon-settings)

Draws an eight-lobed gear over 16 frames; its inner 3-unit-radius circle starts at 62.5% and finishes with the gear. After 2-frame delay, a 26-frame spring rotates the gear 60° while the hole stays fixed; shared spring scale-in. Defaults 48px/currentColor/stroke2. Includes static export and shared animation/loop/speed props. One non-looping gear.

## Icon Trash (icon-trash)

Draws can body to 71.4%, inner slats from57.1–100%, then lid/handle from71.4–100%. Following 14-frame draw+2 delay, the lid rotates −14° around its left pivot and lifts 1px by 40% of the 24-frame action, then returns. Shared scale-in; static SVG includes all five paths. One non-looping delete icon.

## Icon Plus (icon-plus)

Draws the horizontal stroke first (0–57.1%), then vertical stroke (28.6–85.7%) to form a plus. After 14-frame draw+2 delay, a 16-frame spring turns it 90° while a separate scale pop reaches 1.15 at the midpoint. Shared scale-in; size48/currentColor/stroke2 and static export. One non-looping plus silhouette.

## Icon Send (icon-send)

Draws a paper-plane outline fully, then its fold line in the final 28.6% of progress. After 14-frame draw+2 delay, 22-frame action darts the plane through x 0→−1.5→5→0, y0→1→−4→0 and rotation0→2→−12→0. Shared spring scale-in; SVG size48/currentColor/stroke2 and static export. One non-looping plane.

## Icon Heart (icon-heart)

Draws one continuous heart outline over 14 frames, then after 2-frame delay pulses over a 26-frame action with peaks at 1.16× (20%) and 1.10× (60%) before returning to baseline. Shared spring scale-in composes with the beat; size48/currentColor/stroke2, animation/loop/speed props and static export. One non-looping outline; no filled/selected variant.

Direct source review in progress: 345/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-star (index 351). Live verification: 0.

## Icon Star (icon-star)

Draws one five-point outlined star over 14 frames. After 2-frame delay, an 18-frame spring settles from −8° to neutral while a centered scale pop reaches 1.12× midway. Shared scale-in; supports animation/loop/speed and size48/currentColor/stroke2 plus static export. One non-looping outline; no filled/rating-state flavor.

## Icon Thumbs Up (icon-thumbs-up)

Draws hand outline from 25–100% of progress while the cuff line draws first (0–50%). Shared draw duration16+delay2, action18: the hand/cuff rotate from −18° toward neutral around the wrist at (4,22), and scale pops to1.1 midway. Shared spring entrance, configurable SVG props, static export. One non-looping outline.

## Icon Party Popper (icon-party-popper)

Draws party cone (first 60% of progress) then curled paper; after 12-frame draw+2 delay, cone recoils −6° by 35% of the 26-frame action. Seven distinct confetti paths spring outward with 2-frame stagger; each travels up to 3 units along its authored vector and fades in. Shared scale-in, animation/loop/speed and size/color/stroke props; static export includes the full cone and confetti at rest. One non-looping celebration.

## Icon Arrow Right (icon-arrow-right)

Draws a horizontal rightward shaft (0–66% draw) then chevron head (50–100%). After 12-frame draw+2 delay, action nudges the full mark 6px right by midpoint using back easing, then returns over the remaining half (16-frame duration). Shared scale-in; static export, size/color/stroke and animation controls. One directional icon.

## Icon Arrow Left (icon-arrow-left)

Mirrors the right arrow: shaft and left chevron draw in the same stagger (12 frames total), then action nudges 6px left and returns over 16 frames with back-eased outward motion. Shared scale-in, size48/currentColor/stroke2 defaults and static export. One directional silhouette; motion follows travel direction.

Direct source review in progress: 350/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-arrow-up (index 356). Live verification: 0.

## Icon Arrow Up (icon-arrow-up)

Same 12-frame shaft-then-head draw and 16-frame back-eased 6px out-and-return as horizontal arrows, oriented upward; the action translates y−6px. Shared scale-in, size48/currentColor/stroke2 and static export. One direction-specific source icon.

## Icon Arrow Down (icon-arrow-down)

Same 12-frame shaft-then-head path sequence and 16-frame back-eased 6px out-and-return as the other arrows, oriented downward; action translates y+6px. Shared spring scale-in and static SVG export with size/color/stroke props. One directional variant.

## Icon External Link (icon-external-link)

Draws a partial rectangular window (to75%), then outbound shaft (50–87.5%) and arrowhead (75–100%). After 16-frame draw+2 delay, a 20-frame action sends only the arrow 3px up/right and scales it to1.05 during the middle 40%, then returns. Shared scale-in, size48/currentColor/stroke2; static export. One non-looping external-link icon.

## Icon Play (icon-play)

Draws a single rounded triangular play outline over the shared 14-frame path reveal. After 2-frame delay, the 18-frame action scales down to .92, overshoots to1.10, returns to baseline and nudges right up to1.5px in the same sequence. Shared scale-in; size48/currentColor/stroke2; static export. One non-looping outline.

## Icon Pause (icon-pause)

Draws two rounded pause bars with slight stagger: left completes by88% while right starts at12% and completes at100%. After 14-frame draw+2 delay, 20-frame action pinches bars inward by1.5px at midpoint and vertically squashes the overall mark to.94 before reset. Shared scale-in and static export; one non-looping pause icon.

Direct source review in progress: 355/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-skip-forward (index 361). Live verification: 0.

## Icon Skip Forward (icon-skip-forward)

Draws the play triangle to 71% then terminal bar from43–100%. After 14-frame draw+2 delay, the triangle’s dash oscillates, briefly squeezes to.96, and the bar nudges .5px as a shove across the 20-frame action. Shared scale-in, configurable SVG props and static export. One non-looping skip-forward mark.

## Icon Volume 2 (icon-volume-2)

Draws speaker body first, then inner and outer sound arcs in later portions of a 20-frame path sequence. When action begins after 2 frames, inner wave pushes 2px outward and scales to1.08 in its first 35%, outer wave follows from12–82% of the 18-frame action; both settle. Shared scale-in and static export. One volume-on silhouette; no level-responsive amplitude or state binding.

## Icon Volume X (icon-volume-x)

Draws a speaker during the 14-frame core reveal; the crossed sound X is then drawn as two strokes during the action phase, first at9–32%, second23–45% of the 22-frame timeline. A small horizontal shake (2 to −1.5 to 1 to −.5px) follows during 45–100%. Shared 2-frame action delay/scale-in; static export includes speaker and X. One muted icon.

## Icon Mic (icon-mic)

Draws microphone capsule first, then outer stand arc, then vertical base; default draw16 frames. After 2-frame delay, a 24-frame action compresses/stretches the capsule through y scales .94→1.04→1→.97→1.02 while anchoring its lower end. Shared spring scale-in; static export and appearance/animation props. One non-looping microphone mark.

## Icon Video (icon-video)

Draws rounded camera body to75% of the 16-frame path reveal, then the projecting lens from50–100%. After 2-frame delay, a 20-frame action pans the lens around pivot (16,11.75) through 8°, −1°, then neutral. Shared scale-in, size48/currentColor/stroke2 and static export. One non-looping video-camera outline.

Direct source review in progress: 360/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-camera (index 366). Live verification: 0.

## Icon Camera (icon-camera)

Draws camera body to two-thirds progress, then circular lens from44.4–100% over an 18-frame reveal. After 2-frame delay the lens pulses through scale1→.55→1.08→1, anchored around its center (12,13), over18 frames. Shared scale-in, animation/loop/speed and SVG appearance props; static export. One non-looping camera outline.

## Icon Image (icon-image)

Draws rounded picture frame, then small sun, then a single mountain ridge over 18 frames. During the 20-frame action after 2-frame delay, mountain finishes by60%; sun shifts from +1px to −.5px and settles while opacity rises .6→1. Shared spring scale-in; static SVG includes frame/sun/mountain. One non-looping landscape symbol.

## Icon Chevron Up (icon-chevron-up)

Draws one open 12×6 chevron path over14 frames. After2-frame delay, the 22-frame action nudges y−4px by22%, returns at45%, nudges −2px at68%, then settles. Shared scale-in; size48/currentColor/stroke2 and static export. One non-looping direction icon.

## Icon Chevron Down (icon-chevron-down)

Draws one open down chevron over14 frames. Its 22-frame action mirrors up: y+4px at22%, back to neutral at45%, then +2px at68% and settle. Shared scale-in and static export with appearance props. One non-looping directional silhouette.

## Icon Chevron Left (icon-chevron-left)

Draws one open left-pointing chevron over14 frames. After2-frame delay, action translates x−4px at22%, returns at45%, nudges −2px at68% and settles by frame22. Shared scale-in, standard SVG props and static export. One non-looping direction icon.

Direct source review in progress: 365/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-chevron-right (index 371). Live verification: 0.

## Icon Chevron Right (icon-chevron-right)

One right-facing open chevron draws over14 frames, then after2-frame delay nudges x+4px at22%, returns at45%, nudges +2px at68% and settles over the 22-frame action. Shared scale-in and static SVG export; standard size/color/stroke props. Direction mirrors left chevron.

## Icon Menu (icon-menu)

Three 16-unit horizontal strokes draw top-to-bottom with overlapping windows 0–.5, .25–.75 and .5–1. Following 16-frame draw+2 delay, each bar slides from −3 to +2 to0px over a 20-frame action with stagger offsets0/.18/.36. Shared scale-in and static export. One non-looping menu glyph.

## Icon More Horizontal (icon-more-horizontal)

Three circular dots at x5/12/19 draw with overlapping windows and stagger0/.27/.54 over16 frames; each grows .6→1 with reveal. After2-frame delay, dots lift −3px and return sequentially over22 frames. Shared scale-in and static SVG export. One horizontal ellipsis; it does not itself open an action menu.

## Icon Maximize (icon-maximize)

Four L-shaped corner brackets draw together over14 frames. After2-frame delay, their positions expand diagonally from center by up to1.77 units at42%, then return through the rest of the 24-frame action. Shared scale-in; static export plus standard animation/appearance props. One non-looping maximize glyph.

## Icon Layout Grid (icon-layout-grid)

Four rounded square tiles are drawn clockwise (top-left, top-right, bottom-right, bottom-left) in overlapping 40%-wide windows staggered across20 frames. After2-frame delay, each tile pops from .85 to1.06 then1 on a 26-frame sequence with stagger0/.23/.46/.69. Shared scale-in, static SVG export and standard props. One grid layout icon.

Direct source review in progress: 370/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-pencil (index 376). Live verification: 0.

## Icon Pencil (icon-pencil)

Draws pencil body to85.7%, then separate tip/highlight from57.1–100% over14 frames. After2-frame delay, 24-frame action wiggles around the base pivot (3,21) through −6°,4°,−2° and neutral while x nudges 1,−.5,.5,0px. Shared scale-in, standard SVG props and static export. One non-looping edit mark.

## Icon Share 2 (icon-share-2)

Three outlined circular nodes and two connectors compose a share graph. Left node draws first; connectors follow and right nodes last over18 frames. During the 26-frame action after2-frame delay, connector lines draw again in sequence while top then bottom nodes pop 1→1.25→1, visually sending outward. Shared scale-in; static export and standard controls. One non-looping share icon.

## Icon Filter (icon-filter)

Draws one continuous funnel path over14 frames. Following2-frame delay, the 20-frame action rotates around the top pivot through 0°→−5°→5°→0° and dips y+1px during the middle. Shared scale-in and static SVG export; size/color/stroke and animation controls. One non-looping filter silhouette.

## Icon Eye (icon-eye)

Draws an almond eye outline to75% of a16-frame reveal, then circular pupil from50–100%. After2-frame delay, a 22-frame action vertically blinks the whole icon to .4 scale at27% and restores by55%, then pupil pops .8→1.1→1. Static export and shared SVG props. One open-eye state icon; no toggle behavior.

## Icon Eye Off (icon-eye-off)

The eye outline is split into three arcs that draw in overlapping windows 0–.69, .19–.88 and .375–1. After16-frame reveal+2 delay, a diagonal slash draws over the first45% of a22-frame action while eye fragments fade from opacity1 to.35 then.6. Shared scale-in; static export and standard props. One crossed-eye state symbol complementary to EyeIcon.

Direct source review in progress: 375/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-rocket (index 381). Live verification: 0.

## Icon Rocket (icon-rocket)

Draws rocket body to67%, fins through89%, then flame; action starts after18-frame draw+2 delay. Over30 frames it rises 4px and tilts −3° by45%, while flame flickers to1.2/1.18 scale then settles. Shared entrance scale; static export contains body/fins/flame. Standard SVG props; one non-looping launch icon.

## Icon Save (icon-save)

Draws disk outline to two-thirds, inner label area, then top slot over18 frames. During the 18-frame action after2 delay, slot is emphasized/revealed through its middle half, disk dips −1.5px and vertically squashes to.92 then rebounds. Shared scale-in; static export plus size/color/stroke and animation props. One non-looping save glyph.

## Icon Link (icon-link)

Two interlocking chain-link paths draw together over14 frames. After2-frame delay, 20-frame action pulls top-right and bottom-left links in opposing directions up to1.06 units, then returns; a later small1.06× pop reinforces reconnect. Shared scale-in, standard props and static export. One non-looping chain icon.

## Icon Bookmark (icon-bookmark)

Draws a single outline bookmark over14 frames. After2-frame delay, the 20-frame action drops from −3px through +.5/−.2 to neutral while tilting to −6° then returning around a top pivot. Shared scale-in and static SVG export; one unfilled outline, no saved-state variant.

## Icon Lock (icon-lock)

Draws lock body to75% and shackle from50–100% across16 frames. After2-frame delay, the shackle lifts2.5px by35% then settles by70%; body/whole icon gets a small1.05 pop near the end of the22-frame action. Shared spring scale-in and static export. One closed-padlock outline; avoid implying specific security guarantees.

Direct source review in progress: 380/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-key (index 386). Live verification: 0.

## Icon Key (icon-key)

Draws circular key head first (to62.5%), then shaft (37.5–80%) and teeth (56–100%) across16 frames. After2-frame delay, 28-frame action turns around head center (7.5,15.5) to−25°, holds briefly, then rebounds to2° and neutral. Shared scale-in and static export; standard size/color/stroke and animation controls. One non-looping key outline.

## Icon Log Out (icon-log-out)

Draws doorway to62.5%, arrow shaft from37.5–80%, arrowhead from56–100% over16 frames. The22-frame action after2-frame delay nudges arrow right up to4px, returns, then gives a2px secondary exit. Door remains in place. Shared scale-in/static export; one non-looping logout symbol.

## Icon Mail (icon-mail)

Draws envelope body to75% then both flap strokes from50–100% over16 frames. After2-frame delay, 24-frame action bobs the envelope up1.6px and scales to1.05 at45%, then settles. Shared scale-in; static export and appearance/animation props. One closed-envelope icon.

## Icon Message Circle (icon-message-circle)

Draws one circular chat balloon with lower-left tail over14 frames. After2-frame delay, action inflates from.9 to1.08 then1 over20 frames, anchored near the tail at(4,20), giving a small speech pop. Shared scale-in, static export and standard props. One non-looping single-bubble silhouette.

## Icon Phone (icon-phone)

Draws one continuous handset outline over14 frames. After2-frame delay, the 28-frame action rocks around center (12,12): 0°→10°→−8°→5°→−2°→0°, suggesting a brief ring. Shared scale-in and static export; standard appearance/animation props. One non-looping handset.

Direct source review in progress: 385/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-at-sign (index 391). Live verification: 0.

## Icon At Sign (icon-at-sign)

Draws inner circle to55% of an18-frame path reveal, then the surrounding swoosh from35–100%. After2-frame delay, the22-frame action briefly pops the circle to1.15×, then settles; swoosh remains complete. Shared scale-in, standard SVG props/static export. One non-looping @ silhouette.

## Icon Inbox (icon-inbox)

Draws inbox tray to70%, then inset lip/slot line from45–100% over16 frames. After2-frame delay, the22-frame action dips down2px through55%, rebounds, then adds a small1.03 pop. Shared scale-in and static export; standard props. One non-looping inbox symbol.

## Icon Shield (icon-shield)

Draws a single shield contour over14 frames. After2-frame delay,18-frame action braces it to1.1× and leans −2° around center (12,12), returning to rest. Shared scale-in, size48/currentColor/stroke2, static export. One non-looping shield outline; avoid treating it as proof of security.

## Icon Help Circle (icon-help-circle)

Draws outer ring to60% of18-frame progress, question curve from40–85%, and dot from75–100%. After2-frame delay, the20-frame action tilts only the question mark through +6°/−4°/neutral around (12,8); ring stays fixed. Shared scale-in and static export. One non-looping help glyph.

## Icon Plus Circle (icon-plus-circle)

Draws outer ring over14 frames; horizontal plus stroke then draws over action progress10–40%, vertical over25–55% during the20-frame action after2-frame delay, followed by1.06× pop. Shared scale-in and static export. Source special case: `animation="draw"` shows both plus strokes fully from the start while only ring draws; action/both reveal plus in sequence. One non-looping add-circle.

Direct source review in progress: 390/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-x-circle (index 396). Live verification: 0.

## Icon X Circle (icon-x-circle)

Draws outer ring over14 frames; two crossing strokes reveal sequentially during action (10–35% then25–50% of the20-frame action after2-frame delay), followed by x shake +2/−2/+1/0px. In `animation="draw"`, both X strokes are fully present while the ring draws. Shared scale-in and static export. One non-looping cancel symbol.

## Icon Calendar (icon-calendar)

Draws calendar frame to60%, two binding rings from40–75%, then divider from65–100% across18 frames. After2-frame delay,20-frame action dips rings sequentially by1.5px, then whole icon pops to1.04× near70%. Shared scale-in and static export. One non-looping calendar outline; no date value.

## Icon Clock (icon-clock)

Draws 10-unit clock face then hands over16 frames. After2-frame delay, action rotates minute hand through four eased quarter-turn segments over40 frames; timing defaults loop=true, so the hand continuously circles. A separate hour hand remains fixed at 4 o’clock. Shared loop/speed and size/color/stroke props, static export. One clock-face design.

## Icon Timer (icon-timer)

Draws 8-unit dial first, top button second and hand last over18 frames. After2-frame delay, button dips1.5px early in the48-frame action, while hand begins at30% and sweeps a full360° by the end with cubic ease-out. Shared scale-in, optional loop override (default false), static export. One timer; no numeric display.

## Icon Home (icon-home)

Draws house roof/body over14 frames; doorway appears during the action phase, completing by50% of the22-frame action after2-frame delay. Shared scale-in and a late1.05 pop. `animation="draw"` special-cases door as fully drawn from the start; both/action reveal it later. Static export and standard props. One non-looping house icon.

Direct source review in progress: 395/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-folder (index 401). Live verification: 0.

## Icon Folder (icon-folder)

Draws a single tabbed folder contour over14 frames. After2-frame delay,20-frame action tilts the folder −4° and returns around lower-left pivot (4,20), like a small opening/peek. Shared scale-in, static export, size/color/stroke and animation props. One non-looping outline.

## Icon File Text (icon-file-text)

Draws document page to70%, folded corner from55–100% over14 frames. Then three text lines type in sequentially with linear progress windows .05–.4, .3–.65 and .55–.9 of the26-frame action after2-frame delay. In `animation="draw"` all lines are fully present immediately while page draws. Shared scale-in and static export. One document outline with three line marks.

## Icon Code (icon-code)

Draws two opposing angle brackets over12 frames. After2-frame delay, action opens them outward in x by2.5px at40%, returns, then the whole pair pops to1.04× mid-action across22 frames. Shared scale-in and static export; standard SVG controls. One non-looping code glyph.

## Icon Target (icon-target)

Draws outer ring to55%, middle ring from28–83%, inner bullseye from55–100% over18 frames. After2-frame delay, inner ring scales up to1.5× then returns during first60% of24-frame action, followed by a subtle whole-target x shake. Shared scale-in, static export and standard props. One concentric target.

## Icon Terminal (icon-terminal)

Draws command prompt chevron to70%, then 8px cursor line from55–100% over14 frames. After2-frame delay,32-frame action nudges chevron right2px briefly and blinks cursor through opacity 1/0/1/0/1. Shared scale-in, static export and appearance props. One non-looping terminal mark.

Direct source review in progress: 400/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-database (index 406). Live verification: 0.

## Icon Database (icon-database)

Draws top ellipse to55%, cylinder sides/bottom from35–75%, then middle seam from60–100% over18 frames. After2-frame delay,24-frame action scales top disc to1.06× then settles and dips the middle seam1.5px. Shared scale-in and static export. One non-looping database cylinder.

## Icon Cloud (icon-cloud)

Draws one connected cloud outline over14 frames. After2-frame delay,30-frame action floats vertically through0,−2,0,−1,0px with sinusoidal easing; default is one-shot, though shared `loop` can repeat. Shared scale-in/static export and standard appearance props. One cloud silhouette.

## Icon Globe (icon-globe)

Draws sphere to70%, then meridian/equator over16 frames. After2-frame delay, default loop=true animates a horizontal flip around x12: cosine moves scaleX from1 through0 to−1 and back over40-frame cycles, with translate preserving axis alignment. Shared optional loop/speed and standard SVG props; static export. One globe symbol.

## Icon Monitor (icon-monitor)

Draws stand/base first (0–50% of16 frames), then monitor screen from35–100%. After2-frame delay,18-frame action vertically scales the screen from.92→1.04→1 around center y10, then whole monitor pops to1.02×. Shared scale-in/static export, standard props. One desktop-monitor outline.

## Icon Smartphone (icon-smartphone)

Draws portrait phone body to75% then home dot from70–100% over14 frames. After2-frame delay,18-frame action vibrates the whole outline around center with rotations 0→3°→−3°→2°→−1°→0°. Shared scale-in, size48/currentColor/stroke2 and static export. One non-looping phone silhouette.

Direct source review in progress: 405/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-sun (index 411). Live verification: 0.

## Icon Sun (icon-sun)

Draws circular core over14 frames while eight radial rays appear sequentially in the30-frame action, each staggered by.07 progress and drawn over.28. Core pops to1.08× near the end. `animation="draw"` shows all rays immediately while core draws. Shared scale-in, static export and standard props. One non-looping sun symbol.

## Icon Moon (icon-moon)

Draws a single crescent contour over14 frames. After2-frame delay,24-frame action rocks around center through −16°, +9°, −3° and neutral with sine easing. Shared scale-in, animation props and static export. One crescent outline; no light/dark toggle behavior.

## Icon Shopping Cart (icon-shopping-cart)

Draws cart frame/body to70% of16-frame reveal, then wheels from50–100%. Following2-frame delay,26-frame action rolls right4px with −1° tilt; rear wheel pops1.2× at mid-action and front follows slightly later. Shared scale-in, static export and standard props. One non-looping cart icon.

## Icon Credit Card (icon-credit-card)

Draws rounded card outline over14 frames. After2-frame delay, stripe draws from10–45% of the24-frame action with cubic ease and card tilts to4° around bottom center (12,19) from40–60%. In `animation="draw"` stripe is visible immediately while card outline draws. Shared scale-in/static export. One card silhouette.

## Icon Crown (icon-crown)

Draws crown body to75%, base band from50–100% over16 frames. After2-frame delay,28-frame action lifts crown3px by22%, adds1.06 pop at55%, then rocks +2°/−1.5°/.8° around base (12,21). Shared scale-in and static export. One non-looping crown; premium meaning comes from surrounding copy, not source behavior.

Direct source review in progress: 410/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-dollar-sign (index 416). Live verification: 0.

## Icon Dollar Sign (icon-dollar-sign)

Draws vertical bar first (to55% of14-frame reveal) then S curve from30–100%. During20-frame action after2-frame delay, full symbol stretches vertically to1.1× around bottom anchor y22 and settles. Shared scale-in, static export and standard props. One dollar glyph; not a locale-neutral currency symbol.

## Icon Tag (icon-tag)

Draws one angled tag outline over16 frames and scales in its filled .5-radius hole during70–100% of draw progress. After2-frame delay,26-frame action swings around the hole at(7.5,7.5) through +8°,−6°,+3° then neutral. Static export includes the hole; shared SVG/animation props. One non-looping tag.

## Icon Package (icon-package)

Draws isometric box body to70%, top/side edges from45–80%, then top seam from70–100% over16 frames. After2-frame delay,26-frame action drops2px and vertically squashes to.95 then stretches to1.04 before rebound, anchored at bottom. Shared scale-in and static export. One package glyph.

## Icon Gem (icon-gem)

Draws gem silhouette to67%, internal V facets from44–89%, and horizontal band from67–100% over18 frames. After2-frame delay,24-frame action pops whole stone to1.06× and dims the interior facets/band through a two-beat opacity shimmer (.7/.78) while outline stays stable. Shared scale-in/static export. One faceted gemstone.

## Icon Gift (icon-gift)

Draws box body to55%, lid from35–70%, ribbon/bow from60–100% over18 frames. After2-frame delay,28-frame action lifts lid2.5px and tilts +3° by40%, settles by65%, then lid pops1.06×. Ribbon’s center top and bow move with lid; center bottom stays on box. Shared scale-in/static export. One non-looping gift icon.

Direct source review in progress: 415/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-wallet (index 421). Live verification: 0.

## Icon Wallet (icon-wallet)

Draws wallet body to70%, then card flap from50–100% over16 frames. After2-frame delay,20-frame action widens whole outline to1.05× around center x12 then returns. Shared scale-in/static export and standard props. One non-looping wallet symbol.

## Icon Award (icon-award)

Medal circle draws over14 frames; ribbon tails remain hidden until action phase, then draw from5–40% of its30-frame span after2-frame delay. Medal pops to1.15× and assembly swings around top pivot (12,2) through +4°/−3°/1.5°. Shared scale-in/static export. One non-looping award badge.

## Icon Bar Chart 3 (icon-bar-chart-3)

Draws L-shaped axes over12 frames, then three fixed-height bars (3,12,8 units) grow from baseline in action windows staggered by.22, each overshooting1.08 before settling. Action lasts30 frames after2-frame delay. `animation="draw"` leaves bars fully present as axis draws. Shared scale-in/static export. One chart mark; no data binding.

## Icon Trending Down (icon-trending-down)

Draws descending zigzag to80% of18-frame reveal, then down/right arrow from65–100%. After2-frame delay,20-frame action drops arrow1px and pops it to1.15× around endpoint (22,17), then settles. Shared scale-in/static export. One downtrend silhouette with no data semantics.

## Icon Trending Up (icon-trending-up)

Draws rising zigzag to80% of18-frame reveal, then up/right arrow from65–100%. After2-frame delay,20-frame action pops arrow to1.25× around endpoint (22,7), then settles. Shared scale-in/static export. One uptrend glyph; no data connection or claim.

Direct source review in progress: 420/432 component records reviewed; 6/6 support libraries reviewed. Next catalog record: icon-trophy (index 426). Live verification: 0.


## Trophy (icon-trophy)

Single Lucide cup glyph: the cup outline draws over 18 frames; after a 2-frame delay, a 24-frame action hops the cup 3px, scales it to 1.08 at the apex, draws the handles during the action, then settles. Static SVG export is available. Draw-only leaves action-controlled handles hidden; both is the complete sequence.

**Flavor comparison:** Compared animated and static SVG exports plus shared draw/action/both modes. Draw mode reveals the cup path but omits action-timed handles; action mode runs the hop/handle reveal on the hidden draw state; both gives the complete trophy.

**Flozio fit:** A small completion or achievement cue beside a real milestone; avoid using it as unsupported proof of customer success.

## User (icon-user)

Single outline person: head draws from 0–71% and shoulders from 43–100% over 14 frames. After 2 frames, a 22-frame presence nod dips the head 1px and lifts the shoulders 1px before recovery. Static SVG export.

**Flavor comparison:** Compared animated and static exports and shared animation modes. One head and shoulder silhouette; action is a subtle nod, with no alternate person shape or configurable motion beyond shared props.

**Flozio fit:** Account/profile, team member, or personal workspace labels. Keep decorative and do not imply a specific identity.

## Users (icon-users)

Two-person outline with a foreground user and smaller rear user. Foreground head/shoulders draw first; after a 2-frame delay, a 24-frame action pops the front group to 1.08× and fades/slides the rear figure from x−2 into place. Static SVG export.

**Flavor comparison:** Compared animated and static exports and shared modes. The second figure is action-controlled: draw-only reveals the foreground outline but not the complete rear-person entrance; both shows the assemble/team beat.

**Flozio fit:** Team or collaboration section markers, people counts, or shared workspace labels; not a substitute for actual participant data.

## User Plus (icon-user-plus)

Person outline plus sign. The person draws over 14 frames; plus horizontal and vertical strokes are action-timed in a 26-frame sequence after 2 frames, then pop to 1.3× and settle. Static export.

**Flavor comparison:** Compared animated and static exports and shared modes. In draw-only, the action-controlled plus strokes remain absent; in action-only, the plus is animated while the person draw progress stays at its initial state; both communicates adding a member.

**Flozio fit:** Invite teammate, add collaborator, or create account actions. Pair with an actual control or label when interactive.

## Sparkles (icon-sparkles)

Large central four-point sparkle with a small upper-right glint and lower-left circle. Main path draws over 14 frames; accents enter in later draw windows; 45-frame action loops by default, pulsing core to 1.08× while accents scale/fade and recover. Static export.

**Flavor comparison:** Compared animated and static exports, draw/action/both, and default loop. The action loops by default; passing loop=false stops repetition. In draw-only, accent timing follows the draw timeline; loop affects the action phase.

**Flozio fit:** A restrained highlight for a new capability or polish detail. Avoid treating the glyph alone as evidence of AI or automation.

## Zap (icon-zap)

Single lightning bolt draws over 10 frames, then performs a 14-frame non-looping flash with opacity beats 1/.3/1/.3/1 and small scale, translation, and skew strikes. Static SVG export.

**Flavor comparison:** Compared animated and static exports and shared modes. Draw-only is a clean outline reveal; action-only gives the bolt flash/strike; both sequences them. Unlike several nearby icons, its configured loop default is false.

**Flozio fit:** Use for a real speed, quick action, or instant feedback cue with nearby explanatory copy; it does not prove performance.

## Flame (icon-flame)

Single flame path with a softened nonlinear 14-frame draw and a subtle scale-in entrance. A 40-frame action, looped by default, flickers vertically through 1, 1.06, .97, 1.04, 1 scale and small alternating skew. Static SVG export; controls expose animation, loop, size 24–200, color, and stroke width 1–3.

**Flavor comparison:** Compared static SVG and animated modes. `draw` keeps the outline reveal without action flicker; `action` applies the repeated flicker; `both` combines them. Loop defaults true in source and config; size/color/stroke width are the visual controls.

**Flozio fit:** Use for an active, trending, or featured state only when that status is meaningful in the product; avoid urgency decoration.

## Release Teaser (release-teaser)

A 16.016-second, 1920×1080 release-announcement composition at 60000/1001 fps: five centered copy chapters reveal graphemes from the center outward with blur/vertical motion, followed by a brand/version lockup and tagline. The background is a custom Canvas-rendered, faceted 320° open ring with 3D rotation, perspective, diffuse/specular/rim lighting and a slow camera approach; a provided logo replaces that ring. Props customize five statements, brand/version/tagline, theme/accent, logo, light intensity (clamped 0–2), reduced motion and optional audio/volume.

**Flavor comparison:** Compared default ring vs supplied-logo background, editable content/theme, optional audio, and reducedMotion. Reduced motion fixes the mark pose, removes camera/blur and shows full statement text; it retains the same chapter structure. Empty release hides version; whitespace-only text falls back to defaults. This is a rendered video composition, not an interactive page component.

**Flozio fit:** Adapt the copy-led reveal and branded mark treatment for a Flozio launch/update video or embedded announcement. Replace fictional Orvio copy and use a Flozio-owned logo/audio.

## Brand Guidelines (brand-guidelines)

A 1072-frame, 60fps, 1920×1080 identity presentation with five overlapping chapters: identity posters, palette, typed typography specimens, an editorial photo collage, and closing wordmark. Source defaults are fictional Form Study, stone/paper colors and supplied photo assets. Phrases type and erase statelessly; quick style cuts replace the specimen, while the collage uses fixed asset slots and animated tile travel/flip. Props allow brand/accent, partial content/theme, eight phrases, three closing words, photo overrides, transparent logo, optional audio and reducedMotion.

**Flavor comparison:** Compared default brand assets/content with per-slot overrides and reducedMotion. Reduced motion removes typing, collage travel and tile flips and settles the phrase; scene layout and timing remain. The phrases/photos arrays are slot-based (8/3 words); missing/blank slots fall back to source defaults. This is a fixed 960×540 design stage scaled into a 1920×1080 video composition.

**Flozio fit:** Use the narrative structure as a reference for Flozio brand/feature announcement video: identity → palette → typography → product imagery → lockup. Replace Form Study copy and all bundled photo choices with approved Flozio assets.

## Workflow Console (workflow-console)

A 2810-frame, 60fps, 1920×1080 fixed-stage product demo (about 46.8s) made from 18 named scenes: release prompt, analysis terminal, environment topology, tool run, rollout, metrics, recommendation, chart and closing mark. Text is frame-derived typing; terminal rows and bars are authored demo data, not live integrations. Props expose content, product/accent/background, environments or legacy country map, tools, bars, terminal rows, logo and audio; environment/bar/tool/row arrays are filtered and capped. The exported config surfaces only productName/accent/background.

**Flavor comparison:** Compared default four environment diagrams with the legacy countries map; the map is used only when valid countries exist and no valid custom environments are supplied. Custom environments must use known topologies and are capped at eight; tools/bars cap at ten/eight. Custom terminal rows replace a run only when nonempty. The story is static choreography and fictional pipeline values; it does not execute workflows.

**Flozio fit:** Useful as a motion storyboard for a real Flozio workflow walkthrough, provided all commands, outcomes and metrics are replaced with verified product behavior. Avoid reusing its fictional throughput figures as claims.

## Product Showcase (launch-anything)

A 1600-frame, 60fps, 1920×1080 product-launch video (26.67s), staged across opening chrome typography, cursor/button morph into a portal, seven laptop-screen product vignettes, proof-logo field, audience/industry copy, editorial rocket/earth cuts, typed example URL and closing mark. The camera and laptop are code-native; dashboard, commerce, builder, trading, loyalty and integration screens are authored UI in `screens.tsx`. Props expose copy, accent, asset/media slots, per-showcase screen images, logo grid, brand URL and optional audio. Source defaults include fictional UI content and original bundled image plates.

**Flavor comparison:** Compared seven built-in screen IDs with per-ID custom screen image overrides, default/bespoke logo field, editable copy/brand URL, and custom brand mark. `screenImages` replaces the corresponding authored UI image; logos cycle through the fixed proof grid; absent logos use generated glyphs. The file also exports `ProductShowcase` as an alias. These are fixed, non-interactive visual mockups, not working dashboards or integrations.

**Flozio fit:** Use selected authored screen treatments and camera/morph transitions as a visual reference for a Flozio product-tour or launch video. Replace all demo metrics, third-party-like labels, marks, URLs and stock plates with accurate Flozio-owned content/assets.

## Order Flow (fomo-limit-orders)

An 18.47-second, 1108-frame, 60fps 1920×1080 order-entry demo with six chapters: copy reveal, mobile trading screen, market-to-limit transition and contracting slider, price entry, order confirmation and brand close. The phone/chart/order values and fill ring are all authored; price/quantity/profit interpolate over time. Props permit brand, accent, partial content/theme, optional audio and volume. The source marks the market as DEMO and does not include audio from the reference.

**Flavor comparison:** Compared default and partial content/theme/accent overrides plus audio/volume. One authored phone frame and one choreographed market-to-limit/confirmation flow; there is no user-controlled slider, text input, order submission or data connection. `OrderFlow` aliases the same composition. Several interface labels are fixed in scene JSX even when adjacent content fields are configurable.

**Flozio fit:** Use only as a storyboard reference for explaining a real pricing/order workflow; for Flozio, the trading domain is out of product context. Any adaptation must replace all market data and avoid implying financial advice or live execution.


Direct source review complete: 432/432 component records reviewed; 6/6 support libraries reviewed. Live verification: 0.
