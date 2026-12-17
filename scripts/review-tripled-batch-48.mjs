import fs from 'node:fs'

const dir = 'component-research/tripled'
const catalogPath = `${dir}/catalog.json`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const reviews = {
  'social-login-button-baseui': {
    appearance: 'Wide 48px-high branded provider button with provider icon and configurable label; GitHub, Google, X, Vercel and LinkedIn treatments. Optional animation: paired label/icon slide, 1.02 scale, blurred glow, diagonal shine, or none.',
    motionAndInteraction: 'Actual Base UI button receives native props/type=button; no authentication is performed by the component. Slide moves icon/label oppositely by 4px on hover; scale adds hover 1.02; glow fades to opacity .4/blur; shine sweeps across over 1s. CSS motion-safe guards slide/scale/active/shine but glow transition remains. `animation` is a single exclusive mode, default none.',
    propsAndDefaults: 'Requires provider union github|google|x|vercel|linkedin; animation defaults none; optional children override provider label; className and Base UI button props pass through. Labels: “Verify with Github”, “Continue with Google”, “Sign in with X”, “Continue with Vercel”, “Connect with LinkedIn”. Does not initiate OAuth.',
    dependenciesAndAssets: '@base-ui/react/button; @uitripled/utils cn; lucide Chrome/Github/Linkedin/Triangle/Twitter; Tailwind motion-safe and provider-specific light/dark classes.',
    limitations: 'Presentation only; caller must supply a real auth handler/provider flow. GitHub label says “Verify” while others say Continue/Sign in/Connect. X uses Twitter icon. Invalid provider at runtime breaks providerConfig lookup. Glow transition lacks motion-safe guard. Width is full below md and min 240px from md.',
    flozioFit: 'conditional',
    fitRationale: 'Useful for a real third-party sign-in flow only if Flozio enables those providers and wires authenticated callbacks. Keep provider branding/label accurate and avoid implying authentication is handled by this component.',
    tags: ['social-provider-button','five-provider-variants','five-exclusive-animation-modes','button-props-forwarded','no-auth-flow','motion-safe-partial'],
    evidence: 'Read full 133-line Base UI source and registry payload. Traced provider map/labels/icons/themes, prop forwarding/type override, animation variants and motion-safe CSS guards.'
  },
  'social-login-button-shadcnui': {
    appearance: 'Same wide provider-branded button and GitHub/Google/X/Vercel/LinkedIn choices, with slide/scale/glow/shine/none modes and optional custom text. Uses local shadcn Button instead of Base UI button.',
    motionAndInteraction: 'Same hover effects and no authentication implementation. Shadcn variant does not include Base UI’s `motion-safe:active:scale-[0.98]`; slide/scale/shine motion-safe guards and glow behavior otherwise match. type="button" fixed before remaining props, so forwarded `type` may override it.',
    propsAndDefaults: 'Same required provider, optional animation default none, children and Button props. Same fixed provider labels; child content overrides. Caller-provided props are spread after type=button and can change type.',
    dependenciesAndAssets: 'Local shadcn Button and cn; lucide provider icons; Tailwind/provider theme classes.',
    limitations: 'Only renders a branded button, not OAuth. Generic provider labels/icons need a real verified flow and provider configuration. No active scale feedback unlike Base UI; final prop spread permits overriding type, including accidental form submission. Glow has no motion-safe guard.',
    flozioFit: 'conditional',
    fitRationale: 'Use only as a visual/provider button when a real matching auth flow exists. Wire action, match current provider naming/brand, and ensure type remains safe in forms.',
    tags: ['social-provider-button','five-provider-variants','five-exclusive-animation-modes','shadcn-button','no-auth-flow','active-scale-differs-from-baseui','motion-safe-partial'],
    evidence: 'Read full 120-line shadcn source and registry record, comparing implementation with Base UI. Confirmed shared provider data/effects and differences in Button primitive, missing active-scale class and prop-spread order.'
  },
  'spotlight-section-shadcnui': {
    appearance: 'Rounded bordered card/container with children over a soft indigo radial spotlight that appears and follows the pointer; defaults to a centered “Spotlight Section” title and mouse-use hint. Spotlight radius/alpha are configurable.',
    motionAndInteraction: 'Mouse move updates local x/y, spring MotionValues (300/30), and active flag; mouse leave fades spotlight opacity over .3s. Gradient uses pointer position relative to container while the gradient layer itself is translated by the same spring values, so spotlight center appears to receive both coordinate offset and layer movement. No touch, keyboard, or reduced-motion path.',
    propsAndDefaults: 'children optional in runtime with fallback content despite required TypeScript property; intensity=.6, size=300. No className or event callbacks. Intensity is interpolated into rgba without range validation.',
    dependenciesAndAssets: 'React useState/MouseEvent; framer-motion motion/useMotionValue/useSpring; CSS radial-gradient; Tailwind/theme tokens.',
    limitations: 'Pointer-only ambient effect; every mouse move updates React state for gradient coordinates. Potential double pointer offset from positioning the gradient and translating its layer together. Intensity outside [0,1] yields invalid/unexpected rgba; no reduced-motion support, no pointer/touch alternative, and fixed padding/layout.',
    flozioFit: 'conditional',
    fitRationale: 'Can add a subtle decorative pointer light to a contained demo card, but do not attach it to meaningful interactions or cover content. Verify/fix gradient coordinate math, clamp intensity, and suppress motion for reduced-motion users.',
    tags: ['pointer-spotlight','radial-gradient','spring-follow-300-30','configurable-intensity-size','pointer-only','possible-double-offset','no-reduced-motion'],
    evidence: 'Read complete 68-line source and registry payload. Traced defaults/fallback, mouse coordinate calculation, both motion values and gradient background positioning, opacity transition, and absence of other input/reduced-motion paths.'
  },
  'stacked-card-carousel-shadcnui': {
    appearance: 'Three overlapping, full-size colored cards in a 24rem-tall max-width-md stage. Cards form a depth stack (back cards scaled down and offset down); hovering one brings it forward, enlarges it, shifts it upward and tilts ±2°, while inner content rises 10px.',
    motionAndInteraction: 'Each card fades in/rises 50px at mount then springs into its z-index/scale/y/rotation pose (300/30); hover start/end sets one global hovered index; inner content springs 400/25. Hover-only; no click, keyboard or touch behavior, and no reduced-motion branch. Any item count is accepted but stack placement formula is tuned for three cards.',
    propsAndDefaults: 'Optional cards array of {id,title,description,color}; defaults to three primary-opacity variants. Repeated ids cause React key collisions; index-based scaling/spacing/rotation are not normalized for large arrays; caller supplies Tailwind color class string.',
    dependenciesAndAssets: 'React useState; framer-motion motion; Tailwind/theme color classes. No image assets.',
    limitations: 'Cards are static noninteractive content despite carousel name and have no next/previous controls or accessible carousel semantics. Effects are hover-only and ignore reduced-motion. With many cards, deep cards may compress/shift beyond the fixed stage. Custom `color` must be a valid CSS/Tailwind class known at build time.',
    flozioFit: 'conditional',
    fitRationale: 'Useful for a compact decorative stack of three preview cards, not for navigable content or a true carousel. If important information must be discoverable, provide non-hover access and explicit controls; account for reduced motion.',
    tags: ['stacked-card-effect','three-card-default','hover-bring-to-front','spring-depth-and-tilt','custom-card-data','not-a-controlled-carousel','hover-only','no-reduced-motion'],
    evidence: 'Read complete 86-line source and registry entry. Traced default data, z-index/scale/y/rotation formulas, hover state and nested spring, card key and constraints, fixed stage and lack of controls/accessibility.'
  },
  'staggered-dropdown-shadcnui': {
    appearance: 'Centered Menu button with chevron; clicking opens a 12rem-wide right-aligned panel containing Profile, Settings, Billing, Team and Logout buttons. Panel fades/slides down; items slide in from left with 50ms incremental delay; chevron rotates 180°.',
    motionAndInteraction: 'Menu button toggles local isOpen; panel enters/exits over .2s; each item animates opacity/x on mount. Selecting any item only closes the panel; no item action, outside-click handling, Escape handling, focus management, keyboard menu navigation or reduced-motion branch.',
    propsAndDefaults: 'No props or callbacks. Fixed label and five options; every selection has same close-only handler. No aria-expanded/controls or role=menu/menuitem.',
    dependenciesAndAssets: 'React useState; framer-motion AnimatePresence/motion; lucide ChevronDown; Tailwind/custom CSS variables.',
    limitations: 'Looks like an account/action menu but items do nothing. Missing menu semantics, expanded state, accessible relationship, outside-dismissal and Escape/focus behavior. Selecting Logout has no logout action. No reduced-motion support; button omits explicit type=button and can submit a containing form.',
    flozioFit: 'conditional',
    fitRationale: 'Only a menu animation reference. For product use, connect actions, implement an accessible menu primitive and dismissal/focus behavior, make button type safe, and honor reduced motion.',
    tags: ['dropdown-menu-demo','five-static-items','staggered-item-entry','close-only-item-handlers','missing-menu-semantics','no-outside-dismiss','no-reduced-motion'],
    evidence: 'Read complete 54-line source and registry payload. Traced open state/toggle, animated panel and staggered children, close handler, item list, markup semantics and absent action/keyboard/focus behavior.'
  },
  'staggered-hero-shadcnui': {
    appearance: 'Large centered stacked headline words (default “Build / beautiful / experiences”) with optional supporting tagline; responsive 4xl→6xl bold display type. Caller can supply outer className and custom word lines.',
    motionAndInteraction: 'Container and headline words reveal with .1s stagger; each word rises 20px/fades in over .5s with cubic-bezier [0.2,0,0,1]. Tagline is another stagger child. useReducedMotion makes all visible immediately at zero duration. No scroll trigger or interactive action.',
    propsAndDefaults: 'lines defaults [Build, beautiful, experiences]; tagline defaults “With smooth animations” and null suppresses; className defaults empty. Accessible h1 aria-label joins all lines with spaces; individual visual words are aria-hidden. Empty lines yields empty accessible heading; empty line strings render blank rows.',
    dependenciesAndAssets: 'framer-motion motion/useReducedMotion/Variants; React types; Tailwind and utility classes. No images or UI primitives.',
    limitations: 'Static marketing headline/tagline and no CTA; default phrase is generic demo copy. No configurable alignment/size beyond className. Multiple instances each produce an h1, so caller controls document heading structure. Reduced-motion handling is explicit and good.',
    flozioFit: 'conditional',
    fitRationale: 'Good reduced-motion-aware headline reveal pattern for a real Flozio hero if the actual page has this centered stacked-word design. Use approved positioning/copy and add a meaningful action separately if needed.',
    tags: ['staggered-hero-heading','line-per-word','configurable-lines-tagline','accessible-combined-heading','reduced-motion-support','no-cta'],
    evidence: 'Read complete 79-line source and registry payload. Traced defaults, conditional tagline, heading aria-label/hidden visual lines, container/item variants, sequence and reduced-motion branch.'
  },
  'standard-resume-baseui': {
    appearance: 'Polished two-column CV card with gradient header, avatar/name/title/summary/contact chips, Download CV and social icon controls; main column contains timeline-like work history and featured project cards, sidebar contains education, grouped skill chips and languages. Collapses to one column below large breakpoint; header stacks below medium.',
    motionAndInteraction: 'Main card children fade/rise 20px in .5s with .2s initial delay and .1s stagger; avatar scales on hover; project cards lift 4px. Contact, Download CV and social controls are buttons without actions. Project cards show external-link icon but no destination. No reduced-motion support.',
    propsAndDefaults: 'No props. Static Jordan Davis example data with two jobs, quantified performance/development claims, “Stanford University”/MIT education, projects, skills and language ratings. CV/social buttons inert. Experience bullets use dangerouslySetInnerHTML after replacing technology names with spans; source copy is currently static, but this becomes an injection risk if generalized to user-controlled data.',
    dependenciesAndAssets: '@base-ui/react/avatar; local NativeButton and in-file Card/CardContent/Badge/Separator helpers; framer-motion; lucide work/project/contact/education icons; remote UploadThing avatar; Tailwind/theme tokens.',
    limitations: 'Profile, employers, Stanford/MIT education, metrics and credentials are sample claims and not Flozio facts. Every displayed CTA is inert; project external-link icon falsely suggests navigation. No configurable data or PDF implementation; no reduced-motion path; remote avatar. Fixed section IDs such as experience-heading duplicate across instances. dangerouslySetInnerHTML is unnecessary and unsafe if dynamic data is later introduced.',
    flozioFit: 'conditional',
    fitRationale: 'Strong visual layout reference for a real CV/profile if needed. Use user-provided verified data, replace buttons with actual links/export, make heading IDs instance-unique, respect reduced motion, and render highlighted text safely without raw HTML.',
    tags: ['two-column-resume','timeline-experience','gradient-profile-header','project-cards','skills-and-language-sidebar','staggered-entrance','inert-controls','static-profile-claims','raw-html-highlight-risk','no-reduced-motion'],
    evidence: 'Read complete 541-line Base UI source in chunks and registry record. Inspected all resume data, local primitive helpers, full responsive hierarchy, motion variants, button/link destinations, repeated IDs, and technology-string dangerouslySetInnerHTML transformation.'
  },
  'standard-resume-shadcnui': {
    appearance: 'Same two-column Jordan Davis CV design as Base UI with gradient profile header, avatar/contact/buttons, work timeline, featured project cards and education/skills/languages sidebar. Uses local shadcn Avatar/Badge/Button/Card/CardContent/Separator primitives; profile avatar points to github.com/shadcn.png rather than Base UI’s UploadThing URL.',
    motionAndInteraction: 'Same mount stagger and avatar/project hover effects; contact, Download CV and social buttons remain inert and project external-link icon has no link. No reduced-motion branch. Base UI custom primitives and shadcn local primitives are the material flavor difference.',
    propsAndDefaults: 'No props. Same fixed Jordan Davis sample history/metrics/projects/education/skills/languages. No working social URLs, CV asset or project links. Experience text also passes through dangerouslySetInnerHTML after string substitution.',
    dependenciesAndAssets: 'Local shadcn Avatar/Badge/Button/Card/CardContent/Separator; framer-motion; lucide work/project/contact/education icons; remote GitHub avatar; Tailwind/theme tokens.',
    limitations: 'All identity/employment/education/metrics are fictional sample copy; actions do nothing and projects are not navigable. No data API, PDF export, or reduced-motion handling. Fixed section IDs can collide; raw HTML interpolation is a future injection hazard for dynamic content. Remote avatar dependency.',
    flozioFit: 'conditional',
    fitRationale: 'Use as a reference for a real CV profile only with truthful user-controlled data, functional contacts/export/projects, unique heading IDs, safe text rendering, and reduced-motion behavior.',
    tags: ['two-column-resume','timeline-experience','gradient-profile-header','project-cards','skills-and-language-sidebar','staggered-entrance','inert-controls','static-profile-claims','raw-html-highlight-risk','shadcn-primitives','no-reduced-motion'],
    evidence: 'Read complete 481-line shadcn implementation in chunks and registry entry, comparing with Base UI. Confirmed same data/structure/motion and raw-HTML transformation; differences are local primitives, avatar URL and some styling.'
  }
}

