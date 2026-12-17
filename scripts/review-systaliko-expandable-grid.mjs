import fs from 'node:fs'
const dir = 'component-research/systaliko-ui'
const file = `${dir}/catalog.json`
const c = JSON.parse(fs.readFileSync(file, 'utf8'))
const base = {
  appearance: 'Compound responsive product-card grid that enlarges one selected cell and translates/scales the whole grid so that cell is centered in the viewport. The active cell reveals caller-provided detail content; a body-level portal supplies close and previous/next controls.',
  motionAndInteraction: 'Click or Enter/Space on an unexpanded cell to open it; arrows in the global key listener move selection, Escape closes, and portal controls close/step. The grid computes a fit-limited scale and translation from cell and viewport rectangles, then CSS-transitions transform/opacity with ease-out (default 300ms); resize recalculates columns and active transform. Other cells become opacity 0 and pointer-events none. Body overflow is locked while open.',
  propsAndDefaults: 'ExpandableGrid forwards div props and accepts breakpoints (default width/columns: 1536/10, 1280/8, 1024/6, 768/4, 640/2, 0/1), expandScale=3, transitionDuration=300ms, padding=24px, style and className. Cells require index and inherit div props. Controls, Close, Arrow (direction previous|next), and Content are context children; Content only renders for active cell. Children must be composed under the provider.',
  dependenciesAndAssets: 'React contexts/effects, createPortal from react-dom, local cn utility, and project Tailwind animate-in utility for expanded content. Base file declares no external packages or image assets.',
  limitations: 'No focus transfer/restore, focus trap, dialog semantics, or announced expanded state beyond aria-expanded on a div role=button. Nested controls inside a role=button cell create conflicting interactive semantics; hidden cells remain mounted in layout and keyboard tab order despite pointer-events none. Cell click cannot close the open item. Global body overflow cleanup resets to empty rather than restoring a prior value. Cell registration has no unregister, so removed/reordered cells may leave stale count/index mappings. No reduced-motion branch. SSR first renders one column until effect measures window width.',
  flozioFit: 'conditional',
  fitRationale: 'The focused-product/gallery transition could help browse real Flozio project examples or approved product previews. Adapt only with focus/dialog semantics, stable IDs/registration, reduced motion and meaningful interactive content; do not use a purchase catalog metaphor unless Flozio offers those products.',
  tags: ['expandable-grid', 'responsive-columns', 'centered-scale-transition', 'keyboard-navigation', 'portal-controls', 'product-gallery', 'conditional-fit'],
  evidence: 'Read pinned registry/ecommerce/expandable-grid/index.tsx and registry-item.json. Traced context ownership, DOM transform calculation, resize and keyboard listeners, body scroll effect, cell registration and portal controls. One React/TypeScript flavor. Source-inferred, not live-verified.'
}
const demoReview = {
  appearance: 'Twelve compact shoe cards in a centered white responsive grid. Each shows a product photo, uppercase model name and price; expanding reveals five size buttons and an Add to Cart button. A portal displays previous/next and close icon controls.',
  motionAndInteraction: 'Click or keyboard activation expands a product using the base grid transform; Escape and arrow keys navigate/close, with the portal controls also available. Sizes have hover styling but no selected state or action; Add to Cart has no handler. The demo does not define its own motion beyond the base CSS transition.',
  propsAndDefaults: 'No demo props. Twelve fixed product records; the base default breakpoints, 3x maximum requested scale, 300ms transition and 24px padding are used. The base caps expansion to the viewport with its padding.',
  dependenciesAndAssets: 'Reviewed ExpandableGrid family; Systaliko Button; lucide arrows, X and shopping bag. Twelve remote Amazon product image URLs; no local image assets.',
  limitations: 'Product names, prices and imagery are third-party/demo catalog data, not Flozio material. The size buttons do not select a size and Add to Cart does nothing. Icon-only close/arrow buttons have no accessible names. Expanded content is nested inside the cell role=button; base focus management and reduced-motion limitations apply. Raw images have no explicit dimensions and depend on remote hosting.',
  flozioFit: 'conditional',
  fitRationale: 'The visual pattern can support a real portfolio/product-preview collection, with actual actions and descriptive content. Flozio has no evidenced shoe catalog or cart, so do not transplant this store content or imply commerce functionality.',
  tags: ['example', 'responsive-product-grid', 'shoe-catalog', 'expanded-detail', 'remote-images', 'inert-purchase-controls', 'conditional-fit'],
  evidence: 'Read pinned registry/demo/ecommerce/expandable-grid/index.tsx and registry-item.json; traced every trigger and active state through ExpandableGrid source. Source-inferred, not live-verified.'
}
for (const [id, values] of [['expandable-grid', base], ['expandable-grid-demo', demoReview]]) {
  const x = c.components.find(q => q.id === id)
  if (!x) throw Error(`Missing registry record ${id}`)
  Object.assign(x, values, { sourceStatus: 'source-reviewed', reviewStatus: 'source-reviewed', sourceFilesReviewed: true })
  for (const f of x.files) f.sourceReviewed = true
}
const ex = c.examples.find(q => q.id === 'expandable-grid-demo')
Object.assign(ex, demoReview, { sourceReviewed: true, reviewStatus: 'source-reviewed' })
for (const f of ex.files) f.sourceReviewed = true
const next = c.components.find(q => q.reviewStatus !== 'source-reviewed') ?? null
const nextExample = next ? c.examples.find(q => q.baseId === next.id && !q.sourceReviewed)?.id ?? null : null
c.counts.reviewedRegistryItems = c.components.filter(q => q.reviewStatus === 'source-reviewed').length
c.counts.reviewedExamples = c.examples.filter(q => q.sourceReviewed).length
c.counts.sourceReviewedComponents = c.components.filter(q => q.scope === 'visual-component' && !q.id.endsWith('-demo') && q.reviewStatus === 'source-reviewed').length
c.counts.sourceReviewedPayloads = [...c.components, ...c.examples].reduce((n, q) => n + q.files.filter(f => f.sourceReviewed).length, 0)
c.reviewCursor = { nextComponent: next?.id ?? null, nextExample }
fs.writeFileSync(file, JSON.stringify(c, null, 2) + '\n')
const rp = `${dir}/source-reviews.md`
let lines = fs.readFileSync(rp, 'utf8').split('\n'), examples = false
lines = lines.map(l => {
  if (l.startsWith('## Published example')) examples = true
  const target = examples ? '- [ ] expandable-grid-demo →' : l.startsWith('- [ ] expandable-grid (') ? l : ''
  if (target && l.startsWith(target)) return l.replace('[ ]', '[x]')
  if (examples && l.startsWith('- [ ] expandable-grid-demo (')) return l.replace('[ ]', '[x]')
  return l
})
const note = (title, v) => `### ${title}\n\n${v.appearance}\n\n${v.motionAndInteraction}\n\n**API/dependencies.** ${v.propsAndDefaults} ${v.dependenciesAndAssets}\n\n**Limits and fit (${v.flozioFit}).** ${v.limitations} ${v.fitRationale}\n\n**Evidence.** ${v.evidence}\n`
fs.writeFileSync(rp, `${lines.join('\n')}\n\n${note('expandable-grid', base)}\n${note('Example: expandable-grid-demo', demoReview)}`)
let readme = fs.readFileSync(`${dir}/README.md`, 'utf8').replace(/Source-reviewed: .*?; live-verified: 0\./, `Source-reviewed: ${c.counts.reviewedRegistryItems}/${c.components.length} registry records; ${c.counts.reviewedExamples}/${c.examples.length} examples; live-verified: 0.`).replace(/Cursor: .*\n/, `Cursor: ${c.reviewCursor.nextComponent}, example ${c.reviewCursor.nextExample}.\n`)
fs.writeFileSync(`${dir}/README.md`, readme)
let todo = fs.readFileSync('TODO.md', 'utf8').replace(/Source-reviewed \d+\/\d+ registry records, \d+\/\d+ examples;/, `Source-reviewed ${c.counts.reviewedRegistryItems}/${c.components.length} registry records, ${c.counts.reviewedExamples}/${c.examples.length} examples;`).replace(/Active cursor: .*?\./, `Active cursor: ${c.reviewCursor.nextComponent}.`)
fs.writeFileSync('TODO.md', todo)
console.log(JSON.stringify({ registry: c.counts.reviewedRegistryItems, examples: c.counts.reviewedExamples, cursor: c.reviewCursor }))
