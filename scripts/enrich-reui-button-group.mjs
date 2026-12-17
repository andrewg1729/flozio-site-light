import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../component-research/reui/catalog.json", import.meta.url);
const catalog = JSON.parse(await readFile(file, "utf8"));
const rows = [
  ["Two-button segment", "Two adjacent outlined buttons share joined corners and borders.", "Small set of directly related actions; both buttons are inert examples.", "button group horizontal outline"],
  ["Button plus text input", "Outlined Button joined to a flexible text Input.", "Search/command entry with an adjacent action; placeholder only.", "button group input"],
  ["Document actions", "Outline button with file icon and Draft badge, Edit button and square Upload action.", "Document status and actions with an actual draft; all three controls lack handlers.", "button group document badge actions"],
  ["Split environment update", "Update button joined to a chevron trigger opening Production/Staging/Development menu.", "Primary action plus environment choice; menu is functional UI but no update action or environment state is wired.", "button group split dropdown environment"],
  ["Team collaboration toolbar", "Team button, three overlapping avatars and green 3 Live label, add/history icon buttons and options menu.", "Collaboration toolbar when presence, people and actions are real; icon-only controls lack accessible names and all sample identities/status are fixtures.", "button group team avatar presence toolbar"],
  ["Image edit controls", "Three joined square outline buttons for horizontal flip, vertical flip and rotate.", "Image editing toolbar with accessible descriptions still required; icon controls currently have no accessible names or handlers.", "button group icon image editing"],
  ["Branch and environment controls", "Branch dropdown set to main, pulsing production indicator, refresh and external-link icon controls.", "Deployment toolbar if current branch/environment are real; status ping loops indefinitely without reduced-motion handling and icon controls are unlabeled.", "button group branch deployment status ping"],
  ["Like count", "Outline Like button beside a fixed-width outline span reading 1.2K.", "Reaction/count display; neither updates nor has an accessible interaction/count relationship.", "button group like count"],
  ["Message composer with voice tooltip", "Nested groups join a send icon button to a message input and waveform addon with Voice Mode tooltip.", "Composer layout reference; send button is unlabeled and inert, voice addon is not a real button/action.", "button group composer voice tooltip"],
  ["Full pagination", "Previous, pages 1–3 and Next in one joined outline row.", "Pagination shape only; no current-page semantics, handlers or disabled boundary state.", "button group pagination full"],
  ["Compact pagination", "Nested group of small page-number buttons between compact left/right icon buttons.", "Dense pagination; arrows are unlabeled and no page is marked current.", "button group pagination compact"],
  ["Text alignment toolbar", "Four icon-only controls for left, center, right and justified alignment; each has an accessible label.", "Rich-text alignment controls after applying the selected value; currently inert.", "button group text alignment toolbar"],
  ["Vertical increment controls", "Vertically stacked outlined square Add and Subtract icon buttons with accessible labels.", "Numeric stepper controls; no displayed value or action is wired.", "button group vertical stepper"],
  ["Vertical tool stack", "Nested vertical stacks of search/copy/share and trash icon controls.", "Compact action palette; all controls have accessible labels but no handlers.", "button group vertical nested tools"],
  ["Star and project menu", "Star button with secondary 2.4k badge; dropdown offers Watch/Fork/Add to list/Share/Notifications/Report.", "Repository/project action menu; count and choices are static, no callbacks or active state.", "button group star dropdown menu badge"],
  ["Filter and search input", "Filter dropdown, flexible record-search input and X icon button.", "Filter/search toolbar; dropdown rows are inert and X has no name or clear handler.", "button group filter search input"],
  ["Conversation actions menu", "Conversation button joined to overflow menu for mute/read/report/block/share/copy/delete.", "Message-thread actions; controls are sample labels without callbacks; overflow trigger is unlabeled.", "button group conversation overflow menu"],
  ["Execute split button", "Primary Execute button, colored divider and chevron menu for commit/push/sync/amend actions.", "Command plus alternate commands; no command executes and trigger lacks an accessible label.", "button group split command dropdown"],
  ["Search with filter menu", "Search input with leading magnifier and icon-only overflow trigger for all/recent/archived.", "Record filtering toolbar; menu and text input are visual only; trigger has label.", "button group search filter dropdown"],
  ["Search action filter menu", "Search input and outlined Search trigger opening all/recent/archived menu.", "Compact filter/search action; no search handler and the menu trigger label says Search despite menu filtering.", "button group search action dropdown"],
  ["Create file menu", "File-name input joined to plus trigger with New File/Folder/Workspace menu.", "File creation entry point; input is unbound and menu items have no actions.", "button group create file menu input"],
  ["File tools with disabled folder", "Files, disabled Folder and Trash outline buttons, each with text and icon.", "File navigation/actions; disable state is a static example, all actions otherwise inert.", "button group file tools disabled"],
  ["Solid file segments", "Three primary segments for Files, Folder and Media separated by slim accent rules.", "Navigation/category choices; labels are not linked to state and Media uses an image glyph.", "button group segmented file categories"],
  ["Grid/list/table choices", "Three square outline view buttons with accessible labels.", "View mode selector; no selected state or view update is implemented.", "button group view modes grid list table"],
  ["NPS rating scale", "Prompt, joined 1–10 small square choices and Not likely/Very likely endpoint labels.", "Recommendation rating input with local selected button styling; no aria-pressed/radio semantics or submit action.", "button group rating nps state"],
  ["Avatar user selector and tools", "Select trigger shows selected user's avatar/name; dropdown lists four people with avatars; add-tag and settings icon buttons follow.", "Team/member selection with local selected value. Sample names/emails/photos are fictional/external; the trailing controls are inert.", "button group select avatar users"],
  ["Task status selector and search", "Status select begins at Completed with a colored dot; adjacent task search input.", "Task filtering toolbar; select has default value, status dots are visual only and search is not controlled.", "button group select status search"],
  ["Volume stepper and mute", "Minus button, middle volume percentage/Muted button, plus button.", "Local value changes in five-point steps clamped 0–100; reaching zero sets muted and increasing unmutes. Middle button only toggles muted state; no audio output changes.", "button group volume state stepper"],
  ["Follow count", "Small outline Follow button joined to static 2.4k followers text.", "Follow action/count pattern; no callback and fixture count.", "button group follow count"],
  ["Star count", "Primary Star button and bordered count label, both showing 2.4k.", "Favorite and count pattern; no callback and fixture count.", "button group star count"],
  ["Share count", "Primary Share button and muted 128 Shares text.", "Share action/count pattern; no callback and fixture count.", "button group share count"],
  ["Sort, views and create menus", "Sort dropdown; grid/list icon choices with local selected styling; Add New menu for project/domain/team.", "Grid/list toggles local state; sort/create menu entries are inert and view controls omit aria-pressed.", "button group sort view create dropdown state"],
  ["Environment and time-range selectors", "Two selects: icon-labeled Development/Staging/Production and recent/premium-style time ranges from 1h to 30d.", "Both selections update local state; the range includes an Observability Plus group label and does not filter a dataset.", "button group environment time range select"],
  ["Route/path/name selector", "Routes/Paths/Bot Name options with icons, local active styling and filter/sort/export dropdown.", "Choice changes local active appearance; menu commands are inert and there is no data export.", "button group route settings dropdown state"],
  ["Page-number strip", "Seven small square controls show previous, pages 1–5, next, with page 3 visually primary.", "Static pagination only; no disabled edges, current-page semantics or handlers.", "button group pagination current static"],
  ["Static view selector", "List/Grid/Table outlined icon controls with List styled as selected.", "Appearance-only selected view; no state handler or pressed semantics.", "button group view selector static"],
  ["Zoom stepper", "Zoom out, centered percentage and zoom in grouped in one row.", "Local zoom text changes by 10, bounded 10–200; it does not transform any content surface.", "button group zoom state stepper"],
  ["Media playback controls", "Joined square skip-back, play and skip-forward icon buttons with accessible labels.", "Player controls have labels but no media state/handlers.", "button group media playback controls"],
  ["Save split action", "Primary Save segment with dropdown for publish/draft/exit options.", "Dropdown is present; save/menu commands are inert.", "button group save split dropdown"],
  ["Vertical section navigation", "Four left-aligned outline buttons; Dashboard appears highlighted.", "Static vertical navigation appearance with no route or selection state.", "button group vertical navigation"],
  ["Model selector with tooltips", "Three icon/model buttons with Fast/Pro/Preview badges and explanatory tooltips; Claude is locally selected.", "Click changes local selected styling; tooltip copy and model/context claims are fictional, no model changes actually occur.", "button group model selector tooltip badge"],
  ["Order type selector", "Market/Limit/Stop/Stop-Limit buttons, icons and explanatory tooltips; Market selected locally.", "Click changes local selected style; trading options are illustrative and do not submit orders.", "button group order types tooltip"],
  ["Buy/hold/sell stance", "Three buttons use outline until selected, then primary; clicking selected choice clears it.", "Local exclusive-or-none selection; no radio/pressed semantics or trade action.", "button group stance selection state"],
  ["Sales pipeline stage control", "Previous and Next icon buttons flank a dropdown stage label, beginning at Proposal among five stages.", "Local stage index increments/decrements and dropdown can jump; endpoints disable correctly. No CRM record updates.", "button group pipeline stage dropdown state"],
  ["Environment selector with live indicator", "Development/Staging/Production buttons with tooltips; choosing Production conditionally adds a green Live text row.", "Local selection only; Live is hard-coded from the selected label, not actual system health.", "button group environment status conditional tooltip"],
  ["Time-interval selector", "Six compact icon-labeled choices from 1m to Auto with 1H initially highlighted.", "Click changes local selected styling; no chart/data interval changes.", "button group time interval selection"],
  ["Approval split menu", "Primary Approve segment and chevron menu for conditional approval, request changes or reject.", "Menu items are visual commands only; no decision action or confirmation.", "button group approval split dropdown"],
  ["Filter/export/view toolbar", "Filter and Export CSV buttons, export dropdown, grid/list controls with local selection; initial view is Grid.", "Only view choice changes local state; filter/export commands are inert; view controls omit pressed semantics.", "button group export view state dropdown"],
  ["Vertical dashboard navigation", "Dashboard/Analytics/Settings/Help vertical outline buttons with Dashboard selected locally.", "Click changes local active styling; no route switching or aria-current.", "button group vertical navigation state"],
  ["Filter/sort overflow toolbar", "Compact Filter and Sort buttons, divider, and overflow menu for copy/share/export/settings.", "Menu items and filter/sort are inert; accessible names on compact controls exist.", "button group filter sort overflow menu"],
  ["Create menu split control", "New button plus compact overflow trigger opens menu for Customer/Order/Invoice.", "Creation choices do not create records; primary New has no handler.", "button group create split dropdown"],
  ["Dashboard refresh/share menu", "Refresh icon, Share button, divider and overflow menu for dashboard edit/CSV/PNG actions.", "All commands are inert; refresh has an accessible name but the menu trigger is unnamed.", "button group dashboard toolbar refresh dropdown"],
  ["Collaborative publish toolbar", "Two viewer avatars, separator, Preview (label hidden below md), joined Publish/dropdown split for schedule/draft, and separate overflow menu for duplicate/history/archive/delete.", "Responsive source hides only Preview text below md. All actions are menu/button visuals without handlers; fixture viewers are external photos. Trigger labels exist for menu buttons.", "button group publish collaboration avatars responsive"],
  ["API request selectors", "Three compact dropdowns choose API service, environment and version; initial Resend API/Production/v2.", "Each choice updates local state. All entries are fixture data; no API request/configuration is performed.", "button group api selectors state"],
  ["Payout actions", "Static USD 12,480 balance with Hold; primary Release split button opens schedule/change destination/export/cancel actions.", "Payout choices are inert and amount is fictional. Do not present as a real payment function.", "button group payout money split dropdown"],
  ["Attachment download row", "Extra-small outlined filename/size button joined to a download icon button.", "Download trigger has accessible label but no file handler; document metadata is a fixture.", "button group attachment download"],
  ["Mode and credit cap selector", "Assist/Review/Auto options with icons, Review selected; separator and dropdown for 2k/10k/Unlimited credit cap.", "Mode and cap update local state only. Credit amounts and modes are sample product claims, not Flozio functionality.", "button group mode credits state dropdown"],
];

