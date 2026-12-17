# UI Layouts source reviews

Pinned source commit: `88d827d7ec342917ca06f6894e5add65fabbe5d8`. Review status means source was read directly; none is live-verified.


## btn-bg-shine

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A 48px rounded blue-gradient button with a 2px border and a wide background gradient moving like a diagonal shine. CSS animate-background-shine over a 200%-wide background; continuous keyframe loop is supplied by the site utility, not local JS.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** No props; fixed ?Click Me? text and hard-coded blue palette. Icon-free.
- **Flozio fit:** Use as a decorative action style only after confirming the global keyframe exists, adding reduced-motion behavior, and supplying a real action/label.
- **Tags:** button, continuous gradient, CSS keyframe, decorative CTA.


## btn-animated-gradient

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A rounded blue gradient button whose radial highlight follows pointer coordinates inside the button. Mousemove updates local x/y; mouseenter/leave fades highlight opacity; focus/blur holds the highlight visible and suppresses pointer coordinate updates while focused.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** No props; fixed text/colors; mouse-specific positioning has no touch equivalent.
- **Flozio fit:** Potential high-emphasis CTA if pointer glow is restrained; provide a static/focus state on touch and keep the action functional.
- **Tags:** button, pointer-follow radial glow, focus state, hover effect.


## button-active

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Outlined beveled button with a blue-tinted gradient; resting state appears slightly offset and hover lifts it while shadow grows, press returns it to the offset. CSS transition-all 100ms with hover/active translation and shadow changes; no JS.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** No props; fixed Contact me; dark active-shadow class concatenation may omit a whitespace boundary; keyboard focus has no custom ring.
- **Flozio fit:** A tactile action cue, but supply real label/action and repair/confirm the dark-mode class and focus styling.
- **Tags:** button, pressed depth, hover lift, CSS transition.


## button-hover-right

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Circular 48px arrow button widens to a 128px pill on hover, revealing ?Visit? as the arrow stays at the right edge. CSS width transition 300ms; label translates/fades in over 200ms on group hover.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Fixed text, no destination or aria-label despite the icon-dominant initial shape; hover-only reveal may be unavailable to keyboard/touch.
- **Flozio fit:** Only for a real navigation action; expose its label without requiring hover and set destination/accessible name.
- **Tags:** button, expand on hover, revealed label, arrow.


## btn-creative-right

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** White pill-like ?About? tile where text slides left/fades and a small dark disc expands across the surface; new white label/arrow moves in from right. Pure CSS group-hover transition 300ms on text translation/opacity and background-disc size/position/scale.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: lucide-react.
- **Limits:** Root is a cursor-pointer div, not a button/link; no keyboard activation, focus semantics or props; depends on hover.
- **Flozio fit:** Reject as interactive control until root is semantic and keyboard-operable; visual treatment alone may be adapted.
- **Tags:** CTA tile, expanding fill, text swap, hover-only, not semantic.


## btn-creative-top

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** White pill ?Our Work? tile whose original text exits upward; a green full-surface layer with repeated label enters from below and loses its rounded shape. CSS group-hover translate/opacity transitions over 300ms.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: lucide-react.
- **Limits:** Root is a cursor-pointer div, not interactive semantic HTML; no focus/keyboard support or real destination; green is hard-coded.
- **Flozio fit:** Reject as a working control until semantic and keyboard behavior is added; use effect as styling reference only.
- **Tags:** CTA tile, vertical text swap, shape transition, hover-only, not semantic.


## btn-click-down

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Light bevel button with blue 5px offset shadow that collapses and translates down/right only while pressed. CSS active translation and shadow transition with 100ms transition-all; source changes only on active.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Native button but fixed Contact me; no explicit focus styling; dark state has a different default shadow.
- **Flozio fit:** Useful tactile feedback for a real button when focus state and actual action are defined.
- **Tags:** button, press depth, active state, CSS transition.


## btn-hover-down

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Outlined pale button with a blue offset shadow; hover moves down/right and collapses the shadow, so it appears pressed on hover. CSS hover translation/shadow switch; 100ms transition-all.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Native button but fixed Contact me; hover state conveys press without activation. Keyboard focus lacks matching custom style.
- **Flozio fit:** Possible lightweight action feedback; do not let hover-only state replace keyboard/focus feedback.
- **Tags:** button, hover press effect, shadow collapse, CSS transition.


## btn-hover-multiple

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Pill button lifted up/left on hover while a nested shadow plane moves with it and develops three progressively offset blue shadows behind. CSS group-hover translation on foreground and shadow plane; 300ms transition.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Button is semantic but fixed copy and no action; multi-shadow CSS can be visually heavy and has no reduced-motion branch.
- **Flozio fit:** Use sparingly for one real action where layered depth supports hierarchy.
- **Tags:** button, layered shadows, hover lift, CSS transition.


## btn-hover-underline

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Bare text button with an underline that grows from left to right on hover. Pseudo-element scaleX 0?1 over 300ms with cubic-bezier; transform origin flips from right to left on hover.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Native button; fixed text; underline only appears on pointer hover and focus-visible treatment is absent.
- **Flozio fit:** Low-distraction action treatment, provided focus styling and a real action are supplied.
- **Tags:** button, underline reveal, hover transition, minimal.


## btn-hover-top-flip

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Bordered button with original label sliding up and duplicate filled label entering from below. CSS group-hover vertical translation; both label layers clipped by button height; incoming/outgoing transitions ~300ms.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Native button, fixed Contact me; duplicate text remains in the accessibility tree; hover-only visual change.
- **Flozio fit:** Decorative text swap only; add aria-hidden to duplicate and equivalent focus-visible behavior before reuse.
- **Tags:** button, vertical flip, duplicate label, hover transition.


## btn-hover-left-flip

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Bordered button with label sliding out left and duplicate label entering from right across a filled surface. CSS group-hover horizontal translation with default/300ms transition.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Native button, fixed Hover me; duplicate text not hidden from assistive tech; focus lacks matching treatment.
- **Flozio fit:** Use only after duplicate-text semantics and keyboard focus appearance are fixed.
- **Tags:** button, horizontal flip, duplicate label, hover transition.


## btn-hover-top-slowflip

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Slower vertical flip button; outgoing text moves up, incoming surface rises from below while a skewed color plane expands. CSS 500ms transitions on both labels and color panel translate/scale; no JS/timer.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Native button, fixed label; incoming text is duplicated and not aria-hidden; hover-only and no reduced-motion branch.
- **Flozio fit:** Effect is visually distinctive but needs accessible duplicate handling and reduced-motion behavior.
- **Tags:** button, slow vertical flip, expanding color panel, CSS transition.


## btn-text-change

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Pill button with identical text layers; first slides up and skews, second rises from below and straightens. CSS hover transforms over 500ms; no JS.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Fixed Contact me; duplicate text lacks aria-hidden; hover does not provide keyboard focus state.
- **Flozio fit:** Possible branded CTA treatment only after fixing semantic duplicate/focus behavior and wiring the action.
- **Tags:** button, skewed text swap, hover transition, duplicate label.


## btn-cross-arrow

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** 170px pill button with Contact me label and dark circular arrow well at right; a second arrow crosses into view on hover. CSS group-hover translates the arrow stack diagonally over 200ms.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Native button with no destination/action; fixed width/text. Two arrow SVGs are decorative but lack aria-hidden.
- **Flozio fit:** Good visual metaphor for outbound action if actual destination, accessible label and decorative icon semantics are supplied.
- **Tags:** button, crossing arrows, hover transition, pill CTA.


## btn-black-shadow

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Compact 32px tactile button with layered inset highlights/shadows; active label nudges down one pixel. CSS hover surface and active inset-shadow/translate changes; no JS.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** Native button; fixed Click me; hard-coded light/dark shadow values and no explicit focus treatment.
- **Flozio fit:** Compact control style for a real action; contrast and focus should match the surrounding design system.
- **Tags:** button, inset shadow, pressed nudge, compact.


## btn-hover-outline

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Black pill link changes to white on hover, with inverse text/border treatment in dark mode and paired chevrons. CSS transition-all on hover; actual anchor target is #.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: lucide-react.
- **Limits:** Anchor is a link but target is placeholder; lucide-react dependency; hover-only emphasis.
- **Flozio fit:** Use only as navigation with a real href and focus state.
- **Tags:** link CTA, color inversion, hover transition, placeholder href.


## btn-arrow-right

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** 200px pill Contact Us button with a circular arrow well expanding across most of the control on hover while the arrow remains at right. CSS width transition on absolute arrow panel; 150ms default transition.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: lucide-react.
- **Limits:** Native button but no action; fixed label/dimensions. No focus-visible styling specified.
- **Flozio fit:** A strong CTA motion metaphor, conditional on real action and a keyboard-visible equivalent.
- **Tags:** button, expanding arrow panel, hover transition, pill CTA.


## btn-rotating-gradient

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Pill with a 2px conic-gradient ring rotating continuously around a light/dark inner label surface. CSS spin keyframe with 2s linear infinite rotation of oversized inset gradient span.
- **Configuration and dependencies:** No public props; fixed inline copy and Tailwind/CSS behavior. Dependencies: React/Tailwind only.
- **Limits:** No props; fixed Click Me; continuous motion has no reduced-motion handling; inner span has cursor-pointer inside native button.
- **Flozio fit:** Use only for sustained branded emphasis if motion is appropriate and reduced-motion fallback is added.
- **Tags:** button, rotating conic border, continuous motion, CSS keyframe.


## color-picker

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A compact labeled color row with a small swatch button; opening it reveals a react-colorful hex picker, editable hex input, copy action and optional EyeDropper control/preview. Controlled props color/onChange/label; optional isEyeDroppper=false. HexColorPicker emits changes continuously. Copy writes navigator.clipboard and toasts; Eyedropper feature-detects window.EyeDropper, opens native picker and returns sRGBHex; unsupported browsers get an error toast.
- **Configuration and dependencies:** ColorPicker({color,onChange,label,isEyeDroppper=false,className}) using react-colorful, lucide-react, sonner and site Button/Input/Label/Popover.
- **Limits:** No catch for Clipboard API rejection; EyeDropper cancel/error is console.error. Hex text input has no explicit type label binding beyond adjacent Label. Picker/popover accessibility relies on imported primitives/react-colorful. Typo in prop isEyeDropper is public API.
- **Flozio fit:** Useful reusable control for brand/theme color setup when dependencies and browser support are acceptable; add clipboard failure handling and ensure label association.
- **Tags:** color picker, controlled input, popover, eyedropper, clipboard, color selection.


## default-color-picker

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Example wrapper vertically stacks two instances of the same compact popover picker, preloaded with blue and orange; second enables eyedropper. Local useState per instance; drives color continuously through controlled value/onChange. It demonstrates both default (no eyedropper button) and optional native eyedropper paths.
- **Configuration and dependencies:** The example uses shared ColorPicker and React useState.
- **Limits:** Not a separate picker algorithm; its implementation depends on shared ColorPicker, react-colorful, lucide-react and sonner. Demo labels/starting colors are fixed. ColorPicker source?s eyeDropper prop spelling is retained.
- **Flozio fit:** Example rather than a distinct reusable interaction; use as reference for a two-field color form, with meaningful label wiring and supported actions.
- **Tags:** color picker example, two instances, controlled state, eyedropper variation.


## raws-color-picker

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Full-width custom picker surface with 48px saturation/value panel, hue rail, draggable selector handles, hex text field, copy/eyedropper buttons and live color swatch. Props color/onChange/showEyedropper=true. Initializes internal HSV/hex/position from valid hex; mousedown starts drag and global mousemove updates; mouseup commits callback and removes listeners. Text hex commits on blur/Enter; invalid input resets. EyeDropper sets color then commits.
- **Configuration and dependencies:** ColorPicker({color,onChange,showEyedropper=true}) with local HSV conversion and mouse drag handlers; lucide-react/sonner.
- **Limits:** Despite touch-none, drag listens only to mouse events and both visual sliders are nonsemantic divs with no keyboard/ARIA slider controls. Incoming color effect only accepts strings beginning # and assumes 6-digit hex. Copy promise is unhandled; EyeDropper errors log. It is much more code than react-colorful.
- **Flozio fit:** Potential only where fully custom picker styling is needed; current mouse-only interaction/accessibility gaps make it unsuitable without substantial repair.
- **Tags:** color picker, HSV, drag interaction, hex input, custom picker, mouse-only, accessibility gaps.


## Color picker implementation comparison

`color-picker` wraps the maintained `react-colorful` HexColorPicker in a site Popover and optionally calls the browser EyeDropper API. `default-color-picker` is only an example showing one default and one eyedropper-enabled instance. `raws-color-picker` is a separate hand-built HSV picker with mouse-only global drag listeners and no slider keyboard semantics; `touch-none` does not supply touch/pointer handling. These are distinct registry entries, not interchangeable source flavors.


## motion-number-upvotes

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Small bordered score card with an animated ?14 Upvotes? number and paired circular up/down controls; card tint switches green/red for last selected direction. Local state begins at 14; either vote increments/decrements and sets activeVote. NumberFlow animates count; Motion buttons scale to .9 while pressed.
- **Configuration and dependencies:** No general customization props; sample state/content are internal. Third-party animation/number libraries are listed in catalog.json.
- **Limits:** Demo vote state is local and unlimited; repeated same-direction clicks keep changing count, no dedup/backend; arrow buttons have no accessible labels and there is no pressed/selected aria state.
- **Flozio fit:** Useful for a local reaction-control prototype, but production voting requires persistence, deduplication and accessible labels/state.
- **Tags:** vote control, animated number, tap scale, local mock state.


## motion-number-input

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Compact inline numeric stepper: minus, overlaid editable number rendered through NumberFlow, plus; sample bounds it to 0?99. Props value=0, min/max infinite, optional onChange. Typing parses integer and reverts invalid/out-of-range input; pointerdown +/- clamps one-step updates, mouse focuses input. NumberFlow animates and temporarily hides caret during animation.
- **Configuration and dependencies:** Props: value/min/max/onChange; @number-flow/react.
- **Limits:** Stepper buttons are aria-hidden and tabIndex -1 yet provide the main pointer affordance; keyboard users can edit numeric input. Empty text restores initial defaultValue. No label is supplied by example; external NumberFlow animation prefs are dependency-controlled.
- **Flozio fit:** Strong compact quantity input pattern where a number is incremented/decremented; fix accessible stepper controls and add a label in the host.
- **Tags:** numeric input, stepper, animated number, min max, controlled.


## motion-number-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A single range control labeled Width, initialized at 70%, inside a roomy centered section. Local state updates from DualRangeSlider onValueChange; min 0/max100/step1, label enabled, label placement option.
- **Configuration and dependencies:** Uses local React state and the dependency/source paths recorded in catalog.json; no public customization API beyond described props.
- **Limits:** No visible numeric readout or output is rendered; typo `lableContenPos` may be unsupported. Component is a sample rather than a reusable prop-forwarding API.
- **Flozio fit:** Could adjust a real numeric preference, but render the current value and use a supported label API.
- **Tags:** range slider, numeric state, single value, static layout.


## number-flow-trading

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Large USD price with adjacent rounded green/red percentage-difference pill and an icon; Shuffle button cycles three sample price/delta pairs. NumberFlow animates currency and percent. Motion lays out delta pill with .9s spring and rotates arrow between 0/-180? over .5s spring. `useCanAnimate` gates layout animation. Shuffle cycles indices modulo three.
- **Configuration and dependencies:** No general customization props; sample state/content are internal. Third-party animation/number libraries are listed in catalog.json.
- **Limits:** Uses fictional market snapshots; no real-time data. Static arrow points upward then rotates downward for negative delta; it is not a down icon. No explicit reduced-motion branch.
- **Flozio fit:** Number animation can communicate real changing Flozio metrics if those are measured; do not use fictional prices or imply trading functionality.
- **Tags:** animated price, percentage delta, spring layout, data cycling, mock finance.


## noise-effect

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Fixed-height bordered sample hero with gray/black gradients and fine grid; animated noise.gif overlays the scene. Range input at top-right adjusts noise opacity from .05 over 0?1. Controlled React state updates opacity continuously from range input; animation itself comes from background GIF if multi-frame.
- **Configuration and dependencies:** No general customization props; sample state/content are internal. Third-party animation/number libraries are listed in catalog.json.
- **Limits:** Label htmlFor contains a trailing space while input id does not match; generic fake heading; fixed 400/450px heights; confirm GIF frame behavior from source asset before describing actual motion.
- **Flozio fit:** Texture effect is not a product interaction for Flozio by default; slider could be useful only in a design-control tool, with accessible labeling fixed.
- **Tags:** noise texture, opacity slider, range input, fixed height, background asset.


## scroll-text

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Motion text component renders a chosen semantic element; default breaks text into words, optionally splits letters or animates as a line, with uppercase styling by default. Motion whileInView animates from blur(10px), opacity0 and ?100px axis offset toward clear/opaque/zero over .4s easeOut; parent staggers child variants by .1s. Direction up/down/left/right; custom variants and viewport amount/margin/once are accepted.
- **Configuration and dependencies:** Uses local React state and the dependency/source paths recorded in catalog.json; no public customization API beyond described props.
- **Limits:** File disables TypeScript checking; no reduced-motion branch; default viewport omits once (Motion default applies), meaning behavior may repeat as it leaves/re-enters view. Letter splitting breaks words for screen readers unless an accessible text alternative is added.
- **Flozio fit:** Use sparingly for one editorial heading when reveal supports hierarchy; provide reduced-motion static state and preserve an accessible full sentence.
- **Tags:** scroll reveal, word stagger, letter stagger, direction, blur transition, no reduced motion.


## text-scroll-animation

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A tall staged page with four oversized text reveals: whole-line centered, individual characters, right-entering words, and line-level animation. Uses shared scroll-text component with custom variants and direction/letterAnime/lineAnime; general component uses .4s easeOut and .1s child stagger with viewport amount .3.
- **Configuration and dependencies:** ['motion', '@motionone/utils']; exact source files and hashes are in catalog.json.
- **Limits:** Demo sections occupy 550px then 80vh; 7xl/8xl h1 may overflow phones. No reduced-motion branch; examples do not set once; split text may affect screen-reader reading.
- **Flozio fit:** Use one restrained heading reveal only when it supports hierarchy; provide reduced motion, uninterrupted accessible text and mobile-safe type.
- **Tags:** scroll text example, word reveal, letter reveal, direction variations.


## scroll-text-marquee

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Clipped single-line track with four repeated copies of a large text string, translated horizontally through a wrapped range. Motion useAnimationFrame increments a MotionValue from baseVelocity and frame delta. Optional scrollDependent changes direction from smoothed scroll velocity; delay timer gates start and cleans up.
- **Configuration and dependencies:** ['motion', '@motionone/utils']; exact source files and hashes are in catalog.json.
- **Limits:** Continuous RAF offscreen; no reduced-motion or visibility pause; repeated copies not aria-hidden. clasname prop is misspelled.
- **Flozio fit:** Continuous duplicated decorative text is a poor default for Flozio content; only consider short nonessential labels with pause/static alternative.
- **Tags:** text marquee, continuous RAF, scroll reactive direction, duplicate content.


## scroll-text-marquee-unidirectional

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two large marquee strips in a 500px demo area; one moves left and the other right after half-second delays. Two shared ScrollBaseAnimation instances at baseVelocity -3/+3; scrollDependent defaults false, so each moves continuously independent of page scroll.
- **Configuration and dependencies:** ['motion', '@motionone/utils']; exact source files and hashes are in catalog.json.
- **Limits:** No reduced-motion, viewport pause or duplicate suppression; utility runs RAF continuously.
- **Flozio fit:** Two simultaneous continuous tracks are likely distracting; consider only as a showcase reference with duplicate suppression and reduced motion.
- **Tags:** text marquee, opposite directions, continuous motion, delayed start.


## scroll-text-marquee-bidirectional

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Large responsive marquee with four speed presets, forward/reverse direction and optional scroll-linked speed/direction; container height configurable. Default velocity 3 and scrollDependent=true. Shared RAF adds smoothed scroll-velocity factor and flips direction by scroll sign. pauseOnScroll uses IntersectionObserver to stop while offscreen. Reads reduced-motion during render and sets velocity zero, without subscribing to changes.
- **Configuration and dependencies:** ['motion', '@motionone/utils']; exact source files and hashes are in catalog.json.
- **Limits:** Repeated string appears four times without aria-hidden; no static alternative or preference-change listener. pauseOnScroll actually pauses offscreen, not during scrolling.
- **Flozio fit:** Preset/scroll controls are a motion reference, but important Flozio copy needs duplicate suppression and live reduced-motion support.
- **Tags:** text marquee, preset speeds, scroll velocity, direction control, offscreen pause, reduced motion.


## randomized-text-effect

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Text starts as random lowercase letters/symbols, flickers through random strings for ~300ms at 50ms intervals, then resolves one character at a time every 80ms. Effect runs on mount and when text changes; no user trigger.
- **Configuration and dependencies:** ['motion', '@motionone/utils']; exact source files and hashes are in catalog.json.
- **Limits:** Initially empty, no stable accessible text/aria label, no reduced-motion option; timeout loops are not cancelled on unmount/text change and can overlap.
- **Flozio fit:** Avoid for key information; optional decorative microcopy only after cancellation, stable accessible text and reduced-motion path are added.
- **Tags:** randomized text, scramble, sequential reveal, timed effect.


## randomized-text-unveil

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Centered ?Production ready code? heading runs the shared randomized effect in a responsive fixed-height wrapper. Same ~300ms scramble at 50ms ticks then 80ms per-character reveal; mount-triggered.
- **Configuration and dependencies:** ['motion', '@motionone/utils']; exact source files and hashes are in catalog.json.
- **Limits:** Same accessibility/reduced-motion gaps; wrapper reserves 120px at md but has no cancellation/visibility handling. Composed demo, not a separate implementation.
- **Flozio fit:** Do not use for essential hero copy; scramble delays legibility unless stable accessible text is supplied.
- **Tags:** randomized text example, scramble reveal, heading, mount trigger.


## globe

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Centered square Cobe canvas constrained to 350px, rendering a shaded sphere against transparent host; default props use dark=1, 40k map samples, blue ocean tint and no markers. On mount createGlobe starts RAF, increments phi by .003 every frame and updates globe continuously; accepts className/theta/dark/scale/diffuse/mapSamples/mapBrightness/baseColor/markerColor/glowColor. Cleanup cancels last RAF and destroys globe.
- **Configuration and dependencies:** Earth className/theta/dark/scale/diffuse/mapSamples/mapBrightness/baseColor/markerColor/glowColor; cobe canvas.
- **Limits:** resize handler only updates a local width variable and never resizes Cobe dimensions; listener is not removed on unmount. Effect [] ignores changed props. Continuous GPU/RAF with no visibility/reduced-motion path; canvas has no accessible label/fallback.
- **Flozio fit:** Useful only for a deliberate data/geography visualization; current continuous rotation, mobile sizing and canvas accessibility need work before Flozio use.
- **Tags:** Cobe globe, canvas, continuous rotation, RAF, resize limitation, no reduced motion.


## card-globe

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark 500px-ish bordered card on black page with dot-grid surface, huge gradient ?DESIGN A MASTERPIECE? heading and the default rotating globe below. Composes shared Earth; all three.js globe options use defaults (dark globe and empty markers), continuously rotating via shared RAF.
- **Configuration and dependencies:** Composed from shared Earth with the noted options; cobe dependency.
- **Limits:** Demo copy and black full-screen wrapper are fixed; inherits shared globe?s broken resize handling, leaked resize listener, continuous animation, and lack of accessible canvas description/reduced motion.
- **Flozio fit:** Visual reference only; no Flozio map or network claim is represented by the empty-marker globe. Continuous animation should be justified and accessible.
- **Tags:** globe demo, dark card, rotating Cobe, dot grid, static headline.


## card-globe-white

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Light bordered 500px card with gray dotted background and dark-to-gray display heading; white/light Cobe sphere is enlarged and overlaps the lower card area. Composes same Earth with mapBrightness=6,dark=0, white base/glow, positioned absolute and oversized; same continuous phi update.
- **Configuration and dependencies:** Composed from shared Earth with the noted options; cobe dependency.
- **Limits:** Image-style crop/overflow intentionally cuts sphere; responsive offsets use CSS but canvas resize issue is inherited. Effect has no reduced-motion/visibility handling or accessible description.
- **Flozio fit:** Could inspire a restrained abstract visual, but not a real geographic/data display; fix sizing/accessibility and consider static mode.
- **Tags:** globe demo, light card, oversized canvas, rotating Cobe, overflow crop.


## img-ripple-effect

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Full-screen Three.js canvas with three large side-by-side image planes and a low-positioned ?Independent? title/copy overlay. Global mousemove maps cursor into scene coordinates; every >.1 move threshold reuses one of 100 brush planes. Each visible stamp rotates .025/frame, opacity multiplies by .95 and scale grows toward ~7.75. Two framebuffer passes render displacement and image textures; fragment shader turns displacement red channel into angle/direction and offsets image UV by up to .075.
- **Configuration and dependencies:** ['three', '@types/three', '@react-three/fiber', '@react-three/drei']; see catalog for all source files and hashes.
- **Limits:** Three image URLs `/picture1.jpeg`?`/picture3.jpeg` are referenced but absent from this pinned checkout; `/brush.png` exists. Effect tracks mouse only, not touch; RAF/FBO/GPU cost is high, stamps remain visible after alpha decays, no reduced-motion/pause, and TypeScript checking is disabled. Canvas lacks semantic fallback.
- **Flozio fit:** Not a direct product UI fit; could be a decorative image interaction only after missing assets are supplied and touch, reduced motion, GPU cost, and accessibility are addressed.
- **Tags:** image ripple, Three.js, WebGL shader, mouse trail, displacement FBO, missing image assets, no reduced motion.


## r3f-blob

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Single black deforming icosahedron centered on full-screen scene with animated noise overlay and environment reflections. Vertex shader displaces vertices along normals by 3D Perlin noise of position + 2*time; fragment shading varies with noise and vertical UV. useFrame sets time=.4*elapsed, lerps intensity toward .7 on hover/.5 off at .02, and lerps blob position toward normalized pointer at .1.
- **Configuration and dependencies:** ['three', '@types/three', '@react-three/fiber', '@react-three/drei']; see catalog for all source files and hashes.
- **Limits:** 20-subdivision icosahedron, continuous WebGL frame loop, no reduced-motion/visibility handling; hover is pointer-specific. Remote Poly Haven HDRI file is fetched. Demo renders the Blob environment, not an interactive semantic UI.
- **Flozio fit:** Could serve as an optional abstract background behind nonessential copy, but continuous GPU work and remote HDRI make it a poor default for Flozio product sections.
- **Tags:** 3D blob, Perlin shader, pointer follow, hover intensity, continuous WebGL, remote HDRI.


## mesh-shadergradient

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Full-viewport animated sphere shader with a three-color teal/orange/lavender palette and environment reflection/grain; canvas ignores pointer events. ShaderGradient animate=on with uSpeed .3, strength .3, density .8, frequency 5.5, amplitude 3.2; fixed sphere position/rotation/camera values. No user trigger; animation delegated to package.
- **Configuration and dependencies:** ['@shadergradient/react']; see catalog for all source files and hashes.
- **Limits:** No component props; full-screen fixed scene, no reduced-motion path and pointerEvents none. @shadergradient/react dependency and environment preset city are externally controlled by that package; GPU-heavy backdrop, no semantic fallback.
- **Flozio fit:** Only as a controlled decorative backdrop when performance and motion are intentional; do not place essential text in the canvas or imply data.
- **Tags:** shader gradient, animated sphere, WebGL, full viewport, noninteractive, no reduced motion.


## mesh-gradient-background3

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A full-screen WebGL scene with a single pink/coral organic icosahedron against a dark-to-transparent environment; no text or other controls. Vertex shader uses Perlin noise of position + 2*time to displace normals; fragment varies color and adds time-varying pixel noise. RAF updates time at .4*elapsed; intensity lerps toward .7 on hover and 1 otherwise; mesh position follows normalized pointer at .3 scale with .1 lerp.
- **Configuration and dependencies:** ['three', '@types/three', '@react-three/fiber', '@react-three/drei']; shader source and exact file hashes are recorded in catalog.json.
- **Limits:** Color prop exists but uniforms useMemo has empty deps, so changing color after mount is ignored. Continuous WebGL loop; no reduced-motion/visibility handling or accessible fallback; pointer follow only.
- **Flozio fit:** Only a decorative background after adding a static/reduced-motion path and ensuring foreground content remains accessible; not itself a Flozio feature.
- **Tags:** mesh gradient, deforming 3D blob, Perlin noise, pointer follow, hover intensity, continuous WebGL.


## mesh-gradient-background2

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Full-screen dark composition with centered white ?Mesh Gradient? title over an animated, noise-textured deforming sphere. Shader combines two noise layers plus turbulence; u_noiseScale oscillates with sin(time*.1), while RAF updates time and follows pointer at .4 scale/.1 lerp. Intensity target remains .4 both on/off hover despite hover callbacks. Postprocessing adds additive grain/noise; OrbitControls is commented out.
- **Configuration and dependencies:** ['three', '@types/three', '@react-three/fiber', '@react-three/drei']; shader source and exact file hashes are recorded in catalog.json.
- **Limits:** No props and no reduced-motion/visibility pause. @ts-nocheck; imports Bloom/N8AO/ToneMapping unused. Continuous GPU scene; title is sample text.
- **Flozio fit:** Visual reference for an abstract shader background; GPU cost and continuous movement make it unsuitable as a default product surface.
- **Tags:** mesh gradient, 3D shader, multi-noise turbulence, pointer follow, postprocessing grain, no reduced motion.


## mesh-gradient-background

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Full-screen bright green scene with large white ?It?s Lemon?s Time? copy, animated green blob, studio/city reflection, directional/spot lights and grain. Single Perlin displacement shader; RAF updates time, intensity lerps to .3 on hover/.5 off, pointer-follow target scales .5 with .05 interpolation. OrbitControls is active, so camera can be dragged/orbited; additive Noise postprocessing.
- **Configuration and dependencies:** ['three', '@types/three', '@react-three/fiber', '@react-three/drei']; shader source and exact file hashes are recorded in catalog.json.
- **Limits:** No reduced-motion/visibility pause; @ts-nocheck, unused Bloom/N8AO/ToneMapping/useEnvironment imports; fixed sample copy/color. OrbitControls and pointer-follow compete for pointer input; continuous GPU rendering.
- **Flozio fit:** Could be an optional immersive hero experiment, but fixed playful copy and camera drag do not map directly to Flozio; keep a static fallback.
- **Tags:** mesh gradient, 3D shader, pointer follow, hover response, orbit drag, postprocessing grain, continuous WebGL.


## animated-logo-footer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Editorial footer with newsletter field, sitemap/social columns and oversized seven-letter SVG wordmark spanning a ruled row. useInView on SVG ref switches paths from y=200 to y=0; spring stiffness100/damping12/duration.4, staggered by .03s per letter. Submit handler prevents default, reads email, then resets form and toggles popup state for 2s, but network send and entire Toast markup are commented out.
- **Configuration and dependencies:** ['motion']; exact source files/hashes are in catalog.json.
- **Limits:** Newsletter is not actually sent and success popup is not rendered; email field has placeholder but no label/required; submit handler logs event, calls preventDefault twice, and timeout has no cleanup. Hard-coded NextCodez routes/social proof/copyright; no reduced motion.
- **Flozio fit:** The SVG reveal is a useful restrained footer motion reference, but do not use the dead newsletter submission or vendor links; wire a real subscription and reduced-motion static wordmark.
- **Tags:** footer, SVG wordmark reveal, staggered spring, newsletter form, inert submission.


## hover-footer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Rounded bordered footer with blue top panel, brand/copy and two social-link tiles; at lg a huge ?UI-LAYOUT? word sits low in footer. Large text?s radial text gradient follows global mouse coordinates via window mousemove in AnimatedText; pointer position is converted to element-relative CSS variables, while globals.css clips gradient into glyphs.
- **Configuration and dependencies:** ['motion']; exact source files/hashes are in catalog.json.
- **Limits:** Effect reacts to mouse anywhere and may update React state on every mouse event; no touch-specific position, reduced-motion concern is low but color center depends on cursor. Social icon links lack accessible names; branded copy/links refer to UI Layouts, not Flozio.
- **Flozio fit:** Cursor-gradient text could accent a low-priority footer label; avoid as an essential interaction and use Flozio-owned copy/routes with appropriate mobile behavior.
- **Tags:** footer, cursor-follow text, radial text gradient, social tiles, desktop-only.


## responsive-header

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Top-opening full-width Vaul drawer primitive for responsive navigation; consumers supply trigger and children. Desktop mode disables swipe dismissal and shows caller-provided content, mobile is dismissible with overlay. Controlled or internal open state; matchMedia 768px listener updates desktop mode and is cleaned up. Vaul Root manages open/close and motion; trigger is render-prop child; overlay click closes.
- **Configuration and dependencies:** ['motion', 'lucide-react']; exact source files/hashes are in catalog.json.
- **Limits:** `console.log(drawerBtn)` runs on render; unused context hook/imports; desktop dismissible=false requires explicit close inside children; primitive itself does not provide responsive header content. Motion dependency declared but not imported in this source.
- **Flozio fit:** Useful responsive drawer primitive if Flozio needs a top sheet; add explicit desktop close and accessible trigger, and keep routes truthful.
- **Tags:** responsive drawer, controlled state, Vaul, top sheet, matchMedia.


## responsive-header-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Example header with ?Logo? and menu trigger; opening a top drawer shows Home/Components/Layouts/Templates/Open Source links, desktop close button and three gradient preview tiles. Example controls HeaderDrawer via React state; useMediaQuery switches drawer contents at 768px. Link underlines animate over 300ms; Vaul handles drawer motion and overlay.
- **Configuration and dependencies:** ['motion']; exact source files/hashes are in catalog.json.
- **Limits:** Trigger button has no aria-label; links are site-specific UI Layouts routes. Custom desktop dismissible=false requires X. The example is fixed content, not a general Header component.
- **Flozio fit:** Possible navigation shell reference; replace every sample destination and improve trigger labeling.
- **Tags:** responsive header example, top drawer, mobile menu, animated underline, desktop close.


## boxgrid

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Static 12-column/10-row collage of nine UI Layouts preview images arranged as three staggered vertical bands. No animation or interaction; images come from local Preview asset map and next/image.
- **Configuration and dependencies:** ['motion']; exact source files/hashes are in catalog.json.
- **Limits:** Imported state/types unused; empty alt text means the collage is decorative; dimensions depend on asset map and host width.
- **Flozio fit:** Useful static collage for actual product previews or portfolio work, but only with approved assets and meaningful alt strategy.
- **Tags:** image collage, static grid, preview thumbnails, decorative.


## conditionGrid

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four portfolio image tiles in a 12-column asymmetric layout (5/7 then 7/5 at sm), with black project labels and circular arrow badges. Each Motion article enters from y=50/opacity0 to y=0/opacity1 when in view; viewport once=false allows repeat on re-entry. No hover/click handler.
- **Configuration and dependencies:** ['motion']; exact source files/hashes are in catalog.json.
- **Limits:** Cards are not links despite arrows; generic alt=image and sample names/blurbs; remote Unsplash URLs. React map wraps each keyed article in an unkeyed fragment.
- **Flozio fit:** Good asymmetric portfolio arrangement for real Flozio projects; make cards actual links if arrows imply navigation and provide descriptive alt text.
- **Tags:** portfolio grid, asymmetric columns, scroll reveal, repeat on view, remote images.


