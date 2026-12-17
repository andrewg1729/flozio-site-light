import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'feature-02')
if (!item) throw new Error('feature-02 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A spacious viewport-height, centered feature section: outline Features badge and two-line heading above a three-column grid of equal-height white cards. Each card uses a large primary-colored outline icon, bold short heading and muted paragraph. A small asterisk callout and rounded “Browse more block” button sit centered beneath the grid. At tablet it becomes two columns, then one column on small screens; cards gain a primary top border and shadow on hover.'
item.motionAndInteraction = 'Heading group enters from y=-10 with opacity 0→1 over .8s using cubic-bezier(.21,.47,.32,.98), once on viewport entry. Grid parent animates opacity and uses staggerChildren=.1; children enter from y=30 with blur 4px and opacity 0 to clear/visible over .8s, once in view. Footer enters from y=20 over .8s once in view. Card hover transitions top border color and shadow over 300ms. No click behavior except the CTA, which is #; no looping, reduced-motion branch, or authored keyboard-specific behavior.'
item.variantComparison = 'Single implementation in this registry item and no alternate Base/Radix or CSS flavor. The sibling three-column feature records are separate designs. The exported Feature02 wrapper supplies three static icon/title/content objects; shared Feature requires featureData and has no default. No variant selector or configurable layout props.'
item.propsAndDefaults = 'Feature02 takes no props; supplies three fixed cards with sample payroll, spend analytics, and product-building claims. Shared Feature requires featureData[] of {icon:LucideIcon,title:string,content:string}. Heading, badge, callout, CTA label and content are hard-coded. Uses CSS grid 1/2/3 columns at default/sm/lg breakpoints.'
item.dependenciesAndAssets = 'Uses motion/react, lucide-react (Box, CirclePlay, CodeXml, Asterisk), local Badge/Button/Card registry components, React and Tailwind. Local Button wraps Base UI Button and therefore renders a native button. No external image assets.'
item.limitations = 'The configured payroll/analytics/product copy is generic sample text and must not be stated as Flozio capability. CTA nests # anchor inside native Base UI Button, producing nested interactive controls and no useful destination. No disabled/loading/click states. `h6` is used as the card heading regardless of document outline; page title/heading hierarchy is not established by this block. No reduced-motion branch. Card blur animation can be visually busy and has no alternative for reduced-motion users. The viewport-height minimum can add unnecessary whitespace on short content. Icons have no accessible text but are decorative beside visible headings.'
item.flozioFit = 'candidate'
item.fitRationale = 'The source-backed three-card composition is a useful basic feature summary for verified Flozio jobs, with responsive columns and staggered arrival. Replace all demo copy with substantiated capabilities, make the CTA a real link, and align headings with the containing page outline; the structure itself does not depend on fictional proof.'
item.tags = ['feature-section', 'three-benefit-cards', 'responsive-grid', 'scroll-reveal', 'staggered-entrance', 'blur-transition', 'hover-border', 'icons', 'sample-saas-copy', 'nested-interactive-controls', 'no-reduced-motion']
item.evidence = `Directly read all three registry-referenced files and local Button implementation; traced fixed sample data, responsive grid classes, viewport-once motion variants/stagger, hover CSS transition, semantic elements and CTA nesting. Per-file hashes and source URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## feature-02 — Three Columns Feature with Icons[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## feature-02 — Three Columns Feature with Icons\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
