# ReactBits source-first review: remaining 34 backgrounds

**Pinned source:** `e12c22192ac7b4b452c5e2feb9b586d74765d696`. Direct source follow-ups have now traced all 34 default TS-Tailwind implementations, including props/defaults, behavior-bearing handlers, motion/lifecycle, dependencies, and practical use/limits. Findings are source-derived; polished-library rendering/mobile are assumed. This is not a live trigger, visual, mobile, or reduced-motion observation, and no formal `reviewStatus` was changed. Per-flavor paths and hashes remain in the catalog; all four flavors have since been source-compared. See `source-flavor-comparison-next-124.md` for the verified deltas.

## Findings

| Component | What source describes | Fit and constraints |
|---|---|---|
| LineWaves | Fine wave lines with drifting highlight; pointer warps, click may ripple. | Conditional: soft abstract backdrop; keep the default dense line field away from copy. |
| Radar | Scope with sweep, afterglow, rings/spokes and moving contacts. | Conditional: illustrative search only; contacts are generated, not live monitoring. |
| SoftAurora | Soft layered aurora shader with noisy color bands. | Conditional: calm hero-edge atmosphere; preserve contrast. |
| MagicRings | Concentric rings pulse, respond to cursor and flare on click. | Conditional: contained accent; not a scanner or target indicator. |
| Aurora | Upper-field aurora shader with configurable color stops and pointer influence. | Conditional: restrained backdrop behind short copy. |
| Plasma | Dark satin-light folds twist and turn toward cursor. | Conditional: dark abstract hero only if it fits the actual brand palette. |
| PlasmaWave | Two luminous plasma ribbons curl around each other. | Conditional: accent beside short copy; hot cores can dominate. |
| Particles | Three-dimensional particle drift with glow, twinkle and optional constellation links. | Conditional: use low density; not actual network data. |
| GradientBlinds | Gradient slats sway in perspective under a pointer-following spotlight. | Conditional: decorative hero; use a stable foreground text layer. |
| Grainient | Grainy gradient bands flow and stir under pointer movement. | Conditional: textured color field; keep grain low near text. |
| GridScan | 3D grid room with scanning beam, depth and optional preview/orientation response. | Conditional: illustration only unless connected to real work; webcam-related props require deliberate use. |
| Beams | Glossy light ribbons ripple and catch moving light. | Conditional: dark visual accent; palette and text contrast need review. |
| PixelSnow | Layered pixel-art flakes drift and brush away from pointer. | Conditional: seasonal campaign decoration, not evergreen product UI. |
| Lightning | Branching bolts bend toward cursor and strike on click. | Conditional: use sparingly; flicker and strikes are high energy. |
| PrismaticBurst | Prismatic rays lean toward cursor and burst outward on click. | Conditional: contained transition or celebratory accent. |
| Galaxy | Starfield flight with flare, twinkle, cursor repulsion and click warp. | Conditional: only for a deliberate space motif; constant flight distracts from reading. |
| Dither | Retro dithered waves with pattern/palette choices and cursor trail effects. | Conditional: pixel/retro visual; copy should remain semantic HTML. |
| FaultyTerminal | CRT glyph field with flicker, phosphor persistence, cursor trails and click glitches. | Conditional: developer-focused retro illustration; glyphs are not logs or executable output. |
| RippleGrid | Grid bends and lights as water-like waves travel across it. | Conditional: subtle visual background; not data or a water simulation. |
| DotField | Gradient dot matrix deforms through a cursor lens; optional hold zoom. | Conditional: contained decorative interaction; lens can obscure nearby content. |
| DotGrid | Springy dot field responds to cursor drag and click shockwaves. | Conditional: small creative-tool surface; motion can add visual noise. |
| Threads | Lines flow, fray and part around pointer, from fine threads to contours. | Conditional: abstract motif; not a real network visualization. |
| Hyperspeed | Three.js highway with steering and hold-to-warp boost/FOV. | Conditional: high-energy transition/demo, not a reading surface. |
| Iridescence | Liquid iridescent folds stir under cursor; click can swirl. | Conditional: contained visual accent with static fallback and readable contrast. |
| Waves | Dense lines sway like silk, bend around cursor and spring back. | Conditional: sparse visual section; reduce amplitude/opacity near copy. |
| MagnetLines | Magnetic line field swings toward cursor, ripples and spins on click. | Conditional: decorative interaction, not system state. |
| GridDistortion | Supplied image breaks into a pointer-deformed grid and settles back. | Conditional: use meaningful approved imagery with semantic equivalent; don't distort product UI. |
| Ballpit | 3D physics balls can be pushed, grabbed, thrown and burst. | Conditional: playful sandbox only; little product meaning by default. |
| Orb | Glowing ring breathes, trails an orbiting light and reaches toward cursor. | Conditional: small accent only; don't imply assistant/status meaning without real semantics. |
| LetterGlitch | Canvas glyph field flickers/scrambles; cursor stirs and clicks tear it. | Conditional: deliberate glitch treatment; not readable copy or system output. |
| GridMotion | Curated tile wall drifts with perspective, parallax, spotlight and directional movement. | Conditional: image/work gallery needs meaningful content, alt text and mobile crop review. |
| ShapeGrid | Perspective geometry lights under cursor and can leave rainbow trails. | Conditional: heading backdrop; keep copy outside busy regions. |
| LiquidChrome | WebGL reflective liquid ribbons ripple under pointer/touch. | Conditional: visual stage; reflections can be busy and dark. |
| Balatro | Balatro-inspired swirling paint shader with pixel texture and cursor whirlpools. | Conditional: art-led contained section only; named reference and motion may not suit Flozio's product-led baseline. |

