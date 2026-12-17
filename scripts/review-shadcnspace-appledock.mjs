import fs from 'node:fs'
const p='component-research/shadcnspace/catalog.json'
const c=JSON.parse(fs.readFileSync(p,'utf8'))
const x=c.components.find(y=>y.id==='apple-dock')
if(!x) throw Error('apple-dock missing')
Object.assign(x,{
 reviewStatus:'source-reviewed',sourceStatus:'source-reviewed',sourceReviewed:true,
 appearance:'A 58px-tall, max-content pill dock with translucent/backdrop-blurred surface, rounded-2xl border and six circular pastel icon targets: Folder, Search, Inbox, Settings, Command, Compass. Demo icons are 24px; dock defaults to 40px cells with 8px gaps and 8px internal padding. Icon cells grow toward a 60px target near the pointer, making the overall dock width expand on hover.',
 motionAndInteraction:'Parent tracks mousemove pageX in a MotionValue and resets it to Infinity on mouseleave. Each recognized direct AppleDockIcon child measures its center and maps distance within ±140px to 40→60→40px dimensions; spring mass .1/stiffness150/damping12 smooths the size changes. Icons outside the distance stay baseline; with disableMagnification, all remain 40px and hover adds a muted background. `direction` aligns cells top/center/bottom within the 58px dock. No click handlers are supplied in demo; the cells are divs with cursor-pointer and aria-label but no button/link semantics or keyboard path. Mouse-only (not pointer/touch), no reduced-motion option, and no tooltips.',
 variantComparison:'Exports a configurable AppleDock parent, AppleDockIcon child, and a fixed six-icon default demo. Parent props: className, iconSize, iconMagnification, disableMagnification, iconDistance, direction, children plus div/Motion props/ref. Child accepts size, magnification, disableMagnification, distance, mouseX, className, children and motion/div props. Parent clones and configures only direct valid React children whose element type is exactly AppleDockIcon; wrappers/custom equivalents are not injected. Defaults: 40px base, 60px max, 140px distance, enabled, middle alignment.',
 propsAndDefaults:'AppleDock default demo shows Folder/Search/Inbox/Settings/Command/Compass with pastel background/text colors and aria-labels. Parent props/defaults as above. AppleDockIcon standalone defaults size40, distance140, and its own mouseX fallback remains Infinity unless supplied by the parent; magnification defaults60; disableMagnification optional.',
 dependenciesAndAssets:'motion/react motion values, transforms, spring; class-variance-authority cva/VariantProps; lucide-react Folder, Search, Inbox, Settings, Command, Compass; local cn utility. No image assets. Registry lists motion, lucide-react, class-variance-authority.',
 limitations:'In the parent handler, e.pageX is compared against getBoundingClientRect().x (viewport coordinates), so horizontal document scrolling can offset pointer proximity. Dock cells are nonsemantic divs despite aria-label/cursor-pointer; demo has no actions, focus handling, keyboard/touch activation, or tooltip labels. Magnification is mouse-only and has no reduced-motion fallback. Only exact direct AppleDockIcon children receive shared motion values. Dock sizing can expand and move neighboring layout; use a constrained host when appropriate.',
 flozioFit:'conditional',
 fitRationale:'Could serve as compact command navigation inside a real Flozio workspace if each icon has a defined destination/action and accessible button/link behavior. The decorative default demo is not meaningful on Flozio’s marketing homepage without those workflows.',
 tags:['magnifying-icon-dock','pointer-proximity-scale','motion-value-spring','mouse-only-interaction','icon-navigation-shell','nonsemantic-icon-divs','touch-keyboard-gap','pageX-viewport-coordinate-mismatch','conditional-workspace-fit'],
 evidence:`Read the complete apple-dock source, including parent child-cloning, pointer tracking, child measurement, motion transform/spring, defaults, direction alignment, and default six-icon demo. Compared published exports and props: configurable dock primitives plus one fixed demo, no alternate flavor. Source hash/URL is in the manifest. Source-inferred, not live-verified. Pinned MIT commit ${c.sourceRevision}.`
})
const i=c.components.findIndex(y=>y.id===x.id)
c.counts.reviewedRegistryRecords=c.components.filter(y=>y.sourceReviewed).length
c.counts.reviewedSourceFiles=c.components.filter(y=>y.sourceReviewed).reduce((s,y)=>s+y.files.length,0)
c.reviewCursor={nextComponent:c.components[i+1]?.id??null,nextSourceFile:c.components[i+1]?.files[0]?.path??null,nextIndex:i+1}
c.counts.sourceReviewed=c.counts.reviewedRegistryRecords;c.counts.liveVerified=0;c.scope.sourceReviewed=c.counts.reviewedRegistryRecords
c.scope.liveVerified=c.counts.liveVerifiedRegistryRecords??0
fs.writeFileSync(p,JSON.stringify(c,null,2)+'\n')
const rp='component-research/shadcnspace/README.md'
let r=fs.readFileSync(rp,'utf8')
r=r.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/,`Source-reviewed: ${c.counts.reviewedRegistryRecords}/504; source files reviewed: ${c.counts.reviewedSourceFiles}/667; live-verified: 0; next cursor: \`${c.reviewCursor.nextComponent}\``).replace(/Research is in progress[\s\S]*$/,`Research is in progress, not complete. ${c.counts.reviewedRegistryRecords} registry records have direct source notes; continue from \`${c.reviewCursor.nextComponent}\`. Source-review and live-verification counts remain distinct. Reconcile the official site inventory/free-Pro boundary and compare any alternate published flavor before claiming completion.\n`)
fs.writeFileSync(rp,r)
const sp='component-research/shadcnspace/source-reviews.md'
let s=fs.readFileSync(sp,'utf8').replace(/\n## apple-dock[^\n]*[\s\S]*?(?=\n## |$)/g,'')
s+=`\n## apple-dock — ${x.title}\n\n${x.appearance}\n\n${x.motionAndInteraction}\n\n${x.variantComparison}\n\n**Props/defaults:** ${x.propsAndDefaults}\n\n**Dependencies/assets:** ${x.dependenciesAndAssets}\n\n**Limitations:** ${x.limitations}\n\n**Flozio fit (${x.flozioFit}):** ${x.fitRationale}\n\n**Tags:** ${x.tags.join(', ')}\n\n${x.evidence}\n`
fs.writeFileSync(sp,s)
console.log(JSON.stringify({reviewed:c.counts.reviewedRegistryRecords,sourceFilesReviewed:c.counts.reviewedSourceFiles,nextComponent:c.reviewCursor.nextComponent,nextSourceFile:c.reviewCursor.nextSourceFile}))
