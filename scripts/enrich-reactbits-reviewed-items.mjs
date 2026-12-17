import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "component-research/reactbits/catalog.json");
const catalog = JSON.parse(await fs.readFile(file, "utf8"));

// Only add an item here after its source, official example, live behavior,
// all published flavors, mobile/reduced-motion response, and Flozio fit have
// been inspected. Keep this list intentionally evidence-backed and small.
const textLoop = catalog.items.find((item) => item.id === "reactbits/TextAnimations/TextLoop");
if (!textLoop || textLoop.variants.length !== 4) throw new Error("TextLoop source variants are incomplete in the pinned catalog.");
const flavorProbe = [
  { flavor: "JS-CSS", start: "40.14", moving: "98.64", hover: "129.98", hoverSettled: "129.98", resumed: "149.05" },
  { flavor: "JS-TW", start: "47.97", moving: "112.5", hover: "125.01", hoverSettled: "125.01", resumed: "146.54" },
  { flavor: "TS-CSS", start: "47.97", moving: "115.47", hover: "131.11", hoverSettled: "131.11", resumed: "161.72" },
  { flavor: "TS-TW", start: "52.47", moving: "115.38", hover: "129.34", hoverSettled: "129.34", resumed: "152.76" },
];
const flavorMobile = ["js-css", "js-tw", "ts-css", "ts-tw"];
const mobileEvidence = textLoop.variants.map((variant, index) => ({
  flavor: variant.flavor,
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { x: 32, y: 374.36, width: 326, height: 141.27 },
  reducedMotionTextPathStartOffset: "0; unchanged after wait and pointer enter/leave",
  screenshot: `.component-lab-cache/react-bits-evidence/text-loop-mobile-${flavorMobile[index]}.png`,
}));

textLoop.reviewStatus = "reviewed";
textLoop.descriptionPlain = "A continuous repeated text ribbon follows a configurable SVG curve (wave by default), with controls for shape, direction, speed, type, spacing, ribbon, and masking.";
textLoop.motion = {
  trigger: "Continuous GSAP ticker after mount; pointer enter pauses by default, pointer leave resumes. Drag is only enabled when draggable=true (false in the official example); scroll speed boost is only enabled when scrollBoost>0 (default 0).",
  observed: "The repeated uppercase “REACT ✦ BITS” text travels forward along a blue wave-shaped ribbon. Across all four source flavors, the SVG textPath offset advanced at rest, held at the same value across two samples while hovered, and advanced again after pointer leave.",
  sourceBehavior: "The component measures the SVG path and text width, repeats the text enough times to cover the path, and advances wrapped textPath startOffset values in a GSAP ticker. direction can reverse travel; shape selects wave/circle/infinity/arch/line; dragging adds inertial travel only when enabled; scrollBoost couples scroll velocity only when positive. There is no finite entrance or autonomous content change: it loops continuously.",
  reducedMotion: "With prefers-reduced-motion: reduce, source sets travel speed to zero. All four variants held textPath startOffset at 0 through wait, hover, leave, and resume probes; the ribbon stays visible without continuous movement.",
  loop: "Continuous by design; pointer hover pauses, leave resumes. No automatic pause otherwise.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe,
};
textLoop.fit = {
  judgment: "reject",
  reason: "This is a decorative marquee: the traveling label can create atmosphere, but it does not explain lead qualification, research, outreach, deal risk, or the learning loop. It would add motion without making a Flozio section clearer, so do not use it as a core visual or for the virtuous cycle.",
};
textLoop.searchTags = [
  "visual:curved-svg-ribbon",
  "visual:repeating-type",
  "motion:continuous-marquee",
  "motion:gsap-ticker",
  "interaction:pointer-enter-pauses",
  "interaction:pointer-leave-resumes",
  "interaction:drag-optional-default-off",
  "accessibility:reduced-motion-freezes-travel",
  "behavior:looping",
  "dependency:gsap",
  "content:short-repeating-label",
  "fit:reject-for-flozio-core-visuals",
];
textLoop.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/text-loop-hover.png",
  viewport: { width: 1440, height: 1000 },
  notes: "Inspected the live official docs preview and four flavor comparison sheet. The visual is a blue ribbon carrying repeated white type on an SVG wave; content is ReactBits sample branding, not Flozio UI.",
};
textLoop.mobileEvidence = {
  status: "inspected-all-four-flavors",
  variants: mobileEvidence,
  notes: "True 390×844 CSS viewport in each isolated source flavor; document width remained 390 and the full-width ribbon clipped within its 326 px stage.",
};
textLoop.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Each variant keeps the ribbon visible and stops ticker travel (textPath startOffset remained 0 across timed and pointer samples).",
};
textLoop.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Sample textPath startOffset while idle; hover the root twice; dispatch pointerleave; sample again.",
  result: "All four flavors advanced while idle, held during hover, and resumed after pointerleave. Reduced-motion runs on all four remained stationary. Draggable is false in the official example, so drag was not treated as an enabled behavior.",
  probe: flavorProbe,
};
textLoop.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official example props and source", "desktop and 390px live previews", "pointer pause/resume probes", "reduced-motion probes"],
  props: textLoop.variants[0].propNames,
  dependencies: textLoop.variants[0].dependencies,
};
textLoop.reviewNotes = [
  "All four published source flavors compiled/mounted and were checked for desktop visual parity, live pointer pause/resume, 390px width, and reduced-motion behavior.",
  "The source's optional drag and scroll boost were not counted as enabled example behaviors: draggable=false and scrollBoost=0.",
  "The example font URL targets Roboto Flex; if the remote font is unavailable, the local preview uses a fallback. Do not copy the ReactBits sample words or ribbon color as Flozio content/branding.",
];
for (const variant of textLoop.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = {
    ...(variant.evidence ?? {}),
    motion: "TextLoop advance/pause/resume DOM probes; see item interactionEvidence",
    mobile: mobileEvidence.find((entry) => entry.flavor === variant.flavor),
    reducedMotion: "textPath startOffset stayed 0 under prefers-reduced-motion: reduce",
  };
}

const techText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/TechText");
const particleText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/ParticleText");
for (const item of [techText, particleText]) {
  if (!item || item.variants.length !== 4) throw new Error("A reviewed text-animation source flavor is missing.");
}

techText.reviewStatus = "reviewed";
techText.descriptionPlain = "A canvas wordmark that sweeps a focus lens across its letters, revealing dashed glyph outlines, a selection frame, and small technical labels; pointer movement can focus or move glyphs.";
techText.motion = {
  trigger: "An automatic letter sweep runs while idle by default. Pointer movement selects a glyph; pointer down/up can kick it; dragging moves a glyph (draggable=true by default).",
  observed: "The preview shows a large white wordmark on a dark field. A moving lens outlines one letter with a dashed contour and a small dimensions label/frame. In all four flavors the canvas changed at idle, after pointer movement, and after click. The selection and drag are glyph-level effects, not data visualization.",
  sourceBehavior: "Canvas samples each glyph into a sprite, then animates a lens/sweep across the word and reveals outlined letter paths plus optional guide/label marks. A pointer inside the canvas focuses a glyph; pointer drag moves it; a short pointer press can add a decaying kick. Defaults include sweep=true, speed=1, draggable=true, clickKick=true, labels=true, selection=true, intro='none'.",
  reducedMotion: "With reduced motion, the idle sweep stops and click kick is suppressed. The pointer can still focus a glyph and draggable behavior remains available; all four flavors show a static wordmark without pointer input at 390px and remain responsive to a pointer in reduced-motion desktop mode.",
  loop: "Idle sweep continues until pointer enters or the page is hidden; it pauses while pointer interaction is active and resumes after leave.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  probes: {
    desktop: "All four flavors: idle, pointer move, and click each changed the live canvas pixels.",
    reducedMotion: "All four flavors: idle pixels remained unchanged; pointer still changed the glyph focus. Source gates clickKick on !reducedMotion.",
    mobile: "All four flavors at 390×844: document width stayed 390; visible static wordmark fit within a 326px canvas.",
  },
};
techText.fit = {
  judgment: "reject",
  reason: "The selected-letter frame and instrumentation labels make an abstract word look inspected, but they do not represent a Flozio lead, conversation, or signal. It risks implying product behavior we have not shown and reads like a developer tool, so do not use it as the AI or deal-risk visual.",
};
techText.searchTags = [
  "visual:canvas-wordmark",
  "visual:dashed-glyph-outline",
  "motion:idle-letter-sweep",
  "interaction:pointer-glyph-focus",
  "interaction:drag-glyph",
  "interaction:click-kick",
  "accessibility:reduced-motion-stops-idle-sweep",
  "behavior:selection-frame-and-labels",
  "implementation:canvas",
  "fit:reject-as-flozio-product-visual",
];
techText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/tech-text-js-css.png",
  variants: techText.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/tech-text-${variant.flavor.toLowerCase()}.png` })),
  notes: "Canvas wordmark with one selected, dashed-outline glyph. ReactBits sample branding only.",
};
techText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  variants: techText.variants.map((variant) => ({ flavor: variant.flavor, viewport: { width: 390, height: 844 }, documentWidth: 390, screenshot: `.component-lab-cache/react-bits-evidence/tech-text-mobile-${variant.flavor.toLowerCase()}.png` })),
};
techText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Idle canvas pixels remain unchanged over time. Pointer still selects a glyph. Source suppresses the automatic sweep and click kick under reduced motion.",
  screenshot: ".component-lab-cache/react-bits-evidence/tech-text-reduced-pointer.png",
};
techText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Compare live canvas data URLs at idle, after pointer move, and after click; then repeat under reduced motion.",
  result: "All four flavors changed for idle sweep, pointer focus, and click in standard motion. Under reduced motion idle is static, pointer focus still works, and source suppresses the click kick.",
};
techText.fit.reason += " Do not tag it as a data- or AI-learning visual.";
techText.reviewNotes = ["The source/example, imports, dependencies, defaults, all four flavors, desktop visual, pointer, click, drag-capable source path, mobile layout, and reduced-motion response were checked.", "Reduced motion does not disable all pointer interaction: focused-letter selection remains active.", "Do not reuse ReactBits' sample wordmark, dimensions overlay, or default text as Flozio UI."];

particleText.reviewStatus = "reviewed";
particleText.descriptionPlain = "Canvas typography made from particles: the sample phrase gathers into letter shapes, drifts at rest, responds to pointer proximity, and scatters in a click burst.";
particleText.motion = {
  trigger: "The default example uses trigger='hover'. The first sample also runs its mount gather; hovering replays the gather, pointer movement repels particles within the configured radius, and pointer down triggers a burst when trigger is not 'click'.",
  observed: "The preview renders “Launch Faster” as tiny white particles with orange motion highlights. All four flavors changed during the mount-to-settled pass, while idle, during pointer interaction, and after click. Source sets a gather intro with 1600ms duration and 420ms stagger, then 0.7 idle drift; pointer repel strength is 40 within 120px and click burst is enabled.",
  sourceBehavior: "The component samples the text into a canvas particle field. The mount gather is followed by ambient drift. With the documented trigger='hover', entering the canvas starts another gather; pointer movement repels particles near the pointer; pointer down adds a spring-damped burst. Props change intro mode, scatter distance, gather duration/stagger, particle density, highlight, and interaction strength.",
  reducedMotion: "Under prefers-reduced-motion, the gather settles immediately; idle drift, pointer repel, and click burst are disabled. All four flavors were static over time at 390px and did not change after click.",
  loop: "No looping intro; after gathering, particles drift continuously in standard motion. Hover can replay the gather; pointer and click inputs apply temporary forces.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  probes: {
    desktop: "All four flavors: mount-to-settled, idle, pointer, and click changed live canvas pixels.",
    reducedMotion: "All four flavors at 390×844: canvas stayed unchanged over time and click did not burst particles.",
    mobile: "All four flavors at 390×844: document width stayed 390; canvas bounds were 326×732 and text remained visible.",
  },
};
particleText.fit = {
  judgment: "reject",
  reason: "Particles can look like generic AI decoration, and this component only rearranges a phrase into letters. It carries no lead, conversation, outcome, or learning data, so it cannot honestly illustrate Flozio's virtuous cycle or predictive decisions.",
};
particleText.searchTags = [
  "visual:particle-lettering",
  "visual:canvas-type",
  "motion:mount-gather-and-idle-drift",
  "interaction:hover-replays-gather",
  "interaction:pointer-repel",
  "interaction:click-scatter-burst",
  "accessibility:reduced-motion-settles-static",
  "constraint:generic-ai-particle-metaphor",
  "implementation:canvas",
  "fit:reject-for-learning-cycle",
];
particleText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/particle-text-js-css.png",
  variants: particleText.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/particle-text-${variant.flavor.toLowerCase()}.png` })),
  notes: "White particle-rendered phrase with orange cursor-driven scatter. ReactBits sample copy, not a Flozio data visualization.",
};
particleText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  variants: particleText.variants.map((variant) => ({ flavor: variant.flavor, viewport: { width: 390, height: 844 }, documentWidth: 390, screenshot: `.component-lab-cache/react-bits-evidence/particle-text-mobile-${variant.flavor.toLowerCase()}.png` })),
};
particleText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "The text remains visible as static particle lettering; automatic drift, pointer repel, and click burst are disabled.",
};
particleText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Compare canvas pixels through mount, pointer move, click, and reduced-motion click probes.",
  result: "All four flavors animate on standard-motion mount, react to pointer/click, and remain stationary after click under reduced motion.",
};
particleText.reviewNotes = ["The exact official example props and all four source implementations were checked.", "The example's hover trigger replays a gather after the initial mount gather; default idle drift and click burst are distinct behaviors.", "Do not present particles as Flozio's real lead or conversation data; the library demo only draws text."];

for (const item of [techText, particleText]) for (const variant of item.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: item.id };
}

const maskedHeading = catalog.items.find((item) => item.id === "reactbits/TextAnimations/MaskedHeading");
if (!maskedHeading || maskedHeading.variants.length !== 4) throw new Error("MaskedHeading source variants are incomplete.");
maskedHeading.reviewStatus = "reviewed";
maskedHeading.descriptionPlain = "A headline whose letters reveal a cropped video or image, with a one-time entrance reveal and optional pointer-driven parallax, zoom, and spotlight mask.";
maskedHeading.motion = {
  trigger: "The official example uses trigger='view': IntersectionObserver starts a one-time letter-by-letter scale reveal as the heading enters view. Pointer movement shifts the oversized media beneath the glyphs; spotlight follows the pointer when enabled.",
  observed: "The exact source example shows “Shot on location” outlined and filled by a looping video. Across all four source flavors the local video reached readyState 4 and played; the image transform changed when the pointer moved, and the example's spotlight mask coordinates moved with it.",
  sourceBehavior: "The heading measures its letters and reveals them with GSAP (scale mode uses a short per-letter stagger). A video/image is zoomed beyond the glyph mask; ambient drift and pointer parallax move that media, hoverZoom adds optional zoom, and spotlight dims/desaturates outside a moving radial pool. The official example enables video, scale reveal, spotlight, and outline. The docs preset also offers image, rise/wipe/blur/fade, grayscale, tint, and other variants.",
  reducedMotion: "Under prefers-reduced-motion, the reveal settles immediately, ambient parallax/drift stop, and video is paused at time 0. All four variants held media transform and video time steady at 390px. The masked text remains visible as an outlined/fill frame.",
  loop: "The entrance runs once on view; the example's video loops, and background drift continues until hidden or reduced motion is requested. Pointer parallax and spotlight follow input.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  fixture: "The official snippet points to /reel.mp4 and /reel-poster.jpg, which are not in the free checkout. The isolated harness maps the video source to ReactBits' own public/assets/video/masked-heading.mp4, the same local clip used by the official docs demo; no Flozio imagery is used.",
  probes: {
    desktop: "All four variants: local video playing at readyState 4; media transform changed after pointer movement; spotlight CSS mask coordinates updated.",
    reducedMotion: "All four variants: video paused at currentTime 0; media transform unchanged across timed samples.",
    mobile: "All four variants at 390×844: document width 390; 326px preview heading stays within viewport.",
  },
};
maskedHeading.fit = {
  judgment: "conditional",
  reason: "The image-filled type and deliberate one-time reveal could add editorial emphasis to a short Flozio promise or section heading without showing guessed product UI. Use it only with approved, relevant imagery, restrained words, and a useful text fallback; a generic stock video would make it decoration instead of explaining Flozio.",
};
maskedHeading.searchTags = [
  "visual:video-filled-type",
  "visual:masked-headline",
  "visual:editorial-typography",
  "motion:one-time-in-view-glyph-reveal",
  "interaction:pointer-parallax",
  "interaction:spotlight-mask",
  "motion:ambient-media-drift",
  "accessibility:reduced-motion-settles-and-pauses-video",
  "content:requires-approved-imagery",
  "constraint:needs-contrast-and-static-text-fallback",
  "flozio:section-headline-accent",
  "fit:conditional",
];
maskedHeading.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/masked-heading-js-css.png",
  variants: maskedHeading.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/masked-heading-${variant.flavor.toLowerCase()}.png` })),
  notes: "Image/video texture appears only inside outlined headline glyphs. Example words and clip are ReactBits material.",
};
maskedHeading.mobileEvidence = {
  status: "inspected-all-four-flavors",
  variants: maskedHeading.variants.map((variant) => ({ flavor: variant.flavor, viewport: { width: 390, height: 844 }, documentWidth: 390, screenshot: `.component-lab-cache/react-bits-evidence/masked-heading-mobile-${variant.flavor.toLowerCase()}.png` })),
};
maskedHeading.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Reveal is already settled; looping video is paused at time 0; ambient media transform remains fixed.",
};
maskedHeading.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Load official example fixture, read video readiness/playback and media transform, then move pointer across heading; repeat with reduced motion.",
  result: "All four flavors loaded and played the vendor's local example clip; pointer movement changed the parallax transform and spotlight center. With reduced motion, video remained paused and transform static.",
};
maskedHeading.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four variants", "official demo and code example", "desktop and mobile live preview", "pointer parallax/spotlight probe", "reduced-motion video and transform probe"],
  props: maskedHeading.variants[0].propNames,
  dependencies: maskedHeading.variants[0].dependencies,
};
maskedHeading.reviewNotes = [
  "Read the source, official demo controls/presets, and code example. The public snippet's video and poster paths are unavailable, so the local fixture uses the identical vendor video shipped with the free docs demo.",
  "The default docs preset has spotlight off; the official code example enables it. The four-flavor probe used the official example props and confirmed the spotlight center follows pointer input.",
  "Reduced motion pauses video and stops ambient movement, but does not remove the text/media visual; preserve a readable fallback if used in a live site.",
];
for (const variant of maskedHeading.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: maskedHeading.id, fixture: "vendor demo video substituted for unavailable /reel.mp4 code-example URL" };
}

const splitFlap = catalog.items.find((item) => item.id === "reactbits/TextAnimations/SplitFlapText");
if (!splitFlap || splitFlap.variants.length !== 4) throw new Error("SplitFlapText source variants are incomplete.");
splitFlap.reviewStatus = "reviewed";
splitFlap.descriptionPlain = "A mechanical departure-board treatment that flips letter tiles through random characters, then settles on the next phrase in a timed sequence.";
splitFlap.motion = {
  trigger: "Automatic intro and timed phrase cycle; no pointer or keyboard interaction handlers. The example cycles “LAUNCH READY” → “SYNC ONLINE” → “SIGNAL LIVE”.",
  observed: "The dark, fixed-width row of hinged tiles first settles on “LAUNCH READY”; after the 2.4s hold, letters cascade left-to-right through random glyphs and land on “SYNC ONLINE”. In all four source flavors, intermediate random character states and settled phrases were visible. Each tile has front/back half-face rotation, hinge shading, and optional glare/depth styling.",
  sourceBehavior: "Initial intro flips from blanks. For each changed character it builds a sequence of eight random alphanumeric glyphs ending at the target, then flips at 120ms per step with a 60ms stagger. After a 2.4s hold it advances to the next phrase and loops. loop=false stops at the final phrase. align/order, charset, tile theme, depth, and glare configure the board; the example uses a 12-character padded board.",
  reducedMotion: "Reduced motion skips all random flip plans and settles each phrase immediately, but the 2.4s phrase cycle continues and still changes content. All four variants showed “LAUNCH READY” then “SYNC ONLINE” without tile flipping under the reduced-motion setting.",
  loop: "Cycles phrases indefinitely by default; timer pauses advancement while document is hidden, then resumes scheduling. No user input is needed.",
  evidenceStatus: "verified-source-live-all-four-flavors-with-mobile-limitation",
};
splitFlap.fit = {
  judgment: "conditional",
  reason: "It could punctuate one truthful, short sales-workflow state or activity label with an analog scoreboard feel, but it does not explain Flozio's learning loop. Use only if the cycling phrases represent real states and can be shortened/resized on mobile; the published 52px/12-tile example clips severely at 390px.",
};
splitFlap.searchTags = [
  "visual:mechanical-split-flap-tiles",
  "visual:monospace-status-board",
  "motion:staggered-character-flips",
  "motion:random-glyph-sequence",
  "trigger:timed-phrase-cycle",
  "behavior:loops-phrases",
  "accessibility:reduced-motion-skips-flips-not-content-cycle",
  "mobile:default-example-clips-at-390px",
  "content:short-rotating-phrases",
  "constraint:must-resize-or-shorten-for-mobile",
  "flozio:real-sales-state-label-only",
  "fit:conditional",
];
splitFlap.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/split-flap-ts-css.png",
  variants: splitFlap.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/split-flap-${variant.flavor.toLowerCase()}.png` })),
  notes: "Hinged tiles are visually clear at desktop size. Random intermediate glyph states are part of the intended transition, not data values.",
};
splitFlap.mobileEvidence = {
  status: "issue-documented",
  variants: splitFlap.variants.map((variant) => ({
    flavor: variant.flavor,
    viewport: { width: 390, height: 844 },
    documentWidth: 390,
    renderedComponentWidth: 552.56,
    visibleWidth: 326,
    issue: "The default 52px font with 12 padded tiles is clipped by the preview stage at 390px; the phrase cannot be read in full.",
    screenshot: `.component-lab-cache/react-bits-evidence/split-flap-mobile-${variant.flavor.toLowerCase()}.png`,
  })),
  recommendation: "Use a mobile fontSize override and/or smaller padTo/shorter labels. Do not use the current default as a responsive example.",
};
splitFlap.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Random per-character flips are skipped; the phrase still changes instantly on its timer. This reduces motion but does not make content static.",
};
splitFlap.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Observe initial and next phrase label, compare tile states at 2.2s and 4.7s, then repeat at 390px with reduced motion.",
  result: "All four flavors moved from LAUNCH READY to the SYNC ONLINE sequence with multiple active tile flips. Under reduced motion, phrase text still cycled while the flip animation was skipped. No input handlers exist.",
};
splitFlap.candidateTagEvidence = {
  status: "verified-with-mobile-limitation",
  derivedFrom: ["pinned source and four flavors", "official sample phrases and timing defaults", "live desktop sequence", "390px clipping and reduced-motion cycling"],
  props: splitFlap.variants[0].propNames,
  dependencies: splitFlap.variants[0].dependencies,
};
splitFlap.reviewNotes = [
  "Read the source, official demo, and example. Random glyphs during flips are transition characters, not performance data.",
  "Confirmed the phrase changes continue under reduced motion, but the flipping itself is removed.",
  "All four variants clip the official example on mobile despite no document-level horizontal overflow. Any use needs an explicit responsive font/length treatment.",
];
for (const variant of splitFlap.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "issue-documented";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: splitFlap.id, mobileIssue: "Default example content clips at 390px; see item.mobileEvidence." };
}

