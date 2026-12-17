import fs from 'node:fs'

const dir = 'component-research/tripled'
const catalogPath = `${dir}/catalog.json`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const reviews = {
  'services-grid-block-baseui': {
    appearance: 'Section with centered What We Offer heading and eight service cards: Web Development, UI/UX Design, Product Strategy, Security & Compliance, Performance, Team Collaboration, Analytics & Insights, and API Integration. Each has color-coded icon tile, title/copy, three feature bullets, Learn More button with perpetually shifting arrow; section ends with “Need a custom solution?” and Contact Our Team. Grid is 1/2/3 columns, not eight columns as registry description implies.',
    motionAndInteraction: 'Heading fades/rises on mount; cards stagger by .1s while fading/rising, and lift 5px on hover. Three feature bullets per card each fade/slide from x=-10 with fixed .5s+.1s*index delay. Every card arrow loops horizontally 0→3→0 for 1.5s indefinitely; bottom CTA fades/rises after 1s. Learn More and Contact Our Team buttons have no handlers/destinations. No reduced-motion branch.',
    propsAndDefaults: 'No props. Eight fixed service records and 24 feature bullets; all CTA controls inert. Despite catalog title/description shorthand, grid uses up to three columns at xl.',
    dependenciesAndAssets: '@base-ui/react/button; framer-motion motion; lucide BarChart3/Code/Palette/Rocket/Settings/Shield/Users/Zap; Tailwind/theme tokens. No external assets.',
    limitations: 'Copy makes security, GDPR compliance, analytics and service-capability claims that are generic sample data, not Flozio facts. All CTAs inert. Continuous arrow motion ignores reduced-motion preference. Feature bullet entrance delays are independent of card visibility and fixed from mount. Registry’s “8-column” label is inaccurate; eight records are shown in a max-three-column grid.',
    flozioFit: 'conditional',
    fitRationale: 'Reusable service-grid hierarchy if Flozio has approved matching offerings and actual destinations. Replace all capability/compliance claims, wire each CTA, stop perpetual animation under reduced motion, and describe this as an eight-item/three-column grid.',
    tags: ['services-grid','eight-static-services','three-column-maximum','feature-bullets','icon-color-categories','inert-ctas','continuous-arrow-loop','generic-compliance-claims','no-reduced-motion'],
    evidence: 'Read complete 207-line Base UI implementation and registry record. Counted the eight fixed service objects and three bullets each; traced breakpoints, heading/card/bullet/bottom CTA entrance timings, hover lift, infinite arrow, and button destinations.'
  },
  'services-grid-block-shadcnui': {
    appearance: 'Same eight service records and feature lists as Base UI; responsive grid is at most three columns despite registry calling it an “8-column” grid. Uses shadcn Badge, Button and Card primitives; colored icon tiles and feature bullets match the other flavor.',
    motionAndInteraction: 'Same mount fade/rise, .1s card stagger, 5px hover lift, delayed bullet slide/fade, endless 1.5s arrow loop and bottom CTA entrance. Learn More and Contact Our Team do nothing; no reduced-motion branch. Flavor changes primitive rendering/button variants but not data or motion.',
    propsAndDefaults: 'No props; fixed eight service entries, 24 sub-features and inert per-card/global CTA controls.',
    dependenciesAndAssets: 'Local shadcn Badge/Button/Card; framer-motion; lucide service icon set; Tailwind/theme tokens. No image assets.',
    limitations: 'Generic and compliance claims (including GDPR compliance/security audits) are not verified Flozio capabilities. Buttons are inert; infinite arrows ignore reduced-motion preference. Grid has three columns max, contrary to registry description. The list cannot be configured.',
    flozioFit: 'conditional',
    fitRationale: 'Can serve as a multi-offering section pattern after grounding every service/feature statement in actual Flozio offerings. Wire routes and adapt the continuous arrow to reduced-motion preference.',
    tags: ['services-grid','eight-static-services','three-column-maximum','shadcn-card','feature-bullets','inert-ctas','continuous-arrow-loop','generic-compliance-claims','no-reduced-motion'],
    evidence: 'Read complete 211-line shadcn source and registry entry; compared all eight records and transitions with Base UI. Same behavior/content, with Card/Badge/Button primitives and styling differences.'
  },
  'shimmer-button-shadcnui': {
    appearance: 'Centered accent button labeled “Shimmer Effect” with a narrow translucent-white diagonal gradient band sweeping repeatedly across its clipped surface.',
    motionAndInteraction: 'Gradient layer translates from x=100% to -100% linearly every 2 seconds in an infinite loop. Framer useReducedMotion disables the animation by leaving animate undefined; button itself has no click handler. Motion does not alter layout or label.',
    propsAndDefaults: 'No props or callback. Fixed shadcn Button, label and accent styling; default button type/behavior follows local Button primitive.',
    dependenciesAndAssets: 'Local shadcn Button; framer-motion motion/useReducedMotion; CSS gradient and Tailwind/custom color tokens. No external assets.',
    limitations: 'Visual-only demo; no configurable label/action/classes. Reduced-motion preference is respected for the shimmer. Continuous moving highlight may distract if applied broadly; no explicit button type set locally (primitive default applies).',
    flozioFit: 'conditional',
    fitRationale: 'A restrained shimmer may draw attention to one important, real CTA, but use sparingly and preserve the shared button system. Existing reduced-motion handling is a good baseline.',
    tags: ['shimmer-button','infinite-gradient-sweep','two-second-loop','reduced-motion-support','decorative-only','no-custom-props'],
    evidence: 'Read complete 36-line source and registry record. Verified local Button use, gradient overlay positioning, x keyframes/duration/repeat, useReducedMotion branch and absent action/props.'
  },
  'simple-calendar-shadcnui': {
    appearance: 'Compact max-width-sm calendar card hardcoded to January 2024, with left/right chevron buttons, seven weekday headings and 28 numbered day buttons. Day 15 starts selected and is highlighted by an animated accent rectangle; hover/tap scales day and navigation controls.',
    motionAndInteraction: 'Clicking a day updates local selectedDay; active highlight mounts/unmounts and uses shared layoutId “calendar-selected” with spring 380/30. Day buttons scale 1.1 on hover and .95 on tap; chevrons similarly scale but have no handlers. No date arithmetic or reduced-motion behavior.',
    propsAndDefaults: 'No props. Month/year fixed January 2024; days are 1–28, selected day 15. The weekday row is Sun-first, but day 1 is rendered in the first cell rather than offset to its actual Monday position. Cannot change month/date or constrain availability.',
    dependenciesAndAssets: 'React useState; framer-motion motion; lucide ChevronLeft/ChevronRight; Tailwind and custom CSS-variable colors. No date/calendar library.',
    limitations: 'Not a functional calendar picker: month arrows do nothing, month is frozen, only 28 days exist, and day alignment is wrong (Jan 1 2024 was Monday but appears under Sunday). Missing grid/gridcell/selected/current-date semantics and accessible names on icon-only arrows. Shared layoutId can collide if multiple instances render. No props, locale, keyboard roving, min/max/disabled dates or reduced-motion handling.',
    flozioFit: 'reject',
    fitRationale: 'Do not use as a real date picker. Its animated selection pill can inspire a small decorative day selector only after calendar arithmetic, accessibility, localization and keyboard selection are supplied.',
    tags: ['calendar-demo-only','fixed-january-2024','28-day-error','weekday-offset-error','inert-month-navigation','animated-selection-pill','missing-calendar-semantics','no-reduced-motion'],
    evidence: 'Read complete 69-line source and registry payload. Traced fixed month/day data, initial selected state, button handlers (day-only), grid order/alignment, shared layoutId and animation/accessibility attributes.'
  },
  'smart-hover-card-shadcnui': {
    appearance: 'Fixed 16rem-high, max-width-md card. Base layer centers configurable title/description; on hover, an absolute translucent primary-gradient panel reveals children (or sparkle/default copy) through a clipped directional wipe. Entry origin is selected as top/bottom/left/right by the cursor’s position relative to card center.',
    motionAndInteraction: 'onMouseEnter computes dominant-axis direction from pointer/card center, then Framer whileHover transitions from direction-specific half-card clipPath and ±20px offset to full clip and zero offset using spring 300/25. It updates only on entering, not while moving inside. No touch/keyboard trigger or reduced-motion branch.',
    propsAndDefaults: 'Optional title and description with demo defaults, optional React children; children replace default sparkle/direction content. No callbacks, size or className prop.',
    dependenciesAndAssets: 'React useState/useRef/MouseEvent; framer-motion; Tailwind/theme tokens. Default sparkle is a Unicode glyph; no external assets.',
    limitations: 'Reveal only works with mouse hover; no keyboard or touch equivalent, and overlay content is still rendered rather than a semantic disclosure. A direction chosen once at enter can feel wrong if cursor enters near boundary/center and does not change while inside. Fixed height can clip long children. No reduced-motion support or customizable layout dimensions.',
    flozioFit: 'conditional',
    fitRationale: 'Use only for a nonessential pointer-enhanced teaser where reveal content remains available without hover. Do not hide required information behind this interaction; add focus/tap access, content sizing and reduced-motion behavior.',
    tags: ['directional-hover-reveal','clip-path-wipe','dominant-axis-detection','mouse-only','children-slot','fixed-height','no-reduced-motion'],
    evidence: 'Read complete 102-line source and registry payload. Traced pointer-center math, four clipPath/offset variants, update timing, whileHover transition, fallback content, props and lack of other input/accessibility pathways.'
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
