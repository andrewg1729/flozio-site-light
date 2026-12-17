import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'pricing-01')
if (!item) throw new Error('pricing-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A two-plan pricing section centered in a viewport-height region. A small outlined Pricing badge and centered headline sit above two large, softly colored cards. Each card has a plan badge/description and monthly price plus pill collaboration CTA on the left; a responsive divider separates a six-row checkmarked feature list on the right. Cards stack on narrow viewports and sit side by side at lg.'
item.motionAndInteraction = 'Heading uses mount-time CSS animate-in/fade-in/slide-in-from-top-8 over 700ms. Each plan card starts opacity 0/y=80 and animates into view once over .6s easeInOut, with a .2s delay per card index. CTA arrow icon rotates 45° on group hover over 300ms. All controls are static: CTA anchor is #. No billing toggle, plan-selection state, callback, or reduced-motion branch.'
item.variantComparison = 'One registry implementation, no alternate primitive or styling flavor. pricingData defines Starter and Pro; Pricing takes no props and always renders these two fixed plans. Each plan has background token, name, description, numeric price and feature-string list. Other pricing records are distinct layouts, not flavors of this block.'
item.propsAndDefaults = 'Pricing01 exported page and Pricing component accept no props. Fixed plans: Starter $2,500/month and Pro $3,800/month, with six hard-coded service features each; labels imply design/development agency subscriptions. No currency, billing interval, taxes, plan selection, annual discount, or formatting option is configurable.'
item.dependenciesAndAssets = 'Uses motion/react, lucide-react ArrowUpRight and Check, local Badge/Button/Card/Separator, local cn utility, React, Tailwind. Button wraps @base-ui/react/button; Card/Badge/Separator are local registry primitives. No external image assets.'
item.limitations = 'Prices, offering, SEO/analytics services, designer seniority and call frequency are vendor demo claims and must not be treated as Flozio pricing or capabilities. Each CTA nests an anchor inside a native Base UI Button and points to #, so choose a semantic link or button and connect it to a real plan flow. Prices lack a separately announced billing cadence beyond visible “/month”; there is no plan state or checkout. No reduced-motion alternative for CSS entrance, card reveal or hover transform. Viewport-height minimum may create large whitespace for compact sections. Long text in features is not sourced or editable through props.'
item.flozioFit = 'conditional'
item.fitRationale = 'Useful only as a two-tier pricing composition if Flozio has approved actual plans and pricing. Preserve the clear price/feature split and responsive separator pattern; replace every service promise and wire the CTA to a real action. Without verified pricing, do not use its numerical or package claims.'
item.tags = ['pricing-section', 'two-tier', 'monthly-price', 'feature-checklist', 'responsive-cards', 'scroll-reveal', 'mount-fade', 'hover-arrow', 'fabricated-pricing', 'inert-cta', 'nested-interactive-controls', 'no-reduced-motion']
item.evidence = `Directly read both registry-referenced files plus the local Base UI Button wrapper; traced static plan data, price strings, breakpoints, mount CSS animation, once-only viewport reveal/custom delays, hover transform and interactive semantics. Source hashes/URLs are recorded. Appearance and behavior inferred from source; not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## pricing-01 — Pricing 01 - Startup Pricing Plans[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## pricing-01 — Pricing 01 - Startup Pricing Plans\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
