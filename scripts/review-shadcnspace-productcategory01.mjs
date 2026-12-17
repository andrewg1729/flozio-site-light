import fs from 'node:fs'

const path = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'product-category-01')
if (!item) throw new Error('product-category-01 missing')
Object.assign(item, {
  reviewStatus: 'source-reviewed', sourceStatus: 'source-reviewed', sourceReviewed: true,
  appearance: 'A “Browse by category” section with a “See all” link and four horizontal category cards. Each card places a landscape crop at left and category name/item count at right inside a bordered rounded surface. Cards have a fixed max width of 270px and do not shrink, so the row can scroll horizontally when it exceeds the viewport. The section has responsive vertical padding and a max-w-7xl centered container.',
  motionAndInteraction: 'The section observes its own visibility once, when 20% is in view. Heading fades up 10px over 500ms; See all follows after 100ms. Four cards start at opacity 0/y20 and fade/translate to rest over 600ms with delays 100ms, 200ms, 300ms and 400ms. Card image scales to 1.1 over 500ms on hover; border color also changes over 300ms and arrow shifts right 1px on hover. The links are anchors with href="#" and do not navigate to category destinations. Horizontal overflow is native scroll; there are no drag handlers, arrows, keyboard scroll controls, or scroll snapping. No reduced-motion branch.',
  variantComparison: 'One static, hard-coded flavor with four categories and no component props or alternate layout. All category content, counts, image URLs, anchor destinations, and motion timings are embedded in the implementation.',
  propsAndDefaults: 'No props. Fixed cards: Grocery (312 items), Fashion (134), Bags (89), Beauty (201), each with a remote category image. Header and See all text are hard-coded; all links use #.',
  dependenciesAndAssets: 'motion/react motion and useInView; lucide-react ArrowRight; four remote WebP category images from images.shadcnspace.com. Tailwind utility classes; no local UI primitives. Registry dependencies list motion and lucide-react.',
  limitations: 'This is a static commerce example: category counts and taxonomy are sample content; every link is a placeholder and all cards point to #. It does not accept data, report category selection, or distinguish navigation state. Mobile/short viewport access relies on native horizontal scrolling with no affordance or snap points. Entrance animations have no reduced-motion branch and useInView has no exit/replay because once=true. Image loading/error fallback is absent.',
  flozioFit: 'conditional',
  fitRationale: 'The horizontal image-and-label card row could help a real Flozio resource or template index when categories, counts, destinations, and images are real and useful. As written, it is e-commerce taxonomy and does not map directly to the current SaaS marketing homepage.',
  tags: ['horizontal-category-row', 'image-label-cards', 'native-horizontal-scroll', 'in-view-stagger', 'fade-up-entrance', 'hover-image-zoom', 'hover-arrow-shift', 'static-commerce-taxonomy', 'placeholder-links', 'remote-images', 'no-reduced-motion'],
  evidence: `Read the route wrapper and complete ProductCategory implementation. Traced fixed category data, responsive container/overflow behavior, useInView threshold/once semantics, each entrance delay and duration, hover transforms, remote image assets and placeholder hrefs. Compared all published files: one fixed composition with no props or alternate flavor. Source hashes/URLs are in the manifest. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`,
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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## product-category-01[^\n]*[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## product-category-01 — ${item.title}\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, nextComponent: catalog.reviewCursor.nextComponent, nextSourceFile: catalog.reviewCursor.nextSourceFile }))
