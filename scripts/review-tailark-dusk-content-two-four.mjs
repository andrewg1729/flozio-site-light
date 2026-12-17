import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('component-research/tailark');
const cp = path.join(dir, 'catalog.json');
const rp = path.join(dir, 'source-reviews.md');
const c = JSON.parse(fs.readFileSync(cp, 'utf8'));
let notes = fs.readFileSync(rp, 'utf8');
const data = {
  'dusk-content-two': {
    appearance: 'Text-only editorial split: a large left headline balances a right narrative paragraph, followed by two compact side-by-side benefit statements with inline Zap and Cpu icons. Spacious baseline alignment and no image or decorative panel.',
    motionAndInteraction: 'No section-level motion or interactive controls. Icons are static Lucide SVGs.',
    variantComparison: 'The Base and Radix render trees and copy match. The source hashes differ because kit Button imports/composition differ, but the Button, Link, ChevronRight, and Image imports are unused in both payloads; no Button is actually rendered, so the output is equivalent.',
    propsAndDefaults: 'No props. Fixed CRM heading and paragraph, plus “Fast” and “Powerful” statements; two benefit columns from sm upward. Uses py-16/md:py-20, max-w-7xl, md two-column layout, and lg:space-y-12. No actual image despite an unused Next Image import.',
    dependenciesAndAssets: 'Lucide Zap and Cpu are rendered. Button, Next Image, Next Link, and ChevronRight are imported but unused; no runtime animation or image dependency is needed for rendered output.',
    limitations: 'The CRM claims and copy are static demo text and must not be repeated as Flozio capabilities. The source includes unused imports that should be removed if adapted.',
    flozioFit: 'A low-decoration explanation section for one product idea with two short supporting outcomes.',
    fitRationale: 'The left title/right explanation hierarchy is easy to scan and the two icon-led outcomes create a small amount of structure without a card grid. Keep claims specific and accurate to the actual Flozio workflow.',
    tags: ['editorial-section', 'text-only', 'two-column', 'benefit-points', 'lucide-icons', 'static'],
  },
  'dusk-content-three': {
    appearance: 'A large headline leads into a 3-column composition: an oversized dark inbox application screenshot occupies two columns inside a rounded, softly shadowed frame with a radial corner accent; the right column has a large summary sentence and two icon-led outcomes. On smaller widths, the preview is deliberately pushed past the viewport and clipped/faded, then the explanatory column follows.',
    motionAndInteraction: 'Static screenshot and text; no animation or controls. The image is a bundled asset, not a working inbox.',
    variantComparison: 'Base and Radix files are byte-identical in structure, copy, classes, and local screenshot reference. No flavor-specific output difference.',
    propsAndDefaults: 'No props. Fixed workspace headline, CRM copy and Fast/Powerful points. Uses `/mail2.png` with declared 2700×1440 dimensions and alt “app screen”; lg layout is 2/3 preview plus 1/3 text, with max-sm:-mr-56 crop and a bottom mask. No explicit lazy loading or priority.',
    dependenciesAndAssets: 'Next Image, Lucide Zap/Cpu, and the local public/mail2.png (2700×1440) static mock inbox. No JS interaction or motion library.',
    limitations: 'The screenshot is illustrative email UI and does not demonstrate working product behavior. Generic alt text does not describe the screen. The small-screen crop hides part of the preview by design; ensure any replacement still communicates when cropped. CRM copy is not Flozio evidence.',
    flozioFit: 'Strong pattern for pairing a genuine Flozio product screenshot with a concise explanation and two truthful benefits.',
    fitRationale: 'The framed image creates a focused product moment and gives the copy a clear anchor. Replace the demo mailbox with an accurate Flozio capture and choose crop behavior based on the essential information in that capture.',
    tags: ['product-preview', 'screenshot', 'framed-image', 'editorial-section', 'responsive-crop', 'benefit-points'],
  },
  'dusk-content-four': {
    appearance: 'An editorial two-column section with a large split-color headline at left and explanatory paragraphs at right. Beneath the copy, a four-row vertical list uses small line icons and bold lead-ins for handoffs, alerts, shared timelines, and forecast clarity; thin dividers separate rows.',
    motionAndInteraction: 'No animation or interactive controls; four Lucide icons are static.',
    variantComparison: 'Base and Radix source payloads are byte-identical; there is no flavor difference.',
    propsAndDefaults: 'No props. Static headline, two explanatory paragraphs, and four feature rows. List begins with a large mt-20 gap and uses bottom padding/border separators. No image or media asset.',
    dependenciesAndAssets: 'Lucide ArrowLeftRight, Bell, Users, and LineChart only. No media or motion dependencies.',
    limitations: 'All CRM claims and feature labels are example copy. The intentionally large gap before the list can feel disconnected if the preceding text is short; tune spacing to the final content. No configurable list API.',
    flozioFit: 'Useful to explain a multi-step or multi-benefit workflow where each row needs one short label and sentence.',
    fitRationale: 'The stacked list gives more room for meaningful explanations than a compact card grid and remains easy to scan. Use real Flozio workflow stages and avoid generic feature claims.',
    tags: ['editorial-section', 'two-column', 'feature-list', 'dividers', 'lucide-icons', 'static'],
  },
};