## normalGrid

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four portfolio cards in one masonry-like CSS columns flow at mobile and two columns at lg; each image has a black label and circular arrow badge. Motion articles enter from y=50/opacity0 to y=0/opacity1 as they enter view; once=false means re-entry repeats.
- **Configuration and dependencies:** ['motion']; exact source files/hashes are in catalog.json.
- **Limits:** Cards are not links; generic alt=image, sample projects and remote Unsplash images. Map wraps each keyed article in unkeyed fragment; columns flow order may not be row-wise.
- **Flozio fit:** Useful simpler column portfolio layout for genuine work; provide card destinations and meaningful image text alternatives.
- **Tags:** portfolio grid, CSS columns, scroll reveal, repeat on view, remote images.


## buyme-acoffee

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A fixed 384px square dark donation tile links directly to UI Layouts' Buy Me a Coffee page in a new tab. Its very large embedded SVG is a repeated field of cup/steam shapes; on hover the SVG scales from 2x to 0.5x, fades out over 300ms, and removes its 200ms initial delay. The anchor and SVG fill the composition; there is no dynamic payment integration.
- **Configuration and dependencies:** Three optional class props (container `classname`, `iconClassName`, `textSvgClassName`); `cn` helper. The embedded SVG accounts for 236KB of JSX; `motion` is declared in registry metadata but not imported or used.; source paths and hashes are recorded in catalog.json.
- **Limits:** Destination and branding are hard-coded to UI Layouts; it is a donation link, not a Flozio billing control. The focusable anchor has no explicit accessible name beyond SVG, and the hover-only visual transition has no focus equivalent or reduced-motion path.
- **Flozio fit:** Only a branded external support tile makes sense as an optional footer link; replace brand/destination, provide visible text and focus behavior, and avoid implying Flozio donations without an actual program.
- **Tags:** donation CTA, external link, embedded SVG pattern field, hover scale fade, no motion dependency.


## stripecard

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Stripe-inspired company-formation card with a shallow logo block, headline and body below a 320px image frame. Hover contracts the image frame to 288px, reveals a blue overlay, shifts the inset image down and adds a border accent; the lower `Learn about Atlas` link rises/fades in. The content promotes forming a legal entity and payments.
- **Configuration and dependencies:** No public props; fixed copy and image `/og.jpg`; `motion` metadata is unused. Imports React/useState and several icons unused.; source paths and hashes are recorded in catalog.json.
- **Limits:** Root is a noninteractive div; CTA href is `#`. Utility class `w-[90%]]` is malformed. Sample shoe image conflicts with the company incorporation copy. Hover-only CTA has no keyboard equivalent.
- **Flozio fit:** Could inform a product capability card with image-to-details reveal, but replace unrelated sample content and implement an actual link or button with focus behavior.
- **Tags:** feature card, image contraction, blue overlay, CTA reveal, dead anchor, content mismatch.


## creative-hover-card

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three dark security/chat feature cards use hover to recolor their pill badges and backgrounds, swap the heading, lift paired screenshots 8px and crossfade to alternate UI images. The examples are password visibility, identity verification, and chat; transitions range roughly 300?500ms. Cards are layout containers rather than navigational controls.
- **Configuration and dependencies:** No public props; fixed text, images and colors; uses Next Image and Tailwind group-hover only; registry declares `motion` but source does not use it.; source paths and hashes are recorded in catalog.json.
- **Limits:** Cards and image swaps are not interactive controls despite the hover affordance; replacement headings can change the meaning on hover and are not state-announced. Decorative alt strings are generic; screenshot files must be present. One parent pseudo-element class is misspelled `bbefore:bg...`.
- **Flozio fit:** Useful as a before/after feature storytelling pattern for a real Flozio workflow. Use actual approved interface captures, preserve the full message without hover, and make any meaningful toggle accessible.
- **Tags:** feature comparison, screenshot crossfade, hover text swap, security UX, three cards, no control semantics.


## stripecard2

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Fixed 400px square editorial image card with a green vertical gradient overlay. The image scales from 1.05 to 1 on hover while the bottom article rises from -40px into view; its `Read Story` link fades and translates into place over 300ms.
- **Configuration and dependencies:** No props; fixed remote Unsplash image and sample mountain headline; Next Image and lucide icon; no JS motion library use.; source paths and hashes are recorded in catalog.json.
- **Limits:** Root is a div and link destination is `#`; link appears only on hover, with no focus styling. Fixed 400px width can overflow narrow containers; image alt is generic `shoes` despite mountain-story copy.
- **Flozio fit:** Useful editorial article-card reveal if implemented responsively and the whole interaction works on keyboard/focus. Replace placeholder link/copy/image and use accurate alt text.
- **Tags:** editorial card, green overlay, image scale, rising caption, hover-only CTA, fixed width.


## hovercard1

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Project image tile with bottom caption `Distrokings` and circular dark arrow action. Hover scales the image from 1.05 to 1 and widens the 48px arrow button to 96px to reveal `Visit` while the arrow remains aligned on the right.
- **Configuration and dependencies:** No props; fixed remote Unsplash image/title; lucide MoveUpRight. React/useState imported but unused.; source paths and hashes are recorded in catalog.json.
- **Limits:** Visit button has no handler or href, and accessible name is absent; image alt is generic. Hover expansion has no focus-visible counterpart; card height is content-dependent.
- **Flozio fit:** Good compact portfolio-card action treatment when connected to a genuine destination; add an accessible label, href and keyboard-visible expansion.
- **Tags:** portfolio tile, expanding action, project link pattern, image scale, inert button.


## hovercard2

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Fixed 400?430 profile card. Portrait grows from 350px to 410px on hover, loses grayscale and scale, while the name/role panel translates upward 80px and a second role-labeled button rises from below the card. The button is visually redundant with the role already shown.
- **Configuration and dependencies:** No props; fixed `/naymur.png` image and identity; lucide imports and React/useState are unused.; source paths and hashes are recorded in catalog.json.
- **Limits:** Image alt says `shoes` for a portrait. Button has no action; fixed width and height; hover-only detail with no keyboard equivalent. Duplicate role content adds no clear purpose.
- **Flozio fit:** The portrait/color reveal can inspire a team profile, but remove the inert duplicate button and use accurate person-specific alternative text and responsive dimensions.
- **Tags:** team profile, grayscale reveal, portrait expansion, text translate, redundant inert button.


## hovercard3

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Fixed 400?450 portrait card. A full-card coral panel fades in on hover; its `Who We are` heading, paragraph and black `Learn More` button rise from 40px. The bottom name/role strip fades and slips below the card; image scales down slightly.
- **Configuration and dependencies:** No props; fixed remote Unsplash image and sample copy; lucide ChevronsRight imported; React state and Heart unused.; source paths and hashes are recorded in catalog.json.
- **Limits:** Learn More button has no handler. Generic `shoes` alt is wrong for the portrait. The overlay and copy are hover-only and no focus-visible equivalent exists; placeholder lorem ipsum and fixed dimensions.
- **Flozio fit:** Useful overlay profile/story card structure, with real person or team copy and a true destination. Ensure equivalent content/action is reachable on touch and keyboard.
- **Tags:** profile story, coral overlay, rising content, hidden caption, inert button, fixed dimensions.


## hovercard4

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Responsive-width editorial article card with large image, date and headline. Hover scales the image from 1.05 to 1; the `Read Story` link is always visible and swaps its ChevronRight icon for ChevronsRight with a short opacity/vertical transition. Copy concerns UI/UX practice.
- **Configuration and dependencies:** No props; fixed remote Unsplash image and date/copy; lucide icons. Several icon/state imports unused.; source paths and hashes are recorded in catalog.json.
- **Limits:** Link href is `#`; image alt is generic `shoes`; date uses fixed nonlocalized `9 des 2023`. It is a presentational div around a dead link; card image height utility and fixed copy are demo content.
- **Flozio fit:** Low-motion editorial card pattern suitable for a real article or product insight if the destination, date formatting and descriptive alt text are supplied.
- **Tags:** editorial card, icon swap, image scale, persistent CTA, dead anchor, date.


## productcard1

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Compact 300px Nike shoe card. Four swatches from shared `CardArr` statefully replace image/color; heart toggles filled red and springs to 1.2 scale. Shows fixed $39, placeholder copy and inert Add to cart.
- **Configuration and dependencies:** `CardArr` has four hard-coded remote image/color pairs; `motion/react`, `lucide-react`, Next Image. No props.; hashes and source paths are in catalog.json.
- **Limits:** Heart button has no accessible label/pressed state; swatches lack labels; Add to cart has no handler. Lorem ipsum, fixed product/price and inaccurate generic alt. Fixed 300px width.
- **Flozio fit:** Useful baseline product card only after wiring inventory/cart, adding named color selection and favorite state, and replacing demo data with approved product content.
- **Tags:** commerce card, color swatches, favorite spring, fixed sample price, inert cart.


## productcard2

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** 350px product card adds an image transition between the shared four color variants, Radix size select, favorite spring and cart button. Inactive images clip down to zero-height polygon; selected image returns to full rectangle. Size options are L/S/M/XL with body-length labels.
- **Configuration and dependencies:** `CardArr`; Radix Select; motion/react; lucide icons; local `cn` and SelectItem wrapper. Default image/color is CardArr[1]. No props.; hashes and source paths are in catalog.json.
- **Limits:** Select trigger is aria-labeled `Food`, unrelated to shoe size; labels/values conflict (L length says 65?68, S says 68?71); size and cart don't affect state or submit. Favorite lacks accessible name/pressed state; swatches unlabeled; generic shoe alts; fixed width.
- **Flozio fit:** Strong reference for combining selectable color and size controls with gallery transition, but only after correcting option data, names, labels, and wiring the cart.
- **Tags:** commerce card, color image reveal, Radix size menu, favorite spring, invalid option labeling.


## productcard3

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** 350px card with a looping Embla carousel of the four shared shoe images, bottom dot indicators, spring favorite and fixed product/price/copy plus cart button. Dots select slides; carousel options set `loop:true`.
- **Configuration and dependencies:** Shared `CardArr`; local Carousel/Slider/SliderDotButton based on Embla and `EmblaOptionsType`; motion/react; lucide; Next Image. No props.; hashes and source paths are in catalog.json.
- **Limits:** Cart button is inert; favorite lacks accessible name/pressed state; all images have generic shoe alt; fixed $39/lorem content. Local carousel implementation/dependencies are required, beyond registry item file.
- **Flozio fit:** Useful compact gallery pattern when product images are meaningful and carousel controls expose current slide accessibly; implement real cart and approved product data.
- **Tags:** commerce card, looping image carousel, pagination dots, favorite spring, inert cart.


## productcard4

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Minimal 350px bordered product card with a static remote shoe image, favorite button that fills and springs to 1.2, price and full-width add-cart button whose border/background changes on hover.
- **Configuration and dependencies:** Remote Unsplash image; motion/react and lucide Heart. No props; no shared variant state.; hashes and source paths are in catalog.json.
- **Limits:** Favorite has no accessible label/pressed state; cart is inert. Alt says shoes, while sample price/copy are placeholders; static 350px layout.
- **Flozio fit:** Useful restrained product-card baseline. Preserve the simple action hierarchy but connect stateful controls and supply truthful product details.
- **Tags:** commerce card, simple favorite spring, border CTA hover, static image, inert cart.


## productcard5

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** 350px sneaker card with spring favorite, four clickable sizes (7, 7.5, 8, 8.5), selected-size fill, price and cart action. Size chips scale 1.1 on hover and .9 on tap; clicking a selected size clears it.
- **Configuration and dependencies:** Hard-coded `sizes`; motion/react and lucide; Next Image. No props.; hashes and source paths are in catalog.json.
- **Limits:** Sizes are clickable `motion.span`, not keyboard controls; selected state is visual only and not announced. Favorite lacks accessible label/pressed state; no size is required before inert add-to-cart. Placeholder price/copy and generic alt.
- **Flozio fit:** Useful size-selection visual pattern, but convert chips to radio/button semantics, expose selected state, validate selection, and connect checkout/cart.
- **Tags:** commerce card, selectable sizes, hover/tap scale, favorite spring, nonsemantic size controls.


## productcard6

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Layered 350px sneaker card with two offset backing cards/shadows, bookmark toggle that fills and springs, four swatches that crossfade image via polygon clip-path, fixed $39 and cart icon button.
- **Configuration and dependencies:** Shared `CardArr`; motion/react; lucide Bookmark/ShoppingCart; Next Image. Four fixed remote image/color options. No props.; hashes and source paths are in catalog.json.
- **Limits:** Bookmark/cart buttons have no labels or handlers beyond local bookmark toggle; cart icon has no text. Swatches unlabeled; generic image alt; placeholder product/price; fixed width. The stacked-card backing layers are decorative.
- **Flozio fit:** Useful for a small catalog tile where a stacked paper treatment and color-to-image switch support the product story; wire actions and accessible variant labels.
- **Tags:** commerce card, layered card, color image reveal, bookmark spring, unlabeled icon actions.


## creative-clippath

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A three-column media gallery uses three bespoke embedded SVG objectBoundingBox shapes: an irregular squiggle, angular notch/rectangle and asymmetric abstract contour. Image/video fills are cropped inside each figure and scale 1?1.05 over 300ms on hover; center item is a muted autoplaying looping video.
- **Configuration and dependencies:** Three inline SVG clipPath definitions and remote Unsplash/Pexels media; no JS library or props.; hashes and paths are in catalog.json.
- **Limits:** Fixed three-column grid with 32px gaps; no responsive grid class. Video autoplays with no reduced-motion/pause path or poster. Images have placeholder `Description` alt; SVG IDs are global fixed names and can collide if multiple instances render.
- **Flozio fit:** Useful visual art-direction reference for a media/editorial section, using responsive layout, unique IDs, descriptive image alternatives, and paused/reduced-motion video.
- **Tags:** SVG clipping, irregular gallery, image scale hover, autoplay loop video, fixed IDs.


## corporate-clippath

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three portrait images in a three-column gallery, each clipped to a separate clean corporate geometry: a rounded header/tab shape, clipped-corner document tile, and notched-corner panel. Hover scales image 1?1.05 over 300ms.
- **Configuration and dependencies:** Three inline SVG paths in `clipPathUnits=objectBoundingBox`; remote Unsplash images; no JS or props.; hashes and paths are in catalog.json.
- **Limits:** Fixed three-column layout; all image alts are empty (decorative only if surrounding context supports it). Fixed SVG clip IDs can collide across multiple instances; no keyboard interaction because this is purely visual.
- **Flozio fit:** Good restrained team/customer portrait treatment or editorial gallery, provided the clip shapes are kept behind real content and layout adapts to mobile.
- **Tags:** corporate SVG masks, portrait grid, clipped corners, hover scale, static.


## symbolic-clippath

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Six image tiles use separate symbolic/geometric silhouettes (including drops, split forms and badge-like panels). Each sits in a colored-gradient frame with 32px padding that contracts to 16px on hover while its clipped square image scales to 1.1. A seventh wide image uses an inverted SVG cutout shape.
- **Configuration and dependencies:** Six embedded SVG clip paths plus a second inline SVG mask; remote Unsplash images; no JS or props.; hashes and paths are in catalog.json.
- **Limits:** All image alts are empty, suitable only if treated as decorative. Fixed 3-column layout and fixed IDs; hover padding/scale lacks focus relevance; no reduced-motion needed for most static use.
- **Flozio fit:** Useful decorative visual system for a one-off campaign/portfolio gallery, not content cards that must convey information through shape alone.
- **Tags:** symbolic SVG masks, six shape variants, gradient frame, hover zoom, inverted mask.


## creative-mask-clippath

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Nine-image gallery clipped into varied bespoke organic/geometric shapes, plus a wide image with an inverted lower cutout. Shape set includes stepped, rounded/arched, irregular and speech-like silhouettes. Hover scales the images; outer cards with group class contract padding 8?4. Main shapes are embedded objectBoundingBox SVG paths.
- **Configuration and dependencies:** Nine embedded SVG paths plus inline SVG `<image>` mask; remote Unsplash media; no JS/props.; hashes and paths are in catalog.json.
- **Limits:** All images have empty alt; fixed three-column gallery and globally named SVG IDs. Shape is static; hover scaling has no focus counterpart. The SVG image href uses legacy `xlinkHref`.
- **Flozio fit:** Useful art-directed collage or campaign gallery when image semantics are either decorative or separately described; adapt columns and unique SVG identifiers.
- **Tags:** creative masks, nine-shape gallery, inverted cutout, hover zoom, embedded SVG.


## watersplash-clippath

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two square-ish images clipped into detailed water-splash silhouettes using two large inline SVG paths; the gallery uses two columns. The image media is otherwise static; only a 300ms hover scale to 1.1 adds movement.
- **Configuration and dependencies:** Two embedded objectBoundingBox splash paths and one inverted path; remote Unsplash images; no JS/props.; hashes and paths are in catalog.json.
- **Limits:** Empty image alts; large complex path data; fixed IDs can collide across instances. No reduced-motion needed for static shapes; hover zoom is decorative.
- **Flozio fit:** Strong single-image campaign mask reference; keep splash shape ornamental and ensure mobile dimensions remain practical.
- **Tags:** water splash clip path, two variants, static shape, hover zoom, SVG.


## creative-imagemasking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Single wide photo crop within a tomato-backed section at aspect ratio 1213:667, masked by an inline data-URI SVG shape with multiple irregular scalloped/cutout edges. Photo scales to 1.05 on hover.
- **Configuration and dependencies:** Embedded SVG data URI assigned to standard and WebKit mask-image; remote Unsplash image; no JS or props.; hashes and paths are in catalog.json.
- **Limits:** Image alt is empty. Vendor mask property is duplicated for WebKit; mask behavior is browser-dependent. The photo box and hover scale may clip at max-height; no reduced-motion treatment.
- **Flozio fit:** Useful expressive hero/photo mask idea where the photo is decorative or has separate accessible description; use a tested responsive aspect ratio.
- **Tags:** CSS SVG mask, wide hero, scalloped edges, image hover zoom, WebKit prefix.


## animal-imagemasking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two square images are shaped by local cat and panda silhouette SVG masks, centered and contained. No animation or interaction.
- **Configuration and dependencies:** Local `/cat.svg` and `/panda.svg` masks are present in pinned public assets; remote Unsplash photos; no JS/props.; hashes and paths are in catalog.json.
- **Limits:** Both images have empty alt; mask asset loading and shape meaning are not exposed to assistive tech. Static two-column grid may be narrow on small widths; masking support varies.
- **Flozio fit:** Could support playful themed imagery for an appropriate Flozio campaign, but the animal silhouettes are brand-specific and not suitable for core workflow UI.
- **Tags:** animal silhouette mask, local SVG assets, static image, two-up gallery.


## watersplash-imagemasking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Single full-width figure sized to 80vh with a photo masked by local `/splash.svg` at cover size, centered and nonrepeating. Static shape with no interaction.
- **Configuration and dependencies:** Local `/splash.svg` exists in pinned assets; remote Unsplash background image; standard CSS mask-image.; hashes and paths are in catalog.json.
- **Limits:** Empty alt; fixed 80vh can dominate a small viewport; no fallback if SVG mask fails and mask compatibility can vary. Source uses `aspect-square` inside 80vh figure, competing sizing cues.
- **Flozio fit:** A single campaign feature image can use the splash silhouette, with responsive height, image alternative and non-mask fallback.
- **Tags:** CSS splash mask, local SVG asset, full-height image, static.


## center-imagemasking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A single 80vh photo crop is revealed through a centered local `/splash-center.svg` silhouette with `mask-size:contain`; no motion or controls.
- **Configuration and dependencies:** Local `/splash-center.svg` exists; remote Unsplash image and standard CSS mask-image.; hashes and paths are in catalog.json.
- **Limits:** Empty alt; fixed 80vh sizing; mask may leave large blank margins and can fail in unsupported contexts; no fallback.
- **Flozio fit:** A decorative central reveal for a campaign panel, not for essential product data; add responsive height and fallback image.
- **Tags:** centered splash mask, local SVG, static photo, decorative.


## fixedbg-imagemasking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A 70vh figure paints a remote image as a fixed, cover-sized background and applies the centered `/splash-center.svg` mask. Static viewport-parallax feel comes from `bg-fixed`; no JS.
- **Configuration and dependencies:** Local SVG mask, remote Unsplash CSS background; Tailwind `bg-fixed` plus CSS mask-image.; hashes and paths are in catalog.json.
- **Limits:** No textual alternative because image is a CSS background; `background-attachment:fixed` support/behavior is inconsistent on mobile and can be costly. Empty figure has no content or fallback if mask unsupported.
- **Flozio fit:** Only consider for nonessential desktop campaign art, with a mobile static fallback and meaningful nearby text.
- **Tags:** fixed background, center splash mask, CSS-only, mobile attachment limitation.


## creative-videomasking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Wide autoplaying muted looping Pexels video occupies a 1213:667 section clipped by the same inline SVG mask as the creative image variant. Video is cropped and capped at 24rem high.
- **Configuration and dependencies:** Embedded SVG data URI assigned to standard/WebKit mask-image; remote Pexels MP4; no JS/props.; hashes and paths are in catalog.json.
- **Limits:** Autoplay loop lacks poster, controls, visibility pause and reduced-motion handling; no accessible text/transcript; mobile data/battery cost. Browser support for mask and remote video can vary.
- **Flozio fit:** Only as optional ambient campaign media, with poster/static reduced-motion fallback, content alternative, and careful mobile data behavior.
- **Tags:** masked video, autoplay muted loop, inline SVG mask, ambient hero, no reduced motion.


## splashwater-videomasking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Muted autoplaying loop video sits in a figure and is clipped with local `/splash-center.svg` using contained centered mask; fills width and is capped at 34rem. No other interaction.
- **Configuration and dependencies:** Local SVG mask exists; remote Pexels MP4; standard CSS mask-image; no JS/props.; hashes and paths are in catalog.json.
- **Limits:** No poster, controls, reduced-motion or visibility pause; video has no text alternative. Mask can fail on some environments; `max-h-136` utility may depend on Tailwind version/config.
- **Flozio fit:** Use only for ambient nonessential content with poster, static fallback and user-sensitive motion/data handling.
- **Tags:** masked video, local splash mask, autoplay loop, static shape, no motion controls.


## textoverlay-videomasking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A wide video surface is placed under an SVG mask with the word `UI-LAYOUT` as the cutout, creating moving video visible through brand lettering against black. It uses a 285?80 SVG viewBox and a muted autoplaying looping Pexels video.
- **Configuration and dependencies:** Inline SVG mask and remote Pexels MP4; no props or JS motion.; hashes and source paths are recorded in catalog.json.
- **Limits:** Mask id is a generic global `mask`, so multiple instances can collide. Mask's rectangle dimensions use literal height `100` while width is 100%, and video itself is only 80% width; potential geometry mismatch. No poster, controls, pause, reduced-motion or accessible alternative; hard-coded vendor wordmark.
- **Flozio fit:** A strong optional brand-reveal effect for an approved Flozio identity moment, with unique mask IDs, corrected dimensions and static/poster path for reduced motion.
- **Tags:** SVG text mask, video wordmark reveal, ambient autoplay, generic mask ID.


## hexagon-videomasking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Muted looping Pexels video clipped to a centered local hexagon SVG with contained sizing; static hexagonal silhouette with no other motion.
- **Configuration and dependencies:** Local `/hexagon.svg` exists; remote Pexels MP4; CSS mask-image.; hashes and source paths are recorded in catalog.json.
- **Limits:** Autoplay loop has no poster/controls/reduced-motion/pause. Mask support varies; no alt/transcript; object sizing and `aspect-square` depend on host width.
- **Flozio fit:** Could be a small decorative media accent, with reduced-motion still image and a stable fallback.
- **Tags:** hexagon video mask, local SVG, autoplay loop, decorative video.


## hexagon2-videomasking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Same implementation and video as hexagon-videomasking but uses the alternate local `/hexagon2.svg` silhouette, giving a second hexagon cut profile; static centered contain mask.
- **Configuration and dependencies:** Local `/hexagon2.svg` exists; same remote Pexels MP4 and CSS properties as `hexagon-videomasking`.; hashes and source paths are recorded in catalog.json.
- **Limits:** Same autoplay, accessibility, fallback and sizing limitations as the first hexagon variant; shape is its only meaningful flavor change.
- **Flozio fit:** Compare with the first hexagon silhouette and choose one only if it supports real campaign imagery; provide static alternative and avoid redundant duplicated media.
- **Tags:** alternate hexagon video mask, local SVG, variant comparison, autoplay loop.


## progressive-carousel

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Composable progressive story carousel: one `SliderWrapper` is active at a time and crossfades through Motion; a requestAnimationFrame progress bar fills over `duration` (default 5000ms), then cycles to the next child value. Clicking another button fast-forwards its progress over `fastDuration` (400ms), then switches content. Vertical flag changes bar dimension axis.
- **Configuration and dependencies:** Props: children, duration, fastDuration, vertical, required activeSlider, className; subcomponents SliderContent/Wrapper/BtnGroup/Btn. Depends on motion/react and local cn. Does not use Embla.; hashes and source paths are recorded in catalog.json.
- **Limits:** `activeSlider` only initializes state and later prop changes are ignored. `SliderBtn` is a button but lacks aria-current/selected semantics and progressbar min/max/text. RAF progress updates React each frame; no visibility pause/reduced motion. Child discovery uses exact component type and requires direct SliderContent children with SliderWrapper values. Fast-forward progress calculation uses wall elapsed and progress state in closure; potential timing discontinuity. No timer cleanup issue beyond current RAF cancellation.
- **Flozio fit:** Useful for a genuine short sequence or featured workflow showcase, but only with pause controls, accessible current/progress state, reduced-motion behavior, stable controlled-state semantics and verified timer logic.
- **Tags:** progress carousel, timed rotation, fast-forward on select, crossfade, RAF, no pause control.


## horizontal-progressive-carousel

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Horizontal story carousel with large landscape image and four translucent caption buttons overlaid in a two-column/mobile then four-column grid at bottom. Defaults to the `bridge` slide; title, description and progress fill update as four stories cycle; manual selection fast-forwards to chosen item.
- **Configuration and dependencies:** Uses shared ProgressSlider primitive with duration 5000ms/fast 400ms, vertical=false, initial `bridge`; Next Image and remote Unsplash assets. Each button child is label/description.; hashes and source paths are recorded in catalog.json.
- **Limits:** One item description is city-night copy paired with a forest/bridge-looking supplied image and image descriptions are narrative text rather than concise alt. No pause control; primitive lacks aria-current/progress bounds/reduced motion. Caption overlay may cover image; sample content only.
- **Flozio fit:** Strong guided-storytelling layout for one genuine Flozio process sequence; add pause, keyboard/announcement state, and product-owned screenshots/copy.
- **Tags:** horizontal story carousel, bottom overlay selectors, timed progress, image narration.


## vertical-progressive-carousel

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Progressive carousel with a 500px-tall image and adjacent selector column on screens at least 640px; at smaller widths buttons switch to a two-column bottom overlay and direction is horizontal. The data has four stories, but `activeSlider='bbridge'` does not match the `bridge` key, so no slide wrapper initially renders. `useMediaQuery('(min-width: 640px)')` sets vertical true on desktop.
- **Configuration and dependencies:** Shared primitive duration 4000ms and fastDuration 300ms; motion and local media query; Next Image; useMediaQuery and several imports unused. Initial active key is typo `bbridge`.; hashes and source paths are recorded in catalog.json.
- **Limits:** Critical initial-key mismatch blanks carousel content until selection/timed state finds valid item; no pause or reduced motion; generic sample descriptions and likely incorrect mobile media orientation due min-width hook. Imported Home, imgPreview, AnimatePresence, motion, refs/states unused.
- **Flozio fit:** The vertical/horizontal adaptive pattern may fit a real multi-step Flozio workflow, but fix initial key and breakpoint semantics first, then provide accessible state and pause/reduced-motion support.
- **Tags:** responsive carousel, vertical selector rail, mobile bottom grid, 4s autoplay, broken initial key.


## image-hover-accordion

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Five-image horizontal gallery: selected image expands to 450px while inactive images collapse to 50px; default selection is index 2. Hover or click changes selection; title and description appear as staggered spring content over a bottom gradient; press scales tile to .95.
- **Configuration and dependencies:** No props at wrapper level; exported item data has title/description/tags/url and Gallery accepts items/index/setIndex; Motion AnimatePresence and remote Unsplash images.; hashes and paths are in catalog.json.
- **Limits:** Tiles are clickable divs, not buttons; no keyboard selection or selected announcement. On narrow viewports five fixed-width tiles total over 600px and can overflow. Hover-only content and no reduced-motion. Image has no alt. Tags are unused.
- **Flozio fit:** Useful media-led selector for a handful of real workflows or case studies, but make panels keyboard accessible, responsive and usable without hover; include concise image alternatives.
- **Tags:** image accordion, width expansion, hover and click, staggered content, fixed widths.


## tailwind-image-accordion

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three profile panels form an image accordion. On medium+ screens the hovered/focused card stays wide and sibling cards narrow to 20%; title/role fades and rises after delay with a bottom gradient. Below medium breakpoint it stacks vertically. Focus-within styles attempt to support keyboard navigation.
- **Configuration and dependencies:** Three hard-coded local profile images `/adrian.png`, `/flualy.jpg`, `/naymur.png`; CSS/Tailwind group selectors only; no motion library or props.; hashes and paths are in catalog.json.
- **Limits:** Each card is an anchor to `#`; the entire panel is focusable but links do not navigate. All image alts are generic `Image 01`; hover and focus reveal works on desktop, but mobile stacked layout has no equivalent selection. Sample names/roles and fixed 80% width.
- **Flozio fit:** A viable responsive team-story arrangement if names, portrait alternatives and actual destinations are supplied; for mobile consider explicit selectable panels instead of relying on hover.
- **Tags:** team image accordion, CSS group hover, focus-within, responsive stack, dead links.


## image-tab1

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Desktop split layout with tab/description accordion on the left and active 400px image on the right; below 768px the image panel is omitted. Variant 1 places image panel after tab list. Tab rows expand/collapse description with height+opacity animation (300ms plus 140ms delay), and image fades over 400ms plus 200ms delay.
- **Configuration and dependencies:** Shared `TabsProvider` context (`defaultValue`, children, className), TabList/TabItem/TabHeader/TabDes/TabImageContainer/TabImage pieces, Motion and `useMediaQuery`; this flavor's sample has tabs left and image right.; hashes and paths are in catalog.json.
- **Limits:** TabItem is clickable `motion.div` rather than button and headings aren't controls; no tab semantics, focus/keyboard or selected announcements. Mobile hides visual image entirely although the description remains. Active tab is internal state only; no reduced motion.
- **Flozio fit:** Useful feature-tab composition for a handful of Flozio capabilities if controls become semantic buttons/tabs and mobile gets a meaningful image placement.
- **Tags:** image tabs, left controls right image, responsive image hidden, height reveal, nonsemantic controls.


## image-tab2

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Uses the same shared image-tab primitives and animation as image-tab1 but flips the desktop composition: image panel appears first (left) and tab/description column second (right). It also hides the 400px image panel under 768px.
- **Configuration and dependencies:** Shared `components/ui/image-tabs.tsx` provider and subcomponents; Motion and local media query. The flavor source differs in column ordering and same sample tabs.; hashes and paths are in catalog.json.
- **Limits:** Inherits image-tab1 limitations: rows are nonsemantic clickable divs, no arrow-key/focus/current semantics, no reduced motion, and image is omitted on mobile. Sample copy/Unsplash images are placeholders.
- **Flozio fit:** A simple side-by-side variant comparison: choose left/right image placement based on page reading flow, while retaining accessible controls and mobile imagery.
- **Tags:** image tabs, right controls left image, shared primitive, alternate layout, mobile image hidden.


## img-tabs-standalone

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Standalone version of image tabs with three hard-coded questions. Clicking a row reveals a 300ms height/opacity description panel; on mobile its image appears below text, while at 768px+ the selected image appears in a 400px right column and is crossfaded. First row starts active.
- **Configuration and dependencies:** Motion and local useMediaQuery; images and content hard-coded; no reusable props. `handleClick` is async despite no awaits and sets index to the same clicked value whether active or not.; hashes and paths are in catalog.json.
- **Limits:** Clickable `motion.div`/`h3` pairs are not buttons and lack keyboard/tab semantics. Duplicate active image renders mobile and desktop versions under breakpoint; image alt repeats heading. No reduced motion. Map fragment lacks key; content examples are awkward placeholder copy.
- **Flozio fit:** Could suit a static feature explainer; extract real data and use semantic tab buttons, preserve image on mobile, and honor reduced motion.
- **Tags:** standalone image tabs, desktop right panel, mobile inline image, crossfade, nonsemantic controls.


## magnified-doc

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Reusable Radix tooltip wrapper for floating content, portaled with side-aware slide/fade/zoom entrance and exit. Provider/Root/Trigger are direct aliases; Content adds a default 4px side offset, forwarded ref, themed surface and utility classes.
- **Configuration and dependencies:** TooltipProvider, Tooltip, TooltipTrigger and TooltipContent exports; Radix UI Tooltip plus local cn. TooltipContent accepts Radix props and optional className/sideOffset.; hashes and paths are in catalog.json.
- **Limits:** Only a tooltip primitive despite registry name suggesting a magnified document. Its animation is Tailwind animate-in/out rather than Motion; consumers must provide descriptions and accessible trigger. Animations do not check reduced motion.
- **Flozio fit:** Useful for brief supplementary labels or control hints; don't hide essential information in tooltip, and suppress/shorten movement for reduced motion.
- **Tags:** tooltip primitive, Radix portal, directional transitions, reusable wrapper.


## magnified-tab

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dock-like app switcher sits over a large image viewer. Pointer distance drives each icon from 40px to 55px with spring smoothing; hover opens immediate Radix tooltip; clicking icon selects a large image that crossfades/slides vertically according to selection direction. Default image is first app.
- **Configuration and dependencies:** Motion values/useSpring/useTransform and Radix tooltip; app data imported from shared `apps`; Next Image. 0.3s page transition delayed 0.4s; pointer field ?100px. No external props.; hashes and paths are in catalog.json.
- **Limits:** Icons are tooltip-trigger buttons but selected state is not announced; image uses generic alt. Mouse-only magnification with no touch equivalent. App data can include onClick but clickable main image is still a div. Global `pageX` compared to viewport `getBoundingClientRect().x` (different coordinate spaces under page scroll); map fragment lacks key; no reduced-motion path.
- **Flozio fit:** A clear visual launcher pattern for a small Flozio workspace switcher, provided selection semantics and touch/keyboard behavior are explicit and image alternative describes the actual view.
- **Tags:** app dock, pointer magnification, spring scaling, tooltip labels, image crossfade.


## tabs

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Shared context-driven tab primitive: provider selects initial value, tab buttons render a moving shared active background (with optional two-layer wobbly shadows), and active content fades/slides after 500ms. Optional hover mode selects when focused or pointer enters.
- **Configuration and dependencies:** TabsProvider props children/defaultValue/wobbly=true/hover=false; TabsBtn, TabsContent props value/className/yValue. Motion, local cn; expects TabContent children as direct provider children to build order.; hashes and paths are in catalog.json.
- **Limits:** TabsBtn is a focusable motion.div without role/button semantics or keyboard activation; content has no tabpanel/aria linkage. No controlled value or defaultValue synchronization. Default `layoutId` can collide across multiple providers. Hover mode activates on focus but no keyboard navigation model; no reduced motion. Computed `prevIndex` direction can be stale if only active tab changes without expected button sequence.
- **Flozio fit:** Useful moving indicator/content transition for a small tab set after semantic tab roles, keyboard navigation, unique layout IDs and reduced-motion behavior are added.
- **Tags:** tabs primitive, shared layout indicator, wobbly shadow, directional content, hover option.


