import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('component-research/tailark');
const catalogPath = path.join(dir, 'catalog.json');
const reviewsPath = path.join(dir, 'source-reviews.md');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
let reviews = fs.readFileSync(reviewsPath, 'utf8');
const item = catalog.components.find((entry) => entry.id === 'dusk-content-one');
if (!item) throw new Error('Missing dusk-content-one from pinned catalog');

item.title = 'Dusk Content One';
Object.assign(item, {
  appearance: 'A spacious, editorial two-column content section. A wide 16:9 team photograph fills the top row; beneath it, a large left headline sits opposite two paragraphs and a small secondary action. Image is rendered in grayscale with rounded corners and object-cover cropping. At narrow widths the text columns stack; the image remains full-width.',
  motionAndInteraction: 'No section animation or image interaction. The image is lazy-loaded. The CTA is a normal link presented through the kit Button, inheriting its hover/focus/active styling; its destination is a placeholder.',
  variantComparison: 'Base and Radix payloads are visually and behaviorally equivalent. The only source-level difference is Button link composition: Base UI uses nativeButton=false with render={<Link>}, while Radix uses asChild with a nested Next Link.',
  propsAndDefaults: 'No props or configurable content. Fixed heading and two paragraphs describe a CRM; fixed “Explore CRM” CTA uses href="#". Image source is a fixed Unsplash URL, alt text is “team image”, dimensions are 1920×1080, loading="lazy". Layout uses aspect-video, max-w-7xl, 16/20 vertical padding, and a 4xl-to-5xl headline.',
  dependenciesAndAssets: 'Next Image and Next Link; lucide-react ChevronRight; kit-local Dusk Button. One externally hosted Unsplash photograph. No animation library or local image asset.',
  limitations: 'All copy and the CTA destination are static sample content; the link does not navigate. The CRM statements are not Flozio product claims. Alt text is generic, and the externally hosted photograph has no local fallback in this source. Replacing the image requires an allowed Next image host or a local asset.',
  flozioFit: 'Useful as a product/editorial section when a real Flozio workflow can be represented by a wide image and paired with a concise explanation and one secondary action.',
  fitRationale: 'The image-first then split-copy hierarchy can explain a concrete product workflow without a feature-card grid. Use actual Flozio UI imagery, specific truthful copy, descriptive alt text, and a real destination; preserve Flozio’s visual language.',
  tags: ['editorial-section', 'image-led', 'two-column-copy', 'product-story', 'responsive-stack', 'static-image'],
  reviewStatus: 'source-reviewed',
  flavorComparison: 'Base and Radix are structurally identical; only the Button adapter differs (`render`/nativeButton versus `asChild`/Slot).',
  evidence: `Reviewed both registry payloads, their SHA-256 records, Dusk Button source, and pinned registry metadata at MIT commit ${catalog.sourceRevision}. Source-inferred; not live-verified.`,
});
for (const flavor of ['base', 'radix']) {
  item.flavors[flavor].sourceReviewed = true;
  item.flavors[flavor].reviewNotes = item.variantComparison;
}
reviews = reviews.replace(/^- \[ \] dusk-content-one â€” .*$/m, '- [x] dusk-content-one — Dusk Content One (block, Base/Radix)');
reviews += `\n## dusk-content-one — Dusk Content One\n\n${item.appearance}\n\n**Motion and input.** ${item.motionAndInteraction}\n\n**Flavor comparison.** ${item.variantComparison}\n\n**Configuration and dependencies.** ${item.propsAndDefaults} ${item.dependenciesAndAssets}\n\n**Limits and Flozio fit.** ${item.limitations} ${item.flozioFit} ${item.fitRationale}\n\n**Evidence.** ${item.evidence}\n`;

const done = catalog.components.filter((entry) => entry.reviewStatus === 'source-reviewed');
catalog.counts.reviewedComponents = done.length;
catalog.counts.reviewedFlavorPayloads = done.reduce((count, entry) => count + Number(Boolean(entry.flavors.base?.sourceReviewed)) + Number(Boolean(entry.flavors.radix?.sourceReviewed)), 0);
catalog.reviewCursor = { nextComponent: catalog.components.find((entry) => entry.reviewStatus !== 'source-reviewed')?.id ?? null, nextFlavor: 'base' };
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(reviewsPath, reviews);
const readmePath = path.join(dir, 'README.md');
fs.writeFileSync(readmePath, fs.readFileSync(readmePath, 'utf8').replace(/Source-reviewed: .*$/m, `Source-reviewed: ${done.length}/${catalog.counts.components} items; ${catalog.counts.reviewedFlavorPayloads}/${catalog.counts.componentBaseFlavorPayloads} Base/Radix payloads reviewed; live-verified: 0; cursor: ${catalog.reviewCursor.nextComponent}.`));
console.log(JSON.stringify({ reviewedItems: done.length, reviewedFlavorPayloads: catalog.counts.reviewedFlavorPayloads, cursor: catalog.reviewCursor }, null, 2));
