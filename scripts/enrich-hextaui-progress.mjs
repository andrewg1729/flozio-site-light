import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "progress");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A horizontal rounded track with an animated filled bar, optional label/value row and four semantic colors (primary, success, warning, destructive). Bar thickness sizes are xs/sm/default/lg = 2/4/6/10px. Segmented mode places differently colored adjacent portions in the same track. Circular progress uses a thin SVG ring with track and arc, sizes 16/24/40/64px; the optional centered value is a separate accessible ProgressValue slot. Zero hides the circular arc, full fills it, and null shows an indeterminate spinner arc.",
  motionAndInteraction: "Base UI Progress Root provides progressbar semantics/value formatting, label/value children and indeterminate state. Bar indicator and segment widths transition over 300ms spring easing; indeterminate bar disables width transition and sweeps a 40%-wide segment across the track using progress-slide (1.6s loop), while reduced motion swaps to a static full-width pulsing treatment. Circular determinate stroke dash offset animates over 300ms; indeterminate draws a 25% arc rotating at spinner timing, with reduced motion using a full ring pulse. Semantic variants recolor bar/segments/circle but do not change status logic. Segment values are summed into root value; only positive labeled segments contribute a generated aria-valuetext such as formatted total plus each count/label. Locale defaults en-US. RTL uses logical segment gaps and track direction.",
  variantComparison: "Compared all 12 examples: simulated upload lifecycle from indeterminate preparation to incremental completion; determinate circles at 25/50/75/100% with value slots on large sizes; files list pairing per-file circle and bar progress with long filenames; storage progress with custom 50GB formatting/aria text; indeterminate bar; NumberFlow-rendered completion percent; Arabic RTL determinate/indeterminate bars and circle; segmented passed/failed/skipped counts with success/destructive/warning segments and state buttons; xs/sm/default/lg bar thicknesses; unlabeled aria-label-only bar; semantic color variants in bar and circles; and indeterminate circles at all sizes. Caller owns upload/task state, labels and any simulated timing; the component does not manage work or completion.",
  propsAndDefaults: "Progress forwards Base UI Progress Root props except value (redeclared) and adds size=default (xs/sm/default/lg), variant=default|success|warning|destructive, locale=en-US, optional segments[] and segment-aware getAriaValueText. Default min=0, max=100, value=null; `segments` values are summed from min and replace value. ProgressTrack/Indicator/Label/Value forward their Base UI parts and inherit visual context; ProgressValue supports Base UI formatting/render children. ProgressCircle forwards Progress Root props and adds size=default (sm/default/lg/xl), variant and locale=en-US; it accepts value/min/max and children such as ProgressValue. `ProgressSegment` has value, optional variant and label. `progressCircleVariants` and bar style variants are exported.",
  dependenciesAndAssets: ["@base-ui/react/progress", "class-variance-authority and cn", "Hexta theme progress-slide/skeleton-pulse/spinner-rotate animation tokens", "SVG circle stroke and CSS transitions", "Examples compose Hexta NumberFlow and Tabler/Built-in Button"],
  limitations: "Progress is display-only and does not perform upload, validation or task execution. Caller must provide accurate value/max and an accessible name or visible ProgressLabel; an unlabeled bar is only acceptable when it has aria-label/labelledby. Indeterminate means unknown progress and should not imply a percentage. Ensure segmented values sum to a meaningful total within max; the source does not normalize segment widths to their sum, and overfull segments can visually exceed the track's intended total before clipping. Color variants are not an accessible substitute for text labels/status. Circle visual is decorative SVG while the root supplies semantics; add an accessible label. No runtime or screen-reader checks were performed.",
  flozioFit: "good",
  fitRationale: "Use for truthful task/file upload, workspace setup, import/export, storage usage or batch-completion progress. Pair with a specific label/current value and choose indeterminate only when completion percentage is unknown; avoid decorative progress bars for workflows with no measurable progress.",
  tags: ["progress-bar", "progress-circle", "indeterminate", "segmented-progress", "upload", "task-completion", "storage-usage", "success", "warning", "error", "rtl", "number-value", "reduced-motion"],
  evidence: "Direct review of pinned components/ui/progress.tsx and all 12 progress-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Base UI progress semantics and browser animation were source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "radio-group", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] progress — Progress (12 examples)", "- [x] progress — Progress (12 examples)");
reviews += `\n## progress — Progress\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: radio-group.`);
await writeFile(readmePath, readme);

console.log(`Reviewed progress and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: radio-group.`);
