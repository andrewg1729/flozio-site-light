import fs from 'node:fs'

const file = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'navbar-01')
if (!item) throw new Error('navbar-01 missing from pinned registry inventory')

item.reviewStatus = 'source-reviewed'
item.sourceStatus = 'source-reviewed'
item.sourceReviewed = true
item.appearance = 'A minimal agency header with logo left, six rounded desktop nav links centered, and a pill collaboration action at right. Below lg it hides the desktop menu/CTA and shows a circular hamburger trigger that opens a compact dropdown list. When the window scroll handler observes y>=50, the nav adds translucent background, backdrop blur, border, rounded corners and shadow.'
item.motionAndInteraction = 'An effect installs/removes window scroll and resize listeners. Scroll sets sticky state at 50px; resize to >=768 sets isOpen=false, but that state is not wired to DropdownMenu open props and the header itself is not sticky/fixed, so it neither controls menu close nor stays on screen. Mobile DropdownMenu is uncontrolled; its trigger wrapper is the local Base UI Menu Trigger and contains an additional native <button>, creating nested interactive controls. Menu items are keyboard-managed by the primitive, but all hrefs are #. Collaborate arrow rotates 45° on hover; its anchor is nested in a native Button. No entrance, loop, or reduced-motion alternative.'
item.variantComparison = 'Single fixed source implementation, no alternative flavor. Navbar takes no props; six navigation records are module constants. There is a separate menu for desktop navigation and mobile DropdownMenu; no active-link state, controlled menu API, configurable routes, or mobile sheet variant. Resize state variable is dead with respect to the uncontrolled dropdown.'
item.propsAndDefaults = 'No public props. Fixed links About us, Services, Work, Team, Pricing and Awards all target #. Collaborate button also targets #. Scroll threshold 50px; resize handler writes an unused `isOpen` state. Logo content is fixed local SVG.'
item.dependenciesAndAssets = 'Uses local Logo SVG, Button, DropdownMenu Trigger/Content/Item, NavigationMenu/List/Item/Link and cn; @iconify/react icons; React useState/useCallback/useEffect; Tailwind. Local Button is Base UI Button; DropdownMenu wrappers use Base UI Menu. No external images.'
item.limitations = 'Header is not sticky despite scroll styling state; it scrolls away in normal document flow. `isOpen` never controls Menu, so resize cannot reset its actual open state. Mobile menu trigger nests an explicit button inside the primitive trigger; CTA nests an anchor inside native button. Logo anchor has no accessible text/title. All links are placeholders; CTA has no working action. No active-route state, Escape customization or reduced-motion styles. Fixed behavior thresholds do not align exactly with CSS breakpoints (768 vs lg=1024).'
item.flozioFit = 'conditional'
item.fitRationale = 'The simple brand/nav/action hierarchy and compact menu are usable reference patterns for a real Flozio marketing header. Make the header genuinely sticky if desired, remove nested controls, connect truthful routes/actions, expose the logo name, and control mobile open state consistently with actual breakpoints.'
item.tags = ['marketing-navbar', 'desktop-pill-links', 'mobile-dropdown', 'scroll-threshold-style', 'not-actually-sticky', 'placeholder-routes', 'nested-interactive-controls', 'uncontrolled-menu', 'dead-resize-state', 'no-reduced-motion']
item.evidence = `Directly read both item files, local Base UI Button and Menu wrapper implementations, navigation data and Logo SVG; traced scroll/resize listeners, actual header positioning, CSS breakpoints, trigger nesting, dead state, hrefs and hover animation. Per-file source hashes and pinned URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`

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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## navbar-01 — Navbar 01 - Minimal Agency Navbar[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## navbar-01 — Navbar 01 - Minimal Agency Navbar\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
