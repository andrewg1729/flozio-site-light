import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'hero-03')
if (!item) throw new Error('hero-03 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'Full-screen dark agency hero with an autoplaying cinematic background video, black translucent overlay, content anchored near the bottom, teal accent, small leaf mark and very large SHADCN SPACE wordmark. A sticky teal-edged header overlays it; a compact round menu trigger opens a large right-aligned dropdown containing oversized links and contact details.'
item.motionAndInteraction = 'The hero observes its section once at 10% visibility; a copy/leaf row fades in from x=-32 over .7s and the headline row rises from y=32 over .7s with .2s delay. The leaf rotates linearly through 360° every 4s forever. Background video autoplays muted, loops, and is playsInline; it is not paused when offscreen. The navbar menu trigger controls Base UI DropdownMenu open state. Opening also fades in a fixed dark/blur backdrop; backdrop click closes. The scroll listener changes a teal pseudo-element from height 0 to full header at scrollY>=80. Header nav contents enter from y=-32 over .7s once in view. Each link has a small leaf that expands from width/opacity 0 to visible on hover; active link starts expanded. No custom Escape/keyboard handler is added, so menu keyboard behavior comes from Base UI Menu. No reduced-motion or video-pause path is authored.'
item.variantComparison = 'One source payload, no alternate Base/Radix or CSS flavor in this registry item. Other numbered hero blocks are distinct examples. HeroSection and Header take no user-facing props in the composed block; Header internally accepts navigationData {title,href}[] and NavLink accepts isActive. All nav items are static # placeholders; contact links point to sample Wrappixel identity. Dropdown/menu primitives are shared local Base UI wrappers.'
item.propsAndDefaults = 'HeroPage composes no props. Hero copy, source video, rotating leaf, logo, menu data, phone and email are hard-coded. Nav data is Home (active), Properties, Blog, Contact and Docs, all href="#". Hero has no tuning props for video source, overlay, content, or motion. Menu state starts closed; sticky threshold is 80px.'
item.dependenciesAndAssets = 'Registry lists lucide-react and motion plus local Button and DropdownMenu registry primitives. Uses React useRef/useState/useEffect, Base UI Menu trigger/popup, lucide Equal/X/ArrowUpRight, two remote shadcnspace.com media assets and CSS/Tailwind. The video is supplied as MP4 and plays from a remote source.'
item.limitations = 'The arrow-in-teal-ring is decorative div markup, not an actual CTA. Menu links are placeholders; phone/email belong to a sample agency. Video and repeated leaf rotation run continuously, with no poster, visibility pause, reduced-motion alternative, or user pause control. Trigger is icon-only Equal with no authored aria-label; the close X button is also unlabeled. Nav logo image uses a generic alt string. Fixed menu/backdrop and header stack behavior are source-inferred only. Hero title contains a malformed-encoding registered mark in the pinned source. Content makes agency-performance claims and should not be transplanted as Flozio proof.'
item.flozioFit = 'conditional'
item.fitRationale = 'Useful as a cinematic portfolio/agency composition reference if Flozio has a real product video and verified use for it. The giant wordmark, dark overlay, teal accent and restrained copy hierarchy are adaptable structure only. Its continuous background video and leaf rotation add substantial motion without product interaction; prefer a static/poster product preview and reduced-motion support for Flozio.'
item.tags = ['cinematic-hero', 'background-video', 'full-viewport', 'dark-overlay', 'teal-accent', 'sticky-header', 'dropdown-navigation', 'hover-leaf-marker', 'continuous-rotation', 'autoplay-loop', 'unlabeled-controls', 'placeholder-content', 'no-reduced-motion']
item.evidence = `Directly reviewed every file listed on the pinned registry item and the local DropdownMenu primitive wrapper for trigger/popup semantics; traced in-view transitions, scroll threshold, backdrop state, hover marker, static content and external MP4/SVG. Per-file source URLs and hashes are recorded. Appearance/behavior are inferred from source; not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## hero-03 — Digital Agency Hero Section[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## hero-03 — Digital Agency Hero Section\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
