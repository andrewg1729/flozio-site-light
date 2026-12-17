import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");

const entries = [
  {
    id: "select", title: "Select", examples: 9, next: "separator",
    appearance: "A compact outlined trigger with placeholder or selected value and a trailing selector glyph opens a portal popup aligned to the trigger. The popup matches anchor width, has a rounded popover surface, shadow and hairline ring, scrollable list with gradient scroll arrows, grouped muted labels, separators, highlighted rows and check marks beside selected options. Trigger size variants are 32, 36 and 40px high; coarse pointers enforce at least a 16px font size on the trigger and 44px minimum item height. RTL follows explicit dir or computed trigger direction.",
    motion: "Base UI Select owns popup positioning, open/close, keyboard navigation, typeahead, selection and single/multiple semantics. Trigger color/background/ring transitions take 150ms. The selected check indicator stays mounted and fades/scales in over 150ms; reduced motion removes that transition. Popup list is max-height constrained to the available viewport and scroll arrows afford moving through overflow. No custom entrance animation is defined.",
    variants: "Compared all 9 examples: a default selected font choice from an item-data array; a simple sort dropdown with menu independent of trigger item alignment; a required role field with description/error inside Base UI Form; time-zone options grouped by Americas/Europe/Asia with group labels and separators; status options with icons and custom selected-value rendering; a multiple-label selector with two selected values and a count summary above two; an Arabic RTL city selector; three trigger sizes; and disabled root, disabled option and invalid trigger states. These vary value/data APIs, grouping, custom render, multiple selection, form validation, direction, size and status.",
    props: "`Select` forwards Base UI Root props, including controlled `value`/`onValueChange`, `defaultValue`, `items`, `multiple`, disabled, required and form integration. Compose `SelectTrigger` (size sm|default|lg, default default), `SelectValue` (optional placeholder or render function), `SelectContent` (default side bottom, offset 6px, start aligned, align offset 0, alignItemWithTrigger true), `SelectGroup`, `SelectLabel`, `SelectItem`, `SelectSeparator`, and optional scroll arrows. Items require stable values; multiple mode expects an array. Label the trigger with visible/associated label or aria-label. Use Select for a finite choice list rather than free text or long searchable catalogs.",
    deps: ["@base-ui/react/select", "class-variance-authority", "cn", "@tabler/icons-react (selector, check and scroll arrows)", "theme registry dependency"],
    limits: "Selection, popup focus management and keyboard behavior are Base UI delegated and source-inferred, not live-verified. This is a select popup, not a searchable combobox; no filtering or async loading is supplied. Multiple-value summary formatting and item labels are caller-owned. Very long menus are scrollable but should still be grouped or replaced by searchable input when scanning is difficult. Item labels should remain understandable if icons are omitted from assistive output.",
    fit: "good", rationale: "Use for bounded project settings such as status, time range, owner role, view mode or sort order. The grouped and icon examples provide useful density patterns; multiple mode fits a short label taxonomy. Use a combobox for large lists and visible radio controls when comparing a few consequential choices.",
    tags: ["select", "dropdown", "single-choice", "multiple-choice", "grouped-options", "icons", "form", "validation", "rtl", "sizes", "disabled-state"]
  },
  {
    id: "separator", title: "Separator", examples: 9, next: "sheet",
    appearance: "A thin hairline divider in horizontal or vertical orientation. With nonempty children it becomes a labeled separator: the line splits into flexible before/after strokes around a small muted text or icon label, with start/center/end alignment. Vertical labels stack the strokes above and below content. Text wraps within available space; decorative usage removes separator semantics. CSS colors adapt to border tokens and forced-colors mode.",
    motion: "No animation or interactive input. Base UI Separator supplies orientation and semantics. `decorative` sets role=none only for an unlabeled divider; a labeled separator intentionally omits separator role/orientation because it becomes a content-bearing layout element. Child strings that are whitespace-only count as empty; non-string React children count as content.",
    variants: "Compared all 9 examples: default horizontal and vertical dividers separating a heading/description and inline links; centered ‘Or continue with’ and long/wrapping labels; start/center/end label alignment with a calendar icon; a vertical ‘or’ label dividing upload/browse actions from drag-drop area; a decorative divider between subtotal and total rows; inline metadata separators using Base UI render to emit span elements; and RTL horizontal labels/inline navigation. Variants cover orientation, label, alignment, wrapping, custom rendered element, decorative semantics and direction.",
    props: "Forwards Base UI Separator props and adds `orientation` horizontal|vertical (default horizontal), `decorative` (default false), `align` start|center|end (default center), optional children, className and Base UI `render`. A nonempty child automatically selects the labeled layout; `decorative` applies only when there is no label. Use a semantic heading or fieldset when the text names a section rather than treating a separator label as a heading. Vertical line sizing depends on parent cross-axis stretch or explicit height.",
    deps: ["@base-ui/react/separator", "cn", "@tabler/icons-react in the alignment example"],
    limits: "The labeled form is content-bearing and does not expose separator role semantics; do not use it as an accessible section heading. A vertical separator needs a parent with meaningful height/align-items sizing. No browser contrast/layout verification was performed; forced-colors styling is present in source.",
    fit: "good", rationale: "Use to divide metadata, menu groups, summary rows or alternative actions without adding a card. The labeled divider is useful for compact ‘or’ boundaries and dated activity timelines. Keep long labels short and use spacing/typography to maintain hierarchy.",
    tags: ["separator", "divider", "horizontal", "vertical", "labeled-divider", "alignment", "decorative", "rtl", "metadata", "forced-colors"]
  }
];

for (const data of entries) {
  const item = catalog.components.find((component) => component.id === data.id);
  Object.assign(item, {
    reviewStatus: "source-reviewed",
    appearance: data.appearance,
    motionAndInteraction: data.motion,
    variantComparison: data.variants,
    propsAndDefaults: data.props,
    dependenciesAndAssets: data.deps,
    limitations: data.limits,
    flozioFit: data.fit,
    fitRationale: data.rationale,
    tags: data.tags,
    evidence: `Direct review of pinned components/ui/${data.id}.tsx and all ${data.examples} components/examples/${data.id}/*.tsx sources plus English documentation and registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Rendering and Base UI delegated behavior are source-inferred; not live-verified.`
  });
  catalog.counts.reviewedComponents += 1;
  catalog.counts.reviewedExamples += item.publishedExampleCount;
  catalog.reviewCursor = { nextComponent: data.next, nextExample: null };
  reviews = reviews.replace(`- [ ] ${data.id} — ${data.title} (${data.examples} examples)`, `- [x] ${data.id} — ${data.title} (${data.examples} examples)`);
  reviews += `\n## ${data.id} — ${data.title}\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
}

await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");
await writeFile(reviewsPath, reviews);
const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: sheet.`);
await writeFile(readmePath, readme);
console.log(`Reviewed select and separator; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: sheet.`);
