import fs from 'node:fs'

const d='component-research/tailark', p=`${d}/catalog.json`, c=JSON.parse(fs.readFileSync(p,'utf8'))
const reviews={
  'mist-integrations-one':{
    appearance:'A compact, left-aligned strip: muted “Integrate with” label followed by six small brand SVG marks separated by vertical borders. The row wraps within a narrow max-width container; section uses modest vertical padding. Logos are plain SVGs, not links or cards.',
    motionAndInteraction:'Static display; no state, animation, hover target, navigation, or reduced-motion branch. The logo wrappers do not handle input.',
    flavorComparison:'Base and Radix source files are byte-identical (same recorded SHA-256). No kit-specific UI primitive is used; both use the same six core SVG assets.',
    propsAndDefaults:'No props or configurable integration list. Names/order are fixed: Gemini, Google PaLM, Replit, MediaWiki, Magic UI, VSCodium. SVG marks use size-5 with centered margin.',
    dependenciesAndAssets:'Six shared core SVG components; Tailwind utility classes/theme colors. No image files, data fetching, state, or kit UI component.',
    limitations:'Marks are not links and the block does not establish that Flozio actually integrates with these products. No labels accompany individual icons; among the six inspected SVG sources only Gemini has an internal <title>, so accessible naming is inconsistent. Names and marks are vendor-demo content.',
    flozioFit:'conditional', fitRationale:'A compact integration strip can communicate actual, verified Flozio connections. Use only logos whose relationship and integration status are accurate, add accessible text labels or hide decorative marks appropriately, and make marks links only when real destinations exist.',
    tags:['integrations','logo-strip','compact','static','responsive-wrap','brand-proof','conditional-fit'],
    flavorComparisonShort:'Base and Radix are byte-identical; both render the same six static core SVG marks without actions.'
  },
  'mist-integrations-two':{
    appearance:'Centered integration heading above a flexible, max-width row of six muted rounded square logo tiles. Each icon is size-8 inside generous p-6 padding. An outlined More Integrations action is centered below. Section content uses 24px vertical padding and six-pixel gaps.',
    motionAndInteraction:'No component state or animation. More Integrations is a Button-wrapped link to #; logo tiles are static and not interactive. No reduced-motion branch.',
    flavorComparison:'Same layout, copy, logo order, and styles. Base Button composes the link using nativeButton={false} and render; Radix uses asChild. The six core SVG imports match. Base/Radix Card is not used here.',
    propsAndDefaults:'No props or data input. Fixed heading, six SVGs (Gemini, Google PaLM, Replit, MediaWiki, Magic UI, VSCodium), and More Integrations CTA with href="#".',
    dependenciesAndAssets:'Kit-specific Button; Next Link; six shared integration SVGs; Tailwind utility classes/theme colors. No network data or external image.',
    limitations:'CTA destination is a placeholder; icons do not link or establish support. Individual mark labels are absent, and SVG accessible names are inconsistent (only Gemini has an internal title among the six reviewed SVG files). Tile wrappers add visual emphasis but do not expose names or status. Demo copy must not imply unsupported integrations.',
    flozioFit:'conditional', fitRationale:'Could show verified integrations in a compact marketing section if each item is truly supported and More Integrations leads to an accurate directory. Prefer named links or accessible text rather than unlabeled logo tiles.',
    tags:['integrations','logo-tiles','centered','cta','responsive-wrap','static','placeholder-link','conditional-fit'],
    flavorComparisonShort:'Same composition/content. Button API differs: Base render/nativeButton=false versus Radix asChild; logos and styles match.'
  },
  'mist-integrations-three':{
    appearance:'A spacious left-aligned section with a large heading and muted supporting sentence, followed by six soft gray cards in a responsive one/two/three-column grid (base/sm/lg). Each card has a 40px integration mark, then a title and a muted two-line-clamped description. Cards use rounded-xl and p-6 from the shared Card primitive.',
    motionAndInteraction:'Static card grid. No state, animation, clickable card, link, hover behavior, or reduced-motion branch is authored.',
    flavorComparison:'Content and layout are identical; only Card import path switches between Base and Radix kits. The inspected Card implementations have the same rounded-xl and variant classes/API, and the `soft` variant is a translucent foreground fill without border/shadow. Integration SVGs are shared.',
    propsAndDefaults:'Block accepts no props. Six hard-coded title/mark pairs: Google Gemini, Replit, Magic UI, VSCodium, MediaWiki, Google PaLM. Every card repeats the same placeholder Latin description. Local IntegrationCard requires title, description, and children; the description is clamped to two lines.',
    dependenciesAndAssets:'React.ReactNode for local IntegrationCard children; kit Card with variant="soft"; six shared core SVGs; Tailwind grid/classes. No Next routing, external images, network data, or interactivity.',
    limitations:'All descriptions are nonsensical placeholder text repeated across cards. Cards have no href/action and do not prove an integration exists. Titles are text but SVGs are not explicitly aria-hidden, so icon/title semantics may be redundant or inconsistent. No props/data source for replacing the list without editing source.',
    flozioFit:'conditional', fitRationale:'Useful as a directory-like section only if Flozio has a real set of integrations with truthful descriptions and each card receives a meaningful destination or documented status. Otherwise the static grid creates unsupported product claims and dead-end affordances.',
    tags:['integrations','card-grid','responsive-grid','static','soft-card','placeholder-copy','product-directory','conditional-fit'],
    flavorComparisonShort:'Base and Radix render the same grid. Only kit Card import changes; inspected Card APIs/styles align, including the soft variant.'
  }
}

