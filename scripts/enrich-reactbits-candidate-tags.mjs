import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "component-research/reactbits/catalog.json");
const catalog = JSON.parse(await fs.readFile(file, "utf8"));
const included = catalog.items.filter((item) => item.itemKind === "component" && item.availability === "free-public");

function candidateFor(item) {
  const text = `${item.title} ${item.description ?? ""}`.toLowerCase();
  const signals = Object.assign({}, ...item.variants.map((variant) => variant.sourceSignals ?? {}));
  const props = new Set(item.variants.flatMap((variant) => variant.propNames ?? []));
  const events = [...new Set(item.variants.flatMap((variant) => [...(variant.sourceEventHandlers ?? []), ...(variant.sourceEventListeners ?? [])]))];
  const examples = item.officialExampleProps ?? {};
  const tags = new Set([`category:${item.category.toLowerCase().replaceAll(" ", "-")}`]);
  const visual = [
    [/(text|word|letter|type|glyph|ascii)/, "typography"],
    [/(cursor|pointer|hover|proximity)/, "pointer-reactive"],
    [/(particle|star|spark|dust|mesh|fluid|wave|ring|beam|ray|gradient|veil|aurora|plasma|noise|grid)/, "procedural-visual"],
    [/(card|carousel|gallery|slider|stack|masonry|poster)/, "media-or-card-layout"],
    [/(menu|nav|sidebar|dock)/, "navigation-layout"],
    [/(button|toggle|switch|rating|radio|select|input|toast|chip|pill|loader|progress|status|counter)/, "control-or-feedback"],
    [/(list|table|timeline|accordion)/, "structured-content"],
    [/(image|photo|picture|video)/, "image-dependent"],
    [/(scroll|reveal|float|parallax|expand)/, "scroll-storytelling"],
    [/(3d|depth|orbit|sphere|ball|cube|spiral)/, "three-dimensional"],
  ];
  for (const [pattern, tag] of visual) if (pattern.test(text)) tags.add(`visual:${tag}`);
  if (signals.canvasOrWebgl) tags.add("implementation:canvas-or-webgl");
  if (signals.gsap) tags.add("dependency:gsap");
  if (signals.motionLibrary) tags.add("dependency:motion");
  if (signals.cssAnimation || signals.transition || signals.requestAnimationFrame || signals.motionLibrary || signals.gsap) tags.add("motion:animated-source");
  if (signals.pointerEvents || events.some((name) => /pointer|mouse|touch|click|hover|drag|wheel/i.test(name))) tags.add("trigger:pointer-or-pointer-like (source signal)");
  if (signals.viewportObserver || /scroll|viewport|view/i.test(text)) tags.add("trigger:viewport-or-scroll-candidate");
  if (signals.timer || /auto|loop|rotate|cycle|marquee|continuous|infinite/i.test(text)) tags.add("trigger:time-or-continuous-candidate");
  if (signals.reducedMotionCheck) tags.add("accessibility:reduced-motion-branch-present");
  if (signals.canvasOrWebgl) tags.add("constraint:inspect-mobile-performance");
  if (signals.pointerEvents && !/touch|pointer/i.test(events.join(" "))) tags.add("constraint:verify-touch-fallback");
  if (props.size) tags.add("configurable:documented-props");
  for (const key of ["trigger", "animateOn", "triggerMode"]) if (examples[key] !== undefined) tags.add(`trigger:example-${key.toLowerCase()}=${String(examples[key]).toLowerCase().replace(/[^a-z0-9-]/g, "-")}`);
  if (examples.draggable === true) tags.add("trigger:drag-enabled-by-example");
  if (examples.pauseOnHover === true) tags.add("behavior:pause-on-hover");
  if (examples.loop === true) tags.add("behavior:loops-by-example");

  const fitTags = [];
  let reason;
  if (/counter|progress|status|rating|streak|heart|score|level|slider|toggle|switch|button|toast|feedback|loader/i.test(text)) {
    fitTags.push("flozio:rep-feedback", "flozio:activity-gamification");
    reason = "Candidate for a real activity or state-feedback moment in Flozio, provided the behavior maps to a shipped workflow and does not invent performance data.";
  } else if (/list|menu|nav|timeline|carousel|gallery|stack|accordion|card/i.test(text)) {
    fitTags.push("flozio:workflow-explainer", "flozio:sequence-or-deal-story");
    reason = "Candidate for explaining a real lead-to-deal workflow or a set of capabilities; replace library sample content and assets with approved Flozio material.";
  } else if (/particle|orbit|sphere|cycle|loop|grid|beam|network|connection|wave/i.test(text)) {
    fitTags.push("flozio:learning-cycle", "flozio:ai-context");
    reason = "Candidate as an abstract illustration of connected learning or data flow; only use if its motion clearly encodes a real relationship and keeps copy readable.";
  } else if (/scroll|reveal|float|parallax|expand/i.test(text)) {
    fitTags.push("flozio:section-transition", "flozio:workflow-story");
    reason = "Candidate for a restrained scroll-led reveal of a real product benefit; check reduced motion and avoid making the effect carry essential information.";
  } else if (item.category === "Text Animations") {
    fitTags.push("flozio:headline-accent", "flozio:section-intro");
    reason = "Candidate as a small headline accent; check legibility, reduced motion, and whether movement distracts from the sales promise.";
  } else if (item.category === "Backgrounds") {
    fitTags.push("flozio:background-layer", "flozio:section-atmosphere");
    reason = "Candidate as a low-contrast background layer behind a specific message; verify mobile cost, contrast, and reduced-motion behavior.";
  } else {
    fitTags.push("flozio:visual-reference");
    reason = "Candidate only; map it to a named Flozio workflow and confirm its default demo is not being mistaken for Flozio UI.";
  }
  for (const tag of fitTags) tags.add(tag);
  tags.add("review:candidate-tags-not-verified");
  const motionProps = Object.fromEntries(Object.entries(examples).filter(([key]) => /^(trigger|animateOn|triggerMode|effect|mode|duration|delay|stagger|speed|velocity|loop|auto|idle|autoRotate|draggable|pauseOnHover|intro|direction|rotationInterval|scrollStart|scrollEnd|easing|spring|springConfig|transition)$/i.test(key)));
  return { tags: [...tags].sort(), reason, signals, props: [...props].sort(), events, motionProps };
}

