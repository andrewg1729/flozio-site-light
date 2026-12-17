# ShadcnSpace current-registry additions: direct source reviews

Evidence date: 2026-10-28. This file covers 58 later-recovered free registry payloads: 33 component examples and 25 blocks. Payloads are cached in the ignored `.component-lab-cache/shadcnspace-current/` directory. Each official payload includes its source path, content, and `meta.isPro: false`; derive the official endpoint as `https://shadcnspace.com/r/<name>.json`. Source SHA-256s are listed below for every file in each recovered payload. The vendor's free-use terms are at https://shadcnspace.com/license. Source is not copied into tracked files.

**Combined current-manifest coverage:** 58/58 payloads in this file plus 15 earlier recovered payloads in [`recovered-current-free-reviews.md`](recovered-current-free-reviews.md) make 73 recovered additions. Together with 487 records from the pinned repository and one source-unavailable current record (`button-36`), these reconcile to 561 current free records: 542 fully source-reviewed, 18 partial, and one unavailable. The 18 partial records are the nine Attachment examples, eight Bubble examples, and Waitlist 01, whose shared implementations are absent. Do not report ShadcnSpace fully source-complete while these shared-source gaps remain.

The examples import shared `Attachment` or `Bubble` primitives whose ShadcnSpace registry source endpoint is absent. Where behavior is delegated to those missing wrappers, this review describes only the example's composition and does not infer internal interaction, keyboard, or rendering details. A later dependency crosswalk records the declared upstream Base UI implementation as a separate source; it does not establish that the missing files in ShadcnSpace's own app checkout are byte-identical. All Flozio judgments below are source-based candidates/conditions, not recommendations to copy vendor branding or demo data.

## Attachment

The nine examples use the missing `@/components/ui/attachment` shared core and `lucide-react`. They demonstrate presentation states and compositions; most affordances have no event handlers in the example files. The core state semantics and interactions cannot be fully assessed without the missing wrapper source.

### attachment-01 — Code File

Blue Globe icon tile beside “Shadcnspace glow preview” and “Code, HTML”, with an aria-labeled remove affordance. Static composition; no animation, state, or removal handler in the example. The vendor title is illustrative. **Fit: conditional** for a real file attachment row in a composer, after wiring removal and replacing sample content. Tags: attachment, file, composer, static, lucide.

### attachment-02 — Image Card

Vertical image attachment with a 16:9 remote landscape, AI chip overlay, filename, dimensions/size metadata, and remove affordance. Static remote sample image; no upload, crop, or remove behavior in the example. **Fit: conditional** for user-supplied image review where actual dimensions and provenance are available. Tags: attachment, image, preview, metadata, static.

### attachment-03 — Spreadsheet

Teal spreadsheet icon and a static aria-hidden 3×4 faux-cell grid alongside a filename and metadata, plus remove affordance. Grid is decorative, not spreadsheet data. **Fit: conditional** for an attachment summary only; do not present the faux grid as actual file contents. Tags: attachment, spreadsheet, file-preview, decorative-grid.

### attachment-04 — Idle

Sky file icon, explicit `state="idle"`, “Ready to upload”, and Upload icon button. Button has no handler and no upload logic appears in the example. **Fit: conditional** as the idle visual state of a real upload workflow after connecting a truthful action. Tags: attachment, upload, idle-state, action-button.

### attachment-05 — Uploading

`state="uploading"`, orange Spinner, orange shimmer class, hard-coded “Uploading, 64%”, and a cancel X with no handler. The example delegates spinner visuals to a shared component and has no progress source, cancellation callback, or timer. **Fit: conditional** for real upload progress only when driven by actual transfer state; otherwise the percentage is misleading. Tags: attachment, upload, progress, spinner, shimmer, static-demo.

### attachment-06 — Error

`state="error"`, warning icon, fixed failure message, retry icon affordance with no handler. No retry lifecycle or error object is implemented. **Fit: conditional** for a genuine failed upload with a connected retry action and clear error content. Tags: attachment, upload, error-state, retry-affordance.

### attachment-07 — Uploaded

`state="done"`, green check icon, fixed uploaded text and file size, and remove affordance without a handler. The example does not verify persistence or upload completion. **Fit: conditional** for a completed state backed by actual upload success and server metadata. Tags: attachment, upload, success-state, status.

### attachment-08 — Group

`AttachmentGroup` with `role="group"` and `aria-label="Attached files"`, containing four static examples (remote image, spreadsheet, document, archive) with remove affordances. Responsive width classes are present. No group state or remove handlers. **Fit: candidate** for a real multi-file composer after each removal action and data state are wired. Tags: attachment, collection, group, multi-file, responsive-classes.

### attachment-09 — With Trigger

File card plus shared Dialog/DialogTrigger composition; the trigger opens a mock preview panel with filename, PDF size, and Presentation icon. Remove affordance has no handler; dialog behavior is delegated to the shared dialog primitives and wrapper. **Fit: conditional** for previewing an actual supported document, with truthful rendering and accessible dialog content. Tags: attachment, document-preview, dialog, trigger, static-sample.

**Flavor comparison:** one published source file per example; no alternate implementation flavor is present in the recovered payloads. **Shared limitations:** missing Attachment core prevents a complete prop/default, state-transition, focus, keyboard, and callback review. All shown remove/upload/retry/cancel affordances are visual only in these examples.

## Bubble

All eight examples import the missing `@/components/ui/bubble` core. Some also compose pinned shared Button, Collapsible, Tooltip, or Popover primitives. Core bubble sizing, alignment internals, focus model, and reactions behavior are not inferred from the examples.

### bubble-01 — Variants

Displays seven named variants (default, secondary, muted, tinted, outline, ghost, destructive) across start/end alignment and includes one decorative reaction group. No state or motion. **Fit: candidate** as a compact conversation-message style reference when the product genuinely needs conversation UI. Tags: message, bubble, variants, alignment, reaction.

### bubble-02 — Alignment

Four static conversation rows alternate start/end alignment and secondary/default variants, with a blue override on one outgoing bubble. No event handlers or state. **Fit: candidate** for a real two-sided activity or conversation feed, with semantic identity and real content. Tags: conversation, incoming, outgoing, alignment, static.

### bubble-03 — Grouping

Static exchange with an incoming message, three outgoing messages grouped under `BubbleGroup`, a reaction on the final grouped message, and a final incoming message. Demonstrates composition only; no dynamic grouping logic. **Fit: conditional** for consecutive messages by the same participant if grouping is backed by actual sender/time data. Tags: conversation, grouping, reactions, message-sequence.

### bubble-04 — Interactive content

Shows a question, `BubbleContent render={<button>}` reset control, and an anchor using `href="#"` and `target="_blank"`. Demonstrates polymorphic content composition. The anchor is a placeholder and should not be treated as a real destination; reset has no application state to reset. **Fit: conditional** for messages containing genuine actions/links after destination, semantics, and handlers are supplied. Tags: message, render-prop, button, link, semantic-content.

### bubble-05 — Reactions

Four static reaction compositions: emoji groups, `+3` overflow, top-corner reaction, and destructive message with a “Go ahead” Button. Button is unhandled; reaction controls are not stateful. **Fit: conditional** for real reactions only when they reflect persisted user data and have keyboard-operable actions. Tags: reactions, overflow, message-actions, static-demo.

### bubble-06 — Expandable content

Client component uses `open` React state, truncates fixed long text at 180 characters, and controls a shared Collapsible with Show more/Show less Button; ChevronDown rotates using a CSS class. This is the only example in this group with local state. Motion is the icon's class-based rotation; no duration or reduced-motion branch is defined in the example. **Fit: candidate** for genuinely long user-authored messages, after checking wrapper semantics and reduced-motion behavior. Tags: message, expand-collapse, truncation, stateful, icon-rotation.

### bubble-07 — Seen status

Outgoing message with CheckIcon button inside a reaction area and Tooltip text “Seen today at 2:47 PM”. Tooltip open/focus behavior is delegated to the pinned shared Tooltip; the timestamp is fixed demo copy and the icon button has no handler. **Fit: conditional** for truthful read receipts only where the product tracks them. Tags: conversation, read-receipt, tooltip, timestamp.

### bubble-08 — Error detail

