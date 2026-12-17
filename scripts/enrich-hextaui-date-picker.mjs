import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "date-picker");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A 15rem-wide outline button with a calendar icon and a truncated, localized date label; the empty trigger shows a muted placeholder. Activating it opens a calendar in a start-aligned popover on wider screens and a bottom sheet at viewport widths up to 639px. A range picker can display two months on wider screens and one on phones. Optional clear action sits below the calendar in desktop popover or sheet footer.",
  motionAndInteraction: "The wrapper uses controlled or uncontrolled open state (closed initially) and selects a calendar day on single mode, updates the value, then closes. Range mode stages the first click as a draft without committing; the second clicked day completes the range, normalizes reverse order, emits the value and closes. A one-day range can be completed by selecting the same day twice. Calendar handles focus and date-grid keyboard behavior; autoFocus is always supplied. A matchMedia external-store hook switches presentation at 640px, with server snapshot treated as desktop. Popover and Sheet own their open/close/focus transitions; this wrapper adds no bespoke timing or reduced-motion logic. Clearable adds a button only when a value exists; clearing emits null and closes.",
  variantComparison: "Compared all 10 examples: default empty single-date picker; controlled value with external Today/In a week updates and clear; disabled empty and prefilled triggers; disabled past/weekend dates; month/year dropdowns with a 1920-to-current range and future-date blocking; native form submission where single values serialize as local YYYY-MM-DD and completed ranges as start/end separated by a slash; range selection with emitted ISO dates; outer Sheet composition, where the nested picker is documented to open above it; narrow 10rem container with a preselected cross-year range; and Arabic RTL single/range calendars with localized labels. These demonstrate two value modes, responsive shell, constraints, form encoding and composition rather than distinct visual component implementations.",
  propsAndDefaults: "DatePicker and DateRangePicker both support value/defaultValue (default null), onValueChange, open/defaultOpen (default false), onOpenChange, placeholder (Pick a date / Pick a date range), title (Select a date / Select dates), locale (en-US), clearable (false), clearLabel (Clear), name for a hidden form input, calendarProps passthrough, and Button props such as disabled/variant/className. calendarProps cannot override mode, selected, onSelect, required, numberOfMonths or autoFocus. Single date uses a required one-date selection. Range mode initially displays two months on desktop and one on phones. The date label uses Intl.DateTimeFormat(dateStyle=medium); calendar localization is independently configured through calendarProps.locale. Hidden inputs encode dates using local year/month/day fields rather than UTC conversion.",
  dependenciesAndAssets: ["react-day-picker@^10.0.2 (calendar/date selection and DateRange type)", "Hexta Calendar, Popover and Sheet", "Hexta Button", "@tabler/icons-react calendar icon", "Intl.DateTimeFormat and matchMedia"],
  limitations: "The picker owns selection and responsive presentation, not date rules: callers must define valid ranges, timezone/business-day policy, requiredness, validation and any unavailable dates through calendarProps. Single-date selection is required inside the calendar so users cannot deselect the chosen day there; clearable is the explicit removal route. Range draft state is local to an open calendar and an incomplete first click is not emitted. Form submission is a custom hidden-input convention (range uses slash-separated dates), not a standard pair of named start/end fields. The phone breakpoint is fixed at 639px and the SSR snapshot starts with desktop presentation. For correct Arabic calendar behavior, the example passes both Arabic Intl label locale and React Day Picker's arSA locale/direction; locale alone does not localize the grid. No runtime/mobile rendering was checked.",
  flozioFit: "conditional",
  fitRationale: "Use for real due dates, scheduling windows or date-bounded reporting when the workflow needs a calendar grid and date constraints. A compact input may suit quick date edits; use range mode for an actual interval such as a booking/reporting window, not as visual complexity without a range-based task.",
  tags: ["date-picker", "date-range", "calendar", "responsive-sheet", "popover", "localized-date", "rtl", "form-input", "date-constraints", "scheduling", "due-date"],
  evidence: "Direct review of pinned components/ui/date-picker.tsx and all 10 date-picker-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Source-inferred; popover/sheet behavior and rendering not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "dialog", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] date-picker — Date picker (10 examples)", "- [x] date-picker — Date picker (10 examples)");
reviews += `\n## date-picker — Date picker\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: dialog.`);
await writeFile(readmePath, readme);

console.log(`Reviewed date-picker and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: dialog.`);
