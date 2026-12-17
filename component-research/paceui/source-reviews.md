# Pace UI source review

Queued. No source review has been performed yet.
## AI Suggestions

AISuggestions wraps a horizontal nowrap ScrollArea and animates visibility: show defaults true; hide transitions to height zero, opacity zero, blur 8px, and disables pointer events over 0.5 seconds. AISuggestion is a Button-based chip, defaults outline/sm, and uses children or suggestion label. Demo's seven static chips focus/fill a textarea and disappear; clearing trimmed input reopens them. No AI generation is provided. Horizontal scrolling is hidden with a trailing gradient fade.

## AI Model Selector

Dropdown of ten hardcoded sample models. Trigger uses a Button defaulting outline and transitions selected label through Swap blur/slideDown/opacity. Options show externally hosted vendor logo, name, static description, and capability badges/tooltips. showDescription and showCapabilities default true. Selection stays private internal state; no onChange/model routing is exposed. Capability and model data are illustrative fixtures.

## AI Modal Ability Selector

Dropdown checkbox selector for a static ability set. Internal default is code + search. Trigger shows up to maxVisible icons and then an icon or +N summary with tooltips; Swap blurs/fades on changes. maxVisible=3; buttonVariant=ghost. Not controlled and no callback exposes selected abilities to a model. Capability choices are fixtures.

## AI Response Writer

Scrollable preformatted plain-text display; a text change finds the ScrollArea's first child and smooth-scrolls to bottom. Its sole custom prop is text. The separate useWriter demo reveals words at speed 6, then chains five canned stages and transitions title through Swap. Component itself has no streaming source, callback or cancellation.

## AI Token Counter

Given sourceRef and token, it animates a signed token delta from the source element's bounding box along a GSAP MotionPath to the count; a separate tween increments/decrements the displayed integer. Delta fades/scales while flying. MotionPathPlugin registered at module scope. Props are sourceRef and token, no defaults; implementation accepts any for props. Demo is a fake random +10..109 token change after one second, not a tokenizer or request meter. No reduced-motion path or explicit tween cleanup is exposed.

For all five components, files are pinned and hashed across implementation, registry payload, docs, data registry and all demo TSX. CSS/Tailwind/shadcn components and GSAP dependencies are identified by source. Samples do not implement backend model behavior. Live verification 0.
## Reveal Text

Splits a div into characters, words or lines. Default chars slide from x=150 and fade in over .7s with .05 stagger; words also enter from above with random rotation; lines rise from below with .4 stagger. Props: type=chars, gsapVars={}, splitTextVars={}. Examples compare word and line splitting, masked lines, and assembling pieces via custom GSAP vars. Uses SplitText; best for short headings, with reduced motion and readable text fallback.

## Scramble Text

GSAP ScrambleText replaces a div's content for 1s at speed 2. random=true uses alphanumeric characters; false scrambles with the current non-space characters. scrambleOnLoad=true starts on mount; pointerenter retriggers, unless already tweening. No keyboard trigger or reduced-motion branch. Use as a short decorative title accent, not essential copy.

## Squash Text

SplitText chars fade in and drop from y=-100, then stretch horizontally/squash vertically and rotate randomly on CustomBounce/CustomEase. Timeline uses 1.5s default and .1 stagger; repeat=true loops forever. repeat=false runs once; number supplies repeat count. Plugins register in browser and text split reverts on cleanup. Use only in display copy; infinite loop and no reduced motion need correction.

## Bouncing Text

Each paragraph glyph is split and starts at y=-200, bounces to baseline, settles rotation, then elastically exits upward. Separate per-character timelines are delayed by character index/8; repeat=true loops indefinitely, false/number alter repeat. No explicit SplitText revert or reduced-motion option. Very playful display only; avoid long text and persistent status.

## Draw Line Text

SVG character glyphs draw their stroke dash offset over 2.5s; oneByOne=true staggers .8s, then afterFill=true fills center-out over .6s. at-once disables stagger; your-text supplies copy. Required text; defaults fontSize=40, wordSpacing=10, strokeWidth=1, letterSpacing=0, color black. It computes one horizontal SVG line dimensions; supplied style is overwritten by computed width/height. Best for short brand/section titles, not responsive prose.

## Mouse Wave Text

Duplicates shadow text into 4px slices every 2px over about 55% of measured width. Window pointer x scrubs a paused wave timeline and moves wrapper by ±15px; global mousedown presses/blur shadow and mouseup springs it back. skew example changes wrapperTweenVars. Requires children; className/textClassName/shadowClassName and optional GSAP wrapper vars. Window-level handlers, many generated nodes, pointer-only, no touch/reduced-motion: poor fit for normal interface UI; at most a contained desktop title experiment.
## Text Fall Button

