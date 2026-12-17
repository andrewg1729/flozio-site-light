import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../component-research/reui/catalog.json", import.meta.url);
const catalog = JSON.parse(await readFile(file, "utf8"));
const rows = [
  ["Default action", "Filled primary button labelled Default.", "Primary form or workflow action when it matches the real action hierarchy.", "button default primary"],
  ["Secondary action", "Secondary filled button labelled Secondary.", "Lower-emphasis adjacent action.", "button secondary"],
  ["Outlined action", "Bordered button on a surface.", "Secondary action or toolbar control.", "button outline"],
  ["Ghost action", "Unfilled text button with hover surface.", "Low-emphasis toolbar or inline action.", "button ghost"],
  ["Destructive action", "Destructive semantic-color button.", "Removal action only with a real confirmation/handler.", "button destructive"],
  ["Link-style action", "Primary text with underline on hover.", "Navigation only when rendered as a real anchor; this example is still a button.", "button link style"],
  ["Extra-small button", "Compact xs text button.", "Dense controls where hit-target constraints are addressed by context.", "button size xs compact"],
  ["Small button", "Small text button.", "Compact secondary controls.", "button size sm"],
  ["Large button", "Tall lg text button.", "Prominent action or CTA.", "button size lg"],
  ["Default-size button", "Default-size primary button.", "Baseline action scale.", "button size default"],
  ["Icon-only search", "Square icon button containing a search glyph.", "Toolbar search trigger; carries an accessible Search label.", "button icon search accessible"],
  ["Forward CTA", "Get Started text with trailing arrow.", "Forward navigation/action; source example has no handler or destination.", "button icon trailing cta"],
  ["Disabled loading action", "Disabled button with spinner and Please wait label.", "Static loading-state visual; use with truthful request state and announced status.", "button disabled spinner loading"],
  ["Download action", "Cloud-download icon followed by Download.", "Download trigger after a real file/action is wired.", "button icon leading download"],
  ["Invalid default action", "Default button with aria-invalid=true.", "Demonstration of invalid styling; invalid is generally meaningful on form fields, not an action button.", "button invalid state"],
  ["GitHub action", "Secondary button with GitHub mark and label.", "External repository link after the real URL and anchor semantics are supplied.", "button brand github"],
  ["Open project", "Secondary action with trailing external-link glyph.", "Open a selected project/resource; no destination in the example.", "button external link project"],
  ["Add item", "Outlined button with leading plus icon.", "Create/add workflow action with a real handler.", "button add icon leading"],
  ["Options control", "Outlined Options button with trailing sliders icon.", "Open filters/settings; example has no menu or handler.", "button settings options"],
  ["Settings action", "Ghost button with leading gear icon.", "Low-emphasis settings navigation/action.", "button settings ghost"],
  ["Logout action", "Ghost Logout button with trailing sign-out icon.", "Sign-out action only when wired to real auth state and any needed confirmation.", "button logout auth"],
  ["Delete account", "Destructive button with leading trash icon.", "High-impact deletion action; must be wired to confirmation and authorization.", "button delete account destructive"],
  ["Confirm removal", "Destructive button with trailing warning glyph.", "Confirm a real removal after a clear contextual review.", "button destructive warning"],
  ["Compact close", "Extra-small outlined X icon button with accessible Close label.", "Dismiss a closable surface; example has no close handler.", "button icon close accessible"],
  ["Compact notifications", "Small ghost bell icon button with accessible Notifications label.", "Open notifications; no count/state or handler included.", "button icon notifications accessible"],
  ["Large play control", "Large primary play icon button with accessible Play label.", "Media play action when connected to playback state.", "button icon play media accessible"],
  ["Back home anchor", "Primary text styled as button but rendered as an anchor to /.", "Navigation while retaining native anchor behavior; Base render API and Radix asChild differ.", "button anchor navigation"],
  ["Help center", "Link-variant button with question icon and label.", "Navigation to help after composing a real anchor destination.", "button link help icon"],
  ["Documentation link hover", "Link-style documentation label with external arrow that rotates 45 degrees on hover over 200ms default transition.", "Subtle hover affordance for a documentation link; keyboard focus does not rotate it and the example is not an anchor.", "button link hover icon motion"],
  ["Upgrade CTA", "Large primary action with leading lightning glyph.", "Upgrade entry point only with truthful plan/product context; no handler or pricing shown.", "button upgrade cta"],
  ["Send message", "Large primary button with trailing send glyph.", "Message submission when connected to a real composer and validation.", "button send message"],
  ["Invalid outline", "Outlined button with aria-invalid=true.", "Style-state reference; invalid semantics belong on an actual invalid field/control context.", "button outline invalid"],
  ["Invalid ghost", "Ghost button with aria-invalid=true.", "Style-state reference; invalid semantics are not inherently applicable to this button.", "button ghost invalid"],
  ["Email login", "Primary button with envelope glyph and Login with Email label.", "Authentication method selection when wired to an actual sign-in flow.", "button auth email"],
  ["Show-more label toggle", "Ghost button swaps Show more/Show less and down/up chevron on click.", "A label-only toggle; it does not expand content, expose aria-expanded, or connect to a region.", "button toggle label state"],
  ["Social icon row", "Six outlined square brand-icon buttons for Google, Facebook, X, GitHub, LinkedIn and Instagram.", "Brand/action row only after links/actions and accessible names are added; all six icon-only buttons currently lack names.", "button social icons row"],
  ["Like with count", "Primary Like button with thumb icon and separated static 456 count.", "Social reaction pattern only with a real action and live count; demo count is fictional.", "button reaction count"],
  ["Star with count", "Outlined Star button with separated static 589 count.", "Favorite/star action with real state; demo count is fictional.", "button favorite count"],
  ["Inbox unread count", "Outlined Inbox button and overhanging red +8 badge; button label includes unread count.", "Navigate to inbox with a truthful count; badge is decorative and hidden from AT because count is in aria-label.", "button inbox notification badge"],
  ["Search with shortcut", "Outlined Search button with search icon and Command+K keycaps; accessible label includes shortcut.", "Search dialog trigger if wired to keyboard shortcut and action; button itself has no handler.", "button search keyboard shortcut"],
  ["Copy link status", "Outlined icon-and-text button switches Copy/clipboard icon to Copied/check.", "Copies fixed https://reui.io and announces status in its accessible name; success resets after 1.5 seconds via hook.", "button clipboard copy status timer"],
  ["Tooltip icon copy", "Outlined square copy icon button with hover/focus tooltip; icon/name switches to check/Copied.", "Same 1.5-second copy hook plus tooltip. Tooltip is Base render composition vs Radix asChild.", "button clipboard tooltip"],
  ["Animated menu toggle", "Outlined square control crossfades and rotates menu/X icons over 200ms as local open state toggles.", "Changes button label and aria-expanded but does not show/hide an actual menu.", "button menu toggle icon motion"],
  ["Simulated save status", "Button cycles Save changes → spinner/Saving… → check/Saved, with fixed minimum width.", "Click starts a 900ms timeout to success, then success returns to idle after 2s; loading disables the button and sets aria-busy/live. First timeout is not cleaned up on unmount.", "button async loading success timer"],
  ["Messages unread count", "Outlined Messages button with a small outlined count badge and accessible total label.", "Notification navigation with truthful count; no handler and sample count 12.", "button messages badge count"],
  ["Pulsing live status", "Outlined Live button with an emerald dot and two offset ping rings, each 1.5s; second ring delayed 500ms, both repeat indefinitely.", "Deployment status ornament only for a true live/ready state; infinite motion has no reduced-motion branch.", "button status ping infinite motion"],
  ["New updates badge", "Primary Updates button with small success New badge.", "Updates navigation with truthful new-state indication; button has no handler.", "button updates badge status"],
  ["Notification icon count", "Outlined bell icon with overhanging red +8 badge and descriptive accessible name.", "Open notifications with truthful count; no handler in the visual sample.", "button icon notification badge"],
  ["Back link", "Link-styled Go back anchor with leading left chevron.", "History/navigation action after setting a valid destination; href is #.", "button back anchor link"],
  ["Back link hover", "Go back anchor with chevron translating left 4px on hover over 200ms.", "Small directional cue; source binds animation to hover, with no focus-visible equivalent.", "button back hover icon motion"],
  ["Expanding create FAB", "Round 40px plus button widens to 128px on hover over 300ms, moves plus left and fades in Create New.", "Desktop hover reveal only; label is opacity-hidden and no focus-within treatment expands it, so keyboard/touch discoverability is poor.", "button fab hover expand motion"],
  ["Payment method card", "Wide outlined button-like row with credit-card icon tile, title, and Visa/Mastercard helper line.", "Selectable payment method only with real methods/state; demo promise is placeholder and no action exists.", "button card payment method"],
  ["Sliding CTA arrow", "Pill primary CTA moves Get Started left 8px and slides/fades arrow in from the right on 300ms hover.", "Decorative hover feedback; no destination or focus-visible equivalent animation.", "button cta hover slide motion"],
  ["Search with tooltip shortcut", "Outlined icon-only Search control; tooltip shows Search and Command+K keycap.", "Tooltip appears through shared tooltip primitive; icon accessible label is present. No search handler or keyboard shortcut registration in this example.", "button tooltip shortcut search"],
  ["Profile button", "Primary button with 20px shadcn avatar and @shadcn handle.", "Account/profile trigger only when connected to a destination or menu; external avatar fixture.", "button avatar profile"],
  ["Outlined profile button", "Outlined profile control with 20px avatar and handle.", "Secondary account trigger; external demo avatar and no handler.", "button avatar profile outline"],
  ["Small profile button", "Small primary profile control with avatar and handle.", "Compact account trigger; avatar fixture, no handler.", "button avatar profile small"],
  ["Small outlined profile button", "Small outlined profile control with avatar and handle.", "Compact secondary account trigger; avatar fixture, no handler.", "button avatar profile outline small"],
  ["Social sign-in list", "Four stacked outlined buttons with colored Google, X, Facebook and GitHub logos and text labels.", "Sign-in choice layout; buttons have no provider callbacks or auth flow.", "button oauth social sign in list"],
  ["Social sign-in icons", "Four equal-flex outlined square icon-only provider buttons with accessible login labels.", "Compact provider selection row; all buttons are inert visual examples.", "button oauth social sign in icons accessible"],
  ["Local theme icon toggle", "Outlined square control crossfades/rotates sun and moon icons over 300ms; aria label names target mode.", "Only changes local icon state; it does not switch the page theme and has no aria-pressed state.", "button theme toggle icon motion"],
];

