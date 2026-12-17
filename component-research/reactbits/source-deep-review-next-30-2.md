# ReactBits source-first review: next 30 Micro components

**Scope:** queue positions 31–60, pinned to `e12c22192ac7b4b452c5e2feb9b586d74765d696`. All 30 default JS-CSS implementations and their paired styles have now been directly inspected for props/state, input handlers, motion and reduced-motion behavior. All four flavor sources have since been compared; see `source-flavor-comparison-next-124.md` for verified differences. These are source-derived expectations, not live observations; polished rendering/mobile is assumed as requested. `reviewStatus` is unchanged.

Each note describes the visual metaphor, likely trigger/state change, and a realistic use or constraint. “Simulation” means the source animates illustrative UI and does not itself perform the represented external task.

## Components

### 31. FlipCard

Two preserved faces sit on a 3D rotor with perspective, optional shadow and a radial glare spot. Click or keyboard activation toggles a half-turn; pointer drag maps horizontal (or configured vertical) travel to rotation and release snaps to a face with a spring, using recent pointer history for flick velocity. Pointer hover tilts/lifts the card; reduced motion removes tilt/drag and substitutes a quick face fade. The card is a good fit for a single editorial reveal or campaign artifact, with essential copy outside the moving plane. The default faces are empty, so the integrator must provide meaningful front/back content and labels.

### 32. BranchedMenu

A narrow vertical trunk feeds rounded SVG branches to menu rows. The selected item’s accent stroke grows along its branch, a marker sits alongside its parent heading, and open sections fold via grid rows. Header clicks open/close multiple sections; item clicks update active selection and invoke callbacks. The default demo is documentation navigation; it can support a compact process or nested feature index when the hierarchy is shallow. Long labels and deep nesting do not match its fixed-row, indented geometry. CSS includes reduced-motion handling for branch draw and folding.

### 33. FolderFloat

A folder illustration opens its flap and lifts paper notes into a spread, with staggered motion and optional Matter.js physics/drift. The example is four short design-feedback slips. Hover or press can open it depending on `trigger`; selecting a note calls `onSelect` and may close the folder. The metaphor suits a small collection of feedback, saved items, or ideas. Matter.js is a meaningful dependency; mobile/touch and reduced-motion specifics remain source-coded expectations, not this review’s observed claims. Do not use it to imply real file storage or persistence.

### 34. RefineFrame

The component keeps a media frame at a configured aspect ratio and layers a pixelated image preview over the supplied child image. A canvas builds progressively finer image resolutions, revealing them in horizontal bands with an optional glint; status values map to queued/generating/refining/complete/error stages and status chips. Its RAF work stops at a settled terminal image, while active stages keep the sweep/progression alive. Reduced motion advances the reveal immediately and suppresses the glint. Fit: a clearly labeled illustrative media-processing preview. It needs a child `<img>` to create the mosaic; status is supplied by the caller and does not generate imagery.

### 35. ThoughtLine

A compact glyph, changing label, elapsed clock, and optional expandable step trace form a “work in progress” row. The caller controls `working` or can set `settleAfter`; on settle the label/timer crossfade and the trace can fold. The component measures label widths to keep the timer aligned and can announce the state via a status region. Shimmer and breathing are visual treatments; the steps are caller-provided, not generated reasoning. Use only with truthful task progress and avoid exposing private chain-of-thought. Reduced motion removes shimmer and blur and slows the pulse.

### 36. VoicePill

A mic control expands into a recording capsule with elapsed time and a canvas waveform; the official example explicitly uses `reactive: simulated`. Pointer/key interactions start and stop it, and touch can slide away to cancel; mode and hold timing alter activation. The component only provides callbacks and an illustrative waveform, not microphone capture, transcription, or permission handling. Fit as a microphone affordance only when connected to a real voice workflow and clearly linked to its actual state. Source metadata shows visibility/blur cleanup but no reduced-motion check.

