# Badtz UI source review

- Repository: https://github.com/badtzx0/badtz-ui at pinned commit `0938aaa25b9ecfc25d95b3c4ce28f1d8f0c1b058`.
- Evidence path: direct implementation, official MDX and registry example TSX. Source files remain in the ignored checkout; the tracked manifest records file hashes and links.
- Inventory: 35 `registry:ui` records, 34 component documentation pages, 40 `registry:example` records, one registry stylesheet, one helper and one hook. The base Button has no dedicated docs page.
- License: the repository's MIT text adds a condition against commercial redistribution/sale unless significantly modified; this is not plain MIT. Treat reuse as license-conditional. No source was copied into tracked files.
- Live verification: 0. Descriptions below are source inference and official example analysis, not observed runtime.

## Cursor Cards

- **Appearance:** rounded card with a fine multicolor perimeter and a radial pointer light under the content.
- **Behavior:** the container installs document-level pointermove, filters by a default 400px bounding range, and clones only direct children whose type is exactly `CursorCard`. Each card computes local pointer coordinates and activates within its own bounds plus a further 100px. Motion values drive radial gradients; the light resets outside the active area.
- **API:** container `proximityRange=400`; card `illuminationRadius=200`, `illuminationColor=#FFFFFF10`, `illuminationOpacity=.8`, `primaryHue=#93C5FD`, `secondaryHue=#2563EB`, `borderColor=#E5E5E5`.
- **Limits and fit:** pointer-only enhancement and no reduced-motion path; every pointer move updates React state. Conditional for a small feature card where pointer focus has meaning. Direct reuse is license-conditional.
- **Evidence/example:** `registry/new-york-v4/ui/cursor-cards.tsx`; `cursor-card-demo` places a notification panel inside the card.

## Animated Keyboard

- **Appearance:** sculpted, light/dark keycaps with a range of square and wide key shapes, symbols and optional colored underglow.
- **Behavior:** keycaps depress by one pixel on hover. RGB mode changes a root CSS variable every 3s through six colors and clears its timer on unmount. It does not listen to actual keyboard input.
- **API:** `Keycap height=48px`, `keylightColor=default|red|blue|green|purple|rgb`; shapes are default/double/tab/caps/shift/command/space. `Keyboard` and `KeyRow` use `gap=md` (sm/md/lg). Double keys support `secondaryChar`; it is discarded with a warning for other shapes.
- **Limits and fit:** keycaps are divs without button semantics. RGB writes a global root variable, so instances share the color. Useful as a keyboard-shortcut explainer; not a functional keyboard or workflow state.
- **Flavors/examples:** full layout, RGB full layout and mini shortcut layout compose the same source differently. Evidence: `animated-keyboard.tsx`; examples `animated-keyboard-demo`, `animated-keyboard-rgb-demo`, `mini-keyboard-demo`.

## Flipping Card

- **Appearance:** two rounded faces share a 3D card, front and back positioned with backface hidden.
- **Behavior:** CSS perspective 1000px; parent hover rotates the card 180deg about Y over 700ms and it reverses on leave.
- **API:** `width=350`, `height=300`, `frontContent`, `backContent`.
- **Limits and fit:** hover only, no keyboard/touch activation, and hidden-face accessibility is not managed. Use only for optional project detail, not required information.
- **Evidence/example:** `flipping-card.tsx`; `flipping-card-demo` compares front/back character-card content.

## Animated List

- **Appearance:** a stack of overlapping child cards fans into a vertical column, translates downward, then springs back into a stack.
- **Behavior:** phases are idle, forming, scrolling, resetting. Formation is 1s, scroll defaults to 5s over `listLength * columnGap`, then spring reset (list stiffness/damping 100/25; item 120/20). It loops after 100ms. The code declares a 500ms initial delay but the idle branch selects 100ms, so the 500ms value is unused. Four top stack children begin visible; column phase reveals all.
- **API:** `stackGap=20`, `columnGap=85`, `scaleFactor=.05`, `scrollDownDuration=5`, `formationDuration=1`.
- **Limits and fit:** always animates with no reduced-motion or visibility pause; index keys and no empty-list guard. Conditional for a short recent-activity preview when populated with real data; do not imply a live feed.
- **Evidence/example:** `animated-list.tsx`; `animated-list-demo` uses notification cards.

