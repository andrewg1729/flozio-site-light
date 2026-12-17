import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "dropdown-menu");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A compact anchored popup (minimum 10rem/anchor width for the root menu, maximum 20rem or available viewport) with grouped labels, separators, 8px collision padding, inset rows, shortcut hints, destructive items, checkbox/radio indicators and nested flyouts. Items are 32px minimum for fine pointers and 44px on coarse pointers. The popup scrolls within available viewport height and fades/scales from its transform origin.",
  motionAndInteraction: "Base UI Menu supplies open state, focus, keyboard navigation, typeahead, selection and submenu behavior. Root keeps local mirrored open state for optional safe-area overlay but preserves a caller-controlled open prop. Root item selection closes by default; closeOnClick=false keeps it open. Checkbox/radio items default to staying open, with optional explicit close. For pointer clicks only, a non-cancelled chosen item is marked, blinking briefly while the popup exit is delayed 120ms; keyboard selection has no chosen blink. Opening clears the chosen state and samples trigger computed direction to position portals in RTL. Root popup defaults bottom/start with 4px gap; submenu defaults 0px side gap and -4px alignment. Popups fade/scale over 150ms; reduced motion uses opacity only. Checkbox/radio indicators fade/scale over 150ms (none under reduced motion). Optional showSafeArea overlays the rest of the UI while open and tracks the open submenu for its exclusion hole.",
  variantComparison: "Compared all 14 examples: account menu with groups/shortcuts/submenu/destructive logout; checkbox settings; controlled open state with one closing and one persistent item; disabled trigger/items; hover-open trigger using Base UI's openOnHover option; menu nested in Sheet with a submenu; end-positioned radio indicators; long multilingual labels and emoji; controlled radio group for layout position; detached row-action triggers sharing per-row payload and destructive local removal; RTL menu and submenu; safe-area overlay toggle with nested submenu; 40-item scrollable list; and a radio selection menu acting as a trigger-style project picker plus an extra action. These are compositions of the same menu primitives, not distinct menu engines.",
  propsAndDefaults: "DropdownMenu forwards Base UI Root props and adds showSafeArea=false; controlled open/defaultOpen and hover behavior are delegated to Base UI. Trigger/Portal/Group/Separator/Sub/Rad​​ioGroup forward corresponding primitives. Content defaults side=bottom, align=start, sideOffset=4, alignOffset=0 and collisionPadding=8; caller may configure anchor, collision strategy, sticky and portal props. SubContent defaults sideOffset=0 and alignOffset=-4. Item defaults variant=default, closeOnClick=true and inset=false. CheckboxItem and RadioItem default indicator=start, closeOnClick=false and inset=false. Label supports inset; Shortcut defaults its text direction to ltr inside a bidi-isolated wrapper. createDropdownMenuHandle supports shared detached triggers with typed payload. Content remains caller-composed; no trigger/button visual is imposed.",
  dependenciesAndAssets: ["@base-ui/react/menu, direction-provider, merge-props and use-render", "class-variance-authority", "@tabler/icons-react check/circle/chevron icons", "Hexta SafeAreaOverlay", "cn"],
  limitations: "Menu items are actions and selection surfaces, not a searchable command palette or full form. Keep primary actions visible and avoid hiding essential mobile actions in a small trigger. Checkbox/radio rows should usually remain open; callers opt in to closeOnClick where a selection should immediately commit and dismiss. Menus may be nested in Sheet via SafeAreaOverlay. Direction uses an explicit RTL trigger direction when opened, otherwise inherited provider direction; a nested explicit LTR trigger under inherited RTL may retain the inherited RTL direction. Shortcuts are display hints only and do not register keyboard shortcuts. Safe-area overlay, portal collision, keyboard behavior and responsive touch targets were source-inspected, not runtime-tested.",
  flozioFit: "conditional",
  fitRationale: "Use for secondary actions on task/project rows, view settings, or compact selection where the menu trigger and actions are discoverable. Do not use the menu as the only path to critical workflow actions; consider a dedicated command palette for broad search/actions.",
  tags: ["dropdown-menu", "row-actions", "nested-submenu", "checkbox-menu", "radio-menu", "destructive-action", "detached-trigger", "payload", "rtl", "safe-area", "keyboard", "responsive"],
  evidence: "Direct review of pinned components/ui/dropdown-menu.tsx and all 14 dropdown-menu-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Base UI positioning/focus/keyboard behavior is source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "empty", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] dropdown-menu — Dropdown menu (14 examples)", "- [x] dropdown-menu — Dropdown menu (14 examples)");
reviews += `\n## dropdown-menu — Dropdown menu\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: empty.`);
await writeFile(readmePath, readme);

console.log(`Reviewed dropdown-menu and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: empty.`);
