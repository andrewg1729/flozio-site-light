# Motion Primitives source reviews

Pinned source: 120f64f6ca60348e251f929e9c81f11ccbe45eda. Entries remain pending until implementation and every mapped example are reviewed. Source-inferred behavior is separate from live verification.

- [x] accordion — Accordion (3 examples)
- [x] animated-background — Animated Background (4 examples)
- [x] animated-group — Animated Group (3 examples)
- [x] animated-number — Animated Number (3 examples)
- [x] border-trail — Border Trail (3 examples)
- [x] carousel — Carousel (4 examples)
- [x] cursor — Cursor (3 examples)
- [x] dialog — Dialog (5 examples)
- [x] disclosure — Disclosure (2 examples)
- [x] in-view — In View (3 examples)
- [x] infinite-slider — Infinite Slider (3 examples)
- [x] transition-panel — Transition Panel (2 examples)
- [x] text-effect — Text Effect (8 examples)
- [x] text-loop — Text Loop (3 examples)
- [x] text-morph — Text Morph (3 examples)
- [x] text-roll — Text Roll (3 examples)
- [x] text-scramble — Text Scramble (3 examples)
- [x] text-shimmer — Text Shimmer (2 examples)
- [x] text-shimmer-wave — Text Shimmer Wave (2 examples)
- [x] magnetic — Magnetic (2 examples)
- [x] morphing-dialog — Morphing Dialog (3 examples)
- [x] morphing-popover — Morphing Popover (3 examples)
- [x] dock — Dock (1 examples)
- [x] glow-effect — Glow Effect (3 examples)
- [x] image-comparison — Image Comparison (4 examples)
- [x] toolbar-dynamic — Toolbar Dynamic (0 examples)
- [x] toolbar-expandable — Toolbar Expandable (0 examples)
- [x] progressive-blur — Progressive Blur (3 examples)
- [x] scroll-progress — Scroll Progress (3 examples)
- [x] sliding-number — Sliding Number (3 examples)
- [x] spotlight — Spotlight (4 examples)
- [x] spinning-text — Spinning Text (3 examples)
- [x] tilt — Tilt (2 examples)

## text-effect — Text Effect

Renders a semantic configurable text element whose words, characters, or newline-delimited lines enter as independent motion spans. Five built-in looks: blur, fade-in-blur, scale-from-zero, fade, and upward slide. Non-line modes add an sr-only copy while animated segments are hidden from assistive technology; line mode does not add that copy.

**Motion and input.** Motion variants start hidden, stagger into visible, and reverse stagger on exit. Default reveal staggers by 0.03s/character, 0.05s/word, or 0.1s/line; base segment duration is 0.3s. delay, speedReveal, speedSegment, containerTransition, segmentTransition, and caller variants control sequencing. trigger=false removes the animated element through AnimatePresence; exit styling is customizable. No hover/click input is built in.

**Example comparison.** All 8 examples compared: per-character fade; per-word blur; per-word slide heading; per-line clipped vertical reveal; custom per-character rotation/blur with staged delays; custom repeating enter/exit every 2s; per-word random color/position/rotation spring; and a slower fade-in-blur speed tuning. The line wrapper and sr-only behavior differ from word/character modes.

**Configuration.** children is a string; per=word, as=p, preset=fade, delay=0, speedReveal=1, speedSegment=1, trigger=true. Presets are blur|fade-in-blur|scale|fade|slide. Custom container/item variants and separate transition props override defaults. Supports start/complete callbacks, style, className, and segmentWrapperClassName.

**Dependencies and limits.** motion/react and project cn utility; examples use no required media. Dynamic element type is chosen from the as prop. No reduced-motion branch. Character splitting uses UTF-16 string splitting and may split complex graphemes/emoji. Line segmentation only follows explicit newline characters, not measured wrapping. Trigger toggling remounts/exits content; source provides no replay-on-scroll helper. Random example color is generated during render and is illustrative.

**Flozio fit.** Conditional fit for a short hero phrase, onboarding step heading, or progressive empty-state message where staged disclosure supports the hierarchy. Avoid animating long paragraphs or every headline; the character mode creates many nodes and blur/scale effects compete with product clarity.

**Evidence.** Direct review of pinned components/core/text-effect.tsx and every mapped example source (text-effect-custom-delay, text-effect-exit, text-effect-line, text-effect-per-char, text-effect-per-word, text-effect-preset, text-effect-speed, text-effect-variants) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## text-loop — Text Loop

An inline, nowrap phrase slot that displays one child at a time in a fixed relative wrapper. Default replacement moves the outgoing phrase up 20px and the incoming phrase up from 20px while fading.

**Motion and input.** A setInterval advances cyclically every 2 seconds by default; AnimatePresence keys each item by index, animating exit and enter. Interval cleanup occurs when dependencies change/unmount. Custom variants and Motion transitions support vertical/3D rotation/blur and spring movement. trigger=false stops the timer but leaves the current item rendered. onIndexChange fires inside the state updater.

**Example comparison.** All 3 examples compared: four assistant prompt suggestions with default y/fade; four audience words within a sentence using a strong spring and blur/rotateX; and two music-track lines switching every 2.5s with direction changing from the index callback plus an inline icon.

**Configuration.** children is a ReactNode array; interval=2 seconds; transition={duration:0.3}; trigger=true; mode=popLayout; optional variants, className, onIndexChange. Child collection is normalized with Children.toArray.

**Dependencies and limits.** motion/react and cn; one example uses lucide-react Music icon. Content is supplied by caller. No pause-on-hover/focus, manual navigation, or reduced-motion path. An empty children array produces an invalid modulo/index case. Children identity/length changes reset the timer through effect dependencies; interval keeps cycling even when text is not visible.

**Flozio fit.** Conditional fit for one short, truthful rotating example or changing prompt in a real workflow; not suitable for rotating product claims or user-critical instructions. Automatic copy rotation can reduce readability and control; use a slow interval, allow reduced-motion handling at integration level, and keep the surrounding sentence stable.

**Evidence.** Direct review of pinned components/core/text-loop.tsx and every mapped example source (text-loop-basic, text-loop-custom-variants-transition, text-loop-on-index) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## text-morph — Text Morph

A semantic caller-selected element containing one inline span per character. Characters share stable layout IDs based on case-folded character occurrence, so matching letters can retain identity and move through layout while unmatched characters fade in/out. A full aria-label preserves the current phrase.

**Motion and input.** AnimatePresence in popLayout mode animates character additions/removals. Default opacity-only variants use a spring (stiffness 280, damping 18, mass 0.3); layoutId allows Motion shared-layout interpolation for repeated characters. The component itself does not choose when text changes; button/input examples drive it.

**Example comparison.** All 3 examples compared: a pill button toggling Continue/Confirm; a live text input changing Craft to arbitrary typed text; and a combined glow-effect card example that exercises text morph alongside a second component. The latter is cross-library in the example map and is counted once in library-wide example totals.

**Configuration.** children is a string; as=p; optional className/style/variants/transition. `useId` scopes character identity. Repeated letters are disambiguated by per-character case-insensitive counts; spaces render as nonbreaking spaces.