const warpText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/WarpText");
if (!warpText || warpText.variants.length !== 4) throw new Error("WarpText source variants are incomplete.");
warpText.reviewStatus = "reviewed";
warpText.descriptionPlain = "A WebGL shader warps oversized display text with refraction and color fringing; a pointer creates a local lens and clicks send a short ripple through the letters.";
warpText.motion = {
  trigger: "A 1.6s intro on mount, then low-amplitude idle drift. Pointer movement activates the configured bulge lens; pointer down emits a ripple when clickRipple=true.",
  observed: "The example renders the large white phrase “Bend the moment” against a dark stage, with blue/orange chromatic edge color. Across all four source flavors, the actual WebGL canvas screenshot changed under pointer movement and again after click; on mobile touch taps produced a reduced ripple.",
  sourceBehavior: "OGL/WebGL2 fragment shader samples and refracts the rasterized text. Lens mode selects bulge/pinch/swirl; pointer influence/strength set the local warp, chromatic sets RGB separation, and ripple controls pointer waves. Mount intro lasts 1.6s; pointer-down ripple rings decay over 1.6s with at most four retained clicks. The component labels its canvas role=img with the text and provides a text fallback if WebGL initialization fails.",
  reducedMotion: "Reduced motion skips the intro, sets time-based motion to zero, and reduces pointer strength to 35% rather than disabling interaction. Source sets reduced-motion click-ripple amplitude to 35%; actual touch taps changed the canvas on all four mobile flavors. Slight ambient pixel differences persisted at low amplitude.",
  loop: "Ambient shader drift runs continuously in standard motion while in view. Pointer interaction ends on leave; click ripples decay. Hidden pages and out-of-view components suspend the animation loop.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  probes: {
    desktop: "All four flavors: screenshots of WebGL canvas differ after pointer move and after click; layout was 1136×320.",
    mobileReduced: "All four flavors: at 390px document width remains 390; 326×320 canvas. Touch tap produces a reduced click ripple; ambient motion is substantially reduced, not eliminated.",
  },
};
warpText.fit = {
  judgment: "reject",
  reason: "The shader changes typography only; it does not encode a real lead signal, risk, or learning relationship. The chromatic warp and WebGL cost would look like an abstract AI effect without approved content that makes it meaningful, so do not use it for the Flozio learning-cycle visual.",
};
warpText.searchTags = [
  "visual:webgl-warped-type",
  "visual:chromatic-fringing",
  "motion:ambient-shader-drift",
  "interaction:pointer-lens",
  "interaction:click-ripple",
  "effect:lens-bulge-pinch-or-swirl",
  "accessibility:reduced-motion-reduces-amplitude-35-percent",
  "implementation:ogl-webgl2",
  "constraint:shader-performance-and-webgl-support",
  "content:text-with-aria-label-and-fallback",
  "fit:reject-for-learning-cycle",
];
warpText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/warp-text-js-css.png",
  variants: warpText.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/warp-text-${variant.flavor.toLowerCase()}.png` })),
  notes: "Distortion and colored refraction move through the phrase; no product or data UI is present.",
};
warpText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  variants: warpText.variants.map((variant) => ({ flavor: variant.flavor, viewport: { width: 390, height: 844 }, documentWidth: 390, screenshot: `.component-lab-cache/react-bits-evidence/warp-text-mobile-${variant.flavor.toLowerCase()}.png` })),
};
warpText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Intro/time drift are suppressed or reduced; pointer/click remain at 35% strength. Touch tap still produces a lower-strength ripple. Small ambient frame changes persist.",
};
warpText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Capture the actual GPU-rendered canvas before/after pointer move and click; capture mobile reduced-motion canvas before/after touch tap.",
  result: "All four desktop flavors changed after pointer and click. All four reduced-motion mobile flavors rendered without overflow and changed after touch tap. Canvas.toDataURL is blank in this non-preserved WebGL buffer, so screenshot pixel comparison was used instead.",
};
warpText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned OGL source and all four variants", "official example props", "GPU-rendered desktop and mobile captures", "pointer/click/touch probes", "reduced-motion source and runtime"],
  props: warpText.variants[0].propNames,
  dependencies: warpText.variants[0].dependencies,
};
warpText.reviewNotes = [
  "The code uses WebGL2 and OGL. Browser screenshot capture was required to compare the live canvas because its drawing buffer is not readable via canvas.toDataURL.",
  "Reduced motion is not a fully static mode: it suppresses the intro and time drift but retains 35% pointer/click response and a small ambient visual change.",
  "The root has role=img and aria-label from the phrase, plus a plain text fallback if context initialization fails.",
];
for (const variant of warpText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: warpText.id, reducedMotion: "35% pointer/click strength remains; reduced, not fully static." };
}

const strokeText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/StrokeText");
if (!strokeText || strokeText.variants.length !== 4) throw new Error("StrokeText source variants are incomplete.");
strokeText.reviewStatus = "reviewed";
strokeText.descriptionPlain = "An SVG heading animates each letter outline into view, then wipes or fades in its fill. The example redraws the outline when the pointer enters.";
strokeText.motion = {
  trigger: "The official example starts its draw-on sequence at mount. Once complete, pointer enter restarts the outline draw because hoverRedraw=true. Other supported triggers are hover, scroll, and loop.",
  observed: "On the dark docs stage, the large white 'Draw Attention' heading has a fine violet outline. Each letter draws in sequence, then the solid fill wipes from left to right. Hovering after completion clears and redraws the outlines in all four published flavors.",
  sourceBehavior: "SVG text uses measured glyph bounds and GSAP strokeDashoffset animation. The fill may use a clip-path wipe or opacity fade; optional dashed/dotted outlines can march continuously, and optional shadow lift follows the fill. The root is role=img with an aria-label from text; its SVG is aria-hidden.",
  reducedMotion: "prefers-reduced-motion sets the completed visual immediately and skips the draw, fill transition, redraw, and marching motion. All four flavors rendered the final heading with strokeDashoffset 0 under reduced motion.",
  loop: "The default mount trigger is finite. hoverRedraw can replay after completion on pointer enter; trigger=loop repeats the whole timeline, while marching=true creates a separate continuous dash loop.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: [
    { flavor: "JS-CSS", settledStrokeDashoffset: ["0px", "0px", "0px"], afterHover: ["564px", "645px", "733px"] },
    { flavor: "JS-TW", settledStrokeDashoffset: ["0px", "0px", "0px"], afterHover: ["489px", "562px", "643px"] },
    { flavor: "TS-CSS", settledStrokeDashoffset: ["0px", "0px", "0px"], afterHover: ["513px", "589px", "672px"] },
    { flavor: "TS-TW", settledStrokeDashoffset: ["0px", "0px", "0px"], afterHover: ["589px", "672px", "763px"] },
  ],
};
strokeText.fit = {
  judgment: "conditional",
  reason: "Useful only as a restrained reveal for a short, high-value Flozio heading when the emphasis has a clear editorial reason. It does not represent a sales workflow or data relationship, so it is not a suitable standalone visual for the learning cycle, lead qualification, or deal-risk sections.",
};
strokeText.searchTags = [
  "visual:svg-outline-type",
  "motion:sequential-stroke-draw",
  "motion:fill-wipe-or-fade",
  "interaction:pointer-enter-redraw",
  "trigger:mount-hover-scroll-loop",
  "accessibility:reduced-motion-static-completed-state",
  "content:short-heading-with-aria-label",
  "fit:conditional-for-heading-emphasis",
  "constraint:not-a-workflow-visual",
  "dependency:gsap-scrolltrigger",
];
strokeText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/stroke-text-js-css.png",
  viewport: { width: 1200, height: 850 },
  notes: "The completed official example is a large white heading edged in violet; the SVG text is the visual itself, with no product UI or data illustration.",
};
strokeText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { width: 326 },
  screenshots: strokeText.variants.map((variant) => `.component-lab-cache/react-bits-evidence/stroke-text-mobile-${variant.flavor.toLowerCase()}.png`),
  notes: "The SVG scales to its 326px container and the heading fits without document overflow in all four flavors.",
};
strokeText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "All four flavors show the completed heading immediately; no draw or hover redraw runs.",
};
strokeText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "After the mount timeline settled, hover the root and compare SVG strokeDashoffset values; then reload with reduced motion.",
  result: "All four desktop flavors restart sequential stroke drawing on pointer enter. All four reduced-motion flavors retain the completed 0px stroke offset and do not redraw.",
};
strokeText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official demo props and preset controls", "live SVG motion and hover probes", "desktop and 390px mobile captures", "reduced-motion runtime probes"],
  props: strokeText.variants[0].propNames,
  dependencies: strokeText.variants[0].dependencies,
};
strokeText.reviewNotes = [
  "The source exposes several more behaviors than the default example demonstrates: hover/scroll/loop triggers, fill modes and direction, reverse stagger, dashed/dotted stroke, marching dashes, and shadow lift.",
  "The role=img accessible name is the text prop. Keep the actual message short and meaningful; do not use this effect to make long copy harder to scan.",
  "The official example's SVG scales to the available width on mobile. Runtime probes confirmed no horizontal document overflow at 390px across all four flavors.",
];
for (const variant of strokeText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: strokeText.id, mobileViewport: "390x844; no horizontal overflow", reducedMotion: "Static completed state; redraw disabled." };
}

const depthText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/DepthText");
if (!depthText || depthText.variants.length !== 4) throw new Error("DepthText source variants are incomplete.");
depthText.reviewStatus = "reviewed";
depthText.descriptionPlain = "Builds a thick 3D word from many offset text layers. The stack tilts toward the pointer, sinks while hovered or pressed, and can also float or orbit on its own.";
depthText.motion = {
  trigger: "A 1.2s stack-growth intro begins on mount. With autoOrbit=true the angle then drifts continuously; fine-pointer movement aims the word. Hover applies spring compression and pointer down adds a deeper press; touch press also sinks the stack.",
  observed: "The official 'Elevate' example is bold white type with a deep purple extrusion and soft shadow on the dark docs stage. The 34-layer stack subtly orbits when idle, tracks the mouse, compresses on hover, and sinks farther while pressed. The same behavior appears in CSS and Tailwind implementations.",
  sourceBehavior: "The text is duplicated into up to 64 absolutely stacked spans translated along Z. A requestAnimationFrame loop eases pointer rotation, auto-orbit, floating, and spring compression; IntersectionObserver pauses the loop offscreen. Desktop fine-pointer movement controls tilt. Hover/press listeners are separate, and coarse touch supports press compression without mouse-style tracking.",
  reducedMotion: "prefers-reduced-motion immediately sets intro progress to complete, clears push and float, and returns to the fixed base tilt. It disables pointer tracking, hover compression, and auto-orbit. All four flavors stayed at the same transform after reload and touch under reduced motion.",
  loop: "Continuous while visible by default because autoOrbit=true; intersection outside the viewport cancels the animation frame. Set autoOrbit=false, float=false, and pointerTracking=false for a mostly still stack, while hoverPush may still respond unless reduced motion is requested.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: ["JS-CSS", "JS-TW", "TS-CSS", "TS-TW"].map((flavor) => ({ flavor, desktop: "stage transform changed under pointer move, hover, and press", mobileTouch: "stage transform changed on pointerdown then returned after pointerup", reducedMotion: "static base transform; touch caused no change" })),
};
depthText.fit = {
  judgment: "conditional",
  reason: "Could give one short campaign or section heading physical emphasis when the word itself is the message. The 34-layer extrusion, continuous orbit, and interaction do not explain Flozio's sales workflow or learning cycle; do not use it as a standalone product visual, and avoid applying it to long or information-dense copy.",
};
depthText.searchTags = [
  "visual:extruded-layered-type",
  "visual:3d-text-stack",
  "motion:intro-growth-and-auto-orbit",
  "interaction:pointer-tracked-tilt",
  "interaction:hover-and-press-spring-compression",
  "interaction:touch-press-compression",
  "accessibility:reduced-motion-static-base-pose",
  "performance:raf-pauses-offscreen",
  "constraint:many-duplicated-text-layers",
  "fit:conditional-for-short-heading-only",
];
depthText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/depth-text-js-css.png",
  viewport: { width: 1200, height: 850 },
  notes: "The white word appears as a short, extruded purple 3D type stack with perspective tilt and shadow. Tailwind and CSS builds were visually inspected; all four use the same official example content.",
};
depthText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { width: 148, layers: 34 },
  screenshots: depthText.variants.map((variant) => `.component-lab-cache/react-bits-evidence/depth-text-mobile-${variant.flavor.toLowerCase()}.png`),
  notes: "The 34 text layers scale to a 148px word at the official clamp size; all four flavors fit without horizontal overflow. A touch press sinks the stack and it springs back after release.",
};
depthText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "The intro resolves immediately; auto-orbit, pointer tilt, float, and press/hover compression stop. The word remains at the same base tilt and touch does not move it.",
};
depthText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Sample stage transform at idle, pointer move, hover, and press on desktop; then emulate 390px touch input with and without reduced motion.",
  result: "All four desktop builds changed transform across pointer, hover, and press. All four mobile builds changed on touch pointerdown and began returning after pointerup. Reduced-motion desktop/mobile samples remained at the same fixed transform.",
};
depthText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official example props and presets", "desktop pointer/hover/press runtime probes", "390px mobile touch probes", "reduced-motion runtime probes and screenshots"],
  props: depthText.variants[0].propNames,
  dependencies: depthText.variants[0].dependencies,
};
depthText.reviewNotes = [
  "Only the centered official example phrase ('Elevate') is present; it is illustrative component content, not Flozio copy or interface. Keep any future text authentic and very short.",
  "CSS flavors use named depth-text classes; Tailwind flavors use utility classes and inline transforms. Both render 34 aria-hidden extruded layers plus the visible face for the same accessible text.",
  "Default autoOrbit continuously animates while visible. Reduced motion disables the motion and touch response, not just the idle orbit.",
];
for (const variant of depthText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: depthText.id, mobileViewport: "390x844; 148px root; touch press verified", reducedMotion: "Fixed base pose; no orbit or touch response." };
}

const foldText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/FoldText");
if (!foldText || foldText.variants.length !== 4) throw new Error("FoldText source variants are incomplete.");
foldText.reviewStatus = "reviewed";
foldText.descriptionPlain = "Splits a heading into letters, words, or lines and unfolds each piece like paper, venetian blinds, or a flip panel. A nearby pointer can add a localized crease.";
foldText.motion = {
  trigger: "The official example uses trigger=scroll: ScrollTrigger plays a one-time staggered unfold when the heading enters the top 82% of the viewport. Pointer proximity then tilts nearby pieces about their hinge and shades a crease. Other modes start on mount, hover, or repeat in a loop.",
  observed: "The white phrase 'Launch with clarity' resolves from top-hinged individual characters into a clean heading, each edge briefly darkened like creased paper. Moving the pointer within the 140px radius folds only nearby characters back by up to 45 degrees. The same behavior was verified in CSS and Tailwind builds.",
  sourceBehavior: "Each word is split into chars by default; each piece uses 3D transform, opacity, and a CSS crease overlay. The paper style rotates a single piece; blinds reveal paired offset slats; flip rotates a full panel. Hinge, split unit, angle, stagger direction, easing, loop timing, and pointer crease radius are configurable. A separate screen-reader-only text element preserves the full phrase while the animated duplicate is hidden from assistive technology.",
  reducedMotion: "Reduced motion sets fold angle, crease, and pointer refold to zero and shortens the stagger/duration, but the scroll-triggered opacity reveal still plays briefly. All four variants showed unrotated pieces with zero crease; reduced motion is not a fully static reveal.",
  loop: "Mount/hover/scroll modes run once; scroll is once-only. Loop unfolds, waits loopDelay, folds, then repeats. Pointer proximity crease is independent of the loop and relaxes through a GSAP ticker until neighboring pieces return to rest.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: ["JS-CSS", "JS-TW", "TS-CSS", "TS-TW"].map((flavor) => ({ flavor, scrollReveal: "17 character pieces; staggered rotation/opacity reaches rest", pointerRefold: "moving over first character produced approximately 45deg rotation and crease opacity near 0.275", reducedMotion: "zero rotation and crease; brief reveal opacity may still animate" })),
};
foldText.fit = {
  judgment: "conditional",
  reason: "The paper fold can support a short statement whose meaning is literally about uncovering or clarifying an insight, but the preset 'Launch with clarity' is generic sample copy and the animation does not illustrate Flozio's sales system. Use only when the message gains meaning from a restrained reveal; do not use it as a workflow visual or animate paragraph-length copy.",
};
foldText.searchTags = [
  "visual:folding-typography",
  "visual:paper-crease-and-shading",
  "motion:staggered-scroll-reveal",
  "interaction:pointer-proximity-refold",
  "effect:paper-blinds-or-flip",
  "trigger:mount-hover-scroll-loop",
  "accessibility:separate-screen-reader-copy",
  "accessibility:reduced-motion-removes-rotation-not-fade",
  "content:short-heading-or-brief-lines",
  "fit:conditional-for-uncovering-insight-copy",
];
foldText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/fold-text-js-css.png",
  viewport: { width: 1200, height: 850 },
  notes: "The default completed state is a large white heading on dark stage. Character pieces draw attention during entry; the fold is brief, and pointer proximity shades and rotates only nearby characters.",
};
foldText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { width: 326, lines: 2, pieces: 17 },
  screenshots: foldText.variants.map((variant) => `.component-lab-cache/react-bits-evidence/fold-text-mobile-${variant.flavor.toLowerCase()}.png`),
  notes: "The phrase wraps into two lines within 326px and creates no horizontal document overflow in all four flavors.",
};
foldText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Fold rotation, crease shading, and pointer refold are disabled; the scroll reveal may still fade pieces in with shortened duration and stagger.",
};
foldText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "After scroll reveal settles, move pointer to the center of the first character and inspect its transform and crease overlay; reload under reduced motion.",
  result: "All four flavors fold the nearby first character by about 45 degrees and render crease shading near 0.275 opacity. Reduced-motion runs remove the fold and crease; opacity reveal remains available.",
};
foldText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official code example props and three demo presets", "scroll entrance and per-character pointer refold runtime probes", "desktop and 390px mobile captures", "reduced-motion runtime probes and accessibility markup"],
  props: foldText.variants[0].propNames,
  dependencies: foldText.variants[0].dependencies,
};
foldText.reviewNotes = [
  "The demo's screen-reader text and visual text are separate. Preserve that accessible text treatment if integrating the visual into a site section.",
  "Reduced motion removes physical folds but preserves a short opacity reveal; describe it as reduced motion rather than a static mode.",
  "The docs default is a scroll-triggered char-by-char paper fold. Blinds, flip, word/line split, different hinges, and looping are distinct prop combinations; don't assume the paper behavior applies to every preset.",
];
for (const variant of foldText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: foldText.id, mobileViewport: "390x844; two-line heading; no horizontal overflow", reducedMotion: "Fold/crease disabled; brief opacity entrance remains." };
}

const echoText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/EchoText");
if (!echoText || echoText.variants.length !== 4) throw new Error("EchoText source variants are incomplete.");
echoText.reviewStatus = "reviewed";
echoText.descriptionPlain = "Creates a stack of translucent copies behind a heading. The copies trail pointer movement, can drift on their own in auto mode, react to scroll speed, and burst outward on click.";
echoText.motion = {
  trigger: "The official example starts a 900ms entrance with 12 tinted copies offset to the right. Pointer motion then bends the copies toward/away from the cursor; clicking creates a staggered six-copy burst. The pointer trail settles after movement; it does not run a permanent idle loop in trail=pointer mode.",
  observed: "A bold white 'Motion Echo' sits in front of soft cyan copies that lag to its right. Moving the pointer changes the stack's translation; clicking creates six brief copies that expand and fade. CSS and Tailwind variants show the same behavior. On touch devices the pointer trail is disabled by the coarse-pointer check, but a tap still produces the six-copy burst.",
  sourceBehavior: "Up to 24 copies are layered beneath the front text and interpolated with requestAnimationFrame; direction, lag, offset, fade, blur, tint/color ramp, echo scale, and mode control the trail. trail=auto adds idle drift; trail=scroll follows scroll velocity; clickBurst clones up to six existing copies for 1.1s with 80ms staggering and retains at most four simultaneous bursts. A visibility observer gates the auto-drift loop.",
  reducedMotion: "The media query updates state to set echoCount=0 and stops the animation effect. All four flavors then render one front copy, with no pointer trail or click burst. The front span is exposed to assistive technology; the duplicate trail and burst layer are aria-hidden.",
  loop: "The default pointer trail animates only during entrance, pointer movement, or active burst and stops when positions settle. trail=auto drifts continuously while visible and recenters after pointer idle; trail=scroll responds to scroll deltas. Click bursts expire after about 1.1s; maximum of four tracked bursts.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: ["JS-CSS", "JS-TW", "TS-CSS", "TS-TW"].map((flavor) => ({ flavor, desktop: "13 text layers; pointer move changed trailing copy transforms; click created 6 burst nodes", mobile: "276px root; 13 layers; touch click created 6 burst nodes", reducedMotion: "1 front text layer; no trail or burst" })),
};
echoText.fit = {
  judgment: "reject",
  reason: "The ghost trail and click burst are decorative typography that do not show lead fit, research, deal risk, or how sales data improves decisions. They would add a generic motion flourish without making a Flozio section clearer, so do not use for core explanatory visuals.",
};
echoText.searchTags = [
  "visual:layered-echo-type",
  "visual:translucent-color-trail",
  "motion:pointer-following-lag-trail",
  "interaction:click-burst",
  "interaction:touch-tap-burst",
  "mode:entrance-pointer-or-both",
  "mode:optional-auto-drift-or-scroll-wake",
  "accessibility:decorative-copies-hidden-front-copy-exposed",
  "accessibility:reduced-motion-removes-echoes",
  "constraint:decorative-type-effect-only",
  "fit:reject-for-flozio-core-visuals",
];
echoText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/echo-text-js-css.png",
  viewport: { width: 1200, height: 850 },
  notes: "The heading's front copy is white and accessible; twelve softly blurred cyan duplicates trail it. The trail is modest at rest and expands on pointer movement/click.",
};
echoText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { width: 276, echoes: 12 },
  screenshots: echoText.variants.map((variant) => `.component-lab-cache/react-bits-evidence/echo-text-mobile-${variant.flavor.toLowerCase()}-default.png`),
  notes: "The phrase and trail fit at 276px without horizontal document overflow. Coarse-pointer mode disables cursor-following, but tap fires the same six-copy burst in all four flavors.",
};
echoText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Only the exposed front text remains; all decorative copies and click bursts are removed.",
};
echoText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Sample transforms after entrance, move pointer outside the root within cursorRadius, click/tap, then reload under reduced motion.",
  result: "All desktop flavors changed trail transforms on pointer movement and produced six click-burst clones. Mobile taps produced six clones across all flavors; pointer following is omitted on coarse pointer. Reduced motion leaves one front copy with no trail or burst.",
};
echoText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official props and Ghost/Orbit/Wake/Zoom presets", "desktop pointer and click probes", "390px touch and click probes", "reduced-motion copy count and accessibility markup"],
  props: echoText.variants[0].propNames,
  dependencies: echoText.variants[0].dependencies,
};
echoText.reviewNotes = [
  "The rendered front text is not aria-hidden; only duplicate trails and bursts are hidden from assistive technology. This differs from a decorative stack with no accessible name.",
  "The default example's 12 echoes remain faintly visible even after the 900ms entrance as the trail eases toward rest; the viewport screenshots show that residual cyan halo.",
  "Reduced motion removes the echo copies entirely rather than keeping a still trail. Click burst is disabled as a consequence.",
];
for (const variant of echoText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: echoText.id, mobileViewport: "390x844; 276px root; touch burst verified", reducedMotion: "Front text only; duplicates and burst removed." };
}

const splitText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/SplitText");
if (!splitText || splitText.variants.length !== 4) throw new Error("SplitText source variants are incomplete.");
splitText.reviewStatus = "reviewed";
splitText.descriptionPlain = "Uses GSAP SplitText to reveal characters, words, or lines with staggered rise, fade, blur, flip, pop, skew, or wave motion. Optional hover lift/wave can react to a pointer after the reveal.";
splitText.motion = {
  trigger: "The official example splits 'Hello, GSAP!' into 11 characters and reveals them from below on view, staggered 50ms apart over 1.25s. Once revealed, hovering lifts nearby letters with a local spring. Other trigger modes include load, hover, and click; hoverEffect can also add a traveling wave.",
  observed: "The default example's small centered white phrase appears as a staggered rise, then individual letters lift a few pixels near the pointer. The desktop and 390px captures show a concise text treatment, not an illustration. All four source variants produce the same 11 character spans and hover lift.",
  sourceBehavior: "GSAP SplitText splits chars/words/lines, then GSAP animates the selected effect. Effects include rise, fade, blur, flip, pop, skew, wave, or caller-supplied from/to values. An Intersection ScrollTrigger can reveal on view; trigger=hover/click retriggers a conceal/reveal cycle; loop queues cycles after loopDelay. hoverEffect=lift applies spring displacement to nearby spans, while hoverEffect=wave sends a damped wave across them. An optional accentColor sweeps during reveal. The component waits for fonts before measuring and can re-split on font changes.",
  reducedMotion: "The source checks prefers-reduced-motion before constructing SplitText; it displays the original unsplit text immediately, invokes the completion callback, and creates no stagger, hover effect, or loop. All four variants showed plain visible text and zero .split-char spans under reduced motion.",
  loop: "The default is one view-triggered reveal. With loop=true, each cycle conceals then reveals and waits loopDelay before repeating. Hover lift/wave uses a requestAnimationFrame spring that stops after the letters settle. Reduced motion disables the split and all effects.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: [
    { flavor: "JS-CSS", chars: 11, hoverLift: "first char translateY -4.87px", mobileWidth: 390, rootWidth: 137 },
    { flavor: "JS-TW", chars: 11, hoverLift: "first char translateY -4.81px", mobileWidth: 390, rootWidth: 137 },
    { flavor: "TS-CSS", chars: 11, hoverLift: "first char translateY -4.86px", mobileWidth: 390, rootWidth: 137 },
    { flavor: "TS-TW", chars: 11, hoverLift: "first char translateY -4.45px", mobileWidth: 390, rootWidth: 137 },
  ],
};
splitText.fit = {
  judgment: "conditional",
  reason: "A restrained stagger can pace one short heading or a compact sequence label, but its animation is typographic emphasis only and does not communicate a Flozio sales workflow. Keep body copy readable without motion and use the effect only when the reveal helps a specific message land.",
};
splitText.searchTags = [
  "visual:split-text-reveal",
  "motion:staggered-character-word-or-line-entrance",
  "effect:rise-fade-blur-flip-pop-skew-wave-or-custom",
  "interaction:pointer-local-lift-or-wave",
  "trigger:load-view-hover-click",
  "behavior:optional-conceal-reveal-loop",
  "accessibility:reduced-motion-plain-unsplit-text",
  "dependency:gsap-splittext-scrolltrigger",
  "content:short-readable-copy",
  "fit:conditional-for-heading-or-sequence-label",
];
splitText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/split-text-js-css.png",
  viewport: { width: 1200, height: 850 },
  notes: "The official example is a small centered 'Hello, GSAP!' phrase; after the entry motion, nearby characters lift under the pointer. No other visual content is part of the component.",
};
splitText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { width: 137, chars: 11 },
  screenshots: splitText.variants.map((variant) => `.component-lab-cache/react-bits-evidence/split-text-mobile-${variant.flavor.toLowerCase()}.png`),
  notes: "The short phrase fits within 137px with no overflow in all four flavors. The mobile source preview was rendered without reduced motion; reduced-motion state is captured separately.",
};
splitText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "All four flavors render the original string immediately with no SplitText character spans or hover motion; completion callback is invoked by source.",
};
splitText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Wait for the view reveal, move pointer over the first split character, and inspect its CSS translate; reload under reduced motion.",
  result: "The first character lifted about 4.5-4.9px across the four flavors. Reduced motion left plain text with zero split-character elements.",
};
splitText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official props and Rise/Flip/Blur/Wave presets", "desktop view reveal and hover lift probes", "390px mobile captures", "reduced-motion DOM and callback source"],
  props: splitText.variants[0].propNames,
  dependencies: splitText.variants[0].dependencies,
};
splitText.reviewNotes = [
  "The default official code example uses effect=rise, splitType=chars, trigger=view, hoverEffect=lift, and no loop. The docs page includes additional presets with meaningfully different modes; source describes their effect and timing.",
  "Under reduced motion the implementation does not run a shortened animation; it skips splitting and exposes the original plain text immediately.",
  "The visual is only the text itself. Demo copy 'Hello, GSAP!' and text size are examples, not Flozio copy or a required sizing choice.",
];
for (const variant of splitText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: splitText.id, mobileViewport: "390x844; 137px root; no overflow", reducedMotion: "Plain unsplit text; no animation." };
}

const blurText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/BlurText");
if (!blurText || blurText.variants.length !== 4) throw new Error("BlurText source variants are incomplete.");
blurText.reviewStatus = "reviewed";
blurText.descriptionPlain = "Reveals words or letters through a staggered blur and directional movement. It also supports zoom, tilt, focus, and drift treatments, plus optional loop and hover focus.";
blurText.motion = {
  trigger: "The official example waits until the text enters view, then reveals four word groups from above with 10px blur and 50px travel. The word groups stagger by 200ms and each transition takes 0.35s per keyframe interval. Other triggers are load, hover, and click; loop can conceal and replay after a delay.",
  observed: "The example is a small centered white sentence that resolves word by word from a soft blur and vertical offset. The default 'blur' effect briefly overshoots opacity between keyframes; it finishes as plain crisp text. All four flavors rendered four word groups with the same accessible full phrase.",
  sourceBehavior: "Motion React animates each word or letter through per-effect keyframes. The included effects are blur, zoom, tilt, focus, and drift; direction controls the entrance/exit axis and staggerFrom sets ordering. animationFrom/animationTo/easing support custom keyframes. focusOnHover dims and blurs non-focused words; fromColor can tint the entrance; loop cycles through exit and entrance. A visually hidden full string is provided and animated spans are aria-hidden.",
  reducedMotion: "MotionConfig reducedMotion=user suppresses transform motion, but the code does not skip the animation or remove its stagger. Runtime samples under reduced motion had transform=none while opacity and blur values were still changing word by word. This is reduced spatial motion, not a static or instant state.",
  loop: "The default is one view-triggered entrance, with no continuing idle loop. If loop=true, the words animate out, wait loopDelay, and return. Hover/click triggers can restart a reveal; focusOnHover is a separate word-level effect. Reduced motion may still animate opacity and blur.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: [
    { flavor: "JS-CSS", groups: 4, reducedMotion: "transform disabled; opacity/blur still stagger", mobileWidth: 390, rootWidth: 188 },
    { flavor: "JS-TW", groups: 4, reducedMotion: "transform disabled; opacity/blur still stagger", mobileWidth: 390, rootWidth: 188 },
    { flavor: "TS-CSS", groups: 4, reducedMotion: "transform disabled; opacity/blur still stagger", mobileWidth: 390, rootWidth: 188 },
    { flavor: "TS-TW", groups: 4, reducedMotion: "transform disabled; opacity/blur still stagger", mobileWidth: 390, rootWidth: 188 },
  ],
};
blurText.fit = {
  judgment: "conditional",
  reason: "Could add a restrained one-time reveal to a short heading or sentence, but a blurred word sequence does not explain Flozio's sales intelligence or action system. Avoid using blur to hide important copy, and account for the remaining opacity/blur animation when reduced motion is enabled.",
};
blurText.searchTags = [
  "visual:staggered-word-or-letter-type",
  "motion:blur-and-directional-reveal",
  "effect:blur-zoom-tilt-focus-or-drift",
  "interaction:optional-word-focus-on-hover",
  "trigger:view-load-hover-click",
  "behavior:optional-exit-reenter-loop",
  "accessibility:screen-reader-full-text-and-hidden-animated-pieces",
  "accessibility:reduced-motion-removes-transforms-but-retains-opacity-blur",
  "dependency:motion-react",
  "fit:conditional-for-short-copy-reveal",
];
blurText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/blur-text-js-css.png",
  viewport: { width: 1200, height: 850 },
  notes: "The final state is a small centered white sentence; the visual distinction is in a one-time per-word blur and directional reveal, not in a separate graphic.",
};
blurText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { width: 188, height: 32, groups: 4 },
  screenshots: blurText.variants.map((variant) => `.component-lab-cache/react-bits-evidence/blur-text-mobile-${variant.flavor.toLowerCase()}.png`),
  notes: "The default four-word example fits in a 188px root with no document overflow in all four flavors.",
};
blurText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Transforms are suppressed, but blur and opacity continue to stagger. Source uses MotionConfig reducedMotion=user; it does not render a static instant state.",
};
blurText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Inspect animated word spans after the view reveal, then reload with reduced motion and sample transform, filter, and opacity during the reveal.",
  result: "All four flavors resolve four word groups and retain the full screen-reader sentence. Under reduced motion transforms are none, while opacity/filter still change over the usual stagger.",
};
blurText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official example props and Soft/Focus/Tilt/Drift presets", "desktop view reveal runtime and DOM probes", "390px mobile captures", "reduced-motion transform/filter/opacity probes and screen-reader source"],
  props: blurText.variants[0].propNames,
  dependencies: blurText.variants[0].dependencies,
};
blurText.reviewNotes = [
  "The public example uses 'Isn't this so cool?!', which is sample content, not Flozio copy. The final visual is still only a 24px sentence; effect variants determine its motion rather than a separate visual asset.",
  "All animated spans are aria-hidden and the source inserts a visually hidden full text string. Keep that screen-reader text when adapting the pattern.",
  "The package parser was corrected to use TypeScript import declarations after this item exposed false dependency matches from text inside source strings. BlurText dependencies now correctly show motion/react and react for all four flavors.",
];
for (const variant of blurText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: blurText.id, mobileViewport: "390x844; 188px root; no overflow", reducedMotion: "Transform suppressed; blur/opacity stagger remains." };
}

const circularText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/CircularText");
if (!circularText || circularText.variants.length !== 4) throw new Error("CircularText source variants are incomplete.");
circularText.reviewStatus = "reviewed";
circularText.descriptionPlain = "Places each glyph around a circle and spins the ring. Hover can change its speed or tilt, and dragging rotates it with optional momentum.";
circularText.motion = {
  trigger: "The official 200px badge spins clockwise once every 20 seconds while visible. Pointer enter changes the spring-smoothed speed to 4x; leave returns to 1x. With draggable=true, dragging around the ring directly rotates it and a quick release adds a decaying fling.",
  observed: "The demo renders small white uppercase 'REACT*BITS*COMPONENTS*' around a circular path, with no center mark in the isolated component example. The ring rotates continuously, speeds up on hover, and follows drag direction. CSS and Tailwind implementations render the same 22 glyphs and interactions.",
  sourceBehavior: "Glyph advances are measured when fill=false; fill=true distributes glyph centers evenly. The ring's rotate motion value is driven by a requestAnimationFrame-style Motion frame loop only while intersecting. Hover speed options are slowDown (0.5x), speedUp (4x), pause (0), or goBonkers (20x plus scale reduction). Direction, spin duration, repeat, start angle, tilt, hover tilt, ring, fill, and typography are configurable. Drag computes angular deltas, clamps fling speed to 1440 degrees/second, then exponential decay eases it out. role=img and aria-label expose the ring text.",
  reducedMotion: "useReducedMotion stops auto-rotation, hover speed changes, hover tilt, and fling inertia. Direct dragging remains available: all four flavors began stationary, and a manual drag still rotated the ring to the pointer angle under reduced motion.",
  loop: "Continuous spin while visible unless spinDuration<=0 or reduced motion is active. IntersectionObserver pauses/resumes the frame loop offscreen. Hover is temporary; drag is direct manipulation and can produce a momentum fling after release.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: ["JS-CSS", "JS-TW", "TS-CSS", "TS-TW"].map((flavor) => ({ flavor, autoSpin: "rotation changed while visible", hover: "speed increased after pointer enter", drag: "drag changed ring rotation", reducedMotion: "auto spin stopped; direct drag still rotates" })),
};
circularText.fit = {
  judgment: "conditional",
  reason: "Could work as a small ring badge around a concise, approved value or call to action if the repeated words are useful at every orientation. Its continuous spin and text ring do not illustrate qualification, outreach, deal risk, or the learning cycle, so it should not be the main visual for those sections.",
};
circularText.searchTags = [
  "visual:circular-glyph-ring",
  "motion:continuous-rotation",
  "interaction:hover-speed-change-and-tilt",
  "interaction:drag-rotation-with-inertia",
  "behavior:offscreen-frame-loop-pauses",
  "accessibility:role-img-with-ring-label",
  "accessibility:reduced-motion-stops-auto-spin-but-keeps-drag",
  "content:short-repeating-badge-copy",
  "dependency:motion-react",
  "fit:conditional-for-small-badge-only",
];
circularText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/circular-text-js-css.png",
  viewport: { width: 1200, height: 850 },
  notes: "The isolated example is a 200px ring of repeated uppercase text. It has no center icon in the flavor harness; docs controls can add a separate center mark. The ring itself is the whole visual.",
};
circularText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { width: 200, height: 200, glyphs: 22 },
  screenshots: circularText.variants.map((variant) => `.component-lab-cache/react-bits-evidence/circular-text-mobile-${variant.flavor.toLowerCase()}.png`),
  notes: "The 200px ring is centered and fits without document overflow in all four flavors.",
};
circularText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Auto spin, hover speed, hover tilt, and fling stop. Dragging remains available for direct rotation, with no post-release fling.",
};
circularText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Sample ring CSS transform at mount; hover and sample again; drag through a quarter-turn; reload with reduced motion and repeat the drag.",
  result: "All four flavors rotate automatically, accelerate on hover, and respond to drag. Reduced-motion builds remain stationary until dragged, then rotate directly without inertia.",
};
circularText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official badge/stamp/orbit/bonkers presets", "desktop rotation, hover and drag probes", "390px mobile captures", "reduced-motion auto-spin and direct drag probes"],
  props: circularText.variants[0].propNames,
  dependencies: circularText.variants[0].dependencies,
};
circularText.reviewNotes = [
  "The flavor harness uses official example props, but omits the docs demo's separately rendered arrow center graphic. The ring itself is unchanged; center marks are not props on CircularText and belong to the docs wrapper.",
  "The role=img name is only the ring text. If using a center icon or additional message, provide a combined accessible description in the surrounding markup.",
  "Reduced motion intentionally leaves direct drag interaction enabled while suppressing the automatic parts of motion.",
];
for (const variant of circularText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: circularText.id, mobileViewport: "390x844; 200px ring; no overflow", reducedMotion: "No auto-spin or fling; direct drag retained." };
}

const textType = catalog.items.find((item) => item.id === "reactbits/TextAnimations/TextType");
if (!textType || textType.variants.length !== 4) throw new Error("TextType source variants are incomplete.");
textType.reviewStatus = "reviewed";
textType.descriptionPlain = "Types through a sequence of phrases one grapheme at a time, then pauses and deletes before moving to the next. A cursor can glide after the caret, and optional effects animate each entered character.";
textType.motion = {
  trigger: "The official example starts immediately on mount, types at 75ms per grapheme, pauses 1.5s, and erases at 50ms per grapheme before advancing through three phrases. It uses a red caret bar with glide and fade-on-character effects; mistakes=0.2 occasionally types a neighboring key and corrects it. Optional visibility gating, variable speed, reverse mode, cursor styles, delete-by-backspace/select, and looping are configurable.",
  observed: "The preview is plain centered 24px text with a red vertical bar that follows the caret as letters appear. It cycles through 'Text typing effect', 'for your websites', and 'Happy coding!'. At the documented mistake setting some runtime passes briefly showed a nearby wrong key before correcting it; this is intentional behavior. The four flavors have equivalent visible text and cursor behavior.",
  sourceBehavior: "The component segments each phrase into graphemes with Intl.Segmenter where available. Its timer advances one grapheme at a time, inserts occasional neighboring-key typos based on a random threshold, waits, then erases or select-deletes. Cursor position is measured from a zero-width caret and GSAP-glides between lines; the bar blinks on a repeated GSAP timeline. Type effects are fade, blur, or rise via Web Animations. The current phrases are exposed once in visually hidden text; animated content and cursor are aria-hidden.",
  reducedMotion: "The preference disables cursor blink, cursor glide, and per-character Web Animation. Typing jumps immediately to the full current phrase, but the pause and phrase rotation continue; backspacing also clears instantly. Runtime tests showed all three strings cycling under reduced motion, rather than a frozen first phrase.",
  loop: "The default loops forever over the supplied phrase array. After each phrase completes, it waits pauseDuration, erases, and advances. onSentenceComplete fires as each phrase finishes. startOnVisible can delay the sequence until the root enters view; reduced motion keeps the phrase sequence but makes each type/delete update immediate.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: [
    { flavor: "JS-CSS", typedAt350ms: "Text ty…", at1000ms: "Text typing effect", mobileWidth: 390, reduced: "instant phrases; cursor blink/glide off" },
    { flavor: "JS-TW", typedAt350ms: "Text typ…", at1000ms: "Text typing e…", mobileWidth: 390, reduced: "instant phrases; cursor blink/glide off" },
    { flavor: "TS-CSS", typedAt350ms: "Text t…", at1000ms: "Text typin…", mobileWidth: 390, reduced: "instant phrases; cursor blink/glide off" },
    { flavor: "TS-TW", typedAt350ms: "Text t…", at1000ms: "Text typing…", mobileWidth: 390, reduced: "instant phrases; cursor blink/glide off" },
  ],
};
textType.fit = {
  judgment: "conditional",
  reason: "Could present a short series of approved, honest value statements if each phrase remains readable without animation. The rotating typewriter treatment is not a product diagram, and fake typing errors or an endless loop would distract from Flozio's explanation; use only when successive copy is genuinely useful.",
};
textType.searchTags = [
  "visual:typewriter-text-and-caret",
  "motion:grapheme-by-grapheme-type-and-delete",
  "motion:caret-glide-and-blink",
  "effect:fade-blur-or-rise-per-character",
  "behavior:multiple-phrase-loop-with-pause",
  "behavior:optional-humanlike-typos",
  "interaction:optional-start-on-visible",
  "accessibility:full-phrases-in-screen-reader-copy",
  "accessibility:reduced-motion-instant-type-and-delete-but-loop-continues",
  "dependency:gsap-web-animations",
  "fit:conditional-for-short-approved-phrase-series",
];
textType.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/text-type-js-css.png",
  viewport: { width: 1200, height: 850 },
  notes: "The visual is a small sentence and red caret only. A screenshot shows one moment of the live typing sequence; the component replaces it with the next phrase rather than adding other illustration.",
};
textType.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { width: 121, height: 24 },
  screenshots: textType.variants.map((variant) => `.component-lab-cache/react-bits-evidence/text-type-mobile-${variant.flavor.toLowerCase()}.png`),
  notes: "The currently typed phrase fits comfortably at 390px across the four flavors. Document width remains 390; later sample strings were also observed without horizontal overflow.",
};
textType.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Each current phrase appears instantly; delete is instant; cursor blink and glide and per-letter effect stop. The sequence still pauses and advances through all supplied phrases.",
};
textType.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Sample the current phrase and caret after 350ms and 1s; inspect full screen-reader text; reload with reduced motion and sample the current and next phrase.",
  result: "All four flavors type progressively and move the caret with the current phrase; runtime intentionally showed occasional neighboring-key typos at the official mistakes=0.2 setting. Reduced motion presents each phrase instantly and then continues cycling.",
};
textType.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official typewriter props and Classic/Human/Editor/Hero demo presets", "desktop typing/cursor runtime probes", "390px mobile and text-array overflow probes", "reduced-motion current/next phrase and accessibility source"],
  props: textType.variants[0].propNames,
  dependencies: textType.variants[0].dependencies,
};
textType.reviewNotes = [
  "The official example's sequence is 'Text typing effect', 'for your websites', 'Happy coding!'; do not reuse these as Flozio promises. Supply real, approved copy for any later use.",
  "mistakes=0.2 does not mean a typo on every fifth letter. Source uses a 0.16 multiplier, yielding at most a 3.2% chance at that setting for eligible characters; actual passes varied because selection is random.",
  "The screen-reader-only string concatenates every phrase. Keep it synchronized with the displayed list, especially if phrases change dynamically.",
  "Reduced motion does not stop phrase rotation; it removes per-letter animation and makes type/delete instant while preserving the pause sequence.",
];
for (const variant of textType.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: textType.id, mobileViewport: "390x844; 121px phrase; no overflow", reducedMotion: "Instant phrase/type/delete; rotation continues." };
}

const shuffle = catalog.items.find((item) => item.id === "reactbits/TextAnimations/Shuffle");
if (!shuffle || shuffle.variants.length !== 4) throw new Error("Shuffle source variants are incomplete.");
shuffle.reviewStatus = "reviewed";
shuffle.descriptionPlain = "Splits a heading into characters, then cycles each glyph through repeated or scrambled characters while it slides, flips, or blurs into place. It can replay on hover or respond only to nearby pointer movement.";
shuffle.motion = {
  trigger: "The official example reveals on scroll once: 10 characters each travel in a rightward strip with a single reroll, staggered in even/odd order over 0.35s. Once the entrance finishes, pointer enter replays the same shuffle. With hoverRadius>0, nearby characters can shuffle locally as the pointer passes.",
  observed: "The final example is a large uppercase 'HELLO WORLD' on the dark stage. During the slide effect, each glyph expands briefly into a strip of repeated copies (for example HHH) moving across its cell, then returns to one clean character. The same behavior was observed in all four variants; the Tailwind source uses utility styling and a different default typography rule, while the CSS flavor uses its stylesheet.",
  sourceBehavior: "GSAP SplitText wraps each character in a cell. slide builds a strip of the original glyph and rerolled copies, then translates the strip along the chosen axis. flip cycles randomized glyphs while rotating each cell in 3D; blur cycles glyphs with blur and directional offsets. animationMode supports evenodd, center, sequence, or random timing. Optional motionBlur uses per-character SVG filters; colorFrom/colorTo tint the sweep. ScrollTrigger can fire once or repeatedly; hover can rerun all text, or hoverRadius can enable localized pointer-distance shuffles. An optional loop repeats the sequence.",
  reducedMotion: "respectReducedMotion=true makes the source bypass GSAP splitting and effects, mark the text ready, and call onShuffleComplete immediately. All four flavors rendered a plain final string with zero split characters under reduced motion. If respectReducedMotion is set false, the full animation can still run for users requesting reduced motion.",
  loop: "The default scroll reveal is one-shot; triggerOnce controls future scroll entries. The default triggerOnHover adds a full-text replay after the entrance. loop=true repeats with loopDelay. hoverRadius>0 changes hover to a distance-based per-character trigger while the rest of the text stays settled.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: [
    { flavor: "JS-CSS", desktopHover: "settled 10 glyphs; hover produced repeated strip copies then returned to 10", mobile: "390px viewport; 326px root; 128px high; no horizontal overflow", reducedMotion: "static string; zero split characters" },
    { flavor: "JS-TW", desktopHover: "settled 10 glyphs; pointer-enter replay confirmed in a dedicated rerun", mobile: "390px viewport; 326px root; 128px high; no horizontal overflow", reducedMotion: "static string; zero split characters" },
    { flavor: "TS-CSS", desktopHover: "settled 10 glyphs; hover produced repeated strip copies then returned to 10", mobile: "390px viewport; 326px root; 128px high; no horizontal overflow", reducedMotion: "static string; zero split characters" },
    { flavor: "TS-TW", desktopHover: "settled 10 glyphs; hover produced repeated strip copies then returned to 10", mobile: "390px viewport; 326px root; 128px high; no horizontal overflow", reducedMotion: "static string; zero split characters" },
  ],
};
shuffle.fit = {
  judgment: "conditional",
  reason: "A single short heading can use the sweep when the reveal reinforces its meaning, but this is still a typographic effect rather than a representation of sales signals or product behavior. Do not use it to explain Flozio's virtuous cycle, lead scoring, or deal risk; keep the copy short and meaningful when the movement settles.",
};
shuffle.searchTags = [
  "visual:split-character-shuffle",
  "motion:horizontal-or-vertical-glyph-strip",
  "effect:slide-flip-or-blur-scramble",
  "interaction:full-heading-hover-replay",
  "interaction:optional-pointer-radius-per-character-shuffle",
  "trigger:scroll-once-or-loop",
  "timing:evenodd-center-sequence-or-random",
  "accessibility:reduced-motion-renders-static-text",
  "accessibility:transient-duplicate-glyphs-not-hidden-from-at",
  "dependency:gsap-splittext-scrolltrigger",
  "fit:conditional-for-short-heading-only",
];
shuffle.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/shuffle-js-css.png",
  viewport: { width: 1200, height: 850 },
  notes: "The settled visual is uppercase 'HELLO WORLD'; motion briefly expands each glyph into copies that slide before settling. The CSS and Tailwind versions share the effect but use different style implementations.",
};
shuffle.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { width: 326, height: 128, lineCount: 2 },
  screenshots: shuffle.variants.map((variant) => `.component-lab-cache/react-bits-evidence/shuffle-mobile-${variant.flavor.toLowerCase()}-reduced.png`),
  notes: "The uppercase two-word example wraps to two lines at 390px; content remains inside the 326px stage and the document has no horizontal overflow.",
};
shuffle.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "With the official respectReducedMotion=true prop, source renders the unsplit final text immediately, skips the full animation, and calls the completion callback.",
};
shuffle.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Wait for the scroll entrance to settle, enter the root, sample character count/content during and after replay, then reload with reduced motion.",
  result: "All four flavors settled to 10 glyphs; full hover generated 30 duplicate glyphs during the strip pass and returned to 10. The JS-TW replay was confirmed in a focused rerun after its first generic pointer probe missed the transition. All four reduced-motion flavors show static text with no split spans.",
};
shuffle.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official example props and Classic/Flip/Blur/Hover presets", "desktop scroll and hover replay probes", "390px mobile layout captures", "reduced-motion source and runtime"],
  props: shuffle.variants[0].propNames,
  dependencies: shuffle.variants[0].dependencies,
};
shuffle.reviewNotes = [
  "The official example uses effect=slide, rightward strips, one shuffle, even/odd timing, and a 0.35s duration. Flip and blur presets change glyph handling and movement; the same description should not be assumed for every preset.",
  "The source does not add a separate screen-reader text copy or aria-hidden to the temporary repeated glyph strips. During active shuffle, assistive technology may encounter the duplicated character text; inspect/fix this if integrating into a page.",
  "The Tailwind variant applies its own uppercase 4rem utility typography, while CSS styles use the stylesheet. Both wrap the long word pair within 326px on mobile; keep font size in mind when adapting.",
  "Reduced motion is honored only while respectReducedMotion remains true (the official example default).",
];
for (const variant of shuffle.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: shuffle.id, mobileViewport: "390x844; 326px root; two lines; no overflow", reducedMotion: "Static unsplit text; respectReducedMotion=true." };
}

const shinyText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/ShinyText");
if (!shinyText || shinyText.variants.length !== 4) throw new Error("ShinyText source variants are incomplete.");
shinyText.reviewStatus = "reviewed";
shinyText.descriptionPlain = "Keeps the original text in place while a narrow, soft light band sweeps across its color gradient. It can loop, play on hover/view, pause on hover, glow, or follow the pointer.";
shinyText.motion = {
  trigger: "The official example uses a 40% white shine band that sweeps leftward across muted gray 'Shiny Text Effect' over two seconds, then repeats. The CSS background gradient changes every animation frame; text glyph positions do not move.",
  observed: "The text remains still as a soft white highlight crosses the letters diagonally. All four flavors changed the gradient stop positions over time and rendered the same 114px phrase. With the official glow=0, there is no halo layer; glow>0 adds an aria-hidden blurred duplicate behind the glyphs.",
  sourceBehavior: "A custom requestAnimationFrame state machine interpolates a multi-stop linear gradient across the clipped text, using color blending, width, softness, angle, bands, direction, and easing. trigger can be loop, hover, or view; delay separates loops, yoyo reverses alternating sweeps, pauseOnHover holds a sweep, and followPointer makes a spring-like light position track pointer location. disabled returns to a flat base color. The foreground remains actual text in the DOM and any duplicate glow is aria-hidden.",
  reducedMotion: "The source reads prefers-reduced-motion once when its effect starts. It stops loop/view/hover sweeps and shows a flat base-color gradient. Runtime samples across all four flavors stayed unchanged. The followPointer path is not fully gated by the reduced-motion flag and may still track movement if enabled; a preference change after mount is also not subscribed to, so the component should remount or handle that externally if needed.",
  loop: "The default loop runs continuously while visible, then waits delay; IntersectionObserver stops it offscreen. Hover and view triggers run once, while followPointer continues tracking as long as the pointer is inside. Reduced motion suppresses autonomous sweeps, except the source still permits followPointer to wake the frame loop.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: ["JS-CSS", "JS-TW", "TS-CSS", "TS-TW"].map((flavor) => ({ flavor, phraseWidth: 114, gradient: "background gradient positions changed during the 2s loop", reducedMotion: "flat base gradient remained unchanged", mobileWidth: 390 })),
};
shinyText.fit = {
  judgment: "conditional",
  reason: "Could add a very restrained emphasis to one short word or label, but a generic sheen does not explain how Flozio qualifies leads or improves deals. Avoid shining every heading; use only when the text itself deserves a brief highlight and keep it static for reduced-motion users.",
};
shinyText.searchTags = [
  "visual:gradient-text-light-sweep",
  "motion:custom-raf-shine-band",
  "effect:direction-angle-width-softness-and-bands",
  "trigger:loop-hover-or-view",
  "interaction:optional-pointer-follow",
  "interaction:optional-pause-on-hover",
  "accessibility:real-text-content-glow-copy-hidden",
  "accessibility:reduced-motion-stops-sweep-but-follow-pointer-is-not-fully-gated",
  "behavior:offscreen-loop-pauses",
  "dependency:react-native-raf",
  "fit:conditional-for-single-word-emphasis",
];
shinyText.visualEvidence = {
  status: "inspected-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/shiny-text-js-css.png",
  viewport: { width: 1200, height: 850 },
  notes: "This is a text-only treatment: a soft white highlight crosses quiet gray letters while their geometry stays still. The isolated official example has no glow layer because glow defaults to zero.",
};
shinyText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 },
  documentWidth: 390,
  previewBounds: { width: 114, height: 24 },
  screenshots: shinyText.variants.map((variant) => `.component-lab-cache/react-bits-evidence/shiny-text-mobile-${variant.flavor.toLowerCase()}-reduced.png`),
  notes: "The short phrase remains 114px wide and fits at 390px with no overflow across all four flavors.",
};
shinyText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce set before mount",
  result: "Loop shine is disabled and the background remains the flat base color across repeated samples. Source does not subscribe to changes in the preference after mount; followPointer is not fully gated by the reduced flag.",
};
shinyText.interactionEvidence = {
  status: "verified-all-four-flavors",
  input: "Sample generated gradient positions at 260ms and 960ms, hover, then reload under reduced motion and sample again.",
  result: "Gradient stops changed over time and during the loop in all flavors. Under reduced motion the stops remained a solid base-color gradient; default followPointer=false, so the documented pointer exception was source-inspected rather than active in this example.",
};
shinyText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official props and live gradient stops", "desktop loop and hover probes", "390px mobile layout captures", "reduced-motion runtime and source paths"],
  props: shinyText.variants[0].propNames,
  dependencies: shinyText.variants[0].dependencies,
};
shinyText.reviewNotes = [
  "The official 2s loop causes a continuous highlight on normal-motion displays; reserve it for a small focal word and do not let it compete with a primary CTA.",
  "followPointer bypasses the reduced-motion check in the pointer-follow branch. If enabling it, gate that behavior yourself or avoid it when the user requests reduced motion.",
  "The reduced-motion preference is captured once at effect setup, without a matchMedia change listener. If the setting changes while mounted, this implementation does not react until it remounts.",
];
for (const variant of shinyText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: shinyText.id, mobileViewport: "390x844; 114px root; no overflow", reducedMotion: "Flat base gradient; pointer-follow caveat source-inspected." };
}

const textPressure = catalog.items.find((item) => item.id === "reactbits/TextAnimations/TextPressure");
if (!textPressure || textPressure.variants.length !== 4) throw new Error("TextPressure source variants are incomplete in the pinned catalog.");
const textPressureProbe = textPressure.variants.map((variant) => ({
  flavor: variant.flavor,
  status: "mounted-and-interacted",
  desktopViewport: "960x740",
  mobileViewport: "390x844",
  pointer: "Moving the pointer across the word changes per-letter wght/wdth/ital fontVariationSettings.",
  click: "A pointer press adds a short-lived radial swell; the axis values change after the press.",
  reducedMotion: "Ambient wave/pulse is disabled by the source media-query gate; direct pointer pressure and the 1.3s click ripple remain active.",
  mobileOverflow: "No document-level horizontal overflow; the default nowrap Hello! example is clipped by its preview stage.",
  screenshot: `.component-lab-cache/react-bits-evidence/text-pressure-${variant.flavor.toLowerCase()}-desktop.png`,
  mobileScreenshot: `.component-lab-cache/react-bits-evidence/text-pressure-${variant.flavor.toLowerCase()}-mobile-reduced.png`,
}));
textPressure.reviewStatus = "reviewed";
textPressure.descriptionPlain = "A variable-font word reacts letter by letter to nearby pointer pressure: width, weight, italic angle, opacity, and color can swell locally. Optional wave or pulse idle modes animate while the pointer is away, and presses create a brief radial ripple.";
textPressure.motion = {
  trigger: "Pointer movement and touch movement update local pressure on each glyph; pointerdown adds a click ripple when clickRipple is enabled. With idle='wave' or 'pulse', a low-amplitude wave/pulse runs while the pointer is outside the component.",
  observed: "Across all four published source flavors, moving across the heading changed the per-character Roboto Flex variable axes; clicking changed axes again as a radial swell passed. The official preview offers Classic, Heat, Tall, and Ghost presets, changing which axes/color/idle treatment are active.",
  sourceBehavior: "The component measures the parent and computes each glyph's distance from a smoothed pointer; that distance drives font width, weight, italic, optional opacity, and optional pressure color. It can track touchstart/touchmove, observes visibility and resize, and drops old ripples after 1.3 seconds. It imports Roboto Flex from Google Fonts by default. Text is nowrap and each glyph is aria-hidden under one aria-labeled h1.",
  reducedMotion: "The prefers-reduced-motion media query disables the ambient wave/pulse. Direct pointer pressure and click ripples remain active in reduced-motion mode; the preference is read at effect setup and there is no change listener if the system setting changes while mounted.",
  loop: "Optional ambient wave/pulse loops only while the pointer is outside and reduced motion is not requested. Otherwise the render loop sleeps when no pointer transition/ripple is active.",
  evidenceStatus: "verified-source-live-all-four-flavors; documented clipping and reduced-motion interaction exceptions",
  flavorProbe: textPressureProbe,
};
textPressure.fit = {
  judgment: "reject",
  reason: "This is expressive headline typography, not a sales workflow or explanation. It requires a variable font, can dominate the section, and its default nowrap sample clips on mobile. Do not use it for the learning loop, qualification, outreach, or deal-risk visuals; at most consider a very short decorative campaign word after a separate fit review.",
};
textPressure.searchTags = [
  "visual:variable-font-headline", "visual:per-glyph-pressure-warp",
  "motion:ambient-wave-or-pulse-optional", "motion:pointer-proximity-variable-font-axes", "motion:click-ripple-1_3s",
  "interaction:pointer-and-touch-tracking", "interaction:click-ripple-enabled-by-default",
  "accessibility:single-aria-labeled-heading", "accessibility:ambient-motion-disabled-under-reduced-motion",
  "accessibility:pointer-and-ripple-still-active-under-reduced-motion", "layout:nowrap-can-clip-on-mobile",
  "dependency:remote-roboto-flex-variable-font", "content:very-short-display-word", "fit:reject-for-flozio-core-visuals",
];
textPressure.visualEvidence = {
  status: "inspected-official-preview-and-all-four-source-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/text-pressure-official-desktop.png",
  viewport: { width: 960, height: 740 },
  notes: "The live official preview shows large white variable-font letters whose axes change by proximity; the default Hello! example visibly clips its last glyph in the preview frame. The isolated four-flavor harness was bounded to 1100px by 460px because the component sizes itself from a 100%-sized parent.",
};
textPressure.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 }, documentWidth: 390,
  variants: textPressureProbe.map(({ flavor, mobileScreenshot, mobileOverflow }) => ({ flavor, screenshot: mobileScreenshot, result: mobileOverflow })),
  notes: "No page-level horizontal overflow, but the default nowrap Hello! sample is clipped horizontally inside the component stage across all four variants.",
};
textPressure.reducedMotionEvidence = {
  status: "verified-source-and-interaction-all-four-flavors-with-caveat",
  preference: "prefers-reduced-motion: reduce",
  result: "Source disables ambient wave/pulse in all four builds. Direct pointer pressure and the 1.3-second click ripple remain interactive; preference changes are not observed until remount.",
};
textPressure.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Pointer moved across the heading, pointer pressed, reduced-motion media emulated, then pointer and press were repeated.",
  result: "Per-glyph wght/wdth/ital values changed with pointer position and again on press in JS/CSS, JS/Tailwind, TS/CSS, and TS/Tailwind builds. The reduced-motion source path gates ambient wave/pulse only; pointer interaction and click ripples still act.",
  probe: textPressureProbe,
};
textPressure.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official example props and preset controls", "official desktop/mobile preview", "per-flavor pointer and click probes", "reduced-motion source and runtime checks"],
  props: textPressure.variants[0].propNames,
  viewport: { width: 960, height: 740 },
  notes: "A variable-font typography effect; the example clips at narrow widths and does not communicate Flozio product behavior.",
};
textPressure.reviewNotes = [
  "The official Hello! sample is clipped at the end in the official preview and in the 390px source harness because the h1 is nowrap and font size follows parent width. Use a shorter string or explicitly size/clip-check the parent if using elsewhere.",
  "The generic flavor harness previously gave this component an unconstrained 100%-height parent, causing a 36,000px intrinsic width and a blank capture. A bounded component-specific stage now reproduces its official sizing model.",
  "Reduced motion suppresses ambient idle wave/pulse but does not suppress pointer-driven font warping or the click ripple. System preference changes after mount are not subscribed to.",
  "The default Roboto Flex is loaded from Google Fonts; consider font availability and fallback behavior before reuse. Flozio fit is rejected for core product visuals.",
];
for (const variant of textPressure.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: textPressure.id, mobileViewport: "390x844; no document overflow; default nowrap sample clips inside stage", reducedMotion: "Ambient idle wave/pulse off; pointer and click ripple remain active." };
}

const curvedLoop = catalog.items.find((item) => item.id === "reactbits/TextAnimations/CurvedLoop");
if (!curvedLoop || curvedLoop.variants.length !== 4) throw new Error("CurvedLoop source variants are incomplete in the pinned catalog.");
const curvedLoopProbe = curvedLoop.variants.map((variant, index) => {
  const key = variant.flavor.toLowerCase();
  return {
    flavor: variant.flavor,
    status: "mounted-and-interacted",
    desktopViewport: "1200x850",
    mobileViewport: "390x844",
    idleTravel: "SVG textPath startOffset changed between timed samples.",
    pointer: "Horizontal pointer drag changes path offset and releases into a fling.",
    reducedMotion: "Timed textPath offset remains unchanged; direct drag still changes it.",
    touch: "Mobile touch drag changes the path offset; the component keeps document width at 390px.",
    screenshot: `.component-lab-cache/react-bits-evidence/curved-loop-${key}-desktop.png`,
    mobileScreenshot: `.component-lab-cache/react-bits-evidence/curved-loop-${key}-mobile.png`,
    desktopOffsetSamples: index === 0 ? ["-46.10px", "-84.62px", "-1907.67px after drag/fling"] : "Recorded in the ignored per-flavor audit output.",
  };
});
curvedLoop.reviewStatus = "reviewed";
curvedLoop.descriptionPlain = "A repeated SVG text ribbon that travels around an arc, wave, circle, or straight line. People can drag it and fling it; optional settings add hover pause, scroll-speed response, separators, edge fades, or outlined type.";
curvedLoop.motion = {
  trigger: "The path offset loops automatically after the measured SVG text width is ready. Pointer drag directly moves the text and release can fling it. With pauseOnHover=true, hovering eases it to a stop; with scrollBoost>0, scrolling adds temporary speed. The official example has interactive=true, pauseOnHover=false, and scrollBoost=0.",
  observed: "The official Arc example continuously moved its repeated white label along a concave SVG path, entering/exiting at the sides. All four source flavors changed textPath startOffset at rest and when dragged; mobile touch drag also moved/flung the text. The official preset control exposes Arc, Wave, Circle, and Outline, corresponding to curved arc, cosine wave, circular ring, and straight outlined path.",
  sourceBehavior: "The component measures SVG text width and path length, then duplicates the text to cover the path and wraps startOffset. Dragging changes the offset directly; release adds a capped fling and chooses a travel direction, then motion eases back toward configured speed. Circle drag uses the angular change around the ring. Optional scrollBoost uses captured scroll distance/velocity; edgeFade creates a CSS mask; outline draws an SVG stroke/mask. touch-action:pan-y allows vertical page scroll while horizontal drag operates.",
  reducedMotion: "prefers-reduced-motion freezes automatic textPath travel in all four builds. Direct pointer/touch drag and its release fling remain available. The preference is captured when the animation effect mounts and has no change listener.",
  loop: "Continuous loop when visible and motion is allowed; IntersectionObserver pauses work while the component is out of view. Reduced motion stops the loop.",
  evidenceStatus: "verified-source-live-all-four-flavors; pointer, touch, reduced-motion checks passed",
  flavorProbe: curvedLoopProbe,
};
curvedLoop.fit = {
  judgment: "limited",
  reason: "This can add typographic rhythm to a short divider, section transition, or campaign phrase, but the repeated marquee is decorative and does not explain Flozio's sales learning loop or workflows. Avoid using it as the main visual or as a substitute for product-specific evidence; if used, choose a concise Flozio-authored phrase and consider reduced-motion behavior.",
};
curvedLoop.searchTags = [
  "visual:svg-text-marquee-on-path", "visual:curved-or-wave-ribbon", "visual:circle-or-line-path-variants",
  "motion:continuous-path-travel", "motion:drag-fling-inertia", "motion:scroll-speed-boost-optional",
  "interaction:pointer-drag", "interaction:touch-drag", "interaction:hover-pause-optional",
  "accessibility:reduced-motion-stops-auto-travel", "accessibility:drag-still-active-under-reduced-motion",
  "layout:scales-to-mobile-width", "content:short-repeating-label", "fit:limited-to-decorative-section-transition",
];
curvedLoop.visualEvidence = {
  status: "inspected-official-preview-and-all-four-source-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/curved-loop-official-desktop.png",
  viewport: { width: 1440, height: 1000 },
  notes: "Official preview shows a bold white repeated label following a deep arc across a large dark preview panel. Captures are of ReactBits sample text, not Flozio copy.",
};
curvedLoop.mobileEvidence = {
  status: "inspected-all-four-flavors-and-touch-tested",
  viewport: { width: 390, height: 844 }, documentWidth: 390,
  variants: curvedLoopProbe.map(({ flavor, mobileScreenshot }) => ({ flavor, screenshot: mobileScreenshot, result: "SVG scales to 326px stage width; touch drag moves the path with no document overflow." })),
  notes: "At mobile width, the 96px-at-1440px type scales down with the SVG. Touch drag changes offset in all four source variants.",
};
curvedLoop.reducedMotionEvidence = {
  status: "verified-all-four-flavors-with-interaction-caveat",
  preference: "prefers-reduced-motion: reduce",
  result: "Timed textPath startOffset stayed fixed in each build; direct drag changed it in each build. The effect does not subscribe to system preference changes after mount.",
};
curvedLoop.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Compared path offset at rest and over time; dragged using mouse; repeated under reduced motion; dispatched mobile touchStart/move/end in a 390x844 touch context.",
  result: "All four variants auto-travel, respond to mouse drag/fling, freeze automatic travel when reduced motion is enabled, keep direct drag available, and respond to touch drag on mobile. The docs default does not pause on hover and has scrollBoost=0.",
  probe: curvedLoopProbe,
};
curvedLoop.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official four presets and prop defaults", "desktop and 390px live captures", "mouse and touch drag probes", "reduced-motion timed-offset checks"],
  props: curvedLoop.variants[0].propNames,
  viewport: { width: 1200, height: 850 },
  notes: "Best searched as a decorative repeated-text motion treatment with optional tactile drag; it does not itself visualize sales process or data.",
};
curvedLoop.reviewNotes = [
  "The four published flavors use different markup/style approaches: the CSS versions expose .curved-loop-svg, while Tailwind versions use utility classes. The audit now selects the shared accessible SVG role/label instead of assuming one flavor's class names.",
  "Reduced motion freezes only automatic travel. User-initiated drag and fling remain active; the preference is read once at effect setup.",
  "The docs phrase and decorative stars are ReactBits sample content; replace them with Flozio-authored copy if this is ever selected.",
  "Flozio fit is limited to a small decorative transition or campaign phrase, not a central product explainer.",
];
for (const variant of curvedLoop.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: curvedLoop.id, mobileViewport: "390x844; path touch-drag verified; no document overflow", reducedMotion: "Auto travel frozen; mouse/touch drag remains active." };
}

const fuzzyText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/FuzzyText");
if (!fuzzyText || fuzzyText.variants.length !== 4) throw new Error("FuzzyText source variants are incomplete in the pinned catalog.");
const fuzzyWidths = {
  "JS-CSS": { base: 260, hover: 268, reducedBase: 254, reducedHover: 268, clickRest: 254, clickBurst: 279 },
  "JS-TW": { base: 259, hover: 267, reducedBase: 254, reducedHover: 268, clickRest: 254, clickBurst: 281 },
  "TS-CSS": { base: 260, hover: 268, reducedBase: 254, reducedHover: 268, clickRest: 254, clickBurst: 279 },
  "TS-TW": { base: 260, hover: 268, reducedBase: 254, reducedHover: 267, clickRest: 254, clickBurst: 275 },
};
const fuzzyProbe = fuzzyText.variants.map((variant) => {
  const key = variant.flavor.toLowerCase();
  return {
    flavor: variant.flavor,
    status: "mounted-and-interacted",
    desktopViewport: "1200x850",
    mobileViewport: "390x844",
    example: "Two official sample lines, 404 at 140px and not found at 70px.",
    alphaInkWidths: fuzzyWidths[variant.flavor],
    reducedMotion: "Idle base noise, intro, and scheduled glitch are disabled; configured hover and click bursts still animate.",
    mobileOverflow: "No document-level horizontal overflow; the graphic fits the official clipped preview panel.",
    screenshot: `.component-lab-cache/react-bits-evidence/fuzzy-text-${key}-desktop.png`,
    mobileScreenshot: `.component-lab-cache/react-bits-evidence/fuzzy-text-${key}-mobile.png`,
  };
});
fuzzyText.reviewStatus = "reviewed";
fuzzyText.descriptionPlain = "A canvas renders text from jittering horizontal or vertical strips, creating analog/static-like distortion. It can fade in from coarse static, intensify on hover, burst on click, split into shifted color channels, or glitch on a timer.";
fuzzyText.motion = {
  trigger: "The default hover trigger keeps a low random strip jitter at rest and raises intensity while the pointer is over the glyphs. The official preview's intro=true begins with strong coarse static and resolves over 1.4 seconds. Optional trigger='click' creates a decaying burst; clickEffect adds a short burst for hover/always triggers; glitchMode schedules short bursts at a configured interval.",
  observed: "Official default sample draws '404' and 'not found' on two canvases. Across all four builds, the first line's opaque ink width expanded from about 259-260px at base intensity to 267-268px when hovered. With click trigger and baseIntensity=0, click expanded it from 254px to 275-281px before returning to 254px. The presets are Static, Glitch, Shiver, and Melt: channel-split click glitch, lower-frame-rate always-on two-axis shiver, and vertical melt respectively.",
  sourceBehavior: "The component uses an offscreen source canvas and randomized strip copies, optionally split into RGB or CMY layers. direction chooses horizontal/vertical/both jitter; fuzzRange and sliceSize set displacement and strip size; fps caps rendering. IntersectionObserver suspends the render loop offscreen. A role=img canvas carries aria-label text; the glyphs are not selectable or keyboard-interactive.",
  reducedMotion: "On mount with prefers-reduced-motion, base intensity becomes zero, intro is skipped, and scheduled glitchMode is not started. Hover intensity still rises under the default trigger, and trigger='click' or clickEffect still produces a burst; reduced motion is therefore partial for interactive modes. The preference is read at mount with no change subscription.",
  loop: "Randomized strip redraws continue at the configured fps while the component is visible and intensity is nonzero. The intro is one-shot; click bursts decay; glitchMode repeats at glitchInterval; visibility suspends offscreen rendering.",
  evidenceStatus: "verified-source-live-all-four-flavors; desktop, mobile, hover, reduced-motion, and click-burst checks recorded",
  flavorProbe: fuzzyProbe,
};
fuzzyText.fit = {
  judgment: "limited",
  reason: "The canvas glitch can suit a playful 404/error state or a brief campaign accent, but noisy distortion does not clarify qualification, outreach, deal risk, or sales coaching and can undermine Flozio's polished enterprise tone. Do not use it as a core homepage visual or for the learning loop.",
};
fuzzyText.searchTags = [
  "visual:canvas-text-glitch", "visual:random-strip-displacement", "visual:rgb-cmy-channel-split-optional",
  "motion:one-shot-static-intro", "motion:hover-intensity", "motion:click-burst", "motion:timed-glitch-optional",
  "interaction:hover", "interaction:click-trigger-optional", "content:404-or-short-error-copy",
  "accessibility:canvas-role-img-with-label", "accessibility:reduced-motion-removes-idle-intro-glitch",
  "accessibility:interactive-hover-and-click-still-animate-under-reduced-motion", "layout:mobile-preview-clips-canvas-not-page",
  "fit:limited-to-error-state-or-campaign-accent",
];
fuzzyText.visualEvidence = {
  status: "inspected-official-preview-and-all-four-source-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/fuzzy-text-official-desktop.png",
  viewport: { width: 1440, height: 1000 },
  notes: "The official default preview shows centered white 404/not found canvas lettering with persistent fine horizontal tear/noise after the intro. The sample copy is ReactBits demo content, not Flozio UI.",
};
fuzzyText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 }, documentWidth: 390,
  variants: fuzzyProbe.map(({ flavor, mobileScreenshot }) => ({ flavor, screenshot: mobileScreenshot, result: "No document overflow; both lines remain legible inside the preview's overflow-hidden panel." })),
  notes: "The official canvas rectangles extend slightly beyond the preview panel on narrow screens, but the central letterforms remain in view and the page does not overflow horizontally.",
};
fuzzyText.reducedMotionEvidence = {
  status: "verified-all-four-flavors-with-interaction-caveats",
  preference: "prefers-reduced-motion: reduce",
  result: "Idle base fuzz is removed and intro/glitch timer do not start. Default hover response and configured click bursts remain active; system setting changes after mount are not observed.",
};
fuzzyText.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Measured canvas alpha bounds after intro, hovered the official 404 sample, tested trigger=click with baseIntensity=0 and reduced motion, then sampled during and after the burst.",
  result: "Hover expanded ink width by about 8px in all four builds. Under reduced motion, hover still expanded the ink. A click trigger expanded ink by 21-27px and returned to baseline in all four builds, including under reduced motion.",
  probe: fuzzyProbe,
};
fuzzyText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official props and four presets", "official preview and child text", "canvas bounds under hover/click", "390px mobile and reduced-motion runtime checks"],
  props: fuzzyText.variants[0].propNames,
  viewport: { width: 1200, height: 850 },
  notes: "Search for short glitch/error treatments, not data visuals. Canvas provides an image label but not selectable text or keyboard interaction.",
};
fuzzyText.reviewNotes = [
  "The generic flavor harness previously rendered FuzzyText without children, yielding a blank canvas. It now supplies the official '404' and 'not found' sample strings and supports URL prop overrides for alternate interaction checks.",
  "The preset named Static still uses baseIntensity=0.2 and continuously randomizes the strips; it is relatively low-noise, not actually static.",
  "Reduced motion does not disable hover response, click-triggered bursts, or clickEffect; avoid those modes or gate them when honoring reduced motion strictly.",
  "At 390px, canvas bounds extend a few pixels beyond the clipped demo panel, but the core lettering remains visible and document width stays 390px.",
];
for (const variant of fuzzyText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: fuzzyText.id, mobileViewport: "390x844; no document overflow; sample lettering legible", reducedMotion: "Base/intro/timer off; hover/click interaction caveats recorded." };
}

const gradientText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/GradientText");
if (!gradientText || gradientText.variants.length !== 4) throw new Error("GradientText source variants are incomplete in the pinned catalog.");
const gradientTextProbe = gradientText.variants.map((variant) => {
  const key = variant.flavor.toLowerCase();
  return {
    flavor: variant.flavor,
    status: "mounted-and-interacted",
    desktopViewport: "1200x850",
    mobileViewport: "390x844",
    animatedVariant: "Flow with the example palette and glow 0.4; the CSS custom property gradient stops/blob centers change over time.",
    hoverPause: "With pauseOnHover=true, the animation string stays stable across timed samples while hovered.",
    reducedMotion: "Automatic time-based motion freezes; followPointer=true still moves the gradient through its damped pointer spring.",
    mobileOverflow: "No document-level horizontal overflow; heading scales to its text width.",
    screenshot: `.component-lab-cache/react-bits-evidence/gradient-text-${key}-desktop.png`,
    mobileScreenshot: `.component-lab-cache/react-bits-evidence/gradient-text-${key}-mobile.png`,
  };
});
gradientText.reviewStatus = "reviewed";
gradientText.descriptionPlain = "Text is filled with an animated gradient in three modes: a sliding linear band, drifting radial color blobs, or a swinging conic fan. Optional effects add a soft duplicate glow, gradient pill outline, hover pause, or pointer-following color spring.";
gradientText.motion = {
  trigger: "Automatic after mount. Linear repeats or yoyo-slides its color stops; Flow moves overlapping radial-gradient blobs through different sine-wave paths; Conic swings its repeating conic gradient angle when yoyo=true or continuously rotates otherwise. pauseOnHover freezes the cycle while hovered; followPointer pulls a color anchor toward the pointer with a damped spring.",
  observed: "The live docs preview opens on Linear with glow=0; its linear-gradient stop positions advanced over time. The published code example props recorded in the catalog use Flow with glow=0.4; all four source flavors rendered drifting radial blob centers, and all four froze time under reduced motion. With pauseOnHover=true, timed gradient strings remained stable while hovered. With followPointer=true, pointer movement changed blob position even under reduced motion. Separate captures of Linear, Flow, and Conic plus gradient outlines were inspected.",
  sourceBehavior: "The root updates a CSS custom property --gt-gradient every animation frame. The three variant branches create a repeating linear gradient, animated radial-gradient ellipses, or repeating conic gradient. scale controls gradient span; yoyo changes oscillation versus continuous travel. Glow duplicates the text in a blurred, saturated, aria-hidden layer; showBorder adds a masked gradient outline. The actual child text remains in the DOM as normal selectable text.",
  reducedMotion: "prefers-reduced-motion pauses the time/cycle in all four source builds. followPointer's spring remains active and moves the gradient when the pointer is inside; the preference is captured on mount without a change listener.",
  loop: "Continuous 2D gradient animation by default, only while visible and not paused/reduced. IntersectionObserver wakes rendering when visible; pauseOnHover defaults false.",
  evidenceStatus: "verified-source-live-all-four-flavors; three variants, hover pause, follow-pointer, mobile, and reduced-motion states inspected",
  flavorProbe: gradientTextProbe,
};
gradientText.fit = {
  judgment: "limited",
  reason: "This can emphasize one short Flozio-authored word in a section heading using a restrained brand palette, but it is decorative typography and does not explain the sales learning loop, deal signals, or product actions. Keep it as a small heading accent, not the section's main visual or a substitute for a product-specific diagram.",
};
gradientText.searchTags = [
  "visual:animated-gradient-text", "visual:linear-flow-conic-variants", "visual:radial-mesh-gradient-clipped-to-glyphs",
  "visual:optional-gradient-pill-outline", "motion:sliding-gradient-yoyo", "motion:drifting-radial-blobs", "motion:conic-fan-sway",
  "interaction:hover-pause-optional", "interaction:pointer-follow-spring-optional", "accessibility:reduced-motion-freezes-time-cycle",
  "accessibility:pointer-follow-remains-active-under-reduced-motion", "content:short-heading-accent", "fit:limited-to-brand-heading-accent",
];
gradientText.visualEvidence = {
  status: "inspected-official-preview-and-all-three-visual-variants",
  desktop: ".component-lab-cache/react-bits-evidence/gradient-text-official-desktop.png",
  viewport: { width: 1440, height: 1000 },
  variants: [
    { mode: "linear", screenshot: ".component-lab-cache/react-bits-evidence/gradient-text-linear-border.png", description: "Purple-pink text sweep with an animated matching pill outline." },
    { mode: "flow", screenshot: ".component-lab-cache/react-bits-evidence/gradient-text-flow-border.png", description: "Soft colored radial blobs drift under the clipped text and outline." },
    { mode: "conic", screenshot: ".component-lab-cache/react-bits-evidence/gradient-text-conic-border.png", description: "A conic color fan swings through the text with a matching pill outline." },
  ],
  notes: "Live preview sample is Gradient Magic. Colors shown are ReactBits' purple/pink palette; replace with approved Flozio colors and restrained use if selected.",
};
gradientText.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 }, documentWidth: 390,
  variants: gradientTextProbe.map(({ flavor, mobileScreenshot }) => ({ flavor, screenshot: mobileScreenshot, result: "Text-sized span stays within the viewport with no document overflow." })),
};
gradientText.reducedMotionEvidence = {
  status: "verified-all-four-flavors-with-pointer-exception",
  preference: "prefers-reduced-motion: reduce",
  result: "Automatic gradients stop changing; setting followPointer=true still allows a damped pointer response. Preference changes after mount are not observed.",
};
gradientText.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Sampled --gt-gradient over time for Flow, enabled pauseOnHover and sampled while hovered, emulated reduced motion, then enabled followPointer and moved the pointer.",
  result: "All variants showed moving gradient state; hover pause stabilized the gradient string on all builds. Reduced motion froze time-based Flow, while followPointer still moved its radial anchor on all four builds.",
  probe: gradientTextProbe,
};
gradientText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "live default preview and official code-example props", "Linear/Flow/Conic screenshot captures", "four-flavor pause and pointer probes", "390px mobile and reduced-motion tests"],
  props: gradientText.variants[0].propNames,
  viewport: { width: 1200, height: 850 },
  notes: "A decorative headline treatment; code example props use Flow/glow 0.4 while the live customizer opens Linear/glow 0.",
};
gradientText.reviewNotes = [
  "The catalog's code-example props (Flow and glow=0.4) differ from the live demo's initial customizer state (Linear and glow=0); both are official documented states and are recorded separately.",
  "Reduced motion stops the autonomous gradient cycle, but followPointer remains a moving spring response if explicitly enabled. Preference changes after mount are not subscribed to.",
  "The generic flavor harness originally mounted this text component without children. It now uses the official 'Gradient Magic' copy and supports query-string props to exercise documented variants.",
  "The official purple/pink palette and sample words should not be treated as Flozio brand colors or marketing copy.",
];
for (const variant of gradientText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: gradientText.id, mobileViewport: "390x844; no document overflow", reducedMotion: "Time-based motion frozen; optional pointer-follow remains active." };
}

const fallingText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/FallingText");
if (!fallingText || fallingText.variants.length !== 4) throw new Error("FallingText source variants are incomplete in the pinned catalog.");
const fallingTextProbe = fallingText.variants.map((variant) => {
  const key = variant.flavor.toLowerCase();
  return {
    flavor: variant.flavor,
    status: "mounted-and-interacted",
    desktopViewport: "1200x850",
    mobileViewport: "390x844",
    idle: "The official two-line, 12-word sentence stays intact with highlighted words falls/apart in blue.",
    hover: "All 12 word bodies release, move, rotate, collide and settle; selected pieces can be dragged.",
    restore: "After bodies settle and the pointer leaves, the default 2s delay elapses and a staggered spring animation restores the phrase.",
    touch: "Touch hover starts the fall and touch drag moves a released word body.",
    reducedMotion: "Hover-triggered fall is suppressed; phase remains idle.",
    mobileOverflow: "The 326px-wide component stage remains inside 390px; no document overflow.",
    restScreenshot: `.component-lab-cache/react-bits-evidence/falling-text-${key}-rest.png`,
    fallingScreenshot: `.component-lab-cache/react-bits-evidence/falling-text-${key}-falling.png`,
    mobileScreenshot: `.component-lab-cache/react-bits-evidence/falling-text-${key}-mobile.png`,
  };
});
fallingText.reviewStatus = "reviewed";
fallingText.descriptionPlain = "A Matter.js physics interaction that turns words or letters into independent bodies. A trigger releases pieces into gravity, collision and bouncing; people can push or drag them, then the phrase reassembles with a staggered spring after the scene settles.";
fallingText.motion = {
  trigger: "The live default is hover: entering or moving over the root starts the fall. Other modes start on click, once after mount (auto), or when an observed section reaches 30% visibility (scroll; it rearms after leaving while idle). Reduced motion makes fall() return without changing state.",
  observed: "The official sample begins as a two-line sentence with 'falls' and 'apart' highlighted. Hover releases its 12 word bodies in randomized order with a 0.03s stagger; gravity rotates and scatters them into a collision pile. Moving the pointer can push pieces; dragging a released word changes its body position. After all bodies sleep, the pointer leaves and the default 2s restore delay passes, the words spring into their original order over 760ms each with a small stagger. A separate Click/Tiles capture uses rounded word blocks and releases them together.",
  sourceBehavior: "matter-js runs a 120Hz fixed-step engine with four walls, sleeping bodies, configurable gravity/restitution/scatter and collision knock-loose behavior. split='words' or 'letters' sets pieces; variant='text' or 'tiles' changes their presentation. order supports random, sequence, center-out and together. draggable adds a Matter constraint; pointer movement can apply cursorPush. Restore runs only after settling while outside, then cleans up the engine and rearms. The visible phrase remains HTML text spans but user-select is disabled; interaction is pointer-based without keyboard controls.",
  reducedMotion: "When reduced motion is requested at mount, all triggers call a guarded fall() that does nothing; the text stays intact. The preference is captured once without a change listener, so changes after mount do not update the guard.",
  loop: "No autonomous loop while idle. The Matter simulation runs while the phrase is falling; visibility observer suspends/resumes it, and a spring reassembly follows settle+restoreDelay+pointer leave.",
  evidenceStatus: "verified-source-live-all-four-flavors; hover, body drag, restore, touch drag, mobile and reduced-motion checks passed",
  flavorProbe: fallingTextProbe,
};
fallingText.fit = {
  judgment: "reject",
  reason: "This effect makes copy literally fall apart, but it does not map to Flozio's qualification, outreach, deal-risk, coaching, or learning-loop behavior. Its high-energy physics and required interaction read as a novelty demo; avoid it as a core marketing visual or a metaphor for a real workflow without a specific, user-tested narrative.",
};
fallingText.searchTags = [
  "visual:kinetic-typography", "visual:matter-js-word-pile", "visual:word-or-letter-pieces", "visual:rounded-word-tiles-optional",
  "motion:gravity-and-collisions", "motion:staggered-release", "motion:spring-reassembly-after-settle",
  "interaction:hover-click-scroll-or-auto-trigger", "interaction:pointer-push", "interaction:mouse-drag-throw", "interaction:touch-drag",
  "accessibility:reduced-motion-disables-all-fall-triggers", "layout:fixed-height-clipped-physics-stage",
  "dependency:matter-js", "content:short-sentence-or-phrase", "fit:reject-for-flozio-core-visuals",
];
fallingText.visualEvidence = {
  status: "inspected-official-preview-and-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/falling-text-official-desktop-rest.png",
  viewport: { width: 1440, height: 1000 },
  alternate: { screenshot: ".component-lab-cache/react-bits-evidence/falling-text-click-tiles.png", description: "Click trigger releases rounded Tiles variant together; highlighted words retain the accent." },
  notes: "The official phrase breaks into rotated words that tumble and settle inside a fixed preview stage. The sentence and highlight colors are library-demo content, not Flozio product copy.",
};
fallingText.mobileEvidence = {
  status: "inspected-all-four-flavors-and-touch-tested",
  viewport: { width: 390, height: 844 }, documentWidth: 390,
  variants: fallingTextProbe.map(({ flavor, mobileScreenshot }) => ({ flavor, screenshot: mobileScreenshot, result: "326px stage, no document overflow; touch-trigger and released-piece drag verified." })),
};
fallingText.reducedMotionEvidence = {
  status: "verified-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Hover trigger did not enter falling phase in any flavor. Source guard disables all fall triggers; text remains intact. Preference changes after mount are not subscribed to.",
};
fallingText.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Hovered and sampled word transforms, dragged a released body, left and waited for phase reset; tested hover under reduced motion; dispatched mobile touchStart/move/end; separately clicked a together-ordered Tiles variant.",
  result: "All four variants moved and rotated 12 word bodies, changed a released body transform under mouse and touch drag, restored to idle after settle plus the documented 2s delay, and remained intact under reduced motion.",
  probe: fallingTextProbe,
};
fallingText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and four published flavors", "official preview and five presets", "all trigger and split/variant options source review", "four-flavor hover/drag/restore/reduced-motion runtime", "390px mouse/touch mobile checks"],
  props: fallingText.variants[0].propNames,
  dependencies: fallingText.variants[0].dependencies,
  viewport: { width: 1200, height: 850 },
  notes: "Physics typography suited to novelty interactions; it does not represent a specific revenue workflow. Matter.js is an additional dependency.",
};
fallingText.reviewNotes = [
  "The default restore timer starts only after all bodies have settled and the pointer has left; the phrase then uses Web Animations spring easing and staggered delays before cleanup.",
  "Reduced motion prevents the fall rather than providing a reduced-speed version; changing the preference after mount has no effect until remount.",
  "TouchStart/Move produced pointer events that triggered hover and enabled dragging on all four flavors. The pieces use touch-action:none while falling; vertical page scroll can be constrained while a piece is touched.",
  "The Matter.js engine is created only after a fall starts and is cleared after restoration; avoid excessive body counts in longer copy.",
];
for (const variant of fallingText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: fallingText.id, mobileViewport: "390x844; touch-trigger and drag verified; no document overflow", reducedMotion: "Fall suppressed; phrase remains intact." };
}

const textCursor = catalog.items.find((item) => item.id === "reactbits/TextAnimations/TextCursor");
if (!textCursor || textCursor.variants.length !== 4) throw new Error("TextCursor source variants are incomplete in the pinned catalog.");
const textCursorProbe = textCursor.variants.map((variant) => {
  const key = variant.flavor.toLowerCase();
  return {
    flavor: variant.flavor,
    status: "mounted-and-interacted",
    desktopViewport: "1200x850",
    mobileViewport: "390x844",
    stamp: "Mouse travel lays Hello stamps along the sampled path, rotates them with travel direction, then shrinks/fades them out after leaving.",
    chain: "Creates maxPoints copies that follow like a scaled/faded snake.",
    ribbon: "Splits its text into graphemes and places the letters along the sampled path.",
    reducedMotion: "User-directed trail remains; randomFloat and popIn effects are suppressed. Exit fade/removal still runs.",
    touch: "Touch pointermove creates trail stamps in the reduced-motion mobile test.",
    screenshot: `.component-lab-cache/react-bits-evidence/text-cursor-${key}-stamp-final.png`,
    mobileScreenshot: `.component-lab-cache/react-bits-evidence/text-cursor-${key}-mobile-reduced-final.png`,
  };
});
textCursor.reviewStatus = "reviewed";
textCursor.descriptionPlain = "A cursor-trail typography effect with three modes: repeated text stamps along the pointer path, a snake-like chain of copies, or a ribbon that lays individual graphemes along the path. Copies rotate to follow direction, then shrink/fade as the trail retracts.";
textCursor.motion = {
  trigger: "Pointermove or pointerdown starts and extends the trail. Stamp mode emits a copy per spacing interval, caps live copies at maxPoints, optionally keeps them upright, and applies pop-in overshoot and gentle random sway. Chain mode moves a fixed set of copies behind the pointer; Ribbon mode places each grapheme along the path. When movement stops, the cutoff advances at removalInterval and old stamps exit over exitDuration.",
  observed: "The official preview uses 'Hello' stamps, 28px text, 88px spacing, maxPoints=7, followMouseDirection=true, keepUpright=true, randomFloat=true, popIn=true. A horizontal/curved pointer path left rotated copies that grew/faded toward the current cursor; after pointer leave the default 30ms-per-copy retraction cleared the trail. Chain mode rendered 18 arrows as a small following snake; Ribbon rendered 33 individual grapheme spans along a curved path in the inspected example.",
  sourceBehavior: "The component records a smoothed pointer path and cumulative arc length. Stamp copies are positioned at spacing intervals; chain links sample behind the head at equal intervals; ribbon mode measures grapheme widths and places letters with rotation. shrink and fade taper toward the tail; followMouseDirection and keepUpright control orientation; randomFloat adds a wave/sway; popIn adds overshoot. The text layer is aria-hidden and the root is not focusable, so the visual trail provides no screen-reader text or keyboard interaction.",
  reducedMotion: "On mount with reduced motion, randomFloat and popIn are disabled, but pointer movement still creates stamp/chain/ribbon trails and the removal/exit fade continues. The preference is captured once without a change listener. Keep a separate semantic text label in the document if the text is meaningful; otherwise mark the whole decoration hidden from assistive technology.",
  loop: "No continuous idle animation after the path clears. RAF runs while the head is moving, trail remains, or randomFloat keeps stamps/links in motion; pointer leave and retraction eventually stop it.",
  evidenceStatus: "verified-source-live-all-four-flavors; stamps, chain, ribbon, touch, mobile, fade-out, and reduced-motion source/runtime checks recorded",
  flavorProbe: textCursorProbe,
};
textCursor.fit = {
  judgment: "reject",
  reason: "A cursor-text trail can add playful interaction to a dedicated sandbox, but it is decorative and does not explain Flozio's sales learning loop or product behavior. It risks distracting from headings, copy, and calls to action, and its trail text is hidden from assistive technology; do not use it as a core homepage visual.",
};
textCursor.searchTags = [
  "visual:cursor-text-trail", "visual:repeating-text-stamps", "visual:snake-chain-variant", "visual:grapheme-ribbon-variant",
  "motion:pointer-path-follow", "motion:directional-rotation", "motion:shrink-and-fade-tail", "motion:random-float-optional",
  "motion:pop-in-overshoot-optional", "interaction:mouse-pointer", "interaction:touch-pointermove", "content:short-word-or-emoji",
  "accessibility:trail-layer-aria-hidden", "accessibility:no-keyboard-interaction", "accessibility:reduced-motion-disables-float-and-pop-in-only",
  "layout:fixed-bounds-clips-trail", "fit:reject-for-flozio-core-visuals",
];
textCursor.visualEvidence = {
  status: "inspected-official-preview-all-modes-and-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/text-cursor-official-desktop-trail.png",
  viewport: { width: 1440, height: 1000 },
  modes: [
    { name: "stamp", screenshot: ".component-lab-cache/react-bits-evidence/text-cursor-js-css-stamp-final.png", description: "Repeated Hello copies along a curving pointer path." },
    { name: "chain", screenshot: ".component-lab-cache/react-bits-evidence/text-cursor-chain-mode.png", description: "A row of scaled, faded arrows follows as a snake." },
    { name: "ribbon", screenshot: ".component-lab-cache/react-bits-evidence/text-cursor-ribbon-mode.png", description: "Letters from a short phrase lie along the cursor path." },
  ],
  notes: "Official preview uses a dark 460px canvas and white Hello stamps; that library sample is not Flozio UI. Interactive trail uses pointer travel only.",
};
textCursor.mobileEvidence = {
  status: "inspected-all-four-flavors-and-touch-tested",
  viewport: { width: 390, height: 844 }, documentWidth: 390,
  variants: textCursorProbe.map(({ flavor, mobileScreenshot }) => ({ flavor, screenshot: mobileScreenshot, result: "326x400 interaction area, no document overflow; touch pointermove produces stamps." })),
};
textCursor.reducedMotionEvidence = {
  status: "verified-source-and-touch-runtime-all-four-flavors-with-caveat",
  preference: "prefers-reduced-motion: reduce",
  result: "Touch/pointer movement still creates the trail; pop-in and random float are off. Trail retraction and exit fade remain. The preference is not watched for changes after mount.",
};
textCursor.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Sampled and visually inspected Stamp mode after a shaped mouse path; tested touch pointermove under reduced motion at 390px; separately exercised Chain and Ribbon mode overrides.",
  result: "All four CSS/JS/TypeScript variants generate cursor trails and respond to touch pointermove. Stamp trail fades/retracts on idle; Chain yields maxPoints repeated items; Ribbon renders one grapheme per item. Reduced mode suppresses only the ambient random float/pop-in, not the user-directed trail or its exit.",
  probe: textCursorProbe,
};
textCursor.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official three modes/four presets", "mouse trail and fade capture", "chain/ribbon path captures", "390px touch and reduced-motion probes"],
  props: textCursor.variants[0].propNames,
  viewport: { width: 1200, height: 850 },
  notes: "Search this for decorative pointer trails and cursor sandboxes, not for product workflow visualizations. Meaningful text must also exist outside the aria-hidden layer.",
};
textCursor.reviewNotes = [
  "The first controlled sweep sampled too late for a short, default 30ms-per-copy trail and produced a blank TypeScript/CSS screenshot. A subsequent directed pass during the live path produced the same stamps across all four builds; touch was sampled at 35ms so retraction could not clear it before capture.",
  "maxPoints limits live copies, but copies already fading out can remain in the layer briefly, so raw child count can temporarily exceed maxPoints.",
  "Reduced motion leaves direct pointer/touch trails and the exit/fade transition active; it disables only the random sway and pop-in effects.",
  "Generated text spans are inside an aria-hidden layer and cannot be selected or reached by keyboard. Use only as decorative animation alongside a semantic text equivalent, or hide the entire decoration from assistive technology.",
];
for (const variant of textCursor.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: textCursor.id, mobileViewport: "390x844; touch stamps verified; no document overflow", reducedMotion: "User trail remains; random float/pop-in off; exit remains." };
}

const decryptedText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/DecryptedText");
if (!decryptedText || decryptedText.variants.length !== 4) throw new Error("DecryptedText source variants are incomplete in the pinned catalog.");
const decryptedTextProbe = decryptedText.variants.map((variant) => {
  const key = variant.flavor.toLowerCase();
  return {
    flavor: variant.flavor,
    status: "mounted-and-interacted",
    desktopViewport: "1200x850",
    mobileViewport: "390x844",
    effects: {
      scramble: "Letters rapidly swap random glyphs, then settle to the real phrase.",
      flip: "Individual glyphs roll through short perspective/rotateX keyframes before landing with a spring-like easing.",
      fade: "Scrambled characters begin faint and brighten as they resolve.",
    },
    triggers: "View/in-view-hover starts once after crossing 10% visibility; hover starts on pointer enter; click supports once or toggle. With hoverRadius > 0, pointer proximity locally scrambles characters and they cool back to the real text after exit.",
    sequential: "Tested sequential center reveal; source also supports start, end, and shuffled order. Non-sequential mode progressively resolves the full set over maxIterations.",
    reducedMotion: "View/click starts in the resolved state or resolves immediately; animated flip keyframes and pointer-proximity scrambling are skipped. This is a static final-text fallback, rather than a reduced-speed animation.",
    accessibility: "A clipped screen-reader-only copy carries the phrase; the animated visual copy is aria-hidden. Click handling is on a non-focusable span, so an interactive click example needs a keyboard-operable parent control.",
    screenshot: `.component-lab-cache/react-bits-evidence/decrypted-text/${key}-scramble.png`,
    flipScreenshot: `.component-lab-cache/react-bits-evidence/decrypted-text/${key}-flip.png`,
    fadeScreenshot: `.component-lab-cache/react-bits-evidence/decrypted-text/${key}-fade.png`,
    mobileScreenshot: `.component-lab-cache/react-bits-evidence/decrypted-text/${key}-mobile-reduced.png`,
    hoverScreenshot: `.component-lab-cache/react-bits-evidence/decrypted-text/${key}-hover-local.png`,
  };
});
decryptedText.reviewStatus = "reviewed";
decryptedText.descriptionPlain = "A text reveal effect that cycles each character through random glyphs, flips it into place with perspective, or fades a dim scrambled character up to the real letter. It can reveal the whole phrase on view, wait for hover or click, reveal characters in an ordered direction, loop, and locally scramble letters near the pointer.";
decryptedText.motion = {
  trigger: "animateOn supports view, hover, inViewHover, and click. View/inViewHover uses IntersectionObserver at 10% visibility and plays once. Click can reveal once or toggle. Hover with hoverRadius=0 resolves the entire phrase; a positive radius measures each glyph's center and scrambles nearby letters with a smooth distance falloff, then cools them back to the original after the pointer passes. loop re-scrambles after loopDelay and pauses pending cycles while the element is outside the viewport.",
  observed: "The official preview starts with 'Hacking into the mainframe...' mid-reveal, with green scrambled glyphs and white resolved text. All four source builds were exercised with the scramble, flip, and fade effects using a sequential center reveal: each moved from all-scrambled to the fully resolved phrase; flip generated per-character perspective/rotateX animations, fade ramped brightness, and scramble changed the glyph pool. Toggle reversed toward scrambled again. A separate hoverRadius=100 probe changed only nearby glyphs and returned to the exact original phrase after pointer exit in every flavor. At 390px the short sample fits with no document overflow.",
  sourceBehavior: "Characters are split into per-glyph spans, with measured canvas font widths used to horizontally squeeze wider random glyphs into the original character advance. Sequential mode reveals one non-space character per timer step in start/end/center/random order; non-sequential mode progressively scrambles/resolves the set over maxIterations. Scramble can tint glyphs, fade controls their dim level, and flip uses Web Animations API keyframes. The visual glyph layer is aria-hidden while a clipped semantic phrase remains available to assistive technology. The flip effect can create an animation per changed character, so keep phrases short.",
  reducedMotion: "prefers-reduced-motion resolves view/click text immediately, suppresses flip keyframes, and prevents pointer-local scrambling. It does not subscribe to preference changes after mount. The result is static complete text, which is an appropriate motion reduction. Hover-triggered whole-text reveal also resolves immediately through the same startRun guard.",
  loop: "Optional timed cycle: after resolving, wait loopDelay, scramble, then reveal again. View-based loops defer pending work while offscreen; hover can stop its active run on leave. Avoid looping marketing copy because persistent repeated glyph motion competes with reading.",
  evidenceStatus: "verified-official-demo-source-and-all-four-flavors; view/example, hover-radius, click-toggle, scramble/flip/fade, sequential reveal, mobile, and reduced-motion behavior inspected",
  flavorProbe: decryptedTextProbe,
};
decryptedText.fit = {
  judgment: "reject",
  reason: "The hacker-terminal glyph treatment does not match Flozio's established editorial/product-led visual language and draws attention away from the sales message. Consider only as a rare, very short data-reveal accent in an isolated interactive context; never use it for a headline, key explanation, or repeated text, and pair click mode with an accessible control.",
};
decryptedText.searchTags = [
  "visual:character-by-character-text-reveal", "visual:random-glyph-scramble", "visual:3d-letter-flip", "visual:fade-up-glyphs",
  "motion:sequential-glyph-reveal", "motion:directional-order-start-end-center-random", "motion:pointer-local-scramble", "motion:timed-reveal-loop-optional",
  "interaction:viewport-once", "interaction:hover", "interaction:click-once-or-toggle", "interaction:hover-radius-per-glyph",
  "content:short-phrase", "accessibility:semantic-hidden-copy", "accessibility:visual-layer-aria-hidden", "accessibility:click-needs-focusable-wrapper",
  "accessibility:reduced-motion-resolves-static", "constraint:avoid-long-or-important-copy", "fit:reject-for-flozio-core-visuals", "fit:rare-editorial-data-accent-only",
];
decryptedText.visualEvidence = {
  status: "inspected-official-preview-and-each-effect-in-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/official-previews/023-text-animations-decrypted-text-desktop.png",
  viewport: { width: 1440, height: 1000 },
  modes: [
    { name: "scramble", screenshot: ".component-lab-cache/react-bits-evidence/decrypted-text/js-css-scramble.png", description: "Random glyphs resolve into the real phrase, one character at a time." },
    { name: "flip", screenshot: ".component-lab-cache/react-bits-evidence/decrypted-text/js-css-flip.png", description: "Each random glyph rolls in 3D and lands with a spring-like easing." },
    { name: "fade", screenshot: ".component-lab-cache/react-bits-evidence/decrypted-text/js-css-fade.png", description: "Faint scrambled characters brighten into the final text." },
    { name: "hover-radius", screenshot: ".component-lab-cache/react-bits-evidence/decrypted-text/js-css-hover-local.png", description: "Only glyphs near the moving cursor scramble and then cool back to the original phrase." },
  ],
  notes: "Official sample uses a dark demo panel and terminal-green scrambled glyphs; the gray/green treatment and hacker copy are ReactBits demo styling, not a Flozio design precedent.",
};
decryptedText.mobileEvidence = {
  status: "inspected-all-four-flavors-under-reduced-motion",
  viewport: { width: 390, height: 844 }, documentWidth: 390,
  variants: decryptedTextProbe.map(({ flavor, mobileScreenshot }) => ({ flavor, screenshot: mobileScreenshot, result: "Final short sample is centered, legible, and has no document-level horizontal overflow." })),
  notes: "Source binds hover behaviors to mouse events; touch does not provide the proximity-hover reveal. Use view or click for touch-capable activation, with an accessible interactive wrapper when click is used.",
};
decryptedText.reducedMotionEvidence = {
  status: "verified-source-and-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "The phrase resolves immediately to static text; no scrambling or flip animation runs. Pointer-local scramble is skipped. This source check is read at interaction/mount time and does not subscribe to later preference changes.",
};
decryptedText.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Exercised scramble, flip, and fade effects with click-toggle and sequential center reveal; compared hover-radius text before, near, and after a cursor pass; inspected 390px reduced-motion captures.",
  result: "All four variants reached the complete phrase and toggled back toward scrambled text; each effect produced its documented visual treatment. Cursor proximity changed nearby glyphs and pointer exit restored the phrase. Reduced motion rendered a stable final phrase with no page overflow.",
  probe: decryptedTextProbe,
};
decryptedText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official demo and all four presets", "scramble/flip/fade runtime captures", "hover-radius before/near/after comparison", "390px reduced-motion runtime checks"],
  props: decryptedText.variants[0].propNames,
  viewport: { width: 1200, height: 850 },
  notes: "Search as a decorative short-text reveal, not a visual for sales intelligence, customer fit, or the compounding learning loop. For click activation, supply a keyboard-operable wrapper.",
};
decryptedText.reviewNotes = [
  "The initial flavor sweep ran before the flavor harness data was regenerated with the official text prop, producing zero-sized blank records. After regenerating the harness, all four variants mounted the phrase at 207x24 in the official example and the prior empty capture was superseded by the component-specific evidence here.",
  "Official example props and live customizer defaults differ: the catalog code example passes green scrambleColor and sequential reveal, while the customizer starts with no scramble color and exposes Classic, Terminal, Flip, and Loop presets. The review probes cover the documented effect modes directly.",
  "The component's accessible hidden copy contains the full phrase and its visual copy is aria-hidden. Click mode attaches onClick to a non-focusable span; wrap it in a button or other accessible control if it conveys an action.",
  "Hover-radius behavior is mouse-based. On touch layouts, prefer an in-view or click trigger; do not assume proximity scrambling is available on touch.",
];
for (const variant of decryptedText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: decryptedText.id, mobileViewport: "390x844; stable resolved phrase; no document overflow", reducedMotion: "Static fully resolved phrase; interactive scrambling and flip disabled." };
}

const trueFocus = catalog.items.find((item) => item.id === "reactbits/TextAnimations/TrueFocus");
if (!trueFocus || trueFocus.variants.length !== 4) throw new Error("TrueFocus source variants are incomplete in the pinned catalog.");
const trueFocusProbe = trueFocus.variants.map((variant) => {
  const key = variant.flavor.toLowerCase();
  return {
    flavor: variant.flavor,
    status: "mounted-and-interacted",
    desktopViewport: "1200x850",
    mobileViewport: "390x844",
    focusStyles: ["brackets", "box", "underline", "highlight"],
    manualMode: "Hovered the third word in a four-word phrase; its inline blur reduced toward zero and the tracking frame/highlight moved from the first to the third word.",
    automaticMode: "Sequential progression moved the focused word after (animationDuration + pauseBetweenAnimations). The random order chooses a different word from the current one.",
    reducedMotion: "Motion duration becomes 0s but the automatic interval continues to select another word; changes are abrupt rather than static.",
    mobile: "The four-word sample wraps to two centered lines at 390px and has no document-level horizontal overflow.",
    screenshot: `.component-lab-cache/react-bits-evidence/true-focus/${key}-brackets.png`,
    boxScreenshot: `.component-lab-cache/react-bits-evidence/true-focus/${key}-box.png`,
    underlineScreenshot: `.component-lab-cache/react-bits-evidence/true-focus/${key}-underline.png`,
    highlightScreenshot: `.component-lab-cache/react-bits-evidence/true-focus/${key}-highlight.png`,
    mobileScreenshot: `.component-lab-cache/react-bits-evidence/true-focus/${key}-mobile-reduced.png`,
  };
});
trueFocus.reviewStatus = "reviewed";
trueFocus.descriptionPlain = "A word-level focus treatment: one word stays crisp while the others blur or dim, and a bracket frame, full box, underline, or soft highlight tracks the selected word. It can cycle sequentially or randomly, or switch to a word on mouse hover.";
trueFocus.motion = {
  trigger: "With manualMode=false, a timer advances the active word after (animationDuration + pauseBetweenAnimations), sequentially or to a random different word. With manualMode=true, onMouseEnter on a word updates the focused word. A ResizeObserver measures the selected word; Motion animates the brackets/box/underline/highlight to its new measured bounds with smooth easing or a spring. Unfocused text can blur, dim, and the focused word can scale.",
  observed: "The official two-word 'True Focus' preview shows one bold word crisp inside purple corner brackets while the other is blurred. All four variants rendered brackets, full box, underline, and filled highlight. With manualMode enabled, hovering the third of four words changed it from 4px blur to near-clear while the frame moved to it. The automatic mode advances words on its timer. On the 390px phrase, the four words wrap to two centered lines and the focused frame follows the active word without page overflow.",
  sourceBehavior: "The component splits the sentence by the exact separator (space by default) into individual spans; CSS uses flex wrapping with a 1em gap. It measures each word's offset position and size, then positions either four corner strokes, a complete rectangle, a short underline, or an absolute translucent highlight over the selected word. Manual focus is attached only to onMouseEnter; there is no focus or keyboard handler. The frame is aria-hidden, while the words remain ordinary readable text. Motion is a transition of blur/opacity/scale plus a measured Motion layer; `spring` adds an overshoot to the frame.",
  reducedMotion: "Motion's useReducedMotion changes transition duration to 0 seconds and disables the spring. The interval still runs at the original (animationDuration + pauseBetweenAnimations) cadence and continues changing the highlighted word; under reduce this is an abrupt moving focus, not a frozen/static state. Manual mouse hover also continues to move focus. For strict reduced-motion support, set manualMode=true or disable the cycle when reduced motion is active; note that the built-in manual mode remains hover-only and needs a keyboard/touch alternative.",
  loop: "Automatic cycling repeats indefinitely through all words; sequential order wraps to the first word and random order chooses a different index. There is no built-in pause-on-hover in automatic mode. Manual mode changes the index only on mouseenter.",
  evidenceStatus: "verified-official-example-source-and-all-four-flavors; all-focus-styles, manual-hover, automatic-order, responsive-wrap, and reduced-motion interval behavior inspected",
  flavorProbe: trueFocusProbe,
};
trueFocus.fit = {
  judgment: "reject",
  reason: "This is a text-only attention effect with an indefinitely cycling focus, no meaningful representation of Flozio's intelligence or workflow, and hover-only manual control. The reduced-motion path still changes focus abruptly. It is too weak as a section visual and too distracting for important product copy; do not use it as a core Flozio visual.",
};
trueFocus.searchTags = [
  "visual:word-focus-frame", "visual:corner-brackets", "visual:word-outline-box", "visual:word-underline", "visual:highlight-block",
  "motion:blur-unfocused-words", "motion:tracked-frame-glide-or-spring", "motion:automatic-word-cycling", "interaction:hover-word-manual-mode",
  "interaction:sequential-or-random-order", "content:short-phrase-split-by-separator", "layout:flex-wrap-word-items",
  "accessibility:plain-text-remains-readable", "accessibility:frame-aria-hidden", "accessibility:no-keyboard-focus-handler",
  "accessibility:reduced-motion-still-cycles-abruptly", "constraint:manual-mode-needs-touch-and-keyboard-alternative", "fit:reject-for-flozio-core-visuals",
];
trueFocus.visualEvidence = {
  status: "inspected-official-preview-and-all-four-focus-styles-in-each-flavor",
  desktop: ".component-lab-cache/react-bits-evidence/official-previews/024-text-animations-true-focus-desktop.png",
  viewport: { width: 1440, height: 1000 },
  modes: [
    { name: "brackets", screenshot: ".component-lab-cache/react-bits-evidence/true-focus/js-css-brackets.png", description: "Four corner strokes surround the crisp word while adjacent words blur." },
    { name: "box", screenshot: ".component-lab-cache/react-bits-evidence/true-focus/js-css-box.png", description: "A full outline tracks the focused word." },
    { name: "underline", screenshot: ".component-lab-cache/react-bits-evidence/true-focus/js-css-underline.png", description: "A solid bar sits beneath the crisp word." },
    { name: "highlight", screenshot: ".component-lab-cache/react-bits-evidence/true-focus/js-css-highlight.png", description: "A filled color block sits behind the selected word." },
  ],
  notes: "Purple brackets/highlight, blur and sample text are ReactBits example choices, not Flozio product UI. All four visual modes were mounted and captured in the four published code flavors.",
};
trueFocus.mobileEvidence = {
  status: "inspected-all-four-flavors",
  viewport: { width: 390, height: 844 }, documentWidth: 390,
  variants: trueFocusProbe.map(({ flavor, mobileScreenshot }) => ({ flavor, screenshot: mobileScreenshot, result: "Four-word phrase wraps into two centered rows; focus decoration follows the word with no document overflow." })),
};
trueFocus.reducedMotionEvidence = {
  status: "runtime-verified-all-four-flavors-with-persistent-cycle-caveat",
  preference: "prefers-reduced-motion: reduce",
  result: "Transition duration is 0s in all variants, but the timer still changes the selected word after the same cadence. Manual hover also remains active. This is not a static reduced-motion result.",
};
trueFocus.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Hovered the third word with manualMode enabled; captured each of four focus styles; sampled the active word before and after a timer interval at 390px with reduced motion enabled.",
  result: "All four flavors moved the focus on mouseenter and rendered all four frame styles. The mobile phrase wrapped without overflow. With reduced motion, computed transition duration was 0s but the active word advanced after about 0.9s in every flavor.",
  probe: trueFocusProbe,
};
trueFocus.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official presets and source", "manual hover and four focus style captures", "390px reduced-motion interval samples"],
  props: trueFocus.variants[0].propNames,
  viewport: { width: 1200, height: 850 },
  notes: "Search for text-only word spotlight effects. Reject for Flozio's core visuals; its continuing reduced-motion cycle and hover-only manual mode are material constraints.",
};
trueFocus.reviewNotes = [
  "The CSS flavors use .focus-word and .focus-container classes; the Tailwind flavors implement the same visual structure with utility classes and no shared component class. The probe therefore uses direct span roles within the root across flavors.",
  "Reduced motion removes transitions but does not stop the built-in interval. The selected word changes abruptly at the normal cycle cadence; this behavior was verified at 390px across all four variants.",
  "Manual mode has a pointer cursor and onMouseEnter only. Words are spans without tabIndex, role, or keyboard activation. Keep the full phrase as text, and add a separate accessible control model if the focus selection itself must be operable.",
];
for (const variant of trueFocus.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: trueFocus.id, mobileViewport: "390x844; phrase wraps in two rows; no document overflow", reducedMotion: "Transition is 0s but automatic word cycling continues; caveat documented." };
}

const scrollFloat = catalog.items.find((item) => item.id === "reactbits/TextAnimations/ScrollFloat");
if (!scrollFloat || scrollFloat.variants.length !== 4) throw new Error("ScrollFloat source variants are incomplete in the pinned catalog.");
const scrollFloatProbe = scrollFloat.variants.map((variant) => {
  const key = variant.flavor.toLowerCase();
  return {
    flavor: variant.flavor,
    status: "mounted-and-scrolled",
    desktopViewport: "1200x850",
    mobileViewport: "390x844",
    effects: {
      float: "Characters or words emerge from below (or above) a clipped slot, stretched vertically and compressed horizontally, then settle into normal shape.",
      flip: "Pieces roll from a 90-degree 3D rotation around a font-sized perspective drum while opacity resolves.",
      scatter: "Each piece begins at a deterministic offset, rotation and scale, then assembles to its measured position while fading in.",
      blur: "Pieces start enlarged, blurred, offset and transparent, then sharpen and settle.",
      wave: "Pieces stretch and rise in a rolling swell, add a brief rotational sway, then settle and brighten.",
    },
    trigger: "Real scroll of the supplied scrollContainerRef or window drives a GSAP ScrollTrigger timeline; scrub is direct when smoothing=0 or catches up over smoothing seconds. The timeline starts and ends at scrollStart/scrollEnd. A scroll trigger only scrubs between those bounds; there is no automatic replay loop.",
    splitAndOrder: "Verified splitBy chars; source supports words as units. Order supports start/end/center/edges/random, with random order seeded and repeatable. direction up/down reverses entry side; optional fromColor blends to current text color.",
    reducedMotion: "gsap.matchMedia creates no timeline when prefers-reduced-motion is reduce; all text remains visible in its final pose before, during, and after scrolling.",
    screenshot: `.component-lab-cache/react-bits-evidence/scroll-float/${key}-float-mid-scroll.png`,
    flipScreenshot: `.component-lab-cache/react-bits-evidence/scroll-float/${key}-flip-mid-scroll.png`,
    scatterScreenshot: `.component-lab-cache/react-bits-evidence/scroll-float/${key}-scatter-mid-scroll.png`,
    blurScreenshot: `.component-lab-cache/react-bits-evidence/scroll-float/${key}-blur-mid-scroll.png`,
    waveScreenshot: `.component-lab-cache/react-bits-evidence/scroll-float/${key}-wave-mid-scroll.png`,
    mobileScreenshot: `.component-lab-cache/react-bits-evidence/scroll-float/${key}-mobile-reduced.png`,
  };
});
scrollFloat.reviewStatus = "reviewed";
scrollFloat.descriptionPlain = "A scroll-scrubbed text reveal that can animate whole words or individual characters. Five effects bring pieces into place by stretching and lifting them, flipping them in 3D, scattering them together, pulling them from blur, or swelling them in a wave. Scroll position controls the progress, with optional stagger order, direction, easing, smoothing and color shift.";
scrollFloat.motion = {
  trigger: "On mount, GSAP ScrollTrigger ties a timeline to either the page or scrollContainerRef. ScrollStart and scrollEnd define the range. At smoothing=0, the reveal is directly scrubbed by scroll position; a positive smoothing value lets the animation catch up. splitBy chooses characters or words. Each piece receives a deterministic stagger order (start, end, center, edges, or seeded random). direction up/down reverses entry; fromColor blends back to current text color. There is no autonomous loop.",
  observed: "The official demo places 'React Bits' after a long lead-in inside a 400px scroll panel. At scrollTop 0, letters are fully displaced and transparent; as the panel scrolls, they move and resolve. All five effects were sampled at intermediate scroll progress in all four variants: float vertically stretches/slides, flip uses a perspective roll, scatter uses rotated/randomized offsets, blur sharpens an enlarged offset, and wave rises with swell and brief rotation. At scrollTop 550 the phrase is fully visible in the panel and close to its settled state. The mobile reduced-motion example shows the complete 32px heading and no document overflow.",
  sourceBehavior: "Plain string/number children are copied into a clipped screen-reader text node and an aria-hidden visual layer, then split into word wrappers and per-character spans. Non-plain children remain one unsplit animated target and do not receive the duplicate hidden text. The effects all start with opacity 0; float and wave also stretch, flip uses rotateX with perspective/backface hiding, scatter adds seeded x/y/rotation/scale, and blur adds gaussian blur, scale and y offset. wave adds a transient sine-like rotation. FromColor uses a CSS color-mix custom property. The CSS flavor adds .scroll-float-char/.scroll-float-word selectors; Tailwind uses data-char/data-word attributes with utility classes, so instrumentation must select by flavor or shared data roles.",
  reducedMotion: "GSAP matchMedia installs the scroll timeline only for '(prefers-reduced-motion: no-preference)'. With reduce, the visible text is left in its final state and remains unchanged as the panel scrolls. This was verified at 390px in all four variants.",
  loop: "Scroll-position progress is reversible: scrolling back scrubs the timeline toward its initial hidden pose. It does not replay on its own. A custom scrollContainerRef must point to a mounted scrolling element; otherwise the layout effect returns without creating the timeline.",
  evidenceStatus: "verified-official-demo-source-and-all-four-flavors; all-five-effects, panel-scroll-progress, and 390px reduced-motion behavior inspected",
  flavorProbe: scrollFloatProbe,
};
scrollFloat.fit = {
  judgment: "conditional",
  reason: "This can add a restrained entrance to one short section heading using word-level blur or float with a modest stagger, when that reveal reinforces the page's scroll rhythm. It is only a typographic entrance, not a visual explanation of Flozio's sales learning system. Avoid random scatter, large elastic movement, or animating long body copy; reduced motion already has a complete static path.",
};
scrollFloat.searchTags = [
  "visual:scroll-revealed-typography", "visual:staggered-character-or-word-units", "motion:float-stretch-and-settle", "motion:3d-flip-in",
  "motion:seeded-scatter-assemble", "motion:blur-to-sharp", "motion:wave-swell-and-sway", "motion:scroll-scrub-reversible",
  "interaction:window-or-custom-container-scroll", "configurable:split-by-characters-or-words", "configurable:order-start-end-center-edges-random",
  "configurable:direction-up-or-down", "configurable:smoothing-and-color-shift", "accessibility:duplicate-semantic-copy-for-plain-text",
  "accessibility:visual-layer-aria-hidden", "accessibility:reduced-motion-static-final-text", "dependency:gsap-scrolltrigger", "constraint:custom-ref-must-be-mounted",
  "fit:conditional-short-section-heading-only", "fit:not-a-product-workflow-visual",
];
scrollFloat.visualEvidence = {
  status: "inspected-all-five-effects-in-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/official-previews/025-text-animations-scroll-float-desktop.png",
  viewport: { width: 1440, height: 1000 },
  modes: [
    { name: "float", screenshot: ".component-lab-cache/react-bits-evidence/scroll-float/js-css-float-mid-scroll.png", description: "Tall compressed letters rise out of a clipped panel and settle to the baseline." },
    { name: "flip", screenshot: ".component-lab-cache/react-bits-evidence/scroll-float/js-css-flip-mid-scroll.png", description: "Letters rotate from a vertical 3D drum while becoming opaque." },
    { name: "scatter", screenshot: ".component-lab-cache/react-bits-evidence/scroll-float/js-css-scatter-mid-scroll.png", description: "Letters arrive from seeded directions and rotations, then assemble." },
    { name: "blur", screenshot: ".component-lab-cache/react-bits-evidence/scroll-float/js-css-blur-mid-scroll.png", description: "Oversized blurred letters sharpen and move into position." },
    { name: "wave", screenshot: ".component-lab-cache/react-bits-evidence/scroll-float/js-css-wave-mid-scroll.png", description: "Letters stretch into a short vertical wave and settle." },
  ],
  notes: "React Bits sample text and dark scroll panel are demo fixtures, not Flozio product UI. Captures use the official 400px panel, 760px lead-in and default trigger bounds; mid-scroll state is sampled with the whole heading inside the panel.",
};
scrollFloat.mobileEvidence = {
  status: "inspected-all-four-flavors-under-reduced-motion",
  viewport: { width: 390, height: 844 }, documentWidth: 390,
  variants: scrollFloatProbe.map(({ flavor, mobileScreenshot }) => ({ flavor, screenshot: mobileScreenshot, result: "Panel and final phrase visible; no document-level horizontal overflow." })),
};
scrollFloat.reducedMotionEvidence = {
  status: "verified-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "No GSAP scroll timeline is created. Element transforms remain none and opacity remains 1 before and after scrolling; full text remains visible.",
};
scrollFloat.interactionEvidence = {
  status: "verified-all-four-flavors-and-five-effects",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Mounted the official React Bits sample in the matching 400px overflow panel with its published spacers and custom scroller; compared per-character transform, opacity, and color at scrollTop 0 and 550 for each effect; repeated at 390px with reduced motion.",
  result: "All five effects changed transforms and opacity during scroll in each published flavor. The scroll panels contain the overflow and preserve document width. Under reduced motion, the full phrase remains static while the same panel scrolls.",
  probe: scrollFloatProbe,
};
scrollFloat.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official 400px scroll-panel example", "five effect scroll-position captures", "reduced-motion scroll comparison at 390px"],
  props: scrollFloat.variants[0].propNames,
  viewport: { width: 1200, height: 850 },
  notes: "Search as a short heading entrance. It is not a visual model of Flozio's product or learning cycle. For content-rich children, it animates as one target and does not create the duplicate screen-reader string.",
};
scrollFloat.reviewNotes = [
  "The generic flavor capture initially mounted ScrollFloat with no children and recorded a 0px-wide heading. The harness now provides the official 'React Bits' sample inside a bounded 400px custom scroll container with the official lead-in and footer spacing.",
  "The first test scrolled to 400px, where the heading was still below the clipped panel. A coordinate check at scrollTop 0-800 identified scrollTop 550 as the first position where the full oversized sample fits while still showing active transforms. Final captures use scrollTop 550.",
  "CSS flavors query .scroll-float-char/.scroll-float-word; Tailwind flavors use data-char/data-word. Both sets of selectors were exercised, and each of the five effects visibly changed in all four flavors.",
  "The custom harness accepts a `previewText` query override to make word-order tests use a phrase longer than the official two-word sample. This is harness-only and is stripped before props reach the component. Runtime opacity/transform samples confirmed start, end, center, edges, and seeded-random stagger order on a five-word phrase.",
];
for (const variant of scrollFloat.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: scrollFloat.id, mobileViewport: "390x844; full text visible in panel; no document overflow", reducedMotion: "GSAP timeline omitted; phrase stays complete and static through scroll." };
}

const scrollReveal = catalog.items.find((item) => item.id === "reactbits/TextAnimations/ScrollReveal");
if (!scrollReveal || scrollReveal.variants.length !== 4) throw new Error("ScrollReveal source variants are incomplete in the pinned catalog.");
const scrollRevealProbe = scrollReveal.variants.map((variant) => {
  const key = variant.flavor.toLowerCase();
  return {
    flavor: variant.flavor,
    status: "mounted-scrolled-and-reversed",
    desktopViewport: "1200x850",
    mobileViewport: "390x844",
    effects: {
      fade: "Opacity rises from baseOpacity; optional blur clears and a configured highlightColor briefly tints each revealed word or character.",
      rise: "Pieces move upward from under a clipped word mask and fade in with an ease-out curve.",
      flip: "Character or word pieces rotate up from a flat 90-degree perspective position with a controlled back overshoot.",
      scale: "Pieces grow from 0.35 scale with a back overshoot and fade to full opacity.",
    },
    splitModes: "Runtime-tested words and characters; enter-mode line grouping measures wrapped word offsets and reveals a whole rendered line together.",
    scrubMode: "ScrollTrigger drives a short staggered piece sequence plus an independent heading rotation. Scrolling back restores the hidden/faded/blurred starting state in every variant.",
    enterMode: "A one-time onEnter/onLeave reveal; after it has run, scrolling away and back does not replay unless the component remounts.",
    reducedMotion: "GSAP matchMedia skips setup for reduced motion. Text is visible in its final state and remains unchanged while the custom panel scrolls.",
    accessibility: "The H2 carries the complete string in aria-label; its animated visual child is aria-hidden. Content remains readable as a semantic heading while pieces animate.",
    screenshot: `.component-lab-cache/react-bits-evidence/scroll-reveal/${key}-fade-mid-scroll.png`,
    riseScreenshot: `.component-lab-cache/react-bits-evidence/scroll-reveal/${key}-rise-mid-scroll.png`,
    flipScreenshot: `.component-lab-cache/react-bits-evidence/scroll-reveal/${key}-flip-mid-scroll.png`,
    scaleScreenshot: `.component-lab-cache/react-bits-evidence/scroll-reveal/${key}-scale-mid-scroll.png`,
    enterScreenshot: `.component-lab-cache/react-bits-evidence/scroll-reveal/${key}-enter-rise-lines.png`,
    mobileScreenshot: `.component-lab-cache/react-bits-evidence/scroll-reveal/${key}-mobile-reduced.png`,
    highlightScreenshot: `.component-lab-cache/react-bits-evidence/scroll-reveal/${key}-highlight-in-progress.png`,
  };
});
scrollReveal.reviewStatus = "reviewed";
scrollReveal.descriptionPlain = "A scroll-driven text reveal for words, characters, or measured lines. Scrub mode can fade and sharpen pieces as the page moves and reverse them when scrolling back; enter mode reveals once. The pieces can fade, rise from a mask, flip up in 3D, or scale into place, with optional heading tilt, stagger, smoothing, and a brief highlight-color glow.";
scrollReveal.motion = {
  trigger: "GSAP ScrollTrigger drives mode=scrub between the configured wordAnimationEnd and rotationEnd positions. At smoothing=0 it follows scroll directly; a positive smoothing value lets it catch up. Scrolling backward reverses the reveal. mode=enter instead starts one GSAP timeline when its element enters/leaves the threshold and plays it once; scroll away/back does not replay until remount. splitBy supports words, chars, or lines; line mode groups word wrappers by measured offsetTop and remeasures on resize. Each piece is staggered. Effects are fade, rise, flip or scale. `highlightColor` temporarily tints each piece as its progress crosses the center; `baseRotation` tilts the whole heading and settles independently in scrub mode.",
  observed: "The official demo uses a long multi-sentence quote in a 400px scrolling panel. In the local fixture, a 15-word statement split to 15 word pieces for fade/rise/scale and 69 character pieces for flip; all four effects changed opacity and transforms during scroll across all four source builds. Fade moved from 0.1 opacity/4px blur/10px offset to full opacity and clear, rise moved from a clipped vertical lift, flip rotated glyphs through a perspective plane, and scale expanded from 0.35. The one-shot rise-lines preset changed from hidden to fully revealed and stayed revealed after scrolling back. Optional green highlight produced a visible color-mix tint at an intermediate scroll point. At 390px the phrase wraps to five lines, is fully visible inside the panel at scrollTop 520, and does not overflow the document.",
  sourceBehavior: "Plain text children are split into word wrappers and either one piece per word or per-character spans. In lines mode, word wrappers sharing an offsetTop share the same stagger rank; a ResizeObserver recalculates the groups. The H2 receives aria-label with the full string, while the animated visual layer is aria-hidden. With non-plain React children, it keeps the content together and uses no split duplicate. Fade interpolates opacity and optional blur/offset; rise uses cubic ease-out and a clipped wrapper; flip uses perspective rotateX with a bounded back easing; scale grows from 0.35 using back easing. HighlightColor runs a short smooth color-mix glow per piece. Scrub mode also rotates the entire H2 from baseRotation to zero; enter mode rotates it once over at most 1.4s.",
  reducedMotion: "`gsap.matchMedia()` sets up all timelines only for '(prefers-reduced-motion: no-preference)'. With reduce, the words are present in their final pose, with opacity 1, no transform/filter/color overrides, before and after panel scrolling. No enter transition or automatic color glow runs. Verified at 390px for all four variants.",
  loop: "No autonomous loop. Scrub mode is reversible with scroll position. Enter mode has a local `played` guard, so it only runs once until remount; the demo's Refresh control remounts the component to replay it.",
  evidenceStatus: "verified-official-demo-source-and-all-four-flavors; all-effects, scrub-reverse, enter-once/line-grouping, highlight, mobile, and reduced-motion behavior inspected",
  flavorProbe: scrollRevealProbe,
};
scrollReveal.fit = {
  judgment: "conditional",
  reason: "A subtle word-level fade or rise can support one short section statement when the page already has a distinct visual that explains the idea. It does not serve as the visual explanation itself. Avoid per-character flip/scale on long copy, strong heading rotation, or stagger delays that make a complete statement slow to read; the static reduced-motion path is good.",
};
scrollReveal.searchTags = [
  "visual:scroll-revealed-copy", "visual:staggered-words-characters-or-lines", "motion:fade-and-deblur", "motion:masked-rise",
  "motion:3d-character-flip", "motion:scale-with-back-ease", "motion:heading-rotation", "motion:temporary-highlight-color-glow",
  "motion:scrub-and-reverse", "motion:enter-once", "interaction:window-or-custom-scroll-container", "configurable:split-by-words-chars-lines",
  "configurable:stagger-smoothing-blur-offset", "accessibility:heading-aria-label", "accessibility:animated-layer-aria-hidden",
  "accessibility:reduced-motion-static-final-copy", "dependency:gsap-scrolltrigger", "constraint:enter-mode-needs-remount-to-replay",
  "constraint:line-groups-remeasure-on-resize", "fit:conditional-short-supporting-copy", "fit:not-a-product-workflow-visual",
];
scrollReveal.visualEvidence = {
  status: "inspected-all-four-effects-and-enter-line-preset-in-all-four-flavors",
  desktop: ".component-lab-cache/react-bits-evidence/official-previews/026-text-animations-scroll-reveal-desktop.png",
  viewport: { width: 1440, height: 1000 },
  modes: [
    { name: "fade", screenshot: ".component-lab-cache/react-bits-evidence/scroll-reveal/js-css-fade-mid-scroll.png", description: "Words brighten and sharpen as their scroll progress advances." },
    { name: "rise", screenshot: ".component-lab-cache/react-bits-evidence/scroll-reveal/js-css-rise-mid-scroll.png", description: "Words lift from a clipped baseline into view." },
    { name: "flip", screenshot: ".component-lab-cache/react-bits-evidence/scroll-reveal/js-css-flip-mid-scroll.png", description: "Characters flip up from a flat perspective position." },
    { name: "scale", screenshot: ".component-lab-cache/react-bits-evidence/scroll-reveal/js-css-scale-mid-scroll.png", description: "Words grow into place with a brief elastic overshoot." },
    { name: "enter-lines", screenshot: ".component-lab-cache/react-bits-evidence/scroll-reveal/js-css-enter-rise-lines.png", description: "A one-time masked rise reveals all words on each rendered line together." },
    { name: "highlight-color", screenshot: ".component-lab-cache/react-bits-evidence/scroll-reveal/js-css-highlight-in-progress.png", description: "A temporary accent-color tint follows the piece as it is revealed." },
  ],
  notes: "The local panel uses a neutral sample sentence for preview interaction; it describes Flozio's vision rather than a claim about shipped functionality. The long ReactBits sample quote is present only in the vendor docs and is not repeated here.",
};
scrollReveal.mobileEvidence = {
  status: "inspected-all-four-flavors-under-reduced-motion",
  viewport: { width: 390, height: 844 }, documentWidth: 390,
  variants: scrollRevealProbe.map(({ flavor, mobileScreenshot }) => ({ flavor, screenshot: mobileScreenshot, result: "Five-line phrase fits wholly inside the panel at scrollTop 520; no page-level horizontal overflow." })),
};
scrollReveal.reducedMotionEvidence = {
  status: "verified-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "No GSAP word, heading-rotation, or color timeline is installed. At 390px every piece remains fully opaque, untransformed, unblurred and in the text color through panel scrolling.",
};
scrollReveal.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Compared piece opacity/transform/filter at scroll positions 0 and 450 for fade/rise/flip/scale; tested enter-mode rise with line grouping at scrollTop 550 and back at 0; checked a green color highlight at intermediate scroll; repeated static scroll checks at 390px reduced motion.",
  result: "All four effects changed at the scroll threshold in each variant. Scrub returned to 0.1 opacity, 4px blur, and 10px offset when scrolling to zero. The enter preset reached opacity 1 and stayed revealed when scrolled back. Accent color appeared during progress. Reduced-motion text stayed complete and static with the entire phrase inside the mobile scroller.",
  probe: scrollRevealProbe,
};
scrollReveal.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official presets and live source example", "four effect scroll probes", "enter line grouping and no-replay test", "highlight color and reverse-scroll samples", "390px reduced-motion runtime"],
  props: scrollReveal.variants[0].propNames,
  viewport: { width: 1200, height: 850 },
  notes: "Search for restrained scroll-triggered supporting copy. It is text motion only, not a Flozio learning-cycle illustration. For meaningful copy, preserve the semantic H2 and use short lines with reduced motion enabled.",
};
scrollReveal.reviewNotes = [
  "The initial generic harness had no children and recorded an empty 0px heading. It now mounts a 15-word preview sentence in the official 400px custom-scroll panel, with separate previewText support for alternate line/word/character examples.",
  "The first mobile screenshot was taken at scrollTop 450 and clipped the last line at the panel edge. Re-sampling at 520 confirmed all five lines fit inside the panel and document width remains exactly 390px.",
  "CSS flavors use .scroll-reveal-piece/.scroll-reveal-word classes; Tailwind flavors use data-piece/data-word. The probe selects both implementations and confirmed parity across JS and TypeScript.",
  "The enter preset is truly one-shot: after onEnter fires, scrolling out/back leaves the text fully revealed. The preview's Refresh control works by remounting and resetting the local played guard.",
];
for (const variant of scrollReveal.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: scrollReveal.id, mobileViewport: "390x844; full five-line text inside scroller at 520px; no document overflow", reducedMotion: "Static readable heading; GSAP timelines omitted." };
}

const asciiText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/AsciiText");
if (!asciiText || asciiText.variants.length !== 4) throw new Error("ASCIIText source variants are incomplete in the pinned catalog.");
const asciiRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/ascii-text/runtime-results.json"), "utf8"));
const asciiProbe = asciiText.variants.map((variant) => asciiRuntime.find((record) => record.flavor === variant.flavor));
if (asciiProbe.some((record) => !record)) throw new Error("ASCIIText runtime evidence is missing one or more source flavors.");
const asciiMobileProbe = asciiText.variants.map((variant) => asciiRuntime.find((record) => record.flavor === variant.flavor && record.mobileReduced)?.mobileReduced);
if (asciiMobileProbe.some((record) => !record)) throw new Error("ASCIIText mobile runtime evidence is missing one or more source flavors.");
asciiText.reviewStatus = "reviewed";
asciiText.descriptionPlain = "A WebGL2 shader renders a phrase as a colored mosaic of density-coded glyphs. Waves and optional pixel blocks shape the letters; pointer movement tilts the field, shifts its hue and scrambles nearby glyphs, while clicks send a ripple through the canvas. A five-preset demo changes the character set and palette.";
asciiText.motion = {
  trigger: "Continuous requestAnimationFrame rendering while visible; idle waves and tilt run by default. Pointer movement activates tilt, hue shift, and a local scramble field; pointer down starts one of four expanding ripples. An optional 1.4-second decode intro runs on mount unless reduced motion is requested. IntersectionObserver pauses rendering outside the viewport.",
  observed: "At rest the word Hey! appears as small density-ranked glyphs over a dark bounded canvas. The classic palette is bright and multicolor; terminal is subdued green; blocks and mono are gray; binary is cyan. The field slowly undulates. Moving the pointer changes the composition, and a click produces a ring-like glyph disturbance that expands and settles. All four JS/TypeScript and CSS/Tailwind flavors mounted WebGL2 and showed changed captures for idle, pointer, and ripple states.",
  sourceBehavior: "The component draws the phrase and glyph atlas into offscreen 2D textures, then a GLSL ES 3.0 fragment shader performs the glyph lookup and wave, chroma, block, scramble, hue, and ripple effects. ResizeObserver tracks the parent and caps device pixel ratio at 2. When WebGL2 or shader setup fails, a semantic text fallback is shown. Pointer handlers are attached to the container; the canvas is not keyboard interactive.",
  reducedMotion: "The intro is skipped and shader time is held, which removes ambient waves, hue drift, and idle tilt. Pointer tilt/hue/scramble and click ripples remain enabled under prefers-reduced-motion; the canvas still renders every animation frame while visible. Therefore reduced motion freezes ambient movement but does not disable input-triggered motion or the render loop.",
  loop: "Ongoing canvas render loop while the component intersects the viewport; paused when offscreen. Click ripples decay over time. No automatic content changes beyond shader motion.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavorProbe: asciiProbe.map((record, index) => ({ flavor: record.flavor, webgl2: record.webgl.webgl2, idleChanged: record.idleChanged, pointerChanged: record.pointerChanged, clickRippleChanged: record.rippleChanged, rippleSettles: record.rippleSettles, reducedMotionStaticWithoutInput: asciiMobileProbe[index].static, touchTapStillMovesCanvas: asciiMobileProbe[index].tapChanges })),
};
asciiText.fit = {
  judgment: "reject",
  reason: "The default treatment is a dark terminal-like animated wordmark. It adds GPU rendering, character texture, color shifts, and interactive motion without explaining lead fit, research, outreach, deal risk, or the sales learning loop. Its visual language also departs from Flozio's light, restrained editorial style. Keep it out of core marketing sections; reconsider only for a deliberately terminal-themed campaign where the metaphor is the point.",
  evidenceStatus: "manual-visual-and-product-fit-review",
};
asciiText.searchTags = [
  "visual:ascii-glyph-mosaic",
  "visual:webgl2-typography",
  "visual:dark-terminal-treatment",
  "motion:continuous-shader-wave",
  "motion:idle-tilt",
  "interaction:pointer-tilt-hue-scramble",
  "interaction:click-ripple",
  "accessibility:semantic-role-img-label",
  "accessibility:webgl-text-fallback",
  "accessibility:reduced-motion-freezes-ambient-only",
  "constraint:webgl2-required",
  "constraint:high-motion-and-render-cost",
  "constraint:default-text-crops-at-390px",
  "fit:reject-flozio-core-visual",
  "dependency:react-only",
];
asciiText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned ReactBits source and all four published flavors", "official live example and five preset configurations", "desktop idle/pointer/click-ripple captures across all flavors", "390px reduced-motion render and touch tap", "WebGL2 fallback and accessible-name source review"],
  props: asciiText.variants[0].propNames,
  viewport: { desktop: "1200x850; bounded 440px canvas", mobile: "390x844; reduced motion" },
  notes: "Default Hey! text is visibly clipped at both sides of the 324px canvas on mobile. textScale is configurable from 0.1 to 3, but mobile clipping remains the official default example's behavior. Touch tap still triggers a ripple under reduced motion. No dependency beyond React; WebGL2 is required for the shader path.",
};
asciiText.visualEvidence = {
  status: "manual-preview-and-runtime-visual-review-complete",
  officialDesktop: ".component-lab-cache/react-bits-evidence/official-previews/027-text-animations-ascii-text-desktop.png",
  desktopFlavorCaptures: asciiProbe.map((record) => ({ flavor: record.flavor, screenshot: `.component-lab-cache/react-bits-evidence/ascii-text/${record.flavor.toLowerCase()}-pointer.png` })),
  presetCaptures: ["classic", "terminal", "blocks", "binary", "mono"].map((preset) => ({ preset, screenshot: `.component-lab-cache/react-bits-evidence/ascii-text/preset-${preset}.png` })),
  viewport: { width: 1200, height: 850 },
  source: "ReactBits official local documentation and isolated flavor harness; no Flozio product UI.",
};
asciiText.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Waited for WebGL2, sampled frames at rest and after 700ms, moved the pointer across the text, pressed/released, then waited 1.45s; repeated at 390x844 with reduced motion and a touch tap. Captured classic, terminal, blocks, binary, and mono settings.",
  result: "Every flavor showed idle frame change, pointer response, click-ripple change, and post-ripple settling. On mobile/reduced motion, time-only frames were identical but a tap changed the canvas; the default text is clipped at both horizontal edges of the canvas. The document itself remained 390px wide.",
  probe: asciiProbe,
};
asciiText.reducedMotionEvidence = {
  status: "verified-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "The shader is static without input and intro is skipped, but a touch tap still starts a ripple; source retains pointer-driven tilt, hue, and scramble. A visible WebGL canvas continues requestAnimationFrame rendering at a frozen time.",
};
asciiText.mobileEvidence = {
  status: "issue-documented-runtime-all-four-flavors",
  viewport: { width: 390, height: 844 },
  result: "No page-level horizontal overflow and canvas initializes on all variants, but the official Hey! default at textScale=1 exceeds the 324px mobile canvas and is clipped at both sides. The source exposes textScale for responsive tuning.",
  variants: asciiProbe.map((record, index) => ({ flavor: record.flavor, screenshot: `.component-lab-cache/react-bits-evidence/ascii-text/${record.flavor.toLowerCase()}-mobile-reduced.png`, webgl2: true, documentWidth: 390, canvas: asciiMobileProbe[index].canvas, textClipped: true })),
};
asciiText.reviewNotes = [
  "The preview harness bounds the canvas to the official 440px demo region; this prevents the component's absolute-fill canvas from covering the viewport.",
  "All four flavors compiled, mounted, and created an active WebGL2 context at desktop and mobile sizes. The source fallback is visible text with role=img and aria-label when WebGL2/shader initialization fails.",
  "The official demo includes classic, terminal, blocks, binary, and mono settings. The presets change charset, palette, block fill, chroma, hue, and cell size; the loop itself is the same.",
  "Reduced motion is partial: it suppresses time-based motion and intro but does not gate pointer/click input motion and does not stop visible RAF rendering.",
  "The official mobile example clips the default phrase horizontally. Document as an issue; do not count the four flavors as unqualified mobile passes.",
];
for (const variant of asciiText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "issue-documented";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: asciiText.id, mobileViewport: "390x844; WebGL2 initializes but default text clips at both canvas sides; no document overflow", reducedMotion: "Ambient shader is frozen and intro skipped; pointer/touch and click motion remain available." };
}

const scrambledText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/ScrambledText");
if (!scrambledText || scrambledText.variants.length !== 4) throw new Error("ScrambledText source variants are incomplete in the pinned catalog.");
const scrambledRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/scrambled-text/runtime-results.json"), "utf8"));
const scrambledDesktop = scrambledText.variants.map((variant) => scrambledRuntime.find((record) => record.flavor === variant.flavor && !record.mobileReduced));
const scrambledMobile = scrambledText.variants.map((variant) => scrambledRuntime.find((record) => record.flavor === variant.flavor && record.mobileReduced)?.mobileReduced);
if (scrambledDesktop.some((record) => !record) || scrambledMobile.some((record) => !record)) throw new Error("ScrambledText runtime evidence is missing one or more source flavors.");
scrambledText.reviewStatus = "reviewed";
scrambledText.descriptionPlain = "A paragraph decodes from temporary symbols when it first enters the viewport. Nearby pointer movement scrambles individual characters; pointer down sends an outward scramble wave. The effect can instead lift, blur, or magnify nearby letters, with adjustable radius, strength, trail, timing, scramble characters, and color.";
scrambledText.motion = {
  trigger: "On first intersection, the optional intro staggers character decoding once. Pointer movement scrambles glyphs within radius; lift, blur, and magnify instead continuously respond to proximity. Pointer down sends a wave outward unless clickBurst=false. Pointer leave lets physical effects settle; pointer scramble tweens finish on their configured duration. The component measures on mount, font readiness, and ResizeObserver updates.",
  observed: "The official sample is a four-line monospace paragraph. The intro briefly replaces some characters with punctuation before restoring the phrase. Pointer movement changes nearby letters; a click sends a visible scrambled-character burst across the paragraph. Lift raises individual characters, blur softens and fades them, and magnify enlarges/displaces them. All four source flavors changed glyphs on pointer movement and click; the click wave settled afterward.",
  sourceBehavior: "GSAP SplitText wraps the copy into characters and ScrambleTextPlugin updates a separate visible glyph span while a visually hidden semantic copy preserves the original paragraph. The default mode changes glyphs only. Lift, blur, and magnify use per-character pointer-distance falloff and release timing. A wave can affect up to four concurrent pointer-down events; changing effect resets direct per-character transforms. Cleanup disconnects IntersectionObserver and ResizeObserver, cancels RAF callbacks, kills the intro/tweens, and reverts SplitText.",
  reducedMotion: "The viewport intro is skipped. Lift, blur, and magnify geometric response are disabled, and direct pointer movement only triggers scrambling. Click/touch burst scrambling remains active under prefers-reduced-motion. Runtime checks at 390px confirmed tap response with no physical transforms/filters; static semantic text stays intact.",
  loop: "Intro runs once on first viewport entry when enabled. Pointer scramble is a short GSAP tween; pointer proximity effects follow the pointer and release over trail duration; click waves expand and expire. No motion continues when idle after these effects finish.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  flavors: scrambledDesktop.map((record) => ({ flavor: record.flavor, pointerChangedGlyphs: record.pointerChangedGlyphs, clickChangedGlyphs: record.clickChangedGlyphs, rippleSettles: record.rippleSettles, errors: record.errors })),
  physicalModes: ["scramble", "lift", "blur", "magnify"].map((effect) => ({ effect, runtimeTested: true, evidence: `.component-lab-cache/react-bits-evidence/scrambled-text/js-css-${effect}.png` })),
  introEvidence: { earlyToMiddleFrameChanged: true, settledByFollowupSample: true, screenshots: ["intro-early.png", "intro-middle.png", "intro-decoded.png"] },
};
scrambledText.fit = {
  judgment: "conditional",
  reason: "Can add a brief tactile response to one short, already-readable line of supporting copy, especially if the story is about decoding a sales signal. It is not a standalone product visual, learning-loop diagram, or hero treatment. Keep the default effect subtle, preserve semantic copy, and avoid activating it across body copy; the terminal styling and pointer-driven character churn can distract from Flozio's clear, light editorial baseline.",
  evidenceStatus: "manual-visual-and-product-fit-review",
};
scrambledText.searchTags = [
  "visual:character-level-text",
  "visual:monospace-copy",
  "motion:viewport-decode-intro",
  "interaction:pointer-scramble-radius",
  "interaction:pointer-lift-blur-magnify",
  "interaction:click-or-touch-scramble-wave",
  "accessibility:preserved-visually-hidden-semantic-copy",
  "accessibility:reduced-motion-skips-intro-and-physical-motion",
  "accessibility:reduced-motion-still-allows-scramble-input",
  "dependency:gsap-splittext-scrambletextplugin",
  "fit:short-copy-accent-only",
  "constraint:four-line-demo-wraps-on-mobile",
];
scrambledText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official demo copy, controls, presets, and prop table", "pointer and click interaction across all four variants", "lift/blur/magnify visual captures", "reduced-motion 390px touch runtime", "intro frame captures and screen-reader copy inspection"],
  props: scrambledText.variants[0].propNames,
  viewport: { desktop: "1200x850", mobile: "390x844 with reduced motion" },
  notes: "Four distinct modes: scramble changes characters; lift moves them upward; blur also fades and slightly scales; magnify pushes/scales nearby characters. Click burst uses the current mode where motion permits. Use only a short text accent, not as an illustration of product workflows.",
};
scrambledText.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Used the official paragraph with intro disabled for pointer/click checks; moved to a glyph, sampled visible character spans, pressed, and waited for the burst to settle. Repeated in all JS-CSS, JS-Tailwind, TS-CSS, and TS-Tailwind flavors. Separately tested lift, blur, and magnify, then a 390x844 touch tap with reduced motion enabled.",
  result: "All four flavors showed glyph changes under pointer movement and click, and every click wave settled. Lift, blur, and magnify produced per-character visual changes. On mobile/reduced-motion, the touch tap animated the scramble wave while physical transforms and filters stayed absent; no document-level horizontal overflow occurred.",
  variants: scrambledDesktop.map((record, index) => ({ flavor: record.flavor, desktopScreenshot: `.component-lab-cache/react-bits-evidence/scrambled-text/${record.flavor.toLowerCase()}-scramble-interaction.png`, mobileScreenshot: `.component-lab-cache/react-bits-evidence/scrambled-text/${record.flavor.toLowerCase()}-mobile-reduced.png`, mobileResult: scrambledMobile[index] })),
};
scrambledText.reducedMotionEvidence = {
  status: "verified-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "The intro is skipped and physical pointer deformation is absent. Direct character scrambling and click/touch scramble waves remain active. The original full paragraph remains in a visually hidden semantic span; tap animation does not alter that text.",
};
scrambledText.mobileEvidence = {
  status: "verified-runtime-all-four-flavors",
  viewport: { width: 390, height: 844 },
  result: "The official paragraph wraps into multiple short lines. Touch click-burst responds under reduced motion, its semantic text remains intact, and document width is 390px. No layout overflow was found.",
  variants: scrambledDesktop.map((record, index) => ({ flavor: record.flavor, screenshot: `.component-lab-cache/react-bits-evidence/scrambled-text/${record.flavor.toLowerCase()}-mobile-reduced.png`, ...scrambledMobile[index] })),
};
scrambledText.visualEvidence = {
  status: "manual-preview-and-runtime-visual-review-complete",
  officialDesktop: ".component-lab-cache/react-bits-evidence/official-previews/028-text-animations-scrambled-text-desktop.png",
  modeCaptures: ["scramble", "lift", "blur", "magnify"].map((effect) => ({ effect, screenshot: `.component-lab-cache/react-bits-evidence/scrambled-text/js-css-${effect}.png` })),
  introFrames: ["intro-early.png", "intro-middle.png", "intro-decoded.png"].map((name) => `.component-lab-cache/react-bits-evidence/scrambled-text/${name}`),
  viewport: { width: 1200, height: 850 },
  source: "ReactBits official local docs and isolated browser harness; text is the library's own demo copy, not Flozio product UI.",
};
scrambledText.reviewNotes = [
  "The harness injects the exact official sample paragraph. A shared className selector is applied because the Tailwind source variants intentionally omit the CSS flavor's .scrambled-text base class.",
  "The visible letter is nested beside a hidden sizing span; motion applies to the outer character wrapper, while ScrambleTextPlugin changes only the visible child. The hidden paragraph preserves the unmodified semantic copy.",
  "The click burst can look like temporary character noise; it returns to the source letters after its short wave. Turning clickBurst off removes this activation.",
  "Reduced-motion support is partial by design: decorative lift/blur/magnify are suppressed, while direct text scrambling from pointer/touch remains available.",
];
for (const variant of scrambledText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: scrambledText.id, mobileViewport: "390x844; paragraph wraps and tap burst works with no document overflow", reducedMotion: "Intro and physical deformation off; pointer/touch scramble remains, semantic paragraph stays unchanged." };
}

const rotatingText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/RotatingText");
if (!rotatingText || rotatingText.variants.length !== 4) throw new Error("RotatingText source variants are incomplete in the pinned catalog.");
const rotatingRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/rotating-text/runtime-results.json"), "utf8"));
const rotatingAuto = rotatingText.variants.map((variant) => rotatingRuntime.find((record) => record.flavor === variant.flavor && record.auto));
const rotatingMobile = rotatingText.variants.map((variant) => rotatingRuntime.find((record) => record.flavor === variant.flavor && record.mobileReduced)?.mobileReduced);
if (rotatingAuto.some((record) => !record) || rotatingMobile.some((record) => !record)) throw new Error("RotatingText runtime evidence is missing one or more source flavors.");
const rotatingMotion = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/rotating-text/motion-effects.json"), "utf8"));
rotatingText.reviewStatus = "reviewed";
rotatingText.descriptionPlain = "Rotates through a string list on a timer or through an imperative ref, with slide, flip, blur, scale, or drop transitions. Text can split into graphemes, words, lines, or a custom separator; characters or groups can enter in sequence from the first, last, center, a seeded numeric index, or randomized order. An optional colored highlight resizes to fit each phrase.";
rotatingText.motion = {
  trigger: "With auto=true, a timeout advances the active phrase after rotationInterval and resets for each new phrase. pauseOnHover clears the timer while the pointer is over the component. With auto=false, the forwarded ref exposes next, previous, jumpTo, and reset. AnimatePresence mode wait exits the prior phrase before entering the next; mode sync can overlap them.",
  observed: "The official sample rotates React, Bits, Is, and Cool! in a purple resizing highlight. The default effect slides each grapheme up with a spring and a reverse stagger; flip rotates letters around a shallow 3D axis, blur moves and blurs them, scale grows/shrinks them, and drop falls them in with a spring. Direction changes the entry/exit side for all effects except drop. With auto disabled, the ref methods changed from React to Bits, back to React, jumped to Cool!, stopped at the last phrase with loop=false, and reset to React.",
  sourceBehavior: "Uses motion/react AnimatePresence, MotionConfig, and motion values. `Intl.Segmenter` splits grapheme clusters when available, falling back to Array.from. Character mode segments each word into graphemes and preserves spaces; words mode animates word tokens; lines mode splits at newline; any other splitBy string is a delimiter. Stagger order can be first, last, center, random, or numeric. With highlight=true, ResizeObserver measures text and springs the background width to the new phrase; readableText chooses black or white ink from the highlight color. Without highlight, layout animation resizes the outer text span.",
  reducedMotion: "MotionConfig reducedMotion=user suppresses the transform/layout entrance under a reduce preference; a runtime comparison confirmed the arriving word has transform:none and opacity:1 instead of a slide transform. Automatic phrase changes still continue because the timeout logic is independent of the motion preference. Highlight width measurement updates immediately instead of springing when reduce is active. This is not a static-text mode; keep the cadence deliberate and the phrases meaningful.",
  loop: "Timed sequence continues indefinitely when loop=true. At the final index loop=false holds the final phrase. pauseOnHover applies only to automatic timing. The imperative controls remain callable regardless of hover and auto state.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  automaticSequence: rotatingAuto.map((record) => ({ flavor: record.flavor, first: record.auto.first, sampleAt800ms: record.auto.after650ms, advanced: record.auto.changed, errors: record.errors })),
  effectModes: rotatingMotion.map(({ effect, styles }) => ({ effect, sampledIncomingText: styles.text, screenshot: `.component-lab-cache/react-bits-evidence/rotating-text/js-css-${effect}-mid.png` })),
  interactionChecks: {
    pauseOnHover: { pausedWhileHovered: "React after 900ms", resumedAfterLeave: "Bits after 4.7s", verified: true },
    imperativeMethods: rotatingRuntime.find((record) => record.imperativeMethods)?.imperativeMethods,
    highlightWidth: rotatingRuntime.find((record) => record.highlightWidth)?.highlightWidth,
    lineSplitting: rotatingRuntime.find((record) => record.splitByLines)?.splitByLines,
  },
};
rotatingText.fit = {
  judgment: "conditional",
  reason: "Can label a few equally valid short categories when the reader needs to see a controlled set of examples. It does not make a standalone Flozio visual or workflow explanation, and automated headline rotation can hide the core promise or distract from reading. If used, keep the full headline static, put the cycling word in supporting copy, use an intentional short list, and set a calm cadence. The default purple highlight needs a Flozio blue/neutral treatment; long highlighted phrases clip on mobile.",
  evidenceStatus: "manual-visual-and-product-fit-review",
};
rotatingText.searchTags = [
  "visual:rotating-phrase",
  "visual:resizing-highlight",
  "motion:timed-phrase-swap",
  "motion:per-character-stagger",
  "motion:slide-flip-blur-scale-drop",
  "interaction:pause-on-hover",
  "interaction:imperative-next-previous-jump-reset",
  "configurable:grapheme-word-line-custom-splitting",
  "configurable:stagger-first-last-center-random-index",
  "accessibility:screen-reader-text-mirrors-current-phrase",
  "accessibility:visible-motion-layer-aria-hidden",
  "accessibility:reduced-motion-removes-transforms-not-auto-rotation",
  "dependency:motion-react",
  "constraint:highlighted-long-copy-clips-on-mobile",
  "fit:short-supporting-copy-only",
];
rotatingText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official example, five effects, preset controls, and prop table", "automatic advance across each flavor", "manual ref next/previous/jumpTo/reset and loop=false boundary", "pause-on-hover timing", "390px reduced-motion and long-highlight probe", "screen-reader wrapper and reduced-motion comparison"],
  props: rotatingText.variants[0].propNames,
  viewport: { desktop: "1200x850", mobile: "390x844 with reduced motion" },
  notes: "The highlight presets and default purple differ from Flozio's blue palette. Default short demo strings fit mobile; a long highlighted phrase is clipped within the component even though document width remains 390px. Use highlight=false or very short rotating tokens where text length varies substantially.",
};
rotatingText.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Mounted the official React/Bits/Is/Cool! sample in JS-CSS, JS-Tailwind, TS-CSS, and TS-Tailwind; sampled timed changes and 390x844 reduce layouts. In JS-CSS, invoked next, previous, jumpTo(3), next at the loop=false boundary, and reset; checked pause-on-hover for 900ms then resumed after pointer leave. Tested all five motion effects, responsive highlight width, line splitting, and paired normal/reduced slide transitions.",
  result: "All four flavors auto-advanced and fit their official short example within 390px without document overflow. Manual ref methods and loop=false behavior matched their contract; pointer hover held the phrase and leaving resumed the timer. The short-to-long highlight width grew from about 268px to 934px on desktop; at 390px a long highlighted phrase visibly clips inside its overflow-hidden block. Under reduced motion, auto advance continued but the incoming phrase had no transform and was fully opaque.",
  variants: rotatingAuto.map((record, index) => ({ flavor: record.flavor, screenshot: `.component-lab-cache/react-bits-evidence/rotating-text/${record.flavor.toLowerCase()}-auto.png`, mobileScreenshot: `.component-lab-cache/react-bits-evidence/rotating-text/${record.flavor.toLowerCase()}-mobile-reduced.png`, auto: record.auto, mobile: rotatingMobile[index] })),
};
rotatingText.reducedMotionEvidence = {
  status: "verified-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Automatic phrase changes remain scheduled. The motion library suppresses transform/layout entrance for the incoming text while preserving opacity; responsive highlight width updates without a spring. A short `React`/`Bits` comparison showed matrix transforms under no-preference and transform:none/opacity:1 under reduce.",
};
rotatingText.mobileEvidence = {
  status: "verified-runtime-all-four-flavors",
  viewport: { width: 390, height: 844 },
  result: "The official short phrases fit the 326px content wrapper and page width stays at 390px in all four flavors. Long text with highlight=true is intentionally single-line and clipped by overflow:hidden; use short values or disable highlight for variable-length phrases.",
  variants: rotatingMobile.map((record, index) => ({ flavor: rotatingText.variants[index].flavor, screenshot: `.component-lab-cache/react-bits-evidence/rotating-text/${rotatingText.variants[index].flavor.toLowerCase()}-mobile-reduced.png`, ...record })),
  longHighlight: ".component-lab-cache/react-bits-evidence/rotating-text/mobile-long-highlight.png",
};
rotatingText.visualEvidence = {
  status: "manual-preview-and-runtime-visual-review-complete",
  officialDesktop: ".component-lab-cache/react-bits-evidence/official-previews/029-text-animations-rotating-text-desktop.png",
  officialMobile: ".component-lab-cache/react-bits-evidence/official-previews/029-text-animations-rotating-text-mobile-reduced.png",
  effects: ["slide", "flip", "blur", "scale", "drop"].map((effect) => ({ effect, screenshot: `.component-lab-cache/react-bits-evidence/rotating-text/js-css-${effect}-mid.png` })),
  viewport: { width: 1200, height: 850 },
  source: "ReactBits official local docs and isolated source-flavor harness; all rotating strings are library examples.",
};
rotatingText.reviewNotes = [
  "CSS variants expose .text-rotate, .text-rotate-element, and .text-rotate-sr-only. Tailwind variants instead use utility classes and sr-only; the harness adds mainClassName=rotating-audit to keep item-specific probes source-neutral.",
  "The sample's first hidden semantic phrase changed when the timer advanced. The visible Motion layer has aria-hidden=true. The semantic span is not an aria-live region; frequent rotation should not be used to communicate essential copy.",
  "A pause-on-hover sample was held at React for 900ms and advanced to Bits after leaving. In auto mode, choose a long enough interval for the full phrase and its exit/entry effects to settle.",
  "The default mobile sample is short and fits. A 50-character phrase with highlight=true showed only a centered fragment because the highlighted line stays nowrap and its wrapper is overflow-hidden; this is documented as a content-length constraint.",
  "Random stagger creates a new random order when the active text segments change. Grapheme mode uses Intl.Segmenter where available; fallback Array.from does not combine multi-codepoint grapheme clusters.",
];
for (const variant of rotatingText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: rotatingText.id, mobileViewport: "390x844; short official phrases fit; long highlighted phrases are clipped within the component", reducedMotion: "Transforms/layout are suppressed; timer-driven phrase changes continue." };
}

const glitchText = catalog.items.find((item) => item.id === "reactbits/TextAnimations/GlitchText");
if (!glitchText || glitchText.variants.length !== 4) throw new Error("GlitchText source variants are incomplete in the pinned catalog.");
const glitchRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/glitch-text/runtime-results.json"), "utf8"));
const glitchAlways = glitchText.variants.map((variant) => glitchRuntime.find((record) => record.flavor === variant.flavor && record.always));
const glitchMobile = glitchText.variants.map((variant) => glitchRuntime.find((record) => record.flavor === variant.flavor && record.mobileReduced)?.mobileReduced);
const glitchHover = glitchText.variants.map((variant) => glitchRuntime.find((record) => record.flavor === variant.flavor && record.hover)?.hover);
const glitchClick = glitchText.variants.map((variant) => glitchRuntime.find((record) => record.flavor === variant.flavor && record.click)?.click);
const glitchModes = glitchRuntime.filter((record) => record.mode);
if (glitchAlways.some((record) => !record) || glitchMobile.some((record) => !record) || glitchHover.some((record) => !record) || glitchClick.some((record) => !record) || glitchModes.length !== 4) throw new Error("GlitchText runtime evidence is incomplete.");
glitchText.reviewStatus = "reviewed";
glitchText.descriptionPlain = "A text-only distortion renderer with four visual modes: clipped slices jump sideways, RGB layers separate, a scan band moves through the letters, or random glyphs replace characters. It can run continuously, only while hovered, or in a short click/tap burst; speed, intensity, offset, skew, flicker, and shadow colors tune the result.";
glitchText.motion = {
  trigger: "`always` runs while the element intersects the viewport; `hover` starts on pointerenter and resets after pointerleave; `click` begins a burst for burstDuration and then resets. enableOnHover is a hover alias when trigger is not explicitly hover/click. IntersectionObserver pauses animation while offscreen. A click burst accepts touch-generated clicks.",
  observed: "Slices breaks the word into two moving clipped bands with optional colored shadows. RGB offsets full text layers into red/cyan channels. Scan sweeps a displaced band across the phrase with a trailing segment, then returns to plain text between passes. Noise briefly swaps individual letters for random symbols. All modes randomize small bursts; flicker intermittently lowers opacity, and skew applies during a burst event. Trigger and CSS variable changes were verified on all four source flavors.",
  sourceBehavior: "The component writes CSS custom properties from a requestAnimationFrame loop. A pseudo-overlay for noise mode uses `data-glyph` on per-character spans. Other modes render two duplicate text layers clipped/masked by CSS. Each simulation step randomizes event timing, bands, jitter, opacity, and temporary glyph swaps. It uses no animation library. Speed is a refresh-delay multiplier: larger values increase the time between simulation steps. Intensity changes event probability/amplitude; offset controls displacement. Shadow colors affect slice layers and replacement glyphs.",
  reducedMotion: "prefers-reduced-motion is read once when the effect mounts. When true, isActive returns false, pending frames stop, and the style variables/glyphs reset. Runtime screenshots stayed identical over time on all four flavors at 390px. Hover and click triggers do not animate under reduce. A live OS preference change is not observed until the component effect remounts.",
  loop: "Continuous RAF while visible for `always`; active RAF only during hover or click burst for other triggers. The effect returns to normal text when the trigger ends. A short scan band may be between glyph rows in any single frame; sample over time to see its sweep.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  alwaysFlavors: glitchAlways.map((record) => ({ flavor: record.flavor, cssChanged: record.always.cssChanged, frameChanged: record.always.frameChanged, errors: record.errors })),
  hoverFlavors: glitchHover.map((record, index) => ({ flavor: glitchText.variants[index].flavor, activated: record.activated, returnsToRest: record.returnsToRest })),
  clickFlavors: glitchClick.map((record, index) => ({ flavor: glitchText.variants[index].flavor, started: record.started, frameChanges: record.frameChanges })),
  modes: glitchModes.map((record) => ({ mode: record.mode, screenshot: `.component-lab-cache/react-bits-evidence/glitch-text/js-css-mode-${record.mode}.png`, swappedGlyphs: record.swappedGlyphs })),
};
glitchText.fit = {
  judgment: "reject",
  reason: "The red/cyan chromatic split, random slices, symbol replacement, and persistent motion read as a terminal/glitch aesthetic rather than Flozio's light, measured sales-engagement identity. It does not explain lead fit, outreach, deal health, or team learning. Keep it out of the core brand site; an isolated technical campaign would need a clear concept and low-intensity treatment.",
  evidenceStatus: "manual-visual-and-product-fit-review",
};
glitchText.searchTags = [
  "visual:distorted-kinetic-type",
  "visual:sliced-text-rgb-scan-noise-modes",
  "motion:random-glitch-events",
  "motion:continuous-raf-when-visible",
  "interaction:trigger-always-hover-click",
  "interaction:finite-click-burst",
  "interaction:touch-click-burst",
  "configurable:intensity-offset-speed-flicker-skew-shadows",
  "accessibility:reduced-motion-stops-animation",
  "accessibility:noise-mode-hidden-visual-plus-sr-copy",
  "accessibility:slice-layers-aria-hidden",
  "constraint:noise-mode-requires-string-child",
  "constraint:nowrap-long-text-can-overflow",
  "dependency:react-only-css-and-raf",
  "fit:reject-flozio-core-visual",
];
glitchText.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official demo presets and controls", "continuous, hover, and click triggers across all four variants", "five-time sample of scan sweep", "slices/RGB/scan/noise visual captures", "390px reduced-motion runtime and accessibility markup"],
  props: glitchText.variants[0].propNames,
  viewport: { desktop: "1200x850", mobile: "390x844 with reduced motion" },
  notes: "Noise mode only creates per-character replacements for plain string children. For other ReactNode children, the code has no character cells for noise and that mode cannot swap glyphs. Root CSS uses nowrap; long strings can outgrow their container. Cursor remains pointer-styled even for non-interactive always mode.",
};
glitchText.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Checked the official React Bits string in JS-CSS, JS-Tailwind, TS-CSS, and TS-Tailwind. Sampled CSS variables/frame hashes during always/slices, pointerenter/leave for hover, and click for RGB burst, then waited for reset. Repeated reduced-motion 390px samples. In JS-CSS, captured slices, RGB, scan, and noise. For scan, sampled five timed frames to follow one moving sweep through the line.",
  result: "All four flavors changed during always, hover, and click, and returned to rest when hover/burst ended. All reduced-motion mobile captures stayed static at 390px with no document overflow. Slices and RGB displace/color the text layers; scan moves a paired band across the word (a single frame can look plain between passes); noise changed four of nine character cells in one sampled frame and includes a separate screen-reader copy.",
  variants: glitchAlways.map((record, index) => ({ flavor: record.flavor, desktopScreenshot: `.component-lab-cache/react-bits-evidence/glitch-text/${record.flavor.toLowerCase()}-always-slices.png`, mobileScreenshot: `.component-lab-cache/react-bits-evidence/glitch-text/${record.flavor.toLowerCase()}-mobile-reduced.png`, mobile: glitchMobile[index] })),
  scanFrames: [100, 450, 850, 1300, 1800].map((ms) => `.component-lab-cache/react-bits-evidence/glitch-text/scan-${ms}.png`),
};
glitchText.reducedMotionEvidence = {
  status: "verified-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "The component stays at rest, CSS variables remain fixed, and repeated mobile captures match. Its click/hover handlers can update local state, but wake is blocked because isActive is false. The media preference is captured once at effect mount rather than observed for subsequent system changes.",
};
glitchText.mobileEvidence = {
  status: "verified-runtime-all-four-flavors",
  viewport: { width: 390, height: 844 },
  result: "The official React Bits sample at 32px fits within its component box; document width remains 390px. Text is white-space:nowrap, so longer content should be measured against its host rather than expected to wrap.",
  variants: glitchMobile.map((record, index) => ({ flavor: glitchText.variants[index].flavor, screenshot: `.component-lab-cache/react-bits-evidence/glitch-text/${glitchText.variants[index].flavor.toLowerCase()}-mobile-reduced.png`, ...record })),
};
glitchText.visualEvidence = {
  status: "manual-preview-and-runtime-visual-review-complete",
  officialDesktop: ".component-lab-cache/react-bits-evidence/official-previews/030-text-animations-glitch-text-desktop.png",
  modes: ["slices", "rgb", "scan", "noise"].map((mode) => ({ mode, screenshot: `.component-lab-cache/react-bits-evidence/glitch-text/js-css-mode-${mode}.png` })),
  scanSequence: [100, 450, 850, 1300, 1800].map((ms) => `.component-lab-cache/react-bits-evidence/glitch-text/scan-${ms}.png`),
  viewport: { width: 1200, height: 850 },
  source: "ReactBits official local docs and isolated source-flavor harness; sample words are library demo copy.",
};
glitchText.reviewNotes = [
  "The root uses cursor:pointer for every trigger, but it is a div without tabindex, role, or keyboard behavior; it is not a button. Keep it decorative and do not use it as an actionable label.",
  "Modes have distinct implementation paths: slices clip two offset layers; RGB separates layers with channel colors; scan sweeps a moving band and may appear plain in an individual frame between passes; noise randomizes character replacements and requires a string child.",
  "For slices/RGB/scan, the base visual text remains accessible and duplicate slice layers are aria-hidden. Noise marks the character layer aria-hidden and adds a visually hidden semantic string. The default JS CSS and utility flavors use different class names but equivalent runtime behavior.",
  "The requestAnimationFrame loop is gated by intersection visibility and the reduced-motion preference. The preference is read at mount and no matchMedia change listener updates it later.",
];
for (const variant of glitchText.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: glitchText.id, mobileViewport: "390x844; React Bits sample fits with no document overflow", reducedMotion: "RAF is stopped and all mode visuals stay static." };
}

const scrollVelocity = catalog.items.find((item) => item.id === "reactbits/TextAnimations/ScrollVelocity");
if (!scrollVelocity || scrollVelocity.variants.length !== 4) throw new Error("ScrollVelocity source variants are incomplete in the pinned catalog.");
const scrollVelocityRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/scroll-velocity/runtime-results.json"), "utf8"));
const scrollVelocityMobile = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/scroll-velocity-mobile-runtime.json"), "utf8")).variants;
const scrollVelocityInteractions = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/scroll-velocity-interactions.json"), "utf8"));
if (scrollVelocityRuntime.variants.length !== 4 || scrollVelocityMobile.length !== 4 || scrollVelocityInteractions.length !== 4) throw new Error("ScrollVelocity runtime review evidence is incomplete.");
scrollVelocity.reviewStatus = "reviewed";
scrollVelocity.descriptionPlain = "A pair of infinitely repeating text lanes that travel in opposite directions. Scroll speed accelerates or reverses the lanes; optional skew and scale exaggerate the surge. It can pause on hover, accept horizontal pointer/touch dragging with a decaying fling, fade at the edges, and render an outlined alternate row.";
scrollVelocity.motion = {
  trigger: "Both rows travel continuously at a base velocity and opposite directions. ScrollVelocity reads the supplied scroll container (or document scroll), smooths its velocity, and adds acceleration while flipping direction when scroll direction changes. Optional pauseOnHover eases the pace to zero; dragging moves a lane directly and release can start a short inertial fling.",
  observed: "All four flavors showed independent repeating rows. Runtime transforms changed during the base loop and during downward/upward scroll; scroll surge changed skew/scale and reversed the direction response. Pointer hover pause, direct horizontal drag, and release motion were verified in all four flavors. CSS/Tailwind pairs render the same layout and behavior; styling is external CSS in JS-CSS/TS-CSS and utility classes in JS-TW/TS-TW.",
  sourceBehavior: "The component measures the first text copy with ResizeObserver, repeats numCopies spans, and wraps its horizontal motion over one measured copy width. Odd rows invert baseVelocity. useScroll/useVelocity feed a spring and an unclamped velocity mapping (default [0,1000] to [0,5]). Skew and vertical scale are eased from scroll/drag surge. Hover pause eases over about 150ms; fling is capped at +/-5000px/s and decays exponentially with a 420ms time constant. Pointer capture supports horizontal mouse/touch drag while touchAction:pan-y preserves vertical page scrolling. fadeEdges applies a horizontal mask; outlineAlternate applies a text stroke to odd rows; separator and gap alter copy spacing. All repeated copies after the first are aria-hidden.",
  reducedMotion: "useReducedMotion makes the animation-frame callback return before automatic travel, scroll response, skew, scale, or fling updates; all four variants stayed unchanged across repeated 500ms samples under prefers-reduced-motion. Pointer drag still updates the base position directly because pointer handlers are not disabled, but it has no animation-frame fling. At 390px the 104px example text is intentionally clipped within the marquee viewport and the document remains 390px wide. The auto-moving lanes have no built-in keyboard pause control; pauseOnHover is pointer-only.",
  loop: "Continuous requestAnimationFrame updates with no offscreen visibility gate. The first copy is the semantic text; repeated copies are visual-only to assist the loop. With reduced motion the loop freezes at its current wrapped offset, so the visible repeat can be a partial phrase depending on the last position.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  runtime: scrollVelocityRuntime.variants.map((record) => ({ flavor: record.flavor, loopTransforms: record.loop.map((sample) => sample.x), scrollDownTransforms: record.scrollDown.map((sample) => sample.x), scrollUpTransforms: record.scrollUp.map((sample) => sample.x) })),
  interactions: scrollVelocityInteractions,
};
scrollVelocity.fit = {
  judgment: "candidate",
  reason: "Conditional fit for a restrained section transition or a short, factual system-of-action sequence such as qualify -> research -> engage -> learn, paired with explanatory copy. The fast scroll-synchronized marquee is decorative and can compete with reading; it does not explain deal intelligence or the virtuous cycle by itself and must not be presented as Flozio product UI.",
  evidenceStatus: "manual-visual-and-product-fit-review",
};
scrollVelocity.searchTags = [
  "visual:opposed-horizontal-text-marquee",
  "visual:outlined-alternate-row",
  "visual:masked-edge-fade",
  "motion:continuous-scroll-velocity-coupling",
  "motion:direction-reverses-with-scroll",
  "motion:optional-skew-and-scale-surge",
  "interaction:hover-pause-eased",
  "interaction:horizontal-pointer-drag-and-fling",
  "interaction:touch-drag-pan-y",
  "configurable:velocity-mapping-copies-separator-gap",
  "accessibility:reduced-motion-stops-automatic-motion",
  "accessibility:repeated-copies-aria-hidden",
  "accessibility:no-keyboard-pause-control",
  "constraint:nowrap-content-clips-inside-marquee",
  "dependency:motion-react-resizeobserver",
  "fit:candidate-section-transition-or-short-process-line",
];
scrollVelocity.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official two-row example", "scroll-direction and velocity probes", "hover pause and horizontal drag probes in each flavor", "390px reduced-motion captures"],
  props: scrollVelocity.variants[0].propNames,
  viewport: { desktop: "1200x850", mobile: "390x844 with reduced motion" },
  notes: "Use short phrases and size text responsively. The marquee masks its own overflow, so a 104px fixed sample is clipped on mobile without expanding document width. Motion is continuous without an offscreen visibility gate. Hover pause is not an accessible keyboard pause control.",
};
scrollVelocity.visualEvidence = {
  status: "manual-preview-and-runtime-visual-review-complete",
  desktop: scrollVelocity.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/scroll-velocity/${variant.flavor.toLowerCase()}-features.png` })),
  mobile: scrollVelocity.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/scroll-velocity/${variant.flavor.toLowerCase()}-mobile-features-reduced.png` })),
  viewport: { desktop: "1200x850", mobile: "390x844" },
  modes: ["two opposing rows", "separator and gap", "outlineAlternate", "fadeEdges", "scroll acceleration/reversal", "hover pause", "drag and fling"],
  source: "ReactBits pinned local documentation and isolated four-flavor source harness; displayed phrases are library example copy, not Flozio product UI.",
};
scrollVelocity.mobileEvidence = {
  status: "verified-runtime-all-four-flavors",
  viewport: { width: 390, height: 844 },
  result: "Each reduced-motion page stayed at 390px document width. The fixed 104px sample is clipped by the intended marquee mask; no horizontal page overflow occurs. All tracks stayed at the same transform across 500ms samples after the initial state settled.",
  variants: scrollVelocityMobile.map((record, index) => ({ flavor: scrollVelocity.variants[index].flavor, screenshot: `.component-lab-cache/react-bits-evidence/scroll-velocity/${scrollVelocity.variants[index].flavor.toLowerCase()}-mobile-features-reduced.png`, ...record })),
};
scrollVelocity.reducedMotionEvidence = {
  status: "verified-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Automatic loop, scroll coupling, and animated skew/scale are frozen. Direct pointer movement remains wired in source; the inertial RAF fling cannot continue while motion is reduced.",
  samples: scrollVelocityMobile.map((record) => ({ flavor: record.flavor, before: record.before, after500ms: record.after })),
};
scrollVelocity.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Used the bounded scroll panel and official two-row sample. Sampled lane transforms during base motion and after downward/upward scroll changes; hovered actual visible text; dragged horizontally and observed post-release motion. Repeated at 390x844 with reduced motion for every flavor.",
  result: "All four flavors looped, reacted to scroll direction, paused when the pointer entered visible text, and responded to direct horizontal drag. Release fling varied with pointer-event timing. All four reduced-motion tracks remained stationary across the measured interval and had no document-width overflow.",
  scrollTransforms: scrollVelocityRuntime.variants.map((record) => ({ flavor: record.flavor, loop: record.loop.map((sample) => sample.x), down: record.scrollDown.map((sample) => sample.x), up: record.scrollUp.map((sample) => sample.x) })),
  pauseDrag: scrollVelocityInteractions,
};
scrollVelocity.reviewNotes = [
  "The viewport mask intentionally crops moving text at the left and right edges; fixed large copy can look especially oversized on phones even when the page itself does not overflow.",
  "Reduced motion freezes each lane where its wrapped offset currently is; do not rely on the animation to reveal a complete phrase. Keep the semantic message short and understandable without motion.",
  "The built-in pause is pointer hover only. For an auto-moving, user-facing marquee that needs an accessible pause control, add an external keyboard-accessible pause mechanism or choose another visual.",
  "Use the visual only for a short, legible sequence or divider. ScrollVelocity is not a diagram of the learning loop and does not show any Flozio interface.",
];
for (const variant of scrollVelocity.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: scrollVelocity.id, desktop: `.component-lab-cache/react-bits-evidence/scroll-velocity/${variant.flavor.toLowerCase()}-features.png`, mobile: `.component-lab-cache/react-bits-evidence/scroll-velocity/${variant.flavor.toLowerCase()}-mobile-features-reduced.png`, mobileViewport: "390x844; fixed-size marquee is clipped by its own mask; document remains 390px wide", reducedMotion: "Automatic travel and scroll response freeze across repeated samples; direct drag handler remains available." };
}
const variableProximity = catalog.items.find((item) => item.id === "reactbits/TextAnimations/VariableProximity");
if (!variableProximity || variableProximity.variants.length !== 4) throw new Error("VariableProximity source variants are incomplete in the pinned catalog.");
const variableRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/variable-proximity/runtime-results.json"), "utf8"));
const variableWave = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/variable-proximity/wave-results.json"), "utf8"));
const variableReducedPointer = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/variable-proximity/reduced-pointer-results.json"), "utf8"));
if (variableRuntime.variants.length !== 4 || variableRuntime.falloffs.length !== 3 || variableWave.length !== 8 || variableReducedPointer.length !== 4 || variableRuntime.mobile.length !== 4) throw new Error("VariableProximity runtime evidence is incomplete.");
variableProximity.reviewStatus = "reviewed";
variableProximity.descriptionPlain = "Splits a label into individual letters and smoothly changes each letter’s variable-font axes as the pointer approaches. A configurable radius and linear, exponential, or Gaussian falloff shape the response. Optional color blending, scale, lift, and a low-amplitude idle wave add further variation.";
variableProximity.motion = {
  trigger: "Window mousemove and touchmove update a pointer position. Each glyph receives a proximity strength according to its distance and selected falloff; pointer exit/touchend returns glyphs to their from settings. idleWave adds a slow, staggered oscillation only after the pointer has been away for 500ms and the element is visible.",
  observed: "All four flavors changed the targeted glyph from wght 400/opsz 9 to about wght 999/opsz 40 on pointer approach, and returned to baseline after moving away. The sampled linear/exponential/Gaussian curves produced different midpoint weights. With idleWave, all four changed different letters over time; under reduced motion all four remained at baseline. Pointer response remained active under reduced motion in each flavor. The official motion clip shows a local bolding wave following the cursor across the phrase.",
  sourceBehavior: "The component renders each visible grapheme in aria-hidden inline spans and a single visually hidden semantic label. Font axes are parsed from fromFontVariationSettings/toFontVariationSettings and linearly interpolated by proximity. Smoothing uses an exponential easing factor based on smoothing. Optional color-mix in OKLab, scale, and lift interpolate from rest to the target. The idle wave uses a 3.2s spatial phase and a 0.7 peak, activates after 500ms away from any glyph, and is paused when IntersectionObserver says the component is offscreen. A ResizeObserver and document.fonts.ready recalibrate explicit line breaks so per-word spans keep their layout after wrapping. CSS variants import Roboto Flex from Google Fonts; Tailwind variants insert the same external font import inline.",
  reducedMotion: "prefers-reduced-motion is read once when the effect mounts. It disables idleWave only; pointer/touch proximity, smoothing, color changes, and optional lift/scale remain active. A live OS preference change has no matchMedia listener. In the isolated local browser, no Roboto Flex font faces loaded, so the captured local screenshots show fallback glyph shapes even though inline fontVariationSettings changed; the pinned official three-frame demo clip was visually inspected to confirm the actual bold-weight response.",
  loop: "One animation frame is scheduled for input or settling and stops after all letters reach their target. With idleWave enabled, animation continues while the element is visible, including reduced? no: the wave is disabled entirely under reduced motion.",
  evidenceStatus: "verified-source-live-all-four-flavors-with-external-font-availability-noted",
  livePointer: variableRuntime.variants.map((record) => ({ flavor: record.flavor, baseline: record.before[7], near: record.near[7], afterLeavingRadius: record.far[7], distinctNearGlyphSettings: new Set(record.near).size })),
  falloffSamples: variableRuntime.falloffs,
  idleWave: variableWave.map((record) => ({ flavor: record.flavor, reducedMotion: record.reduced, distinctLetterAxisStates: record.distinctAxes })),
  reducedMotionPointer: variableReducedPointer,
};
variableProximity.fit = {
  judgment: "candidate",
  reason: "A restrained, pointer-led emphasis for a short editorial phrase could support an idea like learning from every conversation. It is typographic motion, not an explanation of lead qualification, deal risk, or the learning cycle, so pair it with plain copy and avoid using the effect as the only carrier of meaning. Keep the phrase short and use a variable font that supports the selected axes.",
  evidenceStatus: "manual-official-demo-video-and-product-fit-review",
};
variableProximity.searchTags = [
  "visual:per-letter-variable-type",
  "visual:cursor-proximity-boldness-wave",
  "motion:pointer-distance-mapped-font-axes",
  "motion:optional-idle-wave-after-500ms",
  "motion:exponential-smoothing",
  "interaction:window-mousemove",
  "interaction:touchmove",
  "configurable:linear-exponential-gaussian-falloff",
  "configurable:color-scale-lift-font-axes",
  "accessibility:visible-glyphs-aria-hidden-with-sr-label",
  "accessibility:reduced-motion-disables-idle-wave-only",
  "constraint:requires-variable-font-with-supported-axes",
  "constraint:external-roboto-flex-font-import",
  "constraint:mobile-per-word-wrap-is-measured",
  "dependency:react-raf-resizeobserver-intersectionobserver",
  "fit:candidate-short-editorial-emphasis",
];
variableProximity.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "official example and CSS/utility implementations", "live pointer-axis values and return-to-rest across all four", "all three falloff curves", "idle-wave and reduced-motion samples across all four", "390px wrapping and width checks", "official motion clip sampled at three points"],
  props: ["label", "fromFontVariationSettings", "toFontVariationSettings", "containerRef", "radius", "falloff", "smoothing", "fromColor", "toColor", "scale", "lift", "idleWave", "fontSize", "className", "onClick", "style"],
  viewport: { desktop: "1200x850", mobile: "390x844 with reduced motion" },
  notes: "Local harness did not load the externally imported Roboto Flex face (no FontFace entries or Google font resource in the browser), so local screenshots cannot demonstrate the glyph shape changing. The actual computed axes respond in all variants, and the official video visibly shows the weight wave. Do not claim visual verification from the fallback screenshots alone.",
};
for (const variant of variableProximity.variants) {
  variant.propNames = ["label", "fromFontVariationSettings", "toFontVariationSettings", "containerRef", "radius", "falloff", "smoothing", "fromColor", "toColor", "scale", "lift", "idleWave", "fontSize", "className", "onClick", "style"];
  variant.propDefaults = { label: "''", fromFontVariationSettings: "'wght' 400, 'opsz' 9", toFontVariationSettings: "'wght' 1000, 'opsz' 40", containerRef: "undefined", radius: "50", falloff: "'linear'", smoothing: "0.2", fromColor: "undefined", toColor: "undefined", scale: "1", lift: "0", idleWave: "false", fontSize: "undefined", className: "''", onClick: "undefined", style: "undefined" };
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: variableProximity.id, desktop: `.component-lab-cache/react-bits-evidence/variable-proximity/${variant.flavor.toLowerCase()}-hover.png`, mobile: `.component-lab-cache/react-bits-evidence/variable-proximity/${variant.flavor.toLowerCase()}-mobile-reduced.png`, mobileViewport: "390x844; per-word measured wrapping; no document overflow", reducedMotion: "idleWave is disabled; pointer-linked axes remain interactive in all four variants.", externalFont: "Roboto Flex Google Fonts import unavailable to local preview browser; official video visually inspected and live font-axis styles measured." };
}
variableProximity.visualEvidence = {
  status: "official-video-frames-visually-reviewed; live-axis-motion-verified; local-font-fallback-limitation-documented",
  desktop: variableProximity.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/variable-proximity/${variant.flavor.toLowerCase()}-hover.png` })),
  mobile: variableProximity.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/variable-proximity/${variant.flavor.toLowerCase()}-mobile-reduced.png` })),
  videoFrames: [1, 2, 3].map((n) => `.component-lab-cache/react-bits-evidence/video-atlas/032-variableproximity-frame-${n}.png`),
  viewport: { desktop: "1200x850", mobile: "390x844" },
  source: "ReactBits pinned local source harness plus the pinned official motion demo clip; sample label is library demo copy, not Flozio UI.",
};
variableProximity.mobileEvidence = {
  status: "verified-runtime-all-four-flavors",
  viewport: { width: 390, height: 844 },
  result: "The harness wrapped labels by measured word, inserted explicit line breaks, and remained at 390px document width across all four flavors. The fixed 64px official example wraps into several short lines; use responsive font sizes and concise copy on phones.",
  variants: variableRuntime.mobile,
};
variableProximity.reducedMotionEvidence = {
  status: "verified-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "idleWave stays at baseline in all four variants, while pointer proximity still changes the axes in all four. Reduced motion does not disable cursor/touch response or smooth interpolation. Preference is captured once at effect mount.",
  samples: variableWave.map((record) => ({ flavor: record.flavor, reducedMotion: record.reduced, distinctLetterAxisStates: record.distinctAxes })),
};
variableProximity.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Moved an actual pointer to a measured glyph, sampled baseline/near/far font axes, checked three falloff curves, enabled idleWave, then repeated idle and reduced-motion probes in all four variants; captured official motion frames and checked 390px line layout.",
  result: "Targeted letters reached approximately 99% of the configured axis range; neighboring letters followed their own distance values and all letters returned to rest after moving out of radius. Linear, exponential, and Gaussian midpoint response differed. idleWave produced varied glyph axes only without reduced motion. Reduced-motion pointer response remained active. The official demo frames show the bold area tracking the pointer; local browser screenshots cannot show that visual because external Roboto Flex did not load.",
  variants: variableRuntime.variants.map((record, index) => ({ flavor: variableProximity.variants[index].flavor, baseline: record.before[7], near: record.near[7], afterLeave: record.far[7], mobile: variableRuntime.mobile[index] })),
  falloffs: variableRuntime.falloffs,
  reducedMotionPointer: variableReducedPointer,
};
variableProximity.reviewNotes = [
  "All visible characters are aria-hidden; one sr-only text node contains the full label. The optional onClick prop does not add keyboard focusability or button semantics.",
  "The local CSS/utility source imports Roboto Flex from Google Fonts. Without a successfully loaded variable font, CSS fontVariationSettings values still change but the glyph shape will not. Package or reliably load a suitable variable font before using this visual in production.",
  "prefers-reduced-motion disables only idleWave; interactive pointer/touch changes and smoothing remain. It is read on mount, not monitored for preference changes.",
  "The mobile demo label wraps into multiple lines; the component measures line starts and inserts explicit breaks so each word remains laid out while its letters move.",
];
const countUp = catalog.items.find((item) => item.id === "reactbits/TextAnimations/CountUp");
if (!countUp || countUp.variants.length !== 4) throw new Error("CountUp source variants are incomplete in the pinned catalog.");
const countRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/count-up/runtime-results.json"), "utf8"));
const countDetails = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/count-up/details-results.json"), "utf8"));
if (countRuntime.view.length !== 4 || countRuntime.load.length !== 4 || countRuntime.roll.length !== 4 || countRuntime.reduced.length !== 4 || countDetails.rollReplay.length !== 4 || countDetails.mobile.length !== 4) throw new Error("CountUp runtime review evidence is incomplete.");
countUp.reviewStatus = "reviewed";
countUp.descriptionPlain = "Animates numbers either by interpolating a formatted value or by rolling each digit through an odometer-style column. It can start on load or once in view, replay on pointer hover, count up/down, and use standard or compact notation with easing, delay, prefix/suffix, grouping, and decimals.";
countUp.motion = {
  trigger: "trigger=load starts on mount; trigger=view waits for Motion useInView to intersect once. startWhen can additionally gate the start. `count` interpolates one scalar and rewrites its formatted text; `roll` staggers digit columns, spins through intermediate digits, and adds speed-based vertical blur. replayOnHover restarts count mode from its configured start, while roll mode spins the current digits and returns to the same value.",
  observed: "Across all four flavors, view mode stayed at the from value while the element was below the internal panel fold, then counted to the final value after scrolling into view. Load mode advanced while the component remained offscreen. Both modes reached the correct formatted endpoint. Roll mode visually displays staggered digit columns and blur, then settles cleanly; hover replay changed the digit transforms across all four variants. Under reduced motion, both count and roll finish immediately once their trigger fires.",
  sourceBehavior: "Uses Motion animate on a normalized scalar with linear, easeOut cubic-bezier, exponential, or custom spring easing. `direction=down` swaps the endpoints. Standard format groups digits and preserves configured/derived decimals; compact format shortens at K/M/B/T with magnitude-aware precision. Roll mode constructs digit strips, staggers from the less significant columns, optionally inserts grouping marks and units, and applies an SVG Gaussian blur while rolling. The displayed roll columns are aria-hidden and a visually hidden final value is rendered for assistive technology. onStart/onEnd callbacks wrap both normal and reduced-motion finishes.",
  reducedMotion: "The component checks prefers-reduced-motion when a run begins and calls finish() immediately; the number changes without the count or wheel animation. It does not subscribe to later preference changes. replayOnHover still triggers, but the replay also completes immediately under reduced motion.",
  loop: "One-shot by default. View trigger observes once and does not restart merely because the element leaves/re-enters. Optional hover replay supplies another run; count replays from the configured start and roll replay cycles the current digits back to their same final value.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  viewTrigger: countRuntime.view,
  loadTrigger: countRuntime.load,
  roll: countRuntime.roll.map((record) => ({ flavor: record.flavor, mid: record.mid, final: record.end, accessibleFinal: record.sr })),
  reducedMotion: countRuntime.reduced.map((record) => ({ flavor: record.flavor, final: record.value })),
  rollReplay: countDetails.rollReplay,
};
countUp.fit = {
  judgment: "candidate",
  reason: "Could add emphasis to a real, sourced product or customer outcome when the number itself is already approved for public use. It is not evidence by itself; do not use it to invent Flozio metrics, customer proof, deal lift, or performance claims. Keep a static value equally clear for reduced-motion users and in screenshots.",
  evidenceStatus: "manual-product-fit-review-with-no-unverified-claims",
};
countUp.searchTags = [
  "visual:animated-formatted-number",
  "visual:odometer-per-digit-roll",
  "motion:scalar-count-interpolation",
  "motion:staggered-digit-columns-and-speed-blur",
  "motion:easing-linear-easeout-expo-spring",
  "trigger:view-once-or-load",
  "interaction:pointer-hover-replay",
  "configurable:up-down-delay-duration-startWhen",
  "configurable:standard-compact-prefix-suffix-decimals-separator",
  "accessibility:roll-visual-hidden-with-final-sr-value",
  "accessibility:reduced-motion-finishes-immediately",
  "constraint:long-currency-values-can-clip-at-mobile-width",
  "dependency:motion-react",
  "fit:candidate-only-for-verified-public-numbers",
];
countUp.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "view and load triggers across all four", "count and roll modes", "four easing names and source formatting logic", "hover replay transforms in all four", "reduced-motion completion in all four", "390px mobile display and long-number stress sample"],
  props: countUp.variants[0].propNames,
  viewport: { desktop: "1200x850", mobile: "390x844 with reduced motion" },
  notes: "The official 0→100 style fits on mobile. A deliberately long $1,234,567.89 roll sample clips at the available 390px width and expands the document to 396px in this harness; keep labels concise, size responsively, and recheck long public values. Never treat an animated number as proof of an actual metric.",
};
countUp.visualEvidence = {
  status: "manual-four-flavor-source-runtime-and-visual-review-complete",
  desktop: [".component-lab-cache/react-bits-evidence/count-up/js-css-view-end.png", ".component-lab-cache/react-bits-evidence/count-up/js-css-roll-mid.png", ".component-lab-cache/react-bits-evidence/count-up/js-css-roll-end.png"],
  mobile: ".component-lab-cache/react-bits-evidence/count-up/mobile-roll-reduced.png",
  viewport: { desktop: "1200x850", mobile: "390x844" },
  modes: ["count interpolation", "roll/odometer columns", "easeOut", "spring", "view trigger", "load trigger", "hover replay", "reduced-motion completion"],
  source: "ReactBits pinned local docs and isolated four-flavor source harness; numeric examples are component fixtures, not Flozio claims.",
};
countUp.mobileEvidence = {
  status: "verified-runtime-all-four-flavors-with-long-value-issue-documented",
  viewport: { width: 390, height: 844 },
  result: "The official 0→100 count fits at 390px in all four flavors with no document overflow. A stress case with a long currency total and suffix renders 315px of text inside a narrower host, is visibly clipped, and creates 6px of document overflow; large values need responsive font sizing or a shorter/compact format.",
  officialSample: countDetails.mobile,
  stress: countRuntime.mobile,
};
countUp.reducedMotionEvidence = {
  status: "verified-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "Triggered count and roll states jump to the endpoint immediately in each flavor. The same finish path runs callbacks and updates the accessible final value. Hover replay is also immediate.",
  samples: countRuntime.reduced,
};
countUp.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Mounted view-triggered samples below a bounded scroller fold and load-triggered samples at the same offscreen position. Scrolled the view sample into the panel, captured intermediate/final text, ran roll mode with spring easing and currency marks, then hovered each roll to inspect replay. Repeated reduced-motion roll and 390px count samples.",
  result: "View remained at its start value while offscreen and started once visible; load advanced while offscreen. Count and roll reached the correct endpoint in four variants. Roll screenshots show digit columns, comma, prefix/suffix, and motion blur; reduced motion skips to the final amount. Roll’s visible wheels are aria-hidden and a single screen-reader final value is present. Hover replay changed digit-column transforms across all four.",
  view: countRuntime.view,
  load: countRuntime.load,
  roll: countRuntime.roll,
  rollReplay: countDetails.rollReplay,
};
countUp.reviewNotes = [
  "Use real, approved numbers only. The animation supplies no context about provenance or meaning, so a metric needs adjacent plain-language explanation and evidence.",
  "The long currency stress sample clipped on mobile and expanded the document by 6px; a short 0→100 value fit at 390px. Verify the actual target amount at phone widths.",
  "Hover replay is pointer-only. It does not add keyboard focus or button semantics; do not make hover replay the only way to access a meaningful state.",
  "The roll mode exposes one visually hidden final amount while its visible moving columns are aria-hidden. Reduced motion skips directly to the final state.",
];
for (const variant of countUp.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: countUp.id, desktop: ".component-lab-cache/react-bits-evidence/count-up/js-css-view-end.png; roll midpoint/end captured", mobileViewport: "390x844; short 0→100 sample fits, long currency value is clipped and issue-documented", reducedMotion: "Count and roll finish immediately in all four flavors." };
}
const crystalizedBall = catalog.items.find((item) => item.id === "reactbits/Animations/CrystalizedBall");
if (!crystalizedBall || crystalizedBall.variants.length !== 4) throw new Error("CrystalizedBall source variants are incomplete in the pinned catalog.");
const crystalRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/crystalized-ball/runtime-results.json"), "utf8"));
const crystalTouch = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/crystalized-ball/touch-results.json"), "utf8"));
if (crystalRuntime.variants.length !== 4 || crystalRuntime.mobile.length !== 4 || !crystalRuntime.paused?.ambientStable || !crystalRuntime.paused?.pointerStillAffectsPaused || crystalTouch.length !== 2) throw new Error("CrystalizedBall runtime review evidence is incomplete.");
crystalizedBall.reviewStatus = "reviewed";
crystalizedBall.descriptionPlain = "A WebGL2 orb with a crackling, multi-strand electric rim, luminous haze and flares, and thousands of depth-layered dust particles that circulate inside it. Its eight presets use different colors and rise/fall/drift/orbit particle motion. Pointer movement steers rim heat and dust; a tap/click can kick sparks and a short dust stir.";
crystalizedBall.motion = {
  trigger: "The OGL/WebGL2 renderer runs a continuous requestAnimationFrame loop while its container intersects the viewport. A 2.2-second intro unfolds and charges the rim while revealing the particle field. The rim crackle/flares and particles then move continuously according to speed, dustSpeed, motion, sway, twinkle, and depth. Pointer movement steers rim heat and the dust field; pointerdown adds a brief arc burst and stirs the dust. A ResizeObserver changes the canvas backing size and caps DPR/pixels.",
  observed: "All four source flavors created an aria-hidden WebGL2 canvas and rendered the same plasma orb. Screenshot-frame hashes changed during the idle scene, after pointer movement, and after click in every flavor. On a paused, intro-disabled scene, ambient frames stayed stable but pointer motion still changed the image; interactive:false prevented touch response. A real touch sequence changed the interactive scene, and all four reduced-motion mobile scenes stayed stable across time and pointer/touch input.",
  sourceBehavior: "Eight presets: plasma (pink, 6 strands, 15k dust, rise); aurora (green, 5/15k, rise); nebula (violet, 6/18k, rise); ember (orange, 5/12k, round dust, rise); frost (ice blue, 3/16k, round dust, fall); solar (gold, 6/15k, orbit); eclipse (white, 4/14k, drift); abyss (blue, 5/20k, round dust, orbit). Each preset supplies crackle/flares/glow/sparks/fill/depth/sway/twinkle/haze/dust speed. User props override preset values. Particle count is capped at 40k; rendering caps device pixel ratio at 2 and total pixel budget at 4.5 million. The light theme derives darker ink-like strands from the chosen color with a white-hot core; dark theme emits colored light. OGL maintains a field shader plus particle-state render targets for stirring.",
  reducedMotion: "prefers-reduced-motion is read once when the WebGL effect mounts. It skips the intro, stops ambient time/movement, disables pointer strength and click/touch bursts, and leaves a static fully revealed orb; all four flavors were stable under repeated mobile screenshots and input. A system preference change is not observed until remount.",
  loop: "Continuous RAF while visible and unpaused; the IntersectionObserver stops restarts when the canvas leaves/re-enters the viewport. paused freezes ambient clocks/arcs, but interactive pointer response remains available and can still stir dust or emit a burst. Under reduced motion both ambient motion and pointer response are disabled. When WebGL2 is unavailable the component exits without a fallback canvas, leaving the decorative area empty.",
  evidenceStatus: "verified-source-live-all-four-flavors",
  variants: crystalRuntime.variants.map((record) => ({ flavor: record.flavor, webgl2: record.info.webgl2, canvas: { width: record.info.width, height: record.info.height }, idleFrameChanged: record.idleChanged, pointerFrameChanged: record.pointerChanged, clickFrameChanged: record.clickChanged })),
  mobile: crystalRuntime.mobile,
  paused: crystalRuntime.paused,
  touch: crystalTouch,
};
crystalizedBall.fit = {
  judgment: "reject",
  reason: "The neon energy orb, glowing particles, and sci-fi palette read as a generic AI/technology centerpiece. It does not describe Flozio's actual sales workflow or learning system and risks exactly the generic AI visual language the site guardrails avoid. It also carries a substantial WebGL/GPU cost for a decorative element. Keep it out of the core site unless a specific, original concept makes the orb meaningful and its mobile/performance cost is justified.",
  evidenceStatus: "manual-four-flavor-visual-and-product-fit-review",
};
crystalizedBall.searchTags = [
  "visual:webgl-electric-sphere-and-particle-field",
  "visual:multi-strand-crackling-rim-glow-haze-flares",
  "visual:8-color-motion-presets",
  "motion:continuous-webgl2-particle-field",
  "motion:2.2s-unfold-and-charge-intro",
  "motion:rise-fall-drift-orbit-dust",
  "interaction:pointer-steered-heat-and-dust",
  "interaction:click-touch-arc-burst-and-stir",
  "configurable:color-theme-strands-crackle-fill-particle-count",
  "configurable:glow-flares-sparks-depth-sway-twinkle-haze",
  "accessibility:canvas-aria-hidden-decorative-only",
  "accessibility:reduced-motion-static-and-noninteractive",
  "constraint:webgl2-required-no-fallback",
  "constraint:high-gpu-and-pixel-budget",
  "dependency:ogl-webgl2",
  "fit:reject-generic-ai-orb-for-flozio-core-site",
];
crystalizedBall.candidateTagEvidence = {
  status: "verified",
  derivedFrom: ["pinned source and all four published flavors", "eight source presets and their shader parameters", "live WebGL2 render and screenshot samples", "ambient/pointer/click screenshot diffs across all four", "paused and interactive:false states", "real touch-event sequence", "390px reduced-motion static captures"],
  props: crystalizedBall.variants[0].propNames,
  viewport: { desktop: "1200x850", mobile: "390x844 with reduced motion" },
  notes: "The canvas is decorative and aria-hidden. A WebGL2-less browser gets no fallback. Preset density ranges 12k–20k particles (40k maximum), with a 4.5-million-pixel render budget. Reduced motion disables both ambient and pointer/touch motion. paused only freezes the ambient scene; interactive pointer effects can still run.",
};
crystalizedBall.visualEvidence = {
  status: "manual-four-flavor-source-runtime-and-visual-review-complete",
  desktop: crystalizedBall.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/crystalized-ball/${variant.flavor.toLowerCase()}-desktop-interaction.png` })),
  mobile: crystalizedBall.variants.map((variant) => ({ flavor: variant.flavor, screenshot: `.component-lab-cache/react-bits-evidence/crystalized-ball/${variant.flavor.toLowerCase()}-mobile-reduced.png` })),
  videoFrames: [1, 2, 3].map((n) => `.component-lab-cache/react-bits-evidence/video-atlas/034-crystalizedball-frame-${n}.png`),
  viewport: { desktop: "1200x850", mobile: "390x844" },
  modes: ["plasma default", "continuous rim/dust motion", "pointer response", "click burst", "paused", "reduced-motion static", "touch input"],
  source: "ReactBits pinned local docs and isolated four-flavor OGL harness; illustrative abstract object, not a Flozio interface or generated artwork.",
};
crystalizedBall.mobileEvidence = {
  status: "verified-runtime-all-four-flavors",
  viewport: { width: 390, height: 844 },
  result: "The 324px-wide canvas rendered the orb at phone size in each flavor with no page-width overflow. prefers-reduced-motion left each canvas unchanged over repeated captures and after attempted pointer/touch input.",
  variants: crystalRuntime.mobile,
  touch: crystalTouch,
};
crystalizedBall.reducedMotionEvidence = {
  status: "verified-runtime-all-four-flavors",
  preference: "prefers-reduced-motion: reduce",
  result: "The intro snaps to the fully revealed pose, ambient motion stops, and pointer/touch effects are disabled. All four 390px variants remained stable after input. MatchMedia is read only at mount.",
  samples: crystalRuntime.mobile,
};
crystalizedBall.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Captured the OGL canvas in each JS-CSS, JS-Tailwind, TS-CSS, and TS-Tailwind flavor after the intro, during continued idle frames, with pointer movement, and after click. Also compared a paused scene before/after pointer input and dispatched actual CDP touch events in interactive and noninteractive reduced-motion mobile variants.",
  result: "WebGL2 was available in all variants; all rendered distinct frames over time, responded to pointer movement and click/tap when interactive, and stayed pixel-stable under reduced motion. paused stopped ambient time but did not prevent pointer interaction. interactive:false prevented touch response. The canvas is aria-hidden and supplies no semantic description.",
  variants: crystalRuntime.variants,
  paused: crystalRuntime.paused,
  touch: crystalTouch,
};
crystalizedBall.reviewNotes = [
  "The core visual is a neon orb with a particle field. It is technically polished but generic as an AI metaphor and does not tell a visitor what Flozio does; reject for the Flozio core site.",
  "This visual depends on WebGL2 and substantial GPU work. Browsers without WebGL2 show an empty area; plan another intentional fallback if ever used.",
  "Canvas is aria-hidden and decorative with no accessible text. Any concept it supports needs a separate textual explanation.",
  "paused stops only ambient clocks and arc evolution; pointer input can still stir particles or generate an arc. prefers-reduced-motion disables both ambient and interactive motion.",
];
for (const variant of crystalizedBall.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: crystalizedBall.id, desktop: `.component-lab-cache/react-bits-evidence/crystalized-ball/${variant.flavor.toLowerCase()}-desktop-interaction.png`, mobile: `.component-lab-cache/react-bits-evidence/crystalized-ball/${variant.flavor.toLowerCase()}-mobile-reduced.png`, mobileViewport: "390x844; responsive 324px WebGL2 canvas and no page overflow", reducedMotion: "Static fully revealed orb; ambient and pointer/touch effects disabled." };
}
const electricLogo = catalog.items.find((item) => item.id === "reactbits/Animations/ElectricLogo");
if (!electricLogo || electricLogo.variants.length !== 4) throw new Error("ElectricLogo source variants are incomplete in the pinned catalog.");
const electricRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/electric-logo/runtime-results.json"), "utf8"));
if (electricRuntime.variants.length !== 4 || electricRuntime.variants.some((variant) => variant.errors.length || !variant.idleAnimated || !variant.pointerChanged || !variant.clickChanged || variant.reducedMobile.documentWidth !== 390 || !variant.reducedPointerChanged)) throw new Error("ElectricLogo runtime review evidence is incomplete.");
electricLogo.reviewStatus = "reviewed";
electricLogo.descriptionPlain = "Traces a supplied SVG or transparent image into a glowing, electrical outline. Several noisy lightning filaments ripple along the shape, intermittent arcs leap across its edge, and a cursor locally charges the outline; clicking sends a pulse and arc burst.";
electricLogo.motion = {
  trigger: "OGL renders a WebGL2 canvas continuously while the component intersects the viewport. A 1.4-second reveal brings in the traced shape. Filaments ripple and flicker and edge arcs occur autonomously; pointer movement changes charge near the cursor; pointerdown sends a two-second pulse and spawns three arcs. A ResizeObserver resizes the canvas and caps DPR/pixel budget.",
  observed: "All four JS-CSS, JS-Tailwind, TS-CSS, and TS-Tailwind variants mounted the built-in lightning bolt in WebGL2. Frame hashes changed across idle time, after pointer movement, and after click in each. Each also rendered at 390px with no document overflow and a 324px-wide canvas.",
  reducedMotion: "The source samples prefers-reduced-motion once at mount. It removes flicker and autonomous arc spawning and suppresses click pulses, but continues the RAF loop at 20% speed; pointer-follow charge remains active. This is a slowdown/reduced-effects branch, not a static rendering, and a live preference change after mount is not observed.",
  lifecycle: "IntersectionObserver suspends and restarts RAF rendering when the component leaves or enters view. ResizeObserver handles container changes. Cleanup cancels RAF, removes pointer listeners, disconnects observers, and loses the WebGL context.",
  limitations: "Requires WebGL2; source has no fallback. It loads and CPU-traces the supplied image alpha/color to a distance field; missing or cross-origin-inaccessible images can leave no traced logo. The preview substitutes the component's built-in bolt because the docs prop /logo.svg is absent from the pinned checkout. Its canvas has no role, label, or accessible description. Ambient animation continues under reduced motion, at lower speed. The output is branded logo spectacle, not information about the product.",
  evidenceStatus: "verified-live-four-flavors-desktop-mobile-and-reduced-motion-source-review",
  sourceSignals: electricLogo.variants[0].sourceSignals,
};
electricLogo.fit = {
  judgment: "reject",
  reason: "A bright neon lightning logo does not explain a Flozio workflow, and it would require using the real Flozio logo, which has not been tested here. The effect is brand decoration rather than a visual explanation; it risks generic launch-page energy effects and is not a fit for the current restrained homepage language.",
  evidenceStatus: "manual-visual-and-live-interaction-review",
};
electricLogo.searchTags = [
  "category:animations", "visual:logo-outline-effect", "visual:electric-filaments-and-glow", "visual:webgl-canvas",
  "trigger:continuous-viewport-visible-loop", "trigger:pointer-proximity-charge", "trigger:pointerdown-pulse-and-arcs",
  "accessibility:canvas-has-no-description", "accessibility:reduced-motion-slows-and-removes-effects-not-static",
  "constraint:webgl2-required", "constraint:verify-cross-origin-image-tracing", "flozio:reject-decorative-logo-spectacle",
];
electricLogo.candidateTagEvidence = { status: "manually-reviewed", derivedFrom: ["pinned source and official docs", "official video frames", "four live source flavors", "desktop and 390px reduced-motion browser probes"], propNames: electricLogo.variants[0].propNames, eventNames: electricLogo.variants[0].sourceEventListeners, signals: electricLogo.variants[0].sourceSignals };
electricLogo.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Rendered official source examples in the isolated local harness. Because the official /logo.svg is missing from the pinned checkout, omitted src to invoke the component's built-in bolt. Waited for the shape reveal, compared fresh canvas screenshot hashes across idle frames, moved the pointer over the outline, clicked it, and repeated at a 390x844 CSS viewport with prefers-reduced-motion enabled.",
  result: "All four variants drew a responsive bolt canvas, continued changing at rest, reacted visibly to pointer movement, and changed after click. With reduced motion, autonomous flicker/arcs are removed and the click handler returns before queuing a pulse, while the image remains animated at 20% time speed and still reacts to pointer position. Reduced-motion screenshot deltas continue changing because the underlying time loop is intentionally still active; those deltas cannot be used to attribute a click response. Canvas has no accessibility role or name.",
  variants: electricRuntime.variants,
};
electricLogo.reviewNotes = [
  "This looks like a neon electric logo reveal (the official demo uses ReactBits' atom mark); it is not a Flozio UI preview or an explanation of the learning cycle.",
  "Do not test with or display the actual Flozio mark without an approved visual use case. The missing example asset was replaced only with the source's built-in bolt for this lab fixture.",
  "WebGL2 is mandatory and there is no fallback. Verify image origin/alpha handling, GPU cost, and high-DPI container behavior before adoption.",
  "Reduced motion still animates at one-fifth speed and preserves hover charge. Do not label this static or fully motion-free.",
  "Canvas has no accessible label/description. Pair any future meaningful content with equivalent accessible text.",
];
for (const variant of electricLogo.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: electricLogo.id, desktop: `.component-lab-cache/react-bits-evidence/flavors/035-ElectricLogo-${variant.flavor.toLowerCase()}.png`, mobileViewport: "390x844; 324px WebGL2 canvas, no document overflow", reducedMotion: "Verified: autonomous effects reduced, loop continues at 20%, pointer charge remains, click burst suppressed." };
}
const ditherVeil = catalog.items.find((item) => item.id === "reactbits/Animations/DitherVeil");
if (!ditherVeil || ditherVeil.variants.length !== 4) throw new Error("DitherVeil source variants are incomplete in the pinned catalog.");
const ditherRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/dither-veil/runtime-results.json"), "utf8"));
const ditherTouch = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/dither-veil/cdp-touch-results.json"), "utf8"));
if (ditherRuntime.variants.length !== 4 || ditherTouch.variants.length !== 4 || ditherRuntime.variants.some((variant) => variant.errors.length || !variant.idleStable || !variant.pointerChanged || !variant.clickChanged || !variant.wanderContinues || !variant.reducedWanderStable || variant.mobile.documentWidth !== 390) || ditherTouch.variants.some((variant) => !variant.canvasScreenshotChanged)) throw new Error("DitherVeil runtime review evidence is incomplete.");
ditherVeil.reviewStatus = "reviewed";
ditherVeil.descriptionPlain = "Displays an input image as a coarse monochrome or RGB dithered picture. Pointer movement reveals the original image along a soft, fading trail; clicking sends out a radial reveal pulse. Optional wandering moves the reveal automatically. Pattern choices include Floyd-Steinberg and Atkinson error diffusion, ordered Bayer, blue noise, and engraving-like lines.";
ditherVeil.motion = {
  trigger: "The image first reveals through a roughly 1.1-second ordered spatial intro after it loads. After that the RAF loop sleeps while idle. Pointer enter/move paints a soft reveal mask that follows with easing and fades according to linger; clickBurst adds a 1.2-second radial shockwave. wander continuously moves the reveal when no pointer is over the canvas. IntersectionObserver suspends rendering offscreen; ResizeObserver resizes the canvas and half-resolution trail mask.",
  observed: "All four JS-CSS, JS-Tailwind, TS-CSS, and TS-Tailwind variants render a dithered photo, remain pixel-stable after the intro while untouched, visibly reveal color around pointer movement, show a different radial burst after click, and animate with wander enabled. At 390x844 each produces a 324px-wide canvas with no page overflow. Direct CDP touchstart/move/end generated pointer events and changed the canvas in all four.",
  reducedMotion: "The source checks prefers-reduced-motion once at mount and prevents only the optional wander animation. The image intro, pointer-follow trail, and click burst still animate. The first generic touchscreen.tap comparison was inconsistent; a direct CDP touchstart/move/end was then verified in all four variants. Do not describe this as disabling all component motion.",
  lifecycle: "After a frame, RAF continues only while image intro, pointer hover/trail, wander, click bursts, or linger are active. IntersectionObserver starts/stops it based on visibility; ResizeObserver resizes the backing canvas and mask targets. Source runs CPU-side image resampling and Floyd/Atkinson error diffusion when dimensions or grading props change.",
  limitations: "Requires WebGL2/GLSL 300 support. The canvas has no role, label, or accessible description. The remote Unsplash image in the published example failed to load in the isolated capture; the source requires a loadable image with CORS headers because it reads image pixels. The audit fixture substitutes the bundled /assets/demo/person.webp, not a Flozio product image. Large images or frequent resizing/prop changes can trigger costly CPU pixel loops. Mobile touch-action is pan-y: vertical page scrolling remains available, and explicit touch drags were verified.",
  evidenceStatus: "verified-live-four-flavors-desktop-mobile-touch-and-reduced-motion-source-review",
  sourceSignals: ditherVeil.variants[0].sourceSignals,
};
ditherVeil.fit = {
  judgment: "candidate",
  reason: "Potential only when an actual, approved photo has meaning in the section and the reveal has a clear narrative job, such as gradually bringing a real image into view. The effect alone says nothing about Flozio, can read as a generic scanning/tech wipe, and should not become a standalone visual or be used to imply a fabricated prospect-research interface.",
  evidenceStatus: "manual-visual-and-live-interaction-review",
};
ditherVeil.searchTags = [
  "category:animations", "visual:image-dither-to-full-color", "visual:soft-pointer-reveal-trail", "visual:radial-click-reveal",
  "visual:monochrome-or-rgb-pixel-grid", "pattern:error-diffusion-ordered-noise-or-lines", "trigger:image-load-intro",
  "trigger:pointer-move-reveal", "trigger:pointerdown-radial-burst", "trigger:optional-automatic-wander",
  "accessibility:canvas-has-no-name", "accessibility:reduced-motion-disables-wander-only", "constraint:image-requires-cors-and-pixel-readback",
  "constraint:webgl2-required", "constraint:cpu-cost-on-large-images", "flozio:conditional-real-image-with-narrative-purpose",
];
ditherVeil.candidateTagEvidence = { status: "manually-reviewed", derivedFrom: ["pinned source and official docs", "official video frames", "four live source flavors", "desktop, 390px, reduced-motion, and CDP touch probes"], propNames: ditherVeil.variants[0].propNames, eventNames: ditherVeil.variants[0].sourceEventListeners, signals: ditherVeil.variants[0].sourceSignals };
ditherVeil.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Substituted the example's inaccessible remote image with the ReactBits checkout's bundled /assets/demo/person.webp. Waited for the intro, compared the untouched canvas, moved the mouse over the photo, clicked for a burst, enabled wander, checked reduced-motion wander behavior, and sent CDP touchStart/touchMove/touchEnd sequences in a 390x844 mobile context.",
  result: "All four variants held stable after initial reveal while idle; pointer motion drew a color reveal trail; click added a radial reveal; optional wander moved when enabled. Under reduced motion wander stopped, but initial reveal and direct pointer/touch/click effects remained. All four mobile canvases were 324px wide without page overflow. A Playwright tap-only hash was inconsistent, so mobile touch support is based on the explicit CDP event test, which produced touch pointer events and changed all four canvas captures.",
  variants: ditherRuntime.variants,
  touch: ditherTouch,
};
ditherVeil.reviewNotes = [
  "The raster image is the semantic content; this component only changes how it is revealed. Do not use a generic placeholder or invented prospect image to imply a Flozio workflow.",
  "Remote input images need CORS headers and readable pixels; the published Unsplash example failed to load in the local browser, so this audit uses a bundled library portrait as an explicitly labeled fixture.",
  "Reduced motion stops wander only. The 1.1-second intro, pointer trail, and click shockwave remain animated.",
  "No canvas role/label/description exists. Provide a separate meaningful image and text alternative if the image carries information.",
  "Error diffusion runs on CPU and rescales when image/quality/size settings change; large images and live resizing warrant performance review.",
];
for (const variant of ditherVeil.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: ditherVeil.id, desktop: `.component-lab-cache/react-bits-evidence/dither-veil/${variant.flavor.toLowerCase()}-pointer.png`, click: `.component-lab-cache/react-bits-evidence/dither-veil/${variant.flavor.toLowerCase()}-click.png`, mobileViewport: "390x844; 324px WebGL2 canvas, no document overflow; direct CDP touch start/move/end changed pixels", reducedMotion: "Wander disabled; intro, pointer trail and click burst still animate." };
}
const glowCursor = catalog.items.find((item) => item.id === "reactbits/Animations/GlowCursor");
if (!glowCursor || glowCursor.variants.length !== 4) throw new Error("GlowCursor source variants are incomplete in the pinned catalog.");
const glowRuntime = JSON.parse(await fs.readFile(path.join(root, ".component-lab-cache/react-bits-evidence/glow-cursor/runtime-results.json"), "utf8"));
if (glowRuntime.variants.length !== 4 || glowRuntime.variants.some((variant) => !variant.continuedPointerPathChangesCanvas || !variant.clickBurstChangedCanvas || !variant.settledToBlankAfterInactivity || !variant.reducedMotionPointerPathChangesCanvas || !variant.reducedMotionClickChangesCanvas || !variant.mobileTouchChangesCanvas || variant.mobile.documentWidth !== 390 || variant.canvasAccessibility.ariaHidden !== "true")) throw new Error("GlowCursor runtime review evidence is incomplete.");
glowCursor.reviewStatus = "reviewed";
glowCursor.descriptionPlain = "Draws a soft, glowing, fluid-light stroke along the pointer path inside a container. The emitter eases toward the pointer; a click adds a six-jet burst, and the dye fades out before the canvas clears. It supports configurable color pairs, trail width, linger, bloom, grain, blend mode, simulation quality, and device-pixel-ratio caps.";
glowCursor.motion = {
  trigger: "The WebGL2 canvas wakes on pointermove/down and simulates a velocity/dye field at configurable quality. The first pointer event initializes the emitter without drawing a segment; subsequent movement deposits light with an eased-follow cursor and fluid advection. Pointerdown adds six random radial jets. Dye and bloom decay; after the trail quiets and emitter rests, the component clears the targets and stops RAF. IntersectionObserver and document visibility pause offscreen/hidden work.",
  observed: "All four variants showed changing canvas frames along a continued pointer path, on click burst, and after a touch drag. Canvas returned to blank after the quiet timeout. At 390px, the canvas measured 324px wide with no page overflow. Reduced-motion tests still showed pointer trails and click bursts, but source disables the fluid velocity solver/advection for lower-motion, less-fluid light deposits. The canvas is explicitly aria-hidden; supplied children remain normal DOM content above it.",
  reducedMotion: "prefers-reduced-motion is sampled once on mount. The fluid velocity solve and movement advection are skipped; pointer painting and six-jet click bursts still occur, with the dye fading. The accessibility preference does not make the canvas static or disable input effects.",
  lifecycle: "WebGL2 frame buffers use a simulation/dye grid selected by low/medium/high quality. A ResizeObserver reallocates targets as the container/DPR changes. IntersectionObserver and document.visibilityState stop work when hidden; cleanup disconnects listeners/observers and deletes GL programs, buffers, and render targets.",
  limitations: "Requires WebGL2 plus EXT_color_buffer_float; source returns without rendering when either is unavailable, with no visible fallback. The cursor effect is decorative and the canvas is aria-hidden; it needs no semantic role when used as background only. Global window pointer listeners are scoped geometrically to its container and removed on cleanup. Initial pointer entry positions the emitter; a stationary hover produces no stroke until it moves. High quality allocates larger simulation/dye grids; cap DPR and consider lower quality on mobile. Reduced-motion handling is partial and sampled only once at mount.",
  evidenceStatus: "verified-live-four-flavors-desktop-mobile-touch-and-reduced-motion-source-review",
  sourceSignals: glowCursor.variants[0].sourceSignals,
};
glowCursor.fit = {
  judgment: "reject",
  reason: "A fluid cursor trail can add atmosphere to a dark interactive canvas, but it does not explain Flozio's compounding sales intelligence or a real product workflow. The current site language is bright and information-led; a dark glow layer would be decoration without adding meaning. Do not use it as an integrations map or replace a coherent explanatory visual with it.",
  evidenceStatus: "manual-visual-and-live-interaction-review",
};
glowCursor.searchTags = [
  "category:animations", "visual:fluid-light-cursor-trail", "visual:bloom-and-color-dye", "visual:transparent-canvas-overlay",
  "trigger:pointer-path", "trigger:pointerdown-six-jet-burst", "lifecycle:clears-and-sleeps-after-quiet", "lifecycle:pauses-offscreen-and-hidden",
  "accessibility:decorative-canvas-aria-hidden", "accessibility:reduced-motion-removes-fluid-solver-only", "input:mouse-and-touch-pointer",
  "constraint:webgl2-and-ext-color-buffer-float", "constraint:gpu-quality-and-dpr-budget", "flozio:reject-non-explanatory-decoration",
];
glowCursor.candidateTagEvidence = { status: "manually-reviewed", derivedFrom: ["pinned source and official docs", "official video frames", "four live source flavors", "desktop, reduced-motion, and CDP touch probes"], propNames: glowCursor.variants[0].propNames, eventNames: glowCursor.variants[0].sourceEventListeners, signals: glowCursor.variants[0].sourceSignals };
glowCursor.interactionEvidence = {
  status: "verified-all-four-flavors",
  route: "http://localhost:38475/research/flavor-harness.html",
  input: "Used the official transparent-canvas backdrop and Move and click prompt. Moved into the bounded stage to establish the emitter, moved again to deposit a trail, clicked for six-jet burst, then waited for it to clear. Repeated the path with prefers-reduced-motion and sent CDP touchStart/Move/End on a 390x844 touch viewport.",
  result: "All four variants rendered a stroke after continued movement (the first entry only initializes emitter coordinates), changed the canvas on click, faded back to blank, responded to touch, and had no mobile page overflow. Reduced motion preserved pointer and click effects while source removed the fluid velocity solve/advection. Canvas is aria-hidden.",
  variants: glowRuntime.variants,
};
glowCursor.reviewNotes = [
  "The official demo is an initially blank 500px surface with a short Move and click prompt; trail visibility requires pointer movement, not simply hovering in place.",
  "The effect is decorative and visually subtle in the captured dark surface. It does not represent connections, integrations, or Flozio product behavior.",
  "No graceful visual fallback is supplied without WebGL2 and EXT_color_buffer_float. The component allocates several render targets, so high quality may be expensive on lower-power devices.",
  "Reduced motion is partial: input effects remain active. Only the fluid-flow solver and advection are suppressed.",
];
for (const variant of glowCursor.variants) {
  variant.previewStatus = "passed";
  variant.buildStatus = "passed";
  variant.motionStatus = "passed";
  variant.mobileStatus = "passed";
  variant.reducedMotionStatus = "passed";
  variant.evidence = { ...(variant.evidence ?? {}), reviewedItem: glowCursor.id, desktop: `.component-lab-cache/react-bits-evidence/glow-cursor/${variant.flavor.toLowerCase()}-pointer-confirmed.png`, click: `.component-lab-cache/react-bits-evidence/glow-cursor/${variant.flavor.toLowerCase()}-click-confirmed.png`, mobileViewport: "390x844; 324px canvas; CDP touch drag changed pixels without page overflow", reducedMotion: "Pointer path and click burst remain active; velocity solver/advection are disabled." };
}
catalog.counts.reviewedComponents = catalog.items.filter((item) => item.itemKind === "component" && item.reviewStatus === "reviewed").length;
catalog.counts.reviewedFlavors = catalog.items.reduce((sum, item) => sum + item.variants.filter((variant) => variant.previewStatus === "passed" && variant.buildStatus === "passed" && variant.motionStatus === "passed" && variant.mobileStatus === "passed" && variant.reducedMotionStatus === "passed").length, 0);
await fs.writeFile(file, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Recorded evidence-backed item review(s): ${catalog.counts.reviewedComponents}/${catalog.counts.freeComponentRecords} components; ${catalog.counts.reviewedFlavors}/${catalog.counts.publishedFlavors} flavors.`);