### 37. SloshGauge

A glass vessel contains a liquid surface rendered on canvas with a value readout and tick marks. The current value is spring-followed by a simulated liquid level; `interactive` enables pointer/keyboard adjustment, and changes call `onChange`. Tilt and splash respond to the value/interaction, with viscosity controlling settling. Fit: a playful bounded volume or capacity control where the numeric value remains visible. It is not a passive analytics chart; the default interaction is off, and no data persistence is built in. Source has a reduced-motion branch.

### 38. PromptBar

A multi-line prompt composer combines text entry with @ source insertion, slash commands, model/effort menus, attachment and dictate callbacks, plus a send/stop state. The example supplies fictional model labels and sample commands. The shell also includes canvas spark feedback and subtle pointer tilt/press treatment; a `busy` prop controls the sending presentation. It is a useful composition pattern for a real Flozio assistant, but only after callbacks are connected to real search/upload/speech/model actions. Source reads as UI plumbing rather than a backend; do not present sample model names as Flozio capabilities. Reduced motion is handled in source.

### 39. SwipeToast

A compact inline or overlay toast presents a title, optional description/action, close control, and a thin fuse showing its remaining lifetime. Pointer drag dismisses it after the configured distance; a timer can close it, pause on hover/focus, and respond to page visibility. `onAction` supports an Undo-style response. Fit for brief reversible feedback such as “Moved to archive — Undo,” provided the parent performs and reverses the real operation. The toast’s timer is presentation state, not operation persistence. Reduced-motion source handling is present.

### 40. SlingButton

A circular send control sits in a well with an elastic band and launch feedback. Dragging pulls against a maximum; crossing `armAt` arms the gesture, release can fire a trajectory/particle burst and call `onSend`, while `tapSends` retains ordinary activation. Axis constrains pull direction. Fit is an expressive secondary send affordance in a playful tool; the drag gesture adds friction and should not replace a clear standard button where speed matters. Keyboard behavior and reduced-motion handling are represented in the source metadata; live accessibility/feel are not asserted here.

### 41. BellToggle

A pill-shaped notification toggle combines label crossfade/width change with a small bell ring, clapper and optional waves/badge. It supports controlled or default pressed state and reports changes. This is a clear notification-preference control when the label names the actual setting. Use native toggle semantics and keep the state conveyed without relying on the ringing animation. Motion source checks reduced motion.

### 42. CallChip

A compact tool-call/status chip combines name/argument, a running fill sweep and elapsed timer, then settles into done or error styling; retry can be delegated through a callback. `expected`/duration information affects the visual progress estimate, while status is caller-provided. Fit for a real, discrete background operation in a workflow panel. The fill is an estimate, not measured tool progress; do not imply completion until the parent reports it. Check the source’s precise state/timer defaults when wiring; reduced-motion support is not flagged by extracted metadata.

### 43. StatusMark

A small status glyph morphs from an idle ring into a progress arc and then a check/error mark based on the supplied task status, with a restrained pulse/rotation treatment. Its job is status at a glance beside a task name, not an independent progress indicator. Use with text or a live region so color/shape changes are not the only signal. Status is driven externally; the icon does not run a task. (The source-defined states and props are retained in the manifest; no runtime animation claim is made.)

### 44. GlideSelect

A compact select chip opens a menu anchored at its corner; the active row receives a moving highlight and the selected label returns to the trigger. Selection is stateful, with outside/escape/focus and keyboard paths in the implementation. Fit for a short set of view or filter choices. It is a custom menu-like control rather than a native `<select>`, so actual keyboard and screen-reader behavior deserves runtime confirmation before shipping; long option lists or mobile form entry may be better served by native controls. Source and example values are recorded per flavor.

### 45. SwipeRow