## Particles

- **Appearance:** transparent in-box canvas of floating dots, falling snow, or stationary twinkling stars.
- **Behavior:** tsParticles Slim initializes on mount. Default dots move randomly and pulse opacity; hover repels them within 150px for 1.2s. Snow falls at randomized speed 2–3 with hover disabled. Stars stay fixed and twinkle with white glow. `customOptions` deep-merges after the preset.
- **API:** default preset: count 200, size 2, speed 1.5, opacity .8, white; snow: 300/1.2/1/.6; stars: 200/1.5/0/.8. `interactive=true`, `fpsLimit=120`.
- **Limits and fit:** persistent canvas work, no reduced-motion/pause branch. Conditional as a restrained, contained backdrop; avoid a site-wide effect.
- **Flavors/examples:** `default`, `snow`, `stars` share one implementation. Examples `particles-demo`, `particles-snow-demo`, `particles-stars-demo`.

## Marquee

- **Appearance:** clipped horizontal track containing repeated copies of arbitrary children.
- **Behavior:** CSS moves left or right indefinitely at the configured duration; group hover pauses the tracks.
- **API:** `direction=left`, `repeat=4`, `duration=60s`; gap is 1rem.
- **Limits and fit:** the track needs sufficient repeated width to avoid a blank gap. The component replaces a passed `style` with its duration variable; no reduced-motion or explicit pause control. Conditional only for accurate, permitted logos or real short labels.
- **Evidence/example:** `marquee.tsx`; `marquee-demo` uses testimonial cards whose copy is illustrative.

## Social Proof Avatars

- **Appearance:** overlapping circular portraits, optional +N badge, optional amber five-star row and consumer caption.
- **Behavior:** on group hover each portrait scales to 110% and rotates -10deg with 60ms stagger.
- **API:** required `avatars: {src,alt}[]`; optional `extraCount`; `stars=true`.
- **Limits and fit:** screen-reader text always claims “5 stars” and is disconnected from real rating data; only use if factual and authorized. Candidate as a participant roster with stars omitted, otherwise reject as generic marketing proof.
- **Evidence/example:** `social-proof-avatars.tsx`; `social-proof-avatars-demo` uses sample portraits/count.

## Border Beam

- **Appearance:** masked rounded perimeter with a small radial light traveling along it.
- **Behavior:** Motion linearly animates CSS `offsetDistance` from 0% to 100% and repeats forever; measured path is refreshed on initial mount and window resize.
- **API:** `lightWidth=200`, `duration=10s`, `lightColor=#FAFAFA`, `borderWidth=1`.
- **Limits and fit:** requires CSS offset-path and mask-composite support plus a sized rounded host; no ResizeObserver/reduced motion. Conditional for one non-semantic featured card, never a signal of actual security/health.
- **Evidence/example:** `border-beam.tsx`; `border-beam-demo` uses the default path.

## Cloud Orbit

- **Appearance:** central image panel with optional image nodes moving around a circular path.
- **Behavior:** `CloudOrbit` changes the central image every `duration` (2s default) and spring-fades/scales it. `OrbitingImage` continuously rotates 360deg per `speed` (20s), while swapping its image every 2s. Both use perpetual RAF state updates even between image changes.
- **API:** center size 160, duration 2; orbit radius 100, size 80, startAt 0, speed 20, duration 2; images are `{url,name}`.
- **Limits and fit:** multiple RAF loops update React state every frame; timestamp is not reset when props change; no reduced-motion or touch behavior. Conditional for a small diagram of actual product integrations.
- **Evidence/example:** `cloud-orbit.tsx`; `cloud-orbit-demo` supplies central and orbit image arrays.

## Dock

- **Appearance:** horizontal rounded icon tray with label tooltips; hovered icon grows and adjacent icons grow by 1.33x and 1.17x.
- **Behavior:** mouse position within the hovered list item writes left/right offsets; CSS transitions width, height and top margin over 150ms. Anchors perform navigation.
- **API:** `iconSize=55`, `maxAdditionalSize=5`; each `DockIcon` needs `href` and `name`, and takes either `src` or children.
- **Limits and fit:** magnification relies on mouse movement, adjacent-sibling and `:has` CSS; there is no touch equivalent or focus tooltip. Candidate only as a true compact shortcut nav, not decorative chrome.
- **Evidence/example:** `dock.tsx`; `dock-demo` supplies icon links.