for (const [id, review] of Object.entries(reviews)) {
  const component = catalog.components.find((item) => item.id === id)
  if (!component) throw new Error(`Missing catalog record: ${id}`)
  Object.assign(component, review, { reviewStatus: 'source-reviewed', sourceStatus: 'source-reviewed' })
  for (const file of component.files) file.sourceReviewed = true
}
catalog.counts.reviewedRegistryRecords = catalog.components.filter((item) => item.reviewStatus === 'source-reviewed').length
catalog.counts.reviewedFlavors = catalog.counts.reviewedRegistryRecords
catalog.reviewCursor.nextComponent = catalog.components.find((item) => item.reviewStatus !== 'source-reviewed')?.id ?? null
fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`)
const checklistPath = `${dir}/source-reviews.md`
const checklist = fs.readFileSync(checklistPath, 'utf8').split('\n').map((line) => {
  const id = line.match(/^- \[ \] ([^ ]+)/)?.[1]
  return id && reviews[id] ? line.replace('[ ]', '[x]') : line
})
const blocks = Object.entries(reviews).map(([id, review]) => `## ${id}\n\n${review.appearance}\n\n${review.motionAndInteraction}\n\n**Props/defaults.** ${review.propsAndDefaults}\n\n**Dependencies/assets.** ${review.dependenciesAndAssets}\n\n**Limitations.** ${review.limitations}\n\n**Flozio fit (${review.flozioFit}).** ${review.fitRationale}\n\n**Tags.** ${review.tags.join(', ')}\n\n**Evidence.** ${review.evidence}\n`).join('\n')
fs.writeFileSync(checklistPath, `${checklist.join('\n')}\n\n${blocks}`)
const progress = `Source-reviewed: ${catalog.counts.reviewedRegistryRecords}/${catalog.components.length}; live-verified: 0; cursor: ${catalog.reviewCursor.nextComponent}.`
const readmePath = `${dir}/README.md`
fs.writeFileSync(readmePath, fs.readFileSync(readmePath, 'utf8').replace(/Source-reviewed: \d+\/\d+; live-verified: 0; cursor: .*?\./, progress))
const todoPath = 'TODO.md'
fs.writeFileSync(todoPath, fs.readFileSync(todoPath, 'utf8').replace(/Source-reviewed \d+\/282, live-verified 0; cursor: .*?\./, `Source-reviewed ${catalog.counts.reviewedRegistryRecords}/282, live-verified 0; cursor: ${catalog.reviewCursor.nextComponent}.`))
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, total: catalog.components.length, cursor: catalog.reviewCursor.nextComponent }))
