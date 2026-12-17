# SmoothUI source reviews

Evidence below comes from source at commit `bc49c8cf58607b94a4bb07c0cc54d613c3edacbd`. These are source inferences, not live-render observations.

## agent-avatar

- **Appearance/use:** Deterministic 6×6 circular pixel avatar seeded by string. Seeded hash/PRNG generates a three-color related hue palette, per-cell brightness and phases; Canvas 2D draws a dark background, luminous pixels, and an outer glow.
- **Motion/trigger:** When `animated=true` and reduced motion is not requested, pixels independently pulse, a diagonal wave sweeps, rare sparkles flash, and the full disk breathes by up to 3% scale. A `matchMedia` listener starts/stops RAF when the preference changes; otherwise it paints one static frame.
- **API/dependencies:** Required string `seed`; `size=64`, `animated=true`, class and standard Canvas attributes. Uses Canvas 2D, requestAnimationFrame, `matchMedia`, and `cn`.
- **Limits:** Continuous redraw runs even when offscreen. No static fallback if Canvas 2D context is unavailable. Result is deterministic but visual palette is dark/neon with a dark base. Reduced motion is handled from source and updates live.
- **Flozio fit:** Compact identity for an AI agent or automation actor where a generated visual identity is useful; pair with a textual name because the image does not encode identity semantically.

## ai-citation

- **Appearance/use:** Inline superscript-style numbered or labeled citation link. Hover or keyboard focus opens a compact 288 px source card with favicon, normalized host, title, and optional description.
- **Motion/trigger:** The card scales from the citation pill using `transformOrigin: bottom center`, with a small upward movement and opacity change. The 120 ms delayed close allows the pointer to cross the gap. Escape closes it. Reduced motion removes entry movement and makes exit immediate.
- **API/dependencies:** `label`, `title`, and `url` are required; `description`, `favicon` (`ReactNode`), and `className` are optional. Uses React state/effects, `motion/react`, `lucide-react`, and the shared `cn` utility.
- **Limits:** Fixed-width 288 px popup can need viewport-edge handling in narrow layouts. `aria-describedby` is keyed from the raw URL, so repeated citations to the same URL can duplicate IDs. Touch users can follow the real link but have no dedicated tap-to-preview state.
- **Flozio fit:** Inline citations in generated reports, evidence summaries, or AI explanations; use genuine source URLs and titles.

## ai-context-meter

- **Appearance/use:** Compact token usage text beside a 16 px SVG ring. The ring remains the same geometry while its stroke changes from current color to amber and then red at configurable thresholds; optional breakdown opens a 224 px list.
- **Motion/trigger:** `used / limit` is clamped to 0–100%; ring dash and color spring to the current value. The breakdown opens on click, focus, or hover and closes on blur or pointer leave. Reduced motion sets transitions to zero.
- **API/dependencies:** Required numeric `used` and `limit`; optional `warningAt` (default .8), `dangerAt` (default .95), `breakdown[]` of `{label,tokens}`, and `className`. Uses `motion/react` and shared `cn`.
- **Limits:** Nonpositive limit displays 0%; a disabled button is still the display container when no breakdown exists. Tooltip-like breakdown is hover/focus/click driven and has no explicit Escape handling. Threshold values are not clamped or ordered.
- **Flozio fit:** Context or quota indicators in an AI workspace; avoid presenting it as real Flozio usage until wired to actual state.

## ai-conversation

- **Appearance/use:** A full-height, min-height-zero scroll viewport for thread content, with a centered pill “Jump to latest” control near the bottom when the reader is no longer pinned.
- **Motion/trigger:** Content changes scroll to bottom only if the viewport was already within 48 px of its bottom. Scroll events update that pin state. A `ResizeObserver` watches direct children so images or expanded content can also cause recalculation. Reduced motion changes programmatic scrolling from smooth to auto and removes control entrance/exit motion.
- **API/dependencies:** `children` required; optional `className`, `contentKey` (message count or streamed-text key). Depends on the internal SmoothButton, `motion/react`, `lucide-react`, React, and `ResizeObserver`.
- **Limits:** `ResizeObserver` is assumed to exist; it watches direct children only. Correct follow behavior for text streaming depends on changing `contentKey` or a child resize. Parent layout must provide a constrained height for the `h-full` viewport to scroll.
- **Flozio fit:** Assistant or live-activity thread that preserves the reader's position while new updates arrive.

## ai-diff

- **Appearance/use:** Review card for proposed line edits, including line prefixes and optional line numbers/title. Added and removed line counts are derived from the input. Accept/reject controls call optional callbacks.
- **Motion/trigger:** Added lines wipe in from the left with stagger; rejecting collapses rejected content to reclaim its space; accepting/rejecting triggers one brief green/red tint flash. Layout spring and row reveal are disabled or made immediate for reduced motion.
- **API/dependencies:** Required `lines: {content,kind:'added'|'removed'|'context',number?}[]`; optional `title`, `className`, `onAccept`, `onReject`. Uses React state and `motion/react`; imports shared SmoothButton and `cn`.
- **Limits:** Decision is local state and remains set until component remount; callbacks do not themselves remove or apply the data. Consumers must make those actions explicit. The source displays provided text; it does not calculate a diff.
- **Flozio fit:** Human approval of an AI-proposed task update, workflow change, or generated configuration, with callbacks connected to real persistence.

## ai-approval

- **Appearance/use:** A question/context card with stacked choice buttons. After a choice, the options are replaced by one expanded resolved choice; destructive selections use destructive styling.
- **Motion/trigger:** Each choice enters with a small upward offset and stagger. Selecting one changes local state, collapses the option list, and lays the chosen row into place. Reduced motion removes these transitions.
- **API/dependencies:** `options` (`id`, `label`, optional `detail`, optional `destructive`) and `question` required; optional card `children`, `onDecide`, `resolvedId`, and `className`. Uses React state, Motion, Lucide Check, and `cn`.
- **Limits:** Only the initial `resolvedId` seeds internal state; later prop changes do not synchronize it. Once selected, no reset action is provided. Buttons have no explicit disabled/replay controls. Consumers must persist and validate the real decision.
- **Flozio fit:** Approval gates for consequential automation, provided the option text and callback correspond to a real action.

## ai-artifact

- **Appearance/use:** Framed generated artifact with title, optional Preview/Code tabs, preview/code body, and optional copy button.
- **Motion/trigger:** The shared tab indicator moves between tabs. The selected body exits and enters on a horizontal axis whose direction reverses with the selected pane. Reduced motion removes travel and makes the indicator immediate. Clipboard success label/icon clears after 1.6 seconds.
- **API/dependencies:** Required `title`; optional `preview`, `code`, `copyText`, `defaultPane` (`preview` or `code`), `className`. Uses Motion, React `useId`, clipboard API, internal SmoothButton, Lucide, and `cn`.
- **Limits:** `defaultPane` is initial-only; if it points to an absent pane while another exists, there is no automatic fallback. Clipboard denial is silently ignored. Scrollable code can overflow horizontally by design.
- **Flozio fit:** Preview/source panel for AI-created reports, workflow drafts, or configuration artifacts; pass actual copyable source/text explicitly.

## ai-branch

- **Appearance/use:** The source contains two generations: a modern compound context API (`AIBranch`, `AIBranchMessages`, selector/previous/next/page pieces) and a legacy single default component. The default export is `LegacyAiBranch`, which displays a user prompt, assistant response, and branch arrows with a count.
- **Motion/trigger:** Modern branch content changes with opacity/y and hides inactive branches; previous/next controls loop around. The legacy display also enters with a small y/opacity spring. Several controls use hover/tap scale. The modern parts consult reduced-motion; the legacy display's content entrance does not, although its navigation buttons do.
- **API/dependencies:** Modern root accepts `defaultBranch`, `onBranchChange`, and div attributes; messages accept one or more React elements; selector takes `from`; previous/next optionally take children/className; page takes className. Legacy default expects `branches` with `id`, `userMessage`, `aiResponse`, `timestamp`, `isActive`, plus required `onBranchSelect`.
- **Limits:** Modern child registration updates only when branch count changes, so replacing branch content at the same count may leave the context's stored branch list stale. `defaultBranch` is not controlled. Legacy Copy and Edit buttons have labels/visuals but no handlers; its initial active index can be -1 and there is no empty-state branch. The default export being legacy while modern API is named exports is a material integration distinction.
- **Flozio fit:** Navigate alternate assistant drafts or execution plans; prefer the compound API and wire persistence/controls deliberately.

## ai-loader

- **Appearance/use:** Three coordinated variants: three pulsing dots, an indeterminate horizontal sweep, or a 3×3 diagonal-wave grid; optional label and elapsed seconds.
- **Motion/trigger:** Dots/grid share a 1.2 second repeated cycle with phase offsets; bar sweeps over 1.68 seconds. No fake completion percentage. `showElapsed` increments to tenths of a second. Reduced-motion mode holds static indicator opacity/position.
- **API/dependencies:** Optional `label`, `showElapsed` (false by default), `variant` (`dots` default, `bar`, `grid`), and `className`. Uses Motion frame loop and reduced-motion hook.
- **Limits:** Elapsed counter has its own animation-frame updates even when reduced motion is preferred. Animation does not stop when the indicator is offscreen. Indeterminate only; caller controls when it mounts/unmounts.
- **Flozio fit:** Assistant thinking, upload, or background processing state where completion time is unknown.

## ai-input (legacy registry alias)

- **Appearance/use:** No independent UI. This is a deprecated one-file re-export of `morph-surface`; the source comments clarify it was never the prompt composer. `ai-prompt-input` is the separate composer component.
- **Behavior/limits:** Installing/importing the old name yields MorphSurface's feedback dock. Treat as a stale compatibility alias, not a distinct component or flavor. Migrate to `morph-surface`.

## morph-surface

- **Appearance/use:** A compact bottom dock with a small orb and “Ask AI” button expands into a fixed 360×200 px textarea panel. It focuses the textarea after opening; click outside or Escape closes it. Cmd+Enter submits.
- **Motion/trigger:** Height, width, and corner radius spring from dock to panel; orb/form opacity changes as the state changes. Reduced motion makes the layout transition immediate. A short delay is applied when closing.
- **API/dependencies:** No configurable props are declared; exports `MorphSurface` and default. Uses internal SmoothButton, SiriOrb, a local click-outside hook, Motion, and class-variance-authority.
- **Limits:** The submit handler only prevents browser submission and displays a success state for 1.5 seconds; it sends no message or callback. Panel width is fixed at 360 px and can exceed narrow mobile viewports. A timeout focusing the textarea is not cancelled on unmount. The `ai-input` registry entry is its deprecated alias.
- **Flozio fit:** Visual starting point for a docked assistant composer, but it needs a real submit integration and responsive sizing before product use.

## siri-orb

- **Appearance/use:** CSS-generated glossy sphere: multiple rotating conic gradients under a dotted overlay, drifting sheen, inset lit/shaded rim, and a surrounding blur bloom. Size-based calculations alter blur, contrast, dot scale, and mask so a small icon does not become a dark-centered miniature of the large orb.
- **Motion/trigger:** Ambient gradient rotation and sheen drift; `state` selects six AI state profiles (idle, listening, thinking, streaming, done, error) affecting tempo, palette, scale, glow, and motif. Optional `amplitude` changes focus/scale. Error shakes once; idle slowly breathes. Reduced motion disables CSS loops and audio reactivity and settles root scale/position.
- **API/dependencies:** Optional `size` (default 192px), `animationDuration` (20s), `colors` (`bg`, `c1`–`c4`), `state` (idle default), `amplitude` (number or MotionValue), `className`. Uses `motion/react`, internal `ai-core`, CSS custom property animation, and `cn`.
- **Limits:** Decorative, not an interactive control. Size calculations parse a `px` string; other CSS units produce `NaN` calculations. Inline style injects keyframes on each instance. This source reads reduced motion in JS and CSS.
- **Flozio fit:** Assistant status indicator with meaningful state wiring; keep small idle motion restrained and avoid using it as a generic decoration.

## ai-core

- **Appearance/use:** Shared behavioral contract rather than a visible widget. Defines six assistant states and per-state motion presets used by reactive visual components; normalizes numeric or `MotionValue` amplitude inputs.
- **Motion/trigger:** `useAudioAmplitude` can request microphone access on explicit `start()` or `autoStart`; an animation-frame loop samples time-domain audio, computes RMS, normalizes/clamps it, and smooths attack/release into a MotionValue. `stop()` stops media tracks and closes the AudioContext. `useSimulatedAmplitude` produces a state-scaled multi-sine envelope without microphone access.
- **API/dependencies:** Exports `AIState`, `AIStateMotion`, six-state `AI_STATE_MOTION`, accent helpers, `AIAmplitude`, `useAmplitudeValue`, `useAudioAmplitude({autoStart=false,smoothing=.55,fftSize=512})`, and `useSimulatedAmplitude(state='idle')`. Uses React hooks and Motion values/frame loop.
- **Limits:** Microphone use needs secure-context/browser support and permission; failure is reported as `denied` or `unsupported` and amplitude stays at zero. `autoStart` may prompt on mount, so use only with clear user consent. Concurrent `start()` calls made before the first permission request resolves are not gated. Smoothing/FFT inputs are not validated. Audio data is read locally by this hook; no network upload is implemented here.
- **Flozio fit:** Shared state/amplitude system for a real assistant voice interaction, only if microphone use is an explicit product feature and permission UX is handled.

## magnetic-button

- **Appearance/use:** Button variants (default/destructive/ghost/link/outline/secondary) and sizes (default/sm/lg/icon) receive a magnetic pointer-follow translation inside a configurable radius.
- **Motion/trigger:** Fine-hover pointer proximity sets spring x/y based on distance and strength; leaving the wrapper returns the button to center. Disabled state, reduced motion, or coarse/no-hover devices disable the effect.
- **API/dependencies:** Standard button attributes plus required `children`; optional `strength` (.3), `radius` (150 px), spring `{duration,bounce}`, `disabled`, `asChild`, CVA `variant` and `size`, `className`. Uses Radix Slot, Motion springs, and `cn`.
- **Limits:** The wrapper adds half-radius padding and negative margin to enlarge the tracking region; this can affect neighboring layout/overlap. Visual response is mouse-only by design. `wrapperRef` is unused. `asChild` still relies on the child accepting forwarded button props/ref.
- **Flozio fit:** One prominent CTA in a spacious demo or hero; avoid dense form controls and maintain a normal touch target when effect is disabled.

## scroll-reveal-paragraph

- **Appearance/use:** Large paragraph rendered word by word, initially with a low-opacity ghost text and a foreground copy that gains opacity as its word range passes through the scroll progress.
- **Motion/trigger:** Progress runs while the paragraph start crosses from 90% to 25% of the viewport. Each word maps its own normalized fraction to opacity. Reduced motion removes the ghost layer and sets foreground fully visible.
- **API/dependencies:** Required `paragraph`, optional `className`. Uses Motion scroll/transform hooks.
- **Limits:** Splits only on literal spaces and preserves no explicit punctuation-aware word model; whitespace is collapsed by inline layout. Long copy creates many spans/hooks and the effect depends on a scrollable viewport.
- **Flozio fit:** A short product narrative or section lead-in where scroll-linked reading emphasis serves the story; not for dense instructions.

## reveal-text

- **Appearance/use:** Inline string enters from one of four directions with opacity, useful for a heading fragment or short label.
- **Motion/trigger:** 24 px directional offset resolves with a 250 ms motion transition after optional `delay` (milliseconds). Optional `triggerOnView` waits for in-view, once; otherwise animation is eligible immediately. Reduced motion displays static text.
- **API/dependencies:** Required string `children`; optional `direction` (`up` default, down/left/right), `delay` (0), `triggerOnView` (false), `className`. Uses Motion `useInView` and reduced-motion hook.
- **Limits:** Only accepts plain string children, not rich inline markup. Delay is converted from ms. When `triggerOnView` is false, it is an entrance-on-mount effect, not a repeated reveal.
- **Flozio fit:** Small amount of headline emphasis on first view; avoid applying across many text nodes where it slows reading.

## animated-avatar-group

- **Appearance/use:** Overlapped circular avatar images plus a `+N` remainder badge; expands into spaced avatars on hover when a fine hover pointer is present.
- **Motion/trigger:** Spacing and 1.05 avatar scale spring with a 30 ms per-item stagger. Hover expansion is disabled for coarse pointers and respects reduced motion.
- **API/dependencies:** Required `avatars` (`src`, `alt`, optional `href`); defaults `maxVisible=4`, `size=40`, `overlap=.3`, `expandOnHover=true`; optional class. Uses React media query state and Motion.
- **Limits:** `hiddenCount` is `avatars.length - maxVisible` even when `maxVisible` is negative or non-integer; callers should pass a nonnegative integer. Group label is generic rather than describing member count. Links use `rel="noopener"` but no target is set.
- **Flozio fit:** Team/assignee cluster in task views; supply real names in alt text and avoid relying on hover to reveal necessary identity.

## animated-file-upload

- **Appearance/use:** Keyboard-activatable dashed drop zone, file-type/size hint, accessible error text, and removable animated file rows. Supports drag/drop and native picker.
- **Motion/trigger:** Drag-over enlarges the zone and lifts the upload icon; prompt text swaps between instructions. New rows enter from left, removed rows exit right, and layout reflows. Reduced motion removes transforms/stagger. Oversize files are excluded and an alert reports the rejected count.
- **API/dependencies:** Required `onFilesSelected(File[])`; optional `accept`, `multiple=true`, `maxSize` in bytes, `disabled`, `className`. Uses internal SmoothButton and Motion.
- **Limits:** `accept` is delegated to the native picker and is not revalidated for dropped files. Callback receives the remaining accepted-size files after additions/removal. Selecting only oversized files leaves prior selection untouched. Drag-leave counter assumes balanced browser events. Drop support is desktop-oriented; picker is the touch route.
- **Flozio fit:** Attachments for a task or assistant prompt, with backend validation and upload progress added by the consuming product.

## animated-list

- **Appearance/use:** Bounded list (five visible by default) where new entries arrive from top/bottom and older visible entries recede in scale/opacity; optional click button per row.
- **Motion/trigger:** `feed` reveals one item every 2 seconds; stagger is capped at 300 ms. Hover pauses the feed by default. Reduced motion removes stagger/transforms. `direction` controls item order and entry side.
- **API/dependencies:** Required `items: {id,content}[]`; optional `direction`, `maxVisible`, `stagger`, `feed`, `feedInterval`, `pauseOnHover`, `onItemClick`, `className`. Uses Motion and internal SmoothButton.
- **Limits:** Feed resets its count whenever the `items` array identity changes, so callers should memoize arrays to avoid restarting the feed on unrelated parent renders. Hover pausing is not a touch/keyboard pause mechanism. `aria-live="polite"` can announce additions; avoid high-frequency feeds. `maxVisible` should be positive.
- **Flozio fit:** Recent activity or event feed with a low update rate; use stable item IDs and real event data.

## animated-stepper

- **Appearance/use:** Horizontal or vertical progress steps with active/completed circles, progress line, labels/descriptions, and a content panel that shifts between steps.
- **Motion/trigger:** Active ring pulses, completed number/icon changes to a check, progress fills with a spring, and panel enters/exits according to navigation direction. `allowClickNavigation` enables click and matching arrow-key navigation. Reduced motion removes those transitions.
- **API/dependencies:** Required `steps` (`label`, optional `description`, `icon`, `content`); optional controlled `currentStep`, `defaultStep=0`, `onStepChange`, `variant='horizontal'`, `allowClickNavigation=false`, class. Uses Motion and `useId`.
- **Limits:** Horizontal labels are hidden below `sm`; tab roles/keyboard handling are only enabled for the explicit navigation option. Invalid step indices are ignored. It does not enforce workflow completion rules; the caller controls the active step.
- **Flozio fit:** Multi-stage task setup or onboarding with genuine stage state; keep the current step synchronized with actual progress.

## animated-tags

- **Appearance/use:** Fixed 300 px panel with available tags and selected chips. Clicking a choice moves it to the selected row; clicking a selected chip removes it.
- **Motion/trigger:** Chips enter/exit with blur, vertical offset, opacity, and layout spring. Reduced motion turns them into immediate opacity states.
- **API/dependencies:** Optional `initialTags` defaults to React/Tailwind/JavaScript, controlled `selectedTags`, `onChange`, `className`. Uses Motion and Lucide icons.
- **Limits:** Width is fixed, so may overflow narrow containers. Interactive wrappers are `div` elements with click handlers rather than buttons, so keyboard operation and semantics are missing in source. Providing `onChange` selects controlled mode; it will not update internally without parent `selectedTags` updates. Repeated tag strings collide as keys.
- **Flozio fit:** Lightweight tag selector concept; use only after replacing wrappers with accessible controls and making width responsive.

## aperture-blur-transition

- **Appearance/use:** Persistent content frame with a full-frame WebGL aperture bloom: a noisy, colored circular opening grows over the old content, swaps children at 48% progress, then fades away.
- **Motion/trigger:** Starts when `transitionKey` changes; shader progress lasts `duration` (760 ms default), with requestAnimationFrame rendering and a short 70 ms final alpha fade. Calls `onRest` at completion. Reduced motion swaps content directly and calls `onRest` without the shader.
- **API/dependencies:** Required `children` and changing `transitionKey`; optional `duration` in ms, `onRest`, `className`. Uses raw WebGL, React effects/state, Motion's reduced-motion hook.
- **Limits:** If WebGL context/shader setup fails, content still swaps without transition. Effect is only for key changes, not arbitrary child updates. Runs a render loop while mounted even when not transitioning. A relatively heavy GPU effect; no visibility pause. Resize is read each frame.
- **Flozio fit:** Route/state transition in a showcase or editor preview for meaningful changes; avoid routine navigation and provide a static fallback as the source does.

## arcade-pixel

- **Appearance/use:** Canvas pixel-art renderer with built-in 5×7 text font and starter sprites (alien, alternate alien, arrow, heart). Pixel matrix supports multi-color digit palette indices; optional scanlines, CRT overlay, and glow.
- **Motion/trigger:** `animate` supports `none`, type-on with flash per unit, wipe, blink, or looping marquee; `speed` scales timing and `loop` restarts completed non-marquee modes. Draws on canvas using requestAnimationFrame, pauses when offscreen or document-hidden, resizes for DPR capped at 2, and stops animation under reduced motion. Source sets a screen-reader label from text or generic “pixel art.”
- **API/dependencies:** Props include `sprite` or `text`, optional `columns`, `pixelSize`, `gap`, `palette`, `scanlines`, `crt`, `glow`, `animate`, `speed`, `loop`, `className`. Uses Canvas 2D and Motion reduced-motion hook.
- **Limits:** Text font is uppercase/basic glyph set; unsupported characters map to blank. Sprite input must use the expected numeric grid. `columns` crops/frames view width rather than wrapping text. Custom palette indices need matching color entries. Canvas output is decorative and only a concise accessible label is exposed.
- **Flozio fit:** Small playful status badge or easter egg in an intentionally retro product surface; stylistically distinct from Flozio's calm product UI.

## ascii-render

- **Appearance/use:** Samples an image or muted inline video to a monospaced luminance character grid; optional source-color mode maps the media frame behind transparent glyphs. Original media is shown as fallback when canvas pixel reads fail.
- **Motion/trigger:** Images are rendered once; video is redrawn at clamped 1–60 fps (24 default). It pauses for reduced motion, explicit `paused`, or offscreen state. Columns clamp to 8–240; rows preserve source aspect using a .5 character aspect estimate. Supports inverted luminance and a configurable dense-to-sparse character ramp.
- **API/dependencies:** Required `alt` and `source:{src,type:'image'|'video'}`; optional `charset`, `color:'mono'|'source'`, `columns=80`, `fontSize=10`, `fps=24`, `invert`, `paused`, class. Uses Canvas 2D, IntersectionObserver, media APIs, and Motion reduced-motion hook.
- **Limits:** Cross-origin source must allow canvas reads; otherwise it falls back to original media. Image/video fallback visibility is explicit, and video playback failure also falls back. A short custom charset falls back to default; empty input handling is defensive. Source media is loaded with `crossOrigin='anonymous'`.
- **Flozio fit:** One controlled marketing/demo visual for a media transformation, not a general product UI component; ensure a meaningful `alt` and avoid high-frequency video when static output suffices.

## app-download-stack

- **Appearance/use:** A stacked set of app icons expands into a two-column selectable app grid, then a download state with animated shine and a completion state. Built-in default icons are Safari, Photos, Podcasts, Calendar.
- **Motion/trigger:** Idle icons float and fan on hover; expansion scales/fades the grid, selections draw a check, and download shine runs for a fixed three seconds before “Download Complete!” then resets after one second. Reduced motion removes the looping float/shine and most transforms.
- **API/dependencies:** Optional `apps` (`id`, `name`, `icon`), `title`, controlled `selectedApps`/`onChange`, controlled `isExpanded`/`onExpandChange`, `onDownload(selectedIds)`, `className`. Uses internal SmoothButton, Motion, Lucide ChevronDown.
- **Limits:** “Download” is illustrative: callback fires immediately and visual success appears on a timer, regardless of actual download outcome. The state timer is not cancellable on unmount. Custom app icon URLs are consumer-owned; defaults use remote ImageKit assets. Controlled selection/expanded props need matching callbacks and parent updates. Some animation constants are declared but unused.
- **Flozio fit:** Selectable integration/tool showcase only after replacing timer-based success with real operation state and Flozio app data.

## apple-invites

- **Appearance/use:** Three event cards in a layered carousel: centered full card, neighboring cards rotated ±12° and scaled to .9, with event image/background, badge, participants, title/subtitle/location. Card dimensions can be fixed or breakpoint-responsive.
- **Motion/trigger:** Advances automatically every 3 seconds by default; transitions spring between positions. `activeIndex` can control the index; reduced motion removes transition animation but does not stop autoplay. Uses an event ID as card key.
- **API/dependencies:** Required `events` (`id`, `location`, optional text/image/background/participants); optional controlled `activeIndex`, `onChange`, `interval`, `cardWidth`, `cardHeight`, `aspectRatio`, classes. Defaults 240 px card width and 5:8-ish ratio. Uses Popmotion wrap and Motion.
- **Limits:** No pause control or manual navigation. Supplying `onChange` without `activeIndex` prevents internal page updates because the callback path skips `setInternalPage`. Empty `events` is not guarded. Responsive sizing listens to window width, not container width. Reduced motion still changes slides on the timer.
- **Flozio fit:** Rotating event/project showcase only if users need the items; for product features, a manually controlled carousel with pause/focus behavior would be safer.

## aurora-curtain

- **Appearance/use:** Decorative WebGL2 background behind children: 1–8 soft aurora ribbons, up/down light flow, optional animated film grain, configurable CSS colors, blur and intensity. Max canvas DPR is 2.
- **Motion/trigger:** Shader time drives flowing ribbons; `speed` multiplies drift. Runs only while visible in viewport/document, not paused, and motion is allowed; `paused` freezes it. Reduced motion renders a static frame. If WebGL2 setup fails, a CSS radial-gradient backdrop replaces it.
- **API/dependencies:** Optional `bands=4`, `blur=.5`, `colors`, `direction='up'`, `intensity=1`, `noise=false|number` (`true` maps to .6), `paused=false`, `speed=1`, `className`, children. Uses WebGL2, ResizeObserver, IntersectionObserver, and CSS color resolution.
- **Limits:** GPU shader visual; browser/device WebGL2 support and CSS color resolution affect output. Settings are clamped (bands 1–8, blur/intensity 0–1, colors max 6); speed is lower-bounded at zero. Grain re-seeds every rendered frame and can cost GPU work.
- **Flozio fit:** Subtle atmospheric hero or empty-state surface behind real UI, with low intensity and a static fallback; not an information visualization.

## book

- **Appearance/use:** Static CSS 3D book-cover illustration with spine/depth, shadows and either a full-color simple cover or a stripe plus title body. Optional illustration appears only in stripe variant; optional logo in both.
- **Motion/trigger:** Fine-pointer hover rotates the book about -20°, scales it to 1.066, and shifts it left over 250 ms. Reduced motion removes the hover transform. No page flipping or click behavior is implemented.
- **API/dependencies:** Required `title`; optional `variant='stripe'|'simple'`, `color='#e5a00d'`, `textColor`, `width=196`, `illustration`, `logo`, `className`. Uses CSS 3D/container queries, Motion reduced-motion hook, and `cn`.
- **Limits:** Hover-only depth effect; no keyboard equivalent is needed for decoration, but don't make hover the only way to discover a linked action. Stripe illustration placement and responsive text sizing depend on container queries. Width is pixel-valued.
- **Flozio fit:** Decorative document/report/book cover preview; useful for visually distinct saved artifacts, not as a generic card container.

## border-beam

- **Appearance/use:** SVG rounded-rectangle or squircle outline with a travelling multi-layer comet: four tapering core strokes plus blurred halo, optional multiple evenly phase-offset beams. A thin static border remains when motion is off.
- **Motion/trigger:** JavaScript animation frame updates normalized SVG dash offsets around the actual measured path perimeter. `duration` controls each lap; `delay`, `reverse`, and `beams` alter phase/direction/count. Can pause on fine-pointer hover. Reduced motion disables travel; offscreen state skips SVG style writes but the frame loop still schedules.
- **API/dependencies:** Optional `active=true`, `beams=1`, `borderWidth=1`, `colorFrom/To`, `delay=0`, `duration=6s`, `pauseOnHover=false`, `radius=16` or `'squircle'`, `reverse=false`, `size=72 px`, children/class. Uses SVG, ResizeObserver, IntersectionObserver, requestAnimationFrame, CSS `color-mix(in oklab)`, and Motion reduced-motion hook.
- **Limits:** More beams multiply SVG dash nodes and paint. Border dimensions require a measurable wrapper. Offscreen animation avoids style writes but does not stop frame scheduling. `active=false` hides the animated beam but keeps the hairline border.
- **Flozio fit:** One restrained highlight around a primary action or newly updated card; avoid repeated bright borders across a page.

## auth-form

- **Appearance/use:** Responsive narrow sign-in/sign-up form with optional provider buttons, email-first password reveal, custom live password requirements, field/form errors, magic-link action, footer, and animated mode/status copy.
- **Motion/trigger:** Sign-in/sign-up header cross-fades directionally. Password area reveals only after a syntactically valid email and measures its height; requirement checks update as password changes. Errors expand and focus automatically. Submit label changes among idle/submitting/success. Reduced motion removes spatial transitions.
- **API/dependencies:** Required `mode`; optional `onModeChange`, `onSubmit({email,password})`, `status`, `error`, `fieldErrors`, OAuth-like `providers` (`id`,`label`,`icon`), custom `requirements` (`id`,`label`,`test`), `showMagicLink`, `footer`, `className`. Built-in sign-up defaults: length ≥8, uppercase, number. Uses internal SmoothButton, shared animation constants, Motion, React state/layout effects, Lucide.
- **Limits:** Authentication is not implemented; status and errors are consumer-controlled. Provider rows render buttons but have no provider-specific callback in `AuthProvider`, so they are presentational. Magic-link invokes `onSubmit` with blank password. Built-in rules omit other policy checks, and custom rules replace defaults. Email regex is only a basic reveal gate; server validation remains necessary.
- **Flozio fit:** Internal admin login form shell only after real auth/provider/magic-link actions are wired; never treat its sample validation as security.

## avatar (Base UI and Radix flavors compared)

- **Appearance/use:** Circular 24/32/40 px image with fallback initials/content and optional bottom-right presence dot; compound root/image/fallback/status parts compose into an overlapping group with optional `+N` chip.
- **Motion/trigger:** No animated presence; Base UI image adds a 200 ms opacity transition from the primitive's starting style, while Radix uses a static image class. Both use the same layout, sizes, fallback, status colors, and group logic.
- **API/dependencies:** Convenience API: optional `src`, `alt`, `fallback`, `size`, `status`; compound exports support root/image/fallback/group/overflow/status. Shared types are identical. Base file imports `@base-ui/react/avatar`; Radix file imports `radix-ui` Avatar.
- **Flavor difference:** Source behavior is otherwise near-identical; Base UI adds load/start opacity fade and `motion-reduce:transition-none`. Choose Base for a subtle image arrival; Radix for no fade. Both respect the user's stated polished library assumptions but this difference is from class/source inspection.
- **Limits:** Convenience component renders fallback even without `src` (empty unless supplied). Group max is count-based over direct children. Status is an accessible image label; do not rely on color alone to convey presence.
- **Flozio fit:** Team member and assignee identity in task/detail surfaces. Use actual names in `alt` and meaningful group labels.

## badge and StatusDot

- **Appearance/use:** Static compact pill in default/secondary/outline/destructive/success/warning treatment, sizes sm/md; same file exports a status dot in sm/md/lg and online/offline/busy/away colors.
- **Motion/trigger:** Badge itself only transitions colors. StatusDot pulses outward (opacity fade and scale 1→1.85) only when `pulse=true`, status is online, not reduced-motion, and in viewport; loop pauses offscreen via shared helper.
- **API/dependencies:** Badge accepts span props/children plus `size='md'`, `variant='default'`; StatusDot takes `status='online'`, `size='md'`, `pulse=false`, class. Uses Motion and shared loop/in-view utilities.
- **Limits:** Badge is intentionally noninteractive. StatusDot outputs a role=status label for the state; only online gets a pulse. Ensure the text or accessible context conveys status when color/pulse is insufficient.
- **Flozio fit:** Labels for workflow state and presence markers for assignees; map colors to real states, not decorative metrics.

## blur-out-up

- **Appearance/use:** String split into words; each word arrives clean from 6 px blur and 10 px below, with its whitespace preserved. The outer span exposes the complete string as its accessible label while animated word spans are hidden from assistive tech.
- **Motion/trigger:** 560 ms per word, 28 ms stagger by default, optional start delay; can wait for in-view once. Reduced motion renders without blur/offset and no stagger.
- **API/dependencies:** String `children`; optional `delay=0` and `stagger=28` in ms, `triggerOnView=false`, class. Uses Motion `useInView`.
- **Limits:** String-only; spacing is split on literal spaces, and words use positional keys. A long paragraph creates a long stagger; best for short copy.
- **Flozio fit:** One short heading phrase with gentle entrance, not paragraphs or dense operational copy.

## bottom-up-letters

- **Appearance/use:** String rendered character by character; each glyph rises from 46 px below with opacity, creating a pronounced staircase. Accessible name is the whole original string; visual glyphs are hidden from AT.
- **Motion/trigger:** 400 ms per character, 88 ms stagger by default; optional delay and one-shot in-view trigger. Reduced motion sets static full opacity. Uses `Array.from`, so iteration is by Unicode code point.
- **API/dependencies:** String `children`; optional delay/stagger in ms, `triggerOnView=false`, class. Uses Motion `useInView`.
- **Limits:** The default 88 ms stagger makes longer phrases take a long time to settle; authored for short, large words. Whitespace uses NBSP to hold glyph spacing.
- **Flozio fit:** A single launch headline word where theatrical motion is intentional; avoid on routine product labels.

## Checkbox (Base UI and Radix flavors compared)

- **Shared behavior:** Same public controlled/uncontrolled props, indeterminate state, required/disabled/form values, accessible naming, animated check or dash path, reduced-motion behavior, and visual styling. Both derive a checkmark or horizontal bar from the state and use the shared spring.
- **Flavor difference:** Base uses Base UI native button rendering (nativeButton, render) and data-checked/data-indeterminate selectors; Radix uses its Root/Indicator with data-state selectors, sets explicit aria-checked, and guards an indeterminate callback state. The Motion mark design itself is equivalent. Choose the underlying primitive based on the project registry style.
- **Limits:** Both accept checked but also update internal state on change; visual value still follows the controlled prop. Caller should supply a visible label or aria-label/aria-labelledby.

## Switch (Base UI and Radix flavors compared)

- **Shared behavior:** Same checked/defaultChecked, disabled, form, accessible name, callback, fixed 36×20-ish track and 16 px thumb. Thumb translates between on/off positions with the shared spring; reduced motion makes it immediate. State colors are the same.
- **Flavor difference:** Base uses nativeButton, render, and Base UI Thumb render composition; Radix uses Root plus Thumb asChild. Public API and visual motion are otherwise equivalent in source.
- **Limits:** Controlled usage requires parent updates; neither source adds visible on/off text. As with all switches, pair with a label describing the setting.

## Smooth Button (Base UI and Radix flavors compared)

- **Appearance/use:** Compact design-system button with independent appearance, color, shape, and size axes. Appearance includes solid/soft/outline/ghost/link/candy plus legacy default/secondary/destructive; color supports accent/neutral/destructive/blue/amber/green; shape default/pill/square; sizes default, xs/sm/lg, and three icon sizes. Small touch sizes add a coarse-pointer hit-area pseudo-element. Optional leading/trailing content and a width-morphing spinner are supported.
- **Motion/trigger:** CSS press scales to .97 with 150 ms state transitions. Loading inserts an SVG spinner and springs its reserved width; reduced motion removes the width transition. Optional Safari force-press reaches .94 on WebKit force events. Spinner itself has CSS animate-spin and is not explicitly disabled by reduced-motion classes.
- **API:** Standard button attrs; `variant`, `color`, `shape`, `size`, `loading`, `prefix`, `suffix`, `forcePress`, `asChild`, class, ref, children. Real buttons default to type=button and become disabled/aria-busy while loading.
- **Flavor difference:** The style matrix and regular-button behavior match. Base `asChild` uses `cloneElement`, merging refs/classes onto one valid child and returns null if invalid. Radix flavor uses `@radix-ui/react-slot`. In both flavors the asChild path does not inject loading spinner, loading-disabled state, aria-busy, or the button's default type; children must carry suitable semantics and receive the intended props.
- **Limits:** `asChild` is a single-child composition contract; using it with an anchor retains link semantics and must be intentional. Force-press is Safari-specific. On touch, small variants stay visually small but their coarse-pointer pseudo-element enlarges the hit box.
- **Flozio fit:** Core actions across app UI; reserve candy or accent for primary actions, use the loading state only while the consumer operation is actually pending.

## Breadcrumb

- **Appearance/use:** Wrapping inline navigation list with chevron separators (or custom separator); the final item is plain current-page text marked aria-current=page. Earlier items link only when `href` is supplied.
- **Motion/trigger:** Items enter from 4 px left with opacity and a 40 ms per-item spring stagger; reduced motion makes them immediate.
- **API/dependencies:** Required ordered `items: {label:ReactNode,href?}[]`; optional separator and class. Uses Motion, Lucide ChevronRight, and shared `cn`.
- **Limits:** No truncation/collapse strategy for deeply nested paths; it wraps. String labels are used as keys, so duplicate labels collide; nonstrings use index keys. A non-final item without href is plain text, not focusable.
- **Flozio fit:** Task/project hierarchy navigation in detail pages, with real route links and a concise path.