Outgoing deployment message followed by destructive failure bubble, aria-labeled Info button, and Popover panel containing error details. Popover behavior delegates to a shared primitive; example uses static deployment/error text and no recovery action. **Fit: conditional** for actionable workflow errors with real status and recovery guidance. Tags: message, error, popover, workflow-status, static-demo.

**Flavor comparison:** one published source file per example; no alternate flavor payloads are present. **Shared limitations:** missing Bubble core blocks full props/defaults and core interaction/accessibility assessment. The examples are mostly static; only `bubble-06` has local state.

## Declared shared-dependency source crosswalk (2026-10-28)

This crosswalk narrows the source gap without claiming the dependency files are present in ShadcnSpace's pinned source tree. The pinned ShadcnSpace `components.json` selects `base-nova`, and its recovered registry examples name `attachment` / `bubble` in `registryDependencies`; examples import those modules from `@/components/ui/attachment` and `@/components/ui/bubble`. The separately pinned official `shadcn-ui/ui` Base registry at commit `96da9cc7f1aa10580a3741664e2a77c721206c00` provides the Base UI implementation files, with SHA-256s recorded here:

- `apps/v4/registry/bases/base/ui/attachment.tsx` — `ac8f3001547012b930365a6fecb8bf0f346727eea339c093dc2f1e5c0e52ee21`
- `apps/v4/registry/bases/base/ui/bubble.tsx` — `7ffefcd572b9572f79917695ccc9a3b27f3046d08e3084d859e56ec24f6456f8`
- Pinned source links: [Base Attachment](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/attachment.tsx), [Base Bubble](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/bubble.tsx).

Direct reading of those declared-upstream dependency sources shows: Attachment's default state is `done`; supported states are `idle`, `uploading`, `processing`, `error`, and `done`; size defaults to `default`; orientation defaults to `horizontal`; media defaults to icon; title receives a shimmer class only for uploading/processing; actions wrap a button; `AttachmentTrigger` renders polymorphically as a button via Base UI `useRender`; and `AttachmentGroup` provides horizontal scrolling. Bubble defaults to `variant="default"` and `align="start"`; its seven variants are default, secondary, muted, tinted, outline, ghost, and destructive; `BubbleContent` supports Base UI's polymorphic render prop; reactions default bottom/end. These wrappers do not own conversational state, message grouping logic, reaction persistence, upload progress, retry callbacks, or timers. `bubble-06` remains the only one of the 17 examples with example-owned React state (its local show-more toggle).

The app checkout's registry-dependency declarations and style selection make this a strong installation-path match, but the missing generated `src/components/ui/{attachment,bubble}.tsx` files prevent a hash comparison against the exact ShadcnSpace app copy. Therefore the 17 Attachment/Bubble records remain `source-partial-missing-shared-implementation` in the completion denominator; this crosswalk supplies upstream dependency behavior without upgrading their status. Waitlist 01's `animated-gradient-background.tsx` is also absent and has no declared registry dependency to recover it.

## Dots

All 12 files are independently published single-file React client components. Each imports `motion/react` and `cn`; `motion` is the external package dependency. Props are `className?: string`, `followCursor?: boolean`, and `size?: number` (default `false`, except `dots-11` defaults `true`; size defaults to 96). Examples explicitly render each Dot with `followCursor`, and only Dots 01 supplies a size of 96 explicitly. The SVG/HTML body uses an orange fill/stroke with dark eyes; each file has a distinct silhouette/eye design below. The outer body rotates through `[0, 15, 0]` using Motion over 0.45s or 0.6s `easeInOut`, repeating infinitely with a 2.5s repeat delay. The eyes use a spring (stiffness 220, damping 18) to shift by up to 6px horizontally and 5px vertically and scale vertically to 0.1 for a 0.1s blink. A timer starts after 800ms, then selects a random gaze about every 1.2–2.8s; 25% of glances center the eyes, otherwise randomized direction values are used. Blink state is scheduled about every 2–5s and held for 140ms. Timers are cleared on unmount. `followCursor` adds a window-level `pointermove` listener; normalized direction is distance-weighted and caps at a 160px radius. Cleanup removes the listener. It is pointer-following anywhere in the window, not hover-only. Reduced motion stops glance/blink timers and pointer tracking and omits the body animation target. No keyboard, click, touch-specific, or responsive branch is implemented. The wrapper is `role="img"` with aria label “Animated dot”; its eyes are hidden from accessibility APIs.

### Published shape and flavor comparison

- **dots-01 — Flower:** six small circles around a larger center, with chevron eyes; outer rotation is 0.6s; sample sets size 96 and cursor following. It is the only example that sets size explicitly.
- **dots-02 — Eared Blob:** rounded rectangular blob with two round ear bumps and round-dot eyes; 0.45s outer rotation.
- **dots-03 — Scalloped:** ring-like scalloped silhouette with 12 perimeter lobes and caret eyes; 0.6s outer rotation.
- **dots-04 — Teardrop:** one curved teardrop path with tall oval eyes; 0.45s outer rotation.
- **dots-05 — Diamond:** rounded diamond silhouette with small starburst eyes; 0.6s outer rotation.
- **dots-06 — Triangle:** rounded triangular silhouette with plus-sign eyes; 0.45s outer rotation.
- **dots-07 — Clover:** four overlapping lobes and curved smile-like eye marks; 0.6s outer rotation.
- **dots-08 — Squircle:** rounded square body and widely spaced small round eyes; 0.45s outer rotation.
- **dots-09 — Hexagon:** rounded hexagonal silhouette with chevron eyes; 0.6s outer rotation.
- **dots-10 — Circle:** circular body with horizontal dash eyes; 0.45s outer rotation.
- **dots-11 — Cloud:** five overlapping circles form a cloud with tall oval eyes. Its reusable `Dot` prop defaults `followCursor` to true, while its example also explicitly enables it; 0.6s outer rotation.
- **dots-12 — Pebble:** asymmetric pebble path with round eyes; `Dot` is formatted compactly but exposes the same props and common gaze/timing logic; 0.45s outer rotation.

The 12 shapes are genuine visual variants, not alternate framework/flavor implementations. Variation is silhouette, eye glyph/spacing, body-turn duration, and in Dots 11 the reusable cursor-follow default; gaze, blink, pointer, reduced-motion, size scaling, and dependency model otherwise match. Exact source hashes are listed with the other recovered payloads below.

**Flozio fit:** conditional for a small, deliberate mascot/empty-state illustration when Flozio adopts this character language. Reject for the working surface, status indicators, or content that needs to communicate real state: this mascot rotates and looks around continuously, and its appearance is decorative rather than informative. Honor reduced motion, and consider that the global pointer listener follows the cursor anywhere in the viewport.

## Apple Dock and Orbiting Circles

### apple-dock-01 — Apple Dock Default

Horizontal pill dock that magnifies an icon as the pointer approaches, with spring-smoothed icon dimensions. `AppleDock` defaults to 40px icons, 60px magnification, 140px activation distance, magnification enabled, and middle alignment; it also accepts `className`, `children`, and direction `top|middle|bottom`. It creates a MotionValue from `Infinity`, updates it from dock `onMouseMove`, resets on `onMouseLeave`, and clones direct `AppleDockIcon` children with the shared pointer value and sizing props. Each icon transforms pointer distance across `[-distance, 0, distance]` into `[size, magnification, size]`, then applies spring `{mass:0.1, stiffness:150, damping:12}`. `disableMagnification` holds size constant and adds hover background transition. The item also accepts MotionProps/HTML attributes, a label via normal HTML attrs, and children. Dependencies: `motion`, `lucide-react`, `class-variance-authority`; uses `cn`. The demo shows five labeled Lucide app icons. **Limitations:** source listens to mouse events (not pointer/touch), has no built-in roving keyboard/focus behavior or explicit navigation semantics, and `pageX` is compared with viewport `getBoundingClientRect().x`, which can offset the effect after page scroll. Only direct `AppleDockIcon` children receive shared values. No reduced-motion branch. **Fit: conditional** for a compact app/tool switcher only if Flozio has multiple real destinations and keyboard/touch semantics are added; decorative imitation is not useful. Tags: dock, navigation, pointer-proximity, spring, magnification, icons.

### orbiting-circles-01 — Orbiting Circles Default

