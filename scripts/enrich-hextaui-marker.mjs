import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "marker");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A compact full-width activity/timeline row with muted 14px text, optional 16px decorative icon and wrapping content. Default variant is a plain event row; border adds a bottom rule and padding; separator centers its content between two flexible hairlines. In sticky separator mode the row pins near the top of its nearest scroll parent; as it sticks, the rules fade and MarkerContent becomes a foreground pill with a subtle border/shadow. MarkerTime displays relative calendar-day labels close to today and absolute month/day/year farther away.",
  motionAndInteraction: "Marker is a polymorphic div with variant=default and sticky=false. Sticky uses IntersectionObserver rooted at the nearest vertical auto/scroll/overlay ancestor and measures the computed sticky top offset; it marks `data-stuck` when partially intersecting above the threshold. Separator hairlines fade and the content pill transitions padding/background/border/color over 200ms; reduced motion disables those transitions. MarkerTime accepts a Date/string/number and defaults locale=en-US. It formats today/yesterday using Intl.RelativeTimeFormat(numeric=auto), dates 2–6 days ago as weekday names, and other dates as short month/day with year only when different from current year. It subscribes to a shared local-midnight timer so labels update as the day changes; invalid values render empty and omit dateTime. Server snapshot is null and hydration warning is suppressed for time content. Custom format callback replaces relative formatting; semantic `dateTime` is ISO UTC.",
  variantComparison: "Compared all 7 examples: conversation timeline with three sticky day separators, activity markers and message bubbles; semantic ol/li events with icon and inline link; long event/separator copy wrapping; Arabic RTL separators/event text; sticky grouped chat messages in a scrollable region; relative/absolute date samples plus a custom local time formatter; and default/separator/border appearance variants. The demo/sticky examples own their message/event data and scroll containers. Marker provides no timeline list state, event icon, message bubble, grouping, or scroll container by itself.",
  propsAndDefaults: "Marker accepts polymorphic div props/render plus variant=default|separator|border and sticky=false. MarkerIcon forwards span props and is aria-hidden by default, so icons are decorative. MarkerContent forwards span props and gains sticky-pill styles from parent data state. MarkerTime forwards native time props except children; it requires date and accepts locale=en-US and optional format(date) render callback. `markerVariants`, MarkerProps/Variant and MarkerTimeProps are exported. For sticky behavior, callers must place the marker in a scrollable ancestor and supply the desired sticky context/layout.",
  dependenciesAndAssets: ["@base-ui/react/merge-props and use-render", "class-variance-authority and cn", "IntersectionObserver and computed style for sticky state", "Intl.DateTimeFormat/RelativeTimeFormat and a shared midnight timer", "No external icons; examples compose Tabler icons and Hexta Bubble"],
  limitations: "Sticky markers only detect the nearest element whose computed overflowY is auto/scroll/overlay; the page viewport is used otherwise. Position requires CSS sticky to have a suitable scroll container and no intervening layout/overflow issue. `date` parsing uses JavaScript Date semantics; date-only ISO strings may be interpreted as UTC and then display in local time, so callers with date-only business values should provide an explicit timezone-safe Date/format callback. `dateTime` is UTC ISO even though relative-day calculations use local calendar days. Labels are locale-formatted but the time zone is the browser's local zone. Marker is a visual row, not a live activity announcement or chat feed; caller handles ordering, event semantics and accessibility region naming. No browser or timezone tests were run.",
  flozioFit: "good",
  fitRationale: "Use for task activity histories, comments grouped by day, change logs or conversation timelines where dates help users scan chronology. Pair separator style with a real scroll region for sticky date labels; use default/border for standalone events or section headings. Avoid chat bubbles unless Flozio has a conversation workflow.",
  tags: ["timeline-marker", "activity-event", "date-separator", "sticky-date", "relative-time", "activity-feed", "conversation-timeline", "rtl", "border-heading", "date-formatting", "intersection-observer"],
  evidence: "Direct review of pinned components/ui/marker.tsx and all 7 marker-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Sticky positioning, Intl output and timezone behavior are source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "menubar", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] marker — Marker (7 examples)", "- [x] marker — Marker (7 examples)");
reviews += `\n## marker — Marker\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: menubar.`);
await writeFile(readmePath, readme);

console.log(`Reviewed marker and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: menubar.`);
