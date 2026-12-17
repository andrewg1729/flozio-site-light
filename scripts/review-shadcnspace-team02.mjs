import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'team-02')
if (!item) throw new Error('team-02 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A centered Team label, “Meet our team” heading and short intro sit above four fixed-height portrait cards in a 1/2/4-column responsive grid. Each 320px crop fills a rectangular portrait area; name and role sit left-aligned below. Hover overlays the lower portrait with a dark translucent layer and three white circular social-icon controls.'
item.motionAndInteraction = 'Heading enters from y=-40 over .8s with the shared cubic ease, once in view. Cards enter from y=40 over .8s, once, staggered .1s per index. On pointer hover an absolute black overlay fades 0→.5 opacity over 300ms and social icons appear at lower right. Links are anchor controls to # and open in a new tab. Overlay is hover-only: keyboard focus does not reveal it, and links remain focusable while visually transparent. No reduced-motion branch.'
item.variantComparison = 'One fixed implementation, no alternate primitive/style flavor. Team takes no props and stores four members with name, role, portrait and three icon/link pairs each. The previous team record is a different composition: centered cards with always-visible two social links and grayscale hover; this item uses left-aligned text and hidden overlay socials. These are separate blocks, not code flavors.'
item.propsAndDefaults = 'No public props. Fixed sample members: Martha Finley (Creative Director), Floyd Miles (Marketing Strategist), Glenna Snyder (Lead Designer), Albert Flores (UX/UI Developer). Three social anchors per member all use href="#"; image alt is generic team-img. Header, intro and content are hard-coded.'
item.dependenciesAndAssets = 'Uses motion/react, local Badge, React.ReactNode, Tailwind and four remote ShadcnSpace team photos. Instagram, LinkedIn and Dribbble are inline SVG components. No external icon package required.'
item.limitations = 'Names, roles, diversity statement and portraits are sample team content, not Flozio facts. Every social href is #; icon-only anchors lack accessible names. Hover overlay has no focus-within equivalent, so keyboard users may encounter invisible focus targets. The role is only under each name; images use generic alt. `_blank` links omit rel=noopener/noreferrer. No reduced-motion path or data props. Fixed 320px image container crops images; no configurable focal point/alt.'
item.flozioFit = 'conditional'
item.fitRationale = 'Could structure an approved Flozio team section if the company elects to show actual people. Use the portrait grid and name/role hierarchy only after replacing sample identities with approved content, providing real and labeled destinations, making the social overlay focus-visible, and respecting reduced motion.'
item.tags = ['team-grid', 'portrait-overlay', 'responsive-four-column', 'scroll-reveal', 'staggered-entrance', 'hover-reveal', 'social-icons', 'keyboard-focus-hidden', 'placeholder-people', 'placeholder-hrefs', 'no-reduced-motion']
item.evidence = `Directly read both item source files; traced fixed team/social arrays, responsive grid, viewport reveal delays, hover-only overlay state, social link target/rel, inline SVG icons and missing configuration props. Per-file hashes/source URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## team-02 — Team 02 - Modern Team Grid[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## team-02 — Team 02 - Modern Team Grid\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