## Pagination

- **Appearance/use:** Previous/next buttons plus page numbers and ellipses; active page has a shared layout indicator. “Previous”/“Next” text hides below `sm`, while aria-labels remain.
- **Motion/trigger:** Number/ellipsis items enter with small y/opacity stagger; active indicator springs between pages. Reduced motion removes those moves.
- **API/dependencies:** Required 1-based `page`, `totalPages`, `onPageChange`; `siblings=1`, class. Uses local page-range logic, SmoothButton, Motion, Lucide arrows, and `useId`.
- **Limits:** Caller must provide valid page bounds and update the controlled page. No keyboard-roving custom behavior is added; controls are buttons. Very low/negative sibling counts are not validated.
- **Flozio fit:** Paginated task tables or history lists when server/client data genuinely spans pages; retain the small-screen icon-only layout.

## Toggle (Base UI and Radix flavors compared)

- **Appearance/use:** Single compact toggle button changes from muted secondary to surfaced/foreground with border and shadow while pressed. Coarse-pointer CSS increases the hit area to at least 40×40 px.
- **Motion/trigger:** Shared spring on button, press scale on pointer down; reduced motion removes press animation. No extra state animation beyond styles.
- **API:** `pressed`/`defaultPressed`, `onPressedChange`, `disabled`, `value`, `aria-label`, children, class.
- **Flavor difference:** Base UI uses its Toggle root with `render` pointing at a MotionButton and `data-pressed` selectors. Radix uses Root `asChild` with a nested MotionButton and `data-[state=on]` selectors. Both expose the same props/visual state, though DOM composition and state attribute names follow each headless primitive.
- **Limits:** Must be named visibly or with `aria-label`; value is for group association, not visible text. Use a switch instead when the action is an on/off setting that takes effect immediately.
- **Flozio fit:** View-mode, filter, or toolbar toggle; use clear labels/icons and only where pressed state is meaningful.

## breakpoint-indicator

- **Appearance/use:** Small fixed/absolute developer overlay showing named breakpoint and viewport dimensions, with optional progress ruler and pixels to the next breakpoint.
- **Motion/trigger:** ResizeObserver measures document viewport, RAF-coalesced; active label transitions upward. Cmd+B or Ctrl+B toggles visibility. Visibility persists in localStorage. Reduced motion makes label change immediate.
- **API/dependencies:** Optional breakpoints (defaults sm 640, md 768, lg 1024, xl 1280, 2xl 1536), enabled (development by default), fixed, hotkey='b', position, showRuler, showSize, class. Uses browser storage, ResizeObserver, Motion, and React.
- **Limits:** Global hotkey can conflict with the host application and is not suppressed for editable fields. SSR begins at width 0 until mounted. Intended for development, not customer UI; document-element dimensions differ from visual viewport under mobile browser chrome.
- **Flozio fit:** Internal design QA overlay only.

## button-copy

- **Appearance/use:** 44 px minimum circular outline button cycles from copy icon to loading spinner to check, with an error accessible label on rejection.
- **Motion/trigger:** `onCopy` is awaited, then success begins after `loadingDuration` (1 s default) and resets after an additional `duration` (2 s default). Icon swaps with blur/vertical travel; reduced motion removes it. Timers clear on unmount and request IDs ignore stale completions.
- **API/dependencies:** Optional `onCopy` async/sync callback, custom idle/loading/success icons, `duration`, `loadingDuration`, disabled, class. Uses SmoothButton, Motion, Lucide icons.
- **Limits:** It does not write to clipboard itself; without a callback it still reports success. Error state has idle icon and no automatic reset except another click. Loading spinner includes a reduced-motion CSS override. Caller should copy the intended content and handle feedback accurately.
- **Flozio fit:** Copy generated IDs, links, code, or report text once wired to a real clipboard action.

## card-swipe-deck

- **Appearance/use:** 340×480 px portrait card stack (max-width 100%) with three visible cards by default and one extra mounted for depth; swipe stamps and green/red washes reveal direction.
- **Motion/trigger:** Horizontal drag rotates around a pivot below the card; vertical drag is limited to ±90 px. A swipe commits beyond 110 px or 450 px/s; card throws offscreen in 340 ms and next cards advance. Below threshold it springs back. Reduced motion removes throw travel and removes a committed card immediately. ArrowLeft rejects; ArrowRight/Enter accepts. Imperative ref exposes reset/swipeLeft/swipeRight.
- **API/dependencies:** `items:{id,content}[]`; optional labels, `onSwipe(id,direction)`, `onEmpty`, disabled, threshold, rotationFactor, stackOffset, stackSize, ref. Includes an aria-live remaining count. Uses Motion drag/motion values and React.
- **Limits:** `onEmpty` fires at commit time, before any animated exit completes. Removed IDs are internal and persist if the same IDs appear in new props; reset is needed to restore. Role=application captures arrow/Enter keys when focused; users need clear instructions and alternatives. Card dimensions remain tall on small screens though width shrinks.
- **Flozio fit:** Triage/review queue only when swipe direction maps to explicit accept/reject actions; provide visible controls/instructions and persist decisions.

## chroma-blur-transition

- **Appearance/use:** Content wrapper whose WebGL shader paints a noisy colored chromatic curtain across the frame; swaps content at 50% then fades the curtain out.
- **Motion/trigger:** Begins on `transitionKey` change; 1040 ms default ease-out progress plus 90 ms fade. Canvas renders continuously after WebGL setup, even between transitions. Reduced motion changes content immediately. If WebGL setup fails, content swaps directly and `onRest` is called.
- **API/dependencies:** Required `children`, `transitionKey`; optional `duration` (ms), `onRest`, `className`. Uses raw WebGL, React, requestAnimationFrame, Motion reduced-motion hook.
- **Limits:** GPU-heavy visual transition, no visibility pause; no actual image/content blur despite name (shader builds a chromatic/noise curtain). Duration only controls the wipe. No browser live check performed.
- **Flozio fit:** Major content replacement in a product preview; use sparingly, with direct swap as fallback.

## clip-corners-button

- **Appearance/use:** Bold dark monospaced button with four small contrasting corner triangles. Fine-pointer hover pulls the triangles inward by 4 px; touch and reduced-motion users get a static treatment.
- **Motion/trigger:** Spring over 200 ms on hover; uses a live `(hover:hover) and (pointer:fine)` media query. The button action itself is a normal click.
- **API/dependencies:** Required children; optional `onClick`, class. Uses SmoothButton and Motion.
- **Limits:** Does not expose the broader SmoothButton props/variants. SVG corner marks have titles/labels even though they are decorative, which may be announced redundantly. No keyboard-specific hover effect, appropriately.
- **Flozio fit:** Distinctive CTA for a playful/demo context; visually louder than default product actions.

## content-skeleton

- **Appearance/use:** With children, keeps their geometry via an invisible copy and overlays a rounded muted pulse; without children, renders a basic rounded skeleton block. When loading becomes false and children exist, returns the actual children.
- **Motion/trigger:** Tailwind `animate-pulse`; no Motion hook or explicit reduced-motion class. Loading is boolean, default true.
- **API/dependencies:** Optional children, `loading`, class. Uses shared `cn` only.
- **Limits:** `loading=false` without children still renders a skeleton block. CSS pulse is not explicitly disabled for reduced motion. Children are retained in layout but invisible during loading.
- **Flozio fit:** Placeholder for known content dimensions; pair with a real loading state and avoid using it when content shape is unknown.

## contribution-graph

- **Appearance/use:** 53-week, 7-day contribution grid in a horizontally scrollable table, month labels, weekday labels, five intensity colors, optional legend, and hover tooltip with date/count.
- **Motion/trigger:** Tooltip appears near pointer with opacity/scale; reduced motion removes its scale/entry movement. There is no animation of cells themselves.
- **API/dependencies:** Optional `data:{date,count,level}[]` (defaults empty), `year` (current year), `showLegend=true`, `showTooltips=true`, class. Uses Motion and React memoization.
- **Limits:** Data level is assumed 0–4, and dates are string-matched to generated ISO dates. Cells are hover/title targets, not keyboard-focusable; tooltip is pointer-positioned without viewport-edge clamping. This is an activity density visualization, not proof of productivity.
- **Flozio fit:** Historical task/activity cadence only when real counts exist; label the metric clearly and avoid GitHub-like contribution framing if it misstates work.

## count-badge

- **Appearance/use:** Dot, numeric count, or colored presence state badge positioned at one of four corners of optional child content; count caps to `max+` (99+ by default), optionally shows zero.
- **Motion/trigger:** Badge enters/exits with scale/opacity spring; count change slides numbers according to increment/decrement direction. Optional ping pulse is disabled when reduced motion is preferred.
- **API/dependencies:** `variant='dot'|'count'|'status'` (dot default), `count=0`, `max=99`, `showZero=false`, `status='online'`, `ping=false`, position top-right, children, class. Uses Motion and React state/effect/ref.
- **Limits:** No accessible label/value is applied to the badge; callers must provide surrounding accessible context. Ping uses CSS animation only when reduced motion is false. Without children, inserts an empty 16×16 anchor box. Count/max are not validated.
- **Flozio fit:** Unread count or presence indicator only when the count/state is real and exposed accessibly to assistive tech.

## country-picker

- **Appearance/use:** Trigger opens a portaled modal with backdrop, search combobox, grouped/recent country options, flag emoji/code, name and optional dial code. Search matches normalized name, 2-letter code, or dial code; flat lists virtualize above 50 rows.
- **Motion/trigger:** Backdrop/dialog fade and spring in; reduced motion removes scale/vertical movement. Search auto-focuses after 100 ms; Escape/close button/backdrop closes and restores prior focus. Arrow keys, Home/End, Enter navigate/select; Tab is manually trapped.
- **API/dependencies:** Required countries (`code`,`name`, optional dialCode/flag/group), controlled open and callbacks, required `onOpenChange` and `onValueChange`; optional `value`, trigger, recent codes, `groupBy`, placeholder, emptyMessage, class. Uses portal, SmoothButton, Motion, Lucide.
- **Limits:** Country set is caller-provided. Grouped mode can display a country both in the recent section and its group. Focus trap queries buttons/links/inputs but is not a full dialog primitive; background inert/scroll lock are not implemented. Selected value is not reflected in default trigger text. Virtualization assumes fixed 40 px rows; grouped rows disable it.
- **Flozio fit:** Country/phone dialing selection in a real profile or onboarding flow; provide authoritative country data and sensible recent ordering.

## cursor-follow

- **Appearance/use:** Hides the system cursor within a 300 px-min-height wrapper and draws a fixed 16 px brand dot that expands to a 40 px text pill when the hovered/focused target has `data-cursor-text`.
- **Motion/trigger:** Position follows a cursor hook with damped springs; pill width is measured before display. Text transitions with blur/opacity. Reduced motion uses direct position/shape updates, though the wrapper still hides the native cursor.
- **API/dependencies:** Required children; optional class. Targets opt in by setting `data-cursor-text`. Uses internal `useCursorPosition`, Motion values/springs, React.
- **Limits:** Mouse-centric, role=application, global-style cursor hiding; poor fit for touch, ordinary links/forms, or dense UI. Hover transitions across nested elements may clear/reapply label. Focus provides a label but pointer-shaped overlay remains a visual cursor; don't remove native focus indicators.
- **Flozio fit:** Isolated portfolio/demo panel only, not normal Flozio product controls.

## cursor-image-trail

- **Appearance/use:** Reuses a fixed image element pool to leave a sequence of rounded images behind a fine-pointer cursor as it moves through a container.
- **Motion/trigger:** Spawns one image each 90 px by default; speed affects scale and lifetime, rotation is randomized. Each image fades/scales in over first 25%, stays visible, then fades/scales slightly out over last 35%. Effect is disabled for touch, reduced motion, or empty images.
- **API/dependencies:** Required children and `images:{src,alt}[]`; defaults `poolSize=12`, `distance=90`, `lifetime=700ms`, `rotate=12deg`, `velocityScale=.5`, `imageSize=96`; optional class. Uses pointer events, RAF, imperative image styles, and Motion preference hook.
- **Limits:** RAF continues while enabled even when pointer is outside/offscreen. Image list identity changes reset the effect; stable memoized arrays avoid restarts. Pool slots cycle and can overwrite a still-visible trail image. Overlay is aria-hidden; images are decorative regardless of alt. Touch has no effect.
- **Flozio fit:** Editorial showcase/gallery flourish, not a task/product interaction.

## depth-parallax-words

- **Appearance/use:** String split into words and revealed with mild blur, opacity, 0.92 scale, and 18 px upward travel; word spaces are preserved and full text is exposed via an accessible label.
- **Motion/trigger:** 700 ms per word, 70 ms stagger by default, optional delay and one-shot in-view start; reduced motion renders static text.
- **API/dependencies:** String children; optional `delay=0`, `stagger=70` in ms, `triggerOnView=false`, class. Uses Motion `useInView`.
- **Limits:** String-only, positional keys, literal-space splitting, longer copy creates drawn-out entrances. Use for brief headings.
- **Flozio fit:** Short headline emphasis where mild depth supports the message; avoid dense operational text.

## coverflow-carousel

- **Appearance/use:** Fixed 280×220 px cards positioned in a 3D coverflow, up to three neighbors per side, with perspective, Y rotation, depth, scale reduction, and next/previous controls. Supports image or custom content.
- **Motion/trigger:** Click controls, focused ArrowLeft/Right, or horizontal drag; swipe commits at 80 px or 500 px/s. Optional autoplay every 4 seconds, paused on hover/focus and while the document is hidden; autoplay is also disabled for reduced motion. Cards spring between positions.
- **API/dependencies:** Required `items:{id,image?,alt?,content?}[]`; optional controlled `index`/`onIndexChange`, `loop`, `inverted`, `depth=180`, `rotation=45`, `spacing=220`, `scaleStep=.15`, `autoplay=false`, delay=4000, class. Uses SmoothButton and Motion.
- **Limits:** Empty item arrays are not guarded (loop modulo zero / indices can become invalid). Fixed stage/card height and width may be tight on narrow screens. Only active card is aria-visible; interactive custom content in hidden neighbors would be aria-hidden. Controlled mode needs parent updates.
- **Flozio fit:** Visual project/report gallery when spatial depth aids browsing; for ordinary data lists, a flat carousel is clearer.

## Flavor tracking

The manifest/repository crosswalk found separate Radix files for several primitives, including Accordion, Checkbox, Collapsible, Dialog, Dropdown Menu, Menubar, Navigation Menu, Number Field, OTP Field, Popover, Preview Card, Progress, Radio Group, Scroll Area, Select, Separator, Slider, Smooth Button, Switch, Tabs, Toggle, Toggle Group, Toolbar, and Tooltip. Their file hashes are in `catalog.json`. Presence does not establish equivalent behavior; flavor-by-flavor comparison is pending. The catalog also records Base UI as the primary published implementation where no Radix twin is identified.

## Additional source reviews

### digit-roll

- **Appearance/use:** Compact numeric spinbutton with an overlaid real text input and a visually rendered tabular digit strip. Changed digits roll vertically in the direction of the value change; punctuation, sign, prefix, and suffix cross-fade. Optional plus/minus buttons sit inside the right edge.
- **Motion/trigger:** Value changes animate changed digit slots with a short spring; invalid text shakes the field. Horizontal pointer movement scrubs after a 4 px threshold, with one step per 8 px. `prefers-reduced-motion` makes digit/prefix changes immediate and suppresses the invalid shake.
- **API/dependencies:** Controlled or uncontrolled `value/defaultValue`; `step=1`, `min/max` unbounded, `precision`, `Intl.NumberFormatOptions`, prefix/suffix, `scrub=true`, `stepper=false`, `clampOnBlur=true`, disabled, label, and callback. Motion, lucide-react, SmoothButton.
- **Limits:** Parser strips every character except digits, dot, and minus, so locale decimal/group separators may be misinterpreted despite Intl display formatting; custom format can therefore fail round-tripping. Pointer scrub begins on input pointer-down and captures after threshold. Caller must keep controlled value in sync. Errors are signaled with `aria-invalid` but no associated error description. Fixed-height field can crowd long formatted values.
- **Flozio fit:** Quantity, billing amount, or compact settings controls where tactile adjustment is useful; avoid financial entry when locale parsing assumptions are not addressed.

### toggle-group (Base UI and Radix UI flavors)

- **Shared appearance/use:** Segmented control with a muted rounded container, small gap, and Toggle-based items; selected items gain background, foreground text, and a subtle shadow. Vertical orientation stacks the items.
- **Base UI flavor:** Uses Base UI `ToggleGroup`, derives `multiple` from the native prop or `type="multiple"`, and lets the headless primitive handle value, orientation, disabled state, and keyboard behavior. Items compose the library Toggle.
- **Radix flavor:** Adapts the same public `type="single" | "multiple"` and array-shaped values to Radix's scalar single-value API. Single selection converts `string[]` to first string and back; multiple stays an array. Items use Radix roving focus and Motion button tap feedback.
- **Motion/accessibility:** Radix item has press-scale feedback suppressed under reduced motion. Base motion depends on SmoothUI Toggle implementation; its root/item semantics come from Base UI. Both are intended as one coherent keyboard-navigable selection group.
- **Limits/differences:** Radix single mode discards additional values and maps empty to `[]`; controlled callback must update the value. Base supports the primitive's native `multiple` prop while the wrapper's `type` is a convenience. Base items inherit Toggle semantics/animation; Radix builds styling and press motion directly. Both flavors require unique item values and sensible labels for icon-only items.
- **Flozio fit:** Compact view-mode or formatting choices (for example list/grid, date range, or chart interval); avoid using as a substitute for navigation or a multi-step workflow.

### ai-message

- **Appearance/use:** Mirrored assistant/user message rows with optional avatar, tinted rounded bubble or bare assistant content, timestamp, and action row. Copy/retry/assistant vote actions are always mounted but CSS-revealed on hover or focus-within, preventing row-height shifts.
- **Motion/trigger:** Actions slide/scale/fade over 200 ms with a 30 ms stagger; copy icon pops. Reduced-motion media CSS removes the transitions and pop.
- **API/dependencies:** `from`, `children`, avatar, `bubble`, `copyText`, retry/vote callbacks, timestamp, class; SmoothButton, lucide icons.
- **Limits:** Copy requires Clipboard API and swallows failure; vote state is local and only last selected vote shows pressed, while callback is invoked on every click. Per-instance inline style injects shared CSS. Copy control is always in tab order while visually hidden until focus enters the root.
- **Flozio fit:** Assistant conversation and user feedback thread; use `bubble={false}` around rich assistant cards to avoid nested surfaces.

### ai-prompt-input

- **Appearance/use:** Rounded chat composer with auto-growing textarea, optional removable attachment chips, toolbar slot, delayed character counter, and send/stop control.
- **Motion/trigger:** Grows to eight rows via layout spring; chips and counter enter/exit; send arrow swaps with stop square when state becomes streaming. Reduced motion disables layout/chip/icon transitions.
- **API/dependencies:** Controlled/uncontrolled text, `onSubmit`, `onStop`, `onValueChange`, attachment list and callbacks, maxLength, disabled, state, placeholder, children. SmoothButton, Motion, lucide.
- **Limits:** `maxLength` is informational only; it does not set textarea maxLength or block submit. Uncontrolled submit clears even if no `onSubmit` callback exists. `aria-label` is optional, leaving placeholder as the only accessible name otherwise. Attach callback delegates file picking entirely to caller.
- **Flozio fit:** Assistant/chat composer with upload integration supplied by the application; enforce limits and provide a label at integration.

### ai-reasoning

- **Appearance/use:** Disclosure row with chevron, �Thinking�/�Thought for Ns� summary and indented left-rule reasoning content. Starts open while streaming unless `defaultOpen` overrides.
- **Motion/trigger:** Active summary shimmers only during streaming; disclosure expands/collapses with height spring and opacity; after streaming finishes, auto-collapses after 600 ms unless disabled or the user has manually toggled it. Reduced motion suppresses shimmer and makes transitions instant.
- **API/dependencies:** Required children; `isStreaming=false`, `collapseWhenDone=true`, optional `defaultOpen`, `duration`, class; Motion and Chevron icon.
- **Limits:** The first `isStreaming=true` effect starts timing; if mounted already streaming, effect runs and starts. Manual toggle permanently opts out of future automatic open/collapse for this mounted instance. `defaultOpen` is initial only. Summary/content has no explicit live-region semantics.
- **Flozio fit:** Collapsible progress explanation or process trace, with actual product trace content provided externally.

### ai-response

- **Appearance/use:** Plain paragraph of streamed words, small blur/fade/up entrance for newly appended word tokens, inline `[n]` citation pills, and an inline caret after the final glyph while streaming.
- **Motion/trigger:** Animates newly appearing tokens only; citations spring in, caret pulses. Reduced motion makes words and citations immediate and stops caret blinking.
- **API/dependencies:** Required `text`; optional citation map `{id,index,title,url?}`, `isStreaming=false`, class. Motion.
- **Limits:** Tokenizer only recognizes numeric `[n]` markers; missing citation remains literal text. Existing token count is the boundary, so editing earlier text or changing tokenization while appending can misclassify which portions are new. Paragraph semantics remain static rather than live-announcing each token. Links open new tabs.
- **Flozio fit:** Assistant answer with numbered supporting sources; ensure upstream stream appends monotonically and citations map to real sources.

### ai-sources

- **Appearance/use:** Collapsed disclosure with up to three overlapping circular favicons plus `+n`; hover/focus fans them slightly. Open state expands into linked rows with title, snippet or hostname, and icon. Caller supplies actual mark nodes; fallback is neutral globe.
- **Motion/trigger:** Hover/focus fan, chevron turn, height/opacity expansion, staggered rows, and shared layout IDs make each favicon travel into its row. Reduced motion disables fan and staggers and makes transitions instant.
- **API/dependencies:** `sources:{id,title,url,snippet?,favicon?}[]`, `defaultOpen=false`, label, class; Motion, lucide.
- **Limits:** Duplicate IDs collide as React keys/layout IDs. Invalid URLs fall back to their raw string as host text but remain anchor hrefs. `defaultOpen` is initial only; open state is uncontrolled. External targets use noopener/noreferrer.
- **Flozio fit:** Expandable evidence/provenance list below an assistant answer or generated report.

### ai-suggestions

- **Appearance/use:** Optional small uppercase label and wrapped outline pill buttons; suggestion entries are equal-weight alternatives.
- **Motion/trigger:** Initial and changed chips spring/fade/scale with center-out stagger; layout reflows; reduced motion removes stagger/layout/press effects.
- **API/dependencies:** `suggestions:{id,label}[]`, optional label, selection callback and class; SmoothButton, Motion.
- **Limits:** IDs must be unique. Empty list leaves the optional label only. Component invokes callback but does not fill or submit a composer itself.
- **Flozio fit:** Empty-state prompt starters and answer follow-ups; wire selection to draft text rather than immediate send where editing is needed.

### ai-task-list

- **Appearance/use:** Bordered plan panel with derived done/total count, status box, task label, optional note, and one-level indented subtasks. Done rows dim/settle; running row gets a traveling underline; done/failed marks draw.
- **Motion/trigger:** Status changes animate with short spring; underline loops only for running tasks; SVG check/cross draw via CSS; reduced motion disables travel and row shift and displays marks immediately.
- **API/dependencies:** `tasks:{id,label,status,note?,children?}[]`, status pending/running/done/failed, optional label and class. Motion.
- **Limits:** Count recursively flattens arbitrary depth but rendering only emits top-level tasks and one child level, so deeper descendants inflate the count without appearing. Duplicate IDs collide. No explicit status live-region semantics; status is mainly mark/color. Inline style/keyframes repeat per instance.
- **Flozio fit:** Visible checklist for an actual multi-step workflow, but integration should cap/validate nesting or align rendered and counted depth.

### ai-tool-call

- **Appearance/use:** Compact monospace tool-name row with a single status ring, optional summary, and expandable arguments/result. Detail area shows labeled, horizontally scrollable content.
- **Motion/trigger:** Pending ring breathes; running ring opens and spins; success draws green check, error draws red cross. Disclosure rotates and expands with height spring. Reduced motion stops the loops and completes transitions/marks.
- **API/dependencies:** Required name; status pending/running/success/error; optional args/result ReactNodes, summary, defaultOpen and class. Motion, Chevron icon.
- **Limits:** Disclosure disabled without args/result; status text is screen-reader-only but no explicit live announcement. `defaultOpen` is initial only. Arguments/results are trusted rendered ReactNodes and not formatted/escaped by this component.
- **Flozio fit:** Read-only execution trace in an assistant workflow, with caller-supplied safe/legible argument and result renderers.

### ai-orb-face

- **Appearance/use:** Animated assistant character: rounded eyes over the SmoothUI shader orb, with nine preset expressions (alert, content, cross, deadpan, doubtful, focused, neutral, surprised, wink) or custom eye-shape data. AI states map to expressions; optional aria-label exposes a single SVG image label.
- **Motion/trigger:** Pointer gaze uses spring-following pupils (disabled while thinking, on error, when gaze=false, or for reduced motion); idle/listening/etc blink every 3.2�5.8 seconds with occasional double blink. Thinking makes periodic upward saccades. Listening scales/lifts body from amplitude; done hops; error performs one wobble while spiral eyes spin continuously. Reduced motion disables blinks, gaze, saccades, hop, wobble, and spiral rotation.
- **API/dependencies:** state, optional `AIAmplitude`, `gaze=true`, size 128, color overrides, aria-label, named or custom expression. Motion, shared ai-core, SmoothUI Orb.
- **Limits:** Docs say error face recovers on its own, but implementation keeps `state="error"` expression and spiral eyes until caller changes state. Custom expression alters drawn eyes but state still controls body animation and error/done eye branch. `aria-label` is optional; absent means decorative/hidden. One window pointer listener per instance can scale poorly in dense grids (example disables gaze for grid). Shader context has a painted CSS fallback, but it is still a WebGL-backed effect when available. Audio amplitude is bucketed to 0.25 increments for interior modulation.
- **Flozio fit:** Branded assistant presence indicator with explicit textual label when it communicates state; avoid dozens of gaze-following instances or relying on expression alone for status.

### dither-chart

- **Appearance/use:** Eight ordered-dither Canvas2D charts (line, grouped bar, bubbles, donut, funnel, gauge, heatmap, stacked) rendered as chunky Bayer-dot patterns. One common series/point shape; dimensions, matrix order, pixel size, palette, caption, label, animation controls.
- **Motion/trigger:** 900 ms eased draw-in begins when the canvas intersects viewport; pauses offscreen and resumes progress on re-entry. `animate=false` or reduced motion paints final state immediately. Draw uses requestAnimationFrame only for the entrance.
- **API/dependencies:** data is series arrays with values, optional labels/colors; default line/320x180/pixelSize 3/matrix 4. Motion hook, Canvas2D.
- **Limits:** No canvas fallback if 2D context is unavailable. Fixed pixel dimensions and no ResizeObserver/responsive scaling. Canvas is hidden from AT and a long sr-only summary lists all values; large datasets create verbose alternatives. Donut/gauge/funnel use only first series; negative values and invalid dimensions are not normalized. Zero/negative pixelSize or dimensions are not guarded.
- **Flozio fit:** Stylized static report/marketing chart when the retro texture supports the story; use a conventional chart for dense or decision-critical data.

### dither-image

- **Appearance/use:** Original image remains as accessible/fallback `<img>`; an overlaid pixelated canvas replaces its visible appearance after successful quantization. Bayer, Atkinson, Floyd�Steinberg error diffusion, or threshold; 2�8 tone levels and CSS color ramp.
- **Motion/trigger:** One-time Canvas2D processing on image load. Optional 600 ms top-to-bottom clipping reveal begins near viewport; observer disconnects after first intersection. Reduced motion bypasses reveal and shows final render immediately.
- **API/dependencies:** Required src/alt; width 480, height 320, pixelSize 4, levels 2, algorithm bayer, optional palette/progressive/class. Motion and Canvas2D.
- **Limits:** Canvas read requires source CORS permission; failures intentionally leave original image visible. Fixed dimensions/object-cover crop; no resize observer. Pixelation/processing is synchronous on main thread for each prop/source change. Canvas cannot use arbitrary theme color tokens unless CSS can parse them; palette strings are joined/split on `|`, so that delimiter is unsafe inside a color value.
- **Flozio fit:** Decorative hero/editorial imagery with a retro brand treatment, never a replacement for meaningful data visualization; retain useful alt text.

### dock

- **Appearance/use:** macOS-like horizontal or vertical app dock in a frosted rounded bar. Cursor creates a raised-cosine magnification wave, each tile pushes neighbors by the integrated scale, tooltip follows the active tile, active apps get a dot, and selection bounces.
- **Motion/trigger:** Fine-pointer hover and keyboard focus magnetically magnify via springs. Enter/Space invoke item action and launch bounce. Reduced motion disables magnification/bounce and makes tooltip transitions instant.
- **API/dependencies:** Items `{id,label,icon,href?,onSelect?,active?}`; 48 px base, 10 px gap, 1.55 magnification, 174 px influence, optional orientation/showLabels. Motion.
- **Limits:** `href` anchors still receive an `onClick` handler which may call `onSelect`; no `preventDefault`. Roving focus wraps. Empty items render empty nav/toolbar. Intrinsic layout reserves a substantial influence halo; many items may overflow parent. Callbacks, URLs, icon rendering are caller-owned.
- **Flozio fit:** App/workspace switcher when destinations are a small stable set; a poor mobile primary-navigation pattern, and toolbars must not imply app-launch capability where none exists.

### dot-morph-button

- **Appearance/use:** Large text pill button with a brand-colored dot left of label; fine-pointer hover changes dot from 16x16 to 12x28, preserving pill ends.
- **Motion/trigger:** 250 ms spring on mouse enter/leave. Reduced motion or touch removes the morph; matchMedia changes are observed.
- **API/dependencies:** Required label, optional click callback/class; SmoothButton and Motion.
- **Limits:** Hover state is mouse-only (no focus morph), large 2xl text size, brand token expected. Callback optional means it can be an inert button if omitted.
- **Flozio fit:** Low-priority branded CTA flourish when label and space suit; standard button for core actions.

### drawing-cursor

- **Appearance/use:** Children wrapped in relative container; on fine-pointer devices a decorative canvas draws smooth, speed-tapered ink trails above content while passing clicks through. Supports blend mode, color, decay, clear-on-leave, pause, width/smoothing/taper and React 19 ref methods `clear`/`toDataURL`.
- **Motion/trigger:** Pointer movement/coalesced events append stroke samples; quadratic curves render/fade on continuous RAF, strokes break after 120 ms. ResizeObserver tracks size; DPR capped at 2. Entire canvas/listener setup omitted for reduced motion or coarse/touch input.
- **API/dependencies:** Optional children/class, lineWidth 3, decay 800 ms (0 persistent), color brand, smoothing .5, taper true, blend source-over, clearOnLeave true, paused false; Motion preference hook and Canvas2D.
- **Limits:** RAF keeps running even with no active ink until paused/unmounted. 40 strokes and 600 points per stroke are capped by dropping oldest data. Canvas is decorative and `toDataURL` returns an empty string if unavailable; pixel output can taint only if caller adds cross-origin canvas drawing (the component itself draws no external images). `clearOnLeave=false` preserves ink until decay or clear.
- **Flozio fit:** Isolated editor/whiteboard signature surface, not a page-wide cursor effect or ordinary product UI.

### duration-picker

- **Appearance/use:** Segmented hours/minutes/seconds group with padded odometer digits, colon separators and visible optional label. Controlled/uncontrolled seconds value; defaults 0, min 0, max 359999.
- **Motion/trigger:** Changed digit glyphs roll upward into place; reduced motion makes glyph swaps immediate. Each segment scrubs horizontally (6 px per step) and keyboard supports digits, arrows, Shift x10, PageUp/Down x5, Home/End, Left/Right focus movement.
- **API/dependencies:** Unit subset, min/max, step, scrub, disabled, label, value/defaultValue/onValueChange; exports `formatDuration`. Motion.
- **Limits:** Despite prop docs saying most-significant-first, `sortUnits` always canonicalizes hours/minutes/seconds. A timeout commits one digit after 600 ms; blur cancels the buffer but the digit was already applied. Each segment has `touchAction:none`, even if scrub is disabled. Custom min/max are enforced only on total, so segment bounds and totals may not align intuitively.
- **Flozio fit:** Scheduling, time-estimate, or duration settings where hours/minutes/seconds are the correct unit; not for clock time or date entry.

### dynamic-island

- **Appearance/use:** Black rounded pill animates between idle weather, ringing call, timer, notification, or music views. Five buttons beneath switch the demo view; idle reveals hardcoded 12�C on hover, ring and notification have sample labels, timer starts at 60 seconds, music controls change local play icon state. Custom ReactNode overrides exist only for idle/ring/timer.
- **Motion/trigger:** Pill uses layout spring and keyed content blur/opacity/scale entrance; transition bounce varies by view pair. Reduced motion sets pill layout instant and content opacity/scale direct. A CSS pulse on call dot remains.
- **API/dependencies:** optional view/onViewChange, idle/ring/timer content nodes, class; Motion and lucide. View union idle/ring/timer/notification/music.
- **Limits:** The timer starts an interval inside `useMemo`, which is a render-time side effect; returned cleanup is ignored and intervals leak. `onViewChange` with uncontrolled `view` prevents internal state updates, so clicking controls reports but does not switch. Notification/music have no content override. Documentation claims queueing, icons/actions and accessible announcements that source does not implement. Demo names/weather/status are hardcoded; controls only have raw view IDs as labels and no pressed state.
- **Flozio fit:** Prototype/demo of a compact status island; not production notification infrastructure without replacing defaults and fixing state/timer behavior.

### emboss-surface

- **Appearance/use:** Polymorphic surface builds emboss, deboss, plaster, or metal-stamp relief from paired light/shade shadows and optional SVG specular filter; preserves real child text/content. `as` selects element type. Defaults emboss, 2 px depth, 135� light, .5 softness, background token.
- **Motion/trigger:** Optional pointer-following light direction on fine-hover devices writes CSS vars on pointer move; shadow transitions 240 ms. Reduced motion or touch freezes the configured angle and removes transition.
- **API/dependencies:** children, `as`, color/depth/interactive/lightAngle/softness/variant/class; Motion preference hook, CSS color-mix and SVG filters.
- **Limits:** Polymorphic wrapper does not spread arbitrary element props or forward a ref, limiting real use as links/forms/headings with attributes. Softness/depth are not clamped; negative or extreme values can yield invalid/unexpected filter/shadows. Plaster relies on SVG filter support and can be costly. Light updates immediately at pointer rate despite transition only naming box-shadow.
- **Flozio fit:** One-off decorative branded heading or illustration surface; avoid relief on dense controls and keep contrast/readability independent of shadow.

### emoji-reaction

- **Appearance/use:** Controlled reaction bar with emoji pills, accessible count/pressed labels, odometer count, optional picker and particle burst. Selection is delegated entirely to parent; picker can toggle an existing emoji reaction or request a new emoji id.
- **Motion/trigger:** Reacted emoji pops, press scales, count rolls in direction of change, deterministic seeded burst ring/dots. Picker appears on hover/focus or button/arrow interaction, with delayed close to bridge pointer gap and roving keyboard focus. Reduced motion suppresses burst/pop/scale and makes count/menu changes instant.
- **API/dependencies:** reactions `{id,emoji,label,count?,reacted?}[]`; `onReact(id,next)`, allowMultiple=false, burst=true option/count=10, showPicker/defaultPickerOpen, pickerEmojis, size sm/md/lg. Motion and lucide.
- **Limits:** Parent must update count/reacted after callback. `allowMultiple=false` clears other reactions only through callback sequence; picker selecting untracked emoji passes emoji string as id and `true`. Default picker glyphs are fixed. Duplicate IDs collide. No portal positioning; popover may clip/overflow parent. Large count text depends on labels being concise.
- **Flozio fit:** Feedback/reaction affordance on shared reports or assistant messages where user response is useful; wire to persisted state and provide adequate popover space.

### expandable-cards

- **Appearance/use:** Horizontal snap-scrolling 200x300 image cards; selection animates one to 500 px wide and reveals a 300 px text/author pane at right. Overlay gradient, title, and apparent Play video control sit over the image.
- **Motion/trigger:** Width/layout and content blur/slide/fade transitions; click centers selected card in viewport. Reduced motion removes transition timing/blur.
- **API/dependencies:** Card `{id:number,title,image,content,author?}`; optional controlled selectedCard/onSelect, class names. Motion and lucide Play.
- **Limits:** Play button has no action (only a comment placeholder); docs claim card itself is keyboard navigable but actual clickable selection is title button only. Supplying `onSelect` without `selectedCard` prevents internal selection (callback branch does not set local state). Fixed 500 px expanded width is poor for narrow screens; `document.querySelector`/scrollIntoView searches globally instead of this instance. Images use title as alt even if decorative.
- **Flozio fit:** Editorial portfolio/story cards on wide layouts when detail reveals matter; not a compact mobile list or functional video gallery without implementation work.

### expandable-navbar

- **Appearance/use:** Rounded navigation bar with horizontal triggers and one downward-growing mega-menu panel. Panel swaps direction-aware as selection moves; measured height animates while panel content cross-fades/slides.
- **Motion/trigger:** Focus/pointer hover opens by default, click toggles; pointer leave schedules close after 200 ms. Escape, outside pointerdown and focus leaving close. Reduced motion disables spring/slide/blur.
- **API/dependencies:** Items `{id,label,panel}`, controlled `openId`/callback or internal state, openOnHover=true, closeDelay=200, width=640, class. SmoothButton and Motion.
- **Limits:** `panel` node is rendered twice concurrently (hidden measurement copy and visible copy), which duplicates IDs, effects, and data fetching in child trees. Fixed inline width default can overflow mobile. With `openOnHover=false`, focus does not open either because focus shares hover handler. Escape closes without restoring focus. Each trigger's `aria-controls` points to its visible panel ID while closed content is unmounted.
- **Flozio fit:** Desktop marketing mega-menu with simple/pure content; avoid stateful or ID-generating children until duplicate hidden rendering is removed; mobile needs a separate layout.

### exposure-slider

- **Appearance/use:** Camera-style exposure ticker: horizontally draggable notches fade/shorten away from a centered active notch, with optional circular positive/negative progress ring and number. Defaults -20..20 step 1 and starts at 0.
- **Motion/trigger:** Drag updates raw MotionValue and springs to nearest 13 px notch on pointerup. `onChange` fires during drag and once after snap. Reduced motion bypasses spring smoothing.
- **API/dependencies:** min/max/step/defaultValue/onChange/showIndicator/accentColor/class; Motion.
- **Limits:** Not controlled and has no keyboard semantics/role/accessible label; pointer-only. Global pointer listeners are removed only in pointerup, so unmount/pointercancel can leave listeners. `defaultValue` is initial only. No guards for step<=0, max<min, or fractional steps; callback rounds fractional values to integers. `isDragging` and container ref are unused.
- **Flozio fit:** Decorative numeric tuning control only after keyboard and accessible interaction are added; not an essential setting input as published.

