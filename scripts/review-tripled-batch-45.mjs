import fs from 'node:fs'

const dir = 'component-research/tripled'
const catalogPath = `${dir}/catalog.json`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const reviews = {
  'projects-block-baseui': {
    appearance: 'Single centered project showcase card: wide 16:9 grayscale Unsplash image, title/description, technology pills, and a bottom-gradient overlay with demo/GitHub round buttons. Hover zooms the image, reveals links and tints title; card has a bordered surface.',
    motionAndInteraction: 'Card fades/rises 30px over .5s on mount; image scales to 1.1 over .4s on hover; overlay fades in on group hover; action links scale on hover/tap. Both links are hardcoded href="#". Overlay is hover-only and not exposed by keyboard focus; no reduced-motion branch.',
    propsAndDefaults: 'No props. One hardcoded E-Commerce Platform demo project, fixed tags React/Node.js/PostgreSQL/Stripe, stock image and # demo/GitHub links.',
    dependenciesAndAssets: 'framer-motion motion; lucide ExternalLink/Github; remote Unsplash image; Tailwind/theme tokens. No external data or routing.',
    limitations: 'Placeholder links both point to #; icon-only anchors have no accessible name. Hover-only link reveal excludes keyboard focus. The single sample project and feature claims are not Flozio facts; no configuration props, no reduced-motion support, and no image failure fallback.',
    flozioFit: 'conditional',
    fitRationale: 'Visual reference for one featured case study if Flozio has a verified project to show. Prefer the configurable Project Card for a real list; provide meaningful destination/accessible labels and reduced-motion support.',
    tags: ['featured-project-card','grayscale-image','hover-zoom','hover-only-action-overlay','inert-placeholder-links','single-static-record','no-reduced-motion'],
    evidence: 'Read complete 72-line Base UI source and registry payload. Traced static project object, image and hrefs, mount/hover/tap transitions, group-hover link reveal, tag layout and absent props/handlers.'
  },
  'projects-block-shadcnui': {
    appearance: 'Same single project showcase as Base UI, with local shadcn Card and Badge primitives instead of inline card/tag markup. Grayscale landscape image, hover zoom/gradient overlay, centered demo/source icons and fixed project text.',
    motionAndInteraction: 'Same fade/rise on mount, hover image zoom, group-hover overlay, and hover/tap scaling of links. Both hardcoded anchors target #; no keyboard-focus reveal or reduced-motion branch. Behavior matches Base UI.',
    propsAndDefaults: 'No props. Same hardcoded E-Commerce Platform, description, four technology tags, remote Unsplash image, and # demo/source links.',
    dependenciesAndAssets: 'Local shadcn Card/Badge; framer-motion motion; lucide ExternalLink/Github; remote Unsplash image; Tailwind/theme tokens.',
    limitations: 'Fictional example project and placeholder links; icon-only actions lack explicit accessible names and are revealed only by hover. No reduced-motion branch, configurable content, or image fallback. Flavor is a primitive/surface change only.',
    flozioFit: 'conditional',
    fitRationale: 'Can inform a single featured Flozio case study after replacing demo content with verified work. Make anchors real and labeled, reveal actions on focus, and respect reduced motion.',
    tags: ['featured-project-card','grayscale-image','hover-zoom','hover-only-action-overlay','shadcn-card','inert-placeholder-links','single-static-record','no-reduced-motion'],
    evidence: 'Read complete 71-line shadcn source and registry entry; compared with Base UI. Same content and motion; Card/Badge primitives replace hand-authored wrappers.'
  },
  'reactive-background-grid-shadcnui': {
    appearance: 'A fixed-height (24rem) rounded panel with faint CSS radial dot field by default or a crosshatch line grid when dots=false. Pointer-near dots grow/fade brighter; clicks emit expanding, fading circular outlines from the click point.',
    motionAndInteraction: 'Mouse move calculates pointer position relative to panel and updates every dot’s scale/opacity based on 30%-normalized distance, with spring stiffness 300/damping 25; leaving resets hover state. Click appends ripple expanding scale 0→4 and opacity .8→0 over .6s; state removes it after 600ms. No touch, keyboard interaction, reduced-motion handling or pointer listener separation.',
    propsAndDefaults: 'Props dots=true and density=20. density is used as rows and columns (density squared motion.div elements) and background spacing; intended as a positive integer. Default makes 400 animated dots plus CSS pattern.',
    dependenciesAndAssets: 'React useState/MouseEvent; framer-motion AnimatePresence/motion; CSS gradients and Tailwind/theme tokens; no image assets.',
    limitations: 'Each pointer move triggers React state updates for all density² dots; large density values can be expensive, and zero/negative/noninteger density is not validated (division/array sizing errors). Ripples use Date.now IDs, which can collide for same-millisecond clicks, and uncanceled timeouts can set state after unmount. Effect is mouse-only, no reduced-motion branch; no semantic/interactive role despite pointer response.',
    flozioFit: 'conditional',
    fitRationale: 'Use as a contained ambient background for a low-priority decorative demo area, not as a primary interaction or behind essential text. Keep density modest, stop using motion under reduced-motion, add touch/keyboard behavior only if clicks communicate meaningful action.',
    tags: ['reactive-background','dot-or-line-grid','pointer-proximity','click-ripples','density-squared-elements','mouse-only','performance-sensitive','no-reduced-motion'],
    evidence: 'Read complete 136-line implementation and registry payload. Traced both pattern branches, density array/grid math, pointer distance calculation, spring values, click origin/ripple timing, state cleanup, and absence of accessibility/reduced-motion routes.'
  },
  'resume-card-baseui': {
    appearance: 'Full profile-style CV in a centered max-width-4xl panel: avatar and identity/contact/social controls, three experience entries, four featured project cards, grouped technical skills, education/credentials, and language proficiency bars. Sections are separated; layout shifts from centered stacked header to side-by-side at medium width, project/language grids at small/medium breakpoints.',
    motionAndInteraction: 'Major sections fade/rise 20px with .08s stagger on mount; avatar scales on hover; project tiles lift 4px on hover; four language bars grow from zero to their fixed percentages over 1s with stagger. Social and Download PDF buttons have no handlers and social URLs are defined but unused. Project tiles show pointer cursor and hover but are not links/buttons. No reduced-motion support.',
    propsAndDefaults: 'No props. Hardcoded John Doe identity/contact, remote avatar, three fictitious jobs with quantified metrics, four project names/descriptions/star counts, skills, education/GPA/credentials and language/fluency percentages. Social destinations are #. Download PDF is inert.',
    dependenciesAndAssets: '@base-ui/react/avatar; local NativeButton and in-file Separator/Badge helpers; framer-motion; lucide Download/Github/Globe/Linkedin/Mail/MapPin/Phone/Star; remote UploadThing avatar URL; Tailwind/theme tokens.',
    limitations: 'All personal data, work claims, percentages, project popularity, GPA and credentials are demo content. Social links are not wired into buttons; download is inert; cursor-styled project tiles have no action. No data props, print/PDF generation, or reduced-motion path; avatar depends on a remote image. Several progress bars communicate unvalidated proficiency percentages without a numeric accessible value.',
    flozioFit: 'conditional',
    fitRationale: 'A detailed CV/profile layout reference if Flozio supports truthful user profiles. Populate from actual user-owned data, make social links and projects navigable, implement real export, ensure proficiency bars have accessible values, and add reduced-motion behavior.',
    tags: ['interactive-resume-layout','experience-projects-skills-education','language-progress-bars','staggered-entrance','hover-project-tiles-without-action','inert-social-download-controls','fictional-profile-data','no-reduced-motion'],
    evidence: 'Read complete 437-line Base UI source in chunks and registry payload. Inspected all data arrays, helper components, avatar/fallback, contact/social/download controls, each rendered section, project tile semantics, language width animation and responsive classes.'
  },
  'resume-card-shadcnui': {
    appearance: 'Same long profile-CV composition: avatar/identity/contact, three work entries, four featured project tiles, skills, education and language progress. Uses shadcn Avatar/Badge/Button/Separator; Base UI uses Avatar plus custom Badge/Separator/NativeButton. Shadcn sample avatar is github.com/shadcn.png; Base UI uses an UploadThing URL.',
    motionAndInteraction: 'Same section fade/rise stagger, avatar hover scale, project hover lift and animated language bars. Social and Download PDF buttons remain inert; project cards are pointer-styled divs, not navigation. No reduced-motion support. No meaningful motion/interaction flavor difference.',
    propsAndDefaults: 'No props. Same John Doe sample data and most experience/projects/skills/education/language values as Base UI. Fixed avatar source differs; social URLs remain # and unused; Download PDF is not implemented.',
    dependenciesAndAssets: 'Local shadcn Avatar/Badge/Button/Separator; framer-motion; lucide profile/download icons; remote GitHub avatar; Tailwind/theme tokens.',
    limitations: 'Sample biography, metrics, GPA, credential and star counts are fictional. Social/download buttons have no destination/action; project cards have no interaction despite pointer cursor. Language bars lack accessible numeric values. No data API or reduced-motion handling; avatar loads remotely.',
    flozioFit: 'conditional',
    fitRationale: 'Good information hierarchy reference for a real CV/profile page. Use only verified user-supplied details, wire social/project/export actions, expose proficiency values accessibly, and add reduced-motion handling.',
    tags: ['interactive-resume-layout','experience-projects-skills-education','language-progress-bars','staggered-entrance','hover-project-tiles-without-action','inert-social-download-controls','fictional-profile-data','shadcn-primitives','no-reduced-motion'],
    evidence: 'Read complete 405-line shadcn source in chunks and registry payload, comparing it with Base UI. Data/render hierarchy and motion are equivalent except avatar URL, Avatar/Badge/Button/Separator primitives, and minor spacing/class differences.'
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