Reusable `OrbitingCircleIcons` positions each child in an absolutely centered item and counter-rotates it to keep the icon upright while the orbit advances. Props/defaults: `reverse=false`, `duration=20` seconds, `delay=0` (implemented as negative animation delay when nonzero), `radius=160`, `path=true`, `iconSize=30`, `speed=1`, plus `className` and children. Actual duration is `duration/speed`; CSS keyframes rotate a full 360 degrees linearly and repeat forever. Optional SVG track is a thin neutral circle at the selected radius. Demo composes a four-icon 160px outer orbit at 20s and a four-icon 100px inner orbit at 10s (duration 20/speed 2), reversed, with colored Sun/Earth/Star/Moon chips. Dependency: `lucide-react`; inline CSS keyframes and `cn`. **Limitations:** no reduced-motion handling, pause, focus, or interaction; orbit is continuous. Child `aria-label` values sit on plain divs. **Fit: reject** for the homepage unless a real set of connected Flozio tools is being explained; otherwise continuous orbit is decorative. Tags: orbital-layout, circular-motion, icons, CSS-keyframes, continuous.

### orbiting-circles-03 — Spotlight

Five icon nodes orbit a central feature panel. A mount interval changes active feature every 2.6s; the active center panel transitions opacity/scale over 700ms and the matching orbit node gains primary color/ring. The circular track is radius 140px; the full orbit rotates linearly over 26s with each icon counter-rotated upright. The interval is cleared on unmount. Content is hard-coded Fast/Secure/Themable/Scalable/Delightful with sample feature descriptions. Dependency: `lucide-react`; inline CSS keyframes and `cn`. **Limitations:** no reduced-motion or pause, fixed copy/features, fixed radius, and no user control. **Fit: conditional** for a small set of verified Flozio capabilities only after replacing demo claims with actual product behavior and adding a pause/reduced-motion path; otherwise reject as motion-led decoration. Tags: orbit, spotlight, auto-advance, feature-rotation, CSS-keyframes, interval.

### orbiting-circles-04 — Stack Reveal

Static two-ring diagram in a 256px dashed circular host: Layers at center, four overlapping inner icon chips and a `+4` chip, with a second set of four initially hidden. Pointer hover on the `.group` fades the overflow chip, moves the inner icons onto a radius-88 ring and rotates that ring clockwise over 10s while counter-rotating its icons; it reveals a radius-128 outer ring and rotates it counter-clockwise over 14s. CSS transitions take 300ms for the +4 fade and 500ms for spread/opacity. The rotations run only while hovered. There is no focus or touch activation path and no reduced-motion branch; moving away returns to the stacked/hidden state. Dependencies: `lucide-react`, `cn`, inline CSS. Labels are placed on icon divs with no role; `+4` has an aria-label. **Fit: conditional** for a real integration cluster if the integrations exist and the details can also be exposed to keyboard/touch users; otherwise reject because hover-only discovery and perpetual hover rotation add decoration without workflow value. Tags: stacked-icons, hover-reveal, orbit, two-rings, CSS-keyframes, integrations.

**Flavor comparison:** each payload is one TSX implementation; no alternate published source flavor was found in these registry records. Orbiting Circles 02 is Pro and excluded from the free-source set; 03 and 04 are free current additions. Their behaviors are materially distinct: continuously running configurable orbit (01), timed feature spotlight (03), and hover-triggered stacked reveal (04).

## Recovered free blocks: first five

Each record below is one registry flavor. Blocks can contain multiple files; all files listed in the registry payload were read, including nested helpers/data and the Marquee dependency that affects Bento Grid 03. User-visible sample content is not evidence about Flozio's shipped capabilities.

### bento-grid-01 — Customer Testimonials

Five-cell feature grid: two larger animated cells (a vertically cycling three-row reminder list, and a constellation of seven feature icons) plus three image-backed feature cards. `ReminderAnimation` cycles seven fixed labels, showing three at once, moving a new row in from below every 2s and exiting above; Motion transition is 0.6s ease-in-out, center row is full-scale/opaque, neighbors are 0.9 scale/0.5 opacity. The interval is recreated after each pointer update and cleared on cleanup. `AnimatedUiBlock` has seven floating icon tiles with y `[-15,15,-15]` or reverse, 3s ease-in-out infinite loops, staggered delays 0–1s. No reduced-motion or pause path in either animation. Other cards use remote light/dark image pairs and static copy. Dependencies: `motion`, `lucide-react`, Badge registry dependency; remote images. **Limitations:** despite registry title “Customer Testimonials”, source contains no testimonials; it is a component-library promotional feature grid. Some image alt labels are generic. **Fit: conditional** as a product-feature section only with truthful Flozio feature content and supplied assets, with motion reduction/pause added. Reject testimonial use because there is no testimonial content. Tags: bento, feature-grid, animated-list, floating-icons, continuous-motion, remote-images.

### bento-grid-03 — Automation Platform

Editorial feature grid with a headline, two text columns (four feature claims total), a central workflow illustration, and three horizontal rows of role/team pills scrolling over the image. `Marquee` duplicates each row four times by default; CSS translates the track by its full width plus gap at a linear loop. The three rows run in alternating directions with a 25s duration. The component supports reverse, hover pause, vertical mode, repeat count, and native div props, but this instance only uses reverse/class; pause-on-hover is false. No reduced-motion behavior. The background is a remote automation-canvas image; pills are pointer-inert. **Limitations:** the copied marketing copy makes unsubstantiated claims (including 1,000+ integrations, thousands of simultaneous runs, sub-second latency, and AI predictions) and must not transfer to Flozio. Decorative scrolling roles overlay the image and are not actionable. **Fit: conditional** as a feature-layout reference after replacing every claim and image with verified Flozio content; stop/reduce motion for user preference. Tags: bento, feature-grid, marquee, looping-scroll, integrations-illustration, claim-heavy.

### bio-link-01 — Founder Bio Link

Narrow portrait-style profile card inside a dark rounded frame: background image, avatar, “DevConnect” heading, fictional founder name/role, three full-width resource CTA buttons, then four inline social icon links. Motion parent and staggered item variants reveal children on mount; items use 0.4s ease-out transitions (no scroll trigger or replay). Social anchors have `href="#"`; CTA buttons have no destination/handler in this source. Profile/avatar and backdrop are remote assets. Dependencies: Motion, Avatar/Card/Button registry dependencies, lucide plus inline social SVGs. **Limitations:** template facts and placeholder links must be replaced; the design uses hard-coded white/gray styling, and no reduced-motion branch is present. Social icons are links but their visible glyphs need accessible names; source does not add link labels beyond icon names only as data. **Fit: reject** for Flozio marketing workflow UI; conditional only for a real creator/company profile microsite with truthful links and an accessible reduced-motion option. Tags: profile, bio-link, social-links, staggered-entrance, external-assets.

### blog-04 — Insights Feed

Muted editorial section with a large “Latest insights” heading and View All button, one featured article card on the left, and five compact article rows on the right. `useInView` triggers once when 10% of the section enters view. Heading slides in from x=-40 over 1s after 0.1s; featured card rises 40px over 1s after 0.2s; five rows slide in from x=40 over 0.8s with 0.1s incremental delays. Remote thumbnails and author image supply appearance; dates are formatted client-side. No reduced-motion branch. Featured article and rows use placeholder `href="#"`; View All button has no action. **Limitations:** all text/images are sample editorial content, not Flozio proof; date locale is fixed to en-US; no live content model. **Fit: conditional** as a real resource/news feed when backed by published Flozio articles and working routes, with reduced-motion handling. Tags: editorial, article-feed, featured-card, scroll-reveal, stagger, remote-images.

### chat-application-01 — Modern Chat User Interface