for (const [id, d] of Object.entries(data)) {
  const x = c.components.find((entry) => entry.id === id);
  if (!x) throw new Error(`Missing ${id}`);
  x.title = `Dusk ${id.replace('dusk-', '').replace(/(^|-)(\w)/g, (_, dash, ch) => (dash ? ` ${ch.toUpperCase()}` : ch.toUpperCase()))}`;
  Object.assign(x, d, {
    reviewStatus: 'source-reviewed',
    flavorComparison: d.variantComparison,
    evidence: `Reviewed both Base and Radix source payloads, paired source hashes, registry metadata, and referenced local dependencies/assets at pinned MIT commit ${c.sourceRevision}. Source-inferred; not live-verified.`,
  });
  for (const flavor of ['base', 'radix']) {
    x.flavors[flavor].sourceReviewed = true;
    x.flavors[flavor].reviewNotes = d.variantComparison;
  }
  notes = notes.replace(new RegExp(`^- \\[ \\] ${id} .*?$`, 'm'), `- [x] ${id} — ${x.title} (block, Base/Radix)`);
  notes += `\n## ${id} — ${x.title}\n\n${d.appearance}\n\n**Motion and input.** ${d.motionAndInteraction}\n\n**Flavor comparison.** ${d.variantComparison}\n\n**Configuration and dependencies.** ${d.propsAndDefaults} ${d.dependenciesAndAssets}\n\n**Limits and Flozio fit.** ${d.limitations} ${d.flozioFit} ${d.fitRationale}\n\n**Evidence.** ${x.evidence}\n`;
}
const done = c.components.filter((x) => x.reviewStatus === 'source-reviewed');
c.counts.reviewedComponents = done.length;
c.counts.reviewedFlavorPayloads = done.reduce((n, x) => n + Number(Boolean(x.flavors.base?.sourceReviewed)) + Number(Boolean(x.flavors.radix?.sourceReviewed)), 0);
c.reviewCursor = { nextComponent: c.components.find((x) => x.reviewStatus !== 'source-reviewed')?.id ?? null, nextFlavor: 'base' };
fs.writeFileSync(cp, JSON.stringify(c, null, 2) + '\n');
fs.writeFileSync(rp, notes);
const readmePath = path.join(dir, 'README.md');
fs.writeFileSync(readmePath, fs.readFileSync(readmePath, 'utf8').replace(/Source-reviewed: .*$/m, `Source-reviewed: ${done.length}/${c.counts.components} items; ${c.counts.reviewedFlavorPayloads}/${c.counts.componentBaseFlavorPayloads} Base/Radix payloads reviewed; live-verified: 0; cursor: ${c.reviewCursor.nextComponent}.`));
console.log(JSON.stringify({ reviewedItems: done.length, reviewedFlavorPayloads: c.counts.reviewedFlavorPayloads, cursor: c.reviewCursor }, null, 2));