for (const item of included) {
  const candidate = candidateFor(item);
  item.descriptionPlain ??= item.description;
  if (!item.motion) item.motion = {
    inferredSummary: `${item.description ?? item.title} Official example motion props: ${Object.entries(candidate.motionProps).map(([key, value]) => `${key}=${JSON.stringify(value)}`).join(", ") || "no static motion props parsed"}. Source signals: ${[
      candidate.signals.cssAnimation || candidate.signals.transition ? "CSS transition/animation" : null,
      candidate.signals.requestAnimationFrame ? "requestAnimationFrame" : null,
      candidate.signals.motionLibrary ? "Motion library" : null,
      candidate.signals.gsap ? "GSAP" : null,
      candidate.signals.canvasOrWebgl ? "canvas/WebGL" : null,
      candidate.signals.viewportObserver ? "viewport observer" : null,
      candidate.signals.pointerEvents ? "pointer/mouse/touch/scroll-related source" : null,
      candidate.signals.timer ? "timer" : null,
    ].filter(Boolean).join(", ") || "no common animation signal detected"}. This is source-derived discovery only; exercise the component's documented trigger before calling its motion verified.`,
    evidenceStatus: "source-derived-needs-live-trigger-review",
    sourceSignals: candidate.signals,
    officialExampleMotionProps: candidate.motionProps,
  };
  if (!item.fit) item.fit = { judgment: "candidate", reason: candidate.reason, evidenceStatus: "heuristic-needs-manual-review" };
  if (!item.searchTags?.length) item.searchTags = candidate.tags;
  item.candidateTagEvidence = {
    status: "heuristic-needs-manual-review",
    derivedFrom: ["official category/title/description", "pinned component source signals", "declared props and event handlers"],
    propNames: candidate.props,
    eventNames: candidate.events,
    signals: candidate.signals,
  };
}

await fs.writeFile(file, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Added provisional source-derived descriptions, fit candidates, and searchable tags for ${included.length} components. None are marked reviewed.`);