for(const [id,v] of Object.entries(reviews)){
  const x=c.components.find(z=>z.id===id);if(!x)throw Error(`Missing ${id}`)
  Object.assign(x,{...v,variantComparison:v.flavorComparisonShort,sourceStatus:'source-reviewed',reviewStatus:'source-reviewed',evidence:`Directly read and compared the complete pinned Base and Radix integration block sources, registry metadata, and the imported SVG/Card/Button source affecting appearance or API. Exact flavor URLs and SHA-256 values are recorded in catalog.json. Repository revision 8139698115c1341bfd2e3e286c04bb4d8146f472; MIT. Source-derived; not live-verified.`})
  for(const [name,f] of Object.entries(x.flavors)){f.sourceReviewed=true;f.reviewNotes=name==='base'?'Directly reviewed with imported primitives/assets; see item record for exact cross-flavor comparison.':'Directly reviewed and diffed against Base; see item record for exact cross-flavor comparison.'}
}
c.counts.reviewedComponents=c.components.filter(x=>x.reviewStatus==='source-reviewed').length
c.counts.reviewedFlavorPayloads=c.components.reduce((s,x)=>s+Object.values(x.flavors).filter(f=>f.sourceReviewed).length,0)
const next=c.components.find(x=>x.reviewStatus!=='source-reviewed');c.reviewCursor={nextComponent:next?.id??null,nextFlavor:next?'base':null}
fs.writeFileSync(p,JSON.stringify(c,null,2)+'\n')
let notes=fs.readFileSync(`${d}/source-reviews.md`,'utf8')
for(const [id,v] of Object.entries(reviews)){
  notes=notes.replace(new RegExp(`^- \\[ \\] ${id} .*?$`,'m'),(line)=>line.replace('- [ ]','- [x]'))
  notes+=`\n\n## \`${id}\` — ${id}\n\n${v.appearance}\n\n${v.motionAndInteraction}\n\n**Variants.** ${v.flavorComparison}\n\n**Props/defaults.** ${v.propsAndDefaults}\n\n**Dependencies/assets.** ${v.dependenciesAndAssets}\n\n**Limitations.** ${v.limitations}\n\n**Flozio fit (${v.flozioFit}).** ${v.fitRationale}\n\n**Evidence.** Directly read/diffed each pinned Base/Radix source payload, metadata and relevant imported implementation. Exact source links and SHA-256 values live in catalog.json. Revision 8139698115c1341bfd2e3e286c04bb4d8146f472, MIT; source-derived, not live-verified.\n`
}
fs.writeFileSync(`${d}/source-reviews.md`,notes)
let readme=fs.readFileSync(`${d}/README.md`,'utf8').replace(/- Source-reviewed: .*?\n/,`- Source-reviewed: ${c.counts.reviewedComponents}/196 items; ${c.counts.reviewedFlavorPayloads}/392 Base/Radix payloads reviewed; live-verified: 0; cursor: ${c.reviewCursor.nextComponent}.\n`);fs.writeFileSync(`${d}/README.md`,readme)
let todo=fs.readFileSync('TODO.md','utf8').replace(/(14\. \[~\] Tailark - https:\/\/tailark\.com\/\n)([\s\S]*?)(?=\n15\.)/,`$1   Pinned OSS source 8139698115c1341bfd2e3e286c04bb4d8146f472 (MIT): 196 unique free registry items; 392 Base/Radix payloads. Source-reviewed: ${c.counts.reviewedComponents}/196 items; ${c.counts.reviewedFlavorPayloads}/392 flavors; 0 live-verified. Dusk complete. Active cursor: ${c.reviewCursor.nextComponent}. Quartz/paid illustrations excluded. See component-research/tailark/README.md and catalog.json.`);fs.writeFileSync('TODO.md',todo)
console.log(JSON.stringify({reviewed:c.counts.reviewedComponents,flavors:c.counts.reviewedFlavorPayloads,next:c.reviewCursor},null,2))