## Expandable Card

- **Appearance:** image card expands to a centered, nearly full-screen detail panel over a blurred dim scrim; image/title/description/button share layout IDs.
- **Behavior:** click opens; Motion layout animates the shared elements; close icon rotates 45deg over .4s. Escape and outside mouse/touch close the panel.
- **API:** required title, source image and description; optional children, className, classNameExpanded.
- **Limits and fit:** no focus trap/return, body scroll lock, or keyboard activation for the collapsed card; dialog semantics are incomplete. Multiple instances each install global listeners. Candidate only after accessibility repair for optional project details.
- **Evidence/example:** `expandable-card.tsx`; `expandable-card-demo` supplies image and expanded copy.

## Image Split

- **Appearance:** supplied image becomes nine vertical canvas slices; interior strips start offset down and settle aligned, with fading dividers.
- **Behavior:** source image load triggers canvas slicing. Scroll progress is coalesced with RAF and applies each slice's offset times progress; CSS transform settles over 300ms. The nearest overflow-y auto/scroll parent or window is the trigger.
- **API:** `sections=9`, `offsetStep=30`, `initialBorderOpacity=.4`, `enableBorder=true`, `borderColor=#fff`, `viewportThreshold=.3`.
- **Limits and fit:** cross-origin images without CORS can taint canvas and make `toDataURL` fail; section alts are generated rather than meaningful. The scroll listener cleanup returned by the helper is not retained, so it remains after unmount. Conditional for one approved editorial image.
- **Evidence/example:** `image-split.tsx`; `image-split-demo` supplies one source image.

## Image Trail

- **Appearance:** supplied images appear as overlapping absolute tiles behind the pointer, then drift down and fade.
- **Behavior:** global mousemove stores local coordinates. A perpetual RAF smooths a cached position by .1; once distance exceeds 50px it selects the next image, moves it from the cached position toward the current pointer with GSAP Expo ease for 1.6s, then fades and drifts down from .4s for 1s using Quint easing.
- **API:** required image URL array; tile width/height 200px, threshold 50px, trail duration 1.6s.
- **Limits and fit:** mouse-only; RAF is not canceled on unmount; no idle pause or reduced motion. Resize refreshes the measured parent, but no touch path. Conditional only as contained image storytelling with licensed, relevant media.
- **Evidence/example:** `image-trail.tsx`; `image-trail-demo` supplies remote image URLs.

## Infinite Ribbon

- **Appearance:** colored clipped strip repeats the children with a 2rem gap; parent may be rotated.
- **Behavior:** CSS keyframes move forward or reverse forever; configured duration is passed through `--ribbon-duration`.
- **API:** repeat 5, duration 10s, reverse false, rotation 0deg.
- **Limits and fit:** depends on shared registry CSS keyframes; rotated content can clip. No pause/reduced-motion handling. Use only for short truthful labels where motion is useful.
- **Flavors/examples:** `infinite-ribbon-demo` and `infinite-ribbon-demo-2` compare forward vs reversed/rotated content using the same component file.

## 3D Wrapper

- **Appearance:** child content lifts on Z and tilts toward the pointer, with a one-time scale/fade entrance.
- **Behavior:** pointer position maps to rotateX/rotateY within +/-maxRotation/2; spring defaults are damping 20, stiffness 80, mass 1.5. Mouse leave resets to zero; entrance goes from opacity 0/scale .8 to 1 over 1s.
- **API:** maxRotation 100, translateZ 75px, perspective true; exposes damping, swiftness (passed as stiffness), mass and className.
- **Limits and fit:** mouse-only, no touch/reduced-motion branch. Keep rotation modest and use a static alternative on touch. Conditional for one accurate product-preview card.
- **Evidence/example:** `3d-wrapper.tsx`; `3d-wrapper-demo` wraps a form-like card and illustrates consumer composition.

## Pixel Distorsion

