import fs from 'node:fs'
const dir = 'component-research/tailark'
const catalog = JSON.parse(fs.readFileSync(`${dir}/catalog.json`, 'utf8'))
const id = 'mist-component-hero-section-2-header'
const item = catalog.components.find((x) => x.id === id)
if (!item) throw new Error(`Missing ${id}`)
item.flavorComparison = 'Base/Radix structure and behavior match. Both use the LogoIcon and same menu/scroll state. Base composes Button through nativeButton={false}/render; Radix uses asChild. The logo and Button imports are flavor-specific.'
item.sourceStatus = item.reviewStatus = 'source-reviewed'
item.appearance = 'Fixed centered max-width navigation with compact icon logo at left, desktop Features/Pricing/About links, and Login/Sign Up/conditional Get Started actions. Initial vertical padding is 24px, shrinking to 12px on scroll. At mobile widths the menu button toggles a rounded stacked navigation/actions panel. After scrolling beyond 50px, the bar becomes translucent with a subtle lower border and backdrop blur. This is inferred from source classes and JSX.'
item.motionAndInteraction = 'A mount effect listens to window scroll and sets isScrolled when scrollY > 50; cleanup removes the listener. The menu toggle changes menuState, which exposes the mobile panel and animates Menu/X icons with 200ms rotate/scale/opacity transitions. Padding transitions over 200ms; scrolled surface uses 300ms transition. Link selection does not close menu. No Escape/outside click, reduced-motion branch, timer, or looping animation is authored.'
item.variantComparison = 'Base and Radix have matching layout, menu/scroll logic, thresholds, text, icon animations, and responsive classes. Button composition differs: Base render API versus Radix asChild; each uses its own LogoIcon and Button.'
item.propsAndDefaults = 'No props. Internal menuState=false and isScrolled=false; hard-coded Features/Pricing/About destinations are #link, logo destination is /, and all account CTAs point to #. Scroll threshold is 50px.'
item.dependenciesAndAssets = 'Next Link; React state/effect; lucide-react Menu/X; kit-specific LogoIcon and Button; shared cn utility; Tailwind classes and theme tokens. No external image asset.'
item.limitations = 'Placeholder routes and generic account actions need replacement. Toggle lacks aria-expanded/aria-controls; no Escape/outside-click or close-on-selection behavior. Initial scroll state updates only after a scroll event. No reduced-motion handling. Fixed positioning requires page offset planning.'
item.flozioFit = 'conditional'
item.fitRationale = 'The compact mark and scroll-compressed nav may suit a product-focused landing page when populated with genuine destinations and an appropriate Flozio action. Current navigation and account routes are demos; do not reuse directly.'
item.tags = ['navigation', 'responsive-menu', 'fixed-header', 'scroll-compression', 'backdrop-blur', 'icon-transition', 'landing-page', 'conditional-fit']
item.evidence = 'Direct comparison of both pinned header.tsx flavors; hashes and official source URLs are in the catalog flavor records. Also inspected referenced kit LogoIcon/Button API. Tailark pinned MIT revision 8139698115c1341bfd2e3e286c04bb4d8146f472. Source-derived, not live-verified.'
for (const f of Object.values(item.flavors)) { f.sourceReviewed = true; f.reviewNotes = 'Directly reviewed. Same scroll/mobile behavior; Base render Button API and Radix asChild differ.' }
catalog.counts.reviewedComponents = catalog.components.filter((x) => x.reviewStatus === 'source-reviewed').length
catalog.counts.reviewedFlavorPayloads = catalog.components.reduce((s, x) => s + Object.values(x.flavors).filter((f) => f.sourceReviewed).length, 0)
const next = catalog.components.find((x) => x.reviewStatus !== 'source-reviewed')
catalog.reviewCursor = { nextComponent: next?.id ?? null, nextFlavor: next ? 'base' : null }
fs.writeFileSync(`${dir}/catalog.json`, `${JSON.stringify(catalog, null, 2)}\n`)
let notes = fs.readFileSync(`${dir}/source-reviews.md`, 'utf8')
notes = notes.replace(`- [ ] ${id} — Hero Section 2 Header (component, Base/Radix)`, `- [x] ${id} — Hero Section 2 Header (component, Base/Radix)`)
notes += `\n\n## \`${id}\` — Hero Section 2 Header\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n**Variants.** ${item.flavorComparison}\n\n**Props/defaults.** ${item.propsAndDefaults}\n\n**Dependencies/assets.** ${item.dependenciesAndAssets}\n\n**Limitations.** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}).** ${item.fitRationale}\n\n**Evidence.** ${item.evidence}\n`
fs.writeFileSync(`${dir}/source-reviews.md`, notes)
let readme = fs.readFileSync(`${dir}/README.md`, 'utf8').replace(/- Source-reviewed: .*?\n/, `- Source-reviewed: ${catalog.counts.reviewedComponents}/196 items; ${catalog.counts.reviewedFlavorPayloads}/392 Base/Radix payloads reviewed; live-verified: 0; cursor: ${catalog.reviewCursor.nextComponent}.\n`)
fs.writeFileSync(`${dir}/README.md`, readme)
let todo = fs.readFileSync('TODO.md', 'utf8').replace(/(14\. \[~\] Tailark - https:\/\/tailark\.com\/\n)([\s\S]*?)(?=\n15\.)/, `$1   Pinned OSS source 8139698115c1341bfd2e3e286c04bb4d8146f472 (MIT): 196 unique free registry items; 392 Base/Radix payloads. Source-reviewed: ${catalog.counts.reviewedComponents}/196 items; ${catalog.counts.reviewedFlavorPayloads}/392 flavors; 0 live-verified. Dusk complete. Active cursor: ${catalog.reviewCursor.nextComponent}. Quartz/paid illustrations excluded. See component-research/tailark/README.md and catalog.json.`)
fs.writeFileSync('TODO.md', todo)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedComponents, flavors: catalog.counts.reviewedFlavorPayloads, next: catalog.reviewCursor }, null, 2))
