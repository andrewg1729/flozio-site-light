import fs from 'node:fs'

const dir = 'component-research/tripled'
const catalogPath = `${dir}/catalog.json`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const reviews = {
  'stocks-dashboard-shadcnui': {
    appearance: 'Responsive stock-portfolio dashboard with title/copy, three summary cards (portfolio value, today’s change, five active positions), horizontally scrollable accessible holdings table for AAPL/GOOGL/MSFT/TSLA/AMZN, and a detail dialog showing price/change plus market cap, volume, P/E and sector. Key table fields are hidden at narrow widths but horizontal table scroll remains available.',
    motionAndInteraction: 'Reduced-motion preference immediately removes intro/status/table entrance movement; rows otherwise stagger from x=-20 and summary cards fade/rise. Clicking each row’s named details button opens shadcn Dialog; close is delegated through Dialog onOpenChange. Dialog shows selected static record. No market polling/chart/order execution. Despite source status-tone helper, demo data does not update.',
    propsAndDefaults: 'No props; five hardcoded mock stocks with frozen prices/change/volume/market-cap/sector/P-E. Status assumes 100 shares per stock to derive portfolio totals. Number formatter abbreviates volume at K/M; gain/loss signed to two decimals. Dialog starts closed and selectedStock null.',
    dependenciesAndAssets: 'Local shadcn Badge/Card/Dialog/Button; framer-motion motion/useReducedMotion; lucide Activity/BarChart3/Building2/ChevronRight/DollarSign/TrendingDown/TrendingUp; React useState. No API, chart, brokerage, or external assets.',
    limitations: 'All prices/returns/volume and labels are mock data and may be stale or misleading; “current prices” and “Today’s change” are not live. Equal 100-share positions are assumed, not user input. Not financial advice/trading functionality. Horizontal scroll requires reaching a focusable region; row action itself is keyboard-accessible. No refresh timestamp, error/loading state, dynamic source or reduced-motion effect on Dialog (primitive default).',
    flozioFit: 'conditional',
    fitRationale: 'Use only as an admin-table/dialog layout reference, not as a financial feature absent real data/authorization. If adapted, clearly label illustrative data, source/refresh time, avoid unsupported totals, and connect a vetted data feed.',
    tags: ['portfolio-dashboard','summary-metrics','responsive-data-table','row-detail-dialog','reduced-motion-support','static-mock-market-data','not-live','not-trading'],
    evidence: 'Read all 440 source lines and registry payload. Traced five-stock fixture, calculated totals and 100-share assumption, responsive focusable table, row action/dialog fields, formatting, color contrast helper, reduced-motion branches and no external data flow.'
  },
  'team-section-block-baseui': {
    appearance: 'Team section with subtle blurred corner glows, centered “Our team” header/copy, four responsive member cards with neutral generated initials avatar, name/role/location/bio/skill chips and icon social links, then Join our team callout. Grid is one/two columns at sm; card has centered content and responsive text.',
    motionAndInteraction: 'Header/CTA fade-rise; team cards stagger from y=20 unless reduced-motion, where they render visible immediately. Social anchors navigate to supplied URLs/mailto; sample social destinations are generic provider home pages, not individual accounts. “View open positions” has no handler/href. CSS transitions honor motion-reduce.',
    propsAndDefaults: 'No section props. Four hardcoded fictional members and bios/skills/locations. Optional member image exists only in internal type; no public data input. grayAvatar creates inline SVG initials fallback. Each social record includes generic root Twitter/LinkedIn/GitHub URLs and example.com email.',
    dependenciesAndAssets: '@base-ui/react/button; framer-motion motion/useReducedMotion/Variants; lucide Github/Linkedin/Mail/MapPin/Twitter; inline encoded SVG avatar generation; Tailwind/theme tokens. No external avatar service.',
    limitations: 'Team names, roles, locations and biographies are sample people and must not be presented as Flozio staff. Social destinations lead to provider roots rather than member profiles; example emails are fictitious. Join-team CTA is inert. Fixed section ID collides if multiple instances appear. `grayAvatar` inserts initials into encoded SVG without escaping arbitrary XML characters; currently derived only from hardcoded names. Reduced-motion support covers entrance motion.',
    flozioFit: 'conditional',
    fitRationale: 'Strong accessible social-link/card structure and asset-free avatar fallback for an actual team page. Populate from verified staff, add real profile URLs and jobs route, make section ID unique, and escape initials if data becomes dynamic.',
    tags: ['team-section','four-member-cards','inline-svg-initial-avatar','social-anchor-links','responsive-two-column-grid','reduced-motion-support','fictional-staff-data','generic-social-destinations','inert-jobs-cta'],
    evidence: 'Read full 254-line Base UI source and registry record. Traced fake member data/social destinations, SVG generator, initials calculation, accessible anchor names, reduced-motion variants, responsive grid and inert hiring CTA.'
  },
  'team-section-block-shadcnui': {
    appearance: 'Same four-card team section and blurred-corner background as Base UI, using local shadcn Badge/Button/Card and cn. Avatar generation, member data, skill chips, named social anchors, and “Join our team” panel match.',
    motionAndInteraction: 'Same reduced-motion-aware header/card/CTA reveals and stagger; accessible social links route to generic root profile URLs or example emails. Join button is inert. Flavor mainly changes UI primitives and card surface.',
    propsAndDefaults: 'No public props. Same four fictional staff profiles and generic social destinations. Optional custom image exists only in internal type, not exposed through section API; generated SVG initials fallback is default.',
    dependenciesAndAssets: 'Local shadcn Badge/Button/Card/cn; framer-motion; lucide social/location icons; inline SVG avatar data URI; Tailwind tokens.',
    limitations: 'Sample people/bios and contact values are fictional; social links point to provider homepages, not profile accounts. Hiring CTA has no action. Fixed heading ID can collide. SVG initials are not XML escaped if the data later becomes dynamic. Reduced-motion path present.',
    flozioFit: 'conditional',
    fitRationale: 'Good reusable team-card hierarchy with accessible links and no external avatar dependency, once supplied real staff, profile links and a working hiring route. Make the heading ID unique for repeated instances.',
    tags: ['team-section','four-member-cards','shadcn-primitives','inline-svg-initial-avatar','accessible-social-links','reduced-motion-support','fictional-staff-data','inert-jobs-cta'],
    evidence: 'Read full 262-line shadcn source and registry entry; compared all member records, SVG fallback, social mapping, motion and responsive layout with Base UI. Same behavior/data, primitives differ.'
  },
  'testimonial-section-baseui': {
    appearance: 'Single-testimonial carousel in a centered max-width-4xl region: heading/copy, one bordered quote card with five animated stars and quote icon, testimonial text/attribution, previous/next circular controls and three pill indicators whose active width expands.',
    motionAndInteraction: 'Previous/next wrap through three fixed entries; dot buttons select index. Current card exits left/fades and next enters from right over .3s using AnimatePresence mode wait; five stars pop/rotate with .1s stagger and quote icon scales in. Header reveals once on scroll. No reduced-motion support, autoplay or arrow-key navigation.',
    propsAndDefaults: 'No props; defaults to Sarah Johnson, CEO TechCorp, then Michael Chen and Emily Rodriguez; all five-star fabricated endorsements. Starts on first entry.',
    dependenciesAndAssets: '@base-ui/react/button; React useState; framer-motion AnimatePresence/motion; lucide ChevronLeft/ChevronRight/Quote/Star.',
    limitations: 'Testimonials, identities, employers and endorsements are sample copy, not real Flozio customer proof. Icon-only previous/next buttons and unlabeled dots lack accessible names/selected state; no live announcement of changed testimonial. No reduced-motion option; no data API or CTA.',
    flozioFit: 'conditional',
    fitRationale: 'Carousel interaction is available, but use only for genuine approved testimonials with attribution/consent. Add accessible labels/current state and reduced-motion behavior; consider static cards to avoid hiding evidence.',
    tags: ['testimonial-carousel','three-fixed-slides','manual-prev-next-dots','wraparound-index','animated-card-transition','five-star-rating','fake-customer-proof','missing-control-labels','no-reduced-motion'],
    evidence: 'Read complete 158-line Base UI source and registry record. Traced all three data entries, wraparound handlers, card/stars/quote animation, scroll-triggered header, controls and absent accessibility/reduced-motion behavior.'
  },
  'testimonial-section-shadcnui': {
    appearance: 'Same three-entry single-card testimonial carousel, with shadcn Card/CardDescription/Button primitives. Five stars and quote mark sit above quote and author; prev/next icons and three expanding-dot indicators below.',
    motionAndInteraction: 'Same wraparound selection and .3s left/right fade transition, staggered star pop, quote scale and once-only header reveal. Dot and arrow controls work on pointer/keyboard as buttons but have no accessible names/current-state semantics; no reduced-motion handling.',
    propsAndDefaults: 'No props. Same fixed fabricated five-star profiles and copy; starts with Sarah Johnson.',
    dependenciesAndAssets: 'Local shadcn Card/CardContent/CardDescription/CardHeader/Button; React useState; framer-motion; lucide carousel/quote/star icons.',
    limitations: 'All testimonial content and attribution are sample material, not Flozio proof. Prev/next buttons and dots need names/current indication; slide changes are not announced. No autoplay, no reduced-motion, no configurable source. UI primitive differences only versus Base UI.',
    flozioFit: 'conditional',
    fitRationale: 'Use only with authorized real endorsements. Make selected slide and controls accessible, honor reduced motion, and keep testimonials available if animation is suppressed.',
    tags: ['testimonial-carousel','three-fixed-slides','manual-prev-next-dots','animated-card-transition','shadcn-card','fake-customer-proof','missing-control-labels','no-reduced-motion'],
    evidence: 'Read complete 168-line shadcn implementation and registry entry; compared data, indices, transitions and controls to Base UI. Same functionality, local shadcn composition differs.'
  },
  'testimonials-block-baseui': {
    appearance: 'Four customer quote cards under “Client Testimonials” heading and trust copy, laid out one column then two columns. Each card has a faint decorative quote mark, initials avatar, name/company, five primary-color stars and quote text; cards are equal-height and bordered.',
    motionAndInteraction: 'Heading fades/rises once in view. Cards fade/rise from y=30 with .15s stagger; each star independently scales/fades once in view with index and star delay. Hover changes border and decorative quote tint. Static grid, no carousel actions and no reduced-motion support.',
    propsAndDefaults: 'No props. Four fixed names/roles and quoted customer claims, all 5-star. Initials generated by literals, no actual avatar/media source.',
    dependenciesAndAssets: 'framer-motion motion; lucide Quote/Star; Tailwind/theme tokens. No external assets or UI primitive dependency.',
    limitations: 'All names, client companies, five-star ratings and endorsements are unverified fabricated proof and must not be used as Flozio testimonials. No data prop/source or consent handling. Star icons have no accessible rating label. Motion lacks reduced-motion support.',
    flozioFit: 'conditional',
    fitRationale: 'Use the card hierarchy only with real consented customer quotes and verified attribution. Add a text rating/accessible star label and reduced-motion support; omit fake trust copy.',
    tags: ['testimonial-card-grid','four-static-quotes','responsive-two-column','staggered-scroll-reveal','five-star-rating','fake-customer-proof','no-reduced-motion'],
    evidence: 'Read complete 128-line Base UI source and registry record. Traced all testimonial data, two-column breakpoints, heading/card/star viewport animation delays, decorative elements and missing rating semantics/reduced motion.'
  },
  'testimonials-block-shadcnui': {
    appearance: 'Same four static quote cards and heading in a responsive two-column maximum grid, with local shadcn Card wrapper. Initials avatar, company line, five stars and decorative quote icon.',
    motionAndInteraction: 'Same once-only heading/card reveal, .15s card stagger, individually delayed star scale/fade and hover border/quote tint. No interactive carousel and no reduced-motion branch.',
    propsAndDefaults: 'No props; same four fixed, fabricated five-star testimonial records.',
    dependenciesAndAssets: 'Local shadcn Card; framer-motion; lucide Quote/Star; Tailwind/theme tokens.',
    limitations: 'Sample names, roles, customer identities and endorsements are not real Flozio evidence. Static data cannot be configured; ratings have no accessible textual equivalent; no reduced-motion behavior. Same content/interaction as Base UI.',
    flozioFit: 'conditional',
    fitRationale: 'Visual layout reference only with genuine approved quotes. Provide meaningful rating text and reduced-motion accommodations before use.',
    tags: ['testimonial-card-grid','four-static-quotes','responsive-two-column','shadcn-card','staggered-scroll-reveal','fake-customer-proof','no-reduced-motion'],
    evidence: 'Read complete 129-line shadcn source and registry record; compared its data and all animation paths with Base UI. Same static testimonials and motion, Card primitive differs.'
  },
  'theater-ticket-baseui': {
    appearance: 'Theater ticket card centered in a min-height-400px stage, horizontal at md and stacked vertically on mobile. Main “The Phantom of the Opera” portion includes premiere badge, venue/date/time/seat and decorative stardust texture; perforated divider separates a stub with pseudo-barcode and ADMIT ONE. Card rises/fades and scales slightly on hover; stub shifts right on hover.',
    motionAndInteraction: 'Outer ticket fades/rises .6s and scales 1.02 on hover; title slides in after .2s; stub translates x=5 on hover. Barcode has 12 bars whose widths/heights are randomized with Math.random during render, so visual pattern can change on rerender and can mismatch server/client hydration. No reduced-motion branch. No ticket purchase/validation action or real rip animation; perforations are static notches/dashed line.',
    propsAndDefaults: 'No props; static Phantom show, Royal Albert Hall, Dec 12, 19:30, seat A-24. Base UI barcode randomness is generated per render.',
    dependenciesAndAssets: 'framer-motion; lucide Calendar/Clock/MapPin/Star/Ticket; remote transparenttextures.com CSS background; Tailwind/theme tokens. No ticketing or barcode library.',
    limitations: 'All show/date/seat details are illustrative, not a real ticket. Barcode is decorative fake bars and randomly regenerated, not scannable; random rendering can cause hydration inconsistency. No purchase or validation behavior, reduced-motion handling, or configurable event data. Remote texture asset dependency. Mobile stacks the stub below divider.',
    flozioFit: 'conditional',
    fitRationale: 'Strong ticket-shaped information layout for a real event pass, but replace sample event with real data and remove/replace barcode with a genuine secure pass representation. Make the barcode deterministic and avoid claiming ticket validity.',
    tags: ['theater-ticket-layout','perforated-stub','mobile-stacked-orientation','fake-random-barcode','static-notches-not-rip','fictional-event-details','no-reduced-motion'],
    evidence: 'Read complete 124-line Base UI source and registry payload. Traced fixed ticket fields, breakpoints/divider, entrance/title/stub motion, decorative texture, role/labels and Math.random barcode generation.'
  },
  'theater-ticket-shadcnui': {
    appearance: 'Same Phantom theater ticket with responsive desktop-side/mobile-below stub, premiere label, show metadata, static perforation treatment and 12 deterministic barcode-like stripes. Local shadcn Badge replaces inline badge; pattern is deterministic based on index parity/modulo rather than random.',
    motionAndInteraction: 'Same .6s rise/fade, 1.02 outer hover scale, delayed title reveal and stub x=5 hover. No real ripping/booking action or reduced-motion branch. Unlike Base UI, bars use deterministic index arithmetic, avoiding rerender randomness/hydration mismatch.',
    propsAndDefaults: 'No props; fixed show, venue/date/time/seat. Twelve decorative lines have deterministic width pattern.',
    dependenciesAndAssets: 'Local shadcn Badge; framer-motion; lucide ticket metadata icons; remote transparenttextures.com pattern; Tailwind/theme tokens.',
    limitations: 'Ticket fields are fictional demo content, and barcode stripes are decorative/unscannable. No purchase/validation, props, or reduced-motion handling; remote texture may fail. Flavor improves determinism compared with Base UI but not ticket authenticity.',
    flozioFit: 'conditional',
    fitRationale: 'Use as an event-pass visual structure with real event data and a secure, genuine pass code/barcode implementation. Do not imply this decorative rendering grants admission.',
    tags: ['theater-ticket-layout','perforated-stub','mobile-stacked-orientation','deterministic-decorative-barcode','static-notches-not-rip','fictional-event-details','no-reduced-motion'],
    evidence: 'Read full 128-line shadcn implementation and registry entry and compared with Base UI. Confirmed identical event/motion structure but deterministic index-derived barcode bars and shadcn Badge.'
  },
  'timeline-block-baseui': {
    appearance: 'Responsive company timeline with centered “Our Journey” heading/copy, a vertical gradient line, five dated milestone cards alternating sides on desktop and running in one column beside the line on mobile, plus “And the journey continues...” pulsing footer. Cards have check icons, year pills, title/description.',
    motionAndInteraction: 'Header fades/rises on mount. Timeline observes once when 30% visible; line grows vertically over 1.5s, nodes pop in with spring and cards rise/fade with .2s index stagger. Every node halo and footer dot pulse indefinitely every 2s, independent of reduced-motion. Cards hover scale 1.02/lift 5px; card gradient child uses group-hover but parent lacks group class, while child has explicit whileHover opacity on its own target.',
    propsAndDefaults: 'No props. Fixed 2020–2024 fictional founding/customer/funding/expansion/AI events, including 1,000 customers, 20 countries, $10M funding and offices in five countries.',
    dependenciesAndAssets: 'React useRef; framer-motion motion/useInView; lucide Calendar/CheckCircle2; Tailwind/theme tokens. No external assets.',
    limitations: 'Every company milestone and numeric claim is fictional and cannot be presented as Flozio history. Infinite node/footer pulses ignore reduced-motion. Group-hover overlay selector does not match a parent group class; its inner whileHover may still respond only when pointer is directly over overlay. No data props or links. Desktop timeline is visually alternating but not navigable.',
    flozioFit: 'conditional',
    fitRationale: 'Useful alternating milestone layout once populated from approved company history. Remove unsupported dates/funding/customer claims, honor reduced motion for perpetual pulses, and correct card hover targeting if gradient is intended.',
    tags: ['company-history-timeline','five-static-milestones','alternating-desktop-layout','scroll-triggered-line-and-cards','infinite-node-pulses','fictional-funding-and-growth-claims','no-reduced-motion'],
    evidence: 'Read complete 184-line Base UI source and registry record including footer. Traced all milestone fixtures/claims, responsive alternation, observer threshold, line/node/card timings, infinite loops and group-hover mismatch.'
  },
  'timeline-block-shadcnui': {
    appearance: 'Same five-event alternating responsive timeline with gradient line, centered header, cards and pulsing future indicator; local shadcn Badge/Card primitives replace inline wrappers.',
    motionAndInteraction: 'Same header entrance, one-time 30%-in-view line reveal/card stagger/node spring, hover card scale/lift, and infinite 2s node/footer pulses. No reduced-motion handling. Hover gradient uses group-hover class though Card ancestor does not declare `group`, and child whileHover applies to overlay itself.',
    propsAndDefaults: 'No props; same hardcoded 2020–2024 company narrative, including 1,000 customers, 20 countries and $10M funding claims.',
    dependenciesAndAssets: 'Local shadcn Badge/Card; React useRef; framer-motion useInView/motion; lucide Calendar/CheckCircle2; Tailwind tokens.',
    limitations: 'All timeline events and figures are fictional claims, not Flozio history. Pulsing effects run with reduced-motion preference. `group-hover` styling has no declared group ancestor; data is fixed and no links/actions exist.',
    flozioFit: 'conditional',
    fitRationale: 'Good visual timeline pattern for real, approved company milestones. Replace demo history, add reduced-motion handling and configure real event data; fix the intended group-hover interaction.',
    tags: ['company-history-timeline','five-static-milestones','alternating-desktop-layout','shadcn-card','scroll-triggered-line-and-cards','infinite-node-pulses','fictional-growth-claims','no-reduced-motion'],
    evidence: 'Read complete 186-line shadcn source and registry record, including ending/footer. Compared event data and motion to Base UI; same implementation with Badge/Card and the same group-hover issue.'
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
