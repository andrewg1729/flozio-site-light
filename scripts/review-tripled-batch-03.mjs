import fs from 'node:fs'
const d='component-research/tripled',p=`${d}/catalog.json`,c=JSON.parse(fs.readFileSync(p,'utf8'))
const reviews={
'ai-chat-interface-shadcnui':{
appearance:'Wide frosted rounded prompt composer with field heading/helper text, auto-growing textarea, four icon-trigger menus, model selector and Send button. Focus adds a deep shadow; each dropdown is a 14rem dark/glassy list with action icons.',
motionAndInteraction:'Section fades/rises 20px over .5s unless reduced motion is preferred (the only globally gated motion). Dropdowns mount/unmount with .18s fade and 8px slide. Textarea height is reset to auto then set to scrollHeight per input. Mousedown outside the toolbar closes menus. Menu buttons set activeDropdown; model option changes selectedModel; actions and Send only console.log and close menus. No Escape/arrow-key logic.',
propsAndDefaults:'No props or backend callbacks. Empty internal textarea, selected model defaults GPT 5.0; fixed four model strings and static share/quick/history/magic option lists. Placeholder “Ask AI anything...” and inert Send.',
dependenciesAndAssets:'framer-motion, lucide-react, local shadcn Button/Textarea; React. Metadata registry-dependency list should be checked for the imported UI primitives. No external assets.',
limitations:'This is an illustrative AI workflow, not Flozio functionality; all actions are console logs, model choices are static, and listed model names are vendor demo copy. Reduced motion skips only outer section entrance; dropdown motion remains. Menu/listbox roles lack complete keyboard patterns (no arrow/escape); model popup buttons manually role=option. Outside listener uses mousedown only. Fixed id chat-input can collide if duplicated.',
flozioFit:'reject',fitRationale:'Do not transplant as a Flozio AI feature; only reuse the general prompt-composer layout if a real Flozio workflow and actual action semantics are later defined.',
tags:['chat-composer','frosted-panel','autosize-textarea','dropdown-menus','model-picker','inert-actions','reject-ai-claim'],
evidence:'Read full pinned AIChatInterface source and registry item; traced state, event handlers, focus behavior, reduced-motion gate and actual action effects.'},
'animated-tooltip-shadcnui':{
appearance:'A centered “Hover me” info button opens a 12rem bordered card above it, centered with a rotated-square arrow. The panel is muted-card text with shadow.',
motionAndInteraction:'Only onMouseEnter/onMouseLeave opens/closes; trigger scales 1.05 on hover and .95 on tap. Tooltip enters/exits over .2s with .1s delay, fading, rising 10px and scaling .95↔1. No keyboard/focus/touch-open or reduced-motion path.',
propsAndDefaults:'No props; fixed label and explanatory demo sentence; local isVisible state.',
dependenciesAndAssets:'framer-motion, lucide Info icon and React useState; CSS variables/Tailwind. No external media.',
limitations:'Hover-only state is not exposed to keyboard or touch; no aria-describedby/tooltip role or focus handling. Fixed generic copy and centered 12rem panel; no viewport collision logic or reduced motion.',
flozioFit:'reject',fitRationale:'Do not use this implementation for essential help; prefer an accessible tooltip primitive or disclosure supporting focus, touch and correct semantics.',
tags:['tooltip','hover-only','fade-rise-scale','arrow','12rem-card','accessibility-limit','reject'],
evidence:'Read pinned AnimatedTooltip source and registry payload; traced only mouse event handlers and exact transition.'},
'avatar-group-shadcnui':{
appearance:'Five overlapping 44px colored circles with user glyphs, subtle ambient blurred glows and a bordered “+5 collaborators” chip. Hovering an avatar shows a floating name/handle card.',
motionAndInteraction:'Normal entry begins opacity0, x=-12×index, scale .85; each springs to rest after .08s×index (stiffness320,damping24,mass.7). Hover enlarges to 1.18/z-index10; tooltip fades/rises/deblurs over .25s. Reduced-motion sets entry static, hover scale1.08 and zero durations, but tooltip remains gated on hover and its initial/whileHover variants still animate to opacity1/y0/blur0 with duration0.3 (branch values identical).',
propsAndDefaults:'No props. Five hard-coded fictional names/handles/colors; IDs 1–5; useId generates section label/description IDs. Shows +5 regardless of people count because data is fixed.',
dependenciesAndAssets:'framer-motion/useReducedMotion, React useId/useMemo, lucide User, Tailwind theme colors. No photo assets.',
limitations:'Not data-driven; collaborator labels are demo people. aria-label sits on a non-semantic div; list items themselves are not interactive/focusable, so hover card is inaccessible by keyboard/touch. No visible section label despite aria-labelledby referencing a missing `${groupId}-label` node. Reduced-motion code has redundant identical hover branches.',
flozioFit:'conditional',fitRationale:'The overlap-plus-count motif can summarize real project collaborators, but wire truthful data, add accessible identity names and reveal details on focus/tap as well as hover.',
tags:['avatar-group','overlap','collaborators','spring-stagger','hover-tooltip','reduced-motion-partial','hard-coded-data'],
evidence:'Read full pinned AvatarGroup source and registry payload; traced five-entry dataset, hover tooltip, IDs and both reduced-motion configs.'},
'animated-sidebar-shadcnui':{
appearance:'Menu icon opens a fixed 16rem dark left drawer, dimming the screen with black 50% overlay. Heading and four Dashboard/Team/Documents/Settings rows slide/fade in; close icon rotates on hover.',
motionAndInteraction:'Trigger click opens; overlay and X close. Overlay opacity fades; drawer slides from x=-100% with spring damping30/stiffness300. Heading enters from x=-20 after .1s; items enter from x=-20 with .1s + .05s×index. Buttons scale on tap; nav rows shift x=4 on hover. No reduced-motion path.',
propsAndDefaults:'No props; local open state, fixed menu item labels/icons. Menu item buttons have no handlers/action.',
dependenciesAndAssets:'framer-motion, lucide icons, React useState, Tailwind/theme. No external assets.',
limitations:'Menu rows are inert. No aria-label/expanded/dialog semantics, Escape, focus management/return, scroll lock, keyboard nav or reduced motion. Fixed drawer/overlay lacks responsive width and dialog title relationship.',
flozioFit:'conditional',fitRationale:'Could frame real compact project navigation after implementing actual destinations, dialog accessibility, Escape/focus handling, reduced motion and narrow-screen dimensions.',
tags:['sidebar','left-drawer','overlay','spring-slide','staggered-links','inert-actions','accessibility-limit'],
evidence:'Read pinned AnimatedSidebar source and registry payload; traced open/close events, Motion variants, fixed width and absent item actions.'},
'animated-tabs-shadcnui':{
appearance:'Centered 400px three-tab Account/Password/Settings strip. A rounded card-colored 8-unit indicator slides beneath the selected trigger; active panel fades/rises 10px inside a bordered rounded surface.',
motionAndInteraction:'State defaults Account; selecting a Radix/shadcn TabsTrigger updates active value and indicator x=tabIndex×133.33 over a spring (stiffness300,damping30). Panel enters over .3s. No reduced-motion branch. Keyboard behavior is delegated to Tabs primitive.',
propsAndDefaults:'No public props; fixed three labels and placeholder “settings content goes here”; active tab local state. Indicator hard-codes each width=133.33 and x increments.',
dependenciesAndAssets:'framer-motion, React state, local shadcn Tabs primitive; Tailwind/CSS variables. Registry item dependencies include imported source needs.',
limitations:'Fixed 400px width can overflow narrow hosts; indicator assumes exact one-third widths and can desync if labels/layout change. Demo content is placeholder, not functioning settings. No reduced-motion branch.',
flozioFit:'candidate',fitRationale:'Use for a small set of mutually exclusive real project-detail views; make width responsive and keep indicator geometry tied to actual tab layout.',
tags:['tabs','three-tabs','sliding-indicator','spring','fade-rise-panel','fixed-width'],
evidence:'Read pinned AnimatedTabs source and item metadata; traced controlled primitive state and hard-coded indicator coordinates.'}
}
for(const [id,n] of Object.entries(reviews)){const x=c.components.find(y=>y.id===id);if(!x)throw Error(`Missing ${id}`);Object.assign(x,n,{reviewStatus:'source-reviewed',sourceStatus:'source-reviewed'});for(const f of x.files)f.sourceReviewed=true}
c.counts.reviewedRegistryRecords=c.components.filter(x=>x.reviewStatus==='source-reviewed').length;c.counts.reviewedFlavors=c.components.filter(x=>x.reviewStatus==='source-reviewed').length;c.reviewCursor.nextComponent=c.components.find(x=>x.reviewStatus!=='source-reviewed')?.id??null;fs.writeFileSync(p,JSON.stringify(c,null,2)+'\n')
let s=fs.readFileSync(`${d}/source-reviews.md`,'utf8').split('\n').map(l=>Object.hasOwn(reviews,l.match(/^- \[ \] ([^ ]+)/)?.[1])?l.replace('[ ]','[x]'):l)
const blocks=Object.entries(reviews).map(([id,n])=>`## ${id}\n\n${n.appearance}\n\n${n.motionAndInteraction}\n\n**Props/defaults.** ${n.propsAndDefaults}\n\n**Dependencies/assets.** ${n.dependenciesAndAssets}\n\n**Limitations.** ${n.limitations}\n\n**Flozio fit (${n.flozioFit}).** ${n.fitRationale}\n\n**Tags.** ${n.tags.join(', ')}\n\n**Evidence.** ${n.evidence}\n`).join('\n')
fs.writeFileSync(`${d}/source-reviews.md`,`${s.join('\n')}\n\n${blocks}`)
const readme=fs.readFileSync(`${d}/README.md`,'utf8').replace(/Source-reviewed: \d+\/\d+; live-verified: 0; cursor: .*\./,`Source-reviewed: ${c.counts.reviewedRegistryRecords}/${c.components.length}; live-verified: 0; cursor: ${c.reviewCursor.nextComponent}.`);fs.writeFileSync(`${d}/README.md`,readme)
const todo=fs.readFileSync('TODO.md','utf8').replace(/Source-reviewed \d+\/282, live-verified 0; cursor: .*?\./,`Source-reviewed ${c.counts.reviewedRegistryRecords}/282, live-verified 0; cursor: ${c.reviewCursor.nextComponent}.`);fs.writeFileSync('TODO.md',todo)
console.log(JSON.stringify({reviewed:c.counts.reviewedRegistryRecords,total:c.components.length,cursor:c.reviewCursor.nextComponent,ids:Object.keys(reviews)}))