A list row shifts horizontally to expose action affordances; a committed full swipe can delete, while the revealed actions allow explicit completion. Pointer/touch gesture thresholds and spring return distinguish a peek from a commit. Fit for a short, clearly labeled task or message list where destructive action is reversible or separately confirmed. A swipe-only delete is not a sufficient accessible path; keep visible actions and undo. The animation is an interaction layer over parent-owned row data.

### 46. JellyRadio

Radio choices are rendered as soft chips; the chosen chip swells and pushes neighboring chips aside with spring-like motion. A selection change updates one value and calls the callback. Fit for a small mutually-exclusive preference such as layout density. Because “radio” implies a semantic group, preserve label/group semantics and arrow-key selection; do not use the bounce to obscure which option is selected. The effect is decorative feedback around a conventional one-of-N choice.

### 47. CometDial

A circular dial uses a tick ring to show the selected value and a bright comet head with a fading tail on the active arc. Pointer angle scrubs the value; flick velocity can continue or settle the dial, with a numeric/readable value available in its API. Fit for a playful parameter control in an exploratory tool, not precise values where direct numeric entry is essential. The source depends on Motion and RAF for interpolation; preserve keyboard/value access and avoid relying on color or the comet alone.

### 48. WakeSlider

A thin-bar range slider has no prominent thumb; the active bar marks the value while drag speed raises a trailing wake that fades behind the handle. Drag and keyboard update the range; the visual trail communicates recent movement, not the current value itself. Fit for a compact creative-control panel when paired with a label/value and standard slider semantics. Without those, its thumbless appearance makes the target and exact value hard to discover. Source uses Motion and includes reduced-motion behavior.

### 49. CodeSlots

A row of individual digit slots presents a one-time code; entered digits spring into place, with focus movement, paste, and browser/SMS autofill paths. Status props can show error/success feedback. Fit for authentication only when the parent securely validates the code and treats it as sensitive input. Preserve a single coherent accessible input name and avoid logging the code. The animation does not implement verification, resend, expiry, or secure storage.

### 50. DodgeField

A wrapper makes its child evade a nearby pointer inside a bounded field, then return toward its resting position when the pointer relents/leaves. Callbacks expose dodge/relent events; a springy translation creates the playful “avoid me” effect. This can be a tiny game or a nonessential demo interaction, not a form control or important CTA: it deliberately reduces targetability. Keep the original child accessible and provide a keyboard/touch alternative; source has a reduced-motion path.

### 51. LatticeLoader

A status row pairs text and a stopwatch with a small grid of cells whose pattern brightens in sequence (the example uses an orbit pattern). Status changes the label/tone for working, done or error; elapsed time may be supplied or measured. Fit for honest, determinate task state in a compact assistant/activity panel. The cell wave is decorative and does not encode percent-complete; no reduced-motion branch is identified in the extracted source signals, so avoid assuming it pauses for that preference.

### 52. ScrubField

A labeled number chip supports drag-to-scrub and click-to-type. Pointer distance maps to value change, with coarse/fine modifiers, configured min/max/step and a rubber-band extension near bounds; commit/change callbacks separate in-progress edits from accepted values. A fill/delta can show direction/magnitude. Fit for visual tuning controls such as radius or spacing. Keep the numeric input route and keyboard access, since drag precision alone is poor on touch. Source has reduced-motion handling.

### 53. FuseButton

A button transitions through ready/committed/undo-window states. On press or click (configurable), its label crossfades to a done state and a fuse around or within it drains over the undo window; Undo invokes a separate callback before expiry. Hover can pause the fuse and page visibility is tracked. Fit for a genuinely reversible action, such as archiving, with the parent owning commit/undo and clear expiry semantics. This is not a replacement for server-side undo or persistence; reduced-motion behavior is not detected by the extracted signals.

### 54. WarmTooltip