Full-height messaging shell: searchable conversation list at left, selected message thread with status/header and optional media sidebar at center/right, composer at bottom. Mobile uses a Sheet for the list; width classes swap between list and Sheet. Search filters fixture chat data; selecting a conversation updates the active id and closes mobile list. Sending nonblank text appends a local in-memory message with current timestamp and scrolls to the bottom. The right information pane toggles; a mobile Sheet can display media/attachments. Dependencies: `lucide-react`, `date-fns`, `lodash`; Card/Sheet/Separator/Button/Input/Dropdown Menu/Scroll Area registry dependencies; fixed sample avatars/messages/data. No animation beyond shared Sheet/scroll implementations; those implementations are external dependencies and not duplicated here. **Limitations:** this is a frontend fixture, not a connected chat service. Call, video, emoji, image, attachment, and microphone affordances are not wired to real actions; some are plain clickable-looking divs/icons without button semantics or accessible names. Search and send are the only substantive local behaviors. Layout uses `h-screen` and fixed viewport-relative scroll sizing; no reduced-motion branch in this block. **Fit: reject** as a product feature unless Flozio actually provides messaging; use only as a source reference for a verified communication workflow, after replacing fixtures and adding semantic keyboard-accessible controls. Tags: messaging, conversation-list, search, composer, responsive-sheet, local-state, fixture-data.

### checkout-03 — Tabbed Billing Checkout

Checkout card presents ShadcnSpace branding, “Pro Subscription” copy with a fixed `$199.00` lifetime price, email/name/card number/expiry/CVC fields, a country Select defaulting to United States, and Card/PayPal tabs. Switching tabs changes the panel; PayPal panel only says it redirects, but contains no redirect. “I have a coupon code”, Pay button, back button, Terms and Privacy anchors are not wired to state/routes; fields are not enclosed in a submitting payment form and have no validation/processing path. Shared Tabs controls handle tab interaction; no custom animation beyond CSS color/arrow transitions. Dependencies: `lucide-react`; Button, Card, Input, Label, Select, Tabs registry dependencies; remote logos. **Limitations:** visual mock only, no checkout/payment, validation, coupon, consent, or secure transaction behavior despite the copy. Sample price says subscription while subtext says lifetime. **Fit: reject** for live Flozio payments without a real checkout flow; the visual hierarchy may be a reference after replacing claims and connecting a payment provider. Tags: checkout, payment-tabs, billing-form, static-mock, no-submit.

### cookie-consent-01 — Footer Consent Bar

Floating bottom consent banner over a large remote-photo hero/background. It appears after a 1s mount timeout with a 500ms translate/opacity CSS transition. Reject hides the banner; Accept hides it and calls `toast.success("Cookies accepted.")`. Included `toast.tsx` displays a bottom-right, polite-live-region toast by default for 5s, with hover/focus expansion and dismiss timer; the call does not persist a preference. Settings2 button has no handler. Timer is cleared on unmount; there is no stored consent state or reopen path. Dependencies: `motion`, `lucide-react`, Button, `cn`, and the included custom toast module. **Limitations:** acceptance is presentation-only and does not configure cookies or persist consent; settings is inert. Consent copy/behavior must not be used as a legal consent mechanism without real preference categories and storage. No reduced-motion branch. **Fit: conditional** only as a visual starting point for a genuine consent manager, after implementing persistence, preference controls, and truthful policy links. Tags: cookie-consent, delayed-banner, toast-feedback, CSS-transition, nonpersistent-state.

### datatable-01 — Exportable Datatable

Six-column user table (user/avatar/email, role, plan, billing, status) with six fixed fixture rows and status badges; horizontal wrapper allows overflow. A single Export CSV button creates a Blob and downloads `table-data.csv`. It uses `@tanstack/react-table` column helpers/table features and column-visibility feature, but source exposes no visibility menu, sorting, filtering, pagination, or data editing; the CSV takes the full fixed `data` array, not a filtered/visible table view. CSV values are wrapped in quotes but embedded quotes are not escaped and spreadsheet formula values are not neutralized. No animation. Dependencies: `@tanstack/react-table`, `lucide-react`; Button, Badge, Table registry dependencies; external avatar images. **Fit: conditional** for exporting real Flozio records once data selection and CSV escaping/security are correct; otherwise reject as fake dashboard filler. Tags: data-table, csv-export, user-list, fixture-data, horizontal-overflow.

### download-01 — Multi-Platform Download Grid

Nine platform cards (browser extensions, desktop, web, iOS/Android) show a platform icon, title, description, and outlined CTA. Heading and card grid reveal once while entering view: heading rises 20px over 0.5s; cards fade/up-stagger at 0.08s, each 20px/0.4s. No reduced-motion branch. Buttons have no `href` or click handler; list uses vendor sample claims and remote platform SVG assets. Dependencies: `motion`, `lucide-react`; Badge and Button registry dependencies. **Limitations:** platform availability/claims are sample copy; visible CTAs are inert. **Fit: reject** unless Flozio has real downloads for those platforms; a verified install chooser could use this layout after replacing all platform data and actions. Tags: download-grid, platform-cards, scroll-reveal, staggered, remote-icons, inert-actions.

### empty-state-06 — Chart Data Empty State

Centered dashed-border card with chart icon, title/description, and optional secondary/primary action buttons. Props: `icon` (default ChartNoAxesColumn), `title` (“No chart data available”), `description` (“Connect a data source to start visualizing your metrics here.”), and optional action objects `{label, icon?, onClick?}`; default primary action is “Connect data source” with Plug icon but no handler. `useInView` reveals once at 20% visibility with children staggered by 0.08s after 0.05s, each fading/rising 12px over 0.5s with a cubic-bezier ease. Action wrappers scale 1.03 on hover and 0.97 on tap over 0.2s. No reduced-motion branch. Dependencies: `motion`, `lucide-react`; shadcn Empty, Button, Card registry dependencies. **Fit: candidate** for an actual chart with no connected/available data if the message and action reflect a real Flozio workflow; wire the default action and respect reduced motion. Tags: empty-state, chart, onboarding, scroll-reveal, stagger, call-to-action.

### feature-24 — AI Product Feature Section

Two alternating feature rows: first pairs a photo-backed, three-row role/tag marquee with automation copy/cards; second pairs AI-assistance copy/cards with a static chat UI mock over an image. Header, columns, and rows reveal once as they enter view (fade/slide 0.5–0.6s, stagger 0.1s with 0.05s delay). Tag rows use shared duplicated CSS marquee at 20s, reverse 16s, and 22s loops; no hover pause or reduced-motion option is enabled. The mock chat input, image/video/search chips, plus/mic/attachment buttons are inert and do not invoke AI. Remote image assets. Dependencies: `lucide-react`, `motion`, Badge/Button/Input, shared Marquee helper. **Limitations:** capability copy claims AI automation/generation, context-aware assistance, and workflow outcomes without any functional implementation; do not reuse as Flozio facts. **Fit: conditional** as a paired image-and-explanation layout only with verified workflows and actual controls; avoid fake AI prompt UI. Tags: feature-section, image-copy-split, marquee, reveal, mock-chat, inert-actions.

### feature-28 — Bento Grid with Animated Waves

Responsive design-services feature grid with a headline, seven small icon/text cards, and a highlighted “Speed” card filled by a full-bleed WebGL gradient-wave canvas. Grid/headline reveal once at 10–40% intersection with 0.1s child staggering and 0.6s ease transitions. `GradientWaves` uses OGL WebGL2 fragment/vertex shaders and a full-screen triangle. Defaults: colors `#5227FF/#FF9FFC/#FFFFFF`, speed .4, amplitude 2.5, waveScale .6, waveRatio .9, swell 35, turbulence 20, tilt 1.11, zoom 1, height 5.5, fogDepth 15, medium detail (90 shader steps), brightness/opacity 1, mouse interaction on, parallax .5, grain on at .05; `detail` maps low/medium/high to 60/90/110 steps. Resizes with ResizeObserver, caps device pixel ratio at 2, eases pointer target by .05 per frame, and runs RAF only while intersecting and document visible; pointerleave recenters, listeners/observers/RAF/WebGL context are cleaned up. Color/config props update shader uniforms after mount. No reduced-motion branch or static fallback; WebGL2 is required. Dependencies: `ogl`, `motion`, `lucide-react`; Badge and local animation helper. **Fit: conditional** for a purposeful visual accent in a truthful feature story if WebGL support and motion preference are handled; otherwise avoid a GPU-heavy decorative background. Tags: bento, WebGL, shader, gradient-waves, pointer-parallax, continuous-motion, intersection-paused.

### hero-33 — Real Estate Hero Section

