import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const file = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(file, "utf8"));
const item = catalog.components.find((entry) => entry.id === "accordion");
Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A vertical stack of text headings with optional leading content and a trailing chevron/custom icon. Four skins: default uses a hairline divider and underlines the title on hover; outline encloses the stack; separated gives each openable row its own rounded surface; ghost uses quiet rounded rows with a muted open state. Content is small muted copy with paragraph spacing and link styling.",
  motionAndInteraction: "Base UI toggles each panel on trigger activation. The panel animates height from/to zero (300ms spring on opening, 150ms closing); inner content fades and shifts vertically over 200ms. The default chevron rotates 180 degrees over 200ms. A MutationObserver plus transition events marks a panel settled only after it is open and its height transition ends, restoring visible overflow so inner content is not clipped. Reduced motion removes these transitions. ArrowDown/ArrowUp move focus through enabled triggers; Home/End jump to first/last, scoped so nested accordions keep their own navigation. Native Base UI trigger semantics provide the remaining activation path.",
  variantComparison: "Compared all 12 published examples: default demo opens the “what” row; outline, separated and ghost show the three other visual skins; custom-icon replaces the chevron with a plus that rotates 45 degrees; leading-icons removes the trailing icon and puts account/security glyphs in the labels; multiple enables simultaneous panels; controlled combines single/multiple modes with external open/close controls; disabled disables one item; nested places a ghost accordion inside a separated panel; long-content exercises paragraphs and links; RTL sets dir=rtl. These examples change configuration/content, not the core panel-motion implementation.",
  propsAndDefaults: "Accordion forwards Base UI Root props, including value/defaultValue, multiple and onValueChange; adds variant defaulting to default and hiddenUntilFound defaulting to true. Item and Trigger forward Base UI props; Trigger adds icon, with null hiding the icon and omission showing the chevron. Content forwards Base UI Panel props and merges its className. It supports controlled/uncontrolled state through Base UI.",
  dependenciesAndAssets: ["@base-ui/react/accordion", "@tabler/icons-react (default chevron)", "class-variance-authority", "cn", "Hexta theme tokens/easing"],
  limitations: "Content and labels are caller-provided. Four visual variants are all composed from one Base UI implementation; there are no separate framework/style flavors. Nested navigation is explicitly root-scoped. The source shows reduced-motion support and RTL-friendly logical spacing, but runtime/mobile behavior was not live-verified.",
  flozioFit: "candidate",
  fitRationale: "Use for compact, secondary product explanations such as expandable workflow details or a real FAQ where users benefit from choosing which answer to reveal. Avoid hiding essential onboarding steps behind disclosure.",
  tags: ["accordion", "disclosure", "faq", "expand-collapse", "height-motion", "spring", "keyboard-navigation", "multiple-open", "nested", "reduced-motion", "rtl", "product-help"],
  evidence: "Direct review of pinned implementation, all 12 component-folder example sources, and registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Source-inferred; not live-verified."
});
catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "alert", nextExample: null };
await writeFile(file, JSON.stringify(catalog, null, 2) + "\n");
const log = path.resolve("component-research/hextaui/source-reviews.md");
const existing = await readFile(log, "utf8");
const section = [
  "",
  "## accordion — Accordion",
  "",
  "Source-grounded note: " + item.appearance,
  "",
  "Motion and input: " + item.motionAndInteraction,
  "",
  "Published example comparison: " + item.variantComparison,
  "",
  "Configuration: " + item.propsAndDefaults,
  "",
  "Fit and limits: " + item.fitRationale + " " + item.limitations,
  "",
  "Evidence: " + item.evidence,
  "",
].join("\n");
await writeFile(log, existing.replace("- [ ] accordion — Accordion (12 examples)", "- [x] accordion — Accordion (12 examples)") + section);
const readme = path.resolve("component-research/hextaui/README.md");
let intro = await readFile(readme, "utf8");
intro = intro.replace("Source-reviewed: 0/66; live-verified: 0; cursor: accordion.", "Source-reviewed: 1/66; 12 examples reviewed; live-verified: 0; cursor: alert.");
await writeFile(readme, intro);
console.log("Reviewed accordion and compared all 12 published examples; next: alert.");