### fade-through

- **Appearance/use:** Inline phrase rotator; old phrase fades/blurs upward, new phrase rises/clears in place. Defaults 2500 ms, 420 ms entrance, 260 ms exit.
- **Motion/trigger:** Interval advances phrase index; reduced motion stops the timer and leaves the current/first phrase static. `AnimatePresence mode=wait` serializes transitions.
- **API/dependencies:** Required phrases array; interval/class. Motion.
- **Limits:** Outer region is `aria-live=polite`, causing repeated unsolicited announcements. No pause or user control. Empty arrays render blank; shorter new phrase array can leave stale index until modulo timer tick. Rotating copy changes text/layout.
- **Flozio fit:** Optional short nonessential headline phrase in a stable hero; avoid claims, instructions, or text that users need time to read.

### favicon-search

- **Appearance/use:** Search input opens listbox with favicon, highlighted query text, title/description and optional staggered skeleton loading. Favicon uses supplied URL, Google S2 service fallback, then title initial. Results are supplied externally; no filtering/fetching.
- **Motion/trigger:** Focus opens, outside mousedown closes, arrows wrap active row, Enter selects, Escape closes; optional Ctrl/Cmd+K focuses globally. Result rows stagger and a shared layout highlight slides; reduced motion removes stagger/pulse/shared movement.
- **API/dependencies:** result `{id,title,url,description?,favicon?}[]`, controlled/uncontrolled query, callbacks, loading, labels, maxResults, hotkey/showShortcut. Motion, lucide, external Google favicon endpoint fallback.
- **Limits:** Each `role=option` wrapper contains a nested native button, which conflicts with listbox option semantics; active descendant targets wrapper. Global shortcut intercepts matching keys even in other text inputs/contenteditable. Escape/outside close do not restore focus. No result count announcement; only loading status is live. Third-party favicon fallback exposes queried domains to Google. Caller must filter results.
- **Flozio fit:** Search across projects/vendors/resources when result source and privacy expectations are explicit; customize fallback service for private records.

### figma-comment

- **Appearance/use:** Small 32 px avatar bubble expands into fixed-width comment card showing author, timestamp and message; default data/avatar come from shared SmoothUI demo fixtures/ImageKit.
- **Motion/trigger:** Click toggles; outside click closes. Container width/height spring, avatar shifts, content blur/fade delayed on open. Reduced motion applies dimensions directly and removes content transition.
- **API/dependencies:** author/avatar/message/timestamp/width/class and open-state callback; shared Avatar/data packages, Motion, local click-outside hook.
- **Limits:** Clickable `div` has no button role, focusability or keyboard path. Hidden measurement copy of comment text remains in DOM without aria-hidden while open content is duplicated, so AT can encounter duplicate copy. Measurement timers run only at mount, not when message/width changes. Default author/avatar and wording are demo data; not a functional threaded comment system.
- **Flozio fit:** Annotated design/mockup comment marker only after keyboard and hidden-content accessibility are addressed; replace demo data with real source.

### file-tree

- **Appearance/use:** Recursive nested rows with folder/file icons, optional custom icon/badge and guide lines; folder chevrons rotate, children height-collapse, selected item gets elevated surface.
- **Motion/trigger:** Click selects; folder click also expands. Keyboard arrows move visible tree focus, right expands/enters, left collapses/returns parent, Home/End and letter typeahead. Reduced motion removes height and chevron transitions. Collapsed subtrees remain mounted but are `aria-hidden` and inert.
- **API/dependencies:** Recursive `{id,name,type,children?,icon?,badge?}[]`, controlled/uncontrolled expanded IDs and selection, indent 16, showLines; Motion and lucide.
- **Limits:** IDs must be globally unique across tree. Root has no accessible label. Enter/Space select but do not toggle a folder (right arrow does). Typeahead handles one character at a time, no buffer. Deep recursive trees create recursive component/flatten work; no virtualization.
- **Flozio fit:** Project file/resource hierarchy with moderate node counts and unique IDs; add root naming when embedded in a complex page.

### float-input

- **Appearance/use:** Single-line text field with optional decorative leading icon and associated label that floats upward/scales on focus or when nonempty; placeholder appears only while floating. Label required; controlled/uncontrolled string value.
- **Motion/trigger:** Focus/value changes move label up 24 px and scale to .85 over 280 ms; reduced motion applies final label style instantly.
- **API/dependencies:** label, optional icon/placeholder/defaultValue/value/onChange/disabled/class selectors; Motion.
- **Limits:** Input type fixed to text; no name/id/required/invalid/autocomplete props or ref forwarding. `aria-label` duplicates visible associated label. Icon slot is decorative. Custom input classes may conflict with animation/positioning.
- **Flozio fit:** Simple contact/name text input when only basic text semantics are needed; use a form primitive for typed/validated or autofill-sensitive fields.

### floating-navbar

- **Appearance/use:** Floating absolute pill navigation with optional logo/actions, items as links or buttons, sliding active background, optional backdrop blur. Shrinks after 120 px scroll; default hides on downward scroll and returns on upward movement.
- **Motion/trigger:** Motion `useScroll` observes window or provided container; hide/reveal slides 16 px and fades; active pill springs. Reduced motion removes translation/spring but hide still fades instantly.
- **API/dependencies:** items `{id,label,href?,icon?,onSelect?}`, activeId/onActiveChange, logo/actions, position, hideOnScroll=true, threshold=24, blur=true, containerRef. Motion/SmoothButton.
- **Limits:** `containerRef` expects the element that Motion can observe; absolute positioning requires positioned page context. Initial activeId is first item only once, not reconciled if items change. Scroll shrink always occurs even when hideOnScroll=false. Active buttons receive `aria-current="page"` although they may represent in-page states. Hidden nav becomes pointer-events none but remains tabbable while opacity 0.
- **Flozio fit:** Compact desktop project/site navigation when parent supplies positioning context; hidden-on-scroll state should also leave keyboard tab order or remain visible when focused.

### fluid-hover-highlight

- **Appearance/use:** Decorative absolute rectangle that tracks a measured item rect and springs between list rows; consumes `useFluidHover` return or a standalone rect/session. Caller supplies radius/stacking.
- **Motion/trigger:** Animates x/y/width/height with shared fast spring; opacity fades. Session key remounts when a fresh interaction begins. Reduced motion or transition=false snaps positional changes.
- **API/dependencies:** `hover` OR `rect`+`session`, optional hidden/from/class/transition. Motion and internal hook types.
- **Limits:** Parent must be positioned and coordinate spaces must match measured rects. `exit` hardcodes `spring.fast.exit`, so reduced-motion resolution only affects active transition, not necessarily exit. Does not itself supply focus behavior or labels.
- **Flozio fit:** Shared selection/hover layer for compact menus, segmented lists, or popovers using the matching measured geometry.

### focus-blur-resolve

- **Appearance/use:** Whole string headline resolves from 14 px blur, 14 px upward offset, low opacity and slight scale to crisp full-size text.
- **Motion/trigger:** 760 ms ease-out with configurable millisecond delay; optional one-time in-view trigger. Reduced motion renders final state immediately.
- **API/dependencies:** string children only; delay=0, triggerOnView=false, class; Motion useInView.
- **Limits:** String-only and wraps full copy as a single aria label on outer span; embedding interactive/inline markup is unsupported. `useInView` is invoked even when triggerOnView=false. For triggerOnView=true, it only plays on first viewport entry.
- **Flozio fit:** Short hero/section heading reveal; avoid long reading copy and ensure content remains understandable before/without motion.

### folder-reveal

- **Appearance/use:** Detailed illustrated folder: tabbed SVG back, shaded front flap, inner well/contact shadow, stack of caller-provided cards. Closed state peeks top card; open state fans cards horizontally/up with stagger. Manila/brand/blue/green/slate palettes.
- **Motion/trigger:** Hover (fine-pointer gated) or click; focus/blur also opens/closes in hover mode. Controlled open/onOpenChange supported. Flap rotates in 3D, paper cards spread/lift and shadow widens; reduced motion removes 3D/fan and shows closed stack.
- **API/dependencies:** items `{id,content,color?}[]`, label, size 260, spread 62, rotation 7, trigger hover/click, controlled open callbacks, color/class. Motion.
- **Limits:** Closed cards wrapper has aria-hidden but no inert; focusable descendants in item content can remain keyboard reachable while visually covered. Focus leaving flap closes folder, complicating access to interactive card content. Content sizing is caller-owned and fixed card aspect. Uses arbitrary CSS color prop on each card.
- **Flozio fit:** Branded asset/document reveal in a showcase; for useful card navigation, ensure focus management and collapsed content inertness are added.

### form

- **Appearance/use:** Compound Form/FormField/FormLabel/FormControl/FormDescription/FormMessage wrapper with staggered field entrances, focus ring, error shake/alert and transient �Looks good� after a prior error clears. External error map supports app validation libraries.
- **Motion/trigger:** Fields stagger by module-global insertion index; each submit with errors remounts/shakes; messages spring in/out; focused control wrapper draws a box shadow. Reduced motion makes transitions immediate.
- **API/dependencies:** Form extends native form props and takes errors/onFormSubmit; field name context; label, control, description, message. Motion, lucide Check.
- **Limits:** `noValidate` disables native browser validation; no validation engine included. FormControl clones only the first child and overwrites id/aria props; `aria-describedby` references description ID even if no FormDescription exists, and can overwrite caller descriptions. Module-global field counter can duplicate/reset stagger indices when trees mount/unmount independently. Non-string custom FormMessage content shares one key. Native submit behavior remains if no callback.
- **Flozio fit:** Lightweight visual shell for existing validation state; use only after wiring validation and ensuring each control has an actual description/message and preserved app ARIA props.

### github-stars-animation

- **Appearance/use:** Loading skeleton, then animated repository star count with Star icon and optional overlapping linked stargazer avatars. Defaults to this SmoothUI repository and direct GitHub API; caller may provide a custom endpoint or both data arrays/count.
- **Motion/trigger:** On fetch completion, count eases from zero over 2 s via requestAnimationFrame; avatars stagger from left/scale; final number gets a small scale pulse. Reduced motion shows final count and disables avatar movement.
- **API/dependencies:** owner/repo, endpoint, stargazers, starCount, maxAvatars=5, showAvatars=true, class overrides. Motion, lucide, GitHub/custom fetch.
- **Limits:** Starts client requests to GitHub and avatars load remote images; direct API is rate-limited. Fetch and count RAF have no abort/cancellation cleanup, allowing stale state or post-unmount updates. Count animation restarts from zero on every count change. If only one supplied data prop is given, component still fetches; endpoint success with absent fields leaves old values. Defaults present real library popularity claims, inappropriate for Flozio.
- **Flozio fit:** Only for a real public repository with verified live data and rate-limit strategy; never hardcode the library's default star count as Flozio proof.

### glass-card

- **Appearance/use:** Layered liquid-glass surface: frosted/tinted body, chromatic refractive rim, specular pool, top sweep, inner edge and drop shadow. Content is ordinary DOM padded over decorative layers. Defaults blur 11, radius 26, refraction 24, rim 12, interactive/specular/shadow/border on.
- **Motion/trigger:** Fine pointer tracks specular/rim via spring values and lifts card slightly; pointer leave settles to rest. Reduced motion disables tracking/lift but leaves static glass. Chromium CSS support probe gates SVG displacement inside backdrop-filter; elsewhere rim blur/highlights remain without distortion.
- **API/dependencies:** children, blur/tint/radius/refraction/rimWidth, border/shadow/specular/interactive flags. Motion and expensive backdrop/SVG filters/mask compositing.
- **Limits:** Browser support for backdrop-filter, CSS masks, blend modes, color-mix and SVG displacement varies; some devices receive only partial effect. Layered filtering and turbulence can be costly for many cards. Content contrast depends on its real backdrop and caller text styling. Refraction/blur/rim not clamped.
- **Flozio fit:** Single hero/product-preview glass panel over textured imagery; avoid repeated dense card grids and ensure content contrast independent of effect.

### glow-hover-card

- **Appearance/use:** Original item elements stay visible and an aria-hidden cloned overlay layer reveals a radial cursor spotlight; per-item theme supplies HSL hue/saturation/lightness, otherwise brand color. Glow radius defaults 400 px and intensity .15.
- **Motion/trigger:** Fine pointer updates mask location and opacity; ResizeObserver and MutationObserver sync overlay positions; scroll/resize resync. Reduced motion removes overlay/listeners.
- **API/dependencies:** Array of `{id,element:ReactElement,theme?}`, class, maskSize, glowIntensity. Motion preference hook, CSS masks/color-mix.
- **Limits:** Clones every item into a second mounted tree (duplicate state, IDs, effects, media loads) and injects refs; custom function components must support refs. Pointer location uses React state on every pointer event. MutationObserver watches the container subtree including overlay style attributes that sync itself mutates, risking repeated sync work. Window scroll listener misses nested scroller movement. Overlay only syncs at initial render/resize/mutations/window scroll.
- **Flozio fit:** Decorative spotlight on a small static showcase; not stateful cards or large collections unless duplicate mounts and update cost are removed.

### gooey-filter

- **Appearance/use:** Wrapper applies SVG Gaussian blur + alpha color matrix + composite so adjacent colored shapes merge while preserving original edges. Children retain their DOM semantics; disabled removes effect. `intensity` derives blur and contrast unless individually overridden.
- **Motion/trigger:** Static filter only; effect reads as liquid only when children move. No internal animation or reduced-motion behavior; consumer must gate paired motion and can use disabled.
- **API/dependencies:** `as`, required children, class, strength=8, contrast=18, intensity alias, disabled. SVG filter.
- **Limits:** Wrapper forwards only class and filter style, not arbitrary semantic attrs/ref. Filter applies to all subtree pixels; text/icons blur unless separated in unfiltered layer. Motion outside filter region may clip. Browser-specific softness varies. useGooeyFilterId returns React useId (may contain colons despite docs calling it DOM-safe).
- **Flozio fit:** Small isolated animated action/menu shapes, not static controls or text-containing content.

### gooey-popover

- **Appearance/use:** Plus/custom trigger expands into rounded fixed-width content panel with separate decorative goo blob layer and clean unfiltered content. Measures hidden duplicate child tree to determine height. Default top placement, width 240, trigger 44, 24 px side offset.
- **Motion/trigger:** Click toggles; outside click and global Escape close. GSAP timeline morphs circle to rectangle, reveals inner content after shape begins, reverses on close. Reduced motion snaps shape/content and skips filtered layer.
- **API/dependencies:** children, trigger/label, controlled `isOpen`/callback, side, dimensions/speed, classes. GSAP, SVG filters, local click-outside hook, manual reduced-motion listener.
- **Limits:** Hidden measurement tree duplicates children/mount effects and IDs; panel role=dialog lacks aria-modal, focus trap, focus transfer/restore, and explicit labelled-by. Escape listener is global. `triggerLabel` is optional even with custom trigger. Measurement is delayed and only tracks children, not width/font/container changes. Fixed absolute positioning may clip or overflow; no collision handling/portal. Reduced motion still renders dialog but no enter/exit semantics beyond display.
- **Flozio fit:** Small nonmodal quick action popover with simple content after adding focus management and avoiding stateful duplicate children; not a modal workflow.

### gravity-letters

- **Appearance/use:** String appears once for screen readers, while per-character DOM spans are measured and animated under gravity to hit container floor/walls, scatter/rotate, settle, then spring back. Hover, click, inView, or manual controlled triggers.
- **Motion/trigger:** Single RAF physics loop integrates gravity, bounce/restitution and friction with staggered release; ResizeObserver refreshes origins. Click mode is keyboard-focusable and supports Enter/Space; reduced motion returns plain text and no handlers/physics.
- **API/dependencies:** text, trigger, collapsed/onCollapsedChange, gravity=1200, bounce=.35, friction=.4, spread=140, stagger=40ms, class. Motion reduced-motion hook plus DOM/RAF physics.
- **Limits:** String-only. Hover mode reacts to focus as well. inView fires once. Controlled collapsed state requires parent to update callback. Changing text while already collapsed remeasures spans but does not restart the physics effect until collapsed/preference changes. Bounce/friction/spread not clamped. In-view can animate all text away from visual reading order; no pointer support on mobile for hover mode.
- **Flozio fit:** One short decorative headline in an isolated panel; never apply to instructions or text users need to read continuously.

### gravity-stars

- **Appearance/use:** Deterministic Canvas2D starfield of soft tinted sprites with depth-controlled size/brightness/drift, asynchronous twinkle, optional constellation links, pointer gravity/swirl and child content layered above. Defaults count 220, connect distance 130, glow 5.5.
- **Motion/trigger:** Typed-array physics and batched draw run in RAF while on-screen, visible, unpaused and not reduced-motion. IntersectionObserver/visibilitychange/ResizeObserver stop, pause, scale positions, or restart. Pointer listeners track drag across fine/touch pointer. Reduced motion renders one static seeded frame without listeners/RAF.
- **API/dependencies:** count/speed/gravity/drag/glow/starSize/connect/connectDistance/color/tint/twinkle/paused/children; Canvas2D and Motion preference hook. Count clamped 8�600 and reduced to 60% under 640 px width; DPR capped 2.
- **Limits:** Requires explicit/resolvable height and browser Canvas2D; fallback is a sparse CSS dot texture. A `ResizeObserver` watches canvas dimension; many stars/large glow surfaces consume per-frame fill/blit budget. Pointer well adds work only when pointer active. Source docs cite measured costs, but those figures are project documentation, not independently verified here.
- **Flozio fit:** One atmospheric hero/background layer behind high-contrast content; avoid multiple instances and keep density/contrast secondary to product UI.

### grid-loader

- **Appearance/use:** Nine-cell 3x3 pattern loader, with over 60 named presets/custom matrix; active square or circular cells glow. Color, size, blur, gap, and static options.
- **Motion/trigger:** Pulse animates all active cells together; stagger runs a repeating reveal/fade by cell; sequence advances pattern on interval. Reduced motion or `static` draws active cells as a still glowing pattern.
- **API/dependencies:** mode pulse/sequence/stagger; pattern or sequence; colors, size preset/custom, speed slow/normal/fast, gap/blur/rounded/static. Motion.
- **Limits:** Many named presets alias identical 3x3 matrices (for example frame/border and several corner/shape variants). Empty sequence shows fallback/current pattern. Speed changes interval/animation duration but does not validate non-positive custom size/gap/blur. `output aria-label=Loading` behaves as a status announcement while loader is mounted; no busy region scope.
- **Flozio fit:** Tiny local wait indicator for a short operation; use a clear text status when loading duration matters.

### holographic-foil

- **Appearance/use:** Dark collectible-card surface with banded screen-blended foil (aurora, gold, oil, prism), angled masked banding, restrained moving sheen/glare, optional rigid 3D tilt. Foil sits under children by default or over finished opaque art with foilOver.
- **Motion/trigger:** Fine-pointer x/y drives spring tilt/hue/foil/glare. Sheen loops on a live device. Optional device orientation opt-in; prompts for permission on iOS-like APIs and listens for deviceorientation otherwise. Reduced motion removes pointer/orientation behavior and leaves static foil.
- **API/dependencies:** children, pattern prism, intensity .6, glare .5, sheenSpeed 1, tilt=true, foilOver=false, deviceOrientation=false. Motion only.
- **Limits:** Dark base/screen blending expected; text needs opaque backing. Device orientation may be unavailable/denied and is a permission-sensitive input; feature remains optional. `tilt=false` disables card rotation but foil still moves with pointer. `sheenSpeed` floors to internal min, intensity/glare clamp 0�1. Fixed rounded card styling and overflow clipping.
- **Flozio fit:** Special showcase/portfolio visual for artwork or collectible-style preview, not general SaaS cards; do not use real third-party game art.

### hover-expand

- **Appearance/use:** Fixed 360 px horizontal or 520 px vertical image-panel gallery; one panel expands by flex-grow (4:1 default), exposes description, and rotates collapsed horizontal labels -90�. Panels are accessible buttons with title/pressed state.
- **Motion/trigger:** Fine-pointer hover expands; focus expands; touch/non-hover click selects. Controlled activeIndex supported. Reduced motion makes flex changes instant and removes label rotation.
- **API/dependencies:** items `{id,title,description?,image?,alt?}[]`, orientation, activeIndex/callback, expanded/collapsed flex weights, collapsed-label flag. Motion.
- **Limits:** Fixed height by orientation. Arrow navigation clamps at edges rather than wrapping. In hover mode clicking on a fine-pointer device does not select (hover is sole pointer trigger). Missing image yields empty panel. Large descriptions are present only in active content.
- **Flozio fit:** Image-led case study/gallery on roomy layouts; provide distinct mobile composition and consider click selection alongside hover.

### hover-image-list

- **Appearance/use:** Editorial vertical list rows with title/meta and optional link; active item reveals a rounded image either following the cursor or pinned right-center. Image shifts/fades/scales; cursor-follow skew derives from horizontal velocity.
- **Motion/trigger:** Fine pointer hover sets row and requestAnimationFrame-throttled preview coordinates, springs position/skew. Focus selects row and pins preview. Reduced motion, coarse pointer, or fixed mode pins it with opacity-only transitions.
- **API/dependencies:** items `{id,title,meta?,href?,image,alt}`, imageSize=240, follow=true, revealMode cursor/fixed, class. Motion, lucide arrow.
- **Limits:** A row without href is rendered as a button with no onClick action, only preview behavior. Preview is `aria-hidden`; images therefore decorative even with required alt. Cursor mode may overflow parent/crop at viewport edges; no collision handling. Items must have stable IDs and callers own valid image URLs.
- **Flozio fit:** Portfolio/resource index where thumbnails reinforce each entry; use `href` for meaningful navigation and a fixed mode on narrow screens.

### image-generation-panel

- **Appearance/use:** Image-generation console with shared AI prompt input, optional preset and aspect controls/seed, batch of 1 or 2-column image tiles, status header/footer, progress rail, and error/retry bar. Tiles sharpen from a low-res mosaic with scan sweep and per-tile progress; finished tiles expose download/variations/select actions.
- **Motion/trigger:** Internal mode advances queued then generating while awaiting `onGenerate`, ends done/error. Caller supplies images and progress. `count` staggers tile completion. `onCancel` changes composer send to stop; reduced motion resolves every image instantly and disables sweeps/shimmers/caret.
- **API/dependencies:** Prompt/status/aspect ratio can be controlled; count=4, model text, images, progress, seed/error, callbacks for generate/cancel/retry/select/variations, presets/ratios, chrome/full or minimal, composer top/bottom, typing replay. Composes AIPromptInput/AILoader and Motion/Lucide.
- **Limits:** `onCancel` is called but panel does not leave busy state itself; caller must change controlled status or uncontrolled run remains busy. `onRetry` does not set status/reset progress itself. `count` is used as Array.from length without nonnegative validation. Controlled status means onGenerate does not update any local status. Model name and images are illustrative caller data; component does not generate images or enforce actual provider/progress. Selection is internal and single. Downloads depend on browser/cross-origin headers. Fixed two-column layout for multiple images.
- **Flozio fit:** Strong AI workflow preview when connected to real generation jobs and real progress/status; treat demo model name and examples as illustrative, not shipped capability.

### image-metadata-preview

- **Appearance/use:** Positioned bottom preview image with Share/disabled Connect controls and a metadata disclosure card listing filename, description, created, updated, by, source. Measured card height lifts image as metadata opens. Defaults imply example screenshot metadata.
- **Motion/trigger:** Explicit chevron button toggles panel; panel and opener blur/fade, measured image shifts by height. Reduced motion removes transitions. A click anywhere on the open panel toggles closed; close icon also does.
- **API/dependencies:** imageSrc required; alt, filename, description, metadata `{by,created,source,updated}`, onShare. Motion, react-use-measure, SmoothButton/lucide.
- **Limits:** Docs call this on-hover but source only opens by click; no dialog/expanded relationship, focus transfer or Escape behavior. Open panel is generic clickable div; internal clicks toggle it unless stopped. Connect is always disabled placeholder. `handleClickClose` toggles rather than explicitly closes. Fixed dimensions and absolute bottom positioning require a correctly positioned parent. Date/source values are caller text, no EXIF parsing.
- **Flozio fit:** Read-only asset metadata preview in an image workspace after replacing placeholder Connect and wiring actual source metadata.

### infinite-slider

- **Appearance/use:** Horizontal or vertical marquee duplicates children twice in an overflow-hidden viewport; default gap 16, speed 100 px/s; can reverse, pause, or change speed on hover.
- **Motion/trigger:** Motion animates measured duplicated track by half its length with linear infinite repeat; pause/currentSpeed<=0 transitions to a stable position; reduced motion sets translation to zero. `speedOnHover` updates speed and transitions from current point.
- **API/dependencies:** children, direction, gap, paused, reverse, speed, speedOnHover, class. Motion and react-use-measure.
- **Limits:** Duplicates mounted children, including links, IDs and effects; duplicate copies stay in accessibility and tab order. No pause control or aria-hidden clone treatment. Under reduced motion both copies remain visible statically. Marquee may be inaccessible for motion-sensitive users unless reduced motion is respected. Does not check content width is sufficient for seamless visual loop.
- **Flozio fit:** Decorative logo/brand strip with noninteractive children; avoid interactive testimonial/cards and include pause or static reduced-motion presentation.

### inline-testimonials

- **Appearance/use:** Prose string uses `{{id}}` markers replaced with inline enriched-name buttons, tiny avatar and underline; one floating quote card at a time includes larger avatar, role, quote and optional stars. Card is clamped horizontally and flips above trigger if viewport space below is insufficient.
- **Motion/trigger:** Keyboard focus-visible or fine pointer hover opens; click toggles (touch path); 140 ms delayed close bridges pointer gap. Escape closes and restores focus. Resize and capture-phase scroll remeasure. Reduced motion makes popover instant.
- **API/dependencies:** text, testimonials `{id,name,role,quote,avatar,rating?}[]`, avatarSize=22, controlled openId/onOpenChange, class. Motion and lucide Star.
- **Limits:** Quote popover uses no dialog/region role or explicit labelling; `aria-controls` references conditionally unmounted card when closed. Token IDs must be unique and match testimonial IDs. Card clamps within text container but can be too narrow on narrow parents; vertical flip only if enough room above, otherwise may exceed viewport. Testimonials are caller-supplied and not verified proof.
- **Flozio fit:** Inline social proof only when actual customer quotes/permission are supplied; otherwise use product examples, not fabricated testimonials.

### interactive-image-selector

- **Appearance/use:** Fixed max-500px gallery with square 3-column image grid, translucent top controls and bottom share/delete bar when selecting. Click toggles selection, checkmark/opacity show selected, reset animates items and restores initial image set.
- **Motion/trigger:** Selection state toggles on click; grid uses Motion layout; reset waits 200 ms then restores, scales/rotates items. Reduced-motion handling is partial: some selection/control animations still run because not all motion props are gated.
- **API/dependencies:** images `{id:number,src}[]`, optional selectedImages/onChange, onDelete/onShare, selectable=false, class; Motion and lucide.
- **Limits:** Image cards are clickable divs without button role/tabIndex/keyboard controls despite docs claim keyboard support. Share/Delete icon-only buttons have no accessible names. `onChange` without `selectedImages` prevents internal selection updates; controlled selection needs parent. `images` and originalImages are captured only at mount, so prop changes are ignored and Reset restores original initial array. Reset timeout has no unmount cleanup. `selectable` seeds local mode but cannot be controlled later.
- **Flozio fit:** Asset picker prototype after implementing keyboard semantics, labels and stable controlled props; current source does not meet production accessibility needs.

### job-listing-component

- **Appearance/use:** Vertical stack of job rows showing company logo/name, title, salary, remote/location, and schedule. Clicking a row expands a centered detail card over a blurred dimming layer and adds the job description. The card and logo use Motion shared layout IDs for the expansion morph.
- **Motion/trigger:** Row click opens and invokes optional `onJobClick`; clicking outside the detail card or pressing Escape closes it. Tapping a row scales it slightly. Reduced-motion removes shared layout IDs and tap scale and makes close transitions instant; some opacity props remain but opening is effectively static.
- **API/dependencies:** Required `jobs: Job[]`, each containing company, job_description, job_time, location, ReactNode logo, remote, salary, title; optional className and onJobClick(job). Motion, usehooks-ts `useOnClickOutside`; includes inline Resend, Turso, and Supabase SVG logos.
- **Limits:** Rows and expanded card are clickable `div`s without button semantics, keyboard activation, or dialog focus management/labeling. Escape listener is global while mounted. Company name is both React key and shared layout ID, so duplicate company entries collide. No sorting/filtering/application action; caller supplies content/logos. Mobile treatment is text wrapping and smaller padding, not a distinct layout.
- **Flavors/source:** One published implementation; no separate source flavor. Catalog records Motion and smoothui-utils registry dependencies.
- **Flozio fit:** Careers-page opening listing with expanded role details; add real application links, unique stable job IDs, keyboard semantics, and focus handling before production use.

### kinetic-center-build

- **Appearance/use:** Centered phrase reveals one word at a time from left to right; incoming words slide from the right with slight blur/scale and reflow the line until the phrase is assembled. Phrases rotate repeatedly.
- **Motion/trigger:** Starts on mount; each word arrives at 430 ms intervals, the full phrase holds for the configurable interval (default 2500 ms), then fades/blurs upward before the next phrase. Reduced motion displays the whole current phrase and advances on the interval without the word build. `aria-live="polite"` exposes changing text.
- **API/dependencies:** Required `phrases: string[]`; optional interval in ms and className. Motion plus React timers/state.
- **Limits:** No pause or controlled index; an empty phrases array is not guarded and can produce an undefined phrase/index cycle. Cleanup clears primary timers but not the nested 480 ms phrase-advance timeout created at exit. Live region can announce frequent phrase changes; split-on-space normalizes whitespace. No typography/align options beyond className.
- **Flavors/source:** One published implementation; no separate source flavor. Catalog lists Motion and smoothui-utils registry dependency (source imports Motion and React).
- **Flozio fit:** A short rotating hero headline or launch statement; use a small phrase set and provide a way to pause persistent rotation.

### kinetic-type-scroll

- **Appearance/use:** A word-array phrase laid out as a wrapping row, with words breathing in scale, tracking, variable-font weight, vertical lift, and opacity as the reader scrolls through it. Align can be start/center/end; caller can tune the animation ranges and scroll window.
- **Motion/trigger:** Motion `useScroll` tracks the wrapper against viewport or supplied scroll container; each word maps a staggered local progress window to a pulse curve and spring smoothing. Default offset starts as it enters the lower viewport and finishes near center. Reduced motion renders all words at peak font weight without travel or dimming. Screen readers receive a joined sr-only phrase; animated word spans are hidden.
- **API/dependencies:** Required `words: string[]`; optional align, className, container ref, offset, stagger, dim/scale/lift/tracking/weight ranges. Motion scroll/transform/spring hooks and `@repo/smoothui-utils` class helper.
- **Limits:** Weight animation only appears with a variable font supporting `wght`; otherwise scale/tracking/lift/opacity still animate. No validation/clamping for custom ranges or stagger. Words are supplied already tokenized; punctuation and spacing depend on array values plus CSS gaps. Scroll window is tied to wrapper geometry and custom container/offset must match page structure.
- **Flavors/source:** One published implementation; no separate source flavor. Catalog records Motion and smoothui-utils registry dependencies.
- **Flozio fit:** Editorial section heading or short story phrase that reacts to scroll; use a variable display font and restrained phrase length so line wrapping remains intentional.

### line-by-line-slide

- **Appearance/use:** Text is split into separate block lines and revealed as a staggered left-to-right entrance; intended for two- or three-line headlines/subheads. Explicit `lines` take precedence over newline-delimited `children`.
- **Motion/trigger:** Each line begins at x=-48 and opacity 0, then slides/fades to rest over 0.9 s with 120 ms default per-line stagger and optional initial delay. `triggerOnView` gates the entrance on first intersection; `useInView` is once-only. Reduced motion sets lines fully visible immediately.
- **API/dependencies:** Optional string children, `lines: string[]`, className, delay and stagger in ms, triggerOnView. Motion `useInView`/`useReducedMotion` and React ref.
- **Limits:** Wrapper exposes an aria-label formed by joining lines, while visual line spans are aria-hidden; caller must provide meaningful plain-text lines. Only string content is supported (no inline emphasis/React children). It does not observe later re-entry after first view. With triggerOnView the content remains visually hidden until intersection; default is immediate entrance. No direction, duration, or easing props.
- **Flavors/source:** One published implementation; no separate source flavor. Catalog lists Motion and smoothui-utils registry dependency (source imports Motion and React only).
- **Flozio fit:** A focused headline reveal where line breaks are authored deliberately; keep line count short and ensure content is understandable when motion is disabled.
### liquid-metal

- **Appearance/use:** A molten reflective surface rendered by a WebGL2 fragment shader, with chrome, gold, mercury, and oil palettes. Children layer above the shader. `maskText` instead clips a metallic gradient sweep to text glyphs. When WebGL2 is unavailable or motion is reduced, the box uses a static CSS gradient; text masking always uses the CSS gradient route.
- **Motion/trigger:** Shader combines four-octave noise/domain warp, normal/reflection/specular/fresnel lighting, and animated time; optional fine-pointer movement shifts the flow. It pauses rendering while outside view and when paused or reduced motion. Masked text has a nine-second CSS background sweep while active, influenced by pointer x.
- **API/dependencies:** children, className, distortion (default 1; shader clamps 0–3), maskText, paused, pointerInfluence (default true), speed (default 1), variant. WebGL2/GLSL, IntersectionObserver, ResizeObserver, requestAnimationFrame, Motion reduced-motion hook, smoothui-utils `cn`.
- **Limits:** GPU/shader effect requires WebGL2; shader compile/context failure falls back to static gradient. The shader surface itself is decorative and aria-hidden; text mask relies on selectable content. Box has no intrinsic height, so parent/className must size it. Pointer influence only installs on fine hover pointers; no touch interaction. Fallback is static and cannot reproduce shader depth.
- **Flavors/source:** Four palette variants plus text-mask and static fallback render paths are all source-inspected; these are props/fallback modes, not separate implementations. Catalog pins component/dependency files.
- **Flozio fit:** Premium visual surface behind a product visual, hero label, or small CTA treatment; avoid large always-on canvases and use static/reduced-motion behavior for accessible content.

### mac-terminal

- **Appearance/use:** macOS-style terminal window with traffic-light chrome, centered title, prompt, typed command lines, and color-coded output/error/success/comment rows. Supports dark, light, and system-auto themes; output region scrolls to the newest typed content and has a configurable max height.
- **Motion/trigger:** Playback starts automatically by default when at least 35% in view and the document is visible. Commands type character-by-character (24 chars/sec default); non-command lines use their per-line delay or 200 ms default. Optional loop restarts after 1.5 s. With `autoPlay=false`, activating the terminal by click/Enter/Space begins playback. Reduced motion displays all lines immediately and calls onComplete once.
- **API/dependencies:** Required lines `{id,text,type,delay?}[]`; autoPlay, loop, maxHeight, onClose/onMinimize, prompt, showTrafficLights, theme, title, typingSpeed. Motion reduced-motion hook, IntersectionObserver, document visibility, matchMedia, timers, smoothui-utils.
- **Limits:** Parent becomes a button only in manual-start state, while optional traffic-light controls are nested buttons, creating nested interactive semantics in that mode. Lines are caller-provided text, not an executable terminal. Changing lines during playback updates the source list but does not explicitly restart/reset machine state. Loop and completion semantics are tied to current internal machine. Manual start state does not expose a separate replay control. Typing speed <=0 falls back to 24.
- **Flavors/source:** Dark/light/auto palettes, autoplay/manual-start, loop/no-loop, and reduced-motion completion paths inspected. Catalog dependencies include Motion and smoothui-utils.
- **Flozio fit:** Product walkthrough or code/command preview using illustrative, clearly non-executable commands; strong for developer-facing sections, not a real terminal feature claim.

### magnetic-field

- **Appearance/use:** A wrapper makes child elements move in a pointer-centered magnetic field. It supports `items` with explicit stable IDs and React elements, or discovers descendants marked `data-magnetic`. Field modes attract, repel, or orbit; optional rotation follows pointer direction. The implementation uses a manually integrated spring and MotionValues.
- **Motion/trigger:** Fine-hover pointer movement within a default 160 px radius drives quadratic falloff and damped spring offsets; one requestAnimationFrame loop updates participants. Pointer leave returns items to rest. Disabled on touch/coarse pointers, when paused, or under reduced motion, which resets transforms. ResizeObserver/window resize refreshes centers.
- **API/dependencies:** children or optional items `{id,element}[]`; className, damping=18, mode, paused, radius=160, rotate=false, stiffness=180, strength=0.35. Motion values/reduced-motion hook; ResizeObserver, matchMedia, pointer events, RAF.
- **Limits:** Intended for decorative pointer response; no keyboard/touch equivalent. Items mode and data-magnetic descendant mode are mutually exclusive. Descendant mode writes inline `transform` and `willChange`, replacing existing inline transform while active and clears them at cleanup. Centers are measured on resize/observed item size, not every layout/scroll change; scrolling/layout shifts can stale positions. Tune many participants carefully because each is stepped per frame.
- **Flavors/source:** Two enrollment flavors (explicit `items` vs `data-magnetic` descendants) and three force modes, with optional rotation, inspected from source; not separate files. Catalog lists Motion and smoothui-utils.
- **Flozio fit:** Subtle hover response for a few nonessential decorative icons or tiles on desktop. Keep primary controls usable without pointer motion and avoid using it to signal important state.

### mask-reveal-up

- **Appearance/use:** Newline-split lines rise from beneath individual overflow-hidden masks, fading and deblurring into place. Explicit `lines` override newline-delimited string children; intended for short two/three-line headings.
- **Motion/trigger:** Each line begins 30 px below with blur and opacity 0, then moves up over 0.76 s with 90 ms default stagger and optional delay. `triggerOnView` gates the one-time entrance; reduced motion displays all lines instantly.
- **API/dependencies:** Optional string children, lines, className, delay/stagger in ms, triggerOnView. Motion `useInView` and reduced-motion hooks, React ref.
- **Limits:** Text only; no inline React markup or per-line styling. Wrapper uses joined aria-label and animated spans are aria-hidden. Hidden lines remain visually absent until view when triggerOnView is enabled. No replay/direction/duration/ease controls. Does not reanimate after leaving and re-entering viewport.
- **Flavors/source:** One published implementation; no separate source flavor. Catalog dependencies include Motion and smoothui-utils (source imports Motion/React).
- **Flozio fit:** Short section headline entrance where authored line breaks matter; keep semantic copy understandable without the reveal.