- **Appearance:** image on a tessellated plane; pointer velocity bends local UVs into coarse pixel-like displacement.
- **Behavior:** pointer updates a float DataTexture, whose grid values decay by .9 and are nudged by cursor velocity each frame. Fragment shader offsets texture UVs by the data texture. Default grid is 20, mouse influence .25, strength .2. The scene wrapper calculates image dimensions and substitutes a static image below 640px.
- **API:** source component requires imageSrc/canvasWidth/canvasHeight; optional grid, mouse, strength. Scene accepts alt.
- **Limits and fit:** Fiber/Drei/Three, WebGL, image texture and float-texture support required; work includes a grid-squared loop and per-frame upload. Scene initializes from `window` in state, starts with a 768px mobile threshold then changes to 640px. Conditional for one large, nonessential feature image; mobile intentionally loses effect.
- **Evidence/example:** implementation, scene wrapper and shader files are all part of the published item; demo dynamically imports the scene with a sample image.

## Pulse Shader

- **Appearance:** image texture on a 45x45 mesh with an animated radial pulse/distortion centered around the pointer.
- **Behavior:** Fiber advances shader time each frame; raycast updates pointer UV; GSAP changes hover strength 0/1 over 1s on pointer enter/leave. GLSL combines Perlin noise, a radial sine displacement and a progressive UV blend.
- **API:** imageSrc, canvasWidth and canvasHeight are required; scene wrapper sets image aspect and uses a static image below 640px.
- **Limits and fit:** requires Fiber/Drei/Three and WebGL; external image, nonzero dimensions and GPU. Scene is client-only and has no reduced-motion path; mobile intentionally becomes static. Conditional for a large image reveal where texture remains legible.
- **Evidence/example:** all three shader/scene/implementation files; `pulse-shader-demo` dynamically loads the scene.

## Mouse Wave

- **Appearance:** image on a subdivided mesh with a pointer-centered, Perlin-noise sine wave that lifts the image surface.
- **Behavior:** each frame advances shader time; raycast writes mesh UV to the hover uniform. Pointer enter/leave eases hover amount between 0 and 1 over 1s with GSAP. Scene wrapper falls back to a static image below 640px.
- **API:** imageSrc, canvasWidth and canvasHeight required; scene marginFactor defaults to 1.05.
- **Limits and fit:** Fiber/Drei/Three/WebGL and an image texture required. Wrapper computes image dimensions and initializes from window; no reduced-motion path. Conditional for one legible editorial or product image.
- **Evidence/example:** implementation, scene and Perlin-noise shader files; demo dynamically loads the scene.

## Animated Card 1 / Visual 1

- **Appearance:** 356x180 abstract dashboard panel with violet/orange light, radial ellipse, masked grid and geometric interface fragments.
- **Behavior:** pure CSS layers slide horizontally and a gradient wipe crosses over 500ms; top overlay drops in and chips fade. Parent card's named group hover drives all layers.
- **API:** mainColor #8b5cf6, secondaryColor #fbbf24, gridColor #80808015. Shared AnimatedCard is 356px wide; visual is 180px tall.
- **Limits and fit:** fixed art dimensions and false dashboard detail; no actual product data. Use as visual technique only, replacing every illustrative panel with genuine Flozio UI.
- **Evidence/example:** `animated-card.tsx` shared shell and `visual-1.tsx`; example `animated-card-1-demo`.

## Animated Card 2 / Visual 2

- **Appearance:** same fixed panel proportions with layered grid/ellipse lighting, abstract UI panels, labels and icon details.
- **Behavior:** a full-panel mouse overlay sets hover state; layers slide/scale and reveal alternate content over roughly 500ms. One visual layer delays its progress-ring update by 200ms on hover, unlike Visual 1's CSS-only state.
- **API:** mainColor #8b5cf6, secondaryColor #fbbf24, gridColor #80808015.
- **Limits and fit:** client-side state, mouse-only overlay and fixed 356x180 visual; example UI is fictional. Conditional design reference only after replacing it with accurate Flozio details.
- **Evidence/example:** shared card shell and `visual-2.tsx`; `animated-card-2-demo`.

## Animated Card 3 / Visual 3

- **Appearance:** 356x180 grid/ellipse background, abstract patterned panel, accent badges and layered overlays.
- **Behavior:** mouse hover state coordinates CSS transforms: information layers rise into view, overlay fades, and the pattern scales over 500ms.
- **API:** mainColor #8b5cf6, secondaryColor #fbbf24, gridColor #80808015.
- **Limits and fit:** fixed dimensions and client-side mouse state; demo art implies UI but contains no real Flozio data. Conditional as an illustration reference after replacement.
- **Flavor comparison:** all three share `animated-card.tsx` shell and color props; Visual 1 is CSS-only, Visuals 2 and 3 add client hover state. Layer ordering, art and hover choreography differ, so they are not interchangeable variants.
- **Evidence/example:** shared card shell and `visual-3.tsx`; `animated-card-3-demo`.

