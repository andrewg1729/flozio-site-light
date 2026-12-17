import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'services-01')
if (!item) throw new Error('services-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'Centered Services badge and large headline above five tinted icon cards in a 1/3/5-column responsive grid. Each card stacks a 32px colored outline icon and two-line service label, with ample internal space. Beneath is a full-width black rounded collaboration panel: two-line white CTA copy left and two contrasting pill buttons with circular arrows right; the panel stacks on small widths.'
item.motionAndInteraction = 'Heading uses mount-time CSS fade/slide from top 10 over 1s with .2s delay. Cards enter from y=80/opacity 0 to rest once in view, .6s easeInOut and .3s per-card delay. CTA panel has mount-time CSS fade/slide from bottom 10 over 1s with .2s delay. Both arrow circles rotate 45° on hover over 300ms. The card icons/labels are static. CTA anchors are # nested inside native Base UI Buttons, and neither performs an action. No reduced-motion path.'
item.variantComparison = 'One fixed record and no alternate styling flavor. Services takes no props and owns a static five-entry serviceData array (icon/title/tint pairs). Heading, CTA text and links are fixed. Other service blocks are separate arrangements.'
item.propsAndDefaults = 'No public props. Hard-coded labels: Brand Strategy, UX/UI Design, Analytics & Reporting, Digital Marketing, and Web Development. CTA says “Let’s Collaborate” and “View Portfolio”; both href="#”. No destinations, callbacks or data source.'
item.dependenciesAndAssets = 'Uses motion/react, local Badge/Button/Card/CardContent and cn, lucide-react (SwatchBook, WandSparkles, ChartPie, Image, AppWindowMac, ArrowUpRight), React and Tailwind. Local Button renders a native Base UI button. No external media assets.'
item.limitations = 'Service list and agency CTAs describe a design studio, not Flozio functionality. Both CTAs have nested anchors within native buttons and point to #. No routing, state, selection, or live service data. No reduced-motion alternative for entry/hover. Cards have no explicit action or link; avoid styling them as interactive if they remain static. Mount CSS animation plays even if section is initially below the fold.'
item.flozioFit = 'conditional'
item.fitRationale = 'The five-card responsive service-summary structure could present real Flozio jobs/capabilities, but only after rewriting each label to match shipped or approved product capability. The CTA band works as a next step if linked to a real workflow; do not import agency-service claims.'
item.tags = ['services-grid', 'five-icon-cards', 'responsive-columns', 'tinted-surfaces', 'staggered-scroll-reveal', 'mount-css-entrance', 'cta-band', 'hover-arrow-rotation', 'sample-agency-services', 'nested-interactive-controls', 'no-reduced-motion']
item.evidence = `Directly read both item files and local Button wrapper; traced static serviceData, 1/3/5-column breakpoints, motion variant/custom delay, mount CSS animation classes, arrow hover and nested # anchors. Source URLs and hashes are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## services-01 — Services 01 - Creative Services Overview[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## services-01 — Services 01 - Creative Services Overview\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