### micro-scale-fade

- **Appearance/use:** A short inline text label/title appears as one unit with a restrained scale pop from 0.96 to 1 and opacity fade. Not a word-by-word animation.
- **Motion/trigger:** Plays on mount by default, or first in-view when `triggerOnView`; 0.6 s duration, optional millisecond delay. Reduced motion renders immediately at full opacity and scale.
- **API/dependencies:** Required string children; optional className, delay, triggerOnView. Motion `useInView`/`useReducedMotion`, React ref.
- **Limits:** Single text node only; no line splitting, stagger, or re-entry behavior. The source sets aria-label to the same child string while leaving the text child exposed, which may provide a redundant accessible name depending on span accessibility mapping. Initial hidden state persists until in view when triggered.
- **Flavors/source:** One published implementation; no separate source flavor. Catalog records Motion and smoothui-utils registry dependencies (source imports Motion and React).
- **Flozio fit:** Small eyebrow label or concise title accent; use sparingly because the effect does not add meaning and should not conceal important information.
### morph-icon

- **Appearance/use:** Single inline SVG morphable icon set for sidebar/list/grid/compact/menu/search/play/check. `active` changes the geometry (for example hamburger to X, play to stop, grid squares to rounded small cells); supports size, stroke width, color, label, and duration.
- **Motion/trigger:** Prop change to `active` animates SVG coordinates/shape over 0.3 s with a custom ease; reduced motion switches to zero duration. No internal state or event handler; caller owns toggle/action state.
- **API/dependencies:** Required variant from the eight-value union; active=false, size=24, strokeWidth=2, color=currentColor, duration=0.3, optional label/className. Motion SVG and smoothui-utils `cn`.
- **Limits:** This is an icon, not a button; caller must add interaction and state semantics. Label adds SVG img role/title; without it the SVG is aria-hidden. The play/check paths morph between shapes, while other variants animate strokes/rects; arbitrary durations are not clamped. Icon geometry assumes 24x24 viewBox.
- **Flavors/source:** Eight icon variants reviewed individually from their SVG shape transitions; no separate files. Catalog records Motion and smoothui-utils.
- **Flozio fit:** Compact view-mode or menu affordance inside an explicitly labeled button; use surrounding control state to communicate the active mode.

### morph-toggle

- **Appearance/use:** Accessible switch button with three visual treatments: default sliding thumb, morph variant that changes thumb shape, and icon variant that swaps caller-provided on/off icons. Three sizes (sm/md/lg), optional disabled state.
- **Motion/trigger:** Click, Enter, or Space toggles; controlled `checked` or internal `defaultChecked` state; calls onChange(next). Thumb slides 16/20/24 px based on size. Morph changes border radius; icon swaps with fade/rotate/scale. Reduced motion makes movement/transitions instant.
- **API/dependencies:** checked/defaultChecked, onChange, variant, icons `{on,off}`, size, disabled, label, className. Motion, React state/callback, smoothui-utils.
- **Limits:** `label` is the only accessible name source; it is optional in types, so caller must supply it for unlabeled controls. Explicit key handler duplicates native button activation semantics and prevents default for Enter/Space. Controlled state only changes when parent updates checked. Icon variant without `icons` looks like the default thumb. Translation distances are fixed per size.
- **Flavors/source:** Three appearance variants and three sizes inspected; no separate implementation files. Catalog records Motion and smoothui-utils.
- **Flozio fit:** A real boolean preference in settings or a product preview control, with concise label and state-specific help when meaning is not obvious.

### motion-loader

- **Appearance/use:** Status spinner family with 12 motion designs: orbit, Newton cradle, pendulum, hourglass, morph ring, square snake, comet, radar, cube flip, wave bars, breathing glow, dot ring. Scales from a square size (default 40 px), inherits currentColor unless color set, and includes a faint track/trail where applicable.
- **Motion/trigger:** Variants loop indefinitely at variant-specific cycles; speed multiplier scales timing (nonpositive values fall back to 1). Reduced motion suppresses animated props and leaves each variant's static initial composition. Wrapper uses `role=status`, label (default Loading), and polite live region.
- **API/dependencies:** variant, size, speed, color, label, className. Motion and smoothui-utils `cn`.
- **Limits:** Infinite loops convey ongoing work but component has no busy-state control, progress value, pause prop, or completion behavior; unmount it when work ends. Some static reduced-motion shapes may not imply motion/loading as clearly as a text label. Invalid variant is prevented at type level only. Size and speed are not upper-bounded; very large size or extreme positive speed can be impractical.
- **Flavors/source:** All 12 visual variants inspected from source; no external assets or separate flavor files. Catalog records Motion and smoothui-utils dependencies.
- **Flozio fit:** Inline loading status for a real pending action; pair with specific status text for long-running user workflows rather than relying on an unlabeled spinner.
### music-toggle

- **Appearance/use:** Compact record player: circular cover art (or gradient placeholder), progress ring, central Play/Pause button, track title/artist, and a randomized-looking waveform whose bars are deterministically seeded. Optional audio source makes it own an `<audio>` element; without `src`, it is a visual control driven by caller state.
- **Motion/trigger:** Play toggles internal/default or controlled playing state and calls onPlayingChange; record rotates while playing, waveform bars animate, progress ring animates to `progress`. Optional seek uses a focusable slider with arrow keys in 5% steps and Home/End. Reduced motion stops record/wave animation and makes ring/icon transitions instant. Browser audio play rejection is caught.
- **API/dependencies:** playing/defaultPlaying, onPlayingChange, src, cover, title, artist, bars=24, progress 0..1, onSeek, size=96, className. Motion hooks, Lucide Play/Pause, native audio, smoothui-utils.
- **Limits:** This is not a full player: no time/duration display, audio event synchronization, buffering/error state, or automatic progress updates. Caller must update progress and handle seek. Rejected `audio.play()` leaves the requested visual playing state unchanged. Seek role has pointer-events disabled, so it is keyboard-only despite slider semantics; incoming progress is not clamped before drawing/aria value. Source uses a caption track element without a captions source. No playlist/track navigation.
- **Flavors/source:** Audio-backed and visual-only, controlled/uncontrolled playback, cover/placeholder, and seek-enabled/disabled source paths inspected. Catalog records Motion, Lucide, smoothui-utils.
- **Flozio fit:** A decorative sample preview or a genuinely wired single-track player. For real product audio, bind progress/playback to actual media events and provide visible time/status controls.

### number-flow

- **Appearance/use:** Three vertically rolling digit windows (hundreds/tens/ones) in a bordered counter with stacked increment/decrement icon buttons. Digit slots use Web Animations API to move old digits out and new digits in vertically.
- **Motion/trigger:** Buttons step by one within min=0/max=999; controlled `value` or internal initial zero; onChange receives requested value. Only changed places animate over 300 ms in the direction of change. Reduced motion preference disables those animations. Screen readers receive the number in a sr-only output; visual digit columns are hidden.
- **API/dependencies:** value, min, max, onChange, className/digitClassName/buttonClassName. Web Animations API and SmoothButton/Lucide, smoothui-utils.
- **Limits:** Visual has exactly three digit places, so values over 999 or negatives are not properly represented. External controlled values are not clamped to min/max; bounds only guard button actions. No decimal/localized formatting or labels for the particular quantity. Buttons call onChange when present even for uncontrolled mode. Animation cleanup cancels active Web Animations.
- **Flavors/source:** Controlled/uncontrolled, preference-sensitive motion, and min/max button-disabled states inspected; no separate source flavor. Registry dependencies include SmoothButton and smoothui-utils.
- **Flozio fit:** Small bounded quantity picker or plan-seat selector when one-step increments make sense; show a meaningful label/unit outside the bare number.

### orb

- **Appearance/use:** Procedural sphere/drop rendered with a WebGL2 shader: animated marbling/flow, palette transitions mixed in OKLab, per-pixel spherical lighting, rim/refraction, specular and optional glow/grain. Defaults form a pink-white marbled orb, 240 px. Props tune two-to-four color stops and material/light parameters; `size` accepts pixels or CSS string.
- **Motion/trigger:** Seamless default 7-second loop rendered at up to 60 fps and DPR 2. Uses IntersectionObserver with 120 px root margin, pause prop, and reduced-motion media query to stop/hold the shader. Props synchronize into uniforms without rebuilding the GL context. Unsupported WebGL2/shader setup falls back to a static radial-gradient circle using first four colors.
- **API/dependencies:** aberration, balance, blobScale, chroma, colors, contrast, duration, flow, glow, grain, inner scatter, iridescence, lightX/Y, paused, refraction, rim, shading, shift, size, softness, specular, turbulence, wobble, className. WebGL2/GLSL, canvas, IntersectionObserver, ResizeObserver/RAF, smoothui-utils. Shader comments attribute public-domain MurmurHash3 finalizer and OKLab matrices.
- **Limits:** Canvas and fallback are aria-hidden decoration; there is no semantic label/content. Effect requires WebGL2 for moving material; fallback is a simple static radial gradient. Large sizes/high DPR/custom shader settings can cost GPU; color stop count is limited to four in source. CSS size strings rely on parent layout. No pointer interaction.
- **Flavors/source:** Full WebGL shader and no-WebGL2 static fallback reviewed; all material props map to shader uniforms. No separate named flavor files.
- **Flozio fit:** Decorative ambient illustration/hero accent or status visual; pair with real text meaning and keep it secondary to content and controls.

### orbital-image-wheel

- **Appearance/use:** Circular ferris-wheel-like arrangement of 80 px circular image buttons on a configurable radius (160 px default), with the nearest top item highlighted. Center-independent wheel can rotate items; optional faceOutward tilts each thumbnail. Current item is announced in a polite sr-only live region.
- **Motion/trigger:** Optional 12°/s auto-rotation pauses on hover, keyboard focus, or hidden document; dragging uses pointer capture, momentum friction, and optional snap-to-nearest. Arrow keys step one item; button click centers that item. Reduced motion disables auto-rotation/momentum and makes snap immediate. Rotation can be controlled and reported via onRotationChange.
- **API/dependencies:** Required items `{id,image,alt,label?}[]`; activeId override, autoRotate/speed, faceOutward, radius, controlled rotation, onRotationChange, snap, className. Motion reduced-motion hook, matchMedia, pointer capture, RAF, smoothui-utils.
- **Limits:** Container uses `role=application` and custom ArrowLeft/Right behavior; this changes assistive-tech navigation expectations and needs careful keyboard usability. Item buttons remain individually named using label or alt. Empty list gives no selection; duplicate IDs collide; `activeId` not found yields no highlighted item. Rotation and radius are not clamped. Touch uses drag, but `touch-none` blocks native gesture scrolling while interacting with the wheel. Auto-rotation intentionally pauses while focus is inside.
- **Flavors/source:** Controlled/uncontrolled rotation, manual/autoplay, snapping, momentum, face-outward and reduced-motion paths inspected. Catalog records Motion and smoothui-utils.
- **Flozio fit:** Selectable avatar/product/media carousel for a small set with distinct imagery; consider a conventional carousel when users need simpler semantics or many items.
### organic-merge-transition

- **Appearance/use:** Narrow preset wrapper around `SdfBlobTransition` fixed to its `merge` shape: two organic blobs swell toward one another and blend while the keyed child changes. The underlying canvas is an overlay over a relatively positioned content wrapper.
- **Motion/trigger:** Changing `transitionKey` triggers the SDF transition; default duration 1120 ms. Underlying component swaps rendered children at the midpoint/transition completion and calls optional onRest after settling. Reduced motion immediately updates the child and calls onRest without the shader sequence.
- **API/dependencies:** Required children and transitionKey; optional className, duration, onRest. Depends on local SdfBlobTransition, which uses WebGL, canvas/RAF/resize handling, Motion reduced-motion hook, and smoothui-utils.
- **Limits:** Organic preset exposes only the `merge` variant; no direct control over blob color/opacity/size or fallback appearance. Underlying SDF shader uses WebGL and its initialization failure can leave the transition overlay unavailable; children still need a sized/positioned wrapper. Caller must update key to trigger; child changes alone do not create a transition. No live visual check performed.
- **Flavors/source:** This is one of the five SDF shape presets (`circle`, `warped`, `merge`, `radial`, `final`) specialized to merge; comparison grounded in shared source implementation. Catalog registry dependency includes sdf-blob-transition.
- **Flozio fit:** A branded state-to-state transition between two compact hero/product illustrations; keep transition content meaningful and avoid blocking a required workflow.

### otp-slots

- **Appearance/use:** Animated numeric one-time-code input in six square slots grouped 3+3 with a dash separator. Input itself is provided by `input-otp`; slots read its context, show active focus ring/fake caret, and flip/fade digits as filled/cleared.
- **Motion/trigger:** Focused slot animates caret; newly filled slots pop and rotate the digit into view with 50 ms stagger; group enters from below. Reduced motion makes slot/character transitions instant and suppresses fake-caret animation. Numeric filtering removes nondigits before calling onChange; onComplete passes through from input-otp.
- **API/dependencies:** value, onChange, onComplete, maxLength=6, aria-label/aria-describedby, className/containerClassName. `input-otp`, Motion, Lucide Minus separator, smoothui-utils.
- **Limits:** Visual slot count and groups are hardcoded to six even when maxLength changes, so custom maxLength does not change rendered slots. Only digits are accepted. Accessible input label defaults to “One-time password input.” Numeric filtering and onComplete are forwarded in sequence; caller still owns verification, error, and submission state. Slots are display views of the single input, not individually editable fields.
- **Flavors/source:** One six-digit layout; custom maxLength is an API variation but does not alter the fixed slot design. Reduced-motion and filled/active slot states inspected. Catalog records input-otp/Motion/Lucide/smoothui-utils.
- **Flozio fit:** A verification-code entry step in an actual authentication flow; connect to secure validation, resend/error feedback and submission rather than treating the visual alone as authentication.

### page-preloader

- **Appearance/use:** Full-screen fixed (or parent-absolute) status overlay with four exit treatments: two-part curtain, bottom-up staggered stairs, seeded pixel grid, or cycling words. Default is a single curtain-colored screen, default hold 1400 ms when uncontrolled. Pixel order is deterministic.
- **Motion/trigger:** Controlled `active` keeps overlay until caller turns it off; uncontrolled `defaultActive=true` holds for duration then exits and calls onComplete. Words rotate every 480 ms during hold. Each variant has a distinct exit timing/stagger. Reduced motion sets hold duration and exit to zero and disables word cycling. Fullscreen mode locks body overflow and restores prior inline value on cleanup.
- **API/dependencies:** active/defaultActive, background class, className, columns=6, container, duration, onComplete, variant, words. Motion, React timers/memo, smoothui-utils.
- **Limits:** Default uncontrolled mode covers page immediately on mount and should be used deliberately. `role=status` announces static “Loading,” while visual word changes do not describe actual progress. Caller must avoid overlaying useful content indefinitely in controlled mode. No progress/cancel/timeout guard; words empty/invalid columns not validated. Global body scroll lock is used only for full-screen mode. This is a visual transition, not a real loading coordinator.
- **Flavors/source:** Curtain/stairs/pixel/words implementations and controlled/uncontrolled, reduced-motion, absolute-container behavior compared. Catalog records Motion and smoothui-utils.
- **Flozio fit:** Brief initial navigation or route transition only when real work justifies blocking; prefer inline loading for actions so the site remains usable.
### parallax-layers

- **Appearance/use:** Absolute full-size stack of caller-supplied layers; each layer has stable id/content/depth and optional blur/opacity. Scroll shifts layers by depth through configurable range (80 px default) to create separation. Optional fine-pointer parallax adds up to 20 px movement; direction can be vertical, horizontal, or both.
- **Motion/trigger:** `useScroll` on wrapper (or provided scroll container) drives spring-smoothed progress from default offset `start 0.95` to `end 0.6`. Pointer movement around center drives separate spring values and resets on leave. Reduced motion forces both translations to zero. No pointer tracking on touch/coarse pointers.
- **API/dependencies:** Required `layers: {id,content,depth,blur?,opacity?}[]`; direction, range, pointerParallax, container ref, className. Motion scroll/springs/transforms/reduced-motion, matchMedia, smoothui-utils.
- **Limits:** Outer wrapper is only `relative`; because all layers are absolute it has no intrinsic height, so parent/className must set dimensions. Depth and opacity are not clamped; caller should use intended ranges. Scroll offset is fixed in source and has no prop override. Layer contents are all rendered at once; not an interactive-layer manager. Pointer parallax adds to scroll offset rather than replacing it.
- **Flavors/source:** Vertical/horizontal/both direction and optional pointer parallax compared; layer depth/blur/opacity are per-item variation. No separate implementation files.
- **Flozio fit:** Depth treatment for a deliberately sized hero/product illustration; keep text and controls out of moving layers or supply independent accessible content.

### per-character-rise

- **Appearance/use:** Splits a string into Unicode code points and staggers each character upward 32 px with fade; crisp, no blur, designed for large headlines. Preserves spaces with nonbreaking space characters so words do not wrap internally.
- **Motion/trigger:** Mount entrance or one-time viewport trigger; 0.7 s per character, 24 ms default stagger, optional initial delay. Reduced motion makes all characters visible immediately. Visual characters are aria-hidden and wrapper labels the complete original string.
- **API/dependencies:** Required string children; className, delay/stagger in ms, triggerOnView. Motion `useInView`/reduced-motion hooks, React ref.
- **Limits:** Animation duration grows with character count due to 24 ms stagger; use short copy. `Array.from` handles code points but not grapheme clusters (combining sequences/emoji ZWJ can split into multiple visual pieces). Spaces become nonbreaking, so long text may overflow instead of wrapping naturally. Triggered content stays hidden until first view.
- **Flavors/source:** Immediate/once-on-view and reduced-motion paths; no direction/ease/duration customization. Catalog lists Motion and smoothui-utils (source imports Motion/React only).
- **Flozio fit:** A short authored hero phrase with controlled line length; avoid long paragraphs and test text wrapping with actual font/locale.

### per-word-crossfade

- **Appearance/use:** Splits plain text on spaces and reveals words with a subtle 8 px upward drift and fade, keeping a regular space between words. Built for calm heading/prose emphasis, not character animation.
- **Motion/trigger:** Default entrance on mount or one-time intersection trigger; 0.7 s per word, 70 ms default stagger plus optional delay. Reduced motion displays text immediately. Animated words and separators are aria-hidden; wrapper has the original accessible label.
- **API/dependencies:** Required string children; className, delay/stagger in ms, triggerOnView. Motion `useInView`/reduced-motion and React.
- **Limits:** Splitting on literal spaces collapses repeated spaces and does not preserve tabs/newlines; punctuation remains attached to tokens. Long copy incurs a long stagger; only string content. Triggered text remains visually absent until it enters view, then animates once.
- **Flavors/source:** Immediate/once-on-view and reduced-motion paths; no other split mode or duration/ease prop. Catalog lists Motion/smoothui-utils though implementation imports Motion/React only.
- **Flozio fit:** Short heading or one concise sentence where word rhythm matters; keep text content concise and preserve readable fallback copy.

### perspective-text-3d

- **Appearance/use:** Plain text split by lines or words, placed on a CSS 3D plane with each segment separated along Z (40 px default); plane can tilt statically, respond to pointer, or rotate with scroll. Default split is words, default perspective 800 px, maximum tilt defaults 8° X/10° Y.
- **Motion/trigger:** `driver=static` tilts to configured angles immediately; pointer driver maps pointer position across wrapper to tilt and resets on leave; scroll driver springs X/Y rotation across scroll progress. Reduced motion replaces the 3D display with an ordinary pre-line paragraph. An sr-only copy is provided while visual segments are aria-hidden.
- **API/dependencies:** text or string children; driver scroll/pointer/static, split lines/words, container ref, depth, perspective, rotateX/Y, className. Motion scroll/spring/reduced-motion and smoothui-utils.
- **Limits:** Pointer mode stores every pointer movement in React state and can rerender the component frequently. Word split normalizes whitespace; line split drops empty lines. No inline formatting. Default static driver still applies a 3D tilt. Custom depth/perspective/tilt have no validation. Wrapper accessibility copy is plain text, not a heading semantic.
- **Flavors/source:** Three drivers and two split modes compared; reduced-motion plain paragraph is separate rendering path. Catalog records Motion and smoothui-utils.
- **Flozio fit:** Short editorial headline on an illustrative surface; use static or subtle angles and avoid critical dense copy that should remain flat/readable.
### photo-stack

- **Appearance/use:** Three visible overlapping photo cards, front card largest and rear cards offset/shrunk with a white wash; front caption can show name/role. Front card can be dragged horizontally in either direction or clicked to cycle to the back; next card becomes front.
- **Motion/trigger:** Motion drag on front card (disabled under reduced motion), spring-resting positions; onDragEnd cycles regardless of drag direction/distance. A guard swallows the click following a drag to avoid double cycle. Front card supports Enter/Space and focus; reduced motion makes position transition instant and removes drag.
- **API/dependencies:** Required photos `{id,src,alt,name?,role?}[]`; optional className/onCycle(newIdOrder). Motion/reduced-motion and smoothui-utils.
- **Limits:** Card is a clickable `div` with button role only for front card; image alt remains exposed in addition to card label, potentially giving nested/redundant accessible content. No explicit previous/next controls or announced order changes. State stores initial array indices and does not reconcile when photos prop changes. Empty list has no cycleable card. More than three cards share the same rear position.
- **Flavors/source:** Drag/click/keyboard and reduced-motion paths inspected; first card starts on top; direction has no meaning because all drag releases cycle. Catalog records Motion and smoothui-utils.
- **Flozio fit:** Small portfolio/team portrait deck or product-image teaser; provide explicit controls and selection announcements if cycling is needed for important content.

### phototab

- **Appearance/use:** Square-ish image panel with a floating pill tab bar near the lower edge; selecting a tab switches to its image and icon/label. Hovering a tab draws a spring-animated pill highlight behind it. Default height 400 px; tab list translates into view at medium-width hover.
- **Motion/trigger:** Built on Radix Tabs for selection and roving keyboard behavior; hover state separately measures the hovered trigger and animates highlight geometry. Reduced motion makes highlight changes instant. Each tab panel lazy-loads its image.
- **API/dependencies:** Required tabs `{name,icon,image}[]`; defaultTab, height, className, imageClassName, tabListClassName, tabTriggerClassName. Radix Tabs, Motion, useLayoutEffect, smoothui-utils not imported directly.
- **Limits:** Hover highlight is mouse-specific and does not follow keyboard focus; actual tab selection remains Radix behavior. Values replace whitespace with hyphens, but distinct names can still collide after normalization; duplicate names collide in keys. Empty tabs/default selection is not specially handled. Image alt is just tab name and no loading/error placeholder. Fixed 400 px image width attribute despite configurable height; styling may need override for responsive use.
- **Flavors/source:** Default tab and image/tab style class overrides; Radix keyboard selection vs pointer-only hover highlight compared. Catalog records Radix Tabs and Motion.
- **Flozio fit:** Visual feature/product gallery with a few named panels; retain an obvious selected state for keyboard/touch users and supply meaningful image alt text.

### pinned-list

- **Appearance/use:** One list partitioned into pinned items first and unpinned items after, with optional divider, empty-pinned message, custom item renderer/icon/meta, pin rail and animated reorder. Default max five pinned. Pin launches a short damped landing pop; rows closing the gap stagger slightly.
- **Motion/trigger:** Click or keyboard Enter/Space/P toggles pin; arrows move focus between rows, Home/End jump. Roving tabindex keeps one row tabbable. Focus is explicitly restored to a row after it moves groups. Controlled `pinnedIds` or internal state initialized from `item.pinned`; calls onPinnedChange. Reduced motion makes transitions instant.
- **API/dependencies:** Required items `{id,title,pinned?,meta?,icon?}[]`; pinnedIds, onPinnedChange, maxPinned, label, emptyPinnedMessage, renderItem, showDivider, className. Motion, Lucide Pin, React, smoothui-utils.
- **Limits:** Custom `renderItem` content is nested inside a `role=button` row, so nested links/buttons can create invalid interactive nesting. Uncontrolled pinned state is seeded once and does not resync later `item.pinned` props; use pinnedIds for control. At maxPinned all unpinned rows signal aria-disabled and cannot be pinned. IDs must be unique/stable. Default list label is “Pinnable items”; row labels include pin/unpin action and title.
- **Flavors/source:** Controlled/uncontrolled pin state, custom row rendering, max-pinned limit, empty state, divider, focus restoration and reduced-motion paths inspected. Catalog records Motion/Lucide/smoothui-utils.
- **Flozio fit:** Saved/pinned projects, templates, or favorites where users rearrange priority; use custom row content without nested controls, or adjust semantics before embedding action links.

### pixel-brush-canvas

- **Appearance/use:** Editable pixel-art grid drawn on a 2D canvas, default 16x16 cells at 20 CSS px each, optional gridlines, cursor outline, nine-color palette and five tools: pencil, eraser, flood fill, straight line, rectangle outline. Default palette includes neutrals and saturated primaries.
- **Motion/trigger:** Pointer capture supports pencil/eraser strokes; fill runs iterative stack-based flood fill; line/rectangle commit on pointer release. Keyboard-focused application grid moves cursor with arrows, paints/sets anchor with Space, selects pencil/eraser/fill with B/E/G, and undo with Ctrl/Cmd+Z. Imperative ref exposes clear/undo/getPixels/toDataURL; onChange gets a copied Uint8Array snapshot for mutations. DPR capped at 2.
- **API/dependencies:** brush/color (uncontrolled when omitted), grid, width/height, pixelSize, initial 2D index array, palette, showTools, callbacks, imperative ref. Canvas 2D, pointer capture, React hooks/imperative handle, Motion reduced-motion hook, smoothui-utils. Undo history capped at 50 snapshots.
- **Limits:** `role=application` changes screen-reader interaction mode; keyboard help is not visibly explained, and only pencil/eraser/fill have letter shortcuts (line/rect via tool UI). `initial` resets when dimensions change but otherwise does not continuously control pixels; changing palette redraws indices with new colors. Values outside palette fall back to first color for draw. The canvas has no intrinsic semantic per-cell tree; accessibility depends on cursor live announcement. Large grids increase canvas/memory work; PNG export uses native canvas taint rules.
- **Flavors/source:** Built-in tools shown/hidden, controlled/uncontrolled brush/color, initial artwork, dimensions/grid, pointer and keyboard workflows, imperative API reviewed. Catalog records Motion and smoothui-utils though source uses Canvas/React.
- **Flozio fit:** Interactive pixel-art editor for a playful customization surface or product illustration task; not a general photo editor. Put tool instructions and undo/clear controls in the surrounding product flow.
### pixel-flow-field

- **Appearance/use:** Animated field of pixel-like cells sampling either a rasterized word or a caller image; cells can be square, circle, or cross, colored across a three-stop dim/accent/ink ramp. Pointer movement/down disturbs the field; scatter prop changes seed and disperses/reforms it. Children are overlaid above the decorative field.
- **Motion/trigger:** Canvas controller renders a procedural flow field with source sampling, cell deformation, scatter, and pointer impulses. It pauses when outside viewport, document hidden, `paused`, or reduced motion (then renders a still frame). ResizeObserver tracks canvas. Image source loads async with CORS; failed/tainted image falls back to text. WebGL/canvas unsupported path is a static dotted CSS pattern.
- **API/dependencies:** text (short word default), src, cellSize, gap, colors, pointerRadius/Strength, scatter counter, shape, speed, weight, paused, className, children. Canvas shader/controller, ResizeObserver/IntersectionObserver/RAF, document fonts/image loading, Motion reduced-motion, smoothui-utils. Values clamp some params (cell step min, gap/speed nonnegative, pointer strength 0–1).
- **Limits:** Image sampling requires CORS-readable pixels; fallback text is used on image failure. Static unsupported fallback is a generic dot field, not the text/image silhouette. Canvas is aria-hidden; meaning should be carried by children. Short text and heavy font weights sample best. Pointer motion is active on touch too and may compete with gestures; no per-cell interaction. No visual rendering verification performed.
- **Flavors/source:** Three cell shapes, text/image sources, palette ramp, pointer disturbance, scatter, reduced-motion/paused, and static support fallback inspected. Catalog records Motion/smoothui-utils.
- **Flozio fit:** Decorative branded pixel treatment around short copy or a supplied image; not a content image substitute. Put readable copy in children and use the source CORS rules for remote assets.

### power-off-slide

- **Appearance/use:** 224 px-wide rounded track with shimmer text and draggable circular power icon. Slide thumb right beyond 160 px threshold to show “Shutting down...” and call onPowerOff, then reset after duration (default 2 s).
- **Motion/trigger:** Motion drag constrained to 168 px, no momentum; successful slide awaits thumb animation then enters confirmation state. Failed slide springs back. Reduced motion disables dragging entirely and sets transitions instant. A per-frame hook cycles shimmer CSS position while mounted; reset uses timeout.
- **API/dependencies:** onPowerOff, label, duration, disabled, className. Motion gesture/animation/motion-value/reduced-motion hooks and Lucide Power.
- **Limits:** Thumb is focusable but has no button role, accessible label, or keyboard action; in reduced-motion mode the only trigger (drag) is disabled, so the action is unavailable. Disabled is expressed with aria-disabled on a non-button. The action fires once on successful drag but reset timer is not cleaned up on unmount; no controlled state/cancel/retry. `duration=0` is not guarded for the repeating shimmer math. This is a visual demo action, not system shutdown.
- **Flavors/source:** Default/disabled/reduced-motion paths inspected; no alternate visual variant. Catalog records Motion and Lucide.
- **Flozio fit:** Use only as a playful confirmation for a safe app-local action after fixing keyboard/reduced-motion operation; never imply it shuts down a device/service.

### price-flow

- **Appearance/use:** Two vertically rolling digit windows display a zero-padded two-character number. Tens and ones independently slide up/down when their digit changes; ones begins 50 ms after tens.
- **Motion/trigger:** Prop `value` change detects changed digits and adds CSS animation classes, removing them on `animationend`. It is driven solely by value updates; no internal controls or reduced-motion handling are present in this component source.
- **API/dependencies:** Required numeric value and optional className. React state/refs and CSS animation classes defined by package styling; smoothui-utils `cn`.
- **Limits:** Formats with `toString().padStart(2,"0")`, but only renders first two characters; values over 99, decimals, negatives, or non-integers do not display correctly. No currency symbol/locale formatting or accessible output wrapper. Delayed ones animation timeout is not cleaned up, and cleanup depends on animationend firing. No reduced-motion branch in source.
- **Flavors/source:** Increasing/decreasing digit motion and independently changing tens/ones inspected. Catalog dependency record should be followed for styles; component itself imports React/smoothui-utils.
- **Flozio fit:** Tiny integer price/count display from 00–99 with an external label; for real prices use locale-aware accessible text and respect reduced motion.

### prism-sweep-transition

- **Appearance/use:** Child content sits inside a rounded clipped wrapper with a full-size WebGL prism-like colored light field sweeping across it. Four tones (`prism`, `chroma`, `aperture`, `beam`) alter palette/field configuration; direction left/right/up/down.
- **Motion/trigger:** Changing `transitionKey` cancels any prior sweep and plays a shader sweep (default 1240 ms, minimum 80 ms); content swaps at 52% progress, then an 82 ms outro completes and calls onRest. Direction and tone update shader controller. Reduced motion or unavailable WebGL swaps children immediately and calls onRest. Shader controller schedules a RAF draw loop while mounted even when not sweeping; sweep playback updates travel/opacity.
- **API/dependencies:** Required children and transitionKey; direction, duration in ms, tone, onRest, className. WebGL, canvas, custom GLSL, RAF, Motion reduced-motion, smoothui-utils.
- **Limits:** Shader failure has no visible CSS sweep fallback; content still swaps. Canvas overlay is pointer-events none and wrapper clips overflow. The continuous draw loop runs idle while mounted, so avoid many instances. No live-render validation. Caller must change key for a transition; new children alone replace content without a sweep. No semantics for transition status.
- **Flavors/source:** Four directions and four tone presets, keyed transition, reduced-motion and no-WebGL immediate paths examined; source maps all tones to shared shader params. Catalog records Motion/smoothui-utils.
- **Flozio fit:** Branded transition between two small product states/illustrations; avoid full-page frequent sweeps and keep important copy readable throughout.
### product-card

- **Appearance/use:** E-commerce card with full-bleed square product image, optional badge and wishlist heart, title, optional star rating, current/original price and discount percent, and Add-to-cart button. Card enters with fade/up-scale; hover-capable devices zoom the image and reveal wishlist; cart click changes button to “Added” with check icon for two seconds.
- **Motion/trigger:** Motion viewport entrance once; hover behavior only enabled for fine-pointer devices; reduced motion removes entrance/image/button movement. Wishlist toggles local heart and calls onWishlist. Add action calls onAddToCart and local confirmation, then resets after timeout.
- **API/dependencies:** Required title/image/price; currency="$", originalPrice, rating, badge, callbacks, className. Motion, SmoothButton, internal SVG icons, useId, matchMedia, smoothui-utils.
- **Limits:** Price is basic currency prefix plus number, not locale formatting. Discount math assumes meaningful positive original price; rating range is not clamped. Wishlist/add states are local only; no controlled prop or real cart/wishlist data. Add reset timeout is not cleaned up. Article accessible label is `title - currency+price`, while visible text also exposes title/price; rating has an accessible label. Sale/new badge text is source-driven. Image alt duplicates product title. No stock/variant/quantity/error/loading state.
- **Flavors/source:** Badge/no badge, discount/no discount, rating optional, fine-pointer hover/touch fallback, and add/wishlist states inspected. Catalog records SmoothButton, Motion, smoothui-utils.
- **Flozio fit:** Product catalog card prototype, especially for visual browsing; wire real pricing/cart state and locale formatting before representing actual commerce.

### progressive-blur

- **Appearance/use:** Absolute backdrop veil built from 2–12 stacked CSS backdrop-filter layers (default 6, max blur 24 px), with directional top/bottom/left/right ramp or radial center-out ramp. Optional children render above the blur and remain interactive; default direction is bottom.
- **Motion/trigger:** Layers derive decreasing blur radii and progressive CSS mask gradients; optional 250 ms fade-in after mount. Reduced motion skips fade. `intensity` controls layer opacity and is clamped 0–1.
- **API/dependencies:** blur, children, className, direction, fadeIn, intensity, layers. CSS backdrop-filter/masks, Motion reduced-motion hook, React mount state, smoothui-utils.
- **Limits:** Outer wrapper is absolute inset-0 and pointer-events-none, so caller must position/size the parent; children wrapper re-enables pointer events. Browser support for backdrop-filter and masks determines effect quality; there is no alternate visual fallback. Layer count is clamped 2–12; blur radius itself is not clamped. Decorative blur is aria-hidden and should not obscure required content.
- **Flavors/source:** Five directional modes and fade/reduced-motion paths inspected. Catalog identifies CSS/Motion dependency.
- **Flozio fit:** Gradient-like readability veil over the lower edge of a hero photo/video; keep the real content and controls outside the blurred stack.

### radial-circles-transition

- **Appearance/use:** Preset wrapper around the shared SDF blob transition, selecting the `radial` variant: small circles arranged in radial sectors expand/merge into an organic reveal while keyed content changes.
- **Motion/trigger:** Changing transitionKey triggers the shared WebGL SDF animation; default duration 1120 ms. Underlying component swaps children during transition and calls onRest after completion. Reduced motion and WebGL initialization failure update content immediately.
- **API/dependencies:** Required children and transitionKey; optional duration, onRest, className. Local SdfBlobTransition; WebGL canvas/GLSL, resize/RAF, Motion reduced-motion, smoothui-utils.
- **Limits:** Exposes only radial pattern, no direct control for shader color/opacity/size. Requires caller to change key; a child prop update without a key change updates content without the transition. Shader failure has no visible CSS equivalent, although content still updates. No live visual verification.
- **Flavors/source:** Compared against shared circle/warped/merge/final presets; this wrapper fixes radial. Catalog registry dependency includes sdf-blob-transition.
- **Flozio fit:** One-off visual state change for a small illustration or product visual; use sparingly and ensure reduced-motion/fallback state is comprehensible.

### ransom-note

- **Appearance/use:** Each Unicode code point becomes a scrapbook-paper character with seeded random font family, paper color, scale, rotation and skew. Non-whitespace chars get rounded paper scraps with shadow/ring; the text wraps as a row. Seed + text gives repeatable composition.
- **Motion/trigger:** `assemble` flies scraps into their resting positions with staggered springs; `jitter` loops mirrored small rotations; `none` renders static scattered scraps. Reduced motion disables both animation modes. An sr-only full text copy is exposed and visual collage is aria-hidden.
- **API/dependencies:** Required text; animate none/assemble/jitter, fonts, intensity 0–1 (clamped), palette, max rotation, seed, stagger in seconds, className. Motion and smoothui-utils.
- **Limits:** Random per-character styling can reduce legibility; output uses code points rather than grapheme clusters, so combined emoji/diacritics may fragment. Spaces are preserved and not paper-colored. Empty fonts/palette fall back to internal defaults. Continuous jitter has no pause control and should be avoided for long text; no reduced-motion issue because it becomes static.
- **Flavors/source:** Three animation modes, deterministic seed, custom fonts/palette/intensity/rotation and reduced-motion static path inspected. Catalog records Motion/smoothui-utils.
- **Flozio fit:** Short playful campaign headline or limited-edition accent, not product instructions, pricing, or dense body copy.
### reviews-carousel

- **Appearance/use:** Three overlapping stacked review cards: active full-size readable quote with author/title, earlier cards fade/blur away, later cards sit progressively smaller/back. Optional previous/next controls and indicator dots; height defaults 300 px. It filters `excludeIds` before display.
- **Motion/trigger:** Click navigation/indicators changes active index; optional autoplay advances every 5 s and wraps to first. Window-level ArrowLeft/ArrowRight listener changes index. Reduced motion sets card translation/scale to neutral but source still provides spring animate config and CSS opacity/filter transitions.
- **API/dependencies:** Required reviews `{id,author,title,body}[]`; excludeIds, autoplay/interval, height, indicators/navigation toggles, className. Motion, SmoothButton, Lucide chevrons, React interval, smoothui-utils.
- **Limits:** Keyboard arrows are global and can hijack keys while users focus unrelated controls/inputs. Autoplay does not pause on hover/focus and has no pause button. Reviews are caller-provided and not verified social proof. Active index is not reset when filtered reviews change; empty list yields maxIndex -1 and clamp/navigation edge cases. Indicator accessible labels are Spanish (“Ir al testimonio…”), regardless of page locale. No aria-live announcement of changed quote.
- **Flavors/source:** Autoplay/manual, filtering, optional indicators/navigation, card transitions and reduced-motion styling inspected. Catalog records Motion/SmoothButton/Lucide.
- **Flozio fit:** Only use verified, permissioned customer statements; otherwise showcase product scenarios. Add local keyboard scope and pause control before using autoplay.