## Stripe Animated Gradient

- **Appearance:** full-bleed canvas with four color bands forming a tilted field and soft undulating contour stripes.
- **Behavior:** custom MiniGL/WebGL shader renders simplex-noise vertex displacement and blended wave colors. RAF advances time, skips alternate frames and skips when document is hidden/not playing. Wrapper starts on mount, reads four CSS custom colors, resizes on window resize; renderer has internal pause/play methods but the React component exposes only colors.
- **API:** color1 #a960ee, color2 #ff333d, color3 #90e0ff, color4 #ffcb57.
- **Limits and fit:** WebGL required; large custom renderer/shader; wrapper does not clean up renderer or resize listener and has no reduced-motion API. Vendored noise/blend shader notices remain in source. Conditional only as one contained, low-contrast branded backdrop.
- **Evidence/example:** `stripe-animated-gradient.tsx` plus `stripe-shader.js`; `stripe-animated-gradient-demo`.

## Hyperspace Background

- **Appearance:** canvas field of star streaks radiating outward from the center; configurable trail persistence, speed, color and size.
- **Behavior:** custom Canvas 2D star state advances and draws every RAF. Resize is debounced by 100ms. RAF is canceled and resize listener removed at unmount.
- **API:** starTrailOpacity .5, starSpeed 1.01, starColor #FFFFFF, starSize .5.
- **Limits and fit:** perpetual canvas work, no reduced-motion or hidden-tab pause; requires a sized host and a simple #hex input. Reject for general Flozio background; use only for a relevant, contained launch moment.
- **Evidence/example:** `hyperspace-background.tsx`; `hyperspace-background-demo` supplies a sized host.

## Blur Reveal

- **Appearance:** inline text starts transparent, blurred 10px and 20% below its final position.
- **Behavior:** Motion `useInView(once)` starts opacity/filter/y transition on entry; duration defaults to 1s, delay 0.
- **API:** children required, duration and delay.
- **Limits and fit:** span wrapper is for phrasing content; there is no reduced-motion branch or retrigger. Candidate for one short lead-in only, not every heading.
- **Evidence/example:** `blur-reveal.tsx`; `blur-reveal-demo` provides one short string.

## Fade Up Word

- **Appearance:** semantic h1-h4 heading split into a flex-wrapped row of words with 0.5rem gaps.
- **Behavior:** once on entering view, words move y20 to zero and opacity 0 to 1; each takes .5s with .1s index delay and ease [0.33,1,.68,1].
- **API:** `as=h2`; children must be a string; other heading motion props forwarded.
- **Limits and fit:** literal-space split creates empty items for repeated spaces and prevents inline markup; no reduced-motion branch. Candidate for a single feature heading.
- **Evidence/example:** `fade-up-word.tsx`; `fade-up-word-demo`.

## Stagger Blur Effect

- **Appearance:** characters have front/back faces like a line of small flip reels.
- **Behavior:** each mouse enter toggles state; Motion staggers X rotation to 80deg while the front blurs to 6px/fades out and the back clears/fades in. Reverse values run on the next toggle; duration .3s and delay .05s per character.
- **API:** duration .3, staggerDelay .05, height 56px; children are stringified and split into characters.
- **Limits and fit:** no mouse-leave reset or keyboard trigger, so it toggles on entry instead of following hover. Screen-reader text is retained and visual characters are aria-hidden. Reject for core labels; at most use as an accent.
- **Evidence/example:** `stagger-blur-effect.tsx`; `stagger-blur-effect-demo`.

## Glowing Button

- **Appearance:** compact neutral button with a tinted sweep and narrow luminous bar along the right edge.
- **Behavior:** CSS pseudo-elements create the glow; hover translates the bar right. No JS animation.
- **API:** children required, glowColor #a3e635; optional className.
- **Limits and fit:** wraps the shared Button but does not expose native props, size or variant. Hex parser accepts 3/6 digits; invalid values log and fall back to black. Conditional for one real CTA after brand adaptation.
- **Evidence/example:** `glowing-button.tsx`; `glowing-button-demo`.

