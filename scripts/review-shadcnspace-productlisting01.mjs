import fs from 'node:fs'
const path = 'component-research/shadcnspace/catalog.json'
const catalog = JSON.parse(fs.readFileSync(path, 'utf8'))
const item = catalog.components.find((entry) => entry.id === 'product-listing-01')
if (!item) throw new Error('product-listing-01 missing')
Object.assign(item, {
  reviewStatus: 'source-reviewed', sourceStatus: 'source-reviewed', sourceReviewed: true,
  appearance: 'A “Featured products / Handpicked by our team” section with a See all link and a horizontal row of four rounded product cards. Each card has a large object-cover image, optional top-left sale/new/hot badge, circular wishlist button, category, one-line product name, five star icons with numeric rating and review count, current and optional struck-through original price, then a full-width Add to Cart button. Cards are 270px wide with image area min-height 220px; row uses 24px gaps and horizontal overflow, scrollbar hidden at xl.',
  motionAndInteraction: 'No entrance or scroll-triggered motion. Product image scales to 1.1 on card hover over 500ms; wishlist control scales to 1.1 on hover, and clicking toggles a local filled-heart state with 300ms icon transition and invokes optional onWishlist callback. The accessible label remains “Add to wishlist” after toggling and aria-pressed is not supplied. Add to Cart invokes optional onAddToCart; without a callback it has no effect. See all is href="#". Row scroll is native horizontal overflow; no custom drag, arrows, or snap behavior.',
  variantComparison: 'One product-listing block with optional products array and one reusable ProductCard. ProductCard exposes image/category/name/rating/reviews/price, optional originalPrice/badge/className, and optional onAddToCart/onWishlist callbacks. There are no alternate visual flavors or responsive column-grid implementations; the “Multi Column Grid” record is rendered as an overflow row of fixed-width cards.',
  propsAndDefaults: 'ProductListing(products?: ProductCardProps[]) defaults to four fictional samples: Apple Watch S9, Beige Jacket, Glow Serum, Space WH-1000XM5 with ratings/reviews/prices; some have -15%, New, or Hot badges. ProductCard requires image, category, name, rating, reviews, price; originalPrice, badge{text}, className, onAddToCart, onWishlist are optional. Each card independently starts not wishlisted.',
  dependenciesAndAssets: 'Local Badge, Button, Card/CardContent and cn helper; lucide-react ArrowRight, Heart and Star icons; four remote images.shadcnspace.com WebP samples. Registry lists button, badge, card and lucide-react.',
  limitations: 'All products, prices, discount labels, ratings and review counts are fictional commerce demo data. The section See all link is #. Cards are not product links. Cart works only through a supplied callback and otherwise does nothing; no cart data is included. Wishlist toggles locally and callback gets no item argument; its sr-only label never changes and state lacks aria-pressed. Ratings use floor(rating), so fractional stars are not represented; values are not clamped. Original price is shown only when truthy. `index` is used as the product list key. The source says multi-column grid but implements fixed-width horizontal scrolling; with four 270px cards plus gaps, it can overflow even at wide breakpoints. No explicit scroll affordance, image fallback, empty state or reduced-motion handling.',
  flozioFit: 'reject',
  fitRationale: 'This is a consumer shopping catalog with product, price, rating, wishlist, and cart semantics. Flozio is a SaaS product site; these controls and sample products do not fit its current marketing sections. The reusable card treatment would only become relevant if Flozio adds a real product marketplace.',
  tags: ['product-card-row', 'horizontal-product-catalog', 'product-rating', 'sale-badges', 'wishlist-toggle', 'optional-cart-callback', 'hover-image-zoom', 'native-horizontal-scroll', 'fictional-commerce-data', 'inert-see-all-link', 'reject-current-flozio-fit'],
  evidence: `Read route wrapper, listing component/data and complete ProductCard implementation. Traced fixed-width overflow layout, each product field, badge color mapping, independent wishlist state/callback, optional cart callback, star rounding, original price condition, hover transitions, accessible label and link destination. Compared all published files: one block flavor plus reusable callback-configurable card; no alternate rendering flavor. Source hashes/URLs are in the manifest. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`,
})
const index = catalog.components.findIndex((entry) => entry.id === item.id)
catalog.counts.reviewedRegistryRecords = catalog.components.filter((entry) => entry.sourceReviewed).length
catalog.counts.reviewedSourceFiles = catalog.components.filter((entry) => entry.sourceReviewed).reduce((sum, entry) => sum + entry.files.length, 0)
catalog.reviewCursor = { nextComponent: catalog.components[index + 1]?.id ?? null, nextSourceFile: catalog.components[index + 1]?.files[0]?.path ?? null, nextIndex: index + 1 }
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
let reviews = fs.readFileSync(reviewPath, 'utf8').replace(/\n## product-listing-01[^\n]*[\s\S]*?(?=\n## |$)/g, '')
reviews += `\n## product-listing-01 — ${item.title}\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(reviewPath, reviews)
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, sourceFilesReviewed: catalog.counts.reviewedSourceFiles, nextComponent: catalog.reviewCursor.nextComponent, nextSourceFile: catalog.reviewCursor.nextSourceFile }))