### rich-popover

- **Appearance/use:** Radix popover with a caller-supplied trigger; content is a dark rich tooltip card with optional linked title, icon (defaults to YouTube mark), description, metadata chip, and action button/link. Arrow and top/bottom/left/right placement; align start/center/end.
- **Motion/trigger:** Radix PopoverTrigger opens by click and provides keyboard/focus behavior; Radix positions content with sideOffset 8 and portal. Motion styles describe blur/scale/fade entrance and exit; reduced motion uses opacity-only instant styles.
- **API/dependencies:** Required title and trigger; href/actionHref/actionLabel/onActionClick, description/icon/meta, side/align, className. Radix Popover, SmoothButton, Motion, Lucide Clock/ExternalLink/Play; default YouTube SVG.
- **Limits:** Action button is rendered when `actionLabel` exists even without `actionHref` or `onActionClick`, producing an inert button. Title link always opens new tab with noopener/noreferrer; action link does same. Exit prop is on Motion child but component is not wrapped in Motion AnimatePresence, so source does not establish that exit animation will run before Radix unmounts. Trigger must satisfy Radix `asChild` requirements (single compatible element). Content copy/action must be supplied by caller; this is not a video player.
- **Flavors/source:** Link/no-link title, action-link/callback/inert action, optional icon/meta/description, side/align and reduced-motion styles inspected. Catalog includes Radix, Motion, SmoothButton.
- **Flozio fit:** Contextual resource/help popover with a clear title, short description, and working next action; do not imply video playback unless wired.

### rolling-text

- **Appearance/use:** Odometer/split-flap roll per grapheme: each visible character cycles through a short ramp of glyphs before landing on its target; spaces remain fixed. Direction up/down, with default four intermediate glyphs and a pool from unique target characters (or caller glyph string/default alphanumeric pool).
- **Motion/trigger:** Trigger modes mount, first in-view, pointer hover on a fine-hover device, or manual rising edge of `playing`; per-character 500 ms roll and 40 ms default stagger. Replays by incrementing playCount; reduced motion emits plain text immediately. Screen readers receive one sr-only text copy; animated columns are aria-hidden. Uses Intl.Segmenter for grapheme clusters when available, fallback spreads code points.
- **API/dependencies:** Required text; trigger, playing, direction, glyphs, rampLength, duration/stagger in ms, className. Motion, Intl.Segmenter, matchMedia, React; catalog records Motion/smoothui-utils.
- **Limits:** Ramp glyph selection uses Math.random during memoized render; server and client may generate different ramps during SSR hydration. Hover can replay on every pointer entry with no cooldown; no pause control once triggered. Nonpositive/large duration/stagger and empty/odd custom glyph pools are not validated. Fallback grapheme segmentation may split joined emoji/combining characters. Keep short because each character animates independently.
- **Flavors/source:** Four triggers, two directions, custom/default glyph pools, ramp length, repeat manual trigger and reduced motion inspected. No separate source implementations.
- **Flozio fit:** Brief playful numeric/label headline where rotating glyphs suit the tone; avoid prices, IDs, instructions, or long copy.

### scale-down-fade

- **Appearance/use:** One text string enters as a single inline unit from 1.04 scale, 8 px lower, and opacity 0 into normal size. Designed as restrained settle-in for short product labels/headlines.
- **Motion/trigger:** Entrance on mount or one-time intersection with optional delay; 0.52 s ease-out. Reduced motion shows the copy immediately. Whole span exposes an aria-label equal to its child string.
- **API/dependencies:** Required string children; className, delay in ms, triggerOnView. Motion `useInView`/reduced-motion, React ref.
- **Limits:** Text-only with no word/line controls or duration/easing props. Triggered text is visually hidden until first view. aria-label duplicates the visible string and may be redundant on a generic span. No replay after first view.
- **Flavors/source:** Immediate/once-on-view and reduced-motion paths inspected. Catalog lists Motion and smoothui-utils (source imports Motion/React).
- **Flozio fit:** Small eyebrow/title reveal; preserve a readable no-motion state and avoid stacking this with multiple competing entrance effects.
### scramble-hover

- **Appearance/use:** Native button styled as inherited text; on fine-pointer hover/focus, characters rapidly become random letters/digits/symbols while spaces stay fixed, then resolve back to original copy. Defaults 600 ms total and 30 ms scramble interval.
- **Motion/trigger:** Hover or focus starts interval and timeout; pointer leave/blur cancels both and restores exact children. Reduced motion and non-hover devices skip animation (focus handler is only attached for hover-capable media). Native button activation is otherwise a no-op.
- **API/dependencies:** Required string children; className, duration, speed. React state/timers, matchMedia; no animation library.
- **Limits:** It is semantically a button but has no click action; do not use for decorative labels unless a real action is attached (API has no action prop). Timer refs are not cleared on unmount or when children change during animation; no validation for speed/duration (zero/negative speed may be invalid). `split("")` works by UTF-16 code unit and can scramble emoji/combined characters incorrectly. Focus animation is disabled for coarse-pointer devices, even when keyboard focused. No live-region strategy beyond button text.
- **Flavors/source:** Fine-pointer and reduced-motion preference paths; focus and pointer trigger share logic. No custom glyph pool.
- **Flozio fit:** Only a playful interactive button with a clear actual action; not for passive headings because button semantics imply activation.

### scroll-image-reveal

- **Appearance/use:** Scroll-progress image with five reveal masks: wipe, opposing curtain, centered circle, repeating blinds, or scale/fade from overscan. Direction controls wipe/blinds horizontal side and curtain vertical side. Image counter-parallaxes up to 60 px by default; customizable rounded class and required alt.
- **Motion/trigger:** Motion `useScroll` on wrapper (custom container/offset supported), spring-smoothed and multiplied 2.5x then clamped. `once` stores max progress so reveal stays open after scrolling back. Reduced motion removes masks, scaling, opacity reveal and parallax, leaving a static image.
- **API/dependencies:** Required src/alt; mask, direction, offset, container ref, once, parallax, rounded, className. Motion scroll/spring/transforms/reduced-motion and smoothui-utils.
- **Limits:** Outer frame and image are positioned/absolute with no intrinsic aspect ratio; caller must provide frame dimensions through className/layout. Remote image loading/errors have no placeholder. Blinds direction only distinguishes horizontal vs vertical axis in source; wipe direction left means uncover from right edge and right means from left. CSS clip-path/mask support affects effect. Source requires alt but caller must ensure accurate description.
- **Flavors/source:** Five mask modes, directional variants, once/reversible, custom offset/container and reduced-motion static image inspected. Catalog records Motion/smoothui-utils.
- **Flozio fit:** Storytelling/product image reveal where image contributes to the narrative; assign a deliberate aspect ratio and keep essential information in nearby text.

### scroll-progress

- **Appearance/use:** Four scroll indicators: gradient bar, SVG ring, large numeric percent, or segmented dash row. Position modes top/bottom/fixed-corner-sticky/inline; optional “read” label. Default is top bar, 4 px track, brand color, spring-smoothed.
- **Motion/trigger:** Motion useScroll measures viewport or supplied container; progress maps 0–100 and is rounded for labels/aria. `smooth` spring can be disabled; reduced motion always uses direct scroll progress. Bar translates a full-width gradient rather than scaling; ring uses SVG pathLength; segments spring their fill.
- **API/dependencies:** variant, position, container ref, thickness, color, showLabel, segments=8, ring size=56, smooth, className. Motion scroll/spring/value hooks, SVG/CSS, smoothui-utils.
- **Limits:** Position styles use sticky (including the name `fixed-corner`, which is still sticky bottom-right), so behavior depends on ancestor scrolling/overflow. Inline opts out of sticky. Invalid tiny size/thickness/segment counts are not broadly clamped; ring radius can become negative if thickness exceeds size. `showLabel` text differs by variant (ring shows percent, number says read, bar sr-only percent read). No semantic content/topic context beyond generic “Reading progress.”
- **Flavors/source:** All four visual modes, four positions, smooth/direct and reduced-motion paths compared. Catalog records Motion/smoothui-utils.
- **Flozio fit:** Long-form guide/case study reading progress; use inline or sticky placement intentionally and ensure it does not obscure navigation/content.

### scrollable-card-stack

- **Appearance/use:** Perspective deck of stacked profile cards; wheel/touch/keyboard moves one current card at a time. Earlier cards disappear/fade, later cards scale and layer behind; current card supports hover treatment, profile link, and card indicators as tabs. Defaults 384 px card height, 1000 px perspective, 180 ms transition.
- **Motion/trigger:** Wheel delta past threshold advances/retreats with a 300 ms guard; touch swipe threshold is 100 px; keyboard and tab indicators navigate. A timer unlocks scroll after transition. Reduced motion removes card scale/blur/vertical offsets. Live region announces current card; container uses `role=application`, `touch-action:none`, and keyboard handlers.
- **API/dependencies:** Required items with id/name/handle/avatar/image/href/imageAlt; optional cardHeight, perspective, transitionDuration, className. Motion values/reduced-motion, wheel/touch events, React timers/state, smoothui-utils.
- **Limits:** Application role and touch-action none claim the entire interaction area; may interfere with screen-reader/browser navigation and page scrolling. Item changes do not explicitly clamp currentIndex; timer callbacks are not cleaned up on unmount. Uses href as a profile link and caller image data; no empty-list-specific navigation UI. Wheel navigation requires threshold and rate limiting; card set is easier with a small number. Reduced motion affects transform but the widget remains a perspective application.
- **Flavors/source:** Wheel/touch/keyboard/tab navigation, hover, reduced-motion, and configured height/perspective/duration paths inspected. Catalog records Motion/smoothui-utils.
- **Flozio fit:** Small people/story card browser where a deck metaphor is central; for primary content use a normal list or carousel with less intrusive scroll capture.
### scrubber

- **Appearance/use:** Horizontal 36 px track with fill width, optional centered tick marks (9 default), left label, two-decimal monospace value, and a small thumb that grows on hover/drag. It is a single slider, not a media-only control.
- **Motion/trigger:** Pointer down captures pointer and maps x position to min–max; pointer move updates while dragging. Arrow keys step, Home/End go to bounds. Controlled `value` or internal `defaultValue`; onValueChange fires for interaction. Fine-pointer hover and drag emphasize thumb; reduced motion makes thumb spring instant.
- **API/dependencies:** label=Value, min=0/max=1, step=.01, decimals=2, ticks=9, value/defaultValue, onValueChange, className. Motion, React, matchMedia, smoothui-utils.
- **Limits:** Track is `role=slider` and focusable with keyboard semantics; no orientation prop and pointer math uses horizontal x. `step=0`, max<=min, decimals invalid/large and out-of-range controlled value are not validated; pointer division can encounter zero-width track. Touch-action none means drag consumes gesture. Label/value are caller-facing but `label` doubles as accessible name; ensure it identifies the setting and units.
- **Flavors/source:** Controlled/uncontrolled, pointer/keyboard input, tick count, fine-hover, reduced motion inspected. No alternate value display/layout implementation.
- **Flozio fit:** A real continuous setting (intensity, scale, playback position) with visible units/help; use native range input when simple platform control semantics are preferable.

### sdf-blob-transition

- **Appearance/use:** Shared WebGL1 signed-distance-field transition with organic rose/apricot/mint blobs and edge flecks; variants circle, warped circle, two-blob merge, radial cluster, and final multi-blob shape. Keyed child swap occurs at midpoint while canvas overlays an isolated rounded wrapper.
- **Motion/trigger:** `transitionKey` change starts progress animation for duration (1120 ms default); shader grows/fills, changes organic edges, then fades; child updates at midpoint and onRest fires after. Reduced motion updates content immediately. Variant changes controller shader uniform; canvas controller/RAF is created on mount and resized to wrapper.
- **API/dependencies:** Required children/transitionKey; variant, duration, onRest, className. WebGL1/GLSL, Motion reduced-motion, canvas/RAF/ResizeObserver, smoothui-utils.
- **Limits:** No CSS fallback when WebGL context/controller creation fails, though child content is immediately updated if no controller. Wrapper does not set intrinsic height; children/parent must size it. Key must change to animate; child change with same key updates without transition. Shader runs per frame while mounted even while idle. No live visual validation.
- **Flavors/source:** Five shader shape variants compared from same GLSL and controller; reduced-motion and unavailable-context paths inspected. This is the shared implementation for organic-merge/radial/circle wrappers.
- **Flozio fit:** Occasional branded switch between small visual states; avoid many simultaneously mounted transitions due to idle RAF and retain a straightforward nonshader state.

### sdf-circle-transition

- **Appearance/use:** Wrapper preset for shared SDF transition with `variant="circle"`, revealing content through a growing and fading circular organic boundary.
- **Motion/trigger:** Same keyed transition behavior, midpoint content swap, duration default 1120 ms, onRest completion and instant reduced-motion path as `SdfBlobTransition`.
- **API/dependencies:** children, transitionKey, className, duration, onRest; local SdfBlobTransition with WebGL1/GLSL, canvas/RAF/resize, Motion reduced-motion.
- **Limits:** Only fixes the circle variant; no shader color/palette controls or WebGL fallback. Content alone changing does not trigger if key remains unchanged. Caller must provide usable size.
- **Flavors/source:** Compared against other SDF variant wrappers; exactly the shared circle preset, not a distinct shader implementation.
- **Flozio fit:** Compact circular reveal between product imagery or status illustrations; use when the circle shape matches the transition purpose.

### shader-reveal-circle-transition

- **Appearance/use:** Wrapper preset for `ShaderRevealTransition` with circle shader variant; a full-size colored shader field expands/fades over content as the keyed state changes. Uses the separate shader-reveal family, not SDF geometry.
- **Motion/trigger:** Same base keyed midpoint-swap flow (default 1080 ms), onRest callback and immediate update under reduced motion or missing WebGL controller. Shader variant is set to circle.
- **API/dependencies:** children, transitionKey, className, duration, onRest; local ShaderRevealTransition custom WebGL1/GLSL canvas controller and Motion reduced-motion.
- **Limits:** Only exposes circle variant; no palette/direction props in the wrapper. WebGL failure skips the effect but content updates. Underlying shared transition owns resource/RAF lifecycle; no visual check performed. Do not conflate with sdf-circle-transition: shaders and appearance families differ.
- **Flavors/source:** Compared against other ShaderReveal wrappers; this fixes circle in the eight-variant shader family. Catalog records Motion/smoothui-utils.
- **Flozio fit:** A branded colored circle sweep between visual states where more chromatic texture is desired than the plain SDF circle; keep content sized and do not use as a blocking page load.
### shader-reveal-luma-transition

- **Appearance/use:** Fixed luma preset from the shared ShaderRevealTransition shader family: horizontal displaced ribbons with fine sine bands, warm gold-to-magenta palette and bright highlights. This is a colored light-field overlay, not an image luma-mask replacement.
- **Motion/trigger:** transitionKey change animates the shared shader field over/under keyed child swap at 52%; default 1080 ms. Reduced motion or absent WebGL controller swaps immediately; onRest reports completion.
- **API/dependencies:** children/transitionKey required; className, duration, onRest. Shared ShaderRevealTransition fixed to variant luma; WebGL1/GLSL/RAF/canvas and Motion reduced-motion.
- **Limits:** No direction/palette props; pattern/palette are fixed. Requires caller-sized content wrapper. No visible CSS shader fallback and idle controller RAF is shared base behavior. No live rendering checked.
- **Flavors/source:** Compared as one of eight distinct shader formulas: luma is ribbon/frequency luminance displacement; differs from noise gate/zoom/circle/wipe/planetary/stripes/push. Reduced-motion/context failure are base paths.
- **Flozio fit:** A short colorful transition between visual states where scan-line texture is intentional; do not treat it as a real brightness/luma mask.

### shader-reveal-noise-transition

- **Appearance/use:** Fixed noise preset: two-scale turbulent noise threshold creates a chunky organic gate with moving edge/glow, pink-to-mint color variation.
- **Motion/trigger:** Shared keyed transition flow, 1080 ms default, content swaps around midpoint and onRest fires after outro; reduced motion/no controller skips shader.
- **API/dependencies:** children and transitionKey, optional className/duration/onRest; wraps ShaderRevealTransition variant noise. WebGL1/GLSL/canvas/RAF, Motion reduced-motion.
- **Limits:** No direct palette/direction/threshold controls; caller must size content wrapper. No visible CSS replacement on WebGL failure. Idle renderer scheduling is inherited from shared implementation.
- **Flavors/source:** Compared against seven other shared shader formulas; noise uses two-scale turbulent threshold and irregular front. Same trigger/API/fallback behavior as sibling wrappers.
- **Flozio fit:** Organic state change for fluid/creative imagery; avoid using for plain copy or frequent interactions.

### shader-reveal-planetary-transition

- **Appearance/use:** Fixed planetary preset: spiral/vortex effect with five sine arms, noisy displacement, central core, and cyan-to-gold coloring. A bright moving field reveals across child content.
- **Motion/trigger:** transitionKey changes the shared shader progress; 1080 ms default with midpoint child swap and callback after finish. Reduced motion and missing WebGL make content update directly.
- **API/dependencies:** children/transitionKey, optional className/duration/onRest; shared ShaderRevealTransition variant planetary; WebGL1/GLSL, canvas/RAF and Motion.
- **Limits:** Fixed vortex palette/shape and no direction control; content wrapper needs sizing. No visible non-WebGL fallback; inherited idle RAF cost and no live check.
- **Flavors/source:** Compared with noise/zoom/circle/wipe/luma/stripes/push formulas; planetary uniquely uses rotating noise-displaced spiral arms/core.
- **Flozio fit:** Transition for a compact orbital/AI/space-themed illustration only when that visual language fits the site; not a generic default effect.

### shader-reveal-push-transition

- **Appearance/use:** Fixed push/pull shader preset: vertical pressure bands and center-directed noise displacement with mint-to-pink coloring and luminous vertical streak. It is an animated overlay reveal, not a physical push of the underlying DOM content.
- **Motion/trigger:** Shared keyed transition starts the shader, swaps child at midpoint of default 1080 ms and calls onRest after outro. Reduced motion/WebGL setup failure skips effect but updates children.
- **API/dependencies:** children/transitionKey; className, duration, onRest; wraps ShaderRevealTransition with `push`; WebGL1/GLSL/canvas/RAF and Motion.
- **Limits:** Fixed vertical flow/palette; no user-defined direction/strength/palette. Requires wrapper sizing; no visible fallback, and base shader loop idles while mounted. No browser validation.
- **Flavors/source:** Compared with seven sibling shader formulas; push uses center-directed displacement and vertical pressure bands, unlike wipe's narrow edge or stripes' barcode shutter.
- **Flozio fit:** Distinctive switch between visual panels in a concept/demo section; use sparingly and keep the underlying content transition clear.
### shader-reveal-stripes-transition

- **Appearance/use:** Barcode-shutter preset in shared shader family: repeated narrow vertical stripes reveal in a diagonal sweep with pink/cyan coloring and bright leading glow.
- **Motion/trigger:** Key change plays shared 1080 ms WebGL overlay with midpoint content swap and onRest callback; reduced motion or missing WebGL updates immediately.
- **API/dependencies:** children/transitionKey plus className/duration/onRest; fixed `stripes` variant of ShaderRevealTransition. WebGL1/GLSL, canvas/RAF, Motion reduced-motion.
- **Limits:** Fixed stripe density, diagonal progression and palette; no tuning controls. Requires sized wrapper and has no visible CSS effect fallback. Shared controller idle RAF/no live browser verification apply.
- **Flavors/source:** Compared with shared shader variants; stripes uses a repeated 42-column UV shutter/barcode mask, distinct from noisy wipe and luma's sine ribbons.
- **Flozio fit:** Stylized transition for a small gallery or product panel; use where graphic stripe language fits and avoid frequent blocking transitions.

### shader-reveal-transition

- **Appearance/use:** Base component for eight shader reveal formulas: turbulent noise gate, central zoom lens, noisy circle, displacement wipe, luma ribbons, planetary vortex, barcode stripes, and vertical noise push/pull. All draw pink/cyan/gold/mint luminous overlays across a clipped rounded content surface.
- **Motion/trigger:** `transitionKey` change cancels prior playback, runs shader progress for default 1080 ms (clamped to at least 80), swaps children at 50%, fades overlay for an 82 ms outro, calls onRest. Direction is encoded per shader, not a prop. Reduced motion or missing WebGL/controller updates children immediately. Context uses DPR max 2 and shared controller schedules RAF draws while mounted.
- **API/dependencies:** Required children and transitionKey; variant defaults noise, duration, onRest, className. WebGL1 context with custom GLSL; canvas, RAF, Motion reduced-motion, smoothui-utils.
- **Limits:** No CSS/image fallback for shader failure; it still changes content immediately. Wrapper has no intrinsic height beyond children and clips overflow. Continuous draw loop runs idle for each mounted instance, a GPU/battery concern for many instances. Child change with unchanged key is immediate, not animated. No live rendering checked.
- **Flavors/source:** All eight formulas inspected side by side: noise organic threshold; zoom lens/seam; circle noisy ring; wipe narrow edge blade; luma frequency ribbons; planetary spiral arms/core; stripes barcode shutter; push center-directed vertical pressure. Each is a shader formula on shared transition timing/context, not eight separate implementations.
- **Flozio fit:** Use a selected preset for occasional product-visual state changes. Keep the underlying state obvious and mount only where needed; do not use as a loading substitute.

### shader-reveal-wipe-transition

- **Appearance/use:** Fixed displacement-wipe preset: a narrow noisy blade travels horizontally, with a cyan-white luminous edge and subtle fill behind it.
- **Motion/trigger:** Shared keyed WebGL sweep (1080 ms default), midpoint child swap and completion callback; reduced motion/controller failure uses direct content update.
- **API/dependencies:** children/transitionKey; optional duration/className/onRest; wraps ShaderRevealTransition with wipe variant. WebGL1/GLSL/canvas/RAF and Motion.
- **Limits:** Direction/palette/edge width fixed; wrapper must be sized; shader unavailable path has no visual replacement and base idle RAF remains. This transition does not move the DOM content itself.
- **Flavors/source:** Compared with seven sibling formulas; wipe uses a narrow noisy moving blade, unlike stripes' repeated shutter bars or noise's broad organic gate.
- **Flozio fit:** Direct visual swap between adjacent product images/states where a horizontal sweep makes sense; keep the effect brief and optional.

### shader-reveal-zoom-transition

- **Appearance/use:** Fixed zoom-mix preset: large central lens expands/contracts with a glowing seam and warm gold-to-pale-cyan color; source explicitly describes it as a central lens rather than a directional sweep.
- **Motion/trigger:** Shared keyed transition with 1080 ms default, midpoint child replacement and onRest; reduced motion or controller unavailable skips shader.
- **API/dependencies:** children/transitionKey plus duration/className/onRest; wrapper selects zoom. Shared WebGL1 shader, canvas/RAF, Motion reduced-motion.
- **Limits:** Fixed centered lens, timing defaults and palette; no custom focal point or scale. Requires caller sizing; no visible CSS fallback and shared idle RAF. Do not infer zooming of the underlying image from the overlay effect.
- **Flavors/source:** Compared against noise/circle/wipe/luma/planetary/stripes/push formulas; zoom uses central lens and seam with progress-shaped brightness.
- **Flozio fit:** A visual handoff between two compact views where a lens motif is intentional; avoid applying it to controls or long-form content.
### shared-axis-x

- **Appearance/use:** Automatically rotating phrase with horizontal shared-axis handoff: outgoing copy fades/scales slightly and moves left, next phrase enters from right; clipped inline box. Default interval 2500 ms.
- **Motion/trigger:** Starts interval on mount, advances and wraps; `AnimatePresence mode=wait` provides exit/entry. Reduced motion fades instantly without spatial movement. `aria-live=polite` exposes updates.
- **API/dependencies:** phrases array required; interval ms and className. Motion AnimatePresence, React interval/state.
- **Limits:** No pause/controlled index; empty list modulo behavior is invalid, and one phrase still triggers repeated announcements. Autoplay continues offscreen and while user interacts. Width is content/parent dependent and overflow is clipped. Short phrases only; no per-phrase dwell control.
- **Flavors/source:** Horizontal direction and reduced-motion path inspected; companion Y/Z use different transitions but same auto-cycle API.
- **Flozio fit:** Rotating a few short hero descriptors; provide pause or avoid persistent auto-rotation for content users need to read.

### shared-axis-y

- **Appearance/use:** Automatic phrase cycle with per-word hard-cut staircase: each incoming word appears at stepped intervals while the whole outgoing phrase is removed; words wrap with a small gap. It is a sharp editorial cascade, not conventional vertical slide.
- **Motion/trigger:** Advances every 2500 ms by default; `AnimatePresence mode=wait`; per-word opacity transitions are effectively zero-duration with 78 ms steps. Reduced motion also makes changes instant. Polite live region announces the rotating phrase.
- **API/dependencies:** phrases, interval ms, className. Motion, React state/interval.
- **Limits:** No pause/controlled state, empty phrase guard, viewport pause, or user-trigger controls. `split(" ")` normalizes whitespace. Live announcements recur indefinitely. Name axis-y refers to staircase word arrival, but source does not translate words vertically.
- **Flavors/source:** Compared against shared-axis-x horizontal movement and shared-axis-z depth scale; this version is opacity-only hard-cut cascade.
- **Flozio fit:** Short rotating phrase where a deliberate word-by-word editorial cut is wanted; avoid for essential continually changing instructions.

### shared-axis-z

- **Appearance/use:** Auto-cycling phrase handoff along a depth metaphor: incoming phrase fades from 0.9 scale with 2 px blur; outgoing fades and scales to 1.06 with slight blur. Clipped inline box.
- **Motion/trigger:** Advances/wraps at default 2500 ms; entry 0.52 s, exit 0.36 s. Reduced motion makes outgoing fade immediate and incoming static. `aria-live=polite` exposes changes.
- **API/dependencies:** phrases array, interval ms, className; Motion, React interval/state.
- **Limits:** No pause/control/visibility awareness; empty array invalid, one-item phrase repeats. Small scale/blur effects remain on changing copy under default mode. Can clip long/wrapped phrases. Ensure users can read rotating content.
- **Flavors/source:** X lateral slide, Y word staircase, and Z scale/depth treatments compared as siblings; all auto-cycle on same interval API.
- **Flozio fit:** A few short brand/product descriptors in a hero; avoid replacing a stable page heading for long periods.

### shimmer-sweep

- **Appearance/use:** Whole string fades/deblurs while gliding 22 px from left to center; intended for hero/section headings. Despite the name, source has no traveling highlight band (that is ShineText).
- **Motion/trigger:** Mount entrance by default or one-time `useInView`; 0.85 s ease-out with optional delay. Reduced motion shows text immediately. Wrapper aria-label exposes full text while animated span is aria-hidden.
- **API/dependencies:** string children, className, delay ms, triggerOnView. Motion, React ref.
- **Limits:** Text-only and whole-string animation; no per-word controls or replay. Triggered text remains visually hidden before it enters view. aria-label duplicates the visible text and may be redundant on generic span. Source uses blur which may be costly for very large heading text.
- **Flavors/source:** Immediate/viewport, delay and reduced-motion paths; distinguish from looping gradient ShineText by code behavior.
- **Flozio fit:** Single headline reveal; when the design needs a literal glint, use ShineText instead, and keep reduced-motion text visible.

### shine-text

- **Appearance/use:** Text-only clipped linear gradient with a bright band moving across muted/foreground text, a literal metallic shine. Defaults to 2.5 s sweep plus 0.6 s repeat delay.
- **Motion/trigger:** Infinite background-position animation from 150% to -150%; no user trigger. Reduced motion returns a plain span in base color with no gradient animation.
- **API/dependencies:** string children; baseColor, shineColor, duration seconds, repeatDelay seconds, className. Motion and CSS text clipping/gradient.
- **Limits:** Continuous animation has no pause or viewport awareness; should be restricted to short decorative text. No contrast validation for arbitrary colors and browser text background-clip support matters. It does not perform an entrance fade/slide (that is shimmer-sweep).
- **Flavors/source:** Default/custom color, duration/repeat delay and reduced-motion static paths examined.
- **Flozio fit:** One brief decorative word or badge; do not apply to paragraphs, important labels, or broad blocks of text.
### short-slide-down

- **Appearance/use:** Automatically rotating phrase assembled as centered stacked words: each next word drops from above, slightly blurs/scales to rest, and increases the column height; outgoing words fade/blur upward. Default phrase hold interval 2500 ms.
- **Motion/trigger:** Builds words at 500 ms increments, holds after final build for interval, exits, then advances; reduced motion shows entire phrase and cycles with interval. Polite live region receives changing words/phrases.
- **API/dependencies:** phrases array; interval ms and className. Motion AnimatePresence, React timers/state.
- **Limits:** Empty phrases array unguarded; no pause/controlled index/visibility awareness. Nested phrase-advance timeout is not included in cleanup, like kinetic-center-build. Whitespace split is normalized. Rotating live text may be noisy; no per-phrase timing or maximum line count.
- **Flavors/source:** Compared to short-slide-right (whole phrase horizontal glide) and kinetic-center-build (single line word build); this variant uses a vertical multi-line word stack. Reduced-motion path disables build.
- **Flozio fit:** A short rotating headline that is intentionally composed as stacked words; provide pause/avoid for essential copy that needs sustained reading.

### short-slide-right

- **Appearance/use:** Whole phrase enters from the left as a compact, nowrap unit; individual words fade in with 92 ms stagger. Outgoing phrase moves right and blurs. Auto-cycle interval defaults 2500 ms.
- **Motion/trigger:** `AnimatePresence mode=wait` animates phrase handoff; per-word opacity stagger and whole phrase blur/translation. Reduced motion leaves content opacity-only/instant. Polite live region reports updates.
- **API/dependencies:** phrases array, interval ms, className; Motion and React timer/state.
- **Limits:** No pause/control/empty-array guard or viewport pause. Phrase uses nowrap and overflow-hidden, so long copy can clip horizontally on narrow layouts. Words split on literal spaces; continuous auto-rotation/live announcements. Caller must ensure phrases fit.
- **Flavors/source:** Compared with short-slide-down and shared-axis-x: left-to-right compact entrance plus per-word fade; no user-trigger or manual mode.
- **Flozio fit:** Brief rotating hero descriptor with deliberately short text; avoid long responsive copy and add a pause path if it remains on screen.

### social-hover-card

- **Appearance/use:** Trigger button (defaults to @handle) opens a fixed 320 px profile card with avatar/banner, display name, handle, verified mark, bio, animated stats, and Follow/Following button. Placement auto picks above if below space is under 260 px and above is roomier; otherwise below. Loading state skeleton available.
- **Motion/trigger:** Fine-pointer hover opens after 350 ms and closes after 150 ms, with pointer bridging trigger/card; keyboard focus opens immediately; touch click toggles; Escape closes only while trigger has key focus. Follow can be controlled or internal. Stats count up over 600 ms; reduced motion disables count animation and shortens card transitions.
- **API/dependencies:** Required profile `{id,name,handle,avatar,banner?,bio?,stats?,url?,verified?}`; trigger, loading, placement, open/close delays, following, onFollowChange, className. Motion, SmoothButton, Lucide BadgeCheck, matchMedia/timers/RAF, smoothui-utils.
- **Limits:** Hover content is not role=dialog, but focus-open content is; no focus trap or trigger `aria-controls`, and placement is measured once when opening (not repositioned on resize/scroll). Fixed card width can overflow narrow parent/viewport. Follow is UI state only and not connected to a platform. Stats animate whenever mounted and not reduced; numeric values should be real/verified. Image failure has no fallback beyond loading skeleton. Profile IDs must be unique for generated card ID.
- **Flavors/source:** Hover/focus/touch triggers, top/bottom/auto placement, skeleton, controlled/uncontrolled following, stats, verified/url/bio options compared. Catalog includes Motion/SmoothButton/Lucide.
- **Flozio fit:** Profile preview tied to real people/accounts and actual follow action; avoid fabricated verified badges/statistics and replace fixed sizing for mobile.

### social-selector

- **Appearance/use:** Row of icon buttons for social platforms with a spring-sliding circular selection marker; selected domain appears in “Updates on …” copy and opens platform URL in new tab. Defaults are developer X/Bluesky/Threads data; custom platform array supported.
- **Motion/trigger:** Button click selects item; domain link fades/deblurs between platforms. Reduced motion makes marker/link transitions immediate. Selected state is visual class/marker only; buttons do not expose aria-pressed or radiogroup semantics.
- **API/dependencies:** platforms `{name,domain,url,icon}[]`; selectedPlatform, onChange, handle, className. Motion, React state, inline platform SVGs (X/Threads/Bluesky), smoothui-utils not directly imported.
- **Limits:** Default platform data/handle is author-specific and must be replaced. `handle` is used in profile link below but platform selection does not change it. If `onChange` is supplied without updating selectedPlatform, internal selection is not changed and UI remains at prior selection. The marker assumes fixed 36 px icon and 16 px gap; custom button sizing can misalign it. Selection is not announced as a group state.
- **Flavors/source:** Default/custom platforms, callback/controlled selection, reduced-motion and changing domain link inspected. Inline SVG icons include title labels; caller-provided icons need accessible names.
- **Flozio fit:** Small social-link platform switcher using Flozio-owned destinations; simplify to ordinary links if the switch does not change meaningful page context.

### soft-blur-in

- **Appearance/use:** Splits a string into code points and staggers each character from 16 px below with strong 12 px blur and opacity 0, then resolves to crisp text. Preserves spaces as nonbreaking spaces; intended for large hero titles.
- **Motion/trigger:** Plays on mount or one-time viewport entry; 0.9 s per character with 25 ms default stagger and optional delay. Reduced motion sets characters visible immediately. Wrapper aria-label contains whole string and animated characters are aria-hidden.
- **API/dependencies:** string children, className, delay/stagger ms, triggerOnView. Motion `useInView`/reduced-motion and React.
- **Limits:** Long strings stagger for a long time; blur can be expensive on large text. `Array.from` does not segment grapheme clusters, so joined emoji/combining marks can split. Nonbreaking spaces prevent natural wraps. Triggered copy stays hidden until first view. aria-label duplicates content in a generic span.
- **Flavors/source:** Immediate/once-on-view, adjustable delay/stagger and reduced-motion paths inspected; no per-word alternative.
- **Flozio fit:** One short display heading; keep copy visible without motion and ensure actual font/line breaks avoid overflow.
### spring-scale-in

- **Appearance/use:** Short text splits into words; each word pops from 0.7 scale/opacity 0 to full size with a 0.36 s overshoot ease and 95 ms default stagger. Spaces are inserted as visual separators; wrapper carries complete aria-label.
- **Motion/trigger:** Mount entrance or one-time in-view, optional delay; reduced motion shows words instantly. Whole words animate, not individual letters.
- **API/dependencies:** string children; className, delay/stagger ms, triggerOnView. Motion `useInView`/reduced-motion, React.
- **Limits:** Literal-space split normalizes repeated whitespace/newlines; no replay or duration/ease control. Long text produces a long stagger; aria-label duplicates visible copy on generic span. Triggered content remains hidden until viewport intersection.
- **Flavors/source:** Immediate/once-in-view and reduced-motion paths; compared with per-word crossfade (opacity/up) and character-based spring variants.
- **Flozio fit:** A concise heading/label with authored spaces; avoid long prose and preserve plain text when motion is off.

### squircle

- **Appearance/use:** Wrapper element clipped to a sampled superellipse path for curvature-continuous rounded rectangle; default radius 24 px and smoothing .6. Optional border class. `as` selects element type; children remain inside.
- **Motion/trigger:** No animation. Measures its own rendered box and ResizeObserver regenerates dimensions; path uses 12–48 line segments depending on radius. `squirclePath` is separately exported for raw path generation. Radius clamps to half the smaller dimension; smoothing clamps 0–1 and maps exponent 2–6.
- **API/dependencies:** as, border, children, className, radius, smoothing; exported squirclePath(width,height,radius?,smoothing?). React ResizeObserver/useMemo and smoothui-utils.
- **Limits:** CSS `clip-path:path()` support required; no rounded-border fallback equivalent is generated. Wrapper does not forward arbitrary attributes/ref to polymorphic element. `border` adds ordinary CSS border but clipping the wrapper can clip its appearance; visually inspect with actual backgrounds. First render before measurement uses border-radius without custom clip. ResizeObserver observes only element size.
- **Flavors/source:** Superellipse path and selectable element/border modes; source intentionally uses same generated path across browsers instead of CSS corner-shape.
- **Flozio fit:** Product/portrait/media crops that benefit from squircle geometry; only use where content clipping and border behavior are acceptable.

### stagger-from-center

- **Appearance/use:** Per-character reveal starts at the center character(s) and ripples outward. Every glyph fades/deblurs and rises 12 px; spaces stay fixed with nonbreaking spacing. Wrapper labels full string and visual characters are hidden from AT.
- **Motion/trigger:** Mount or first viewport entry, 0.9 s character motion, 22 ms per character of distance from center, optional delay. Reduced motion displays immediately.
- **API/dependencies:** string children; className, delay/stagger ms, triggerOnView. Motion `useInView`/reduced-motion and React.
- **Limits:** `Array.from` code points, not grapheme clusters; emoji/combining marks may fragment. Spaces are nonbreaking and length drives total animation time. Triggered text starts hidden and animates once. Generic wrapper aria-label duplicates the visual content model.
- **Flavors/source:** Center-out distance ordering, one-time viewport, reduced-motion inspected; use sibling stagger-from-edges for edge-inward order.
- **Flozio fit:** Short keyword or heading whose center-first emphasis is intentional; keep line length short and semantic text available without motion.

### stagger-from-edges

- **Appearance/use:** Per-character reveal starts simultaneously at both ends and converges toward the center; characters fade/deblur and rise 12 px. Spaces preserved as nonbreaking characters.
- **Motion/trigger:** Mount/one-time in-view, 0.9 s character motion with 22 ms stagger per distance from nearest edge; optional delay; reduced motion immediate.
- **API/dependencies:** string children, className, delay/stagger ms, triggerOnView; Motion `useInView`/reduced-motion.
- **Limits:** Same code point vs grapheme limitation and nonbreaking-space wrapping as sibling character reveals. Total timing grows with half the character count. Wrapper aria-label duplicates visible text; no replay after in-view.
- **Flavors/source:** Edge-inward order compared directly to center-out sibling; reduced-motion static path.
- **Flozio fit:** Short balanced headline with a deliberate inward convergence; avoid long paragraphs and ensure no-motion copy is visible.

