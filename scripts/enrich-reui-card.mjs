import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../component-research/reui/catalog.json", import.meta.url);
const catalog = JSON.parse(await readFile(file, "utf8"));
const rows = [
  ["Basic titled card", "Default-size card with title, description, body paragraph and full-width outline footer action.", "Static structure; action button has no handler.", "Simple explainer, settings or summary section with one action.", "card basic title description action", "Copy is generic fixture text; action is inert."],
  ["Bordered card header", "Default card with title/description header separated from body by a bottom rule; no footer.", "Static; border is enabled by CardHeader class.", "Card with a clearly separated heading.", "card header border description", "All sample copy is illustrative."],
  ["Tight separated sections", "Zero-gap, zero-padding card; compact header with action, body framed by top/bottom rules, footer action.", "Static; class composition controls section borders and spacing.", "Dense settings or action panel with two related actions.", "card tight sections actions borders", "Body text incorrectly describes a footer border; footer itself has border-none. Both actions are inert."],
  ["Ruled header and footer", "Card with border under header and footer, body text between, full-width footer button.", "Static; section rules come from header/footer classes.", "A card where both title and action need boundaries around content.", "card header footer borders", "Button is inert and copy describes appearance rather than user value."],
  ["Help notice with link action", "Compact help card with title, explanatory paragraph and link-style button plus external-link icon.", "Static; Button is rendered as a button rather than anchor and has no destination.", "Inline help with one external resource link after real URL/anchor semantics are added.", "card help link action", "Copy has benefits/claim guidance; link is not actually linked."],
  ["Help card with overflow menu", "Help card with header menu, body copy and small avatar/handle button in footer.", "Dropdown opens shared menu; menu rows and footer profile button have no handlers.", "Support/help content plus team actions when actions and person identity are real.", "card help dropdown avatar", "Menu trigger has no accessible label; all actions and profile identity are fixtures; remote avatar."],
  ["Image feature card", "Inset rounded grayscale photo, Trending badge, Featured marker, workflow blurb and Get Started button.", "Static image crop; no animation or handler.", "Editorial/product feature only with a truthful image and copy; not evidence of shipped product functionality.", "card image feature badge", "Random external Picsum image; alt says only 16:9; sample product claims and CTA are illustrative."],
  ["Hover zoom image card", "Fixed 24rem high full-bleed grayscale photo with bottom black gradient and white title/copy.", "Image scales to 110% over 500ms on hover; gradient darkens over 500ms. No reduced-motion rule.", "A featured case/article image when title remains readable and image is meaningful.", "card image hover zoom gradient motion", "Fixed height may crop on mobile/long copy; random external image; Base/Radix differ in padding override and heading size."],
  ["Image-led CTA card", "Edge-to-edge photo above centered Trending badge, short blurb and compact Get Started action.", "Static, no hover behavior.", "Image-first promotional card with real asset/copy/action.", "card image editorial cta", "Random external Picsum photo with ratio-only alt; sample product claim and button are placeholders."],
  ["Author profile image card", "Tall photo card with top/bottom gradients, overlapping verification-shaped SVG badge/avatar/name/email, New badge and bottom author copy.", "Image zooms to 110% over 500ms on hover; gradients remain static. No reduced-motion branch.", "Author/editor feature panel if identity and credentials are factual.", "card author profile image badge hover zoom", "Random external photo; image says James Brown but title says Nick Johnson; link #; custom verification mark visually implies a claim. Base/Radix heading markup/weight differs."],
  ["Layered depth card", "Default card content plus two offset card-colored bordered/shadowed rectangles behind it.", "Static three-layer depth illusion; no motion.", "One contained panel needing subtle stacked depth.", "card layered depth static shadow", "Needs a positioned parent; shadows and rear cards are decorative only."],
  ["Sign-in form card", "Compact email/password form card, show-password icon control, sign-in, divider/GitHub action and footer terms copy.", "Show/hide toggles password input type. Form submit is prevented; no auth. Eye control has accessible name.", "Authentication form layout reference after connecting validation, submission, OAuth and routes.", "card sign in password toggle form", "Hardcoded IDs, # links, no autocomplete/input state, preventDefault/no auth, inert GitHub action and legal claim copy."],
  ["Expandable billing usage card", "Billing title/CTA, usage amount/progress and five cost rows; collapsed state fades/clips and round toggle hangs below card.", "Click changes max-height 192px→500px over 500ms, fade overlay opacity over 300ms and chevron rotates 180deg over 300ms. No reduced-motion branch.", "Usage breakdown if values are live and expansion accommodates all rows.", "card billing usage expandable progress motion", "All values/90% are literals; max-height clips longer content; toggle lacks aria-expanded; billing action inert."],
  ["Deployment summary card", "Terminal icon over blurred fuchsia glow and light fuchsia gradient, success heading and four striped label/value rows.", "Static decorative blur/glow; no animation.", "Operational status card with actual deployment state.", "card deployment summary gradient status", "Success/live/version/region data is fictional; fixed fuchsia classes have no dark treatment."],
  ["KPI trend card", "Revenue heading with overflow menu, large value, green trend badge/arrow, divider and previous-month value.", "Static values; menu opens but all five actions including destructive Remove are inert.", "Single truthful KPI with derived direction and real actions.", "card kpi trend badge menu", "Constants are fixture values; positive boolean can contradict delta unless derived; menu actions do nothing."],
  ["Installed integration tile", "Live strip/menu, integration title and Installed badge, one-line description, three avatars plus +3 and full-width Open button.", "Dropdown opens with inert Edit/Copy link; other controls are static.", "Integration/team tile if status, collaborators and routes are real.", "card integration status avatars actions", "Live/Installed and +3 are hardcoded; external photos; Open/menu entries lack handlers; menu trigger is labeled."],
  ["Icon feature link card", "Primary icon tile, linked title, muted description and small View link with chevron.", "Static; both anchors use # and have no destination.", "A compact docs/resource or workflow shortcut after real content/routes are supplied.", "card icon link feature", "All copy is sample, both links are placeholders, static item constant."],
  ["Labeled resource card", "Bordered top strip with muted book icon and Documentation label, description and leading-link icon/text below.", "Static; anchor points to #.", "Documentation/resource pointer with actual destination.", "card label link documentation", "Copy is illustrative and href is a placeholder."],
];
const differences = new Map([
  [6, "Base DropdownMenuTrigger uses render with Button; Radix uses asChild with Button. Card/menu appearance and actions otherwise match."],
  [8, "Material styling difference: Base uses `p-0!` and 20px title; Radix uses `p-0` and 24px title. Same 500ms hover zoom/overlay behavior."],
  [10, "Title treatment differs: Base uses a multiline `text-2xl font-semibold` Author Profile; Radix uses `text-2xl font-bold` inline heading. Layout and image behavior match."],
  [15, "Base DropdownMenuTrigger composes with render; Radix uses asChild. KPI values/menu behavior otherwise match."],
  [16, "Base DropdownMenuTrigger composes with render; Radix uses asChild. Tile content and menu items otherwise match."],
]);
for (let n = 1; n <= rows.length; n++) {
  const item = catalog.examples.find((entry) => entry.id === `card/c-card-${n}`);
  if (!item) throw new Error(`Missing Card record ${n}`);
  const [summary, appearance, interaction, fit, tags, limitations] = rows[n - 1];
  item.summary = summary;
  item.appearance = appearance;
  item.interactionAndMotion = interaction;
  item.propsAndDefaults = `Card defaults size=default (other size is sm); section slots are CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter. Example-specific structure and event/state: ${interaction}`;
  item.dependenciesAndAssets = "Shared Card primitive and any source imports (Button, Badge, Avatar, DropdownMenu, Separator, Progress, Field/Input, icon placeholder); random Picsum/Unsplash/GitHub image in #6–10/#16. Exact flavor source paths/hashes are recorded in catalog.";
  item.limitations = limitations;
  item.flozioFit = fit;
  item.tags = tags.split(" ");
  item.evidence = "source-reviewed";
  item.sourceReview = "complete";
  item.flavorComparison = "complete";
  item.flavorDiff = differences.get(n)
    ?? "Base/Radix example structure, content and behavior match after import normalization. Both Card primitives are identical semantic div slots with default/sm size; no Card-specific flavor API difference.";
  item.reviewNotes = "Read both paired example sources and both complete Card primitives; compared all 18 example pairs. Also compared eight theme Card rules. Source-only; no live verification.";
  item.styleFlavorComparison = "complete";
  item.styleFlavorNotes = "Eight themes change Card silhouette/density: Lyra square, compact xs text and reduced spacing; Mira compact with rounded-lg; Nova/Vega rounded-xl; Maia rounded-2xl; Luma 4xl plus shadow-md; Rhea capped 4xl radius plus shadow-sm; Sera square with generous spacing. Cards clip overflow by default; image first/last child corners follow theme.";
}
await writeFile(file, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Enriched ${rows.length} Card examples.`);
