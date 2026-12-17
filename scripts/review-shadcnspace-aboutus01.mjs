import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'about-us-section-01')
if (!item) throw new Error('about-us-section-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A centered about/metrics section with a large multi-line statement ending in three inline colored pill labels (“Creativity”, “Innovation”, “Strategy”) with line icons. Below it, three evenly divided metrics appear as large plus-prefixed counts with captions, separated by thin vertical rules on wider screens. It stacks the metrics at small widths and lets the pills wrap. No imagery or interactive controls.'
item.motionAndInteraction = 'The heading and quality-pill group enters from y=-40 with opacity 0→1 over .8s once when it enters view. Metrics are observed with once=true and a -100px root margin; as they approach visibility, their Motion `useSpring` values move 0→configured count over 2 seconds with bounce=0, while `useTransform` rounds each frame to an integer. Counters settle at the requested value and do not loop. There is no reduced-motion branch or other interaction.'
item.variantComparison = 'One implementation in this registry item; no alternate primitive/style flavor. AboutAndStats01 supplies the fixed three quality chips and three statistic items. The shared AboutUs component requires aboutusData and statisticsCounter arrays; the labels, lead-in sentence and serif styling are otherwise fixed. The other about block entries are separate designs.'
item.propsAndDefaults = 'The exported AboutAndStats01 takes no props. It hard-codes Creativity/Innovation/Strategy and counts of 40 projects, 15 years, and 12 design awards. The shared AboutUs component expects aboutusData entries {icon,title,color} and statisticsCounter entries {title,count}; there are no defaults. AnimatedCounter receives numeric value and isInView; it starts at zero and updates to the count when in view.'
item.dependenciesAndAssets = 'Uses motion/react (useSpring/useTransform/useInView), React useEffect/useRef, lucide-react icons, next/font/google Instrument Serif, local cn utility, Tailwind and no registry UI primitives or remote images. The font requires Next font bundling/build handling.'
item.limitations = 'All three counts are fictional studio metrics and cannot be presented as Flozio evidence. Marketing copy is fixed and grammatically awkward. The serif font is externally managed through next/font/google; offline builds need it available/bundled. No reduced-motion alternative; number animation will still run for users who request reduced motion. Count presentation assumes positive integer-like values; values are rounded for display, and there is no unit/format prop. The component forces min-h-screen, which can create excess empty space in short sections. No props allow alternate count formatting, heading, or chip content without editing source.'
item.flozioFit = 'conditional'
item.fitRationale = 'The statement-plus-three-proof-points hierarchy can fit a Flozio capabilities or principles section, but only with real product wording and verified, sourced numbers. If no evidence-backed metrics are available, remove the counters instead of replacing them with invented counts; the pill-chip treatment is reusable without the source claims.'
item.tags = ['about-section', 'statement-heading', 'pill-labels', 'icon-chips', 'animated-counters', 'spring-number', 'scroll-trigger', 'metrics', 'fabricated-statistics', 'no-reduced-motion', 'external-font']
item.evidence = `Directly read all three item source files; traced the data arrays, count values, root margin/once behavior, spring duration and rounding transform, responsive layout, imported font and static-only composition. Per-file hashes and pinned source URLs are recorded. Appearance/behavior are source-inferred; not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## about-us-section-01 — About Us 01 - Impact Metrics[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## about-us-section-01 — About Us 01 - Impact Metrics\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