Full-viewport real-estate hero with dark looping full-bleed MP4, top gradient overlay, frosted/sticky navigation, two-column headline/copy and two CTA buttons. Video uses `autoPlay`, `loop`, `muted`, `playsInline`, has a remote MP4 source and no poster, controls, or reduced-motion alternative. Hero text fades/rises 20px over .7s once in view. Navbar turns opaque/blurred with a shadow once `scrollY > 50` (scroll listener cleaned up), and mobile Sheet presents navigation links/contact. Main nav and CTA hrefs are `#`; telephone points to sample `+1-212-456-7890`. Dependencies: `lucide-react`, `motion`, Badge/Button/Sheet/Separator, local sample Logo, external video. **Limitations:** sample real-estate identity/contact and calls to action are placeholders; continuous autoplay video has no pause/reduced-motion handling and no poster fallback. **Fit: reject** for Flozio unless a real video and truthful workflow/product story justify an equivalent video-led hero; never reuse its brand, property claims, or phone number. Tags: hero, video-background, sticky-nav, blur, viewport-reveal, mobile-sheet, continuous-video.

### kanban-application-01 — Simple Task Board

Four-column task board (To Do, In Progress, In Review, Done) with local task cards, counts, add and delete controls, and drag overlay. State starts from a fixed fixture and stays in memory. `@dnd-kit` PointerSensor activates after 6px; `closestCorners` chooses targets. Drag-over moves a task between columns; drag-end uses `arrayMove` within a column; DragOverlay previews the active card. Plus opens a title input; Enter or blur commits nonempty content, Escape cancels; delete removes a task. Native touch drag is supported by PointerSensor and `touch-none` styling. Sensors include PointerSensor only, with no KeyboardSensor, persistence, server updates, due dates, or real work state. Dependencies: `lucide-react`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`; Card/Input/Button registry dependencies. **Fit: candidate** only for a real Flozio task workflow with backed status data; add keyboard dragging and persistence before product use. Tags: kanban, task-board, drag-drop, pointer, local-state, create-delete, no-keyboard-sensor.

### product-category-04 — Image Based

Centered “Shop by Category” block with three filter-looking buttons (Tech, Bags, Work Essentials), a horizontal strip of four tall product category image cards, and a See all CTA. The strip is natively scrollable horizontally; responsive style hides scrollbar at XL. `useInView` triggers once at 20%; heading/filter/cards rise/fade in with .5–.6s durations and 0.1s card stagger; image hover scales to 1.02 over .5s. Clicking a filter updates only the selected button state: the same four cards remain because the source does not filter or tag category data. See all has no destination/handler. Dependencies: `motion`, `lucide-react`, Button, `cn`, remote product images. **Limitations:** controls imply filtering but do not change displayed content; products are fixed sample content. No reduced-motion branch. **Fit: reject** as a functional category browser until the selected filter maps to real product data and See all navigates; conditional for a truthful static visual category rail. Tags: category-grid, image-cards, horizontal-scroll, active-filter-mock, reveal, hover-scale.

### product-overview-04 — For Skincare Product

Product detail layout with a large image plus supporting image gallery, brand/title, static star rating/review count, description, discounted price, size chips, quantity stepper, favorite/cart controls, and accordion sections. `ProductOverview` takes one `product` object (brand/title/rating/reviewCount/description/optional discount/sizes with optional outOfStock/images main+details/accordionInfo). Local state selects the first in-stock size, quantity (minimum 1), favorite, and in-cart toggle. Price reflects selected size and optional percent discount; cart button flips local state and calls success toast. Accordion interaction is delegated to the shared Accordion; plus icon rotates 45deg while expanded. No custom entrance animation/reduced-motion branch. Sample product data is skincare “Radiance Renewal Serum” with 4.8/24 review score and 100/70/50ml sizes (50ml out of stock). **Limitations:** gallery images are static, favorite is not persisted, add-to-cart is only a boolean/toast (no cart item or quantity), the separate “Buy at $…” button has no handler, and quantity has no stock cap. The toast reports add/remove but does not connect a cart. Dependencies: `motion` metadata, `lucide-react`, Badge/Button/Separator/Accordion, plus imported custom Toast module and remote product media. **Fit: conditional** for actual Flozio paid add-ons only if commerce is a real product workflow; otherwise reject as ecommerce fiction. Tags: product-detail, gallery, size-selection, quantity, price-calculation, local-cart-mock, accordion.

## Receipt family comparison

The four records are single published implementations, not Base/Radix or framework flavors. All are static data-driven receipt compositions with no animation. Values, names, addresses, tracking identifiers, payment details and dates are illustrative; no vendor receipt is real evidence. They use remote product images; Receipt 01/02/04 use the included sample Logo, and Receipt 03 includes inline social SVG helpers.

### receipt-01 — Colorful Order Confirmation Receipt

Single-column confirmation with success/order heading, product rows, discount/tax/subtotal arithmetic, payment card/logo, shipping/billing details and delivery status/date. Props allow supplied items plus order/customer/address/payment/discount/tax/delivery fields; total is derived from item prices, discount percentage and tax. It has no event behavior, no persistence and no motion. **Fit: conditional** for a real purchase receipt with server-backed numbers and privacy-safe details; otherwise reject. Tags: receipt, order-confirmation, totals, delivery-status, static.

### receipt-02 — Order Tracking Receipt

Split composition: parcel/order contents and addresses on one side; colored summary panel with shipping journal/timeline and tracking call-to-action on the other. Props/data provide items, order and address/payment/tracking details, subtotal, and static completed/current/upcoming steps. “Launch Tracking” button is presentational and not linked to a tracking service. No motion. **Fit: conditional** for real ecommerce order tracking only after connecting carrier/order state and CTA. Tags: receipt, split-layout, tracking-timeline, order-summary, static.

### receipt-03 — Compact Printable Receipt

Narrow compact receipt with order heading/date, item rows, subtotal/shipping/tax/total, address/payment/tracking sections and inline social icons. Props include order/date, required items, shipping/tax, customer/address/payment/tracking and delivery strings. Print, Download, and More icon Buttons have accessible labels but no handlers; “Track Order” and social links use `href="#"`. **Fit: conditional** as a printable/shareable order summary only after connecting real print/download/tracking actions and using actual order data. Tags: receipt, compact, print-affordance, download-affordance, tracking.

### receipt-04 — Complete Order Status Receipt

Wider full order view with totals/discount, item rows, billing/shipping and payment detail, horizontal/vertical order journey, and rows for Track/Reorder/Return/Get Help. Props expose order/customer/payment/addresses/items/shipping/discount/tax, configurable `journeySteps`, and `activeStepIndex` (default 2); default journey has five timestamped stages. Timeline completed styling is computed as `index <= activeStepIndex`, so status is configured static data, not live tracking. Print, Download, Track, Reorder, Return and Help controls are not wired to actions; support email link is `#`. **Fit: conditional** only when every total/status/action is backed by an actual order workflow. Tags: receipt, order-status, journey-timeline, discount, actions-unwired, static.

**Cross-family limits:** dates, values and names are hard-coded in demos; no payment or fulfillment source; controls must not be presented as live tracking/print/download without handlers. Receipts are not relevant to Flozio unless it ships transactions.

## Final recovered blocks

### sidebar-06 — Card Layout Admin Dashboard Sidebar

Floating 300px sidebar in a mock dashboard shell: logo, grouped Dashboard/Pages/Apps navigation, nested collapsible submenus, scroll area and a Pro upsell image/card; page preview has only a header/SidebarTrigger and an otherwise empty main panel. `NavMain` tracks active parent and child locally; clicking a parent selects/opens its collapsible children, clicking a child sets both active labels, and a small effect syncs submenu open state with the active parent. Chevron rotates 90deg over .2s. Shared Sidebar/Collapsible primitives implement their own keyboard/collapse behavior; this block adds no separate reduced-motion branch. Dependencies: `lucide-react`, Sidebar/ScrollArea/Collapsible/Card/Button registry dependencies, local sample Logo and remote promo image. Most nav hrefs and logo link are `#`; upsell button has no handler. **Fit: candidate** as a navigation shell if Flozio has these real destinations and actual page content; remove fake admin sections and Pro promotion. Tags: sidebar, grouped-nav, nested-collapsible, active-state, dashboard-shell, empty-main.

### timeline-01 — Vertical Progress Timeline

