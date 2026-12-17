# Forge UI — source reviews

## Inventory and evidence boundary

The official public manifest `https://forgeui.in/r/registry.json` contained 24 entries on 2026-10-31. Each item payload was fetched from the matching official `https://forgeui.in/r/<name>.json` endpoint and its embedded source was reviewed; current exact hashes are in the catalog. Repository revision `8f6bb842c4353cff3afa7ad32a993b31909f6173` is older: its manifest lists 28 items; 23 names overlap, it lacks current `progress-stack`, and has five repo-only names (`expandable-card`, `nebulore`, `notification-panel`, `onboard-card`, `social-card`). Repo-only records are stale source leads, not current free entries. The registry manifest has no-token items; this does not reconcile all marketing/docs pages or paid tiers.

The custom repository license permits personal/commercial project use and client work but prohibits repackaging, redistribution, or resale of the source or modified code as a component collection/library/template/starter and prohibits uploading derivatives to repositories/platforms intended for distribution. Keep source only in the ignored checkout. Site marketing says Forge UI Pro is a one-time purchase and advertises 250+ items; the docs/sidebar previously yielded 68 names. Their current tier/source denominator is unresolved here. All below is source-derived; browser/live verification is 0.

Current registry items are single TSX flavors. Common stack: React, Tailwind, Motion (`motion/react`); utility imports use `@/lib/utils`. Icon imports vary by item (`react-icons`, `react-icons/fa6`, `react-icons/io`, etc.); Stats Card also uses `next/image`. Manifest does not enumerate exact package versions/dependencies. None of these 24 sources provides a reduced-motion branch.

## Current public no-token items

### Animated Form

Compact account card: title, name/password rows, green outlined circles, animated checks, faded third row, masked provider-logo rail. `name` defaults Alex Morgan. The card remounts every fixed 7s; name characters fade in with index delay based on `ceil(name.length/5)`, password stars follow after the name sequence, and check SVG stroke draws before green fill/checkmark. No input, validation, or server call: purely illustrative. Longer names extend sequence time. **Flozio fit:** reject as actual onboarding; conditional only as a clearly illustrative walkthrough. Tags: `onboarding`, `form-illustration`, `character-stagger`, `checkmark-draw`, `autoplay`.

### Animated OTP

Six light/dark digit cells under a caption (`Secure Access`, explanatory description, digits `483197` by default). `digits`, `cardTitle`, `cardDescription` are configurable. Cyan active outline/spring glow advances one cell every 400ms; characters stagger-fade by 430ms per index; a separate .5s border flash is delayed 2.25s; digits fade out after the final cell. Outer key remount resets every fixed 3.5s. It is not editable or secure OTP input and never verifies a code. Long digit strings exceed fixed-width layout. **Fit:** conditional as a truthful verification-step illustration only, reject as auth UI. Tags: `OTP`, `verification`, `digit-sequence`, `glow`, `autoplay`, `security-demo`.

### Animated Tabs

Click-controlled tabs with two variants: default bordered pill segments, or baseline with a 2px underline. `tabs` defaults Home/Components/Docs/Templates; `variant="default"`. Active pill/underline uses shared Motion layout ID, spring stiffness 500/damping 30; color transition lasts .2s. Selection initializes from `tabs[0]`, is internal only, with no controlled value/onChange; empty tabs leave active undefined. Native buttons, but no tablist/tabpanel roles or arrow-key roving. **Fit:** candidate for real Flozio content views once each tab switches real content. Tags: `tabs`, `segmented-control`, `underline`, `click`, `spring-layout`.

### Auralis

Fullscreen dark red/ember shader: two moving simplex-noise fields form blooms, vignette and animated grain. Props: red `colors` triplet, `speed=.3`, `grain=.6`, `height=100vh`, class. Shader samples only first two colors. Hex parsing assumes valid input. Canvas continuously redraws, resize observer, DPR cap 1.5. No child slot, reduced-motion/visibility pause, or compile/link diagnostics; incomplete GL resource disposal. **Fit:** conditional for a contained, low-information atmospheric band; otherwise reject as decorative load. Tags: `WebGL`, `shader`, `simplex-noise`, `grain`, `red-glow`, `continuous`.

### Bot Detection

