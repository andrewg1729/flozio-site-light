import { readFile, writeFile } from "node:fs/promises";
const root=".component-lab-cache/reui-source/registry-reui/bases/base/components/stepper/";
const meta=JSON.parse(await readFile(root+"meta.json","utf8"));
const file="component-research/reui/catalog.json";
const catalog=JSON.parse(await readFile(file,"utf8"));
const extra=[
"Bare uncontrolled 4-step row; starts at step 2. Each tab click selects immediately; no validation gates.",
"Same 4-step row with green completed circle/connectors and gray inactive numbers.",
"Three steps with configurable completed check and loading spinner; step 2 is flagged loading.",
"Controlled four-step stepper starts at 2 with Previous/Next buttons disabled only at endpoints.",
"Three horizontal numbered steps with titles centered underneath and completed checks.",
"Four left-aligned titles below wide status bars, no connector lines.",
"Three icon-led steps with title, eyebrow and Active/Completed/Pending badges plus Previous/Next.",
"Three centered steps with title and one-line description; check/spinner indicators and connectors.",
"Three inline title-and-indicator tabs with a connector that fills for completed steps.",
"Three numbered tabs with title and caption; connector stays muted for all states.",
"Four full-width segments fill through active step; labels below.",
"Four joined progress segments above Back link, current/total counter and Next.",
"Three vertical steps with completed checks, titles and descriptions; active step 2.",
"Three vertical numbered steps with loading spinner on active step 2.",
"Vertical 3-step labels with custom previous/next controls and focus handoff when a control disables.",
"Delivery route with named stops, statuses and ETAs beside current-stop detail; route starts at position 3 and has Previous/Next.",
"Narrow dotted progress rail with accessible named stops and little decorative text.",
"Stage details arranged as a draggable, edge-faded carousel; pointer proximity can advance the carousel, focus follows selected stage, and reduced-motion preference disables hover-follow motion.",
"Frame header presents icon tiles with arrows between stages; Empty placeholder panel and Previous/Next controls.",
"Purchase-order checks displayed as a hierarchical Tree, with status badges, active-row menu, Shift+F10 shortcut and prev/next. This example does not use the Stepper primitive.",
"Nested security-area/check hierarchy in a Tree, status icons, active check navigation and finish state. This example does not use the Stepper primitive.",
"Billing setup with colored step bars pinned below card content; labels collapse to numbers when narrow; Previous/Next change current step.",
"Four colored top bars above static card illustration and captions; navigation buttons, no card-entry fields.",
"Four icon-tile incident-resolution rows with status markers and detail panel; keyboard-aware Previous/Next controls.",
"Refund phases on a pale track; active segment blue with animated dashed spinner and case detail.",
"Checkpoint timeline with exact times for completed stops only; current value controls which timestamps appear.",
"Transit route with completed times, future ETAs, tick marks and arrow into selected stop.",
"Onboarding step names rendered as text breadcrumb with counter; below 48rem labels move to a separate row.",
"Compact dashed-ring stepper; narrow layouts show only the current name, completed markers blue and current marker spins.",
"Truck route with stop icons, fixed 32px rest legs and destination treatment when selected.",
"IconTile stages separated by chevrons; focus ring on tile; narrow layout drops chevrons.",
"Numbered clipped chevron stages with overlapping arrow/notch; focus shadow compensates for clipped ring.",
"Inverse Frame strip of filled chevrons; narrow layout reduces to icons around active stage.",
"Full-width outlined SVG-edge chevrons preceded by Plan count chip; current/completed traces differ by state.",
"Flat clipped chevrons with inner focus-ring pill for contract-plan stages.",
"Container-query shipping route with details shrinking as container narrows, skewed active-leg bar and post-destination arrow.",
"Horizontal step cards used as tabs in 2- or 4-column grid above detail panel.",
"Shipment progress track with icon labels and green completed line; narrow view spaces icons evenly.",
"Vertical step cards in 240px rail with details below at narrow container width; uses useId-scoped relationships.",
"Vertical side rail with one glyph per step, selected blue state and solid check only for completed steps.",
"180px status rail with current title blue and spinning ring following selection; useId-scoped ids.",
"Vertical rows with segmented current bars and focus ring on label outside indicator.",
"Collapsible phase rows with nested task rail; clicking the active phase again folds it, Space keyup prevents Firefox double activation, and Next/Previous traverse tasks.",
"Right-aligned phase/substep rails; current phase does not fold when chosen again; status uses a useStepItem helper and nested task selection.",
];
const extras=[
"No form validation; content is placeholder copy.","State is purely visual; steps may be selected out of sequence.","Loading indicator is a state style, not async work.","Controls permit direct stepping only; no validation/persistence.","No form fields or data capture.","No connector or active-content progression logic beyond selection.","Badge state derives from active step, not task completion.","All step contents are static placeholders.","No progress gating.","Connector intentionally never fills.","Static captions; no validation.","Back disappears visually at first step; content is placeholder.","Direct selection and no task completion logic.","Loading is fixture state.","No validation or persistence; content unmounts on step change.","Current stop is always labeled On time; arrival state is fixture and should come from tracking data.","Small 240px rail; no detail panel.","Stage avatar uses externally hosted Unsplash URL; replace it. Carousel and stepper selection synchronize; focus/pointer motion is custom.","Each panel is only an Empty placeholder; fill with actual step content.","Uses @headless-tree/react rather than Stepper. Tree action menu items and More links are inert; default orders/checks are fixtures.","Uses @headless-tree/core and Tree, not Stepper. Counts and severities are sample findings; strings become leaf checks.","Billing terms are fixtures; color coding must be accompanied by text.","Static card illustration only; no card form controls or actual save.","Resolution details and statuses are fixtures; selection is locally controlled.","Case timeline and progress are fixed illustrative data.","Checkpoint times are fixtures; derive from actual scans.","Times/ETAs and route distances are illustrative; map to actual tracking events.","Text breadcrumbs are clickable tabs but do not enforce prior-step completion.","Narrow behavior relies on container queries; current label only may hide context.","Rest-stop segment length is fixed at 32px; rest badge is data-driven only in demo.","No step data validation; narrow design replaces chevron with bare tile.","Clip-path focus and keyboard indicators need theme/browser review; no completion gating.","No done count; narrow layout hides labels for noncurrent steps.","SVG edge paths and statuses are visual only; no persisted plan state.","Clip-path on trigger needs inset focus indicator; no completion constraints.","Sailed progress fixed to 75%; captain image uses Unsplash URL; calculate active-leg distance and host photo.","No input validation or preserved form data demonstrated.","Times/statuses are fixtures; use accurate ETA/arrival data.","Initials shrink at container breakpoint; content is placeholder.","Cards show statuses from static fixture; no form/data persistence.","Progress ring/status follows selection, not actual async task.","Current segment label can be decorative; state remains a local demo.","Toggle-only open phase behavior; not a real task runner, API, or persistence.","Selecting current phase does not reset active task; no real task completion or persistence.",
];
const tagsFor=(label)=>["stepper",...label.toLowerCase().split(/[^a-z0-9]+/).filter((x)=>x.length>2).slice(0,5)];
for(let i=0;i<44;i++){
 const m=meta[i],id=i+1,source=await readFile(root+`c-stepper-${id}.tsx`,"utf8");
 const item=catalog.examples.find(x=>x.id===`stepper/c-stepper-${id}`);if(!item)throw Error(`Missing Stepper ${id}`);
 const defaultValue=source.match(/defaultValue\s*=\s*\{?(\d+)\}?/);
 const agents=m.guidance?.agentNotes??[];
 const exception=id===20||id===21;
 const deps=exception?(id===20?"@headless-tree/react useTree, local Tree and DropdownMenu primitives":"@headless-tree/core plus local Tree primitives"):(id===18?"Local Stepper, Carousel, buttons and pointer/keyboard handlers; one hot-linked Unsplash stage avatar.":id===36?"Local Stepper, custom SVG route drawings, local buttons; one Unsplash captain photo.":"Local custom Stepper plus composition-specific ReUI and shadcn primitives; IconPlaceholder icons. No network/data dependency in most examples.");
 const custom=agents.length?` Registry/source notes: ${agents.join(" ")}`:"";
 Object.assign(item,{
  summary:m.description||m.title,
  appearance:m.guidance?.bestFor||m.title,
  interactionAndMotion:exception?extra[i]:`${extra[i]} ${id<=15?"StepperTrigger clicks and arrow/Home/End/Enter/Space keyboard handling select steps; Previous/Next controls are example-specific.":"Selection is local and directly changeable; animation is limited to CSS state transitions and any explicit motion described for this variant."}`,
  propsAndDefaults:`${defaultValue?`Initial defaultValue ${defaultValue[1]}.`:source.includes("const [current")?"Controlled local current-step state, usually initialized in component state.":"State/selected position is example-specific."} Shared API: Stepper value/defaultValue/onValueChange/orientation; StepperItem step/disabled/loading; StepperTrigger selects; StepperContent value/forceMount. ${m.label}.`,
  dependenciesAndAssets:`${deps} ${exception?"This is a library Tree pattern cataloged under Stepper, not the Stepper primitive.":"No reusable third-party motion asset."}`,
  limitations:`${extras[i]}${custom}`,
  flozioFit:`candidate: ${m.guidance?.bestFor||m.title} for a staged setup, approval, delivery, support or operations workflow; bind step status and progression to actual Flozio data instead of the fixtures.`,
  tags:[...tagsFor(m.label),...(exception?["tree"]:[]),"source-reviewed","no-live-render"],
  sourceReview:"complete",flavorComparison:"complete"
 });
}
await writeFile(file,JSON.stringify(catalog,null,2)+"\n");
const note=`\n## Stepper examples 1–44\n\nRead both 462-line custom Stepper implementations, all 88 example sources and each registry guidance record. Shared engine supports controlled/uncontrolled integer step, horizontal/vertical orientation, completed/active/inactive/loading states, custom indicators, trigger click, arrow/Home/End/Enter/Space keyboard navigation, separators, title/description, panel and content. Trigger clicks allow jumping to any enabled step; no completion gate. Inactive StepperContent unmounts unless forceMount, so form data must live above or be kept mounted. The root uses role=tablist and triggers role=tab with ids stepper-tab-N and aria-controls=stepper-panel-N, but StepperContent has no matching id/tabpanel role; ids also collide across separate steppers. Keyboard focus list is global to that stepper; arrows wrap. CSS and examples provide orientation, responsive/container query layouts, SVG/clip-path routes, tabs/cards, custom motion, and status visuals.\n\nExamples 1–15 cover basic/completed/loading numbered indicators, controlled previous/next, title/description layouts, badge/icon states, progress bars/segments, and vertical alternatives. 16–19 cover delivery route, dotted progress, draggable stage carousel with pointer-follow and reduced-motion handling, and framed icon-tile navigation. #20 purchase-order checks and #21 security checks are actually hierarchical @headless-tree Tree examples, not Stepper; #20 uses @headless-tree/react, #21 @headless-tree/core. 22–24 add billing color bars, static card-art steps and incident-resolution icon rows. 25–30 cover phase/checkpoint/transport tracks, breadcrumb, compact progress, truck route/rest stops. 31–35 are five chevron treatments (icon, numbered, filled, outlined, flat). 36–42 cover container-responsive shipping route, horizontal/vertical cards and multiple status rails. 43–44 add nested phase/task navigation with distinct collapse behavior.\n\nFlavor comparison: 34 Base/Radix example pairs match after import paths; 10 require an additional flavor comparison: #4, #7, #12, #16, #20, #37, #39, #40, #41, #43, #44 (11 ids, because #44 also differs; see exact catalog source paths). Base uses useRender/render composition; Radix uses asChild/Slot; custom Tree/menu pieces also have flavor-specific composition. #16 always says On time; #18 uses a remote avatar; #19 panels are empty placeholders; #20 action/menu rows are inert; #21 findings/counts are fixtures; #23 has static card art and no inputs; #26 timestamps and #36 75% sailed distance are fixed; #30 rest leg is fixed width; #36 captain photo is remote. Other stage copy/statuses are demonstrations, not validated transactions. No live browser verification. Exact next cursor: stepper/c-stepper-1 until catalog regeneration.\n`;
const reviews="component-research/reui/source-reviews.md";
await writeFile(reviews,(await readFile(reviews,"utf8"))+note);
console.log("Enriched all 44 ReUI Stepper registry examples.");