## animated-tabs

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Preview lets users choose among three indicator styles?basic, hover-activates, and wobbly layered spring?then switches among four design workflow panels (Design/Collaborate/Share/Publish) with directional content movement and delayed opacity transition.
- **Configuration and dependencies:** Uses shared TabsProvider/TabsBtn/TabsContent; inner variant-toggle controls `hover`/`wobbly`; Motion plus four fixed Unsplash screenshots; no public props.; hashes and paths are in catalog.json.
- **Limits:** Underlying tab controls are nonsemantic motion divs and have no keyboard tab model; inner buttons and mapped fragments lack keys. Hover mode fires on pointer entry and focus. Images use generic alt, fixed 850px width can overflow; sample pictures don't represent the named workflow. No reduced motion.
- **Flozio fit:** Good example for comparing the base primitive's hover and indicator options; treat as a motion variant comparison, not a production-ready workflow preview.
- **Tags:** animated tabs, style variants, hover activation, wobbly indicator, four panels.


## creative-tab

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three tabs (Accordion, Globe, Mouse Trail) switch among image previews in a compact responsive panel. Shared tab primitive uses wobbly layered indicator; content fades and can omit vertical travel via `yValue=false`.
- **Configuration and dependencies:** Shared TabsProvider/TabsBtn/TabsContent; default `accordion`, wobbly true; image data comes from local Preview asset map. No public component props beyond shared primitive.; hashes and paths are in catalog.json.
- **Limits:** Clickable tab divs have no tab/button roles or keyboard model; no reduced-motion. Imported preview bundle and sample screenshots add broad asset coupling; image alts are one-word labels. Several imports (useState) are unused.
- **Flozio fit:** Useful image-led preview switcher for comparing actual Flozio states, after semantic keyboard navigation, accurate descriptions and local per-state data are supplied.
- **Tags:** image preview tabs, wobbly indicator, three panels, shared primitive.


## register-tab

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two tabs switch between login and register card forms. Shared active indicator is configured without the extra wobbly shadows; tab content crossfades/slides with the standard delayed transition. Screens contain email/password/username/phone inputs and provider-branded social icon buttons.
- **Configuration and dependencies:** Shared TabsProvider/TabsBtn/TabsContent (`defaultValue=login`, `wobbly=false`); Motion; Next Image, inline SVG providers, lucide Lock/Phone. No public props.; hashes and paths are in catalog.json.
- **Limits:** This is visual sample UI, not functional auth: forms lack labels, handlers, validation and backend; switches between sign-in/up are inert. Social buttons unlabeled/inert; inline logos are provider brands; `Eamil` typo. The tab triggers remain nonsemantic divs without keyboard model; no reduced motion.
- **Flozio fit:** Useful only as an auth layout reference. Never copy as a live Flozio auth flow without real authentication, labeled inputs, validation, consent/error states and accessible tabs.
- **Tags:** auth tabs, login/register form layout, shared indicator, inert form, branded provider buttons.


## swapy

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Composable drag-and-drop grid primitive wrapping Swapy. Consumers define slots/items; Swapy applies drag swap animation (dynamic/spring/none) and hover/drop behavior. Provides data-attributed Layout, Slot, Item and optional visual DragHandle; `onSwap` receives the new slot-item mapping.
- **Configuration and dependencies:** Props id, children, optional enable, onSwap, Partial config (`animation`, `continuousMode`, `manualSwap`, `swapMode`, `autoScrollOnDrag`) and className. Depends on `swapy` and local cn. `enable` is declared but never used; underlying engine is always created.; hashes and paths are in catalog.json.
- **Limits:** Pointer drag only; no keyboard reorder or announced reorder state. DragHandle is a nonsemantic div. Effect depends on config/onSwap object identity and destroys/recreates engine when either changes. No local state synchronization: consumer must persist mapping from callback. No reduced-motion config default override.
- **Flozio fit:** Useful for arranging a real user-customizable dashboard, with keyboard move controls, state persistence, stable config/callback references and a reduced-motion/no-animation setting.
- **Tags:** drag and drop layout, Swapy adapter, reorder callback, pointer-only, configurable motion.


## default-swapy

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Twelve-column dashboard collage of nine differently colored/weighted cards (views, users, team, agency, logo, trust, font, industry, card balance). Hovering an item swaps it with the hovered slot; default engine animation and item content remain static. Uses per-item col-span classes to preserve varied geometry.
- **Configuration and dependencies:** Shared SwapyLayout with `swapMode:'hover'`, SwapySlot/Item and initial mapping via `utils`; `onSwap` only logs mapping; cards/data hard-coded.; hashes and paths are in catalog.json.
- **Limits:** No persistence because callback logs only; no visible drag handle or keyboard support. Sample figures include unsupported metrics (`57K`, `+40%`, `500+ users`, balance) and dates; these must not be treated as real proof. Several imports unused. Fixed heights and 12-column resizing may compress content on small viewports.
- **Flozio fit:** Useful as a bento dashboard layout and reordering reference, but replace all figures with real Flozio data and implement accessible, persistent reorder semantics.
- **Tags:** dashboard bento, hover swap, draggable grid, sample metrics, no persistence.


## opacity-swapy

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A vertical stack of six feature rows (operations, decisions, customer experience, innovation, cost, future proofing). Hover/drop Swapy interactions reorder rows; dragged item fades to 50% via data attribute class, rows use dashed borders and colored icon backgrounds.
- **Configuration and dependencies:** Shared SwapyLayout using hover swap, SwapySlot/Item and `dragItemOpacity=50`; six static icon/title items; callback only logs. Swapy dependency.; hashes and paths are in catalog.json.
- **Limits:** No state persistence or keyboard reordering; drag source remains visible at 50%. Fixed `w-96` can overflow narrow screens; no visible drag affordance although all rows draggable. Icons/title are examples rather than Flozio feature claims.
- **Flozio fit:** Useful sortable-list treatment for user-arranged workflow shortcuts if full-width responsiveness and keyboard reordering are added.
- **Tags:** sortable feature list, drag opacity, hover swap, fixed width, no persistence.


## swapy-handle

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Twelve-column colorful feature bento with six wide cards and a dotted grip at each upper-left corner. Swapy uses hover swap and default animation; drag affordance is explicitly shown and only the handle area initiates drag. The callback logs each new slot map.
- **Configuration and dependencies:** Shared SwapyLayout/Slot/Item/DragHandle; `swapMode:'hover'`; six static items with per-item spans; callback logs. No external data props.; hashes and paths are in catalog.json.
- **Limits:** Reorder map isn't persisted; no keyboard reorder or live announcement. Handle is a div, not a button. Six titles are mojibake emoji strings in the pinned source. Sample claims like 'AI Vibes Only' are not Flozio facts. Fixed card height.
- **Flozio fit:** Useful feature-bento reorder reference only with corrected copy, keyboard controls and persisted ordering; avoid decorative data claims.
- **Tags:** bento reorder, visible drag handle, hover swap, emoji encoding corruption, no persistence.


## swapy-without-components

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Nine fixed-color A?I tiles in a three-column grid demonstrate Swapy's low-level data attributes and event lifecycle. Several tiles have a grip handle; swapping enables highlighted slots and logs before/start/swap/end events. `onBeforeSwap` always returns true.
- **Configuration and dependencies:** Direct `createSwapy` call; useEffect initializes once and destroys on unmount; no UI Layouts adapter. Event callbacks inspect `Swapy` lifecycle. Example config options are commented; defaults are used.; hashes and paths are in catalog.json.
- **Limits:** No state/map persistence; all events only log. No keyboard controls or reorder announcements; handles are nonsemantic divs and only some items can be dragged. Fixed 3-column template even at mobile width. Example is documentation of primitives/events, not a reusable finished component.
- **Flozio fit:** Best low-level integration reference in this set for observing lifecycle callbacks; build a semantic reorder interaction and explicitly persist item mapping before using in a Flozio dashboard.
- **Tags:** Swapy low-level, slot data attributes, lifecycle hooks, selective handles, no persistence.


## drag-items

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Vertical reorderable list of three promotional rows with title, subtitle, date and link. Motion Reorder animates list positions; each item uses a raised shadow while dragged and a grip button scales to .85 while pressed/dragging. Pointer-down on the handle starts drag; touchAction none supports touch dragging.
- **Configuration and dependencies:** Motion Reorder.Group/Reorder.Item with controlled `items` state; useMotionValue/useRaisedShadow animates shadow 0?5px 5px 10px; dedicated labeled Reorder button starts drag controls.; hashes and paths are in catalog.json.
- **Limits:** Drag handle is keyboard-focusable but has no keyboard reorder commands; no live announcement. Values and links are hard-coded vendor promotions; date `32.8.2024` is invalid. Repeated stock images. Shadow MotionValue subscription cleanup isn't returned from useEffect. No reduced-motion branch.
- **Flozio fit:** Useful more accessible baseline than pointer-only Swapy because it has a labeled handle and touch target, but needs keyboard reorder, truthful data, valid dates and reduced-motion handling.
- **Tags:** vertical sortable list, Motion Reorder, dedicated drag handle, touch pointer support, invalid sample date.


## timeline-animation

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Generic scroll-sequenced reveal wrapper that renders a configurable motion HTML tag. It starts blurred 20px/transparent at y=0; when a supplied ancestor ref enters view it clears blur and fades to opacity 1 after `animationNum * 0.5s`, over 500ms. `once` defaults true; callers may provide replacement variants.
- **Configuration and dependencies:** Generic `as` tag (default div), children, required timelineRef and animationNum, optional customVariants/className/once plus Motion HTML props. `useInView` watches the shared ref; Motion `motion[as]` renders tag.; hashes and paths are in catalog.json.
- **Limits:** Every child observes the same ancestor, so delays are index-based rather than each element entering separately. No reduced-motion branch; `filter: blur` may be expensive. Invalid `as` keys are not guarded. Caller must supply a correctly typed live ref. `once=false` repeats hidden/visible state when ancestor exits/re-enters.
- **Flozio fit:** Useful for revealing a short sequence of Flozio content as its section enters view, with per-element refs or intentional parent sequencing and reduced-motion fallback.
- **Tags:** scroll reveal primitive, blur fade, stagger delay by index, ancestor viewport, configurable tag.


## timeline-animation-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Full UI Layouts category landing page begins with a branded translucent header, then reveals FAQ-category and further category cards in sequence as the overall `<main>` enters viewport. Header uses index 1 (0.5s), first card index 2 (0.8s with custom variants), subsequent cards increment index; default cards blur 10px, begin y=-20 and fade in over 500ms. Shared ancestor observer fires once.
- **Configuration and dependencies:** Uses shared TimelineAnimation; custom variant delay is `animationNum*.4s`; sample categories include FAQ, hero, experience, about, feature, pricing, newsletter, carousel, testimonials with Unsplash images and route links. Motion, Next Link/Image, local cn.; hashes and paths are in catalog.json.
- **Limits:** This is a full category directory page example, not a reusable isolated animation flavor. Delayed reveals can leave below-fold page content hidden until root enters view; reduced motion absent. Sample counts/route labels and vendor branding are not Flozio facts; remote images. The imported `Component` icon is generic; links route to vendor content.
- **Flozio fit:** Use the stagger timing only to introduce a compact set of real Flozio sections; avoid hiding an entire long page behind one viewport-triggered sequence.
- **Tags:** category directory, parent-triggered stagger, blur reveal, route cards, page example.


## scroll-animation

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Reusable `ScrollAnimation` wrapper renders the chosen motion tag (`div` by default) from hidden to visible when in view. Default direction `down` begins y=-20, opacity 0, blur 10px, then moves to y=0 and clears blur/fades in over 700ms ease-out. Supports left/right/up/down, custom variants, delay and viewport options.
- **Configuration and dependencies:** Props children/className/variants/viewport/delay=0/direction='down'/as plus arbitrary props. Default viewport once=true, amount=.3, bottom margin -200px. Motion and cn.; hashes and paths are in catalog.json.
- **Limits:** Passing a partial `viewport` replaces the entire default object rather than merging; passing partial variants may leave hidden/visible transition properties undefined. No reduced-motion branch. Scroll-triggered content begins hidden and can remain inaccessible if observer never fires; no wrapper semantics requirement enforced.
- **Flozio fit:** Useful subtle entrance for noncritical supporting content; use small distances, preserve static content for reduced motion and ensure viewport thresholds won't conceal essential info.
- **Tags:** scroll reveal, four directions, blur fade, viewport threshold, customizable motion tag.


## scroll-animation-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A three-column masonry-like photo gallery follows a 500px spacer and reveals each of ten images as it reaches 50% visibility. Each uses the shared default ScrollAnimation (down: y=-20 to zero, blur10?0, opacity0?1, 700ms); `once:true`, zero margin.
- **Configuration and dependencies:** Shared ScrollAnimation with default direction, explicit viewport once=true/amount=.5/margin zero; remote Unsplash images.; hashes and paths are in catalog.json.
- **Limits:** Images are decorative empty-alt and repeat; fixed `columns-3` has no responsive column adjustment. Intro heading contains mojibake arrow. No reduced-motion treatment; 500px spacer delays content and encourages unnecessary scroll.
- **Flozio fit:** The masonry gallery may be useful for real product evidence only with responsive columns and meaningful alternative text; entrance effect is secondary.
- **Tags:** masonry photo gallery, scroll reveal once, three columns, static images, encoding issue.


## scroll-animation-repeat

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Same spaced three-column photo gallery, but images demonstrate directional entry variants: first group slides in from left, middle group uses default up-from-y behavior, final group enters from right; blur10?0 and opacity0?1 over 700ms. Default viewport once=true is omitted? The source passes amount=.5 and zero margin without `once`, and the wrapper default only applies when viewport prop is absent, so Motion's viewport default governs repeat behavior.
- **Configuration and dependencies:** Shared ScrollAnimation, direction left/right/default, custom viewport `{amount:.5, margin:'0px'}` without `once`; Motion and remote Unsplash images.; hashes and paths are in catalog.json.
- **Limits:** Because an explicit partial viewport replaces wrapper defaults, the intended `once:true` is not forwarded; Motion default is once=false, so reveal can reset/replay on re-entry. This differs from the wrapper's default example. Empty alts, repeated images, fixed three columns, 500px spacer and mojibake arrow; no reduced motion.
- **Flozio fit:** Useful example for comparing entry directions/replay, but decide intentionally whether re-entry should replay and provide accessible, responsive gallery content.
- **Tags:** repeat scroll reveal, directional entry, replay on re-entry, masonry gallery, missing once option.


## scroll-animation-text

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three oversized editorial statements enter from left, right, then default upward movement as each crosses 50% viewport visibility; each uses blur10/opacity0 and offset20, then 700ms ease-out settle. Text blocks are left-aligned, right-aligned, and centered with large vertical padding.
- **Configuration and dependencies:** Shared ScrollAnimation; directions left/right/default; explicit amount .5, zero margin; Motion; no public wrapper props beyond the shared API.; hashes and paths are in catalog.json.
- **Limits:** No reduced-motion; text starts visually hidden; oversized 6xl typography and large vertical padding may make mobile page very tall. Placeholder directional copy and source has mojibake apostrophe in final line.
- **Flozio fit:** Could introduce a short Flozio story in sequence, but avoid oversized animation for operational content; preserve text immediately under reduced motion.
- **Tags:** editorial scroll text, left-right-up sequence, blur fade, viewport trigger, large typography.


## mousetrail

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Pointer/touch trail from a fixed pool of absolutely positioned photos: each movement farther than `window.innerWidth / distance` activates the next image at pointer-relative coordinates, scales it in/fades via data-state utility classes over 500ms, then deactivates the prior pool item. z-index increments and resets after 40. Optional `fadeAnimation` also schedules an inactive state 1.5s later.
- **Configuration and dependencies:** Props items:string[], children, className, imgClass (default w-40 h-48), distance=20, maxNumberOfImages=5, fadeAnimation=false. Plain React refs/DOM styles; no animation package. Supports mousemove and touchmove.; hashes and paths are in catalog.json.
- **Limits:** Fixed 600px high default host and mouse-centric `window.innerWidth` threshold; no reduced motion, visibility, or prefers-touch branch. Negative modulo produces undefined tail indices until the pool count is reached. Fade timeout is not cleared on reactivation, so an old timeout can deactivate a reused image. `opacity:0` utility appears malformed; every image alt is generic. Logs a ref on every activation; `@ts-nocheck` and map key is inside Fragment rather than img.
- **Flozio fit:** Could add a bounded decorative trail to a marketing illustration, but it is pointer-heavy and not appropriate for functional Flozio workflow surfaces; fix timers, touch scaling, cleanup, semantics and reduced motion first.
- **Tags:** pointer image trail, touchmove, image pool, threshold sampling, stale timeout risk.


## image-mousetrail-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Nine-photo trail behind centered headline; at default props it reuses five image nodes, activates each after roughly 1/25 viewport-width pointer movement, and uses responsive 160?192 desktop / 112?144 small-screen images. Parent text uses mix-blend-difference.
- **Configuration and dependencies:** Shared ImageMouseTrail; items 9, maxNumberOfImages 5, distance 25, responsive imgClass; fadeAnimation false. Remote Unsplash image list.; hashes and paths are in catalog.json.
- **Limits:** Trail hides when user stops moving and has no reduced-motion fallback; mixed blend copy may be hard to read over photos. Source headline contains mojibake sparkle and requires a 600px default host. Same uncleaned timeout/negative-modulo caveats if props are changed.
- **Flozio fit:** Only as optional pointer-reactive hero art with static fallback and text contrast protection; avoid on mobile where touch trail can obscure content.
- **Tags:** image trail, five visible pool, responsive thumbnail size, blend mode headline, pointer art.


## image-mousetrail-small

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Thirteen-photo pool with up to nine active trail images, 80?96 thumbnails, 35 distance divisor (so a smaller pointer movement threshold than default), dark/light background and large Experience headline. Touch movement is handled by same trail logic.
- **Configuration and dependencies:** Shared ImageMouseTrail; 13 remote Unsplash images, maxNumberOfImages 9, distance 35, imgClass w-20 h-24.; hashes and paths are in catalog.json.
- **Limits:** Smaller images and larger active count produce denser trail; no reduced-motion/touch simplification. Headline has mojibake sparkle. Mobile title can cover much of the 600px-high trail region. Same shared timer and alt limitations.
- **Flozio fit:** Compare against default: this trades thumbnail size for a denser trail and more image changes. Neither variant suits core interactions; use only as optional hero garnish with a static image fallback.
- **Tags:** dense image trail, 9-item pool, small thumbnails, threshold variant, pointer decoration.


## image-mousetrail-disappear

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Uses the shared nine-photo, five-visible-item trail at 25px threshold and responsive 160?192/112?144 image sizes, but sets `fadeAnimation=true`: every activation schedules the image to become inactive after 1.5 seconds, even if it has been reused since. The headline treatment matches the default flavor.
- **Configuration and dependencies:** Shared `ImageMouseTrail`; 9 remote images, maxNumberOfImages 5, distance 25, fadeAnimation true; no other behavior/API changes.; hashes and paths are in catalog.json.
- **Limits:** Timeouts are not canceled when an image is activated again, so stale timers can hide a currently active trail image. Same pointer/touch, no reduced-motion, mobile overlay and generic alt issues as shared primitive; header contains mojibake sparkle.
- **Flozio fit:** Compared with default, this sets a timed trail fade, but that timeout can race the image pool; repair the timer lifecycle before considering decorative use.
- **Tags:** image trail, timed disappearance, shared implementation flavor, stale timer race.


## image-mousetrail-without-component

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Standalone copy places a fixed 600px trail stage behind a large centered headline and uses the shared 16-photo gallery data. Every pointer/touch move beyond viewportWidth/20 activates next image, old slot is deactivated and each activation also sets a 1-second timeout. Image size fixed at 160?192; z-index follows pool index.
- **Configuration and dependencies:** Copies component logic inline with refs/items from shared site constant; no public props. Uses createSwapy? no; plain React refs and CSS data-state styles. @ts-nocheck.; hashes and paths are in catalog.json.
- **Limits:** Hard-coded threshold/pool size/timeout with no config. Timeout races recycled images; negative tail modulo; no reduced-motion or keyboard path; touch still produces dense trail. `opacity:0` utility may be malformed; alt generic and source headline is mojibake. Unlike shared component it has no class/size/fade props.
- **Flozio fit:** This is not an additional polished flavor: it demonstrates a copied fixed configuration. Prefer shared component and fix cleanup, responsive input and accessibility issues.
- **Tags:** standalone pointer trail, copied implementation, fixed 1s fade, no props, stale timeout risk.


## horizontal-scroll

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A 500vh pinned section contains five 100vw colored panels with oversized motivational word, image near bottom, and horizontal translation scrubbed by vertical scroll. Motion `animate` drives ul from x=0 to -400vw with spring easing; each heading independently travels x=800?-800 over its panel's scroll segment. A Lenis root wraps the page.
- **Configuration and dependencies:** `useEffect` selects all `li` globally and first `section` globally, builds scroll-linked animation; `motion` animate/scroll/spring plus `ReactLenis` from lenis/react, Next Image. No props.; source hashes are in catalog.json.
- **Limits:** Global selectors can capture unrelated page list/section nodes; heading animations and main track are not cleaned up on unmount. Lenis global root changes whole-page scroll behavior. Fixed 5 panels/500vh; responsive horizontal overflow is intentional. No reduced-motion, image alt is generic, remote images and vendor motivational copy.
- **Flozio fit:** Strong immersive narrative pattern for a small, intentional Flozio story sequence only if scroll hijack/long pinned duration, accessibility and reduced-motion alternatives are acceptable; avoid for core navigation.
- **Tags:** pinned horizontal scroll, vertical scroll scrub, Lenis smooth scroll, heading sweep, five panels.


## framerhorizontalscroll

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Five image cards move horizontally across a 300vh sticky section, with x mapped from page scroll position to a measured negative endpoint. Each tile changes background from white to teal only while fully in view and can repeat; oversized vendor wordmark footer rises on hover.
- **Configuration and dependencies:** Motion `useScroll`, `useTransform`, `useMotionValueEvent`, `animate` and a local throttle helper; position is sampled once from `document.body.scrollHeight`; resize computes endpoint with scrollbar width and parent offset. No public props.; source hashes are in catalog.json.
- **Limits:** `useElementViewportPosition` does not recalculate after resize/content changes; another global scroll listener logs forever with no cleanup; resize throttle timeout isn't canceled. Sample `console.log`s on scroll and resize. Animation endpoint depends on viewport width and item geometry; no reduced motion; image alts generic; hover footer only.
- **Flozio fit:** Use only as an optional editorial scrollytelling experiment; remove global logs/listener, recalc measurements on resize, and provide normal horizontal controls/static flow for reduced motion and mobile.
- **Tags:** scroll-linked horizontal track, sticky 300vh, Motion useScroll, stale measurements, leaking log listener.


## stacking-card

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Long scroll story with a dark title screen, then five full-screen photographer cards pinned one at a time. Each card scales from image 2?1 as it enters; whole stack scales down by 0.05 per successive card over shared scroll progress, with top offsets increasing 25px. Lenis root smooths page scrolling; footer closes story.
- **Configuration and dependencies:** Motion `useScroll` container progress, `useTransform` per-card image and stack scale; ReactLenis; five fixed project records/images/colors. No props.; hashes and paths are in catalog.json.
- **Limits:** Cards use hard-coded project descriptions and image URLs; `src` project field is unused and all 'See more' links are `#`. The long 5-card scroll and Lenis root change global scrolling; no reduced motion. Fixed card height 450px and 70% width can crowd mobile; image alt generic. Encoding corruption in names/copy.
- **Flozio fit:** A paced case-study narrative could fit Flozio project examples if it uses true case studies, normal scroll fallback, responsive cards and reduced-motion/static presentation.
- **Tags:** scroll stacking cards, scale progression, image zoom, Lenis, case-study narrative.


## css-image-stacking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Six full-screen photo frames are ordinary CSS sticky blocks with top offsets 0, 2, 4, 6, 8 and 12px; widths gradually expand from 55% to 80%, making each later image cover more of the prior one. A sticky intro and branded footer bookend the stack; Lenis smooth scrolling wraps the page.
- **Configuration and dependencies:** CSS sticky positioning only, six remote images, ReactLenis global root; no JS animation or props.; hashes and paths are in catalog.json.
- **Limits:** Images all empty alt; many full-height images and fixed sticky viewport demand long scroll. Small-screen width and height are large; no reduced-motion needed for static CSS but Lenis still changes scroll feel. Source uses `sm:sticky`, so stacking is disabled below 640px.
- **Flozio fit:** A simple image-led case-study comparison stack can be adapted without a motion dependency, but retain readable scroll and meaningful image captions/alternatives.
- **Tags:** CSS sticky image stack, six frames, increasing widths, static CSS, Lenis.


## css-card-stacking

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Long dark editorial page: a sticky title then four staggered viewport-height figures with rotated colored feature cards in a left column and a sticky 'What We Have Now' heading on right. Sticky positioning naturally layers successive cards; a large brand footer ends the sequence. Lenis smooth scroll wraps page.
- **Configuration and dependencies:** CSS `position:sticky` utility classes; ReactLenis root; static card data and links to UI Layouts component routes. No animation code or props.; hashes and paths are in catalog.json.
- **Limits:** Cards are static, so rotation and overlap come from layout rather than interpolation. Fixed two-column `px-16`, 30rem card widths and full-screen rows are not mobile-responsive. Vendor prose/links and mojibake emoji; Lenis affects whole app. No reduced-motion toggle for smooth-scroll.
- **Flozio fit:** Could create a guided scroll through actual Flozio workflow highlights, but current fixed multi-column geometry and long sticky sequence need responsive fallback and truthful destinations.
- **Tags:** CSS sticky card stack, two-column story, rotated panels, static layers, Lenis.


## smooth-scroll

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three full-screen text panels are stacked as sticky sections: dark intro, light middle panel, dark closing panel. As each next section scrolls over the previous at top:0, the page appears to transition through layered panels; `ReactLenis root` smooths scrolling. No explicit animated properties.
- **Configuration and dependencies:** Pure CSS sticky sections plus ReactLenis root; no props or motion package.; hashes and paths are in catalog.json.
- **Limits:** Lenis changes page-wide scroll physics and there is no reduced-motion/disable prop. Sticky sections add no actual transform/fade; the stacking depends on DOM/section order. Copy is jokey vendor text; fixed large headings may wrap poorly on mobile.
- **Flozio fit:** Minimal CSS scroll-story reference for a short Flozio narrative; use normal scroll with no Lenis where smooth scrolling could harm user control, and honor reduced motion.
- **Tags:** sticky full-screen panels, smooth scroll, CSS layering, no explicit animation.


## sticky-gallery

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three-column image gallery: five image rows scroll on each side while a center column of three images remains sticky at top and fills viewport height, forming a central focal strip between two long galleries. Intro title and footer are also full-screen branded panels; Lenis root smooths scroll.
- **Configuration and dependencies:** CSS Grid 12-column with left/center/right each span 4, sticky center; remote Unsplash images, ReactLenis. No props/JS animation.; hashes and paths are in catalog.json.
- **Limits:** All images have empty alt; center sticky column is fixed 100vh and desktop 12-column grid has no mobile-specific reflow. Lenis page-level behavior; no reduced-motion switch. Large gallery with repeated image subjects and vendor copy.
- **Flozio fit:** Could showcase a small set of real product/project images, but current three-column density is not appropriate for a functional page; redesign responsively and describe images.
- **Tags:** three-column sticky gallery, central pinned images, long image columns, CSS-only.


## sticky-hero-section

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two viewport sections share a 200vh scroll-progress target: first light hero stays sticky and scales 1?.8 while rotating 0?-5?; second dark image grid moves from scale .8?1 and rotation 5??0?. A footer follows. Motion values map continuously to total scroll progress.
- **Configuration and dependencies:** Motion `useScroll({target:container, offset:['start start','end end']})` and `useTransform`; no easing or props; four remote images in second section.; hashes and paths are in catalog.json.
- **Limits:** Small viewport area mapping stretches both transforms across the full main container; no reduced-motion/static branch. Grid is fixed four columns and can overflow on narrow screens. No image descriptions; @ts-nocheck and unused useEffect import; source copy says 'An Hero'.
- **Flozio fit:** Potential one-off product launch hero transition if it communicates real content; reduce rotation and scale for motion sensitivity and make the lower grid responsive.
- **Tags:** scroll-linked hero, scale and rotate, two-stage transition, fixed four-column image grid.


## sparkles

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Reusable canvas particle field, mounted only after the tsParticles engine finishes initializing. By default particles move upward? `direction=''` delegates direction to library defaults; all move at random speeds .0115?1.5, size .8?1.2, opacity .1?1 with nonsynchronized opacity animation. Background transparent, click pushes four particles, hover grabbing/parallax optional.
- **Configuration and dependencies:** Props include size=1.2/minSize=null/density=800/speed=1.5/minSpeed=null/opacity=1/direction='' /opacitySpeed=3/minOpacity=null/color white/mousemove=false/hover=false/background transparent/options={}/className. Uses @tsparticles/react and @tsparticles/slim; initializes engine in effect; useId for canvas.; hashes and paths are in catalog.json.
- **Limits:** `options` prop is never merged or read. `fpsLimit=300` is high; default density 800 and animated particles may be costly. No reduced-motion/visibility pause; `minSize=0`, `minSpeed=0`, `minOpacity=0` are ignored by `||` defaults. Click-to-push is always enabled regardless of hover flag. Canvas-only art provides no reduced static alternative; blank until engine loads.
- **Flozio fit:** Use only as low-density optional hero backdrop, with lower particle/FPS settings, reduced-motion static state, and a fallback while engine initializes; not in dense product UI.
- **Tags:** particle field, tsParticles, pointer parallax, click push, configurable density, high GPU cost.


## sparkles-globe

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Black full-screen early-access hero with blue gradient heading, a centered rotating blue Cobe globe and a blue particle band below it masked by a radial fade. The globe rotates continuously by phi += .003 each RAF; particle field uses density 800, speed 1.2, blue, upward direction, opacity speed 2.
- **Configuration and dependencies:** External source snippets compose Sparkles and local Earth Cobe globe. Sparkles depends on @tsparticles/react/@tsparticles/slim; Earth imports cobe; animation uses RAF. Globe defaults mapSamples 40,000 and devicePixelRatio 2.; hashes and paths are in catalog.json.
- **Limits:** Earth reads all props only at mount (`useEffect []`), and resize updates local width but does not recreate/update canvas dimensions; ongoing WebGL loop has no reduced-motion pause/visibility guard. Canvas has no accessible description. Particle canvas adds 800 more moving entities; hero is viewport-fixed/overflow-hidden and copy/button is sample.
- **Flozio fit:** An immersive map/operations hero could communicate real geographic work, but two continuous canvas systems are expensive; prefer a static globe on mobile/reduced motion and genuine Flozio data.
- **Tags:** globe hero, Cobe rotation, particle band, continuous GPU, sample early-access copy.


## sparkles-section

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark 90vh bordered academy hero with full-bleed Cloudinary background, centered Early Access badge, large headline/body, inert blue CTA, and a 400px bottom blue sparkle field. tsParticles uses density 1800, speed 1.2, blue, upward movement; radial mask and gradients fade particles into content.
- **Configuration and dependencies:** Sparkles uses @tsparticles/react and @tsparticles/slim; density 1800, speed1.2, color #48b6ff, direction top. Next Image background is remote; no props.; hashes and paths are in catalog.json.
- **Limits:** Very dense continuous particles with no reduced-motion/visibility pause; background image alt is generic. CTA has no handler; course/early-access claims belong to demo, not Flozio. 400px canvas overlaps hero content and can be expensive on mobile.
- **Flozio fit:** Could inspire a bounded campaign hero, but replace claims and make the CTA real; use a static background or much lower-density field for reduced motion/mobile.
- **Tags:** sparkle hero, high-density particles, masked background, inert CTA, background image.


## sparkles-title

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Minimal black title hero: a rounded white icon medallion overlaps a top masked grid/particle band; centered UI-LAYOUTS name and brief copy sit below. Particle field density 400, size1.4, top direction gives sparse upward sparkle accent.
- **Configuration and dependencies:** Sparkles uses @tsparticles/react/@tsparticles/slim; density=400, size=1.4, direction top. Fixed display copy, no props.; hashes and paths are in catalog.json.
- **Limits:** Particle stream initializes continuously and has no reduced-motion/static fallback. Brand/text are hard-coded; no action. Full viewport width and -13rem overlap are layout-sensitive; user copy says responsive but the example itself doesn't expose mobile behavior.
- **Flozio fit:** A quiet brand/title treatment is less intense than the other sparkle variants; adapt only with Flozio identity and lower-motion fallback.
- **Tags:** sparkle title, low particle density, circular mark, grid backdrop, static copy.


## sparkles-title2

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Black full-height title composition with icon mark at top, `UI-LAYOUTS` heading, a dense masked sparkle beam, short copy and a row of four placeholder tiles. Uses density 1200 with particles directed downwards; adds more content than title1.
- **Configuration and dependencies:** Sparkles particle component with @tsparticles/react/@tsparticles/slim; density=1200, direction bottom; no size/color override so defaults apply.; hashes and paths are in catalog.json.
- **Limits:** Higher particle workload than title1; no reduced motion or static fallback. Four cards are blank color blocks, copy/branding fixed, and no actual call to action. Fixed 4-column tiles may compress on mobile.
- **Flozio fit:** Could inspire a brand hero with genuine content, but density is excessive for a restrained Flozio surface and cards need real purpose.
- **Tags:** sparkle title, 1200 particles, downward movement, four placeholder tiles, higher GPU cost.


## sparkles-title3

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Black UI-LAYOUTS hero with a small layered white square mark, short centered copy, three thin horizontal light rules and a radial-masked blue particle beam. Declares density1200 and `mousemove=true`; the sparkle component's hover flag remains false, so its onHover event is disabled and this does not actually activate pointer parallax.
- **Configuration and dependencies:** Shared Sparkles; @tsparticles/react/@tsparticles/slim; density1200, mousemove true, but no `hover` true. Source is byte-identical to `sparkles-title4`.; hashes and paths are in catalog.json.
- **Limits:** The advertised pointer response is ineffective under current defaults; high particle density, no reduced-motion/static path, hard-coded vendor copy and no mobile adjustment. `sparkles-title4` is an exact duplicate (same source hash/content), not a distinct flavor.
- **Flozio fit:** Do not treat this as an interactive pointer example. Use the thin light-rule composition only if it has a clear Flozio purpose and reduce particle load.
- **Tags:** sparkle beam, ineffective mousemove prop, exact duplicate flavor, 1200 particles, light rules.


## sparkles-title4

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Exact source duplicate of `sparkles-title3`: black brand panel, layered square mark, centered copy, three glowing horizontal rules and radial particle beam. Declares density1200 and mousemove=true, but hover defaults false so pointer parallax is not enabled.
- **Configuration and dependencies:** Shared Sparkles with @tsparticles/react/@tsparticles/slim; same density/mousemove props and exact identical code/hash as `sparkles-title3`.; hashes and paths are in catalog.json.
- **Limits:** No visual, motion, API or dependency difference from `sparkles-title3` in pinned source; treat as duplicate catalog entry, not a second flavor. Both are high-density and lack reduced motion.
- **Flozio fit:** No separate fit beyond the preceding identical entry; deduplicate in selection/search while preserving this official URL/registry name.
- **Tags:** exact duplicate, sparkle title, ineffective mousemove, duplicate registry record.