**Dependencies and limits.** motion/react, React useMemo/useId, cn utility; no external assets. No reduced-motion branch. Character reconciliation is case-insensitive and based on per-letter occurrence rather than semantic edit distance, so complex rewrites can remap positions unexpectedly. UTF-16 splitting can separate grapheme clusters. Caller must supply an appropriately sized container for phrase length changes.

**Flozio fit.** Useful for a concise status label or button state changing between a small number of real states; conditional for live search/result text. Do not use to obscure controls or make rapidly changing text difficult to track; keep a stable accessible label and account for changing width.

**Evidence.** Direct review of pinned components/core/text-morph.tsx and every mapped example source (glow-effect-card-mode, text-morph-button, text-morph-input) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## text-roll — Text Roll

Each character occupies an inline perspective wrapper with two absolutely overlaid faces and an invisible sizing glyph; the text rolls as one face rotates away and another rotates into place. An sr-only phrase supplies readable text.

**Motion and input.** Default enter rotates 0→90deg around the upper quarter; exit starts at 90deg and rotates back to 0 around its lower edge, creating a per-letter flip. Enter delay is index*0.1s; exit is index*0.1+0.2s; each lasts 0.5s with easeIn. Caller controls per-character delays, duration, transition, variants and completion callback (attached to the final character’s exit face).

**Example comparison.** All 3 examples compared: default character roll; custom vertical movement with 0.3s duration and 0.05s stagger; and a custom rotateX plus blur treatment. All use the same dual-face sizing and staggered character structure.

**Configuration.** children string; duration=0.5; default getEnterDelay(i)=i*0.1 and getExitDelay(i)=i*0.1+0.2; transition easeIn; variants provide enter/exit initial and animate values; optional className and onAnimationComplete.

**Dependencies and limits.** motion/react; no assets or helper dependencies. No reduced-motion or trigger/state handling: it animates on mount and does not itself respond to changed text. Empty strings never call completion. UTF-16 splitting can split graphemes. Inline width is content-driven; use clipping/height control when faces move vertically.

**Flozio fit.** Conditional for a brief one-time reveal of a short label or heading; not a default choice for ordinary text updates. The per-character 3D flip is attention-grabbing and can cause visual noise; prefer simpler state feedback for frequent updates.

**Evidence.** Direct review of pinned components/core/text-roll.tsx and every mapped example source (text-roll-basic, text-roll-custom-transition-delay, text-roll-custom-variants) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## text-scramble — Text Scramble

Renders text in a configurable motion-capable element, replacing unsettled non-space characters with random glyphs until the original characters resolve from left to right. Spaces remain fixed.

**Motion and input.** On trigger=true, an interval runs at speed=0.04s steps for duration=0.8s. Progress resolves characters from the start; random characters come from uppercase/lowercase letters and digits by default. Completion clears the interval, restores canonical children, clears animating state, and calls callback. A custom character set, speed, duration and trigger are supported.

**Example comparison.** All 3 examples compared: default monospace text; “Generating the interface…” using only period/space characters for 1.2s; and a link that toggles trigger on hover, scrambles at 0.01s steps, then resets trigger on completion.

**Configuration.** children string; duration=0.8s, speed=0.04s, characterSet A-Z/a-z/0-9, as=p, trigger=true. Accepts MotionProps plus className and onScrambleComplete.

**Dependencies and limits.** motion/react and React interval state; no assets. No reduced-motion branch or stable aria-hidden/sr-only text while scrambling. Effect only watches trigger, so changing children with trigger held true does not automatically restart. Interval has no effect cleanup on unmount, though it stops at duration. A nonpositive speed is unsafe; short duration/speed may yield few steps.

**Flozio fit.** Conditional for a short, noncritical progress label when a real generation task is running; never imply that an operation is actually generating unless it is. The cryptographic look suggests computation/security and can make text temporarily unreadable; avoid marketing-only use and respect reduced motion in integration.

**Evidence.** Direct review of pinned components/core/text-scramble.tsx and every mapped example source (text-scramble-basic, text-scramble-custom-char-duration, text-scramble-custom-trigger) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## text-shimmer — Text Shimmer

Inline text uses transparent glyph fill clipped to layered backgrounds: a muted base color under a contrasting narrow gradient beam. Theme defaults use zinc gray/black in light mode and gray/white in dark mode; CSS variables allow caller colors.

**Motion and input.** Motion continuously shifts background-position from right to left in a linear, infinite repeat over duration=2s. Beam width scales from text length times spread=2. No interaction or pause/trigger API.

**Example comparison.** Both examples compared: monospace “Generating code…” at 1s and a blue custom light/dark base/highlight palette at 1.2s. They change speed/color only.

**Configuration.** children string; as=p; duration=2s; spread=2 multiplied by character count; className customizes element. Text length and spread set CSS --spread.

**Dependencies and limits.** motion/react, cn utility, Tailwind background clipping utilities; no assets. Infinite animation has no reduced-motion, visibility pause, or trigger control. Requires background-clip:text and CSS custom-property support. Length-based beam assumes simple character count; very long copy produces a broad beam.

**Flozio fit.** Suitable as a restrained loading-state accent on a short label when work is genuinely pending. Do not use as permanent headline decoration; continuous contrast movement distracts and can imply loading.

**Evidence.** Direct review of pinned components/core/text-shimmer.tsx and every mapped example source (text-shimmer-basic, text-shimmer-color) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## text-shimmer-wave — Text Shimmer Wave

A line of individual inline characters appears in perspective and travels through a 3D wave: each glyph moves in z/x/y, scales, rotates around Y, and changes from base to highlight color, then returns.

**Motion and input.** Each character loops independently with easeInOut. Delay is index*duration/spread/characterCount; loop duration defaults 1s, then repeatDelay=(characterCount*0.05)/spread. Defaults: z+10, x+2, y-2, scale to1.1, rotateY+10deg. Caller transition overrides defaults. No trigger or pause.

**Example comparison.** Both examples compared: basic monospace “Generating code…” and blue “Creating the perfect dish…” with spread=1, zDistance=1, scaleDistance=1.1 and rotateYDistance=20; colors are CSS-variable overrides.

**Configuration.** children string; as=p; duration=1, zDistance=10, xDistance=2, yDistance=-2, spread=1, scaleDistance=1.1, rotateYDistance=10; optional transition, className. Character delay and repeat delay are derived from length/spread.

**Dependencies and limits.** motion/react and cn; Tailwind perspective/transform-style; no assets. Infinite per-character motion with no reduced-motion/trigger control. spread=0 makes delay/repeat-delay calculations invalid; large strings create many simultaneously animated spans. UTF-16 splitting can break emoji/graphemes.

**Flozio fit.** Conditional for a short, genuine progress or creation-state label; useful for an editorial demo only when motion is intentionally prominent. The 3D wave is more decorative than the simpler shimmer and should not sit on long copy or persistent navigation.

**Evidence.** Direct review of pinned components/core/text-shimmer-wave.tsx and every mapped example source (text-shimmer-wave-basic, text-shimmer-wave-color) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## spinning-text — Spinning Text

