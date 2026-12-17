import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../component-research/reui/catalog.json", import.meta.url);
const catalog = JSON.parse(await readFile(file, "utf8"));
const rows = [
  ["Billing support conversation", "A Card headed by an avatar, agent identity and response-time line contains five alternating customer/agent message bubbles with hidden sender prefixes.", "Conversation preview or support-response sample; the claimed refund and transaction details are fixtures.", "bubble chat support alternating avatar card"],
  ["Deployment status thread", "Seven message bubbles compare secondary/default/muted/destructive/outline/tinted/ghost treatments; the ghost assistant answer expands to full row width.", "Operational conversation status, if messages and error details are real; this is an illustrative deploy/retry story.", "bubble chat variants deployment status"],
  ["Grouped handoff messages", "Four sender groups contain one to three tightly spaced bubbles, with accessible sender prefix once per group and a delivery timestamp.", "Handoff or incident conversation where consecutive messages should read as one turn; all transcript data is sample.", "bubble chat grouped handoff"],
  ["Message reactions", "Three bubbles show detached reaction pills at configurable sides; the middle reaction button toggles pressed state and count 3/4.", "Conversation reactions, with a real persisted count in production. The example only keeps local state.", "bubble reactions interactive count"],
  ["Expandable assistant answer", "A short lead paragraph sits in a muted bubble; Show more inserts three additional paragraphs, toggles label, and rotates a chevron 180 degrees.", "Long assistant/support answers that benefit from progressive disclosure; sample incident metrics are fictional.", "bubble collapsible answer motion"],
  ["Selectable response actions", "An assistant question is followed by three tinted response bubbles: two clickable choices and an outbound anchor. Selecting a choice renders the chosen user turn and a reply with follow-up buttons.", "Guided chat choices for a real workflow; button follow-ups are inert and all invoice/refund content is illustrative.", "bubble interactive quick replies actions"],
  ["Structured assistant response", "A user prompt and full-width ghost response with paragraphs, heading, list, inline code and a full-diff anchor.", "A readable assistant/release-note response composed from trusted React elements; link is a # placeholder.", "bubble assistant rich text code list"],
];
for (let index = 0; index < rows.length; index++) {
  const item = catalog.examples.find((entry) => entry.id === `bubble/c-bubble-${index + 1}`);
  if (!item) throw new Error(`Missing Bubble record ${index + 1}`);
  const [summary, appearance, fit, tags] = rows[index];
  item.summary = summary;
  item.appearance = appearance;
  item.interactionAndMotion = [
    "Bubble is static; data arrays render turns and sender labels. Alignment is a data attribute that moves end-aligned messages to the right. No live chat/network behavior.",
    "All seven variants are static. End alignment is CSS self-alignment; ghost is unframed and uncapped at 80% width. No live deployment or state changes.",
    "Static grouped messages; groups tighten vertical gaps, message alignments remain per Bubble. No timer or delivery update.",
    "One click handler toggles local reacted state; cheer count derives as 3 or 4 and aria-pressed follows it. Other reaction pills are static. No backend persistence.",
    "Controlled Collapsible toggles open via its Button trigger; the chevron rotates 180deg from a local data-open attribute with a CSS transform transition. No reduced-motion override is declared.",
    "Clicking either non-link option sets local picked ID and replaces choices with the selected message plus fixture response. The log option is an ordinary # anchor. Follow-up buttons have no handlers; no backend or persistence.",
    "Static JSX content; no Markdown parser or raw HTML. The full diff anchor points to #. No streaming or typing behavior.",
  ][index];
  item.propsAndDefaults = "Bubble defaults variant=default and align=start; variants are default/secondary/muted/tinted/outline/ghost/destructive. Align is start/end. BubbleContent defaults to div; examples compose styles and children. BubbleGroup is a flex column. BubbleReactions defaults side=bottom and align=end. There is no built-in messaging state or data API.";
  item.dependenciesAndAssets = [
    "Bubble, Avatar, Card and remote Unsplash agent avatar.",
    "Bubble only; turns are hard-coded local data.",
    "Bubble and BubbleGroup; local handoff fixture.",
    "Bubble, BubbleReactions, Button, Card; local React state and emoji content.",
    "Bubble, Button, Collapsible, icon placeholder; local React state.",
    "Bubble, BubbleGroup, Button, Card and icon placeholder; local React state.",
    "Bubble only; native React text/list/code/link elements.",
  ][index];
  item.limitations = [
    "Fictional support claims, name, invoice, amounts and SLA; external image. Static conversation is not a working support feature.",
    "Operational text and metrics are sample. No source-defined reduced-motion branch or responsive breakpoint; max width is 80% except ghost.",
    "Static fictional handoff and timestamp; no message delivery state.",
    "Reaction count only toggles locally; emoji rows are decorative and not interactive controls.",
    "No reduced-motion branch. Long hard-coded sample claims; chevron animation is brief CSS transform only.",
    "Follow-up buttons do nothing; chosen reply is fixture data; log href is #; selection is ephemeral local state.",
    "Diff href is #; copy makes release and product claims and must remain sample content.",
  ][index];
  item.flozioFit = fit;
  item.tags = tags.split(" ");
  item.evidence = "source-reviewed";
  item.sourceReview = "complete";
  item.flavorComparison = "complete";
  item.flavorDiff = index === 4 || index === 5
    ? "Base and Radix examples implement the same interaction/content. Base uses render on CollapsibleTrigger/BubbleContent; Radix uses asChild for composed children. The Base Collapsible trigger uses a render prop; no behavior change intended. Shared bubble styles are equivalent."
    : "Example content and behavior match after Base/Radix import normalization. The shared Bubble wrapper classes, variants and CSS data attributes are equivalent; Base BubbleContent uses useRender/mergeProps and render, Radix uses Slot/asChild.";
  item.reviewNotes = "Read both complete example flavors, both shared Bubble primitives, and all eight theme CSS sections. Compared all seven paired examples. Source-only; no live/browser verification.";
  item.styleFlavorComparison = "complete";
  item.styleFlavorNotes = "All eight themes preserve 80% max width, end alignment, full-width ghost, seven semantic variants and reaction placement. Visual flavor is materially different: Lyra is square/compact; Mira is compact with small type; Sera is square with roomier padding; Luma/Maia/Rhea use large soft radii; Vega is medium-rounded. Reaction pills also vary in radius, ring weight and type density. No theme adds a reduced-motion rule.";
}
await writeFile(file, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Enriched ${rows.length} Bubble examples.`);
