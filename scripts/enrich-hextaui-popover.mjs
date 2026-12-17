import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "popover");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A portalled floating panel anchored to a trigger, 18rem wide by default, with viewport-constrained max height and scrolling. It can sit top/right/bottom/left or logical inline sides, align start/center/end and flip around collision boundaries. Optional composition includes header/title/description, fields, actions, calendars, notification lists and nested popovers. The popup fades/scales open in about 150ms and animates height when dynamic content loads or expands; reduced motion keeps opacity-only opening.",
  motionAndInteraction: "Base UI Popover owns controlled/uncontrolled open state, trigger behavior, modal/nonmodal focus and dismissal, nested-layer ordering, positioning and collisions. Root samples computed trigger direction when it opens and wraps the positioner in DirectionProvider. Content defaults bottom/center, sideOffset=6, alignOffset=0, collisionPadding=8, 18rem width. A ResizeObserver on the inner sizer sets popup height from measured border box plus popup padding/borders. Repeated changes within 80ms mark resizing and enable height transitions; `data-sizing` clips vertical overflow while a resize runs, and transitionend/cancel or a 300ms fallback ends sizing. A quiet window removes resizing state after 80ms. Open/close opacity-scale transitions last 150ms (100ms exit); reduced motion keeps opacity only. Hover is opt-in through Base UI trigger props; the example opens after 200ms and stays while pointer is inside, closing after 150ms. createPopoverHandle supports detached triggers with typed payloads. Escape/outside/focus behavior is delegated to Base UI.",
  variantComparison: "Compared all 12 examples: dimensions form with Cancel/Apply close actions; controlled open state with external toggle and last-open reason; calendar selection that closes after choosing a date; multiple detached person triggers with one payload-driven panel; disabled trigger; opt-in profile hover card with 200ms open/150ms close; long unbroken multilingual content plus 40-row tall content; modal popover that locks page scroll; nested popover and popover inside Sheet; top/right/bottom/left placement and start/center/end alignment; notifications with simulated 700ms loading and animated height growth/collapse; and Arabic RTL content with logical inline-end placement. These vary presentation/composition; calendar, fetch, dimensions and data behavior are caller code.",
  propsAndDefaults: "Popover forwards Base UI Root props, including controlled/uncontrolled open, modal and handle/payload APIs. Trigger forwards Base UI Trigger props, including disabled, openOnHover, delay/closeDelay, render and handle/payload. Portal forwards portal props. Content forwards Popup props plus Positioner side/align/offset/anchor/collision/boundary/sticky/positionMethod and portalProps; defaults side=bottom, align=center, sideOffset=6, alignOffset=0, collisionPadding=8, width=18rem. Header forwards div props; Title/Description forward Base UI semantic parts; Close forwards Base UI Close props. createPopoverHandle is the typed detached-trigger factory. There is no dedicated mobile sheet breakpoint; content remains a positioned popover constrained to available viewport.",
  dependenciesAndAssets: ["@base-ui/react/popover and direction-provider", "cn", "ResizeObserver/transition events for animated height", "Hexta Button/Calendar/Skeleton in examples", "Tabler calendar/filter/bell/close icons in examples"],
  limitations: "A popover is an anchored short interaction, not a substitute for a page or persistent navigation. Keep content brief and ensure actions/fields remain usable at small viewports; the component does not switch to a sheet on phones. Modal mode locks/isolates the page; choose deliberately because outside interaction is constrained. The resizing observer needs browser ResizeObserver support; it degrades to ordinary max-height behavior if unavailable. The async/loading example is a simulated local timeout. Direction handling has a source edge case: an explicit LTR trigger nested under an inherited RTL DirectionProvider does not reset the inherited RTL direction. No focus, touch, collision or dynamic-height runtime checks were performed.",
  flozioFit: "good",
  fitRationale: "Use for compact task/project edits, filter controls, date selection, or contextual details that should remain anchored to a visible trigger and can be completed without leaving the workflow. For larger or mobile-critical forms, use a dialog/sheet or page rather than forcing a dense popover.",
  tags: ["popover", "anchored-panel", "form-popover", "calendar-popover", "dynamic-height", "resize-observer", "nested-popover", "detached-trigger", "payload", "modal", "hover-open", "rtl", "collision-placement"],
  evidence: "Direct review of pinned components/ui/popover.tsx and all 12 popover-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Base UI focus/dismissal/positioning and runtime resize behavior are source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "progress", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] popover — Popover (12 examples)", "- [x] popover — Popover (12 examples)");
reviews += `\n## popover — Popover\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: progress.`);
await writeFile(readmePath, readme);

console.log(`Reviewed popover and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: progress.`);