Positions each character absolutely around a circular text path using CSS rotation and radial translation, then rotates the whole container continuously. Screen-reader text is included once.

**Motion and input.** Container rotates 360deg forever linearly over 10s by default, or counterclockwise with reverse=true. Character positions use index/total angle and translateY(-radius ch); radius defaults 5, fontSize 1rem. Variants can override container/item states and transition.

**Example comparison.** All 3 examples compared: repeated preorder label at radius5/font1.2; repeated motion-primitives at radius7 and 6s easeInOut loop; and radius5.5 with a spring-repeat container and children fading from blur. Text content controls circumference density.

**Configuration.** children string; duration=10; reverse=false; fontSize=1rem; radius=5ch; style/className; transition defaults repeat Infinity/ease linear; optional container/item variants.

**Dependencies and limits.** motion/react, cn, CSS transforms; no media. No reduced-motion or pause control. Requires a caller-sized box to contain its circular radius; radius/font size and phrase length jointly determine clipping/overlap. Each character is a separate absolutely positioned span.

**Flozio fit.** Reject for ordinary Flozio product UI; conditional only for a one-off campaign badge or circular promo mark if brand direction calls for it. Continuous circular text is decorative and competes with the calm, product-led homepage language.

**Evidence.** Direct review of pinned components/core/spinning-text.tsx and every mapped example source (spinning-text-basic, spinning-text-custom-transition, spinning-text-custom-variants) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## sliding-number — Sliding Number

A tabular digit odometer: each place is a 1ch clipped column with ten absolute digit rows, and the chosen digit slides vertically into place. Optional leading zero and decimal separator; sign is rendered as a static minus.

**Motion and input.** Each digit place maps the numeric value to a 0–9 index and springs (stiffness280/damping18/mass0.3) toward it. It selects the shortest modular direction by subtracting a full decade when offset>5. useMeasure waits for digit height before rendering motion. Component itself only reacts to value; clock, rapid 10ms counter, and range slider examples provide updates.

**Example comparison.** All 3 examples compared: live clock (HH:MM:SS, padStart); percentage count-up from 0 to100 every10ms; and dollar ARR tied to a range input (500–100000, step50). Padding only pads single-digit integer values; slider example starts below min but browser input clamps interaction.

**Configuration.** value required; padStart=false; decimalSeparator=".". Decimal portion is detected from value.toString(); negative sign is displayed separately. Each integer place is keyed by its power of ten; each fractional place by index.

**Dependencies and limits.** motion/react spring/motion values, react-use-measure; no media. No locale grouping, currency formatting, fixed precision, or reduced-motion choice. Fraction formatting follows JS number string conversion and can expose floating-point representations; decimals are animated as a parsed integer sequence. Values above five-step changes choose a backwards roll. Container width changes when digit count grows.

**Flozio fit.** Useful for animated values that actually update in Flozio, such as a live timer or changing total, with surrounding labels/units supplied by the caller. Only animate real values; do not use this to dress up fictional metrics. Add locale/precision formatting outside or extend the component for actual product requirements.

**Evidence.** Direct review of pinned components/core/sliding-number.tsx and every mapped example source (clock, sliding-basic, sliding-slider) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## animated-number — Animated Number

A chosen semantic element showing a locale-grouped integer with tabular numerals. Motion useTransform rounds the spring value on every update, so the glyph string changes discretely while the spring tracks a continuous value.

**Motion and input.** useSpring starts at value and is updated by effect when value changes; useTransform rounds and calls toLocaleString. Default spring options come from Motion. No internal timer, scroll trigger, or user input.

**Example comparison.** All 3 examples compared: mount change 0→2082 with a 2s bounce-free duration; button-controlled ±100 around 1000 using a 1s spring; and a 0→10000 change when a wrapper enters view. The in-view example calls setState during render when visible, which is a source-level implementation concern rather than a different component flavor.

**Configuration.** value required; as=span; optional className and springOptions. Output rounds to integer and uses runtime locale grouping, so it does not preserve decimals.

**Dependencies and limits.** motion/react useSpring/useTransform, React effect and cn utility; example uses Lucide Plus/Minus icons and useInView. No reduced-motion branch, decimal precision, currency formatting, or digit-by-digit rolling. Locale depends on runtime environment. In-view example updates state during render; use an effect or Motion value callback in production.

**Flozio fit.** Useful for real values that change in response to user actions or refreshed product data, such as a task count or timer. Never present illustrative numbers as shipped results; maintain truthful data and preserve unit/context around the animated integer.

**Evidence.** Direct review of pinned components/core/animated-number.tsx and every mapped example source (animated-number-basic, animated-number-counter, animated-number-in-view) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## accordion — Accordion

A vertically stacked, caller-styled set of headers. Only one item can be open; content mounts inside an animated height/opacity panel. Trigger appearance and separators are supplied by the caller, with optional rotating chevron.

**Motion and input.** Native buttons toggle one React.Key; opening one closes the previous. Presence mounts/unmounts panel content and Motion animates height 0↔auto plus opacity. Parent MotionConfig transition applies to descendants; expanded/collapsed Variants can override panel targets. No arrow-key roving, trigger-to-panel IDs, focus management, or keyboard model beyond native button.

**Example comparison.** All 3 examples compared: basic text headings with divider rows; icon rows with a 0.2s easeInOut transition and CSS chevron rotation; and outline styling. Content copy is demo installation guidance.

**Configuration.** Accordion children/className/transition/variants/expandedValue/onValueChange. expandedValue omitted means internal null; items require unique value. Trigger and Content receive cloned value/expanded props. Item key is React.Key.

**Dependencies and limits.** motion/react and cn; icon example uses lucide-react ChevronUp; no media. Single-open only. Supplying onValueChange without also controlling expandedValue prevents the internal state update, so a callback-only uncontrolled use will not change the panel. No aria-controls/id association, heading semantics, reduced-motion branch, or built-in keyboard arrow navigation. Content unmounts when closed.

**Flozio fit.** Useful for compact FAQ or progressive help only when the content is secondary and one-open-at-a-time is acceptable. For settings or task sections where multiple panels should remain open, use a different disclosure model. Add semantic heading/ARIA linkage at integration.

**Evidence.** Direct review of pinned components/core/accordion.tsx and every mapped example source (accordion-basic, accordion-icons, accordion-variant) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## animated-background — Animated Background

A shared absolute highlight layer slides behind one of several caller-provided child items; children are cloned with relative positioning and data-checked true/false. Style and shape are entirely caller-owned.

**Motion and input.** Selects by click by default or pointer enter/leave when enableHover=true. Motion shared layoutId moves one background between items; opacity fades on entry/exit, with caller transition. defaultValue is applied by effect; onValueChange is notified but does not itself control state. Mouse leave in hover mode clears selection.

**Example comparison.** All 4 examples compared: hover spotlight on a card; hover tab switch; click tabs; click segmented control with different background and active-state styling. These share one moving layout layer but vary host styling and selection trigger.

