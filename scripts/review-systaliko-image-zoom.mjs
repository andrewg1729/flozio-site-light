import fs from 'node:fs'
const dir = 'component-research/systaliko-ui', path = `${dir}/catalog.json`
const c = JSON.parse(fs.readFileSync(path, 'utf8'))
const base = {
  appearance: 'Thin client wrapper around InnerImageZoom; it renders an original image with the dependency’s zoom affordance and enlarged image surface. The official local preview shows a wide shoe photograph with a magnifier hint in its lower-right corner.',
  motionAndInteraction: 'Wrapper defaults to hover zoom, preloads the zoom image and reserves aspect-ratio space; caller props spread last and can override all defaults. Official wrapper docs describe click/hover triggers, pan/drag movement, fade duration, preload, touch-device close/tap behavior and optional fullscreen zoom under a mobile breakpoint. No motion is implemented by Systaliko itself.',
  propsAndDefaults: 'Forwards the complete react-inner-image-zoom InnerImageZoomProps surface; wrapper defaults zoomType=hover, zoomPreload=true and hasSpacer=true. Relevant documented props include required src, optional zoomSrc, zoomScale=1, moveType=pan, fadeDuration=150ms, fullscreenOnMobile=false, mobileBreakpoint=640, hideHint=false, hideCloseButton=false, afterZoomIn/afterZoomOut callbacks, and responsive sources. Consumer props override wrapper defaults.',
  dependenciesAndAssets: 'External react-inner-image-zoom dependency pinned by the source lockfile at 4.0.1 (manifest range ^4.0.1); imports its minified stylesheet. No image bundled by the base component. Systaliko docs link to dependency documentation.',
  limitations: 'The published component is almost entirely a third-party wrapper; its package implementation is not vendored in this repository. Consumers must supply appropriate original/high-resolution images and stylesheet bundling. Demo source relies on remote Unsplash images. Documentation has apparent type/wording errors: src is listed as an array although it is an image URL string, and moveType says “darg”. No custom accessibility handling is added by this wrapper.',
  flozioFit: 'conditional',
  fitRationale: 'Can expose details in genuine Flozio product or project imagery when zoom adds useful inspection. Keep it optional, use approved high-resolution assets and preserve a non-zoom image path; avoid making essential text available only inside the zoom state.',
  tags: ['image-zoom', 'hover-zoom', 'click-zoom', 'touch-zoom', 'image-inspection', 'third-party-wrapper', 'conditional-fit'],
  evidence: 'Read pinned registry/ecommerce/image-zoom/index.tsx, registry metadata and lockfile (4.0.1); read content/docs/ecommerce/image-zoom.mdx and inspected the existing official image-zoom-preview.png thumbnail. Behavior details beyond wrapper defaults are attributed to the linked dependency docs, not inferred from Systaliko code. Source-reviewed, not live-verified.'
}
const demoReview = {
  appearance: 'A single large, centered landscape sneaker photograph in a full-height viewport; the official thumbnail shows a magnifier hint at the image’s lower right. No caption or surrounding controls.',
  motionAndInteraction: 'The demo explicitly sets zoomType=click, overriding the wrapper hover default. It preloads a separately generated higher-resolution source; movement, close/touch details come from the wrapped dependency.',
  propsAndDefaults: 'No demo props. A helper parses the base Unsplash URL and changes width to 2000, quality to 95 and fit to max for zoomSrc. ImageZoom receives both URLs and zoomType=click.',
  dependenciesAndAssets: 'Reviewed ImageZoom wrapper and react-inner-image-zoom; one remote Unsplash sneaker photograph with derived high-resolution URL. No local demo image.',
  limitations: 'Remote asset availability/rights are not established here. The image is sneaker retail photography and unrelated to Flozio. No alt text is passed explicitly in demo source, and there is no additional page explanation or action. The 2000px/q95 comment states intent but does not establish actual delivered image dimensions/quality.',
  flozioFit: 'conditional',
  fitRationale: 'Only reuse the centered-image zoom pattern for a real Flozio visual where inspection matters, with approved media, descriptive alternative text and a useful non-zoom fallback.',
  tags: ['example', 'image-zoom', 'click-trigger', 'sneaker-photo', 'remote-image', 'conditional-fit'],
  evidence: 'Read pinned registry/demo/ecommerce/image-zoom/index.tsx and registry metadata, reviewed the wrapper and docs, and inspected the existing official preview thumbnail. Source and supplied asset evidence only; no live test.'
}
for (const [id, values] of [['image-zoom', base], ['image-zoom-demo', demoReview]]) {
  const x = c.components.find(q => q.id === id)
  if (!x) throw Error(`Missing ${id}`)
  Object.assign(x, values, { sourceStatus: 'source-reviewed', reviewStatus: 'source-reviewed', sourceFilesReviewed: true })
  for (const f of x.files) f.sourceReviewed = true
}
const example = c.examples.find(q => q.id === 'image-zoom-demo')
Object.assign(example, demoReview, { sourceReviewed: true, reviewStatus: 'source-reviewed' })
for (const f of example.files) f.sourceReviewed = true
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
  if ((!examples && (l.startsWith('- [ ] image-zoom (') || l.startsWith('- [ ] image-zoom-demo ('))) || (examples && l.startsWith('- [ ] image-zoom-demo →'))) return l.replace('[ ]', '[x]')
  return l
})
const note = (name, v) => `### ${name}\n\n${v.appearance}\n\n${v.motionAndInteraction}\n\n**API/dependencies.** ${v.propsAndDefaults} ${v.dependenciesAndAssets}\n\n**Limits and fit (${v.flozioFit}).** ${v.limitations} ${v.fitRationale}\n\n**Evidence.** ${v.evidence}\n`
fs.writeFileSync(rp, `${lines.join('\n')}\n\n${note('image-zoom', base)}\n${note('Example: image-zoom-demo', demoReview)}`)
let r = fs.readFileSync(`${dir}/README.md`, 'utf8').replace(/Source-reviewed: .*?; live-verified: 0\./, `Source-reviewed: ${c.counts.reviewedRegistryItems}/${c.components.length} registry records; ${c.counts.reviewedExamples}/${c.examples.length} examples; live-verified: 0.`).replace(/Cursor: .*\n/, `Cursor: ${c.reviewCursor.nextComponent}, example ${c.reviewCursor.nextExample}.\n`)
fs.writeFileSync(`${dir}/README.md`, r)
let t = fs.readFileSync('TODO.md', 'utf8').replace(/Source-reviewed \d+\/\d+ registry records, \d+\/\d+ examples;/, `Source-reviewed ${c.counts.reviewedRegistryItems}/${c.components.length} registry records, ${c.counts.reviewedExamples}/${c.examples.length} examples;`).replace(/Active cursor: .*?\./, `Active cursor: ${c.reviewCursor.nextComponent}.`)
fs.writeFileSync('TODO.md', t)
console.log(JSON.stringify({ registry: c.counts.reviewedRegistryItems, examples: c.counts.reviewedExamples, cursor: c.reviewCursor }))
