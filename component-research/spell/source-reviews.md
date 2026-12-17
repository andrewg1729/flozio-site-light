# Spell UI source reviews

Pinned source: [`xxtomm/spell-ui` at `a6441b7742b47d99932a8d687e895100bdf736be`](https://github.com/xxtomm/spell-ui/tree/a6441b7742b47d99932a8d687e895100bdf736be), MIT. These are source-based findings, not live observations. File hashes and exact paths are recorded in `catalog.json`.

## Chart

- **Source and scope:** `registry/spell-ui/chart.tsx`; all five docs demos and `doc.mdx` reviewed. One React implementation, no charting package; React, ResizeObserver, inline SVG, project `cn` helper.
- **What it renders:** Responsive single-series line with smoothed corners in a 640×220 SVG viewBox, auto-scaled Y range, pale gradient underfill, vertical active cursor, point dot, floating value card and optional X labels. A single datum is centered; empty data returns nothing.
- **Behavior and flavors:** Mouse motion snaps to nearest index. Cursor, dot, tooltip and optional reveal clip use a 200ms cubic-bezier transition; `animated=false` removes the transition. `reveal=true` leaves the whole line gray and colors the portion up to the active x position. Five docs configurations are: default BTC/USD; ETH/USD with integer currency tooltip; reveal BTC/USD; yellow AAPL; purple NVDA with no animation. These all share implementation and vary only props/data/formatting.
- **Props/defaults:** `data` required; `labels`, `name` optional; `color="#0090FD"`; `width=640`; `formatValue=(v)=>v.toLocaleString()`; `defaultIndex` last index; `showXAxis=true`; `tickCount=6`; `reveal=false`; `showFill=true`; `showDot=true`; `animated=true`; `className` optional. Tick count is reduced based on width and datum count. Tooltip formatter receives value and index.
- **Limits:** Mouse-only (no pointer/touch/keyboard/focus paths; container has `touch-none`), no accessible chart summary, no Y scale, labels not length-checked, tooltip may overflow at chart edges, no reduced-motion branch, and values are min/max normalized. A ResizeObserver is assumed. Do not treat the vendor's synthetic finance demo data as Flozio evidence.
- **Flozio fit:** Conditional for a real, clearly sourced trend in an analytics/dashboard example. Requires truthful data/time period and an accessible non-mouse interaction. Reject as homepage proof or invented metrics. Tags: chart, line-graph, data-visualization, hover, tooltip, cursor, business-metrics, dashboard, conditional.
- **Evidence:** Implementation SHA-256 `0d33586bb76218b5f35cbedda3264451822cc5c7adb687204535db55b31eb022`.

## Perspective Book

- **Source:** `registry/spell-ui/perspective-book.tsx`; both official demos and `doc.mdx` reviewed. One implementation with `sm`/default/`lg` sizing and `textured` toggle. React, project `cn`, Tailwind 3D CSS; texture is embedded AVIF.
- **Look/behavior:** 49:60 book cover, shallow spine and blank reverse face. Hover rotates −20° on Y, scales to 1.066 and shifts left over 300ms ease-out; pointer leave resets. `textured` overlays a static baked texture.
- **Props/limits:** `children` required; size default (150/196/300px widths), optional className, textured=false. BookHeader/Title/Description helpers style content. Hover-only, not itself a link/button; no keyboard/focus/touch or reduced-motion path; spine dimensions fixed and back is empty.
- **Variants:** plain and textured official examples; size presets are prop values. **Flozio:** conditional for an authentic guide/playbook card, after semantic link/focus and reduced-motion treatment; not generic 3D decoration. Tags: 3d, book-cover, hover, resource-card, feature-guide, conditional.

## Badge

- **Source:** `registry/spell-ui/badge.tsx`; all three official demos and prop table reviewed. Static inline label with CVA visual styles and optional Radix Slot composition.
- **Variants:** default/secondary/outline/destructive; 16 named color variants; default/small size. All styling-only; no separate implementation behavior.
- **Props/dependencies:** standard div HTML attrs, `variant`, `size`, `asChild=false`, `className`, children. React, Radix Slot, CVA, project `cn`.
- **Limits/Flozio:** No interaction or status semantics; avoid color-only meaning. Candidate for truthful textual workflow labels (e.g. planned/draft), never fabricated metrics. Tags: badge, label, status, inline, static, color-variants.

## Keyboard Shortcuts

- **Source:** `registry/spell-ui/kbd.tsx`; all three official examples and docs reviewed. Renders keycaps with special glyphs for common modifiers/arrows and accepts string keys or `{display,key}` pairs.
- **Behavior:** optional `use-hotkeys` global listener marks the keycap pressed on keydown; window keyup/blur resets. A 100ms CSS transition depresses its inset-shadow styling. `active` forces the visual state. Demos show key symbols, combinations, and custom display-to-listener mappings.
- **Props/dependencies:** `keys` (default empty in implementation), `active=false`, `listenToKeyboard=false`, `className`; React, use-hotkeys, `cn`.
- **Limits/Flozio:** Decorative `<kbd>`, not a control. Any keyup clears pressed state, not specifically the chord; global shortcuts can conflict. UTF-8 key symbol literals appear garbled in this checkout and need encoding confirmation before reuse. Conditional only for actual Flozio shortcuts, with listener scoping. Tags: keyboard, shortcut, keycap, onboarding, help, conditional.

## Marquee

- **Source:** `registry/spell-ui/marquee.tsx`; default, hover-pause, and vertical docs demos reviewed. Uses CSS keyframes and duplicates children once, translating track by half its dimension in a perpetual linear loop.
- **Props/variants:** duration=20s, pauseOnHover=false, direction left/right/up/down, fade=true, fadeAmount=10, children, className and div attributes. Official variants are 40s logo strip, mouse-pausable user rows, and vertical notification feed. Orientation flips flex axis, keyframes, and edge-mask gradient.
- **Limits/Flozio:** Seamless movement assumes doubled content fills the viewport; no auto-fill, reduced-motion, touch/keyboard pause, or duplicate-interactive-child protection. Vertical host needs explicit height. Conditional for authorized truthful logos or a restrained feed after pause/accessibility support; reject perpetual decoration or unverified partner proof. Tags: marquee, infinite-scroll, logo-row, feed, continuous-motion, conditional.

## Tweet

- **Source:** `registry/spell-ui/tweet.tsx`; official ID demo and docs reviewed. `react-tweet` fetches/enriches X data; card renders author, entity links, photo/video, timestamp, like intent, and copy link. Loading skeleton and not-found fallback are included.
- **Props/variants:** required post `id`; optional className; showDate/showLikeButton/showCopyLink default true. Only one demo; booleans independently hide footer items.
- **Behavior/dependencies/limits:** Loading skeleton pulses; video is autoplay/muted/loop/inline; copy writes clipboard and shows a 1.5s check state (even if clipboard rejects). Uses react-tweet, lucide, Simple Icons, remote syndication/media. Remote availability is required; local-time date formatting; no reduced-motion/video pause; entity text goes through `dangerouslySetInnerHTML` after enrichment. **Flozio:** reject from product UI/homepage; a social-proof placement would require verified authorized content and account. Tags: social-embed, X/Twitter, third-party-data, remote-media, reject.

## Blur Reveal

- **Source:** `registry/spell-ui/blur-reveal.tsx`; default and speed demos plus docs reviewed. Motion/React string component with screen-reader-only original text and aria-hidden animated letters.
- **Appearance/motion:** Letters rise 10px and deblur from 12px blur with opacity stagger; default character stagger is 0.03/1.5 seconds and per-letter duration 0.3/0.5 seconds. Optional delay, viewport trigger (`inView`, `once`), trigger removal and reverse-order exit. Demos compare default and faster stagger.
- **Props/dependencies:** children string, className, delay=0, speedReveal=1.5, speedSegment=0.5, trigger=true, callbacks, as=`p`, style, inView=false, once=true, letterSpacing. React + motion/react.
- **Limits/Flozio:** Whitespace split is literal spaces; word wrappers nowrap; no reduced-motion branch. Conditional for one short headline with static fallback; avoid body copy. Tags: text-animation, blur-reveal, character-stagger, viewport, headline.

## Special Text

- **Source:** `registry/spell-ui/special-text.tsx`; default and speed demos reviewed. Monospace random-symbol scramble resolves to original string.
- **Behavior/props:** 20ms default timer, optional seconds delay and viewport gate (`useInView`, -100px margin, once=true). Phase 1 fills a random prefix; phase 2 resolves left-to-right and stops. Props: children, speed, delay, className, inView, once. Docs compare 20ms/40ms.
- **Limits/Flozio:** React state/timer restarts at each step; no reduced motion or dedicated static aria label/replay control. Conditional for a short decorative phrase only, with accessible static copy; not changing or instructional text. Tags: scramble, random-characters, timer, headline, conditional.

## Shimmer Text

- **Source:** `registry/spell-ui/shimmer-text.tsx`; default and four-color demos/docs reviewed. Gradient highlight passes through text using Motion background position.
- **Behavior/props:** Infinite linear sweep -100%→250%, 1.5s duration, 1.5s initial and repeat delay. `variant` selects default/secondary/destructive or 18 named colors; duration/delay configurable. `spread` exists in the type/docs but is not read or applied. Uses motion/react and `cn`.
- **Limits/Flozio:** No viewport lifecycle, pause, reduced motion, or static state; parent clips overflow. Conditional only for short, deliberately animated labels; never imply a real processing state unless one exists. Tags: shimmer, infinite-loop, text-animation, color-variants, conditional.

## Highlighted Text

- **Source:** `registry/spell-ui/highlighted-text.tsx`; standard and direction demos/docs reviewed. A black (dark mode white) strip wipes behind inline text; foreground uses mix-blend-difference.
- **Behavior/props:** Spring (damping 30, stiffness 300) enters from left/right/top/bottom, optional delay; automatic on mount or viewport reveal (`inView`, `once=true`). Props: children, from=bottom, delay=0, className, inView, once. Depends on motion/react and blend-mode CSS.
- **Limits/Flozio:** Contrast depends on surrounding surface; no reduced motion. Conditional for a single controlled headline emphasis after checking backgrounds, not a state cue. Tags: text-highlight, background-wipe, spring, direction, headline.

## Slide Up Text

- **Source:** `registry/spell-ui/slide-up-text.tsx`; base, split, and stagger demos/docs reviewed. Hidden/clipped text pieces translate from y=100% into place. Animated DOM is aria-hidden beside a screen-reader-only full string.
- **Variants/props:** `split=words`, characters, or newline-based lines; stagger=.1s, delay=0, from first/last/center; default .5s tween; autoStart=true; inView=false; once=true; word/char/container classes, callbacks and forwarded ref methods (`startAnimation`, `reset`). Uses Intl.Segmenter for graphemes when available.
- **Limits/Flozio:** Non-string children become `toString()` (not rendered text); “lines” are explicit newlines, not visual wrapping. No reduced-motion branch. Conditional for concise titles with static alternative; avoid dense copy. Tags: slide-up, text-split, stagger, viewport, headline, conditional.

## Color Selector

- **Source:** `registry/spell-ui/color-selector.tsx`; three demos reviewed. Row of round swatches; selection adds ring/shadow. Click or Enter/Space selects; 200ms active scale. Optional hidden input submits selected color and callback fires.
- **Props/variants:** colors/defaultValue required; size default (16/20/24px presets); name/callback/className optional. Demos show basic palette, sizes and callback echo.
- **Limits/Flozio:** Uncontrolled `defaultValue`; no radio group semantics/arrow navigation/roving tab index; each item is a button role and tab stop, labels are color names. Candidate only with visible context, especially not color-only status. Tags: color-picker, swatches, form, selection.

## Rich Button

- **Source:** `registry/spell-ui/rich-button.tsx`; default/color/size demos reviewed. Gradient raised surface, inset highlight, text shadow, hover brighten and active dim, 200ms filter transition.
- **Props/variants:** native button props; color default plus 22 named hues; size sm/default/lg; `asChild=false` uses Radix Slot. Focus-visible ring and disabled pointer/opacity styles included.
- **Dependencies/fit:** React, Radix Slot, `cn`. Candidate for real product action after color-contrast/theme review; its glossy styling may not suit Flozio homepage. Tags: button, gradient, raised, hover, focus-visible, action.

## Label Input

- **Source:** `registry/spell-ui/label-input.tsx`; standard, password, and ring-color demos reviewed. Native input with floating peer label and optional eye toggle that swaps password/text.
- **Props/variants:** native input attrs; label empty, ringColor muted, type text, placeholder empty; containerClassName and className. Demos include username, password, three ring colors. Depends on React, lucide-react, `cn`.
- **Limits/Flozio:** Label lacks htmlFor/id and input lacks accessible label association; `className` lands on outer container; floating state depends on placeholder-shown even with default empty placeholder. Password toggle has aria-label/pressed. Conditional form-field candidate after semantic label fix. Tags: input, floating-label, password, form, focus-ring.

## Spinner

- **Source:** `registry/spell-ui/spinner.tsx`; base/color/size/speed demos reviewed. Two gradient SVG arcs rotate continuously using CSS.
- **Props/variants:** size md default (sm 16, default 20, md 24, lg 32px), speed normal (slow 2s, normal utility spin, fast .5s), className and SVG props. Color inherits currentColor.
- **Limits/Flozio:** No reduced-motion or live status; SVG marked presentation/aria-hidden despite aria-label. Candidate only alongside accessible pending text and reduced-motion alternative. Tags: spinner, loading, svg, rotation, status.

## Bars Spinner

- **Source:** `registry/spell-ui/bars-spinner.tsx`; default and four size demos reviewed. Twelve radial bars fade through a staggered 1.2s CSS opacity cycle, appearing to chase around a circle.
- **Props/variants:** size=20px, color=currentColor, className, standard div attrs/ref. Uses React, scoped styled-jsx and custom properties; size demos 16/20/24/32px.
- **Limits/Flozio:** No accessible status semantics or reduced motion; continuous animation. Candidate only as a brief loading state with text and reduced-motion support. Tags: spinner, radial, opacity-cycle, loading, conditional.

## Flow Button

- **Source:** `registry/spell-ui/flow-button.tsx`; base/size/color demos reviewed. Pill button with dashed SVG border overlay. Hover fades/expands overlay over 200ms; dashoffset loops over 1s while hovered.
- **Props/dependencies:** children; size default (sm/default/lg); borderColor CSS variable; className; asChild; standard button attrs. React, Radix Slot, inline SVG/keyframes.
- **Limits/Flozio:** Measures size only after mount or children changes; misses responsive/font resizes, initial SVG is 0×0, and no reduced-motion path. Conditional CTA after correcting measurement/motion; avoid multiple looping outlines. Tags: button, dashed-outline, hover, CTA, conditional.

## Copy Button

- **Source:** `registry/spell-ui/copy-button.tsx`; default and three-size demos reviewed. Icon-only button toggles Copy to Check state and attempts Clipboard API write.
- **Behavior/props:** default 36px, small 32, large 48; `value` optional; standard button props. Click changes label, disables briefly, transitions icons over 200ms and resets feedback at 1.5s.
- **Limits/Flozio:** Clipboard rejection is swallowed while success state still appears; empty value also shows success; no live announcement/timer cleanup. Candidate for actual copyable product data after truthful success feedback. Tags: copy, clipboard, icon-button, feedback.

## Text Marquee

- **Source:** `registry/spell-ui/text-marquee.tsx`; base and speed demos reviewed. A vertical masked viewport cycles text rows alongside an optional fixed prefix.
- **Behavior/props:** each row uses CSS translate from calculated origin to negative destination; linear duration is speed×itemCount with per-item negative delays. `speed=1`, `height=200`, optional prefix/className; children are React nodes.
- **Limits/Flozio:** Math assumes 40px uniform rows and nonempty items; no pause/reduced-motion/accessibility path. One direction only. Reject for core information; conditional for secondary rotating list with static/pause support. Tags: vertical-marquee, rotating-list, continuous-motion, conditional.

## Words Stagger

- **Source:** `registry/spell-ui/words-stagger.tsx`; base, speed and stagger demos/docs reviewed. Words rise 10px, fade in and deblur 10px in a flex-wrapped block.
- **Props/behavior:** delay=0, stagger=.1s, speed=.5s easeOut tween, autoStart=true, inView=false, once=true, callbacks/className. Demos compare .5/.3s and .1/.2s. React, Motion.
- **Limits/Flozio:** Keeps only string children and joins without a separator before splitting, so rich children/split text can be lost; no accessible static duplicate or reduced-motion branch. Conditional for plain concise headlines. Tags: word-stagger, blur, text-animation, headline.

## Tilt Card

- **Source:** `registry/spell-ui/tilt-card.tsx`; full implementation and official payment-card demo reviewed. Pointer position maps to 3D tilt, scale and a radial spotlight; leaving resets to neutral.
- **Props/behavior:** tiltLimit=15°, scale=1.05, perspective=1200px, effect=evade (or gravitate), spotlight=true, className/style/children. Transform transition .2s; spotlight fade .3s. One demo; variants are direction and spotlight toggle.
- **Limits/Flozio:** React state changes per pointer event; no reduced motion/focus/keyboard; pointer support includes potential touch behavior. Don't reuse fictional payment data. Conditional for product imagery only if it doesn't interfere with controls. Tags: 3d, tilt, pointer-tracking, spotlight, product-card, conditional.

## Logos Carousel

- **Source:** `registry/spell-ui/logos-carousel.tsx`; two docs demos reviewed. Groups caller-provided logo children (count default all) and staggers them vertically in/out with blur/fade.
- **Behavior/props:** initial delay 500ms; interval 2500ms; group duration 600ms; tile stagger .14s. Enter y=40→0 and blur 4→0; exit y=0→−40 and blur/fade. Props: children, count, stagger, className, duration, interval, initialDelay.
- **Limits/Flozio:** Autoplay with no pause/reduced-motion/controls/semantics. Inactive groups stay mounted. Demos use external brands; no implied partnership proof. Reject unless genuine authorized logos and provenance; conditional with pause/static support. Tags: logo-carousel, autoplay, stagger, brand-assets.

## QR Code

- **Source:** `registry/spell-ui/qr-code.tsx`; default and color demos reviewed. `qrcode` matrix rendered as SVG circles, with custom three finder targets and rounded background.
- **Props/variants:** value; size=268; fgColor/background theme vars; errorCorrectionLevel=M (L/M/Q/H); className/SVG attrs. Demos default and blue/green colors.
- **Limits/Flozio:** Invalid values silently return null. No explicit quiet-zone padding; rounded/circular modules may hurt scan reliability; require adequate contrast and scanner validation. Candidate for a real verified product destination. Tags: QR, SVG, URL, sharing, static.

## Fallback Avatar

- **Source:** `registry/spell-ui/fallback-avatar.tsx`; shader and both demos reviewed. Hashes `name` into deterministic palette/blob positions, then draws three soft blobs via WebGL fragment shader to a canvas.
- **Behavior/props:** size=32, animated=true; mouseenter starts RAF sinusoidal blob drift/breathing, leave cancels and preserves final frame; `animated=false` is static. Size demo uses 20/28/36/44px.
- **Limits/Flozio:** No WebGL fallback, reduced motion, touch trigger, or resize/DPR update. WebGL resources are module-global and shared across instances; canvas does not expose the name accessibly. Conditional anonymous avatar only after accessible/fallback treatment. Tags: avatar, generative, WebGL, canvas, hover.

## Animated Checkbox

- **Source:** `registry/spell-ui/animated-checkbox.tsx`; three-row demo reviewed. Clickable task row, animated check path and spring strikethrough.
- **Behavior/props:** default title, defaultChecked=false, callback, className. Click toggles uncontrolled state; check path draws over .3s and strike line springs with .4s duration/bounce .2. One implementation; docs vary text and initial checked state.
- **Limits/Flozio:** Div is not focusable/keyboard operable and has no checkbox role, disabled or controlled value; no reduced motion. Reject for real form control until semantics are fixed; only inert illustrative task row otherwise. Tags: checkbox, task-list, checkmark, strike, reject.

## Pop Button

- **Source:** `registry/spell-ui/pop-button.tsx`; default, color and size demos reviewed. Rounded chunky button with thick bottom border compresses on active.
- **Props/variants:** color default + 22 hues; sizes sm/default/lg; asChild=false; native button attrs. Focus ring and disabled state; hover color change, active scaleY(.95)/bottom-border reduction. React, Radix Slot, custom `font-pop` token.
- **Flozio:** Conditional for playful low-stakes action, likely reject for professional Flozio brand/critical CTA. Check contrast and host font. Tags: button, press-feedback, chunky, playful, color-variants.

## Exploding Input

- **Source:** `registry/spell-ui/exploding-input.tsx`; complete physics/listener path and docs demo reviewed. Zero-size helper attaches an input listener to an input inside its nearest `<label>` and spawns emoji or fallback indigo-square particles at measured text edge.
- **Behavior/props:** count clamped 1–5 per input event; randomized velocities, direction, gravity, optional scale/rotation; RAF integrates movement; default 3s life and fade during final 30%. Demo uses emojis, left/up, gravity .5, count3.
- **Limits/Flozio:** DOM-coupled, not itself an input; must be placed inside label. RAF runs even with no particles; manually created roots are removed without explicit unmount; no reduced motion/resource cap; text width approximate. Reject for forms; only playful noncritical field after lifecycle/performance/accessibility changes. Tags: input-decoration, particles, physics, RAF, emoji, reject.

## Signature

Loads bundled Lastoria OTF and converts glyphs with opentype.js into SVG paths. Motion draws each character with pathLength over 1.5s and .2s stagger, with optional delay and viewport gate. Demos vary text/color. Font failure produces empty paths; no accessible text label or reduced motion. Conditional for an actual signature context only.

## Randomized Text

Characters or words fade in over 1.2s, each with randomized delay (base .2s plus up to .23s). Docs compare chars/words. Uses motion/react. `split("")` splits UTF-16 units, and delays memoize by length rather than content; no reduced motion/replay. Conditional for short decorative heading only.

## Spotify Card

Uses local `/api/spotify` route (spotify-url-info) to load track/artist/image/audio, renders skeleton/error/card, and optionally toggles audio at .3 volume with a 3s rotating halo. Docs include single track and Embla autoplay carousel. Requires Next API route, Spotify remote assets/service, icons, browser Audio; no fetch abort, ignores `play()` rejection, button has no explicit type or accessible play/pause label, no reduced motion. Reject absent authorized integration.

## Light Rays

Three.js plane with GLSL shader draws two translucent beams. Defaults intensity13/rays32/reach16/position50/single blue; demos include multicolor. RAF renders continuously; animate=false freezes shader time but still renders. No resize observer, GPU fallback or reduced motion; absolute-fill host needed. Reject as general decoration.

## Animated Gradient

WebGL2 shader for moving gradients/patterns, with six presets (Prism/Lava/Plasma/Pulse/Vortex/Mist), custom Checks/Stripes/Edge shapes and optional tiled noise. Theme-aware via next-themes; ResizeObserver tracks size/DPR; continuous RAF. Requires ThemeProvider, WebGL2 and positioned host; no fallback/pause/reduced motion. Reject general decoration absent meaningful use and GPU fallback.

## Gradient Wave Text

Text clipped to a multiband radial/linear gradient driven by RAF. One 200-unit sweep by default, optional infinite repeat, speed/delay/pause, viewport gate, colors/bands/alignment and ariaLabel. Default demo only. Paused state still consumes RAF; no reduced motion; div not keyboard interactive and has image role only with ariaLabel. Conditional for a single expressive heading with static accessible alternative.