Dark 350×480 radar card with dashed arcs, nine dim square targets, sweeping pale wedge and moving red target with expanding pulses. `cardTitle`, `cardDescription`, `className`. Target moves to next hard-coded pixel location every 3s with spring (300/70); ring fades/scales after 1.3s for 1.2s; wedge cycles through 10 rotations over 18s forever. No data drives detections. Fixed geometry; no interaction. **Fit:** reject as security evidence; conditional as decorative scan beside a real monitoring explanation. Tags: `radar`, `scanner`, `security-demo`, `pulse`, `autoplay`.

### Chromatic Fluid

Full-bleed WebGL field: FBM warps a scalar surface, finite-difference normals produce specular highlights, slightly offset red/green/blue lobes create chromatic glints over gray; vignette and grain finish it. Props flowStrength=.8, grain=.04, contrast=1.1, speed=.4, height=100vh, div attrs/class/style/children. RAF redraw, ResizeObserver, DPR≤2; child content sits above canvas. Shader compile/link errors unchecked and buffer/program are not explicitly disposed. No pause/reduced motion. **Fit:** conditional only in a contained media/hero surface with sparse content; reject under dense interface copy. Tags: `WebGL`, `fluid-light`, `chromatic-glint`, `FBM`, `grain`, `GPU`, `children-slot`.

### Cloudscape

Cloudlike vertical blend from bottom/mid/top colors, generated from six-octave noise/FBM with slowly moving morph offsets. Defaults sky-blue/near-white/white, speed=1, height=100vh; accepts native div attributes. Hex colors are validated with fallback. WebGL RAF redraw; ResizeObserver; DPR≤2; code checks shader compile and program link and deletes buffer/program/shaders. Canvas aria-hidden. No children, reduced-motion or hidden-page pause. **Fit:** conditional for a calm, contained background where contrast is separately established. Tags: `WebGL`, `cloud-gradient`, `noise`, `palette`, `continuous`.

### Cosmic Rift

Near-black star field: hash-positioned grid stars twinkle at independent rates over four warped neon wave bands (violet/cyan/magenta), with vignette. Props background `#020106`, stars white, density=1.2, speed=1, height=100vh. Fullscreen shader redraw via RAF; host resize; hex normalized; DPR uncapped. Shader/program failures and most GL cleanup not handled. No content slot or reduced motion. **Fit:** reject for evidence-led workspace UI; conditional for a restrained standalone visual hero. Tags: `WebGL`, `starfield`, `twinkle`, `neon-waves`, `continuous`.

### Framework Agnostic

Three framework cards (Next, React, HTML) joined by a glowing SVG route. Each lifts/tilts sequentially (React, Next, HTML); up phase ~1.2s, CSS transition 1.1s plus .6s gap, then loops. Title and description configurable; breakpoints alter card size. Effect runs an infinite async timeout loop with no unmount cleanup. Copy claims compatibility; animation is not proof of support. **Fit:** reject as Flozio compatibility proof. Tags: `framework-logos`, `pipeline`, `3D-tilt`, `sequential-loop`, `compatibility-claim`.

### Fraud Card

Email-security illustration with traced beam, provided blocked-email/time rows, neutral dots that become red Xs, blurred labels that resolve, and a rotating dotted activity icon. `blockedEmails` is configurable, with demo rows by default; hover or click opens rows. Parent staggers children (.08s open); row text transitions .3s, icon spins every 2.5s while open. Click and hover state share one boolean: click while pointer is inside can be undone by pointer leave; clickable wrapper has no native button/keyboard path. Fake fraud fixtures must not be presented as real. **Fit:** conditional only with actual authorized security events. Tags: `fraud`, `security-alert`, `hover`, `click`, `stagger`, `SVG-beam`.

### Luma Drift

Blue/cyan aurora ribbons over dark background: warped noise plus four-octave FBM creates curtain-like brightness and grain. `speed=1`, `height=100vh`, native div props and children. Continuous RAF, resize observer, DPR uncapped; shader compile errors are logged but still returned, link errors unchecked. Cleanup cancels RAF/disconnects observer/deletes program, not all resources. **Fit:** conditional behind sparse section content only. Tags: `WebGL`, `aurora`, `blue`, `FBM`, `noise-warp`, `continuous`.