## Swipe Button

- **Appearance:** rounded track with draggable thumb/instruction; a check appears after completion.
- **Behavior:** mouse and touch start/move/end update thumb position. Reaching 10px of the computed track end validates, calls callback, waits 2s, then resets.
- **API:** text "Swipe to validate", gap 3, validationDuration 2000ms, optional onSwipeComplete.
- **Limits and fit:** no keyboard completion; aria-label stays fixed even when text changes. Not a generic CTA; consider only explicit confirmation after keyboard and focus support are added.
- **Evidence/example:** `swipe-button.tsx`; `swipe-button-demo`.

## Gradient Slide Button

- **Appearance:** neutral pill; a colored gradient panel slides in from the left under a white label.
- **Behavior:** CSS pseudo-layer moves from -100% to zero on hover in .2s; button scales to 105% over .3s.
- **API:** colorFrom #F54900, colorTo #FF8904; native button props forwarded.
- **Limits and fit:** no reduced-motion branch; verify contrast with brand colors. Conditional CTA reference.
- **Evidence/example:** `gradient-slide-button.tsx`; `gradient-slide-button-demo`.

## Star Button

- **Appearance:** pill with a static speckled SVG layer and a moving radial glint traveling around its masked border.
- **Behavior:** calculates rectangular CSS path at mount/window resize; the `animate-star-btn` global CSS keyframe animates offsetDistance 0-100% linearly forever.
- **API:** lightWidth 110px, duration 3s, lightColor #FAFAFA, backgroundColor currentColor, borderWidth 2px.
- **Limits and fit:** needs offset-path/mask support; no reduced motion. Fixed SVG clip id may collide across instances. Use at most once as an accent CTA.
- **Evidence/example:** `star-button.tsx`; `star-button-demo`.

## Confetti Button

- **Appearance:** conventional themed button; click emits a confetti burst centered on its measured rectangle.
- **Behavior:** canvas-confetti runs once with supplied angle/count/velocity/spread, then the consumer click callback is invoked. Native button retains keyboard-generated click.
- **API:** angle 90, particleCount 75, startVelocity 35, spread 70; native props forwarded.
- **Limits and fit:** global canvas effect, no reduced-motion branch. Only trigger after a real success/milestone, never ordinary submission.
- **Evidence/example:** `confetti-button.tsx`; `confetti-button-demo`.

## Shuffle Button

- **Appearance:** label scrambles through random lowercase letters and restores its authored string.
- **Behavior:** hover starts per-character 25ms intervals and index-scaled timeouts; leave runs the timing in reverse. Effect cleanup clears timers.
- **API:** string children, duration 1s.
- **Limits and fit:** temporary letters are lowercase English regardless of source case/script; empty input divides by zero; no keyboard focus trigger. Conditional only for a short noncritical label.
- **Evidence/example:** `shuffle-button.tsx`; `shuffle-button-demo`.

## Stagger Button

- **Appearance:** label characters are front/back faces on vertical reels; a single screen-reader string is retained.
- **Behavior:** mouse enter rotates front faces 90deg and pseudo after-faces 90deg with Motion stagger; mouse leave animates them back. Defaults .2s per char, .05s stagger.
- **API:** duration .2, staggerDelay .05, height 26px; native button attributes forwarded.
- **Limits and fit:** focus does not trigger the visual effect; keep adequate line height and do not make meaning motion-dependent. Conditional restrained label treatment.
- **Evidence/example:** `stagger-button.tsx`; `stagger-button-demo`.

## Like Button

- **Appearance:** gray/red heart with optional label; a burst of small hearts disperses around it on the first activation.
- **Behavior:** local boolean toggles on click. First transition to liked animates iconCount particles to random x/y (-100 to 100), scale 1-1.5 to zero and opacity zero over .7s. Toggling off does not replay a reverse burst.
- **API:** iconCount 20, children optional; remaining button props are spread.
- **Limits and fit:** state is not controlled or persisted and no aria-pressed is set. Only use as a reaction if connected to real stored state and accessibility is added.
- **Evidence/example:** `like-button.tsx`; `like-button-demo`.

## Base Button (registry primitive)