## sparkles-branding

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A rounded 90vh academy marketing hero combines a full-bleed Cloudinary background, early-access pill, large course headline/body, inert CTA and bottom blue particle haze. Particle canvas is 400px high, density 1800, speed1.2, blue, upward; radial mask and pseudo-element glow blend into backdrop.
- **Configuration and dependencies:** Sparkles with @tsparticles/react/@tsparticles/slim; Next Image remote background; density1800/speed1.2/color #48b6ff/direction top. No props.; hashes and paths are recorded in catalog.json.
- **Limits:** Dense, constantly moving particle canvas with no reduced-motion/visibility pause; background alt generic; button does nothing; all course/early-access claims and brand are vendor demo content. Canvas overlaps content and may be costly on small devices.
- **Flozio fit:** Only a visual reference for a campaign hero; replace all claims/actions with real Flozio content and offer reduced-motion static background.
- **Tags:** academy hero, particle field, high density, layered background, inert CTA.


## marquee

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Reusable CSS marquee duplicates children `repeat` times (default 4) in a clipped flex track. CSS keyframes translate one copy width+gap over 40s by default; supports horizontal/vertical direction, reverse, and optional pause on group hover. Duration/gap are Tailwind custom properties.
- **Configuration and dependencies:** Props className/reverse=false/pauseOnHover=false/children/vertical=false/repeat=4 plus div props; local cn and required global CSS marquee keyframes in `app/globals.css`. No JS animation library.; hashes and paths are recorded in catalog.json.
- **Limits:** `repeat` isn't validated; insufficient copies can leave gaps and invalid counts can throw. Repeated content is duplicated in the DOM (screen readers/focus) and no aria-hidden support. Pause works only on hover, not focus; no reduced-motion default. Custom CSS keyframes/global Tailwind theme are required for animation classes.
- **Flozio fit:** Useful for low-priority logos or short ornamental text with duplicated copies hidden accessibly and reduced-motion/keyboard pause behavior; avoid automatically moving testimonials or controls.
- **Tags:** CSS marquee primitive, horizontal/vertical, reverse, hover pause, repeated DOM.


## default-marquee

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two rows of testimonial cards travel horizontally in opposite directions for 20s per loop. Each row repeats its three cards through shared Marquee; hover pauses both rows. Cards contain colored avatar blocks, name/handle, endorsement text, blue radial overlay, plus an SVG turbulence texture and edge fades.
- **Configuration and dependencies:** Shared Marquee; default horizontal, first row forward, second reverse, repeat default4, pauseOnHover true, duration custom property20s; no external dependency.; hashes and paths are recorded in catalog.json.
- **Limits:** All testimonials are fabricated generic praise, not evidence; do not copy as Flozio customer proof. Duplicated cards appear four times to assist loop; no aria-hidden clones. Pause hover only, not keyboard focus/reduced motion. Turbulence overlay filter adds visual noise; `cn` imported in demo.
- **Flozio fit:** Two-direction logo strip pattern is reusable for genuine nonessential content, but never use these reviews as proof and provide motion controls/reduced-motion support.
- **Tags:** two-row testimonial marquee, opposite directions, hover pause, fabricated endorsements, SVG noise.


## verticle-marquee

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two vertical stacks of compact review cards scroll in opposite directions within a 384px-high panel; each card is 144?160, two items in one column and one in the other, repeated four times. Hover pauses both tracks; top/bottom gradients fade edges.
- **Configuration and dependencies:** Shared Marquee vertical=true; second track reverse; pauseOnHover; duration20s. Review data is three static entries, no props.; hashes and paths are recorded in catalog.json.
- **Limits:** Same fabricated generic endorsements and duplicated DOM limitations as horizontal example. `reviews.slice(0, reviews.length / 2)` uses fractional endpoint (coerced to one item); second row gets two. Fixed height/width and vertical motion can be difficult on touch; hover-only pause and no reduced motion.
- **Flozio fit:** Can create a subdued vertical logo rail, but avoid auto-scrolling endorsements, add pause/focus/reduced-motion controls and responsive sizing.
- **Tags:** vertical marquee, opposing columns, vertical fade, hover pause, fractional slice.


## logos-marquee

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Single horizontal row of five brand logos in 48px boxes, repeated four times and continuously scrolling at the primitive's default 40s; 3rem between logos, with edge gradient fades. Logos are external SVG URLs and have `alt` names.
- **Configuration and dependencies:** Shared Marquee; gap=3rem, default duration40s/repeat4; remote SimpleIcons/Wikimedia SVGs. No links despite cursor-pointer.; hashes and paths are recorded in catalog.json.
- **Limits:** Logos are not partners/proof for Flozio and are not clickable; remote brand assets and external origin can fail. Repeated logos duplicate accessible content; no reduced-motion or focus pause. 3rem gaps plus 48px icons can yield sparse row.
- **Flozio fit:** The simplest potential fit is a slow, optional strip of actual integrations or technology marks only when truthful; add links only if real destinations and hide duplicate copies from assistive tech.
- **Tags:** logo marquee, horizontal, external SVG assets, repeated copies, no links.


## 3d-marquee

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Fixed 24rem-wide panel shows a vertical, 96-unit-tall image track tilted in 3D (translateZ -50px, rotateY -20?, rotateZ10?, scale1.5), looping every 60s. Six items are repeated by Marquee; side gradients fade edges, hover adds a ring to each image.
- **Configuration and dependencies:** Shared Marquee vertical=true, duration60s, gap1rem; root receives inline transform through forwarded div props; CSS perspective-near parent; six remote images.; hashes and paths are recorded in catalog.json.
- **Limits:** All six image URLs are identical despite different company-name alts, so image semantics are false. Fixed narrow width and 3D transform may crop; no pauseOnHover or reduced-motion; clones duplicate DOM. Images are cursor-pointer but not actionable.
- **Flozio fit:** Can inspire a decorative perspective gallery, but replace identical placeholder photos with meaningful assets and add reduced-motion and user pause before use.
- **Tags:** 3D vertical marquee, CSS perspective, long loop, repeated placeholder image, static transform.


## infintyband

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A masked social-link band repeats three SVG links (X, YouTube, GitHub) three times in the animated list, with a second identical list marked `aria-hidden`. A 25s linear keyframe translates the list from 0 to -100%; the clip mask fades both edges. Links are hidden below `sm` and visible from small breakpoint upward.
- **Configuration and dependencies:** Standalone CSS `animate-infinite-scroll` keyframe defined in app/globals.css; no JS/dependency. Two lists are hand-authored rather than generated; all external anchors use target blank and rel noopener/noreferrer.; source hash is in catalog.json.
- **Limits:** Only second duplicate list is aria-hidden, but the first list itself contains three repetitions of each social link, so assistive tech encounters each destination three times. At <640px every link is `hidden`, leaving an empty band. Animation has no pause or reduced-motion fallback; all links point to the library author's social accounts and are not Flozio destinations.
- **Flozio fit:** A continuous band of actual, relevant social or integration destinations could be used as secondary navigation, but deduplicate semantic links, keep them visible on mobile, and provide pause/reduced-motion behavior.
- **Tags:** social link marquee, CSS infinite scroll, duplicate content, hidden on mobile, gradient mask.


## liquid-glass

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Reusable layered glass card: an SVG turbulence/displacement 'bend' layer behind the child content, then a shadow/glow surface and inset highlight edges. Optional Motion drag springs back toward zero constraints; optional expansion switches between collapsed/expanded dimensions over 400ms. Hover scales 1.01 and tap .98 when Motion component is enabled.
- **Configuration and dependencies:** Props children/className/draggable=true/expandable=false/width/height/expandedWidth/expandedHeight/blurIntensity=xl/shadowIntensity=md/borderRadius=32px/glowIntensity=sm; Motion React and local cn. Blur/shadow/glow level maps; includes wider 2xl shadow/glow values in code despite declared union stopping at xl.; source hashes and paths are recorded in catalog.json.
- **Limits:** `draggable=true` by default turns every card into a draggable Motion div, but no keyboard alternative/role is supplied. Expandable click ignores interactive descendants but is not keyboard-operable and toggles based on click target.closest. `id='glass-blur'` is fixed across instances; hidden SVG filter IDs can collide. Filter turbulence is not animated; filter region/objectBoundingBox scale200 can clip/cost GPU. No reduced motion; @ts-nocheck. `expandable` dimensions default auto?auto, so no visible size change unless explicit values.
- **Flozio fit:** Use subtle non-draggable glass panels only when the content sits over imagery and readability is verified; avoid drag/expand defaults in product workflows and provide semantic controls and reduced-motion fallback.
- **Tags:** liquid glass primitive, SVG displacement, backdrop blur, optional drag, optional expand, fixed filter ID.


## liquid-glass-weather

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four glass cards over a photo backdrop: full-width hourly forecast, current temperature, time/location, and five-day forecast. Each uses clear frosted surfaces with low/none glow; all numbers and icons are static. Location pill is a button with no handler.
- **Configuration and dependencies:** Shared LiquidGlassCard (defaults draggable=true), lucide weather/location icons; static hard-coded Tbilisi forecast/date; remote Unsplash backdrop. Motion via shared wrapper.; source hashes and paths are recorded in catalog.json.
- **Limits:** Weather/date are fictional/stale sample values; location button does nothing. Cards remain draggable by default despite content not needing drag; controls lack current-data source and accessibility labels on weather icons. Fixed 2-column max-width layout; no reduced motion for drag/hover.
- **Flozio fit:** A surface treatment reference for real, time-sensitive operational summary cards only when backed by actual data; set draggable=false, show data freshness and remove inert location control.
- **Tags:** weather dashboard, static forecast, frosted cards, draggable-by-default, inert location.


## liquid-glass-mobile-icons

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Phone-control-panel mock: 4-column grid of nine 64px glass icon tiles plus two tall slider-shaped cards and a wide Focus pill, over a photo background. Icons depict rotate lock, notifications, volume, brightness controls, focus, flashlight, timer, camera and recording. No card has actual behavior.
- **Configuration and dependencies:** Shared LiquidGlassCard defaults (draggable=true) across all tiles; lucide icons; no props or state. Background remote Unsplash.; source hashes and paths are recorded in catalog.json.
- **Limits:** Every visual control is a draggable div/card rather than a button and has no action; sr-only labels are descendants but parent isn't interactive. Some cards use typo `rounded-ful`; no slider semantics/state; fabricated OS control imitation. Grid may be wide for small screens; shared SVG filter ID repeats many times causing ID collision. No reduced motion.
- **Flozio fit:** Do not imitate operational device controls as working Flozio features. The rounded glass tile treatment could accent an actual compact dashboard shortcut grid after semantic actions and non-draggable cards.
- **Tags:** mobile control-panel mock, glass icon grid, inert controls, many repeated SVG filter IDs, draggable tiles.


## liquid-glass-notification

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two stacked iOS-style notifications over a portrait photo. First card starts 410?90 and expands to 410?335 on click (draggable=false), revealing a larger preview; second remains a 410?90 notification. Glass uses lg backdrop blur, md inset edge, xl glow; a 400ms bouncy width/height transition comes from the shared card.
- **Configuration and dependencies:** Shared LiquidGlassCard; first uses expandable, explicit collapsed/expanded dimensions and draggable=false; second fixed dimensions, draggable default true. Next Image local app icon and `/og.jpg`; no state in wrapper.; source hashes and paths are recorded in catalog.json.
- **Limits:** Expanded state is toggled by any noninteractive click but has no button/keyboard semantics or aria-expanded. Fixed 410px width can overflow phones. Preview image alt `og` and icon alt generic; notification is vendor-branded/fake. Duplicate filter IDs. Second card is unintentionally draggable.
- **Flozio fit:** The expand-on-click notification preview is a useful pattern for real activity detail; expose it as a button with aria-expanded, responsive width and truthful notification content.
- **Tags:** expandable notification, glass blur, bouncy size transition, fixed width, nonsemantic expansion.


## liquid-glass-sidebar-menu

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A 280px glass sidebar card with Dashboard, Search, Sales Analytics, Notifications and Settings rows over a photo. Each row has hover background and icon; Dashboard is marked current. The whole panel is draggable within zero constraints, so it springs back after drag.
- **Configuration and dependencies:** Shared LiquidGlassCard, explicitly draggable, sm blur/sm glow, lucide; wrapper accepts optional className; static controls.; source hashes and paths are recorded in catalog.json.
- **Limits:** All nav rows are buttons with no handlers; active Dashboard uses aria-current='page' on a button. Entire sidebar is draggable despite no meaningful drag model, and each button can move card via event bubbling. Fixed 280px width; no reduced-motion; same fixed filter id.
- **Flozio fit:** Good simple visual navigation shell if actions become real and panel drag is disabled; keep semantic link navigation and indicate current route correctly.
- **Tags:** glass sidebar, navigation buttons, drag-to-spring, static routes, current-state mismatch.


## blur-vignette

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Composable static blur vignette overlaid on child media. Parent clips content into a rounded aspect-square container and provides radius/inset/transitionLength/blur context; `BlurVignetteArticle` places a full-size absolute backdrop-blur layer masked to reveal softened edges/corners while leaving the central region clear. Despite the prop name, transitionLength controls spatial mask softness, not duration.
- **Configuration and dependencies:** BlurVignette props classname (lowercase), children, radius=24px, inset=20px, transitionLength=44px, blur=6px; Article children/classname; exported useBlurVignetteContext. CSS utility in app/globals.css uses backdrop-filter and six mask gradients. No JS animation dependency.; source hashes and paths are in catalog.json.
- **Limits:** `blurclassname` is declared but never destructured/used. Custom property values are strings; invalid CSS lengths break mask. Mask implementation only defines `-webkit-mask-image`/size/position/repeat, so support is browser-dependent. Article requires provider context; if used outside, context defaults still apply. No movement or actual transition; child order/positioning must be intentional. `classname` casing differs from React convention.
- **Flozio fit:** Useful static media vignette if blur is a purposeful overlay and browser fallback is provided; no motion needed. Use clear API naming and an unmasked fallback for essential text.
- **Tags:** static blur vignette, CSS backdrop mask, provider context, no animation, WebKit mask.


## video-blur-vignette

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A 384px-tall remote video is autoplayed muted and looped inside a rounded vignette. It scales to 1.1 on hover; the full-size masked overlay blurs around the central clear region. Parameters: radius24px, inset10px, mask transition length100px, blur15px.
- **Configuration and dependencies:** Shared BlurVignette and Article; Next/Motion dependency not actually used; remote Pixabay MP4; wrapper imports cn/Next Image unused. Video `autoPlay muted loop`; no controls.; source hashes and paths are in catalog.json.
- **Limits:** Continuous autoplay with no poster, reduced-motion, visibility pause or accessible description; no standard-mask fallback. `content='true'` is an invalid/unneeded video attribute. Hover zoom isn't available to touch/keyboard. Outer class h-96/w-full with square default is overridden by className sizing.
- **Flozio fit:** Use only ambient nonessential video with poster/static alternative, reduced-motion behavior, working crop and appropriate mobile data handling.
- **Tags:** video vignette, masked backdrop blur, autoplay loop, hover zoom, no poster.


## blur-vignette-video

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Exact duplicate of `video-blur-vignette`: same 384px autoplay/muted/looping Pixabay video, hover scale1.1, radius24px/inset10px/softness100px/blur15px, same component wrapper and source hash.
- **Configuration and dependencies:** Same shared primitive, wrapper source and media as `video-blur-vignette`; no API or behavior difference.; source hashes and paths are in catalog.json.
- **Limits:** This is a duplicate registry name, not a distinct published flavor. Inherits continuous autoplay, no poster/reduced motion/accessibility fallback, WebKit-only mask and inert hover-only scaling.
- **Flozio fit:** Deduplicate selection/search while retaining its official registry URL; follow fit of `video-blur-vignette`.
- **Tags:** duplicate video vignette, exact source duplicate, autoplay loop, no reduced motion.


## blur-vignette-img

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two square image panels side by side at small+ breakpoints, each with a still portrait/photo and a masked 15px blur vignette around edges; radius24px, inset10px, gradient softness80px. No motion or interaction.
- **Configuration and dependencies:** Shared BlurVignette/Article and Next Image; two remote Freepik image URLs. No motion dependency; imports cn/React unused.; source hashes and paths are in catalog.json.
- **Limits:** Both images use generic `alt='grid'`; mask is WebKit-specific. At narrow sizes wrapper is not flex below sm but `w-fit` may lead to unexpected width; external image access/licensing/source terms are separate. No fallback on mask failure.
- **Flozio fit:** Could frame actual product screenshots/photos as decorative media, with descriptive alt and fallback. Not necessary for functional Flozio interface.
- **Tags:** image vignette, two-up gallery, static mask blur, external photos, generic alt.


## blur-vignette-card

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two square media cards with superhero and Halloween illustrations, each overlaid by a blurred-edge vignette; masked overlay includes a short UI-LAYOUT title and lorem-ipsum body in a 35%-height glass card. Radius15px, inset100px, mask softness200px and blur15px. Static composition.
- **Configuration and dependencies:** Shared BlurVignette/Article; remote Freepik images; no JS motion. Child Article carries title/body and custom class string.; source hashes and paths are in catalog.json.
- **Limits:** Image alts both say `grid`; lorem ipsum/vendor branding; mask is WebKit-only. `mt-auto` on overlay content has no flex parent in its class, so bottom alignment isn't actually established by source. Hard-coded card dimensions and unclear contrast over bright artwork; no fallback.
- **Flozio fit:** The image-plus-glass caption treatment may suit a real case-study or workflow preview, but use truthful imagery/copy, define a real bottom layout and maintain contrast/accessibility.
- **Tags:** glass caption card, image vignette, static blur mask, content overlay, layout caveat.


## liquid-gradient

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Gradient renderer builds four radial-gradient states from a required 17-color palette, then overlays seven rotated/scaled copies to form an animated liquid neon ring. The transform cycles through svg1?svg2?svg3?svg4?svg3?svg2?svg1; idle loop duration10s, hovered50s. Each state also interpolates gradient stop offsets/colors.
- **Configuration and dependencies:** Exports `Colors` (17 required color strings) and `Liquid({isHovered,colors,buttonType?})`; internal GradientSvg; Motion radialGradient/stops. buttonType is declared but unused; no palette defaults or reduced-motion prop.; source hashes and paths are in catalog.json.
- **Limits:** Every SVG defines the same fixed radial-gradient ID, repeated seven times per Liquid; multiple layers/components create many duplicate IDs and paint references may resolve to another instance. Two infinite animations per gradient plus seven layered copies are expensive. Motion stop transitions use duration0/repeat Infinity while animating arrays. Responsive scaling depends on surrounding CSS. No reduced-motion handling or accessible description; actual hover state is caller-owned.
- **Flozio fit:** Use only as a high-cost decorative CTA border for one prominent action, after unique IDs, reduced-motion/static alternative and lower-cost rendering are implemented; not for repeated cards.
- **Tags:** liquid gradient, SVG radial animation, 17-color palette, seven layered copies, infinite loop.


## liquid-gradient-components

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Large 208?176-ish GitHub link tile containing layered blurred blue glow and seven animated liquid-gradient shapes. Source state initializes `isHovered=false` but never changes it; the only animation mode is the 10s idle cycle. No label is rendered inside the link.
- **Configuration and dependencies:** Shared Liquid renderer, 17-color fixed blue palette, Motion; imports @repo/ui Github/Star and useState but doesn't use them. Anchor targets UI Layouts GitHub.; source hashes and paths are in catalog.json.
- **Limits:** Hover state is never updated and `buttonType` is ignored, so no hover-specific cycle or foreground action occurs. Anchor's SVG-only content has no accessible name/title. Repeated gradient IDs across all seven SVGs. Decorative, not a text/button component; no reduced motion.
- **Flozio fit:** Not a ready CTA; reuse only the moving glow treatment behind a real labeled action and pass interactive state correctly.
- **Tags:** gradient link tile, broken hover state, unlabeled anchor, duplicate SVG IDs.


## liquid-button

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Compact 128?43 Github button with a blurred oversized blue glow, animated seven-layer liquid gradient behind a layered black/silver face, five glowing border strokes and centered Github icon/text. Hover state switches gradient motion from a 10s to 50s loop; GitHub destination opens new tab.
- **Configuration and dependencies:** Shared Liquid renderer with fixed palette; `isHovered` set by mouseenter/leave on inner button; Motion; @repo/ui Github icon. Button has aria-label Get Started and is nested inside an anchor to the GitHub repo.; source hashes and paths are in catalog.json.
- **Limits:** Invalid nested interactive controls (`button` inside anchor) create conflicting link/button semantics; visible Github label conflicts with aria-label Get Started. Hover does not cover keyboard focus/touch, and no reduced-motion. Many duplicate radial-gradient IDs (7 per Liquid x2); costly infinite SVG gradient animations. Button itself has no action beyond parent link.
- **Flozio fit:** Could inspire a single decorative GitHub/community CTA if rebuilt as one semantic anchor or button, with focus-aware state, matching accessible name and reduced-motion static state.
- **Tags:** liquid gradient button, hover slow-down, nested interactive elements, aria-label mismatch, multiple SVG IDs.


## accordion

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Composable context accordion with one-open mode by default or a `multiple` mode. Trigger button switches active item; chevron rotates 180?. Panel mounts/dismounts with Motion height 0?auto and clip-path reveal, spring duration .3/.4s, no bounce. Optional custom icon removes built-in chevron.
- **Configuration and dependencies:** Exports Accordion(children,multiple=false,defaultValue), AccordionContainer (default two-column grid), AccordionWrapper, AccordionItem(value/className), AccordionHeader(children/customIcon/className), AccordionPanel(children/className/articleClassName). Requires direct AccordionItem children; Motion/react, lucide ChevronDown, cn.; source hashes and paths are recorded in catalog.json.
- **Limits:** In multiple mode `defaultValue` must be array; string silently initializes empty. Nonmultiple mode compares state to string, so an array default opens nothing. Default value prop is uncontrolled and later changes ignored. Header sets aria-expanded but not id; panel aria-labelledby points to a missing `accordion-header-*` ID. Items lack heading level; customIcon hides chevron entirely. No reduced-motion. AccordionContainer default 2 columns even for FAQs.
- **Flozio fit:** Good starting point for help/knowledge accordions after fixing default semantics and header-panel IDs; use single-open for short FAQ groups and honor reduced motion.
- **Tags:** accordion primitive, single/multiple modes, height and clip reveal, missing aria linkage, default value edge case.


## grid-layout-accordion

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Six help topics arranged as two independent accordion columns with three items each. One item per column starts open (item-2 and item-4); each panel uses shared height/clip reveal and chevron rotation. `AccordionContainer` overrides to one column below md and two columns at md+.
- **Configuration and dependencies:** Shared Accordion with two separately managed state instances inside AccordionWrapper; each defaultValue is valid single string. Shared Motion primitive and six fixed UI-component questions.; source hashes and paths are recorded in catalog.json.
- **Limits:** Because each column is a separate Accordion, two panels may stay open overall (one per column), which differs from one global single-open accordion. Shared aria-labelledby references missing IDs. Static lorem-like explanatory copy, no reduced motion; wrappers imported though AccordionWrapper only adds a div.
- **Flozio fit:** Could organize Flozio help by category in two columns, but decide whether open state is global or column-local and fix semantics/labels before use.
- **Tags:** two-column FAQ, independent accordion columns, staggered defaults, shared primitive.


## single-layout-accordion

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Single-column list of three UI FAQ items with Plus icons that rotate 45? to imply a close mark. Source passes `defaultValue` as an array but omits `multiple`, so the shared primitive's single mode compares each string to the array and no item opens initially; clicking one opens it. Panels animate height and clip reveal.
- **Configuration and dependencies:** Shared Accordion/Item/Header/Panel; customIcon removes built-in ChevronDown and Plus child is styled by group data-active; Motion. No external props.; source hashes and paths are recorded in catalog.json.
- **Limits:** Initial state bug: array defaultValue is invalid in nonmultiple mode, despite two entries suggesting both should start open. AccordionHeader is button with aria-expanded, but panel's aria-labelledby targets header ID never assigned. Import AccordionWrapper unused; no reduced motion.
- **Flozio fit:** Use the clean single-column composition after choosing a valid single-string default (or enable multiple with an array) and correcting aria linkage.
- **Tags:** single FAQ, plus-to-close icon, broken array default, shared accordion.


## multi-layout-accordion

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three vertically stacked FAQ rows; built-in chevron rotates as panels open and shared content height/clip transition plays. Intended multiple-open mode, but `defaultValue='item-2'` is a string while primitive only honors array defaults in multiple mode, so it starts with every row closed.
- **Configuration and dependencies:** Shared Accordion with `multiple=true`, Motion; only one string defaultValue supplied. Three static FAQ entries.; source hashes and paths are recorded in catalog.json.
- **Limits:** Invalid default type silently discards intended default. aria-labelledby on panel points to missing header IDs; no keyboard-specific behavior beyond native buttons; no reduced-motion. `AccordionWrapper` unused.
- **Flozio fit:** Good compact multi-open FAQ structure once defaultValue is an array and ARIA linkage is repaired.
- **Tags:** multiple FAQ, stacked layout, invalid string default, chevron rotation.


## faq-accordion

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Standalone three-item FAQ panel with first answer expanded initially; plus icon rotates 45? when active, and answer expands/collapses with 300ms height/opacity transition. This example reimplements state directly rather than using shared Accordion.
- **Configuration and dependencies:** Local activeIndex/activeItem state, Motion div/AnimatePresence, lucide Plus. The `activeItem` state is updated but never read; item data has title/description/imageUrl though imageUrl is unused.; source hashes and paths are recorded in catalog.json.
- **Limits:** Each native button has no onClick, so despite initial open state no item can be changed; no aria-expanded/controls; comment claims the click is handled on button but handler is missing. No reduced motion; unused activeItem/imageUrl; sample FAQ copy.
- **Flozio fit:** Treat as a visual prototype only. The shared accordion is a better behavioral basis after its semantics are fixed; do not use this inert variant in Flozio.
- **Tags:** FAQ panel, animated plus icon, inert buttons, custom state, separate implementation.


## slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** DualRangeSlider wraps Radix Slider in a 24px textured track with primary fill, two narrow vertical thumb handles and NumberFlow values. Number labels roll/fade on value changes (opacity250ms, number transform500ms); optional labelPosition top/bottom/static and left/right text around value.
- **Configuration and dependencies:** ForwardRef of Radix Root props plus labelPosition='top'/'bottom'/'static', typo prop `lableContenPos='right'`, and label (node or number formatter). Uses @radix-ui/react-slider, @number-flow/react, lucide GripVertical and cn.; source hashes and paths are recorded in catalog.json.
- **Limits:** Thumbs get Radix slider semantics but no explicit accessible labels; formatter text is not associated. For uncontrolled value, thumb count is inferred as two from [min,max] while Radix's own default may differ; no value/min/max guards. Static labels render every thumb's label at the same absolute right-0 coordinate and overlap. Typo in prop. No reduced-motion mode for NumberFlow. Track uses touch-none, Radix handles pointer/keyboard.
- **Flozio fit:** Useful for real numeric ranges like budget/date filters if labels are uniquely associated and static positioning is corrected; use `label` formatter only for readable units, and honor reduced motion.
- **Tags:** Radix dual range, NumberFlow counter, top/bottom/static labels, keyboard via Radix, label overlap.


## dual-range-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A single 60%-width controlled temperature-like dual-thumb range from 0?100, initialized [0,100], with a degree-C label beside both animated values. State updates continuously from Radix onValueChange; thumb NumberFlow values animate.
- **Configuration and dependencies:** Shared DualRangeSlider; controlled two-value array, min0/max100/step1; `label={() => '?'}`; default label right of value and above thumbs.; source hashes and paths are recorded in catalog.json.
- **Limits:** Local `celPer` state is unused; typo/copy displays mojibake degree symbol in source. No explicit aria labels for min/max thumb. Example is a generic range, but endpoint degree labels imply temperature.
- **Flozio fit:** Use dual-thumb form for true interval filtering, with named low/high endpoints and controlled state; don't imply temperature unless units are accurate.
- **Tags:** controlled dual range, two endpoints, unit label, NumberFlow.


## position-range-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two controls demonstrate label position: first dual range has currency symbol placed left of each numeric endpoint; second single-thumb [70] uses degree symbol on bottom. Both are 0?100 step1, controlled; NumberFlow values update as pointer/keyboard changes.
- **Configuration and dependencies:** Shared primitive; first `lableContenPos='left'` and default top label, second `value={[celPer]}`, `labelPosition='bottom'`, right label; React controlled state.; source hashes and paths are recorded in catalog.json.
- **Limits:** Only second state is used; `values` state for first range updates correctly. Degree character is mojibake in source. One thumb has same range primitive but slider can still require accessible name. No reduced motion.
- **Flozio fit:** The side/bottom placement variants can match dense filter forms; choose one label placement consistently and expose endpoints to assistive tech.
- **Tags:** dual and single range, left unit label, bottom unit label, positioning flavors.


## static-range-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Single thumb slider from 0?100 with value shown as a fixed-position label above the right end of the track rather than attached to its thumb. Controlled at 70; number rolls as state changes.
- **Configuration and dependencies:** Shared primitive; one value [celPer], labelPosition='static', degree formatter; onValueChange updates state.; source hashes and paths are recorded in catalog.json.
- **Limits:** Static label placement uses right-0 for each value and does not track thumb position; for multiple thumbs the values overlap. Mojibake degree unit, no explicit accessible slider name and no reduced-motion behavior.
- **Flozio fit:** Use only when a stable endpoint readout is desired; for live thumb position prefer thumb-attached labels and provide a properly associated label.
- **Tags:** single range, static label, fixed endpoint readout, NumberFlow.


## showhide-pass

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A fixed 24rem password field toggles between password/text input types by clicking an absolutely positioned Eye/EyeOff icon. The input is uncontrolled; there are no props, submit behavior, validation, or animation beyond a static icon swap. Imports lucide-react and React useState.
- **Dependencies and configuration:** source-specific details are recorded above and in catalog.json, including the shared Radix HoverCard dependency for hover variants.
- **Limitations:**  the toggle is a clickable div rather than a keyboard-operable button, has no accessible name/state, the fixed id="pass" collides across instances, and w-96 can overflow a narrow container. No reduced-motion concern.
- **Flozio fit:** A minimal reveal-password field is a useful form detail. Replace the clickable div with a named button, make the ID unique per instance, and use a responsive width before reuse.
- **Tags:** password input, show hide toggle, uncontrolled input, eye icon, nonsemantic toggle.


## pass-strengthindicator

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Controlled local password state feeds five checks: length >=8, ASCII digit, lowercase, uppercase, and a printable ASCII punctuation range. The score drives a colored 0?100% fill, labels (0?3 map to entry/weak/medium/strong; 4 and 5 both map to Very Strong), and a requirement checklist; width transitions over 500ms. Eye button has an accessible show/hide name. Direct dependency lucide-react; React hooks; no public props.
- **Dependencies and configuration:** source-specific details are recorded above and in catalog.json, including the shared Radix HoverCard dependency for hover variants.
- **Limitations:**  progressbar aria-valuemax is 4 while aria-valuenow can reach 5 and width divides by 5; initial empty field is aria-invalid; strength text is not live-announced; no reduced-motion rule; w-96 is fixed; punctuation/length rules are only a simple heuristic.
- **Flozio fit:** Useful as a registration-form strength pattern if its score semantics are corrected and the message is announced accessibly; avoid presenting a regex checklist as a complete password-security estimate.
- **Tags:** password strength, five requirement checks, animated progress fill, show hide toggle, aria progressbar mismatch.


## pass-strength-dotted-indicator

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Same five ASCII-oriented checks and local score as pass-strengthindicator, with five green pill segments filling cumulatively from pale to dark instead of an animated continuous bar. At score 5 the label still clamps to Very Strong; Eye button is named. Direct dependency lucide-react; React hooks; no public props.
- **Dependencies and configuration:** source-specific details are recorded above and in catalog.json, including the shared Radix HoverCard dependency for hover variants.
- **Limitations:**  segments have no progressbar semantics or accessible value; requirement list announces met/unmet via sr-only text but the changing strength message is not a live region; initial empty value is implicitly weak and has no aria-invalid field state; fixed w-96; the regex heuristic is not a full security measure. No segment motion or reduced-motion branch.
- **Flozio fit:** The five segment meter communicates incremental checks in a compact form; add progress semantics and live status only if the user needs that feedback, and do not overstate security from rule count.
- **Tags:** password strength, five segmented meter, requirement checklist, show hide toggle, no progress semantics.


## pass-strength-hover-indicator

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Shares the five-check local scorer with the other variants and a five-segment green meter; the requirement checklist is disclosed in a local Radix HoverCard after a 200ms open delay. Score is conveyed mainly by green shade on the Info icon and segment count; there is no strength text. The Radix HoverCard trigger is expected to support focus, but its icon-only button has no explicit accessible name. Imports lucide-react, React hooks, and the local hover-card wrapper backed by @radix-ui/react-hover-card. No public props.
- **Dependencies and configuration:** source-specific details are recorded above and in catalog.json, including the shared Radix HoverCard dependency for hover variants.
- **Limitations:**  fixed w-96, no progress semantics, color is the main score cue, no reduced-motion policy for wrapper animations, simple heuristic; input aria-describedby references password-strength which is not rendered.
- **Flozio fit:** A compact form pattern that moves detailed requirements into a hover/focus card; ensure the info control has an accessible name and add a visible strength label so color is not the only summary.
- **Tags:** password strength, hover card requirements, five segmented meter, color-only status, Radix hover card.


## pass-strength-inline-indicator

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Uses the same five requirement scorer; the strength is expressed by the password input border color and a 200ms Radix HoverCard on the Info icon, with the requirements inside the card. There is no visible strength label or meter. Eye button has a show/hide name. Imports lucide-react, React hooks, and local HoverCard based on @radix-ui/react-hover-card; no public props.
- **Dependencies and configuration:** source-specific details are recorded above and in catalog.json, including the shared Radix HoverCard dependency for hover variants.
- **Limitations:**  aria-describedby="password-strength" points to no element; the input gets cursor-pointer despite being an ordinary text field; icon-only hover trigger has no explicit accessible name; status depends on color; fixed w-96; no reduced motion handling; same simplistic regex rules.
- **Flozio fit:** The border-color treatment is a low-height status cue, but pair it with explicit text and non-color feedback; remove the misleading pointer cursor and repair its dangling description reference.
- **Tags:** password strength, inline border color, hover card requirements, color-only status, dangling aria-describedby.


## confirm-pass-check

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two controlled fields share one visibility state, so the single Eye button reveals/hides both. Password strength uses the same five checks and a Radix HoverCard checklist; score is shown only through the Info icon color. Confirmation comparison stays neutral until nonempty, then applies green/red border and renders ?Passwords do not match? only for a mismatch; aria-invalid is set on mismatch. Imports lucide-react, React hooks and local HoverCard backed by @radix-ui/react-hover-card; no public props or submit handler.
- **Dependencies and configuration:** source-specific details are recorded above and in catalog.json, including the shared Radix HoverCard dependency for hover variants.
- **Limitations:**  password aria-describedby references absent #password-strength; mismatch message is not associated with the field or live-announced; one toggle controls both fields; hover trigger lacks explicit accessible name; w-96 fixed; color carries much of validity; no reduced-motion handling; simplistic strength heuristic.
- **Flozio fit:** Useful as a form-validation layout for password plus confirmation, after separating visibility toggles if desired and connecting mismatch feedback to the confirmation field for assistive technology.
- **Tags:** password confirmation, mismatch feedback, shared visibility toggle, hover card requirements, validation state.