A trigger opens a positioned tooltip with optional arrow/shortcut and a short scale/blur entrance. The first tooltip in a group waits for its delay; sibling triggers can open quickly during the warm window. It supports hover/focus, Escape/outside dismissal, touch long-press, viewport/scroll repositioning and optional fuse. Fit for brief supplemental labels, never essential instructions that disappear or are hover-only. Portal positioning and touch paths add complexity; keep content short and trigger controls named. Reduced-motion source handling is present.

### 55. SlideCommit

A track and draggable handle require the user to slide to the endpoint; after landing, a configurable hold can precede `onConfirm`. It then shows running, done, or error feedback, with a spin while the action is pending and an expanded success pill. Fit for a deliberate, high-consequence confirmation only when a simpler explicit alternative also exists. `onConfirm` owns the real action; visual arrival alone is not success. The source has keyboard handling and reduced-motion handling, but its interaction suitability still depends on product context.

### 56. RubberSegment

A conventional segmented choice gets a springy thumb that stretches between options and squashes on landing; it can also be dragged. The selected value drives the thumb, and ResizeObserver keeps geometry aligned as the component size changes. Fit for a small set of mutually exclusive view modes. Keep each option directly selectable and keyboard-operable; the stretchy thumb is feedback, not the selection model. Source includes a reduced-motion branch.

### 57. PulseHeart

A like/favorite button animates the heart through a contraction-to-dot, color swap, and expanding pulse; optional count digits roll to the next total. Controlled or default liked state and `onChange` expose the real toggle. Fit for optional engagement feedback when the count is meaningful and the action has a clear accessible name. Avoid decorative counts or implying social proof. Reduced-motion source changes the effect; the state itself remains explicit.

### 58. SpringCheck

A task row uses one spring-timed sequence: box fills, tick draws, then the label dims and receives a directional strike-through. Controlled/default checked state calls `onChange`; disabled state is represented. Fit for lightweight task completion, with the strike and check reinforcing a native checkbox state. Keep the label clickable and state announced; motion should not be the only feedback. Source uses Motion and a reduced-motion preference hook.

### 59. PeekRating

A group of star or shape buttons previews a rising wave up to the hovered/focused value, with a small label tip and a pop when committed. Click/touch selects; keyboard navigation, read-only/disabled, and optional clear are exposed. Fit for a short satisfaction rating when labels are meaningful and submission is explicit. Hover preview is transient; the committed value must remain clear without hover, and the rating should not be mistaken for verified customer evidence. Source has reduced-motion handling.

### 60. HoldButton

A button fills in the configured direction while pointer or key is held; a wave/glow decorates the rising fill, release/cancel drains it, and reaching the hold time calls `onHold` before an optional reset. Visibility/blur cleanup handles interrupted holds. Fit only for an intentional, high-friction confirmation paired with another accessible way to activate. It defaults to “Hold to delete”; do not use that destructive example without a real, explicit delete action. Source metadata does not identify a reduced-motion check.

## Coverage and flavor caveat

The 30 IDs are the next 30 queue entries after the preceding source-first batch. The structured notes retain all four official flavor file paths and hashes for each item. Metadata equality is not used to claim source or behavioral parity: these flavors must be checked separately before any runtime grouping. The pinned implementation paths, prop defaults, source event signals, dependencies, and official example props are in `catalog.json`. These records advance source understanding only; all formal review statuses remain as they were.

## Direct source follow-up: final five Micro components

This addendum records behavior traced directly through each component's JSX and paired CSS in the pinned ReactBits checkout. It supplements, rather than substitutes for, the per-flavor source audit and any explicitly required live review.

### RubberSegment

- Renders a radiogroup made of native radio-role buttons, with one roving tab stop. Arrow keys move within bounds (no wrap); Home/End jump. Pointer interaction selects an item by pressing it; dragging is only enabled from the current thumb and begins after a 4px dead zone.
- Measures button slots and track width after mount, resize, font readiness, and item/size-related changes. The active thumb is a clipped copy overlay; selection animation stretches toward the destination and settles with optional directional squash. Drag release projects recent velocity into the target slot and can use a flick spring.
- Reduced motion jumps on selection, removes drag rubber-banding, and commits drag release directly. The CSS press transform is also omitted. `speed`, `stretch`, `squash`, `glide`, equal-width mode, and sizes all affect the behavior/layout.
- Integration caveat: stable item values are required; controlled usage requires the parent to echo `value`. It is a small mutually exclusive choice control, not a tab panel implementation.