- **Appearance:** theme-aware button with six visual variants and four size presets.
- **Behavior:** native button; `asChild=true` uses Radix Slot to render the child element.
- **API:** defaults variant=default, size=default, asChild=false. Variants: default/destructive/outline/secondary/ghost/link. Sizes: default/sm/lg/icon.
- **Limits and fit:** imports `@radix-ui/react-slot` though that package is absent from this registry item's dependencies. Also requires local `cn` helper and host theme CSS tokens. Candidate primitive only after token adaptation and license review.
- **Evidence:** `button.tsx` is in registry UI but has no dedicated MDX page/example.

## Official example and configuration crosswalk

The following inventory includes every `registry:example` source file. They are configuration or composition examples, not separate implementation flavors.

| Example id | Source-grounded configuration |
| --- | --- |
| `mode-toggle` | Supporting Next Themes dropdown with light/dark/system choices; not a Badtz component. |
| `cursor-card-demo` | Two notification/settings cards; theme-specific border color and a Switch example. |
| `animated-keyboard-demo` | Five-row authored keyboard with symbol/double keycaps and control widths. |
| `animated-keyboard-rgb-demo` | Same full layout, with RGB keylight on each key. |
| `mini-keyboard-demo` | Two-row shortcut layout. |
| `flipping-card-demo` | Two sample character cards, image and content on front and description/button on back. |
| `animated-list-demo` | Ten mixed notification entries in a 400px clipped host; all entries use external icon images. |
| `particles-demo`, `particles-snow-demo`, `particles-stars-demo` | Default, falling snow, and twinkling stars respectively in a 400px dark box. |
| `marquee-demo` | Two rows of duplicated testimonial cards moving opposite directions, with fading edge masks. Sample testimonials are not verified claims. |
| `social-proof-avatars-demo` | Five external sample avatars plusCount 70 and child copy saying satisfied clients; illustrative, not Flozio proof. |
| `border-beam-demo` | Theme-aware beam uses width 350 and duration 8s in a rounded card. |
| `cloud-orbit-demo` | Two center portraits; seven orbiters with varying radius/size/start angles, each cycling paired tech marks every 3s. |
| `dock-demo` | Seven named tool links with externally hosted icon images. |
| `expandable-card-demo` | External story image, title/description and long fictional tale in expanded panel. |
| `image-split-demo` | Theme switches between light/dark local image and border colors inside a 450px scroll host. |
| `image-trail-demo` | Ten external images, 150px tiles, centered noninteractive "Hover Me" label. |
| `infinite-ribbon-demo` | Two diagonal strips at +5/-5deg, forward and reverse, same long sentence. |
| `infinite-ribbon-demo-2` | Two horizontal forward/reverse strips, no rotation. |
| `3d-wrapper-demo` | Form-like card with inputs/select inside Wrapper3D. |
| `pixel-distorsion-demo`, `pulse-shader-demo`, `mouse-wave-demo` | Each dynamically imports its scene wrapper and sample image. |
| `animated-card-1-demo`, `animated-card-2-demo`, `animated-card-3-demo` | Distinct Visual1/2/3 artwork sources and hover choreography. |
| `stripe-animated-gradient-demo` | Four-color shader canvas. |
| `hyperspace-background-demo` | Star canvas inside a sized host. |
| `blur-reveal-demo`, `fade-up-word-demo`, `stagger-blur-effect-demo` | Short inline reveal, string heading word stagger, and character-reel text. |
| `glowing-button-demo`, `gradient-slide-button-demo`, `star-button-demo` | Default glow, warm gradient, and moving star-border styles. |
| `swipe-button-demo` | Swipe validation and completion callback. |
| `confetti-button-demo` | Default one-shot burst. |
| `shuffle-button-demo`, `stagger-button-demo` | String scrambling and character-reel label. |
| `like-button-demo` | Local heart reaction with particle burst. |

## License and commercial-use boundary

`LICENSE.md` starts with MIT permissions, then adds a restriction: commercial redistribution or sale of original or modified software is permitted only if significantly modified; minor changes or unaltered versions cannot be sold; the original must remain free and public. The README/site summarize this as MIT/open source, omitting the additional condition. The tracked research stores links, hashes and analysis only. Do not treat fit recommendations as permission to copy or sell the source; have the license interpreted before integrating Badtz code into a commercial Flozio deliverable.