const customFlavor = new Map([
  [8, "Base renders the count as a span with render/nativeButton=false; Radix uses asChild around the span. Semantically the count is noninteractive in both."],
  [9, "Base tooltip trigger renders InputGroupAddon directly and relies on base provider semantics; Radix adds TooltipProvider and composes addon with asChild."],
  [24, "The Table icon mapping differs (Base Phosphor TableIcon, Radix GridNineIcon); all other visual structure matches."],
  [26, "Material API/render difference: Base Select uses object items, selected object and custom SelectValue renderer; Radix uses scalar ID, explicit options, placeholder and popper position. Radix dropdown visual content is simpler and selected trigger renderer is not carried over. This is not just a primitive import swap."],
  [27, "Material Select flavor difference: Base uses object `items`/defaultValue and custom colored-dot value renderer; Radix uses scalar `defaultValue=\"2\"`, explicit `value=status.value`, placeholder and popper positioning, omitting the selected-value color dot."],
  [33, "Material Select flavor difference: Base uses nullable value, items arrays and custom value renderers; Radix uses scalar values, explicit placeholders/options and popper positioning. Displayed selected icons/labels differ between the wrappers."],
  [41, "Both select the local model and show tooltips; Radix adds TooltipProvider and uses asChild instead of Base render for each trigger."],
  [42, "Both select the local order type; Radix adds TooltipProvider and uses asChild instead of Base render for each trigger."],
  [45, "Both select local environment; Radix adds TooltipProvider and uses asChild instead of Base render. Conditional Live marker behavior matches."],
  [48, "Radix variant inserts a ButtonGroupSeparator between export menu and view controls; Base has no separator there. Both otherwise share local view state and menu structure."],
  [54, "Both update three local selections; Radix uses asChild triggers instead of Base render for each dropdown."],
]);

