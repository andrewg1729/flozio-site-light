import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'faq-01')
if (!item) throw new Error('faq-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A centered FAQ section with outlined FAQs badge and large centered headline above five bordered, rounded question panels. Each row has a medium question label and plus icon; opening a row reveals muted answer copy and changes the panel background to the accent surface. The plus rotates 45° to read as a close mark.'
item.motionAndInteraction = 'The heading uses mount-time CSS fade/slide from top over 1s with .1s delay. Each question panel uses CSS fade/slide from bottom over .7s with staggered .1–.5s delays at mount, not viewport entry. The Base UI Accordion Trigger toggles panel state; the shared wrapper provides keyboard/focus styling and open/close height animation via data-open/data-closed. The added plus rotates 45° when trigger aria-expanded is true. FAQ root/items do not pass explicit default-open, single/multiple or collapsible configuration, so behavior follows pinned Base UI 1.5 defaults. No reduced-motion override.'
item.variantComparison = 'One fixed layout and no alternate flavor. FAQ takes no props; five question/answer pairs are module constants. It composes local Base UI Accordion primitives, with no user-supplied content, controlled state, or open default. No sibling flavor mapping.'
item.propsAndDefaults = 'No public props. Five hard-coded questions/answers: services offered, project duration, pricing, post-launch support and update frequency. All responses are generic text; one pricing question inconsistently names “Awake Agency” despite the rest referring to Shadcn Space.'
item.dependenciesAndAssets = 'Uses local Accordion/AccordionItem/AccordionTrigger/AccordionContent wrappers over @base-ui/react/accordion 1.5.0, local Badge/cn, lucide-react PlusIcon and Tailwind CSS. No remote assets. Accordion wrapper adds focus-visible ring and data-state height animation; no dependency source checkout was present beyond the pinned package version/lockfile.'
item.limitations = 'FAQ copy describes a web design agency and contains the unrelated “Awake Agency” name; it is not Flozio policy or support information. No props for real answers, and no source links or external answers. Root selection/collapse mode is implicit in Base UI defaults rather than declared. Mount-time entrance animation has no reduced-motion path. Long answers may expand the viewport and are fixed copy. The visible plus SVG is decorative but inserted after question text; the primitive trigger supplies the interactive semantics.'
item.flozioFit = 'candidate'
item.fitRationale = 'The simple question-panel pattern is a useful progressive-disclosure structure for verified Flozio FAQs. Keep the explicit disclosure affordance and keyboard-capable Base UI trigger, pass real policy/product answers, set desired open mode intentionally, and honor reduced motion.'
item.tags = ['faq', 'accordion', 'progressive-disclosure', 'bordered-rows', 'plus-to-close-icon', 'height-transition', 'keyboard-primitive', 'static-copy', 'wrong-brand-name', 'mount-stagger', 'no-reduced-motion']
item.evidence = `Directly read both registry files, the local Accordion wrapper, pinned @base-ui/react version in package manifest/lock, and Accordion class/data-state configuration; traced static data, trigger/icon state classes and panel animation. Dependency package source was not checked out, so default multiple/collapsible behavior is not asserted. Per-file source hashes/URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## faq-01 — FAQ 01 - Expandable FAQ Section[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## faq-01 — FAQ 01 - Expandable FAQ Section\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
