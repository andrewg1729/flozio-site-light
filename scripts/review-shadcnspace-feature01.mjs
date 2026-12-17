import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'feature-01')
if (!item) throw new Error('feature-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'Marketing feature section centered in a viewport-height region. A centered/left-aligned responsive heading group includes an outline Features badge, “Leading with innovation” heading, short brand statement and pill CTA. Below, a 2-column desktop layout pairs a large photographic testimonial card (avatar, quote, named role) with four muted feature cards in a 2x2 grid, each with a thin-line icon and short text. On narrow screens it stacks into one column.'
item.motionAndInteraction = 'Heading group enters from y=-20 with opacity 0→1 over .8s using cubic-bezier(.21,.47,.32,.98), once on viewport entry. Testimonial card and feature cards use the same .8s easing, once-only viewport reveals; testimonial moves x=-100→0 and the four cards x=100→0. No authored stagger, looping, click behavior, or reduced-motion branch. CTA visual button has no destination beyond nested # anchor.'
item.variantComparison = 'Single source payload in this registry record; no alternate primitive/style implementation. Feature01 page composes four configured icon/text items into the shared Feature component. The component accepts featureData, an array of {icon: LucideIcon, content:string}; headline, testimonial, image, CTA label and person/role are fixed internally. Adjacent feature blocks are separately published layouts, not flavors.'
item.propsAndDefaults = 'Feature01 exported page accepts no props. It supplies four entries about syncing docs, alerts, automated refresh, and tagging. Shared Feature requires featureData but has no default; empty data omits the right cards. The testimonial, “Johnathan Doe”, finance role, quote, background photo, heading and CTA are hard-coded.'
item.dependenciesAndAssets = 'Uses motion/react, lucide-react icons, local Badge/Button/Card/Avatar registry components, React types, Tailwind classes and one remote feature photograph plus one remote profile image. Local Button wraps Base UI Button and renders a native button. Icon components are passed as data and rendered as React components.'
item.limitations = 'The testimonial quote and named person/role are demo proof, not verified customer evidence; the background and avatar are remote vendor assets. Four feature statements describe a documentation product and cannot be reused as Flozio facts. CTA wraps an anchor inside the native Base UI Button (nested interactive controls) and its href is #. Avatar image has no alt text. No reduced-motion alternative for entrance transitions. Layout sets min-h-screen even though content height may vary; source does not define image loading/error fallback.'
item.flozioFit = 'conditional'
item.fitRationale = 'The left testimonial/right benefits composition can inform a product section only if Flozio has verified customer evidence and real benefits; otherwise use the feature-card rhythm without the testimonial or invented testimonial area. Replace demo imagery and copy and make CTA a genuine link.'
item.tags = ['feature-section', 'testimonial-card', 'benefit-grid', 'two-column-layout', 'scroll-reveal', 'viewport-once', 'avatar-image', 'fabricated-testimonial', 'nested-interactive-controls', 'no-reduced-motion']
item.evidence = `Directly read all three item files, the configured featureData and the local Button wrapper to confirm the rendered native element; traced all motion props, viewport-once behavior, layout breakpoints, sample text and remote assets. The registry metadata and per-file hashes/URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## feature-01 — Feature with Testimonials[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## feature-01 — Feature with Testimonials\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