### svg-clip-mask

- **Appearance/use:** Clips arbitrary children to objectBoundingBox SVG path; presets blob, arch, diamond, wave, or custom path. Optional path list animates shape. Parent is relative; SVG clipPath is hidden and uniquely ID’d.
- **Motion/trigger:** `animate=none` static first path; morph loops through paths (default 4 s), scroll steps through path array using fixed `start .9` to `end .6` progress (optional container), hover switches to second path on fine-hover devices. Reduced motion fixes first path. Clip transition uses 0.3 s ease when switching.
- **API/dependencies:** children, shape/path, animate mode, morphPaths, duration, container ref, className. Motion scroll/value events/reduced-motion, React useId/matchMedia, SVG/CSS clip-path, smoothui-utils.
- **Limits:** Morph paths must share identical SVG command sequence/point count; docs call this out. `custom` without path silently uses blob. Hover needs at least two paths and fine pointer. Scroll mode updates discrete index, not continuous interpolation; fixed offsets have no prop override. CSS/SVG clip-path support matters. Children keep their own accessibility but clipped pixels may hide content.
- **Flavors/source:** Five shape choices, four animate modes, custom/morph path sets and reduced motion compared. Morph is infinite and has no pause; one path falls back to static.
- **Flozio fit:** Decorative photo/card crop or illustration mask with simple path sets; don't hide essential text/controls and supply a stable first shape for reduced motion.
### svg-draw-on-scroll

- **Appearance/use:** Decorative SVG path(s) trace themselves as target scroll progress advances; supports single or sequential paths, viewBox/stroke/strokeWidth, optional marker node riding the combined path. Default viewBox 0 0 100 100, 2 px currentColor stroke.
- **Motion/trigger:** Motion `useScroll` targets wrapper with configurable offset/container, default `start .9` to `end .6`; spring smooths. Multiple paths divide progress into equal ranges and draw in sequence. `once` holds maximum progress on scroll-up. Marker uses SVG path geometry (`getTotalLength`, `getPointAtLength`, screen CTM) and syncs on progress/ResizeObserver. Reduced motion makes every path fully drawn.
- **API/dependencies:** `path` or `paths[]` (paths takes precedence), viewBox, stroke, strokeWidth, marker, offset, container, once, className. Motion scroll/value/spring hooks, SVG DOM geometry/DOMPoint, ResizeObserver, smoothui-utils.
- **Limits:** SVG itself is aria-hidden; meaningful visuals need equivalent text. Wrapper has no intrinsic size; caller must size it. Marker follows combinedD as one subpath sequence, so disconnected paths can cause pen-up movement behavior; no pointer interaction. SVG path d must be valid; key uses index and first 8 chars but path geometry still updates. No fallback for browsers missing path geometry APIs.
- **Flavors/source:** Single/multiple paths, marker, reversible/once and reduced motion compared. Catalog records Motion/smoothui-utils.
- **Flozio fit:** Draw-on-scroll product illustration, workflow connector, or decorative logo trace with an accessible static description nearby.

### swap-panel

- **Appearance/use:** Compact token swap interface with pay/receive input cards, token chips, flip arrow, quote rate/fee/impact/slippage, expiring quote ring, error alert, and review/try-again/submitting CTA. Output is formatted to en-US up to six decimals. It presents crypto swap vocabulary and sample values as caller data.
- **Motion/trigger:** Caller owns amount, tokens, quote, status and submit; `onAmountChange`, `onSelectToken`, `onFlip`, `onSubmit` connect behavior. Local flip flag rotates arrow but does not itself swap from/to props. Quoting shows shimmer; reduced motion uses static overlay, and layout/icon transitions become instant. Countdown ring updates from expiresAt at 100 ms intervals.
- **API/dependencies:** Required amount/from/to/status and amount/flip/submit callbacks; quote, error, slippage, onSelectToken, className. SmoothButton, Motion, Lucide arrows, React ids/timers, smoothui-utils.
- **Limits:** This is a UI shell, not a wallet, quote provider, execution, or financial recommendation. No numeric parsing/validation, token safety, wallet connection, approval, transaction state handling, or amount sanitization. Hardcoded en-US formatters. Local flipped state only changes icon; caller must update token sides. `status=ready` and idle both label CTA Review swap; errors show Try again but disabled only while quoting/submitting. Caller must supply trustworthy amounts and quote metadata.
- **Flavors/source:** Idle/quoting/ready/submitting/error statuses, quote details and expiration ring, token picker callback/no callback, reduced-motion path compared.
- **Flozio fit:** Only as an illustrative finance workflow with explicit example labels or a real verified integration; do not imply shipped swapping/financial capability.

### switchboard-card

- **Appearance/use:** Fixed 380 px card with dense small light-grid spelling/pattern or random twinkling lights, title/subtitle, and optional CTA. Grid defaults 18 columns x 5 rows; custom flat or 2D pattern supports on/off pixels. Brand-colored medium/high lights have different glow intensities. `next` variant changes surface treatment.
- **Motion/trigger:** Random mode advances a selected subset through off→medium→high→off every 200 ms; static `gridPattern` lights stay high. Random mode seeds pattern with Math.random; on/off states are React data. Optional href wraps card in link; onButtonClick wraps in button; otherwise static card.
- **API/dependencies:** title/subtitle; rows, columns, gridPattern, randomLights, transitionDuration, variant default/next, showButton (source destructures to `_showButton`, so it does not gate button rendering), href, onButtonClick, className. React interval/state/memo and smoothui-utils.
- **Limits:** Random initial pattern uses Math.random during render and may differ across SSR hydration; random lights keep a 200 ms interval while mounted. `showButton` prop is currently unused. Grid dimensions are not clamped; zero/very large grids may break/slow. Anchor/button wraps all card content, so keep nested controls out. Static decorative dots are not semantic data.
- **Flavors/source:** Static pattern vs random lights, default vs next, link/button/static wrapper and transitionDuration inspected. No reduced-motion branch for random twinkle.
- **Flozio fit:** Decorative pixel-light wordmark or ambient card in a creative section; not for essential data, and remove/reduce continuous twinkle if motion needs to stop.

### text-morph

- **Appearance/use:** String diff morph that keeps matching tokens stable, layout-animates moved tokens, shrinks removed tokens up, and pops added tokens from below. Splits by grapheme (default) or whitespace-preserving words; align start/center/end and wrapper tag span/div/p/h1–h4.
- **Motion/trigger:** Changing `text` updates token keys; matching occurrences retain identity, added/removed tokens AnimatePresence in `popLayout`, and parent layout springs. Duration default 250 ms, stagger 16 ms capped at 260 ms. Reduced motion renders plain text in wrapper tag. Screen reader copy is sr-only; visual tokens aria-hidden.
- **API/dependencies:** Required text; mode, align, as, duration/stagger ms, className. Intl.Segmenter (grapheme fallback to code points), Motion AnimatePresence/layout/reduced-motion, smoothui-utils.
- **Limits:** Duplicate-token identity is occurrence-based by exact value and can remount when word sequence changes. `as` changes semantics and should be chosen intentionally (e.g., heading). Word mode preserves whitespace tokens. No control over exit duration (fixed 150 ms); duration prop is ms converted to seconds. Fallback grapheme splitting may fragment emoji/combining marks. Changing long text can still create many token animations.
- **Flavors/source:** Character/grapheme vs word tokens, alignment, wrapper semantic tag, duration/stagger cap and reduced-motion plain path compared.
- **Flozio fit:** Short dynamic heading/status string whose changing words should visibly morph; keep semantic heading level stable and use plain text for long copy.

### theme-toggle

- **Appearance/use:** Theme control with four visual variants: sun-moon glyph toggle, pill segmented choices, slider-like switch track, and glowing orb. Supports light/dark/system values; sizes sm/md/lg. Default is sun-moon, md, system selected, with system option shown.
- **Motion/trigger:** Binary variants cycle light/dark with activation and arrow keys; pill/switch with system option are radiogroups and support arrows/Home/End with roving focus. Motion waits until mount to avoid server/client animation mismatch; reduced motion is instant. A polite hidden live region announces selected theme. Component reports choice but does not itself change app theme/media query.
- **API/dependencies:** theme/defaultTheme, onThemeChange, showSystem, variant, size, label, className. Motion, Lucide Monitor/Moon/Sun, React state/id, smoothui-utils.
- **Limits:** Theme selection is not connected to document/theme provider; app must apply it. Controlled theme needs parent updates. Pill/switch radio semantics differ from binary sun-moon/orb buttons. `label` adds visible text and group/button accessible name; ensure surrounding settings context. System is a selectable value, not automatic preference synchronization inside this component. Size and variant visual branches are separate source renderings.
- **Flavors/source:** Four variants x three sizes, 2/3 options, controlled/uncontrolled, radio/cycle keyboard controls, mounted and reduced-motion states inspected. All variants represent same theme value contract.
- **Flozio fit:** Real app appearance setting connected to the global theme system; make the `system` option actually follow OS preference and persist user selection outside this control.
### tilt-card

- **Appearance/use:** Generic child wrapper that applies 3D rotation, scale, radial glare overlay, and optional child depth parallax. Default max tilt 12°, perspective 900 px, hover scale 1.03, glare enabled at .25 opacity. Descendant `[data-tilt-depth]` elements shift up to 24 px by depth fraction.
- **Motion/trigger:** Fine-hover pointer location maps to rotateX/Y, glare position/strength, and scale through MotionValues/springs; leave resets. Focus tilts/scales in a fixed direction and blur resets. Disabled on coarse pointer or reduced motion. No interactive semantics of its own.
- **API/dependencies:** children, maxTilt, perspective, scale, glare, glareOpacity, parallax, className. Motion values/springs/reduced-motion, matchMedia, smoothui-utils.
- **Limits:** `parallax` writes inline transform on descendants with `data-tilt-depth`, replacing their existing transform; reset writes translate3d(0) rather than restoring prior inline transform. Focus handling is on wrapper but it is not itself focusable; descendants can trigger focus tilt. No clamping for maxTilt/scale/glareOpacity. Glare overlay is hidden from AT; no touch response by design.
- **Flavors/source:** Glare on/off, child parallax on/off, fine-hover focus and reduced-motion paths inspected. `data-tilt-depth` values clamp 0–1.
- **Flozio fit:** Decorative desktop hover depth around a nonessential card image; avoid wrapping controls whose transforms/layout should stay untouched and ensure tablet/touch remains complete.

### time-machine-stack

- **Appearance/use:** Perspective 3D stack of caller ReactNode panels; front panel dominates and up to four items remain mounted, receding panels step up 36 px/back 50 px/shrink 5%. Adjacent panels animate in/out along travel direction. Container has minimum 14rem height and reserves top headroom.
- **Motion/trigger:** Wheel delta over 12 advances one index with 220 ms cooldown; at either end it allows page wheel scrolling. Vertical drag over 48 px changes one item; ArrowUp/Down and Home/End navigate. Controlled index or internal; onIndexChange called. Reduced motion flattens stack to one visible panel and disables transform depth. Listbox role/active descendant and polite “Item x of y” announcement.
- **API/dependencies:** items `{id,content}[]`; index, onIndexChange, visibleCount=4, depth=50, offsetY=36, scaleStep=.05, perspective=1400, className. Motion, pointer/wheel, React IDs/state, smoothui-utils.
- **Limits:** `touch-action:none` and pointer/wheel interception make the stack a deliberate scroll-stealing application widget. Listbox options may contain arbitrary interactive content, which is generally problematic inside listbox semantics; caller should not include nested controls. Wheel cooldown timeout is not cleaned up on unmount. IDs unique; item-array shrink clamps rendered current index but internal state itself is not reset. No buttons for non-wheel/touch users beyond keyboard when stack focused.
- **Flavors/source:** Controlled/uncontrolled index, visible count/geometry, wheel/drag/keyboard, directional transition and reduced-motion flat list inspected.
- **Flozio fit:** Full-bleed story or image sequence where one-card-at-a-time depth is central; supply simple content and conventional navigation alternatives, especially on touch.

### top-down-letters

- **Appearance/use:** Text split into code points; each letter descends from 46 px above with fade, one at a time, no blur. Spaces preserved with nonbreaking spacing; 88 ms default per-character stagger.
- **Motion/trigger:** Plays on mount or once on first viewport entry; 0.4 s character duration and optional delay. Reduced motion makes all letters visible immediately. Wrapper aria-label carries intact text; visual spans aria-hidden.
- **API/dependencies:** string children, className, delay/stagger ms, triggerOnView. Motion `useInView` and reduced-motion, React ref.
- **Limits:** Code points are not full grapheme clusters, so emoji/combining sequences can fragment. Nonbreaking spaces limit natural wrap; long copy has slow total reveal. Trigger-on-view remains hidden until intersection and does not replay. Generic wrapper aria-label duplicates text.
- **Flavors/source:** Top-down vs bottom-up letters and mount/once-in-view/reduced-motion paths compared; no direction prop because this component is the down preset.
- **Flozio fit:** Short heading or wordmark with intentional top-down entrance; keep text readable and line breaks controlled.

### tweet-card

- **Appearance/use:** Server-side X/Twitter post embed card built from react-tweet data: profile image/name/handle, linked entities, text, photo/video/card thumbnail, and external-open button. Includes skeleton/not-found components and top/bottom author placement; media supports up to four photo tiles. `ClientTweetCard` is separately re-exported for client use.
- **Motion/trigger:** Server `TweetCard` awaits `getTweet(id)`, enriches tweet entity data (normalizing missing arrays first), and renders `SmoothTweet`; errors use caller onError or console.error and render configurable not-found. Video is muted autoplay/loop/playsInline. Hover reveals open button.
- **API/dependencies:** TweetCardProps extends react-tweet TweetProps with className/userInfoPosition/avatarRounded; exported TweetSkeleton, TweetNotFound, TweetHeader, TweetBody, TweetMedia, SmoothTweet, truncate, ClientTweetCard. react-tweet and react-tweet/api, server fetch, smoothui-utils.
- **Limits:** Requires a live external tweet fetch and social platform data availability; embeds third-party text/images/video and can fail/unavailable. Auto-playing muted video may still be distracting; no per-card pause control. Open button appears visually on hover (keyboard focus visibility not explicit in source styling). Media alt often uses whole tweet text rather than image-specific alt. Suspense wrapper is around synchronous SmoothTweet after server fetch, so it does not itself show skeleton during the awaited getTweet call. External links open new tab; data may be unverified/unstable.
- **Flavors/source:** Server fetch vs ClientTweetCard re-export, fallback/not-found, author top/bottom, rounded avatar, tweet entities, photo counts/video/card thumbnail all inspected. Registry dependency includes react-tweet.
- **Flozio fit:** Only embed verified public posts when current external dependency and attribution are acceptable; use original Flozio content for product examples and do not treat embed as owned testimonial/proof.
### typewriter-text

- **Appearance/use:** Plain inline text appears character-by-character; default 50 ms per UTF-16 code unit. Optional loop clears and restarts after 1000 ms. No cursor/caret decoration.
- **Motion/trigger:** Starts from empty on mount or whenever children/speed/loop changes. Uses a local matchMedia reduced-motion hook; reduced motion displays full text immediately. Timers are cleaned up on effect dependency change/unmount.
- **API/dependencies:** string children, speed ms, loop, className. React state/ref/timers and prefers-reduced-motion matchMedia; no Motion library.
- **Limits:** Character slicing uses UTF-16 indices and can split surrogate pairs/emoji while typing. No pause/replay/control callback or accessible live-region policy. `speed<=0` not validated. Loop runs indefinitely without pause. Changes restart from beginning.
- **Flavors/source:** Loop/no-loop and reduced-motion full text paths compared; default has no visible cursor.
- **Flozio fit:** Short noncritical heading/status emphasis; provide stable readable text and avoid looping essential copy.

### unlock-face-id

- **Appearance/use:** Face ID-inspired scan button: four animated corner brackets, schematic face, moving gradient scan band, then checkmark on success; error changes stroke and shakes glyph. Content below stays blurred/dim and pointer-inert until success.
- **Motion/trigger:** Idle button click starts uncontrolled 1800 ms scan, calls onScan, then success/onComplete; controlled `status` lets caller manage idle/scanning/success/error. Error click calls onScan and uncontrolled mode resets to idle. Reduced motion makes bracket/face/check/content transitions instant; status text announces Ready/Scanning/Unlocked or error.
- **API/dependencies:** status, children, label, errorMessage, scanDuration, size, onScan/onComplete, className. Motion, React timeout/unique SVG IDs, smoothui-utils.
- **Limits:** This is a visual simulation; no camera, biometrics, identity check, or authentication. An uncontrolled scan always succeeds after timeout. Timeout must represent no actual scan result; cleanup and external status handling matter. `children` are visually blurred and pointer-disabled but remain in DOM/accessibility tree before success, so sensitive data is not protected. Success button disables with no reset prop/action.
- **Flavors/source:** Controlled/uncontrolled status, scan success/error/reset, custom duration/size, reduced-motion and gated-content states inspected. SVG clipping/gradient IDs are instance-specific via useId.
- **Flozio fit:** Security concept mock only with explicit simulation context; never use as real access/authentication gate or render sensitive content behind a CSS blur.

### user-account-avatar

- **Appearance/use:** Avatar trigger opens account popover with profile summary, editable name/email section, orders section with progress/status and View Order callbacks. Radix Popover, local portal or inline mode; default orders are hard-coded 2023 examples.
- **Motion/trigger:** Trigger opens popover; section controls switch between profile/orders. Profile form saves local user state and calls onProfileSave; order action calls onOrderView. Motion animates popover/section transitions and reduced motion makes transitions instant.
- **API/dependencies:** user `{avatar,email,name}`, orders `{date,id,progress,status}[]`, onProfileSave, onOrderView, inline, className. Radix Popover, SmoothButton, Lucide Eye/Package/User, Motion, React.
- **Limits:** Default mock orders must be replaced for real user context. Internal userData initializes once and does not resync when `user` prop changes. Profile uses generic `name`/`email` input IDs, so multiple instances can duplicate IDs. No auth/session/update service, order navigation beyond callback, validation or error state. It is a UI preview, not account backend.
- **Flavors/source:** Local flow vs portal (`inline`), profile/orders sections, default/custom orders, profile save/order callbacks and reduced-motion path reviewed.
- **Flozio fit:** Account menu prototype wired to real authenticated user/order data; replace mock dates/IDs and scope form IDs per instance before use.

### vector-editor-toolbar

- **Appearance/use:** Horizontal/vertical floating or in-flow vector-tool rail with active-tool sliding pill, icon buttons, optional nested tool flyouts and contextual properties panel. Supports icon, label, shortcut and nested item per tool.
- **Motion/trigger:** Controlled `activeTool` or internal first-tool state; callbacks onToolChange. Toolbar roving focus and orientation-aware arrows/Home/End; flyout arrows/Home/End/Escape manage focus; 450 ms long press and corner triangle open tool options; outside pointerdown closes. Optional document shortcuts are ignored in input/textarea/select/contentEditable. Reduced motion makes transitions instant. Floating mode is draggable near positioned ancestor.
- **API/dependencies:** tools `{id,label,icon,shortcut?,items?}[]`; activeTool, onToolChange, orientation, floating, properties, shortcutsEnabled, className. Motion, React document keyboard/pointer/timers/IDs, Lucide icons via caller, smoothui-utils.
- **Limits:** Document-wide shortcuts default on and can conflict with app/browser shortcuts outside editable targets; disable or scope deliberately. Tool IDs must be unique. Controlled activeTool requires parent updates. Custom tool item controls and properties content are caller responsibility. Floating drag may compete with nested controls; no persisted position. Long-press state needs careful touch use.
- **Flavors/source:** Horizontal/vertical, floating/in-flow, shortcuts on/off, nested flyout, properties panel, controlled/uncontrolled selection and keyboard/long-press paths inspected.
- **Flozio fit:** Actual vector/visual editor with tool model and associated actions; avoid shipping as a decorative toolbar without working operations.

### video-ambient

- **Appearance/use:** Native video with blurred inner glow and larger saturated bloom sampled from each frame at tiny 24x14 canvas resolution. Defaults autoPlay, loop, muted; glow enabled, blur 34 px, intensity .9, scale 1.3, saturation 1.9, gain 1.7, sample 12 fps. Can show native controls; poster or theme gradient fallback when frame sampling fails.
- **Motion/trigger:** Video playback responds to props, intersection/visibility and reduced motion; glow sampling uses RAF throttled to sampleRate and pauses when offscreen/tab-hidden or video not playing. Auto-play rejection is tracked and still frame/fallback is shown. Reduced motion avoids autoplay/ongoing frame animation behavior. `alt` labels video element; glow canvases aria-hidden.
- **API/dependencies:** src/alt, autoPlay, controls, loop, muted, poster, glow, intensity, blur, scale, saturation, gain, sampleRate, rounded, className. Native video/canvas 2D drawImage, IntersectionObserver, visibilitychange, RAF, Motion reduced-motion, smoothui-utils.
- **Limits:** No audio transcript/captions API; caller must include caption tracks if needed. Autoplay is muted by default and may still be blocked; state fallback applies. Glow is decorative and colors can clip at gain >~2.2; sampleRate clamped 1–60, other values may need tuning. Remote drawImage restrictions can force blurred poster/theme gradient. Native controls are opt-in.
- **Flavors/source:** Glow on/off, video controls, autoplay/loop/mute/poster, sample settings, offscreen/tab-hidden/reduced-motion and draw failure fallbacks reviewed.
- **Flozio fit:** Ambient background behind meaningful text where autoplay-muted video is appropriate; add captions for meaningful speech and keep a static poster/gradient fallback.
### video-modal

- **Appearance/use:** Clickable video thumbnail with aspect ratio/poster/title opens a full-screen portal dialog containing native video plus optional custom play, mute, scrubber, fullscreen controls, close button, and caption tracks. Uses shared layout transition from thumbnail to panel and dark backdrop.
- **Motion/trigger:** Controlled `open`/onOpenChange or internal click. Optional autoplay on open (default true, ignored under reduced motion); pauses when closed or tab hidden. Media events drive time/duration/muted/playing state. Escape closes; focus moves into dialog, Tab is trapped and close returns focus; body scroll locks and restores. Fullscreen uses panel requestFullscreen.
- **API/dependencies:** Required src/title; open/onOpenChange, captions `{label,src,srcLang}[]`, poster, thumbnailAspect 16/9, showCustomControls=true, className, autoPlayOnOpen. Native video, React portal, Motion, SmoothButton, Lucide controls, smoothui-utils.
- **Limits:** Browser play/fullscreen promises may reject; autoplay failures are silently ignored. Custom seek slider uses pointer/key but no explicit pointercancel cleanup path; focus trap only wraps between first/last and does not handle zero focusable controls. Native controls mode omits custom controls but leaves dialog structure. Default `muted=false` can block autoplay. Caller owns caption accuracy and media rights. No custom error/loading UI for media failure.
- **Flavors/source:** Controlled/uncontrolled open, native/custom controls, captions, poster/aspect, autoplay on/off, reduced motion, fullscreen, hidden tab/closed, keyboard modal paths inspected.
- **Flozio fit:** Product video preview or walkthrough with captions and clear close/keyboard control; keep autoplay muted where appropriate and supply a real poster/fallback.

### wallet-card

- **Appearance/use:** Fan/stack of payment-card surfaces with EMV chip, network mark (Visa/Mastercard/Amex/generic), holder, last four/expiry, balance, member avatar row/overflow, action slot and balance-hide button. Accounts stack in a 3D perspective; member overflow lists extras.
- **Motion/trigger:** Active card selected by click or Arrow keys in listbox; controlled `activeId` or internal first account. Balance hide can be controlled and obscures displayed balance; reduced motion removes 3D perspective/transitions. Member overflow toggle opens additional names.
- **API/dependencies:** Required accounts `{id,label,balance,currency,last4?,expiry?,holder?,network?,gradient?}[]`; members, actions, activeId/onActiveChange, hidden/onHiddenChange, stackOffset, className. Motion, SmoothButton, Lucide, React unique IDs, smoothui-utils.
- **Limits:** Account/member data must be real and handled securely; card numbers are limited to last4 by API. Custom network/gradient rendering is presentation only and not payment integration. `role=listbox` contains card buttons/options and keyboard selection; verify native semantics carefully. Internal active ID initializes from first account but does not sync on accounts changes. Global literal ID `wallet-card-overflow-list` duplicates across instances. Balance hiding is visual/accessibility label state, not data protection. Empty accounts leaves listbox without options.
- **Flavors/source:** Four network looks, custom gradient/holder/expiry, active/inactive stack ranks, hidden balance, members/overflow/actions and reduced-motion paths reviewed.
- **Flozio fit:** Payment method selector preview connected only to a secure payment provider; keep sensitive data out of props and treat card faces as illustration, not payment credentials.

### warped-circle-transition

- **Appearance/use:** Shared SDF transition preset fixed to `warped`: a growing circular reveal whose boundary ripples with animated noise; keyed children sit below a colored shader overlay.
- **Motion/trigger:** Same SdfBlobTransition lifecycle: key changes run default 1120 ms shader, swap child at midpoint and call onRest; reduced motion or unavailable WebGL updates content immediately.
- **API/dependencies:** children/transitionKey; className, duration, onRest. Local SdfBlobTransition, WebGL1/GLSL canvas, RAF/resize, Motion reduced-motion.
- **Limits:** Only warped variant exposed; no CSS fallback or direct palette/boundary tuning. Requires sized content wrapper. Child update with same key is immediate. Idle canvas loop and no live browser check are inherited from base.
- **Flavors/source:** Compared with circle/merge/radial/final shared SDF variants; warped adds noisy radial boundary modulation.
- **Flozio fit:** Occasional reveal for a small image or visual state where an organic rippled circle is purposeful; not for frequent updates or essential copy.

### wave-text

- **Appearance/use:** Each character in a string bobs in a vertical wave; default amplitude 8 px, cycle 1.2 s, 50 ms per-character delay. Spaces become nonbreaking so the line retains wave rhythm.
- **Motion/trigger:** Each glyph repeats forever through y `[0,-amplitude,0,amplitude/2,0]`, staggered by index. Reduced motion fixes y=0. No pointer or in-view trigger.
- **API/dependencies:** string children, amplitude, duration seconds, staggerDelay seconds, className. Motion/reduced-motion.
- **Limits:** Continuous movement has no pause/visibility behavior; long text schedules many animations. `split("")` splits UTF-16 code units and may break emoji; nonbreaking spaces impede wrapping. No screen-reader duplication/aria-hidden in source, so text itself remains exposed per character. Values not validated.
- **Flavors/source:** Amplitude/duration/stagger tuning and reduced-motion static path inspected; infinite loop is intrinsic.
- **Flozio fit:** Very short playful label or decorative word; avoid paragraphs, controls, or anything users need to read for a sustained time.
### toolbar

- **Appearance/use:** Compact bordered toolbar with horizontal/vertical layout, button, link, separator, input, and group slots. Buttons are 32 px, pressed state gets a low-contrast surface/shadow, and the input is at least 96 px wide. Useful for formatting and grouped actions.
- **Motion/trigger:** No custom animation. Base UI supplies toolbar roving focus/orientation keyboard behavior; Radix twin uses Radix Toolbar. Root disabled is passed to Base UI; Radix adds a context that forwards disabled to buttons and inputs. Input intentionally remains outside Radix roving focus so text arrows move the caret.
- **API/dependencies:** Convenience root props children/className/disabled/orientation (horizontal default); compound Root/Group/Button/Link/Separator/Input props preserve primitive attrs. Base: `@base-ui/react/toolbar`; Radix: `radix-ui`; both use React and `@repo/smoothui-utils`.
- **Limits:** Base index exports Base flavor by default; Radix requires explicit flavor import. Radix Group is a plain `div role=group`, not a primitive group, and input is a native input. Radix root-disabled context covers buttons/inputs but not links or arbitrary children. Caller supplies actual action state/icons and accessible names.
- **Flavors/source:** Both files directly inspected. Visual classes and shared API align; Base delegates disabled and group semantics to Base primitives, while Radix manually propagates disabled and supplies group/input wrappers. Horizontal/vertical and disabled props are exposed; no built-in item presets beyond classes.
- **Flozio fit:** Editor formatting controls, filter/action toolbars, or compact grouped actions when actual operations exist; use a separate labeled input when text editing should retain ordinary arrow navigation.
### checkbox-group

- **Appearance/use:** Vertical list of labeled 16 px square checkboxes with checked check and indeterminate dash glyphs. Optional parent item acts as select-all over `allValues`; group may be controlled or uncontrolled.
- **Motion/trigger:** Motion spring scales/fades and draws checked/dash glyph path; `useReducedMotion` makes presence transitions immediate. Item check toggles selection; parent computes checked/partial from intersection of `allValues` and selected values.
- **API/dependencies:** Group `value/defaultValue`, `onValueChange`, `disabled`, `allValues`, `aria-label/labelledby`, children/className. Item children/id/disabled/parent/value. Base UI CheckboxGroup/Checkbox; Radix checkbox plus custom React context; Motion; React `useId`; utils.
- **Limits:** Radix twin implements group state itself with a fieldset/context; group disabled is combined with per-item disabled. `allValues` must enumerate the whole selection set; duplicates/unknown selected values are not normalized. Parent select-all writes exactly allValues or empty and discards selections outside it. Base and Radix both use `value` array semantics but underlying APIs differ; items must be inside the group. Parent needs a value if not parent mode.
- **Flavors/source:** Base uses native CheckboxGroup allValues/parent handling; Radix manually computes checked/indeterminate and state and errors outside provider. Markup/visuals and item API align. Both animate check/dash path and honor reduced motion.
- **Flozio fit:** Multi-select preferences, feature filters, or checklist with a clear select-all row; use meaningful group label and ensure allValues matches the actual list.

### radio-group

- **Appearance/use:** Vertical (default) or horizontal radio rows; each is a 16 px bordered circle with a small brand-colored inner dot and adjacent label. Base/Radix variants have matching row treatment.
- **Motion/trigger:** Selection dot springs from scale 0; rows stagger upward/fade 4 px at 40 ms increments when group clones direct `Radio` children. Reduced motion disables stagger and makes dot transitions immediate. Group supports controlled/uncontrolled selection, disabled, required, name, orientation, callback.
- **API/dependencies:** Group children, value/defaultValue, onValueChange, disabled, name, required, orientation, className. Item required value plus children/id/disabled/className. Base UI RadioGroup/Radio vs Radix RadioGroup, Motion, React cloning/useId, utils.
- **Limits:** Stagger injection only detects direct children whose type matches exported `Radio` (fragments/wrapped children may not stagger). Base group does not pass `orientation` to the primitive (only visual layout), whereas Radix does, so keyboard orientation semantics may differ. Item-level disabled is not merged with group disabled in the label style, though primitive handles group. IDs generated for label association. Parent controls required behavior; caller must label unnamed options.
- **Flavors/source:** Base and Radix source examined. Same props, class treatment and motion; Base uses nativeButton/render API, Radix Item. Both generate an ID for label and share entrance/dot motion. Radix explicitly supports orientation on primitive; Base implementation only styles layout.
- **Flozio fit:** Mutually exclusive plan, billing interval, or onboarding choice where each option has a concise explanation; avoid long cards in a dense form.

### select

- **Appearance/use:** Custom single-select trigger and portalled listbox; compact trigger, grouped or flat options, selected checkmark, selected/focused highlight, optional small/default trigger size. Menu flips above when viewport room below is insufficient and caps at 240 px.
- **Motion/trigger:** Trigger click/Enter/Space opens; arrows cycle option index; Home/End set endpoints; Enter selects, Escape closes/restores trigger focus, outside mousedown closes. Open/close scales/fades/slides; options stagger 20 ms and shift 2 px on hover; selected check animates. Reduced motion removes those transitions. Position updates on captured scroll/resize and RAF after open.
- **API/dependencies:** controlled `value` or `defaultValue`, options and/or labeled groups, option `{label,value,disabled}`, placeholder, required/name, disabled, `onValueChange`, aria-label/labelledby, size, className/contentClassName. React portal/events/positioning, Motion, Lucide, utils.
- **Limits:** Hand-rolled listbox/keyboard rather than a headless accessibility primitive; document-level keydown handler is active whenever open and does not scope events to this instance, creating interference with multiple open selects. Arrow navigation can land on disabled options; Home/End do not skip them. Click outside listens to mousedown only. No typeahead or form-native hidden input/name submission found in reviewed source. Options+groups concatenate; duplicate values yield duplicate React keys/IDs. Requires browser DOM APIs when open.
- **Flavors/source:** One SmoothUI-owned implementation, flat/grouped options, controlled/uncontrolled, disabled options, size, flip/scroll/resize positioning, keyboard/outside close, and reduced motion inspected.
- **Flozio fit:** Short bounded choice lists in forms or filters; for large/searchable or high-stakes choices prefer an established accessible primitive and validate form submission semantics.

### combobox

- **Appearance/use:** Button trigger with selected label and chevrons opens a Radix popover containing cmdk search input, scrollable command list, empty state, option rows and selected check. Supports static options or remote async search with loading overlay.
- **Motion/trigger:** Radix popover handles opening/closing/focus; cmdk handles filtering and option navigation/selection. Static list filters locally; async callback debounced 300 ms by default, and initial empty query loads on first open. Selection toggles same value back to empty, closes and clears query. Reduced motion disables popover/button transitions; loading icon spins.
- **API/dependencies:** options `{label,value,disabled}[]`, `onSearch(query): Promise<options[]>`, searchDebounce, controlled `value`/defaultValue, onValueChange, disabled, placeholders/emptyText, aria labels and class names. `cmdk`, Radix Popover, Lucide, Motion reduced-motion, SmoothButton, React.
- **Limits:** Async search has no catch/error state; rejected promise can leave initial-load ref set and unhandled rejection. Concurrent slower results can overwrite newer query results; no abort/stale response guard. `valueProp ?? internalValue` treats controlled empty string as falsy-equivalent only in nullish semantics (empty string is controlled), but selection always updates internal state too. On async result-only mode selected label is retained only if selected option remains in `asyncOptions`. Static options with cmdk filtering, query match uses combined label/value. No loading disable for selection; UI semantics depend on Radix/cmdk wrappers.
- **Flavors/source:** Single Radix flavor. Static vs async data source, debounce, initial fetch, loading/empty states, selected-label lookup, disabled options and reduced motion inspected.
- **Flozio fit:** Searchable product/workspace selector or remote directory picker with robust caller error handling and stale-request protection; static concise list is simpler for small choices.

### input

- **Appearance/use:** Single full-width 36 px Base UI text input with rounded border, subtle shadow, placeholder, file-input styling, focus ring and disabled/invalid states. Designed to match FieldControl and work standalone or inside Field.
- **Motion/trigger:** No bespoke animation; CSS state-transition and focus/invalid selectors respond to browser input/focus state. Type defaults to text; all remaining Base Input props pass through.
- **API/dependencies:** Base UI Input props plus className; `type` defaults to text. `@base-ui/react/input`, React prop types, utils.
- **Limits:** No Radix twin (Radix has no Input); one flavor only. Validation, label, helper/error text, form wiring, and value state are caller-owned or supplied by Field. Does not expose any additional visual size variant.
- **Flavors/source:** Standalone Base UI implementation and `Field` visual interchangeability comment reviewed; no custom state machine or animation.
- **Flozio fit:** Standard labeled form fields, especially inside shared Field wrappers; pair with explicit label, validation messaging, and appropriate input type.
### number-field

- **Appearance/use:** Labeled compact numeric field with 32 px minus/input/plus controls; input uses tabular numerals, about seven characters wide. Optional label is also a horizontal scrub target in Base UI; compound parts allow custom layouts.
- **Motion/trigger:** No custom motion. Base UI provides numeric editing, bounds, step, disabled/form state and scrub behavior. Radix twin is hand-built: step buttons commit +/- step, native number input commits on each change, and values clamp to min/max.
- **API/dependencies:** label/aria-label, value/defaultValue, min/max/step, disabled/name/onValueChange; compound Root/Group/Input/Increment/Decrement/ScrubArea. Base UI number-field vs native React controls in Radix twin; React `useId`, utils.
- **Limits:** Radix implementation lacks scrub behavior despite exposing a ScrubArea wrapper; controlled empty/null is normalized to zero and transient empty input immediately becomes 0; no precision/locale formatting. Stepper default aria labels can be overridden in props, but increment/decrement are not explicitly associated with field ID. Base uses its native parser/formatting behavior and may not match Radix edge cases.
- **Flavors/source:** Base flavor uses full Base UI NumberField compound primitives and its default API; Radix flavor recreates state/clamping and native controls. Shared visual compound API but behavior is not identical. Radix input type=number retains browser steppers depending on CSS/browser.
- **Flozio fit:** Quantity, seats, or bounded numeric settings with explicit units; use Base flavor where scrub/accessibility behavior matters and validate empty/precision needs for Radix.

### otp-field

- **Appearance/use:** Six (configurable length) 40 px digit slots with optional password masking, placeholder dot, and optional label. Base compound API wraps Base UI OTPField root/input; convenience API generates slot inputs.
- **Motion/trigger:** No custom animation. Base UI owns OTP entry/focus/paste behavior. Radix twin coordinates per-character native inputs, numeric-only typing, paste, left/right arrows, backspace-to-previous, and focuses next slot; hidden input submits combined value via `name`.
- **API/dependencies:** `length=6`, controlled/default string, disabled, mask, placeholder, label/aria-label, name, onValueChange. Base UI OTPField vs custom React state/refs/keyboard/paste implementation; utils.
- **Limits:** Radix input only accepts digits (not alphanumeric codes). Paste replaces entire code from slot zero even when initiated at another slot; it filters non-digits. Controlled consumer must promptly update value for focus/typing to reflect. `maxLength=length` on each slot, while code slices to length. Width is fixed 40 px per slot plus 8 px gap, so long codes can overflow narrow containers. Base API passes `length` through to primitive slots; Radix compound Root does not itself coordinate length.
- **Flavors/source:** Base provides slots through one Base primitive and default compound. Radix provides manual state machine, hidden form input and per-slot labels/autocomplete. Both default six and mask option, but Radix explicitly limits to digits and owns paste/focus semantics.
- **Flozio fit:** Verification-code entry, with appropriate expiry/resend flow owned by parent; reserve enough width for the selected code length and avoid treating UI as security validation.

### slider

