import fs from 'node:fs'
const p='component-research/shadcnspace/catalog.json',c=JSON.parse(fs.readFileSync(p,'utf8'))
const shared='Uses the local Avatar Root/Image/Fallback wrappers over @base-ui/react/avatar, pinned as @base-ui/react 1.5.0 in pnpm-lock.yaml. The package implementation is not installed in this isolated checkout, so the exact image-load/fallback lifecycle is delegated to that external primitive and not directly source-traced. Local root defaults to 32px, with sm24/lg40 options; image fills/crops a circle, fallback centers text, and root adds a subtle border overlay.'
const entries={
 'avatar-01':{
  appearance:'One default 32px circular avatar centered in a small horizontal wrapper. It loads a remote profile image and supplies a muted CN initials fallback if the image is unavailable.',
  motionAndInteraction:`${shared} No authored state, motion, click, hover, keyboard or touch behavior. Image/fallback switching is primitive-owned and its package source is unavailable locally.`,
  variantComparison:'Minimal single image avatar. Sibling 02 overlaps a group and a manual +4 avatar; 03 overlays a verified icon; 04 adds a teal ring and check; 05 adds a numeric count; 06 renders fallback only; 07 is a selectable semantic button; 08 is a configurable overlapping stack with overflow count.',
  propsAndDefaults:'No props. Fixed image URL user-1.jpg, alt “user”, fallback CN. Avatar primitive default size32.',
  dependenciesAndAssets:'Local Avatar/AvatarImage/AvatarFallback wrappers, Base UI avatar primitive, remote user-1.jpg profile. Registry lists avatar. No other external package.',
  limitations:'Alt text “user” is generic, not a person identity. CN is sample fallback. No interactive affordance or status context; do not infer the person’s identity from remote sample imagery. Fallback timing/behavior depends on external primitive source not present in checkout.',
  flozioFit:'conditional',fitRationale:'Could display a real, consented user profile in an actual account/workspace surface. Not a marketing visual unless the identity is approved and meaningful.',
  tags:['single-circular-avatar','remote-profile-image','initials-fallback','generic-alt-text','base-ui-avatar-source-gap','static-no-motion'],
  evidence:'Read the complete Avatar 01 example and shared local Avatar wrapper. Traced fixed image/alt/fallback and primitive sizing/border classes; package source is absent, so image fallback lifecycle is not claimed. Compared all eight avatar entries. Source hashes/pinned URLs are in the manifest. Source-inferred, not live-verified.'
 },
 'avatar-02':{
  appearance:'Three overlapping 32px circular profile images with 2px background-colored rings, followed by a fourth matching avatar containing “+4”. Horizontal negative spacing creates a compact group.',
  motionAndInteraction:`${shared} Four static avatars; no interaction or motion. The +4 marker is hard-coded display text in an Avatar fallback, not a computed overflow component.`,
  variantComparison:'Static manually assembled overlap with three images and a fixed +4 marker, unlike 08 which computes visible slice/count through props. 01 is a single avatar; 03/04/05 overlay badges; 06 is fallback-only; 07 is selectable.',
  propsAndDefaults:'No props. Fixed first three profile URLs and fallback initials CN/LR/ER; fourth Avatar has no image and fallback +4. Avatar root default size32; group uses -space-x-2 and ring-2.',
  dependenciesAndAssets:'Local Avatar family; three remote profile JPGs; CSS utility overlap/rings. Registry lists avatar.',
  limitations:'The +4 does not derive from a member list and can contradict actual group size. Generic alt “user” repeats across three people; fallback initials are sample. No group labeling, links, or member actions. External primitive fallback behavior is not locally available.',
  flozioFit:'conditional',fitRationale:'Could summarize actual workspace participants when the avatar list and overflow count are data-driven, with group context and accessible member access. Fixed +4 is not suitable for real user counts.',
  tags:['overlapping-avatar-group','three-profile-images','manual-plus-four-marker','background-ring-separation','static-sample-users','no-group-label'],
  evidence:'Read full Avatar 02 example and shared Avatar/AvatarGroup wrappers. Traced fixed image/fallback sequence, negative spacing, ring styling and manual +4 fallback. Compared it with configurable AvatarStack 08 and other badge/selectable variants. Source hashes/pinned URLs recorded. Source-inferred, not live-verified.'
 },
 'avatar-03':{
  appearance:'A centered circular profile image with a small blue Verified icon overlaid at the lower-right in a 12px background-colored badge holder.',
  motionAndInteraction:`${shared} Static badge overlay; no state or motion. The blue verified glyph is not connected to a verification prop or status source.`,
  variantComparison:'Adds only a verified-looking lower-right overlay to one avatar. 04 uses an outer teal ring/check badge; 05 shows a top-right count; 07 makes avatar selection interactive; 08 stacks participants.',
  propsAndDefaults:'No props. Fixed user-3.jpg, alt “user”, fallback SS and lucide VerifiedIcon; badge is positioned -1px right/bottom and has size12.',
  dependenciesAndAssets:'Local Avatar wrappers; lucide-react VerifiedIcon; remote user-3.jpg. Registry lists avatar and lucide-react.',
  limitations:'The verification mark has no backing state, identity, authority or accessible text; using it can falsely imply an account is verified. Generic alt and fixed sample image. Fallback lifecycle comes from external Base UI source unavailable locally.',
  flozioFit:'reject',fitRationale:'A verification badge must reflect a real, defined verification state. The sample has none and should not be used to imply user trust or identity on Flozio.',
  tags:['avatar-verification-badge','blue-verified-mark','static-overlay','unsupported-verification-claim','no-state-prop','reject-without-real-verification'],
  evidence:'Read complete Avatar 03 source and shared Avatar wrapper. Traced static VerifiedIcon overlay geometry and fixed profile/fallback; found no verification state or accessible status label. Compared sibling badge treatments. Source hashes/pinned URLs recorded. Source-inferred, not live-verified.'
 },
 'avatar-04':{
  appearance:'A circular 32px profile image surrounded by a teal two-pixel ring with a two-pixel ring offset; a smaller solid teal check badge overlaps the lower-right edge.',
  motionAndInteraction:`${shared} Static ring and check overlay; no state, motion, or interaction. Check is decorative styling and does not read verification/selection state.`,
  variantComparison:'Uses an outer ring plus lower-right check, compared with 03’s separate blue Verified glyph, 05’s count, 02/08 group layouts and 07 selectable button.',
  propsAndDefaults:'No props. Fixed user-2.jpg with generic alt “border avatar”, fallback HR; ring teal-600/dark teal-400; check badge size16.',
  dependenciesAndAssets:'Local Avatar wrappers; lucide-react CheckIcon; remote user-2.jpg. Registry lists avatar and lucide-react.',
  limitations:'Check badge has no semantic status and may be mistaken for verified or selected. Alt “border avatar” describes styling rather than the person; fallback HR is sample. External Base UI image fallback source is unavailable.',
  flozioFit:'conditional',fitRationale:'Ring/check treatment could indicate a real selected or verified account only after the product defines which state it means and exposes that state accessibly. As written, the meaning is ambiguous.',
  tags:['ringed-avatar','teal-check-overlay','ambiguous-status-mark','static-profile-sample','generic-alt-text','no-motion'],
  evidence:'Read complete Avatar 04 source and shared wrapper. Traced ring/offset colors, badge positioning, icon, image/fallback and absence of status props. Compared with verified and counter overlays. Source hashes/pinned URLs recorded. Source-inferred, not live-verified.'
 },
 'avatar-05':{
  appearance:'A centered circular profile image with a small red circular “5” count badge offset above/right. Badge has a two-pixel background border for separation.',
  motionAndInteraction:`${shared} Static numeric badge, no animation, click path, or update mechanism.`,
  variantComparison:'Adds a fixed count badge to one avatar; distinct from 03 verified glyph, 04 check/ring, 02 manual group count, and 08 data-derived overflow count.',
  propsAndDefaults:'No props. Fixed user-6.jpg, alt “user”, fallback HB, red count badge text 5 with size20 and top/right -2.',
  dependenciesAndAssets:'Local Avatar wrappers and remote user-6.jpg. Registry lists avatar. No icon package.',
  limitations:'Count is hard-coded and has no meaning or accessible label/context; do not interpret it as unread notifications or members. Generic alt and sample fallback. No data update. External primitive fallback source unavailable.',
  flozioFit:'conditional',fitRationale:'Could indicate a real notification or task count only if the product defines the count, labels it accessibly, and updates it from truthful state. Current sample does not specify what 5 counts.',
  tags:['avatar-count-badge','fixed-five-count','unlabeled-number','static-profile-sample','no-motion','ambiguous-count-semantics'],
  evidence:'Read complete Avatar 05 source and shared wrapper. Traced fixed count, placement, border, profile and fallback; no count prop/state or semantic label exists. Compared the group counter and other overlays. Source hashes/pinned URLs recorded. Source-inferred, not live-verified.'
 },
 'avatar-06':{
  appearance:'One 32px circular fallback-only avatar with pale blue fill and blue “WP” initials; no image request.',
  motionAndInteraction:`${shared} Static, no image, state, motion, or interaction.`,
  variantComparison:'Only fallback treatment: explicitly omits AvatarImage. Other variants use remote images, badges, stacks or selectable button; their fallback text is used by the shared Avatar primitive when images are omitted or unavailable.',
  propsAndDefaults:'No props. Fallback initials WP and bg-blue-200/text-blue-500; Avatar root default size32.',
  dependenciesAndAssets:'Local Avatar and AvatarFallback wrappers over Base UI avatar. No external image or icon. Registry lists avatar.',
  limitations:'WP is fixed sample content, not generated from user data. No label or context around the initials. Any image-load fallback behavior of the shared primitive is not source-inspected in this checkout.',
  flozioFit:'candidate',fitRationale:'A initials-only fallback is useful in real user/group interfaces when no profile image is available; derive initials from the actual display name and retain a meaningful accessible name at the interactive host.',
  tags:['initials-only-avatar','no-image-asset','colored-fallback','static','fallback-pattern'],
  evidence:'Read full Avatar 06 example and shared Avatar/Fallback wrapper. Confirmed no AvatarImage is rendered and WP is hard-coded. Compared with image-backed examples. Base UI dependency implementation is absent locally. Source hashes/pinned URLs recorded. Source-inferred, not live-verified.'
 },
 'avatar-07':{
  appearance:'A selectable 48px circular avatar centered over a truncated first-name label. Unselected state dims/grays the image; optional plus badge overlaps the lower-right. Selected fallback gets a primary-tinted surface; focus-visible adds a ring.',
  motionAndInteraction:'A real button (`type=button`) exposes aria-label=name and aria-pressed=isSelected, with Motion hover scale1.05 and press scale.95 using spring stiffness400/damping25. Clicking is wired only in the demo to toggle local selection. Unselected avatar opacity is .5, hover .75, image grayscale; selection changes name/fallback colors and hides the optional badge. No reduced-motion branch. User-provided button props are forwarded after the authored props and can override handlers/attributes.',
  variantComparison:'Only interactive selection variant. `SelectableAvatar` accepts name, optional src, isSelected=false, optional badge plus motion-button props/ref; demo controls selection internally. Other seven variants are static presence/count/fallback/stack displays.',
  propsAndDefaults:'name required; src optional; isSelected defaults false; badge optional ReactNode; forwards HTMLMotionProps<button>. Initials derive from first letters of first two trimmed name tokens, uppercase. Label displays first token. Demo Daniel Park with Albert image, plus badge and local click toggle.',
  dependenciesAndAssets:'motion/react motion.button; local Avatar family and cn; lucide-react Plus; remote albert.webp demo. Uses native button semantics. Registry lists avatar, motion and lucide-react.',
  limitations:'Demo state is local and does not represent persisted member selection. Badge is hidden when selected and its meaning is caller-defined. No reduced-motion branch. Image alt repeats aria-label name, potentially redundant depending on primitive semantics; exact Base UI avatar behavior is not installed locally. Name label is first-name-only and visually truncated to max-w-15.',
  flozioFit:'candidate',fitRationale:'Could select a real teammate, assignee, or workspace member in an existing Flozio workflow; it already exposes button semantics and pressed state. Wire selected state to the actual workflow and preserve the full identity for assistive technology.',
  tags:['selectable-avatar-button','aria-pressed','keyboard-button-semantics','hover-tap-spring','selected-unselected-styling','optional-badge','derived-initials','no-reduced-motion'],
  evidence:'Read full Avatar 07 SelectableAvatar and demo plus shared Avatar wrapper. Traced initials function, forwarded props, semantic button/aria attributes, local click state, image/fallback, selected/badge styles, focus ring and Motion transforms/spring. Compared static variants and configurable stack. Source hashes/pinned URLs recorded. Source-inferred, not live-verified.'
 },
 'avatar-08':{
  appearance:'A compact participant stack of up to three overlapping circular avatars inside a bordered pill, followed by “Loved by 30K+ developers.” A computed +N circle represents avatars beyond the visible max. Each visible avatar lifts 2px on hover.',
  motionAndInteraction:'AvatarStack itself has no click/selection behavior. Each avatar uses CSS transition-transform and hover translateY(-2px). Props accept avatars, max=4 and className; `visible=avatars.slice(0,max)`, `overflow=avatars.length-max`, and count appears only if overflow>0. Demo passes six items/max3, so displays three images and +3. No reduced-motion branch.',
  variantComparison:'Configurable stack/count utility plus a fixed demo proof pill. Compared with 02’s manually authored three images/+4 avatar; this computes the overflow counter from input. Other siblings provide single avatar, badge, fallback or selectable states.',
  propsAndDefaults:'AvatarStack requires avatars[{name,src?,fallback?}], max defaults4, className optional. Initials derive from first letters of first two trimmed name tokens when fallback is absent. Demo has six fixed avatars, max3, then text with claim “Loved by 30K+ developers.”',
  dependenciesAndAssets:'Local Avatar/AvatarImage/AvatarFallback/AvatarGroup/AvatarGroupCount wrappers, cn utility, six remote sample profile URLs. No external icon/animation package. Registry lists avatar.',
  limitations:'The “Loved by 30K+ developers” statement is unverified social proof and must not be reused. Negative/fractional max values are not validated and can make slice/overflow semantics misleading; max greater than length simply shows all without a counter. Avatar hover lift is decorative and the group has no accessible group label or member action. External Base UI image/fallback implementation unavailable locally.',
  flozioFit:'conditional',fitRationale:'The configurable overlap/count pattern could summarize real workspace participants when backed by a live member list; remove the unsupported 30K+ claim and provide group context/navigation if users need to inspect members.',
  tags:['configurable-avatar-stack','computed-overflow-count','negative-space-overlap','hover-lift','derived-initials','unverified-30k-social-proof','max-validation-edge-case','no-member-action'],
  evidence:'Read full Avatar 08 props, initials helper, visible slice/count arithmetic, demo data/claim, and shared AvatarGroup wrappers. Traced hover transform and list limits. Compared with the fixed +4 example and other variants. Source hashes/pinned URLs recorded. Source-inferred, not live-verified.'
 }
}
for(const [id,d] of Object.entries(entries)){const x=c.components.find(y=>y.id===id);if(!x)throw Error(`${id} missing`);Object.assign(x,d,{reviewStatus:'source-reviewed',sourceStatus:'source-reviewed',sourceReviewed:true})}
const last=c.components.findIndex(x=>x.id==='avatar-08');c.counts.reviewedRegistryRecords=c.components.filter(x=>x.sourceReviewed).length;c.counts.reviewedSourceFiles=c.components.filter(x=>x.sourceReviewed).reduce((s,x)=>s+x.files.length,0);c.counts.sourceReviewed=c.counts.reviewedRegistryRecords;c.counts.liveVerified=0;c.reviewCursor={nextComponent:c.components[last+1]?.id??null,nextSourceFile:c.components[last+1]?.files[0]?.path??null,nextIndex:last+1};c.scope.sourceReviewed=c.counts.reviewedRegistryRecords;c.scope.liveVerified=0;fs.writeFileSync(p,JSON.stringify(c,null,2)+'\n')
const rp='component-research/shadcnspace/README.md';let r=fs.readFileSync(rp,'utf8');r=r.replace(/Source-reviewed: \d+\/504; source files reviewed: \d+\/667; live-verified: 0; next cursor: `[^`]+`/,`Source-reviewed: ${c.counts.reviewedRegistryRecords}/504; source files reviewed: ${c.counts.reviewedSourceFiles}/667; live-verified: 0; next cursor: \`${c.reviewCursor.nextComponent}\``).replace(/Research is in progress[\s\S]*$/,`Research is in progress, not complete. ${c.counts.reviewedRegistryRecords} registry records have direct source notes; continue from \`${c.reviewCursor.nextComponent}\`. Source-review and live-verification counts remain distinct. Reconcile the official site inventory/free-Pro boundary and compare any alternate published flavor before claiming completion.\n`);fs.writeFileSync(rp,r)
const sp='component-research/shadcnspace/source-reviews.md';let s=fs.readFileSync(sp,'utf8');for(const id of Object.keys(entries))s=s.replace(new RegExp(`\\n## ${id}[^\\n]*[\\s\\S]*?(?=\\n## |$)`,'g'),'');for(const [id,d] of Object.entries(entries)){const x=c.components.find(y=>y.id===id);s+=`\n## ${id} — ${x.title}\n\n${d.appearance}\n\n${d.motionAndInteraction}\n\n${d.variantComparison}\n\n**Props/defaults:** ${d.propsAndDefaults}\n\n**Dependencies/assets:** ${d.dependenciesAndAssets}\n\n**Limitations:** ${d.limitations}\n\n**Flozio fit (${d.flozioFit}):** ${d.fitRationale}\n\n**Tags:** ${d.tags.join(', ')}\n\n${d.evidence} Pinned MIT commit ${c.sourceRevision}.\n`};fs.writeFileSync(sp,s)
console.log(JSON.stringify({reviewed:c.counts.reviewedRegistryRecords,sourceFilesReviewed:c.counts.reviewedSourceFiles,nextComponent:c.reviewCursor.nextComponent,nextSourceFile:c.reviewCursor.nextSourceFile}))
