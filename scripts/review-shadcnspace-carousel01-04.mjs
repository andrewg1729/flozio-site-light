import fs from 'node:fs'

const catalogPath = 'component-research/shadcnspace/catalog.json'
const c = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const records = [
  {
    id: 'carousel-01',
    appearance: 'Single-image 4:3 destination gallery with rounded crops, side-mounted previous/next controls, and centered custom pagination dots; active dot expands into a pill.',
    motionAndInteraction: 'Embla CarouselApi is captured by setApi. On initialization the component reads snap count/current index and subscribes to select events. Dots call scrollTo(index); Embla controls call previous/next. Dot width/color transitions are CSS utility transitions.',
    variantComparison: 'Custom-dot flavor exposes every snap as direct navigation and pairs it with built-in side arrows; 02 moves arrows below, 03 shows a numeric position, and 04 turns each slide into a looping testimonial card.',
    propsAndDefaults: 'No public props; four fixed remote destination images; horizontal default carousel options from shared primitive.',
    dependenciesAndAssets: 'Shared local ui/carousel (Embla), cn, React state/effect; four remote WebP gallery images.',
    limitations: 'Generic alt text “img N” does not describe images. select listener is not explicitly removed in the example effect. Dot button has an aria-label but no aria-current/pressed state. Image assets depend on publisher host.',
    flozioFit: 'good',
    fitRationale: 'Useful for browsing a small set of real product screenshots or customer-provided media when direct slide selection matters; provide descriptive alt and managed assets.',
    tags: ['carousel', 'image-gallery', 'pagination-dots', 'embla', 'direct-slide-navigation', 'remote-assets'],
    evidence: 'Read complete example, state synchronization/subscription, dot interaction and shared local carousel implementation. Carousel uses Embla and arrow-key handling in the wrapper; no live rendering claimed. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  },
  {
    id: 'carousel-02',
    appearance: 'Four-image 4:3 gallery with floating round outline arrow buttons centered below the viewport, subtle shadow and hover/active scale states.',
    motionAndInteraction: 'Embla api state tracks canScrollPrev/canScrollNext at setup and on select; buttons call scrollPrev/scrollNext and become disabled at the ends. CSS transitions scale arrows on hover/press; no looping option is set.',
    variantComparison: 'Places explicitly labeled standalone arrows underneath instead of the shared primitive’s side-mounted defaults; contrasts with dots in 01 and index in 03.',
    propsAndDefaults: 'No public props; four fixed images; default horizontal, non-looping carousel.',
    dependenciesAndAssets: 'Local Button and shared ui/carousel (Embla); lucide ChevronLeft/Right; remote WebP destination images.',
    limitations: 'The example subscribes to Embla select without cleanup; shared primitive does provide cleanup for its own subscription. Images use generic alt labels. Buttons have sr-only previous/next labels. Only single-slide viewport layout is configured.',
    flozioFit: 'good',
    fitRationale: 'A clear compact gallery control treatment for product imagery or verified project media; use meaningful image descriptions and set sizing to suit the content.',
    tags: ['carousel', 'image-gallery', 'bottom-navigation', 'disabled-boundaries', 'embla', 'remote-assets'],
    evidence: 'Read full example and shared carousel context: Embla state, disabled conditions, click callbacks, arrow-key handling, and source-level cleanup behavior. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  },
  {
    id: 'carousel-03',
    appearance: 'Four-image destination carousel with shared side arrows and a small centered “current / total” counter below.',
    motionAndInteraction: 'Captures Embla api, initializes snap count/current position, and updates current on select. Shared arrows navigate between snaps. The effect’s example-level select subscription has no explicit cleanup.',
    variantComparison: 'Minimal pagination communicates position numerically and avoids interactive dots; same gallery assets and arrow controls as 01.',
    propsAndDefaults: 'No public props; current/count start at zero until api is ready; four fixed remote images.',
    dependenciesAndAssets: 'Shared local ui/carousel (Embla); React state/effect; four remote WebP gallery assets.',
    limitations: 'Images use generic alt text. No live region is assigned to the changing counter. Example select subscription is not explicitly removed. Fixed image set and no exposed options API.',
    flozioFit: 'good',
    fitRationale: 'Useful when users need a quiet position cue while moving through a short product tour or screenshot set.',
    tags: ['carousel', 'image-gallery', 'numeric-pagination', 'embla', 'position-counter', 'remote-assets'],
    evidence: 'Read full state synchronization and shared carousel source, including initialization, select update and navigation controls. No visual inspection claimed. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  },
  {
    id: 'carousel-04',
    appearance: 'Looping single-card testimonial slider: italic truncated quote, divider, circular profile image, name and social handle; arrows sit outside the card on wider screens and are hidden below the sm breakpoint.',
    motionAndInteraction: 'Shared Embla carousel is configured loop:true. Five static review records are rendered as full-width slides; shared arrow buttons handle navigation. No autoplay or transition animation is added in this example.',
    variantComparison: 'Content-focused card variation rather than image-only gallery; enables looping and hides external arrows on narrow widths. Unlike gallery examples, cards include identity imagery and quote copy.',
    propsAndDefaults: 'No public props; five hard-coded testimonial records; Embla loop enabled.',
    dependenciesAndAssets: 'Local Carousel primitives and Card; five remote WebP profile assets; no motion package.',
    limitations: 'Several testimonial strings are mojibake encoded. Quotes make strong productivity/reliability claims and are sample content, not evidence about Flozio; never reuse as customer proof. Quotes are visually clipped to three lines. No attribution verification or accessible carousel live announcement in example.',
    flozioFit: 'conditional',
    fitRationale: 'Card/slider structure can present real approved customer feedback, but all copy and portraits need to be replaced with verified, permissioned content; sample claims must not be presented as Flozio facts.',
    tags: ['carousel', 'testimonial-cards', 'looping', 'remote-avatars', 'sample-claims', 'encoding-defects'],
    evidence: 'Read all five record fields, card markup, truncation, responsive arrow wrapper and loop option. Identified mojibake and unsupported sample testimonial claims from literal source content. Pinned MIT commit ' + c.sourceRevision + '; source URL/hash recorded.'
  }
]

for (const data of records) {
  const x = c.components.find(y => y.id === data.id)
  if (!x) throw Error('missing ' + data.id)
  Object.assign(x, data, { reviewStatus: 'source-reviewed', sourceStatus: 'source-reviewed', sourceReviewed: true })
}

const lastIndex = c.components.findIndex(y => y.id === records.at(-1).id)
c.counts.reviewedRegistryRecords = c.components.filter(y => y.sourceReviewed).length
c.counts.reviewedSourceFiles = c.components.filter(y => y.sourceReviewed).reduce((s, y) => s + y.files.length, 0)
c.counts.sourceReviewed = c.counts.reviewedRegistryRecords
c.counts.liveVerified = 0
c.reviewCursor = { nextComponent: c.components[lastIndex + 1]?.id ?? null, nextSourceFile: c.components[lastIndex + 1]?.files[0]?.path ?? null, nextIndex: lastIndex + 1 }
c.scope.sourceReviewed = c.counts.reviewedRegistryRecords
c.scope.liveVerified = 0
fs.writeFileSync(catalogPath, JSON.stringify(c, null, 2) + '\n')

const readmePath = 'component-research/shadcnspace/README.md'
let readme = fs.readFileSync(readmePath, 'utf8')
readme = readme.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/, `Source-reviewed: ${c.counts.reviewedRegistryRecords}/504; source files reviewed: ${c.counts.reviewedSourceFiles}/667; live-verified: 0; next cursor: \`${c.reviewCursor.nextComponent}\``)
readme = readme.replace(/Research is in progress[\s\S]*$/, `Research is in progress, not complete. ${c.counts.reviewedRegistryRecords} registry records have direct source notes; continue from \`${c.reviewCursor.nextComponent}\`. Source-review and live-verification counts remain distinct. Reconcile the official site inventory/free-Pro boundary and compare any alternate published flavor before claiming completion.\n`)
fs.writeFileSync(readmePath, readme)

const reviewsPath = 'component-research/shadcnspace/source-reviews.md'
let reviews = fs.readFileSync(reviewsPath, 'utf8')
for (const data of records) {
  const x = c.components.find(y => y.id === data.id)
  reviews = reviews.replace(new RegExp(`\\n## ${data.id}[^\\n]*[\\s\\S]*?(?=\\n## |$)`, 'g'), '')
  reviews += `\n## ${data.id} — ${x.title}\n\n${x.appearance}\n\n${x.motionAndInteraction}\n\n${x.variantComparison}\n\n**Props/defaults:** ${x.propsAndDefaults}\n\n**Dependencies/assets:** ${x.dependenciesAndAssets}\n\n**Limitations:** ${x.limitations}\n\n**Flozio fit (${x.flozioFit}):** ${x.fitRationale}\n\n**Tags:** ${x.tags.join(', ')}\n\n${x.evidence}\n`
}
fs.writeFileSync(reviewsPath, reviews)

console.log(JSON.stringify({ reviewed: c.counts.reviewedRegistryRecords, sourceFilesReviewed: c.counts.reviewedSourceFiles, nextComponent: c.reviewCursor.nextComponent, nextSourceFile: c.reviewCursor.nextSourceFile }))
