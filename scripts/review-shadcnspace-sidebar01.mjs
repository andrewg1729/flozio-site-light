import fs from 'node:fs'

const path = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'sidebar-01')
if (!item) throw new Error('sidebar-01 missing')
Object.assign(item, {
  reviewStatus: 'source-reviewed', sourceStatus: 'source-reviewed', sourceReviewed: true,
  appearance: 'A dashboard shell has a full-height left sidebar with a logo row, grouped icon navigation, nested expandable groups for Blogs, Shadcn Forms, and Form layouts, a scrollable content area, and a centered premium upsell card. A separate blank main pane has a sticky 14-unit header containing the sidebar toggle. Sidebar navigation groups are Dashboards, Pages, Apps, and Form Elements.',
  motionAndInteraction: 'SidebarProvider and SidebarTrigger supply the shell-level collapse/toggle behavior through the imported shadcn sidebar primitive; this block itself defines no state for the shell. NavMain renders groups from NavItem data; nested entries use Collapsible/CollapsibleTrigger/CollapsibleContent and rotate a chevron on open. It does not set explicit default-open values. Leaf items render links, but the primary SidebarMenuButton is not itself linked and wraps an anchor. The premium button has no handler. Sidebar content scrolls in a ScrollArea with a height based on viewport. No custom animation/reduced-motion logic is defined beyond the imported primitives and chevron transition.',
  variantComparison: 'One fixed dashboard layout and one static navData configuration; no props on the page and no exposed nav customization beyond NavMain accepting an items array. NavItem supports section labels, optional icon/link, and recursive children, though section label rendering takes precedence. Logo, menu labels, remote upsell image, and empty main content are fixed.',
  propsAndDefaults: 'NavMain accepts required items: NavItem[]. NavItem fields are optional label, isSection, title, LucideIcon, href, and children. Data contains 4 sections, 7 top-level leaf links, and 2 expandable groups with 10 submenu links total. All destinations are #. Page has no props; premium card says “Grab Pro Now” / “Customize your admin” and button says “Get Premium”. Main area is intentionally empty.',
  dependenciesAndAssets: 'Registry dependencies: sidebar, scroll-area, collapsible, card, button; external dependency lucide-react. Uses local Logo component, remote image at images.shadcnspace.com/assets/backgrounds/download-img.png, and Lucide icons. Actual base primitive implementations are registry dependencies rather than included source files, so their detailed breakpoint/keyboard defaults are not asserted here.',
  limitations: 'Every menu href and logo href is #; upgrade CTA is inert. The main pane is blank. Nested Collapsible state is not configurable from NavItem and no default-open setting is supplied. Leaf anchor is nested inside SidebarMenuButton, so activation/accessibility semantics depend on the primitive’s rendered element. Remote upsell image has generic alt “sidebar-img”. Dashboard labels and premium upsell are demo content; no active route state, current-page marker, user role/permission filtering, or data-driven plan state. Source files do not expose an alternate flavor or responsive behavior beyond delegated sidebar primitives.',
  flozioFit: 'conditional',
  fitRationale: 'Could inform a future Flozio workspace or admin shell if that product context is in scope; it is not a direct public marketing-page section. Before reuse, wire actual routes and state, define active/permission states, replace premium upsell and remote asset, and verify behavior inherited from the sidebar primitives when the specific shell interaction matters.',
  tags: ['dashboard-sidebar', 'grouped-navigation', 'nested-collapsible', 'sidebar-provider', 'scroll-area', 'admin-shell', 'remote-image', 'placeholder-routes', 'inert-upgrade-cta', 'conditional-product-fit'],
  evidence: `Read all three pinned item files: page, recursive NavMain renderer, and complete Logo source. Traced NavItem shape, every menu entry, primitive boundaries, remote asset, event/state ownership, and fixed content. Source hashes/URLs are recorded. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`
})
const index = catalog.components.findIndex((entry) => entry.id === item.id)
catalog.counts.reviewedRegistryRecords = catalog.components.filter((entry) => entry.sourceReviewed).length
catalog.counts.reviewedSourceFiles = catalog.components.filter((entry) => entry.sourceReviewed).reduce((sum, entry) => sum + entry.files.length, 0)
catalog.reviewCursor = { nextComponent: catalog.components[index + 1]?.id ?? null, nextSourceFile: catalog.components[index + 1]?.files[0]?.path ?? null, nextIndex: index + 1 }
fs.writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`)
const readmePath = 'component-research/shadcnspace/README.md'
let readme = fs.readFileSync(readmePath, 'utf8')
readme = readme.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/, `Source-reviewed: ${catalog.counts.reviewedRegistryRecords}/504; source files reviewed: ${catalog.counts.reviewedSourceFiles}/${catalog.scope.sourceFiles}; live-verified: 0; next cursor: \`${catalog.reviewCursor.nextComponent}\``)
readme = readme.replace(/Research is in progress[\s\S]*$/, `Research is in progress, not complete. ${catalog.counts.reviewedRegistryRecords} registry records have direct source notes; continue from \`${catalog.reviewCursor.nextComponent}\`. Source-review and live-verification counts remain distinct. Reconcile the official site inventory/free-Pro boundary and compare any alternate published flavor before claiming completion.\n`)
fs.writeFileSync(readmePath, readme)
const reviewPath = 'component-research/shadcnspace/source-reviews.md'
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## sidebar-01[^\n]*[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## sidebar-01 — ${item.title}\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, next: catalog.reviewCursor.nextComponent }))