for (let n = 1; n <= rows.length; n++) {
  const item = catalog.examples.find((entry) => entry.id === `button-group/c-button-group-${n}`);
  if (!item) throw new Error(`Missing Button Group record ${n}`);
  const [summary, appearance, fit, tags] = rows[n - 1];
  item.summary = summary;
  item.appearance = appearance;
  item.interactionAndMotion = n === 7
    ? "A status dot pulses through CSS indefinitely in addition to the group's static controls; no reduced-motion branch is declared."
    : [25, 26, 28, 32, 33, 34, 37, 41, 42, 43, 44, 45, 46, 48, 49, 54, 57].includes(n)
      ? "Only the described React local selection/value changes on click. No network, persistent state, or content operation is implemented."
      : "No custom motion or application state; ButtonGroup lays children into a joined control surface. Dropdown/select open behavior comes from shared primitives; menu choices are inert unless this entry explicitly says local state changes.";
  item.propsAndDefaults = `ButtonGroup defaults to horizontal; vertical stacks children and removes adjacent borders. It renders role=group. ButtonGroupText is a noninteractive layout slot; Separator defaults vertical. Example-specific layout/content: ${appearance}`;
  item.dependenciesAndAssets = "Shared ButtonGroup, Button and per-example imported controls (Input/Select/DropdownMenu/Tooltip/Badge/Avatar/Separator as described by source); IconPlaceholder supplies icons unless the example imports Remixicon directly. External avatars appear in #5/#26/#53. See exact source paths/imports in catalog.";
  item.limitations = /fictional|fixture|inert|no handler|unlabeled|unlabeled|placeholder/.test(fit.toLowerCase())
    ? `${fit} Any counts, identities, financial/operational claims and statuses are illustrative source content.`
    : `${fit} This is a source example, not a wired Flozio workflow; check accessible names and state semantics before adapting.`;
  item.flozioFit = fit;
  item.tags = tags.split(" ");
  item.evidence = "source-reviewed";
  item.sourceReview = "complete";
  item.flavorComparison = "complete";
  item.flavorDiff = customFlavor.get(n)
    ?? "Directly compared Base/Radix example files. Differences are the Base `render`/useRender composition versus Radix `asChild`/Slot where triggers or polymorphic children are used; Radix tooltip examples include TooltipProvider. Other props, sample state and intended layout match after import normalization. The shared ButtonGroup wrappers differ in child selector strategy (Base data-slot descendants/siblings versus Radix direct children); both define horizontal/vertical joining, but nested or nonstandard child structures should be checked against the selected flavor.";
  item.reviewNotes = "Read paired examples and both ButtonGroup implementations. Flavor comparison includes wrapper selector differences and source-specific composition/Select behavior noted for this record. Source-only; no live verification.";
  item.styleFlavorComparison = "complete";
  item.styleFlavorNotes = "Eight themes share joined edges, horizontal/vertical orientation, focus stacking and separator slot. Radius, border/shadow and spacing are inherited from each theme's button/input/select styles; examples add their own layout overrides. Styles are static except explicit pulse #7.";
}
await writeFile(file, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Enriched ${rows.length} Button Group examples.`);