**Configuration.** children must provide data-id strings; defaultValue optional; enableHover=false; optional onValueChange, className and Motion transition. Children are cloned and their click/mouse handlers are replaced rather than composed.

**Dependencies and limits.** motion/react shared layout animation and cn; no assets. No keyboard navigation/state semantics; click mode overwrites child onClick and hover mode overwrites enter/leave handlers. No controlled value prop and callback alone does not control. Requires unique data-id values. Hover mode is pointer-only and has no explicit touch/keyboard equivalent; no reduced-motion branch.

**Flozio fit.** Good visual primitive for a real segmented view switcher or tab-like control when caller supplies accessible selection semantics. Keep the moving layer decorative and use actual buttons with aria-pressed/role tabs, labels, and keyboard handling around it.

**Evidence.** Direct review of pinned components/core/animated-background.tsx and every mapped example source (animated-card-background-hover, animated-tabs-hover, animated-tabs, segmented-control) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## animated-group — Animated Group

A container motion element wrapping each child in an additional motion element; items appear as a staggered group. Ten presets include fade, slide, scale, blur, blur-slide, zoom, flip, bounce, rotate and swing.

**Motion and input.** Container starts hidden and animates visible, staggering children by 0.1s. Presets define item start/end transforms; several use springs (zoom/flip/bounce/rotate/swing). Custom container/item variants replace their respective presets. No in-view trigger; mount is the trigger. as chooses parent element and asChild actually chooses the wrapper tag for every child.

**Example comparison.** All 3 examples compared: preset gallery of entry styles, custom variant demonstration, and a second custom animation set with customized timing/direction. Presets are motion flavors over the same structure, not distinct components.

**Configuration.** children; as=div; asChild=div; optional className, preset and variants.container/item. Defaults fade. The `asChild` name suggests Slot semantics but accepts an element type and wraps each child with it.

**Dependencies and limits.** motion/react, React Children mapping and memoized motion component creation; no assets. No reduced-motion or scroll/in-view trigger. Every child gains an extra wrapper, which can affect layout, grid/flex selectors and semantics. asChild is a wrapper element, not child cloning. Does not filter text/non-element children.

**Flozio fit.** Use for a small set of related elements entering together after a real page/state transition; use InView when scroll-triggered reveal is intended. Stagger only a few content items and avoid animating every page element; ensure content remains visible if motion is disabled.

**Evidence.** Direct review of pinned components/core/animated-group.tsx and every mapped example source (animated-group-custom-variants-2, animated-group-custom-variants, animated-group-preset) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## border-trail — Border Trail

A noninteractive, pointer-events-none border overlay clips a small square moving indicator to the rounded perimeter of its host. Caller supplies host positioning/border and may color/style the trail.

**Motion and input.** The indicator traverses CSS offsetPath rect around the inherited rounded border; offsetDistance animates 0→100% and repeats linearly every 5s by default. Caller may tune size/transition and completion callback. It runs continuously from mount, not only on hover/focus.

**Example comparison.** All 3 examples compared: trail around a simple card; larger/card composition variant with alternate placement/color; and textarea with focus-oriented border treatment. All use the same overlay; host shape and trail size/color change.

**Configuration.** size=60px; transition defaults repeat Infinity, duration=5s, ease=linear; optional className/style/onAnimationComplete. Host must establish positioning, dimensions, rounded corners, and clipping assumptions.

**Dependencies and limits.** motion/react, Tailwind arbitrary CSS mask and CSS offset-path support; no assets. No reduced-motion or visibility pause. CSS motion path/mask-composite support is needed. Overlay is decorative only and should not replace focus-visible indication; perpetual movement can be distracting. Positioning host is caller responsibility.

**Flozio fit.** Conditional accent for an active/processing boundary or a single emphasized demo card; not suitable on ordinary fields or every card. Use only when the border communicates meaningful ongoing activity; add a separate high-contrast keyboard focus ring.

**Evidence.** Direct review of pinned components/core/border-trail.tsx and every mapped example source (border-trail-card-1, border-trail-card-2, border-trail-textarea) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## carousel — Carousel

Compound horizontal track inside an overflow-hidden viewport, with full-width items by default. Optional previous/next circular arrow buttons appear on hover or remain visible, plus clickable dot indicators; caller controls item widths and spacing through classes.

**Motion and input.** Current index translates track by index*(100/visibleItemsCount)%; IntersectionObserver measures visible children at threshold .5 so partial-width slides advance by visible count. Pointer/touch drag is horizontal with zero momentum and ±10px threshold to step one index; spring default damping18/stiffness90. Arrow and dot buttons update index. There is no loop or autoplay.

**Example comparison.** All 4 examples compared: four full-width slides with always-visible nav and dots; controlled index with numbered custom indicator buttons; seven one-third-width cards; and seven one-third cards with gutter spacing/custom bottom nav. Width basis changes visible-item measurement and translation.

**Configuration.** Carousel initialIndex=0, optional controlled index/onIndexChange, disableDrag=false. Content accepts className/transition. Item is full width/min-width zero/flex-shrink zero by default. Navigation has alwaysShow=false and style classes; indicator buttons can be styled.

**Dependencies and limits.** motion/react drag and animation, React IntersectionObserver, cn, lucide-react ChevronLeft/Right; no media. No keyboard arrow handling, autoplay, wraparound, RTL direction handling, or reduced-motion branch. IntersectionObserver is required and visible count can be zero before observation. Index is not clamped if item count shrinks. Controlled state is managed by nested provider and should be exercised carefully; drag and custom controls need accessible focus/selection cues.

**Flozio fit.** Useful for a finite, deliberately browsable set of real screenshots, customer-approved media, or onboarding steps; not for hiding essential content behind a carousel. Expose enough of adjacent items when content discovery matters and retain explicit labels/current state for keyboard and touch users.

**Evidence.** Direct review of pinned components/core/carousel.tsx and every mapped example source (carousel-basic, carousel-custom-indicator, carousel-custom-sizes, carousel-spacing) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## cursor — Cursor

A fixed viewport-positioned custom cursor centered on the pointer, with caller-rendered content and pointer-events disabled. It can hide the browser cursor globally or only while inside its immediate parent.

**Motion and input.** Document mousemove writes x/y MotionValues, optionally notifying onPositionChange; springConfig smooths tracking (default immediate duration 0). attachToParent toggles visibility on parent enter/leave and cursor style. Child uses AnimatePresence initial/animate/exit variants. No touch/pointer event path.

**Example comparison.** All 3 examples compared: cursor expands from a dot to a translucent “More +” pill over a target image using callback hit-testing; green cursor/label over an image within a clipped panel; and cursor containing a photo label with spring height/scale entrance. All attach to parent and vary child content/enter animation.

**Configuration.** children required; attachToParent=false; optional springConfig, transition, initial/animate/exit variants, className, onPositionChange(x,y). Cursor begins visible unless parent-attached.

**Dependencies and limits.** motion/react MotionValues/springs/AnimatePresence, cn; example images use remote Pinterest URLs and one inline SVG cursor. No reduced-motion or touch support. Global mode sets document.body.style.cursor=none but does not restore prior style on cleanup; parent listener cleanup uses new anonymous functions and therefore fails to remove the originals. Parent enter/leave similarly writes cursor style. The outer cursor can outlive owner CSS state. Remote example images are not bundled.

