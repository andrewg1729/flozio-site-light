import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "dialog");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A responsive modal composition built on the Hexta Sheet shell: on phones it is a bottom drawer; at the sm breakpoint it centers with a rounded surface and defaults to max-width 32rem. Sizes are sm (24rem), default (32rem) and lg (42rem). Header, scrollable body and action footer are composable slots; a top-right close button appears by default and header reserves space for it. On mobile, footer actions stack in reverse order and use 40px height.",
  motionAndInteraction: "Dialog, Trigger, Portal, Backdrop and Close are Base UI Drawer primitives aliased/wrapped through Hexta Sheet. They supply open state, modality, focus management, Escape/outside dismissal, trigger focus return and nested drawer layering. The panel inherits Sheet's mobile drawer motion and, at sm+, adds a 200ms opacity/scale/vertical transition with 150ms exit; reduced-motion removes the scale/translate motion. Nested dialog content scales and steps upward according to nested drawer depth. Initial focus defaults to the popup itself for touch-opened drawers and Base UI's default focus behavior for other openings; callers can override initialFocus. DialogBody scrolls independently while header/footer remain outside its scrolling region. createDialogHandle allows detached triggers to pass payloads into a shared dialog.",
  variantComparison: "Compared all 11 examples: profile edit form with Cancel/Save close controls; controlled state and focus-return note; custom close action in the footer with the top-right close button hidden; payload-driven detached Ada/Linus triggers sharing one dialog; controlled rename form that resets its draft when reopened and commits only on submit; nested invite dialog plus destructive AlertDialog; no visible close button while Escape/outside/swipe remain available; RTL profile form and LTR username field override; long release notes in scrolling body; three size variants; and long terms content with footer actions outside the scroll body. These vary sizing, nested/controlled state, form composition, close affordance, payloads, direction and scroll layout.",
  propsAndDefaults: "Dialog/Trigger/Portal/Overlay/Close forward the corresponding Base UI Drawer APIs through Hexta Sheet wrappers; Dialog also accepts a typed payload render function and shared handle. DialogContent accepts Drawer Popup props plus size=default, showCloseButton=true and initialFocus; size is sm/default/lg. DialogHeader, Body and Footer forward div props; Body is independently scrollable. Footer adds showCloseButton=false to append a Close action. DialogTitle and DialogDescription forward Base UI semantic title/description props. createDialogHandle is the Drawer handle factory. Dialog root does not add a custom defaultOpen value; open/default behavior is delegated to Base UI/Sheet. Content defaults its initial focus by input type as described above.",
  dependenciesAndAssets: ["@base-ui/react/drawer", "class-variance-authority", "cn", "Hexta Sheet wrappers: Trigger, Portal, Overlay, Close and Content", "Hexta Button for built-in and composed actions"],
  limitations: "This is a generic dialog shell with responsive drawer presentation; it supplies no form state, persistence, async save, confirmation policy or product actions. DialogClose closes immediately, so asynchronous submission and dirty-form protection need caller logic. The standard dialog permits outside dismissal; destructive/irreversible confirmation should use AlertDialog or a deliberate caller policy. Focus/modal layering and physical motion are delegated to Base UI Drawer and Hexta Sheet and have not been runtime-verified. At narrow widths every size collapses to the same bottom-sheet presentation, so size mainly differentiates desktop width. Give the dialog an informative title/description and keep critical actions clear; scrollable content must not hide the footer's actions.",
  flozioFit: "conditional",
  fitRationale: "Use for focused task/project edits, lightweight detail or workflow steps that need the user's attention without leaving the current workspace. Prefer a page or side panel for broad multi-step work; use a dedicated alert dialog for destructive confirmation.",
  tags: ["dialog", "modal", "bottom-sheet", "responsive", "form", "nested-dialog", "detached-trigger", "payload", "scrollable-content", "sticky-footer", "focus-management", "rtl"],
  evidence: "Direct review of pinned components/ui/dialog.tsx and all 11 dialog-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Sheet and Base UI drawer focus/transition behavior is source-inferred and not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "drawer", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] dialog — Dialog (11 examples)", "- [x] dialog — Dialog (11 examples)");
reviews += `\n## dialog — Dialog\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: drawer.`);
await writeFile(readmePath, readme);

console.log(`Reviewed dialog and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: drawer.`);
