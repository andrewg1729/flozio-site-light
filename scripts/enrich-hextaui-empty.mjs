import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "empty");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A centered, vertically stacked empty-state region with balanced copy, generous padding, a media slot, title, description and optional action stack. Default appearance is unboxed; outline draws a dashed border; muted uses a soft tinted surface. Default size uses 3rem vertical padding and 2.5rem icon media, while sm tightens to 1.5rem padding, smaller type/media and gaps. Media may be unboxed, placed in a rounded icon tile, or shown as a layered stack of offset cards with the front icon tile.",
  motionAndInteraction: "The root is a polymorphic div with animated=true. Media/title/description/content use the 480ms `empty-in` entrance animation with stagger delays 0ms, 60ms, 110ms and 170ms; the animation is gated by motion-safe and can be disabled at the root. Stack media's two pseudo-cards spread and rotate on hover over 500ms spring easing, with transitions disabled under reduced motion. This is presentational only: children/actions own state and transitions. EmptyMedia variants icon and stack set aria-hidden; plain media does not, allowing semantic/nondecorative child content. There is no live count, automatic data-empty detection or conditional rendering built in.",
  variantComparison: "Compared all 16 examples: default catch-up state with stacked layered icon; icon/avatar offline state; no-team-members avatar group; semantic heading example using section aria-labelledby, h3 and p; photo illustration; compact muted empty panel inside a card; Empty inside a Command result view; notification empty state inside a Popover; empty invoice table row; long copy wrapping with long action text; muted notification state; dashed outline cloud-storage state; Arabic RTL project empty state; dynamic search/filter no-results with a live result count and clear-filters action; small no-messages state; and a transition example that reaches empty after dismissing notices and can restore them. Root visual flavors are default/outline/muted and default/sm; examples vary semantic composition, icon media, containment, copy length and caller-owned state.",
  propsAndDefaults: "Empty accepts polymorphic render props/className plus variant=default, size=default and animated=true. Variants are default/outline/muted; sizes default/sm. EmptyHeader, EmptyTitle, EmptyDescription and EmptyContent accept polymorphic render props and div props; defaults are divs, so callers should choose semantic heading/paragraph/section tags where appropriate. EmptyMedia accepts render/className and variant=default/icon/stack; icon/stack mark the media aria-hidden and stack wraps children in a front tile. emptyVariants and emptyMediaVariants are exported for composition. There are no required props, data-state props, aria-live behavior or built-in actions.",
  dependenciesAndAssets: ["@base-ui/react/merge-props and use-render for polymorphic slots", "class-variance-authority", "cn", "Hexta theme animation `empty-in` keyframes and CSS variables", "No required icon/image package; examples compose Tabler icons and other Hexta components"],
  limitations: "The component does not decide whether data is empty or replace the real content; caller owns fetching/error/no-results state, conditional mounting, live announcements, useful recovery actions and focus behavior. It is a presentation pattern, not an empty-state domain component. Its default root flex-1 and centered layout need a parent with meaningful available height; in compact popovers/rows use size=sm and set surrounding geometry. The transition example's restore button and search-result announcement are example-level logic. Provide useful copy and a next action only when one exists; do not use an empty state for loading or errors. Animation is source-declared and was not visually/runtime verified.",
  flozioFit: "good",
  fitRationale: "Use for genuine no-tasks, no-projects, no-results, no-activity or first-use states in Flozio, paired with an accurate explanation and a real next step such as creating, importing or clearing filters. Use compact size within cards, tables and popovers; reserve the spacious default for a primary workspace region.",
  tags: ["empty-state", "no-results", "first-use", "search-empty", "filter-empty", "table-empty", "popover", "command", "illustration-slot", "staggered-entrance", "reduced-motion", "rtl"],
  evidence: "Direct review of pinned components/ui/empty.tsx, registry animation keyframes, and all 16 empty-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "field", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] empty — Empty (16 examples)", "- [x] empty — Empty (16 examples)");
reviews += `\n## empty — Empty\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: field.`);
await writeFile(readmePath, readme);

console.log(`Reviewed empty and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: field.`);
