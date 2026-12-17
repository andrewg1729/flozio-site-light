import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "scroll-area");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A fixed-size, rounded clipping viewport containing native-scrollable content, with thin custom vertical and/or horizontal thumb scrollbars that fade in while hovered or scrolling. The default vertical mode masks only the content edges where more content exists with a 2.5rem fade; horizontal mode supports wide, nonwrapping rows; both mode fades all four edges and adds a scrollbar corner. Focus-visible draws a ring around the root. Optional peek mode trims the container so the last visible list item is partially cut off, signaling more content below. Direction follows computed DOM direction and Base UI direction context, including RTL scrollbar and horizontal mask placement.",
  motionAndInteraction: "Base UI ScrollArea supplies native scrolling, overflow detection, viewport keyboard focus, scrollbar drag/thumb sizing and interaction state. The scrollbar is transparent and pointer-inert at rest, appears on hover/scroll with a 200ms opacity transition, and switches to immediate visibility while scrolling; the thumb color responds to hover/active over 150ms. Fade masks update from Base UI overflow distance attributes. `peek` measures item geometry on layout and through ResizeObserver, selecting a cut that leaves about 60% of an item visible; it avoids trimming when the current cut is already between 40–65%, when content fits, or when the resulting box would be under half the viewport. It adjusts root height and the bottom fade endpoint, recalculating as content/root resize. Chat example sets viewport scrollTop to scrollHeight on mount. No bespoke easing or reduced-motion-specific animation is defined; scroll remains native.",
  variantComparison: "Compared all 11 examples: a vertical 40-person list with peek enabled; the same list without peek; a side-by-side peek/no-peek comparison; live add/remove rows to show ResizeObserver recalculation; 40 people on a muted colored surface; 12 horizontally scrolling topic chips; 10-column, 100-cell grid with both axes; RTL horizontal chips; six paragraphs of long-form text; a chat log initially scrolled to the newest message using viewportRef; and a members list inside a Sheet with peek and a flex-constrained full-height viewport. Variations exercise axis, fade, direction, content type, dynamic resizing, initial scroll position, surface contrast and overlay integration, rather than separate component flavors.",
  propsAndDefaults: "`ScrollArea` forwards Base UI Root props and adds `scrollbars` = vertical|horizontal|both (default vertical), `fade` (default true), `peek` (default false), and `viewportRef` for the scrolling viewport; children provide content and caller supplies a bounded height/width. `ScrollBar` and `scrollAreaVariants` are exported for composition. Vertical mode constrains content width; horizontal mode expects caller content wider than the viewport (e.g. `w-max`); both mode also renders the Base UI corner. To fill a flex column, the examples use a `min-h-0 flex-1` wrapper and `h-full`. Supply an aria-label when the scrolling region’s purpose is not clear from surrounding text. Mark direct list items with `data-scroll-area-item` to control peek measurements; otherwise the implementation descends through single-child wrappers and measures the leaf children. `viewportRef.current.scrollTop` can set an initial scroll position.",
  dependenciesAndAssets: ["@base-ui/react/scroll-area", "@base-ui/react/direction-provider", "class-variance-authority", "cn", "ResizeObserver for peek recalculation when available", "CSS mask-image gradients and Tailwind v4 arbitrary properties", "Sheet and Button in integration examples; no image/font assets"],
  limitations: "Source delegates core scrolling, keyboard, drag and accessibility behavior to Base UI and has not been live-verified. Peek is heuristic: it assumes ordered block-like children, derives its candidate rows from marked items or leaf children, and observes content/root size rather than every possible layout-affecting ancestor; unusual grids, nested layouts, transforms or missing ResizeObserver can make its hint less representative. Peek is a visual cue, not a pagination/loading signal. Horizontal and both-axis content sizing remains the caller’s responsibility. Keep scroll region labeling and focus indication meaningful, and do not rely on fade alone to signal overflow. The mask uses modern CSS mask composition/arbitrary properties, so consumers need compatible CSS/Tailwind support.",
  flozioFit: "good",
  fitRationale: "Use for dense, intentionally bounded content that should remain inside an existing panel: activity/message histories, member lists, tables, command results, or horizontal filter/tag strips. Peek is particularly useful for lists in side sheets or cards where a partial next row communicates continuation without adding pager chrome. Avoid nested scroll regions unless the workflow benefits from them, and do not use peek in place of explicit loading or navigation controls.",
  tags: ["scroll-area", "overflow", "vertical-scroll", "horizontal-scroll", "two-axis", "edge-fade", "peek", "dynamic-content", "rtl", "chat-history", "sheet-content", "native-scroll", "bounded-list"],
  evidence: "Direct review of pinned components/ui/scroll-area.tsx and all 11 components/examples/scroll-area/*.tsx sources plus English documentation and registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Rendering and Base UI delegated behavior are source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "select", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] scroll-area — Scroll area (11 examples)", "- [x] scroll-area — Scroll area (11 examples)");
reviews += `\n## scroll-area — Scroll area\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: select.`);
await writeFile(readmePath, readme);

console.log(`Reviewed scroll-area and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: select.`);
