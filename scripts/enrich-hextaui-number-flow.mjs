import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "number-flow");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "An inline tabular numeral whose changing digits roll vertically through a three-cycle strip of 30 rows; only changed places move. Grouping/decimal/currency symbols keep their Intl positions, while entering/exiting digits expand/collapse width and fade. It supports arbitrary typography via className, including large metric numerals or inline sentence/badge counts. Animated visual glyph columns are hidden from assistive technology; a single sr-only string exposes the formatted current value.",
  motionAndInteraction: "NumberFlow formats the number through Intl.NumberFormat/formatToParts and creates stable keys for integer place values, grouping, decimal, fraction and symbols so unchanged digits retain position. On value change, removed/added cells expand/collapse width and opacity; digit columns roll across a 30-row repeating 0–9 strip using Web Animations API and spring easing. `trend=auto` follows numeric direction, `up`/`down` select a full directional roll, and `shortest` chooses the shorter modulo-10 spin. Default duration=600ms and easing=easeSpring; animated=true. The component reads prefers-reduced-motion with an external store and directly updates instead of animating when reduced motion is active or Web Animations is unavailable. Animation start/finish callbacks fire for a batch of started animations; canceled/replaced batches do not call finish. Formatting symbols remain static. Explicit prefix/suffix strings are additional static symbols outside Intl formatting.",
  variantComparison: "Compared all 8 examples: adjustable standalone value with ±1/+111/random buttons; digit-position changes including 99→100; rapid 10-update burst with animation lifecycle callbacks; currency, percent, compact notation, fixed decimals, German grouping, signed percentage, Arabic-Indic digits and custom prefix/suffix; inline sentence count and BadgeCount/Button integration; Arabic RTL container with Arabic number locale; 200/600/1200ms and disabled animation comparison; and auto/up/down/shortest trend comparison on both upward and downward transitions. They demonstrate animation mechanics, Intl formats and embedding; all value changes/actions are caller-owned.",
  propsAndDefaults: "NumberFlow requires numeric value. It forwards span props except children/prefix (prefix is a component option); locales defaults en-US; format is Intl.NumberFormatOptions; prefix/suffix are optional strings; trend defaults auto and accepts auto/up/down/shortest; duration defaults 600ms; easing defaults easeSpring; animated defaults true; onAnimationsStart/onAnimationsFinish are callbacks. `formatChars`, `getSpinDelta`, NumberFlowProps and NumberFlowTrend are exported. There is no built-in compacting maximum, semantic label, live-region announcement or currency inference; pass Intl format options and surrounding accessible context.",
  dependenciesAndAssets: ["Intl.NumberFormat, formatToParts and locale numbering system", "Hexta easeSpring", "Web Animations API and matchMedia prefers-reduced-motion", "cn", "No external visual assets"],
  limitations: "Use for meaningful numeric changes such as a real message count, counter, amount or live product total; it is a renderer and does not validate, calculate, fetch or label the metric. It does not announce changes live, so choose a separate status/live-region policy for values users need announced. The screen-reader text is the Intl formatted current value but lacks a unit/context unless surrounding text provides it. Locale-specific digit rolling derives glyphs from formatted digit code points; custom prefix/suffix are literal and do not replace Intl formatting. A changing number of integer/fraction digits causes cells to enter/exit and shift layout; constrain/wrap the container where appropriate. Browser support for WAAPI/Intl options affects animation/format detail; no runtime or screen-reader checks were performed.",
  flozioFit: "good",
  fitRationale: "Use for real task/workspace counts, unread totals, elapsed/remaining values or measured product data where the change itself deserves subtle emphasis. Keep the number adjacent to its unit/meaning and avoid animated vanity metrics or fabricated dashboard values.",
  tags: ["number-animation", "animated-number", "counter", "metric", "currency", "percent", "compact-format", "internationalization", "arabic-numerals", "trend-direction", "reduced-motion", "inline-count", "badge"],
  evidence: "Direct review of pinned components/ui/number-flow.tsx and all 8 number-flow-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Intl formatting/WAAPI animation behavior is source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "pagination", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] number-flow — Number flow (8 examples)", "- [x] number-flow — Number flow (8 examples)");
reviews += `\n## number-flow — Number flow\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: pagination.`);
await writeFile(readmePath, readme);

console.log(`Reviewed number-flow and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: pagination.`);
