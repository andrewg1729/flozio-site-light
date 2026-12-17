import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'testimonial-02')
if (!item) throw new Error('testimonial-02 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A testimonial carousel with a small Testimonials badge and Success Stories heading, then a large quote icon and oversized muted quote/author text on the left and a large square-cropped customer portrait on the right. Previous/Next circular controls sit above/right of the carousel. Below, a thin divider introduces a centered “More than 12,000 businesses…” line and a continuously moving strip of five placeholder brand-logo pairs. Image/text layout stacks on small viewports.'
item.motionAndInteraction = 'The shared carousel section is observed once at 10% visibility. Heading enters from y=-40 and carousel region from y=40; both fade to visible over 1s with .2s delay. Carousel uses the local Base UI-era shadcn Embla wrapper with horizontal axis, one full-width slide per item, drag/touch support from Embla, Previous/Next buttons and Left/Right arrow handling captured by the carousel region. Default options do not enable looping; with two slides it stops at each end and disables unavailable direction buttons. The testimonial props contain two entries, but the wrapper’s two defaults use identical quote text. Brand strip fades from y=40 over 1s once in view, then the shared CSS marquee repeats four times, moves linearly over 20s, and pauses on hover. No reduced-motion adaptation.'
item.variantComparison = 'One block composition; inner Testimonial01 accepts optional badge/title/testimonials, but only testimonials is destructured and used, so badge/title props are ignored. This wrapper supplies fixed testimonial and brand arrays. Testimonial entries require quote, author, role and image; BrandSlider entries require image, name and lightimg. Carousel primitive source is shared; its slots expose a region/slide role description and labeled arrow buttons. No alternate source flavor.'
item.propsAndDefaults = 'Wrapper accepts no props and passes two fixed testimonials: Walter Dutcher (CEO) and Errica Mcdowell (Marketing Head), with identical quotes and remote portraits. It hard-codes five Logoipsum light/dark logo pairs and a “12,000 businesses” claim. Inner component declares badge/title optional props but ignores both; only testimonials has a default array (two identical quote/author/role records, each with a different image). Carousel has no opts/plugin passed, so it does not loop.'
item.dependenciesAndAssets = 'Uses motion/react, local Badge and Carousel/CarouselContent/CarouselItem/CarouselPrevious/CarouselNext, React refs, Embla carousel React wrapper, and shared Marquee. Remote profile photos, quote SVGs and Logoipsum brand assets load from images.shadcnspace.com. Carousel controls use local Base UI Button; Embla handles track mechanics.'
item.limitations = 'Testimonials/identities, logos and the 12,000-business assertion are unverified demo claims and must not be presented as Flozio proof. Wrapper repeats identical quote text for two separate people. badge/title props are dead API. Carousel region has role=region and aria-roledescription but no accessible name/aria-label; each slide is only role=group/aria-roledescription with no current/total label. Keyboard arrows work when focus is within region; arrow buttons are properly sr-labeled by the shared primitive. No reduced-motion mode for scroll reveals or marquee. Brand ticker has no accessible pause control and its CSS duplicates the same links/brands four times; brand images use placeholder names. All sample images and copy must be replaced with consented and verified evidence.'
item.flozioFit = 'conditional'
item.fitRationale = 'Use the spacious quote/portrait layout and manually controlled carousel only if Flozio has multiple attributable customer stories approved for publication. Otherwise omit the social-proof block. Replace vendor assets/claims, correct duplicate data, add a clear region name and honor reduced-motion preferences before integration.'
item.tags = ['testimonial-carousel', 'customer-quote', 'portrait', 'previous-next-controls', 'touch-drag', 'keyboard-arrows', 'non-looping-carousel', 'brand-marquee', 'continuous-motion', 'fabricated-social-proof', 'dead-props', 'unnamed-carousel-region', 'no-reduced-motion']
item.evidence = `Directly read all item source files, the shared Marquee and local Carousel implementation; traced default arrays, ignored props, once-only reveal, Embla keyboard/button/touch path, disabled endpoints, non-loop setting and brand ticker animation. Source file hashes/URLs are recorded per registry payload. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## testimonial-02 — Testimonial 02 - Testimonial Slider Showcase[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## testimonial-02 — Testimonial 02 - Testimonial Slider Showcase\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
