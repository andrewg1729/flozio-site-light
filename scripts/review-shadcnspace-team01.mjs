import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'team-01')
if (!item) throw new Error('team-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'Centered Team badge and large “Meet the creative minds…” heading above four evenly spaced portrait cards. Desktop is four columns, tablet two and mobile one. Each card centers a full-width portrait, name, role and two small circular website/LinkedIn icon links. On hover, the portrait turns grayscale and the icon circles gain a muted surface.'
item.motionAndInteraction = 'Heading enters from y=-40 with opacity 0→1 over .8s, once in view. Each portrait/card enters y=40→0 over .8s with .1s per-person delay, once when it enters view. Hover applies grayscale to the portrait over 300ms and background to social icon links. Social links point to # in the example; no other actions, repeat, or reduced-motion branch.'
item.variantComparison = 'One fixed source payload; no alternate primitive/style flavor. Team takes no props and contains a fixed four-person team array with name, role, image and website/LinkedIn URLs. Another team block is a separate presentation, not a flavor.'
item.propsAndDefaults = 'No configurable props. Fixed sample staff: Logan Dang (WordPress Developer), Ana Belić (Social Media Specialist), Brian Hanley (Product Designer), Darko Stanković (UI Designer). All four social targets are #. Heading/badge and portrait alt are fixed.'
item.dependenciesAndAssets = 'Uses motion/react, local Badge, lucide-react Globe and an inline LinkedIn SVG, React, Tailwind and four remote vendor portraits. Social anchors open a new tab with noopener/noreferrer. No additional data or animation dependency.'
item.limitations = 'The named people, roles and portraits are sample content, not verified Flozio staff. Website/LinkedIn anchors all point to #, so social icons do not lead anywhere. Icon-only links have no aria-label or visible accessible text. All portraits share alt="team-img" rather than a person-specific description. Names contain mojibaked diacritics in source. No reduced-motion path; hover grayscale is pointer-only with no keyboard equivalent. No props allow passing actual team data.'
item.flozioFit = 'conditional'
item.fitRationale = 'Useful for an about/team section only if Flozio chooses to publish real team members and verified roles. Replace portraits with approved assets and every social target with a real destination, add accessible link names and meaningful image descriptions, and do not use sample identities.'
item.tags = ['team-grid', 'portrait-cards', 'responsive-four-column', 'scroll-reveal', 'staggered-entrance', 'hover-grayscale', 'social-links', 'icon-only-links', 'placeholder-people', 'placeholder-hrefs', 'no-reduced-motion']
item.evidence = `Directly read both registry-referenced files; inspected static team data, image/link values, responsive 1/2/4-column grid, reveal/stagger settings, grayscale hover and inline social SVG. Per-file hashes/source links are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## team-01 — Team 01 - Creative Team Showcase[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## team-01 — Team 01 - Creative Team Showcase\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