Alternating two-column timeline: date/title/description beside optional image; a central vertical line fills as the timeline scrolls through its container. `useScroll` observes from `start center` to `end center`; `useSpring` smooths progress (stiffness 100, damping 30, restDelta .001), scaling the line from the top and moving a center marker from 0% to 100%. Each text block rises 20px/fades in over .5s after .2s once it enters view with -100px margin; images fade/scale from .95 once in view. Props require `items` of `{title, date, description, image?}` plus className; sample block supplies static milestone data. No reduced-motion path. **Fit: conditional** for a true sequence of dated Flozio milestones or workflow stages; avoid invented company history and add motion preference handling. Tags: timeline, vertical-progress, scroll-linked, spring, alternating-layout, milestone.

### timeline-02 — Interactive Timeline

Year selector scrolls horizontally on small screens and vertically at large widths; selecting a year changes one active detail panel with oversized year, badge, title, description, image, optional Learn More link. Default active index is 2 (2013 for the default six items). Active button is scrolled into view smoothly; panel exits left 20px and enters right 20px over .4s. Items take `{year,title,description,image,link?,badge?}`; if no link, Learn More uses `#`. No autoplay or reduced-motion branch. Default milestones are fictional sample company history and include claims such as global expansion and 100+ staff. **Fit: candidate** for real milestones with owned content/routes; ensure keyboard-visible focus and real link destinations, and disable slide motion when requested. Tags: timeline, selectable-year, scroll-selector, horizontal-mobile, vertical-desktop, panel-transition.

### timeline-03 — Horizontal Journey Timeline

Horizontal scrolling year rail with a spring-animated progress line and dot, plus a selected content panel: large main image, year, description, bullets, secondary image. Defaults to index 2 (2007). Selecting a year updates the active item, measures its button offset/width for progress indicator, and scrolls it into view; panel changes via AnimatePresence left/right fade-slide over .4s. `items` supports year/title/description/bullets/mainImage/secondaryImage/optional link and `className`; `title?` is declared but not consumed, `link?` is also unused, and Discover More button has no handler. Static default architecture/company claims. No reduced-motion branch. **Fit: conditional** for verified Flozio product history or real dated project stages; the static data and inert CTA do not form a real workflow. Tags: timeline, horizontal-journey, spring-indicator, selectable-year, image-story, inert-cta.

### waitlist-01 — Get Early Access

Split-screen launch story and signup card: ShadcnSpace logo/beta badge, large product pitch and a form-like card with email input, Request Access button and overlapping avatar social-proof row. `avatarList` is required and supplies image/fallback pairs. There is **no form element, submit handler, validation, network request, or CTA onClick**; request access is visual only. “+3.1k designers signed up” and beta/copyright copy are sample claims. It imports `AnimatedGradientBackground` from `@/components/shadcn-space/blocks/waitlist-01/animated-gradient-background`, but that source file is absent from the registry payload and neither pinned repo nor cached current files contain it, so the background component's rendering/motion/props cannot be source-reviewed. No animation can be attributed to the unavailable dependency from its import name alone. Dependencies: `lucide-react`, Badge/Button/Input/Avatar, local Logo; missing gradient-background source. **Fit: reject** as an actual Flozio signup flow until connected to a real signup endpoint, with honest proof and recovered background source; conditional as a static split-layout reference. Tags: waitlist, signup-mock, social-proof-claim, missing-dependency-source, inert-form.

**Current-addition flavor comparison:** all 58 recovered records are one registry item each, with one published implementation configuration; no paired alternate flavors were found. Some blocks have multiple source files/dependencies. Missing shared implementation files are called out per item. The 16 current free component source gaps listed in `official-site-source-gaps.md` remain unreviewed.

## Source hashes

<!-- SHA256 values are generated from the cached registry JSON payloads, which include each exact source file and registry metadata. -->

- `attachment-01` — `src/components/shadcn-space/attachment/attachment-01.tsx` — SHA-256 `931e7dcf1e629681f0c25dd43149d03647e70220fe89ca4948e2a40a09f78029`
- `attachment-02` — `src/components/shadcn-space/attachment/attachment-02.tsx` — SHA-256 `f0dc189392fa905701cd1501cfa09f54eb9ef79883cdd452dd7275871f01643c`
- `attachment-03` — `src/components/shadcn-space/attachment/attachment-03.tsx` — SHA-256 `2a089e5f0dadcde84bd5a6c9d23852c1f8246765e569def9c7965dd2fe60f4ae`
- `attachment-04` — `src/components/shadcn-space/attachment/attachment-04.tsx` — SHA-256 `f546ba63c2a7f9f3984df5bbea1ad23bcc9c5bb419657d3249bd5ece65382dcc`
- `attachment-05` — `src/components/shadcn-space/attachment/attachment-05.tsx` — SHA-256 `7eba953273ce055226859877023031f0889b81831c61ce67c318db87b1b8c200`
- `attachment-06` — `src/components/shadcn-space/attachment/attachment-06.tsx` — SHA-256 `c6fd6a90d7285986b51250a10be8fcb64055007bda712230183c15dd4755384d`
- `attachment-07` — `src/components/shadcn-space/attachment/attachment-07.tsx` — SHA-256 `812be3474141de1f72cbf2d3e361611c3228e441575fe3315d41ad1f9b1b1475`
- `attachment-08` — `src/components/shadcn-space/attachment/attachment-08.tsx` — SHA-256 `9d3ed270856954d0f002abf59895be4b0eea758b232fe4e95ae3af3cc5474321`
- `attachment-09` — `src/components/shadcn-space/attachment/attachment-09.tsx` — SHA-256 `e01d007d5bd8c0d580033fb8b5a580766dca7c07f081095d8e5acc054b014514`
- `bubble-01` — `src/components/shadcn-space/bubble/bubble-01.tsx` — SHA-256 `f2a045c481cf8907b976f7a50e1c2f93524fc7b45d1a77d4d8a5827eaa9e9dbc`
- `bubble-02` — `src/components/shadcn-space/bubble/bubble-02.tsx` — SHA-256 `f5c7a231e1e9f0ef43dc662ee313d013001e1f73a12fa8dc80182152c6b4d76e`
- `bubble-03` — `src/components/shadcn-space/bubble/bubble-03.tsx` — SHA-256 `8ad348f9ee4279ddf3cdb2409e2ebd5d443139935caf69f09d9afd644027e3c0`
- `bubble-04` — `src/components/shadcn-space/bubble/bubble-04.tsx` — SHA-256 `2cde11ca4da3ded9ff995cadcae3e0b04183229476ab42c32363e8bb16a50ba7`
- `bubble-05` — `src/components/shadcn-space/bubble/bubble-05.tsx` — SHA-256 `f047ce1342e8eb262f42b54d004abe0bb8b5fdc505b985dc2c26723c789188ef`
- `bubble-06` — `src/components/shadcn-space/bubble/bubble-06.tsx` — SHA-256 `eaee111de9af795b44aedb69862253184d9da77b93d7f75c09bf0c6d19f62345`
- `bubble-07` — `src/components/shadcn-space/bubble/bubble-07.tsx` — SHA-256 `933cc3424c8d537504c03338cd09f4f2af9810d6bfd33d3f12d21ce4281d7334`
- `bubble-08` — `src/components/shadcn-space/bubble/bubble-08.tsx` — SHA-256 `18c3c357ae684384e920063360b45b193f02d2fbef3ad2c9916591eae5cd0a8d`
- `dots-01` — `src/components/shadcn-space/dots/dots-01.tsx` — SHA-256 `8cf310fa389ea442d9f6e599845e09aace48ce8f22215364584004c08391e98d`
- `dots-02` — `src/components/shadcn-space/dots/dots-02.tsx` — SHA-256 `ca3833b3075c363bb07d5de07680d23fa01b185213ba4fcd5efcaa4e012e7a64`
- `dots-03` — `src/components/shadcn-space/dots/dots-03.tsx` — SHA-256 `82af51edb2707837e847f8a84271d76c2825e86e8503c0ec2150b1ad309fcc8f`
- `dots-04` — `src/components/shadcn-space/dots/dots-04.tsx` — SHA-256 `9c267d0703e51f589042300c2af1ee80c2357388e90f4132c71c3d1e591e2d12`
- `dots-05` — `src/components/shadcn-space/dots/dots-05.tsx` — SHA-256 `280f93c34f9d2ec2af25f14bac9be2c0a81a725fab6b5054ce1cea6ab28160c5`
- `dots-06` — `src/components/shadcn-space/dots/dots-06.tsx` — SHA-256 `8b7d01281aec8ace902d8af30b389b61a83dfa9a5184526be31a047176210764`
- `dots-07` — `src/components/shadcn-space/dots/dots-07.tsx` — SHA-256 `47d1df6fda158599e79f62d4e0fa139e835bc9fd78767192338b43a2e6884fbf`
- `dots-08` — `src/components/shadcn-space/dots/dots-08.tsx` — SHA-256 `5b12d798612159ef97b466c0f49285c540f94befca47c17a4835fcb2d5cba375`
- `dots-09` — `src/components/shadcn-space/dots/dots-09.tsx` — SHA-256 `92d8edf8b178dc6ae38c3c0ccf4ef2195712f4c7f90b8cd8c9f4f6fff1f83a28`
- `dots-10` — `src/components/shadcn-space/dots/dots-10.tsx` — SHA-256 `481b3a734f12c0f3ead0658aa394b212a65f72f81ce1e51c451e907b7851845d`
- `dots-11` — `src/components/shadcn-space/dots/dots-11.tsx` — SHA-256 `81c3605b843ee2c3b752b559f5cd15e6cf755d5e5f324a9676ba68131999660f`
- `dots-12` — `src/components/shadcn-space/dots/dots-12.tsx` — SHA-256 `78ba35bd916529250d1527205d1e70f449398b16a3a0e6f8d1c96e7735004ad2`
- `apple-dock-01` — `src/components/shadcn-space/apple-dock/apple-dock-01.tsx` — SHA-256 `9873f33767fbdf4f1ef0e510b9e56e6715a8dcceb5a512c52eb010bdb492e900`
- `orbiting-circles-01` — `src/components/shadcn-space/orbiting-circles/orbiting-circles-01.tsx` — SHA-256 `a4f5f0971ed0d6b3cdc605b8244e6e6ec756130d179cf609a562e423ecb90f43`
- `orbiting-circles-03` — `src/components/shadcn-space/orbiting-circles/orbiting-circles-03.tsx` — SHA-256 `5dddfb75508b9fbff873eef7a27782ca18eab89f023b16d4f71b8ed1b31703d7`
- `orbiting-circles-04` — `src/components/shadcn-space/orbiting-circles/orbiting-circles-04.tsx` — SHA-256 `4fc446b01a5f820fffa9d8a2be5ec988e8c1b1339745cfebc46a4297be1d74d8`