**Flozio fit.** Reject for primary product controls; conditional only inside an explicitly interactive image canvas or gallery where a custom pointer conveys a real mode. Hiding the system cursor harms usability and the implementation has cleanup/accessibility caveats; do not use as a general marketing effect.

**Evidence.** Direct review of pinned components/core/cursor.tsx and every mapped example source (cursor-1, cursor-2, cursor-3) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and appearance are source-inferred; not live-verified.

## dialog — Dialog

Compound portal-based modal backed by native HTMLDialogElement. Centered rounded white/dark panel, dimmed blurred backdrop, optional header/title/description, and top-right close button; panel defaults to a slight scale-up and fade.

**Motion and input.** Trigger opens; native showModal provides modal behavior; cancel/Escape is prevented and routed through state; backdrop click closes only when the dialog element itself is the click target. AnimatePresence gives 0.2s easeOut opacity/scale enter then exit, after which onAnimationComplete closes native dialog. Body overflow-hidden plus usePreventScroll manage page scroll. Controlled open/onOpenChange and defaultOpen supported.

**Example comparison.** All 5 examples compared: basic; controlled open state; custom translucent backdrop; custom exit transform; and custom initial/animate/exit variants/transition. All share the same portal and compound title/description/close composition.

**Configuration.** Dialog variants default opacity0/scale.9→opacity1/scale1; transition easeOut 0.2s; defaultOpen=false; optional open/onOpenChange. Content accepts className/container; portal defaults document.body. Header/title/description/close are compounds. Generated IDs connect aria-labelledby/describedby.

**Dependencies and limits.** motion/react, native dialog, React portal, usePreventScroll local hook, cn, lucide-react X. No explicit reduced-motion branch. Body overflow class is global and can conflict across simultaneous dialogs. Controlled mode still updates internal state before parent props return. Native showModal can fail if opening while already modal or if mount ordering is unusual. Focus trap/return relies on native dialog. Scroll hook adds global touch/focus/scroll handling. DialogTrigger does not forward type/disabled props.

**Flozio fit.** Strong fit for consequential confirmation, task details, or focused forms that belong in an actual Flozio workflow. Use only for bounded content; retain semantic title/description and test nested/modal stacking only if Flozio needs it.

**Evidence.** Direct review of pinned components/core/dialog.tsx, hooks/usePreventScroll.tsx and every mapped example source (dialog-basic, dialog-controlled, dialog-custom-backdrop, dialog-custom-exit, dialog-custom-variants-transtion) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and appearance are source-inferred; not live-verified.

## disclosure — Disclosure

A compact trigger/content pair with caller styling. Expanded content is mounted in an overflow-hidden panel and animates height from 0 to auto plus opacity.

**Motion and input.** Default open=false. Toggle updates internal boolean, calls onOpenChange, and a prop-sync effect copies open into internal state. Trigger clones its child to add role=button, tabIndex=0, aria-expanded, click, Enter and Space handlers. MotionConfig supplies transition; caller variants can override expanded/collapsed targets.

**Example comparison.** Both examples compared: simple text disclosure and card-style content with distinct trigger surface/layout. Same transition and state model.

**Configuration.** open=false; optional onOpenChange, variants, transition, className; children positional: first is trigger, second content. DisclosureTrigger and DisclosureContent are exported separately and require provider context.

**Dependencies and limits.** motion/react AnimatePresence/MotionConfig and cn; React context/useId; no assets. Controlled state is not strictly controlled: toggle mutates local state immediately, then effect synchronizes from prop. Trigger clone spreads original child props after injected handlers, so an existing child onClick/role/tabIndex/aria-expanded can overwrite the disclosure behavior. Generated content ID is not linked via aria-controls. No disabled or reduced-motion support.

**Flozio fit.** Good for secondary help, collapsible details, or a compact additional section in a real workflow. Use semantic button children and avoid custom onClick on that child unless it deliberately composes the toggle. Add aria-controls linkage in integration if needed.

**Evidence.** Direct review of pinned components/core/disclosure.tsx and every mapped example source (disclosure-basic, disclosure-card) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and appearance are source-inferred; not live-verified.

## in-view — In View

Caller content is wrapped in a motion element of configurable tag. It starts in a hidden variant and changes to visible when its ref intersects the viewport; default is opacity 0→1.

**Motion and input.** Motion useInView supplies viewport observation and optional viewOptions configure root/margin/amount/once. Component separately tracks isViewed when the visible animation completes and once=true, keeping the visible state afterward. Caller may define hidden/visible variants and transition. View entry is the trigger.

**Example comparison.** All 3 examples compared: two basic elements; a simple single reveal; and an image grid with per-item delay/variants. Variations are composition, not separate animation mechanics.

**Configuration.** children; default variants hidden opacity0/visible opacity1; as=div; optional variants, transition, viewOptions and once (undefined/false means reset with view state).

**Dependencies and limits.** motion/react useInView; example grid uses externally sourced image URLs. No reduced-motion branch; implementation does not force visibility when JS/observer is unavailable. The once state is set after animation completion, so an interrupted animation may not latch. Repeated cards should include their own stagger/delay.

**Flozio fit.** Use for small, below-the-fold product details or a real workflow illustration entering on scroll. Keep essential copy visible without animation and avoid delaying core product understanding behind an observer.

**Evidence.** Direct review of pinned components/core/in-view.tsx and every mapped example source (in-view-basic-multiple, in-view-basic, in-view-images-grid) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and appearance are source-inferred; not live-verified.

## infinite-slider — Infinite Slider

A clipped viewport containing a flex row or column duplicated twice, moving continuously in one direction at a constant pixels-per-second speed. Gap separates items; horizontal is default.

**Motion and input.** useMeasure reads one rendered doubled track size; animation travels half that size at linear duration=distance/speed and loops infinitely without delay. reverse changes start/end half-track positions. Optional hover events set isTransitioning and finish the current run to the new destination at speedOnHover/speed, then restart a loop. Direction horizontal/vertical selects x/y. Hover target is the whole track.

**Example comparison.** All 3 examples compared: horizontal logo/content loop; horizontal loop that slows or speeds on hover; vertical loop. Caller supplies duplicate-safe content and layout.

**Configuration.** gap=16px; speed=100px/s; optional speedOnHover; direction=horizontal|vertical; reverse=false; className. Children are rendered twice for seamless repetition.

**Dependencies and limits.** motion/react animate/MotionValue, react-use-measure; content/assets supplied by caller. No reduced-motion, pause button, keyboard control, or visibility pause. Width/height must be measurable and nonzero; speed must be positive. Duplication may duplicate focusable controls/IDs; use decorative/noninteractive repeated items or hide the duplicate from accessibility. Long text can expose seam mismatch.

**Flozio fit.** Conditional fit for a restrained, genuinely useful ticker of partner-approved logos or repeated status content; reject generic logo walls. Continuous motion is distracting and content is duplicated; provide pause/reduced-motion handling at composition level and verify license/accuracy of marks.

