import fs from 'node:fs'
const dir = 'component-research/systaliko-ui', path = `${dir}/catalog.json`
const c = JSON.parse(fs.readFileSync(path, 'utf8'))
const base = {
  appearance: 'Headless list wrapper that appends caller children, a centered spinner while more data is loading, and a trailing IntersectionObserver sentinel. InfiniteScrollCell first shows caller skeleton content, then reveals its child after the cell enters view.',
  motionAndInteraction: 'Sentinel observation calls loadMore when it intersects; observation is disabled while pending or when currentItemsLength exactly equals allItemsCount. Each cell uses Motion useInView once, with optional amount threshold, then AnimatePresence fades its skeleton out and fades content in while moving it upward 5px. No further interactions are built in.',
  propsAndDefaults: 'InfiniteScroll requires isPending, currentItemsLength, allItemsCount and loadMore, and forwards div props/children. InfiniteScrollCell accepts optional misspelled prop skelton and optional Motion amount; div props/children are forwarded. No request/page/data state is internalized.',
  dependenciesAndAssets: 'motion/react AnimatePresence, motion, useInView and UseInViewOptions; registry dependency on Systaliko Spinner. No media assets.',
  limitations: 'This defers cell content mounting until first view but keeps all loaded cells mounted afterward; it is not virtualization. Exact equality for allLoaded is brittle if totals are missing, NaN or overshot. Observer has no root margin or fallback; no explicit error/retry or empty state. No accessible “load more” control when IntersectionObserver is unavailable, no live announcement for appended items, and no reduced-motion path. Skeleton prop spelling is misspelled. Caller owns network races, deduplication, cancellation and end conditions.',
  flozioFit: 'conditional',
  fitRationale: 'Can support a long, real Flozio project/resource gallery if content is progressively fetched and bounded. Prefer an explicit Load more fallback, announce appended results, and use virtualization for large collections; do not use endless loading for primary product workflows.',
  tags: ['infinite-scroll', 'intersection-observer', 'deferred-cell-content', 'skeleton-fade', 'spinner', 'not-virtualized', 'conditional-fit'],
  evidence: 'Read pinned registry/ecommerce/infinite-scroll/index.tsx, metadata and docs. Traced observer lifecycle, exact completion comparison, useInView once behavior and animation settings. Compared docs example with mapped demo; source-inferred, not live-verified.'
}
const demoReview = {
  appearance: 'Responsive card grid of fetched text posts. Each card shows a numbered post ID, one-line title, paragraph body and skeleton placeholders; a centered spinner appears during subsequent page loads.',
  motionAndInteraction: 'Fetches the first six posts on mount from JSONPlaceholder. Scrolling the sentinel into view fetches the next page; each cell swaps its skeleton for content on entering view, with the base 5px fade/slide. There are no manual controls.',
  propsAndDefaults: 'No demo props. Page size LIMIT=6 and page starts at 0. Each request adds _start=page*6 and _limit=6; response x-total-count becomes total count; new posts append and page increments. Actual demo sets cell amount=0, differing from the docs snippet’s 0.5.',
  dependenciesAndAssets: 'InfiniteScroll/Cell, local Skeleton and base Spinner, React hooks, browser fetch and remote jsonplaceholder.typicode.com/posts API. Text only; no external image assets.',
  limitations: 'External API availability and response shape are assumed; response.ok and malformed/missing total-count handling are unchecked. Network errors only log to console, and observer may retry while its sentinel remains intersecting. No abort/unmount cleanup or duplicate-request token beyond isPending closure. Empty/loading/error states are incomplete, and the source has no manual retry. Sample posts are not Flozio content. The all-loaded check is exact equality; no virtualization.',
  flozioFit: 'conditional',
  fitRationale: 'Use the pattern only for a genuine browseable archive backed by a reliable Flozio endpoint, with explicit retry/end states and an accessible manual loading fallback. Never substitute placeholder posts for product content.',
  tags: ['example', 'text-post-feed', 'six-item-pagination', 'jsonplaceholder-api', 'skeleton-cards', 'conditional-fit'],
  evidence: 'Read pinned registry/demo/ecommerce/infinite-scroll/index.tsx, its metadata and docs sample; traced paging and pending state through base source. Source-inferred, not live-verified.'
}
for (const [id, v] of [['infinite-scroll', base], ['infinite-scroll-demo', demoReview]]) {
  const x = c.components.find(q => q.id === id)
  if (!x) throw Error(`Missing ${id}`)
  Object.assign(x, v, { sourceStatus: 'source-reviewed', reviewStatus: 'source-reviewed', sourceFilesReviewed: true })
  for (const f of x.files) f.sourceReviewed = true
}
const ex = c.examples.find(q => q.id === 'infinite-scroll-demo')
Object.assign(ex, demoReview, { sourceReviewed: true, reviewStatus: 'source-reviewed' })
for (const f of ex.files) f.sourceReviewed = true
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
  if ((!examples && (l.startsWith('- [ ] infinite-scroll (') || l.startsWith('- [ ] infinite-scroll-demo ('))) || (examples && l.startsWith('- [ ] infinite-scroll-demo →'))) return l.replace('[ ]', '[x]')
  return l
})
const note = (name, v) => `### ${name}\n\n${v.appearance}\n\n${v.motionAndInteraction}\n\n**API/dependencies.** ${v.propsAndDefaults} ${v.dependenciesAndAssets}\n\n**Limits and fit (${v.flozioFit}).** ${v.limitations} ${v.fitRationale}\n\n**Evidence.** ${v.evidence}\n`
fs.writeFileSync(rp, `${lines.join('\n')}\n\n${note('infinite-scroll', base)}\n${note('Example: infinite-scroll-demo', demoReview)}`)
let r = fs.readFileSync(`${dir}/README.md`, 'utf8').replace(/Source-reviewed: .*?; live-verified: 0\./, `Source-reviewed: ${c.counts.reviewedRegistryItems}/${c.components.length} registry records; ${c.counts.reviewedExamples}/${c.examples.length} examples; live-verified: 0.`).replace(/Cursor: .*\n/, `Cursor: ${c.reviewCursor.nextComponent}, example ${c.reviewCursor.nextExample}.\n`)
fs.writeFileSync(`${dir}/README.md`, r)
let t = fs.readFileSync('TODO.md', 'utf8').replace(/Source-reviewed \d+\/\d+ registry records, \d+\/\d+ examples;/, `Source-reviewed ${c.counts.reviewedRegistryItems}/${c.components.length} registry records, ${c.counts.reviewedExamples}/${c.examples.length} examples;`).replace(/Active cursor: .*?\./, `Active cursor: ${c.reviewCursor.nextComponent}.`)
fs.writeFileSync('TODO.md', t)
console.log(JSON.stringify({ registry: c.counts.reviewedRegistryItems, examples: c.counts.reviewedExamples, cursor: c.reviewCursor }))
