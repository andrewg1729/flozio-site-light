import fs from 'node:fs'
const path='component-research/shadcnspace/catalog.json'
const catalog=JSON.parse(fs.readFileSync(path,'utf8'))
const item=catalog.components.find(x=>x.id==='checkout-01')
if(!item) throw Error('checkout-01 missing')
Object.assign(item,{
 reviewStatus:'source-reviewed',sourceStatus:'source-reviewed',sourceReviewed:true,
 appearance:'A narrow centered checkout card on a muted full-width section. Header row has a circular back button and light/dark vendor logo. A Pro Subscription line sits opposite a large $199 price and “Incl. VAT, billed lifetime”. Two payment tabs switch between a card-input panel and a dashed PayPal placeholder. Card tab presents labeled email, card number, expiry, CVC, name, and billing-country fields. Below are terms/security copy, coupon prompt, full-width Pay button, and Secure checkout / Terms / Privacy footer.',
 motionAndInteraction:'Tabs use the shared Tabs primitive with defaultValue card, so selecting Pay with PayPal swaps visible panel to static redirect copy; no actual redirect/integration exists. Country Select defaults to United States with six options. Back button, coupon prompt, Pay button, Terms and Privacy links have no handlers/destinations (links use #). Arrow icons shift right on hover over 300ms; coupon tag rotates 12deg on hover; back button has color transition. No form element, submit/action, validation, payment processing, or reduced-motion branch.',
 variantComparison:'One fixed checkout shell, no props and no alternate layout. It offers two payment presentation tabs, but only the card fields and PayPal informational placeholder are present; both still show the same hard-coded $199 price and purchase action.',
 propsAndDefaults:'No props. Product is fixed Pro Subscription, $199.00 lifetime billing, default payment tab card, default billing country United States, six fixed country options, example email/card/name placeholders, fixed coupon prompt and Pay button copy.',
 dependenciesAndAssets:'Local Button, Card/CardContent, Input, Label, Select family and Tabs family; lucide-react ArrowLeft, ArrowRight, Lock and Tag; two remote ShadcnSpace logo PNGs selected by dark mode. Registry lists button/card/input/label/select/tabs and lucide-react.',
 limitations:'This is an unconnected checkout mockup, not a payment flow. Inputs are not enclosed in a form, have no name/type/autocomplete/required/validation metadata in this block, and no payment provider integration, tokenization, submission handler, success/error state, or billing update exists. PayPal tab is explanatory text only. Back and coupon controls are inert; Terms/Privacy hrefs are #. Price and lifetime terms are fictional demo copy, while “encrypted and secure” is an unsupported claim if reused. Vendor logos/brand need replacement. No reduced-motion path.',
 flozioFit:'reject',
 fitRationale:'Flozio’s current site is a SaaS marketing site, not a subscription checkout. This mockup must not be presented as a working Flozio payment flow or used to imply payment/security features. Its form hierarchy could be a reference only if a genuine, approved billing flow is later built with a payment provider and truthful terms.',
 tags:['checkout-card','payment-method-tabs','billing-form-shell','static-subscription-price','paypal-placeholder','inert-payment-button','inert-coupon-control','placeholder-legal-links','unsupported-security-copy','no-payment-integration','reject-current-flozio-fit'],
 evidence:`Read page wrapper and complete Checkout01 source. Traced the default tab and Select state, every input's rendered label/placeholder/attributes, lack of a form/action/handlers, placeholder links/buttons, static price/legal/security copy, theme-switched remote logos, and CSS hover transitions. Compared all published files: one no-props checkout flavor with two payment-tab panels but no alternate implementation. Source hashes/URLs are in the manifest. Source-inferred, not live-verified. Pinned MIT commit ${catalog.sourceRevision}.`
})
const i=catalog.components.findIndex(x=>x.id===item.id)
catalog.counts.reviewedRegistryRecords=catalog.components.filter(x=>x.sourceReviewed).length
catalog.counts.reviewedSourceFiles=catalog.components.filter(x=>x.sourceReviewed).reduce((s,x)=>s+x.files.length,0)
catalog.reviewCursor={nextComponent:catalog.components[i+1]?.id??null,nextSourceFile:catalog.components[i+1]?.files[0]?.path??null,nextIndex:i+1}
catalog.counts.sourceReviewed=catalog.counts.reviewedRegistryRecords;catalog.counts.liveVerified=0;catalog.scope.sourceReviewed=catalog.counts.reviewedRegistryRecords
catalog.scope.liveVerified=catalog.counts.liveVerifiedRegistryRecords??0
fs.writeFileSync(path,JSON.stringify(catalog,null,2)+'\n')
const rp='component-research/shadcnspace/README.md'
let r=fs.readFileSync(rp,'utf8')
r=r.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/,`Source-reviewed: ${catalog.counts.reviewedRegistryRecords}/504; source files reviewed: ${catalog.counts.reviewedSourceFiles}/667; live-verified: 0; next cursor: \`${catalog.reviewCursor.nextComponent}\``).replace(/Research is in progress[\s\S]*$/,`Research is in progress, not complete. ${catalog.counts.reviewedRegistryRecords} registry records have direct source notes; continue from \`${catalog.reviewCursor.nextComponent}\`. Source-review and live-verification counts remain distinct. Reconcile the official site inventory/free-Pro boundary and compare any alternate published flavor before claiming completion.\n`)
fs.writeFileSync(rp,r)
const sp='component-research/shadcnspace/source-reviews.md'
let s=fs.readFileSync(sp,'utf8').replace(/\n## checkout-01[^\n]*[\s\S]*?(?=\n## |$)/g,'')
s+=`\n## checkout-01 — ${item.title}\n\n${item.appearance}\n\n${item.motionAndInteraction}\n\n${item.variantComparison}\n\n**Props/defaults:** ${item.propsAndDefaults}\n\n**Dependencies/assets:** ${item.dependenciesAndAssets}\n\n**Limitations:** ${item.limitations}\n\n**Flozio fit (${item.flozioFit}):** ${item.fitRationale}\n\n**Tags:** ${item.tags.join(', ')}\n\n${item.evidence}\n`
fs.writeFileSync(sp,s)
console.log(JSON.stringify({reviewed:catalog.counts.reviewedRegistryRecords,sourceFilesReviewed:catalog.counts.reviewedSourceFiles,nextComponent:catalog.reviewCursor.nextComponent,nextSourceFile:catalog.reviewCursor.nextSourceFile}))