const importDiffs = new Set([27, 42, 49, 50, 54]);
for (let n = 1; n <= rows.length; n++) {
  const item = catalog.examples.find((entry) => entry.id === `button/c-button-${n}`);
  if (!item) throw new Error(`Missing Button record ${n}`);
  const [summary, appearance, fit, tags] = rows[n - 1];
  item.summary = summary;
  item.appearance = appearance;
  item.interactionAndMotion = new Map([
    [29, "Hover rotates the trailing arrow 45deg via CSS transition-transform; no explicit duration is set in this example. Not tied to keyboard focus."],
    [35, "Click toggles local isExpanded and swaps label/chevron immediately. It does not expand any content or expose aria-expanded."],
    [41, "Click requests Clipboard API writeText('https://reui.io'); on success the label/icon changes to Copied and a hook timer resets after 1500ms. If Clipboard API is unavailable it returns silently; rejected writes are console.error. Hook timer is not cleaned up and overlapping copies can race."],
    [42, "Same Clipboard API state/timer as #41; shared Tooltip wraps the icon button. Tooltip is trigger-driven, with no custom timing in this example. Hook timer is not cleaned up."],
    [43, "Click toggles local open state and accessible name/aria-expanded. Menu and content visibility are not implemented. Both icons crossfade/scale/rotate over 200ms."],
    [44, "Click starts a 900ms timeout to simulated success; then a 2s effect timeout returns to idle. Loading disables button and exposes aria-busy with polite live region. Only the reset timeout is cleaned up; request timeout is not. No reduced-motion override."],
    [46, "Two CSS animate-ping rings loop indefinitely at 1.5s, second delayed 500ms; ring is hidden from assistive tech. No reduced-motion branch."],
    [50, "Hover translates leading chevron left 4px over 200ms; no focus-visible equivalent. Anchor destination is #."],
    [51, "Hover expands width from 40px to 128px over 300ms, shifts plus icon, and fades label in over 300ms. Hover-only; no focus-within/touch behavior or reduced-motion override."],
    [53, "Hover moves CTA text left 8px and slides/fades arrow in over 300ms. No focus-visible equivalent."],
    [61, "Click toggles local light/dark icon state; sun/moon opacity, scale and rotation transition over 300ms. It does not modify the document/application theme and does not expose aria-pressed."],
  ]).get(n) ?? "No custom application state, timer, or animation in this example. Shared Button styles provide hover/focus/disabled/active feedback; any action requires an application handler. No example-specific reduced-motion logic.";
  const sampleProps = new Map([
    [1, "default variant/default size"], [2, "variant=secondary"], [3, "variant=outline"], [4, "variant=ghost"], [5, "variant=destructive"], [6, "variant=link"],
    [7, "size=xs"], [8, "size=sm"], [9, "size=lg"], [10, "default size"], [11, "size=icon; aria-label=Search"], [12, "default; trailing icon"], [13, "disabled"], [14, "default; leading icon"], [15, "aria-invalid=true"], [16, "variant=secondary"], [17, "variant=secondary"], [18, "variant=outline"], [19, "variant=outline"], [20, "variant=ghost"], [21, "variant=ghost"], [22, "variant=destructive"], [23, "variant=destructive"], [24, "size=icon-xs; variant=outline; aria-label=Close"], [25, "size=icon-sm; variant=ghost; aria-label=Notifications"], [26, "size=icon-lg; aria-label=Play"], [27, "render anchor href=/; nativeButton=false"], [28, "variant=link"], [29, "variant=link; group class"], [30, "size=lg"], [31, "size=lg"], [32, "variant=outline; aria-invalid=true"], [33, "variant=ghost; aria-invalid=true"], [34, "default"], [35, "variant=ghost; local click handler"], [36, "six outline icon-size buttons"], [37, "default with count 456"], [38, "variant=outline with count 589"], [39, "variant=outline; aria-label=Inbox (8 unread)"], [40, "variant=outline; aria-label=Search (Command K)"], [41, "variant=outline; aria-label changes Copy/Copied"], [42, "icon-size outline; aria-label changes Copy/Copied"], [43, "icon-size outline; aria-expanded and dynamic accessible name"], [44, "default; aria-busy, aria-live=polite, disabled while loading; min-w-32"], [45, "variant=outline; aria-label=Messages (12)"], [46, "variant=outline; aria-label=Deploy (ready)"], [47, "aria-label=Updates (new)"], [48, "icon-size outline; aria-label=Notifications (8)"], [49, "variant=link; render anchor href=#; nativeButton=false"], [50, "variant=link; render anchor href=#; nativeButton=false; group class"], [51, "CSS group-hover expands width; no semantic expanded state"], [52, "variant=outline; wide left-aligned content"], [53, "pill primary; CSS group-hover slide"], [54, "icon-size outline; aria-label=Search"], [55, "default with avatar and handle"], [56, "variant=outline with avatar and handle"], [57, "size=sm with avatar and handle"], [58, "variant=outline; size=sm with avatar and handle"], [59, "four outline provider buttons"], [60, "icon-size outline provider buttons with aria-labels"], [61, "icon-size outline; dynamic target-mode aria-label"],
  ]).get(n);
  item.propsAndDefaults = `Shared defaults: variant=default, size=default. Variants: default/outline/secondary/ghost/destructive/link; sizes: xs/sm/default/lg/icon/icon-xs/icon-sm/icon-lg. Example props: ${sampleProps}.`;
  item.dependenciesAndAssets = n === 13 || n === 44
    ? "Button, Spinner; #44 also uses React state/effects and icon placeholder."
    : [39, 45, 47, 48].includes(n)
      ? "Button and shared Badge primitive; icon placeholder for #39/#48."
      : [40, 54].includes(n)
        ? "Button, Kbd, Tooltip and icon placeholder."
        : [41, 42].includes(n)
          ? "Button, local use-copy-to-clipboard hook, icon placeholder; #42 also uses Tooltip."
          : [55, 56, 57, 58].includes(n)
            ? "Button and Avatar with external GitHub avatar image."
            : [36, 59, 60].includes(n)
              ? "Button and @remixicon/react branded SVG icons."
              : n === 61 || n === 43 || n === 51
                ? "Button, React local state and icon placeholder; #51 uses CSS group-hover only."
                : "Shared Button primitive; icon placeholder where shown.";
  item.limitations = n === 36 ? "Icon-only brand buttons lack accessible names and all have no destinations." :
    n === 35 ? "Label/icon toggles but content never expands; missing aria-expanded/controlled region." :
    n === 44 ? "Simulated success is not a save; first timeout has no cleanup and does not reflect request failure/cancellation." :
    n === 46 ? "The word Live and pulsing animation do not read actual deployment state; infinite motion ignores reduced motion." :
    n === 51 ? "Hover-only expansion does not address keyboard focus or touch; label remains hidden outside hover." :
    n === 61 ? "Local icon state is not wired to application theme; no aria-pressed." :
    [29, 49, 50].includes(n) ? "No real destination/anchor route in example; hover effect has no focus-visible equivalent." :
    n === 27 ? "Root destination is hardcoded; use actual routing and preserve native anchor semantics." :
    [15, 32, 33].includes(n) ? "aria-invalid is set on a button without an associated form-field validation context." :
    [37, 38, 39, 45, 47, 48].includes(n) ? "Counts and New/Live states are hard-coded sample values; replace with truthful state." :
    "Visual sample has no action handler unless noted; labels, status and sample counts are not connected to Flozio data.";
  item.flozioFit = fit;
  item.tags = tags.split(" ");
  item.evidence = "source-reviewed";
  item.sourceReview = "complete";
  item.flavorComparison = "complete";
  item.flavorDiff = importDiffs.has(n)
    ? "Directly compared Base/Radix example source. This pair changes composition APIs: Base UI uses render/nativeButton patterns (or render on TooltipTrigger); Radix uses asChild. Their shared styles and intended behavior match."
    : "Directly compared the paired examples. JSX behavior and content match after Base/Radix import normalization; underlying Button primitive differs (Base UI ButtonPrimitive with native polymorphic props versus Radix native button/Slot asChild), but this example does not exercise a material difference.";
  item.reviewNotes = "Read the complete Base and Radix example plus both Button primitive implementations. Directly compared all paired examples. Source-only; no browser/live verification.";
  item.styleFlavorComparison = "complete";
  item.styleFlavorNotes = "All eight themes share semantic variant roles, focus-visible ring and invalid-state classes, active press feedback, disabled opacity, and the same size family. Theme styling changes corner radii, border/shadow treatment, palette tokens and some density; no example-level theme state is implied by the shared primitive.";
}
await writeFile(file, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Enriched ${rows.length} Button examples.`);
