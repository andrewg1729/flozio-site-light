import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "input");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A full-width single-line native input with a transparent/dark-adaptive surface, rounded-md corners, hairline border, visible focus ring and muted placeholder. Sizes are sm 32px, default 36px and lg 40px; coarse pointers use at least 16px text to avoid mobile browser zoom. Invalid/required/disabled/read-only/file/search states receive native-aware border, focus, opacity or file-button styling. InputCount can appear beneath it as tabular number/maxLength, with neutral, near-limit and destructive-at-limit colors.",
  motionAndInteraction: "Input wraps Base UI Input and forwards native input props/ref while adding size, htmlSize and shake=true. useInvalidShake listens to form submit/submit-button click/Enter and native invalid events, and only shakes when the control is invalid shortly after a submission attempt; it observes aria-invalid/data-invalid changes, shakes the nearest InputGroup or input for 400ms, and suppresses motion when reduced-motion is preferred. InputCount computes remaining characters and a near threshold of max(1, ceil(min(10% of max,20))) unless threshold is supplied; a polite sr-only status announces only transitions into near/limit states. NumberFlow animates the visible count. An attempted insertion at/over the limit triggers a 400ms shake bump if caret is collapsed and reduced motion is off. Search cancel button styling responds to hover. `useAutosize` is separately re-exported for caller-composed textareas; when enabled, it recalculates height on input/value/width changes, animates size differences over 180ms via WAAPI and honors reduced motion; Input itself does not invoke it.",
  variantComparison: "Compared all 14 examples: labelled email/autocomplete field; controlled project name with 32-character custom count; helper description; disabled prefilled workspace; image file picker; two-column first/last name grid; aria-invalid email with described error; long unbroken URL and placeholder wrapping; native required/email/pattern form validation; read-only API key; Arabic RTL labels with auto-direction email and name fields; sm/default/lg sizing; password/number/search/date/time native types; and email/search inputs paired with submit buttons or ButtonGroup. These are native input type/state/layout examples rather than separate controls. The counter example is a caller-managed count; InputCount is a reusable enhanced counter exported by the same source.",
  propsAndDefaults: "Input forwards Base UI Input props except native size, replacing it with visual size=default; htmlSize maps to HTML size; shake defaults true. Visual size choices are sm/default/lg. InputCount requires length, accepts maxLength=null, controlRef, threshold and announcement(remaining); it renders the numeric count and optional /max and has an sr-only role=status announcement. InputControl is HTMLInputElement|HTMLTextAreaElement. Input also re-exports useAutosize, useInvalidShake, composed/merged ref hooks and inputVariants. It does not add a label, description, errors or form validation rules; pass native type, name, required, pattern, autoComplete, disabled/readOnly, value/defaultValue and event handlers through.",
  dependenciesAndAssets: ["@base-ui/react/input", "class-variance-authority and cn", "Hexta useAutosize/useInvalidShake/useComposedRef/useMergedRef", "Hexta motion reduced-motion helper and NumberFlow", "No image/font assets"],
  limitations: "Use a real associated label or aria-label and connect helper/error/count text through aria-describedby. Native constraints only validate when the control participates in a form and caller provides required/pattern/type/min/max as appropriate. Invalid shake depends on form submission attempts and does not replace visible errors. InputCount's controlRef must point at the control counted; it counts JavaScript string length, which is UTF-16 code units rather than user-perceived grapheme clusters for emoji. InputCounter only targets the first eligible input/textarea in a Field when used through FieldCounter. `useAutosize` is a separate textarea helper and needs caller-controlled value/ref/enabled; the Input component stays a single-line input. No runtime/mobile behavior was tested.",
  flozioFit: "good",
  fitRationale: "Use for task names, search, dates, invite details and settings forms where standard text entry is the right interaction. Pair with Field for description/validation; use dedicated select, combobox or textarea components when the data or input length calls for them.",
  tags: ["input", "text-entry", "native-validation", "invalid-state", "submit-shake", "character-counter", "max-length", "mobile-input", "rtl", "file-input", "search", "date-input", "read-only", "disabled"],
  evidence: "Direct review of pinned components/ui/input.tsx, use-invalid-shake.ts, use-autosize.ts, and all 14 input-folder examples plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Source-inferred; no form/browser runtime checks were performed."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "input-group", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] input — Input (14 examples)", "- [x] input — Input (14 examples)");
reviews += `\n## input — Input\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: input-group.`);
await writeFile(readmePath, readme);

console.log(`Reviewed input and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: input-group.`);
