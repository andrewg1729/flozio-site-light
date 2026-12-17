import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'services-02')
if (!item) throw new Error('services-02 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'Responsive services selector with a left heading/intro and collaboration pill, then a 12-column body: a 4-column portrait panel on the left, spacer, and seven-column text list on the right. Four large service headings are separated by top borders; the active one turns teal and reveals its paragraph. Hovering a row swaps the left image. On narrow screens, image and list stack.'
item.motionAndInteraction = 'Intro, CTA and main grid use mount-time CSS fade/slide animations from left/right/bottom over 1s after .2s delay. Active row starts at index 0. Only `onMouseEnter` sets activeIndex; active image changes immediately and active description appears, with a 300ms transition on its wrapper (the image itself is not a Motion component). Rows are divs with cursor-pointer but no role, tabIndex, focus or click/touch handler. Button arrow rotates on hover; CTA link is # nested in native button. No reduced-motion alternative.'
item.variantComparison = 'One source flavor. Services accepts optional data array of {heading,descp,image}; default is four agency-service entries. ActiveIndex remains private state; no default-active prop, callback, keyboard or click path. Empty data yields no active description/image. No alternate Base/Radix payload.'
item.propsAndDefaults = 'Default services: Brand Strategy, Web development, Content creation, Motion graphics, each with marketing copy and a remote image. `data` can replace the records but must be supplied in the stated shape; active row always begins at index zero. Header copy and “Let’s Collaborate” CTA remain fixed. No real CTA destination or active-selection props.'
item.dependenciesAndAssets = 'Uses React useState, Next Image, @iconify/react, local Badge/Button and cn plus Tailwind. Four default images are remote shadcnspace.com URLs; repository Next config sets images.unoptimized true and no remotePatterns. Button renders Base UI native button.'
item.limitations = 'The service list describes an agency (including marketing/content creation) and should not imply Flozio features. Row interaction is hover-only and not operable via keyboard, click or touch; divs have no semantics/focus. Active selection and image are not exposed via aria-selected/tabpanel. CTA anchor is nested inside a native button and points to #. Next/Image uses generic alt “Service Image”; image has no loading state/fallback. Text contains mojibaked punctuation. There is no reduced-motion branch or configurable heading/CTA copy.'
item.flozioFit = 'conditional'
item.fitRationale = 'A strong structure for pairing a selected Flozio workflow with a changing product image and explanation, if converted into an accessible click/tap/keyboard selector and populated with actual capabilities/screens. As authored, only the hover state works and demo services are unrelated.'
item.tags = ['interactive-service-list', 'image-swap', 'active-description', 'hover-selection', 'responsive-two-column', 'remote-product-image', 'keyboard-inaccessible', 'sample-agency-copy', 'nested-interactive-controls', 'no-reduced-motion']
item.evidence = `Directly read the registry's page and services source, imported Base UI Button, and pinned Next image config; traced data defaults, React state, mouse-only selection path, responsive grid, image source/alt, CTA semantics and mount animations. Per-file source hashes/URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## services-02 — Services 02 - Services Animated Block[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## services-02 — Services 02 - Services Animated Block\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
