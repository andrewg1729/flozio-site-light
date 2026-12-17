import fs from 'node:fs'

const dir = 'component-research/tripled'
const catalogPath = `${dir}/catalog.json`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const reviews = {
  'ripple-click-button-shadcnui': {
    appearance: 'Centered demo button labeled “Click Me”; each click creates a translucent white circular ripple at the click coordinates that expands fourfold while fading inside the clipped rounded button.',
    motionAndInteraction: 'Native button click records local pointer coordinates relative to its bounding box, appends a ripple, animates scale 0→4/opacity 1→0 over .6s ease-out, then removes it after 600ms. Keyboard activation creates a ripple from the browser event coordinates (often 0,0 because no pointer coordinates exist). No reduced-motion branch.',
    propsAndDefaults: 'No props or click callback; fixed label/styles. Ripples are presentation only. Date.now() supplies IDs; overlapping same-millisecond clicks can collide, and timeout handles are not cleaned up on unmount.',
    dependenciesAndAssets: 'React useState; framer-motion motion; Tailwind/custom accent and foreground tokens. No external assets.',
    limitations: 'Demo-only fixed button cannot accept content, action, class or disabled state. Keyboard-generated pointer coordinates may be misleading. Date.now collisions can cause duplicate keys; scheduled state updates are not canceled; no reduced-motion support. Button omits explicit type=button, so embedding in a form may submit it.',
    flozioFit: 'conditional',
    fitRationale: 'The contained ripple effect could reinforce a deliberate button activation, but only when it does not delay or obscure feedback. Make it a configurable button wrapper, derive keyboard ripple from center, prevent form submission unless intended, and disable/shorten under reduced motion.',
    tags: ['ripple-button','click-origin-effect','scale-and-fade-600ms','mouse-coordinate-based','keyboard-coordinate-gap','date-based-ripple-id','no-reduced-motion'],
    evidence: 'Read complete 57-line source and registry payload. Traced click coordinate calculation, state update/removal timeout, key generation, ripple motion geometry and native button attributes.'
  },
  'scale-hover-button-shadcnui': {
    appearance: 'Simple centered rounded accent button with shadow, labeled “Hover Me.”',
    motionAndInteraction: 'Framer Motion scales to 1.05 on hover and .95 while pressed; spring stiffness 400/damping 17. Native keyboard operation remains available through button semantics but has no explicit focus animation. No reduced-motion branch.',
    propsAndDefaults: 'No props, callback, type override, or configurable children; fixed demo label and style.',
    dependenciesAndAssets: 'framer-motion motion.button; Tailwind/custom accent and foreground tokens. No other dependencies or assets.',
    limitations: 'This is a visual micro-interaction example, not an actionable/configurable button API. No click action or children props; no reduced-motion support; no explicit type=button for form embedding.',
    flozioFit: 'conditional',
    fitRationale: 'A light hover/press response can be reused on a real action button if it matches Flozio’s actual button system. Implement within the shared button primitive, add reduced-motion behavior, and avoid making hover scale the only focus feedback.',
    tags: ['micro-interaction','hover-scale-1-05','tap-scale-0-95','spring-400-17','no-action-callback','no-reduced-motion'],
    evidence: 'Read complete 18-line source and registry payload. Verified fixed markup, hover/tap scale values, spring parameters and absence of props/callback/accessibility or reduced-motion logic.'
  },
  'scroll-progress-tracker-shadcnui': {
    appearance: 'A reserved 64px-high wrapper containing a thin full-width progress line. Scroll progress fills from left; without sections it transitions blue→violet→pink, while a supplied sections array adds a colored glow overlay and causes fill color to track the same gradient.',
    motionAndInteraction: 'Framer Motion useScroll tracks document scroll progress, useSpring smooths scaleX (200/30), and useTransform interpolates color at 0/.5/1. If sections are provided, latest progress is divided evenly into section-count bins and stored as currentSection; strings themselves are never rendered or used to inspect actual DOM sections. Glow is a static box-shadow snapshot from colorProgress.get() on render, not a continuously bound style.',
    propsAndDefaults: 'Optional sections: string[] defaults []; height defaults 4. The `height` prop is unused: inner bar is fixed Tailwind h-1 (4px). Empty array enables gradient color directly; nonempty array enables separate color overlay and section-index state.',
    dependenciesAndAssets: 'framer-motion useScroll/useSpring/useTransform/motion; React useState/useEffect; Tailwind backdrop and color tokens. No section observer or external assets.',
    limitations: 'height customization is ignored. Section names are not associated with actual anchors, and progress is divided into equal document fractions rather than measured section positions. At exact progress=1, floor(progress*n) yields index n, past the last section. Effect resubscribes whenever currentSection changes. Glow reads a MotionValue imperatively during render. No reduced-motion handling, ARIA progressbar/value, or visible section label.',
    flozioFit: 'conditional',
    fitRationale: 'Could serve as a decorative reading-progress line, but use only the document-progress mode unless section tracking is redesigned around actual element positions. Honor the height prop, clamp the last index, bind glow reactively, expose progress semantics if it communicates status, and consider reduced motion.',
    tags: ['scroll-progress-bar','spring-smoothed-scroll','gradient-color','optional-section-count-mode','height-prop-ignored','equal-fraction-section-index','end-index-overflow','no-aria-progress','no-reduced-motion'],
    evidence: 'Read full 86-line source and registry record. Traced wrapper/inner render, scroll MotionValues, spring/gradient mappings, sections-driven effect and cleanup/dependencies, index math, glow rendering and prop use.'
  },
  'scroll-reveal-baseui': {
    appearance: 'Glassmorphic feature section with centered Core System pill and pulsing green dot, large headline and supporting sentence, then three responsive feature cards with icon medallions, uppercase/small-to-normal titles, and descriptions. Cards use translucent backgrounds, blurred backdrop and subtle hover lift/gradient.',
    motionAndInteraction: 'Section reveals once when it crosses a viewport threshold of -15% margin. Header/cards fade/rise with .1s child staggering and .2s delayed start; cards lift 4px on hover, icons scale/fade with a slight overshoot, and green dot pulses every 2s. Presets smooth (spring .4/bounce .3), bounce (.35/.5), fade (.2s cubic-bezier). Reduced motion uses opacity-only variants, no stagger/offset/icon scale or dot pulse, disables hover movement and sets MotionConfig duration 0. `motionPreset` changes global transition.',
    propsAndDefaults: 'Optional motionPreset: smooth|bounce|fade, defaults smooth; optional className defaults empty. Three static claims about speed, security and scalability are fixed sample copy. useId generates heading/description IDs referenced by section ARIA labels.',
    dependenciesAndAssets: 'framer-motion AnimatePresence/MotionConfig/useInView/useReducedMotion/motion/Variants; React useId/useMemo/useRef; lucide Rocket/Shield/Zap; Tailwind/theme tokens. No images or data services.',
    limitations: 'Feature claims (GPU pipelines, enterprise auth/encryption/auditability, global scale) are generic unsubstantiated copy, not Flozio facts. Cards are static list items, not links/actions. `AnimatePresence` is present without conditional children and contributes no visible exit behavior. Motion preset affects MotionConfig descendants while several explicit durations override it. No external asset dependencies.',
    flozioFit: 'good',
    fitRationale: 'Strong polished, reduced-motion-aware layout reference for a concise capabilities section. Preserve its responsive hierarchy and preset system, but replace claims with approved product capabilities and convert cards to links only where there are genuine destinations.',
    tags: ['scroll-reveal-section','three-feature-cards','glassmorphism','responsive-grid','motion-presets-smooth-bounce-fade','reduced-motion-support','stagger-and-pulse','static-claims'],
    evidence: 'Read complete 221-line Base UI source and registry payload. Traced presets, intersection margin/once setting, reduced-motion variant branches, MotionConfig, IDs/ARIA, all static feature content, card/icon/dot effects, and unused conditional-presence behavior.'
  },
  'scroll-reveal-shadcnui': {
    appearance: 'Same Core System pill, animated green dot, centered heading/copy and three translucent icon feature cards as Base UI, with local cn utility for section classes. Responsive one/two/three-column grid and hover gradient/lift.',
    motionAndInteraction: 'Same once-only reveal at -15% viewport margin; staggered fade/rise, hover lift, icon overshoot and 2s dot pulse; same smooth/bounce/fade presets and reduced-motion branch. `MotionConfig` duration is zero and transformations are suppressed for reduced motion.',
    propsAndDefaults: 'Optional motionPreset defaults smooth and optional className; same three fixed feature records and generated heading/description IDs. No callbacks or data props.',
    dependenciesAndAssets: 'framer-motion; React useId/useMemo/useRef; lucide Rocket/Shield/Zap; local shadcn cn utility and Tailwind/theme tokens. No external images.',
    limitations: 'Generic performance/security/scaling promises are sample copy, not Flozio claims. Cards are noninteractive list items. AnimatePresence has no conditional presence to manage; explicit per-element timing can override global preset. Functionally equivalent to Base UI aside from class merging/formatting.',
    flozioFit: 'good',
    fitRationale: 'Useful reduced-motion-aware feature-section pattern once its copy is grounded in real Flozio capabilities. Add real destinations only if the cards are intended to navigate.',
    tags: ['scroll-reveal-section','three-feature-cards','glassmorphism','responsive-grid','motion-presets-smooth-bounce-fade','reduced-motion-support','stagger-and-pulse','static-claims'],
    evidence: 'Read complete 222-line shadcn source and registry entry; compared all static records, variants, timing and accessibility with Base UI. Only utility import/className handling and formatting differ.'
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
