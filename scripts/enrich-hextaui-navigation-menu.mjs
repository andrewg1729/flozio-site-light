import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "navigation-menu");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A horizontal scrolling list of navigation links and disclosure triggers with a single sliding accent highlight under the open trigger. It has two panel flavors: dropdown sizes the popup/content to its contents and aligns below the active trigger; panel spans/anchors to the whole root and opens a root-width panel. Triggers include a chevron that rotates while open. The portalled rounded popup contains a viewport whose links can form compact lists, two-column grids, or icon/description cards; panel links receive internal padding. Links outside content are 36px high, 44px on coarse pointers.",
  motionAndInteraction: "Base UI NavigationMenu supplies controlled/uncontrolled value, activation and focus behavior. Root defaults variant=dropdown, showSafeArea=false; panel uses root as the popup anchor and defaults position align=center, dropdown align=start. Popup positioner defaults bottom with 8px side gap and collision padding 8. Root highlight tracks the open trigger and moves over 300ms; close fades, reduced motion makes highlight placement instant. Trigger chevron rotates 180 degrees over 300ms. Popup/content transition over 300ms, with 150ms exit; activation-direction changes content translate/fade and a 2px blur, while reduced motion keeps opacity only. Content adds pointer-driven highlighted-link state and a second sliding highlight (200ms); it retains focus-visible link highlight on pointer leave. Arrow keys use nearest visible link by geometric direction, prevent Base UI default only when a target is found, then focus/highlight that link. Safe-area overlay can dim the rest of the page while a menu is open and leaves a hole around the trigger/popup. Coarse-pointer links grow to 44px.",
  variantComparison: "Compared all 4 examples: panel-style Products/Solutions/Resources navigation with icon tiles and two-column descriptive link grids plus direct Pricing link; dropdown-style Guides and Components popups with text lists/grid plus Blog link; Arabic RTL panel navigation with two menu groups; and active direct links for Overview/Activity/Settings without any popup. The examples demonstrate both panel sizing modes, content layouts, direct active links and RTL. No example uses showSafeArea, vertical orientation, or controlled value, though the component API supports them.",
  propsAndDefaults: "NavigationMenu forwards Base UI Root props and adds variant=dropdown|panel (default dropdown), showSafeArea=false, and Positioner alignment props. Root value/defaultValue/onValueChange stay Base UI controlled/uncontrolled; overlay open tracking mirrors canceled-safe onValueChange. Position defaults: bottom, sideOffset=8, align start for dropdown/center for panel, alignOffset=0, collisionPadding=8. Panel anchors positioner to root and sizes content to anchor width; dropdown anchors to active trigger and sizes to content. List/Item/Trigger/Content/Link forward their Base UI primitive props; Trigger adds the chevron; Content adds directional link highlighting and arrow-key geometric focus movement. Positioner is exported for direct composition. Link `active` state is caller-provided and does not infer current route.",
  dependenciesAndAssets: ["@base-ui/react/navigation-menu", "class-variance-authority and cn", "Tabler ChevronDown", "Hexta useSlidingHighlight and reduced-motion helper", "Hexta SafeAreaOverlay", "Intersection-free DOM geometry, MutationObserver, ResizeObserver and portal positioning"],
  limitations: "This is site/navigation disclosure, not a general action menu; use DropdownMenu/Menubar for actions. Links and active route state must be supplied by the app, and displayed destinations are examples. Horizontal lists scroll rather than wrap, so avoid too many top-level entries. The component's custom arrow-key link traversal follows geometric direction among visible links; it is not route handling. ShowSafeArea creates a page overlay and should be enabled only when that focus/visual treatment is intended. RTL is demonstrated, but no live keyboard, focus, route, or responsive behavior was checked. Use a descriptive aria-label and valid hrefs; preview content must remain navigable without relying on hover alone.",
  flozioFit: "good",
  fitRationale: "Use for stable top-level Flozio areas or grouped resource navigation when the site genuinely has several destinations and explanatory link cards improve discovery. Panel flavor fits a product/site header; dropdown fits a compact navigation strip. For a small site or task workflow, plain links are simpler and clearer.",
  tags: ["navigation-menu", "site-navigation", "mega-menu", "dropdown-navigation", "panel-navigation", "sliding-highlight", "active-link", "rtl", "arrow-key-focus", "safe-area", "responsive-navigation", "resource-links"],
  evidence: "Direct review of pinned components/ui/navigation-menu.tsx, useSlidingHighlight helper, and all 4 navigation-menu-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Base UI navigation focus/value/position behavior is source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "number-flow", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] navigation-menu — Navigation menu (4 examples)", "- [x] navigation-menu — Navigation menu (4 examples)");
reviews += `\n## navigation-menu — Navigation menu\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: number-flow.`);
await writeFile(readmePath, readme);

console.log(`Reviewed navigation-menu and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: number-flow.`);
