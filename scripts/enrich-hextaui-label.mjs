import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "label");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A compact inline-flex form label with medium-weight text, optional leading icon, wrapping long copy and disabled styling. It can append an aria-hidden required asterisk or optional note only when the associated control's actual requiredness supports that indicator. Control state maps onto data-disabled/data-required/data-invalid/data-readonly attributes for surrounding styles; the label itself has no card/container appearance.",
  motionAndInteraction: "Label renders a polymorphic native label and uses native click/focus association. It locates the control by htmlFor or searches its descendant controls, then observes disabled/required/readonly/aria and data attributes with MutationObserver and listens for input/change/focusout/invalid to derive state. It retries control lookup after one animation frame when an htmlFor target is not yet present and watches subtree additions for implicit labels. Indicator='required' shows `*` only if the control is actually required; indicator='optional' shows optionalText (default Optional) only if it is not required. A capture-independent onMouseDown wrapper preserves caller handler and suppresses default text selection on multi-clicks outside interactive controls. The required/optional marks are aria-hidden. There are no timed motion effects; label state updates are observational and immediate.",
  variantComparison: "Compared all 7 examples: required labels for email/team alongside a disabled required control and implicit checkbox label; implicit and explicit checkbox associations with disabled state; lock icon plus read-only API key; optional markers, required marker and an optional label attached to a required control (which correctly hides the optional note); long sentence and long email copy wrapping; Arabic RTL copy with localized optionalText; and reactive lock/unlock toggling that changes disabled styling. These examples vary native association, indicator, inline icon, direction and state rather than separate label styles. Label does not create inputs or validation rules.",
  propsAndDefaults: "Label accepts polymorphic native label props/render plus indicator ('required'|'optional'), optionalText='Optional', htmlFor, className, ref and event handlers. Indicator has no default and therefore adds no mark unless explicitly requested. Control association is via htmlFor when provided, otherwise via a descendant matching input (except hidden), textarea, select, button, meter, output, progress or common ARIA checkbox/switch/radio/combobox/slider roles. `LabelIndicator` and `LabelProps` are exported. The actual label text and control ID remain caller-provided.",
  dependenciesAndAssets: ["@base-ui/react/merge-props and use-render", "cn", "Native HTMLLabelElement, MutationObserver and form-control state", "No external icon dependency; examples use Tabler lock"],
  limitations: "The required/optional mark is decorative and never sets requiredness; callers must set native required or aria-required and implement validation. Keep visible label text; placeholders and indicators do not replace it. For `htmlFor`, use a real, unique control id; an incorrect id can prevent associated styling observation. For implicit labels the control must be a descendant and match the query selector. Complex custom widgets should use their primitive's label/description relationship if they are not among recognized selectors. State observation is client-side and starts after mount; no browser/assistive-technology checks were run.",
  flozioFit: "good",
  fitRationale: "Use for every real task/project form control that needs visible, consistent naming, especially paired with Field for help/error layout. Required/optional markers can clarify long forms but should reflect actual validation; avoid redundant marks where the form is self-evident.",
  tags: ["label", "form-label", "required-marker", "optional-marker", "native-association", "disabled-state", "invalid-state", "read-only-state", "implicit-label", "rtl", "long-copy", "field"],
  evidence: "Direct review of pinned components/ui/label.tsx and all 7 label-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. State observation and native label behavior are source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "marker", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] label — Label (7 examples)", "- [x] label — Label (7 examples)");
reviews += `\n## label — Label\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: marker.`);
await writeFile(readmePath, readme);

console.log(`Reviewed label and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: marker.`);