Text is SplitText into characters. By default it animates on load, pointer hover and click: button depresses to .95 scale/y=4 and characters fall from y=-60 with elastic ease and .05 stagger. effectOnHover=true/effectOnLoad=true. Native button props and click callback pass through; its hover handler overwrites a supplied onMouseEnter. A second opacity-0 text span preserves layout but is not aria-hidden. No focus trigger or reduced motion. Use only after accessibility fixes.

## Spring Button

On mouse/touch down the button scales to .85 over one second; optional shaking runs a repeating tiny 0.08s nudge. Release springs to scale 1 over .5s. scale=.85 and shaking=true; deeper press example sets .6. Native click works, but keyboard press has no visual press effect; touchcancel/pointercancel are missing. Consider for one action, after pointer/cancel and motion-reduction support.

## Fillable Button

Mouse position controls a circular fill that grows from the cursor, tracks with eased motion and shrinks toward the edge on leave. Link variant instead draws an underline from pointer position. Variants default/outline/destructive/secondary/ghost/link; sizes default/xs/sm/lg/icon/icon-xs/icon-sm/icon-lg; overlayClassname customizes color. Demos compare all six variants, four size pairs, custom overlay, icon/with-icon, border radius and a disabled Spinner loading composition. No built-in loading state; interaction handlers are mouse-only. Ring/invalid/disabled styles exist. Use selectively on true CTAs; add non-mouse/reduced-motion treatment.

## Swap

Render callback returns content for state; effects choose slideUp, slideDown, opacity, blur and grayscale. Enter/exit/final style objects combine; duration=.4 and effects empty by default. It exits before replacing content and then animates new content in; container resizes to measured new content. Headline demo composes effects and cycles state. No callback or reduced-motion path; avoid critical text that disappears mid-transition.

## Animated Stack

Children are absolute full-width cards; up to visibleCount=3 show in a compressed stack with gap=8/offset=8. Hover expands into full vertical positions, new final item animates in; leave waits 1500ms before collapse. direction defaults up. Older hidden items become opacity zero. No touch/keyboard trigger or expansion button; height uses last-item measured height only. Do not hide unseen activity without accessible expansion.

## Layered Stack

On mount cards animate to center with independent random -15..15 degree rotations and ordered z-index. Mouseenter returns them to their original layout; mouseleave restacks. Only div children/className/native props, no callbacks. It measures once, does not handle resize, and is hover-only. Decorative collage only, not a content list where ordering/discovery matters.
## Gradient Shadow

GradientShadow wraps children with an absolute, blurred halo that grows from scale 0/opacity 0 on group hover. Four default stops blue, violet, pink and orange; colors is customizable. A six-second background-position tween repeats forever even while invisible. Hover-only, no focus/reduced-motion variant. Decorative card/media treatment only.

## GitHub Star Counter

Fetches GitHub repository stargazers_count on mount, showing fallback 000 and rolling digits behind top/bottom gradient masks. repo defaults to paceui/gsap but is required by its TS declaration; defaultStar defaults to 000 but is omitted from docs API. No loading/error/catch/rate handling. External target blank link lacks rel protections. Uses RollingNumber helper: each digit scrolls its 0-9 strip and onComplete timer uses the whole duration. Source-only helper is hashed in this dependency record. Only use for true public data with cache and failure state; never use as Flozio proof.

## Profile Peek

Hovering the trigger plays a 3D profile-card entrance from opacity 0, scale .9, y=-40, rotations (-25,25); trigger scales 1.1; content slides/fades in. Mouseleave from wrapper reverses. Props trigger/content nodes and native div props. Trigger is a div; no focus, touch, role, click, controlled state or dismiss API. Poor fit unless rebuilt with semantic accessible popover interactions.

## Flip Reveal

FlipRevealItem carries flipKey. Parent keys array selects matching keys or all; showClass/hideClass control visibility classes. GSAP Flip captures positions, animates .6s with scale and .05 stagger; entering items fade/scale from 0 and leaving fade/scale out. Sample uses an accessible ToggleGroup to switch all/odd/even grid items. Implementation passes [data-flip] to utils.toArray without explicit wrapper scope, so separate instances may select global matches; treat this as a source-level scoping risk. Good for meaningful filtering with reduced-motion handling.

## Reveal On Scroll

Four presets: fade in from y=50, slide in from x=100, zoom from .8, blur from y=30/10px blur; all one second. effect defaults fadeIn; start top 80%; toggle actions play/pause/play/reverse. scrollTriggerVars/fromVars/toVars customize. Docs API table calls the preset prop type, but implementation names it effect. Kill and rebuild on prop changes. Keep essential content visible and respect reduced motion.