- **Appearance/use:** Full-width 6 px track with brand fill and 16 px circular thumb, optional convenience single-value slider, plus compound parts for custom/range use. Thumb scales 1.12 on press and springs back; disabled theme remains visible.
- **Motion/trigger:** Pointer/keyboard interaction and value semantics are provided by Base UI or Radix. Motion thumb press scale is omitted under reduced motion. Convenience API defaults value to 50, min 0, max 100, step 1; callback normalizes Base numeric value vs Radix one-element array.
- **API/dependencies:** `aria-label`, value/defaultValue, min/max/step, disabled, onValueChange; compound Root/Control/Track/Indicator/Thumb. Base UI Slider vs Radix Slider, Motion/reduced-motion, utils.
- **Limits:** Convenience is single-thumb; use compound API for ranges. Base defaultValue is numeric 50; Radix translates to one-element arrays. Per-thumb accessible name defaults to “Value”; use meaningful aria label. Radix and Base differ in thumb render composition and data-state selectors, and compound slot APIs are not exact primitive parity. `touch-none` delegates gesture behavior to primitive.
- **Flavors/source:** Base uses Indicator and Motion-wrapped Base Thumb render; Radix maps Indicator to Range and uses `asChild`. Visual track/fill/thumb and press/reduced-motion behavior align; value arrays are normalized in Radix twin.
- **Flozio fit:** Bounded preference such as volume, intensity, or timeline position when continuous selection helps; show current value/units and use numeric input when exact values matter.

### textarea

- **Appearance/use:** Multiline full-width text area with 80 px minimum height, four rows by default, vertical resize, same border/focus/invalid/disabled treatment as Input/FieldControl.
- **Motion/trigger:** No custom animation; browser focus/edit state drives CSS. Uses Base UI Input rendered as native `textarea`; all remaining props pass through.
- **API/dependencies:** Base Input props excluding `type` and `size`, className, rows=4. Base UI Input, React props, utils. No Radix twin.
- **Limits:** Single Base flavor; no autoresize, character count, preset sizes, or built-in label/error. Row count and resizing are browser-native; caller owns labels, limits, validation and form state.
- **Flavors/source:** Render override and row/default styles reviewed; no bespoke interaction logic.
- **Flozio fit:** Longer user notes, prompts or feedback fields with a visible label and helper/character guidance when bounded.

### input-group

- **Appearance/use:** 36 px bordered single-row wrapper combining Input with leading/trailing add-ons; nested input selectors remove its own border/background/shadow and flex it to fill. Addon aligns start/end with padding; text addon prevents selection.
- **Motion/trigger:** No independent interaction; `:has()` selectors reflect nested input focus, disabled and invalid states with border/ring/background transitions.
- **API/dependencies:** Native div props for group/addon, `align=start|end`; span props for text. SmoothUI-owned composition, utils; styles specifically target child `[data-slot=input]`.
- **Limits:** State styling only works when nested child exposes expected `data-slot=input` and state attributes. `overflow-hidden` may clip oversized addon or focus treatment. It is a layout wrapper, not an accessible labeling/form primitive; adornments should be decorative or properly named.
- **Flavors/source:** One native implementation; start/end alignment and focus/invalid/disabled selector behavior inspected. Often composed with Base UI Input.
- **Flozio fit:** Currency/unit prefix, search icon, or inline action around a normal input; keep controls and adornments understandable at narrow widths.
### field

- **Appearance/use:** Vertical form field compound with label, description, control, and error slots. Control matches the 36 px Input surface with focus/invalid/disabled states; label and helper/error text use compact typography.
- **Motion/trigger:** CSS transitions respond to focus and field state; Base UI Field owns associations and state context. No custom animation.
- **API/dependencies:** Root and Label/Description/Error/Control all preserve Base UI props with className. `@base-ui/react/field`, React props, utils.
- **Limits:** Base-only; no Radix twin. It is a compound, not a complete input: caller composes control, label, description, error and validation. Use Base UI state integration for automatic relationships rather than assuming arbitrary controls inherit it.
- **Flavors/source:** Root and all four subparts inspected. Control styling shares Input visual language; error text uses destructive tone.
- **Flozio fit:** Default foundation for sign-up, settings, and contact forms so labels, guidance, errors, and controls stay consistently associated.

### alert

- **Appearance/use:** Inline full-width bordered notice with optional 16 px leading icon, bold title and body. Info is neutral, success emerald, warning amber, destructive red; dark variants adjust tones.
- **Motion/trigger:** Static notice; role=alert announces content when rendered. No custom transitions or dismiss behavior.
- **API/dependencies:** Native div props plus title/icon/children and `variant=info|success|warning|destructive`; utils only.
- **Limits:** No live-region politeness control, dismiss button, status lifecycle, or icon semantics beyond decorative aria-hidden. `role=alert` is assertive; avoid for routine persistent information. Semantic color is visual only and copy should state the condition.
- **Flavors/source:** One SmoothUI-owned implementation; four color treatments and optional title/icon/body independently composed.
- **Flozio fit:** Important inline validation or system feedback that should be announced immediately; use a calmer status region for nonurgent updates.

### command

- **Appearance/use:** cmdk compound command palette with search row, list/group/item/empty/separator/shortcut parts. List max-height 18rem and adds a nearest-item fluid hover highlight behind cmdk options. Optional CommandDialog wraps it in shared Dialog with screen-reader-only title and description.
- **Motion/trigger:** cmdk owns query filtering, active option and keyboard behavior. `useFluidHover` registers visible item refs in list order; highlight tracks pointer proximity. Dialog open follows controlled/uncontrolled wrapper contract through shared Dialog; reduced-motion policy comes from dialog and hover behavior.
- **API/dependencies:** cmdk Root/Input/List/Empty/Group/Item/Separator props; Shortcut span; CommandDialog children/open/onOpenChange/title/description/trigger. `cmdk`, shared `@repo/dialog`, Motion-related fluid-hover hook/highlight, Lucide search, React layout effects/context.
- **Limits:** Fluid hover depends on item registration and pointer handlers on an outer wrapper; keyboard selection remains cmdk’s highlight, which may differ from pointer fluid highlight. Caller should avoid pointer-only cues and label the input. Dialog title/description defaults exist but are visually hidden. This is a palette composition, not an action registry or global shortcut system.
- **Flavors/source:** Single SmoothUI-owned implementation; standalone command root vs modal palette, list highlight, and all cmdk compound slots reviewed.
- **Flozio fit:** Searchable action picker for a real set of site/workspace actions; the dialog variant suits many actions, while contextual small lists should stay inline.

### dialog

- **Appearance/use:** Centered max-28rem panel over black 50% blurred backdrop; optional title/description header, body, responsive footer and close X. AlertDialog mirrors it for destructive/confirm decisions. Content sections rise/fade in with 60 ms stagger; close X rotates 90 degrees on hover.
- **Motion/trigger:** Controlled/uncontrolled `open`; trigger element can be passed to wrapper or compound trigger. Backdrop/panel enter/exit and child sections animate; reduced motion makes transitions immediate. Primitives own modal focus/escape/outside behavior. Shared open-state keeps primitive root open through exit and unmounts after animation. Alert action/cancel close the prompt.
- **API/dependencies:** title, description, children, footer, trigger, className, open/onOpenChange, showCloseButton; separate AlertDialog variants and compound header/footer/title/description/trigger/action/cancel/close. Base UI Dialog/AlertDialog vs Radix Dialog/AlertDialog, Motion, Lucide X, React state/effects, utils.
- **Limits:** Base `AlertDialogAction` and `Cancel` both map to generic Close parts; Radix uses semantic Action/Cancel. Base and Radix wrappers implement open/exit lifecycles separately; caller must provide meaningful title/description, safe focus order and action wording. Fixed centered panel has no explicit max-height/scroll treatment in the inspected class; very tall content needs caller styling. Motion wrappers add lifecycle complexity; do not nest modal dialogs casually.
- **Flavors/source:** Both files inspected. Shared props, look, stagger and reduced-motion treatment align. Base uses native `render` slots and `keepMounted` portal; Radix uses `asChild` plus `forceMount`; close button delegates to primitive in Base and directly changes wrapper state in Radix. Alert action semantics differ as above.
- **Flozio fit:** Confirmation, focused form, or explanatory modal when interrupting flow is justified; reserve AlertDialog for choices requiring deliberate response and keep body scroll manageable.

### dropdown-menu

- **Appearance/use:** Compact positioned popup with grouped items, icons, keyboard shortcut labels, separators, group labels, destructive tone, and nested submenus. Main items stagger downward/fade at 20 ms increments; menu surface scales/fades. Reduced motion removes these transitions.
- **Motion/trigger:** Trigger opens controlled/uncontrolled root; Base UI Menu or Radix owns keyboard navigation, focus and dismissal. Nested submenu opens via primitive; selection invokes callback. Popup position supports start/center/end alignment and offset.
- **API/dependencies:** items keyed with label plus optional icon/shortcut/onSelect/disabled/separator/groupLabel/destructive/children; children trigger, open/onOpenChange, align, sideOffset, className. Base UI Menu vs Radix DropdownMenu; Motion, React context/state, Lucide in Radix, utils.
- **Limits:** `groupLabel` renders an empty Menu.Group containing GroupLabel in Base flavor, while Radix uses standalone Label; check grouping association. Submenus always position to the right in Base (collision behavior delegated to primitive), Radix uses SubContent. Radix wrapper’s `open ?? isOpen` supports controlled false, though internal state is still updated. Config-driven `key` must be unique; shortcut text is presentational and does not bind a keystroke. Use menu semantics for commands, not ordinary navigation links.
- **Flavors/source:** Both flavors inspected. Shared config, callbacks, alignment, nesting and reduced-motion/stagger intent. Base builds items directly from Base UI Menu; Radix adds thin part wrappers and AnimatePresence force-mounted content. Item callback is `onClick` in Base vs primitive `onSelect` in Radix; submenu collision placement differs.
- **Flozio fit:** Compact contextual actions such as edit/duplicate/archive or account actions; include clear names and make destructive actions visually and behaviorally deliberate.
### context-menu

- **Appearance/use:** Right-click context menu with compact grouped command rows, icons, shortcut hints, separators, labels, destructive styling, and nested submenus. Surface and items fade/scale/slide in; rows stagger at 20 ms increments. Reduced motion makes transitions immediate.
- **Motion/trigger:** Radix ContextMenu owns pointer/right-click, keyboard, focus, dismissal and submenu navigation; callbacks use item `onSelect`. Wrapper tracks open state for AnimatePresence exit. Nested content is portalled/force-mounted for animated exit.
- **API/dependencies:** Trigger children, item config with key/label/icon/shortcut/callback/disabled/separator/groupLabel/variant/children, className. Radix UI ContextMenu, Motion, Lucide chevron, React state/context, utils.
- **Limits:** Contextual menu is pointer/right-click affordance; provide equivalent visible actions for touch/mobile and keyboard users. Shortcut labels do not register shortcuts. `groupLabel` is rendered as a label, but config maps all entries inside one Group; verify proper grouping in complex menus. `ContextMenuSub` has controlled state callback but no explicit internal-control distinction (always sets local state). Avoid using it for standard navigation menus.
- **Flavors/source:** One Radix flavor. Root trigger, submenu state, surface presence motion, reduced motion, item variants and recursive config rendering inspected.
- **Flozio fit:** Contextual actions on user-created items such as rename/duplicate/remove, with a visible action menu alternative on touch.

### drawer

- **Appearance/use:** Mobile-oriented panel slides from top/right/bottom/left. Bottom/top occupy full width up to 80vh with rounded leading edge; side drawers are 75% width capped at 24rem on larger screens. Bottom includes a grip. Header/body/footer stack; content scrolls with overscroll containment.
- **Motion/trigger:** Base UI Drawer owns swipe-to-dismiss matching selected side, modal interaction and open state. Entry/exit use CSS starting/ending transform styles and 400 ms easing; backdrop fades with swipe progress. Body fades and title/body/footer stagger by 40 ms after 80 ms base; reduced motion shortens body transitions. Controlled/default open and post-close mount completion preserve exit.
- **API/dependencies:** side, defaultOpen/open/onOpenChange, trigger, title/description, children/footer/className; compound trigger/close/content/header/footer/title/description. Base UI Drawer, Motion, React, utils. No Radix twin.
- **Limits:** Side width is fixed to 75% with max 24rem; small viewports may leave partial background. No explicit close button in convenience wrapper unless caller adds DrawerClose. Body is scrollable but title/footer behavior and long content depend on viewport. Swipe close should not be the only exit affordance. Staggered wrapper doesn’t animate its own exit (body wrapper handles fade).
- **Flavors/source:** One Base UI implementation; all four sides map to corresponding swipe directions and panel classes; trigger render supports native/custom elements; optional default/controlled open and footer reviewed.
- **Flozio fit:** Mobile filters, settings, or detail sheets; include an obvious close action and keep primary content within the scrollable panel.

### popover

- **Appearance/use:** Anchored 18rem-wide compact surface with border, background, padding, shadow and transform origin. Convenience trigger/content plus compound Root/Trigger/Close/Content; position defaults bottom/center/4 px.
- **Motion/trigger:** Base UI or Radix manages anchoring, focus/dismissal and open state. Popup fades/scales using shared overlay motion; reduced motion is immediate. Controlled/uncontrolled `open` and `onOpenChange` in convenience API.
- **API/dependencies:** trigger, children, open/onOpenChange, className, side top/right/bottom/left, align start/center/end, sideOffset; compound parts. Base UI Popover vs Radix Popover, Motion, React state, utils.
- **Limits:** Content is always mounted in portal/primitive structure and relies on primitive open handling; Base and Radix need separate compound imports for flavor. Fixed 18rem width can need override for narrow screens. It is not a dialog for long forms or critical interruption. Caller is responsible for focusable content and trigger semantics.
- **Flavors/source:** Base Positioner/Popup vs Radix Content `asChild`; shared placement props and overlay motion. Base passes custom trigger through `render` with nativeButton inference; Radix uses `asChild`. Both expose compounds.
- **Flozio fit:** Small contextual form or detail anchored to a control (filters, quick settings, glossary preview); use drawer/dialog for substantial mobile interactions.

### preview-card

- **Appearance/use:** Hover/focus anchored preview card, 16rem wide, optional arrow, border/padded surface/shadow. Defaults bottom, center, 8 px offset; placement can be set on four sides.
- **Motion/trigger:** Headless preview/hover-card primitive handles pointer/focus open and delays; Motion fades/scales surface; reduced motion is immediate. Root supports controlled open and callback. Delay and closeDelay intended for pointer intent.
- **API/dependencies:** trigger, children, side/align/offset, delay/closeDelay, open/onOpenChange, className; compound Root/Trigger/Portal/Positioner/Popup/Arrow/Content. Base UI PreviewCard vs Radix HoverCard; Motion, React context, utils.
- **Limits:** Convenience Base trigger forwards trigger but does not pass root delay/closeDelay to it; Base compound does. Radix root maps `delay` to openDelay but passes `closeDelay` through unchanged and convenience trigger does not receive it, so close delay may not work consistently. Hover preview is not touch-friendly without a click/focus alternative; keep important content reachable elsewhere. Arrow styling differs by flavor.
- **Flavors/source:** Base flavor uses Root delays/context and Positioner primitive; Radix uses HoverCard and a local context to simulate Positioner; source maps open delay but not close delay at root. Both expose placement, arrow and animated popup. Convenience path and compound path differ in delay propagation.
- **Flozio fit:** Link preview or small supplemental metadata where hover/focus is a helpful shortcut; do not hide primary content or navigation behind hover.

### tooltip

- **Appearance/use:** Small dark foreground pill with white extra-small label, rounded corners, 4 px offset, default above trigger. TooltipProvider supports shared delay; convenience component wraps provider/root/trigger/content.
- **Motion/trigger:** Primitive opens on hover/focus with 400 ms default delay. Base uses CSS starting/ending styles because Popup must receive Base UI open styles; Radix uses Motion opacity/scale with shared overlay easing. Controlled/uncontrolled open state and callback. Radix reduced motion makes motion immediate.
- **API/dependencies:** trigger children, content, side, sideOffset, delay, open/onOpenChange/className; compound Provider/Trigger/Content. Base UI Tooltip vs Radix Tooltip, Motion in Radix, React state, utils.
- **Limits:** Tooltip is for brief noninteractive labels; don’t put links/buttons or essential instructions in content. Trigger should already have an accessible name; tooltip must not be the only way to discover functionality. Base content uses CSS transitions and no Motion reduced-motion hook; Radix API wrapper uses `asChild` only for element children and regular Trigger for non-elements.
- **Flavors/source:** Base Provider maps `delay`; Radix maps `delay` to `delayDuration`. Base uses Popup styles and default transition classes; Radix uses animated Content. Both expose same convenience props, placement, 400 ms delay and controlled state.
- **Flozio fit:** Icon-only secondary controls (with accessible labels) or concise clarification; never place core product explanation solely in a tooltip.
### toast

- **Appearance/use:** Fixed bottom-right stack (max width 24rem), newest nearest corner, up to three active by default. Toast has bordered popover surface and title/description/action/close; success/error/loading each receive distinct border/background accents. Swipe translates via CSS variables; entry and dismissal fade/scale/translate.
- **Motion/trigger:** Shared Base UI manager supports imperative `toast()`, success/error, promise, update and close; provider supplies timeout and limit. Toast auto-dismiss defaults 5 seconds (0 persists); swipe handled by primitive. Reduced motion makes state transition immediate.
- **API/dependencies:** Toaster children/className/limit/timeout/custom manager; manager hook and methods; type default/success/error/loading, title/description/actionProps/timeout. Base UI Toast and manager, Motion, React, utils. No Radix twin because its toast model differs.
- **Limits:** `toastManager` is a module-level shared instance; custom manager must be used by both provider and calls. Mount one Toaster near app root. Toasts are transient: don’t put critical or long-form content only here; limit can age out older items. Loading state needs explicit update/close. Action text/callback and live announcement suitability are caller-managed.
- **Flavors/source:** Base-only provider+manager, four kinds, promise/update/action/close, timeout/limit, swipe positioning and reduced-motion path inspected.
- **Flozio fit:** Brief save/error/undo feedback after a user action; use persistent inline alert for unresolved errors or required decisions.

### accordion

- **Appearance/use:** Full-width bordered rounded stack with dividing lines; rows have 14 px vertical padding, label and rotating chevron. Content uses measured-height CSS variable plus fade/height transition; Radix uses Motion height auto and hides inactive content from tab order/accessibility tree.
- **Motion/trigger:** Click/keyboard trigger opens panels; reduced motion removes transition. Base accepts string or string[] then converts to arrays; Radix supports explicit single/multiple modes, string in single and string[] in multiple. `hideChevron` suppresses indicator.
- **API/dependencies:** Root/item/header/trigger/panel; controlled/default value, disabled, multiple/type, callbacks via primitive props. Base UI Accordion vs Radix Accordion, Lucide chevron, Motion in Radix, utils.
- **Limits:** Base implementation uses array contract and does not expose explicit single/multiple conversion; single-value use can be represented as a one-element array. Radix single mode unwraps arrays to the first value to accommodate shared blocks, which drops additional values. Inactive-panel mounting/ARIA differs (Base CSS/primitive vs Radix force-mounted `inert`/aria-hidden panel). Don’t rely on identical event types across flavors.
- **Flavors/source:** Base/Radix values and single/multiple API compared; shared visual styles, chevron and 200 ms easing; Base uses CSS variable height, Radix Motion surface and explicit accessibility hiding.
- **Flozio fit:** FAQ or secondary settings/details where only a few panels are needed; use clear question headings and avoid hiding essential next steps.

### collapsible

- **Appearance/use:** Single bordered card with full-width trigger, optional rotating chevron and padded body; opening preserves outer width. Trigger border appears while open; body animates measured height and opacity.
- **Motion/trigger:** Base UI or Radix Root controls open/disabled and trigger toggling. Base animates `--collapsible-panel-height` with CSS; Radix force-mounts a Motion surface from height zero to auto, aria-hides and inerts closed content, then hides it. Reduced motion disables transitions.
- **API/dependencies:** Compound Root/Trigger/Panel; native primitive controlled/default open props, children/className, hideChevron. Base UI Collapsible vs Radix Collapsible, Lucide, Motion in Radix, utils.
- **Limits:** One panel only, unlike multi-item accordion. Base and Radix closed-content mounting/accessibility treatment differ. Caller should not put essential actions in content that remains inaccessible while closed; ensure trigger wording tells what expands.
- **Flavors/source:** Both twins inspected; shared treatment and chevron, but Base CSS variable panel sizing versus Radix explicit Motion `auto` height and `inert` state. State selectors differ by primitive.
- **Flozio fit:** Optional detail or advanced settings disclosure; use when a single section expands independently.

### tabs

- **Appearance/use:** Three styles: underline with bottom border/brand 2 px indicator, pill with rounded neutral track and moving white surface, and segmented with equal-width rounded segments. Active indicator measures active tab’s position/size and glides 200 ms; panels have optional incoming-only fade.
- **Motion/trigger:** Primitive handles selection and keyboard navigation. Base indicator uses native Indicator part and measures via hook; Radix renders a sibling span and measures active tab with ResizeObserver, MutationObserver, scroll and resize events. Radix defaults manual activation, with `TabsList activateOnFocus` to switch automatic; Base delegates primitive defaults. Reduced motion stops indicator/panel transitions.
- **API/dependencies:** Root/List/Tab/Panel/Indicator; variant, controlled/default value, animated panel, className; Radix `activateOnFocus`. Base UI Tabs vs Radix Tabs, shared measurement hook, React observers, Motion in Radix, utils.
- **Limits:** Indicator requires a visible active tab/list and DOM measurements; starts hidden until measured. Hook observes tab sizes and selected-state mutations but not arbitrary font/content changes absent resize. Radix has custom activation mode in context; Base List doesn’t expose that prop. Segment tabs force flexible equal width; long labels may compress. Choose tabs only for same-level related panels, not navigation between unrelated pages.
- **Flavors/source:** Both variants and shared measurement utility inspected. Base uses primitive Indicator and `renderBeforeHydration`; Radix uses measured aria-selected/data-state query, ResizeObserver/MutationObserver and a sibling span. Radix `activateOnFocus` maps to root mode; panel animation implementations differ.
- **Flozio fit:** Product settings or feature views sharing a common context; use concise labels and keep panel content thematically aligned.

### menubar

- **Appearance/use:** 40 px inline translucent bordered bar with compact 32 px triggers; popup menu has minimum 10rem bordered surface and selectable rows. Focus/open state changes trigger background; popup has 150 ms scale/opacity CSS transition and honors reduced-motion CSS.
- **Motion/trigger:** Primitive owns menu keyboard model and opening/focus. Base uses Menu Root per Menubar Menu; Radix Menubar primitives. Trigger opens popup; content aligns start/center/end with 4 px offset; items and separators are compound.
- **API/dependencies:** Root/menubar children, Menu, Trigger, Content (align/sideOffset), Item, Separator; Base UI Menubar+Menu vs Radix Menubar. Utils.
- **Limits:** Base exposes `MenubarMenu` as Menu.Root and configures positioner; Radix Menubar.Menu owns menu root. Radix content implementation accepts alignment/offset even though its declared props are inherited and default behaviors may depend on primitive defaults. No built-in config renderer, shortcut handling, submenu wrappers, or icon styling like DropdownMenu. Avoid treating this menu-bar pattern as a mobile navigation replacement.
- **Flavors/source:** Both compounds and styles inspected. Same root/trigger/item design; Base has explicit popup positioning and CSS open/exit transitions, Radix portals content and delegates positioning/animation differently.
- **Flozio fit:** Desktop editor/application command categories where users expect a persistent menu bar; not a generic marketing-site navigation pattern.
### navigation-menu

- **Appearance/use:** Horizontal navigation list with 36 px triggers, caret, link cards and animated content viewport. Base portal positions a shared viewport below menu and animates width/height; Radix places its viewport inside Root and transitions its width/height. Trigger caret rotates on open; content has fade/slide behavior.
- **Motion/trigger:** Primitive owns click/hover/focus and keyboard navigation. Base shows content through ending/starting opacity styles and uses a portalled Positioner with collision padding; Radix uses `data-motion` direction classes and Animate CSS utilities. Reduced-motion CSS disables transitions.
- **API/dependencies:** Root/List/Item/Trigger/Content/Link/Viewport compounds. Base UI NavigationMenu vs Radix NavigationMenu, React types, utils.
- **Limits:** Radix `NavigationMenuViewport` export is a no-op because Root renders it itself; passing custom viewport props/classes has no effect. Base requires caller to include Viewport explicitly. Thus the same-looking compound tree has different viewport ownership. Navigation links should still be reachable when hover is unavailable; avoid broad mega-menu content on mobile without a separate nav pattern.
- **Flavors/source:** Base and Radix files compared. Same main parts and 9 px triggers; Base uses Portal/Positioner/Ppopup/Viewport and collision padding; Radix injects viewport into Root and its viewport wrapper props are ignored. Motion and class selectors differ.
- **Flozio fit:** Product navigation with a few well-grouped destinations and lightweight previews; adapt mobile to a disclosure or drawer navigation.

### sidebar

- **Appearance/use:** Collapsible app rail animates between 240 px expanded and 56 px icon rail; header, scrollable content, footer, menu list/items, active menu buttons and text labels. Menu hover gets a nearest-item fluid highlight. Active items receive neutral fill; icons remain visible when collapsed.
- **Motion/trigger:** Provider controlled/default collapsed state and toggle. Width uses moderate spring unless reduced motion. Labels fade away over 200 ms then become screen-reader-only; expansion fades labels in after width starts growing. Fluid hover tracks registered menu items.
- **API/dependencies:** SidebarProvider `collapsed/defaultCollapsed/onCollapsedChange`; `useSidebar`, Sidebar, Header/Content/Footer/Menu/MenuItem/MenuButton/Label/Trigger. Native React elements, Motion, fluid-hover hook/highlight, spring, utils.
- **Limits:** Fixed widths and `aria-label=Sidebar`; multiple named sidebars need override but aria-label is hard-coded before props spread (consumer may replace). Collapsed button auto-label only derives plain string/number children; icon-only or rich labels need explicit aria-label. `SidebarLabel` uses render-phase state adjustment when collapsed changes. Menu items are list/button primitives without routing or current-page state management beyond active prop.
- **Flavors/source:** Single SmoothUI-owned compound; controlled/uncontrolled collapse, width animation, delayed label accessibility transition, active state, icons and fluid pointer highlight inspected.
- **Flozio fit:** Authenticated workspace/application shell with many destinations; avoid adding a 240 px rail to a marketing page that has no app navigation need.

### calendar

- **Appearance/use:** Compact 2rem-cell calendar using react-day-picker; month navigation, weekday labels, outside days by default, today/disabled states, single selection and date-range start/middle/end styling. Selection fills dark foreground with contrasting text; range middle is subdued.
- **Motion/trigger:** DayPicker owns selection/range, keyboard grid, month navigation and locale behavior from forwarded props. Focused day button is explicitly focused in an effect. No bespoke animation.
- **API/dependencies:** All `DayPicker` props pass through; className/classNames/showOutsideDays; can use single/multiple/range modes. `react-day-picker`, Lucide arrows, React ref/effect, utils. Comment recommends composing with Popover for date-picker field.
- **Limits:** No date input or trigger wrapper, timezone/date validation, localization preset, or booking constraints; caller supplies DayPicker mode/modifiers/locale and form value. Chevron component treats every orientation except left as right. Explicit `classNames` overrides defaults wholesale per key, so caller must retain needed styles.
- **Flavors/source:** Single SmoothUI-owned skin atop DayPicker; month/nav, 2rem cells, outside-day toggle, focused button, single/range modifiers and custom class overrides inspected.
- **Flozio fit:** Date selection for scheduling or filtering when constraints are explicit; pair with labeled input/popover and provide clear unavailable-date explanation.

### code-block

- **Appearance/use:** Bordered muted code panel with optional filename/language header, copy control, line numbers, selected-line gutter/highlight, horizontal scroll or wrapping, optional max-height scrolling. Syntax coloring is custom regex-based for JS/TS/JSX, CSS, JSON and shell.
- **Motion/trigger:** Optional typing reveal starts on 20% IntersectionObserver visibility; default speed 40 chars/sec, RAF timing. Reduced motion reveals all code immediately. Copy uses Clipboard API and swaps Copy/Check icon for 2 seconds; copy failure silently leaves text selectable.
- **API/dependencies:** `code`, language (tsx default), filename, copyable=true, showLineNumbers=true, highlightLines, wrap=false, maxHeight, typing=false, typingSpeed. Custom tokenizer/RAF/IntersectionObserver, Motion, Lucide, SmoothButton, React.
- **Limits:** Regex tokenizer is illustrative, not a full parser; syntax edge cases and nested language constructs can miscolor. Typing animation reruns from start when relevant effect dependencies change; long code yields long reveal. Clipboard requires secure/context permissions; no visible failure state. `maxHeight` forces scroll even when wrapping. Empty-line placeholder is NBSP. Avoid animating large source snippets in production-critical docs.
- **Flavors/source:** Single SmoothUI-owned component; all nine language aliases, wrap/scroll, line numbering/highlights, copy, typing/in-view/reduced-motion behaviors inspected.
- **Flozio fit:** Short integration snippets or UI examples with copy support; label language/file and avoid typing reveal for long or essential instructions.

### empty

- **Appearance/use:** Centered first-run/no-results state with generous vertical padding, optional 48 px circular icon well, heading, supporting copy and action slot. Text is constrained to 24rem.
- **Motion/trigger:** Static composition; no animation or state management.
- **API/dependencies:** Required title; optional description/icon/action, native div props and className. React only plus utils.
- **Limits:** Icon is always decorative/aria-hidden; no built-in illustration sizing beyond SVG selector, loading/error distinction, or action semantics. Caller chooses copy and action; title renders as h3 regardless of surrounding heading hierarchy.
- **Flavors/source:** One SmoothUI-owned state with optional icon, description and action; static appearance inspected.
- **Flozio fit:** Empty lists, zero search matches, or first-use onboarding where the next useful action is explicit.
### kbd

- **Appearance/use:** Compact 20 px keyboard-key badge with 20 px minimum width, subtle border/fill, muted 10 px monospace-like label, rounded corners. `pointer-events-none` and nonselectable.
- **Motion/trigger:** Static HTML `<kbd>`; no interaction or animation.
- **API/dependencies:** Native `kbd` props/children/className; utils only.
- **Limits:** Purely visual. Does not detect platform or format shortcut sequences; pointer-events-none also means it cannot be interactive. Caller must provide text/accessible context and handle actual keyboard shortcuts separately.
- **Flavors/source:** Single SmoothUI-owned static style.
- **Flozio fit:** Inline shortcut hint next to a real keyboard-supported action, with platform-appropriate text supplied by caller.

### progress

- **Appearance/use:** Full-width 1/2/3 px rounded track with brand fill; optional label and percentage value. Determinate fill slides via translateX while preserving rounded caps. Indeterminate uses a 40% bar sweeping across.
- **Motion/trigger:** Base UI Progress or Radix Progress supplies progressbar semantics; `value=null` is indeterminate. Loop runs only while track is in view (1.4 s sweep with repeat pause); reduced motion shows a static low-opacity bar or immediate determinate position. Size sm/md/lg.
- **API/dependencies:** Required number|null value; min/max, label/aria-label, showValue, size; compound Root/Track/Indicator/Label/Value. Base UI Progress vs Radix Progress with custom context/label associations, Motion and in-view loop hook.
- **Limits:** Radix flavor moves value/min/max semantics to Track, so compound composition differs; its convenience API puts `aria-label` on track and does not explicitly pass `aria-label` through Root. Base convenience labels root. Percent display rounds; invalid ranges max<=min make context percent null. Progress means task completion; don’t use as capacity meter.
- **Flavors/source:** Both flavors’ indeterminate/determinate geometry, in-view loops, reduced motion and label/value wiring inspected. Base delegates root semantics; Radix creates label context and shifts value by min for Radix’s 0-based progress.
- **Flozio fit:** Upload/import/setup completion with an estimate or real work fraction; use indeterminate only when a task is active but progress is unknown.

### meter

- **Appearance/use:** Full-width 1/2/3 px neutral track with brand fill; optional label and locale-formatted percent value. Fill width transitions over 250 ms; reduced motion disables transition.
- **Motion/trigger:** Static capacity/gauge value (not task progress); semantic meter exposes min/max/current and formatted value. Base UI Meter or custom Radix-parity role implementation. Convenience supports showValue and sm/md/lg sizes.
- **API/dependencies:** Required numeric value; min/max, label/aria-label, showValue, size; compound Root/Track/Indicator/Label/Value. Base UI Meter vs custom React context/Intl `NumberFormat`, Motion reduced-motion, utils.
- **Limits:** Radix formats normalized percentage rather than the raw value and clamps exposed current value; locale formatting has no unit customization in default. Base UI owns semantics. No threshold color bands or gauge variants; caller supplies alternative labels/description. Value bounds should be valid.
- **Flavors/source:** Base primitive vs custom Radix `role=meter`; same track/size and wrapper API, but Radix manages accessible name/context/value/Intl percentage itself.
- **Flozio fit:** Storage, quota, or capacity use where a static filled amount matters; label units and thresholds in nearby text.

### scroll-area

- **Appearance/use:** Custom overlay scrollbars at rest invisible, appearing on hover/scroll; 4 px thumb grows to 6 px on hover and has a 44 px hit-target pseudo-element. Supports vertical/horizontal axes, corner, optional x/y edge fades, and caller-sized viewport.
- **Motion/trigger:** Base UI or Radix primitive supplies overflow/drag/thumb mechanics. Radix touch-primary path switches to native overflow and hides custom scrollbars; desktop scrollbar appears while pointer is over root or for 600 ms after scroll. Reduced-motion CSS suppresses scrollbar transitions. Both wrappers support horizontal/vertical toggles.
- **API/dependencies:** children/className/viewportClassName, horizontal/vertical defaults true, scrollFade false|x|y; compound Root/Viewport/Content/Scrollbar/Thumb/Corner. Base UI ScrollArea vs Radix ScrollArea + custom media-query/scroll state, React.
- **Limits:** Parent must have constrained dimensions for overflow to occur. Base primitive controls visibility; Radix detects `(hover:none),(pointer:coarse)` and falls back to native scroll. Touch media listener uses modern addEventListener. Radix native fallback adds group role and focusable viewport; desktop viewport semantics differ. Overlay thumb is visually subtle; keyboard scroll needs focusable viewport. Scroll fade masks may obscure edge content.
- **Flavors/source:** Base and Radix implementations compared, including touch-primary branch, 600 ms linger, hover, both orientations and fade axes. Radix has no native Content primitive and wraps a div; Base has dedicated Content.
- **Flozio fit:** Bounded dense content (long tables, code, side panels) where custom scroll cues help; use ordinary page scrolling for normal content.

### separator

- **Appearance/use:** One-pixel foreground-tint line; horizontal spans width, vertical stretches full row with 16 px minimum. Shrink-0 preserves divider thickness.
- **Motion/trigger:** Static primitive; no animation.
- **API/dependencies:** `orientation=horizontal|vertical`, `decorative=false`, className. Base UI Separator or Radix Separator, utils.
- **Limits:** Decorative mode is aria-hidden/role none in Base and delegated to Radix. Nondecorative separator exposes semantic orientation; only use when it divides meaningful groups. CSS parent sizing determines vertical extent.
- **Flavors/source:** Both 1 px styles and orientation/decorative behavior inspected; Base explicitly writes `aria-hidden`/role none when decorative, Radix passes its `decorative` primitive prop.
- **Flozio fit:** Separate related content sections or controls; use spacing alone when a line adds visual noise.

### skeleton

- **Appearance/use:** Rounded muted block matching the caller-provided dimensions/shape. Optional default shimmer is a diagonal transparent-to-light gradient traveling across.
- **Motion/trigger:** Shimmer begins only when `useLoopInView` says visible, runs 1.2 s with repeat pause; reduced motion, offscreen or `shimmer=false` is static. Entire skeleton has aria-hidden.
- **API/dependencies:** Native div props, className, shimmer=true. Motion, in-view loop helper, React ref forwarding, utils.
- **Limits:** Shape and size are entirely caller-authored; aria-hidden means expose separate loading status if users need announcement. Ref handling supports callback/object; shimmer adds a span only while active. Avoid overly long shimmer or using skeleton where content is actually absent rather than loading.
- **Flavors/source:** Single SmoothUI-owned block; shimmer on/off, view-trigger, reduced-motion and forwarded ref paths inspected.
- **Flozio fit:** Temporary placeholder matching a known upcoming layout during loading; provide accessible status outside the decorative skeleton.

### spinner

- **Appearance/use:** Circular border spinner with transparent right segment; sizes 12, 16, 24 px. Inline status wrapper uses `role=status`, default label “Loading”.
- **Motion/trigger:** Rotates 360 degrees over 0.7 s linear with repeat pause while in view; stops offscreen and under reduced motion. Motion loop only applies when visible and motion allowed.
- **API/dependencies:** size sm/md/lg, aria-label, span props. Motion, loop/in-view helper, React ref, utils.
- **Limits:** Under reduced motion/offscreen the ring becomes a static partial circle; it still announces “Loading” by default. Supply a more specific name where needed or hidden accompanying progress text. No determinate progress or timeout.
- **Flavors/source:** One SmoothUI-owned variant; three sizes, in-view loop, reduced-motion static and status semantics inspected.
- **Flozio fit:** Small indeterminate wait state tied to an active operation; pair with task copy and avoid indefinite unexplained loading.
### toggle-group

- **Appearance/use:** Compact segmented control in neutral rounded group; child items are 32 px chips, inactive transparent, active gets surface fill/border/shadow. Vertical orientation stacks; Radix adds 40 px touch target expansion and Motion press scale.
- **Motion/trigger:** Base delegates roving focus/pressed state to Base UI ToggleGroup and reuses SmoothUI Toggle. Radix delegates selection/keyboard to Radix and wraps item button with Motion. `type=single|multiple`; reduced motion removes press feedback.
- **API/dependencies:** Root supports type, multiple (Base), controlled/default values and callback; item requires string value, optional children/aria-label/className/disabled. Base UI ToggleGroup + SmoothUI Toggle vs Radix ToggleGroup/Motion. Shared utils.
- **Limits:** Base `multiple` is canonical and `type` maps to bool; Radix uses type and string[] for both modes, converting single to first array item/empty array. In single Radix mode, multiple supplied values are silently reduced to the first. Compound items need accessible text or aria-label. Base and Radix active-state selectors differ.
- **Flavors/source:** Both files inspected; Base reuses separate Toggle styling and forwards children/props; Radix duplicates segmented style to keep state on Radix item and uses nested Motion button `asChild`. Selection types and disabled/press/touch behavior compared.
- **Flozio fit:** View-mode switch, filter segment or mutually exclusive preference; use multiple mode only for genuinely independent toggles and label icon-only items.
### block cta-1

