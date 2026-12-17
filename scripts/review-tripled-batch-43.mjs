import fs from 'node:fs'

const dir = 'component-research/tripled'
const catalogPath = `${dir}/catalog.json`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))

const reviews = {
  'notion-blog-page-baseui': {
    appearance: 'Long-form editorial/blog page styled as a Notion-like publishing playbook: wide photographic hero with overlay/title pill, metadata row, large headline and intro, a two-column article/sidebar, image callout, quote, three accordion sections, weekly cadence and reading-list panels, two captioned gallery images, and a reflection footer. At narrow widths the main article/sidebar grid collapses to one column through Tailwind breakpoints; content remains a long scroll.',
    motionAndInteraction: 'Initial Framer Motion entrance: outer panel fades and rises 24px over 0.6s; hero image scales 1.08→1 over 0.8s, then gradient, title pill, header, article, aside, and footer fade/rise with delays. Three native buttons control a single-open accordion, initially section 0 open; clicking the open section closes all, clicking another replaces it. Chevron rotates 180° over 0.2s; panel height/opacity opens and exits over 0.25s using AnimatePresence. No reduced-motion handling, scroll-trigger, or interactive gallery. This is a static content composition, not an editable Notion/block editor.',
    propsAndDefaults: 'No props or data inputs. Static playbook title, November 2025 metadata, prose, three toggle datasets, three cadence rows, three reading titles, two remote gallery images and a remote hero/callout image. First toggle is open on mount; at most one can remain open.',
    dependenciesAndAssets: 'React useState; framer-motion motion/AnimatePresence; lucide-react BookOpen, ChevronDown, Clock, Quote; Tailwind utility classes and theme tokens; four Unsplash image URLs. No Notion SDK, editor, persistence, or navigation dependency.',
    limitations: 'Static sample content and external Unsplash availability; cannot edit or persist blocks and most sections have no actions. Motion runs without a reduced-motion branch. Accordion buttons omit aria-expanded/aria-controls and the changing panel is not explicitly labeled. The visual “Notion-style” claim means editorial content layout, not Notion interaction fidelity. Heading level h1 may conflict when embedded in a page that already has a primary heading.',
    flozioFit: 'conditional',
    fitRationale: 'Useful as an editorial case-study, methodology, or product-story page when Flozio has approved real content and imagery. Recompose for the destination page hierarchy; do not present the static sample narrative/date as Flozio facts. Add accessible disclosure state and reduced-motion behavior if adopted.',
    tags: ['editorial-page-template','long-form-blog','hero-image','article-sidebar','single-open-accordion','reading-list','image-gallery','static-content','framer-motion-entrance','no-reduced-motion'],
    evidence: 'Read the complete 334-line Base UI implementation and its registry entry. Traced all static datasets, markup hierarchy, responsive grid breakpoints, initial-state and toggle handler, entrance sequencing, accordion transitions, image sources, and lack of prop/API/persistence.'
  },
  'notion-blog-page-shadcnui': {
    appearance: 'Same Notion-like long-form publishing playbook composition as the Base UI record: photographic hero and title chip, editorial metadata/headline, two-column body with quote and image callout, single-open accordion, cadence/reading-list sidebar, gallery, and reflection footer. Collapses to one column at the medium breakpoint.',
    motionAndInteraction: 'Same outer fade/rise, hero scale-in, delayed content entrances, and three-button single-open accordion with rotating chevron and animated height/opacity. First accordion is open. No reduced-motion handling, scroll-trigger, gallery action, or editor behavior.',
    propsAndDefaults: 'No props. Same baked-in sample playbook text, November 2025 metadata, three accordion topics, cadence and reading list, and external Unsplash imagery; first accordion defaults open.',
    dependenciesAndAssets: 'React useState; framer-motion; lucide-react BookOpen/ChevronDown/Clock/Quote; Tailwind/theme classes and remote Unsplash assets. No Notion integration or content backend.',
    limitations: 'A static blog/article template rather than a Notion editor. External sample imagery/content, no content controls or persistence, no reduced-motion support, and accordion buttons do not expose expanded state/relationship with ARIA. h1 is potentially inappropriate when nested in an existing page.',
    flozioFit: 'conditional',
    fitRationale: 'Can inform a Flozio editorial or process-story page after replacing the sample copy and photography with approved material. Carry across the content hierarchy and progressive disclosure pattern; add accessible disclosure metadata and reduced-motion handling.',
    tags: ['editorial-page-template','long-form-blog','hero-image','article-sidebar','single-open-accordion','reading-list','image-gallery','static-content','framer-motion-entrance','no-reduced-motion'],
    evidence: 'Read the complete 334-line shadcn implementation and registry entry, then compared it with Base UI. Structure and interaction/data are equivalent; differences are primarily Tailwind class ordering/formatting and exported component name. No distinct flavor behavior found.'
  },
  'our-services-section-baseui': {
    appearance: 'Centered “Our Services / What We Offer” heading and supporting sentence above a responsive six-card grid (one/two/three columns). Each bordered card has one of six lucide icons in a tinted tile, title, description, optional Popular/New/Featured badge overlapping the top-right corner, and a Learn More button with arrow. Hover emphasizes border/shadow and scales the icon.',
    motionAndInteraction: 'Heading enters once when in view, fading from y=-20. Cards enter once in a 0.1s stagger from opacity 0/y=30/scale .95 to visible over .5s; card hover uses CSS border/shadow and icon scale, and arrow shifts +5px only while the arrow itself is hovered. Learn More is a Base UI Button with no href, click handler, or destination. No reduced-motion branch.',
    propsAndDefaults: 'No props. Six hard-coded service records: Web Development, UI/UX Design, Mobile Apps, SEO Optimization, Performance, and Security. Three have decorative badges. All CTA labels are identical and do nothing.',
    dependenciesAndAssets: '@base-ui/react/button; framer-motion motion/Variants; lucide-react Code, Palette, Smartphone, Search, Rocket, Shield; Tailwind and theme tokens. No image assets.',
    limitations: 'Service list and “enterprise-grade” claims are generic demo copy, not evidence about Flozio offerings. CTA buttons are inert; badge is decorative. Entrance/hover motion has no reduced-motion accommodation. Card content is static and no action destination is configurable.',
    flozioFit: 'conditional',
    fitRationale: 'The six-card responsive service/offerings hierarchy is reusable only if Flozio has approved discrete offerings and real destinations. Replace generic claims, wire each CTA, and preserve icon/badge meaning rather than implying unshipped capabilities.',
    tags: ['services-grid','six-cards','responsive-grid','icon-cards','decorative-badges','staggered-scroll-entrance','inert-cta','generic-demo-copy'],
    evidence: 'Read complete 145-line Base UI source and registry entry. Enumerated all six records, responsive grid, card/heading variants, while-in-view settings, stagger/hover behavior, Base UI button use and absence of click destinations or reduced-motion logic.'
  },
  'our-services-section-shadcnui': {
    appearance: 'Same centered section heading and six-icon service card grid as Base UI, responsive from one to three columns. Cards use local shadcn Card/Badge/Button primitives; three cards carry Popular, New, or Featured labels. Icon tile grows on card hover and card border/shadow emphasizes.',
    motionAndInteraction: 'Same once-only heading and staggered card entrance, plus icon scale and arrow translation on hover. Learn More buttons have no action or destination. No reduced-motion branch. Compared with Base UI, shadcn uses Card and Badge primitives and ghost/small Button styling; Base UI is mostly inline markup with a transparent button.',
    propsAndDefaults: 'No props. Six fixed generic services and descriptions, with Popular/New/Featured labels on three cards. Learn More buttons are inert.',
    dependenciesAndAssets: 'Local shadcn Card/Badge/Button; framer-motion motion/Variants; lucide-react six service icons; Tailwind/theme tokens. No imagery.',
    limitations: 'Demo service names and enterprise security claims should not be copied as Flozio facts. All CTAs are inert; no reduced-motion handling; static list cannot be configured via props. Badge/CTA meaning needs real content and routes.',
    flozioFit: 'conditional',
    fitRationale: 'Potentially useful service-section layout if Flozio offers the represented services. Use approved offerings and working destinations, and account for reduced motion. Flavor mainly changes surface primitives and button styling, not data or motion.',
    tags: ['services-grid','six-cards','responsive-grid','shadcn-card','icon-cards','decorative-badges','staggered-scroll-entrance','inert-cta','generic-demo-copy'],
    evidence: 'Read complete 145-line shadcn source and registry entry and compared all records/layout/motion with Base UI. Found same data and animation; local Card/Badge/Button composition differs visually/semantically in styling.'
  },
  'password-input-shadcnui': {
    appearance: 'Compact max-width-sm password field with label, placeholder, trailing eye/eye-off icon button, and a four-segment strength strip plus Weak/Medium/Strong label that appears only after text entry. Each segment fills based solely on password length thresholds.',
    motionAndInteraction: 'Local controlled input; eye button toggles input type password/text and animates icon rotate/fade over .2s. Focus slightly scales field. On nonempty input, strength panel expands/fades and four strips animate with 0.1s stagger as length crosses 1/4/7/10 characters; text strength thresholds are <4 Weak, <8 Medium, otherwise Strong. No reduced-motion support.',
    propsAndDefaults: 'No props; starts empty and hidden. Hardcoded name password-demo, autocomplete off, placeholder “Enter your password.” Strength is password length only, unrelated to actual entropy or policy.',
    dependenciesAndAssets: 'React useState; framer-motion AnimatePresence/motion; lucide Eye/EyeOff; Tailwind and custom CSS variables. No form library or strength estimator.',
    limitations: 'Label has no htmlFor/id association; icon-only toggle has no accessible label or pressed/state description. Strength score is misleadingly simplistic and does not evaluate character variety or policy. `autoComplete=off` may impair password managers. Toggle button absolute positioning combines top:0/bottom:0 with translateY(-50%), which appears vertically misplaced relative to its full-height containing box. No reduced-motion branch; component does not expose name/value/onChange/validation props.',
    flozioFit: 'conditional',
    fitRationale: 'Useful only as a visual starting point for an actual account/security form. Replace the fake length-only strength indicator with real policy feedback or label it as length guidance; connect form state, accessible label/toggle semantics, password manager behavior, and error handling.',
    tags: ['password-field','show-hide-toggle','length-meter','controlled-local-state','no-public-props','inaccessible-icon-button','misleading-strength-heuristic','no-reduced-motion'],
    evidence: 'Read complete 94-line implementation and registry payload. Traced state/type toggle, input attributes, framer transitions, four segment thresholds and text thresholds, markup labeling, button name, CSS positioning, and missing configurable form API.'
  },
  'preview-details-card-shadcnui': {
    appearance: 'A full-width rounded bordered project/workspace link card: uppercase eyebrow with sparkles icon, top-right arrow, large title, summary, then a concealed preview area with optional badge and label/value highlights. Hover or keyboard focus-within reveals the preview by transitioning CSS grid row 0fr→1fr and opacity 0→1; arrow nudges diagonally. Card uses a stretched title link overlay so the whole card is clickable while its accessible name stays the title.',
    motionAndInteraction: 'Pure CSS 200ms arrow and 280ms reveal transitions, with motion-reduce transition overrides. Hover and focus-within reveal the details; title anchor is the only actual link. No JS state or Framer Motion. The reveal is interruptible because content stays mounted. The link default href is #.',
    propsAndDefaults: 'Optional href, eyebrow, title, description, nullable badge, highlights array of {label,value}, className. Defaults are placeholder workspace/project copy, Instant badge, three sample highlights (Owner Avery Nolan, Sprint ready, Last update 4 hours ago), and href="#".',
    dependenciesAndAssets: 'React useId (generated titleId is not currently attached to an aria relation); lucide ArrowUpRight/Sparkles; local cn utility; Tailwind arbitrary grid/shadow and motion-reduce variants. No external assets or animation library.',
    limitations: 'Default # link is a placeholder and can jump to document top; caller must provide a real destination. Preview is visually hidden but remains in the DOM and exposed to assistive tech as intended by source comments. No explicit role/aria-labelledby is needed for article but generated titleId is unused. All card interactivity is link navigation; highlight rows are not actions.',
    flozioFit: 'good',
    fitRationale: 'Strong reusable pattern for a navigable Flozio project, workflow, or capability card that previews a few genuine details on hover and focus. Supply meaningful destination and concise factual highlights; keyboard focus already triggers the preview and reduced-motion styles are present.',
    tags: ['link-preview-card','stretched-link','hover-reveal','focus-within-reveal','css-grid-transition','reduced-motion-support','configurable-highlights','placeholder-href-default'],
    evidence: 'Read complete 136-line implementation and registry payload. Traced prop defaults/types, stretched-link geometry, mounted preview/accessibility comment, CSS-only hover/focus reveal, reduced-motion variants, generated but unused id, and default placeholder destination.'
  },
  'pricing-section-baseui': {
    appearance: 'Responsive three-plan comparison section headed “Simple, transparent pricing,” with Starter $0, Pro $29 (visually emphasized as Popular), and Enterprise $99 per month. Each card lists description and four/five checkmarked features, ending in full-width Get Started or Contact Sales button. Stacks one column, then two, then three at breakpoints.',
    motionAndInteraction: 'Heading and each plan fade/rise 20px when section enters a 100px-margin viewport, once; plans stagger by .1s. `useReducedMotion` makes initial and final positions immediate. Card hover changes border/shadow in CSS. CTA buttons have no handlers or links. No periodic or stateful motion.',
    propsAndDefaults: 'No props. Three hardcoded prices/features, monthly cadence, Pro marked popular. CTA accessible labels derive from plan/price but controls are inert.',
    dependenciesAndAssets: '@base-ui/react/button; framer-motion useInView/useReducedMotion/motion; lucide Check; React useRef; Tailwind theme tokens. No external assets.',
    limitations: 'All pricing, quotas, support, and enterprise claims are fictional example content and must not be reused as Flozio facts. Calls to action do nothing. Plan cards use aria-label on a generic div rather than a named group/heading relationship; section heading id is hardcoded and duplicates if multiple instances render. No billing-period switch or configurable plan data.',
    flozioFit: 'conditional',
    fitRationale: 'Useful plan-comparison structure only if Flozio has approved public pricing and the represented entitlements. Replace every price/feature/claim from an authoritative source, wire CTAs, and make repeated section heading IDs unique.',
    tags: ['pricing-comparison','three-plans','popular-plan-emphasis','responsive-grid','scroll-entrance','reduced-motion-support','inert-cta','fictional-pricing-data'],
    evidence: 'Read complete 170-line Base UI implementation and registry entry. Traced all hardcoded plan values and features, layout breakpoints, in-view margin/once behavior, per-plan stagger, reduced-motion path, CTA accessible labels, and missing handlers/config API.'
  },
  'pricing-section-shadcnui': {
    appearance: 'Same three-column responsive Starter/Pro/Enterprise monthly pricing comparison and content as Base UI, with Pro visually highlighted and badge-marked. Built with local Card/CardHeader/CardTitle/CardDescription/CardContent, Badge and Button primitives; each row has check icons and full-width CTA.',
    motionAndInteraction: 'Same once-only section viewport trigger, heading/card fade-rise with .1s plan stagger, reduced-motion immediate positioning, and CSS border/shadow hover. CTA buttons are inert. Compared with Base UI, motion/data are equivalent; shadcn uses Card/Badge/Button components and its outline/default variant mapping.',
    propsAndDefaults: 'No props. Three fixed plans and fictional pricing/features; monthly period, Pro popular. CTA accessible label names plan and price but no action is wired.',
    dependenciesAndAssets: 'Local shadcn Card/Badge/Button and cn; framer-motion useInView/useReducedMotion/motion; lucide Check; React useRef; Tailwind tokens.',
    limitations: 'Demo prices, capacities, support promises and feature claims are not Flozio facts. Buttons have no routes/actions. Generic plan Card aria-label is weaker than explicit section/group semantics; fixed heading id can collide across multiple instances. No plan props or billing switch.',
    flozioFit: 'conditional',
    fitRationale: 'Potentially reusable pricing layout once real, approved plans and destinations exist. Replace all demo claims from source-of-truth pricing, wire CTAs, and make section IDs unique; motion honors reduced-motion preference.',
    tags: ['pricing-comparison','three-plans','popular-plan-emphasis','responsive-grid','shadcn-card','scroll-entrance','reduced-motion-support','inert-cta','fictional-pricing-data'],
    evidence: 'Read complete 179-line shadcn implementation and registry entry, compared all plan data/motion with Base UI. Found same content/behavior, with local shadcn surfaces and outline/default button styling.'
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
