import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "pagination");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A centered navigation row with previous/next chevrons, numbered page pills, ellipses and a moving background/inset-ring highlight under the current page. Coarse-pointer page targets are at least 44px. Auto mode can display a full page range on roomy containers and switch to a compact Previous / “Page X of Y” / Next layout when the container is narrow; compact middle label can become an editable jump field. Previous/next labels collapse to icon-only on small screens. The composable mode lets callers assemble their own page items/buttons or links.",
  motionAndInteraction: "Providing count selects automatic pagination; omitting count renders caller children inside a labeled nav. `usePagination` clamps page/count/sibling/boundary integers, then emits boundary pages, a moving sibling range and start/end ellipses. Defaults defaultPage=1, siblings=1, boundaries=1. Auto mode supports controlled page/onPageChange or internal page state; `getPageHref` supplies route links; clicks with modifier keys leave native navigation untouched. compact defaults `auto`: the component measures a hidden inert clone and uses container queries to swap layouts, refreshing on font loading; true forces compact and false forces full. `useSlidingHighlight` moves the active-page pill over 300ms and repositions instantly on resize/scroll/reduced motion. ArrowLeft/Right move focus among visible enabled links/buttons in RTL-aware order; Home/End focus first/last. In jump mode the page label button becomes an auto-focused numeric text input; Enter validates/commits, Escape cancels/restores focus, invalid input shakes, and blur cancels. Arabic, Persian and full-width digits are normalized before validation. Jump field enter/exit uses a short fade/scale; reduced motion suppresses shake/transition.",
  variantComparison: "Compared all 6 examples: standard 25-page result pagination with separate result-count copy; auto compact layout inside a narrow 18rem container; manually composed three-page buttons plus static ellipsis; native hash links across 12 pages; a 1,000-page range that exercises ellipses/jump; and Arabic RTL manually composed labels/buttons with usePagination. They cover auto/composed modes, responsive compactness, links, large counts and RTL. Examples own result data and route semantics; pagination does not fetch/filter records.",
  propsAndDefaults: "Pagination is a nav with aria-label=Pagination and accepts page, defaultPage=1, count (its presence selects auto mode), onPageChange, siblings, boundaries, getPageHref, compact=auto, jump=true, plus nav props. Auto page size is count; siblings/boundaries default 1 and clamp 0–10. PaginationContent forwards ul props; PaginationItem forwards li props. PaginationLink is polymorphic anchor with isActive=false and disabled=false; active adds aria-current=page. Previous/Next default visible text and accessible labels; pass text=null for icon-only. PaginationEllipsis may become a jump trigger if count/onJump are supplied; otherwise it is a static ellipsis with screen-reader text. `usePagination` is re-exported with its item/options types. Custom mode caller owns page changes, disabled states, labels and link/button rendering.",
  dependenciesAndAssets: ["Hexta usePagination hook", "Hexta Button variants, cn and polymorphic merge/useRender", "Tabler ChevronLeft/ChevronRight/Dots icons", "Hexta useSlidingHighlight and reduced-motion helper", "Resize/font measurement, container queries, focus management and browser location navigation"],
  limitations: "Pagination only changes the selected page/navigation target; caller must load the corresponding records, update URL/filter state and communicate result counts. Supplying count opts into the automatic layout; use custom children for a bespoke page structure. `count` is number of pages, not total records. The default `Page X of Y` and page labels are English; caller should provide localized custom composition for a fully localized app (RTL example does so). Auto compactness uses client-side layout measurement and container queries; no live check was made. Manual mode does not manage state or disable boundaries automatically. Jump has text input and browser location behavior and should not be relied on for touch keyboard behavior without device checks.",
  flozioFit: "good",
  fitRationale: "Use for real paged task/project/activity results where a long list benefits from bounded loading and direct page navigation. Prefer filtering or infinite scroll for short/continuously browsed lists; keep result totals and current filters in the surrounding interface.",
  tags: ["pagination", "page-navigation", "responsive-compact", "jump-to-page", "ellipsis", "route-links", "controlled-state", "rtl", "keyboard-focus", "result-list", "task-table"],
  evidence: "Direct review of pinned components/ui/pagination.tsx, hooks/use-pagination.ts and all 6 pagination-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Layout measurement, focus and browser navigation behavior is source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "popover", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] pagination — Pagination (6 examples)", "- [x] pagination — Pagination (6 examples)");
reviews += `\n## pagination — Pagination\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: popover.`);
await writeFile(readmePath, readme);

console.log(`Reviewed pagination and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: popover.`);
