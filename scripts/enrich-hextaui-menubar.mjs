import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const catalogPath = path.resolve("component-research/hextaui/catalog.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const item = catalog.components.find((component) => component.id === "menubar");

Object.assign(item, {
  reviewStatus: "source-reviewed",
  appearance: "A compact, bordered menubar surface with horizontal scrolling by default; it can switch to a vertical stack. Top-level triggers are 28px high (36px on coarse pointers) with open/focus/disabled states; the whole bar grows to 44px on coarse pointers. A single accent highlight follows the open trigger, resizing and translating across the bar. Menus are portalled popup lists (minimum 12rem) with shared dropdown-menu styling: grouped labels, icons, shortcuts, destructive rows, checkbox/radio marks and nested submenus. Trigger can be icon-only with a square footprint when explicitly aria-labeled.",
  motionAndInteraction: "Base UI Menubar and Menu primitives own top-level menu switching, keyboard navigation, focus and open state; each menu root is composed from the Hexta DropdownMenu wrapper, and its popup/items reuse the dropdown-menu implementation. `useSlidingHighlight` observes open-trigger attributes and menu children, measures the trigger, and positions the absolute highlight; opening a menu moves it over 200ms, switching an already-open trigger updates the target, first appearance/resize/scroll/reduced motion positions instantly, and close fades it away. Trigger hover highlight is enabled only on hover-capable pointers and suppressed while a submenu is open. Popup defaults align=start, sideOffset=8, alignOffset=-4; min width=12rem. Item pointer selection inherits the dropdown menu's chosen blink and 120ms exit; keyboard selection omits the blink. Checkbox/radio/submenu defaults and reduced-motion behavior are inherited from DropdownMenu.",
  variantComparison: "Compared all 6 examples: full editor bar with File/Edit/View/Profiles menus, shortcuts, disabled actions, nested Share/Find submenus, checkbox and radio settings, and destructive logout; one disabled menu among active neighbors plus a fully disabled bar; file/edit menus with icon rows and destructive trash action; Arabic RTL File/Edit menus with shortcut/submenu; project bar with leading icons and an accessible icon-only More trigger; and a vertical Projects/Team/Billing bar whose popups open inline-end. These vary menu richness, disabled scope, icons, direction and orientation; the shared DropdownMenu owns popup item variants.",
  propsAndDefaults: "Menubar forwards Base UI Menubar props including orientation/disabled and accepts className/ref/children; the default rendered bar is horizontal. MenubarMenu forwards Base UI Menu Root props (controlled/uncontrolled open, disabled and children). MenubarTrigger forwards Menu Trigger props and infers icon-only styling from exactly one icon child; give icon-only triggers an accessible label. MenubarContent wraps DropdownMenuContent and defaults align=start, sideOffset=8, alignOffset=-4, with minimum width 12rem. MenubarPortal/Group/Label/Item/CheckboxItem/RadioGroup/RadioItem/Separator/Shortcut/Sub/SubTrigger/SubContent wrap the corresponding Hexta DropdownMenu parts and inherit their detailed props and close behavior. Shortcut is display-only; no app command handler is registered.",
  dependenciesAndAssets: ["@base-ui/react/menubar and menu", "Hexta DropdownMenu family (including direction, popup positioning, selection and menu animation)", "Hexta useSlidingHighlight and reduced-motion helper", "cn", "Examples use Tabler icons and Hexta KbdGroup"],
  limitations: "A menubar is a desktop-style persistent navigation/action strip, not a general replacement for page navigation or mobile menu. It can overflow horizontally and scrolls rather than wrapping; vertical mode requires suitable available space. MenubarShortcut contents only communicate a shortcut; they do not wire or execute it. Use a descriptive aria-label for the menubar and accessible names for icon-only triggers. Keep actions grouped and concise because popup width is constrained to the available viewport. Keyboard/focus and popup behavior are delegated to Base UI; no runtime verification was performed.",
  flozioFit: "conditional",
  fitRationale: "Use only on a dense desktop task workspace that has stable top-level action groups such as File/Edit/View, with real commands and keyboard navigation. For typical Flozio pages, standard navigation, a toolbar or row actions are clearer; a menubar is not automatically a modern visual upgrade.",
  tags: ["menubar", "desktop-workspace", "persistent-actions", "keyboard-navigation", "vertical-menubar", "rtl", "nested-submenu", "shortcut-hints", "disabled-menu", "sliding-highlight", "command-groups"],
  evidence: "Direct review of pinned components/ui/menubar.tsx, shared DropdownMenu implementation and useSlidingHighlight source, and all 6 menubar-folder example sources plus registry metadata at commit 2d312d6b3fca8be8d6af7ac5e301a0a674622296. Base UI menu keyboard behavior is source-inferred; not live-verified."
});

catalog.counts.reviewedComponents += 1;
catalog.counts.reviewedExamples += item.publishedExampleCount;
catalog.reviewCursor = { nextComponent: "navigation-menu", nextExample: null };
await writeFile(catalogPath, JSON.stringify(catalog, null, 2) + "\n");

const reviewsPath = path.resolve("component-research/hextaui/source-reviews.md");
let reviews = await readFile(reviewsPath, "utf8");
reviews = reviews.replace("- [ ] menubar — Menubar (6 examples)", "- [x] menubar — Menubar (6 examples)");
reviews += `\n## menubar — Menubar\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Example comparison.** ${item.variantComparison}\n\n**Configuration.** ${item.propsAndDefaults}\n\n**Fit and limits.** ${item.fitRationale} ${item.limitations}\n\n**Evidence.** ${item.evidence}\n`;
await writeFile(reviewsPath, reviews);

const readmePath = path.resolve("component-research/hextaui/README.md");
let readme = await readFile(readmePath, "utf8");
readme = readme.replace(/^- Source-reviewed: .*$/m, `- Source-reviewed: ${catalog.counts.reviewedComponents}/66; ${catalog.counts.reviewedExamples} examples reviewed; live-verified: 0; cursor: navigation-menu.`);
await writeFile(readmePath, readme);

console.log(`Reviewed menubar and ${item.publishedExampleCount} examples; ${catalog.counts.reviewedComponents}/66 components, ${catalog.counts.reviewedExamples}/653 examples; next: navigation-menu.`);
