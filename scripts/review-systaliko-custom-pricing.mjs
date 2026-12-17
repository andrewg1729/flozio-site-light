import fs from 'node:fs'

const dir = 'component-research/systaliko-ui'
const path = `${dir}/catalog.json`
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'))
const reviews = {
  'custom-pricing-utils': {
    appearance: 'Nonvisual state utility: a React context/store backed by a reducer, with hooks for registering quantity and checked-price entries and exposing the computed total.',
    motionAndInteraction: 'Registration occurs in effects. Quantity updates replace a quantity value. Checked items without a group toggle independently; grouped checked items enforce one selected ID when toggled. Total is the sum of quantity times unit price plus selected option prices, and onChange runs from an effect whenever that total changes.',
    propsAndDefaults: 'CustomPricingProvider accepts optional onChange(total) and children. useCustomPricing throws outside its provider. Quantity hook defaults unitPrice/defaultValue to 0; select hook defaults price=0, type=radio, defaultChecked=false. Radio grouping is implemented only when a group is supplied; checkbox type ignores group.',
    dependenciesAndAssets: 'React context, useReducer, useCallback, useMemo, useRef, useEffect. No visual assets or additional runtime packages declared.',
    limitations: 'REGISTER is a no-op for an existing ID, so changing a registered item’s price/default/group does not refresh its stored item; hooks still derive some values from current props, which can make displayed subtotal and stored total diverge. No validation prevents negative/non-finite values or duplicate IDs. Switching grouped selections off leaves none selected; there is no required-selection rule. Controls require a provider.',
    flozioFit: 'conditional',
    fitRationale: 'Useful as a reference for a real configurator or quote estimator whose rates and options come from approved Flozio data. Treat totals as estimates only when product rules define that meaning; fix registration updates and input validation before adaptation.',
    tags: ['support-utility', 'react-context', 'reducer', 'quantity-pricing', 'grouped-options', 'computed-total', 'conditional-fit'],
    evidence: 'Read pinned registry/utils/custom-pricing-utils/index.tsx and registry-item.json; traced reducer registration, grouped selection, quantity calculation, total memoization and callback effect. Source-inferred, not live-verified.'
  },
  'custom-pricing': {
    appearance: 'Render-prop primitives rather than a composed visual widget: provider, quantity control, checked-price control and total control. Consumer-supplied render functions determine all layout and styling.',
    motionAndInteraction: 'Quantity control forwards a slider-shaped number array to update a quantity; checked control toggles the registered item; total control subscribes to computed total. No built-in visual animation or keyboard/touch behavior; those belong to consumer controls.',
    propsAndDefaults: 'Provider accepts onChange and children. Quantity control requires id; unitPrice/defaultValue default to 0 and render receives id, unitPrice, subtotal, quantity, updateQuantity and handleChange(number[]). Checked control requires id; type defaults radio, price=0, defaultChecked=false, optional group; render receives id, checked, price, toggleChecked. Total control render receives total and otherwise returns the numeric total. Quantity/checked controls return undefined when render is omitted.',
    dependenciesAndAssets: 'Depends on custom-pricing-utils and the Systaliko Slider registry item; implementation imports only the utility. No images or external assets.',
    limitations: 'No default markup or accessible control is supplied; caller must implement semantic labels, validation, formatting and accessible inputs. Render is optional in types but omission yields no UI for quantity/checked controls. Pricing state inherits the utility registration and validation limitations. Registry metadata description contains a duplicated “with”.',
    flozioFit: 'conditional',
    fitRationale: 'A useful headless pattern for a genuine, data-backed plan or service estimator. Flozio should not imply custom design/service pricing unless that offer exists; build accessible controls and source all rates from the actual product rules.',
    tags: ['headless-pricing', 'render-props', 'quantity-control', 'option-pricing', 'computed-total', 'conditional-fit'],
    evidence: 'Read pinned registry/ecommerce/custom-pricing/index.tsx and registry-item.json, then traced every hook and reducer branch in custom-pricing-utils. Compared the single published React/TypeScript flavor. Source-inferred, not live-verified.'
  }
}
for (const [id, values] of Object.entries(reviews)) {
  const item = catalog.components.find(x => x.id === id)
  if (!item) throw new Error(`Missing ${id}`)
  Object.assign(item, values, { sourceStatus: 'source-reviewed', reviewStatus: 'source-reviewed', sourceFilesReviewed: true })
  for (const file of item.files) file.sourceReviewed = true
}

