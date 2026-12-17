import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'hero-02')
if (!item) throw new Error('hero-02 missing from pinned registry inventory')
const expectedPaths = [
  'src/components/shadcn-space/blocks/hero-02/page.tsx',
  'src/components/shadcn-space/blocks/hero-02/hero.tsx',
  'src/components/shadcn-space/blocks/hero-02/seamless-cloud.tsx',
  'src/components/shadcn-space/blocks/hero-02/navbar.tsx',
  'src/components/shadcn-space/animations/marquee.tsx',
  'src/components/shadcn-space/blocks/hero-02/index.tsx'
]
if (JSON.stringify(item.files.map((file) => file.path)) !== JSON.stringify(expectedPaths)) throw new Error('hero-02 source file set changed; re-review before applying notes')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A dark, image-led real-estate hero with a patterned background, large left-aligned location/name and white tour CTA, a large property image anchored right, and a light property-facts panel below/overlapping the image. The facts show bedrooms, bathrooms, parking and a price. Semi-transparent cloud images drift horizontally behind the foreground. A sticky header overlays the hero with a light/dark logo, phone number, and pill Menu button; scrolling past 50px adds a solid surface, shadow and rounded container.'
item.motionAndInteraction = 'Header enters from y=-32 with opacity 0→1 over .7s when its once-only 10%-visible observer fires. Hero heading/CTA group enters from x=-40 over .7s; facts wrapper enters from y=40 over 1s and four facts from y=32 over 1s with .1s initial and .2s per-item delays. Scroll toggles sticky styling at 50px. Menu button toggles a right-side Base UI dialog sheet; link close controls dismiss the sheet. Nav active state grows a horizontal 24px line and changes text color; hover does the same over 300ms. SeamlessCloud generates two random cloud widths (400–678px) and gaps (100–500px) after mount, then renders a 30s repeated marquee. Marquee is configured to pause on hover, but the cloud wrapper is pointer-events-none, so pointer hover cannot reach the marquee and the pause is effectively unavailable. There is no authored reduced-motion branch for entrance, nav underline, or cloud movement.'
item.variantComparison = 'Single registry implementation with no alternate Base/Radix or CSS payload listed. The headline, propertyFeatures data, navigation entries, hero image, location, property price and contact details are hard-coded by the page composition; HeroSection and Navbar do not expose content props. SeamlessCloud accepts top, cloudCount, minSize, maxSize, opacity, gapMin and gapMax; it randomizes dimensions on mount and when count/range props change. Marquee is shared with other blocks and has reverse/pauseOnHover/vertical/repeat props; this block configures pauseOnHover and 30s duration. Other numbered hero records are distinct layouts, not flavors of this item.'
item.propsAndDefaults = 'Registry preview exports a fixed Hero04Page with no props. HeroSection has no public props and embeds “Palm springs, CA”, “Space Residence”, $4,750,000 and 4 bedrooms/4 restroom/parking. Navbar requires navData {name,href}[]; its optional NavLinkItem type also has label and isActive, with active line styling. SeamlessCloud defaults: top="top-72 sm:top-20", cloudCount=5, minSize=400, maxSize=678, opacity="opacity-60", gapMin=50, gapMax=200; this example sets 2 clouds, top="top-56 sm:top-40 left-0", and gap range 100–500. The exported block uses static nav values and marks Home active.'
item.dependenciesAndAssets = 'Registry lists lucide-react and motion plus local Base UI Sheet, Button and Separator registry components. Composition imports React hooks, Marquee and cn; shared local Button renders @base-ui/react/button and Sheet uses @base-ui/react/dialog. Images (patterned background, property photo, cloud PNG/WEBP, two logo SVGs) load from images.shadcnspace.com. No alternate source flavor payload is listed in this item.'
item.limitations = 'All content is real-estate demo fiction: property/location/price/facts, homely.com contact details, placeholder # navigation links, generic phone number, and branded assets must be replaced. CTA wraps an anchor inside a Base UI Button that renders a native button, producing nested interactive controls; choose one semantic link or button. The menu list nests a SheetClose button around NavLink’s <li>, so the <ul> children are not list items and the structure is invalid. NavLink’s active prop is optional but the fixed demo isActive state is decorative; phone CTA and hero CTA do not connect to real flows. Random cloud layout means its dimensions vary per mount. Cloud animation runs continuously and the intended hover pause cannot be triggered through its pointer-events-none wrapper. Motion has no reduced-motion branch. Hero image alt is “heroImg” and cloud alt is generic; logo alternatives share generic alt="logo". No error fallback or real property data integration is present.'
item.flozioFit = 'conditional'
item.fitRationale = 'The layout can inform an image-led Flozio section where an authentic workflow preview is paired with a small number of verified facts. The floating side-by-side hierarchy and nav treatment are the relevant patterns. Do not use real-estate copy, invented metrics, fabricated prices, remote photography, or ambient clouds as Flozio facts or product UI; the cloud layer adds cost without explaining a product action.'
item.tags = ['real-estate-hero', 'image-led-layout', 'sticky-navigation', 'mobile-dialog-sheet', 'scroll-state', 'staggered-reveal', 'animated-cloud-marquee', 'property-facts', 'fictional-price', 'placeholder-contact', 'nested-interactive-controls', 'no-reduced-motion', 'remote-assets']
item.evidence = `Directly read all six pinned item source files, Base UI Button and Sheet wrappers that affect native semantics, property feature and navigation data, scroll/list state, useInView settings, random cloud generation, marquee config and the page composition. Source hashes and pinned URLs are stored per file. Appearance/behavior are inferred from source; not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## hero-02 — Real Estate Hero Section[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## hero-02 — Real Estate Hero Section\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