## Cross-cutting interpretation

These are visual effects rather than product capabilities. Several use intentionally literal metaphors (radar, scanner, terminal, galaxy, network, liquid, map-like contours); unless wired to real data, Flozio copy must describe the visual as illustrative rather than factual. The manifest preserves dependencies, source event signals, reduced-motion flags, official example props, and four flavor hashes. Metadata similarity is not treated as behavior parity. GPU cost, contrast, motion intensity and placement behind content are the main source-visible selection constraints.

## Direct default-source follow-up: batch 1

These six TS-TW implementations were traced directly. All four flavors have since been source-compared; findings remain source-derived, not live runtime observations. See `source-flavor-comparison-next-124.md`.

| Component | Code-level behavior and limits |
|---|---|
| LineWaves | 72 default contour lines with color cycle, moving highlight, pointer warp and up to four click ripples. Under reduced motion, flow slows to 25% and pointer/click effects stop; WebGL context recovery is implemented. |
| Radar | Seeded procedural contacts/echoes move through sweep or pulse mode; a pointer-near-plane path adds heat. Reduced motion freezes contacts and pointer focus. Contacts are synthetic, not monitoring data. |
| SoftAurora | Noisy color bands retain 35% time/hue motion under reduced motion, keep pointer influence, and block click pulses. Its visible loop remains busy whenever speed is positive. |
| MagicRings | Six ring states render through line/glow/compose passes. Reduced motion stops time and click bursts but can retain hover spring movement when followMouse is enabled. |
| Aurora | OKLCH color stops shape layered noise bands. Reduced motion freezes clock, intro and pointer response, but visible RAF continues unconditionally even when paused. |
| Plasma | Ray-marched twisted volume is composited with shine/grain. Reduced motion freezes ambient flow and pointer orbit, then sleeps after easing; quality controls a capped internal render. |

## Direct default-source follow-up: batch 2

| Component | Code-level behavior and limits |
|---|---|
| PlasmaWave | Dual perspective plasma ribbons use separate motion/bend controls and glow composite. Reduced motion freezes time, pointer heat and intro; resize/visibility gates work. |
| Particles | Seeded projected particles support optional links, hover, and click bursts. Reduced motion removes those effects and travel but visible RAF continues continuously unless paused. |
| GradientBlinds | Perspective slats combine gradient/spotlight/sway and click ripples. Reduced motion stops autonomous drift and click while retaining direct spotlight easing. |
| Grainient | Palette bands combine silk warp, animated grain and cursor stir/click twirls. Reduced motion freezes time/grain and blocks input; transient loop sleeps. |
| GridScan | 3D grid/scan/eye response; webcam and gyro are opt-in. Enabling webcam immediately loads face-api and requests camera. Reduced motion blocks scan/input modes, but the initial intro clock may still advance. |
| Beams | Procedural glossy ribbons use a field shader and glow/grain composite. Reduced motion freezes motion and pointer reach; render sleeps when settled. |