## tags-input

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Controlled tags editor: Enter or comma commits a trimmed nonduplicate tag; clicking a tag loads it into an inline editor, and blur commits or removes an emptied edit. Each tag has a delete control. It flex-wraps within a bordered field. No animation; React state/ref/effect plus local cn, no third-party dependency. Limits: clickable tag divs are not keyboard controls; delete button has no type or accessible label and tag values are used as keys (duplicates prohibited on add but supplied tags may duplicate); blur can commit while focus moves to the nested remove button; editing input hides the add input only visually; inline width calculation is inconsistent; no labels/announcements for the tag collection.
- **Configuration and dependencies:** See item source paths, hashes, and declared dependencies in catalog.json; this entry distinguishes the shared primitive from its example configuration.
- **Flozio fit:** Useful for metadata entry with compact chip editing, after converting chips to semantic buttons and making keyboard navigation, focus/blur behavior, and removal announcements deliberate.
- **Tags:** tag input, editable chips, enter or comma commit, remove tags, controlled state.


## tags-input-components

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Documentation example mounts the shared TagsInput in a centered max-width wrapper, with parent-owned tags state and default editTag=true. This is the same source implementation as tags-input, not a distinct component flavor; wrapper width is max-w-xl and lg:w-96. Example imports unused useEffect/useRef. No added dependencies or behavior.
- **Configuration and dependencies:** See item source paths, hashes, and declared dependencies in catalog.json; this entry distinguishes the shared primitive from its example configuration.
- **Flozio fit:** Use only as the canonical editable demo for the shared tags primitive; the example does not add validation, labels, or keyboard support.
- **Tags:** tag input example, editable tags, shared primitive, same source as tags-input.


## tags-input-no-edit

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Same shared TagsInput in a narrower max-w-md wrapper but sets editTag=false, so tag clicks no longer enter edit mode; Enter/comma addition and delete remain. Same source and no motion, with no dependencies beyond React and local cn. Example imports unused effects/ref.
- **Configuration and dependencies:** See item source paths, hashes, and declared dependencies in catalog.json; this entry distinguishes the shared primitive from its example configuration.
- **Flozio fit:** The non-editable chip flavor fits tokenized filters/recipients; it still needs accessible remove names and coherent keyboard/focus behavior.
- **Tags:** tag input example, noneditable chips, editTag false, shared primitive.


## phone-input-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Composite phone field combines react-phone-number-input with a flag country selector, searchable country popover, calling codes and phone entry; form example adds required/valid-number Zod validation and submit alert. Country choices are Radix-backed Popover/Command/ScrollArea wrappers; selected country is marked with Check. No custom animation beyond the popover wrapper. Dependencies include react-phone-number-input, lucide-react, local Button/Command/Popover/ScrollArea and, in the example, react-hook-form, @hookform/resolvers and zod. Limits: country-select trigger shows flag/chevrons without an explicit accessible name; validation error is not aria-linked; demo uses alert; country data and formatting are external-package behavior.
- **Configuration and dependencies:** See item source paths, hashes, and declared dependencies in catalog.json; this entry distinguishes the shared primitive from its example configuration.
- **Flozio fit:** Strong fit for profile/contact forms where international calling codes are needed; provide a clear country button name, associate errors, and retain real validation.
- **Tags:** international phone input, country search, calling code, flag selector, Zod validation, form example.


## phone-input

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Forward-ref wrapper around react-phone-number-input: renders flag and country selector plus the underlying formatted phone input, coercing undefined onChange to an empty string. Country popover uses a searchable command list, scroll area and checkmark. No custom motion. Dependencies: react-phone-number-input and flags, lucide-react, plus local Button/Command/Popover/ScrollArea wrappers. Limits: country trigger contains only flag and chevrons, with no explicit accessible label; selection filtering only removes entries without values; component delegates formatting/validation to dependency and exposes its props rather than adding validation.
- **Configuration and dependencies:** See item source paths, hashes, and declared dependencies in catalog.json; this entry distinguishes the shared primitive from its example configuration.
- **Flozio fit:** Useful as a reusable international telephone field when paired with a visible label and a named country selector.
- **Tags:** international phone input, forward ref, country popover, search countries, format delegated.


## datetime-input

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Smart date/time composite pairs a natural-language text field (chrono-node parse on Enter/blur) with a popover calendar and a 96-slot quarter-hour time list. Props control calendar/time visibility, value and onValueChange; when both visibility flags are equal it forces both controls on. Selecting date preserves existing time; selecting a time changes hour/minute in 15-minute increments. Date/time field formats in en-US local time. Dependencies: chrono-node, react-day-picker via local Calendar, local Button/Popover/ScrollArea; no animation beyond popover and smooth scroll. Limits: parse-validation regex is unused; invalid text stays visible without error while value remains old; the time options are clickable <li> elements with tabIndex but no role/button semantics and misleading aria-label="currentTime"; time-list ids are global and collide across instances; it logs selected hour to console and uses unconditional smooth scroll; useEffect runs document lookups; reduced motion is not honored; empty Time produces NaN comparisons; showCalendar=false and showTimePicker=false unexpectedly means show both.
- **Configuration and dependencies:** See item source paths, hashes, and declared dependencies in catalog.json; this entry distinguishes the shared primitive from its example configuration.
- **Flozio fit:** Potentially useful for scheduling when its natural-language entry, timezone assumptions, keyboard model, invalid-input feedback and reduced-motion behavior are tightened; the 15-minute list is not arbitrary-minute time entry.
- **Tags:** smart datetime, natural language parsing, calendar popover, 96 quarter-hour options, date and time visibility flags, chrono-node.


## datetime-input-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Default full date-and-time example: parent controls optional Date state and passes it to shared SmartDatetimeInput with both calendar and time picker enabled (the primitive defaults both on); wrapper max-w-md. Callback only stores state and logs it; selected value display is commented out. No unique flavor behavior beyond the shared implementation.
- **Configuration and dependencies:** See item source paths, hashes, and declared dependencies in catalog.json; this entry distinguishes the shared primitive from its example configuration.
- **Flozio fit:** Use as the full calendar-plus-time configuration reference, but remove demo logging and provide visible selected-value or submission feedback.
- **Tags:** datetime example, calendar and time, controlled Date, shared primitive.


## time-picker

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Example sets showCalendar=false/showTimePicker=true, presenting natural-language time input plus the quarter-hour selector; when a prior value exists, a parsed time keeps that date. No unique primitive or custom styling beyond shared wrapper. Its parent stores and logs the Date; no result display. Limits inherited: time still starts from current date when unset; 15-minute increments and nonsemantic list items.
- **Configuration and dependencies:** See item source paths, hashes, and declared dependencies in catalog.json; this entry distinguishes the shared primitive from its example configuration.
- **Flozio fit:** Fits approximate meeting/reminder time selection when quarter-hour precision is sufficient and the time options receive accessible listbox/button semantics.
- **Tags:** time-only flavor, natural language time, quarter-hour selector, shared datetime primitive.


## date-picker

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Example sets showCalendar=true/showTimePicker=false, presenting calendar plus natural-language date entry; selected dates are normalized to midnight and a prior time is discarded. Parent stores/logs Date; no result display. No independent animation/logic outside shared primitive. Inherits the shared calendar trigger, parser, and validity/keyboard limitations.
- **Configuration and dependencies:** See item source paths, hashes, and declared dependencies in catalog.json; this entry distinguishes the shared primitive from its example configuration.
- **Flozio fit:** Useful for date-only scheduling and filters; expose the selected date, define timezone/date-only semantics, and validate parsed input.
- **Tags:** date-only flavor, calendar, natural language date, midnight normalization, shared datetime primitive.


## multi-selector

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Popover multiselect with search, select-all, removable badges, overflow summary (default maxCount=3), clear/close controls and optional option icons. Internal selection is initialized from defaultValue and emitted via onValueChange; defaultValue changes later do not sync. Options support disabled entries, but select-all filters disabled options and mistakenly treats them as an all-selected state when only enabled entries are selected. Imports lucide-react, React and local Button/Command/Popover; no custom animation despite animation prop except an inline duration on overflow badge. Limits: X and XCircle icons inside the trigger button are nonsemantic click targets; trigger lacks aria-multiselect summary; asChild prop is unused; animation is declared but no animation class is applied; disabled items remain in list and mark has no semantics.
- **Configuration and dependencies:** See source paths, hashes, props and dependency metadata in catalog.json. Example-specific behavior is separated from the shared primitive.
- **Flozio fit:** Useful for assigning several labels/categories when selected values are controlled or resettable and nested remove/clear controls are made accessible.
- **Tags:** multi-select, searchable popover, removable badges, select all, max visible count, disabled options.


## multi-selector-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Example uses five framework options with icons, two defaults, one disabled option, search, maxCount=3 and a centered fixed-width layout. The selected values are parent state but the primitive also initializes internal state once; the example does not render the commented selected-value list. Imports unused React default. No added motion or independent behavior.
- **Configuration and dependencies:** See source paths, hashes, props and dependency metadata in catalog.json. Example-specific behavior is separated from the shared primitive.
- **Flozio fit:** A clear multi-select example with disabled-option treatment; render the selected values or otherwise show the callback has an effect, and use a responsive wrapper.
- **Tags:** multi-select example, framework options, two preselected, one disabled, shared primitive.


## file-upload

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Composable dropzone provider built on react-dropzone, exposing FileInput, FileUploaderContent and FileUploaderItem; it handles accepted/rejected files, max-file/size toast messages, drag accept/reject overlays, removal, orientation/direction classes, and attempts arrow/Enter/Delete keyboard handling. Context tracks selected item index. Dependencies: react-dropzone, sonner, lucide-react and React. Limits: root captures and prevents every key but item focus/tabIndex is not managed; checks `e.key === "Space"` rather than the standard space value; onDrop treats empty acceptedFiles array as truthy, so its error path is unreachable; several callbacks omit dropzoneOptions/maxSize from dependencies; isFileTooBig state depends on callback events; item removal names are index-only; no reduced-motion treatment; URL cleanup is delegated to consumers.
- **Configuration and dependencies:** See source paths, hashes, props and dependency metadata in catalog.json. Example-specific behavior is separated from the shared primitive.
- **Flozio fit:** Good foundation for form attachments with explicit validation and deletion, after repairing keyboard/focus management and object URL lifecycle in previews.
- **Tags:** file upload, drag and drop, file validation, size and count limits, remove files, react-dropzone.


## file-upload-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Demonstrates five-file, 4MB multi-upload with an outlined drop area and a vertical list of filenames with paperclip icons. Uses local state and the shared uploader. It does not set accepted MIME options, so the primitive defaults to image/* and video/* with selected extensions despite the copy saying SVG, PNG, JPG or GIF (SVG is not in default extensions). No animation beyond drag-state border/background transition. Limits inherited from primitive; fixed w-96 wrapper; name list is clipped and no upload progress/server transfer exists.
- **Configuration and dependencies:** See source paths, hashes, props and dependency metadata in catalog.json. Example-specific behavior is separated from the shared primitive.
- **Flozio fit:** Fits a basic local file selection step if copy matches the actual accepted types and width responds to mobile; this only selects browser File objects and does not upload them.
- **Tags:** file-upload example, filename list, vertical dropzone, 5 files, 4MB each, local selection only.


## chat-form-dropzone

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Chat composer example shows a paperclip upload control that changes size/style when files exist, image thumbnails, per-file remove overlays, and a free-text message input. Accepts jpg/png only, max four files at 1MB, and uses Image with URL.createObjectURL for previews. `message` state is unused and the message input is uncontrolled, so no submit/send behavior. No upload network action. Limits: object URLs are created during render and never revoked; fixed w-96; attachment button label is sr-only but not guaranteed to describe the dropzone purpose; uploaded images only; shared keyboard issues.
- **Configuration and dependencies:** See source paths, hashes, props and dependency metadata in catalog.json. Example-specific behavior is separated from the shared primitive.
- **Flozio fit:** Useful visual pattern for attachments beside a message composer, but it is only a local mockup; revoke object URLs, wire message state and send behavior, and constrain the preview rail responsively.
- **Tags:** chat attachment, image thumbnails, message composer mockup, paperclip control, local object URLs, no send action.


## imgpreview-dropzone

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Image-only dropzone accepts jpg/png/gif, up to four files and 1MB each; displays 80px thumbnails in a horizontal row with remove overlays, using URL.createObjectURL. The shared uploader supplies drag feedback and removal. `FileSvgDraw` copy says SVG is accepted, but accepted config omits SVG. No upload action or animation beyond shared drop state. Limits: object URLs are not revoked; fixed w-96 and horizontal thumbnail strip can overflow; preview alt repeats the filename while remove control is index-named; shared keyboard/focus issues.
- **Configuration and dependencies:** See source paths, hashes, props and dependency metadata in catalog.json. Example-specific behavior is separated from the shared primitive.
- **Flozio fit:** Useful for image attachments or avatar batches if copy and MIME rules agree, preview URLs are released, and the row wraps or scrolls accessibly on narrow screens.
- **Tags:** image upload, thumbnail preview, horizontal file list, 4 files, 1MB limit, accepted-type copy mismatch.


## linear-modal

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Composable portal dialog that morphs between trigger/content with Motion layoutId, spring scaling/opacity, blurred gradient backdrop and a custom focus loop. Escape/backdrop/close dismiss; content attempts focus on first control and body scroll lock. Children support title/description/image/close pieces. Dependencies: motion/react, lucide-react, React portal/hooks and local cn. Limits: DialogTrigger is a div role=button with no tabIndex, so keyboard activation cannot normally reach it; supplied triggerRef is not wired to provider context and focus restoration fails; DialogContent labels refer to a title id never assigned; global Escape listeners are registered independently; body overflow is reset to empty rather than restored; no inert background; reduced motion absent; DialogContainer style prop is declared but ignored. This is a bespoke modal, not a complete dialog primitive.
- **Configuration and dependencies:** Item paths and source hashes are recorded in catalog.json.
- **Flozio fit:** The shared-image-to-dialog transition could support a case-study/gallery reveal; for product use, replace its partial focus management with a proven accessible dialog foundation and respect reduced motion.
- **Tags:** morphing dialog, shared layout transition, portal, spring animation, focus loop incomplete, backdrop blur.


## linear-modal-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three image cards are each wrapped in their own Dialog; clicking a card opens a large scrollable detail surface with shared image/title morph, delayed description entrance, radial blurred backdrop and explicit close button. Spring transition is configured. Uses vendor preview assets and fixed descriptions. Limits inherited from Dialog; card wrapper is a nonfocusable div role=button and contains a nested Plus button; dialog title id does not satisfy aria-labelledby; image alt is empty; missing keys on mapped fragments; fixed desktop-width layout and remote/demo copy.
- **Configuration and dependencies:** Item paths and source hashes are recorded in catalog.json.
- **Flozio fit:** Good gallery/detail transition reference for evidence or use-case cards, provided the card becomes a single semantic trigger and modal accessibility/responsiveness is repaired.
- **Tags:** image gallery dialog, shared layout morph, radial backdrop, description entrance, three cards, nested controls.


## linear-modal-center-content

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Same three-card Dialog flow but centered within full-height wrapper and with fixed 18rem trigger cards; modal content nests an 80vh scroll panel and large image, with the same spring morph and description entrance. Images use remote Unsplash URLs. No extra component logic over shared Dialog. Limits: shared focus/label issues; trigger remains nonfocusable div and nests a button; empty image alt; missing list keys; fixed card widths and oversized title may crowd small viewports; sample marketing text is not Flozio copy.
- **Configuration and dependencies:** Item paths and source hashes are recorded in catalog.json.
- **Flozio fit:** Use its centered, scrollable detail composition as a pattern for media-rich records, after making the modal accessible and sizing card/content fluidly.
- **Tags:** centered modal, scrollable detail, image morph, large title, remote images, shared dialog behavior.


## linear-modal-standalone

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Standalone implementation replaces the component kit with a draggable horizontal card carousel and a custom portal dialog: cards drag on x with elastic spring constraints; card/image/title layoutIds morph into a max-500px modal, whose description fades/slides in after 100ms; backdrop fades and X closes. It includes Escape and body scroll lock, a close button, and tags. Dependencies: motion/react, React and portal; no icon package because Plus/X come from lucide-react. Limits: item list is hard-coded; carouselWidth is measured only once and not on resize; card tabIndex=i makes all cards positive-tab-order except first while still custom role button; click and keyboard card activation exist; dialog lacks aria-modal and focus trap/restore; background not inert; no reduced motion; body class cleanup can conflict with other overlays; remote sample images and fixed copy.
- **Configuration and dependencies:** Item paths and source hashes are recorded in catalog.json.
- **Flozio fit:** A horizontal case-study/gallery with morphing detail view could be visually useful, but the carousel needs resize-aware constraints and the dialog needs full modal semantics and focus control.
- **Tags:** draggable horizontal gallery, spring drag, shared-layout dialog, delayed description, tag list, custom modal incomplete.


## gallery-modal-accordion

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Eleven-image horizontal accordion gallery with one selected image expanded to 250px and remaining images squeezed to responsive 14?50px widths; hover selects (mouseleave reselects the same item), tap scales, click opens a blurred full-screen overlay with shared-layout image morph and delayed title/description reveal. Escape and backdrop close. Uses Motion, Next Image and hard-coded Unsplash content. Limits: thumbnails are nonfocusable images with no button semantics or meaningful alt; no explicit close button, focus management, dialog role/label or aria-modal; modal fixed 400px square; mobile uses narrow image strips; duplicate object keys and unkeyed fragments; imported AnimateSharedLayout unused; body class cleanup can interfere with other overlays; no reduced motion.
- **Configuration and dependencies:** See item source paths, hashes, data source and dependency metadata in catalog.json.
- **Flozio fit:** A compact visual portfolio strip with an image detail overlay, after making the thumbnails keyboard-operable and giving the detail view a proper accessible dialog and close control.
- **Tags:** accordion gallery, hover selection, shared image morph, blur backdrop, eleven images, custom modal incomplete.


## gallery-modal-unsplash

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Masonry Unsplash image grid with once-only in-view reveal, hover scale/title overlay, loading pulse and failed-image state; click opens a backdrop-blurred modal with previous/next arrows, animated horizontal image slides, staggered title/tags/description, image count and close. Arrow keys navigate, Escape closes, and a custom Tab loop is attempted; body scroll is locked. Uses Motion, Next Image, lucide-react, local gallery data. Limits: cards are role=button with keyboard support, but no accessible name or aria-haspopup; modal does not move initial focus or restore it; background is not inert; scroll lock resets a shared class; smooth scrolling ignores reduced motion; Download link is intentionally disabled with href="#" and preventDefault; fixed image section height; remote sample media and vendor content.
- **Configuration and dependencies:** See item source paths, hashes, data source and dependency metadata in catalog.json.
- **Flozio fit:** Strong gallery/detail pattern for visual case studies where browsing and next/previous context matter; replace inert Download and complete modal focus behavior before use.
- **Tags:** masonry image gallery, scroll reveal, skeleton loading, image modal, previous next navigation, staggered content, focus trap attempt.


## gallery-modal-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Image grid opens a full-screen blurred modal with a large shared-layout image and a vertically draggable thumbnail rail; selecting a thumbnail updates the large image with a delayed fade, and Escape/backdrop/X close. Rail drag is constrained from a measured scroll-height difference when opened. Uses Motion, Next Image, React, local site gallery data. Limits: grid images are clickable divs without button/keyboard semantics; close button has no accessible name; no modal role, aria-modal, focus trap, focus move/restore; thumbnail loop has key placement errors and duplicate keys; constraints are measured only on open and not on resize; `hight` and imported LayoutGroup/useMotionValue are unused; remote/vendor images; no reduced motion; body scroll class is globally toggled.
- **Configuration and dependencies:** See item source paths, hashes, data source and dependency metadata in catalog.json.
- **Flozio fit:** Useful as a gallery browsing layout with a thumbnail selector, but make the grid/rail operable without dragging and implement an accessible dialog before reuse.
- **Tags:** image gallery, vertical draggable thumbnails, shared layout image, blur modal, thumbnail selection, custom modal incomplete.


## dialog

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** FramerModal is a controlled-or-internal-state portal-style overlay rendered in place: a blurred full-screen backdrop fades in, and a translucent max-width panel fades/slides upward; backdrop, Escape and an X icon close it. Body scrolling is locked by a global class. ModalContent is only a fragment wrapper. Dependency motion/react and lucide-react. Limits: no dialog role, aria-modal, accessible label, focus transfer/trap/restore or background inertness; close icon button has no accessible name/type; the global Escape handler closes any mounted FramerModal; body class removal can override another overlay; no reduced-motion handling; API calls it FramerModal though source uses motion/react.
- **Configuration and dependencies:** See item source paths and hashes in catalog.json.
- **Flozio fit:** A restrained edit form overlay is a familiar pattern, but use an accessible dialog primitive and ensure focus, labels and nested overlay behavior before production.
- **Tags:** animated dialog, fade and rise, blur backdrop, controlled or internal open state, incomplete dialog semantics.


## dialog-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Centered Open Dialog button opens the shared FramerModal with profile name/username fields and a save-style acknowledgement button that closes it. Input labels are visible but lack htmlFor association; the button does not persist profile changes. No unique motion beyond shared overlay. Limits inherited: overlay lacks dialog semantics and focus management; its X has no name; sample personal data is hard-coded; this is a presentation demo, not a working profile editor.
- **Configuration and dependencies:** See item source paths and hashes in catalog.json.
- **Flozio fit:** Useful visual baseline for small form dialogs; connect labels and real save behavior and replace the overlay core with accessible dialog behavior.
- **Tags:** profile edit dialog, two text fields, acknowledgement close, sample data, shared FramerModal.


## media-modal

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Clicking a media tile morphs it into an 80%-wide, 90%-high panel with spring layout transition and blurred backdrop; image closes by clicking the image or backdrop, while video becomes autoplay/muted/loop with native controls and a close button. Supports imgSrc, videoSrc and className. Dependencies motion/react, lucide-react, local useMediaQuery import (unused), React. Limits: trigger is a nonfocusable clickable div; panel has no dialog role or labels/focus management; explicit close exists only for video; thumbnail image alt is hard-coded lamp text unrelated to supplied media; no reduced motion; video autoplay can be intrusive; `imgSrc` and `videoSrc` together render both and behavior is ambiguous.
- **Configuration and dependencies:** See item source paths and hashes in catalog.json.
- **Flozio fit:** Useful for media-rich project previews when the launch control is semantic, captions/alt come from caller data, and autoplay and motion respect user preferences.
- **Tags:** image modal, video modal, shared layout morph, native video controls, autoplay muted loop, incomplete dialog semantics.


## media-modal-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two side-by-side MediaModal examples show one remote Unsplash image and one Pexels video; the image opens as a morphing view and closes on image/backdrop click, while video opens with native controls and X. Fixed two-column grid and full-height cards, with no additional business logic. Uses remote assets. Limits inherited from MediaModal: nonkeyboard trigger, broken fixed alt, no image close button except clicking image/backdrop, and no accessible modal semantics; responsive columns are not specified.
- **Configuration and dependencies:** See item source paths and hashes in catalog.json.
- **Flozio fit:** A quick side-by-side example of image and video behavior, but responsive stacking and meaningful caller-provided descriptions are needed for use.
- **Tags:** media modal example, image and video, two-column layout, remote media, shared primitive.


## imagemodals

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two-item image/video carousel rendered as horizontally draggable Motion cards; click opens a large shared-layout portal with blurred backdrop, media and close button. Video gets native controls; Escape/backdrop/X close. Constraints are measured once from carousel dimensions. Uses motion/react, lucide-react, React portal and remote image/video URLs; imports a transition from local utils. Limits: card wrappers use tabIndex 0/1 but no role or keyboard handler; incorrect lamp-specific alt on arbitrary image; duplicate object keys/unkeyed fragments; initial selected index 5 is outside its two-item array until a card is clicked; no focus trap, focus move/restore, aria-modal or background inertness; measurement does not update on resize; autoplay video; no reduced motion; body class globally toggled.
- **Configuration and dependencies:** See item source paths and hashes in catalog.json.
- **Flozio fit:** A draggable media picker with a modal reveal could support a project gallery, but the trigger keyboard behavior, initial state and dialog accessibility must be corrected first.
- **Tags:** draggable media carousel, image and video modal, shared-layout reveal, keyboard handling missing, measurement on mount, autoplay video.


## responsive-modal

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** ResponsiveModal chooses a centered spring scale/fade modal at >=768px and a bottom Vaul drawer below that breakpoint; it supports internal or controlled open state and detects only direct ResponsiveModalTrigger children. Mobile receives Vaul drag/dismiss behavior and a grab handle; desktop adds a close button; content is shared. Dependencies: vaul, motion/react, lucide-react, React portal and local cn. Limits: non-asChild trigger is a nonsemantic clickable div; child matching by exact component type excludes wrapped/fragments; desktop has no Escape handling, dialog role, aria labels, focus trap/restore or background inertness; `classname` is lowercase unlike conventional className; trigger cloning replaces the child onClick wrapper (it does invoke original); desktop close button lacks type; desktop and mobile semantics differ; no reduced-motion path.
- **Configuration and dependencies:** Source paths, hashes, options and dependencies are in catalog.json.
- **Flozio fit:** The responsive modal-to-drawer pattern is useful for lightweight forms; keep Vaul mobile interaction but complete desktop dialog semantics and normalize the trigger API.
- **Tags:** responsive modal, desktop dialog, mobile drawer, 768px breakpoint, Vaul, spring scale transition.


## responsive-modal-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Example opens a responsive profile-image form from a motion button; at mobile width it appears as a bottom drawer, and on desktop as a spring modal. Submit shows a success toast but does not close the surface or read the selected file; useMediaQuery, useState, and motion.button imports include unused values from prior demo code. The file input has no associated visible label. Limits inherited: incomplete desktop modal focus/semantics, no file preview or upload action, and breakpoint changes can switch presentation while open.
- **Configuration and dependencies:** Source paths, hashes, options and dependencies are in catalog.json.
- **Flozio fit:** Good example of choosing a mobile drawer and desktop dialog for the same task, but the form is only illustrative and needs file handling, label association and real save behavior.
- **Tags:** responsive form, profile image, desktop modal, mobile drawer, toast-only submit, file input demo.


## directional-drawer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Vaul-backed controlled/uncontrolled drawer configurable from left/right/top/bottom, with desktop width/height up to 450px or 90% and mobile gesture support. Direction changes edge, border and handle placement; desktop disables Vaul swipe-dismiss and shows an X, while mobile shows a decorative handle. Trigger is extracted as a direct child and content is shared. Dependencies: vaul, React, lucide-react and local cn. Limits: DrawerTrigger is a clickable div without keyboard semantics; desktop close button has no accessible name/type; outsideClose only changes sizing/background but overlay always closes; no explicit reduced-motion setting; direct-child trigger extraction constrains composition.
- **Configuration and dependencies:** Source paths, hashes, options and dependencies are in catalog.json.
- **Flozio fit:** A useful edge panel for settings or filters, with four placement options; expose an accessible trigger/close control and define whether outside click should dismiss.
- **Tags:** directional drawer, left right top bottom, Vaul swipe, desktop close button, mobile handle, placement variants.


## directional-drawer_default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Right-edge drawer is opened from an Edit button over a profile image; desktop panel is about 450px or 90% wide, mobile uses Vaul handle/swipe. Content shows avatar initials, file picker and save action. The wrapper trigger is a nonsemantic div but its child button is keyboard-operable and event bubbles; Edit icon-only button lacks accessible name; form labels are not associated with file input; Save Changes has no handler. Imports Next Image, motion and lucide-react. No custom content animation beyond Vaul. Limits inherit shared drawer semantics and fixed 24rem portrait preview.
- **Configuration and dependencies:** Source paths, hashes, options and dependencies are in catalog.json.
- **Flozio fit:** Useful right-side profile/settings panel composition; add an accessible Edit name, label the upload, implement save, and make the preview responsive.
- **Tags:** right drawer, profile image editor, file picker, nested trigger wrapper, save button inert.


## left-directional-drawer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Controlled left-side drawer opened by an Edit button; panel presents profile-image upload form, avatar initials and Save Changes. Button uses Motion whileTap scale 0.8; drawer direction left. No action is attached to Save Changes. Imports useMediaQuery, X, Drawer and DrawerTrigger unused. Form label lacks htmlFor. The trigger has no accessible name beyond Edit icon. Inherits shared drawer behavior and semantics; fixed 24rem image preview.
- **Configuration and dependencies:** Source paths, hashes, options and dependencies are in catalog.json.
- **Flozio fit:** Same form panel as right variant, with left-side placement and a small tap-scale cue; add a named trigger and real form behavior.
- **Tags:** left drawer, controlled open state, profile editor, tap scale, imports unused, submit inert.


## top-directional-drawer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Controlled top-edge drawer with title/help text, initials avatar, file input and Submit button; configured direction top and Vaul mobile handle. Edit trigger uses Motion whileTap 0.8. Submit has no handler; file input has no associated label. Several imports (useMediaQuery, X, Drawer) are unused. Fixed panel height defaults from shared 450px/90%; no independent animation. Inherits drawer trigger/close accessibility limitations.
- **Configuration and dependencies:** Source paths, hashes, options and dependencies are in catalog.json.
- **Flozio fit:** Top placement can suit short actions such as global search or notices, but this tall profile editor is a content-heavy example; associate the upload label and implement submission.
- **Tags:** top drawer, profile image form, tap scale, handle at bottom edge, submit inert.


## bottom-directional-drawer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Controlled bottom-edge drawer with padded profile-image form, initials avatar, file input and Submit; wrapper adds top alignment, configured bottom direction and a Motion Edit button with 0.8 tap scale. Submit is inert; file input has no label association. Imports useMediaQuery, X and vaul Drawer are unused. Inherits shared Vaul mobile drag, desktop sizing/close and trigger accessibility limitations.
- **Configuration and dependencies:** Source paths, hashes, options and dependencies are in catalog.json.
- **Flozio fit:** Bottom placement is a natural fit for compact mobile actions and pickers; this form needs a fluid height, labeled upload and actual submit behavior.
- **Tags:** bottom drawer, profile image form, tap scale, mobile sheet, submit inert.


## motion-drawer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Side drawer supports left/right placement, custom width/colors, controlled or internal open state, drag-to-open/close threshold, configurable spring/tween, and three toggle-button exit modes (push/merge/stay). Toggle button animates hover/tap scale; overlay fades, panel slides in/out and can drag horizontally. Dependencies motion/react, lucide-react, React and local cn. Limits: trigger and close icons have no accessible names; overlay has no dialog semantics/focus trap/restore or Escape handler; body scrolling is not locked; fixed pixel width may exceed narrow viewport; z-99/z-9999 may not map to standard Tailwind utilities; no reduced motion; drag threshold uses absolute offset without velocity and applies on panel including nested content.
- **Configuration and dependencies:** See source paths, hashes, flavor props and local/third-party dependency metadata in catalog.json.
- **Flozio fit:** Useful for app navigation or utility sidebars when width is viewport-clamped and modal focus/keyboard behavior is added.
- **Tags:** side drawer, left right, drag open close, push merge stay trigger, spring animation, incomplete modal semantics.


## motion-drawer-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Left 300px MotionDrawer with default merge trigger behavior and a small Home/About/Contact nav; opening trigger is fixed Menu icon and close X appears inside. The links are all href='#'; sample nav works only visually. Example includes unused data type/array. No extra motion beyond shared drawer. Limits inherited: icon-only buttons lack names, no Escape/focus handling/body lock/dialog semantics, fixed width; nav destinations are placeholders.
- **Configuration and dependencies:** See source paths, hashes, flavor props and local/third-party dependency metadata in catalog.json.
- **Flozio fit:** Good visual reference for a compact left nav, but use real routes and accessible named controls after repairing shared dialog behavior.
- **Tags:** left nav drawer, 300px, merge trigger, placeholder links, shared MotionDrawer.


## right-motion-drawer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Same placeholder nav rendered in a 300px right drawer; `buttonOpeningVariants='stay'` keeps the Menu trigger in place but fades it while open. Uses shared spring/drag behavior; sample data/imports unused and links are '#'. Inherits shared accessibility, body-scroll and viewport-width limitations.
- **Configuration and dependencies:** See source paths, hashes, flavor props and local/third-party dependency metadata in catalog.json.
- **Flozio fit:** A right-side utility nav with stationary-but-faded trigger can be useful for secondary tools; replace placeholder links and add proper modal semantics.
- **Tags:** right nav drawer, stay trigger variant, 300px, drag dismiss, placeholder links.


## spotlight

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Shared Spotlight context provides three flags: ProximitySpotlight, HoverFocusSpotlight and CursorFlowGradient; SpotLightItem tracks window mousemove in React state, maps local pointer position for a radial highlight, and overlays fixed radial gradients; CursorFlowGradient toggles a 250px highlight on hover. Also exports SpotlightCard, a separate CSS pseudo-element glow card. Dependencies React and local cn; no animation library. Limits: every item installs a global mouse listener and rerenders on each move; proximity effect is not proximity-gated and follows cursor even outside item; no touch equivalent or reduced-motion setting; SpotlightCard references CSS variables for glow position that this source never sets; unused types/refs and ts-nocheck obscure errors.
- **Configuration and dependencies:** See source paths, hashes, flavor props and local/third-party dependency metadata in catalog.json.
- **Flozio fit:** The restrained cursor illumination could accent a static feature card or gallery tile, but limit pointer work to the element and provide a static touch/reduced-motion appearance.
- **Tags:** spotlight card, cursor-follow radial gradient, global mouse listener, proximity flag, hover focus flag, CSS glow variant.


## spotlight-card1

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Five dashboard-chart image tiles arranged in a dark four-column grid, each wrapped in SpotLightItem; pointer motion creates the shared fixed radial glow and a local hover highlight. One tile contains Track Goals copy; imagery/copy is static and no action occurs. Uses local Next Image and shared Spotlight. Limits: source assets are dashboard screenshots, grid placement is desktop-oriented, alt text is generic 'grid', window-wide per-card listeners add work; no reduced motion/touch distinction.
- **Configuration and dependencies:** See source paths, hashes, flavor props and local/third-party dependency metadata in catalog.json.
- **Flozio fit:** Could add subtle cursor focus to a product-preview grid; use real Flozio visuals and copy, descriptive image semantics, and mobile-safe layout.
- **Tags:** dashboard preview grid, cursor spotlight, five image tiles, dark grid, static content.


## spotlight-card2

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Single narrow group-chat feature card with centered image, title and copy; ProximitySpotlight is disabled while default CursorFlowGradient remains on, so a local 250px hover glow follows pointer inside. Static content, no action. Uses Next Image and shared Spotlight. Limits: generic image alt 'grid'; fixed-ish max width and tall padding; sample feature claims are vendor copy; cursor glow has no touch or reduced-motion alternative.
- **Configuration and dependencies:** See source paths, hashes, flavor props and local/third-party dependency metadata in catalog.json.
- **Flozio fit:** A compact feature card can use a mild hover highlight, with original product content and a static treatment for touch/reduced-motion.
- **Tags:** feature card, cursor-flow highlight, chat image, proximity disabled, static marketing content.


## spotlight-card3

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Subscriber-growth metric card on a patterned dark surface; ProximitySpotlight=false and HoverFocusSpotlight=true show the viewport cursor radial gradient only while the parent group is hovered. Static image, headline and 3x claim; no interaction. Uses Next Image, a remote Cloudinary background, and shared Spotlight. Limits: claim is illustrative vendor content, generic alt, hard-coded line break and remote texture; global pointer listener per item and no reduced-motion/touch handling.
- **Configuration and dependencies:** See source paths, hashes, flavor props and local/third-party dependency metadata in catalog.json.
- **Flozio fit:** The spotlight treatment can emphasize a verified product outcome or chart, but do not reuse the unsubstantiated 3x claim and provide an accessible non-motion baseline.
- **Tags:** metric feature card, hover-focus spotlight, remote texture, illustrative 3x claim, static content.


