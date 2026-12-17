import fs from 'node:fs'
const dir = 'component-research/systaliko-ui', path = `${dir}/catalog.json`
const c = JSON.parse(fs.readFileSync(path, 'utf8'))
const base = {
  appearance: 'Compound currency display with context-aware PriceCurrent, PriceCompareAt and PriceSavings children. It formats integer minor units into localized currency text, can show free/unavailable states, and supports a simple price range.',
  motionAndInteraction: 'Static formatting only; no animation or input. Sale is computed when compareAt is greater than amount, with integer-rounded percentage savings. Context child components read values from Price. Range/unavailable/free branches return before the provider and ignore normal children.',
  propsAndDefaults: 'Price takes amount:number|null (minor units), currency defaults USD, locale defaults en-US, compareAt defaults null, optional range {min,max}, div props and className. PriceCurrent, PriceCompareAt and PriceSavings accept span props; savings child text is followed by computed percent. currencyMinorUnits maps USD/EUR/GBP to 2 digits and JPY to 0, with unknown codes defaulting to 2. formatCurrencyFromMinor rounds non-integer input after warning.',
  dependenciesAndAssets: 'React context and Intl.NumberFormat with a module-level formatter cache; local cn utility. No external packages or media.',
  limitations: 'Range formatting calls formatter without the provided currency or locale, so non-USD ranges are mislabeled/default-formatted. Amount values are expected to be minor units but API typing does not enforce integer/valid currency; invalid Intl currency/locale can throw. PriceSavings sets aria-hidden=true, making its nested sr-only “Save” unavailable to assistive tech; numeric current/old labels remain. Free/unavailable/range branches discard children and className is not applied consistently. Documentation says compareAt required while implementation makes it optional; registry demo metadata has an apparent malformed /r/r/price dependency path.',
  flozioFit: 'conditional',
  fitRationale: 'A good reusable data-display pattern for real Flozio plan prices or verified financial values after fixing locale-aware range formatting and semantics. Never use fake discounts or prices as product claims.',
  tags: ['currency-formatting', 'minor-units', 'sale-price', 'comparison-price', 'savings-percent', 'price-range', 'conditional-fit'],
  evidence: 'Read pinned registry/ecommerce/price/index.tsx, registry metadata and official price docs. Traced all amount, range, free, unavailable and sale branches plus formatter caching and currency digits. Source-inferred, not live-verified.'
}
const demoReview = {
  appearance: 'Two static groups: a sale price with current amount, struck-through comparison price and green outline savings badge; then three adjacent prices formatted as GBP, EUR and JPY.',
  motionAndInteraction: 'No animation or interaction. Sale example computes 20% savings from 1999 versus 2499 minor units. Other examples exercise GBP 2000, EUR 1999 and JPY 20000 formatting.',
  propsAndDefaults: 'No demo props. USD/current=1999, compareAt=2499; then GBP=2000, EUR=1999 and JPY=20000. Price children explicitly choose current/comparison/savings output. Currency defaults and locale behavior are inherited from Price.',
  dependenciesAndAssets: 'Price family and local shadcn badgeVariants helper. Static text/numbers only; no external assets.',
  limitations: 'All amounts and discount are illustrative; they are not Flozio pricing or offers. The JSX heading contains typo “diffrent”. Demo only tests sale and a few currencies; it does not test range/free/unavailable branches or custom locales. Metadata declares an invalid-looking `/r/r/price` registry dependency while demo source imports its local price component and badge.',
  flozioFit: 'conditional',
  fitRationale: 'Use the visual formatting pattern only for actual approved plan amounts and honest discounts, after locale/range corrections and ensuring currency-specific minor units are correct.',
  tags: ['example', 'sale-price', 'twenty-percent-discount', 'usd-gbp-eur-jpy', 'illustrative-values', 'conditional-fit'],
  evidence: 'Read pinned registry/demo/ecommerce/price/index.tsx, its metadata and docs, and traced all formatted values into Price source. Source-inferred, not live-verified.'
}
for (const [id, v] of [['price', base], ['price-demo', demoReview]]) {
  const x = c.components.find(q => q.id === id)
  if (!x) throw Error(`Missing ${id}`)
  Object.assign(x, v, { sourceStatus: 'source-reviewed', reviewStatus: 'source-reviewed', sourceFilesReviewed: true })
  for (const f of x.files) f.sourceReviewed = true
}
const ex = c.examples.find(q => q.id === 'price-demo')
if (ex) { Object.assign(ex, demoReview, { sourceReviewed: true, reviewStatus: 'source-reviewed' }); for (const f of ex.files) f.sourceReviewed = true }
const next = c.components.find(q => q.reviewStatus !== 'source-reviewed') ?? null
const nextExample = next ? c.examples.find(q => q.baseId === next.id && !q.sourceReviewed)?.id ?? null : null
c.counts.reviewedRegistryItems = c.components.filter(q => q.reviewStatus === 'source-reviewed').length
c.counts.reviewedExamples = c.examples.filter(q => q.sourceReviewed).length
c.counts.sourceReviewedComponents = c.components.filter(q => q.scope === 'visual-component' && !q.id.endsWith('-demo') && q.reviewStatus === 'source-reviewed').length
c.counts.sourceReviewedPayloads = [...c.components, ...c.examples].reduce((n, q) => n + q.files.filter(f => f.sourceReviewed).length, 0)
c.reviewCursor = { nextComponent: next?.id ?? null, nextExample }
fs.writeFileSync(path, JSON.stringify(c, null, 2) + '\n')
const rp = `${dir}/source-reviews.md`
let lines = fs.readFileSync(rp, 'utf8').split('\n'), examples = false
lines = lines.map(l => {
  if (l.startsWith('## Published example')) examples = true
  if ((!examples && (l.startsWith('- [ ] price (') || l.startsWith('- [ ] price-demo ('))) || (examples && l.startsWith('- [ ] price-demo →'))) return l.replace('[ ]', '[x]')
  return l
})
const note = (name, v) => `### ${name}\n\n${v.appearance}\n\n${v.motionAndInteraction}\n\n**API/dependencies.** ${v.propsAndDefaults} ${v.dependenciesAndAssets}\n\n**Limits and fit (${v.flozioFit}).** ${v.limitations} ${v.fitRationale}\n\n**Evidence.** ${v.evidence}\n`
fs.writeFileSync(rp, `${lines.join('\n')}\n\n${note('price', base)}\n${note('Example: price-demo', demoReview)}`)
let r = fs.readFileSync(`${dir}/README.md`, 'utf8').replace(/Source-reviewed: .*?; live-verified: 0\./, `Source-reviewed: ${c.counts.reviewedRegistryItems}/${c.components.length} registry records; ${c.counts.reviewedExamples}/${c.examples.length} examples; live-verified: 0.`).replace(/Cursor: .*\n/, `Cursor: ${c.reviewCursor.nextComponent}, example ${c.reviewCursor.nextExample}.\n`)
fs.writeFileSync(`${dir}/README.md`, r)
let t = fs.readFileSync('TODO.md', 'utf8').replace(/Source-reviewed \d+\/\d+ registry records, \d+\/\d+ examples;/, `Source-reviewed ${c.counts.reviewedRegistryItems}/${c.components.length} registry records, ${c.counts.reviewedExamples}/${c.examples.length} examples;`).replace(/Active cursor: .*?\./, `Active cursor: ${c.reviewCursor.nextComponent}.`)
fs.writeFileSync('TODO.md', t)
console.log(JSON.stringify({ registry: c.counts.reviewedRegistryItems, examples: c.counts.reviewedExamples, cursor: c.reviewCursor }))
