import fs from 'node:fs'
const dir = 'component-research/tailark'
const catalog = JSON.parse(fs.readFileSync(`${dir}/catalog.json`, 'utf8'))
const id = 'mist-hero-section-two'
const item = catalog.components.find((x) => x.id === id)
if (!item) throw new Error(`Missing ${id}`)
item.flavorComparison = 'Both are the same centered AI-builder promo with badge, headline, subtitle, two links, product screenshot, and Mist HeroHeader. Radix uses the Radix Button with asChild; Base uses Base Button with nativeButton={false}/render. The section backdrop radius differs responsively: Base remains rounded-2xl at md and becomes rounded-[2rem] at md? Its source explicitly sets md:before:rounded-[2rem]; Radix sets md:before:rounded-4xl and otherwise retains rounded-2xl. Base also imports HeroHeader from the Radix tree, a cross-flavor dependency issue.'
item.sourceStatus = item.reviewStatus = 'source-reviewed'
item.appearance = 'Centered announcement link with a small decorative sparkle tile, bold single-column headline and supporting line, then primary Start Building and outlined Watch Video actions. Below, a wide product screenshot sits inside a rounded, thin-ringed panel. A muted inset pseudo-element frames the entire hero, with larger corner radii at wider breakpoints. Header is fixed and overlays the top. Content width is capped; vertical spacing increases from 80px to 144px at md.'
item.motionAndInteraction = 'The block has no local state or animation. Announcement and CTA anchors point to placeholders. Its imported header owns the scroll-responsive translucent bar and mobile menu/icon transition; see the header record. Hovering the announcement changes background color over 150ms. No scroll reveal, video playback, timer, loop, or reduced-motion branch.'
item.variantComparison = item.flavorComparison
item.propsAndDefaults = 'No props. Badge text, headline, supporting copy, CTA labels/routes, and screenshot path (/mist/tailark-2.png, 2880x1842) are hard-coded.'
item.dependenciesAndAssets = 'React; Next Link/Image; kit-specific Button and HeroHeader; lucide-react Sparkle; /mist/tailark-2.png; shared Tailwind classes/theme tokens. Registry metadata identifies hero-section-2-header and button dependencies.'
item.limitations = 'All links are #/#link placeholders; Watch Video is only a link and does not play media. Copy contains vendor-specific speed/product claims and must not be reused as Flozio facts. Screenshot is a demo asset. Base pulls the Radix header path despite being in the Base tree. Radix and Base use different medium-breakpoint inset-frame corner radii. No component-level props or responsive art direction.'
item.flozioFit = 'conditional'
item.fitRationale = 'The centered announcement-plus-product-preview layout can work for a launch or product hero if all copy, CTA destinations, screenshot, and claims are replaced by accurate Flozio material. The screenshot-first lower half is useful for showing an actual product workflow; avoid implying the demo AI-builder capability exists in Flozio.'
item.tags = ['hero', 'centered-layout', 'announcement-badge', 'product-screenshot', 'cta', 'responsive', 'AI-builder-demo-copy', 'conditional-fit']
item.evidence = 'Compared both pinned flavor sources; inspected HeroHeader import and referenced screenshot path. Source URLs, exact SHA-256 hashes, registry metadata, and pinned revision 8139698115c1341bfd2e3e286c04bb4d8146f472 are in the flavor records. MIT. Source-derived; not live-verified.'
for (const [name, f] of Object.entries(item.flavors)) { f.sourceReviewed = true; f.reviewNotes = name === 'base' ? 'Direct review; uses Base render API but imports Radix HeroHeader. Backdrop radius differs from Radix.' : 'Direct review; uses Radix asChild API and medium-breakpoint before:rounded-4xl.' }
catalog.counts.reviewedComponents = catalog.components.filter((x) => x.reviewStatus === 'source-reviewed').length
catalog.counts.reviewedFlavorPayloads = catalog.components.reduce((s, x) => s + Object.values(x.flavors).filter((f) => f.sourceReviewed).length, 0)
const next = catalog.components.find((x) => x.reviewStatus !== 'source-reviewed')
catalog.reviewCursor = { nextComponent: next?.id ?? null, nextFlavor: next ? 'base' : null }
fs.writeFileSync(`${dir}/catalog.json`, `${JSON.stringify(catalog, null, 2)}\n`)
let notes = fs.readFileSync(`${dir}/source-reviews.md`, 'utf8').replace(`- [ ] ${id} — mist-hero-section-two (block, Base/Radix)`, `- [x] ${id} — mist-hero-section-two (block, Base/Radix)`)
notes += `\n\n## \`${id}\` — Mist Hero Section Two\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n**Variants.** ${item.flavorComparison}\n\n**Props/defaults.** ${item.propsAndDefaults}\n\n**Dependencies/assets.** ${item.dependenciesAndAssets}\n\n**Limitations.** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}).** ${item.fitRationale}\n\n**Evidence.** ${item.evidence}\n`
fs.writeFileSync(`${dir}/source-reviews.md`, notes)
let readme = fs.readFileSync(`${dir}/README.md`, 'utf8').replace(/- Source-reviewed: .*?\n/, `- Source-reviewed: ${catalog.counts.reviewedComponents}/196 items; ${catalog.counts.reviewedFlavorPayloads}/392 Base/Radix payloads reviewed; live-verified: 0; cursor: ${catalog.reviewCursor.nextComponent}.\n`)
fs.writeFileSync(`${dir}/README.md`, readme)
let todo = fs.readFileSync('TODO.md', 'utf8').replace(/(14\. \[~\] Tailark - https:\/\/tailark\.com\/\n)([\s\S]*?)(?=\n15\.)/, `$1   Pinned OSS source 8139698115c1341bfd2e3e286c04bb4d8146f472 (MIT): 196 unique free registry items; 392 Base/Radix payloads. Source-reviewed: ${catalog.counts.reviewedComponents}/196 items; ${catalog.counts.reviewedFlavorPayloads}/392 flavors; 0 live-verified. Dusk complete. Active cursor: ${catalog.reviewCursor.nextComponent}. Quartz/paid illustrations excluded. See component-research/tailark/README.md and catalog.json.`)
fs.writeFileSync('TODO.md', todo)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedComponents, flavors: catalog.counts.reviewedFlavorPayloads, next: catalog.reviewCursor }, null, 2))