### Noctylis

Dark violet/magenta glow with drifting simplex noise, layered brightness and edge falloff/grain. Props violet `colors` triplet, speed=.3, grain=.3, height=100vh, class. Shader reads first two colors only. DPR cap 1.5; ResizeObserver/RAF; no child content or fallback when WebGL unavailable; incomplete GL disposal and no reduced motion. **Fit:** conditional for a contained dark visual illustration. Tags: `WebGL`, `violet-glow`, `noise`, `grain`, `continuous`.

### Notification Center

Phone mockup with clock/lock, app-icon grid, glassy payment toast, bottom fade and footer. Configurable card/notification copy and timestamp. Hover/click opens: handset shifts up 36px, alert drops 48px and resolves blur/scale over .3s; lock/badge colors change; child staggering .08s. Pointer leave also closes, so click toggle does not create persistent open state. Current time is generated at render. Stripe/$99 sample is fake. **Fit:** reject as genuine payment alert; conditional as adapted, truthful notification storyboard. Tags: `mobile-mockup`, `notification`, `glass`, `hover`, `click`, `stagger`, `fixture-data`.

### Progress Stack

Three stacked onboarding rows: completed check row, active loader/progress row, muted upcoming row; fades mask top/bottom. Texts `step1/2/3`, duration=3000ms. Progress sets to 100 after 100ms and Motion fills over duration; timer changes key at duration+2s to replay, but state progress is never reset, so subsequent cycle can remount already at 100%. Spinner spins indefinitely. No real task state. **Fit:** candidate for a real three-stage flow after fixing replay and wiring progress to authoritative state. Tags: `onboarding`, `progress`, `stacked-cards`, `loader`, `autoplay`.

### Security Card

Portrait identity-check vignette: face-outline panel, scrambled character scan behind it, name/email and drawn green check at lower horizon. Name/email/title/description props; 5s minimum replay interval (default 5s). Scrambler timer cycles preset strings; name shifts into place after 1.8s, check draws/fills. No identity verification actually occurs; sample person is fictional. Fixed geometry and perpetual timers; no reduced motion. **Fit:** reject as evidence of verification; conditional as a labeled storyboard. Tags: `identity`, `security`, `face-outline`, `scramble`, `checkmark`, `autoplay`.

### Spectrum Switcher

“Choose Spectrum” card: closed swatches and selected label; click opens animated palette rows and separators. Each palette object carries id/name/description plus light/dark Tailwind gradient classes and layoutId. Defaults Sunset and Lavender. Panel animates height/opacity (.3s), row text y/blur/opacity (.4s), swatch has shared layout and spring. Selection initializes once from first array item; empty list crashes on selected name. Rows are clickable motion divs, toggle lacks accessible state/name. **Fit:** candidate for a real persisted user palette preference after keyboard semantics are supplied. Tags: `settings`, `palette`, `dropdown`, `gradient-swatch`, `selection`.

### Stack Ripple

Three overlapping notification cards and “Show All” control. Clicking fans cards vertically (−55/0/+55px), scales layers, drops button and rotates chevron; spring stiffness 200/damping 15/mass 1 with .13s delay; label crossfades. `stackCardItems` is declared configurable but renderer indexes exactly 0,1,2: fewer than three causes missing-item errors; extras ignored. Defaults are fictitious message/signup/billing examples. Button is native but no `aria-expanded`. **Fit:** conditional for a real compact three-item activity preview; generalize count first. Tags: `notification-stack`, `click`, `spring`, `expand-collapse`, `activity`.

### Stats Card

Two person/metric panels swap vertically on hover: avatar, name, metric pill and fixed SVG line graph with gradient circle masked to the curve. Defaults are anime characters/images and sample counts; props configure color, metric label, names, values, image URLs. Pane transition is 200ms CSS translate ±20rem. `next/image` is unoptimized and alt is generic “avatar”; no keyboard/click alternate. Graph’s animated beam class is not defined in this payload and depends on external/global styles. Narrow cards may clip fixed graph. **Fit:** conditional for truthful two-entity comparison with real portraits/values. Tags: `comparison`, `avatar`, `metric`, `hover-swap`, `line-graph`, `sample-data`.

