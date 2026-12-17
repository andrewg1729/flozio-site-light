import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "drawer");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A touch-friendly panel that enters from one of four edges: bottom by default, top, left or right. Vertical drawers fill the viewport width and cap height at viewport minus 4rem; horizontal drawers occupy 75% width (24rem at sm and above). It includes an optional swipe handle (shown by default for vertical directions), a dim/blur backdrop for modal mode, and composable header/body/footer areas. Nested drawers visually step and scale behind the front drawer. Safe-area padding is applied at the opening edge.",
  motionAndInteraction: "Base UI Drawer owns controlled/uncontrolled state, swipe tracking/velocity, momentum, snap-point semantics, focus and dismissal. The Hexta root defaults modal=true and swipeDirection=down; it shows a handle by default for up/down directions. Panel and overlay use 300ms drawer/opacity transitions, with exit duration scaled by swipe strength; while dragging transitions are disabled so the panel follows the pointer. Reduced motion makes panel movement instant and leaves opacity fade. Nested drawers in the same direction register with their parent, peek/scale, and dim the parent content; a different-direction nested layer gets a separate lighter overlay. Overlay stays at least 50% opacity while snap points are active. DrawerVirtualKeyboardProvider delegates visual-viewport/virtual-keyboard accommodation to Base UI. Swipe direction supports all four edges; RTL horizontal content reverses row order.",
  variantComparison: "Compared all 12 examples: adjustable daily-goal counter; controlled open state; photo actions with nested destructive AlertDialog; detached payload triggers sharing one details drawer; four swipe directions; delivery form with virtual keyboard provider; three-level nested plan/checkout drawers; non-modal right-side inspector; responsive notification panel switching down on small screens and right from 768px; RTL bottom and left drawers with explicit handle; long terms body with footer actions outside scrolling; and snap points at 20rem/full viewport for an expanding nearby-place list. The examples cover state, nesting, modality, payloads, keyboard, direction, responsive orientation and snap sizing; custom business state/actions remain in examples.",
  propsAndDefaults: "Drawer forwards Base UI Root props and adds showSwipeHandle; modal defaults true, swipeDirection defaults down, handle visibility defaults to true on vertical axes and false on horizontal axes, and snapPoints are passed through. Trigger, Portal, Close and VirtualKeyboardProvider forward their Base UI APIs. Overlay forwards Backdrop props and forceRender defaults to true only for nested layers needing separate overlay treatment. Content forwards Popup props and renders the portal, optional modal backdrop, viewport, optional parent-stack registration, and handle. Header/Body/Footer forward div props; Title/Description forward Base UI semantics. createDrawerHandle is the typed payload handle factory. There is no Hexta-specific size API; geometry is controlled by direction, snapPoints and caller CSS.",
  dependenciesAndAssets: ["@base-ui/react/drawer (state, gesture, velocity, snap points, focus and virtual keyboard behavior)", "Hexta Sheet DialogLayerProvider/useDialogLayer for layering", "cn", "CSS transforms, safe-area insets, backdrop-filter and visual viewport styles"],
  limitations: "This primitive is gesture-forward and should be used when a panel is a meaningful spatial extension of the current workflow. Modal defaults true; modal=false removes the backdrop and changes pointer-interception behavior, so use deliberately. Swipe handles are aria-hidden decorative gesture affordances; provide visible close/action controls for keyboard and discoverability. Snap-point dimensions accept Base UI values and may constrain vertical content to viewport height. Responsive direction changes in the example are tied to matchMedia and begin with a false server snapshot. Nested behavior and momentum are delegated to Base UI and not runtime-verified. Essential actions must remain usable without a swipe gesture; no live device verification was performed.",
  flozioFit: "conditional",
  fitRationale: "Use for task detail, mobile navigation/filters, contextual inspectors or a short focused workflow that benefits from staying over the current page. Use a dialog for focused desktop confirmation/editing and a normal page for deep work; avoid multiple nested drawers in routine flows.",
  tags: ["drawer", "bottom-sheet", "side-panel", "swipe-gesture", "snap-points", "nested-panel", "responsive", "virtual-keyboard", "non-modal", "payload", "rtl", "task-detail"],
  evidence: "Direct review of pinned components/ui/drawer.tsx and all 12 drawer-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Gesture, momentum and keyboard behavior are dependency-delegated and source-inferred, not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "dropdown-menu", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] drawer — Drawer (12 examples)", "- [x] drawer — Drawer (12 examples)");
reviews += `\n## drawer — Drawer\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: dropdown-menu.`);
await writeFile(readmePath, readme);

console.log(`Reviewed drawer and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: dropdown-menu.`);
