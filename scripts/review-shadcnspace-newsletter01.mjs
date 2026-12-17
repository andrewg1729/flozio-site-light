import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'newsletter-01')
if (!item) throw new Error('newsletter-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A broad pale-teal newsletter panel with centered “Subscribe to Newsletter” heading and supporting sentence, an email field inside a rounded input-group bar and a primary Subscribe button with right arrow. Two large teal-flake SVGs spin as decorative corner/background accents. The panel stacks naturally within a max-width page container.'
item.motionAndInteraction = 'Heading, copy and input group each use mount-time CSS fade/slide up over 1s with .1/.2/.3s delays. The two decorative SVGs spin forever at 1.5s and 2.5s. The email field accepts typing, but the wrapper is a div, not a form; the button wrapper defaults to type=button, and no submit handler/callback exists. No reduced-motion branch or completion/error state.'
item.variantComparison = 'One fixed source payload and no alternate flavor. Newsletter takes no props; copy, email input, submit button and flake assets are hard-coded. There is no configurable mailing-list endpoint or form state.'
item.propsAndDefaults = 'No public props. Fixed claim: “Join 1,000,000+ subscribers” receiving financial/investing tips; email input has type=email and placeholder “Email address” but no name/label; Subscribe button is static. No consent, endpoint, validation state, success/failure messages or callback.'
item.dependenciesAndAssets = 'Uses @iconify/react arrow icon, local InputGroup/InputGroupAddon/InputGroupButton/InputGroupInput, React and Tailwind. Two remote newsletter-flake.svg assets. The local input-group button wraps Base UI Button with default type=button.'
item.limitations = 'Subscription is nonfunctional: no form element, submit type, handler, recipient/list integration, validation, status feedback or privacy/consent link. Email input has no associated label or accessible name. One-million subscriber claim is unverified sample proof. Flake images are continuous decorative motion and have non-descriptive alt text; no reduced-motion or pause support. No error/fallback for remote SVGs. Do not present the subscriber count or finance newsletter subject as Flozio facts.'
item.flozioFit = 'conditional'
item.fitRationale = 'The visual signup panel could support a real Flozio newsletter or product update list only after connecting an actual submission path, adding a visible/accessible label, valid consent/privacy information and honest copy. For a site without an operated list, do not ship a fake signup form.'
item.tags = ['newsletter-signup', 'email-input', 'decorative-spinning-flakes', 'mount-fade', 'continuous-motion', 'nonfunctional-form', 'unlabeled-input', 'fake-subscriber-count', 'no-reduced-motion']
item.evidence = `Directly read both registry item files and local InputGroup/Button wrappers; confirmed InputGroup is a div, field has no label/name, InputGroupButton defaults to type=button, and there is no submit/form state. Traced fixed million-subscriber text, remote flake assets, CSS entry classes and spin durations. Source URLs/hashes are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## newsletter-01 — Newsletter 01 - Newsletter Subscription CTA[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## newsletter-01 — Newsletter 01 - Newsletter Subscription CTA\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