## Direct default-source follow-up: batch 3

| Component | Code-level behavior and limits |
|---|---|
| PixelSnow | Seeded flakes drift and can settle into a pixel pile; reduced motion freezes simulation and blocks pointer push. |
| Lightning | Fractal-noise bolt shader uses bounded strikes; reduced motion disables flicker, movement and strikes. High-energy content is decorative. |
| PrismaticBurst | Multi-pass prismatic rays include adaptive quality and bounded click bursts; reduced motion freezes motion and input. |
| Galaxy | Shader variants draw layered star flight with repulsion/warp; reduced motion disables travel, pointer and click, then sleeps. |
| Dither | Wave texture is quantized through several dither modes and mouse effects; reduced motion freezes motion and disables the RAF loop. |
| FaultyTerminal | A persistent randomized cell field feeds a CRT composite; reduced motion freezes shader time and clicks but can keep cursor-follow easing. |

## Direct default-source follow-up: batch 4

| Component | Code-level behavior and limits |
|---|---|
| RippleGrid | Perspective line/dot/cross grid carries automatic and pointer/click ripples; reduced motion stops automatic and interactive waves. |
| DotField | Up to 120,000 instanced dots use a cursor lens and hold zoom. Reduced motion freezes ambient effects but leaves lens/zoom response enabled. |
| DotGrid | CPU spring/coupling drives GPU dots and click shockwaves. Reduced motion zeroes forces and blocks new shocks. |
| Threads | Noisy strand shader splits/frays 90 default lines. Pointer parting is opt-in and remains available under reduced motion. |
| Hyperspeed | Three.js road/traffic/bloom scene continuously animates; reduced motion only slows travel to 30%, and hold boost remains. |
| Iridescence | Shader sheen combines a CPU-smoothed brush field and click swirls. Reduced motion freezes phase and new strokes but retains cursor sheen easing. |

## Direct default-source follow-up: batch 5

| Component | Code-level behavior and limits |
|---|---|
| Waves | CPU grid propagates cursor forces and click ripples into a contour surface; reduced motion disables new inputs and settles residual waves. |
| MagnetLines | Projective per-cell grid supports four motion modes and three line shapes; reduced motion removes inertia/lag, idle drift and click pulse but can keep direct cursor layout response. |
| GridDistortion | A CORS-readable image is displaced by a simulated grid; reduced motion stops idle/reveal/click effects while direct pointer distortion remains. |
| Ballpit | Spatial-hash CPU collision physics drives instanced sphere rendering; reduced motion leaves gravity and grab/drag active. |
| Orb | Ray-marched orb adds cursor reach, orbit and click pulse; reduced motion freezes motion and clicks but visible RAF still runs continuously while unpaused. |

## Direct default-source follow-up: batch 6 (complete)

| Component | Code-level behavior and limits |
|---|---|
| LetterGlitch | Character atlas/state texture creates ambient cell glitches, cursor excitation and click tears. Reduced motion suppresses new effects and lets current states settle. |
| GridMotion | DOM image/text tiles scroll as a repeating four-row plane. Reduced motion freezes row travel but leaves intro, spotlight easing and continuous visible RAF. |
| ShapeGrid | 2D projected shapes support cursor highlight and click cascade. Reduced motion stops travel/twinkle but leaves pointer and click animations active. |
| LiquidChrome | Fluid/slope texture lights a ray-marched chrome surface; reduced motion slows it to 25%, removes tilt/input, and continuous RAF remains when speed is positive. |
| Balatro | Fluid-stirred, ray-marched felt texture uses red/blue palette by default; reduced motion slows to 20% and retains weaker pointer stir, but blocks click twirls. |
