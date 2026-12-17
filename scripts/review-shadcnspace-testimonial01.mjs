import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'testimonial-01')
if (!item) throw new Error('testimonial-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A responsive testimonial grid with an intro badge/heading and four unequal cards: an 8/4-column photographic customer story, blue 91% recommendation statistic, dark quote with image, and pale quote/attribution card. At md the cards are two columns; at lg their grid spans form an asymmetric 12-column bento. Cards use differing surface colors, rounded corners, generous padding and white/dark copy.'
item.motionAndInteraction = 'The section uses one 10%-visible observer, once. Heading fades in from y=-32 over .7s. First two cards enter from y=40 over 1s with .2s delay; lower pair use .5s delay. No card click behavior, carousel or looping; no reduced-motion path. The numbers and quotes are static.'
item.variantComparison = 'One fixed source implementation, no alternate flavor payload. Testimonials accepts no props and hard-codes every card, image, quote, author and metric. Related testimonial blocks are separate compositions, not flavors.'
item.propsAndDefaults = 'No props/configuration. Fixed customer story attributed to Anaya Shah of Chipsland; static 91% figure; additional quote with no author; and quote attributed to Sarah Mitchell of TalentConnect. Card image/background and text are not data-driven.'
item.dependenciesAndAssets = 'Uses motion/react, local Badge/Card/CardContent and Tailwind. One remote background photograph and one remote decorative picture are loaded from images.shadcnspace.com. No interactive or chart dependency.'
item.limitations = 'The quotes, named customers, companies and 91% metric are unaudited/fabricated example proof and must never be reused as Flozio facts. One quote has no author attribution. Text contains encoding/typo defects (“Shadn Space” and mojibaked closing quote). Image alt “background-img” is not descriptive. No source, date, consent or data method accompanies the metric. Motion has no reduced-motion alternative. No props allow replacing data without editing source.'
item.flozioFit = 'conditional'
item.fitRationale = 'The asymmetric bento layout could organize real customer feedback and supporting proof if Flozio has approved, attributable evidence. Until then, do not use testimonial or recommendation cards. Replace all copy/assets with verified sources and omit unsupported percentage claims.'
item.tags = ['testimonial-section', 'bento-grid', 'asymmetric-cards', 'social-proof', 'recommendation-statistic', 'scroll-reveal', 'remote-photography', 'fabricated-testimonials', 'unverified-percentage', 'no-reduced-motion']
item.evidence = `Directly read both registry-referenced files; traced fixed copy/data, grid spans, shared viewport observer and per-card offsets/delays, external assets and absent props/interactions. Source hashes and pinned URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

const index = catalog.components.findIndex((entry) => entry.id === item.id)
catalog.counts.reviewedRegistryRecords = catalog.components.filter((entry) => entry.sourceReviewed).length
catalog.counts.reviewedSourceFiles = catalog.components.filter((entry) => entry.sourceReviewed).reduce((total, entry) => total + entry.files.length, 0)
catalog.reviewCursor = { nextComponent: catalog.components[index + 1]?.id ?? null, nextSourceFile: catalog.components[index + 1]?.files[0]?.path ?? null, nextIndex: index + 1 }
fs.writeFileSync(file, `${JSON.stringify(catalog, null, 2)}\n`)
const readmePath = 'component-research/shadcnspace/README.md'
let readme = fs.readFileSync(readmePath, 'utf8')
readme = readme.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/, `Source-reviewed: ${catalog.counts.reviewedRegistryRecords}/504; source files reviewed: ${catalog.counts.reviewedSourceFiles}/${catalog.scope.sourceFiles}; live-verified: 0; next cursor: \`${catalog.reviewCursor.nextComponent}\``)
fs.writeFileSync(readmePath, readme)
const reviewPath = 'component-research/shadcnspace/source-reviews.md'
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## testimonial-01 — Testimonial 01 - Bentro Grid Testimonials[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## testimonial-01 — Testimonial 01 - Bentro Grid Testimonials\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
