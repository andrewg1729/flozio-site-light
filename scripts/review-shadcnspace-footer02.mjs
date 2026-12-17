import fs from 'node:fs'

const path = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'footer-02')
if (!item) throw new Error('footer-02 missing')
Object.assign(item, {
  reviewStatus: 'source-reviewed', sourceStatus: 'source-reviewed', sourceReviewed: true,
  appearance: 'A dark, full-width footer stacks a newsletter row, a large contact statement with a teal pill CTA, two navigation columns, and a final copyright line. The newsletter row pairs explanatory copy with an email field, Subscribe button, and consent text. Twelve-column layout collapses to a vertical flow on mobile; at medium width the contact statement and nav columns share the row.',
  motionAndInteraction: 'Newsletter form is native HTML with required type=email input and submit button, but the source supplies no action or submit handler; browser default submission would navigate using GET semantics. The contact CTA is a button with no handler or link. Links and CTA only have hover styling. Groups animate on mount with CSS fade/slide-in classes and staggered delays; there is no viewport trigger, state, loop, or reduced-motion branch.',
  variantComparison: 'One fixed dark variant, no props or alternate style flavors. Eight hard-coded navigation labels, promotional copy, CTA wording, and footer year are embedded in the component.',
  propsAndDefaults: 'No props. Email is required and named email with placeholder “enter your email”; no explicit label. Footer links are Home, Categories, Properties, Featured property, Testimonials, Blog, FAQs, and 404 page, all targeting #. Newsletter and CTA text are fixed.',
  dependenciesAndAssets: 'Uses local Button, Input, and Separator registry components with Tailwind utility classes. No external image, icon, or package dependencies are listed for this block.',
  limitations: 'No real newsletter endpoint or client handling is defined; native default form submission may expose the email in the URL. Email control has no visible or programmatic label beyond placeholder. CTA is inert. Every navigation href is #. Content describes generic promotional offers and property categories and is not Flozio product content. Copyright encoding is corrupted. Mount animation has no reduced-motion alternative; no configurable data or variants.',
  flozioFit: 'candidate',
  fitRationale: 'Useful footer composition if Flozio needs a newsletter and contact CTA, after connecting an actual consent-aware endpoint, adding a label and validation feedback, wiring real links, and replacing the real-estate/promotional copy with approved Flozio content.',
  tags: ['website-footer', 'newsletter-form', 'contact-cta', 'navigation-columns', 'dark-theme', 'responsive-layout', 'native-submit-unconfigured', 'placeholder-routes', 'inert-cta', 'no-reduced-motion'],
  evidence: `Read both pinned source files and traced all form attributes, button behavior, links, breakpoints, animation classes, and static text. Source hashes/URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`
})
const index = catalog.components.findIndex((entry) => entry.id === item.id)
catalog.counts.reviewedRegistryRecords = catalog.components.filter((entry) => entry.sourceReviewed).length
catalog.counts.reviewedSourceFiles = catalog.components.filter((entry) => entry.sourceReviewed).reduce((sum, entry) => sum + entry.files.length, 0)
catalog.reviewCursor = { nextComponent: catalog.components[index + 1]?.id ?? null, nextSourceFile: catalog.components[index + 1]?.files[0]?.path ?? null, nextIndex: index + 1 }
fs.writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`)
const readmePath = 'component-research/shadcnspace/README.md'
let readme = fs.readFileSync(readmePath, 'utf8')
readme = readme.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/, `Source-reviewed: ${catalog.counts.reviewedRegistryRecords}/504; source files reviewed: ${catalog.counts.reviewedSourceFiles}/${catalog.scope.sourceFiles}; live-verified: 0; next cursor: \`${catalog.reviewCursor.nextComponent}\``)
readme = readme.replace(/Research is in progress[\s\S]*$/, `Research is in progress, not complete. ${catalog.counts.reviewedRegistryRecords} registry records have direct source notes; continue from \`${catalog.reviewCursor.nextComponent}\`. Source-review and live-verification counts remain distinct. Reconcile the official site inventory/free-Pro boundary and compare any alternate published flavor before claiming completion.\n`)
fs.writeFileSync(readmePath, readme)
const reviewPath = 'component-research/shadcnspace/source-reviews.md'
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## footer-02[^\n]*[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## footer-02 — ${item.title}\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
