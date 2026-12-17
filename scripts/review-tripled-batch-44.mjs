import fs from 'node:fs'

const dir = 'component-research/tripled'
const catalogPath = `${dir}/catalog.json`
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const reviews = {
  'professional-resume-baseui': {
    appearance: 'Formal single-column resume with centered name/title/contact row, horizontal separators, then Professional Summary, two Experience entries with bullet achievements, two-column Technical Skills at medium widths, Education, Certifications, and a centered Download PDF button. Spacious vertical rhythm; content is long and text-forward.',
    motionAndInteraction: 'All major content sections are variants children of a parent stagger container: each fades in and rises 10px over .5s, with .1s stagger on mount. Contact details are plain text, not links. Download PDF is rendered as a button but has no handler and does not download. No reduced-motion handling.',
    propsAndDefaults: 'No props. Entire resume is static Alex Morgan sample data: contact details, summary, two jobs, quantified 100k daily users/40% savings/25% engagement claims, skills, degree and certifications. “Download PDF” is only a visual CTA.',
    dependenciesAndAssets: 'Local Base UI NativeButton; framer-motion motion/Variants; lucide Download/Globe/Linkedin/Mail/MapPin/Phone; local Separator helper; Tailwind/theme tokens. No PDF generation, download asset, or contact links.',
    limitations: 'The name, contact, employment, quantified accomplishments and credentials are placeholder claims and must not be represented as Flozio or real-person evidence. Contact values cannot be clicked; PDF button is inert. No configurable resume data or print/download implementation. Motion ignores reduced-motion preference. Contact icon/value rows lack semantic links and section headings are not wrapped as a document landmark.',
    flozioFit: 'conditional',
    fitRationale: 'Useful as a resume/CV content hierarchy and motion reference, not a drop-in page. Only use for an actual profile feature with user-supplied data; implement real contact links and PDF/print behavior, remove fabricated credentials, and respect reduced motion.',
    tags: ['resume-template','single-column','experience-bullets','skills-grid','staggered-entrance','static-person-data','fabricated-achievements','inert-download-cta','no-reduced-motion'],
    evidence: 'Read complete 227-line Base UI source and registry payload. Traced all static resume fields and claims, full section order, responsive skill grid, motion variants, helper separator, custom NativeButton and lack of contact/download handlers or data props.'
  },
  'professional-resume-shadcnui': {
    appearance: 'Same centered-profile, summary, experience, skills, education and certification resume composition and Alex Morgan sample content as Base UI. Uses the local shadcn Separator and Button primitives; otherwise layout and text treatment match.',
    motionAndInteraction: 'Same whole-page section stagger/fade-rise on mount. All contact fields remain plain text; Download PDF button is inert. No reduced-motion handling. Flavor change is limited to shadcn Separator/Button surfaces and exported component naming.',
    propsAndDefaults: 'No props. Fixed Alex Morgan sample resume with fictional contact and employment details, achievement metrics and credentials. No live data or functioning PDF action.',
    dependenciesAndAssets: 'Local shadcn Button/Separator; framer-motion motion/Variants; lucide contact/download icons; Tailwind/theme tokens. No PDF library or assets.',
    limitations: 'Sample resume identity, metrics and qualifications are not verified facts and cannot be reused as Flozio claims. Contact data is not linked, download control does nothing, resume cannot be populated through props, and animation lacks reduced-motion behavior.',
    flozioFit: 'conditional',
    fitRationale: 'Reference for a structured resume page if a real profile feature is in scope. Replace all sample details with user content, provide actual downloadable/print output and contact links, and add reduced-motion support.',
    tags: ['resume-template','single-column','experience-bullets','skills-grid','staggered-entrance','static-person-data','fabricated-achievements','inert-download-cta','no-reduced-motion'],
    evidence: 'Read complete 222-line shadcn source and registry entry; compared all resume data and section markup with Base UI. Content and animation are equivalent; only local primitive implementation/export name differs.'
  },
  'profile-page-shadcnui': {
    appearance: 'Profile header composition with 15-second animated multicolor gradient cover, generated SVG turbulence grain overlay, overlapping circular avatar with online-status dot, name/handle, Follow/Message/more buttons, bio, location/site/joined metadata, and fixed Following/Followers/Posts statistics. Header stacks responsively; bio/statistics use a two-column grid at medium widths. Despite registry description, source contains no posts feed.',
    motionAndInteraction: 'Cover background cycles through four gradients and back over 15s linearly/infinite unless reduced motion is requested. Avatar scales/fades in after .2s. Follow toggles local boolean and label/style; Message and More have no handlers, website uses href="#". Avatar entrance is not reduced-motion gated.',
    propsAndDefaults: 'No props. Fixed Moumen Soliman identity, bio, github.com/shadcn.png avatar, San Francisco location, March 2024 join date, fixed stats and placeholder site href. Follow defaults false; no posts rendered.',
    dependenciesAndAssets: 'Local shadcn Avatar/Button and cn; framer-motion motion/useReducedMotion; lucide Calendar/Link/MapPin/MoreHorizontal/UserPlus; React useState; SVG turbulence data-URI noise texture; remote GitHub avatar.',
    limitations: 'Profile identity, stats, online presence and biography are sample data, not verified facts. Message and More appear actionable but do nothing; site is a # link. Follow is only local presentation state, not a real relationship action. Registry claims a posts feed but implementation has none. Animated cover uses reduced-motion handling, avatar entrance does not. Online indicator has role img/label but no dynamic presence source.',
    flozioFit: 'conditional',
    fitRationale: 'Useful profile header treatment and generated grain/gradient reference for a real author or team profile. Feed this from truthful profile data, wire follow/message/options and website, remove unsupported stats/presence, and gate all motion.',
    tags: ['profile-header','animated-gradient-cover','svg-noise-texture','avatar-overlap','local-follow-toggle','fixed-demo-stats','inert-message-and-menu','no-post-feed-despite-description','partial-reduced-motion'],
    evidence: 'Read complete 210-line source and registry payload. Traced gradient keyframes and reduced-motion branch, generated SVG texture, avatar/status, all profile copy/stats, follow state and remaining button/link destinations; confirmed no post-feed implementation exists.'
  },
  'project-card-baseui': {
    appearance: 'Glass-like project card up to 400px wide with 16:9 image, rounded bordered translucent surface, hover gradient overlay and centered circular demo/GitHub icon links, then title, two-line-clamped description and wrapping tag chips. Image zooms on hover; border/shadow tint emphasizes.',
    motionAndInteraction: 'Card fades/rises 20px on mount over .4s. Hover scales image 1.1 over .5s, reveals gradient and icon links over .3s; links scale on hover/tap. Link overlay is CSS hover-only, so keyboard focus does not reveal it. No reduced-motion branch. Links render only when their corresponding URLs are truthy.',
    propsAndDefaults: 'Optional title, description, tags, image, links {demo,github}, className. Defaults are an E-Commerce Platform, description claiming payments/inventory, React/Node/Postgres/Stripe tags, remote Unsplash image and demo/github href="#". An explicit empty links object hides both actions.',
    dependenciesAndAssets: '@uitripled/utils cn; framer-motion motion; lucide ExternalLink/Github; remote Unsplash image by default; Tailwind/theme classes.',
    limitations: 'Default demo and GitHub links point to #. Icon-only anchors have title attributes but no explicit accessible name; hover-only opacity can leave them invisible to keyboard users. No reduced-motion support. The stock title/description/stack are sample project content. Image alt duplicates title and may be inaccurate if a custom image is unrelated.',
    flozioFit: 'good',
    fitRationale: 'Reusable for a real Flozio portfolio/project gallery when each project has a valid preview/code destination and matching image/alt text. Make link controls keyboard-visible and explicitly labeled; provide reduced-motion styling.',
    tags: ['project-card','image-zoom','hover-action-overlay','demo-and-source-links','tag-chips','configurable-content','placeholder-hrefs','keyboard-hover-gap','no-reduced-motion'],
    evidence: 'Read full 102-line Base UI source and registry payload. Traced optional prop defaults, conditional links, mount/hover/tap animations, overlay visibility conditions, alt/title attributes and dependency/assets.'
  },
  'project-card-shadcnui': {
    appearance: 'Same configurable glass project card as Base UI: 16:9 image, gradient overlay and demo/GitHub action circles shown on hover, project title/description and tag chips. Local shadcn Card and Badge primitives replace inline card/chip markup; surface opacity differs slightly.',
    motionAndInteraction: 'Same .4s fade/rise mount, image zoom, hover-only overlay and icon scale/tap. No reduced-motion support and keyboard focus does not reveal actions. Links are conditional on truthy URLs.',
    propsAndDefaults: 'Same optional project fields and defaults as Base UI: E-Commerce Platform sample, four stack tags, remote Unsplash image, and demo/github # placeholders. Passing links={} hides actions.',
    dependenciesAndAssets: 'Local shadcn Card/Badge and cn; framer-motion motion; lucide ExternalLink/Github; remote Unsplash default image; Tailwind/theme classes.',
    limitations: 'Default destinations are # placeholders. Icon-only action anchors lack explicit accessible names and are revealed only on hover; no reduced-motion branch. Stock description/tags are sample data, and image alt uses title regardless of actual image content. Flavor changes primitives/surface, not interaction.',
    flozioFit: 'good',
    fitRationale: 'Good project-gallery starting pattern with real content and valid links. Add focus-visible reveal/labels, matching image alt text, and reduced-motion behavior before product use.',
    tags: ['project-card','image-zoom','hover-action-overlay','demo-and-source-links','shadcn-card','configurable-content','placeholder-hrefs','keyboard-hover-gap','no-reduced-motion'],
    evidence: 'Read full 103-line shadcn source and registry entry, comparing with Base UI. Same props, defaults and interactions; local Card/Badge wrappers and card background treatment are the main differences.'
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
const status = `Source-reviewed: ${catalog.counts.reviewedRegistryRecords}/${catalog.components.length}; live-verified: 0; cursor: ${catalog.reviewCursor.nextComponent}.`
const readmePath = `${dir}/README.md`
fs.writeFileSync(readmePath, fs.readFileSync(readmePath, 'utf8').replace(/Source-reviewed: \d+\/\d+; live-verified: 0; cursor: .*?\./, status))
const todoPath = 'TODO.md'
fs.writeFileSync(todoPath, fs.readFileSync(todoPath, 'utf8').replace(/Source-reviewed \d+\/282, live-verified 0; cursor: .*?\./, `Source-reviewed ${catalog.counts.reviewedRegistryRecords}/282, live-verified 0; cursor: ${catalog.reviewCursor.nextComponent}.`))
console.log(JSON.stringify({ reviewed: catalog.counts.reviewedRegistryRecords, total: catalog.components.length, cursor: catalog.reviewCursor.nextComponent }))