- **Appearance/use:** Centered, full-bleed muted CTA with a subtle centered radial primary glow; short headline, supporting paragraph and paired primary/outline large buttons in max-48rem column. Source copy promotes SmoothUI and is library demo content.
- **Motion/trigger:** Container fades and rises 24 px once in view with spring/stagger config; reduced motion renders visible immediately.
- **API/dependencies:** No props; hard-coded headings, description and CTA labels. Motion, SmoothButton.
- **Limits:** Both buttons have no href, click handler or action in source, so they are visual placeholders. Fixed heading id can collide if multiple instances. Copy/brand claims must be replaced; no actual background animation beyond static gradient.
- **Flavors/source:** One centered layout; button hierarchy and reveal are fixed.
- **Flozio fit:** Reusable closing CTA structure after a specific product benefit; wire links and replace library-specific copy/glow to match Flozio’s current design system.

### block cta-2

- **Appearance/use:** Split two-column CTA: headline/body/paired buttons left, rounded bordered 800 px ImageKit product image right; stacks naturally under medium breakpoint. Large vertical whitespace gives it section-level emphasis.
- **Motion/trigger:** Text enters from x=-24 and image from x=24, each fade and once-in-view spring; reduced motion removes transforms.
- **API/dependencies:** No props; fixed copy, buttons and `/images/hero-smoothui.png` transformed through ImageKit URL helper (auto format, quality 85, width 800). Motion, SmoothButton, `@smoothui/data` image helper.
- **Limits:** Buttons are inert visual controls; image URL and alt text are SmoothUI-specific and require asset rights/availability. CTA claim and illustration should be replaced. Two independent reveal wrappers have no explicit viewport root/margin.
- **Flavors/source:** One split layout; stacked responsive grid, paired button styles and fixed image only.
- **Flozio fit:** Product-led CTA with real product interface screenshot and destination links; use a Flozio-owned image and accurately describe shipped/planned status.

### block cta-3

- **Appearance/use:** Compact bordered rounded banner with subtle horizontal primary wash; heading/supporting line left and one primary button right, switching to centered vertical layout on narrow screens.
- **Motion/trigger:** Whole banner fades and scales from .97 once in view; reduced motion is immediate.
- **API/dependencies:** No props; hard-coded copy and one SmoothButton. Motion, SmoothButton.
- **Limits:** Button has no link/action; text asserts install-with-one-command and must not be reused as a Flozio claim. Gradient is static; no image.
- **Flavors/source:** One banner layout and responsive direction; no content/config variants.
- **Flozio fit:** Low-height CTA between related sections or before footer when one clear next action is enough; wire action and use original accurate copy.

### block faq-1

- **Appearance/use:** FAQ section with muted background, heading/description, category buttons styled like tabs, then responsive 1/2/3-column definition-list grid. Each answer pairs question with 32 px icon tile; category changes use exit/up and enter/down transitions, answers stagger 100 ms. Default dataset has three categories with three FAQs each and a 15-icon allowlist/fallback.
- **Motion/trigger:** Local activeTab index changes by button click; selected underline uses shared layoutId spring; content uses AnimatePresence `mode=wait`, 300 ms vertical fade; reduced motion removes movement/scaling.
- **API/dependencies:** Optional categories (`id,name,faqs{question,answer,icon}`), title, description. Motion, React state, Lucide icon map.
- **Limits:** Category controls are plain buttons with no tablist/aria-selected/tabpanel semantics. Empty categories array or out-of-range active index dereferences undefined. Category changes reset to index zero only initially; dataset changes are not synchronized. Icon is selected by string with HelpCircle fallback. No links/search/accordion expansion; all answers in selected grid are visible. Default copy makes unverified claims about SmoothUI.
- **Flavors/source:** One categorized grid; custom category count/icons and default copy; no browser-only content or component dependency.
- **Flozio fit:** Support FAQ with short factual answers grouped by topic; implement actual tabs semantics or use a disclosure pattern, and only publish verified company/product facts.

### block faq-2

- **Appearance/use:** Centered FAQ intro above max-64rem stack of separate rounded bordered cards with 16 px gaps. First question opens initially; each row has large semibold question, chevron, expandable answer. This is visually more card-heavy than the catalog’s standard accordion.
- **Motion/trigger:** Header fades/rises once in view; each card enters/staggers 100 ms and slightly scales on hover/tap. Accordion primitive animates open panel; reduced motion disables the entrance/scale motion. Uses question string as each item value and as React key.
- **API/dependencies:** Optional title/description and `faqs[{question,answer}]`; defaults to six marketing/demo questions. SmoothUI Accordion compounds, Motion, React.
- **Limits:** First question is open by default; using question as key/value requires unique stable question text. Base/Radix Accordion dual API has single-vs-array variation, but this block passes string and Base wrapper normalizes it; Radix wrapper unwraps. Card hover scaling applies to whole row and may be distracting. Default copy contains claims and future-framework promises that are not Flozio facts. No empty-state treatment.
- **Flavors/source:** One accordion composition with first-open default and six default items; dynamic data and reduce-motion paths reviewed.
- **Flozio fit:** Short FAQ list where answer expansion controls page height; use actual support facts and consider removing first-open behavior if a compact page is preferred.
### block faq-3

- **Appearance/use:** Centered searchable FAQ with header, full-width search field/leading icon and a stack of rounded bordered accordion cards; no-results message replaces list. Search matches question or answer case-insensitively; six defaults. Header and search row fade/rise with 100 ms offset.
- **Motion/trigger:** Input updates local query; `useMemo` filters; accordion root is keyed by the query so typing remounts it. Panel behavior comes from SmoothUI Accordion. Reduced motion removes heading/search movement.
- **API/dependencies:** title, description, faqs, noResultsText, searchPlaceholder; Accordion, Field/FieldLabel, Input, Lucide Search, Motion, React state/memo.
- **Limits:** Accordion remount on every query change closes any open answer while typing. Question is React key/value and must be unique. Search is simple substring over raw question/answer; no debounce/clear affordance. Default claims about framework versions, support and enterprise services are demo text and unverified for Flozio. Empty data shows no-results even when query is blank.
- **Flavors/source:** One searchable accordion layout; default/custom FAQ, match/no-match and reduce-motion paths reviewed.
- **Flozio fit:** Medium/long FAQ sets where answers need disclosure; preserve open state while filtering if users expect it and verify all public claims.

### block faq-4

- **Appearance/use:** Centered intro, horizontally scrollable underlined category tabs, moving measured underline, and rounded FAQ accordion cards per category. Default categories: Getting Started, Billing, Technical, with 3/3/4 entries. Tabs and header animate into view; panels fade; accordions use SmoothUI primitive.
- **Motion/trigger:** Uses automatic tab activation on focus, so arrow navigation changes panel; list can scroll horizontally without visible scrollbar. Reduced-motion behavior delegated to tabs/accordion. Category value/name and question strings are keys.
- **API/dependencies:** categories `{name,faqs[{question,answer}]}`, title, description. SmoothUI Tabs and Accordion, Motion.
- **Limits:** Empty category array yields undefined default value and no useful FAQ content. Each category’s Accordion mounts independently; same question keys are scoped within category. Default answers make numerous external framework/license/payment/browser/performance claims; replace with verified facts. Horizontal tab row is scrollable, but no explicit focus-scroll management beyond primitive.
- **Flavors/source:** One tabbed category layout; default category, focus activation, responsive overflow, panel animation and reduced motion reviewed.
- **Flozio fit:** Topic-organized support content with short categories; keep labels concise and factual, and make categories usable with keyboard focus.

### block features-1

- **Appearance/use:** Six equal feature cards in responsive 1/2/3-column list, each with inline SVG icon tile, title and paragraph. Intro centered; cards are native list items. On fine-pointer hover device, cards lift 4 px and gain shadow; avoids hover lift on touch.
- **Motion/trigger:** Each card fades/rises 20 px once in view with 50 ms stagger; fine pointer media query updates on change; reduced motion removes entrances/lift.
- **API/dependencies:** No props; six hard-coded marketing features and inline SVGs. Motion, React media-query state/effect, utils.
- **Limits:** Content is static and makes performance/accessibility/open-source/TypeScript claims that must not be treated as verified Flozio features. Fixed section ID collides if repeated. Six cards can become a redundant grid; no links/actions or customization data.
- **Flavors/source:** One six-item grid; 1/2/3 columns, pointer-sensitive hover, once-in-view entrance and reduced motion inspected.
- **Flozio fit:** Only when a concise set of real product benefits needs a scannable grid; replace all copy and avoid repeating claims already shown elsewhere.

### block features-2

- **Appearance/use:** Asymmetric bento grid with two-column/two-row lead cell containing a CSS-native mini analytics panel and four smaller feature cards. Responsive two/four-column grid, fixed 180 px auto rows. Mini panel shows 12 fixed bar heights, revenue `$48,219` and `+12.4%` delta; these are illustrative fixture values, not real data.
- **Motion/trigger:** Cards fade/scale in once in view with 50 ms stagger; bar columns grow from baseline with 30 ms stagger. Reduced motion renders bars/cells at final state. No actual hover behavior.
- **API/dependencies:** No props; five static feature cards, fixed series/peak id and mock revenue values. Motion, utils.
- **Limits:** Mock figures and labels could be mistaken for live customer/business metrics; clearly replace with real data or label illustrative. Grid spans assume 4 columns at md; lead card can be awkward at smallest 2-col layout. `AnalyticsPanel` loops its own bars with a fixed `whileInView` but inherits no parent margin. Static marketing claims and placeholder copy are not Flozio facts.
- **Flavors/source:** One bento geometry; 2x2 analytics lead, four cards, fixed values, animated bars and reduced-motion path inspected.
- **Flozio fit:** Product capability story with an original code-native illustration; do not reuse the fake revenue/percentage as evidence or claim.

### block features-3

- **Appearance/use:** Three spacious image/text rows, alternating image side at desktop via direction rtl (restored ltr on children), stacked on mobile. Each image is 16:9 rounded/bordered/shadowed; generous 6rem row gaps and centered section intro.
- **Motion/trigger:** Text and image slide toward center from opposite ±24 px directions and fade once in view; reduced motion removes movement.
- **API/dependencies:** No props; three fixed titles/descriptions and ImageKit media URLs with width 800/quality 85. Motion, `@smoothui/data` image helper, utils.
- **Limits:** All rows reuse fixed remote SmoothUI images and copy; one is a generated portrait with named alt text, others library showcase imagery. Need own image permissions/URLs and accurate alt when adapted. Claims of 60fps/performance/one-command installation are unverified; no link/action or dynamic data.
- **Flavors/source:** One three-row alternating layout; row direction and independent image/text in-view animation paths reviewed.
- **Flozio fit:** Product capability narrative using real Flozio screenshots, concise outcomes and accurate alt text; useful where a grid would under-explain the workflow.
### block footer-1

- **Appearance/use:** Simple responsive footer: company name/description/social icons in a two-column span, plus Product/Company/Support link columns; 1/2/5-column overall breakpoints. Copyright is included below. Social icons have screen-reader names and open new tabs.
- **Motion/trigger:** Main content and groups fade/rise once in view with 100 ms staged delays; social icons scale on hover/tap. Reduced motion suppresses transform/scale.
- **API/dependencies:** companyName, description, copyright, three optional link groups, optional social URLs. Motion; inline SVG icons.
- **Limits:** Defaults are SmoothUI marketing links, external generic social URLs, 2024 copyright; replace all. Social anchors are icon-only but have sr-only text. No newsletter or form. Fixed category titles do not adapt when groups are relabeled; link names must be unique within group.
- **Flavors/source:** One simple footer; optional groups/social links can be hidden; desktop and narrow grid classes inspected.
- **Flozio fit:** Standard site footer when a few destination groups and social links are useful; use Flozio routes and real profiles only.

### block footer-2

- **Appearance/use:** Larger footer with company summary/newsletter/social column on left and four link groups (product/company/support/legal) to right; responsive 1/2/12-column grid. Newsletter title/copy/email field/subscribe button; animated groups and lower copyright line.
- **Motion/trigger:** Content fades/rises in view with 100 ms staged delays; social icons scale on hover/tap; reduced motion disables scaling and entry motion.
- **API/dependencies:** companyName/description/copyright; optional four link groups; newsletter title/description/placeholder/buttonText; optional Twitter/LinkedIn/GitHub/Discord/YouTube URLs. SmoothUI Field/Input/Button, Motion.
- **Limits:** Newsletter is only a div with input and button, no form, name, submit callback, validation, or service wiring. Defaults contain SmoothUI claims, 2024 date, placeholder links and generic social URLs. Icon-only social links are named. Many columns/copy can overwhelm short footers.
- **Flavors/source:** One extended layout; legal group and YouTube optional, other fields defaulted; no behavior variants for signup.
- **Flozio fit:** Large product/docs site with a real newsletter endpoint and multiple link categories; wire submission and replace every default destination/content before use.

### block footer-3

- **Appearance/use:** Configurable mega-footer: logo/description column, four-column link grid, newsletter form, bottom copyright/social row; responsive one/two/four-column link layouts. Uses Lucide social icons by default but accepts arbitrary ReactNode logo/icons.
- **Motion/trigger:** Sections fade/rise on viewport with 50 ms stagger; social links scale on hover/tap. `onSubmit` on form prevents default; reduced motion makes entrance static and removes hover/tap scale.
- **API/dependencies:** columns, copyright, description, logo, newsletter text, socialLinks `{icon,href,label}`. SmoothUI Field/Input/Button, Lucide, Motion, ReactNode.
- **Limits:** Newsletter submit handler is intentionally a no-op and input lacks name/state/service; form looks operational but does not subscribe. Default URLs are generic placeholders and copyright is 2024. Decorative icon itself gets a surrounding label and sr-only duplicate. More than four columns may not fit.
- **Flavors/source:** One configurable mega footer; custom columns/logo/socials/newsletter, motion and reduced-motion paths inspected.
- **Flozio fit:** Full resource-rich footer once newsletter backend and real links exist; otherwise remove the faux signup rather than imply it works.

### block footer-4

- **Appearance/use:** Minimal single-row footer: logo + divider + copyright, inline Privacy/Terms/Contact nav, social icon links; stacks vertically on mobile and lays out horizontally from md. Thin top border and compact 24 px vertical padding.
- **Motion/trigger:** Footer group fades/rises 10 px once in view; social links scale 1.08 hover/.95 tap unless reduced motion.
- **API/dependencies:** logo, copyright, links `{label,href}[]`, socialLinks `{icon,href,label}[]`. Lucide defaults, Motion, ReactNode.
- **Limits:** Default links/socials/copyright are generic and dated; social links open new tabs, same-page nav links do not. Icon links have accessible labels. No product/company description or signup; content relies on configured links.
- **Flavors/source:** One minimal composition with custom logo/links/social/copyright; responsive stack and reduced-motion behavior inspected.
- **Flozio fit:** A restrained footer for a focused landing page with only a few legal/contact destinations; ensure all destinations are real.

### block header-1

- **Appearance/use:** This registry block is a full hero page top, not only a header: shared responsive nav with logo, desktop links and mobile menu, followed by a 36-unit-high center hero over a tiled grid. Grid cells randomize color on pointer entry and fade back over 3 s after exit; hero has animated heading, paragraph and two CTAs. Grid is 120 px cells split into four hoverable subcells.
- **Motion/trigger:** Mobile menu toggles animated menu/X icons and expands a rounded panel; links close it. Hero uses shared AnimatedGroup/AnimatedText presets. Hover cells pick random palette colors and reset after 120 ms delay; resize recalculates rows/columns. Reduced-motion is handled by shared text/menu animations, but decorative cell hover background transition remains CSS 3 s.
- **API/dependencies:** No public props; shared HeroHeader, AnimatedGroup/Text, SmoothButton, CSS module grid, React state/effect/ref, Lucide ExternalLink. Fixed nav links `#link`; login/sign-up buttons only close menu.
- **Limits:** Not a conventional header component: includes `<main>` and hero section. Fixed logo asset paths and SmoothUI branding/copy. Nav links all point to placeholder `#link`; auth buttons do nothing. Hero grid sizes update on window resize only (not ResizeObserver), and each 120 px tile creates four actual buttons; background is aria-hidden, buttons aria-hidden/tabIndex -1 but pointer-interactive. Dense interactive grid may be distracting and costly for large viewport; no page/brand props. Hero heading IDs/semantics belong to shared animations.
- **Flavors/source:** One source implementation with mobile/desktop nav, random hover grid, and one hero text/button composition; dependencies on shared block components and CSS module inspected.
- **Flozio fit:** Extract only the responsive nav or code-native hero idea if needed; do not import the library-branded full page or imply login/signup/links are functional.
### block header-2

- **Appearance/use:** Full hero page with shared nav, centered badge/headline/body/paired CTAs, then wide rounded product screenshot. Uses branded SmoothUI logo vector inside a green “new animation library” badge; image occupies 1200 px transformed ImageKit rendition.
- **Motion/trigger:** Main section fades/scales in over 0.8 s; text group uses shared blur-slide; badge/buttons stagger and scale on hover/tap; screenshot rises/scales and slightly tilts on hover. `useReducedMotion` covers section/text/button/hover, but screenshot wrapper and image entrance animate unconditionally.
- **API/dependencies:** Badge/headline/description/image alt+src, primary/secondary button text+url. `HeroHeader`, `AnimatedGroup/Text`, SmoothButton, ImageKit URL helper, Motion.
- **Limits:** Defaults are SmoothUI copy and image; default CTA URLs are `#link`. Inline badge is SmoothUI logo and links `/`. Screenshot alt says application interface. Screenshot animation does not honor reduced motion despite the rest. Fixed width/height metadata and no responsive-specific image source; headline/CTA text may crowd at small widths.
- **Flavors/source:** One product hero with configurable content, CTA URLs, image and alt; entrance, button hover, image hover/parallax-like movement and reduced-motion branches compared.
- **Flozio fit:** Product hero with a real Flozio interface screenshot and working route targets; audit every animation path for reduced-motion before adapting.

### block header-3

- **Appearance/use:** Two-column showcase hero: left headline/body, overlapping avatar row and five-star rating/review count, two CTAs; right static app-screen image. On narrow widths content centers and stacks; large type up to 7xl.
- **Motion/trigger:** Section blurs/scales/fades in; shared text/button groups stagger; avatars lift 8 px on hover. Reduced motion removes section transitions/avatar lift. Image itself is deliberately static for blend behavior.
- **API/dependencies:** heading/description; optional primary/secondary button text/url; reviews count/rating/avatars `{src,alt}`. Defaults pull five people/avatars from SmoothUI data, with `count=200` and rating 5.0. `@repo/avatar`, `@smoothui/data` image/person helpers, Lucide, Motion, SmoothButton, shared hero.
- **Limits:** Review count/rating/avatars are unsupported placeholder social proof unless replaced with verified evidence; do not present as actual customer reviews. Button URLs default to `#link`; image alt is fixed generic “app screen” despite hero data. External image dependencies and avatar data. No reviews prop validation.
- **Flavors/source:** Configurable copy/buttons/reviews; avatars can be replaced/hidden only by empty array, primary/secondary independently optional; fixed image remains. Source includes static image and dynamic avatars.
- **Flozio fit:** Evidence-backed product hero only if real review data is available; otherwise remove the social-proof module and use original product visuals.

### block header-4

- **Appearance/use:** Hero page with shared nav, centered headline/body/two CTAs over a tilted 40x40 perspective grid. DOM begins with one tile and imperatively clones it 1,599 times; CSS assigns hover color by nth-child patterns and radial fade. Optional one/four hover colors.
- **Motion/trigger:** Grid tiles color instantly on hover and fade over 1.5 s on leave; hero text uses shared blur-slide; reduced-motion CSS removes 3D tilt and tile transitions but leaves the static rotated grid. No continuous JS animation.
- **API/dependencies:** `hoverColors` one CSS color or tuple of four, passed as CSS vars. SmoothButton, shared HeroHeader/AnimatedGroup/Text, CSS module, refs/effect, Lucide.
- **Limits:** Creates 1,600 real DOM nodes by cloning after mount and assigns colors via CSS arithmetic; significant DOM/layout overhead. `cloneNode` tiles are decorative and aria-hidden via parent. CTA buttons are inert; SmoothUI copy/brand is fixed. Prefers-reduced-motion removes perspective but not the visual grid; no explicit color validation or resize logic.
- **Flavors/source:** One 3D-grid hero; single color fans out to all four vars, tuple defaults missing entries to first color; 40x40 count is fixed. CSS reduced-motion path inspected.
- **Flozio fit:** Could inspire a sparse interactive background, but avoid importing a 1,600-node cloned grid; prototype a much lighter code-native canvas/CSS version only if it serves the Flozio story.

### block header-5

- **Appearance/use:** Dark full-bleed spotlight hero with gradient white headline, muted copy, paired white/outline buttons. Centered 600 px minimum-height stage contains a broad static conic spotlight beam and 20 tiny white particles.
- **Motion/trigger:** Spotlight reveals/scales on entry; text group rises/fades once in view. Particles run CSS `pulse` animations forever at per-particle 2–4 s durations and staggered delay. Reduced motion skips Motion transitions but does not disable CSS particle pulsing.
- **API/dependencies:** No props; fixed copy/buttons. SmoothButton, Motion and inline keyframes.
- **Limits:** Buttons have no links/handlers. Dark theme and fixed palette may clash with site theme. Infinite particles are small but not paused offscreen and ignore reduced motion; content makes product/open-source claims. No assets.
- **Flavors/source:** One fixed spotlight, 20 deterministically placed particles and copy; reduced-motion branch is incomplete for CSS animation.
- **Flozio fit:** Dramatic dark launch hero only if it fits the page’s established palette; wire actions, replace claims, and gate decorative particle animation for reduced motion/visibility.

### block header-6

- **Appearance/use:** Minimal centered hero with 500 px minimum height, 4xl–6xl “Less is more” heading, short muted description and underlined text CTA. No image or decoration.
- **Motion/trigger:** Container fades in over 0.4 s once in view; heading letter spacing tightens from .05em to 0 over 0.6 s. Reduced motion makes static final copy.
- **API/dependencies:** No props; fixed heading/copy and `href="#"` CTA. Motion and utils.
- **Limits:** CTA is a placeholder anchor; fixed IDs can collide if repeated. Copy and destination need replacement. Whitespace/min-height dominate compact layouts; section provides no primary button.
- **Flavors/source:** One minimal static-copy hero; letter-spacing and reduced-motion states reviewed.
- **Flozio fit:** Quiet introductory section when typography can carry the page; replace CTA destination and ensure it follows the existing Flozio heading scale.
### block logo-cloud-1

- **Appearance/use:** Centered heading/description over a 2x2/4-column grid of first N logo SVGs (default four); logos dim to 60% and brighten on hover. Shared list has 12 built-in company marks.
- **Motion/trigger:** CSS opacity transition and pointer hover only; no entrance animation or continuous motion.
- **API/dependencies:** title, description, count (default 4) slices predefined logo array. Shared SVG logo components.
- **Limits:** Logos are recognizable company marks and default heading says “good company”; this is implied endorsement/customer proof and must not be reused without permission/evidence. Count below zero yields JS slice semantics; above 12 caps at 12. Logos are not links and have no text alternative in this block. Layout fixed to at most four columns.
- **Flavors/source:** One static logo grid; count controls visible prefix, title/description customizable.
- **Flozio fit:** Use only real partners/customers with approved logos and attribution; otherwise avoid social-proof logo clouds.

### block logo-cloud-2

- **Appearance/use:** Centered intro followed by masked continuous horizontal strip of linked logos. The configured logos render three consecutive sets for a seamless loop; icons scale/rotate on hover. Each link’s aria-label is “Visit name”, target blank.
- **Motion/trigger:** 25 s linear infinite translate by `33.333*logoCount`; one-time opacity/scale entrance stagger 100 ms. Reduced motion fixes track position and disables entry/hover transforms. Overflow edges fade via mask.
- **API/dependencies:** title, description, logos `{name,logo:Component,url?}`. Shared brand SVGs, Motion, React.
- **Limits:** Default copy asserts thousands of users and innovative teams; logo names/links may imply endorsement. Missing URL creates anchor without href. Animation does not pause on hover, focus, or offscreen; reduced motion only stops it. Translation distance assumes uniform logo widths/gaps and can visibly drift if logo widths vary. Three copies multiply DOM.
- **Flavors/source:** Configurable logo set, three copies, animated/default vs reduced-motion static track, optional URL reviewed.
- **Flozio fit:** Approved client/partner logos only; prefer static grid unless continuous motion adds value, and add pause behavior for interaction/visibility.

### block logo-cloud-3

- **Appearance/use:** Centered heading/description with logo strip masked at both edges; each logo repeated twice to loop. Configurable left/right direction, slow/normal/fast, and pauseOnHover; defaults normal 40 s, left, pause on hover.
- **Motion/trigger:** CSS keyframes translateX from 0 to -50%; hover can pause; prefers-reduced-motion disables marquee entirely. Logos brighten on pointer hover; no anchors.
- **API/dependencies:** title/description, logos `{name,logo:ReactNode}`, direction, speed map 60/40/20 seconds, pauseOnHover. React inline style and injected style tag.
- **Limits:** Logos are static noninteractive nodes with no explicit labels, despite company-trust default copy. Loop assumes two equal-width sets. `<style>` keyframes are injected per instance, with repeated global class/keyframe names. Reduced-motion stops movement, which is good; no focus pause needed absent links. Brand marks imply support/endorsement.
- **Flavors/source:** Three speeds, two directions, hover pause on/off, custom logos and reduced-motion stop inspected.
- **Flozio fit:** Only approved partner marks; for generic decorative logos, use a static grid or text list instead of implying trust.

### block logo-cloud-4

- **Appearance/use:** Responsive bordered muted logo grid, default 8 marks; columns option 3–6 maps to 2 columns mobile then configured sm/lg counts. Logos begin grayscale/60% opacity; fine-pointer hover lifts 4 px, restores color/opacity and shows a floating dark name tooltip.
- **Motion/trigger:** Media query tracks fine-hover device; item translates with spring and tooltip scales/fades on hover. Reduced motion removes lift/tooltip movement, but CSS grayscale/opacity transition remains.
- **API/dependencies:** title/description, logos `{name,logo:ReactNode,href?}`, columns 3|4|5|6. Motion, React matchMedia state, shared SVG logo set.
- **Limits:** Tooltip is only mouse-enter driven, not keyboard focus driven, even when item is a link; accessible name/description is not added by LogoItem. Unlinked logos are noninteractive. Default wording implies customer use. External anchors open new tabs but provide no rel when `href` is omitted (no anchor then). Custom ReactNode logos may need their own semantics.
- **Flavors/source:** Four column settings, linked/unlinked items, fine-pointer detection, hover/reduced-motion paths reviewed.
- **Flozio fit:** Approved named partners in a static responsive grid; if linked, add focus-visible tooltip/name semantics and real destinations.

### block pricing-1

- **Appearance/use:** Muted full-width pricing section with centered heading, monthly/annual segmented toggle and one fixed 650 px “Pro” card. Card includes gradient accent, price, audience phrase, full-width CTA, description and eight included features. Annual default price €15 versus monthly €19; “Save 20%” claim (~21% relative difference) is hard-coded.
- **Motion/trigger:** Toggle changes local annual state and price digits animate independently (tens, then ones after 50 ms) using CSS class animations; main card fades/rises. Reduced-motion controls card Motion entrance, but `PriceFlow` digit animation does not check reduced motion. Animationend listeners clean up on event, but digit timeout is not cleared on unmount/value race.
- **API/dependencies:** No public props; fixed plan, pricing, copy and feature list. SmoothUI ToggleGroup/Button, Motion, React state/refs/effect, class names for CSS animations elsewhere in package.
- **Limits:** Price, currency, discount and plan features are mock values, not Flozio pricing. CTA has no link/action. Fixed 650 px card is very tall on mobile; card has cursor pointer without click behavior. PriceFlow assumes two-digit integers and euro symbol, no billing interval/locale/tax label. Rapid changes can race delayed digit animation; timeout not cleaned up.
- **Flavors/source:** One plan, annual/monthly toggle, initial annual selection and price digit direction paths inspected.
- **Flozio fit:** Structural reference only after real pricing, terms, features and checkout routes exist; never reuse mock price/discount or imply checkout works.
### block pricing-2

- **Appearance/use:** Three 650 px pricing cards under billing toggle: Basic, highlighted Pro, Enterprise/custom. Responsive stacks at mobile and becomes three columns at md. Monthly/annual control changes Basic €15/€10 and Pro €35/€25; Enterprise stays custom. Included-feature lists differ by tier.
- **Motion/trigger:** Cards fade/rise with 100 ms stagger; toggle updates controlled local annual state; custom PriceFlow rolls tens/ones digits with 50 ms stagger. Reduced motion affects card entrance but not the PriceFlow DOM/CSS animation or its timeout.
- **API/dependencies:** No public props; hard-coded title, tiers, currency, prices, feature lists and labels. SmoothUI ToggleGroup/Button, Motion, React state/refs/effect.
- **Limits:** Pricing, features, “Most Popular” and security/SLA claims are fixtures, not Flozio facts. CTA buttons have no links/actions. Fixed 650 px cards make long content tall; each tier is marked cursor-pointer without click handler. PriceFlow assumes two-digit euro integers; digit timeout has no cleanup/reduced-motion branch and can race.
- **Flavors/source:** One three-tier layout, monthly/annual toggle (annual default), featured middle card and custom enterprise tier. Price animation and card stagger inspected.
- **Flozio fit:** Use as composition reference only after approved real plans/features and checkout/contact routes exist; clearly state billing interval and currency.

### block pricing-3

- **Appearance/use:** Two 650 px cards for “Hobby” free (€0) and “Pro” (€25 monthly/€12 annual) beneath billing selector. Two equal columns on desktop; Free card neutral, Pro highlighted primary with gradient accent. Lists deployment-specific features.
- **Motion/trigger:** Same local annual toggle and digit roll as other pricing blocks; cards rise/fade with 100 ms stagger. Reduced motion skips card entrance only; rolling price still uses direct class mutations and delayed timer.
- **API/dependencies:** No props; copy explicitly names Vercel Pro and hard-codes plan rates/features. SmoothUI ToggleGroup/Button, Motion, React.
- **Limits:** It is Vercel-branded and must not be republished as Flozio pricing; rates/features/usage limits are not verified facts for Flozio. Buttons inert; fixed card heights; first price remains 0 in both periods. PriceFlow cleanup and motion limits same as pricing-1/2.
- **Flavors/source:** One two-plan Vercel-specific variant; free/pro feature lists, prices and billing toggle inspected.
- **Flozio fit:** Structural reference only; do not reuse Vercel copy, pricing, plan claims or marks. Build a new accurate pricing section if Flozio has published plans.

### block stats-1

- **Appearance/use:** Four centered statistic cards in 1/2/4-column responsive grid with large brand value, label and optional small description; light border/background and hover border/shadow. Defaults show 10M+ users, 99.9% uptime, 150+ countries, 24/7 support.
- **Motion/trigger:** Section intro fades/rises; cards fade/rise on one-time container visibility with 100 ms stagger; values scale from .5 with additional 200 ms offset. Reduced motion reveals final state. Hover border/shadow CSS still applies.
- **API/dependencies:** title, description, stats `{value,label,description?}`. Motion `useInView`, React ref; no external icons.
- **Limits:** Defaults are unsupported metrics/service promises and must not be reused as Flozio evidence. Value is arbitrary string, not a counted animation; keys require unique labels. Hover shadow/color remains under reduced motion. No source/evidence or unit metadata.
- **Flavors/source:** One card grid; custom count/content and optional description; 1/2/4 columns and view-trigger motion reviewed.
- **Flozio fit:** Verified product/company statistics only, with date/source/context adjacent; otherwise use feature descriptions without numeric proof.

### block stats-2

- **Appearance/use:** Four responsive metric cards with icon, large value, uppercase label, optional description and directional trend pill; gradient card background, hover lift/border/shadow and brand gradient wash. Icon map supports DollarSign/Smartphone/Star/Users, unknown names fallback DollarSign.
- **Motion/trigger:** Cards fade/scale/rise once in view; icons rotate/scale in, values scale, trend slides in with separate 200/300/500 ms offsets. Reduced motion sets content final but CSS hover scale/color and overlay hover still apply.
- **API/dependencies:** title/description; stats `{value,label,description?,icon?,trend:{value,direction:up|down}}[]`. Lucide, Motion `useInView`, React, utils.
- **Limits:** Default revenue/customer/satisfaction/download values and upward trends are mock data. Trend direction uses green/red only; arrow glyph conveys direction; no timeframe/source/unit semantics. Only four icon names; keys require unique labels. Hover CSS animation remains for reduced motion.
- **Flavors/source:** Custom icon name, optional description/trend, up/down palette, and staggered card/icon/value/trend reveals reviewed.
- **Flozio fit:** Dashboard/product metrics tied to real data and named timeframe; do not show mock growth numbers or imply business outcomes.

### block team-1

- **Appearance/use:** Team intro on primary-tinted background and responsive profile grid from one column to four; portrait crop (14:13), name, role, optional location/bio. Defaults use first four people from SmoothUI data.
- **Motion/trigger:** Cards fade/rise on one-time grid intersection with 100 ms stagger; image/card lift/scale and overlay shade on fine pointer hover. Reduced motion removes Motion transforms; CSS outline hover remains.
- **API/dependencies:** title, description, members as SmoothUI `Person[]` (name, role, avatar and optional location/bio); default `getAllPeople().slice(0,4)`. Image URL helper, Motion, React.
- **Limits:** Default people are library dataset/fixtures, not Flozio staff. No social links or role labels beyond supplied data; duplicate names collide as keys. Alt is generated “Photo of name”. Hover effects on noninteractive cards are purely decorative.
- **Flavors/source:** Custom/default members and optional location/bio; responsive 1/2/3/4 columns, one-time reveals and hover path inspected.
- **Flozio fit:** Real team bios/photos only with consent; replace fixture people and use role/location only when accurate.

### block team-2

- **Appearance/use:** Oversized two-line intro above horizontally sliding member cards (fixed 288 px width + 16 px gap); each bordered card has 80 px avatar, name/role, separator and experience. Desktop-only previous/next controls; defaults to all people.
- **Motion/trigger:** Auto-advances every 5 s while enabled; manual controls pause auto-play, move one card and resume after 1.5 s. Spring translates track by currentIndex*304 px; members fade/rise on view. Reduced motion makes card transition immediate but does not disable autoplay. Controls hidden below md.
- **API/dependencies:** title/subtitle/description/members `Person[]`; defaults from `getAllPeople()`. SmoothButton, Motion, avatar helper, React state/effects.
- **Limits:** Autoplay continues during reduced motion and without pause-on-hover/focus/visibility control; mobile has no controls, so users cannot choose a slide. Fewer than 3 members makes modulo arithmetic invalid; content length changes do not clamp currentIndex. `next/prev` timeout is not cleaned up on unmount; `members` keys need unique names. Default team data is not Flozio staff. `CARD_WIDTH` translation should match actual responsive CSS width.
- **Flavors/source:** Autoplay/manual next-prev, transition lock/resume, default/custom member data and reduced-motion transition compared.
- **Flozio fit:** A real staff carousel only if the team is small enough to justify it; add mobile controls, pause affordance, reduced-motion autoplay stop and timer cleanup before use.
### block testimonials-1

- **Appearance/use:** Centered single-quote carousel with name/role/avatar and four elongated-circle progress indicators. Quote fades/slides up while identity blurs/fades between entries; active indicator expands and contains a five-second filling bar.
- **Motion/trigger:** Component loads four testimonials once from SmoothUI data. One `setTimeout` after mount advances index one time; effect has empty dependencies and does not schedule another timeout after the first change, so despite the “auto-rotating” label it stops after its first advance. Reduced motion shortens quote/identity/indicator transitions, but active progress fill still animates for five seconds. Dots are noninteractive spans.
- **API/dependencies:** No props; module-level `getTestimonials(4)` plus avatar URL helper. Motion, React timeout/ref/state.
- **Limits:** Testimonials and identities are library fixtures, not Flozio customer quotes. No manual next/previous controls, no accessible carousel controls/announcement, and timer does not loop due one-shot effect. Empty data causes modulo/index failures. Reduced motion still has timed progress movement.
- **Flavors/source:** One 4-item auto-rotate attempt, quote/identity transition, progress-indicator and reduced-motion paths inspected.
- **Flozio fit:** Only verified, permissioned testimonials; fix timer loop, expose controls and pause behavior, and do not imply endorsement from fixtures.

### block testimonials-2

- **Appearance/use:** Split layout with heading/copy left and one testimonial card right; seven built-in testimonials cycle manually via previous/next arrow buttons above card. Quote is word-split with stagger blur/fade; identity row includes avatar/name/role. Autoplay state is initialized false and has no setter, so carousel remains manual.
- **Motion/trigger:** Arrow updates active index modulo data length; active card fades/scales/translates and words stagger 20 ms; avatar row enters after quote. Reduced motion makes opacity-only/immediate changes. An unused autoplay effect is present but unreachable because state is constant false.
- **API/dependencies:** No props; module-level `getTestimonials(7)` plus image/avatar helper. SmoothButton, Avatar, Lucide chevrons, Motion, React.
- **Limits:** Data are unverified SmoothUI fixtures; copy asserts thousands of developers. The seven inactive cards remain in DOM with opacity zero and may remain in accessibility tree; no `aria-live` or selected index text. Keys depend on unique names. Buttons are named and keyboard operable; no autoplay to pause.
- **Flavors/source:** Single manual carousel with cyclic arrow navigation, 7 data items, word animation and reduced-motion path reviewed.
- **Flozio fit:** Permissioned customer stories with manual controls and reliable accessible active-item semantics; never treat fixture quotes as customer proof.

### block testimonials-3

- **Appearance/use:** Four testimonial cards in responsive 1/2/3-column grid with 1–5 star icons, quote, avatar/name/role; hover adds border/background and card lifts slightly. Heading says Developer Reviews, copy claims real community feedback.
- **Motion/trigger:** Intro fades/rises; cards stagger by 150 ms; stars scale in individually, quote/identity follow. Reduced motion makes Motion transitions immediate and disables lift. No carousel or user interaction.
- **API/dependencies:** No props; module-level `getTestimonials(4)`, each record’s `stars` controls filled stars, falsy/missing stars show zero. Avatar, Lucide Star, Motion, utils.
- **Limits:** Source fixture quote/name/rating data are not verified reviews; headline/copy explicitly present them as real developer reviews and cannot be reused as Flozio proof. Cards are not linked to review source/date; hover background CSS remains. Keys depend on unique names. No per-item source attribution or author consent metadata.
- **Flavors/source:** One static grid of four; star count, responsive columns, stagger/reduced-motion and hover states inspected.
- **Flozio fit:** Only verified, consented testimonials with attribution/source and correct rating; otherwise use an unquoted product-story section without social-proof claims.