## Stagger on Scroll

Child elements enter with stagger using scale, slideInRight, blur or random offsets. effect defaults scale; wrapper start top 85%. No custom ScrollTrigger/stagger props. Use for short nonessential groups; many items/random movement can distract.

## Liquid Cursor

Fixed 40px glass circle tracks global mouse movement, stretches/rotates based on velocity, pulses on global click. strong=false selects light glass; true adds brighter gradient and inset shadows. size is customizable. Mouse-only and overlays page pointer with pointer-events none. Cleanup removes mousemove but not window click listener (source leak); style prop is replaced. Poor fit for interface cursor; avoid unless defects fixed and confined to optional art.
## Liquid Glass

SVG turbulence/noise displacement filter creates a glass/distortion layer with translucent tint, inner highlight and backdrop blur. Absolute overlay defaults 120x120, radius12, tintOpacity .1, blur2; source tracks window mouse coordinates relative to parent. Default sample uses radius60/blur1; Blurred sets tint .15/blur8. No enter/leave boundary, touch or reduced motion. Parent must establish positioning/clipping; filter id is fixed and can collide in multiple instances; filter effects may be costly. Best for optional contained imagery.

## Tilt Card

Pointer position maps to +/-maxTilt (default 10 degrees) 3D rotation; blurred circular highlight follows opposite pointer point. Mouseleave resets rotation over .6s. Demos include a city image card, spotlight on large dark surface, and maxTilt=25. Props maxTilt, wrapperClassName, highlightClassName; child styling via className. Mouse-only, no reduced-motion. Full-size highlight sibling lacks pointer-events:none and may capture child button clicks. Use only after fixing pointer hit testing and providing reduced motion/touch behavior.

## Dot Loader

49 rounded cells in 7x7 grid; each frame is an array of active cell indices, toggled by interval. duration=100ms, isPlaying=true, repeatCount=-1 infinite; onComplete for finite repeats. Docs incorrectly list dotClass and play, while source names them dotClassName and isPlaying and includes onComplete. Default game glyph, colorful gradient/rotated pattern, and playground select seven patterns (Arrow, Game, Heart, Loading, Circle, Square, Water), adjust milliseconds interval and pause. No empty-frame guard, semantic status or reduced-motion alternative.

## Dot Flow

Black capsule combines DotLoader glyph with white status text. Items hold title/frame sequence and optional duration/repeatCount (defaults 150ms/1). On child completion, title moves down/fades/blurs out then enters from above; container width resizes. Demo rotates Importing, Syncing, Searching, Using shadcn, Like it? with different patterns and timings. isPlaying=true default. Empty items not guarded. No aria-live or reduced-motion path; suitable only as an accessible, truthful staged progress summary.

Pace UI published registry scope now has 28/28 items source-reviewed, including every registry payload, docs page, default demo and all documented demo files. The exception audit below still reconciles source/docs-only items before library status is finalized. Live verification 0.
## Docs and source exceptions

The docs expose two additional installable components without a public registry entry. Both and every demo flavor are source-reviewed and hashed separately from the 28-item registry denominator.

**Distort Text** splits paragraph characters and scrambles glyphs inside a pointer-centered 100px radius, then resolves to the original text. distortChar defaults to .:; the second flavor uses *. Timing is 2 minus distance/100 seconds with bounce easing. Pointer movement, not hover-only, triggers it. The source has no explicit SplitText revert cleanup, reduced-motion path, or touch behavior; constrain it to short decorative copy.

**Overlay Effect** places a pointer-reactive cutout over an image. Four styles: dotted (type-1), diagonal (type-2), grid (type-3), and slanted stripes (type-4); cursor position eases over .3s and leaving fades the overlay. Source defaults to type-2 while docs table says type-1. It sets parent position to relative without restoring its prior inline value. Use as decorative image treatment.

**Flow Builder** is a fully source-available docs playground, not a registry component. It has a live DotFlow preview, flow list and frame editor; 9 frame presets, 2 flow presets, localStorage persistence, pointer painting, reorder/copy/add/delete controls, invert/clear/move, playback and output copy. Its seven page/tool source files and docs are hashed. Dependencies include local shadcn UI and @hello-pangea/dnd.

**Rolling Number** is a source-only internal digit animation helper consumed by GitHub Star Counter; it is cataloged as supporting implementation, not a separate public item.

All 28 public registry entries, 2 additional install-doc components, the Flow Builder page/tool and its authoring interactions, and the internal helper are reconciled. No remaining accessible docs/source item is unreviewed. Source-goal complete for the pinned revision; live verification 0.