## Source hashes: first five recovered blocks

### checkout-03
- `src/components/shadcn-space/blocks/checkout-03/page.tsx` — SHA-256 `003d9bab924d81ad96d6f7f0b7b72963e0f36f132d9b858a1b7fd40b93563389`
- `src/components/shadcn-space/blocks/checkout-03/index.tsx` — SHA-256 `b5ad136fb0def3f20f02abcd10532c4d0b984210be9f7ebbf00a54f4944a729c`
### cookie-consent-01
- `src/components/ui/toast.tsx` — SHA-256 `299e6dd47eca4d31c655a7e0e48476a1ae9a5daa098b8b83f7ae5308a9c7333b`
- `src/components/shadcn-space/blocks/cookie-consent-01/page.tsx` — SHA-256 `16b819c0ac82953ec4d3a4051a667729d58888e7041e3c998240c7316c9078ac`
- `src/components/shadcn-space/blocks/cookie-consent-01/index.tsx` — SHA-256 `fd08f88c25dc34476a94177d23f93ea2ed37ee3c3c044322d7158727df8cc650`
### datatable-01
- `src/components/shadcn-space/blocks/datatable-01/page.tsx` — SHA-256 `15db532450c830bb20420980b424356d6b5016d0571b456e995f414c898e1d91`
- `src/components/shadcn-space/blocks/datatable-01/datatable.tsx` — SHA-256 `efd25b1330bab547406c64451aed978787bc4a8825ece4d224462672b20195d6`
### download-01
- `src/components/shadcn-space/blocks/download-01/page.tsx` — SHA-256 `3e1243effddf597975aab93b9b4ddc6afbce647f1535a8715e6c81e36f61be39`
- `src/components/shadcn-space/blocks/download-01/download.tsx` — SHA-256 `fc4e774c17326d8d09a6ac3fb2d15c83e3a47890866612d6e4347dcc66012e5a`
### empty-state-06
- `src/components/shadcn-space/blocks/empty-state-06/page.tsx` — SHA-256 `223a883a5c2194091cb2df54a57f20a174344cbb9d7e63f5e34448ee9782929d`
- `src/components/shadcn-space/blocks/empty-state-06/empty-state.tsx` — SHA-256 `0731c75b4990ff35632d42d93b80d6d0c12f16692e625b287dcc8ba01da646d0`

## Source hashes: next five recovered blocks

### feature-24
- `src/components/shadcn-space/blocks/feature-24/page.tsx` — SHA-256 `58f6c934ece60f3cf339fcb8e8790ccf2aecbfc39ecd6200c920dbb0e57eb90e`
- `src/components/shadcn-space/blocks/feature-24/feature.tsx` — SHA-256 `6706c90484ac1458c6293d17108e58c3b4079b5bba3040be67a863018b2b7639`
- `src/components/shadcn-space/animations/marquee.tsx` — SHA-256 `3a35019ea29425a21a81afb30c3a97e29bfc9ebb59598b7f27eba5d1f8600329`
### feature-28
- `src/components/shadcn-space/blocks/feature-28/page.tsx` — SHA-256 `8c34ee724cc68d2b7f12715a5ed90fdaa02c03d19a7e2d3acb5104feb7b59187`
- `src/components/shadcn-space/blocks/feature-28/index.tsx` — SHA-256 `3231ab65faea29297c3611033c448e7488df3fa3ccc189c1fd8709837a1cc17b`
- `src/components/shadcn-space/animations/GradientWaves.tsx` — SHA-256 `63c66c996346ff4ed6188b503c5de5c9135a413bd5a1787168460a45bd98d3ff`
### hero-33
- `src/components/shadcn-space/blocks/hero-33/page.tsx` — SHA-256 `151f11718615cc69a7918a41d1bb8dc01557a7deb01e6f7f43bef0cb778597e2`
- `src/components/shadcn-space/blocks/hero-33/index.tsx` — SHA-256 `c9ecdd23309c49ad28677b3b541db431beaf3b73ee2616a72efe142f98f3fcda`
- `src/components/shadcn-space/blocks/hero-33/hero.tsx` — SHA-256 `73d086a5754059378696b661c4ea6accd2d3dc3376712529944243dc11fb40cc`
- `src/components/shadcn-space/blocks/hero-33/navbar.tsx` — SHA-256 `8eea81c039dced0943488d3a6548a786b10b51be9d08c0e5a6dcbacb9642d61b`
- `src/assets/logo/logo.tsx` — SHA-256 `9b5b13d93d8a1f659c3d0377b6cfb74b92b8387e5e91f9a75a422507d249234a`
### kanban-application-01
- `src/components/shadcn-space/blocks/kanban-application-01/page.tsx` — SHA-256 `dc975a3dc738c06c604320222b0ae1434f46f8c81e4724856c8d874698ed8f4d`
- `src/components/shadcn-space/blocks/kanban-application-01/index.tsx` — SHA-256 `d15ef387c85ab4e9fe321635203986faf26c6b42a5dc45ff5534b4a6fa387361`
- `src/components/shadcn-space/blocks/kanban-application-01/kanban-column.tsx` — SHA-256 `268eb39900606ba55e91d0b7744c031727ad585d9852bbb22de26f6e16269adf`
- `src/components/shadcn-space/blocks/kanban-application-01/task-card.tsx` — SHA-256 `02acd59ba45c6c53c85fa065771d3ca5de83fe7241549b30ce6914fc5582aa29`
- `src/components/shadcn-space/blocks/kanban-application-01/data.ts` — SHA-256 `4b950f49da46bcc8e93375cecea902fef30a78e62856c64f77eefef5180e4695`
- `src/components/shadcn-space/blocks/kanban-application-01/types.ts` — SHA-256 `01d64283280faf116e4228298bb9d3ad824fb808ddcd5fccfe38c57efa94f8ed`
### product-category-04
- `src/components/shadcn-space/blocks/product-category-04/page.tsx` — SHA-256 `08eb8cf970aef3b270a714100f0b5350b234e4102be27654d17825a790dc34f3`
- `src/components/shadcn-space/blocks/product-category-04/product-category.tsx` — SHA-256 `f9a71695c43c94c8434b2fdb519e852a0dea0952c1cd9b9eaec37a2a72bbaaa8`

