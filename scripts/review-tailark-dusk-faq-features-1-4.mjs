import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('component-research/tailark');
const cp = path.join(dir, 'catalog.json');
const rp = path.join(dir, 'source-reviews.md');
const c = JSON.parse(fs.readFileSync(cp, 'utf8'));
let notes = fs.readFileSync(rp, 'utf8');
const data = {
  'dusk-faqs-one': {
    title: 'Dusk FAQs One',
    appearance: 'A clean FAQ section with a large left-aligned heading and a right column of five dashed-divider accordion rows. Questions open to a short answer; a support prompt and inline link follow the list.',
    motionAndInteraction: 'Client-rendered accordion controls toggle answer panels. The local Base UI Accordion styles animate panel height and swap down/up chevrons; Radix uses its open/closed height animation and rotates one chevron. Trigger hover underline and keyboard focus rings are styled in the kit primitives.',
    variantComparison: 'Base UI and Radix use the same five questions, answers, layout and support link. Radix explicitly sets type="single" and collapsible; Base omits those props and inherits Base UI defaults, so open/close semantics are not guaranteed to match. Both flavor primitives have different trigger styling and icon animation implementation.',
    propsAndDefaults: 'No component props; five hard-coded commerce FAQs about shipping, payments, order changes, international delivery and returns. Support link is href="#". Section uses 16/24 vertical padding and 2-column layout from md.',
    dependenciesAndAssets: 'Kit-local Accordion built on @base-ui/react/accordion or @radix-ui/react-accordion, plus Next Link and local Tailwind utility helper. No image or external motion library.',
    limitations: 'Commerce answers and policies are sample text and must not be presented as Flozio support commitments. Contact destination is a placeholder. FAQ data is not configurable; adapt question content and confirm the selected flavor’s accordion semantics.',
    flozioFit: 'Good pattern for a compact, real product FAQ or objection-handling section with keyboard-operable disclosure rows.',
    fitRationale: 'The split title/content layout keeps answers readable without card clutter. Only use verified Flozio answers and a real support destination.',
    tags: ['faq', 'accordion', 'disclosure', 'keyboard-interaction', 'support-link', 'marketing-section'],
  },
  'dusk-features-one': {
    title: 'Dusk Features One',
    appearance: 'A large two-tone headline sits above two uneven cards: a one-third pipeline card with a centered outlined square and offset floating square, and a two-thirds customer-context card with a wide blank gradient panel. Four short icon-led benefits form a row below.',
    motionAndInteraction: 'All content and card artwork are static. The overlapping squares and gradient panel are CSS-only decorative shapes, marked aria-hidden; there is no chart, screenshot, or animation.',
    variantComparison: 'Base and Radix have identical block markup and differ only in the kit-local Card import; visible card styling comes from the paired Card implementations.',
    propsAndDefaults: 'No props. Hard-coded headline and CRM sample claims; 2 cards become 2 columns at md and a 1:2 span arrangement at lg; four fixed benefit statements follow in up-to-4-column layout. Large gap increases at md/lg.',
    dependenciesAndAssets: 'Kit-local Card and Lucide ArrowLeftRight, Bell, LineChart, Users. No image, video, or animation dependency.',
    limitations: 'The decorative panels do not depict actual pipeline or customer data, despite the copy referring to product views. All CRM text is example content, not Flozio capability evidence. No configurable feature data.',
    flozioFit: 'Use only if a section needs two distinct product narratives and the abstract shapes can be replaced with truthful UI evidence or deliberately retained as decoration.',
    fitRationale: 'Uneven card sizing creates a clear primary/secondary hierarchy; the lower benefit row can summarize a workflow. Avoid implying the blank panels are functioning interfaces.',
    tags: ['feature-section', 'asymmetric-cards', 'abstract-illustration', 'benefit-row', 'lucide-icons', 'static'],
  },
  'dusk-features-two': {
    title: 'Dusk Features Two',
    appearance: 'A two-tone heading precedes three equal-height feature cards on larger screens. Each card combines concise copy with a different abstract CSS mock: overlapping account panels, a faded horizontal panel, or a small window-like frame with a floating preview. Four icon-led supporting points sit beneath.',
    motionAndInteraction: 'Static CSS illustrations and copy only; decorative card art is aria-hidden. No controls, real data visualization, or motion.',
    variantComparison: 'Base and Radix block markup is equivalent; only the kit-local Card import path changes.',
    propsAndDefaults: 'No props. Three hard-coded CRM feature cards and four supporting statements. Cards form 2 columns at md and 3 at lg; lower support points form 2 columns at sm and 4 at lg. Decorative shapes use masks, borders and shadows.',
    dependenciesAndAssets: 'Kit-local Card and Lucide ArrowLeftRight, Bell, LineChart, Users. No media assets or animation library.',
    limitations: 'The simulated panels contain no real product UI. Copy claims about ownership, reminders, shared timelines, routing and revenue are examples, not Flozio facts. Feature text is fixed in source.',
    flozioFit: 'Useful when three verified feature stories need equal emphasis and each can be supported by a genuine product visual.',
    fitRationale: 'The repeatable card rhythm supports parallel capabilities; use real UI details or label any illustration as conceptual so abstract placeholders do not read as shipped features.',
    tags: ['feature-section', 'three-column-cards', 'abstract-illustrations', 'supporting-benefits', 'lucide-icons', 'static'],
  },
  'dusk-features-three': {
    title: 'Dusk Features Three',
    appearance: 'Three tall, portrait cards form a 3-column showcase with each card’s caption beneath. The first layers a faux AI prompt tray over an external abstract photo; the second stacks a faux phone notification over a blurred profile photo and sample expense/income figures; the third layers a static download menu over a looping vertical video. All three compositions are CSS mockups, not working controls.',
    motionAndInteraction: 'The only motion is a background Pexels video with autoPlay and loop; source omits muted, playsInline, poster and controls, so playback depends on browser policy and has no explicit static fallback. The apparent prompt, phone card, and download menu are static divs; their cursor/hover styling does not implement actions.',
    variantComparison: 'Both flavors share the same card layout, copy, imagery and video. Base uses Button nativeButton=false with a render div for the faux download control; Radix wraps the div with asChild. This changes the UI primitive integration but does not make the mock control functional.',
    propsAndDefaults: 'No props. Three fixed illustrative captions for handoffs, alerts and shared timeline. Portrait cards are aspect-9/12. External Unsplash photos provide the first-card background and second-card profile imagery; video source is a fixed Pexels MP4 URL. The first two illustration containers are aria-hidden; download mock lacks equivalent outer hiding.',
    dependenciesAndAssets: 'Kit Card and Button; Next Image; Lucide download, microphone, plus, arrow, monitor/cloud icons; two external Unsplash image URLs and one external Pexels video. No JS animation library.',
    limitations: 'The input tray, notifications and download menu are nonfunctional mockups, and sample profile/financial values are not real product data. Video may fail autoplay with sound or without inline playback on some clients; there is no poster fallback. External media can change/disappear. Do not reuse CRM claims as Flozio facts.',
    flozioFit: 'A visually rich storytelling pattern for three sequential capabilities, provided each decorative interface is replaced with an authentic Flozio capture or clearly labeled concept.',
    fitRationale: 'Portrait panels let each feature tell a separate visual story. It is more asset-heavy and less suitable than source-grounded UI captures; never imply the fake controls work.',
    tags: ['feature-section', 'portrait-panels', 'mock-interface', 'external-video', 'autoplay', 'static-controls', 'product-story'],
  },
  'dusk-features-four': {
    title: 'Dusk Features Four',
    appearance: 'A two-tone heading leads into an asymmetric 2:1 card layout. The wide left card overlays a short handoff caption on a faded watch photo; the narrower right card presents an alert caption above a CSS-built phone notification mock. Both cards are rounded and cropped, with a thin inset border on the photograph.',
    motionAndInteraction: 'Static images and mock phone UI; no controls or animation. The phone composition is aria-hidden.',
    variantComparison: 'Base and Radix markup match; only the Card import path differs.',
    propsAndDefaults: 'No props. Fixed “Seamless handoffs” and “Proactive alerts” copy. Cards stack to one column, become two at md, and span 2:1 at lg. Watch and profile photos are fixed remote Unsplash URLs; phone card uses a second fixed Unsplash portrait twice for sharp/blurred layers.',
    dependenciesAndAssets: 'Kit Card, Next Image and remote Unsplash assets. No motion library or local UI screenshot.',
    limitations: 'Sample CRM copy, fictional profile name and financial values must not be presented as Flozio product evidence. The phone illustration resembles a real financial notification but is static. Remote images require host configuration and have no local fallback.',
    flozioFit: 'Conditional fit for two complementary product narratives, especially when a genuine product screenshot can replace the abstract phone composition.',
    fitRationale: 'The broad/narrow card contrast establishes hierarchy with little copy. Use only substantiated Flozio stories and visual assets, and keep any fictional concepts explicit.',
    tags: ['feature-section', 'asymmetric-cards', 'photo-overlay', 'phone-mockup', 'remote-images', 'static'],
  },
};

