import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'blog-01')
if (!item) throw new Error('blog-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A resources header with an outlined Resources badge and Recent news heading on the left, descriptive intro paragraph on the right at lg, and three image-led cards below. The first card spans two columns and is given the visual lead; two smaller cards complete the 4-column desktop grid. All cards show a wide crop, formatted date and bold title. The grid collapses to two columns and then one.'
item.motionAndInteraction = 'A 10%-visible once-only observer drives heading from x=-40, paragraph from x=40 and cards from y=40 to rest, each fading in over 1s; header delay .1s and card delays .2/.4/.6s. Image scales to 1.10 on hover over 500ms. Each entire card is a link to #; no article route, filtering or paging. No reduced-motion branch.'
item.variantComparison = 'One static source implementation, no alternative flavor. Blog takes no props and hard-codes three records (image/title/date), header copy and all hrefs. The first card is specially featured by grid span; the rest use default span.'
item.propsAndDefaults = 'No public props. Records: “Our latest brand redesign” (2026-01-01), “Recognized for design” (2026-01-03), “Journey of footballer” (2026-01-05), with three remote cover images. All card hrefs are #. Dates are formatted with 
ew Date(date).toLocaleDateString("en-US", ...)` in the viewer timezone; ISO date-only strings parse at UTC midnight and can display the previous date in negative offsets.'
item.dependenciesAndAssets = 'Uses motion/react useInView, local Badge/Card/CardContent/cn, React, Date and three remote ShadcnSpace image assets. No CMS, routing or icon package.'
item.limitations = 'Titles, dates and descriptions are sample agency content, not Flozio news. Every card is an inert # link. The date conversion can shift a date back one day in timezones west of UTC because date-only ISO strings are parsed at UTC midnight and then localized. Article titles are paragraphs rather than headings. No excerpt/author/reading-time props, content feed, or error fallback. No reduced-motion path. First-card feature span is based on index only.'
item.flozioFit = 'candidate'
item.fitRationale = 'A clean structure for linking to genuine Flozio product updates, design notes or guides, with a lead story and supporting cards. Use real dates/content, actual routes, timezone-safe date-only handling, semantic article headings and reduced-motion support.'
item.tags = ['blog-grid', 'resource-cards', 'featured-first-card', 'date-label', 'responsive-four-column', 'scroll-reveal', 'staggered-entrance', 'hover-image-zoom', 'timezone-date-shift', 'placeholder-links', 'no-reduced-motion']
item.evidence = `Directly read both pinned item source files; traced fixed data and dates, ` + '
ew Date().toLocaleDateString`' + ` conversion, responsive spans, once-only viewport motion and image hover, and all card links. Per-file source hashes/URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## blog-01 — Blog 01 - Latest Blog & News Grid[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## blog-01 — Blog 01 - Latest Blog & News Grid\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