## spotlight-card4

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Wide technology-feature card with star graphic and static integration copy; ProximitySpotlight=true tracks pointer coordinates globally and paints a fixed radial gradient, while default cursor-flow effect adds a local highlight. Uses Next Image, remote Cloudinary texture, and shared Spotlight. Limits: no actual integrations demonstrated; generic alt; broad hover glow follows cursor outside card; global listener/rerenders and no reduced-motion/touch path; width may be oversized on small screens.
- **Configuration and dependencies:** See source paths, hashes, flavor props and local/third-party dependency metadata in catalog.json.
- **Flozio fit:** Could frame a concise capability list if it reflects real Flozio integrations; constrain the pointer effect to the card and keep a static fallback.
- **Tags:** technology feature card, proximity spotlight, cursor-follow glow, remote texture, static capability copy.


## image-reveal

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four text rows show label/tag pairs; hovering a row reveals its remote image at 300?220 and a Motion spring makes it follow the pointer within the section. Leaving a row fades it out. Uses motion/react and local state/ref, with no public props. Limits: rows are cursor-pointer divs with no click action or keyboard semantics; image only works on mouse hover and has no mobile static counterpart; label is set on every mousemove causing repeated state work; fixed large image and 5xl text can overflow smaller widths; images are remote; no reduced-motion alternative.
- **Configuration and dependencies:** See source paths, hashes, props and example topology in catalog.json.
- **Flozio fit:** A portfolio/category list can pair each row with an image preview, but keep a stable inline image on touch and make row actions real or remove the pointer cue.
- **Tags:** cursor-follow image, spring position, hover text rows, remote images, desktop pointer pattern.


## image-reveal2

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four uppercase editorial rows reveal an image that follows the cursor on desktop: global mousemove is eased at 0.2 and requestAnimationFrame-throttled; image scales from 0.5 to 1 after 50ms, tilts 12deg and fades after leaving with a delayed clear. Hovered row expands a black/white fill and text uses difference blending; below 768px, each row instead shows its image inline. Uses local useMediaQuery and React hooks; lucide ArrowUpRight on a decorative button. Limits: row/button has no action; global pointer listener updates React every frame and timeout lacks unmount cleanup; arrow button has no handler; mobile images all display, but the mobile image alt is generic; fixed 300?400 cursor image can exceed viewport; no reduced-motion branch; content is vendor copy/remote images.
- **Configuration and dependencies:** See source paths, hashes, props and example topology in catalog.json.
- **Flozio fit:** The desktop-follow/mobile-inline pattern is a useful editorial portfolio interaction; make links real, cancel timers on unmount and keep the floating image within viewport bounds.
- **Tags:** editorial image reveal, cursor-follow image, spring-like cursor easing, desktop hover, mobile inline images, row fill reveal.


## bg-blocks-one

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Static 16-column grid of small square cells inside a 550px clipped section, with a fixed sparse set of highlighted cells and a top-to-bottom light/dark fade overlay. Blocks component rebuilds columns/rows on window resize; cell size is 6% of container width. No animation or interaction. Uses local Blocks and React. Limits: positions are static despite the ?blocks? name; container height is fixed, width classes use viewport vw while cell sizing uses container width; optional activeDivs is dereferenced without a default; window resize rather than ResizeObserver misses parent-only size changes; overlays may cover content; no reduced-motion concern.
- **Configuration and dependencies:** See source paths, hashes, props and example topology in catalog.json.
- **Flozio fit:** Can serve as a quiet technical grid backdrop beneath real content, but add deliberate responsive sizing and do not present it as animated.
- **Tags:** static grid background, highlighted cells, gradient fade, 16 columns, resize rebuild, no animation.


## animated-beam

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** SVG connection primitive calculates a quadratic path between fromRef and toRef centers relative to containerRef; curvature and endpoint offsets tune the curve. A faint base stroke sits below a moving colored linear-gradient stroke, whose width/opacity animate in and whose gradient sweeps forever; optional dotted stroke uses dotSpacing. ResizeObserver watches only the container. Props expose colors, opacity, width, duration (random 4?7s default), delay, reverse and offsets. Dependencies motion/react and local cn; inline icon set and Circle export. Limits: no prefers-reduced-motion; path is not recalculated on scroll or endpoint-only layout changes; ResizeObserver assumes browser support; random default duration causes nondeterministic appearance; decorative SVG does not describe relationships to assistive tech; very large inline SVG logo payloads are bundled.
- **Configuration and dependencies:** See source paths, hashes, props and example topology in catalog.json.
- **Flozio fit:** A connection map can explain a real workflow or integration graph; keep node labels visible, describe relationships textually, and stop or simplify the sweep under reduced motion.
- **Tags:** animated SVG connector, quadratic bezier, gradient sweep, dotted path, ResizeObserver, network diagram.


## animated-beam-default

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Seven circular technology-logo nodes arranged as three rows; six dotted curved beams converge on a central logo with per-edge colors, offsets and reversed sweeps. Container is capped at 500px and padded responsively. Uses shared AnimatedBeam/Circle/Icons; `cn`, React forwardRef imports unused. Limits: decorative logos have no accessible names or text explanation; layout can crowd narrow widths; default random durations differ per beam; ongoing movement has no reduced-motion option; source brands are a technology illustration, not an actual Flozio integration claim.
- **Configuration and dependencies:** See source paths, hashes, props and example topology in catalog.json.
- **Flozio fit:** A real architecture/workflow map could use this composition if nodes and edges are labeled and the connections match shipped integrations.
- **Tags:** multi-node network, six dotted beams, center convergence, technology logos, decorative map.


## animated-beam-bidirectional

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two circular endpoints (user and Claude marks) are connected by two parallel dotted quadratic arcs with opposite gradient sweep directions, separate curvature and offsets, creating simultaneous two-way flow. The white circles sit in a responsive padded 500px container. Uses shared beam/inline icon components; several imports unused. Limits: no explicit direction labels or accessible relationship description; two paths visually imply bidirectionality but no data/state exists; loop runs continuously without reduced-motion handling; static endpoint layout.
- **Configuration and dependencies:** See source paths, hashes, props and example topology in catalog.json.
- **Flozio fit:** Useful for a two-way sync or conversation diagram only when the bidirectional relationship is accurate and labels communicate what moves each way.
- **Tags:** bidirectional flow, two parallel curved beams, dotted paths, opposing sweeps, user and Claude icons.


## animated-beam-unidirectional

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two endpoint circles (brand mark and user icon) joined by a single dotted beam; sweep duration is set to 3s and dot spacing to 5. No curvature or color overrides, so shared defaults apply. Responsive padded 500px container. Uses shared primitive; several imports unused. Limits: no textual description of direction/meaning; endpoints are decorative; continuously animated with no reduced-motion path; logo meaning is vendor-specific.
- **Configuration and dependencies:** See source paths, hashes, props and example topology in catalog.json.
- **Flozio fit:** A compact one-way process arrow can use this treatment when static labels make source and destination clear.
- **Tags:** single connection, unidirectional beam, dotted path, 3-second loop, two nodes.


## animated-beam-multiple-input

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Five stacked technology circles feed a central logo through five dotted beams; a sixth beam continues from the center to a user node. Colors vary across inputs, all dot spacing is 6, and the map uses horizontal columns in a responsive padded container. Uses shared AnimatedBeam/Circle/Icons. Limits: no labels or accessible description; continuous loops with no reduced-motion handling; fixed small circles and five inputs can crowd narrow widths; source icon relationships are illustrative only.
- **Configuration and dependencies:** See source paths, hashes, props and example topology in catalog.json.
- **Flozio fit:** Good composition for a real many-sources-to-one-process flow with a downstream output, provided the node names and direction are explicit.
- **Tags:** multiple inputs, central convergence, downstream output, six dotted beams, flow diagram.


## animated-beam-multiple-output

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Seven-node composition places user at left, a central logo in the middle and five technology icons on the right; five beams run from the right-side nodes into the center and a sixth runs from center to user. Despite the record name, this is many inputs converging on one center with one onward output, not multiple outputs. Beams use 3s duration and solid strokes. Uses shared primitive and cn; Circle/React imports include unused values. Limits: no labels/accessible relationship text, continuous animation without reduced-motion handling, and vendor logos may imply integrations not actually present.
- **Configuration and dependencies:** See source paths, hashes, props and example topology in catalog.json.
- **Flozio fit:** Treat as a multi-source convergence pipeline with one downstream recipient; rename/describe it accurately and only use with real data relationships.
- **Tags:** many-to-one convergence, single downstream output, solid animated beams, 3-second loop, name does not match topology.


## carousel

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Composable Embla carousel with horizontal/vertical axes, LTR/RTL, plugins/options, previous/next controls, dots, accessible `CarouselIndicator`, progress, animated snap count, optional scale interpolation, and thumbnail syncing from each Slider's thumbnailSrc. Keyboard arrows navigate when the root div is focused. Core dependency embla-carousel-react/embla-carousel, plus motion/react and local cn. Limits: root tabIndex=0 has no carousel role/label; SliderDotButton and ThumbsSlider's clickable divs lack accessible names/keyboard semantics; thumbnail URL state only appends and never removes/reorders; endpoint buttons are disabled for non-loop; scale mode directly writes transforms and requires `.slider_content`; event subscriptions are not explicitly removed in shown effect; fixed h-300px thumbnail track; no reduced-motion coordination for snap indicator or slides.
- **Configuration and dependencies:** See source paths, hashes, Embla options/plugins and sibling comparisons in catalog.json.
- **Flozio fit:** Strong reusable basis for product imagery or case studies when slide content is labeled, controls are named, thumbnails are keyboard-operable and autoplay is opt-in.
- **Tags:** Embla carousel, horizontal vertical, keyboard arrows, progress and snap count, thumbnail sync, optional scale interpolation.


## default-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four full-width square-cropped Unsplash nature slides in a fixed-height track; previous/next glassy circular buttons and moving dot indicator. Embla loop=false. Uses shared Carousel and lucide chevrons. Images have specific ordinal alt text. Limits inherited: no visible slide count or heading, keyboard only works when root has focus, dot buttons from SliderDotButton lack labels, fixed 440px-ish height on small screens, remote image dependencies, no reduced-motion preference for indicator.
- **Configuration and dependencies:** See source paths, hashes, Embla options/plugins and sibling comparisons in catalog.json.
- **Flozio fit:** A straightforward full-image feature carousel; clamp height to viewport and give dots accessible names/current-state semantics.
- **Tags:** full-width image carousel, previous next controls, dot navigation, non-looping, remote nature images.


## align-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Six variable-width colored panels peek into view; gap and widths change at breakpoints and a centered SliderProgress bar tracks Embla scroll percentage. No arrows or dots. Uses shared Carousel with loop=false, local gallery imports that are unused. Limits: colored placeholders are not meaningful slide content; progress bar has no progressbar role/value; no explicit keyboard hint; variable widths may show differing amounts per viewport; no reduced-motion issue beyond native drag/snap.
- **Configuration and dependencies:** See source paths, hashes, Embla options/plugins and sibling comparisons in catalog.json.
- **Flozio fit:** Useful for a peek-ahead product feature rail if slide widths are intentionally art-directed; replace color blocks and add progress semantics or named controls.
- **Tags:** variable-width slides, peek alignment, scroll progress, responsive widths, placeholder panels.


## classname-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four 28em-high colored panels loop in an 80%-width viewport; Embla ClassNames plugin applies is-in-view/is-snapped classes, and CSS fades visible-but-not-selected slides to 20% over 700ms while snapped becomes opaque. Dot navigation uses shared control. Dependencies embla-carousel-class-names and shared Embla/Motion. Limits: class plugin integration is required; dots lack accessible names; large fixed em height and loop may feel continuous; placeholder content and no reduced-motion fade alternative.
- **Configuration and dependencies:** See source paths, hashes, Embla options/plugins and sibling comparisons in catalog.json.
- **Flozio fit:** The dimmed-neighbor treatment can orient a feature rail, but use real content and a subtler/static distinction for reduced-motion users.
- **Tags:** looping carousel, ClassNames plugin, active slide opacity, 700ms fade, dot navigation.


## number-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Six differently sized 50?80%-width color panels in a non-looping carousel; lower-right overlay shows animated current snap number over total. Uses SliderSnapDisplay Motion vertical enter/exit and local imports that are unused. Limits: counter lacks live-region semantics; number display uses mix-blend difference and may lose contrast; panels are 500px tall and placeholders; no previous/next controls or dots; keyboard navigation only when root focused.
- **Configuration and dependencies:** See source paths, hashes, Embla options/plugins and sibling comparisons in catalog.json.
- **Flozio fit:** A compact page counter works when its contrast is reliable and slide content is real; add explicit accessible carousel controls.
- **Tags:** snap counter, variable-width panels, animated number, loop off, large placeholder slides.


## scale-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four looping 55%-width slides shrink as they move away from the centered snap; core Carousel directly sets `.slider_content` scale from Embla scroll progress. Arrows and animated dots provide navigation; slide heights change at breakpoints. No external images, just solid-color blocks. Limits: scale requires the exact child selector and direct style mutation; no reduced-motion branch; dots lack accessible labels; arrows inherit unlabeled icon-only content; large fixed slide height.
- **Configuration and dependencies:** See source paths, hashes, Embla options/plugins and sibling comparisons in catalog.json.
- **Flozio fit:** Centered scale can add hierarchy to a product-image rail; use real visuals and avoid scale-only selection cues for accessibility.
- **Tags:** center-scale carousel, looping, scroll-linked scale, arrows and dots, variable scale.


## thumbnail-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Seven large landscape photos with a synchronized thumbnail strip generated from each slide's thumbnailSrc; selecting a thumbnail scrolls the main Embla track and selected thumbnail gets full opacity/primary border. Main slide heights adapt 300/350/400px. Uses remote Unsplash images and shared Embla. Limits: thumbnails are clickable divs without tabIndex/keyboard/button semantics; alt text is generic; active state has no accessible selected indication; duplicate thumbnail sources collapse in slidesArr; fixed thumbnail strip height/basis can be awkward on small screens; remote image dependency.
- **Configuration and dependencies:** See source paths, hashes, Embla options/plugins and sibling comparisons in catalog.json.
- **Flozio fit:** A useful product-gallery pattern with visible selection; make thumbnails semantic buttons with selected state and adapt the strip for mobile.
- **Tags:** image carousel, thumbnail navigation, seven photos, selected border and opacity, remote images.


## autostart-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four colored full-width panels loop with Embla Autoplay starting immediately, advancing every 3000ms, pausing on mouse enter, but continuing after interaction; animated dot indicator is shown. Uses embla-carousel-autoplay. No manual pause/play control; keyboard focus does not pause autoplay; no reduced-motion handling; fixed 400px panels, placeholders, and dot controls lack accessible names.
- **Configuration and dependencies:** See source paths, hashes, Embla options/plugins and sibling comparisons in catalog.json.
- **Flozio fit:** Autoplay is rarely appropriate for Flozio product explanations unless users can pause it and motion preferences are honored; prefer manual navigation for consequential content.
- **Tags:** autoplay carousel, 3-second interval, pause on mouse hover, looping, no pause control.


## autoscroll-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four uneven-width text panels scroll continuously in a looping Embla AutoScroll track at speed 2 after 100ms; hover stops it and interaction does not stop it. 400px-tall rail with large uppercase labels. Uses embla-carousel-auto-scroll; imported dot control unused and none rendered. Limits: continuous motion has no pause button, keyboard-focus pause or reduced-motion handling; text-only panels feel like a ticker; fixed desktop-height and unequal widths; loop continuity can obscure reading.
- **Configuration and dependencies:** See source paths, hashes, Embla options/plugins and sibling comparisons in catalog.json.
- **Flozio fit:** A ticker is suitable only for nonessential short labels; give users persistent pause control and disable auto-scroll for reduced motion.
- **Tags:** continuous auto-scroll, looping ticker, uneven widths, hover pause only, no pause control.


## vertical-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four full-height remote photos in a 400px vertical Embla viewport; loop=true, up/down arrow buttons and a vertical dot rail navigate slides. Shared Carousel maps ArrowUp/Down to previous/next for vertical axis. Limits: dots are unlabeled; up/down buttons rely on icon only; generic ordinal image alts; root must be focused for keyboard support; fixed viewport height; loop changes disabled-state expectations; no reduced-motion branch for snap indicator.
- **Configuration and dependencies:** See source paths, hashes, props, breakpoint/animation settings and sibling differences in catalog.json.
- **Flozio fit:** Vertical image paging suits a tall story or media viewer; provide named controls and descriptive image text, and confirm scroll gestures do not fight page scrolling.
- **Tags:** vertical carousel, four image slides, looping, up down controls, vertical dots.


## vertical-thumbnail-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Seven large vertical photos in a 400px-high non-looping track, paired with a 20px-wide vertical thumbnail rail; selected thumbnail receives primary border/full opacity and auto-scrolls with the main slide. Embla axis y and RTL direction set. Uses shared ThumbsSlider. Limits: thumbnails are clickable divs, not keyboard buttons; generic alt text; selected state lacks accessibility semantics; vertical thumbs component has a 300px base inner height overridden to 400px; direction RTL on vertical axis may be irrelevant; no extra motion.
- **Configuration and dependencies:** See source paths, hashes, props, breakpoint/animation settings and sibling differences in catalog.json.
- **Flozio fit:** Useful for a narrow vertical media gallery when thumb controls are made accessible and track/rail scrolling is clear on mobile.
- **Tags:** vertical carousel, vertical thumbnail rail, seven photos, RTL option, non-looping.


## vertical-thumbnail-autostart-slider

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Five full-width slides auto-advance vertically every 2s with loop=false; autoplay continues on hover and interaction. A 20px vertical thumbnail rail tracks selection, but no pause/previous/next control is provided. Uses Embla Autoplay plus shared ThumbsSlider. Limits: continuous auto movement has no stop control and ignores reduced-motion; thumbnail divs lack keyboard/selected semantics; generic/ordinal image alts; 400px fixed viewport; too-fast two-second cadence for photo reading.
- **Configuration and dependencies:** See source paths, hashes, props, breakpoint/animation settings and sibling differences in catalog.json.
- **Flozio fit:** Avoid this unattended auto-advance for product content; if used decoratively, provide persistent pause and honor reduced motion.
- **Tags:** vertical autoplay, 2-second interval, thumbnail rail, no pause control, non-looping.


## framer-normal-carousel

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Twelve full-width remote editorial images slide horizontally by spring-animating a MotionValue to -index?container width; previous/next clamp to endpoints and 12 dot buttons jump to a slide. Track is 400px tall. No looping or drag. Uses motion/react and local hard-coded Unsplash list. Limits: width measured only when index changes, not on resize; dots have no accessible names/current state; arrows have no aria-label; no carousel region/slide semantics; no reduced-motion option; vendor demo titles/images.
- **Configuration and dependencies:** See source paths, hashes, props, breakpoint/animation settings and sibling differences in catalog.json.
- **Flozio fit:** A clean manual full-bleed photo carousel if measurement responds to resize and controls expose their purpose and current slide.
- **Tags:** manual image carousel, spring translation, 12 slides, dots and arrows, no looping, no drag.


## framer-draggable-carousel

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Same 12-image spring carousel, but also supports horizontal drag; swipe uses offset >30% viewport or velocity >500px/s to advance one slide, then clamps to ends. Drag momentum is disabled and controls/dots remain. Uses motion/react. Limits: same missing accessible labels/slide semantics, no resize observer, remote vendor photos, no reduced-motion path; long drag can visually move beyond intended bounds before snapping; drag and dot/nav interactions may compete.
- **Configuration and dependencies:** See source paths, hashes, props, breakpoint/animation settings and sibling differences in catalog.json.
- **Flozio fit:** Suitable for a tactile portfolio rail on touch and desktop; constrain the drag and add accessible controls and reduced-motion behavior.
- **Tags:** draggable image carousel, velocity or 30% swipe, spring snap, 12 slides, manual controls.


## framer-autoplay-carousel

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Twelve full-width image slides auto-advance on a duration prop (default 3000ms), spring-translate by measured viewport width, and pause only while pointer is hovering. Arrow controls clamp to ends while autoplay wraps index modulo item count; dots jump directly. Uses motion/react, local data and React interval. Limits: focus does not pause, no persistent pause button or reduced-motion handling, controls/dots lack labels/current state, viewport width is not recomputed on resize, 3s may be too quick for content; no slide region semantics.
- **Configuration and dependencies:** See source paths, hashes, props, breakpoint/animation settings and sibling differences in catalog.json.
- **Flozio fit:** Do not use for consequential Flozio explanations without a persistent pause control, focus pause and user preference handling; manual is preferable.
- **Tags:** autoplay carousel, 3-second default, hover pause only, wraps at end, spring translation.


## framer-multi-carousel

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Responsive 18-image strip defaults to one visible slide, then two at 768px and three at 1024px; each 300px image tile has a caption gradient. Arrow buttons advance one tile, and maxIndex clamps when visible count changes. Springs translate by computed tile width plus 16px gaps. Breakpoints prop is configurable. Uses Motion and local data. Limits: no drag or dots; breakpoint listener uses window width and repeated default-object identity can re-register on rerender; width is not updated for container-only changes; arrows lack accessible names; no reduced motion or carousel semantics; remote image set.
- **Configuration and dependencies:** See source paths, hashes, props, breakpoint/animation settings and sibling differences in catalog.json.
- **Flozio fit:** A strong format for compact image cards when caption and navigation are useful; measure container width and provide labeled controls and reduced-motion support.
- **Tags:** responsive multi-slide, 18 cards, 1 2 3 breakpoints, caption overlay, spring translation, no drag.


## framer-thumnbails

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Feature-rich 18-photo carousel with draggable main image, previous/next, first-nine dot buttons plus remainder count, expanding synchronized thumbnail tabs, optional autoplay (off by default), optional looping, fullscreen toggle, zoom on wheel, and index-change callback. Autoplay pauses on hover/focus/drag and is disabled for reduced motion; slide elements expose labels/aria-hidden; fullscreen uses browser API. Motion spring slide movement. Limits: reduced-motion preference is sampled once at render and still uses a spring (stiffer); custom tablist lacks arrow-key roving/tab association; scroll-to-thumbnail always smooth; fixed 400px slide; autoplay wrap/clamp behavior and dots show only 9 of 18; no explicit pause toggle despite internal `isPaused` only from hover/focus; fullscreen failure swallowed; wheel zoom prevents page scrolling on active slide.
- **Configuration and dependencies:** See source paths, hashes, props, breakpoint/animation settings and sibling differences in catalog.json.
- **Flozio fit:** Most complete carousel in this family for a rich photo gallery; preserve its opt-in autoplay and labels, then add real reduced-motion handling, tab behavior and transparent fullscreen/zoom affordances.
- **Tags:** thumbnail tabs, drag, optional autoplay, fullscreen, wheel zoom, reduced-motion check, index callback.


## framer-moveable-thumbnails

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Twelve-photo main carousel supports drag-to-advance with the same >30% offset or >500px/s velocity threshold; beneath it, a horizontally scrollable thumbnail strip springs active thumbnail to a 16:9 expanded ratio while others collapse to 1:3. Active strip offset is computed as a percentage and the main image springs to index. Uses motion/react. Limits: thumbnail buttons have no aria label or selected state; rail smooth/offset math is based on fixed ratios/gaps, not measured widths; no autoplay, arrows, loop or keyboard index navigation; main width not recalculated on resize; no reduced motion; vertical overflow sizing is fixed.
- **Configuration and dependencies:** See source paths, hashes, props, breakpoint/animation settings and sibling differences in catalog.json.
- **Flozio fit:** The expanding-thumb pattern can make a portfolio gallery easier to scan; add selected state and names, and derive rail positioning from actual layout.
- **Tags:** expandable thumbnails, drag navigation, aspect-ratio transition, horizontal strip, 12 photos.


## framer-drag-sliding-carousel

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** A free-drag horizontal rail of eight large image cards (minimum 20rem wide) uses Motion drag, 0.2 elasticity and constraints measured once as scrollWidth?offsetWidth. Clicking a card has no behavior; activeItem is initialized but never read. Image/title list is hard-coded and cards do not snap to indices. Uses Motion and Next Image. Limits: no navigation or keyboard semantics; `activeItem`, `width`-unrelated Item type and several imports are unused; constraints do not update on resize; images use generic alt; no reduced-motion branch; fixed minimum card width can overflow intentionally as horizontal rail.
- **Configuration and dependencies:** See source paths, hashes, props, breakpoint/animation settings and sibling differences in catalog.json.
- **Flozio fit:** Useful for a free-form moodboard strip where scroll/drag is the only goal; if these are selectable products, add semantic actions and visible selection state.
- **Tags:** free-drag card rail, no snapping, eight images, scrollWidth constraints, click inert, horizontal overflow.


## code-block

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Client CodeBlock highlights a caller-supplied string/lang with Shiki GitHub light/Slack dark themes, shows a pulsing 400px placeholder while async highlighting runs, then renders highlighted HTML in a 550px scroll panel with copy control. Props code, lang default tsx, className. Dependencies Shiki bundle/web, local cn and CopyButton. Limits: if highlight fails it logs and leaves a blank code area; overflow-x-hidden can crop long lines; loading height is fixed; CopyButton is a nonsemantic div with unhandled clipboard rejection and no live success announcement; highlighting/theme hydration behavior is not exposed to consumers.
- **Configuration and dependencies:** See source paths, hashes, language props and local dependency references in catalog.json.
- **Flozio fit:** Useful for developer-facing docs or code examples; add a plain-text fallback and keyboard-operable copy button, and allow horizontal scrolling for long code.
- **Tags:** syntax-highlighted code, Shiki, async load placeholder, copy button, dark light themes.


## tree-code-viewer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two-column source browser: left selectable folder/file tree, right selected file's highlighted HTML and raw code with copy button. Tree is built from virtualPath metadata and local tree helpers; TreeProvider is single-select with initial expansion for top folder/ui/lib. Logs the tree on render. Dependencies local tree components and helpers plus ClientPreCode/CopyButton. Limits: fixed 250px sidebar can squeeze narrow screens; tree[0] assumes nonempty files; duplicate node names may collide; console logging remains; rendered Shiki HTML is trusted input; no empty-state message for an empty list beyond possible tree failure; copy feedback is visual only and control is nonsemantic.
- **Configuration and dependencies:** See source paths, hashes, language props and local dependency references in catalog.json.
- **Flozio fit:** Good for a component source-inspection tool where file hierarchy and code are central; make the sidebar responsive and handle empty source sets, and remove the debug log.
- **Tags:** code tree viewer, file selection, syntax-highlighted source, copy control, two-column layout, empty input assumption.


## code-tabs-mdx

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Server MDX renderer parses each child as a pre/code node and highlights text via a cached Shiki highlighter using an allowlist of ts/tsx/js/jsx/json/css/html/bash (other languages become txt). One block renders directly; with two or more, it always creates two tabs labeled ui-layouts and shadcn using only the first two blocks; tabs use the local accessible Tabs primitive and include CopyButton. Limits: assumes MDX child shape; ignores blocks after the second; hard-codes vendor labels unrelated to input metadata; single-block branch has no copy control; CopyButton is not semantic; unsafe or malformed child shape can throw; static theme set is github-light/slack-dark.
- **Configuration and dependencies:** See source paths, hashes, language props and local dependency references in catalog.json.
- **Flozio fit:** Useful for comparing two implementations in docs, but derive labels from the source metadata and preserve every provided block or reject unsupported counts clearly.
- **Tags:** MDX code tabs, Shiki server highlighting, language allowlist, two-source comparison, extra blocks ignored, copy button.


## hero-digital-success

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Full-screen black agency hero layers an animated teal/blue ShaderGradient sphere behind a timeline-revealed header, huge ?Unlocking Digital Success? headline, paired consultation CTAs, agency copy and four service columns. At <=768px it replaces desktop header with a MotionDrawer menu plus Book a call pill; timeline items reveal in sequence once as their shared section ref enters view. Dependencies include @shadergradient/react, local TimelineAnimation/MotionDrawer/useMediaQuery, lucide-react. Limits: WebGL shader continuously animates without reduced-motion or mobile disable; `Suspense` has no fallback; mobile drawer trigger/close inherit weak semantics; links and CTAs are placeholders with no actions; fixed large type and px padding can clip; agency claims/copy are demo content; remote avatar image.
- **Configuration and dependencies:** Block source, design references, imported assets and shared motion/drawer dependencies are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The animated shader-backed abstract hero is a standout visual treatment for a creative/technology launch, but the live sphere is expensive and continuous; use sparingly, with a still/reduced-motion fallback and real Flozio workflow copy.
- **Tags:** agency hero, animated shader sphere, timeline reveal, mobile drawer, large display headline, services footer.


## hero-ai-value-proposition

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Light editorial AI-for-designers hero with boxed/bordered header, sign-in button, centered oversized project-brief headline, social-proof row, primary CTA and layered browser-style product mockup. TimelineAnimation stages the header, text, CTA and mockup as their section enters view; no app behavior is wired. Uses local TimelineAnimation, lucide icons and remote Picsum avatars. Limits: ?80,000+ designers? and ?1,234+? are unsupported example claims; Sign in/CTA inert; dashboard mockup is illustrative rather than a working product; animation relies on shared observer and has no reduced-motion branch; oversized stacked mockup may be tall on mobile.
- **Configuration and dependencies:** Block source, design references, imported assets and shared motion/drawer dependencies are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful as a product-led hero composition with a large UI preview, after removing fictional proof and replacing the mockup with truthful Flozio screens.
- **Tags:** light editorial hero, AI project brief, layered product mockup, timeline reveal, social proof placeholders, inert CTA.


## hero-share-app

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Red-accented full-screen social-sharing app hero with mobile drawer/desktop nav, ?Trusted by 12,000+ People? badge, oversized ?Share What Matters? headline, app-store download CTAs and three tilted phone screenshots overlapping below. TimelineAnimation sequences hero elements, store badges and mockup imagery once; mobile header uses shared MotionDrawer. Dependencies local TimelineAnimation/MotionDrawer/useMediaQuery, lucide plus remote Picsum/phone screenshots. Limits: user-count claim is unsupported; CTA/nav links are inert placeholders; app screenshots/brands are generic; mobile drawer accessibility inherited; large offscreen phones can be cropped and take substantial vertical space; reveal motion has no reduced-motion option.
- **Configuration and dependencies:** Block source, design references, imported assets and shared motion/drawer dependencies are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The layered phone-preview composition can introduce a real Flozio mobile workflow, but current social-app copy/proof is fictional and the image stack needs a responsive, motion-aware fallback.
- **Tags:** social sharing hero, red accent, overlapping phone mockups, app download CTA, timeline sequence, mobile drawer.


## hero-social-app

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Light gray social-product hero framed by thin border rails and patterned side strips: responsive nav and signup actions lead to a two-column large headline, feature copy, engagement/download metric tiles and layered interface/app imagery. TimelineAnimation staggers sections; mobile swaps in a shared MotionDrawer nav. Uses local timeline/drawer/media-query and lucide icons, plus remote media. Limits: metrics/download counts and social-network claims are demo values, CTAs/nav are inert, drawer trigger inherits shared accessibility limits, background/side rails and nested screenshot composition can crowd small widths; no reduced-motion handling.
- **Configuration and dependencies:** Block source, design references, imported assets and shared motion/drawer dependencies are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A structured product hero with proof tiles and a product visual could fit Flozio if metrics are real and the screen shows an actual supported workflow; make mobile stacking and reduced motion explicit.
- **Tags:** social app hero, bordered editorial grid, download metrics, layered product image, timeline reveal, mobile navigation.


## hero-ai-ecommerce

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** AI-learning/e-commerce hero mixes a compact responsive header and mobile MotionDrawer with centered/left-aligned large headline, course/community copy, CTAs and a large EcommerceDash dashboard preview below. TimelineAnimation sequences header/content/preview; screenshot is imported from the package assets rather than interactive. Uses local TimelineAnimation/MotionDrawer/useMediaQuery, lucide and bundled EcommerceDash asset. Limits: example product claims/labels are not Flozio facts; buttons/navigation are inert; preview is a static image; drawer inherits weak semantics; decorative reveal has no reduced-motion alternative and the dashboard mockup may dominate vertical space on small screens.
- **Configuration and dependencies:** Block source, design references, imported assets and shared motion/drawer dependencies are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A strong layout for showing one real Flozio workflow under a concise hero, but replace the static e-commerce dashboard and fictional AI-community copy with an accurate product preview.
- **Tags:** AI learning hero, dashboard screenshot, static preview, timeline reveal, mobile drawer, inert CTAs.


## hero-ai-infrastructure

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark AI-infrastructure landing hero with mobile drawer/desktop nav, ?Trusted by 999+? badge, stacked oversized infrastructure headline, body copy, two CTA buttons and a row of Google/Microsoft/Figma/Reddit logos. TimelineAnimation sequences the sections and the source imports MotionDrawer/useMediaQuery; no product interaction. Limits: trust count and partner logos make unverified customer/relationship claims; buttons and links are placeholders; remote logo assets; some image/icon dependencies; no reduced motion; bright dark-mode composition and very large text need mobile line-wrap care.
- **Configuration and dependencies:** Block source, design references, imported assets and shared motion/drawer dependencies are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The centered headline-plus-logo-row structure could frame a real workflow, but remove invented trust claims and never imply those companies are Flozio customers or partners.
- **Tags:** AI infrastructure hero, dark theme, social proof logo strip, timeline reveal, mobile drawer, unsupported proof.


## hero-financial

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Pale finance hero places a remote photographic background under blue gradient/SVG light streaks, then a mobile drawer or translucent desktop nav, centered announcement, large finance headline, paired CTAs and a large imported EcommerceDash dashboard image. TimelineAnimation reveals the sections; mobile has separate top actions. Uses local TimelineAnimation/MotionDrawer/useMediaQuery, ChevronRight and EcommerceDash asset. Limits: brand is still Startive/finance software, not Flozio; announcement/buttons/nav do nothing; preview is a static e-commerce dashboard; background and hero screenshot are unrelated to actual product; no reduced-motion fallback; 600px gradient layer and large type may overwhelm mobile.
- **Configuration and dependencies:** Block source, design references, imported assets and shared motion/drawer dependencies are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The soft photo-and-dashboard framing could introduce a real Flozio screen, but current finance branding and visual are unrelated and the CTA needs an actual destination.
- **Tags:** financial hero, photo background, blue light streaks, dashboard preview, timeline reveal, mobile drawer.


## feature-flow

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** White feature section opens with a small uppercase kicker, ?Feature Flow? heading and supporting copy; beneath is an Embla carousel of icon-led feature cards, showing one, three, then four cards across breakpoints, with previous/next buttons. Loop is false. Cards are static data; the shared carousel provides drag/snap and keyboard arrows when focused. Dependencies local Carousel plus Lucide/React. Limits: dots/counter are omitted, endpoints disable, no reduced-motion setting; card content is fixed and CTA behavior absent; inherited root focus/label semantics remain partial.
- **Configuration and dependencies:** Block source, design reference and imports are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for a concise feature catalog that can be scanned horizontally; keep the manual carousel and make slide/arrow labels clear.
- **Tags:** feature carousel, Embla, responsive 1 3 4 cards, manual arrows, feature icons.


