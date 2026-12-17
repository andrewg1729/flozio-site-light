import fs from 'node:fs'

const root = 'component-research/tailark'
const catalogPath = `${root}/catalog.json`
const reviewsPath = `${root}/source-reviews.md`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const id = 'mist-hero-section-one'
const item = catalog.components.find((entry) => entry.id === id)
if (!item) throw new Error(`Missing catalog item ${id}`)

item.flavorComparison = 'Both render the same hero copy, two CTA controls, a trusted-brand logo row, skewed screenshot frame, and source-identical hero header. Radix consistently imports its Radix Button and uses asChild. Base imports the Base Button and uses nativeButton={false} with render, but unexpectedly imports HeroHeader from the Radix tree even in the Base block; this is a cross-flavor dependency inconsistency and may pull the wrong button implementation into a Base installation. Treat as a source integration caveat, not a visual difference.'
item.sourceStatus = 'source-reviewed'
item.reviewStatus = 'source-reviewed'
item.appearance = 'A full-width pale background gradient hero with centered max-width content. The left half contains a large two-line headline, muted supporting sentence, primary Get Started and outlined Watch video actions, then a row of Vercel, Spotify, and Supabase marks. A large supplied app screenshot sits to the right on desktop in a tilted/skewed framed panel with a layered offset outline; at narrow widths it moves below the copy and extends horizontally. Appearance is inferred from JSX, Tailwind classes, and referenced assets.'
item.motionAndInteraction = 'The block itself has no animated state or event handlers. CTA links are static anchors to #link. The imported HeroHeader provides the scroll threshold, mobile menu toggle, and icon transitions described in its linked header record; the header owns those interactions. No scroll reveal, looping motion, video playback, or reduced-motion branch is in the block source.'
item.variantComparison = 'Base and Radix JSX, content, layout, image, SVG logos, and styling match. CTA Button APIs differ by flavor (Base render/nativeButton=false versus Radix asChild). Base has an additional integration inconsistency: it imports the Radix HeroHeader, while Radix imports its own HeroHeader.'
item.propsAndDefaults = 'HeroSection accepts no props. All copy, three vendor marks, CTA labels and hrefs are hard-coded. The screenshot is fixed to /mist/tailark.png with intrinsic width 2880 and height 1842.'
item.dependenciesAndAssets = 'React; Next Link and Image; kit Button; HeroHeader; lucide-react ChevronRight/CirclePlay; shared VercelFull, Spotify, and SupabaseFull SVG components; image /mist/tailark.png; Tailwind utility classes and kit theme tokens. Registry metadata lists hero-section-1-header, button, and core SVG dependencies.'
item.limitations = 'CTA destinations are placeholders. Demo copy includes unsupported generic claims and “Trusted by teams at” followed by vendor logos; do not reuse as Flozio proof. Screenshot and brand marks are vendor/demo-specific. Hero is opinionated and hard-coded rather than configurable. Base imports the Radix header across flavor boundaries. The visible image frame uses fixed perspective/skew styling; source contains no alternate mobile art direction or reduced-motion branch.'
item.flozioFit = 'conditional'
item.fitRationale = 'The split copy-plus-product-screen composition can suit a Flozio product overview when the image is replaced with a truthful Flozio screen and the copy and actions map to real capabilities. Remove the vendor trust row unless Flozio has approved, supportable proof. The skewed screenshot frame is visually distinctive but should be checked against the actual homepage system before reuse.'
item.tags = ['hero', 'split-layout', 'product-screenshot', 'gradient', 'skewed-frame', 'logo-row', 'cta', 'responsive', 'conditional-fit']
item.evidence = 'Direct source comparison of Base (SHA-256 fb5f320f3dfe9662692bd16f6c4a232cc1b17e0412bc780162928239aa12da06) and Radix (source hash stored with the flavor record), plus registry metadata and referenced local asset paths. Pinned repository revision 8139698115c1341bfd2e3e286c04bb4d8146f472; MIT. Source-derived; not live-verified.'
for (const [name, flavor] of Object.entries(item.flavors)) {
  flavor.sourceReviewed = true
  flavor.reviewNotes = name === 'base'
    ? 'Directly inspected. Uses Base Button render API but imports the Radix HeroHeader path; document this cross-flavor source inconsistency.'
    : 'Directly inspected. Uses Radix Button asChild and Radix HeroHeader; layout/content match Base.'
}

catalog.counts.reviewedComponents = catalog.components.filter((entry) => entry.reviewStatus === 'source-reviewed').length
catalog.counts.reviewedFlavorPayloads = catalog.components.reduce((sum, entry) => sum + Object.values(entry.flavors).filter((flavor) => flavor.sourceReviewed).length, 0)
const next = catalog.components.find((entry) => entry.reviewStatus !== 'source-reviewed')
catalog.reviewCursor = next ? { nextComponent: next.id, nextFlavor: 'base' } : { nextComponent: null, nextFlavor: null }
fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`)

let reviews = fs.readFileSync(reviewsPath, 'utf8')
reviews = reviews.replace(`- [ ] ${id} — Mist Hero Section One (block, Base/Radix)`, `- [x] ${id} — Mist Hero Section One (block, Base/Radix)`)
reviews += `\n\n## \`${id}\` — Mist Hero Section One\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n**Variants.** ${item.flavorComparison}\n\n**Props/defaults.** ${item.propsAndDefaults}\n\n**Dependencies/assets.** ${item.dependenciesAndAssets}\n\n**Limitations.** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}).** ${item.fitRationale}\n\n**Evidence.** ${item.evidence}\n`
fs.writeFileSync(reviewsPath, reviews)

const readmePath = `${root}/README.md`
let readme = fs.readFileSync(readmePath, 'utf8')
readme = readme.replace(/- Source-reviewed: .*?\n/, `- Source-reviewed: ${catalog.counts.reviewedComponents}/${catalog.counts.registryItems} items; ${catalog.counts.reviewedFlavorPayloads}/${catalog.counts.componentBaseFlavorPayloads} Base/Radix payloads reviewed; live-verified: ${catalog.counts.liveVerifiedComponents}; cursor: ${catalog.reviewCursor.nextComponent ?? 'complete'}.\n`)
fs.writeFileSync(readmePath, readme)

let todo = fs.readFileSync('TODO.md', 'utf8')
todo = todo.replace(/(14\. \[~\] Tailark - https:\/\/tailark\.com\/\n)([\s\S]*?)(?=\n15\.)/, `$1   Pinned OSS source 8139698115c1341bfd2e3e286c04bb4d8146f472 (MIT): 196 unique free registry items (150 blocks, 10 pages, 36 supporting components), 392 Base/Radix payloads. Source-reviewed: ${catalog.counts.reviewedComponents}/196 items; ${catalog.counts.reviewedFlavorPayloads}/392 flavors; 0 live-verified. Dusk complete. Active cursor: ${catalog.reviewCursor.nextComponent}. Quartz/paid illustrations excluded. See component-research/tailark/README.md and catalog.json.`)
fs.writeFileSync('TODO.md', todo)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedComponents, flavors: catalog.counts.reviewedFlavorPayloads, next: catalog.reviewCursor }, null, 2))
