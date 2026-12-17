import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "hover-card");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A compact portalled preview card anchored to a link/trigger, 16rem wide by default, with optional pointer arrow. It flips among top/bottom/inline-start/inline-end when space is constrained, scrolls when taller than available viewport, wraps long content, and animates changes in card height. The viewport supports transition between current/previous content with directional slide, blur and fade. The card can show profiles, link previews, remote data skeletons or other brief supplementary content.",
  motionAndInteraction: "Base UI PreviewCard owns hover/focus open behavior, delay/closeDelay, focus handling and popup positioning. The delay example identifies default trigger delay as 600ms; explicit examples use 150/200/250/300ms and one 100ms closeDelay. Root wrapper samples trigger computed direction when opening and applies a DirectionProvider for the portalled popup. Content defaults bottom/center, sideOffset=6 (10 with arrow), collision padding 8 and arrow=false. Positioner side is sampled on the next animation frame and then locked for the open instance, disabling further side collision flips so animated content size changes do not make the card jump. Popup enters at 250ms spring easing from slight scale/side translation, exits at 150ms; reduced motion leaves opacity-only transition. Positioner follows anchor movement over 200ms. Viewport height changes are morphed over 250ms; content replacement fades/slides/blurs current/previous children over 300/200ms according to activation direction, reduced motion keeps opacity only. Arrow fades in and rotates/positions to match the resolved side.",
  variantComparison: "Compared all 11 examples: profile mention previews shared across multiple people with typed payload; arrow preview above an anchor; async repository preview with a 900ms simulated fetch and skeleton until loaded; externally controlled open state that reports Base UI's reason; default versus fast 150ms open/100ms close delay; detached team-name triggers sharing one payload card; inline link preview within prose; long unbroken URL/copy constrained to viewport and scroll; rich repository preview with metadata and a separate destination link; Arabic RTL card with an LTR handle; and top/inline-end/bottom/inline-start placement variants. These vary trigger topology/content/placement; they reuse one PreviewCard implementation. Async fetching, skeleton, profile data and link semantics are example/caller code.",
  propsAndDefaults: "HoverCard forwards Base UI PreviewCard Root props including open/defaultOpen and onOpenChange. Trigger forwards PreviewCard Trigger props including href/render, delay and closeDelay. Portal forwards Portal props. Content accepts Popup props plus Positioner side/align/offset/anchor/collision padding/avoidance/boundary/sticky/positionMethod/disableAnchorTracking and portalProps; defaults side=bottom, align=center, arrow=false, sideOffset=6 (10 with arrow), alignOffset=0, collisionPadding=8. Content width defaults 16rem and can be overridden. createHoverCardHandle supports detached triggers and typed payload render functions. Arrow forwards Base UI Arrow props. There is no built-in fetching, loading, profile layout, action menu or explicit mobile alternative.",
  dependenciesAndAssets: ["@base-ui/react/preview-card and direction-provider", "Hexta useSizeMorph for animated viewport sizing", "cn", "CSS transitions and optional Base UI arrow", "Examples use Hexta Avatar/Skeleton and Tabler icons"],
  limitations: "A hover card should preview brief supplementary information that is also available from the linked destination; do not place essential controls or long-form workflows inside a hover-only surface. The base delay is long enough to avoid accidental pointer passes but the card is less discoverable on touch; use a visible navigation or detail affordance there. Async example data is a simulated local promise, not shipped repository fetching. Position locking intentionally keeps the first resolved side for the open session; if the anchor/content moves substantially during that session, callers should consider closing/reopening. Direction detection has a source edge case: explicit LTR trigger direction does not override an inherited RTL provider because only sampled RTL is preserved explicitly. Base UI hover/focus and collision behavior was not runtime-checked.",
  flozioFit: "conditional",
  fitRationale: "Use for lightweight previews of task owners, linked projects or references when a link already provides the full detail page and the preview is useful on hover/focus. Keep task actions and key status information available in the main interface, with an equivalent touch-accessible path.",
  tags: ["hover-card", "preview-card", "profile-preview", "link-preview", "detached-trigger", "payload", "async-content", "skeleton", "arrow", "collision-placement", "rtl", "hover-delay", "supplementary-info"],
  evidence: "Direct review of pinned components/ui/hover-card.tsx and all 11 hover-card-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Base UI trigger/focus/collision behavior is source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "input", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] hover-card — Hover card (11 examples)", "- [x] hover-card — Hover card (11 examples)");
reviews += `\n## hover-card — Hover card\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: input.`);
await writeFile(readmePath, readme);

console.log(`Reviewed hover-card and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: input.`);
