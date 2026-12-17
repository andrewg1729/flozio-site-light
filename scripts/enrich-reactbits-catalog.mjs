import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "component-research/reactbits/catalog.json");
const catalog = JSON.parse(await fs.readFile(file, "utf8"));
const animatedList = catalog.items.find((item) => item.id === "reactbits/Components/AnimatedList");
if (!animatedList) throw new Error("ReactBits AnimatedList is missing from the pinned inventory.");
animatedList.reviewStatus = "partial";
animatedList.descriptionPlain = "A scrollable list where rows enter with a short motion and the selected row is marked by a gliding indicator. It supports pointer selection, arrow-key navigation, scrolling, and configurable row/entrance effects.";
animatedList.motion = {
  trigger: "Initial entry into the preview and viewport; row selection by pointer or arrow keys; list scrolling.",
  observed: "The live preview showed a vertically scrollable file list. Focusing its list viewport and pressing ArrowDown selected the first row. The indicator moved to the selected row. Computed row transition was 620 ms with a spring timing curve; opacity and filter have separate shorter transitions.",
  sourceBehavior: "IntersectionObserver starts the entrance when the list enters view. Rows entering the viewport slide or pop from the edge they enter from, with configurable stagger. Hover can select a row; arrow keys move selection. The indicator follows selection using a spring simulated in requestAnimationFrame. Scrolling updates edge fades and re-evaluates visible rows.",
  reducedMotion: "With prefers-reduced-motion enabled, entrance mode changes to a 4 px fade and the selection indicator snaps into place. The CSS still reports a 620 ms transform transition, but the reduced-motion row pose is only 4 px; opacity uses its own 300 ms transition. This is a reduction, not a fully motion-free state.",
  loop: "No autonomous loop; entrance and selection effects run in response to visibility, scroll, hover, or keyboard input.",
};
animatedList.fit = {
  judgment: "conditional",
  reason: "The selection and reveal behavior could support a compact editorial list of confirmed Flozio workflow steps. The default example resembles a file-management product surface and uses unrelated sample content, so do not present it as Flozio UI or use the default content in public marketing.",
};
animatedList.searchTags = ["component:scrolling-list", "visual:stacked-rows", "motion:spring", "motion:staggered-entry", "interaction:arrow-keys", "interaction:hover-selection", "interaction:scroll", "behavior:gliding-selection", "constraint:resembles-product-ui", "flozio:lead-prioritization", "fit:conditional"];
animatedList.visualEvidence = {
  status: "observed",
  desktop: ".component-lab-cache/react-bits-source/animated-list-page.png (1440x1000; live docs preview and controls visible)",
  notes: "Observed in ReactBits' local official docs app at /components/animated-list, not as a Flozio product screen.",
};
animatedList.mobileEvidence = {
  status: "observed",
  viewport: "390x844 CSS pixels",
  documentScrollWidth: 390,
  componentWidth: 324,
  errors: [],
  screenshot: ".component-lab-cache/react-bits-source/animated-list-mobile-reduced.png",
};
animatedList.reducedMotionEvidence = {
  status: "observed",
  preference: "prefers-reduced-motion: reduce",
  sourceAndRuntime: "List entrance switches to fade with a minimal 4 px displacement; indicator position snaps. Row CSS still exposes the usual transform transition duration.",
};
animatedList.interactionEvidence = {
  status: "observed",
  route: "/components/animated-list",
  input: "Focus .animated-list__viewport, press ArrowDown, wait 700 ms.",
  result: "Selected-row marker changed from 0 to 1; row uses a computed 620 ms spring transform transition.",
  screenshot: ".component-lab-cache/react-bits-source/animated-list-arrow.png",
};
animatedList.reviewNotes = [
  "The preview itself imports the official JS/CSS source. JS/TW, TS/CSS, and TS/TW have source inventories and hashes, but still require separate compile and visual parity checks.",
  "The site copy advertises ArrowDown keyboard support; runtime ArrowDown selection was exercised. Do not infer untested edge keys or touch drag behavior.",
];
const jsCss = animatedList.variants.find((variant) => variant.flavor === "JS-CSS");
jsCss.previewStatus = "passed";
jsCss.buildStatus = "passed";
jsCss.motionStatus = "passed";
jsCss.mobileStatus = "passed";
jsCss.reducedMotionStatus = "partial";
jsCss.evidence = {
  desktop: animatedList.visualEvidence.desktop,
  mobile: animatedList.mobileEvidence.screenshot,
  reducedMotion: animatedList.reducedMotionEvidence,
  interaction: animatedList.interactionEvidence,
};
await fs.writeFile(file, `${JSON.stringify(catalog, null, 2)}\n`);
console.log("Recorded evidence-backed partial review for ReactBits Animated List (JS/CSS preview). Other flavors remain pending.");
