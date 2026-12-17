import fs from 'node:fs'

const dir = 'component-research/tripled'
const catalogPath = `${dir}/catalog.json`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const reviews = {
  'stats-counter-block-baseui': {
    appearance: '“Our Impact” proof section with four count-up cards (50,000+ Active Users, 120+ Countries, 98% Satisfaction, 25+ Awards), tinted icons, soft gradient blobs, hover underline and an attributed CEO quote. Cards are one column then two columns; there is no four-column layout.',
    motionAndInteraction: 'Header/cards/quote fade-rise on mount with card .1s stagger. Each count begins at 0 when its own span enters view and increments at ~16ms intervals toward target over nominal 2s; interval clears at end/unmount. Card background glow loops scale/rotate over 4s infinitely without reduced-motion check; gradient overlay, counter pulse and bottom line respond to hover/viewport. No reduced-motion branch.',
    propsAndDefaults: 'No props. Fixed numeric claims, supporting descriptions, “real people/businesses/success stories” quote attributed to “Our CEO”. Counter value/suffix are internal. Grid is sm 2-column and lg still 2-column.',
    dependenciesAndAssets: 'React useEffect/useRef/useState; framer-motion motion/useInView; lucide Award/Globe/TrendingUp/Users; Tailwind/theme tokens.',
    limitations: 'Every statistic, trust statement and CEO quote is fictional sample proof and must never be presented as Flozio evidence. No data props/source and no reduced-motion handling despite infinite glow animation. Counter interval is approximate and has no aria-live semantics; formatted number changes each tick. Description claims it is animated but grid intentionally remains at most two columns.',
    flozioFit: 'conditional',
    fitRationale: 'Visual pattern only after Flozio has approved, attributable metrics. Remove all unsupported claims, wire metrics from an authoritative data source, respect reduced-motion, and consider announcing only the final count to assistive technology.',
    tags: ['statistics-proof-section','four-count-up-cards','2-second-interval-counter','two-column-grid','infinite-glow','fictional-metrics-and-ceo-quote','no-reduced-motion'],
    evidence: 'Read complete 209-line Base UI implementation and registry payload. Traced all four values, quote, counter interval lifecycle/trigger, card stagger/hover/background loop, grid breakpoints and lack of reduced-motion/data props.'
  },
  'stats-counter-block-shadcnui': {
    appearance: 'Same four count-up proof cards, “Our Impact” heading and CEO quote as Base UI, built with local shadcn Badge/Card primitives. It remains a two-column maximum grid despite registry/card count.',
    motionAndInteraction: 'Same on-mount heading/card/quote entrances, per-card in-view 2s interval counters, 4s infinite background orb, hover overlay/underline and counter pulse. No reduced-motion branch. Data and behavior match Base UI.',
    propsAndDefaults: 'No props; same fixed user/country/satisfaction/award numbers and fabricated CEO quote. No configurable metrics or source.',
    dependenciesAndAssets: 'Local shadcn Badge/Card; React hooks; framer-motion useInView/motion; lucide statistics icons; Tailwind/theme tokens.',
    limitations: 'All numbers, satisfaction and CEO endorsement are fictional and not Flozio proof. No motion preference support; counter updates every ~16ms without live-region strategy. Maximum grid is two columns. Flavor differs through UI primitives only.',
    flozioFit: 'conditional',
    fitRationale: 'Use only with approved real metrics and attribution. Integrate authoritative data, remove the unsubstantiated quote, handle reduced motion, and avoid noisy screen-reader announcements during the count.',
    tags: ['statistics-proof-section','four-count-up-cards','2-second-interval-counter','two-column-grid','shadcn-card','infinite-glow','fictional-metrics-and-ceo-quote','no-reduced-motion'],
    evidence: 'Read complete 211-line shadcn source and registry record; compared fixed metrics, counter helper, motion and grid with Base UI. Same behavior, with shadcn Badge/Card surfaces.'
  },
  'stats-section-baseui': {
    appearance: 'Editorial proof-in-metrics section with centered glass pill, headline and explanatory copy over two softly blurred, oversized ambient gradient circles. Four large glass cards in a one/two/two-column grid present 52K+ active teams, 99.97% uptime, 162 industry launches and 1,240+ reusable primitives with icon, label and description.',
    motionAndInteraction: 'Section content reveals once at -20% viewport margin with fade/rise, cards stagger .14s and spring upward from y=28/blur 6px, icons overshoot from scale .6, and two ambient blurred circles loop 10s/12s. Reduced-motion turns reveal/card/icon transitions to immediate opacity/no movement and suppresses ambient loops; uses MotionConfig only indirectly through explicit variants.',
    propsAndDefaults: 'No props. Four fixed, precise statistics and supporting marketing claims are hardcoded; generated heading/description IDs connect section with aria-labelledby/aria-describedby.',
    dependenciesAndAssets: 'framer-motion useInView/useReducedMotion/motion/Variants; React useId/useMemo/useRef; lucide Award/TrendingUp/Users/Zap; Tailwind tokens; no image assets.',
    limitations: 'Specific figures and reliability/recognition statements are unverified promotional claims, not Flozio facts. No data API or provenance. Values are static text, correctly not animated, but `dl` contains an sr-only dt then repeated label as dd rather than using separate dt semantics. Motion is gated for reduced preference. Two-column max grid.',
    flozioFit: 'conditional',
    fitRationale: 'A strong restrained glass metrics layout and reduced-motion pattern once there are real, attributable Flozio metrics. Replace all hardcoded claims from a reviewed source and correct definition-list semantics.',
    tags: ['glass-metrics-section','four-static-stat-cards','blurred-ambient-background','scroll-reveal','staggered-spring','reduced-motion-support','fabricated-precise-claims','two-column-grid'],
    evidence: 'Read complete 225-line Base UI implementation and registry payload in chunks. Traced all four fixed metrics, viewport/reveal variants, blur/icon animation, reduced-motion branches, ambient loop timings, generated section IDs and description-list markup.'
  },
  'stats-section-shadcnui': {
    appearance: 'Same glass “Proof in metrics” section and four statistic cards, with local shadcn Card inside each list item. Centered headline, two blurry ambient circles and responsive maximum two-column card grid.',
    motionAndInteraction: 'Same once-only reveal at -20% margin, staggered fade/rise/blur cards, icon overshoot, and 10s/12s ambient loops; reduced-motion makes content static/immediate and suppresses loops. No live interaction.',
    propsAndDefaults: 'No props; fixed 52K+, 99.97%, 162 and 1,240+ values and promotional descriptions. Section IDs are generated and referenced for accessible naming/description.',
    dependenciesAndAssets: 'Local shadcn Card; framer-motion; React useId/useMemo/useRef; lucide statistics icons; Tailwind/theme tokens.',
    limitations: 'Precise sample numbers and trust/reliability claims are not verified product evidence. No data props/provenance. Definition list repeats the label in a dd rather than associating it as term for value. Reduced-motion behavior is present. Flavor change is mostly primitive composition.',
    flozioFit: 'conditional',
    fitRationale: 'Good visual pattern for real approved proof points; source figures must come from an accountable source and be replaced. Improve definition-list semantics before use.',
    tags: ['glass-metrics-section','four-static-stat-cards','shadcn-card','blurred-ambient-background','scroll-reveal','staggered-spring','reduced-motion-support','fabricated-precise-claims'],
    evidence: 'Read complete 226-line shadcn implementation and registry entry; compared metrics, animation variants, IDs and markup to Base UI. Same motion and content, shadcn Card wrapper differs.'
  },
  'synced-lyric-captions-shadcnui': {
    appearance: 'Large caption-player panel with title/status, settings and mute controls, optional audio volume slider, expandable playback-speed choices, 280/320px caption window showing up to five most recent lines and next-line preview, timeline with cue markers, current/duration labels and restart/±5/±10/play controls.',
    motionAndInteraction: 'Sorts script by time; current caption is the last cue at/before currentTime+.01. With audioSrc it constructs Audio, follows timeupdate/metadata/play/pause/ended, supports volume, mute, speed, play/pause/restart/seeks, timeline click and caption-line click-to-seek. Without audio it simulates time using requestAnimationFrame and playbackRate until duration. Progress region supports ArrowLeft/Right, Home and End. Captions enter/exit with blur/vertical/scale transitions; settings panel animates height. No reduced-motion branch. Audio play rejection is not handled.',
    propsAndDefaults: 'Optional script ({time,text,speaker?}[]) defaults to six lines at 1–21 sec; optional audioSrc; title defaults Enhanced Synced Captions. Fallback duration is last cue time+3 sec; playback starts paused, volume1, rate1, unmuted. Playback speed options .5/.75/1/1.25/1.5/2.',
    dependenciesAndAssets: 'React useEffect/useMemo/useRef/useState; browser Audio, requestAnimationFrame, DOM events; framer-motion AnimatePresence/motion; local shadcn Button/cn; lucide playback/settings/volume icons. Optional caller-provided audio asset.',
    limitations: 'Without an audioSrc it is a simulated timer, not audio synchronization. Script times/text are not validated (negative/duplicate/NaN cases can confuse keys, duration and active line); empty script yields 3s fallback. Timeline click divides by width without zero guard and does not clamp computed percent. `audio.play()` promise rejection is unhandled; changing audioSrc does not explicitly reset all playback state. Two identical sm:h-[320px] classes are duplicated. No reduced-motion handling; several aria-live captions may repeatedly announce past lines. `End` uses handleSkip(duration), which clamps to duration.',
    flozioFit: 'conditional',
    fitRationale: 'Potentially useful for an actual timed transcript/audio walkthrough, but use true media timestamps and robust validation/error/loading states. Keep captions readable without motion, validate and clamp seeks, avoid noisy live announcements, and respect reduced-motion.',
    tags: ['audio-synced-captions','simulated-timer-without-audio','playback-speed-volume-mute','seekable-script-lines','keyboard-progress-slider','caption-entrance-exit','unhandled-audio-play-rejection','no-reduced-motion'],
    evidence: 'Read complete 548-line source and registry payload. Traced script sorting/duration, audio setup/events/cleanup, RAF fallback, active/visible cues, every playback/settings/seek handler, slider keyboard and ARIA, caption display and animation.'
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