**Evidence.** Direct review of pinned components/core/infinite-slider.tsx and every mapped example source (infinite-slider-basic, infinite-slider-hover-speed, infinite-slider-vertical) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and appearance are source-inferred; not live-verified.

## transition-panel — Transition Panel

A relative container that displays one ReactNode child at activeIndex inside a motion panel. Default styling is none; it is a layout/motion primitive rather than a finished tab component.

**Motion and input.** Changing activeIndex changes React key; AnimatePresence popLayout exits prior panel and enters the new one, with initial=false. Caller variants define enter/center/exit; transition controls timing. `custom` is forwarded to presence and motion for direction-aware variants. No built-in trigger or index state.

**Example comparison.** Both examples compared: card-style step panels and tab panels with caller-managed active index; variants customize transitions. Caller supplies navigation and active styling.

**Configuration.** children ReactNode[]; activeIndex required; optional transition, className, enter/center/exit variants, plus MotionProps forwarded to motion.div.

**Dependencies and limits.** motion/react AnimatePresence and cn; content/nav are caller-owned. No default variants, keyboard/ARIA tab semantics, index clamping, reduced-motion support, or empty/out-of-range fallback. Ensure activeIndex maps to an existing child and provide explicit accessible navigation.

**Flozio fit.** Fits a short step-by-step workflow or tab content switch where surrounding navigation is real and keyboard accessible. Avoid hiding large unrelated sections or making users wait for animation to access important task content.

**Evidence.** Direct review of pinned components/core/transition-panel.tsx and every mapped example source (transition-panel-card, transition-panel-tabs) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and appearance are source-inferred; not live-verified.

## magnetic — Magnetic

Wraps children in a motion div that translates toward the pointer, with the greatest pull near the wrapped element center and linearly falling to zero at range.

**Motion and input.** A document-level mousemove listener measures pointer distance from element center; while active and distance≤range it sets x/y = pointer delta × intensity × (1-distance/range), then Motion springs follow. actionArea=self toggles on wrapper hover; parent listens on immediate parent enter/leave; global stays active. Default spring stiffness26.7/damping4.1/mass0.2.

**Example comparison.** Both examples compared: self-hover attraction to an icon/button and parent activation so nested objects move while hovering a larger card. They use the same force curve with different wrapper range/intensity composition.

**Configuration.** children; intensity=0.6; range=100px; actionArea=self|parent|global; optional springOptions. Translation is applied to entire wrapper.

**Dependencies and limits.** motion/react MotionValues/springs; no assets. Mouse-only (not pointer/touch), no reduced-motion or focus activation, and global mode tracks document mouse across the page. Parent mode only observes immediate parent. All instances attach document mousemove listeners. Animated movement can move the hit target itself.

**Flozio fit.** Conditional for a single prominent desktop CTA or playful canvas interaction where pointer attraction is meaningful. Avoid on controls requiring stable pointer targets, on mobile layouts, or in bulk; retain standard keyboard focus affordance.

**Evidence.** Direct review of pinned components/core/magnetic.tsx and every mapped example source (magnetic-basic, magnetic-nested) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## morphing-dialog — Morphing Dialog

A compound dialog whose trigger and panel share a Motion layoutId, allowing a trigger card/image/title to expand into a centered modal. Fixed dim blurred backdrop fades in, while shared image/title/subtitle IDs preserve geometry across states.

**Motion and input.** Click and Enter/Space toggle state. Portal renders backdrop/content under body; Escape closes, click outside container closes, and a document keydown handler cycles Tab between first/last focusable items. Opening focuses first found focusable. The attempted return-focus ref is not wired: Trigger accepts its own triggerRef but does not populate the provider ref read by Content. Body overflow-hidden is toggled. Motion layout drives morph; global MotionConfig applies caller transition; exit presence animates away.

**Example comparison.** All 3 examples compared: basic morphing card; alternate card/content composition; and image-led card using a shared image layoutId so photo expands into dialog. Content and image are caller data.

**Configuration.** MorphingDialog wraps provider with optional transition; Trigger accepts children/className/style/triggerRef; Content accepts className/style; Container portals; Title/Subtitle/Description support layoutId animation; Description can disable layout animation or pass variants; Image needs src/alt; Close accepts variants. Initially closed.

**Dependencies and limits.** motion/react shared layout, React portal, useClickOutside local hook, lucide-react XIcon; image example uses remote photo. No reduced-motion path. Focus trap only works if both first/last focusables exist and does not account for dynamically changing focusables; global key handler exists while component is mounted. Body scroll class can conflict with other overlays. Trigger has generated aria-label rather than caller label. DialogContent aria-labelledby expects a `motion-ui-morphing-dialog-title-*` id, but MorphingDialogTitle does not set it, so the title association is missing; return-focus ref is likewise unwired. Examples include remote/fictional content.

**Flozio fit.** Strong conditional fit for opening a real task/project card into richer details where shared imagery or geometry helps preserve context. Add a visible, meaningful title and close control; this custom modal needs integration review for labeling, focus return, nested overlays, and concurrent body scroll state.

**Evidence.** Direct review of pinned components/core/morphing-dialog.tsx, hooks/useClickOutside.tsx and every mapped example source (morphing-dialog-basic-1, morphing-dialog-basic-2, morphing-dialog-image) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## morphing-popover — Morphing Popover

A relative trigger/content pair that shares layoutId and springs from compact trigger geometry into a bordered, shadowed popover surface. Default spring bounce0.1/duration0.4; caller controls content styles and variants.

**Motion and input.** Trigger opens; content mounts with AnimatePresence and shared layout. Outside mousedown/touchstart closes; Escape closes. Controlled `open`/defaultOpen/onOpenChange supported. Trigger exposes aria-expanded/controls; content role=dialog aria-modal=true. MotionConfig provides shared spring.

**Example comparison.** All 3 examples compared: basic expanded card; custom transition/variants; and textarea content, showing form field use. The textarea example supplies its own content and does not change underlying state model.

**Configuration.** defaultOpen=false, optional controlled open/onOpenChange, transition spring, variants/className and div props. Trigger supports asChild and motion button props; Content accepts motion div props/className. `asChild` clones via motion.create.

**Dependencies and limits.** motion/react, useClickOutside local hook, cn; no external asset dependency. Despite dialog semantics, no portal, backdrop, focus trap, auto-focus or focus return. No explicit close control except outside/Escape. asChild trigger installs onClick= open and does not compose existing child onClick; content stays absolutely positioned within relative wrapper and may clip/overflow. No reduced-motion branch.

**Flozio fit.** Fits a compact preview or small inline editor anchored to a real object/action, especially textarea-based notes. Use a full dialog for lengthy/important workflows; check clipping and focus behavior before using forms.

**Evidence.** Direct review of pinned components/core/morphing-popover.tsx, hooks/useClickOutside.tsx and every mapped example source (morphing-popover-basic, morphing-popover-custom-transition-variants, morphing-popover-textarea) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## dock — Dock

