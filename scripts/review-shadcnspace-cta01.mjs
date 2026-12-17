import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'cta-01')
if (!item) throw new Error('cta-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A wide rounded CTA panel with thin border, a blurred sky-white-amber gradient glow behind the center, vertically stacked centered headline/body and one compact pill button. The pill contains text and a circular arrow affordance that slides from right to left across the button on hover.'
item.motionAndInteraction = 'The copy/button group enters on mount from y=5% to 0 and opacity 0→1 over 1s after .8s delay; it is not tied to the created ref or viewport. On hover the button changes horizontal padding over 500ms, while the arrow circle shifts across and rotates 45° over 500ms. Button has no action/destination. No looping or reduced-motion handling.'
item.variantComparison = 'Single source item, no alternate flavor. CTA accepts optional className but the value is never added to the returned markup; ref is created and assigned but never used for visibility or animation. Copy, button text and background are fixed. Other CTA records are separately authored styles.'
item.propsAndDefaults = 'Optional className is declared but ignored. No props for title, description, CTA label, CTA URL/callback, gradient, or animation. Fixed text addresses “bold brands” and “elevate your brand”; button says “Let’s craft together”.'
item.dependenciesAndAssets = 'Uses motion/react, local Button, lucide-react ArrowUpRight, React useRef and Tailwind CSS. No external images/assets. Button is the local Base UI native button.'
item.limitations = 'Button renders without href or click handler and appears actionable while doing nothing. Optional className prop and ref have no effect, indicating incomplete API intent. Copy is generic agency positioning and is not Flozio product copy. Entrance always runs on mount even when section is offscreen; no reduced-motion path. Gradient and min-height are fixed.'
item.flozioFit = 'candidate'
item.fitRationale = 'The low-complexity action panel and sliding-arrow affordance could frame one verified Flozio next step at a page boundary. Supply a real destination/action and actual product-led copy, honor reduced motion, and remove the dead className API before reuse.'
item.tags = ['call-to-action', 'gradient-glow', 'centered-copy', 'pill-button', 'sliding-arrow', 'hover-rotation', 'mount-entrance', 'inert-button', 'dead-prop', 'no-reduced-motion']
item.evidence = `Directly read both registry files and local Button implementation; traced the exact ` + '`bottomAnimation`' + ` values, unused ref/className, fixed CTA copy, hover transition and absent action. Source hashes/URLs are recorded per registry item. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## cta-01 — CTA 01 - Gradient Call-to-Action Banner[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## cta-01 — CTA 01 - Gradient Call-to-Action Banner\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
