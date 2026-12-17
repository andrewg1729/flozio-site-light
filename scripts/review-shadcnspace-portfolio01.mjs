import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'portfolio-01')
if (!item) throw new Error('portfolio-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A clean work showcase with a centered Portfolio badge and large headline followed by four image-led project cards in a 1-column small-screen / 2-column desktop grid. Each card uses a wide cropped remote project image, project name and two outlined category chips. Cards have no frame/shadow; spacing and imagery carry the visual hierarchy.'
item.motionAndInteraction = 'Heading uses mount-time CSS fade/slide-in from top over 700ms. Each project card enters from y=80/opacity 0 once in view, .6s easeInOut, staggered .3s by index. Image scales to 1.05 on card hover over 500ms. Both the image and project name are separate # anchors; neither navigates to a real detail destination. No reduced-motion alternative, filtering, paging or project selection state.'
item.variantComparison = 'One source implementation, no alternate flavor payload. Portfolio accepts no props and holds a fixed array of four portfolio_image/title/tags records. Project links, image treatments and tag list are fixed. Other portfolio entries in registry are distinct compositions.'
item.propsAndDefaults = 'No public props. Four demo entries: Flowbank (UX Research, Interface Design), Academy.co (Product Design, “Interection Design”), Genome (Brand identity design, UX Research), and Hotto (Visual Storytelling, Web & Mobile Design). All image URLs point to vendor assets; both links are #.'
item.dependenciesAndAssets = 'Uses motion/react, local Badge/Card/CardContent, React and Tailwind. Four remote image files from images.shadcnspace.com. No icon or interaction library beyond motion.'
item.limitations = 'Project names, work images and categories are sample portfolio content and do not evidence Flozio projects. Image and title anchors are inert # links. “Interection” is misspelled and the heading contains mojibaked punctuation. No title/description or case-study route is customizable through props. No reduced-motion branch. Remote image loading is required for the intended appearance; source includes no local fallback.'
item.flozioFit = 'candidate'
item.fitRationale = 'The uncluttered image-and-label grid is a useful structure for genuine Flozio case studies, product workflows or verified client work. Replace sample brands/media/tags, link to real destinations, and use truthful alt text; the grid itself requires no unsupported customer-claim copy.'
item.tags = ['portfolio-grid', 'project-gallery', 'image-cards', 'two-column-desktop', 'category-tags', 'scroll-reveal', 'staggered-entrance', 'hover-image-zoom', 'placeholder-links', 'remote-assets', 'no-reduced-motion']
item.evidence = `Directly read both item source files; traced hard-coded project array, responsive grid, CSS title entrance, per-card viewport reveal/custom delay, hover zoom and # links. File hashes/source URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## portfolio-01 — Portfolio 01 - Clean Portfolio Grid[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## portfolio-01 — Portfolio 01 - Clean Portfolio Grid\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