for (const [id, d] of Object.entries(data)) {
  const x = c.components.find((entry) => entry.id === id);
  if (!x) throw new Error(`Missing ${id}`);
  Object.assign(x, d, { reviewStatus: 'source-reviewed', flavorComparison: d.variantComparison, evidence: `Reviewed both Base and Radix block payloads and source hashes, plus relevant kit primitives and referenced assets at pinned MIT commit ${c.sourceRevision}. Source-inferred; not live-verified.` });
  for (const flavor of ['base', 'radix']) { x.flavors[flavor].sourceReviewed = true; x.flavors[flavor].reviewNotes = d.variantComparison; }
  notes = notes.replace(new RegExp(`^- \\[ \\] ${id} .*?$`, 'm'), `- [x] ${id} — ${x.title} (block, Base/Radix)`);
  notes += `\n## ${id} — ${x.title}\n\n${d.appearance}\n\n**Motion and input.** ${d.motionAndInteraction}\n\n**Flavor comparison.** ${d.variantComparison}\n\n**Configuration and dependencies.** ${d.propsAndDefaults} ${d.dependenciesAndAssets}\n\n**Limits and Flozio fit.** ${d.limitations} ${d.flozioFit} ${d.fitRationale}\n\n**Evidence.** ${x.evidence}\n`;
}
const done = c.components.filter((x) => x.reviewStatus === 'source-reviewed');
c.counts.reviewedComponents = done.length;
c.counts.reviewedFlavorPayloads = done.reduce((n, x) => n + Number(Boolean(x.flavors.base?.sourceReviewed)) + Number(Boolean(x.flavors.radix?.sourceReviewed)), 0);
c.reviewCursor = { nextComponent: c.components.find((x) => x.reviewStatus !== 'source-reviewed')?.id ?? null, nextFlavor: 'base' };
fs.writeFileSync(cp, JSON.stringify(c, null, 2) + '\n');
fs.writeFileSync(rp, notes);
const readme = path.join(dir, 'README.md');
fs.writeFileSync(readme, fs.readFileSync(readme, 'utf8').replace(/Source-reviewed: .*$/m, `Source-reviewed: ${done.length}/${c.counts.components} items; ${c.counts.reviewedFlavorPayloads}/${c.counts.componentBaseFlavorPayloads} Base/Radix payloads reviewed; live-verified: 0; cursor: ${c.reviewCursor.nextComponent}.`));
console.log(JSON.stringify({ reviewedItems: done.length, reviewedFlavorPayloads: c.counts.reviewedFlavorPayloads, cursor: c.reviewCursor }, null, 2));