## feature-hero

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Bright white full-height feature section uses a faint diagonal grid and blue radial fade, centered headline/description, then five icon-led feature items arranged as three columns and a centered final row. Motion cards animate from low/transparent to visible on entering viewport via whileInView. Icons include Settings/Users/BarChart/Lightbulb/Target. Static card content, no links/actions. Limits: no reduced-motion branch; decorative background layers; long center layout and bottom-to-top effect can push content down on mobile; text/examples are vendor copy.
- **Configuration and dependencies:** Block source, design reference and imports are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A clean benefits grid can support a short Flozio capability summary; use only actual workflows and suppress entrance motion for reduced-motion preference.
- **Tags:** feature hero, five icon cards, grid pattern, blue radial fade, whileInView reveal, static cards.


## feature-bento

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Pale gray, 3-column auto-row bento with an oversized scenic blue-gradient card, translucent image overlay and bottom-aligned copy, alongside stat and feature cards including ?2,847 Peaks Conquered,? rainbow icon and dark tile. Hover scales the large background image to 105% over 700ms; other cards use CSS transitions. Uses MountainSnow/Rainbow, remote Unsplash background. Limits: peak count is fictional example data; first card?s remote background is decorative; no reduced-motion override; some tiles are cursor-pointer without actual action; bento order/cell sizes can feel tall on mobile.
- **Configuration and dependencies:** Block source, design reference and imports are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The varied bento hierarchy can combine one verified outcome with feature detail, but replace the fabricated stat and avoid cursor cues on inert cards.
- **Tags:** bento feature grid, scenic image hover scale, stat card, blue gradient, fictional metric, CSS hover.


## feature-nature

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** White nature-themed section sits inside a rounded pale panel; heading and paragraph align beside two emerald action buttons, then four feature/metric columns with hand-drawn line illustrations. Mostly static composition; button uses the repo Shadcn Button. No animated behavior in the reviewed source. Limits: copy/metrics are demo content; button actions are not wired; custom SVG illustration markup is embedded; four columns stack on narrow width but long copy can make rows uneven.
- **Configuration and dependencies:** Block source, design reference and imports are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Could adapt as a calm feature-plus-metrics section when every claim is real and CTA destinations exist; its static layout avoids motion overhead.
- **Tags:** nature feature section, rounded panel, two CTAs, four metrics, inline SVG illustrations, static.


## feature-velocity

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Black, patterned feature section with oversized uppercase white heading and explanatory mono text; below, three dark bordered cards in responsive 1/2/3-column grid, each with an icon, uppercase title and compact supporting copy. Hover changes border/background over 500ms. Icons Brain/Database/Palette. No JavaScript motion or active interactions. Limits: decorative line pattern and uppercase density can reduce legibility; cards have hover-only affordance but no destination; no reduced-motion concern beyond CSS transition; copy is technology-template text.
- **Configuration and dependencies:** Block source, design reference and imports are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A strong dark capability grid for a small set of real technical differentiators; provide matching focus states if cards become links and keep the dense all-caps treatment limited.
- **Tags:** dark feature grid, three capability cards, patterned background, uppercase type, 500ms hover transition, static.


## feature-highlights

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark black section with pink uppercase label, large white headline, and three bordered feature cards on near-black surfaces. Each card has pink icon, title and paragraph, plus a ?Learn more? button-like control that changes text color on hover. React/Lucide only; no explicit animation system. Limits: learn-more control is a plain button without handler; no reduced-motion issue beyond short CSS color/background transition; text is demo copy; hover styling needs equivalent focus treatment if made interactive.
- **Configuration and dependencies:** Block source, design reference and imports are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A focused three-point highlight section could explain Flozio?s real strengths; wire the learn-more action or render it as noninteractive text and add focus states.
- **Tags:** dark highlights, three cards, pink accent, hover CTA, inert learn more, static content.


## feature-platform

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Light slate 12-column feature board: a narrow heading column plus four white rounded cards across the rest, one card built around a large remote Unsplash image with an opacity transition, and three icon/text cards. Layout changes to one column on small screens. Shared Shadcn Button is used for one CTA. No state or handlers in reviewed file, so the image transition has no source trigger and cards remain static. Limits: CTA is unconnected; stock image is generic; fixed 20rem card heights can crop content; no reduced-motion concern except CSS transition; content remains vendor-specific.
- **Configuration and dependencies:** Block source, design reference and imports are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A modular product-platform feature board can work after swapping in real Flozio screens/capabilities and connecting its CTA; clarify the image?s intended hover state because no handler drives it.
- **Tags:** platform feature board, 12-column grid, image card, three icon cards, responsive stack, static content.


## feature-service

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Light gray service section uses a 12-column layout with left-side kicker, bold title, explanatory copy and blue CTA; right side is a two-by-two set of service cards with concise text/icon treatments. Responsive layout becomes a single column below large breakpoint. Shadcn Button has hover color, gap and active scale transitions. No other animation state. Limits: all service claims and destinations are template copy, CTA is not wired, card details are fixed; no reduced-motion styling for active transform; static button behavior should be connected to a real route/action.
- **Configuration and dependencies:** Block source, design reference and imports are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Good left-copy/right-grid structure for explaining four actual Flozio workflows; use accurate service language and wire a clear next step.
- **Tags:** service feature section, left intro, 2x2 service grid, blue CTA, active scale, responsive columns.


## about-ecommerse

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Warm orange editorial ecommerce-about section centers a serif italic statement and story, then shows three tall fashion/store photos in equal columns with short captions. Motion enters the intro from opacity 0/scale .9 to visible/scale1 when it enters view; image cards are static. Uses Motion and remote Unsplash images. Limits: all text/brand story is template copy; images need meaningful alt review; no reduced-motion condition; portrait aspect and wide gutters consume space on phones; no actual product links/actions.
- **Configuration and dependencies:** Source files, animation triggers, assets, and package dependencies are listed in catalog.json and the pinned checkout.
- **Flozio fit:** Its three-image editorial proof layout can tell a Flozio story with real product/workflow imagery; replace all fashion examples and keep the reveal optional.
- **Tags:** ecommerce about, warm editorial, serif statement, three portrait images, whileInView scale reveal, remote photos.


## about-creative

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** White creative-studio about page pairs a large multi-line heading with concise story and rounded CTA; below, a staggered grid combines four office/workspace photos, two square and two portrait, with subtle hover surface/image treatments. Several sections use Motion whileInView opacity/y reveals; Button comes from the shared repo package. Limits: CTA has no handler; stock office imagery and brand copy; no reduced-motion branch; large whitespace and 4:5 imagery create a long section; hover-only visual states need touch-neutral equivalent.
- **Configuration and dependencies:** Source files, animation triggers, assets, and package dependencies are listed in catalog.json and the pinned checkout.
- **Flozio fit:** Good editorial agency story pattern for explaining Flozio's design point of view, using original content and a working CTA; the staggered imagery can show the product loop.
- **Tags:** creative studio about, editorial split intro, staggered photo grid, whileInView reveal, rounded CTA, static content.


## about-me

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Neutral personal-profile about layout places one large rounded portrait left and a right-side name/title/copy plus violet CTA, with two smaller angled portraits appearing only at large breakpoints. Images are remote Unsplash; shared Button and cn are imported. No source-driven animation beyond CSS hover translation on CTA icon. Limits: all bio/details are template content; CTA is not connected; image alts and person identity require replacement; side photos disappear on tablet/mobile; no reduced-motion issue beyond short CSS transform.
- **Configuration and dependencies:** Source files, animation triggers, assets, and package dependencies are listed in catalog.json and the pinned checkout.
- **Flozio fit:** The portrait-plus-biography structure can introduce a real founder or team member, but use an authorized image and factual biography and connect the contact CTA.
- **Tags:** personal profile, portrait, two secondary images, responsive hide, violet CTA, static.


## about-sass

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Zinc SaaS about section begins inside a white bordered card with large bold statement and supporting copy, followed by a feature/data narrative: a horizontal completion bar animates into width when in view, six small columns rise to data heights, and three lower capability cards fade/slide in. Motion whileInView drives these one-off reveals; remote background photos are nearly transparent texture. Limits: chart values and company claims are template examples, not live data; no reduced-motion branch; bars lack chart semantics/data text; fixed card geometry may compress on mobile; CTA/button links are absent or unverified.
- **Configuration and dependencies:** Source files, animation triggers, assets, and package dependencies are listed in catalog.json and the pinned checkout.
- **Flozio fit:** A company-story section that combines prose with one real progress/data illustration; only use live or clearly labeled illustrative metrics, and provide a text equivalent and reduced-motion state.
- **Tags:** SaaS about, animated progress bar, six-column mini chart, feature cards, whileInView, illustrative data.


## about-agency

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** White split agency introduction uses huge Space Grotesk headline and left-aligned story/actions beside a rounded team photo that shifts from grayscale to color on hover; a circular translucent badge rotates once, then a bottom quote/statement spans the section. Motion animates headline/copy/photo on mount and whileInView; shared Button CTA. Limits: CTA is not wired; team photo is stock; badge rotation has no reduced-motion path; hover color has no purpose on touch; company credentials/copy are demo claims; headline and image dominate vertical space on mobile.
- **Configuration and dependencies:** Source files, animation triggers, assets, and package dependencies are listed in catalog.json and the pinned checkout.
- **Flozio fit:** The split type/photo/quote structure can communicate Flozio's real perspective, but replace stock team imagery and claims with factual material and respect reduced motion.
- **Tags:** agency about, oversized typography, grayscale to color hover, rotating circular badge, pull quote, Motion entrance.


## about-architecture

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Minimal white architecture studio about section balances oversized 7xl?9xl title and story in a 12-column intro, then lays two tall architectural photos opposite short text blocks with generous whitespace. Intro motion slides/fades into view; photo groups use CSS hover treatments. Remote Unsplash imagery; React/Motion only. Limits: demo studio copy; photos have generic or missing semantics; huge type can wrap dramatically on narrow screens; no reduced-motion branch; no links or interaction beyond hover.
- **Configuration and dependencies:** Source files, animation triggers, assets, and package dependencies are listed in catalog.json and the pinned checkout.
- **Flozio fit:** The oversized-type plus two-image editorial composition can frame Flozio's design principles if it uses original copy and product imagery rather than architecture stock shots.
- **Tags:** architecture about, oversized editorial heading, two portrait photos, whileInView reveal, hover image treatment, static.


## about-mission

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Blue-to-slate gradient about/mission block has a centered oversized mission statement, pill-style ?explore? button, faint 48px grid pattern, then a left-aligned story and three icon cards (Atom, Clapperboard, Columns3) in a responsive grid. Mostly static CSS; button has no stated destination. Imports shared Button/Lucide. Limits: mission/copy is template content; CTA action is absent; no reduced-motion concern; dark mode classes are present but contrast/layout text use mixed assumptions; card details should become factual Flozio principles.
- **Configuration and dependencies:** Source files, imported UI primitives/assets, and motion triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A clear statement-plus-three-principles section can express Flozio's actual product values; make the CTA meaningful and replace the sample mission wording.
- **Tags:** mission section, gradient grid background, three principles, centered statement, inert CTA, static.


## about-bento

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Pale 4-column about bento uses a large white card with a hand-drawn star SVG rotating 180 degrees on hover over 2 seconds, a green progress card with static 80% fill, a dark ?System Stable V4? card and a wide violet call-to-action tile. Shared Card from repo package. Limits: system status/progress are illustrative static values with no state; cursor-pointer CTA card has no handler; hover-only slow transform lacks reduced-motion; fake claims should not imply operational status; uneven spans make a long mobile stack.
- **Configuration and dependencies:** Source files, imported UI primitives/assets, and motion triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Bento can combine one real workflow signal with a short story, but remove pretend live status and connect the action; retain the decorative star only if it has a static reduced-motion state.
- **Tags:** about bento, rotating star SVG, static 80 percent bar, system status mockup, violet CTA tile, hover motion.


## about-business

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** White business-about section uses a two-column grid: left four-tile collage (two icon/color blocks plus wide office photo) and right large heading, two short differentiator rows and black CTA. Button hover lifts by 2px over 200ms. Motion is imported but source behavior is largely static. Remote Unsplash photo. Limits: business claims and CTA are generic; CTA has no route/action; icon/collage blocks are decorative; no reduced-motion preference for transform; on mobile collage stacks above copy and may extend page length.
- **Configuration and dependencies:** Source files, imported UI primitives/assets, and motion triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The collage-plus-two-proof-points layout can explain Flozio's business use after adding truthful specifics and a working next step.
- **Tags:** business about, two-column collage, office photo, two differentiators, hover lift CTA, static.


## about-whyus

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Pale patterned 12-column section puts huge ?Why us? headline, four credential/check rows and a five-star testimonial at left; right has a story heading and three hover-lifting feature/metric cards. CSS cards lift 8px and gain deep shadow over 500ms. Icons Star/Award/Target/Zap/Shield. Limits: Sarah Mitchell testimonial, star rating, credentials and values are unsupported sample proof; card claims require evidence; no reduced-motion override; hover lift needs focus equivalent if cards become links; heading/side grid will stack tall on mobile.
- **Configuration and dependencies:** Source files, imported UI primitives/assets, and motion triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The evidence-led comparison structure could explain why Flozio fits a specific workflow, but remove fabricated testimonial/rating and use only substantiated proof.
- **Tags:** why us section, testimonial, five-star rating, credential list, hover lift cards, unsupported proof.


## about-vision

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Full-width photo banner darkened by translucent black introduces a vision label; below is a 12-column white/light layout with left explanatory text and a large rounded blue-toned image card on the right. Motion fades/slides header and section pieces into view; CTA scales on hover/press. Uses remote Unsplash imagery and repo Button. Limits: company vision and numbers are template claims; photo is stock; button has no destination; no reduced-motion path; dark overlay reduces but does not describe image; large 3rem-radius card and 20rem padding need careful mobile treatment.
- **Configuration and dependencies:** Source files, imported UI primitives/assets, and motion triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful as a values/vision chapter in a longer Flozio story, with factual copy, a real product image and a meaningful CTA.
- **Tags:** vision section, photo banner, split 12-column layout, blue image card, Motion reveal, CTA scale.


## about-experience

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Photo hero banner with dark overlay and rounded white lower edge leads into a two-column experience section: overlapping/adjacent portfolio portraits and dark metric tile on the left, narrative and CTA on the right; lower salmon panel combines bold heading, paragraph and two-column bullet/value list. Motion reveals photos/text with opacity and x/y offsets and scales the metric tile as they enter view. Uses shared Button and remote images. Limits: years/results and client-story copy are template data, not Flozio proof; images are stock; CTA not wired; entrance motion has no reduced-motion branch; small screen stacks sections and may produce long scroll.
- **Configuration and dependencies:** Source files, imported UI primitives/assets, and motion triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The experience-plus-proof layout can frame a real Flozio timeline, but replace all statistics/images with sourced material and use reduced-motion-aware reveals.
- **Tags:** experience about, photo collage, metric tile, two-column story, Motion scroll reveal, illustrative proof.


## team-clippath

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four portrait cards form a horizontal team strip: hovering the active card expands it from 200px to 600px, switches its clip-path circle from 50% to 72.3%, and reveals name, role and tag chips with staggered upward fades; other cards shrink to 150px, blur 4px and dim to 60%. Motion transitions width .5s and content .3s; TimelineAnimation reveals heading/copy. Data uses hard-coded people and remote photos. Limits: hover is the only selection trigger, so touch/keyboard cannot reveal details; fixed 420px height and total widths overflow narrow screens; no reduced-motion branch; mismatched person tags are decorative; cursor-pointer but nonsemantic cards.
- **Configuration and dependencies:** Source files, member data, assets, imports and timeline/hover triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A striking team accordion, but Flozio would need an accessible click/focus model and a mobile stacked layout; the current hover-only width expansion is desktop-only.
- **Tags:** team accordion, hover expand, clip-path circle, blur inactive cards, staggered content, mouse-only.


## team-classic

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Pale pink team section with centered cursive title and four portrait tiles in a two-to-four-column grid; portraits gain colored rings and a small emoji badge on hover, while names, roles and three social links sit beneath. TimelineAnimation staggers the heading and cards. Social icons are inline SVGs; images are remote. Limits: social links all use '#', icon links lack accessible names; emoji encoding is mojibake in source; bio/team data are sample; hover badge is hidden on touch; grid is dense at 2 columns on mobile.
- **Configuration and dependencies:** Source files, member data, assets, imports and timeline/hover triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A familiar, restrained team directory; use verified people, label social links and correct the emoji encoding before reuse.
- **Tags:** classic team grid, four portraits, colored hover ring, emoji badges, social links, stagger reveal.


## team-expert

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Neutral team section has heading/intro, a four-column roster of portrait cards with orange icon tile, orange background/border hover, photo scale-up and a small profile action button; below is another two-by-four metric/skill grid. TimelineAnimation sequences the items. Uses Lucide Boxes and remote member portraits. Limits: details/roles/metrics are template data; profile button has no handler; no reduced-motion alternative; hover-only contrast and photo zoom need focus/touch behavior; four columns collapse to a tall mobile stack.
- **Configuration and dependencies:** Source files, member data, assets, imports and timeline/hover triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for a team roster with extra team-level credentials below; only include verified names and real profile destinations, and reduce motion on request.
- **Tags:** expert team roster, four-column cards, orange hover state, image zoom, profile button inert, team stats.


## team-magic

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark team feature block displays three tall image portraits; hover darkens/zooms the image and fades in a translucent glass panel with role details and a social action button. Each portrait has blue-accent borders and timeline reveal; a repo Button is imported. Limits: overlay is hover-only and inaccessible to keyboard/touch; social/actions are placeholder or lack labels; people/roles are sample; no reduced-motion setting; image detail may be obscured on small touch screens.
- **Configuration and dependencies:** Source files, member data, assets, imports and timeline/hover triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The dark glass hover panel can add detail to a team showcase, but make the card focus/click accessible and keep essential roles visible without hover.
- **Tags:** dark team cards, glass hover overlay, image brightness zoom, social action, three portraits, hover-only.


## team-modern

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** White modern roster starts with green availability badge, heading/copy and two orange/neutral buttons, followed by four statistic counters and a four-column set of portrait cards. TimelineAnimation staggers sections; images receive hover scale/tint effects. Imports Codesandbox icon from local UI package. Limits: metrics/availability/names are fictional example data; buttons are not wired; icon-only socials may lack labels; no reduced-motion branch; dense four-column cards need responsive review.
- **Configuration and dependencies:** Source files, member data, assets, imports and timeline/hover triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A roster-plus-stats format can introduce Flozio's real team and working profile/contact routes; remove fictional availability and numbers.
- **Tags:** modern team grid, availability badge, statistics row, orange CTA, timeline reveal, portrait cards.


## team-social

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** White social-team section uses centered green kicker, title and copy, two CTAs, then four profile portraits cropped into circles; hover adds a soft orange ring. Each card lists name/role plus LinkedIn/Twitter icons. TimelineAnimation stages content. Dependencies repo Button and @repo/ui social icons. Limits: CTAs/social destinations are placeholder or visually mislabeled (`hover:bg-ornage-600` typo); icon links may have no accessible names; team data are sample; avatars on mobile remain two-column; no reduced-motion branch.
- **Configuration and dependencies:** Source files, member data, assets, imports and timeline/hover triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A clean round-avatar team layout when links and identities are real; fix the hover color typo and add accessible names to every social link.
- **Tags:** social team, round portraits, orange ring hover, two CTA buttons, social icons, placeholder links.


## team-synth

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Neon dark team grid layers a cyan-blue headline over a purple radial glow/grid; three portrait cards are framed in violet, lift/rotate slightly on hover, switch from grayscale to color, reveal corner marks, and brighten four small status bars. TimelineAnimation reveals the cards. Images and status bars are hard-coded. Limits: team names/roles/status indicators are sample; hover carries most effects and has no reduced-motion/focus equivalent; indicator bars lack accessible labels and imply status without data; dark glow may reduce contrast.
- **Configuration and dependencies:** Source files, member data, assets, imports and timeline/hover triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A futuristic roster style could fit a small verified team showcase; remove fake status meters and keep names/roles visible without hover.
- **Tags:** synth team grid, neon gradient, grayscale color reveal, hover lift rotate, status bars, dark theme.


## team-troops

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** White team section centers title/copy, then arranges portrait figures in a staggered horizontal/vertical composition with grayscale photos turning color on hover and borders/shadows changing. TimelineAnimation staggers figures; layout reverses order at medium breakpoints. Remote people images. Limits: fixed photos and complex flex reversals may cause confusing reading order; hover is the only color cue; people/copy are demo data; source has a cursor affordance without action; no reduced-motion branch; mobile order needs semantic confirmation.
- **Configuration and dependencies:** Source files, member data, assets, imports and timeline/hover triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The overlapping portrait composition can add energy to a small team story, but preserve logical reading order and use real photos with useful alt text.
- **Tags:** team portrait composition, staggered layout, grayscale to color hover, responsive order reversal, static team data.


## team-vr

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark team section adds a gridded magenta radial background, centered kicker and headline, then three square portrait cards; hover applies an orange-pink gradient overlay, reveals member details, scales/colorizes the photo and adds a neon shadow. Motion only handles timeline reveal; card effects are CSS. Uses Lucide Quote; remote portraits. Limits: cards are cursor-pointer without action/semantic role; hover-only details disappear on touch and are inaccessible to keyboard; team data are sample; no reduced-motion branch; strong glow and hidden overlay can obscure content.
- **Configuration and dependencies:** Source files, member data, assets, imports and timeline/hover triggers are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for a dramatic team reveal if profile content remains reachable by keyboard and touch, and the visual motion has a static alternative.
- **Tags:** VR team cards, magenta grid glow, gradient detail overlay, photo zoom, hover-only content, three portraits.


## advanced-stats

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Analytics dashboard card combines a Recharts clipped area chart with a revenue heading/value, negative percentage badge and 82% progress bar; a second compact user-growth card shows 24%, with four summary metrics below. Mouse movement over the chart updates a spring-smoothed cursor/value and clipping boundary; mouseleave moves the marker to chart width and resets to the final monthly sample. Uses Recharts, Motion, repo shadcn ChartContainer/Badge, Lucide and TimelineAnimation. Limits: data is hard-coded; chart series is named mobile counts while header claims revenue and formats values as dollars; static -5.2% badge conflicts with other values; no touch equivalent to hover crosshair; accessible text for the chart data and reduced-motion behavior are missing; uses random/demo metrics.
- **Configuration and dependencies:** Source data, chart/animation mechanisms, and imported packages are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A polished analytics composition could visualize real Flozio usage only with accurate units and live or clearly illustrative data; include a text summary and keyboard/touch way to inspect points.
- **Tags:** analytics dashboard, hover area chart, spring crosshair, Recharts, revenue label mismatch, illustrative metrics.


## stats-banner

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Blue photo banner frames an oversized white statistic over a remote background, with three white metric cards beneath; content fades/slides into view and card hover lifts 4px over 200ms. Motion is used for reveal and hover. Values are hard-coded sample stats. Limits: figures imply real proof but are not sourced; image is decorative; no reduced-motion setting; labels/data lack structured table or equivalent; hover lift needs focus parity only if cards become interactive.
- **Configuration and dependencies:** Source data, chart/animation mechanisms, and imported packages are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The hero-stat plus three-card hierarchy can support verified Flozio results, but don't show invented metrics and provide source context for every number.
- **Tags:** stats banner, large hero metric, three cards, photo background, scroll reveal, hover lift, fictional metrics.


## stats-bento

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Six-column bento stats block: tall dark text/graphic card, pale +240% panel with decorative bars, small 12-partner count tile, and light rating panel displaying 4.9/5.0. Static layout; no motion or handlers in source. Limits: all numbers and ratings are demo claims; bars are decoration and not tied to data; testimonial rating implies external proof; no accessible chart description; grid stacks at mobile and becomes tall.
- **Configuration and dependencies:** Source data, chart/animation mechanisms, and imported packages are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** The compact bento can mix scale and context for real measures; remove the fabricated growth/partner/rating values or label them as examples.
- **Tags:** statistics bento, +240 percent metric, 12 partner count, 4.9 rating, static bars, unsupported proof.


## stats-section

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark violet radial-gradient section pairs oversized ?Our Existence Explained? headline and a 2?2 grid of four company stats (Founded, Remote, Capital, Partners) with a story column. Each number fades/slides 10px into view once with 50ms stagger increments; subtle glow appears on group hover. Motion/react only. Limits: every metric is template company data and unsupported; no reduced-motion option; hover glow has no informative role; responsive two-column metrics become long on small screens.
- **Configuration and dependencies:** Source data, chart/animation mechanisms, and imported packages are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A restrained company-facts section can be valuable for Flozio if the facts are real and approved; avoid the dramatic proof framing until then.
- **Tags:** dark stats section, four metrics, staggered scroll reveal, violet glow, illustrative company facts.


## stats-details

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three white metric cards in one-to-three columns show Revenue Growth +142%, Customer Retention 94%, and Data Processed 14PB with icon, explanation and a background photo that fades in on hover while text switches to white and icon tile turns orange. CSS transitions only; Lucide icons. Limits: all business figures are unsupported; hover photo may reduce text contrast and has no touch/focus equivalent; same generic background image repeated; no reduced-motion branch; cards are noninteractive but hoverable.
- **Configuration and dependencies:** Source data, chart/animation mechanisms, and imported packages are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for metric-plus-explanation cards only when each measure has a real definition and source; avoid hover images behind dense text.
- **Tags:** detailed metric cards, hover photo reveal, three metrics, revenue retention throughput, unsupported stats, CSS transition.


## stats-bold

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Editorial stats section puts a short intro and remote image alongside three oversized numerical counters with small uppercase labels in a horizontal row; typography/spacing carry the emphasis. No state, count-up or motion in source despite numeric appearance. Limits: stats are sample values; photo is remote and `object-fill` can distort; counters are static and lack units/context; responsive row wraps/aligns but may crowd smaller screens.
- **Configuration and dependencies:** Source data, chart/animation mechanisms, and imported packages are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A concise three-number strip can summarize verified product outcomes; give units, baseline and time period, and keep this static treatment if motion isn't needed.
- **Tags:** bold stat strip, three large values, remote photo, static counters, units/context needed.


## stats-minimal

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Minimal horizontal four-item strip with a slim left border, 3xl bold value and small uppercase label; hover changes each tile to a gray background. Values claim 1.2M active users, 99.9% uptime, 42ms response and 250+ global edge. No animation beyond background color and no state. Limits: claims are unsupported; no explanatory context/source; fixed flex row has no wrapping class and can overflow on narrow widths; hover treatment has no keyboard focus equivalent.
- **Configuration and dependencies:** Source data, chart/animation mechanisms, and imported packages are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Simple and readable when measures are real; add wrapping and factual context, and avoid presenting the sample infrastructure claims as Flozio facts.
- **Tags:** minimal stats, four-item strip, left border, hover background, fixed row risk, unsupported infrastructure claims.


## stack-testimonial

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Centered editorial testimonial deck renders one of the fixed testimonials as the front card, with up to two offset/rotated cards behind; previous/next arrows and position dots update activeIndex. Motion animates card x/y/rotation/scale/opacity over 0.4s; active card exposes name, role/company, five star glyphs, quote, avatar-color tile and a placeholder CTA. No timed autoplay. Limits: CTA has no action; sample endorsements and stars are unsupported proof; dot controls lack accessible names/current-state semantics; no reduced-motion branch; fixed card area and overlapping stack can be awkward at narrow widths.
- **Dependencies/source:** Motion and source paths, hashes, declared dependencies and fixed demo data are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful as a focused quote carousel if every endorsement is approved; give controls names/state and avoid unsupported stars or dead CTA.
- **Tags:** testimonial stack, manual carousel, layered cards, 0.4s transform, position dots, sample endorsement.


## spotlight-testimonial

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Large centered quote spotlight with avatar/name/role attribution and five position dots. A 5-second interval automatically advances among fixed testimonials; clicking a dot selects one. Quote and attribution enter with opacity/vertical-scale transitions (0.5s/0.4s, ease [0.32,0.72,0,1]); TimelineAnimation wraps entrance elements. Limits: autoplay has no pause-on-hover/focus or visibility handling and can move content while read; dots have labels but no tablist/current semantics; no reduced-motion branch; all quotes and avatars are sample content.
- **Dependencies/source:** Motion and source paths, hashes, declared dependencies and fixed demo data are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Could feature one approved customer statement; disable or pause autoplay and retain user control, with verified attribution and an accessible selected state.
- **Tags:** testimonial spotlight, autoplay 5 seconds, manual dots, quote transition, customer proof, sample content.


## messenger-testimonial

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Narrow messenger-style conversation mockup on pale gray: fixed five-message transcript, avatar initials/photos, staggered left/right bubbles, typing dots, times and reaction controls. On mount each message waits 800ms typing then 1200ms before the next; typing dots pulse on a 1s infinite loop with 0.2s stagger. Reactions toggle selected IDs. Motion/AnimatePresence animate bubbles and reaction reveal. Limits: async sequence is not cancelled on unmount; reaction controls appear emoji-only and lack accessible names/pressed state; typing/status semantics are absent; no reduced-motion handling; copy claims live real customer conversations although transcript is hard-coded fictional demo text and encoding is corrupted in emoji literals.
- **Dependencies/source:** Motion and source paths, hashes, declared dependencies and fixed demo data are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A chat-shaped quote story can show how support feels only with approved conversations and explicit illustrative labeling; add cancellation and accessible, reduced-motion controls.
- **Tags:** messenger testimonial, simulated chat, typing indicator, 800ms and 1200ms sequence, emoji reactions, fictional transcript.


## chat-interface-testimonial

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Wide two-column support section pairs explanatory copy/checklist and support CTAs with a conversation panel using the same fixed five-message chat script as messenger-testimonial. Message cadence is 800ms typing plus 1200ms pause; pulsing typing indicator loops each second; reactions toggle locally; Motion animates content and bubbles. It adds the narrative/feature claims and message panel layout; chat-interface uses the same script/sequence/reaction logic, not a real-time integration. Limits: unsupported live/genuine-customer claims, hard-coded fake messages, uncancelled async timeouts, icon-only/emoji controls without accessible state, no reduced motion; button affordances do not connect to a service.
- **Dependencies/source:** Motion and source paths, hashes, declared dependencies and fixed demo data are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Potentially a product-support explainer if all claims are real and the transcript is clearly illustrative; not evidence of live support or customer proof.
- **Tags:** support conversation section, two-column layout, simulated chat, typing indicator, reaction toggles, fictional live claim.


## testimonial-basic

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Editorial two-column testimonial composition: a video-thumbnail style panel with duration overlay and beside it a customer portrait/name/role, oversized quote and tags; three static testimonial data records. The thumbnail has hover zoom and a cursor affordance, but source contains no video element, player state, or click handler, so it is only a static image. No Motion state. Limits: placeholder remote picsum images and sample claims; misleading play/duration treatment; typo `nuetral` in utility classes affects intended styling; no meaningful source controls.
- **Dependencies/source:** Motion and source paths, hashes, declared dependencies and fixed demo data are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful visual hierarchy for a verified customer story if replaced with licensed media and real attribution; remove play/duration cues unless a working video is supplied.
- **Tags:** editorial testimonial, video thumbnail mock, static quote, customer portrait, no video playback, sample claims.


## testimonial-carousel

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Editorial two-column quote carousel: video-thumbnail image and duration overlay on the left, profile/quote on the right; Embla-based Carousel is configured with loop=true and labelled previous/next controls. Three fixed testimonial entries; image hover scale (700ms), no video playback in source. Carousel behavior is delegated to local Carousel/Slider primitives; Motion is not used here. Limits: static thumbnail masquerades as playable video; sample/unsupported claims; slides need accessible selection/announcement behavior from the shared primitive; typo `nuetral` appears in classes; no reduced-motion treatment is visible in this block.
- **Dependencies/source:** Motion and source paths, hashes, declared dependencies and fixed demo data are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A user-controlled customer-story carousel can fit an evidence-backed case study; use real content, remove fake video controls, and verify keyboard/announcement behavior in the shared carousel.
- **Tags:** testimonial carousel, looping Embla, previous next controls, thumbnail mock, static sample quotes, no video playback.


## marque-testimonial

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Wide light testimonial section presents three testimonial cards in a horizontally moving marquee, mirrored into two rows with opposite directions. Motion x animates 0% to -50%, repeating infinitely; row durations are 25s and 30s; cards include five stars, quote, initials avatar and role/company. Decorative edge fades mask the track. No interaction handlers. Limits: continuous motion has no pause/reduced-motion treatment and can impair reading; duplicated content may repeat to assist looping but needs deliberate accessible handling; all ratings/quotes are fictional sample claims and avatars are initials.
- **Dependencies/source:** Motion and source paths, hashes, declared dependencies and fixed demo data are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Use only as a restrained wall of approved testimonials; continuous movement needs pause/reduced-motion support, and all ratings/identities require evidence.
- **Tags:** testimonial marquee, two moving rows, 25s and 30s infinite motion, star ratings, continuous motion, sample claims.


## impact-experience

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Clean editorial case-study row divides title/period and narrative/metadata columns; several project screenshots fade in as CSS hover overlays. Link goes to `https://${website}` assembled from data. No Motion behavior. Template company/project details and URLs are sample; images are hover-only decoration; no reduced-motion needed for static baseline. Verify screenshot alt behavior and real destinations before use.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Good case-study scaffold for real project outcomes; publish only true details, licensed visuals and working links.
- **Tags:** experience case study, project metadata, hover image reveal, external website link, sample project facts.


## portfolio-experience

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Portfolio case-study row uses a 12-column layout with violet category/date and a timeline-like set of numeric project facts, description and images; Motion fades/slides each row into view over 0.5s. Static project records. Limits: demo outcomes/data may imply client work; no reduced-motion branch; inspect image alt and responsive reading order; repeated enter animation is not configured as once.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful case-study structure when project facts and results are verified; provide image text alternatives and static reduced-motion behavior.
- **Tags:** portfolio experience, scroll reveal 0.5s, project metrics, violet metadata, illustrative case studies.


## creative-experience

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Large uppercase experience heading followed by an accordion timeline of experience entries; source data renders company/role/date and oversized values with explanatory text. Accordion opens item-2 by default; active state rotates plus to an X over 300ms and changes panel layout. Uses repo Accordion primitive; no separate Motion. Limits: experience is hard-coded sample; ensure trigger state/keyboard behavior from primitive and preserve readable sequence on mobile.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** An expandable career/project-history treatment if it represents real work; keep the default open item purposeful and avoid hiding essential facts.
- **Tags:** experience accordion, default open second entry, 300ms plus rotation, large numeric detail, sample experience.


## work-experience

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Vertical work-history timeline with icon/title intro, dated entries, connector line and interactive row that highlights hovered entry and reveals a circular icon/link; Motion content enters via opacity/position and hover scales link to 1.1 over 0.2s. Entries are fixed template history. Limits: hover-only affordance may be unavailable to keyboard/touch; link target/action and semantics need checking; no reduced-motion branch; don't present fictive employment as Flozio history.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Works for a concise real team or product history; give every action a keyboard/touch equivalent and avoid sample credentials.
- **Tags:** work history timeline, hover selection, link scale 1.1, motion reveal, sample work history.


## customer-experience

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Orange editorial section headed by oversized `Customer` word and list of customer-use cases; pointer movement selects each row and moves/fades a 300x220 image preview near cursor. Motion image opacity changes over 200ms; entries have icons, labels and descriptions. The preview follows mouse; no touch-specific selection path is apparent. Limits: cursor-following image can obscure text and is pointer-only; data/images are sample; no reduced-motion branch; mobile needs a stable non-cursor presentation.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Could make use-case categories engaging on desktop, but pair with persistent/tappable image and real examples; don't make information pointer-only.
- **Tags:** customer experience, cursor-following image, hover row selection, 200ms image fade, orange editorial, pointer-only.