const id = 'custom-pricing-design-demo'
const demo = catalog.components.find(x => x.id === id)
const example = catalog.examples.find(x => x.id === id)
if (!demo || !example) throw new Error(`Missing ${id}`)
const demoReview = {
  appearance: 'Centered narrow pricing estimator card on a page-height canvas. A three-choice pill selector chooses website type; three labeled sliders set page count, urgency and customization level; three switch rows add SEO, copywriting and third-party integration. A separated footer displays an animated total.',
  motionAndInteraction: 'Website type uses a shared Framer Motion layoutId spring (stiffness 260, damping 20, mass 1) to move a dark selected pill. Sliders update subtotals and the aggregate; switches toggle priced add-ons; SlidingNumber animates monetary values. There is no submit or checkout action.',
  propsAndDefaults: 'No demo props. Initial website selection is Landing page ($1,500); quantity controls start at 0 with ranges 0-10 pages, 0-10 urgency units and 0-3 customization units. Three add-ons are initially unchecked. The source labels dollar values with dot thousands separators.',
  dependenciesAndAssets: 'CustomPricingProvider/control primitives and utility store, Systaliko Slider, shadcn Label/Switch, motion/react, and SlidingNumber. No external image assets. Demo content prices are hard-coded.',
  limitations: 'Fictional vendor rates and service offerings must not be presented as Flozio pricing. Slider values are visually labeled with unit prices but no explicit units for urgency/customization; all sliders permit zero. Custom pricing state has stale-registration edge cases. No quote submission, currency localization, price validation, or reduced-motion branch is defined in this demo.',
  flozioFit: 'conditional',
  fitRationale: 'The composition demonstrates a useful estimate-builder pattern if Flozio offers a real configurable service with approved rates. Reuse only after the offer, units and total semantics exist; replace demo pricing and ensure accessible control labels and reduced-motion behavior.',
  tags: ['example', 'pricing-estimator', 'segmented-choice', 'quantity-sliders', 'priced-add-ons', 'animated-total', 'fictional-pricing', 'conditional-fit'],
  evidence: 'Read pinned registry/demo/ecommerce/custom-pricing-design/index.tsx and its registry-item.json; traced the selected layout spring, slider ranges, option prices and total through the reviewed Custom Pricing and utility sources. Source-inferred, not live-verified.'
}
Object.assign(demo, demoReview, { sourceStatus: 'source-reviewed', reviewStatus: 'source-reviewed', sourceFilesReviewed: true })
Object.assign(example, demoReview, { sourceReviewed: true, reviewStatus: 'source-reviewed' })
for (const file of [...demo.files, ...example.files]) file.sourceReviewed = true

const next = catalog.components.find(x => x.reviewStatus !== 'source-reviewed') ?? null
const nextExample = next ? catalog.examples.find(x => x.baseId === next.id && !x.sourceReviewed)?.id ?? null : null
catalog.counts.reviewedRegistryItems = catalog.components.filter(x => x.reviewStatus === 'source-reviewed').length
catalog.counts.reviewedExamples = catalog.examples.filter(x => x.sourceReviewed).length
catalog.counts.sourceReviewedComponents = catalog.components.filter(x => x.scope === 'visual-component' && !x.id.endsWith('-demo') && x.reviewStatus === 'source-reviewed').length
catalog.counts.sourceReviewedPayloads = [...catalog.components, ...catalog.examples].reduce((n, x) => n + x.files.filter(f => f.sourceReviewed).length, 0)
catalog.reviewCursor = { nextComponent: next?.id ?? null, nextExample }
fs.writeFileSync(path, JSON.stringify(catalog, null, 2) + '\n')

const reviewPath = `${dir}/source-reviews.md`
let lines = fs.readFileSync(reviewPath, 'utf8').split('\n')
let section = ''
lines = lines.map(line => {
  if (line.startsWith('## Published example')) section = 'example'
  for (const reviewedId of [...Object.keys(reviews), id]) {
    const needle = section === 'example' ? `- [ ] ${reviewedId} →` : `- [ ] ${reviewedId} (`
    if (line.startsWith(needle)) return line.replace('[ ]', '[x]')
  }
  return line
})
const note = Object.entries(reviews).map(([reviewId, v]) => `### ${reviewId}\n\n${v.appearance}\n\n${v.motionAndInteraction}\n\n**API/dependencies.** ${v.propsAndDefaults} ${v.dependenciesAndAssets}\n\n**Limits and fit (${v.flozioFit}).** ${v.limitations} ${v.fitRationale}\n\n**Evidence.** ${v.evidence}\n`).join('\n')
const exampleNote = `### Example: ${id}\n\n${demoReview.appearance}\n\n${demoReview.motionAndInteraction}\n\n**Content/dependencies.** ${demoReview.propsAndDefaults} ${demoReview.dependenciesAndAssets}\n\n**Limits and fit (${demoReview.flozioFit}).** ${demoReview.limitations} ${demoReview.fitRationale}\n\n**Evidence.** ${demoReview.evidence}\n`
fs.writeFileSync(reviewPath, `${lines.join('\n')}\n\n${note}\n${exampleNote}`)

let readme = fs.readFileSync(`${dir}/README.md`, 'utf8')
readme = readme.replace(/Source-reviewed: .*?; live-verified: 0\./, `Source-reviewed: ${catalog.counts.reviewedRegistryItems}/${catalog.components.length} registry records; ${catalog.counts.reviewedExamples}/${catalog.examples.length} examples; live-verified: 0.`)
readme = readme.replace(/Cursor: .*\n/, `Cursor: ${catalog.reviewCursor.nextComponent}, example ${catalog.reviewCursor.nextExample}.\n`)
fs.writeFileSync(`${dir}/README.md`, readme)
let todo = fs.readFileSync('TODO.md', 'utf8')
todo = todo.replace(/Source-reviewed \d+\/\d+ registry records, \d+\/\d+ examples;/, `Source-reviewed ${catalog.counts.reviewedRegistryItems}/${catalog.components.length} registry records, ${catalog.counts.reviewedExamples}/${catalog.examples.length} examples;`)
todo = todo.replace(/Active cursor: .*?\./, `Active cursor: ${catalog.reviewCursor.nextComponent}.`)
fs.writeFileSync('TODO.md', todo)
console.log(JSON.stringify({ reviewedRegistryItems: catalog.counts.reviewedRegistryItems, reviewedExamples: catalog.counts.reviewedExamples, next: catalog.reviewCursor }, null, 2))
