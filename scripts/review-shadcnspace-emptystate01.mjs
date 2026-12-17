import fs from 'node:fs'
const p='component-research/shadcnspace/catalog.json'
const c=JSON.parse(fs.readFileSync(p,'utf8'))
const x=c.components.find(y=>y.id==='empty-state-01')
if(!x) throw Error('empty-state-01 missing')
Object.assign(x,{
 reviewStatus:'source-reviewed', sourceStatus:'source-reviewed', sourceReviewed:true,
 appearance:'A centered compact empty-state card, max width about 335px, with rounded border/shadow. It stacks a blue-tinted folder icon tile, “No Projects yet” heading, centered explanatory sentence, and primary “Create project” button with plus icon. The outer wrapper adds generous vertical padding and responsive card space.',
 motionAndInteraction:'When 20% of the wrapper enters view, once per mount, children reveal in a stagger: child delay 50ms, then 100ms between icon, heading/description, and CTA; each fades from opacity 0/y12 to rest over 500ms with cubic-bezier [0.16,1,0.3,1]. CTA wrapper scales to 1.03 on hover and .97 on press over 200ms. Button calls optional onClick; the default has no callback, so it is visually actionable but inert. No reduced-motion branch.',
 variantComparison:'One responsive card composition with optional icon/title/description/primaryAction props. primaryAction can be null to remove the button; icon and action icon accept ReactNode. No alternate layout, framework, or styling flavor is published.',
 propsAndDefaults:'EmptyStateProps: icon defaults FolderOpen; title “No Projects yet”; description “Get started by creating your first project”; primaryAction defaults {label:“Create project”, icon:Plus}. Action includes optional onClick. The component itself supplies no project state or creation workflow.',
 dependenciesAndAssets:'motion/react motion/useInView/Variants; local Button and Empty family primitives; lucide-react FolderOpen and Plus; ReactNode. Registry lists button, empty, motion and lucide-react.',
 limitations:'The default CTA has no action, and no project creation state, navigation, or empty-data check is included. Consumers must wire a truthful action and choose copy that matches the host. Icon/action are visual configuration only; no additional semantic announcements or reduced-motion path. The component has no props for loading/error state or alternate secondary action.',
 flozioFit:'candidate',
 fitRationale:'A real Flozio workspace list with no user-created items could use this pattern to explain the empty state and link to an actual first action. Only use after that workspace/action exists; do not imply project creation is a current homepage feature.',
 tags:['empty-state-card','folder-icon','single-primary-action','in-view-stagger','fade-up-motion','press-scale','optional-action-callback','default-inert-cta','workspace-empty-state','no-reduced-motion'],
 evidence:`Read the page wrapper and complete EmptyState source. Traced all defaults/optional props, Empty primitive structure, once-only 20% in-view trigger, child stagger and easing/duration, CTA hover/tap scaling and optional callback. Compared all published source files: one responsive card flavor. Source hashes/URLs are in the manifest. Source-inferred, not live-verified. Pinned MIT commit ${c.sourceRevision}.`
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
let s=fs.readFileSync(sp,'utf8').replace(/\n## empty-state-01[^\n]*[\s\S]*?(?=\n## |$)/g,'')
s+=`\n## empty-state-01 — ${x.title}\n\n${x.appearance}\n\n${x.motionAndInteraction}\n\n${x.variantComparison}\n\n**Props/defaults:** ${x.propsAndDefaults}\n\n**Dependencies/assets:** ${x.dependenciesAndAssets}\n\n**Limitations:** ${x.limitations}\n\n**Flozio fit (${x.flozioFit}):** ${x.fitRationale}\n\n**Tags:** ${x.tags.join(', ')}\n\n${x.evidence}\n`
fs.writeFileSync(sp,s)
console.log(JSON.stringify({reviewed:c.counts.reviewedRegistryRecords,sourceFilesReviewed:c.counts.reviewedSourceFiles,nextComponent:c.reviewCursor.nextComponent,nextSourceFile:c.reviewCursor.nextSourceFile}))