## growth-plans

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three centered SaaS tiers and a monthly/yearly switch; default yearly. Toggle changes displayed fixed prices (29/23, 59/47, 99/79) using a checked Switch, cards identify a recommended tier; no number animation. Uses repo Switch/Button and icon dependencies. Pricing, features and savings are template data; yearly label/price presentation should be audited because values are simply shown as `/monthly`; ensure switch accessible label and billing math match actual terms.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Strong pricing comparison structure only with approved actual plans, billing intervals and truthful annual savings; clarify the displayed unit and selected switch state.
- **Tags:** three pricing tiers, monthly yearly switch, yearly default, fixed template prices, recommended plan.


## pricing-overview

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Minimal service pricing table with three service cards/prices and monthly/yearly Switch, default monthly. Values are hard-coded 1699/1500, 3099/2300, 4099/3100; source comment claims 20% yearly discount although displayed values vary by different rates. No animated number treatment. Limits: inconsistent savings math and possibly mixed fixed/monthly/yearly units; generic services/claims; Switch has state but copy needs unit clarity.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for service-package comparison after reconciling exact price, term and discount calculations; avoid treating template figures as Flozio pricing.
- **Tags:** service price comparison, monthly yearly toggle, inconsistent discount comment, fixed sample prices, pricing cards.


## pricing-grow-business

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Three pricing tiers with monthly/yearly Switch (yearly default), lime accent and dark highlighted business tier; NumberFlow transitions prices and TimelineAnimation stages heading, toggle, cards and actions as they enter view. Fixed prices 29/23, 59/47, 99/79, with listed feature sets. The advertised `(Save 20%)` conflicts with plan pairs, which represent uneven savings; CSS has malformed `bg-` badge class. CTAs are nonfunctional template buttons, data/products are generic; no explicit reduced-motion configuration for number transitions.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful pricing card composition only after fixing discount math and badge styling, connecting plan actions, and replacing every plan/price/feature with approved real terms.
- **Tags:** three pricing tiers, yearly default, NumberFlow prices, scroll reveal timeline, discount math mismatch, malformed badge class, nonfunctional CTA.


## product-packs

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Yellow/amber two-column product-pack pricing section with feature lists, Free and paid tiers, and chunky bordered CTA buttons that shift on active press. Prices/features are static; no billing state or Motion. Limits: copy says monthly fee but visible plan price is Free; paid price/CTA destinations and inclusions require validation; sample claims are not Flozio policy.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A two-tier package layout can compare approved plans; make pricing and CTA targets explicit and consistent with the billed period.
- **Tags:** product pricing packs, two-column, free and paid tiers, pressed button, static prices.


## startup-plans

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Neutral background two-tier startup pricing layout, with cards, labels, monthly price, feature lists and action buttons; subtle blurred blue card glow changes on hover, no JS state or Motion. Both plan values are fixed sample data. Limits: CTA destinations and actual offer terms need validation; hover-only accent is decorative; sample financial-plan features must not be inferred as Flozio capabilities.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Use the comparison hierarchy only for real, approved offers; remove invented plan names, prices and financial features.
- **Tags:** startup pricing, two tiers, monthly plan cards, hover glow, sample feature list.


## subscription-details

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four subscription cards with monthly/annual buttons; annual selection applies `Math.round(price * 0.85)` and shows a -15% badge; NumberFlow animates changed price values. Monthly defaults. Prices 10/20/40/60 and features are sample; check rounding/units and ensure the annual billing interval is explicit. Uses NumberFlow plus local UI buttons. No reduced-motion configuration is evident.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Good compact subscription selector if exact plan entitlements and annual billing are real; expose interval and discount clearly and provide reduced-motion handling for number transitions.
- **Tags:** four subscriptions, annual discount 15 percent, NumberFlow price transition, monthly default, sample price and features.


## faq-founder

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** FAQ section with custom single-open cards: native button toggles `isOpen`, Motion animates grid-template-rows between 0fr/1fr over 0.2s, and AnimatePresence handles answer appearance. Fixed question set. Limits: verify button exposes expanded/controls state and answer IDs; no reduced-motion path; sample marketing copy should be replaced.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Reusable FAQ disclosure if the custom trigger includes full keyboard and ARIA state; keep answers factual and concise.
- **Tags:** FAQ accordion, single card toggle, 0.2s grid row animation, AnimatePresence, fixed sample copy.


## faq-tabbed-explorer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** FAQ explorer combines category tabs/buttons with a single-open accordion; filtering changes visible questions and first filtered answer is passed as default open. Source category definitions use icon labels; rows use repo Accordion. Limits: confirm selected tabs use tablist semantics/keyboard navigation, and dynamic filtered default actually syncs when category changes; no motion/reduced-motion work in this block; question answers are generic template copy.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for a large real FAQ if categories are keyboard-accessible and the selected category/expanded item stay synchronized.
- **Tags:** categorized FAQ, tab filters, single-open accordion, dynamic first answer, generic sample answers.


## faq-glass-card

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** FAQ list uses glass-like translucent card styling and single-open repo Accordion with heading/question and answer panel. Generic canned FAQ text explicitly describes a premium showcase platform/AI-driven UI patterns rather than a real product. No per-block Motion; expansion mechanics are in shared Accordion primitive. Limits: answer content is placeholder, contrast of glass surface depends on actual backdrop; inherit keyboard/ARIA/reduced-motion status from shared primitive.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Visual reference only until replaced with accurate help content; evaluate text contrast against the chosen background.
- **Tags:** glass FAQ, single-open accordion, shared primitive, placeholder premium platform copy.


## faq-interactive-preview

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Two-pane interactive FAQ: question choices activate on hover or click; AnimatePresence mode=wait replaces the answer panel with an x/opacity transition. Fixed FAQ data, including generic AI/showcase copy. Hover activates without requiring click; source should be checked for keyboard focus selecting the same answer and button semantics. No reduced-motion branch.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for a short curated FAQ beside a product visual; add keyboard-equivalent selection and replace placeholder claims.
- **Tags:** interactive FAQ preview, hover and click selection, AnimatePresence wait, answer slide fade, placeholder copy.


## faq-journey

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Single-open accordion FAQ on a journey-themed card; first item `g1` opens by default. Uses shared repo Accordion plus Motion/AnimatePresence import; questions and answers are fixed generic showcase text. Limits: motion behavior is largely delegated to primitive; no reduced-motion setting in block; verify each trigger state and answer content before adapting.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Could organize onboarding questions into a sequence, but avoid the decorative metaphor if it obscures question finding; use verified answers.
- **Tags:** journey FAQ, single-open, first item default open, shared accordion, placeholder answer text.


## faq-minimilastic

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Minimal single-open FAQ list with `g1` initially expanded, using repo Accordion and straightforward question/answer rows. Generic template FAQ content; no distinct block-level motion. Responsive content flow is simple. Limits: relies on shared Accordion for focus/ARIA and reduced-motion behavior; verify default state with actual items; text is placeholder.
- **Dependencies/source:** declared imports, source paths and hashes are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A low-friction FAQ treatment for concise, accurate product answers; retain the plain hierarchy and replace all template copy.
- **Tags:** minimal FAQ, single-open accordion, first item default open, no custom block motion, placeholder answers.


## footer-hero

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark footer starts with a large photo-backed CTA band, headline/button, then multi-column link groups and an email signup field with submit control. Images and link/action destinations are static placeholders (`#`); email form has no submission logic. CSS color transitions only, no substantive animation. Limits: no form label/validation/feedback; placeholder links; sample address/details; remote Unsplash image. Treat as composition reference, not functioning signup.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Footer architecture can work with real navigation and an implemented, consent-aware subscription form; remove all placeholder links and verify contrast over the photo.
- **Tags:** hero footer, photo CTA, link columns, email signup mock, placeholder navigation.


## footer-bento

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark/light-mode bento footer groups brand/CTA, link cards and newsletter field in an asymmetric grid. Buttons/links use color transitions; email field is decorative with no submit handling and several hrefs are `#`. Limits: dead navigation/subscription controls and no form feedback; check responsive information order and theme contrast.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for a dense resource footer when destinations and signup are real; implement submission and labels before reuse.
- **Tags:** bento footer, theme aware, newsletter mock, link cards, placeholder links.


## footer-bold

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** High-contrast bold footer uses oversized brand/statement, contact email and concise link row; CSS hover underline/color only. Several links are `#`, contact is `hello@example.com`, and newsletter button has no visible form behavior. Limits: placeholder contact/destinations; no distinct motion; replace template brand and wire controls.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A strong compact close for Flozio if using real support contact and live navigation; do not ship example email or dead links.
- **Tags:** bold footer, oversized brand, email contact, hover links, placeholder links.


## footer-detailed

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark detailed footer packs brand/copy, grouped navigation, social links and newsletter input/button into a broad grid. Hover colors only; static implementation. Links use `#` and submission has no handler or success state. Limits: no email label/validation/feedback; dummy destinations and likely example social identities; verify mobile column order.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Fits an information-rich site footer with genuine routes and a functional signup flow; avoid dead links and inaccessible unlabeled input.
- **Tags:** detailed footer, multi-column navigation, newsletter mock, hover colors, dead links.


## footer-minimal

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Minimal footer presents compact brand/navigation/social and newsletter row with small icon/button controls; CSS hover changes only. Most destinations are `#`; input has no validation or submit logic. Limits: placeholder URLs and unlabelled form/control semantics; inspect actual link names and mobile wrapping.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Suitable for a simple close once all links and email behavior are wired; keep the minimal hierarchy.
- **Tags:** minimal footer, compact nav, newsletter mock, CSS hover, placeholder destinations.


## footer-privilege

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Dark luxury/editorial footer uses large campaign text, a high-contrast CTA, small navigation and external X profile link; button style changes on hover, no stateful animation. CTA is an unhandled button, social link opens a new tab without `rel` safeguards. Limits: user-specific author link and brand copy are not Flozio facts; placeholder CTA behavior; new-window link metadata.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A dramatic editorial footer could fit only if its CTA connects to a real action and copy reflects Flozio; replace author-specific social link and secure external target attributes.
- **Tags:** editorial footer, large CTA, hover styling, external social link, unhandled CTA.


## footer-simple

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Plain light footer places brand/brief copy beside a short list of standard navigation links; only CSS hover-color changes. Links all use `#`; no motion or state. Limits: no real destinations or contact/signup mechanism; replace sample text and connect routes.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Good low-noise footer baseline for real site navigation; use actual route URLs and tested mobile order.
- **Tags:** simple footer, light surface, link list, static, placeholder links.


## btn-hover14

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Single pill button (`180px`) uses group/slide-anime classes to move its label/icon treatment on hover; no React state or JS handler, effect is supplied by external CSS. Source item itself does not declare animation timings or reduced-motion rules. Limits: requires stylesheet not co-located in payload; button has no action/props; inspect linked global CSS before adoption.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Could be a small CTA if animation CSS and focus/reduced-motion states are supplied and the button performs a real action.
- **Tags:** pill button, CSS hover slide, external class dependency, no handler, motion timing in stylesheet.


## gradient-border

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Card frame uses a gradient-border treatment around a fixed dark chat/product image (`/chat_zinhdw.webp`); no state or event handler. Depends on colocated asset path and CSS classes. Limits: hard-coded image/URL and fixed showcase content; asset may not exist in consuming project; no meaningful component props.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Visual reference for a framed product preview; replace image with authorized Flozio UI and make asset/configuration explicit.
- **Tags:** gradient border card, static image, local asset dependency, product preview.


## framer-carousel1

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Image carousel shows one large image with thumbnails in a horizontally draggable strip; selecting a thumbnail updates activeItem and the main image; Motion drag uses measured overflow width and 0.2-0.3s transitions. Thumbnails have click selection and drag momentum settings with bounceDamping 30. Fixed image data and no autoplay. Limits: confirm keyboard navigation/roles and drag touch behavior; image alt/focus semantics matter; width measurement needs resize handling if viewport changes.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for a curated, user-controlled screenshot gallery; supply meaningful alt text and keyboard selection, with project-specific media.
- **Tags:** image carousel, thumbnail selection, drag strip, Motion drag, 0.2?0.3s transition, no autoplay.


## code-tabs

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Registry entry is a demo composition of reusable CodeTabs: two tab groups show install commands, with npm selected in one and ui-layouts selected in the other. Each tab's code string is fixed. Actual keyboard/selection/copy behavior lives in shared `components/ui/code-tabs.tsx`; this registry wrapper has no event logic. Limits: inspect shared primitive before reuse; commands reference vendor package; don't assume copy works from this wrapper.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for install/configuration docs if commands match the actual project and the shared tabs expose keyboard navigation and copy feedback.
- **Tags:** code tabs demo, install snippets, two tab groups, shared primitive behavior, vendor commands.


## code-block-comp

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Compact code-block registry example wraps a button that increments a displayed count, demonstrating an interactive snippet/example. It is not itself a syntax-highlighting component; visual syntax and copy affordances are delegated to shared CodeBlock. No Motion. Limits: count is demonstration state, source text is vendor-specific, shared component behavior is separate.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Good pattern for pairing a code sample with a small live-control example; replace example with true Flozio API and preserve code accessibility.
- **Tags:** code block demo, interactive counter, local state, shared CodeBlock primitive, example only.


## code-tree-code-viewer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Tree code viewer combines a nested file list with selected-file source display and a transformed file state; React state and effect load/process sample files, while a separate exported HeroAiValueProposition and TimelineAnimation are co-located in same payload. Static snippet/file data, no explicit animation on tree selection. Limits: source reads/transforms fixture content; large source payload includes unrelated exports; inspect copy/select behaviors and avoid assuming this is a general filesystem browser.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful for showing a curated project structure/code sample, not private or live filesystem data; split unrelated exports and provide accessible file selection.
- **Tags:** file tree code viewer, selected file state, sample source files, TimelineAnimation co-export, curated code demo.


## flipcountdown

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four dark digital segments (days/hours/minutes/seconds) with orange-highlighted days, cyan digits and CSS `flip-animate`; a one-second interval updates time to a hard-coded Dec 31, 2026 deadline and clears after completion. The timer cleans up on unmount. Completion replaces timer with a time-up message. Limit: fixed deadline becomes stale; `formatTime` uses absolute value but component exits at <=0, so no post-deadline negative state; flipping CSS is required elsewhere and should respect reduced motion; emoji encoding appears corrupted.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Use for a real dated launch/event only with configurable target/date zone and an honest expiration state; replace the stale fixed deadline and check motion preference.
- **Tags:** countdown timer, one-second interval, CSS flip animation, fixed Dec 31 2026 target, cleans interval, stale default deadline.


## special-offer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Wide cyber-sale banner combines offer copy/promo code and four glowing countdown segments; one-second interval counts to fixed Dec 31, 2026 and clears at expiry; CSS flip animation drives digit changes. At expiry banner becomes a sale-ended message. Interval cleanup exists. Limits: promo claims/30% discount/code are fictional template marketing; hard-coded expired date; animation stylesheet/reduced motion absent; the timer does not validate deal or timezone.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Only suitable for a genuine time-limited offer with verified code, terms, deadline and timezone; never use its fictional discount or code as site content.
- **Tags:** special offer banner, countdown, CSS flip animation, fictional discount/code, fixed 2026 expiry, one-second timer.


## nested-vaul-drawer

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Vaul drawer demo opens a bottom sheet over a dim overlay, with a nested second drawer triggered from within; drawer primitive handles gestures/focus/modal mechanics. Styled trigger includes shine animation; root requests scaled background; content is near-full-height. Limits: requires `vaul` and its CSS/peer setup; nested interaction inherits primitive behavior; nested drawers may be disorienting; verify focus containment and scroll locking in consuming app; demo explanatory links/copy are static.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Good reference for layered mobile settings/detail sheets when nested navigation is essential; keep one level where possible and preserve accessible focus/escape handling.
- **Tags:** nested bottom drawer, Vaul, overlay, gesture driven, background scale, focus behavior delegated.


## unsplash-grid

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Image gallery lays out a staggered grid of fixed remote Unsplash items; figures reveal via in-view animation, images scale to 1.025 on hover, and click sets a selected item for a detail/selection state. No explicit keyboard selection visible in the interaction summary. Limits: remote/demo images and no authored captions; hover-only zoom; confirm selected state closes/announces and images have alt text; source should be treated as sample gallery rather than Unsplash API.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Could display approved Flozio project imagery if click selection has keyboard/touch parity and assets are licensed/controlled.
- **Tags:** image grid, remote Unsplash demo, in-view reveal, hover scale 1.025, click selection.


## sticky-hero-scroll

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Layered sticky hero sections scale from 1 to 0.8 and rotate 0 to -5 degrees with scroll progress (next panel reverses from 0.8/5deg to 1/0); Motion useScroll/useTransform tie transforms to each section. Uses fixed remote photos and decorative panel overlap, no click behavior. Limits: continuous scroll-tied movement has no reduced-motion branch; sticky stacking needs substantial vertical space and can affect reading; replace remote sample imagery.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Potential editorial product-story transition if scroll motion is subtle and static fallback exists; use real product imagery and ensure content remains readable when sections overlap.
- **Tags:** sticky scroll hero, scroll-linked scale and rotation, layered panels, remote images, no reduced-motion branch.


## shimmer-loader

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Catalog record is the demo wrapper for shared ShimmerLoader, which is configured with label/icon cycles, 3s durations, token targets, optional percent, typography/padding and completion callbacks; demo bumps keys to restart sequences. Core shimmer renderer/easing and behavior live in shared UI component, not this registry payload. Limits: demo logs completion, glyph encoding is corrupted in wrapper, don't infer truth/actual AI processing from decorative labels or fake token counts.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Could represent genuine asynchronous Flozio status if progress semantics match actual work and labels/tokens are truthful; inspect shared component and reduced-motion behavior before implementation.
- **Tags:** shimmer loader demo, configurable labels/icons, 3s cycles, completion callback, fake token targets, shared implementation.


## demo-spotlight-card2

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Image card positions a radial spotlight overlay from pointer coordinates over a static chat/product screenshot; React ref/state update coordinates in mouse-move handler, CSS gradient creates highlight. Pointer-only effect; no distinct animation loop. Limits: hard-coded remote image, mouse-only coordinate path, no keyboard/touch equivalent or reduced-motion concern beyond static fallback; no configured data/props in registry example.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Subtle spotlight can frame a genuine product screenshot, but keep static image usable on touch and avoid cursor effects over important UI text.
- **Tags:** spotlight image card, pointer radial highlight, mouse movement, remote screenshot, static fallback.


## demo-spotlight-card3

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Statistic image card adds cursor-positioned radial spotlight plus hover state/mouse tracking for a remote stats screenshot; CSS gradient and hover change visual focus. No data-driven chart or working dashboard. Limits: image/text includes template metric claims; mouse-only effect and remote asset; no accessible data equivalent, so do not reuse as real analytics.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Only a visual card treatment for a screenshot with verified data; supply a text equivalent and remove unsupported numbers.
- **Tags:** spotlight card, stat screenshot, mouse tracking, radial overlay, unsupported sample metrics.


## demo-spotlight-card4

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Rating/star image card uses hovered state and pointer position to project radial spotlight over a static remote rating screenshot. No underlying review/rating system or data logic. Limits: stars and ratings imply customer proof but are sample; mouse-only illumination; image is remote and lacks meaningful data semantics.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Avoid as Flozio customer proof unless rating/review is real and attributable; spotlight is optional decoration, not evidence.
- **Tags:** spotlight card, rating screenshot, pointer radial highlight, sample social proof, no rating data source.


## spotlight-card-cruip

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Long Cruip-inspired set of product/feature cards uses static supplied imagery and placeholder `#` links, with CSS radial/spotlight-style decoration and hover affordances in markup. No stateful component logic. Source includes bundled illustration/icon assets and multiple card sections in a single export, so this is a composition rather than a configurable primitive. Limits: dead links, content/assets are theme-specific; avoid copying third-party visuals/claims and verify link focus state.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful only as layout reference for a specific product-feature story; rebuild with Flozio's own workflow and assets, and wire links.
- **Tags:** feature card composition, Cruip-inspired, static assets, placeholder links, CSS hover.


## tools-tab

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Four-tool feature showcase uses repo TabsProvider with Design default and four tabs (design/collaborate/share/publish), swapping fixed screenshot/illustration panels and supporting text; interaction state and keyboard rules delegated to shared Tabs primitive. No block-level animation. Limits: vendor feature claims/screenshots are illustrative; verify ARIA/keyboard behavior in primitive; images require local/remote asset availability and meaningful alternatives.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Useful as a four-stage workflow selector only when stages map to real Flozio tasks; use real UI captures and keyboard-accessible tabs.
- **Tags:** four-tab feature showcase, Design default, image panel swap, shared TabsProvider, illustrative workflow.


## terminal-ui

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Animated terminal intro appends divider, status bars, messages and typed result lines in a fixed multi-phase sequence; timeouts stage transitions at 80/150/200/300/400ms and bar phases last 3s. Calls optional onComplete after sequence. Supports labels/icons, token target and percent per phase. Limits: timeouts aren't centrally cancelled on unmount; text describes fictional scanning/profiling/roles; no reduced-motion/skip behavior, and callback identity restarts effect/sequence risk; emoji/glyph encoding is corrupted in source display.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** A terminal-style progress story can illustrate a real workflow only if phases are truthful; add skip/reduced-motion and cancel scheduled timeouts on unmount.
- **Tags:** terminal intro sequence, typed lines, timed phases, 3s status bars, onComplete callback, uncancelled timeouts.


## type-writter

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Registry record is a tiny demo wrapper that increments a key to remount shared TypeWritter component; actual typing strings, cadence, loop/reset and controls live in `components/ui/type-writter.tsx`. No behavioral logic in wrapper beyond restart. Limits: wrapper does not expose configuration; inspect shared implementation for reduced-motion, cursor semantics, pause and screen-reader handling before reuse.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** Use typing text sparingly for short decorative copy, with a readable static/reduced-motion version and no essential information hidden mid-cycle.
- **Tags:** typewriter demo, remount restart key, shared TypeWritter primitive, typing behavior delegated, reduced-motion audit needed.


## mac-genie

- **Status:** source-reviewed at pinned repository commit; not live-verified.
- **Appearance and behavior:** Large macOS-inspired desktop mockup animates a captured window toward/away from dock icons with a Genie-like distortion: Motion values/springs map pointer distance to icon magnification (base 50, peak 74, range 130); open/minimize phases use a 500ms canvas animation, and html-to-image captures DOM to canvas. Fixed 420x330 window geometry; tooltip primitive labels dock icons. Limits: 60KB source includes full hand-drawn SVGs; relies on DOM capture/canvas, flushSync and fixed dimensions; capture may fail for remote fonts/images/CORS; pointer-centric dock needs keyboard controls; reduced-motion/mobile adaptations not evident.
- **Dependencies/source:** source paths, hashes, declared imports and assets are recorded in catalog.json and the pinned checkout.
- **Flozio fit:** High-impact desktop demo for showing a compact app opening/minimizing, but far too elaborate for routine homepage decoration; retain a functional keyboard path, mobile simplification and static fallback.
- **Tags:** macOS Genie effect, DOM to canvas capture, 500ms open/close, spring dock magnification, pointer dock, fixed window size, html-to-image dependency.


## Published button example and flavor reconciliation (registry items 1?20)

Compared all 20 button registry entries against pinned `configs/docs.ts` and the official buttons MDX. 18 examples have a direct source mapping through both `filesrc` and `componentSrc`; each is a single default TSX implementation and the docs preview applies no item-specific prop variations. Neighboring button designs are separate registry items, not alternate flavors. `btn-arrow-right` has no docs-config preview or matching MDX slug, so it is recorded source-only rather than assigned an invented preview. Exact per-item slug, path, hash and comparison are in catalog.json.


## Color picker published flavor comparison (registry items 20?22)

- The shared `color-picker` primitive is the common dependency, while the official docs publish two separately catalogued implementations.
- `default-color-picker` wraps `react-colorful` in a labeled compact popover and demonstrates the optional native EyeDropper path.
- `raws-color-picker` implements a custom HSV panel, hue/saturation/value pointer editing and hex entry itself; its mouse-only drag and nonsemantic slider surfaces are material limitations.
- The official MDX and `configs/docs.ts` connect both examples to the exact registry wrappers. These are distinct published flavors, not interchangeable presentations; their source hashes and mappings are stored on the three catalog records.


## Motion number, noise and text-motion docs/flavor reconciliation (registry items 23?34)

- Four NumberFlow demos map to their own registry wrappers. `motion-number-slider` is cross-listed on Range Slider docs but resolves to the same source; it is not a second implementation.
- Noise Effect has a live opacity-controlled preview matching its wrapper and a separate inline CSS pseudo-element usage recipe; the latter uses a hosted noise asset and is documented as an alternate recipe, not a second registry flavor.
- ScrollText and the Marquee primitive have API/source docs; wrapper examples are separate catalog items. Marquee has unidirectional and bidirectional wrappers with material direction, controls/preset, and reduced-motion differences.
- Randomized Text Effect has a shared source/API and a separately catalogued unveil example wrapper. Exact page/preview relationships are recorded on the item records.


## Globe source/example flavor comparison (registry items 35?37)

- The shared `Earth` renderer is a Cobe canvas that rotates continuously by incrementing phi (`0.003` per requestAnimationFrame); it destroys the Cobe instance and cancels the last frame on unmount. Props are applied only at initialization because the effect dependency list is empty.
- The dark and light card wrappers share the renderer but differ in dotted background, container sizing/crop, and globe color parameters; their official component previews map to exact registry wrappers.
- The docs also embed a Sparkles composition, but it references `SparklesGblobe` (undefined) after importing `Sparkles`; retain as a defective inline example, not a working flavor.


## WebGL docs/flavor reconciliation (registry items 38?43)

- Image Ripple maps to one multi-file WebGL implementation (mouse-position stamps, FBO displacement pass and image-texture pass). The official docs thank Akash/Ripple-Shader. A second `SINGLE_IMG_RIPPLE_EFFECT` iframe key exists in `configs/docs.ts`, but has no matching registry record or MDX preview/source in this pinned snapshot; kept as an unresolved stale/orphan docs entry, not an inferred flavor.
- R3F Blob is one custom Perlin-displaced icosahedron preview.
- The Mesh Gradients page contains four separately mapped implementations: one `@shadergradient/react` sphere and three hand-coded R3F shaders. They materially differ in shader/material, color, controls and postprocessing; the two postprocessed records also require `@react-three/postprocessing` and `postprocessing`, which were missing from the catalog dependency list and are now added.
- The source files are in `.txt` registry bundles because they contain multiple files or shader payloads; hashes remain per file in catalog.json. Repository license is MIT; image ripple has explicit upstream attribution in the official page. Upstream third-party license was not independently confirmed, so attribution/redistribution review remains necessary before source redistribution.


## Footer, responsive header and grid flavor reconciliation (registry items 44?50)

- Footer page publishes animated-logo-footer and hover-footer. The latter depends on a global `.animated-text` utility documented inline in MDX; that setup is part of the flavor, not present solely in its TSX.
- Responsive Header separates the shared HeaderDrawer/provider implementation and the default visual composition. The docs wrapper is not a second interaction engine.
- Grid page publishes three distinct source files (boxgrid, conditionGrid, normalGrid), not presets of a shared component; their layout differences are cataloged independently.


## Cards and masking examples reconciliation (registry items 51?75)

- The support CTA, seven hover-card compositions, six product-card compositions, five clip-path masks, five image masks and one video mask each map from exact registry source/hash through `configs/docs.ts` to a named MDX preview. The adjacent examples are separate source implementations, not implicit presets.
- `creative-imagemasking` is an exception: the MDX and registry source identify the creative image mask, but `configs/docs.ts` routes its iframe to `hexagon2-videomasking`, a separate registry item also shown in Video Masking. The iframe is flagged as misrouted and is not treated as evidence for the image-mask source.


## Video masking, carousels, tabs, Swapy and drag docs reconciliation (registry items 76?100)

- Video Masking publishes four distinct source files; they map to named previews. (The fifth creative video mask is registry item 75.)
- Progressive Carousel documents one shared API plus horizontal and vertical wrappers; these are distinct published source compositions.
- Image Accordions has two implementations; Image Tabs has two examples plus a standalone wrapper whose preview alias differs from its registry name.
- Magnified Docs and Tabs separate shared primitives from demo wrappers; Animated Tabs is previewed under the config alias `maintabs`.
- Swapy has four separately catalogued wrappers over a shared primitive, followed by a separate drag-items example.
- `timeline-animation` is a shared registry utility imported across blocks but has no standalone docs page/preview in the pinned snapshot. It remains source-only and is not assigned an invented visual flavor.


## Timeline, scroll, mousetrail, stacking and Sparkles docs reconciliation (registry items 101?125)

- Timeline Animation has a default showcase preview. The core ScrollAnimation API and ImageMouseTrail API are shared primitives; their directional/repeat/text and image-trail wrappers are separately documented and mapped to their source hashes.
- Horizontal-scroll is a source-only external R3F/Lenis implementation documented alongside `framerhorizontalscroll`; the two are materially different (five-panel pinned horizontal track versus scroll-mapped image-card strip).
- Stacking Card, CSS Image Stacking, CSS Card Stacking, Smooth Scroll, Sticky Gallery and Sticky Hero each have distinct official source snippets/previews. CSS stacking examples are static/sticky layout, while sticky hero uses scroll-linked transforms.
- Sparkles is a shared tsParticles renderer. Globe/section/title wrappers configure distinct particle density, direction and composition. `sparkles-title3` and `sparkles-title4` are exact source duplicates; title4 is retained as a published alias, not a distinct behavior flavor.


## Sparkles, marquee, liquid-glass, vignette, accordion and range-slider reconciliation (registry items 126?155)

- Sparkles Branding maps to the named `sparkles-branding` preview, while the shared particle renderer remains a separate helper.
- Marquee page examples map default, vertical, logo, 3D and infinite-band implementations. The shared marquee primitive is documented separately.
- Liquid Glass has four distinct wrapper previews over a shared primitive; Blur Vignette has video, image and card examples, with `video-blur-vignette` and `blur-vignette-video` exact source/hash aliases (counted once).
- The `liquid-gradient` preview key maps to the wrapper `registry/components/liquid-gradient/index.tsx`; `components/ui/liquid-gradient.tsx` is a separate shared source utility. Liquid Button is a second wrapper.
- Accordion and Range Slider docs expose separately catalogued layout/interaction variants. ShowHide Pass maps to the password page. Shared bases and aliases are recorded without inflating distinct flavor counts.


## Password, form, file upload and modal reconciliation (registry items 156?180)

- Password Strength publishes four distinct indicator treatments plus a separate confirmation check. Each maps to its password docs entry.
- Tags Input, Phone Input, DateTime Input, Multi Selector, File Upload and Linear Modal each separate a shared primitive from separately catalogued wrappers; wrapper previews are mapped to their sources rather than counted as duplicate core implementations. The tags-input preview key resolves to `tags-input-components`, not the base primitive.
- Date/time pickers, file/chat/image dropzones, and three Linear Modal compositions have their own source records and official docs mappings. Gallery Modal's accordion example is independently mapped.


## Modal, drawer, spotlight, reveal, block and beam reconciliation (registry items 181?210)

- Gallery Modal has Unsplash-grid and slider variants. Dialog, media modal, responsive modal, directional drawer and motion drawer each split a shared interaction primitive from separately published content/direction wrappers.
- Spotlight's shared pointer-light primitive is distinct from four card compositions; Image Reveal publishes two source variations. The Blocks item is a standalone composition.
- Animated Beam has a reusable path/animation primitive plus default, bidirectional, unidirectional and multiple-input examples. Their differences are per-wrapper source behavior, not assumed presets. All preview-to-source mappings are recorded in the catalog.


## Carousel and code-preview flavor reconciliation (registry items 211?233)

- Animated Beam multiple-output is a distinct topology in addition to the four previously mapped examples.
- The Embla carousel primitive is documented separately from 11 Embla wrappers; seven Framer Motion carousels add draggable, autoplay, multi-item and thumbnail behavior. Each is source-mapped; `framer-thumbnails` is the official alias for registry `framer-thumnbails`.
- Code Block and Tree Code Viewer have standalone official previews matching their source. Code Tabs MDX is a docs-infrastructure utility without its own standalone preview.


## Block source and preview reconciliation (registry items 234?307)

- All 74 registry blocks were matched individually by ID to the pinned `apps/ui-layout/blocks-docs.ts` map. Each record has a `componentSrc` binding and its primary path matches the catalog's source file/hash. The exact helper/source paths are recorded per block in `officialBlockDocs`.
- Each block has one published React/TSX implementation in this snapshot; no alternate framework/source flavors are declared. Their original source-specific appearance, motion, configuration, limitations, and Flozio fit remain in each block's reviewNotes.


## Final registry component and docs presence reconciliation (items 308?327)

- Eleven records have source-to-doc/config associations; nine (button hover14, Gradient Border, Code Tabs, the Code Block demo, Tree Code Viewer, Shimmer Loader, Terminal UI, Typewriter, Mac Genie) have named official MDX examples and are counted as docs implementations. `type-writter` is the misspelled registry key for docs preview `type-writer`.
- `framer-carousel1` and `unsplash-grid` have source-mapped entries in `configs/docs.ts`, but those preview names are absent from their MDX pages; recorded as config-only/unlinked and not counted as public docs flavors.
- `flipcountdown`, `special-offer`, `nested-vaul-drawer`, `sticky-hero-scroll`, `demo-spotlight-card2/3/4`, `spotlight-card-cruip`, and `tools-tab` exist in the pinned free registry with reviewed source, but have no matching docs config or MDX preview. They remain public source-only records, not invented preview flavors.


## Docs/config alias and paid inventory reconciliation (2026-10-27)

- Reconciled all named MDX preview IDs against pinned `configs/docs.ts`, `const/docs.ts`, `registry.json`, and catalog source paths. `unsplashGrid` is a case-only alias for `unsplash-grid`; its preview is now correctly mapped. `datetime-picke-default` is a typo in the docs constant/MDX while the config route is `datetime-picker`; the route remains unresolved. `horizontalscroll` embeds an independent full TSX sample without a matching config key; its inline source SHA-256 is recorded under `unmappedOfficialDocExamples`. The distinct `framerhorizontalscroll` preview maps to its own registry item. `image-tab3` has a named preview but no config or source in pinned docs; it is not silently equated to `img-tabs-standalone`. `sticky-scroll-section` has inline TSX in MDX, reviewed and hashed, but no registry/config entry; `sticky-hero-section` is a separate implementation.
- Two config-only entries remain: `framer-carousel-1` has registry/config source but no MDX reference; `single-img-ripple-effect` points at orphan alias `img-ripple-effect2` with no matching registry record or MDX source. They remain unresolved, not counted as linked previews. Nine additional free registry records have no docs page/preview.
- Current Pro category page lists 26 Hero, 13 Experience, 22 Testimonials, 21 About, 11 Feature, 24 Pricing, 7 Newsletter, 5 Carousel/slider, 18 FAQ, 14 Team, 63 Footer and 3 Other slots (227 total). The Pro landing page also makes conflicting 100+, 150+, and 200+ claims. Paid item names and source are not available in the pinned free registry and were not source-reviewed.
- Catalog distinguishes source inference, mapping failures, and paid inventory claims; none of these imply live verification. See `catalog.json` `unmappedOfficialDocExamples`, `configOnlyPreviewEntries`, and `excludedPaid`.
