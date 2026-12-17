import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "data-table");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A composable data workspace: optional toolbar with a search field and column-visibility menu, a bordered scrollable table, selectable rows, status badges, and a footer with selection/row counts, page-size selector, and first/previous/next/last controls. The table content supports a centered empty message, skeleton rows, sticky header, and start-pinned leading columns. The same source exports a simpler semantic Table composition used in one example.",
  motionAndInteraction: "TanStack Table v9 state and row models supply sorting, global/column filtering, page pagination, row selection, and visibility; Base UI supplies the view-options menu behavior. Search filters globally except the select column and resets to page 0. Sorting header buttons cycle through TanStack's sorting states and expose aria-sort; sort changes are announced politely, while search result counts are announced after 500ms. Selection supports page select-all with indeterminate state, shift-click selection, and optional shift-drag range selection with edge auto-scroll; swipe/range selection is enabled by default but excludes touch pointers. Pinned column offsets are measured after layout and recomputed by ResizeObserver. If filtering makes the current page invalid, it is clamped to the last available page. There are no table-specific timed motion effects; menu transitions come from Base UI styling, with reduced motion suppressing its scale transition.",
  variantComparison: "Compared all 7 published examples: the main 42-payment table combines sortable columns, status badges, search, page selection, view options and pagination; Empty keeps the toolbar/footer and supplies a custom no-payments message; Loading toggles five skeleton rows while retaining the table shell; Pinned Columns fixes select/email/status at the start edge inside a narrower viewport; RTL localizes search/menu/pagination labels and number formatting with logical layout; Sticky Header uses 1,000 sample rows, page size 100 and a constrained 20rem scroll area; Plain Table is a separate four-row invoice example built from the generic Table primitives and does not use DataTable state or controls. The examples vary state/layout/data composition rather than shipping separate data-table implementations.",
  propsAndDefaults: "useDataTable requires data and columns and forwards TanStack app-table options; it defaults pagination to pageIndex=0/pageSize=10, with caller initialState able to override. DataTable requires the table instance. DataTableSearch defaults placeholder to Search…, aria-label to Search table, clearLabel to Clear search; clearing resets the global filter. DataTableContent defaults emptyMessage=No results., loading=false, loadingRows=5, stickyHeader=false and swipeSelect=true; pinStart defaults to select plus the first visible non-select column. DataTableViewOptions defaults label=View and groupLabel=Toggle columns. DataTablePagination defaults pageSizes=[10,20,50,100], showSelection=true, and English labels/Intl number formatting; labels and selection/row/page formatters are customizable. DataTableColumnHeader requires column/title. DataTableSelectAll and DataTableSelectRow accept customizable aria-labels. createDataTableColumns and dataTableFeatures expose TanStack configuration; no server-side query, mutation or persistence API is provided.",
  dependenciesAndAssets: ["@tanstack/react-table v9 feature APIs (sorting, filtering, pagination, selection, visibility and row models)", "@base-ui/react/menu", "@tabler/icons-react", "Hexta Button, Checkbox, Skeleton and Table", "cn"],
  limitations: "This is a client-side table foundation: caller supplies rows/columns, stable row ids where needed, cell formatting, server-side fetching/sorting/filtering, mutations, persistence and domain-specific empty/loading/error states. The examples use generated local payment/invoice data, not product evidence. Selection count uses selected row-selection keys against filtered-row total, so consumers should define whether selections persist across pages/filters and explain that policy. Pinned offsets are measured from table headers and rely on the table's CSS pinning rules. The plain Table example demonstrates static semantic presentation, not the interactive DataTable. Source was reviewed; no runtime, browser, or mobile checks were performed.",
  flozioFit: "conditional",
  fitRationale: "Use for real Flozio records such as tasks, projects or activity only when users need dense comparison, sorting, search, batch selection, column control or pagination. Prefer a task list or board when the workflow depends on richer per-item actions and status changes; do not add a data grid just to fill space.",
  tags: ["data-table", "records", "sorting", "search", "filtering", "pagination", "row-selection", "column-visibility", "sticky-header", "pinned-columns", "loading-state", "empty-state", "rtl", "tanstack-table", "admin-workspace"],
  evidence: "Direct review of pinned components/ui/data-table.tsx and all 7 data-table-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. The plain Table example is separately identified because it does not instantiate DataTable. Source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "date-picker", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] data-table — Data table (7 examples)", "- [x] data-table — Data table (7 examples)");
reviews += `\n## data-table — Data table\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: date-picker.`);
await writeFile(readmePath, readme);

console.log(`Reviewed data-table and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: date-picker.`);
