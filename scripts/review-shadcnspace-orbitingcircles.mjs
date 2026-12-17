import fs from 'node:fs'

const p='component-research/shadcnspace/catalog.json'
const c=JSON.parse(fs.readFileSync(p,'utf8'))
const x=c.components.find(y=>y.id==='orbiting-circles')
if(!x) throw Error('orbiting-circles missing')
Object.assign(x,{
 reviewStatus:'source-reviewed',sourceStatus:'source-reviewed',sourceReviewed:true,
 appearance:'Two centered concentric orbital rings of four pastel circular icons. Outer ring uses 160px radius and a faint SVG circle path; inner ring uses 100px radius and runs in reverse. The demo icons are 24px Lucide marks inside 40px wrappers. Its host is a min-h-96, full-width, overflow-hidden relative container. Each icon orbits while counter-rotating to remain upright.',
 motionAndInteraction:'Pure CSS @keyframes orbit rotates each item wrapper from its configured --angle through +360deg, translates it vertically by --radius, then counter-rotates the child so the icon stays upright. Animation is linear and infinite. Default duration is 20s per full revolution; speed divides duration (inner demo speed=2, so 10s) and reverse sets animation-direction:reverse. Each ring distributes children evenly by index; optional SVG path draws a centered circle at the same radius. There are no click/hover/drag/keyboard/touch behaviors, pause controls, entrance animation, or reduced-motion rule. `delay` and `iconSize` appear in the props interface but are not destructured or used; they fall through to each wrapper as DOM attributes. `speed=0` yields an infinite calculated duration, and negative speed produces an invalid negative duration.',
 variantComparison:'One exported OrbitingCircleIcons primitive and a fixed two-ring demo. Props: children, reverse, duration=20, radius=160, path=true, speed=1, className, plus HTML div attributes. A `delay?: number` and `iconSize?: number` are declared but have no animation/layout effect. Demo outer ring has four icons at radius160/default duration; inner ring has four at radius100, reverse=true, speed2. No alternative flavor or responsive source branch.',
 propsAndDefaults:'OrbitingCircleIcons accepts children, reverse, duration (20 seconds), radius (160px), path (true), speed (1), className, and forwarded div attributes. Position angle is evenly spaced based on React.Children.count. Demo uses four Sun/Earth/Star/Moon icons on each ring. `delay` and `iconSize` are declared but not implemented; `iconSize` CSS variable therefore remains fallback 30px, while demo child padding plus 24px icon makes the visible wrapper 40px.',
 dependenciesAndAssets:'lucide-react Sun, Moon, Star, Earth; local cn utility. Component imports its co-located orbiting-circles.css defining keyframes/class. No image asset or animation library. Manifest records TSX and CSS hashes/URLs; registry dependency declares lucide-react.',
 limitations:'Motion runs forever with no pause or reduced-motion handling. Radius is not clamped to host dimensions; the 320px outer diameter can clip in a narrower host, and the example has no responsive sizing branch. `delay` and `iconSize` are dead props that pass through to every orbit wrapper as DOM attributes; HTML attributes spread onto each repeated wrapper can duplicate IDs or repeat handlers. `speed` has no positive/nonzero validation. At zero children angle division is avoided only because no child renders. Demo icon divs have aria-labels but are not interactive controls; labels may be announced without meaningful action. The orbit motif can imply a real connected ecosystem, so sample icons should not be reused as claims about Flozio integrations.',
 flozioFit:'conditional',
 fitRationale:'Could visualize a verified set of Flozio integrations or related entities if that capability and actual destinations exist. Without a truthful set of connected services, the perpetual orbit is decorative and risks implying unshipped integrations; it is not a current homepage recommendation.',
 tags:['concentric-orbit-animation','counter-rotating-icons','infinite-linear-css-motion','speed-duration-control','reverse-direction','optional-orbit-path','dead-delay-prop','dead-icon-size-prop','no-pause-or-reduced-motion','conditional-integration-visual'],
 evidence:`Read the complete TSX and co-located CSS. Traced CSS keyframe math for rotation/translation/counter-rotation, infinite linear duration, reverse direction, child-angle distribution, optional SVG path, duration/speed calculation, all declared props, forwarded attributes, and both demo rings. Compared published implementation and CSS: one primitive/demo flavor, no alternate implementation. Source files and hashes/URLs are in the manifest. Source-inferred, not live-verified. Pinned MIT commit ${c.sourceRevision}.`
})
const i=c.components.findIndex(y=>y.id===x.id)
c.counts.reviewedRegistryRecords=c.components.filter(y=>y.sourceReviewed).length
c.counts.reviewedSourceFiles=c.components.filter(y=>y.sourceReviewed).reduce((s,y)=>s+y.files.length,0)
c.counts.sourceReviewed=c.counts.reviewedRegistryRecords
c.counts.liveVerified=0
c.reviewCursor={nextComponent:c.components[i+1]?.id??null,nextSourceFile:c.components[i+1]?.files[0]?.path??null,nextIndex:i+1}
c.scope.sourceReviewed=c.counts.reviewedRegistryRecords
c.scope.liveVerified=0
fs.writeFileSync(p,JSON.stringify(c,null,2)+'\n')
const rp='component-research/shadcnspace/README.md'
let r=fs.readFileSync(rp,'utf8')
r=r.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/,`Source-reviewed: ${c.counts.reviewedRegistryRecords}/504; source files reviewed: ${c.counts.reviewedSourceFiles}/667; live-verified: 0; next cursor: \`${c.reviewCursor.nextComponent}\``)
r=r.replace(/Research is in progress[\s\S]*$/,`Research is in progress, not complete. ${c.counts.reviewedRegistryRecords} registry records have direct source notes; continue from \`${c.reviewCursor.nextComponent}\`. Source-review and live-verification counts remain distinct. Reconcile the official site inventory/free-Pro boundary and compare any alternate published flavor before claiming completion.\n`)
fs.writeFileSync(rp,r)
const sp='component-research/shadcnspace/source-reviews.md'
let s=fs.readFileSync(sp,'utf8').replace(/\n## orbiting-circles[^\n]*[\s\S]*?(?=\n## |$)/g,'')
s+=`\n## orbiting-circles — ${x.title}\n\n${x.appearance}\n\n${x.motionAndInteraction}\n\n${x.variantComparison}\n\n**Props/defaults:** ${x.propsAndDefaults}\n\n**Dependencies/assets:** ${x.dependenciesAndAssets}\n\n**Limitations:** ${x.limitations}\n\n**Flozio fit (${x.flozioFit}):** ${x.fitRationale}\n\n**Tags:** ${x.tags.join(', ')}\n\n${x.evidence}\n`
fs.writeFileSync(sp,s)
console.log(JSON.stringify({reviewed:c.counts.reviewedRegistryRecords,sourceFilesReviewed:c.counts.reviewedSourceFiles,nextComponent:c.reviewCursor.nextComponent,nextSourceFile:c.reviewCursor.nextSourceFile}))