A horizontal bottom-aligned row of icon items in a rounded quiet surface. Pointer proximity magnifies each item width and scales its icon to half the current width; item label rises/fades above hover/focus target. Outer container grows vertically to fit magnification.

**Motion and input.** Dock tracks mouseX and an isHovered MotionValue; per item distance maps from ±150px to width40..80px, spring mass0.1/stiffness150/damping12. Hover/focus toggles item label; label opacity/y transition lasts0.2s. Dock item is tabIndex0 role=button and can accept onClick.

**Example comparison.** One published Apple-style dock example with seven navigation icons/labels; custom Dock, DockItem, DockIcon and DockLabel composition. No alternate public flavor.

**Configuration.** Dock distance=150, magnification=80, panelHeight=64, spring as above; DockItem children/className/onClick; DockIcon and DockLabel children/className. Item width bottoms at40; dock maxHeight is max(128,magnification*1.5+4).

**Dependencies and limits.** motion/react MotionValues/transforms/springs, React context/cloneElement, cn; example icons from lucide-react. Hover magnification has no touch path. Keyboard focus toggles label but no visible selected state; role=button does not implement Enter/Space handling and href data in example is unused. Example navigation labels point to # and are only illustrative. No reduced-motion or responsive alternative.

**Flozio fit.** Could fit a compact in-app launcher/navigation rail only if Flozio product actually has that navigation pattern. Do not place a floating macOS-like dock on the marketing homepage; use semantic links and explicit touch targets if adapted.

**Evidence.** Direct review of pinned components/core/dock.tsx and every mapped example source (apple-style-dock) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## glow-effect — Glow Effect

An absolute pointer-events-none gradient layer that can sit behind a card. Six modes: rotating conic gradient, pulsing radial color/scale/opacity, breathing radial colors, conic color shift, horizontal color flow, and static multicolor gradient. Blur presets soften the edge.

**Motion and input.** Most modes animate continuously with infinite linear or mirrored color/scale sequences over duration5s; static mode is fixed. Caller’s Motion transition replaces the mode default. No built-in interaction; example toggles parent opacity over0.2s to reveal glow.

**Example comparison.** Three component-linked examples compared: card background glow; static/caller palette setting; and cross-mapped card-mode example revealing colorShift glow behind a Submit/Submitting text-morph button. That composite example is cross-listed under TextMorph and counted once globally.

**Configuration.** colors defaults to orange/green/blue/yellow; mode=rotate; blur=medium; scale=1; duration=5s; optional transition/style/className. Blur accepts number or softest/soft/medium/strong/stronger/strongest/none.

**Dependencies and limits.** motion/react, cn, Tailwind blur/transform GPU classes; no assets. No reduced-motion or pause/visibility control for animated modes. `stronger` and `strongest` both map blur-xl. Empty colors produce malformed/incomplete gradients; duplicate colors affect flow indexing. Layer is absolute and assumes positioned parent/intentional clipping; always pointer-events none.

**Flozio fit.** Conditional accent for a meaningful active, focus, or loading state on one product preview; prefer static mode for calmer surface decoration. Continuous gradient movement can overwhelm product content; do not add it to every card or invent an action state.

**Evidence.** Direct review of pinned components/core/glow-effect.tsx and every mapped example source (glow-effect-button, glow-effect-card-background, glow-effect-card-mode) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## image-comparison — Image Comparison

A clipped pair of absolutely stacked object-cover images and a vertical draggable divider, initially centered at 50%. Left/right positions select opposite clip paths; caller supplies aspect ratio, images, labels, and divider handle.

**Motion and input.** Mouse drag (mousedown then move, mouseup/leave stop) and touch drag update position; enableHover=true instead tracks mouse movement without pressed state. Position is clamped 0..100 and feeds a spring MotionValue (default immediate, bounce0/duration0). Divider follows same value. Four examples include basic drag, custom handle, hover-follow, and spring-hover.

**Example comparison.** All 4 examples compared: default drag composition, custom slider/handle, hover-reveal, and hover with bounce spring plus translucent divider. All use two supplied assets and alt text; published images compare light/dark documentation themes.

**Configuration.** enableHover=false; slider starts 50%; springOptions default {bounce:0,duration:0}. Image requires src/alt/position=left|right. Slider accepts className and children; wrapper className sets geometry.

**Dependencies and limits.** motion/react useSpring/useTransform, cn; official examples use local mp_dark.png/mp_light.png assets. No keyboard slider semantics, ARIA value/current position, pointer capture, preventDefault touch behavior, or reduced-motion branch. ImageComparisonSlider declared className required though runtime may receive undefined. Both images need same dimensions/crop; source does not compare intrinsic alignment. Mouseup outside wrapper may leave dragging until leave fires.

**Flozio fit.** Strong fit for a genuine before/after product preview, such as an approved redesigned screen or actual project transformation. Use truthful matching screenshots and alt text that describes the images; do not imply fabricated customer outcomes.

**Evidence.** Direct review of pinned components/core/image-comparison.tsx and every mapped example source (image-comparison-basic, image-comparison-custom-slider, image-comparison-hover, image-comparison-spring) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## toolbar-dynamic — Toolbar Dynamic

A small fixed-width rounded toolbar expands from two icon buttons into a wider search field and back button; the panel has a thin neutral border and white surface.

**Motion and input.** Motion animates width 98↔300px under shared spring transition (bounce0.1,duration0.2). Search button opens, back button closes; outside mousedown/touchstart closes via useClickOutside. Input autofocuses on open. No Escape handling, submit action, or actual search logic.

**Example comparison.** Single published example: profile icon disabled, Search notes expands to input, Back collapses; search content is illustrative and has no backend.

**Configuration.** Example is a standalone component with fixed 98/300px widths, 9x9 icon buttons, and local isOpen state; component registry exposes it as a complete demo rather than configurable primitive.

**Dependencies and limits.** motion/react MotionConfig, local useClickOutside hook, lucide-react ArrowLeft/Search/User. No keyboard Escape/close-on-submit, input label, or result state. Search notes is sample copy; no real search capability. Outside handler receives current ref, but there is no explicit focus restoration. Fixed expanded width should be adapted for narrow hosts.

**Flozio fit.** Only as a pattern for a real compact search or quick-action toolbar in Flozio app, after wiring product behavior. Do not present sample search as shipped functionality; provide label, keyboard behavior, and responsive width.

**Evidence.** Direct review of pinned components/core/toolbar-dynamic.tsx, hooks/useClickOutside.tsx and every mapped example source () at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## toolbar-expandable — Toolbar Expandable

A compact row of four icon tabs expands vertically to a selected card-like content pane while preserving the icon row. Pane width is measured from trigger strip and height from active content.

**Motion and input.** Click opens and selects item; clicking current tab closes and clears; clicking another tab changes content. Outside mousedown/touchstart closes/resets. AnimatePresence sync mounts panel from height0 to measured content height and fades item content. Shared MotionConfig spring bounce0.1/duration0.25; maxWidth measured once.

**Example comparison.** Single published example with User, Messages, Documents, Wallet tabs; each opens distinct static sample panel with button/copy. Not real profile/messages/documents/balance data.

