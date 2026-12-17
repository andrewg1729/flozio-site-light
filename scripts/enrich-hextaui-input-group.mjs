import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "input-group");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A single bordered input surface with one or more inline/block addons: leading/trailing icons or text, currency/domain affixes, keyboard hints, clear/password buttons, counters and submit actions. Sizes sm/default/lg are 32/36/40px tall. Addons can also occupy full-width block-start/block-end rows with separators. Textarea compositions grow vertically up to 16rem by default, with block footer controls/counter. Focus/invalid/read-only/disabled treatment is applied to the shared group shell by inspecting its control; RTL uses logical inline alignment.",
  motionAndInteraction: "InputGroup provides role=group, size context and a synced snapshot of control value/maxLength/disabled/readOnly. InputGroupAddon inline width morphs over 220ms as children change; clicking noninteractive addon space focuses the control, while buttons/links/form controls keep their own interaction. InputGroupClear appears when value is nonempty and control editable; it calls optional onClear after setting the input/textarea empty through execCommand or native setter plus bubbling input event. Escape also clears if not composing/readOnly and a clear control is registered. The clear icon fades/scales/blurs over 200ms and is removed from accessibility tree while hidden; it is removed from tab order even when visible. Password toggle changes input type, preserves selection, prevents mousedown from stealing focus, announces pressed state, and resets hidden on form submit/unmount; eye icons crossfade over 200ms. InputGroupTextarea auto-resizes by default, capped at 16rem, and animates changed height over 180ms unless reduced motion. InputGroupCount reuses InputCount near/limit announcements and number animation. Invalid field shake follows Input behavior.",
  variantComparison: "Compared all 17 examples: combined search/clear, password reveal, and autosizing message with counter/send action; block-start code header with copy action; copied share URL and search/action buttons; search filter with built-in clear; username prefix plus character count; disabled URL/copy control; search term with dropdown action; leading search/verified icons; invalid email with leading/trailing status; keyboard shortcut hints; loading search suffix with aria-live status; long values and affixes that truncate; password-only reveal; Arabic RTL search/currency/send groups; sm/default/lg groups; currency/USD and https/domain affixes; and autosizing reply textarea with attachment/counter/send footer. The examples expose all adornment positions and interactive controls; example-specific clipboard/network/loading logic is not built into the group.",
  propsAndDefaults: "InputGroup forwards div props, adds size=default (sm/default/lg), and itself has role=group. Addon accepts align=inline-start (inline-end/block-start/block-end) and separator=false. InputGroupButton wraps Hexta Button and defaults type=button, variant=ghost, size=xs (xs/sm/icon-xs/icon-sm). InputGroupInput forwards Input props and derives size/type visibility; type=password switches to text when revealed. InputGroupTextarea forwards textarea props and adds autoResize=true and shake=true. InputGroupClear defaults aria-label=Clear and accepts onClear/children; it is a tabIndex=-1 icon control. InputGroupPasswordToggle defaults aria-label=Show password, supports controlled revealed/onRevealedChange and emits aria-pressed. InputGroupCount derives value/maxLength from the context and accepts InputCount display options. InputGroupText forwards span props. `useInputGroup` exposes internal state and throws for components requiring a missing group.",
  dependenciesAndAssets: ["Hexta Input/InputCount and NumberFlow", "Hexta Button and Tabler X/Eye/EyeOff icons", "@base-ui/react/input and cn", "Hexta useAutosize, useInvalidShake, composed/merged refs", "Hexta useSizeMorph, flushSync and reduced-motion helpers", "Browser input events, selection APIs and optional execCommand clear path"],
  limitations: "This is a visual/control composition, not an input label, validation system, search implementation or submit handler. Every control still needs an accessible name, and decorative prefix/suffix text may need to be included in an accessible description where its meaning matters. Clear and password controls are not tab stops by default (clear is removed from tab order); keyboard users can clear with Escape when clear is present, and password reveal is button-controlled. Controlled input callers must update their value in response to the synthetic input event for clear to persist. The clear fallback dispatches a generic input Event; unusual input integrations may need a custom clear handler. `role=group` itself has no generated accessible label. Auto-resize is capped at 16rem and is disabled via autoResize=false. Copy/search/loading examples implement their app behavior locally. No runtime checks were performed.",
  flozioFit: "good",
  fitRationale: "Use for polished compact task search, project URL, currency/measurement, password or message-entry controls when an adjacent affordance truly belongs to the field. Pair with Field for labels/help/errors and keep actions clearly named; avoid stuffing multiple unrelated controls into one input surface.",
  tags: ["input-group", "input-addon", "prefix", "suffix", "clear-button", "password-toggle", "textarea", "autosize", "character-count", "search", "keyboard-shortcut", "loading-status", "rtl", "form-control"],
  evidence: "Direct review of pinned components/ui/input-group.tsx and all 17 input-group-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Control focus, synthetic input and responsive styling are source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "input-otp", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] input-group — Input group (17 examples)", "- [x] input-group — Input group (17 examples)");
reviews += `\n## input-group — Input group\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: input-otp.`);
await writeFile(readmePath, readme);

console.log(`Reviewed input-group and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: input-otp.`);
