import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../component-research/reui/catalog.json", import.meta.url);
const catalog = JSON.parse(await readFile(file, "utf8"));
const rows = [
  ["Basic three-level trail", "Plain Home > Components > Breadcrumb; last item is the current page.", "Compact navigation hierarchy for shallow product/docs paths.", "breadcrumb basic hierarchy"],
  ["Collapsed trail with menu", "Home, ellipsis trigger, Components, current Breadcrumb; ellipsis opens a dropdown with Documentation, Themes and GitHub.", "Long paths with a real menu of hidden ancestors; menu entries are sample text and have no route handlers.", "breadcrumb collapsed dropdown"],
  ["Polymorphic links", "Basic three-level hierarchy with explicit anchor children supplied to each BreadcrumbLink.", "Useful when composing a link primitive with another anchor abstraction; hrefs are # placeholders.", "breadcrumb links composition"],
  ["Slash separators", "Three-level trail with slash glyphs in place of default chevrons.", "Dense paths or interfaces whose visual language uses slash separators.", "breadcrumb slash separator"],
  ["Icon-labeled trail", "Home, dashboard and settings icons accompany each path label.", "Short path labels where icons clarify meaning; icons are visual decoration in this sample.", "breadcrumb icons"],
  ["Ellipsis marker", "Home, decorative ellipsis, Projects and current ReUI page.", "Signals omitted ancestors; this ellipsis is not interactive and hides no actual navigation data.", "breadcrumb ellipsis"],
  ["Avatar-led organization path", "Vercel and @shadcn links use small avatar images, ending at Projects.", "Organization/user scoped projects; remote images and demo identities need replacement.", "breadcrumb avatar organization"],
  ["Double-chevron trail", "Dashboard > Resources > Documentation with paired-chevron separator icons.", "Alternate separator treatment for compact docs navigation.", "breadcrumb chevron icon documentation"],
  ["Checkout in a card", "A Home icon, Products link and bold Checkout page sit inside a compact card surface.", "Checkout or multi-step purchase context; sample links are inert placeholders.", "breadcrumb card checkout"],
  ["Checkout in a frame", "Same Home/Products/Checkout hierarchy inside a ReUI Frame panel.", "A framed navigation header above a contained workflow panel.", "breadcrumb frame checkout"],
  ["Unread-count path", "Inbox link carries a red outline count of 3, followed by Labels and current Important page.", "Inbox/filter hierarchy with live unread count; sample count is static and fictional.", "breadcrumb badge count inbox"],
  ["Icon-only home link", "Outlined square Home button (screen-reader text Home), followed by Help Center and Getting Started.", "Space-constrained navigation start; the button/link composition must retain correct keyboard/link semantics.", "breadcrumb icon-only home button"],
  ["Bullet separators", "Home > Components > Breadcrumb with short rounded horizontal bars instead of chevrons.", "Minimal editorial/docs hierarchy when a softer separator matches the system.", "breadcrumb bullet separator"],
  ["Button-like workspace path", "Home and Workspace appear as ghost buttons with icons; current Settings appears in a secondary button.", "Compact workspace navigation; interactive links use placeholder URLs and active item is styled as a button despite disabled-current semantics.", "breadcrumb workspace button"],
  ["Rich organization/document trail", "Framed path from a Vercel avatar to a shadcn account/avatar and email, ending in a document icon, title and filename.", "File manager or collaborative workspace hierarchy; content/identities are fixtures and long labels may wrap.", "breadcrumb frame avatar document"],
];
for (let index = 0; index < rows.length; index++) {
  const item = catalog.examples.find((entry) => entry.id === `breadcrumb/c-breadcrumb-${index + 1}`);
  if (!item) throw new Error(`Missing breadcrumb record ${index + 1}`);
  const [summary, appearance, fit, tags] = rows[index];
  item.summary = summary;
  item.appearance = appearance;
  item.interactionAndMotion = index === 1
    ? "Only the ellipsis DropdownMenuTrigger opens a menu; it uses the Button trigger and menu primitive. No custom animation logic is present; any open-state transition is delegated to the shared dropdown implementation."
    : "Static breadcrumb structure; no custom animation, timer, or changing state. Links are ordinary anchors unless composed with a button. The ordered list wraps items and allows word breaks in narrow containers.";
  item.propsAndDefaults = "Breadcrumb supplies nav aria-label=breadcrumb; BreadcrumbList is an ordered list; BreadcrumbItem is list item; BreadcrumbLink defaults to anchor; BreadcrumbPage marks aria-current=page and aria-disabled=true; separator/ellipsis are presentational and aria-hidden. Examples use placeholder hrefs unless described otherwise.";
  item.dependenciesAndAssets = index === 1
    ? "Breadcrumb, Button, DropdownMenu trigger/content/items, and shared icon placeholder."
    : index === 6 || index === 14
      ? "Breadcrumb, Avatar, external GitHub-hosted avatar images; #15 also uses Frame and icon placeholder."
      : index === 8 || index === 9 || index === 14
        ? "Breadcrumb, Frame/Card presentation components and icon placeholder."
        : index === 10
          ? "Breadcrumb and Badge; shared icon placeholder."
          : index === 4 || index === 7 || index === 11 || index === 12 || index === 13
            ? "Breadcrumb plus icon placeholder; selected examples compose Button."
            : "Shared Breadcrumb primitives and icon placeholder for default separator.";
  item.limitations = index === 1
    ? "Dropdown entries have no href/action in this sample; hidden levels are not generated from a path model."
    : index === 5
      ? "Ellipsis is decorative only; no hidden ancestors or menu."
      : index === 11
        ? "Home composition is button-like; href is a placeholder and should preserve anchor semantics."
        : index === 13
          ? "Current Settings is nested in a button while BreadcrumbPage marks the outer span disabled/current; inspect semantics before reuse."
          : "Most example hrefs are # placeholders; replace with real destinations and preserve current-page semantics. Demo identities/counts are illustrative.";
  item.flozioFit = fit;
  item.tags = tags.split(" ");
  item.evidence = "source-reviewed";
  item.sourceReview = "complete";
  item.flavorComparison = "complete";
  item.flavorDiff = [1, 2, 11, 13].includes(index)
    ? "Base UI composes BreadcrumbLink/DropdownMenu triggers with render; Radix uses asChild and wraps child elements. These are equivalent composition patterns with different APIs. Remaining markup and behavior match after import normalization."
    : "Base/Radix example markup and behavior match after import normalization. Their BreadcrumbLink wrappers differ in composition API: Base useRender/render with merged props, Radix Slot/asChild; breadcrumb structure, semantics and styles otherwise match.";
  item.reviewNotes = "Read the complete example in both flavors and both Breadcrumb implementations. Compared all 15 pairs. Source-only; no browser/live verification.";
  item.styleFlavorComparison = "complete";
  item.styleFlavorNotes = "Both wrappers share cn-breadcrumb styles: nav label, wrapping ordered list, inline-flex list items, aria-hidden separators/ellipsis, current-page semantics, and RTL-flipped default chevron. No theme-specific motion is implemented in these wrappers.";
}
await writeFile(file, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Enriched ${rows.length} Breadcrumb examples.`);
