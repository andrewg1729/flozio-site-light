import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'hero-01')
if (!item) throw new Error('hero-01 missing from pinned registry inventory')
const expectedPaths = [
  'src/components/shadcn-space/blocks/hero-01/page.tsx',
  'src/assets/logo/logo.tsx',
  'src/components/shadcn-space/blocks/hero-01/index.tsx',
  'src/components/shadcn-space/blocks/hero-01/hero.tsx',
  'src/components/shadcn-space/blocks/hero-01/header.tsx',
  'src/components/shadcn-space/blocks/hero-01/brand-slider.tsx',
  'src/components/shadcn-space/animations/splash-cursor.jsx',
  'src/components/shadcn-space/animations/marquee.tsx'
]
if (JSON.stringify(item.files.map((file) => file.path)) !== JSON.stringify(expectedPaths)) throw new Error('hero-01 source file set changed; re-review before applying notes')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A complete agency landing hero composed of a top sticky nav, centered oversized headline with an italic serif phrase, short description, pill CTA with a sliding circular arrow, overlapping avatar row and five-star trust line, then a horizontally scrolling client-logo strip. A blurred sky/white/amber gradient sits behind the text. A full-viewport transparent WebGL fluid-simulation canvas is mounted over the page as the background accent.'
item.motionAndInteraction = 'On mount, the headline, paragraph, and CTA enter from y=32 to y=0 with opacity 0→1 over 1s easeInOut, delayed 0/.1/.2s. Header enters from y=-32 over .7s once when in view. The logo strip enters from y=32 over 1s once in view, delayed .6s. On scrollY>=50 the nav gains a translucent background, blur, border, shadow, and rounded shape; crossing back removes these styles. Desktop nav links are data-driven. At <lg, the Sheet menu opens/closes via its primitive and closes on resize to >=768; links and CTA are static placeholders. CTA arrow pill shifts across the button and rotates 45 degrees on hover over 500ms. Avatar list uses an `avatar-hover:ml-2` class, but no matching custom variant/plugin/selector exists in the pinned source, so that spacing effect appears inert. The marquee translates continuously for 20s per cycle, duplicates children four times by default, pauses on hover, and has no keyboard pause. SplashCursor listens globally for mouse/touch movement and mousedown; movement injects velocity/color splats into a WebGL fluid solver, clicks inject a random impulse, and dye dissipates while the RAF simulation runs continuously. It initializes WebGL2 or WebGL1, lowers dye resolution and disables shading if linear filtering is unsupported; a failed context is not guarded. The example overrides simulation/dye resolution and motion coefficients. Touch listeners are global; one pointer object is used even for multi-touch.'
item.variantComparison = 'This registry record has one implementation and no alternate Base/Radix or CSS flavor payload. Other numbered hero blocks are separately published layouts, not flavors of this record. The item does not expose props at its exported block composition; the nested HeroSection accepts avatarList, Header accepts navigationData/className, BrandSlider accepts brandList, and SplashCursor accepts shader/simulation tuning props. The bundled example supplies five logos, four avatar URLs and six placeholder navigation links.'
item.propsAndDefaults = 'The exported AgencyHeroSection accepts no props and owns fixed example data. HeroSection requires avatarList entries with image URLs. Header requires navigationData entries {title,href} and optionally className. BrandSlider requires brandList entries {image,name,lightimg}. SplashCursor defaults include SIM_RESOLUTION=128, DYE_RESOLUTION=1440, CAPTURE_RESOLUTION=512, density/velocity dissipation 3.5/2, PRESSURE=.1, PRESSURE_ITERATIONS=20, CURL=3, SPLAT_RADIUS=.2, SPLAT_FORCE=6000, SHADING=true, COLOR_UPDATE_SPEED=10, transparent=true; the block overrides several. SplashCursor effect captures initial props only (empty dependency array). Marquee defaults reverse=false, pauseOnHover=false, vertical=false, repeat=4 and forwards div props.'
item.dependenciesAndAssets = 'Registry declares @iconify/react and motion plus local Button, Sheet and NavigationMenu registry dependencies. The composition also imports lucide-react, next/font/google Instrument_Serif, React, local Logo/cn utility. SplashCursor is a 1,070-line inline WebGL shader/solver with no added rendering package. Five logo pairs, four avatar images and star SVG are remote shadcnspace.com assets. Instrument_Serif requires Next font handling/network during build unless bundled or replaced.'
item.limitations = 'The example includes fabricated “Trusted by 1000+ clients” and “Loved by 1000+ big and small brands” claims, placeholder brand logos/avatars, and all navigation/social hrefs are #; CTA has no link or handler. Treat all demo proof as fictional. WebGL loop runs continuously at full viewport and high dye resolution even when the pointer is idle; no reduced-motion or visibility pause. The WebGL context and required extensions are used without a null/unsupported-device fallback. Global window mouse/touch listeners affect the entire site; one pointer object cannot represent concurrent touches. Hero tuning props do not update after mount. No explicit reduced-motion alternative for entrance, marquee, hover, or solver animation. CollaborateButton accepts className but ignores it, so its hidden sm:flex call has no effect and its header visibility differs from the apparent intent. Mobile menu closure on link selection is not authored. The Logo SVG contains no accessible text/title, making its surrounding # anchor lack a clear accessible name; image alt values are generic or demo brand names. The branded preview requires replacing all remote assets, fake proof, placeholder links, and example copy.'
item.flozioFit = 'conditional'
item.fitRationale = 'Useful as a section composition reference for a Flozio hero with actual workflow-led headline, verified CTA, and a restrained product proof row. Do not carry over the simulated client count, customer logos, stock avatars, placeholder routes, full-screen fluid effect, or agency positioning. The canvas is too costly and decorative for Flozio unless a real user action makes it meaningful; the base typography/layout pieces are the more reusable part.'
item.tags = ['marketing-hero', 'agency-landing', 'sticky-header', 'mobile-sheet-navigation', 'gradient-backdrop', 'staggered-entrance', 'pill-cta', 'hover-arrow', 'avatar-stack', 'logo-marquee', 'webgl-fluid-cursor', 'continuous-animation', 'fabricated-social-proof', 'placeholder-links', 'high-gpu-cost']
item.evidence = `Directly read all eight pinned source files listed on the registry item, including the full render/composition, header state/listeners, marquee keyframes/duplication props, Logo SVG, and SplashCursor solver/context setup, frame loop, pointer/touch handlers, configuration and cleanup. Hashes and source URLs are recorded per file. Behavior and appearance are inferred from source; not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## hero-01 — Agency Hero Section[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## hero-01 — Agency Hero Section\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