**Configuration.** Standalone example with fixed four ITEMS, internal active/isOpen, and measured width/height. useClickOutside ref wraps both content and tabs. Width is captured once; no public configuration props beyond catalog registry metadata.

**Dependencies and limits.** motion/react, react-use-measure, local useClickOutside, cn, lucide-react icons. Sample content and $1,250.32 are fictional and must not be treated as Flozio features/data. No keyboard tab semantics/arrow navigation, Escape behavior, focus management, or reduced-motion path. maxWidth is only initialized once and may not update on responsive changes.

**Flozio fit.** Conditional design pattern for a real compact workspace switcher with a small number of actual destinations. Replace every sample pane with real content and add accessible tabs, live measurements, and narrow-screen behavior before production use.

**Evidence.** Direct review of pinned components/core/toolbar-expandable.tsx, hooks/useClickOutside.tsx and every mapped example source () at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## progressive-blur — Progressive Blur

Creates a layered edge fade by stacking multiple absolute backdrop-filter blur layers, each masked by a shifted linear gradient. Direction selects top/right/bottom/left and layers progressively increase blur intensity.

**Motion and input.** No built-in animation or interaction. Each layer applies blur(index*blurIntensity) while mask bands distribute opacity along the selected edge; backdrop blurs content behind layer. Props are spread to every generated motion div.

**Example comparison.** All 3 examples compared: base bottom blur; hover-driven appearance; and slider-controlled layer/blur settings. Direction is also configurable at source level; variants alter depth/intensity and host behavior.

**Configuration.** direction=bottom; blurLayers=8 (render count at least2); blurIntensity=0.25; className; all HTMLMotionProps are forwarded to each layer. Segment spacing uses 1/(blurLayers+1).

**Dependencies and limits.** motion/react, cn, CSS mask-image/WebKitMaskImage and backdrop-filter; no assets. No reduced-motion needed for static default, but caller animations have none built in. CSS backdrop-filter/masks browser support and compositing cost matter. Spreading event handlers/id onto every layer duplicates them. blurLayers≤-1 can divide by zero or create nonsensical stops; layer count is clamped but denominator is not. Parent needs defined geometry/content behind it.

**Flozio fit.** Useful to soften the lower/side edge of an actual image/video or scrollable visual panel where text overlays it. Avoid over-blurring content needed to understand the product; verify contrast and supported browsers during site integration.

**Evidence.** Direct review of pinned components/core/progressive-blur.tsx and every mapped example source (progressive-blur-basic, progressive-blur-hover, progressive-blur-slider) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## scroll-progress — Scroll Progress

A thin horizontal fill bar whose x scale maps to vertical scroll progress. The component returns a div-like motion element without positioning or color styling beyond caller class.

**Motion and input.** Motion useScroll observes page scroll or optional containerRef scroll; useSpring smooths progress with stiffness200/damping50/restDelta.001 defaults. layoutEffect is enabled when containerRef.current exists. ScaleX animates from origin-left.

**Example comparison.** All 3 examples compared: document-level progress bar, alternate placements/styles, and container-scoped progress tracking; they differ in host/target configuration rather than motion mechanism.

**Configuration.** Optional className, springOptions, containerRef<HTMLDivElement>. Default spring as above. Caller must provide fixed/absolute positioning, width, height/color as needed.

**Dependencies and limits.** motion/react useScroll/useSpring; cn; no assets. No accessible progress role/value, reduced-motion path, or scroll target except document/container. Container ref must be established at hook setup for layoutEffect behavior; source does not define fixed positioning or stacking order. Spring creates lag behind actual scroll by design.

**Flozio fit.** Useful as a subtle reading-progress indicator on long docs/help content or a real scroll-driven storytelling section. Do not add to ordinary short pages; use `role=progressbar` and an accessible label if progress communicates task completion.

**Evidence.** Direct review of pinned components/core/scroll-progress.tsx and every mapped example source (scroll-progress-basic-1, scroll-progress-basic-2, scroll-progress-basic-3) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## spotlight — Spotlight

A large soft radial gradient spotlight, centered around the pointer, fades in while pointer is within the immediate parent and fades out on leave. Default size 200px with blurred zinc gradient, adapted for dark mode.

**Motion and input.** On mount it mutates parent inline styles to position:relative and overflow:hidden. Parent mousemove updates spring x/y relative to parent rect; CSS opacity transition lasts200ms on enter/leave. Event listeners are tied to AbortController cleanup. Pointer movement drives location.

**Example comparison.** All 4 examples compared: default glow; border-edge emphasis; custom color; and composite tilt+spotlight example. They vary color/size/host combination. The cross-listed tilt-spotlight example is also in Tilt and counted once globally.

**Configuration.** size=200; springOptions={bounce:0}; optional className. Position/overflow comes from immediate parent mutation; radial gradient is pointer-events-none.

**Dependencies and limits.** motion/react useSpring/useTransform and cn; no external image required. Mouse-only; no touch/focus/reduced-motion path. Mutates parent inline position and overflow but does not restore either. Multiple spotlights on same parent compete. Spring values are not explicitly clamped to parent bounds, so center tracks pointer near edges. Requires an immediate parent to be the intended clipped surface.

**Flozio fit.** Conditional for a product preview card where pointer-local highlighting helps reveal interactive detail. Use on one deliberately interactive visual; account for mobile and avoid changing host overflow when it would clip other content.

**Evidence.** Direct review of pinned components/core/spotlight.tsx and every mapped example source (spotlight-basic, spotlight-border, spotlight-custom-color, tilt-spotlight) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.

## tilt — Tilt

A wrapper that applies a 1000px perspective and preserves 3D children while tilting the entire content card around X/Y axes according to pointer location relative to its center.

**Motion and input.** Mouse coordinates normalize to -0.5..0.5; x/y spring values map to ±rotationFactor degrees (default15), with isRevese reversing both directions. Pointer leave resets values to zero; optional springOptions tune settle. No active hover state or scale effect.

**Example comparison.** Two examples compared: single tilted card and combined Tilt+Spotlight composition; a separate shared tilt-spotlight example also cross-maps with Spotlight. Differences are host content/composition and reverse/configuration rather than core mechanic.

**Configuration.** children; rotationFactor=15; isRevese=false (source spelling); optional className/style/springOptions. `style` MotionStyle forwarded before transform, so computed transform takes precedence.

**Dependencies and limits.** motion/react MotionValues/springs/useMotionTemplate; no assets. Mouse-only and no reduced-motion/focus/touch handling. Zero-sized element can divide by zero in normalization. No perspective-depth layer separation is added to children automatically; pointer interaction remains active across the full wrapper. The public prop is misspelled isRevese.

**Flozio fit.** Conditional for one static product preview card that benefits from subtle depth on desktop. Keep rotation low, provide static mobile behavior, and do not tilt forms, text-heavy panels, or controls that need stable geometry.

**Evidence.** Direct review of pinned components/core/tilt.tsx and every mapped example source (tilt-card-1, tilt-spotlight) at commit 120f64f6ca60348e251f929e9c81f11ccbe45eda. Behavior and visual form are source-inferred; not live-verified.
