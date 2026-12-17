import fs from 'node:fs'

const path = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'product-category-02')
if (!item) throw new Error('product-category-02 missing')
Object.assign(item, {
  reviewStatus: 'source-reviewed', sourceStatus: 'source-reviewed', sourceReviewed: true,
  appearance: 'A centered “Shop by Category” section with three pill filter buttons above a horizontal row of four tall, portrait image tiles. Each 270×400px crop uses object-cover, with its category name centered below. A centered outlined “See all” button follows the rail. The row uses 24px gaps and native horizontal overflow, with scrollbar hiding at xl; the outer section clips overflow.',
  motionAndInteraction: 'Once 20% of the section enters view, heading fades up 20px over 500ms, filters fade up 10px after 100ms, four images fade up 20px over 600ms with 200/300/400/500ms delays, and footer fades up 10px after 600ms. Category images scale to 1.02 over 500ms on hover. Filter buttons update activeFilter and visually switch default/outline variants over 200ms, but this state does not filter or otherwise change the fixed category array. “See all” is a button with no handler. The image tiles are noninteractive divs. Native horizontal scrolling has no arrow, drag, or snap implementation. No reduced-motion branch.',
  variantComparison: 'One fixed flavor with four hard-coded image categories, three filters, and a fixed CTA. No props, data variant, or alternate layout. The filter state only affects button styling; every category remains visible for every selection.',
  propsAndDefaults: 'No props. Initial active filter is Tech; buttons are Tech, Bags, Work Essentials. Fixed categories: Phone Cases, Watch Bands, Powerbanks, Bags with four remote WebP images. Category names, filters and CTA label are hard-coded.',
  dependenciesAndAssets: 'Local Button and cn utility; motion/react motion/useInView; lucide-react ArrowRight; four remote images.shadcnspace.com WebP files. Registry dependencies list button, motion and lucide-react.',
  limitations: 'Filters are a visual-only selection with no filtering; no aria-pressed/selected state is explicitly set. The See all button is inert and image/name tiles have no navigation or selection action. The carousel is an overflow row without explicit affordance; it hides the scrollbar at xl. Fixed commerce imagery and taxonomy are sample content. There is no reduced-motion path, image fallback, loading state, or data/API prop.',
  flozioFit: 'conditional',
  fitRationale: 'The large image rail could present real Flozio template, resource, or solution categories if those destinations and category data exist. The current electronics imagery, taxonomy, visual-only filters, and inert See all action are not usable as Flozio content as written.',
  tags: ['portrait-category-gallery', 'horizontal-image-rail', 'visual-filter-state-only', 'in-view-stagger', 'fade-up-entrance', 'hover-image-zoom', 'native-horizontal-scroll', 'inert-see-all-button', 'hard-coded-commerce-content', 'remote-images', 'no-reduced-motion'],
  evidence: `Read the route wrapper and complete ProductCategory source. Traced fixed data, dimensions and overflow, useInView threshold/once semantics, entrance timings/delays, hover scaling, filter state and its lack of data effect, and the inert CTA. Compared all published files: one fixed flavor with no props or alternate layout. Source hashes/URLs are in the manifest. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`,
})
const index = catalog.components.findIndex((entry) => entry.id === item.id)
catalog.counts.reviewedRegistryRecords = catalog.components.filter((entry) => entry.sourceReviewed).length
catalog.counts.reviewedSourceFiles = catalog.components.filter((entry) => entry.sourceReviewed).reduce((sum, entry) => sum + entry.files.length, 0)
catalog.reviewCursor = { nextComponent: catalog.components[index + 1]?.id ?? null, nextSourceFile: catalog.components[index + 1]?.files[0]?.path ?? null, nextIndex: index + 1 }
catalog.counts.sourceReviewed = catalog.counts.reviewedRegistryRecords
catalog.counts.liveVerified = catalog.counts.liveVerifiedRegistryRecords ?? 0
catalog.scope.sourceReviewed = catalog.counts.reviewedRegistryRecords
catalog.scope.liveVerified = catalog.counts.liveVerifiedRegistryRecords ?? 0
fs.writeFileSync(path, JSON.stringify(catalog, null, 2) + '\n')

const readmePath = 'component-research/shadcnspace/README.md'
let readme = fs.readFileSync(readmePath, 'utf8')
readme = readme.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/, `Source-reviewed: ${catalog.counts.reviewedRegistryRecords}/504; source files reviewed: ${catalog.counts.reviewedSourceFiles}/667; live-verified: 0; next cursor: \`${catalog.reviewCursor.nextComponent}\``)
readme = readme.replace(/Research is in progress[\s\S]*$/, `Research is in progress, not complete. ${catalog.counts.reviewedRegistryRecords} registry records have direct source notes; continue from \`${catalog.reviewCursor.nextComponent}\`. Source-review and live-verification counts remain distinct. Reconcile the official site inventory/free-Pro boundary and compare any alternate published flavor before claiming completion.\n`)
fs.writeFileSync(readmePath, readme)

const reviewPath = 'component-research/shadcnspace/source-reviews.md'
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## product-category-02[^\n]*[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## product-category-02 — ${item.title}\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, nextComponent: catalog.reviewCursor.nextComponent, nextSourceFile: catalog.reviewCursor.nextSourceFile }))
