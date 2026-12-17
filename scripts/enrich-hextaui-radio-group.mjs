import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "radio-group");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A vertically stacked group of 16px circular radio controls with a small inner dot, focus/invalid/disabled/read-only states and an expanded pointer target. The default layout is a grid with 12px gaps. Card variant composes each option as a rounded bordered tile with radio, optional title/description and selected tinted surface/inset ring; a single animated outline highlight slides between selected cards over 300ms. Card grids can be made horizontal/responsive through caller className. RTL follows logical text/layout direction.",
  motionAndInteraction: "Base UI RadioGroup/Radio primitives supply controlled/uncontrolled selection, form values, required validation, disabled/readOnly behavior and roving keyboard selection. Unchecked/checked fill changes over 150ms; the dot fades/scales in over 150ms (300ms spring when selected), with reduced motion removing that motion. Pressed controls scale to .9 only when motion is allowed. Card selection transitions background/ring over 200ms; a shared highlight measures the checked card and slides/resizes over 300ms, positioning instantly on first display/resize/reduced motion. RadioGroupCard wraps one item in a native label and supplies value/disabled/readOnly/required/inputRef/id to the radio control. `variant=card` is group-level and changes card marker/spacing; normal RadioGroupItem remains the radio primitive for custom labels/layout.",
  variantComparison: "Compared all 7 examples: notification preference list with default mentions selection; plan pricing cards with title/price/description and Pro selected; controlled playback speed with an external Next speed button; required shipping radio group inside Base UI Form/FieldSet with valueMissing message; responsive size cards in 2-to-4-column grid; Arabic RTL payment-method cards; and theme options showing a disabled choice plus a read-only selected region. These vary plain/card composition, controlled/form state, disabled/read-only, RTL and layout. The choices and downstream business meaning remain caller-owned.",
  propsAndDefaults: "RadioGroup forwards Base UI RadioGroup props and adds variant=default|card (default default); controlled value/defaultValue/onValueChange, name, required, orientation, disabled/readOnly and form props are delegated. It defaults to a full-width grid with 12px gaps. RadioGroupItem forwards Base UI Radio Root props and renders the checked indicator; caller supplies value. RadioGroupCard accepts native label props except onChange plus radio value/disabled/readOnly/required/inputRef/id and optional radioClassName; children compose the card content. RadioGroupCardTitle/Description forward span props. `radioGroupItemClassName` is exported for custom item wrappers. Group must have an accessible name via aria-label/labelledby or associated FieldLabel/Legend.",
  dependenciesAndAssets: ["@base-ui/react/radio and radio-group", "cn", "Hexta useSlidingHighlight", "CSS transitions and reduced-motion media variants", "Hexta Field/FieldSet in form example"],
  limitations: "Use only when exactly one choice is meaningful; choose checkbox/switch for independent toggles and Select/Combobox for long lists. The selected animated card ring is decorative; semantic checked state comes from Base UI. A card option has only one radio; do not nest other interactive controls inside its label. The card component doesn't provide an enclosing fieldset/legend or required/error copy. Ensure visible choice labels and group label, and provide descriptions when choices need explanation. Keyboard and native form behavior are source-delegated and not browser-tested.",
  flozioFit: "good",
  fitRationale: "Use for short mutually exclusive task/project settings such as sort order, billing mode or workflow choice. Card variant suits a few meaningful choices with explanatory differences; plain rows suit compact settings. Avoid cards for many options or when none should be preselected unless the workflow supports that state.",
  tags: ["radio-group", "single-choice", "choice-cards", "plan-selection", "form-control", "controlled", "required", "disabled", "read-only", "rtl", "responsive-grid", "sliding-selection"],
  evidence: "Direct review of pinned components/ui/radio-group.tsx and all 7 radio-group-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Base UI keyboard/form semantics and rendered behavior are source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "scroll-area", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] radio-group — Radio group (7 examples)", "- [x] radio-group — Radio group (7 examples)");
reviews += `\n## radio-group — Radio group\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: scroll-area.`);
await writeFile(readmePath, readme);

console.log(`Reviewed radio-group and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: scroll-area.`);
