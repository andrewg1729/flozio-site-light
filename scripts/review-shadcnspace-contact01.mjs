import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'contact-01')
if (!item) throw new Error('contact-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A two-column project inquiry section: left side carries “We can help” intro, large project-discussion line, phone/email/location details and a separator above a moving row of five partner-logo pairs; right side is a bordered card with Start the project title, two-column name inputs, email, country select, message textarea, terms checkbox and full-width blue submit button. At mobile, both sides stack.'
item.motionAndInteraction = 'Contact info groups use mount-time CSS fade/slide from left, staggered .1s, and the brand marquee enters from bottom after .1s; the form card fades/slides from right after .1s. These do not wait for viewport and have no reduced-motion branch. Text inputs/textarea are controlled React state, country updates through Base UI Select onValueChange, and checkbox toggles terms. Required native fields plus required terms gate form submission. Submit prevents default and only `console.log`s the complete formData; there is no network request, success/error UI, or reset. Shared logo marquee runs continuously for 20s and pauses on pointer hover.'
item.variantComparison = 'Single source composition, no alternate flavor. Contact and ContactForm take no props. All form state is local; sample contact details, brand logos, intro copy and location are hard-coded. It does not expose an onSubmit/data prop or any backend adapter.'
item.propsAndDefaults = 'Required fields: firstName, lastName, email, message and terms checkbox; country select is optional, with seven fixed countries. Submit logs first/last/email/country/message/terms to developer console. Sample phone +323-25-8964, me@shadcnspace.com and “Mark Avenue, Dalls Road, New York”; brand marquee uses five Logoipsum identities. No endpoint or success state.'
item.dependenciesAndAssets = 'Registry metadata lists an anomalous external dependencies entry of an empty string; its registryDependencies are card, button, input, textarea, checkbox, label, select and separator. Source imports shared Marquee plus local Separator, Button, Input, Textarea, Checkbox, Label, Card and Select wrappers over Base UI; form uses React useState and Tailwind. Five pairs of remote Logoipsum SVGs are used in the ticker.'
item.limitations = 'Form is demo-only: submission is discarded after logging all entered personal data to browser console. It has no privacy notice, consent text beyond generic terms checkbox, server-side validation, spam protection, success/error feedback or real destination. Input fields rely on placeholders rather than associated labels; country trigger id has no visible Label and may be unnamed. Country is optional. Contact info/location and partner logos are sample values; address contains a typo. Continuous marquee repeats logos and has no reduced-motion/keyboard pause. Animated entrance runs on mount. Avoid logging PII or using these contact values in Flozio.'
item.flozioFit = 'conditional'
item.fitRationale = 'The two-column contact/form structure can inform a Flozio inquiry section, but only after connecting an approved secure submission path, adding explicit field labels/privacy copy and meaningful validation/feedback, and replacing every sample contact/brand value. The current client-side console sink is not a production flow.'
item.tags = ['contact-section', 'project-inquiry-form', 'two-column-layout', 'controlled-inputs', 'country-select', 'terms-checkbox', 'brand-marquee', 'client-side-only', 'console-logs-personal-data', 'placeholder-labels', 'sample-contact-details', 'no-reduced-motion']
item.evidence = `Directly read all registry-referenced page/composition/form/contact files plus local Input, Textarea, Checkbox, Select, Label and shared Marquee wrappers; traced controlled state, required attributes, select options, local submit behavior/console sink, contact values, responsive layout and ticker animation. Pinned source URLs and file hashes are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## contact-01 — Contact 01 - Project Inquiry Contact Form[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## contact-01 — Contact 01 - Project Inquiry Contact Form\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
