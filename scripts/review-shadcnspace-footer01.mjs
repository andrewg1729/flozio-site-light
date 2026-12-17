import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'footer-01')
if (!item) throw new Error('footer-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A spacious multi-column agency footer: logo, short brand statement and four social icons occupy the left; two columns list sitemap/other pages; a final column gives address, email and phone. A thin horizontal separator sits above centered copyright. At mobile the grid reflows through 2/4/7/12-column breakpoints and hides a blank spacer column at small/medium widths.'
item.motionAndInteraction = 'Each main footer group uses mount-time CSS fade/slide upward over 1s with .1s delay; it does not wait for viewport entry. Links change muted text to foreground on hover. Social links are icon-only and each targets #. Footer logo and routes are also #. There is no dynamic state, looping or reduced-motion branch.'
item.variantComparison = 'One fixed source implementation and no alternate primitive/style flavor. Footer takes no props; footerSections are two hard-coded lists. Logo, brand copy, social profiles and contact details are fixed. No schema for user-supplied routes/brand/contact data.'
item.propsAndDefaults = 'Static footer columns: Contact us/About us/Work/Services/Pricing; Error 404/Terms & Conditions/Privacy Policy; and sample London address, visible hello@shadcnspace.com and phone. All sitemap/social/logo links are #. The visible email links to mailto:contact@example.com rather than its displayed address; phone href is tel:+01051923556. Copyright is fixed to 2026.'
item.dependenciesAndAssets = 'Uses local Logo SVG and Separator registry component, React, inline Twitter/LinkedIn/Dribbble/Instagram SVGs and Tailwind. Registry lists no external package and local Separator dependency. No external image assets.'
item.limitations = 'All routes/social links point to #. Icon-only social links have no accessible names. Logo SVG has no title/text and its enclosing anchor has no clear accessible name. Email href mismatches visible address; phone uses sample/possibly invalid number. London address and identity are vendor examples; footer copy is generic agency claims. Copyright string is mojibaked. Mount animation has no reduced-motion alternative. Fixed columns and contact details are not configurable.'
item.flozioFit = 'candidate'
item.fitRationale = 'The familiar sitemap/brand/contact/footer hierarchy is a useful structural base for Flozio, with no extra interaction cost. Replace all vendor identity/details/routes, provide real social/profile destinations and contact links, label icon-only anchors, and honor reduced motion.'
item.tags = ['website-footer', 'sitemap-columns', 'contact-details', 'social-icons', 'responsive-grid', 'mount-fade', 'placeholder-routes', 'unlabeled-icon-links', 'mismatched-email-href', 'sample-contact-data', 'no-reduced-motion']
item.evidence = `Directly read the three pinned item files, including the full Logo SVG and footer data/render; traced responsive grid classes, mount animation classes, all hrefs and mismatch between displayed email and mailto target. Source hashes/URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## footer-01 — Footer 01 - Agency Footer Layout[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## footer-01 — Footer 01 - Agency Footer Layout\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
