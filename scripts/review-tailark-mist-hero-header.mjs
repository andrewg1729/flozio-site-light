import fs from 'node:fs'

const root = 'component-research/tailark'
const catalogPath = `${root}/catalog.json`
const reviewsPath = `${root}/source-reviews.md`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const id = 'mist-component-hero-section-1-header'
const item = catalog.components.find((entry) => entry.id === id)
if (!item) throw new Error(`Missing catalog item ${id}`)

item.flavorComparison = 'Base and Radix render the same fixed responsive navigation, logo, three placeholder links, and login/signup/get-started actions. Both keep the same scroll threshold (>50px), state transitions, classes, and omissions. The only material source difference is Button composition: Base uses its render prop with nativeButton={false}; Radix uses asChild. This inherits the separate kit button implementations and their respective APIs.'
item.sourceStatus = 'source-reviewed'
item.reviewStatus = 'source-reviewed'
item.appearance = 'Fixed full-width logo/navigation bar over the hero. At the top it is transparent; after scrolling past 50px it gains a translucent background, subtle bottom border, and backdrop blur. Desktop shows inline Features/Pricing/About links and switches the right actions from Login + Sign Up to Get Started after scrolling. On narrow screens a menu icon opens a rounded, bordered panel with stacked links and actions. The source provides structure and Tailwind styles; appearance is inferred, not live-observed.'
item.motionAndInteraction = 'A passive-lifecycle React effect installs a window scroll listener and removes it on unmount. Each scroll sets isScrolled from window.scrollY > 50. The mobile button toggles menuState; Menu/X icons crossfade/rotate/scale over 200ms using data-state selectors. The nav panel is hidden until data-state=active at mobile sizes. The nav gains its scrolled treatment with a 300ms transition. No autonomous looping motion, spring, timer, or reduced-motion branch. Menu selection does not close the panel; no outside-click or Escape handling is authored.'
item.variantComparison = 'Base and Radix markup and behavior match. Button-slot syntax differs as recorded above; menu logic and link destinations do not. Both use the same logo and lucide Menu/X icons.'
item.propsAndDefaults = 'HeroHeader accepts no props. Internal defaults: menuState=false, isScrolled=false; links are hard-coded to #link; logo home link is /. Login, Sign Up, and Get Started use #. Scroll cutoff is 50px.'
item.dependenciesAndAssets = 'Next Link; React state/effect; lucide-react Menu and X; kit-specific Logo and Button; shared cn utility; Tailwind utility classes. No external image or data asset.'
item.limitations = 'Placeholder destinations are not production navigation. The toggle does not expose aria-expanded or aria-controls, and the menu panel has no authored Escape/outside-click close or close-on-link behavior. It relies on CSS/data-state selectors and utility classes. Initial scroll state is false until a scroll event occurs. Source includes no reduced-motion handling. Header is fixed and may need host-page top spacing.'
item.flozioFit = 'conditional'
item.fitRationale = 'Could anchor a focused product landing page with a small navigation and one primary action, but the current placeholder links and generic SaaS Login/Sign Up actions need replacement with real Flozio destinations and hierarchy. Its frosted scrolled state is a restrained pattern; avoid copying the demo brand or claims.'
item.tags = ['navigation', 'fixed-header', 'responsive-menu', 'scroll-state', 'backdrop-blur', 'icon-transition', 'landing-page', 'conditional-fit']
item.evidence = 'Direct source review of both pinned flavor files: registry/bases/base/mist/blocks/hero-section/one/header.tsx (SHA-256 325b4584b853998edb57ceabd46e2fdeeb5ec8644b57ff87a0243ab4dcc90cc5) and registry/bases/radix/mist/blocks/hero-section/one/header.tsx (SHA-256 8f3d0f5b7eb504243c19ceddacb423b25496cfdd2e8c116f5363afff12abd5b5), plus kit Button/Logo imports and Tailark registry metadata. Pinned repo revision 8139698115c1341bfd2e3e286c04bb4d8146f472; MIT. Source-derived; not live-verified.'
for (const flavor of Object.values(item.flavors)) {
  flavor.sourceReviewed = true
  flavor.reviewNotes = 'Directly inspected; compared Base render-prop Button composition with Radix asChild. Same navigation state, scroll threshold, layout, and motion.'
}

const next = catalog.components.find((entry) => entry.id !== id && entry.reviewStatus !== 'source-reviewed')
catalog.counts.reviewedComponents = catalog.components.filter((entry) => entry.reviewStatus === 'source-reviewed').length
catalog.counts.reviewedFlavorPayloads = catalog.components.reduce((sum, entry) => sum + Object.values(entry.flavors).filter((flavor) => flavor.sourceReviewed).length, 0)
catalog.reviewCursor = next ? { nextComponent: next.id, nextFlavor: 'base' } : { nextComponent: null, nextFlavor: null }
fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`)

let reviews = fs.readFileSync(reviewsPath, 'utf8')
reviews = reviews.replace(`- [ ] ${id} — Hero Section 1 Header (component, Base/Radix)`, `- [x] ${id} — Hero Section 1 Header (component, Base/Radix)`)
reviews += `\n\n## \`${id}\` — Hero Section 1 Header\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n**Variants.** ${item.flavorComparison}\n\n**Props/defaults.** ${item.propsAndDefaults}\n\n**Dependencies/assets.** ${item.dependenciesAndAssets}\n\n**Limitations.** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}).** ${item.fitRationale}\n\n**Evidence.** ${item.evidence}\n`
fs.writeFileSync(reviewsPath, reviews)

const readmePath = `${root}/README.md`
let readme = fs.readFileSync(readmePath, 'utf8')
readme = readme.replace(/- Source-reviewed: .*?\n/, `- Source-reviewed: ${catalog.counts.reviewedComponents}/${catalog.counts.registryItems} items; ${catalog.counts.reviewedFlavorPayloads}/${catalog.counts.componentBaseFlavorPayloads} Base/Radix payloads reviewed; live-verified: ${catalog.counts.liveVerifiedComponents}; cursor: ${catalog.reviewCursor.nextComponent ?? 'complete'}.\n`)
fs.writeFileSync(readmePath, readme)

let todo = fs.readFileSync('TODO.md', 'utf8')
todo = todo.replace(/(14\. \[~\] Tailark - https:\/\/tailark\.com\/\n)([\s\S]*?)(?=\n15\.)/, `$1   Pinned OSS source 8139698115c1341bfd2e3e286c04bb4d8146f472 (MIT): 196 unique free registry items (150 blocks, 10 pages, 36 supporting components), 392 Base/Radix payloads. Source-reviewed: ${catalog.counts.reviewedComponents}/196 items; ${catalog.counts.reviewedFlavorPayloads}/392 flavors; 0 live-verified. Dusk complete. Active cursor: ${catalog.reviewCursor.nextComponent}. Quartz/paid illustrations excluded. See component-research/tailark/README.md and catalog.json.`)
fs.writeFileSync('TODO.md', todo)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedComponents, flavors: catalog.counts.reviewedFlavorPayloads, next: catalog.reviewCursor }, null, 2))
