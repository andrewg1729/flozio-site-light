import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../component-research/reui/catalog.json", import.meta.url);
const catalog = JSON.parse(await readFile(file, "utf8"));
const rows = [
  ["Primary filled badge", "Default primary surface with foreground text; static span.", "Primary status or compact metadata label.", "primary filled"],
  ["Secondary filled badge", "Secondary surface and text; static span.", "Low emphasis classification label.", "secondary filled"],
  ["Destructive filled badge", "Destructive color surface with white text; static.", "Risk or destructive-state label, when the state is true.", "destructive status"],
  ["Success filled badge", "Success color surface with white text; static.", "Completed or healthy state label, when accurate.", "success status"],
  ["Info filled badge", "Info color surface with white text; static.", "Informational classification label.", "info status"],
  ["Warning filled badge", "Warning color surface with white text; static.", "Attention state, only when backed by real state.", "warning status"],
  ["Neutral outline badge", "Transparent fill with border and default text.", "Quiet metadata label beside content.", "outline neutral"],
  ["Primary outline badge", "Background surface, border, primary text.", "Primary category label with restrained fill.", "outline primary"],
  ["Destructive outline badge", "Background surface, border, destructive text.", "Compact error category when a filled alert is too strong.", "outline destructive"],
  ["Info outline badge", "Background surface, border, info text.", "Secondary informational marker.", "outline info"],
  ["Success outline badge", "Background surface, border, success text.", "Secondary completion marker.", "outline success"],
  ["Warning outline badge", "Background surface, border, warning text.", "Secondary attention marker.", "outline warning"],
  ["Primary soft badge", "Low-opacity primary tint, matching border and foreground.", "Subtle feature or category label.", "soft primary"],
  ["Destructive soft badge", "Low-opacity destructive tint and semantic foreground.", "Subtle error status, only for real errors.", "soft destructive"],
  ["Success soft badge", "Low-opacity success tint and semantic foreground.", "Subtle completion status.", "soft success"],
  ["Info soft badge", "Low-opacity info tint and semantic foreground.", "Subtle informational status.", "soft info"],
  ["Warning soft badge", "Low-opacity warning tint and semantic foreground.", "Subtle attention state.", "soft warning"],
  ["Three badge sizes", "Small, default, and large samples shown in one row.", "Pick a scale for compact inline metadata; all remain static.", "size comparison"],
  ["Pill counts and labels", "Full-pill radius across three sizes, numeric counts and New labels, plus outline/secondary/success-light samples.", "Compact count/status examples; test count width with real values.", "pill count size variants"],
  ["Icon-leading badge", "Outlined badge with a check icon before its label.", "A verified/completed marker only when the meaning is true; icon is decorative in this sample.", "icon leading semantic"],
  ["Dismiss affordance", "Outlined badge with a small ghost X button inside.", "Removable filter/tag only after wiring an accessible named button and removal callback; source omits an explicit accessible label.", "dismissible button"],
  ["Dot status badge", "Soft info pill with a small currentColor dot before the text.", "Presence/state label; color alone must not carry the meaning.", "status dot soft"],
  ["Link badge", "Outlined badge rendered as an anchor to #.", "Linked taxonomy only after replacing the placeholder URL; Base uses render, Radix uses asChild.", "link anchor"],
  ["Avatar name dismiss chip", "Outlined chip with 14px avatar, Alex label, and small X button.", "People/filter chip with a real identity and accessible removal action; external Unsplash image and unlabeled X in sample.", "avatar person dismissible"],
  ["Flag region badge", "Outlined chip with US flag image and USA label.", "Locale/region label only with a reliable asset and meaningful image alternative; flag service is external.", "flag locale external asset"],
];
for (let index = 0; index < rows.length; index++) {
  const item = catalog.examples.find((entry) => entry.id === `badge/c-badge-${index + 1}`);
  if (!item) throw new Error(`Missing badge source record ${index + 1}`);
  const [summary, appearance, fit, tags] = rows[index];
  item.summary = summary;
  item.appearance = appearance;
  item.interactionAndMotion = "No animation, timer, or state transition in the example. Keyboard/focus affordance comes from the shared Badge wrapper; any nested button/link must receive a valid accessible name and real behavior.";
  item.propsAndDefaults = index < 18
    ? `Badge variant=${index < 7 ? ["default", "secondary", "destructive", "success", "info", "warning", "outline"][index] : index < 12 ? ["primary-outline", "destructive-outline", "info-outline", "success-outline", "warning-outline"][index - 7] : ["primary-light", "destructive-light", "success-light", "info-light", "warning-light"][index - 12]}; default size; default radius.`
    : "Shared Badge supports variant, size (xs/sm/default/lg/xl), radius (default/full), className and polymorphic rendering; wrapper defaults to primary/default/default. This example overrides only the props described in its summary.";
  item.dependenciesAndAssets = index === 23
    ? "Badge, Avatar, Button, icon placeholder, external Unsplash avatar."
    : index === 24
      ? "Badge and external flagcdn SVG image."
      : index === 19 || index === 20
        ? "Badge and icon placeholder; dismiss sample additionally nests Button."
        : "Shared ReUI Badge primitive; no runtime asset.";
  item.limitations = index === 20 || index === 23
    ? "Nested X control has no accessible name or handler in the example; do not ship as a working dismiss chip without wiring it."
    : index === 22
      ? "Placeholder href is #."
      : index === 24
        ? "External flag image can fail; alt is US, but region meaning is duplicated by USA text."
        : "Visual example only; labels/counts are static and do not derive from application state.";
  item.flozioFit = fit;
  item.tags = tags.split(" ");
  item.evidence = "source-reviewed";
  item.sourceReview = "complete";
  item.flavorComparison = "complete";
  item.flavorDiff = index === 22
    ? "Base uses Badge render={<a href=\"#\" />}; Radix uses asChild around the anchor. Both resolve to the same visual anchor pattern."
    : "Example content and behavior match after Base/Radix import normalization. Primitive wrappers differ: Base UI useRender/mergeProps with render; Radix Slot with asChild. Variant classes and defaults match.";
  item.reviewNotes = "Read both example flavors and the complete Base/Radix Badge primitive implementations. Compared all 25 paired examples; only link composition differs. Source-only; no live verification.";
  item.styleFlavorComparison = "complete";
  item.styleFlavorNotes = "The shared primitive defines xs/sm/default/lg/xl dimensions and default/full radii. Theme-specific default radii are Vega/Nova/Mira sm, Maia/Luma 4xl, Rhea 2xl, Lyra/Sera square; full always remains pill-shaped. Semantic variant colors use theme tokens.";
}
await writeFile(file, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Enriched ${rows.length} Badge examples.`);
