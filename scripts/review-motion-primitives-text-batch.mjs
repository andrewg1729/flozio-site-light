import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('component-research/motion-primitives');
const cp = path.join(dir, 'catalog.json');
const rp = path.join(dir, 'source-reviews.md');
const c = JSON.parse(fs.readFileSync(cp, 'utf8'));
let notes = fs.readFileSync(rp, 'utf8');
const data = {
  'text-effect': {
    appearance:'Renders a semantic configurable text element whose words, characters, or newline-delimited lines enter as independent motion spans. Five built-in looks: blur, fade-in-blur, scale-from-zero, fade, and upward slide. Non-line modes add an sr-only copy while animated segments are hidden from assistive technology; line mode does not add that copy.',
    motionAndInteraction:'Motion variants start hidden, stagger into visible, and reverse stagger on exit. Default reveal staggers by 0.03s/character, 0.05s/word, or 0.1s/line; base segment duration is 0.3s. delay, speedReveal, speedSegment, containerTransition, segmentTransition, and caller variants control sequencing. trigger=false removes the animated element through AnimatePresence; exit styling is customizable. No hover/click input is built in.',
    variantComparison:'All 8 examples compared: per-character fade; per-word blur; per-word slide heading; per-line clipped vertical reveal; custom per-character rotation/blur with staged delays; custom repeating enter/exit every 2s; per-word random color/position/rotation spring; and a slower fade-in-blur speed tuning. The line wrapper and sr-only behavior differ from word/character modes.',
    propsAndDefaults:'children is a string; per=word, as=p, preset=fade, delay=0, speedReveal=1, speedSegment=1, trigger=true. Presets are blur|fade-in-blur|scale|fade|slide. Custom container/item variants and separate transition props override defaults. Supports start/complete callbacks, style, className, and segmentWrapperClassName.',
    dependenciesAndAssets:'motion/react and project cn utility; examples use no required media. Dynamic element type is chosen from the as prop.',
    limitations:'No reduced-motion branch. Character splitting uses UTF-16 string splitting and may split complex graphemes/emoji. Line segmentation only follows explicit newline characters, not measured wrapping. Trigger toggling remounts/exits content; source provides no replay-on-scroll helper. Random example color is generated during render and is illustrative.',
    flozioFit:'Conditional fit for a short hero phrase, onboarding step heading, or progressive empty-state message where staged disclosure supports the hierarchy.',
    fitRationale:'Avoid animating long paragraphs or every headline; the character mode creates many nodes and blur/scale effects compete with product clarity.',
    tags:['text','stagger','word-reveal','character-reveal','line-reveal','blur','fade','slide','heading','onboarding']
  },
  'text-loop': {
    appearance:'An inline, nowrap phrase slot that displays one child at a time in a fixed relative wrapper. Default replacement moves the outgoing phrase up 20px and the incoming phrase up from 20px while fading.',
    motionAndInteraction:'A setInterval advances cyclically every 2 seconds by default; AnimatePresence keys each item by index, animating exit and enter. Interval cleanup occurs when dependencies change/unmount. Custom variants and Motion transitions support vertical/3D rotation/blur and spring movement. trigger=false stops the timer but leaves the current item rendered. onIndexChange fires inside the state updater.',
    variantComparison:'All 3 examples compared: four assistant prompt suggestions with default y/fade; four audience words within a sentence using a strong spring and blur/rotateX; and two music-track lines switching every 2.5s with direction changing from the index callback plus an inline icon.',
    propsAndDefaults:'children is a ReactNode array; interval=2 seconds; transition={duration:0.3}; trigger=true; mode=popLayout; optional variants, className, onIndexChange. Child collection is normalized with Children.toArray.',
    dependenciesAndAssets:'motion/react and cn; one example uses lucide-react Music icon. Content is supplied by caller.',
    limitations:'No pause-on-hover/focus, manual navigation, or reduced-motion path. An empty children array produces an invalid modulo/index case. Children identity/length changes reset the timer through effect dependencies; interval keeps cycling even when text is not visible.',
    flozioFit:'Conditional fit for one short, truthful rotating example or changing prompt in a real workflow; not suitable for rotating product claims or user-critical instructions.',
    fitRationale:'Automatic copy rotation can reduce readability and control; use a slow interval, allow reduced-motion handling at integration level, and keep the surrounding sentence stable.',
    tags:['text','rotating-copy','timer','loop','phrase-slot','hero','prompt','automatic-transition']
  },
  'text-morph': {
    appearance:'A semantic caller-selected element containing one inline span per character. Characters share stable layout IDs based on case-folded character occurrence, so matching letters can retain identity and move through layout while unmatched characters fade in/out. A full aria-label preserves the current phrase.',
    motionAndInteraction:'AnimatePresence in popLayout mode animates character additions/removals. Default opacity-only variants use a spring (stiffness 280, damping 18, mass 0.3); layoutId allows Motion shared-layout interpolation for repeated characters. The component itself does not choose when text changes; button/input examples drive it.',
    variantComparison:'All 3 examples compared: a pill button toggling Continue/Confirm; a live text input changing Craft to arbitrary typed text; and a combined glow-effect card example that exercises text morph alongside a second component. The latter is cross-library in the example map and is counted once in library-wide example totals.',
    propsAndDefaults:'children is a string; as=p; optional className/style/variants/transition. `useId` scopes character identity. Repeated letters are disambiguated by per-character case-insensitive counts; spaces render as nonbreaking spaces.',
    dependenciesAndAssets:'motion/react, React useMemo/useId, cn utility; no external assets.',
    limitations:'No reduced-motion branch. Character reconciliation is case-insensitive and based on per-letter occurrence rather than semantic edit distance, so complex rewrites can remap positions unexpectedly. UTF-16 splitting can separate grapheme clusters. Caller must supply an appropriately sized container for phrase length changes.',
    flozioFit:'Useful for a concise status label or button state changing between a small number of real states; conditional for live search/result text.',
    fitRationale:'Do not use to obscure controls or make rapidly changing text difficult to track; keep a stable accessible label and account for changing width.',
    tags:['text','character-morph','layout-animation','button-state','live-text','status','label']
  },
  'text-roll': {
    appearance:'Each character occupies an inline perspective wrapper with two absolutely overlaid faces and an invisible sizing glyph; the text rolls as one face rotates away and another rotates into place. An sr-only phrase supplies readable text.',
    motionAndInteraction:'Default enter rotates 0→90deg around the upper quarter; exit starts at 90deg and rotates back to 0 around its lower edge, creating a per-letter flip. Enter delay is index*0.1s; exit is index*0.1+0.2s; each lasts 0.5s with easeIn. Caller controls per-character delays, duration, transition, variants and completion callback (attached to the final character’s exit face).',
    variantComparison:'All 3 examples compared: default character roll; custom vertical movement with 0.3s duration and 0.05s stagger; and a custom rotateX plus blur treatment. All use the same dual-face sizing and staggered character structure.',
    propsAndDefaults:'children string; duration=0.5; default getEnterDelay(i)=i*0.1 and getExitDelay(i)=i*0.1+0.2; transition easeIn; variants provide enter/exit initial and animate values; optional className and onAnimationComplete.',
    dependenciesAndAssets:'motion/react; no assets or helper dependencies.',
    limitations:'No reduced-motion or trigger/state handling: it animates on mount and does not itself respond to changed text. Empty strings never call completion. UTF-16 splitting can split graphemes. Inline width is content-driven; use clipping/height control when faces move vertically.',
    flozioFit:'Conditional for a brief one-time reveal of a short label or heading; not a default choice for ordinary text updates.',
    fitRationale:'The per-character 3D flip is attention-grabbing and can cause visual noise; prefer simpler state feedback for frequent updates.',
    tags:['text','3d-flip','character-stagger','reveal','heading','label','entrance-animation']
  },
  'text-scramble': {
    appearance:'Renders text in a configurable motion-capable element, replacing unsettled non-space characters with random glyphs until the original characters resolve from left to right. Spaces remain fixed.',
    motionAndInteraction:'On trigger=true, an interval runs at speed=0.04s steps for duration=0.8s. Progress resolves characters from the start; random characters come from uppercase/lowercase letters and digits by default. Completion clears the interval, restores canonical children, clears animating state, and calls callback. A custom character set, speed, duration and trigger are supported.',
    variantComparison:'All 3 examples compared: default monospace text; “Generating the interface…” using only period/space characters for 1.2s; and a link that toggles trigger on hover, scrambles at 0.01s steps, then resets trigger on completion.',
    propsAndDefaults:'children string; duration=0.8s, speed=0.04s, characterSet A-Z/a-z/0-9, as=p, trigger=true. Accepts MotionProps plus className and onScrambleComplete.',
    dependenciesAndAssets:'motion/react and React interval state; no assets.',
    limitations:'No reduced-motion branch or stable aria-hidden/sr-only text while scrambling. Effect only watches trigger, so changing children with trigger held true does not automatically restart. Interval has no effect cleanup on unmount, though it stops at duration. A nonpositive speed is unsafe; short duration/speed may yield few steps.',
    flozioFit:'Conditional for a short, noncritical progress label when a real generation task is running; never imply that an operation is actually generating unless it is.',
    fitRationale:'The cryptographic look suggests computation/security and can make text temporarily unreadable; avoid marketing-only use and respect reduced motion in integration.',
    tags:['text','scramble','random-glyphs','progress-state','generation','hover-trigger','status']
  },
  'text-shimmer': {
    appearance:'Inline text uses transparent glyph fill clipped to layered backgrounds: a muted base color under a contrasting narrow gradient beam. Theme defaults use zinc gray/black in light mode and gray/white in dark mode; CSS variables allow caller colors.',
    motionAndInteraction:'Motion continuously shifts background-position from right to left in a linear, infinite repeat over duration=2s. Beam width scales from text length times spread=2. No interaction or pause/trigger API.',
    variantComparison:'Both examples compared: monospace “Generating code…” at 1s and a blue custom light/dark base/highlight palette at 1.2s. They change speed/color only.',
    propsAndDefaults:'children string; as=p; duration=2s; spread=2 multiplied by character count; className customizes element. Text length and spread set CSS --spread.',
    dependenciesAndAssets:'motion/react, cn utility, Tailwind background clipping utilities; no assets.',
    limitations:'Infinite animation has no reduced-motion, visibility pause, or trigger control. Requires background-clip:text and CSS custom-property support. Length-based beam assumes simple character count; very long copy produces a broad beam.',
    flozioFit:'Suitable as a restrained loading-state accent on a short label when work is genuinely pending.',
    fitRationale:'Do not use as permanent headline decoration; continuous contrast movement distracts and can imply loading.',
    tags:['text','shimmer','infinite-loop','loading-state','gradient','color-customization']
  },
  'text-shimmer-wave': {
    appearance:'A line of individual inline characters appears in perspective and travels through a 3D wave: each glyph moves in z/x/y, scales, rotates around Y, and changes from base to highlight color, then returns.',
    motionAndInteraction:'Each character loops independently with easeInOut. Delay is index*duration/spread/characterCount; loop duration defaults 1s, then repeatDelay=(characterCount*0.05)/spread. Defaults: z+10, x+2, y-2, scale to1.1, rotateY+10deg. Caller transition overrides defaults. No trigger or pause.',
    variantComparison:'Both examples compared: basic monospace “Generating code…” and blue “Creating the perfect dish…” with spread=1, zDistance=1, scaleDistance=1.1 and rotateYDistance=20; colors are CSS-variable overrides.',
    propsAndDefaults:'children string; as=p; duration=1, zDistance=10, xDistance=2, yDistance=-2, spread=1, scaleDistance=1.1, rotateYDistance=10; optional transition, className. Character delay and repeat delay are derived from length/spread.',
    dependenciesAndAssets:'motion/react and cn; Tailwind perspective/transform-style; no assets.',
    limitations:'Infinite per-character motion with no reduced-motion/trigger control. spread=0 makes delay/repeat-delay calculations invalid; large strings create many simultaneously animated spans. UTF-16 splitting can break emoji/graphemes.',
    flozioFit:'Conditional for a short, genuine progress or creation-state label; useful for an editorial demo only when motion is intentionally prominent.',
    fitRationale:'The 3D wave is more decorative than the simpler shimmer and should not sit on long copy or persistent navigation.',
    tags:['text','wave','3d-character-motion','infinite-loop','loading-state','gradient','color-customization']
  },
  'spinning-text': {
    appearance:'Positions each character absolutely around a circular text path using CSS rotation and radial translation, then rotates the whole container continuously. Screen-reader text is included once.',
    motionAndInteraction:'Container rotates 360deg forever linearly over 10s by default, or counterclockwise with reverse=true. Character positions use index/total angle and translateY(-radius ch); radius defaults 5, fontSize 1rem. Variants can override container/item states and transition.',
    variantComparison:'All 3 examples compared: repeated preorder label at radius5/font1.2; repeated motion-primitives at radius7 and 6s easeInOut loop; and radius5.5 with a spring-repeat container and children fading from blur. Text content controls circumference density.',
    propsAndDefaults:'children string; duration=10; reverse=false; fontSize=1rem; radius=5ch; style/className; transition defaults repeat Infinity/ease linear; optional container/item variants.',
    dependenciesAndAssets:'motion/react, cn, CSS transforms; no media.',
    limitations:'No reduced-motion or pause control. Requires a caller-sized box to contain its circular radius; radius/font size and phrase length jointly determine clipping/overlap. Each character is a separate absolutely positioned span.',
    flozioFit:'Reject for ordinary Flozio product UI; conditional only for a one-off campaign badge or circular promo mark if brand direction calls for it.',
    fitRationale:'Continuous circular text is decorative and competes with the calm, product-led homepage language.',
    tags:['text','circular-type','rotation','infinite-loop','badge','campaign','decorative']
  },
  'sliding-number': {
    appearance:'A tabular digit odometer: each place is a 1ch clipped column with ten absolute digit rows, and the chosen digit slides vertically into place. Optional leading zero and decimal separator; sign is rendered as a static minus.',
    motionAndInteraction:'Each digit place maps the numeric value to a 0–9 index and springs (stiffness280/damping18/mass0.3) toward it. It selects the shortest modular direction by subtracting a full decade when offset>5. useMeasure waits for digit height before rendering motion. Component itself only reacts to value; clock, rapid 10ms counter, and range slider examples provide updates.',
    variantComparison:'All 3 examples compared: live clock (HH:MM:SS, padStart); percentage count-up from 0 to100 every10ms; and dollar ARR tied to a range input (500–100000, step50). Padding only pads single-digit integer values; slider example starts below min but browser input clamps interaction.',
    propsAndDefaults:'value required; padStart=false; decimalSeparator=".". Decimal portion is detected from value.toString(); negative sign is displayed separately. Each integer place is keyed by its power of ten; each fractional place by index.',
    dependenciesAndAssets:'motion/react spring/motion values, react-use-measure; no media.',
    limitations:'No locale grouping, currency formatting, fixed precision, or reduced-motion choice. Fraction formatting follows JS number string conversion and can expose floating-point representations; decimals are animated as a parsed integer sequence. Values above five-step changes choose a backwards roll. Container width changes when digit count grows.',
    flozioFit:'Useful for animated values that actually update in Flozio, such as a live timer or changing total, with surrounding labels/units supplied by the caller.',
    fitRationale:'Only animate real values; do not use this to dress up fictional metrics. Add locale/precision formatting outside or extend the component for actual product requirements.',
    tags:['number','odometer','live-counter','timer','currency-value','percentage','spring','value-change']
  },
  'animated-number': {
    appearance:'A chosen semantic element showing a locale-grouped integer with tabular numerals. Motion useTransform rounds the spring value on every update, so the glyph string changes discretely while the spring tracks a continuous value.',
    motionAndInteraction:'useSpring starts at value and is updated by effect when value changes; useTransform rounds and calls toLocaleString. Default spring options come from Motion. No internal timer, scroll trigger, or user input.',
    variantComparison:'All 3 examples compared: mount change 0→2082 with a 2s bounce-free duration; button-controlled ±100 around 1000 using a 1s spring; and a 0→10000 change when a wrapper enters view. The in-view example calls setState during render when visible, which is a source-level implementation concern rather than a different component flavor.',
    propsAndDefaults:'value required; as=span; optional className and springOptions. Output rounds to integer and uses runtime locale grouping, so it does not preserve decimals.',
    dependenciesAndAssets:'motion/react useSpring/useTransform, React effect and cn utility; example uses Lucide Plus/Minus icons and useInView.',
    limitations:'No reduced-motion branch, decimal precision, currency formatting, or digit-by-digit rolling. Locale depends on runtime environment. In-view example updates state during render; use an effect or Motion value callback in production.',
    flozioFit:'Useful for real values that change in response to user actions or refreshed product data, such as a task count or timer.',
    fitRationale:'Never present illustrative numbers as shipped results; maintain truthful data and preserve unit/context around the animated integer.',
    tags:['number','spring','counter','locale-grouping','live-value','metric','timer','count-up']
  }
};
for (const [id, d] of Object.entries(data)) {
  const item = c.components.find(x => x.id === id);
  Object.assign(item, d, { reviewStatus:'source-reviewed', evidence:'Direct review of pinned ' + item.sourceFiles.map(f=>f.path).join(', ') + ' and every mapped example source (' + [...new Set(item.examples.map(e=>e.name))].join(', ') + ') at commit ' + c.sourceRevision + '. Behavior and visual form are source-inferred; not live-verified.' });
  notes = notes.replace(new RegExp('^- \\[ \\] ' + id + ' — ', 'm'), '- [x] ' + id + ' — ');
  notes += '\n## ' + id + ' — ' + item.title + '\n\n' + d.appearance + '\n\n**Motion and input.** ' + d.motionAndInteraction + '\n\n**Example comparison.** ' + d.variantComparison + '\n\n**Configuration.** ' + d.propsAndDefaults + '\n\n**Dependencies and limits.** ' + d.dependenciesAndAssets + ' ' + d.limitations + '\n\n**Flozio fit.** ' + d.flozioFit + ' ' + d.fitRationale + '\n\n**Evidence.** ' + item.evidence + '\n';
}
const done = c.components.filter(x=>x.reviewStatus==='source-reviewed');
c.counts.reviewedComponents = done.length;
c.counts.reviewedExamples = new Set(done.flatMap(x=>x.examples.map(e=>e.name))).size;
c.reviewCursor = {nextComponent:c.components.find(x=>x.reviewStatus!=='source-reviewed')?.id || null,nextExample:null};
fs.writeFileSync(cp, JSON.stringify(c,null,2)+'\n'); fs.writeFileSync(rp,notes);
const readme = path.join(dir,'README.md'); fs.writeFileSync(readme,fs.readFileSync(readme,'utf8').replace(/Source-reviewed: .*$/m,'Source-reviewed: '+c.counts.reviewedComponents+'/'+c.components.length+'; '+c.counts.reviewedExamples+'/'+c.counts.examplesMappedToComponents+' unique mapped examples reviewed; live-verified: 0; cursor: '+c.reviewCursor.nextComponent+'.'));
console.log(JSON.stringify({components:c.counts.reviewedComponents,examples:c.counts.reviewedExamples,cursor:c.reviewCursor},null,2));