### PulseHeart

- Native button exposes `aria-pressed`; `onChange` gets next liked state and count. Liked state can be controlled; count is local and resynchronized from the `count` prop. Its hidden accessible text is `<label>, <count>`; the visible number itself is aria-hidden.
- Pointer activation runs a requestAnimationFrame sequence: icon contracts toward a point, state/color changes around 40% of the run, the pill pulses, then the icon expands. The optional count rolls only when one formatted digit differs. Keyboard/assistive activation is instant. Additional clicks are ignored while animation runs, with logical changes reconciled at its end.
- Reduced-motion preference skips the scripted pointer motion and removes CSS motion transitions. Icon choices are heart, star, thumb, or custom content.
- Integration caveat: the count is not a server-side vote/persistence feature. Supply a truthful value and accessible label; do not use demo counts as social proof.

### SpringCheck

- A native button is assigned checkbox role and `aria-checked`; native click/keyboard toggles controlled or internal state and calls `onChange(next)`. Disabled is native. The visible label names it unless `ariaLabel` overrides.
- A single Motion value drives fill scale, box swell, SVG tick stroke draw, label opacity, and a delayed strike line with configurable origin. Bounce is converted to damping; visual duration is 200ms. Pointer toggles spring; keyboard toggles jump immediately.
- `useReducedMotion` jumps directly to the checked endpoint. CSS also removes the press-scale transition; ring hover opacity can still transition.
- Integration caveat: the strike/dimming is decorative; checked state is the semantic signal. Use a proper checkbox group/form model when the task requires one.

### PeekRating

- Interactive mode is a radiogroup of radio-role buttons with a roving tab stop; read-only mode is an image labeled with its current value. Mouse hover previews; pointer capture supports dragging across the scale and commits on release for mouse/touch. RTL reverses pointer coordinate mapping. Window blur or hidden-tab resets a preview.
- Arrows adjust the current value; Home/End choose bounds; Delete/Backspace clears when allowed; Space/Enter toggles the focused radio. `onPreview` receives null or a 1-based preview; `onChange` receives the committed value. Clear-on-same-selection can be disabled.
- Preview lights the scale up to the hover point, lifts those glyphs and magnifies the hovered one; an optional aria-hidden tip follows. Commit can play a 300ms Web Animations API pop. Supports star/heart/bolt or custom icons.
- Reduced motion disables lifting and the pop, while the tip retains an opacity fade. Coarse-pointer targets have minimum 44px dimensions. Integration caveat: add meaningful group/scale labels; a read-only value label is generated automatically, while the preview tip is not announced.

### HoldButton

- Pointer or Space/Enter begins a hold. Release under 250ms invokes `onTap` only if not drift-cancelled. Leaving the measured bounds plus 10px, pointer cancel/lost capture, blur, hidden tab, or keyboard Escape cancels. At `holdTime`, `onHold` fires and the button enters a done state; optional `resetAfter` restores idle. An accessible description states the required duration.
- JavaScript RAF linearly drives a progress custom property for the entire hold. Releasing eases the fill down. CSS clips a rightward or upward colored fill and can expose a repeating SVG-mask wave, glow, and done pulse; ResizeObserver measures wave dimensions.
- Reduced-motion CSS suppresses the press scale and wave crest, and substitutes an opacity fill transition, but the full hold duration and RAF remain. Progress itself is not announced live.
- Integration caveat: only use the friction when deliberate confirmation is warranted; `onHold` must perform the real action. Provide an equivalent accessible action if holding is unsuitable.
