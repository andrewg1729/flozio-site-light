import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'pricing-02')
if (!item) throw new Error('pricing-02 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'Three equal-height pricing cards sit in a wide horizontal row and stack on smaller viewports. The center Pro Plus card is slightly enlarged and emphasized with an animated multicolor conic-gradient border, flame “Recommend” badge and filled CTA; the outer Pro and Enterprise cards use simple borders and outline CTAs. Each card presents a title, description, large monthly price, horizontal divider and five checkmarked items.'
item.motionAndInteraction = 'Cards start opacity 0/x=-60 and animate into view once over .6s easeInOut with a .25s per-index delay. Recommended card has static CSS scale 1.02 and a full-width conic gradient child that rotates continuously on a 2s animation. Buttons render but have no click handler/action. No reduced-motion branch, hover behavior, billing switch or state.'
item.variantComparison = 'One source flavor, no alternate primitive/CSS implementation in the registry item. Pricing takes no props and owns three fixed plan objects. `plan_recommended` determines the scale, conic border, recommendation badge and filled vs outline button. Other pricing records are separate published designs.'
item.propsAndDefaults = 'Fixed Pro $2,500/month, Pro Plus $3,800/month, and Enterprise $5,000/month plans. Each plan has static description, five feature lines and a recommended boolean. No currency/billing controls, pricing data props, purchase callback or checkout integration. All three CTAs have the same “Get started” label and do nothing.'
item.dependenciesAndAssets = 'Uses motion/react, lucide-react Check/Flame, local Card/CardContent/CardHeader/CardTitle/CardDescription/Badge/Button/Separator, cn, React and Tailwind CSS. The local Button is based on Base UI. No external images or extra animation package.'
item.limitations = 'The exact tier pricing, license, priority support, strategy sessions, unlimited seats and commercial claims are hard-coded example copy; do not reuse as Flozio pricing/terms. CTA buttons are inert. Infinite 2s conic-border rotation has no reduced-motion or pause option. The recommended card uses scale 1.02 at all widths, potentially affecting the narrow flex layout; source provides no special mobile treatment beyond stacking. Description uses `max-w-2x`, which does not match a standard Tailwind max-width token and may be ignored. There is no real featured plan state, billing interval choice, data source, or checkout.'
item.flozioFit = 'conditional'
item.fitRationale = 'Useful as a three-tier comparison structure only after Flozio has approved truthful plans, prices and feature boundaries. Keep the clear featured-tier emphasis and checklist; remove the spinning border for reduced-motion users and wire each CTA to a real selection/checkout flow. Do not represent its sample terms as shipped Flozio offerings.'
item.tags = ['pricing-table', 'three-tiers', 'recommended-plan', 'animated-gradient-border', 'continuous-spin', 'monthly-price', 'feature-checklists', 'responsive-stack', 'inert-cta', 'sample-pricing', 'no-reduced-motion']
item.evidence = `Directly read both registry item files and the full pricing implementation; traced plan data, recommendation state, responsive flex direction, motion variants/custom delays, infinite CSS spin and action controls. Per-file source hashes/URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## pricing-02 — Pricing 02 - Scalable Pricing Table[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## pricing-02 — Pricing 02 - Scalable Pricing Table\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
