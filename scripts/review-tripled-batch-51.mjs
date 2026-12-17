import fs from 'node:fs'

const dir = 'component-research/tripled'
const catalogPath = `${dir}/catalog.json`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const reviews = {
  'toast-notification-shadcnui': {
    appearance: 'Centered demo “Show Notification” button opens a fixed top-right success toast with green check icon, “Success!” title, saved-changes copy and X dismiss control. Toast is a 20rem shadcn Card.',
    motionAndInteraction: 'Button shows toast and schedules it to disappear after 3 seconds; X closes immediately. Toast enters from y=-50 with opacity/scale and exits with opacity/scale over .2s using AnimatePresence. Repeated clicks create additional untracked timers, so an earlier timer can dismiss a newly reopened toast. No reduced-motion branch.',
    propsAndDefaults: 'No props, message/action callback, timing control or queue; fixed success copy and 3000ms dismissal.',
    dependenciesAndAssets: 'Local shadcn Button/Card; React useState; framer-motion AnimatePresence/motion; lucide CheckCircle2/X.',
    limitations: 'Displays a “saved” success claim without performing any save. Close icon button has no accessible name; toast lacks role=status/aria-live. Timer is not retained/cleared on manual close, repeat click or unmount; stale timer races can hide newer toast. Fixed card width plus 16px offset can overflow narrow viewport. No reduced-motion support or severity/action API.',
    flozioFit: 'conditional',
    fitRationale: 'Use as a small toast animation reference only for a real event. Add accessible announcement/dismiss label, timeout cleanup and queue policy, responsive sizing, reduced-motion handling, and truthful dynamic message.',
    tags: ['success-toast','fixed-top-right','3-second-auto-dismiss','stale-timeout-race','unnamed-close-button','no-live-region','fictional-save-claim','no-reduced-motion'],
    evidence: 'Read complete 49-line source and registry payload. Traced visibility state, repeated timeout scheduling, close action, entry/exit animations, fixed geometry, copy and accessibility omissions.'
  },
  'volume-component-shadcnui': {
    appearance: 'Max-width-md horizontal slider with label/current numeric value, filled accent track, draggable circular thumb that enlarges on hover/drag, drag-only value tooltip and min/max labels. Clicking the track moves the fill/thumb with a 300/30 spring.',
    motionAndInteraction: 'Pointer drag reads Framer Motion x MotionValue and converts it to stepped range value; track click calculates relative x and animates thumb. onChange fires only when drag value changes, but fires on every track click. No keyboard handling or reduced-motion branch; dragging is pointer-based. `dragConstraints` uses trackRef; a separately declared constraintsRef is unused.',
    propsAndDefaults: 'min=0, max=100, step=1, defaultValue=0, optional onChange/className, label="Volume". Local state initializes once from defaultValue; later prop changes do not synchronize. valueToPosition/positionToValue do not validate equal min/max, zero width, nonpositive step or min-relative step alignment.',
    dependenciesAndAssets: 'React useEffect/useRef/useState; framer-motion animate/motion/useMotionValue/useTransform; local cn; Tailwind/theme tokens.',
    limitations: 'Missing role=slider, tabIndex, keyboard support, aria min/max/current value and label htmlFor relation, so it is not an accessible slider. Not controlled. Step rounding uses round(raw/step)*step rather than min-relative increments. Invalid range/zero-width/step can yield NaN or division errors. Drag tooltip has no AnimatePresence exit. No reduced-motion handling.',
    flozioFit: 'conditional',
    fitRationale: 'Visual starting point for a true volume control only after implementing accessible slider semantics/keyboard operation, validation and controlled state. Respect reduced motion and ensure the audio consumer receives updates.',
    tags: ['draggable-range-slider','track-click','spring-thumb','default-value-only','missing-slider-semantics','step-alignment-edge-case','invalid-range-risk','no-reduced-motion'],
    evidence: 'Read complete 159-line source and registry record. Traced prop defaults/state, value-position conversions, track-click/drag callbacks, motion constraints/fill/tooltip, stale default behavior and markup semantics.'
  },
  'weather-dashboard-shadcnui': {
    appearance: 'Full-viewport weather dashboard with coastal-outlook header/location/time, Today/Week/Radar buttons and Refresh; current condition/temperature/sunrise/sunset plus four metric cards; Recharts hourly temperature/feels-like area chart and eight hourly cards; seven-day outlook with export button; three air-quality metrics and two alert cards with severity labels. Glass cards, subtle entrance stagger, responsive metric/hourly/weekly subgrids.',
    motionAndInteraction: 'All sections and nested lists animate in with .1s stagger/.2s delay; metric and weekly cards lift on hover. Today/Week/Radar buttons are pressed-state visuals only; `activeView` is a constant "today". Refresh handler returns undefined; Export has no handler. Chart renders fixed hourly values; no refresh, radar or forecast behavior. No reduced-motion branch.',
    propsAndDefaults: 'No props. `STATIC_WEATHER_DATA` is hardcoded July 12–18, 2024 San Francisco forecast, air-quality readings and alerts. `updatedMinutesAgo` computes current elapsed time from that frozen date and can say hours/days, while UI claims “Live radar calibrated” and “Live monitoring.” `formatHour/Day/Time` use viewer locale/timezone, not San Francisco timezone. The weather condition icon in current conditions is always Sun, although a condition field exists.',
    dependenciesAndAssets: 'React useMemo; local shadcn Badge/Button; framer-motion motion/Variants; Recharts Area/AreaChart/CartesianGrid/ResponsiveContainer/Tooltip/XAxis; lucide weather/metric icons; Intl.DateTimeFormat. No weather API or external image assets.',
    limitations: 'All readings, location, date and alerts are static and very stale; “live” claims are false. Today/Week/Radar, Refresh and Export controls are inert. No API/loading/error/update state, location/timezone selection or unit conversion. Air quality and weather warnings must not be treated as current/safety advice. Main wrapper uses aria-live=polite over a very large dashboard, potentially announcing extensive static content; duplicate chart gradient ID can collide across multiple instances. No reduced-motion support. Current-weather icon ignores the stored condition.',
    flozioFit: 'reject',
    fitRationale: 'Do not reuse as a live weather product or source of safety guidance. As a visual reference only, the card/chart/forecast hierarchy is useful; a real implementation requires authoritative weather/air-quality APIs, timestamps, timezone/units, actual controls and verified alerts.',
    tags: ['weather-dashboard','hourly-recharts-area-chart','weekly-forecast','air-quality-and-alerts','responsive-metric-cards','hardcoded-2024-data','false-live-claims','inert-view-refresh-export-controls','no-reduced-motion','stale-safety-data-risk'],
    evidence: 'Read all 950 source lines in four chunks and registry payload. Traced complete static weather fixture, formatters/timezone behavior, activeView constant, metrics/chart/forecast/air-quality/alerts rendering, every button handler, updated-time computation, accessibility region and motion.'
  },
  'web-performance-page-shadcnui': {
    appearance: 'Performance-report page with “Audit Complete” header and unlabeled download/Run Audit buttons; four Core Web Vitals cards, 92-point circular score, a five-resource file/size/time breakdown and four groups of static optimization tips over faint glassy background gradients.',
    motionAndInteraction: 'Header fades/rises; cards and sections use parent stagger, vital cards lift on hover, and score ring animates dash offset over 1.5s. Download and Run Audit buttons have no handlers; metrics/resources/tips never change. No reduced-motion branch.',
    propsAndDefaults: 'No props. Hardcoded LCP 1.2s, FID 12ms, CLS .04, INP 180ms, score 92, “Excellent Performance”, five resource names/sizes/times and static tips. No Performance API, Lighthouse integration, audit state or actual export.',
    dependenciesAndAssets: 'Local shadcn Badge/Button; framer-motion motion/Variants; lucide Activity/AlertCircle/CheckCircle2/Code2/Download/FileCode/FileImage/FileType/Layout/Lightbulb/Smartphone/Zap; inline SVG score ring; Tailwind/theme tokens.',
    limitations: 'The page does not measure performance; all vitals, score and resources are fictional sample data presented as an audit. “Audit Complete,” “Run Audit,” and the download icon imply behavior that is absent; download button is unlabeled. FID is shown alongside INP with explanatory copy but no data provenance. No page URL/collection period, data source, loading/error state, or reduced-motion handling.',
    flozioFit: 'conditional',
    fitRationale: 'Useful as a reporting dashboard layout only if connected to genuine web-vitals/resource data. Do not present the static values as results; implement audit/export controls and provide provenance and reduced-motion behavior.',
    tags: ['performance-report-dashboard','web-vitals-cards','svg-score-ring','resource-breakdown','static-optimization-tips','all-metrics-fabricated','inert-audit-and-export','no-reduced-motion'],
    evidence: 'Read all 462 lines of implementation and registry payload in chunks. Traced header controls, four static vital cards, score ring math, fixed resource array/tips, layout, motion variants and confirmed no browser/performance API calls.'
  },
  'wizard-form-shadcnui': {
    appearance: 'Responsive four-step account-setup wizard: centered title, left progress sidebar with step icons/status line, glass card, right content form and Back/Next Step/Submit footer. On narrow screens sidebar moves above content. Steps are Personal Info, Address, Preferences and Review.',
    motionAndInteraction: 'Initial outer card fades/scales in; step content switches by keyed motion div and enters from x=20; progress lines animate height as previous steps complete and icons hover-scale. Back/Next change currentStep with no validation. Preference radios are native, but fields are uncontrolled and their steps unmount, so typed values are discarded when leaving a step. Review shows hardcoded John Doe/address values regardless of inputs. Final Submit button invokes handleNext, which does nothing at step 4. No reduced-motion branch.',
    propsAndDefaults: 'No props/data callbacks. Four fixed steps. Required asterisks are decorative only; inputs lack `required` attributes. Personal/address fields have htmlFor-derived IDs, but duplicate labels/instances can collide. Radio choices are local native controls with no persisted/state-backed choice. Review is fixed sample content.',
    dependenciesAndAssets: 'Local shadcn Badge/Button/Input/Label/cn; React useState; framer-motion motion/Variants; lucide ArrowLeft/ArrowRight/Check/FileCheck/MapPin/Settings/User; Tailwind/theme tokens.',
    limitations: 'Not a functional form workflow: no validation, form element/submission, state collection, persistence, or successful final action. User entries disappear on step change and review is unrelated static data. Step progress is not exposed with current-step ARIA semantics; animated motion ignores reduced-motion preference. Required markers do not enforce required fields. Heading id/step IDs are not connected to progress controls.',
    flozioFit: 'conditional',
    fitRationale: 'The stepper/sidebar and responsive form-panel structure can guide a real onboarding flow, but implement durable field state, validation, semantic form submission, real review data, accessible progress/current-step status and reduced-motion handling before using it.',
    tags: ['four-step-wizard','responsive-sidebar-stepper','animated-step-transitions','uncontrolled-fields-data-loss','hardcoded-review-step','no-validation','inert-submit','missing-current-step-semantics','no-reduced-motion'],
    evidence: 'Read all 396 implementation lines in chunks and registry payload. Traced step definitions/navigation bounds, input IDs/attributes, unmounted step panels, radio groups, hardcoded ReviewItem values, final Submit handler, progress display and motion variants.'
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