## Source hashes: product overview and receipt family

### product-overview-04
- `src/components/ui/toast.tsx` — SHA-256 `299e6dd47eca4d31c655a7e0e48476a1ae9a5daa098b8b83f7ae5308a9c7333b`
- `src/components/shadcn-space/blocks/product-overview-04/page.tsx` — SHA-256 `de306dc8be29795dadc0e0213f333b2ae4ba0c40f5c8a6c886fa63e4d325dc6f`
- `src/components/shadcn-space/blocks/product-overview-04/index.tsx` — SHA-256 `73bb65287ea00f5a2d9366ae6337012f02c86ce03e262c09311c6cdc74cd4ddb`
- `src/components/shadcn-space/blocks/product-overview-04/product-overview.tsx` — SHA-256 `1db4793dcf9954d29b1ecf906763d994c87cb3d647374e055ede6c621251de4b`
### receipt-01
- `src/components/shadcn-space/blocks/receipt-01/page.tsx` — SHA-256 `e48bffa8b6bf8c031b505166704aea8fe998795a10008e17faf30fb8607e043c`
- `src/components/shadcn-space/blocks/receipt-01/index.tsx` — SHA-256 `14ad75bc84d7b438020445b085275d0e268c943ce1e380a6c7635c9d9c398cd4`
- `src/components/shadcn-space/blocks/receipt-01/receipt.tsx` — SHA-256 `0831ab53695faf0845e5de5fbd0e828149a6d1054cea66bef8c1ce8566c53881`
- `src/assets/logo/logo.tsx` — SHA-256 `9b5b13d93d8a1f659c3d0377b6cfb74b92b8387e5e91f9a75a422507d249234a`
### receipt-02
- `src/components/shadcn-space/blocks/receipt-02/page.tsx` — SHA-256 `e004989e7aea5871849e41200cb40c4f32bac0f571bbf51b9c623179fa388404`
- `src/components/shadcn-space/blocks/receipt-02/index.tsx` — SHA-256 `780226869e77d226729d93006e5fc961fdc98fe65a2631bd0d35f4d469c9e3b9`
- `src/components/shadcn-space/blocks/receipt-02/receipt.tsx` — SHA-256 `7fd75e2357b16db1f354d142ec06e1248dcc1fc763b26d73380b4d084d5161c9`
- `src/assets/logo/logo.tsx` — SHA-256 `9b5b13d93d8a1f659c3d0377b6cfb74b92b8387e5e91f9a75a422507d249234a`
### receipt-03
- `src/components/shadcn-space/blocks/receipt-03/page.tsx` — SHA-256 `ada48470e66028f92c4012456b3b4fdfa09d313af1002d8f18b69871000c534d`
- `src/components/shadcn-space/blocks/receipt-03/index.tsx` — SHA-256 `d16d9aeda461de16dd5b88f3d900d832dd7bf2fc90161bafbddbd61895fbd4a8`
- `src/components/shadcn-space/blocks/receipt-03/receipt.tsx` — SHA-256 `0afdd79b398f7bee6020857ae0ab9be24069bd636ffa1589cff9855e3a74ee53`
- `src/components/shadcn-space/blocks/receipt-03/social-icons.tsx` — SHA-256 `0c42d00f2468490abda497ffb2ae768a5a686d0f4885d42d6bad41bfbec34fdc`
### receipt-04
- `src/components/shadcn-space/blocks/receipt-04/page.tsx` — SHA-256 `52a5e6dd31ac429720a2cbb4be2af386e226ee94afda19aee3a44e05cea9a98a`
- `src/components/shadcn-space/blocks/receipt-04/index.tsx` — SHA-256 `41141c42ea3dfbb37d73d7219bc171df35e3ff1792d337bd4d025064ae7559f6`
- `src/components/shadcn-space/blocks/receipt-04/receipt.tsx` — SHA-256 `4d04d4c102b051faeda808dbd7b1489ff001365b15da21cfafd1e5967ccbe85a`
- `src/assets/logo/logo.tsx` — SHA-256 `9b5b13d93d8a1f659c3d0377b6cfb74b92b8387e5e91f9a75a422507d249234a`

## Source hashes: final five recovered blocks

### sidebar-06
- `src/components/shadcn-space/blocks/sidebar-06/page.tsx` — SHA-256 `3095c5cd58e789090d6a80dc7aa8253f9715f585c118bd0c56c44ad321924fdf`
- `src/assets/logo/logo.tsx` — SHA-256 `9b5b13d93d8a1f659c3d0377b6cfb74b92b8387e5e91f9a75a422507d249234a`
- `src/components/shadcn-space/blocks/sidebar-06/app-sidebar.tsx` — SHA-256 `6d8136c0188a5bdf4fb7e79d67e0625cc5023adc65dd486e17e3a5d9c86d2ec3`
- `src/components/shadcn-space/blocks/sidebar-06/nav-main.tsx` — SHA-256 `3798c6407eb039071f414bd34ccf6386263f64649dd8cc221fcd3e49c86a80bd`
### timeline-01
- `src/components/shadcn-space/blocks/timeline-01/page.tsx` — SHA-256 `fe018df722c08236e2cc41e5edd84e9ff42c1228b0cee152ab5235776d644bbb`
- `src/components/shadcn-space/blocks/timeline-01/timeline/index.tsx` — SHA-256 `0da0d17ddebf8bcc41b606cf48bb74260b6558f88af2da3acb1c7acba6d72c85`
- `src/components/shadcn-space/blocks/timeline-01/index.tsx` — SHA-256 `99efe5edcf8ace9a668dc4cba228395ec3a476c7b789aee70f775c23872730be`
### timeline-02
- `src/components/shadcn-space/blocks/timeline-02/page.tsx` — SHA-256 `d0c5a55090e94898aa254b58575192f6aceaae67c6c121f931606f54de23b377`
- `src/components/shadcn-space/blocks/timeline-02/timeline/index.tsx` — SHA-256 `397044bd7faff07e3711362e1f1dac2430ed4019e053b0b86a7926434221c755`
- `src/components/shadcn-space/blocks/timeline-02/index.tsx` — SHA-256 `92828b83e1d4bb2f496ea14a723f793d1983c14cf15d3d4d3426caea3dd1635f`
### timeline-03
- `src/components/shadcn-space/blocks/timeline-03/page.tsx` — SHA-256 `d5849d907b6f52601ca63b470bfbd0d9226fea48b42d1281501475233e470154`
- `src/components/shadcn-space/blocks/timeline-03/timeline/index.tsx` — SHA-256 `1fa5706d098f5d65e3b09d7b645d649a7b717ab26f4054269e4581d7043d8da6`
- `src/components/shadcn-space/blocks/timeline-03/index.tsx` — SHA-256 `8a5dd70ee2967904fd3dc591beeed9b2e62174800aefb3c028c7c118791d4cf1`
### waitlist-01
- `src/components/shadcn-space/blocks/waitlist-01/page.tsx` — SHA-256 `3e988f171b9c3ef88b6bb85e7401aa5008ef4fa52dd5c2ab56e040f88cd3e2fc`
- `src/components/shadcn-space/blocks/waitlist-01/index.tsx` — SHA-256 `0865088528761e3c496b2676b80836247a8120ba1c79be7a2d14c63757154336`
- `src/components/shadcn-space/blocks/waitlist-01/waitlist.tsx` — SHA-256 `35a01b11da2f5da6bc5dd558757f3b5cfaa9ad7203ee57e568e305acbf3947dc`
- `src/assets/logo/logo.tsx` — SHA-256 `9b5b13d93d8a1f659c3d0377b6cfb74b92b8387e5e91f9a75a422507d249234a`
