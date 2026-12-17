import fs from 'node:fs'

const path = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'product-overview-01')
if (!item) throw new Error('product-overview-01 missing')

Object.assign(item, {
  reviewStatus: 'source-reviewed',
  sourceStatus: 'source-reviewed',
  sourceReviewed: true,
  appearance: 'A product detail section with a large image gallery on the left and a stacked purchase panel on the right at lg+, collapsing to one column below lg. At md+, the gallery shows one main portrait image beside up to two detail images; below md it becomes a horizontal image rail with 280px cards (350px at sm). The detail column contains brand/title, five star icons, rating/review count, favorite button, description, current/discounted price, discount badge, size options, quantity stepper, cart and buy buttons, then three sample accordion sections. Images are object-cover; the section uses a centered max-w-7xl container.',
  motionAndInteraction: 'Favorite toggles a local filled-heart color state with a CSS color transition; it has no persistence. Size buttons select an in-stock option and change displayed price. Quantity decrement clamps at 1; increment has no upper bound. Add to cart toggles local button text and emits a Sonner success toast, but stores no cart item, size, or quantity. Buy button has no click handler. The accordion uses Base UI and the shared wrapper’s data-open/data-closed height animations; each plus icon rotates 45deg over 500ms when its trigger is expanded. No reduced-motion override is defined. The mobile image rail scrolls horizontally by native touch/trackpad; no explicit arrow controls or active-image state. Star rendering fills only indices below floor(rating), so 4.8 displays four filled stars and one empty star.',
  variantComparison: 'One published block flavor. Its page wrapper supplies a fixed product object to a separate ProductOverview component that accepts a single product prop; no alternate framework, style, layout, or data flavor is published. The component supports configurable product fields, sizes, images, and accordion rows, but its initial selected-size state is computed only on mount and is not synchronized if the sizes prop later changes.',
  propsAndDefaults: 'ProductOverviewProps: product: {brand, title, rating, reviewCount, description, discount?, sizes[{name,price,outOfStock?}], images{main,details[]}, accordionInfo[{title,content}]}. There are no internal product-data defaults; the example fixes brand Aurelia Skin, title “Brewier glow serum”, rating 4.8, 24 reviews, 60% discount, 100/70/50 ml sizes (50 ml unavailable), three remote product images, and three accordion entries. Initial quantity is 1; first available size is selected, falling back to sizes[0].',
  dependenciesAndAssets: 'Local Badge, Button, Separator, Accordion/Item/Trigger/Content, and cn helper; lucide-react Heart/Minus/Plus/Star icons; Sonner toast. Accordion wrapper is built on @base-ui/react/accordion. Root layout mounts Sonner Toaster at top-center, so the block toast has a host. Three remote WebP images from images.shadcnspace.com. Registry declares badge, button, separator, accordion, sonner and lucide-react; package versions are pinned in the isolated source checkout package metadata/lockfile.',
  limitations: 'The sample product name contains “Brewier” and description includes mojibake apostrophe text; product claims, ingredients, shipping, prices, rating and review count are illustrative and must not be presented as Flozio facts. Cart action only toggles a boolean and generic toast; it does not submit product/size/quantity to cart. Buy button is inert. Favorite and quantity icon buttons have no explicit accessible names; favorite state is not announced. Size selection has no pressed/selected accessibility state beyond visual variant. If sizes is empty, selectedSize.price throws before the later empty-size guard; if all sizes are out of stock, the fallback chooses sizes[0] and leaves purchase controls enabled. Discount is not range-validated. Rating is not clamped and fractional values are rounded down visually. Mobile gallery relies on horizontal scrolling without an explicit affordance. Images are remote and no loading/fallback path is supplied. Accordion rows have no explicit initial value; motion has no reduced-motion branch.',
  flozioFit: 'reject',
  fitRationale: 'This is a consumer e-commerce product page for skincare, while Flozio is a SaaS product site. The gallery, pricing, and accordion patterns are structurally reusable for a real product-detail workflow only if Flozio later adds commerce; the sample product, claims, review proof, discount, and purchase controls do not fit current marketing sections or represent Flozio functionality.',
  tags: ['ecommerce-product-detail', 'portrait-product-gallery', 'horizontal-mobile-image-rail', 'discounted-price', 'size-selection', 'quantity-stepper', 'local-favorite-toggle', 'local-cart-toggle', 'inert-buy-button', 'accordion-product-information', 'base-ui-accordion', 'remote-product-images', 'sample-skincare-claims', 'reject-current-flozio-fit'],
  evidence: `Read the route wrapper, example product data, full ProductOverview implementation, shared Accordion wrapper, root layout, and package metadata. Traced responsive gallery breakpoints, image rendering, rating rounding, state initialization, price calculation, size/quantity controls, toast mounting, local-only cart/favorite behavior, inert purchase button, and accordion state styling. Compared all published files: one fixed block example with a configurable nested component and no alternate flavor. Source files and hashes/URLs are recorded in the manifest. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`,
})

const index = catalog.components.findIndex((entry) => entry.id === item.id)
catalog.counts.reviewedRegistryRecords = catalog.components.filter((entry) => entry.sourceReviewed).length
catalog.counts.reviewedSourceFiles = catalog.components.filter((entry) => entry.sourceReviewed).reduce((sum, entry) => sum + entry.files.length, 0)
catalog.reviewCursor = {
  nextComponent: catalog.components[index + 1]?.id ?? null,
  nextSourceFile: catalog.components[index + 1]?.files[0]?.path ?? null,
  nextIndex: index + 1,
}
catalog.counts.sourceReviewed = catalog.counts.reviewedRegistryRecords
catalog.counts.liveVerified = catalog.counts.liveVerifiedRegistryRecords ?? 0
catalog.scope.sourceReviewed = catalog.counts.reviewedRegistryRecords
catalog.scope.liveVerified = catalog.counts.liveVerifiedRegistryRecords ?? 0
fs.writeFileSync(path, JSON.stringify(catalog, null, 2) + '\n')

const readmePath = 'component-research/shadcnspace/README.md'
let readme = fs.readFileSync(readmePath, 'utf8')
readme = readme.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/, `Source-reviewed: ${catalog.counts.reviewedRegistryRecords}/504; source files reviewed: ${catalog.counts.reviewedSourceFiles}/667; live-verified: 0; next cursor: \`${catalog.reviewCursor.nextComponent}\``)
readme = readme.replace(/Research is in progress[\s\S]*$/, `Research is in progress, not complete. ${catalog.counts.reviewedRegistryRecords} registry records have direct source notes; continue from \`${catalog.reviewCursor.nextComponent}\`. Source-review and live-verification counts remain distinct. Reconcile the official site inventory/free-Pro boundary and compare any alternate published flavor before claiming completion.\n`)
fs.writeFileSync(readmePath, readme)

const reviewPath = 'component-research/shadcnspace/source-reviews.md'
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## product-overview-01[^\n]*[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## product-overview-01 — ${item.title}\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)

console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, nextComponent: catalog.reviewCursor.nextComponent, nextSourceFile: catalog.reviewCursor.nextSourceFile }))
