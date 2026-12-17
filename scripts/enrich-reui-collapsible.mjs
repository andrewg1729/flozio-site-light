import { readFile, writeFile } from "node:fs/promises";

const url = new URL("../component-research/reui/catalog.json", import.meta.url);
const catalog = JSON.parse(await readFile(url, "utf8"));
const common = "Base/Radix examples have the same structure and behavior after import/trigger composition normalization; their shared Collapsible wrappers delegate to Base UI Root/Trigger/Panel or Radix Root/Trigger/Content.";
const entries = new Map([
  [1, {
    summary: "Order summary row that reveals shipping address and purchased items.",
    appearance: "Compact order card with order number, icon-only chevron button, shipped status pill, then two bordered detail rows for address and items. Content sits below the summary and uses small muted labels.",
    interactionAndMotion: "Uncontrolled disclosure, initially closed. Trigger is an icon button with screen-reader label; chevrons indicate state only through the accessible expanded state, without a custom rotation class. Base uses a 200ms measured-height transition with reduced-motion disabled; Radix uses 200ms collapsible keyframes with reduced-motion disabled.",
    propsAndDefaults: "No props exposed by the example. Root defaults closed; header trigger toggles. Fixed fixture order #4189, Shipped, one address and one item row. `h-48 max-w-xs` preview wrapper.",
    dependenciesAndAssets: "ReUI Badge, UI Button and Collapsible, IconPlaceholder. No remote assets or API. Base/Radix primitive implementations are separate packages.",
    limitations: "The button only reveals static fixture details; Billing/order management is not wired. No explicit icon rotation and no persistent or controlled state.",
    flozioFit: "Good pattern for compact expandable order, booking, or project rows where a status remains visible and secondary metadata is revealed on demand.",
    tags: ["collapsible", "order-summary", "details-disclosure", "status", "icon-trigger", "static-fixture"],
  }],
  [2, {
    summary: "Initially expanded notification preferences with three independent checkbox rows.",
    appearance: "Full-width outlined heading button with right-pointing chevron, followed by a bordered card of three divided preference rows. Push starts checked; email and SMS start unchecked.",
    interactionAndMotion: "Disclosure is initially open and uncontrolled. Chevron rotates 90 degrees from the trigger's expanded ARIA state. Checkbox state is independently uncontrolled. Base transitions measured panel height over 200ms; Radix uses open/closed keyframes; both disable motion for reduced-motion.",
    propsAndDefaults: "Root uses `defaultOpen`; Push `defaultChecked=true`, Email/SMS false. The title is also screen-reader-only within the button. Rows use Field/FieldLabel/FieldTitle.",
    dependenciesAndAssets: "UI Button, Card, Checkbox, Field primitives, Collapsible and IconPlaceholder. No network or external assets.",
    limitations: "Preferences are local defaults only: no names, save action, persistence, or settings service. No fieldset/legend around the checkbox group.",
    flozioFit: "Strong pattern for optional notification or privacy settings embedded in account setup; connect preferences to a real form and label group semantics.",
    tags: ["collapsible", "settings", "notification-preferences", "checkbox-group", "initially-open", "form-pattern"],
  }],
  [3, {
    summary: "Single FAQ answer disclosed inside a lightly padded card.",
    appearance: "Short card row with a text question on the left and muted down-chevron on the right; the answer appears beneath with a 12px top gap and 14px muted text.",
    interactionAndMotion: "Uncontrolled, initially closed. Chevron rotates 180 degrees on expanded state. Base animates measured height over 200ms and disables transition for reduced motion; Radix uses its collapsible up/down keyframes and disables animation for reduced motion.",
    propsAndDefaults: "No custom props. One question and static password-reset answer. Card uses compact vertical and horizontal padding; wrapper max width is 320px.",
    dependenciesAndAssets: "UI Card and Collapsible, IconPlaceholder. No remote assets/API.",
    limitations: "One independent disclosure only, without accordion single-open behavior, support link, or actual reset action. The answer copy is generic sample content.",
    flozioFit: "Useful for a short FAQ or inline help answer beside a form field; use an accordion primitive if several entries need coordinated single-open behavior.",
    tags: ["collapsible", "faq", "help-content", "card", "chevron-rotation", "static-copy"],
  }],
  [4, {
    summary: "Usage quota card that keeps the current spend and progress visible while expanding its cost breakdown.",
    appearance: "Billing card with cycle countdown and Billing button, inset spend/limit panel with a 90% progress bar, and a circular chevron control that overlaps the card's bottom edge. Expanded content lists four category totals.",
    interactionAndMotion: "Initially closed disclosure. Bottom-center icon button toggles four static cost rows. Base uses measured 200ms height transition; Radix uses open/closed keyframes; reduced-motion disables both. No dynamic recalculation.",
    propsAndDefaults: "Progress fixed at 90; values and cycle countdown are fixtures. Button labeled Billing has no handler. Root is uncontrolled and closed by default; content reserves transition styling only in Base flavor.",
    dependenciesAndAssets: "UI Button, Card, Progress, Collapsible, IconPlaceholder. No charting, billing API, or remote assets.",
    limitations: "Fixture arithmetic/story is inconsistent: visible `$18.08 / $20` does not reconcile with the four expanded cost rows, which total `$274.44`; `$200` has no clear label. Billing action is inert and no actual usage data is connected.",
    flozioFit: "Visual pattern for an expandable usage or invoice summary, conditional on replacing all sample figures with one internally consistent billing data model and defining the progress denominator.",
    tags: ["collapsible", "usage-summary", "billing", "progress", "cost-breakdown", "inconsistent-fixture-data", "static-card"],
  }],
  [5, {
    summary: "Controlled pricing field with an icon button revealing tax and discount inputs.",
    appearance: "Small Unit Pricing card with a visible base-price number input and adjacent sliders icon; expanded section adds Tax Rate and Discount numeric fields with percent suffixes.",
    interactionAndMotion: "Client component controls open state with React `useState`, initially closed. Toggle is a settings icon button. Base animates measured height over 200ms, reduced-motion off; Radix uses collapsible keyframes with reduced-motion off.",
    propsAndDefaults: "Base price defaults to 19.00; tax to 15%; discount to 0%. Inputs use type=number. No calculated total, validation, currency prop, or submit behavior.",
    dependenciesAndAssets: "React state; UI Button, Card, Field, InputGroup and Collapsible; IconPlaceholder. No external assets/API.",
    limitations: "Inputs do not affect a computed price and are not submitted or validated. Icon-only trigger has no explicit accessible name in source, and numeric inputs have no min/max/step constraints.",
    flozioFit: "Good progressive-disclosure pattern for optional advanced pricing controls, after adding a named toggle, real calculation and form validation.",
    tags: ["collapsible", "pricing", "advanced-settings", "numeric-inputs", "controlled-state", "form"],
  }],
  [6, {
    summary: "Deployment status message with its explanatory detail expanded by default.",
    appearance: "Dense stacked Frame with a successful deployment headline and right chevron; open body contains a short muted explanation in a framed panel.",
    interactionAndMotion: "Uncontrolled and initially open. Clicking the entire header toggles the body; chevron rotates 90 degrees. No explicit content animation class in either flavor, so disclosure follows primitive behavior without authored height/keyframe styling.",
    propsAndDefaults: "`defaultOpen`; title and body are fixed. Frame uses stacked/dense/small spacing. No status badge or deployment action.",
    dependenciesAndAssets: "ReUI Frame and UI Collapsible, IconPlaceholder. No external assets/API.",
    limitations: "Success, deployment details, and performance claim are static fixture copy with no deployment system behind them. Default-open body may be too verbose for repeated feed entries.",
    flozioFit: "Candidate for expandable activity-log or operation-status entries when details are secondary and the status itself is backed by real events.",
    tags: ["collapsible", "deployment-status", "activity-feed", "frame", "initially-open", "static-fixture"],
  }],
  [7, {
    summary: "Expandable API-key panel with copy and delete menus for each environment key.",
    appearance: "Dense framed API Keys section, open by default, with three rows for Production, Development and Staging. Each row has a lock marker, truncated key, and overflow menu; a plus icon is shown in the section header.",
    interactionAndMotion: "Disclosure is initially open. Per-row menu can copy a key and show Copied feedback, or delete that row from local React state. Plus button has no handler. Copy hook behavior is delegated to `use-copy-to-clipboard`; no custom disclosure animation class.",
    propsAndDefaults: "Local state starts with three hardcoded keys. Copy feedback is per rendered row; delete filters key by id. Dropdown aligns start. Header trigger wraps the visible plus Button inside its own button-like trigger.",
    dependenciesAndAssets: "React state, ReUI Frame and `use-copy-to-clipboard`, UI Button/DropdownMenu/Collapsible, IconPlaceholder, Clipboard API through hook. No backend or remote asset.",
    limitations: "Nested interactive button: the plus Button is inside CollapsibleTrigger, creating invalid/ambiguous button interaction and can toggle disclosure when clicked. Plus is inert; delete/copy are local demo actions and keys are fake. Row labels and keys are tightly truncated in a narrow 320px frame.",
    flozioFit: "Useful visual pattern for credential or environment-variable management, but separate the add action from the disclosure trigger and never place real secrets in a copyable demo fixture.",
    tags: ["collapsible", "api-keys", "secret-management", "copy", "delete", "dropdown-menu", "nested-interactive-control", "local-state"],
  }],
  [8, {
    summary: "Expandable user profile row showing activity, online time, and location details.",
    appearance: "Dense framed header with small avatar and @shadcn handle, plus a chevron; expanded body has three icon-and-label rows for last activity, online since, and Canada location with a circular flag image.",
    interactionAndMotion: "Initially open, uncontrolled; header toggles details and chevron rotates 90 degrees. No custom content motion styling in either source flavor.",
    propsAndDefaults: "Avatar source is fixed GitHub image with JD initials fallback, although image alt is `User`; location flag is a remote flagcdn SVG. All details are fixed copy.",
    dependenciesAndAssets: "ReUI Frame; UI Avatar and Collapsible; remote GitHub avatar and flagcdn image; IconPlaceholder. No data API.",
    limitations: "Profile, timestamps, location and both images are fixtures; user-facing remote image availability is required. Avatar alt does not identify the displayed @shadcn profile. No dynamic time localization or profile links.",
    flozioFit: "Compact disclosure pattern for a member row or collaborator summary when activity metadata is useful; bind to current profile data and use deliberate image accessibility text.",
    tags: ["collapsible", "profile", "activity-metadata", "avatar", "remote-image", "location", "initially-open"],
  }],
  [9, {
    summary: "Nested application navigation tree with selectable leaf pages and expandable folder rows.",
    appearance: "Small card containing icon-led Dashboard and Team folders with nested children, plus Billing, Settings, and Notifications leaves. Indentation and chevrons show hierarchy; the Real-time leaf is marked selected in local state.",
    interactionAndMotion: "Each folder owns an independent uncontrolled closed Collapsible; nested folders can open separately. Leaf click updates a selected id and active styling. Base uses measured 200ms height transition with reduced motion disabled; Radix uses 200ms keyframes with reduced motion disabled. Selection does not open ancestor folders.",
    propsAndDefaults: "Static `NavItem` tree; React `useState` starts selectedId at `real-time`. Folder rows are button triggers; leaves are Item elements with click handlers. No route change or keyboard tree-navigation model.",
    dependenciesAndAssets: "React state, UI Card and Item, Collapsible, IconPlaceholder. No external assets/API.",
    limitations: "Initially selected Real-time is hidden because its Dashboard and Analytics ancestors are closed. Leaf selection changes styling only; no navigation. Folder state is not controlled from selected route, and this is not a full ARIA tree pattern.",
    flozioFit: "Useful source pattern for nested dashboard or workspace navigation; synchronize open ancestors with route selection and use links plus a deliberate keyboard/navigation model in production.",
    tags: ["collapsible", "navigation", "nested-tree", "sidebar", "selected-item", "independent-folders", "route-not-wired"],
  }],
  [10, {
    summary: "Expandable file explorer tree with nested folders, selectable files, and a two-tab header.",
    appearance: "Compact code-project panel with Explorer and Outline tabs above a nested file/folder list. Folder rows use chevron/folder icons; leaves use file icons and hover-only download/trash actions.",
    interactionAndMotion: "Folders are independent uncontrolled disclosures, initially closed; chevrons rotate and content expands. Clicking a leaf sets local selected styling. Explorer tab is initially selected, but the tabs have no `onValueChange`; download and delete buttons also have no handlers. Base uses 200ms measured-height transition with reduced motion disabled; Radix uses 200ms keyframes with reduced motion disabled.",
    propsAndDefaults: "Static recursive `FileTreeItem` data. Root preview width 288px. Folder row indentation is calculated from level; selectedId starts null. Tab default is `explorer`.",
    dependenciesAndAssets: "React state, UI Button/Card/Item/Tabs/Collapsible, IconPlaceholder. No filesystem, router, or API integration.",
    limitations: "Outline is a nonfunctional tab, row actions are inert, and selecting a file only changes its active style. Folder disclosure supports click/primitive keyboard behavior but the overall nested list lacks full tree keyboard navigation and filesystem semantics.",
    flozioFit: "Strong visual pattern for a compact project/file browser or documentation outline, conditional on wiring file actions, tab content, route/selection, and an accessible navigation model.",
    tags: ["collapsible", "file-tree", "file-explorer", "nested-folders", "tabs", "selected-file", "inert-actions", "static-fixture"],
  }],
]);

for (const [number, details] of entries) {
  const id = `collapsible/c-collapsible-${number}`;
  const item = catalog.examples.find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing ${id}`);
  const difference = number === 3
    ? "Motion flavor difference: Base uses measured panel-height transition classes; Radix uses named up/down keyframes. Both respect reduced motion."
    : number === 5
      ? "Motion flavor difference: Base uses measured panel-height transition classes; Radix uses named up/down keyframes. Controlled open state and input content otherwise match."
      : number === 7 || number === 9 || number === 10
        ? "Trigger composition differs idiomatically: Base UI uses `render` composition and Radix uses `asChild`; class/data-state behavior and example logic match. Base panels use measured-height transition classes, while Radix panels use named keyframes."
        : "Motion flavor difference: Base uses measured panel-height transition classes and Radix uses named up/down keyframes where animation classes are present; both disable authored motion under reduced-motion. Example structure/logic otherwise matches after import and trigger composition normalization.";
  Object.assign(item, details, {
    sourceReview: "complete",
    flavorComparison: "complete",
    limitations: `${details.limitations} ${common} ${difference}`,
  });
}

await writeFile(url, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Enriched ${entries.size} Collapsible examples with source-grounded behavior and flavor comparisons.`);