### Text Morph

Prefix (“20 •” by default) plus rotating word; defaults Engineer/Designer, interval 2500ms. Timer cycles words indefinitely; `AnimatePresence` pop-layout transitions full word .4s y/opacity, individual characters stagger .03s with .3s blur/y/opacity. Empty words returns null. The effect restarts on `words`/interval changes; there is no pause or announcement strategy, so changing terms may disrupt reading. **Fit:** conditional only if every term is accurate; reject for rotating product claims. Tags: `text`, `word-rotation`, `character-stagger`, `blur`, `timer`, `prefix`.

### Text Reveal

Text is split into inline words initially transparent and blurred 8px; `useAnimate` clears opacity/filter with configurable duration=.5s, staggerDelay=.2s, filter=true, easing easeOut. `text` has a default promotional sentence. Trigger is mount, with no scroll/replay control. Effect dependencies omit `text`, so newly added/changed words after mount are not targeted and may remain hidden. Long text delays readability. **Fit:** conditional for short heading only. Tags: `text`, `word-reveal`, `stagger`, `blur`, `mount-trigger`, `one-shot`.

### Text Shimmer

Generic `as` element (default p), string child default “Text Shimmer”; gradient band sweeps across clipped transparent glyphs. Props duration=2s, spread=2px per character, delay=0, repeatDelay=0. Motion linearly moves background 105%→−5% and repeats forever; spread derives from text length; base/highlight colors switch for dark mode. No reduced-motion/pause and contrast may vary across the moving band. **Fit:** conditional for a short, purposeful emphasis; reject for persistent body content. Tags: `text`, `shimmer`, `infinite-loop`, `gradient`, `dynamic-spread`.

### Vault Lock

Dark vault illustration: clipped chamfered door and circular grooved lock above a cyan password-dot strip, title/copy below. Hover opens: door lifts 20px and input 12px in .3s; dots resolve sequentially (.3s + .15s/index); handle rotates 90° at 2s, shine follows after 2.1s. Close reverses transforms and blurs/hides dots. Props title/description/class. Only mouse enter/leave; no touch/click/keyboard, no real password field, and security copy is unsupported by behavior. **Fit:** reject as working vault/security control; conditional as labeled access-flow art. Tags: `vault`, `security-illustration`, `hover`, `password-dots`, `shine`, `rotation`.

### Velaris

Dark full-bleed background with warped simplex-noise layers, green palette blend, center glow/vignette and grain; children render above canvas. Props black `bg`, four green/black colors, speed=2, grain=.3, height=100vh. Shader continuously redraws, ResizeObserver and DPR≤2. Accepts arbitrary color strings but parser assumes valid hex; GLSL expects four colors. No shader diagnostics/reduced motion/page-hidden pause; incomplete resource disposal. **Fit:** conditional in a contained visual field only. Tags: `WebGL`, `green-nebula`, `layered-noise`, `vignette`, `grain`, `children-slot`.

### Velora

Radial warp field: polar coordinates/inverse-radius form a pseudo-cylinder; 3D FBM creates flowing noise streaks and time-dependent twist; dark-indigo-lavender palette, radial fades and grain. Props bottom `#04050b`, mid `#4338ca`, top `#a5b4fc`, flowStrength=1, grain=.04, speed=.5, height=100vh, native div props. Continuous RAF, ResizeObserver, DPR≤2, content layered above canvas. Hex parser assumes valid color; shader/link failures unhandled and GL resources incomplete. **Fit:** conditional as isolated media background; reject behind dense workflow UI. Tags: `WebGL`, `radial-streaks`, `flow`, `FBM`, `indigo`, `grain`, `children-slot`.

## Stale and unaccounted scope

Five pinned-repo-only names are `stale-repo-only` and excluded from the current free count: `expandable-card`, `nebulore`, `notification-panel`, `onboard-card`, `social-card`. Current live payloads supersede same-name repository files; catalog stores current hashes and keeps old repo items separate. The previously observed 68 docs/sidebar names and the advertised 250+ paid components/blocks/illustrations are not reconciled by current no-token payloads; free/Pro membership and exact implementations remain unresolved. Do not claim source-completion for that broader surface. All descriptions above are source inference; live verified remains 0.
