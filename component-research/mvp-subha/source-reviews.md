# MVP Subha Blocks source review

Pinned commit: fad3e1a7b29591c20878b9b99650b8aeec967ad4; source https://github.com/subhadeeproy3902/mvpblocks; BSD-3-Clause. Scope reconciled: 77 UI primitives, 178 blocks/examples, 3 hooks, and 1 shared library records. All 259 registry payloads and referenced source files are locally available; missing paths: 0. One registry payload/source text mismatch (hover-card) is noted in catalog and is a formatting-only quote-style difference. 90 docs files are pinned/hashed. Live verification: 0.

Deep review status: 259 reviewed; 0 pending. Current cursor: complete / . This library is not complete.

## 3dglobe (registry:block)

- **Appearance and motion:** Full-width dark violet crypto hero with centered eyebrow, oversized headline, two stacked CTAs and a hero composition: static Earth.webp image behind a dashboard screenshot. Only copy and screenshot fade/slide in; there is no 3D globe or globe animation in implementation despite registry title/description.
- **Interaction and state:** Mount: headline enters opacity0/y20 to rest over .8s; image/dashboard stage fades in after .3s. Primary Next Link targets `/docs/get-started`; secondary anchor targets `#how-it-works`; buttons stack on narrow screens.
- **Props, defaults and variants:** No props; fixed Lunexa trading copy, fixed remote Earth and dashboard images, fixed color/layout/links.
- **Dependencies:** framer-motion; next/link; remote postimg.cc assets
- **Limits and Flozio fit:** Registry advertises 3D globe animation but source is a static image, an explicit source/metadata mismatch. Fixed third-party image URLs and crypto claims must be replaced. Could reuse the centered editorial hero + stacked image composition with Flozio product copy/screenshots; no variation API.
- **Source evidence:** components/mvpblocks/mainsections/hero/3dglobe.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## about-us-1 (registry:block)

- **Appearance and motion:** Centered gradient headline/subhead; two side-by-side mission/vision glass cards with opposite colorways, rounded icons and moving border beams; below, a 2-column to 4-column values grid of icon cards with spotlight background.
- **Interaction and state:** Header fades/up on mount; mission/values sections reveal once at30% viewport; cards stagger .1s and lift/scale on hover. Spotlight and both border beams animate continuously; nested Pulse card hover effects.
- **Props, defaults and variants:** Despite a local AboutUsProps interface (title/subtitle/mission/vision/values/className), exported function accepts no props. All copy and four value cards are hard-coded; no public variant controls.
- **Dependencies:** framer-motion; lucide-react; registry deps border-beam,pulse-card,spotlight
- **Limits and Flozio fit:** No reduced-motion; PulseCard source has miscolored variants and unused props. Copy is fabricated library marketing mission/vision, not Flozio facts. Reuse section hierarchy, not claims; adapt values to verified product principles.
- **Source evidence:** components/mvpblocks/mainsections/about/about-us-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## about-us-2 (registry:block)

- **Appearance and motion:** About hero badge, gradient title and subtitle, four large number cards with colored glows, two-column mission/vision text, then a vertical-to-grid responsive company timeline.
- **Interaction and state:** Header fades/slides on mount; number cards and mission/timeline reveal once at30% viewport with stagger; number ticker animates values on view. Theme hook selects card shadow; subtle pattern grid.
- **Props, defaults and variants:** No props; all four numbers, labels, mission copy, four timeline years and achievements hard-coded. Static data inside source.
- **Dependencies:** framer-motion; next-themes; lucide-react; registry deps counter,border-beam,spotlight,utils
- **Limits and Flozio fit:** Claims `5000 Happy Clients`, `15 Years`, `100 Projects`, awards and company milestones are unsupported placeholders; never port as Flozio proof. Reusable structural rhythm only. Fixed SVG pattern id `grid` collides if multiple instances; no reduced-motion.
- **Source evidence:** components/mvpblocks/mainsections/about/about-us-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## admin-dashboard-1 (registry:block)

- **Appearance and motion:** Responsive admin shell: collapsible sidebar, search/header, four KPI cards, two-column revenue chart/users table beside quick actions/status/recent activity; one column on small screens, wider at xl.
- **Interaction and state:** No motion; SidebarProvider supplies desktop collapsible/mobile sheet. Header search state updates but isn't wired into UsersTable; Refresh waits one second without loading fresh data; Export/Add User only log to console. All KPIs/chart/table records are local fixtures.
- **Props, defaults and variants:** No props; stats fixed to 12,345 users, $45,678 revenue, etc.; local search/refresh state; mock section children.
- **Dependencies:** react; lucide-react; registry deps shared sidebar, buttons, forms, chart/data blocks.
- **Limits and Flozio fit:** A broad implementation scaffold, not functioning analytics product: export/add-user are placeholders, refresh is a fake delay, search is visually accepted but not applied. Do not reuse fabricated metrics. Useful for page grid/sidebar composition after replacing all data and handlers.
- **Source evidence:** components/mvpblocks/dashboards/admin-dashboard-1/index.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## admin-sidebar (registry:block)

- **Appearance and motion:** 16rem collapsible icon sidebar with TechCorp/Admin Panel brand, 10 icon navigation entries, footer theme toggle/profile, and resize rail; delegates responsive drawer/icon/offcanvas behavior to shared Sidebar.
- **Interaction and state:** Radix-based shared sidebar state handles Ctrl/Cmd+B, cookie persistence and mobile Sheet. Links point to hash placeholders; theme button toggles next-themes light/dark.
- **Props, defaults and variants:** No props; fixed menuItems list, brand and footer labels; memoized; theme determined from next-themes.
- **Dependencies:** react; next-themes; lucide-react; registry deps shared Sidebar, Button/Input/etc.
- **Limits and Flozio fit:** No active-route state and sample destinations are hashes, not real app routes; not a usable admin nav without route wiring. Theme provider required; content labels are fictional. Good reference for dense nav hierarchy.
- **Source evidence:** components/mvpblocks/dashboards/admin-dashboard-1/ui/admin-sidebar.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## animated-ai-chat (registry:block)

- **Appearance and motion:** Full-screen dark/light chat landing with animated blurred gradient blobs, centered prompt composer, slash-command palette, attachment chips and animated thinking pill. Four shortcuts: Clone UI, Import Figma, Create Page, Improve. Textarea auto grows 60-200px; active focus adds cursor-following glow.
- **Interaction and state:** Command palette opens on slash prefix; arrows cycle, Tab/Enter inserts command, Escape closes; outside mousedown dismisses. Enter submits except Shift+Enter. Send shows fake Thinking for3s then clears text. Attach button appends random `file-N.pdf` chips only; command names are inserted but never executed. No actual conversation messages or AI/network integration.
- **Props, defaults and variants:** No props; local controlled value; attachments array; hard-coded command list and placeholder; 3s fake response; one fixed chat surface.
- **Dependencies:** react; framer-motion; lucide-react; utils
- **Limits and Flozio fit:** The whole chat flow is a visual prototype, not an AI integration: no response generation, file selection/upload, Figma access or command execution. `recentCommand`/`isPending`/suggestion descriptions are unused; global mousemove causes rerenders. Great composer layout reference after wiring real behavior and adding reduced-motion.
- **Source evidence:** components/mvpblocks/chatbot-ui/animated-ai-chat.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## animated-btn1 (registry:block)

- **Appearance and motion:** Centered dark charcoal pill button (130px minimum ×40px, 25px radius) with white “Hover me” label, subtle shadow, diagonal translucent sheen, and layered inset/external shadow. Hover slides the sheen away and sweeps in a lighter gray gradient; active state shifts down 2px and reduces shadow.
- **Interaction and state:** Only CSS hover/active effects; it has no action callback. Native button semantics and default keyboard activation, but visual hover effect has no corresponding focus-visible style.
- **Props, defaults and variants:** No props; fixed text, dimensions and colors; one style variant.
- **Dependencies:** Next styled-jsx (inline scoped CSS); React/Next runtime
- **Limits and Flozio fit:** Standalone decorative/demo button; replace label and add an action when reused. Hover-only sheen is absent on keyboard focus/touch; no reduced-motion handling. The inline style block means source is not framework-agnostic.
- **Source evidence:** components/mvpblocks/basics/buttons/animated-btn1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## app-hero (registry:block)

- **Appearance and motion:** Full-viewport black/purple Web3 SaaS hero: grain filter, grid, blurred glows and 20 twinkling stars behind a centered product image (mobile) that moves to an absolute right-side illustration on desktop. Text/metrics sit left, copy/CTAs/social-proof on right; stats count to 20k users, 1.5m transactions and 40 networks in about 2s. Children stagger upward; cube image floats, glow spots pulse, ring-related animation definitions exist but are not visibly attached to an element.
- **Interaction and state:** Only count-up state is interactive; CTA buttons and integration chips have no handlers/URLs. Fixed text/claims, external nexus.webp art, four gradient avatar placeholders. Count timer clears when all three targets reached and on unmount.
- **Props, defaults and variants:** No props. Fixed Nexus/Web3 marketing data and copy; responsive arrangement at lg; number counter values are hard-coded.
- **Dependencies:** React; Framer Motion; local Button; lucide-react; external postimg.cc image.
- **Limits and Flozio fit:** Use as a layout/motion reference only; all Nexus claims, stats and social proof are fictional fixture copy. `Math.random()` positions/delays run during render and can cause SSR/client mismatch; fixed SVG IDs collide across multiple instances; infinite animation has no reduced-motion branch. Tooltip variants are declared but never activated by a parent variant state.
- **Source evidence:** components/mvpblocks/mainsections/hero/app-hero.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## attract-button (registry:block)

- **Appearance and motion:** Primary-tinted rounded button with a magnet icon and 12 small orbiting dots. Hover or touch changes label “Hover me”→“Attracting,” brightens dots/enlarges icon, and springs dots toward center; intended reset is a spring outward to randomized positions.
- **Interaction and state:** Mouse enter/leave and touch start/end drive the effect. Button inherits native Button props; supplied event props spread after internal handlers, so user `onMouseEnter`/etc can replace and disable the animation. Touch can trigger its paired mouse events on some browsers.
- **Props, defaults and variants:** `particleCount=12`, `attractRadius=50`, optional className and native button props; particle positions randomized once per config change.
- **Dependencies:** React; motion/react animation controls; lucide-react Magnet; local Button and cn utility.
- **Limits and Flozio fit:** Reset passes an index callback to `controls.start`, whose supported API expects an animation definition, so return-to-orbit behavior may fail at runtime; check/fix before adoption. Props can override internal events. No focus/keyboard activation of effect or reduced-motion mode; decorative particles should be aria-hidden. Use as a CTA treatment after correcting those issues.
- **Source evidence:** components/mvpblocks/basics/buttons/attract-button.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## ball-bouncing-loader (registry:block)

- **Appearance and motion:** Fixed 75×100px loader: five red vertical bars line up along a baseline, alternately compress/extend while a small blue ball bounces left-to-right across them and reverses. All six CSS keyframe loops run on a 4-second cycle.
- **Interaction and state:** Purely decorative animation; no state or user controls.
- **Props, defaults and variants:** No props, fixed colors, dimensions, timing and positions; one flavor.
- **Dependencies:** Next styled-jsx CSS keyframes
- **Limits and Flozio fit:** No accessible status/label or reduced-motion fallback. Add `role=status`/screen-reader text when it communicates loading; use CSS-only implementation where Next styled-jsx is unavailable.
- **Source evidence:** components/mvpblocks/basics/loaders/ball-bouncing-loader.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## basic-pagination (registry:block)

- **Appearance and motion:** Shadcn pagination controls with animated fade/up entrance and slight hover scale, first/last page pins and conditional ellipses. Default, outline, and rounded styles. `showDemo` adds three independent styled examples, each paginating 15 fixture articles three per page with animated content changes.
- **Interaction and state:** Previous/next and page links update local page and call optional `onPageChange`; links prevent default. Demo uses separate local page state and changes its own content. At most `siblingsCount` pages flank current page; arrows move current page.
- **Props, defaults and variants:** `totalPages` default 10 (despite required typing), `initialPage=1`, `siblingsCount=1`, optional callback/class, `variant=default|outline|rounded`, `showDemo=false`. Initial page is uncontrolled and does not resync if prop changes.
- **Dependencies:** React; Framer Motion; lucide-react icons (MoreHorizontal unused); local shadcn Pagination primitives; cn utility.
- **Limits and Flozio fit:** Clamp/validate totalPages, initialPage and sibling count (0 pages still emits page 1; out-of-range initialPage can trap navigation). A changing initialPage prop is ignored. Demo content is fictional fixture copy and does not connect to real data; reduced motion is not handled. Strong reusable pagination skeleton when fed real page state.
- **Source evidence:** components/mvpblocks/basics/pagination/basic-pagination.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## bento-grid-1 (registry:block)

- **Appearance and motion:** Six feature cards in a six-column desktop bento layout (one large 4-col, two 3-col, two 2-col, one large 4-col), dark theme surface, radial grid motif, oversized translucent icon watermark and glowing bottom accent. Cards mount with 120ms staggered spring rise.
- **Interaction and state:** Cards only show pointer cursor/“Learn more” treatment; no links or handlers. Hover brightens border, watermark and arrow/accent.
- **Props, defaults and variants:** No public props on grid; internal item type has title/description/icon/className/size, but data are fixed. `size` accepted by card but unused there; parent maps it to spans.
- **Dependencies:** React; Framer Motion; lucide-react; cn utility
- **Limits and Flozio fit:** All cards are noninteractive divs despite pointer/CTA language. Spans (4/3/2 columns) are applied even when grid has 1 or 2 columns on small breakpoints, which can force implicit columns/overflow. Reduced motion absent; copy claims accessibility/performance without evidence.
- **Source evidence:** components/mvpblocks/grids/bento-grid-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## bento-grid-2 (registry:block)

- **Appearance and motion:** Responsive three-column card directory with soft blurred corner glows, status pills, icon tiles, metadata, descriptions and tags; hover lifts cards and reveals dot texture, gradient edge and “Explore” cue. First default card remains lifted/featured.
- **Interaction and state:** Each card is an anchor to `#`; hover changes visuals, but no actual navigation target is supplied. Supports replacing full card array.
- **Props, defaults and variants:** `items` prop defaults to 7 hard-coded component-library marketing records; per item title/description/icon plus optional status/tags/meta/cta/colSpan/hasPersistentHover.
- **Dependencies:** React; Framer Motion; local shadcn Card; lucide-react; cn utility
- **Limits and Flozio fit:** Every default destination is `#`; status/meta claims (100+ components, Lighthouse 100, WCAG AA, license) are demo copy, not evidence. `colSpan` only maps value 2 to a desktop span; arbitrary numbers are emitted as bare numeric class values. No reduced-motion.
- **Source evidence:** components/mvpblocks/grids/bento-grid-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## bento-grid-3 (registry:block)

- **Appearance and motion:** Full viewport pale blue gradient section with centered headline and seven feature cards in a 3-column bento layout; soft corner glows, translucent white cards, status/tags and hover-revealed dot texture/gradient. CSS fade-up staggers each card by 80ms; icon tile scales on hover.
- **Interaction and state:** Cards are placeholder `#` anchors; the Learn more cue has no destination or handler. No user state.
- **Props, defaults and variants:** No props; fixed 7-item AI SaaS marketing dataset, one featured span-two item and one premium span-two item.
- **Dependencies:** React; lucide-react; inline Next styled-jsx keyframe
- **Limits and Flozio fit:** Marketing claims (sub-second, compliance, 20 hrs/week, 500+ apps, etc.) are invented fixture copy; do not use as Flozio facts. No prefers-reduced-motion; all links inert. Reusable layout only after real content/routes.
- **Source evidence:** components/mvpblocks/grids/bento-grid-3.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## blur-in-text-demo (registry:block)

- **Appearance and motion:** Mount-triggered letter-by-letter heading “Clarity Emerges”: starts blurred 12px/transparent, rises from default y20 and resolves over 1s, 80ms stagger.
- **Interaction and state:** No user interaction; starts as soon as component mounts.
- **Props, defaults and variants:** Example flavor of shared BlurInText: split=letter, trigger=mount, blurAmount=12, duration=1, stagger=.08; defaults supply yOffset=20/direction=in.
- **Dependencies:** Shared registry UI `BlurInText` (Framer Motion/React); wrapper uses no extra dependency.
- **Limits and Flozio fit:** Illustrates a long-ish mount stagger; wrapper text/style fixed. Inherits shared limitations: no reduced motion, UTF-16 letter splitting, visual-only heading.
- **Source evidence:** components/mvpblocks/text-animations/blur-in-text-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## blur-in-text-inview (registry:block)

- **Appearance and motion:** Heading “Scroll to Focus” reveals letter-by-letter when the shared component reaches 50% visibility (one-time); blur10px, duration1.2s, 60ms stagger.
- **Interaction and state:** One-time in-view trigger, no controls.
- **Props, defaults and variants:** Example flavor: split=letter, trigger=inView, blurAmount=10, duration=1.2, stagger=.06; default yOffset=20/direction=in.
- **Dependencies:** Shared registry UI `BlurInText` (Framer Motion/React); wrapper no extra dependency.
- **Limits and Flozio fit:** Animation runs once and cannot replay; inherited no reduced-motion/UTF-16 splitting limits. Use for a short section heading, not important instructions.
- **Source evidence:** components/mvpblocks/text-animations/blur-in-text-inview.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## blur-in-text-word (registry:block)

- **Appearance and motion:** Heading “Word by Word Reveal” enters by whole word on mount; blur15px, duration.8s, 150ms word stagger, 30px upward travel.
- **Interaction and state:** Mount-started reveal; no controls.
- **Props, defaults and variants:** Example flavor: split=word, trigger=mount, blurAmount=15, duration=.8, stagger=.15, yOffset=30, default direction=in.
- **Dependencies:** Shared registry UI `BlurInText` (Framer Motion/React); wrapper no extra dependency.
- **Limits and Flozio fit:** Shares base’s no reduced-motion and one-time/static behavior; a longer line can reveal slowly due 150ms per-word staggering. Use brief hero/section title only.
- **Source evidence:** components/mvpblocks/text-animations/blur-in-text-word.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## bolt (registry:block)

- **Appearance and motion:** Static Bolt-style AI app-builder composer: “What do you want to build?” heading, usage-credit strip, large textarea, attachment/sparkle icon buttons and five pill prompts (Figma import, Expo app, Astro blog, VitePress docs, shadcn scaffold).
- **Interaction and state:** All controls are visually inert: no textarea state, file picker, submit or example-prompt action. Subscription button also has no destination.
- **Props, defaults and variants:** No props or state; five fixed suggested prompts.
- **Dependencies:** React; lucide-react; local Button
- **Limits and Flozio fit:** Marketing credit balance/66× claim is sample copy and cannot be represented as real Flozio pricing. It is a layout reference for a prompt composer only; no functional AI flow. Some icon-only buttons lack accessible names.
- **Source evidence:** components/mvpblocks/chatbot-ui/bolt.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## bouncing-loader (registry:block)

- **Appearance and motion:** Three evenly spaced primary-color circles pulse vertically with Tailwind bounce timing; second and third start at staggered negative delays to create a traveling cadence.
- **Interaction and state:** Decorative infinite CSS animation; no controls or loading state.
- **Props, defaults and variants:** No props; fixed 20px circles and theme primary color.
- **Dependencies:** Tailwind animate-bounce utility; React
- **Limits and Flozio fit:** No status semantics/accessible label or reduced-motion handling. Add text/role=status when conveying real loading.
- **Source evidence:** components/mvpblocks/basics/loaders/bouncing-loader.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## btn-gradient1 (registry:block)

- **Appearance and motion:** Compact gray rounded CTA with orange circular fill that expands from zero toward a 14rem circle on hover, plus translucent white wave SVGs at left/right and a light top-to-bottom sheen.
- **Interaction and state:** Hover-only; native Button handles activation but no action is supplied.
- **Props, defaults and variants:** No props; fixed “Hover Me !” label and colors; shared Button supports native props.
- **Dependencies:** Local shadcn Button; inline SVG; Tailwind
- **Limits and Flozio fit:** The orange expansion has no keyboard-focus equivalent and no reduced-motion branch. Decorative SVG spans should be hidden from assistive tech; use as a CTA visual after supplying truthful label/action.
- **Source evidence:** components/mvpblocks/basics/buttons/btn-gradient1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## bubble-board (registry:block)

- **Appearance and motion:** Fixed 420×420 inset-shadow viewport containing a draggable 1000×1000 field of 120 overlapping 100px colored circles. Drag panning moves the field; each circle translates and scales based on its mapped screen position, creating a depth/parallax bubble-wall illusion.
- **Interaction and state:** Pointer/touch drag with grab/grabbing cursor; drag constraints bound x/y. Colors cycle through five chart tokens; no individual bubble interaction.
- **Props, defaults and variants:** No props. 10 rows ×12 columns; 100px circles, 20px spacing, fixed container and drag bounds.
- **Dependencies:** React; Framer Motion motion values/drag/transform
- **Limits and Flozio fit:** All 120 circles create motion-value subscriptions (x/y) and effects; expensive for a purely decorative backdrop. Fixed pixel dimensions do not adapt to narrow layouts; no keyboard panning or reduced-motion. Good as a contained interactive map-like abstract background, not informative data.
- **Source evidence:** components/mvpblocks/creative/bubble-board.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## budget-progress (registry:block)

- **Appearance and motion:** Fixed finance-budget card with header totals and six category rows; each row has emoji, spent/budget figures, percentage bar, and green/yellow/red state. Overspending shows red warning and overage; >80% within budget shows yellow “Close to limit”. Scrollable content capped at 30rem.
- **Interaction and state:** Read-only sample display; totals and percentages derive from hard-coded fixtures. No editing/filtering.
- **Props, defaults and variants:** No props; six fixed categories and sample dollar amounts; progress value caps visually at 100 while text shows actual percentage.
- **Dependencies:** Local shadcn Card and Progress; lucide-react; React
- **Limits and Flozio fit:** Finance figures are fictional. Over-budget categories render full bars while label can exceed 100%; exactly 80% does not enter close state. No data-loading/error/empty states or accessible labels for warning icons; adapt with real user budget data and currency formatting.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/ui/budget-progress.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## circular-text (registry:block)

- **Appearance and motion:** 200×200 rotating text ring centered in a 400px-tall stage; each character is individually positioned/rotated, while the entire ring rotates linearly every `spinDuration` seconds. Hover modes: slowDown (2×), speedUp (¼), pause-style spring, goBonkers (20× plus scale .8), then normal speed/scale on exit.
- **Interaction and state:** Mouse enter changes motion-control transition; mouse leave resets motion. No keyboard/focus equivalent despite cursor-pointer.
- **Props, defaults and variants:** `text` required (default parameter fallback), `spinDuration=20`, `onHover=speedUp|slowDown|pause|goBonkers`, className. Array.from keeps Unicode code points; character positioning uses linearly increasing x/y offsets.
- **Dependencies:** React; Framer Motion motion values/controls
- **Limits and Flozio fit:** `pause` does not pause immediately: it targets another full 360° and then stops (no repeat). Character positions use increasing diagonal translation, not a constant-radius circle, so the ring geometry can spiral/warp as length grows. Hover-only; no reduced motion. Review as decorative heading/stamp only after correcting geometry and pause behavior.
- **Source evidence:** components/mvpblocks/text-animations/circular-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## classic-loader (registry:block)

- **Appearance and motion:** Simple 40×40 circular spinner: primary-color 4px ring with transparent top segment, rotated by Tailwind’s continuous spin.
- **Interaction and state:** Decorative infinite CSS animation; no controls.
- **Props, defaults and variants:** No props; fixed 40px size and theme primary.
- **Dependencies:** Tailwind animate-spin; React
- **Limits and Flozio fit:** No accessible loading semantics or reduced-motion branch; supply role/status label in context.
- **Source evidence:** components/mvpblocks/basics/loaders/classic-loader.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## code-block-1 (registry:block)

- **Appearance and motion:** Dark teal/indigo code card labeled `app.tsx`, inset highlight and bright cyan moving border beam (8s loop); horizontally scrollable monospace React counter snippet with syntax-colored spans.
- **Interaction and state:** “Copy” is a button with hover color only and no handler; displayed counter snippet itself is static text.
- **Props, defaults and variants:** No props; fixed title/snippet/colors; one card style.
- **Dependencies:** React; inline CSS animation; Tailwind classes
- **Limits and Flozio fit:** Copy control is nonfunctional; no actual code-string copy. Global `<style>` defines generic `.code-border-anim`/`@keyframes` names, can collide across pages; negative-z border pseudo-layer may sit behind ancestors. No reduced motion. Strong code-example visual after adding real copy behavior.
- **Source evidence:** components/mvpblocks/cards/code/code-block-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## concentric-loader (registry:block)

- **Appearance and motion:** Two nested 64px/48px circles, each a transparent border with one blue/red top arc rotating continuously; both Tailwind animate-spin.
- **Interaction and state:** Decorative infinite CSS; no controls.
- **Props, defaults and variants:** No props; fixed dimensions/colors/speed.
- **Dependencies:** Tailwind animate-spin; React
- **Limits and Flozio fit:** No accessible status/label or reduced-motion. Communicate loading in surrounding live text when used.
- **Source evidence:** components/mvpblocks/basics/loaders/concentric-loader.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## congusted-pricing (registry:block)

- **Appearance and motion:** Three pricing cards (Starter/Professional/Enterprise) with monthly/annual toggle, animated dollar amount using NumberFlow, feature checks, popular ribbon and call-to-action links. Desktop cards tilt/scale/raise the featured center plan on scroll; annual toggle emits 50 confetti particles.
- **Interaction and state:** Switch toggles local billing display and fires confetti on annual selection. Next links target fixed `/sign-up` and `/contact`. `plans`, title, description types are declared but component accepts no props and uses private hard-coded plan values.
- **Props, defaults and variants:** No actual props despite unused PricingProps type; monthly/yearly numbers fixed; isMonthly starts true; mobile query adjusts entrance animation; discount label fixed 20%.
- **Dependencies:** React; Framer Motion; canvas-confetti; @number-flow/react; Next Link; local Switch/Label/buttonVariants; use-media-query
- **Limits and Flozio fit:** Pricing amounts/features/discounts are fixture business claims and must be replaced. Card CTA routes fixed. `isDesktop` causes mobile scroll targets to be `{}` while initial y=50, so mobile cards can remain offset. Plan props interface is dead; unused title/description and imports. Confetti respects reduced-motion? no.
- **Source evidence:** components/mvpblocks/mainsections/pricing/congusted-pricing.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## contact-us-1 (registry:block)

- **Appearance and motion:** Two-column contact card on glowing rose backdrop: left contact form with pink sparkle particles around heading and staggered entry; right rose gradient promo panel with globe rendered partially beyond lower/right edge. Stacks into one column below md.
- **Interaction and state:** Name/email/message controlled with native required/email validation. Submit only console-logs, waits 1s, clears fields and shows “Message Sent!” for 5s; fake success, no backend. In-view at 30% triggers both sides. Globe has hover scale.
- **Props, defaults and variants:** No props; fixed copy/color and local fields; form layout stacks under md; embedded `Earth` tuned with color vectors and `SparklesCore` density 500.
- **Dependencies:** React; Framer Motion; local Input/Textarea/Button/Label; shared Globe and SparklesCore; lucide-react
- **Limits and Flozio fit:** Form does not send data; its catch is never reached by current stub. Fixed particle id may collide with another SparklesCore instance; 500 density may be heavy. No reduced-motion handling or cleanup for success timeout. Contact copy is placeholder. Reuse layout with real endpoint and tested load.
- **Source evidence:** components/mvpblocks/mainsections/contact/contact-us-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## contact-us-2 (registry:block)

- **Appearance and motion:** Dark navy two-column contact card: gradient heading and message form at left, contact details and circular social icons at right; layout collapses to one column below md. Focus/hover border and shadow polish.
- **Interaction and state:** Form’s name/email inputs are uncontrolled and never copied into state; submit logs state’s empty name/email/message then marks submitted, but success is not rendered. Message textarea not required. `errors` never populated. All social/contact links href `#`; no real destinations.
- **Props, defaults and variants:** No props; state object has name/email/message/errors/submitting/submitted, but fields not bound; fixed contact info and links.
- **Dependencies:** React; lucide-react; Next Link; raw HTML inputs/form
- **Limits and Flozio fit:** Demo form never transmits and typically logs blank state; required attributes validate name/email but values do not enter state. Labels are empty elements with visible text outside association; message optional. Contact details and social destinations are placeholders. Not production-ready without wiring.
- **Source evidence:** components/mvpblocks/mainsections/contact/contact-us-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## conversation1 (registry:block)

- **Appearance and motion:** Full-screen centered chat panel (max 2xl, 600px message area), primary header, alternating rounded user/assistant bubbles with avatars and localized timestamps, bouncing three-dot typing indicator, input/send/mic row.
- **Interaction and state:** Send appends user text, clears input and waits 1.5s before appending a fixed canned assistant reply; no model/API. Mic button is inert; no autoscroll or pending-send guard.
- **Props, defaults and variants:** No props; five fixed initial sample messages, local message/input/typing state; fixed canned assistant response.
- **Dependencies:** React; local Button/Input/cn; lucide-react; Tailwind bounce
- **Limits and Flozio fit:** All assistant answers and plan/price details are invented fixtures; chat is a simulation, no audio or service integration. Initial timestamps use Date.now at module initialization and locale formatting, so server/client timestamps/timezone may differ. No unmount timeout cleanup, aria-live, or scroll-to-latest.
- **Source evidence:** components/mvpblocks/chatbot-ui/conversation1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## cta-1 (registry:block)

- **Appearance and motion:** Contact CTA in a full-width violet/purple gradient panel with grid SVG, white label/headline, explanatory copy, then email/phone/site links and two-step support bullets. Stacks contact links vertically on mobile, row at md.
- **Interaction and state:** Email uses mailto; phone uses `#` so it does not dial; site links `/`. No callbacks.
- **Props, defaults and variants:** No props; fixed copy/contact details and `/assets/cta/grid.svg` asset.
- **Dependencies:** Next Link; lucide-react; local image asset
- **Limits and Flozio fit:** Personal developer email/phone/site and contact claims are source demo content; do not republish as Flozio facts. Phone link is inert. Best as a contact CTA layout with real business destinations and owned asset.
- **Source evidence:** components/mvpblocks/mainsections/cta/cta-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## cta-2 (registry:block)

- **Appearance and motion:** Large orange rounded CTA panel with white heading/body and two black pill buttons, each with a white circular marker; desktop-only oversized concentric orange circles decorate the right side.
- **Interaction and state:** Both buttons have no handlers/hrefs; content is static.
- **Props, defaults and variants:** No props; fixed text and orange palette; button row stacks then aligns horizontally at sm.
- **Dependencies:** React; Tailwind CSS
- **Limits and Flozio fit:** Buttons are inert and copy refers to laboratory instruments; replace message and add destinations/actions. Decorative rings disappear below md.
- **Source evidence:** components/mvpblocks/mainsections/cta/cta-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## cta-3 (registry:block)

- **Appearance and motion:** Dark navy split conversion card: left side blue-highlighted heading, three check-mark benefits; right blue gradient panel with numbered losses and a frosted testimonial block. Hover brightens border/glow.
- **Interaction and state:** No call to action button or link despite CTA label; static content only.
- **Props, defaults and variants:** No props; fixed Freedom Funnels marketing copy, 96% stat, ROI claims and testimonial.
- **Dependencies:** Inline SVG; Tailwind CSS
- **Limits and Flozio fit:** 96% conversion claim and customer testimonial/attribution are unsupported fixture claims; never reuse as proof. No actual action, only informational section. Adapt as a truthful feature/decision panel, add a clear CTA.
- **Source evidence:** components/mvpblocks/mainsections/cta/cta-3.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## dashboard-card (registry:block)

- **Appearance and motion:** Dashboard stat tile with icon/color badge, trending percentage (arrow flips for negative), title/value and a one-second animated progress bar. Mount rises/fades; hover scales 1.02.
- **Interaction and state:** Presentation only; cursor pointer but no click handler.
- **Props, defaults and variants:** `stat` object requires title/value/change/changeType/icon/color/bgColor; `index` sets stagger and bar width (65%+8% each). Memoized.
- **Dependencies:** React memo; Framer Motion; lucide-react TrendingUp; consumer-supplied icon
- **Limits and Flozio fit:** Pointer cursor is misleading; no action. Bar is an arbitrary index-derived visual, not tied to metric. Dynamic Tailwind colors require full class literals in consumer config. No reduced motion; use only when progress has real semantics.
- **Source evidence:** components/mvpblocks/dashboards/admin-dashboard-1/ui/dashboard-card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## dashboard-header (registry:block)

- **Appearance and motion:** Sticky 16px-height dashboard header with sidebar trigger, Home breadcrumb, desktop search/filter/export/refresh, notifications and mobile overflow menu. Search/action group fades from right.
- **Interaction and state:** Search is controlled through props; export/refresh callbacks supplied. Filter and bell are inert. Mobile “Search” clears query instead of revealing a search input; mobile Filter inert.
- **Props, defaults and variants:** `searchQuery`, `onSearchChange`, `onRefresh`, `onExport`, `isRefreshing`; desktop search hidden under md; memoized.
- **Dependencies:** React memo; Framer Motion; lucide-react; local shadcn Button/Input/Sidebar/Separator/DropdownMenu/Breadcrumb
- **Limits and Flozio fit:** `#` Home link; filter/notifications have no behavior. Mobile Search action clears, not opens. Add proper accessible names and real feature destinations; reduced motion absent.
- **Source evidence:** components/mvpblocks/dashboards/admin-dashboard-1/ui/dashboard-header.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## dashboard-layout (registry:block)

- **Appearance and motion:** Shell around a personal dashboard: full viewport, 16rem sidebar plus content column at desktop, header, scrollable main content and footer; sidebar can collapse to a 20-unit left offset and one-column grid. Transitions width/layout over 500ms.
- **Interaction and state:** Passes children through; local collapsed state toggled by child sidebar. No route/state persistence.
- **Props, defaults and variants:** `children` required ReactNode; collapsed starts false. Fixed shell; no external display data.
- **Dependencies:** React state; local PersonalSidebar, PersonalHeader, PersonalFooter
- **Limits and Flozio fit:** Mobile still renders sidebar component while grid is one column; verify its fixed/overlay behavior at consumption. `overflow-hidden` wrapper plus main-only overflow may clip document-level content. No reduced-motion alternative; primary use dashboard shell.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/ui/dashboard-layout.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## delete-project (registry:block)

- **Appearance and motion:** Alert-style confirmation Dialog with centered icon, title/description, project-name text input and Cancel/Delete footer buttons; destructive CTA disabled until exact `Mvpblocks` string entered.
- **Interaction and state:** Radix/shadcn dialog open/close; controlled input unlocks button on exact match. Delete button has no click handler and dialog does not actually delete/close after confirmation.
- **Props, defaults and variants:** No props; project target and required phrase fixed as `Mvpblocks`; `useId` links label to input.
- **Dependencies:** React; lucide-react CircleAlert; local shadcn Dialog/Button/Input/Label
- **Limits and Flozio fit:** Confirmation is a visual demo only: Delete is inert. Replace fixed target with selected project, add destructive callback and post-submit state. Good pattern for deliberate name-confirm gate.
- **Source evidence:** components/mvpblocks/basics/modals/delete-project.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## designer-pricing (registry:block)

- **Appearance and motion:** Editorial pricing page with oversized red/black serif headline and three tall cards: white individual, elevated black popular business tier, white enterprise; feature lists, CTAs and assurance strip. Grid progresses 1 column →2 at lg→3 at xl; middle card scales forward.
- **Interaction and state:** Six CTA buttons are inert; no plan selection or route.
- **Props, defaults and variants:** No props; fixed monthly $79/$199/custom tiers and long feature claims; Instrument Serif via Next font.
- **Dependencies:** Next/font/google Instrument Serif; React; cn; inline SVG icons; Tailwind
- **Limits and Flozio fit:** All price/service/2500-user proof/SSL/support statements are fixture copy, not factual. Buttons do nothing. Extremely large 7xl/8xl title persists at narrow breakpoints and can overflow; Google font import has build/network requirements. Use layout with truthful plan data and actionable CTAs.
- **Source evidence:** components/mvpblocks/mainsections/pricing/designer-pricing.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## dot-card (registry:block)

- **Appearance and motion:** Minimal max-sm text card with dashed rounded outer frame, vertical side rules, top/bottom horizontal guide lines and four small primary dots with broad background outlines; centered “Build with Us” copy.
- **Interaction and state:** Static display only.
- **Props, defaults and variants:** No props; fixed copy and theme-aware light/dark borders/dots.
- **Dependencies:** Tailwind CSS; React
- **Limits and Flozio fit:** No action or composition props; copy typo “Let’ build”. Useful as a bordered decorative feature callout, not a functional card.
- **Source evidence:** components/mvpblocks/cards/basic/dot-card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## download-animated-btn (registry:block)

- **Appearance and motion:** Dark pill-shaped “Download” button with a green panel overlay that scales away on hover, a bold 3XL label and a continuously bouncing down-arrow tile.
- **Interaction and state:** Native button activation but no click handler/download destination. Hover removes green overlay; bounce loops continuously.
- **Props, defaults and variants:** No props; fixed text/color/icon; one flavor.
- **Dependencies:** lucide-react MoveDown; Tailwind CSS
- **Limits and Flozio fit:** The control does not download anything. `Z-11` is not a valid Tailwind z-index class, so intended stacking on arrow tile is absent; animation has no reduced-motion/focus style. Add real download and accessible name/feedback.
- **Source evidence:** components/mvpblocks/basics/buttons/download-animated-btn.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## ellipsis-block (registry:block)

- **Appearance and motion:** Dark terminal-style code panel with three macOS window dots, `app.tsx` title, horizontally scrollable syntax-colored React counter snippet and copy icon that changes from clipboard to green check icon with spring transition.
- **Interaction and state:** Click only sets local “copied” state for 1.5s; it never reads/writes clipboard. Button is labeled Copy; no aria-live confirmation.
- **Props, defaults and variants:** No props; fixed code/text; idle/copied state resets by timer.
- **Dependencies:** React; Framer Motion; lucide-react Clipboard icons
- **Limits and Flozio fit:** The copy affordance is fake (no clipboard API). Snippet is static and not connected to any code payload. Good code window shell after wiring clipboard and announcement.
- **Source evidence:** components/mvpblocks/cards/code/ellipsis-block.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## expandable-meeting-card (registry:block)

- **Appearance and motion:** Meeting card expands from 320×240 to 420×480 in both dimensions. Collapsed view shows urgency badge, title, calendar icon and time; expansion reveals room, description, attendee avatar strip, join/chat actions and recurrence footer, with blur/slide stagger.
- **Interaction and state:** Expandable primitive opens through trigger; tooltip on calendar/avatars; CTA buttons have no action. Footer and body appear via ExpandableContent presets.
- **Props, defaults and variants:** No props; all meeting details, names and times fixed. Requests `expandDirection=both`, `expandBehavior=replace`, initialDelay .2s, hover disabled; card delay 200ms/500ms.
- **Dependencies:** Shared registry Expandable, Badge, Button, Avatar, Tooltip; lucide-react
- **Limits and Flozio fit:** Base Expandable source marks expandDirection/behavior/hoverToExpand/delays as not wired, so stated direction/hover/delays may not control behavior. Join/calendar/chat inert; names/meeting details fictitious. Fixed dimensions can challenge mobile; adapt content and actions.
- **Source evidence:** components/mvpblocks/cards/expandable/expandable-meeting-card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## expandable-product-card (registry:block)

- **Appearance and motion:** Product card expands 330×220→500×520; a Sony headphones image grows 80→120px, title increases 18→24px/bold, review count expands `(128)`→`(128 reviews)`, then fade-up product copy, four specs, cart action and shipping/returns footer appear.
- **Interaction and state:** Expandable trigger controls expanded state; AnimatePresence swaps review count. Add to Cart button is inert.
- **Props, defaults and variants:** No props; fixed $129.99 product, image URL, rating/specs; expansion settings replace/both, no hover, delays 500/700ms; custom content spring.
- **Dependencies:** React; Motion (motion/react); shared Expandable/Badge/Button; lucide-react; external Best Buy image
- **Limits and Flozio fit:** Base Expandable ignores several supplied expansion props. Product claims/ratings are fixtures and image hotlink can disappear; cart does nothing. 500px expanded width may overflow narrow viewport. Good product-detail progressive disclosure after responsive sizing and real actions.
- **Source evidence:** components/mvpblocks/cards/expandable/expandable-product-card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## expandable-weather-card (registry:block)

- **Appearance and motion:** Weather card expands 300×220→500×420 to reveal humidity/wind/precipitation, five-day sunny forecast and last-updated footer; nested text/rows use blur-sm plus staggered spring rise/rotation.
- **Interaction and state:** Click via ExpandableTrigger toggles card; no live weather fetch or controls.
- **Props, defaults and variants:** No props; fixed sunny 72°F readings, 5-day values and update time; both-direction/replace/hover false and delay props.
- **Dependencies:** Shared registry Expandable/Badge; lucide-react
- **Limits and Flozio fit:** Base Expandable does not wire some of those options; all data/time are fictional and static. Fixed expanded 500px width may overflow on mobile. Suitable for a small summary-to-detail pattern with real data and constrained responsive width.
- **Source evidence:** components/mvpblocks/cards/expandable/expandable-weather-card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## fade-in-up-demo (registry:block)

- **Appearance and motion:** Mount-triggered whole-word heading “Rise and Shine” rises 40px while fading to full opacity; 600ms per word with 80ms stagger.
- **Interaction and state:** Starts on mount; no user control.
- **Props, defaults and variants:** Shared FadeInUpText example: split=word, direction=up, trigger=mount, distance=40, duration=.6, stagger=.08; default delay0/once true.
- **Dependencies:** Shared registry FadeInUpText (Framer Motion/React)
- **Limits and Flozio fit:** Inherits no reduced-motion and UTF-16 letter split limitations (this flavor uses words). Mount-only; use short heading, not prose.
- **Source evidence:** components/mvpblocks/text-animations/fade-in-up-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## fade-in-up-left (registry:block)

- **Appearance and motion:** Mount-triggered whole-word heading “Slide from Right”; each word slides 50px from the right while fading in over .5s with .1s stagger.
- **Interaction and state:** Automatic on mount; no controls.
- **Props, defaults and variants:** Shared FadeInUpText flavor: direction=left, split=word, distance=50, duration=.5, stagger=.1, trigger=mount; default delay0.
- **Dependencies:** Shared registry FadeInUpText (Framer Motion/React)
- **Limits and Flozio fit:** Source interprets direction left as starting +x, matching the label. Inherits no reduced-motion; short heading only.
- **Source evidence:** components/mvpblocks/text-animations/fade-in-up-left.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## fade-in-up-letter (registry:block)

- **Appearance and motion:** Mount-triggered “Letter by Letter” wordmark; each character rises 25px/fades in over .4s with .04s stagger.
- **Interaction and state:** Automatic on mount; no controls.
- **Props, defaults and variants:** Shared FadeInUpText: direction=up, split=letter, distance=25, duration=.4, stagger=.04, trigger=mount.
- **Dependencies:** Shared registry FadeInUpText (Framer Motion/React)
- **Limits and Flozio fit:** Inherits UTF-16 code-unit splitting and no reduced-motion; characters are separate spans. Use short title, not prose.
- **Source evidence:** components/mvpblocks/text-animations/fade-in-up-letter.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## faq-1 (registry:block)

- **Appearance and motion:** Centered FAQ section: gradient-highlighted heading, intro, soft blurred corner glows and frosted single-column accordion; one question open by default. Rows rise/fade on first viewport entry; plus icons rotate 45° into close mark.
- **Interaction and state:** Radix single, collapsible accordion permits one item open; starts with item 1 open. Keyboard behavior is supplied by shared Radix primitive.
- **Props, defaults and variants:** No props; 5 fixed questions/answers, default open value `1`. Each row stagger delay 50ms.
- **Dependencies:** Radix Accordion via local shadcn wrappers; Framer Motion; lucide-react Plus; cn
- **Limits and Flozio fit:** No client directive in file despite motion/Radix interaction; may need client boundary in Next integration. FAQ copy makes incorrect licensing claim “no attribution required” for BSD-3-Clause unless notices retained. Copy also asserts universal responsive behavior without proof. Keep content editable and accurate.
- **Source evidence:** components/mvpblocks/mainsections/faqs/faq-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## faq-2 (registry:block)

- **Appearance and motion:** FAQ filter section with outlined badge and centered title, five pill category tabs, responsive 1→2 column card grid; each answer expands with height/fade and icon changes plus/minus. Cards enter/exit through AnimatePresence.
- **Interaction and state:** Category tabs filter locally; single `expandedId` means only one card can be open across grid. CTA is `#`.
- **Props, defaults and variants:** No props; 8 static FAQs across four categories; categories include Pricing but no FAQ item has that category; default category All.
- **Dependencies:** React state; Framer Motion; lucide-react; local Badge/cn
- **Limits and Flozio fit:** Choosing Pricing produces an empty results grid. Static claims include free/licensing assertions; verify against BSD notice rules. CTA inert; expand button lacks aria-expanded/controls linkage. Add empty-state and accurate link/data.
- **Source evidence:** components/mvpblocks/mainsections/faqs/faq-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## faq-3 (registry:block)

- **Appearance and motion:** Narrow FAQ accordion with badge, gradient heading, soft corner glows, five stacked cards; each card rises/fades with index delay; open answer expands height/fade and chevron rotates/scales.
- **Interaction and state:** Each row has independent `isOpen`, so multiple answers can remain open. Contact Support button is inert.
- **Props, defaults and variants:** No props; 5 fixed copy records; one local state per row.
- **Dependencies:** React; Framer Motion/AnimatePresence; lucide-react; local Badge/cn
- **Limits and Flozio fit:** Native button trigger has no aria-expanded/aria-controls or associated answer id. Support button has no action; fixed FAQ claims are not product-specific. No reduced-motion.
- **Source evidence:** components/mvpblocks/mainsections/faqs/faq-3.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## faq-4 (registry:block)

- **Appearance and motion:** Two-column multi-open accordion in a viewport-height section, animated header and staggered question cards. Active/hover cards tint/glow, webhook icon spins; answers fade open. Bottom support banner has dual traveling BorderBeams, animated glow bars and a sweeping CTA sheen; faint 5000px remote logo background.
- **Interaction and state:** Controlled Radix multiple accordion supports several open items; CTA is inert. Every open icon rotates continuously; closed icon spins on hover.
- **Props, defaults and variants:** No props; 12 static FAQ pairs; `openItems` string array; BorderBeam duration12,size300, one reversed.
- **Dependencies:** React; Framer Motion; local shadcn Accordion/BorderBeam; lucide-react Webhook; Next Image; remote postimg.cc asset
- **Limits and Flozio fit:** Security/privacy/SOC2, free-trial, support, refund and payment claims are generic unsupported fixture copy. Get in Touch button inert. Fixed 5000px remote background image and continuous spin add weight; no reduced-motion. Some arbitrary `right-30/40/50` utility classes may not exist in stock Tailwind.
- **Source evidence:** components/mvpblocks/mainsections/faqs/faq-4.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## feature-1 (registry:block)

- **Appearance and motion:** Soft pink blurred glow behind centered heading, fine divider, and six icon-led feature cards in responsive 1/2/3-column grid. Cards use translucent borders, inset rose glow and outlined icon medallions; static layout.
- **Interaction and state:** No links or card interactions; static content.
- **Props, defaults and variants:** No props; six hard-coded developer-tooling claims; responsive grid.
- **Dependencies:** lucide-react; React; Tailwind
- **Limits and Flozio fit:** Contains Lorem ipsum intro and unverified MVPBlocks feature claims (“CLI Support”, v0, docs). No actions or animation; use only card layout after replacing copy with verified Flozio capabilities.
- **Source evidence:** components/mvpblocks/mainsections/features/feature-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## feature-2 (registry:block)

- **Appearance and motion:** Four-step feature-story carousel: left stacked step rows highlight current step with scale/glow, right image panel swaps with vertical 3D flip/fade; rose blur behind centered heading. Image panel is 200px high mobile, grows to 300/400px.
- **Interaction and state:** Auto-advances every ~4 seconds through four steps; no manual controls, pause or progress indicator. current feature controls emphasis/image.
- **Props, defaults and variants:** No props; 4 fixed steps/images (despite headline says three steps); timer loops; image assets hotlinked from Unsplash.
- **Dependencies:** React state/effect; Framer Motion; local cn; remote Unsplash images
- **Limits and Flozio fit:** Progress state is not rendered, but causes interval recreation and component rerender every 100ms. “Three Steps” conflicts with 4-step cycle; promises of accessibility/optimized components are fixture claims. No pause/reduced-motion; auto-rotation can distract and cannot be controlled.
- **Source evidence:** components/mvpblocks/mainsections/features/feature-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## feature-3 (registry:block)

- **Appearance and motion:** Six cohort benefits arranged as left and right stacks around a central Features badge/headline; each rounded card has large icon, title/body, subtle lower light line and radial highlight. Mobile stacks with center positioned between columns; md uses 3-column layout.
- **Interaction and state:** Static cards; no links/actions or motion.
- **Props, defaults and variants:** No props; 3 fixed cohort-training items per side; custom positioning classes per card.
- **Dependencies:** lucide-react; local cn; React
- **Limits and Flozio fit:** All copy is education/cohort-specific and unsupported as Flozio features. No actions. Fine visual pattern for a central thesis surrounded by six supporting benefits.
- **Source evidence:** components/mvpblocks/mainsections/features/feature-3.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## fitness-hero (registry:block)

- **Appearance and motion:** Fitness-app hero: centered copy/avatar stats and pill CTA beside a large fixed phone mockup, with two decorative SVG shapes; left/center layout becomes split at lg. Shows 64,739 customers, 4.8/5 rating and 10-day trial.
- **Interaction and state:** Button sits in `href=#`; no action. No animation/state.
- **Props, defaults and variants:** No props; fixed Snaga app copy, stats, remote avatar/phone images; layout responsive but phone remains 306×635px.
- **Dependencies:** Local Button; local SVG assets; remote postimg.cc images
- **Limits and Flozio fit:** Customer count/rating and product claims are unsupported fixture proof; CTA destination is inert. Fixed-height phone mockup can consume a large mobile viewport. Reuse composition only with owned artwork and verified product metrics.
- **Source evidence:** components/mvpblocks/mainsections/hero/fitness-hero.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## flip-card (registry:block)

- **Appearance and motion:** 360px-tall, max-300px card flips around Y over 700ms from pale code/rocket cover to detailed feature list on hover; front has looping code bars and pulsing rocket, back reveals staggered feature rows and “Start Building” tile.
- **Interaction and state:** Mouse enter/leave toggles local isFlipped; no keyboard/touch toggle. Back “Start Building” is a styled div, not a link/button.
- **Props, defaults and variants:** Optional title/subtitle/description/features; fixed defaults; card width max300 and height360.
- **Dependencies:** React state; local cn; lucide-react; Tailwind and styled-jsx keyframes
- **Limits and Flozio fit:** `Math.random()` widths/offsets for code bars are generated during render, causing hydration mismatch and changing on state rerender. Hover-only flip excludes keyboard/touch; CTA is inert; continuous pulse/motion has no reduced-motion. Copy makes unsupported claims. Could use with focus/press support and deterministic visual data.
- **Source evidence:** components/mvpblocks/cards/basic/card-flip.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## floating-dock-demo (registry:block)

- **Appearance and motion:** Floating dock in a 35rem-high centered stage with seven icon links (Home, Products, Components, MVPBlocks, Changelog, Twitter, GitHub). Mobile class offsets by 5rem; base component handles item magnification/dock affordance.
- **Interaction and state:** All demo links point to `#`; interactions come from shared FloatingDock; no destination works.
- **Props, defaults and variants:** No props; seven fixed entries and mobileClassName translate-y-20.
- **Dependencies:** Shared registry FloatingDock; lucide-react; external MVPBlocks logo
- **Limits and Flozio fit:** Inherited base limitations: icon-only links lack accessible names; mobile toggle lacks aria-expanded. Every href is placeholder. Dock is a contextual navigation pattern after adding real links and accessible labels.
- **Source evidence:** components/mvpblocks/creative/floating-dock-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## footer-4col (registry:block)

- **Appearance and motion:** Responsive footer: brand/avatar and social icons column plus four link/contact columns; desktop becomes 3-col outer grid and 4 subcolumns. About/services/help links, contact rows, animated live-chat ping, then 2025 copyright line.
- **Interaction and state:** Internal/social routes are rendered as links; contact rows all point `#`; live chat is just a link/ping, no status or service integration.
- **Props, defaults and variants:** No props; all company/social/contact/link data are fixed in module constants; icon-only socials include screen-reader labels.
- **Dependencies:** Next Link; lucide-react; local image asset URL is external postimg.cc
- **Limits and Flozio fit:** Personal author/company contact details and MVPBlocks business routes must not be reused. Contact anchors do not mail/call/map; route claims are sample paths. `prefetch=false` only on socials, not other links. Ping can imply live support without proof.
- **Source evidence:** components/mvpblocks/required/footers/footer-4col.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## footer-animated (registry:block)

- **Appearance and motion:** Simple full-width secondary-tone footer with four centered nav links and copyright; each link gets a primary-color underline that grows from left on hover.
- **Interaction and state:** All links use `#`; hover underline only; no click behavior.
- **Props, defaults and variants:** No props; fixed Home/About/Contact/Blog and ©2025 copy.
- **Dependencies:** React; Tailwind CSS
- **Limits and Flozio fit:** All routes inert and brand/year fixed. Hover-only decoration has no focus-visible counterpart; use as footer skeleton with actual links/current year.
- **Source evidence:** components/mvpblocks/required/footers/footer-animated.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## footer-glow (registry:block)

- **Appearance and motion:** Rose-glow footer card with translucent rounded glass surface, brand lockup/social icon row and three nav groups; stacks centered on mobile, aligns brand/nav horizontally from md. Background has static blurred rose orbs.
- **Interaction and state:** All nav/social links are `#`; no interactions beyond anchors.
- **Props, defaults and variants:** No props; fixed MVPBlocks copy/year and social names; light/dark glass global CSS.
- **Dependencies:** React; inline SVG; global styled-jsx CSS
- **Limits and Flozio fit:** Dark CSS selector has malformed `display:flex` declaration joined to `backdrop-filter`, invalidating that declaration; global `.glass` can collide with unrelated styles. All routes placeholder. Reduced motion not relevant to static glows.
- **Source evidence:** components/mvpblocks/required/footers/footer-glow.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## footer-newsletter (registry:block)

- **Appearance and motion:** Large footer with two-column glass newsletter/brand promo (desktop image hidden mobile), three link groups and legal row; low-opacity blurred primary-color orbs behind; 2/4/5-column grid at mobile/md/lg.
- **Interaction and state:** Email input and Subscribe button are not inside a form and have no handlers; all nav/legal/social hrefs `#`.
- **Props, defaults and variants:** No props; Acme Inc. copy, 3 link categories, 4 social icons and 4 legal links fixed.
- **Dependencies:** React; lucide-react; remote Unsplash image
- **Limits and Flozio fit:** `glass-effect` class is not defined anywhere in source checkout, so the glass style depends on an external stylesheet absent from this registry source. Email lacks label; icon-only social anchors have no accessible names; newsletter does nothing; Acme claims/testimonial-style copy is fictitious.
- **Source evidence:** components/mvpblocks/required/footers/footer-newsletter.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## footer-standard (registry:block)

- **Appearance and motion:** Large developer footer with two animated gradient divider lines, company/newsletter column, four navigation groups, icon socials/theme toggle and current-year legal row; responsive 1→2→5 columns. Link hover slides/underlines and rotates arrows.
- **Interaction and state:** Theme button toggles next-themes; newsletter form only prevents default; all social links `#`, other nav routes are static.
- **Props, defaults and variants:** No props; renders null until mounted to avoid theme mismatch; `currentYear` dynamic; local data arrays.
- **Dependencies:** React; Next Link/Image; next-themes; local Button/Input; lucide-react; styled-jsx keyframes
- **Limits and Flozio fit:** Footer is absent on server/initial hydration until effect, causing delayed layout and no initial SSR content. Newsletter never submits. Icon social links have no accessible names. External `next/image` domain must be allowed by consumer config; placeholder social hrefs and MVP claims need replacement. Infinite decorative line animations have no reduced-motion.
- **Source evidence:** components/mvpblocks/required/footers/footer-standard.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## fuzzy-text-demo (registry:block)

- **Appearance and motion:** Responsive pink “FUZZY STATIC” display using responsive clamp sizing; default scrambling/glitch flicker from shared FuzzyText with hover-enabled clean reveal.
- **Interaction and state:** Mouse enter reveals clean lettering; mouse leave resumes noise (shared component behavior).
- **Props, defaults and variants:** Shared FuzzyText example: noiseIntensity=1, enableHover=true, base/glow #ffaaaa, font clamp(2rem,8vw,5rem), default speed50ms.
- **Dependencies:** Shared registry FuzzyText (SVG filter/React interval)
- **Limits and Flozio fit:** Inherits random SVG filter ID hydration mismatch, 50ms state interval, mouse-only trigger and no reduced motion. Decorative short label only.
- **Source evidence:** components/mvpblocks/text-animations/fuzzy-text-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## fuzzy-text-fast (registry:block)

- **Appearance and motion:** Responsive red “404 NOT FOUND” with stronger noise intensity1.5, speed30ms, continuous scrambled glyphs; hover clean-reveal disabled.
- **Interaction and state:** Always runs noise effect; no hover pause because `enableHover=false`.
- **Props, defaults and variants:** Shared FuzzyText: noiseIntensity1.5, speed30ms, base/glow #ff0040, font clamp(2rem,8vw,4rem).
- **Dependencies:** Shared registry FuzzyText (SVG filter/React interval)
- **Limits and Flozio fit:** Inherits rapid 30ms state updates, SSR random-filter-id mismatch and no reduced-motion; continuous/high-intensity may distract. Better for brief decorative error motif, not an actual status message.
- **Source evidence:** components/mvpblocks/text-animations/fuzzy-text-fast.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## fuzzy-text-hover (registry:block)

- **Appearance and motion:** Responsive green “HOVER ME” with noiseIntensity1.2; clean-text state appears during hover and glitches when pointer leaves.
- **Interaction and state:** Mouse enter/leave only; no keyboard equivalent.
- **Props, defaults and variants:** Shared FuzzyText: enableHover=true, font clamp(2rem,8vw,5rem), base/glow #00ff00, default speed50ms.
- **Dependencies:** Shared registry FuzzyText (SVG filter/React interval)
- **Limits and Flozio fit:** Inherited mouse-only reveal, random SVG ID/hydration risk and fast recurring updates; no reduced-motion. Keep as optional flourish, never convey essential text only through effect.
- **Source evidence:** components/mvpblocks/text-animations/fuzzy-text-hover.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## geometric-hero (registry:block)

- **Appearance and motion:** Full-screen centered hero over deep gradient with five translucent glass elliptical shapes; each enters from above with delayed fade/rotation then bobs 15px vertically on a 12s loop. Badge, two-line title (second in Pacifico), copy and two CTA buttons fade/rise in staggered steps.
- **Interaction and state:** CTA buttons have no handlers/routes. Shapes are decorative; title/badge text can be set via props.
- **Props, defaults and variants:** `badge='MVPBlocks'`, `title1='Build Faster'`, `title2='Ship Sooner'`; 5 shapes fixed with differing size/position/color/delay.
- **Dependencies:** React; Framer Motion; Next Google Font Pacifico; local Button/cn; lucide-react ArrowRight; external logo image
- **Limits and Flozio fit:** Buttons are inert, copy asserts accessibility/customizability without evidence, and external logo is library-specific. Continuous loops ignore reduced motion; Google font may require network/build setup. Strong atmospheric hero structure after supplying product message and actual CTA.
- **Source evidence:** components/mvpblocks/mainsections/hero/geometric-hero.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## glitch-text-demo (registry:block)

- **Appearance and motion:** Large “SYSTEM ERROR” header with red/cyan RGB split, clipped scanlines, brief jitter up to 6px; first glitch at mount then repeats every 2.5s for .3s.
- **Interaction and state:** Shared GlitchText continuous trigger; always active independent of pointer/viewport.
- **Props, defaults and variants:** Base GlitchText flavor: intensity6, colors red/cyan, duration.3s, interval2500ms, trigger=continuous.
- **Dependencies:** Shared registry GlitchText (Framer Motion/React)
- **Limits and Flozio fit:** Inherited non-cleared per-glitch timeout and no reduced-motion; strong alert/error-styled effect can falsely imply real failure. Keep decorative, brief, and never use it as actual status only.
- **Source evidence:** components/mvpblocks/text-animations/glitch-text-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## glitch-text-hover (registry:block)

- **Appearance and motion:** “HOVER GLITCH” with magenta/green split and stronger 8px jitter for .2s whenever hovered; otherwise clean.
- **Interaction and state:** Hover trigger invokes one glitch when effect activation occurs; it does not loop while pointer stays. Mouse-only.
- **Props, defaults and variants:** Base GlitchText flavor: intensity8, colors magenta/green, duration.2, interval500 (ignored for hover), trigger=hover.
- **Dependencies:** Shared registry GlitchText (Framer Motion/React)
- **Limits and Flozio fit:** interval500 is unused in hover mode; no keyboard equivalent or reduced-motion; entering/leaving quickly leaves timeout callbacks unmanaged.
- **Source evidence:** components/mvpblocks/text-animations/glitch-text-hover.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## glitch-text-subtle (registry:block)

- **Appearance and motion:** “Subtle Glitch” with indigo/pink offset layers and 3px jitter for .15s every 4s; continuous despite the subtle intensity.
- **Interaction and state:** Always active continuous trigger; initial burst on mount.
- **Props, defaults and variants:** Base GlitchText: intensity3, colors #6366f1/#ec4899, duration.15, interval4000, trigger=continuous.
- **Dependencies:** Shared registry GlitchText (Framer Motion/React)
- **Limits and Flozio fit:** Continuous movement has no reduced-motion/visibility pause. Inherits timer cleanup issue; decorative short label only.
- **Source evidence:** components/mvpblocks/text-animations/glitch-text-subtle.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## globe1 (registry:block)

- **Appearance and motion:** Centered bordered card with large “Welcome to Mvpblocks” heading above a slowly rotating Cobe Earth globe tinted rose/red (base/marker/glow RGB values set to red-pink); max 500px article.
- **Interaction and state:** No user interactions; globe continuously animates from shared component.
- **Props, defaults and variants:** No wrapper props; fixed title and color arrays; uses shared Globe defaults otherwise.
- **Dependencies:** Shared registry Globe (`cobe` canvas); React
- **Limits and Flozio fit:** The globe instance is GPU/canvas animation without reduced-motion/pause and resize limitations; no marker data is configured despite marker color. Library-specific heading. Use as ambient global-network visual only if truthful.
- **Source evidence:** components/mvpblocks/creative/globe1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## globe2 (registry:block)

- **Appearance and motion:** Lime-green gradient editorial card with large sentence at upper left and a Cobe globe cropped/anchored off lower-right; 350px tall mobile, 450px at md; globe scales 1.1 and enlarges slightly on hover.
- **Interaction and state:** Only hover scales the globe container 1.05; globe itself continuously spins.
- **Props, defaults and variants:** No props; fixed claim and lime RGB color values; shared Globe `scale=1.1`.
- **Dependencies:** Shared registry Globe (`cobe` canvas); React/Tailwind
- **Limits and Flozio fit:** Text claim is generic; globe is clipped/partly outside its card. Shared Cobe GPU, resize and reduced-motion limitations apply. Responsive height but fixed globe layout; treat as atmospheric backdrop.
- **Source evidence:** components/mvpblocks/creative/globe2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## glow-btn (registry:block)

- **Appearance and motion:** Purple rectangular rounded CTA with lavender quarter-em border; on hover the background and text colors invert smoothly over 300ms. Despite name, no separate glow/shadow is configured.
- **Interaction and state:** Native button receives native props/handlers; hover CSS only.
- **Props, defaults and variants:** Children required by type but fallback label “Button”; native button props spread through. Passed className is overwritten by fixed className.
- **Dependencies:** React; Tailwind CSS
- **Limits and Flozio fit:** No glow despite component name; consumer className is lost, preventing style extension. Add className merge support if customization matters; keyboard focus has no explicit hover-style equivalent.
- **Source evidence:** components/mvpblocks/basics/buttons/glow-btn.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## glow-card (registry:block)

- **Appearance and motion:** Single responsive square dark card with centered uppercase “I glow :)” and a blurred multicolor conic-gradient ring rotating around the border over 4s; ring cycles lime/cyan/magenta/orange.
- **Interaction and state:** Continuous CSS custom-property animation; no interaction.
- **Props, defaults and variants:** No props; CSS card width min(12.5em,80vmin), aspect ratio 1; fixed palette/text.
- **Dependencies:** React styled-jsx; CSS @property conic gradient
- **Limits and Flozio fit:** Relies on modern CSS @property; no reduced-motion. Negative z-index glow may paint behind card/page because no isolation context. Decorative short label only.
- **Source evidence:** components/mvpblocks/cards/glow/glow-card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## gradient-bars-preview (registry:block)

- **Appearance and motion:** Full-size centered preview combines 20 pink-to-transparent vertical bars behind “Awesome backgrounds :)”; bars form a center-low/edge-high baseline and pulse out of phase, while shared TextReveal brings title words upward from blur.
- **Interaction and state:** Background loops indefinitely; title reveals on mount, no controls.
- **Props, defaults and variants:** Wrapper no props; GradientBars defaults20 bars/pink-to-transparent; TextReveal uses default word split, 10px blur, .1s stagger, 1s duration from bottom.
- **Dependencies:** Shared registry GradientBars and TextReveal (Motion/React); cn utility
- **Limits and Flozio fit:** Needs a positioned parent with meaningful height; bars are absolute and may overlay/cover content if stacked incorrectly. Later bars have 9.5s delay. TextReveal includes duplicate sr-only text alongside visible spans, which may read twice; no reduced motion. Good contained hero/background treatment.
- **Source evidence:** components/mvpblocks/backgrounds/gradient-bars-preview.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## gradient-flow-demo (registry:block)

- **Appearance and motion:** Large “Flowing Colors” title with a continuously moving 4-stop magenta/purple/blue linear gradient at 90°; gradient position sweeps back/forth every 4s.
- **Interaction and state:** Continuous animation; no interaction.
- **Props, defaults and variants:** Shared GradientFlowText: four-stop loop, speed4s, angle90, trigger=continuous.
- **Dependencies:** Shared registry GradientFlowText (Framer Motion/React)
- **Limits and Flozio fit:** Inherits continuous animation/no reduced-motion; decorative heading only.
- **Source evidence:** components/mvpblocks/text-animations/gradient-flow-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## gradient-flow-hover (registry:block)

- **Appearance and motion:** “Hover to Flow” title stays at gradient start until hovered, then cycles orange/pink/purple/orange gradient at 45° over 2s.
- **Interaction and state:** Mouse hover toggles continuous gradient animation; leaving resets start; keyboard focus does not trigger.
- **Props, defaults and variants:** Shared GradientFlowText: 4 colors, speed2s, angle45, trigger=hover.
- **Dependencies:** Shared registry GradientFlowText (Framer Motion/React)
- **Limits and Flozio fit:** Hover only; no focus equivalent/reduced-motion. Fast 2-second gradient can distract; short decorative heading.
- **Source evidence:** components/mvpblocks/text-animations/gradient-flow-hover.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## gradient-flow-rainbow (registry:block)

- **Appearance and motion:** Large “Rainbow Flow” title with seven-color spectrum plus red loop point, shifting horizontally at 90° on a 6-second continuous cycle.
- **Interaction and state:** Continuous regardless of hover/visibility; no controls.
- **Props, defaults and variants:** Shared GradientFlowText: eight stops (red, orange, yellow, green, blue, indigo, violet, red), speed6s, angle90, trigger=continuous.
- **Dependencies:** Shared registry GradientFlowText (Framer Motion/React)
- **Limits and Flozio fit:** Inherits continuous motion and no reduced-motion; eight stop transitions can reduce text contrast against some themes. Decorative only.
- **Source evidence:** components/mvpblocks/text-animations/gradient-flow-rainbow.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## gradient-hero (registry:block)

- **Appearance and motion:** Centered gradient/grid SaaS hero with “New” badge, giant gradient headline, intro, two pill CTAs and a browser-frame dashboard screenshot; elements fade/rise in at .1–.5s delays and screenshot enters with spring. Small glass decoration floats around screenshot.
- **Interaction and state:** No CTA handlers or links. All content static.
- **Props, defaults and variants:** No props; fixed generic library copy, two CTA labels, remote dashboard.webp image.
- **Dependencies:** React; Framer Motion; local Button/cn; lucide-react; external image
- **Limits and Flozio fit:** Get Started/GitHub buttons inert; screenshot alt is generic and its contents external. Copy’s responsiveness/accessibility claims are unsupported. Strong hero layout after adding real image, claims and destinations.
- **Source evidence:** components/mvpblocks/mainsections/hero/gradient-hero.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## gradient-typewriter (registry:block)

- **Appearance and motion:** Rose-to-red gradient “Gradient Text” title inside centered display; shared text-generation primitive reveals characters progressively over 2.5s.
- **Interaction and state:** Mount animation advances character count once; no input/controls.
- **Props, defaults and variants:** Shared TextGenerateEffect flavor: words=`Gradient Text`; gradient className only; underlying 2.5s tween with easeInOut.
- **Dependencies:** Shared registry TextGenerateEffect (Framer Motion motion values)
- **Limits and Flozio fit:** No reduced-motion or user replay. Underlying uses JS animation but motion value avoids React state per character. Use short heading/brand phrase.
- **Source evidence:** components/mvpblocks/text-animations/gradient-typewriter.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## header-1 (registry:block)

- **Appearance and motion:** Fixed 16/20px rose brand header; transparent at top, switches to blurred themed translucent background/shadow after 20px scroll. Desktop nav includes hover-open Products dropdown with descriptions and sign-in/get-started; mobile menu expands in document flow with links and auth actions.
- **Interaction and state:** Scroll listener updates header style; desktop Products submenu opens on pointer hover only. Mobile menu toggles and closes on link selection; mobile version omits nested dropdown items.
- **Props, defaults and variants:** No props; hard-coded nav/routes/Acme branding; next-themes used for scrolled colors; desktop breakpoint lg.
- **Dependencies:** React state/effect; Framer Motion; Next Link; next-themes; lucide-react
- **Limits and Flozio fit:** Dropdown cannot open by keyboard/click; mobile Products submenu destinations are absent. Menu toggle lacks aria-label/aria-expanded. Routes and Acme branding are demo. No reduced-motion; use with real routes and keyboard-accessible disclosure.
- **Source evidence:** components/mvpblocks/required/headers/header-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## header-2 (registry:block)

- **Appearance and motion:** Fixed compact header with animated Acme zap mark/status dot, six desktop links with spring shared hover highlight, scroll-on border/blur, sign-in and dark CTA. Mobile menu opens as a right-aligned 20rem overlay with backdrop and staggered links.
- **Interaction and state:** Desktop hover updates shared highlight; scroll adds sticky surface. Mobile menu toggle and backdrop click close; route links close drawer. Search button is inert.
- **Props, defaults and variants:** No props; fixed labels/routes/Acme copy; mobile breakpoint lg; right overlay is fixed 20rem wide.
- **Dependencies:** React state/effect; Framer Motion; Next Link; lucide-react
- **Limits and Flozio fit:** Search icon button has no search behavior or accessible name; menu toggle has no aria-expanded/label; fixed mobile panel width may exceed very narrow screens and no max-height scroll is set. No reduced-motion; replace routes/brand.
- **Source evidence:** components/mvpblocks/required/headers/header-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## hero-1 (registry:block)

- **Appearance and motion:** Dark product hero with lavender radial glow, tilted perspective grid that scrolls/animates upward, centered eyebrow and large white/purple headline, copy, gradient spinning-ring CTA and wide dashboard screenshot. Content max-width 3xl, screenshot staged below.
- **Interaction and state:** Browse courses is `#` and does nothing beyond navigation to top; decorative grid loops via `animate-grid` class.
- **Props, defaults and variants:** No props; fixed Figma kit copy/Lorem ipsum and external dashboard image; one single CTA.
- **Dependencies:** React; lucide-react ArrowRight; Tailwind/custom animate-grid; external image
- **Limits and Flozio fit:** Copy and screenshot are library demo; headline claims about a Figma kit and CTA is inert. Screenshot has empty alt. `animate-grid` utility needs a consumer CSS definition (not in this file). Infinite grid motion has no reduced-motion; good high-contrast hero structure after replacing content and verifying motion utility.
- **Source evidence:** components/mvpblocks/mainsections/hero/hero-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## income-expense-chart (registry:block)

- **Appearance and motion:** Finance card with gradient-tinted background, title/three-color legend and grouped monthly bars for income (green), expense (red) and net (blue), grid axes and tooltip; 7 months, 15rem high mobile/20rem desktop.
- **Interaction and state:** Pointer chart tooltip from Recharts; no filtering or period selection.
- **Props, defaults and variants:** No props; Jan–Jul values are fixed; config maps data series labels/colors.
- **Dependencies:** React; Recharts; local shadcn Card/ChartContainer/Tooltip
- **Limits and Flozio fit:** Financial figures are static fixtures, not connected to accounts. Chart mobile height remains 240px and dense axes can be hard to read; no empty/loading states. Provide semantic summary and real data.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/ui/income-expense-chart.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## interactive-tooltip (registry:block)

- **Appearance and motion:** A row/stack of circular portrait avatars; hovering one floats a glass name/role label above it. Tooltip fades/scales from below with spring; pointer offset maps to rotation ±45° and horizontal shift ±50px.
- **Interaction and state:** Mouse enter selects item; mouse movement on avatar updates one shared spring motion value; leave removes tooltip. No keyboard/focus path.
- **Props, defaults and variants:** Optional `items` array (`id`,`name`,`designation`,`image`), default four fictional teammates; damped spring; tooltip key by id.
- **Dependencies:** React; Motion (motion/react); external pravatar.cc images
- **Limits and Flozio fit:** Requires a parent layout to arrange avatars; pointer-only; `event:any` untyped; tooltip rotates strongly at edges and can clip in narrow contexts. Default portraits may not be stable; use real accessible profile links and focus support if needed.
- **Source evidence:** components/mvpblocks/creative/interactive-tooltip.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## login-form1 (registry:block)

- **Appearance and motion:** Centered full-height login page with MVPBlocks logo/copy, three social provider icon buttons, divider, email/password fields, rose focus border, show/hide password icon and forgot/signup links.
- **Interaction and state:** Password visibility toggles; native required/email validation; submit/social buttons have no auth handlers and browser form submit defaults to navigation/reload. Links `#`.
- **Props, defaults and variants:** No props; password hidden by default; 3 provider SVG/buttons, fixed Mvpblocks branding.
- **Dependencies:** React state; lucide-react eye/GitHub; external logo
- **Limits and Flozio fit:** No backend/auth; social actions inert. Labels lack `htmlFor`/input IDs, no autocomplete/name attributes. Repeated hardcoded SVG clip-path ID can collide with multiple instances. Signup/forgot links placeholders.
- **Source evidence:** components/mvpblocks/forms/login-form1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## login-form-2 (registry:block)

- **Appearance and motion:** Desktop split layout with Roblox-themed external image/illustration left and frosted login card right; on mobile only form remains. Rose blurred background; staged fade/slide/scale entrances from both sides and sequential form rows.
- **Interaction and state:** Continue and Google buttons have no handlers; no form wrapper, submit or validation. Terms links `#`.
- **Props, defaults and variants:** No props; fixed Purgions copy/image, email/password fields; animated stages .5–1s.
- **Dependencies:** React; Framer Motion; local Button/Input/Label/Card; Next Link; external image
- **Limits and Flozio fit:** This is layout-only, not authentication: fields optional and controls inert. Roblox illustration and Purgions copy are unrelated demo branding. Image/description omitted on mobile, no reduced-motion; terms routes placeholders.
- **Source evidence:** components/mvpblocks/forms/login-form-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## login-form-3 (registry:block)

- **Appearance and motion:** A two-column PixelForge sign-in page: left photo-led brand panel with large headline and four icon feature rows, right soft-glass form card. At narrower widths the `lg:grid-cols-2` layout collapses but the image panel remains in the grid, so its 700px minimum grid height can make a tall mobile composition. The submit button has a custom indigo/violet gradient and a sweeping shine on hover.
- **Interaction and state:** Email/password use controlled React state and native required/email validation; eye button toggles password visibility; remember checkbox is uncontrolled. Submit waits two seconds and displays a demo alert, with a spinner while waiting; social buttons, forgot-password and signup actions are inert/placeholders. The timeout is not cancelled on unmount.
- **Props, defaults and variants:** No props; fixed PixelForge branding, Midjourney background URL, four feature claims, email/password, remember-me, and Google/GitHub buttons; password hidden by default. Inline `style jsx` defines only the button shimmer; `brand-side`, `feature-item`, and `animate-fadeInUp` have no definitions in this component or repository search, so their special backdrop/entrance effects do not come from this source.
- **Dependencies:** React useState; lucide-react icons; Tailwind utility classes; styled-jsx; remote Midjourney background and Google SVG; app theme tokens.
- **Limits and Flozio fit:** Demo-only login; claims and auth-provider buttons are fictional/inert, links are `#`, and the simulated success alert is not authentication. Unlabelled input accessibility is otherwise decent through explicit labels; no autocomplete hints. Feature animation and brand overlay classes are undefined here. Flozio fit: reusable split sign-in composition after wiring auth, replacing demo copy/art and correcting responsive height.
- **Source evidence:** components/mvpblocks/forms/login-form-3.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## masonry-grid-1 (registry:block)

- **Appearance and motion:** A full-height editorial photo gallery with 23 fixed remote images in CSS columns, changing from one column on small screens to two at `sm`, three at `md`, and four at `lg`. Cards fade in while rising 30px when entering view, once, over 0.4s with an index-based 0.1s stagger; hovering one scales it while all others blur, with an additional Framer Motion hover scale.
- **Interaction and state:** Pointer enter/leave chooses the highlighted image; no click action, lightbox, filtering, keyboard selection, or focus state. Reveal is viewport-triggered once.
- **Props, defaults and variants:** No props; 23 hardcoded Picsum URLs and index-based keys/alt text. Two entries share random seed 20, so they can repeat the same image at different sizes. Later items receive long stagger waits (last ~2.2s).
- **Dependencies:** React useState; framer-motion; Tailwind CSS columns; 23 eager remote Picsum images.
- **Limits and Flozio fit:** Placeholder random images and meaningless `Random N` alt text; no stable content, loading strategy, error state, or lazy loading. Hover blur is unavailable on touch and there is no accessible image-detail interaction. Flozio fit: only a visual gallery skeleton; provide curated branded imagery, semantic captions and click/focus behavior before production.
- **Source evidence:** components/mvpblocks/grids/masonry-grid-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## meshy-cards (registry:block)

- **Appearance and motion:** Static four-column desktop / two-column smaller card row for Code Assistant, Content Creator, Data Analyst, and Workflow Automation. Each card layers a remote abstract image behind white icon/title/copy and a small proof-like metric; hover scales the inner panel to 105% and adds shadow. Three cards set an invalid CSS transform string (`transform: translateY...`) and all use `scale-in`, which is not defined anywhere in the repository; therefore no corresponding entrance effect is source-supported.
- **Interaction and state:** No state or actions despite pointer cursor: cards are non-links and have no handlers. Only CSS hover scale/shadow.
- **Props, defaults and variants:** No props; four hardcoded feature cards, fixed claims/metrics, inline Unsplash background URLs. Only first outer transform is valid; other three transform declarations are invalid CSS values.
- **Dependencies:** React; Tailwind utilities; inline SVG icons; remote Unsplash images.
- **Limits and Flozio fit:** Decorative cards imply click affordance but do nothing. Metrics such as 95% accuracy and 40+ hours/week are unsupported demo claims and must not be used as Flozio proof. Background URLs contain HTML-style `&amp;` in TSX strings; no responsive content change. Flozio fit: card treatment/layout only after replacing claims and imagery, removing pointer affordance or adding real destinations, and fixing invalid transforms.
- **Source evidence:** components/mvpblocks/cards/basic/meshy-cards.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## minimal-hero (registry:block)

- **Appearance and motion:** Full-screen dark olive/black technology hero with fine SVG grid, animated grid lines/dots/corner marks, four floating specks, sequentially revealed monospaced eyebrow and oversized two-line productivity headline, muted taupe accents, mouse-follow radial glow, word hover glow and click ripples. Word reveal rises 30px while scaling 0.8→1 and deblurring; individual data-delay values sequence text over about 5.15s. These keyframes/classes are defined in the repository’s global CSS, not in the component, so copying only its registry payload omits the visual system.
- **Interaction and state:** Effect installs document-wide mousemove, mouseleave, click and window scroll listeners: pointer positions a 24rem glow; every document click appends a ripple to body; first scroll schedules the specks to run (their global CSS currently already starts the float animation). Word hover adds text shadow. Cleanup removes global listeners but does not clear reveal/scroll/ripple timers or remove per-word listeners. Selectors affect all `.word`/`.floating-element` elements in the document, not just this instance. No CTA or functional controls.
- **Props, defaults and variants:** No props; text, palette, SVG pattern id `grid`, delays, grid geometry and floating positions are fixed. Same SVG id collides if mounted more than once. Animation relies on `word-appear`, `grid-draw`, `pulse-glow`, `underline-grow`, `float` and classes from app/globals.css; several interactive handlers directly mutate DOM styles.
- **Dependencies:** React useEffect/useRef; custom global CSS required from app/globals.css; Tailwind utilities; browser document/window APIs; no external package beyond React.
- **Limits and Flozio fit:** StackPilot marketing copy asserts analytics/integrations/security without support and has no CTA. Global selectors/listeners cause cross-instance/global page effects; document click ripple triggers anywhere; no reduced-motion branch; timer/word listener cleanup is incomplete; custom CSS must be migrated alongside component. Flozio fit: strong moody visual direction and polished motion vocabulary, but scope its effects to a ref, honor reduced motion, replace claims/copy and add an actionable hero CTA before reuse.
- **Source evidence:** components/mvpblocks/mainsections/hero/minimal-hero.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## mockup-hero (registry:block)

- **Appearance and motion:** Light/dark red-accented developer SaaS hero: centered container, two-column layout with bold Web3/AI headline, copy, two pill CTAs and three small capability chips; right side shows a phone mockup over layered radial/noise/grid backgrounds. On entry text slides/fades from left, phone fades/scales in with a spring, and children stagger; scroll parallax shifts the background by up to 100px and content by 50px. Pointer movement tilts the phone up to about ±20° and scales it to 1.05, springing back on leave.
- **Interaction and state:** Framer Motion `useInView` triggers visible controls at 30% visibility; it watches repeatedly but only starts `visible`, so it does not reverse to hidden on exit. Pointer move updates normalized motion values; leave resets tilt. Explore/Learn More buttons have no link/action. Dark image variant is selected by `theme === 'dark'`; a `system` theme may therefore choose the light asset despite dark resolved appearance.
- **Props, defaults and variants:** No props; fixed LU-cy Web3/AI copy, three feature chips, two inert buttons, and fixed phone image URLs/glow colors; mockup max width 380px. `heroRef`, `mockupRef` (assigned but otherwise unused), `useAnimation`, `useInView`, `useScroll`, `useTransform`, and motion values are internal; some imports such as `React` are only type/JSX-era support.
- **Dependencies:** React; framer-motion; local `cn`, shadcn Button, PhoneMockup; next-themes; lucide-react; external postimg phone screenshots; global `bg-noise` class and app theme tokens.
- **Limits and Flozio fit:** Demo LU-cy copy and capability claims are not Flozio facts; CTAs inert; phone screenshots are remote and branded to demo. Depends on local PhoneMockup/Button/theme/noise utilities beyond registry component. Scroll parallax adds motion and has no explicit reduced-motion handling. Flozio fit: good art-directed hero/tilt pattern after replacing copy/screens, connecting CTAs, using resolved theme and adding reduced-motion behavior.
- **Source evidence:** components/mvpblocks/mainsections/hero/mockup-hero.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## modified-classic-loader (registry:block)

- **Appearance and motion:** Compact 40px circular two-arc spinner, using top/bottom borders with the primary color and a linear continuous rotation. No text, backdrop or entrance transition.
- **Interaction and state:** Pure CSS animation; no state or user interaction.
- **Props, defaults and variants:** No props; fixed size and color, Tailwind `animate-spin` default duration.
- **Dependencies:** React; Tailwind CSS theme token.
- **Limits and Flozio fit:** Decorative busy indicator only; no accessible status or reduced-motion override. Flozio fit: small inline loading affordance when paired with `role=status`/label and a real pending state.
- **Source evidence:** components/mvpblocks/basics/loaders/modified-classic-loader.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## monthly-spending-chart (registry:block)

- **Appearance and motion:** Dashboard card with title and a six-slice spending pie/doughnut chart, vertical legend, hover tooltip and two summary totals beneath. Blue, green, purple, red, amber, and pink slices; 50% inner radius, full chart outer radius, 2° gaps; chart is 10rem high mobile and 15rem at md.
- **Interaction and state:** Recharts pointer tooltip shows category, dollar value, and percentage; no filters or period changes. Percentage denominator is the hard-coded $1,440 sum.
- **Props, defaults and variants:** No props; six fixed monthly category amounts sum to $1,440; fixed $1,440 total spend and $760 remaining budget.
- **Dependencies:** Recharts PieChart/Pie/Cell/Tooltip/Legend/ResponsiveContainer; local shadcn Card components; Tailwind/app tokens.
- **Limits and Flozio fit:** Static fixture finances, not account data; legend reduces chart plot area at narrow widths; totals/tooltip denominator become inconsistent if data is edited without updating constants. Flozio fit: useful category breakdown pattern after wiring real period-aware values, accessible text summary and appropriate responsive legend.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/ui/monthly-spending-chart.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## multi-step-form-preview (registry:block)

- **Appearance and motion:** A simple centered, max-width 32rem wrapper around the shared MultiStepForm primitive; the visual steps and controls are defined by that primitive, not by this preview file.
- **Interaction and state:** Passes submitted form data to `console.log`; no persistence or API behavior. Step progression, validation and state are inherited from reviewed `MultiStepForm` primitive.
- **Props, defaults and variants:** No props exposed at wrapper; child receives only `onSubmit`, console logging payload.
- **Dependencies:** Local `@/components/ui/multi-step-form` primitive (reviewed separately); React JSX.
- **Limits and Flozio fit:** This is only a demonstration wrapper and has no product-specific fields, success/failure state, or data handling. Flozio fit: narrow centered flow shell; use real business fields and connect the callback before deployment.
- **Source evidence:** components/mvpblocks/forms/multi-step-form-preview.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## notebook (registry:block)

- **Appearance and motion:** Library-marketing hero in a rounded bordered/glass panel, with large left-aligned copy, four checklist claims, two pill links, layered blurry primary-color orbs and a wide component-library screenshot partially extending below the panel. Dark/light gradient layers switch with `dark`; `animate-gradient-x` moves the stripe and screenshot/badge use enter/fade/slide animation utility classes.
- **Interaction and state:** No component state. Getting Started link is `#`; GitHub link navigates to the source repository. Animated elements are CSS/Tailwind classes rather than event-driven behavior.
- **Props, defaults and variants:** No props; fixed MVPBlocks message, 100+ components/accessibility/responsiveness claims, external screenshot, CTA text and gradient pattern. Requires custom `animate-gradient-x` and Tailwind animate-in utilities from consuming project.
- **Dependencies:** React; local buttonVariants/cn; lucide-react ArrowRight; Tailwind and app `primary` theme; remote postimg screenshot.
- **Limits and Flozio fit:** Promotional claims and image belong to MVPBlocks and must not be asserted for Flozio; primary CTA is a placeholder. Background blobs are absolute and rely on an ancestor positioning context. Custom animation utility may be absent from another Tailwind setup. Flozio fit: product-led hero composition with proof/checklist and inset UI preview, after original copy/art and real CTA.
- **Source evidence:** components/mvpblocks/mainsections/hero/notebook.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## personal-finance-dashboard-1 (registry:block)

- **Appearance and motion:** Full finance dashboard composition: fixed top header, collapsible desktop sidebar, mobile slide-in sidebar, content area with seven assembled modules (stats, income/expense chart, monthly category chart, budget progress, savings goals and recent transactions), and footer. Content shifts from one column to two chart/bottom panels at wide breakpoints; sidebar collapses from 16rem to 5rem, and mobile menu opens a 16rem off-canvas panel. Child modules are separately registered/reviewed.
- **Interaction and state:** Wrapper only toggles sidebar collapsed state; child header theme button changes light/dark theme, profile dropdown opens, mobile sidebar toggles and closes on nav click. Module interactions and data behavior are described in the corresponding child records; most finance actions/nav remain static or inert.
- **Props, defaults and variants:** Only `children` accepted by layout; dashboard has no data/config props. Default sidebar expanded; fixed FinDash Pro identity and child dataset; theme delegated to next-themes.
- **Dependencies:** React state; local DashboardLayout, PersonalSidebar/Header/Footer; StatsCards, IncomeExpenseChart, MonthlySpendingChart, BudgetProgress, SavingsGoals, RecentTransactions; shadcn UI; lucide; next-themes; Recharts in child chart modules.
- **Limits and Flozio fit:** A composition of fictional/static finance demo data, not connected accounts; nav destinations are `#`, notification/profile controls are mostly inert, and several visible finance controls are nonfunctional. Header/sidebar fixed layering and mobile menu have no backdrop focus trap. Flozio fit: dashboard information hierarchy and responsive shell only; connect actual data/actions and replace brand/copy before use.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/index.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## personal-footer (registry:block)

- **Appearance and motion:** Short dashboard footer with current-year copyright line at left and three icon-only social links in small ghost buttons at right; stacks vertically on mobile and becomes a row at md. Hover transitions to primary background/white icon and slight scale.
- **Interaction and state:** Links open generic Twitter/Facebook/LinkedIn root domains in new tabs; no local state.
- **Props, defaults and variants:** No props; year computed on render; fixed FinDash Pro copyright and social destinations.
- **Dependencies:** React; Next Link; local shadcn Button; lucide-react social icons; Tailwind/app tokens.
- **Limits and Flozio fit:** Generic social roots are not branded profile destinations; copyright name is demo copy. Flozio fit: compact responsive legal/social footer pattern; set accurate year/org and actual social URLs.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/ui/personal-footer.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## personal-header (registry:block)

- **Appearance and motion:** Full-width fixed translucent dashboard bar with blur/border. Desktop shows date, notification icon with red dot, profile dropdown and theme switch; mobile replaces date with FinDash Pro name and keeps only theme toggle. Theme icon appears after mount to avoid hydration mismatch.
- **Interaction and state:** Date set once on mount using en-US long date; theme button toggles `dark`/`light`; user icon opens Profile/Settings/Logout dropdown. Notification icon has no handler; dropdown items have no actions.
- **Props, defaults and variants:** No props; local date, current theme and mounted flag; next-themes default determines initial theme.
- **Dependencies:** React hooks; next-themes; local shadcn Button/DropdownMenu/cn; lucide icons.
- **Limits and Flozio fit:** Demo branding, notification indicator and account menu are decorative/inert; theme toggle drops a system theme to explicit light or dark. Header has fixed positioning and needs page top offset. Flozio fit: useful responsive dashboard chrome after wiring notification/account routes and using resolved theme as appropriate.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/ui/personal-header.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## personal-sidebar (registry:block)

- **Appearance and motion:** Fixed finance navigation rail below header with FinDash Pro identity, six icon/text links and an expanded/collapsed desktop state; active link uses a tinted gradient, hover scales links, footer has a savings note. Mobile gets a menu toggle and off-canvas 16rem rail plus Notifications/Profile rows. Collapse hides labels and changes width.
- **Interaction and state:** Receives `collapsed` and its setter; desktop header button toggles width/labels. Mobile button toggles `mobileOpen`, link clicks close it. All six nav hrefs are `#`; mobile profile/notification buttons only close menu. No backdrop/escape close or focus management.
- **Props, defaults and variants:** Required `collapsed:boolean`, `setCollapsed:Dispatch<SetStateAction<boolean>>`; local mobileOpen starts false; fixed FinDash Pro identity/navigation order.
- **Dependencies:** React useState/Dispatch; Next Link; local cn/Button; lucide-react; Tailwind/app tokens.
- **Limits and Flozio fit:** Every destination is a placeholder; menu is not an accessible modal/drawer (no overlay, focus trap, Escape handling, or aria-expanded state), and icon/label visibility depends on collapsed. Flozio fit: solid responsive sidebar skeleton after routing, real navigation state, and accessible drawer behavior.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/ui/personal-sidebar.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pointer-highlight-demo (registry:block)

- **Appearance and motion:** A centered, max-width 32rem heading, with the word “collaborate” wrapped in the reusable PointerHighlight effect. The highlight’s drawing/hover visuals are supplied by the shared primitive, reviewed in the UI records; this file only demonstrates its inline placement in headline text.
- **Interaction and state:** No wrapper state or handlers; interaction is inherited from `PointerHighlight` (see primitive source review).
- **Props, defaults and variants:** No props; fixed sentence and a single highlighted span.
- **Dependencies:** Local `@/components/ui/pointer-highlight` primitive; Tailwind theme utilities; React.
- **Limits and Flozio fit:** Demo copy is generic and not evidence for Flozio; decorative highlight should not obscure text or become the only indication of meaning. Flozio fit: selective inline annotation on a short hero phrase when the effect supports pointer and reduced-motion/accessibility needs.
- **Source evidence:** components/mvpblocks/creative/pointer-highlight-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## preloader-1 (registry:block)

- **Appearance and motion:** Centered welcome word on black background, switching every 400ms through English, Spanish, German, French, Italian, Japanese, and Korean. At the final word it waits 800ms, then fades and slides the full parent-height panel upward over 800ms.
- **Interaction and state:** Index state advances through seven words; after final wait sets done and calls optional `onFinish`; done state hides text and animates panel to y=-100%. Timeouts are cleared on effect cleanup; callback is not in the dependency list, so changing it can leave a stale closure.
- **Props, defaults and variants:** Optional `onFinish?: () => void`; starts at English; ~3.2s to trigger finish and another 0.8s for panel exit; fills only the parent (`h-full`), not necessarily viewport.
- **Dependencies:** React useState/useEffect; framer-motion.
- **Limits and Flozio fit:** Blocking preloader costs about four seconds, has no skip/reduced-motion path, and multilingual sequence is decorative rather than status/progress; host must unmount it after finish. Flozio fit: avoid for ordinary page loads; only use for a deliberate short branded transition with a skip/accessibility path and reliable parent sizing.
- **Source evidence:** components/mvpblocks/preloaders/preloader-1/preloader-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## premium-btn (registry:block)

- **Appearance and motion:** Small rounded black premium label with a layered rose gradient border, star icon and bold rose text. Hover scales the button 105%, shifts the border gradient and adds rose shadow; dark mode removes the resting brightness boost.
- **Interaction and state:** Semantic button but no click handler or type; no state.
- **Props, defaults and variants:** No props; fixed Premium text, rose styling, lucide CircleStar.
- **Dependencies:** React; lucide-react; Tailwind theme/utilities.
- **Limits and Flozio fit:** Looks actionable but performs no action; `group-hover:stroke-{1.99}` is not a valid Tailwind arbitrary-value class and likely has no effect. Flozio fit: small premium/status badge treatment if changed to a noninteractive element or given an actual action.
- **Source evidence:** components/mvpblocks/basics/buttons/premium-btn.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pricing-2 (registry:block)

- **Appearance and motion:** Three equal pricing cards under a centered heading/copy, over soft primary radial glows. Free, Pro and Startup; the Pro plan has a top-centered Popular pill and amber outline. Cards stretch vertically, list features with checks and place full-width CTAs at bottom; stacks to one column then becomes three at md.
- **Interaction and state:** No local state; links are Next Link with empty `href`, so Get Started is not wired to a meaningful checkout route.
- **Props, defaults and variants:** No props; fixed $0/$19/$29 per-editor monthly plans and repeated/inconsistent feature copy; plan list is static.
- **Dependencies:** React; Next Link; local shadcn Button/Card components; lucide Check; Tailwind/theme tokens.
- **Limits and Flozio fit:** Gemini marketing paragraph does not match the plans, feature sets are repetitive, no billing period toggle, pricing and features are demo content; empty hrefs may route to current page. Flozio fit: clear standard three-tier hierarchy and featured-card treatment after writing truthful plan data, period clarity and valid destinations.
- **Source evidence:** components/mvpblocks/mainsections/pricing/pricing-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pricing-3 (registry:block)

- **Appearance and motion:** Two-plan pricing section with soft radial accents and five-column desktop grid: Free occupies two columns; highlighted Pro spans three and is raised/darkened. Each card places name/price/description/CTA at top and feature list below; collapses to stacked cards under md.
- **Interaction and state:** No state; both Next Link CTAs have empty destinations.
- **Props, defaults and variants:** No props; fixed Free $0 and Pro $19/mo, pro receives ten bullets (many duplicate Basic tier) and is highlighted. `span` field is declared and populated but not read; actual span is hardcoded via highlight conditional.
- **Dependencies:** React; Next Link; local shadcn Button; lucide Check; Tailwind theme tokens.
- **Limits and Flozio fit:** Gemini copy irrelevant to pricing; repeated features and empty CTAs; dead `span` property means changing data does not alter layout. Flozio fit: asymmetric two-tier layout and visual emphasis only after replacing demo data/copy and wiring CTA destinations.
- **Source evidence:** components/mvpblocks/mainsections/pricing/pricing-3.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pricing-4 (registry:block)

- **Appearance and motion:** Enterprise single-plan block: centered headline, then large rounded glass-like bordered panel split into price/CTA on left and feature bullets plus four customer logo marks on right. Responsive columns become vertically divided stack on mobile, with soft background glows and dark-mode surface treatment.
- **Interaction and state:** No local state; Get started link is `#`.
- **Props, defaults and variants:** No props; one fixed Suite Enterprise price ($300, no cadence), four generic feature lines, included-benefits sentence and four external company logos (Nvidia, Column, GitHub, Nike). `height` values are passed but width is literal `auto`.
- **Dependencies:** React; Next Link; local shadcn Button; lucide Check; external Tailus customer-logo SVGs; Tailwind/theme.
- **Limits and Flozio fit:** Customer logos and implied adoption are third-party proof/context, not Flozio evidence; fixed claims and price lack billing period; CTA inert. Flozio fit: enterprise price-and-inclusions split layout, only with real pricing, permissioned proof and a real sales destination.
- **Source evidence:** components/mvpblocks/mainsections/pricing/pricing-4.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pricing-5 (registry:block)

- **Appearance and motion:** Four responsive tier cards (Individuals, Teams, Organizations, Enterprise) with neutral surface cards, rose popular outline/glow and dark highlighted enterprise card with subtle grid mask. A monthly/yearly pill selector uses Framer shared-layout spring for the active background; NumberFlow animates numeric prices. One-column mobile through four columns at xl.
- **Interaction and state:** Tab buttons switch shared billing-frequency state, causing prices to animate; CTAs are plain buttons with no action. The `Save 35%` badge is always shown on yearly tab, while Teams $90→$75 is 16.7% and Organizations $120→$100 is 16.7%, not 35%; per-month label remains even for yearly prices.
- **Props, defaults and variants:** No props; four static tiers; monthly/yearly price values and `popular`/`highlighted` flags; NumberFlow formats dollar amounts; Free/Custom are strings rather than animated numbers.
- **Dependencies:** React useState; framer-motion; @number-flow/react; local cn/Badge/Button; lucide BadgeCheck; Tailwind/theme.
- **Limits and Flozio fit:** Product-specific status-monitor claims/pricing are mock data; inaccurate discount label and per-month language create billing ambiguity; CTAs inert; lacks reduced-motion preference handling. Flozio fit: pricing toggle and animated number presentation after correcting savings arithmetic, cadence and real plan/action data.
- **Source evidence:** components/mvpblocks/mainsections/pricing/pricing-5.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pricing-glassmorphism (registry:block)

- **Appearance and motion:** Three pricing cards with translucent blurred surfaces, inset sheen, radial background glows, oversized faded Pricing heading, feature checks and full-width CTA. Cards enter with 0.1s stagger and spring from 20px below; hover lifts a card 8px. Monthly/annual switch sits below, animated in from above; responsive cards 1/2/3 columns.
- **Interaction and state:** Controlled Radix-style Switch toggles monthly/annual; cards update period-specific price strings and billing suffix. Annual label claims 20% off; supplied values generally show 20% lower. CTA buttons have no action.
- **Props, defaults and variants:** Optional `plans` and `className`; default three plans from Starter/Professional/Enterprise. `PricingPlan` includes name, monthly/annual string price, description, features, cta, tag, link, optional highlight; `link` is not consumed, and `highlight` is also unused, so API promises behavior/data that is ignored.
- **Dependencies:** React; framer-motion; local cn/Button/Switch/Label; lucide Check; Tailwind/theme.
- **Limits and Flozio fit:** No links despite `link` data; CTAs inert; `highlight` does not affect styling; big background heading can overlap content; no reduced-motion. Flozio fit: attractive glass pricing surface and animated billing toggle if links/highlighting, accessible price announcements and real billing data are implemented.
- **Source evidence:** components/mvpblocks/mainsections/pricing/pricing-glassmorphism.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pricing-with-modals (registry:block)

- **Appearance and motion:** Centered pricing intro followed by three standard product pricing cards in a responsive grid, with two soft background glows. Card composition comes from local `PricingCard` UI primitive, not this wrapper; default prices $15/month, $40/quarter featured Pro, and $120/year Premium with feature lists.
- **Interaction and state:** No wrapper state, modal, or event handler. Despite the registry name, this source renders no modal. CTA behavior/styling is inherited from the primitive and its buttons are not passed a click/action here.
- **Props, defaults and variants:** No props; fixed Hobby/Pro/Premium tiers and period fields; `featured` supplied for Pro. `period` is passed to PricingCard and `featured` may style it, but inspect primitive for exact supported field handling (recorded in primitive review).
- **Dependencies:** Local `@/components/ui/pricing-card` primitive; React.
- **Limits and Flozio fit:** The name suggests modal pricing but source contains no modal. Fixed SaaS claims/copy, the prices use different billing periods across tiers, and no purchase action is connected. Flozio fit: compact wrapper only; use consistent period notation, original accurate plan content, and explicit CTA destination.
- **Source evidence:** components/mvpblocks/mainsections/pricing/pricing-with-modals.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## product-1 (registry:block)

- **Appearance and motion:** A fixed dark product card for a design-learning app: top panel stages a custom phone mockup rising into view, with faux course tiles, decorative glass play button and three blurred colorful blobs; animated blue gradient traces the phone outline. Bottom half has Learn and Grow copy and a full-width blue Explore Resources button. The phone, screen and play layers rise sequentially around 0.3–0.9s; text/button rise at 1/1.2s; outer card scales in over 0.8s.
- **Interaction and state:** On mount an RAF loop rotates SVG gradient endpoints 1° per frame (~60°/s); cleanup cancels last frame. Play and Explore controls are visual only. Effect queries document ID `glowingGradient`, so duplicate IDs across instances animate only the first gradient; no reduced-motion or visibility pause.
- **Props, defaults and variants:** No props; fixed app imagery built in HTML/CSS rather than a real device screenshot, copy, card width 230–320px and animation timings. A global styled-jsx block defines all custom keyframes/classes.
- **Dependencies:** React useEffect/requestAnimationFrame; styled-jsx global CSS; inline SVG; Tailwind utilities.
- **Limits and Flozio fit:** Both buttons are inert and phone contents are fake UI, not actual product affordances. Fixed ID breaks multi-instance behavior; perpetual RAF consumes resources offscreen and ignores reduced motion; bespoke global CSS must travel with the component. Flozio fit: useful device-preview card staging and border-trace motion after making animation scoped/pausable, unique IDs and real linked action.
- **Source evidence:** components/mvpblocks/cards/product/product-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## product-card-carrossel (registry:block)

- **Appearance and motion:** Compact e-commerce product card with 16:9-like 16rem image carousel, previous/next arrows that fade in on hover, active dot stretching to a pill, product category/name, star rating/count, price and Add to Cart button. Card tilts up to roughly 2°X/3°Y with pointer and resets on leave; image slides transition 500ms with springy easing.
- **Interaction and state:** Props supply title/category/price/rating/reviewCount/images with sensible keyboard-accessible button labels and defaults. Pointer swipe threshold 40px selects previous/next; dots/arrows select directly. Autoplay advances every 1.6s only while hovered. Add to Cart changes to Added and bounces icon for 400ms, then resets; no cart persistence. Pointer tilt is mouse-only; images lazy-loaded.
- **Props, defaults and variants:** Optional `className`, `title` default Mechanical Keyboard, `category` Accessories, `$149.99`, rating 4.5, 324 reviews, two Unsplash images. Empty `images` yields no images and modulo-by-zero index math; unusual ratings/review counts are not validated; `setTimeout` for Added is not cleared on unmount.
- **Dependencies:** React hooks; lucide ChevronLeft/Right/ShoppingCart/Star; local cn; Tailwind/theme; external Unsplash image URLs.
- **Limits and Flozio fit:** Autoplay begins on hover and can be disorienting; no pause control/focus behavior/reduced-motion; arrows are pointer-hover-only and may not be revealed for keyboard users, although dots/buttons are focusable; cart action is cosmetic. Flozio fit: strong product-card/gallery interaction after adding reduced-motion/pause, reliable carousel keyboard support and wiring cart action.
- **Source evidence:** components/mvpblocks/cards/product/product-card-carrossel.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## product-card-discount (registry:block)

- **Appearance and motion:** Full-bleed 520px product photo with darkening gradient, pulsing rose percent-off badge, fixed Sale badge and bottom-aligned category/title/discounted and crossed-out price/savings, followed by a button that rises and becomes fully opaque on hover/focus. Product image zooms 110% over 700ms on hover.
- **Interaction and state:** Shop Now button toggles to Added with a cart-icon pop/tilt for 400ms; no actual cart action. No timeout cleanup on unmount.
- **Props, defaults and variants:** Optional className, title/category, originalPrice/discountedPrice/discountPercent, image; defaults Running Shoes/Footwear/$189.99/$132.99/31% and Unsplash image. Discount percent and calculated rounded savings are independent of supplied prices.
- **Dependencies:** React useState; local cn; lucide ShoppingCart; Tailwind; external Unsplash image.
- **Limits and Flozio fit:** Fake cart state; no verification that discountPercent matches actual prices, and Save amount rounds to whole dollars. Fixed 520px height can crop/use too much mobile viewport; pulsing discount can be unnecessary motion. Flozio fit: commerce sale-card presentation after validating derived discount, connecting purchase action and adapting height.
- **Source evidence:** components/mvpblocks/cards/product/product-card-discount.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## product-card-horinzontal (registry:block)

- **Appearance and motion:** Responsive horizontal product card: image left and compact product details/right-side purchase row; one-column image-above-details on mobile, image becomes 11rem at sm and 13rem at md. Image zooms subtly on hover; green stock dot ping, low-stock pill and five-star row signal availability/rating.
- **Interaction and state:** Optional quantity controls increment/decrement state (minimum 1; capped at stockCount); quantity affects displayed subtotal only when showQuantity is true. Add to Cart shows Added for 400ms but does not add anything. No unmount cleanup for timer. Out-of-stock hides stock labels but does not disable cart action.
- **Props, defaults and variants:** Props: className, showQuantity=false, title/category/description, price, rating/reviewCount, inStock=true, stockCount=6, image. Quantity state starts at 1. Rating only fills whole stars; quantity cap can be below initial 1 if stockCount=0.
- **Dependencies:** React useState; local cn; lucide Minus/Plus/ShoppingCart/Star; Tailwind/theme; external Unsplash image.
- **Limits and Flozio fit:** Cart action cosmetic, no error/loading model; no accessible quantity value announcement; inStock=false still purchase-enabled. `max-w-dvh` is an unusual width cap tied to viewport height. Flozio fit: compact line-item product card; wire stock/cart state and validate stock/rating values before use.
- **Source evidence:** components/mvpblocks/cards/product/product-card-horinzontal.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## product-card-minimal (registry:block)

- **Appearance and motion:** Clean image-first card with 16rem photo, optional New pill, hover-only circular wishlist heart, category/price row, title and full-width cart button. Card lifts 4px and gains shadow; image zooms to 105%. Image opacity waits for load while a muted pulse placeholder shows.
- **Interaction and state:** Wishlist toggles filled red heart; cart button changes to Added and animates icon for 400ms, but action is cosmetic. Image load sets ready state; error has no recovery. Cart timeout is not cleaned on unmount.
- **Props, defaults and variants:** Props: className, title/category/price/image/isNew; defaults Wireless Headphones, Audio, $79.99, remote Unsplash, new=true. Wishlist starts false; image-loaded starts false.
- **Dependencies:** React useState; local cn; lucide Heart/ShoppingCart; Tailwind/theme; lazy external Unsplash image.
- **Limits and Flozio fit:** Wishlist visibility depends on hover and has no focus-visible opacity override, so keyboard-focused control may remain visually hidden; no cart integration, status announcement or image error handling. Flozio fit: good product tile structure after making wishlist visible on focus, connecting actions, and adding loading failure handling.
- **Source evidence:** components/mvpblocks/cards/product/product-card-minimal.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## product-card-modern (registry:block)

- **Appearance and motion:** Richer product tile with 18rem photo, soft image overlay on hover, always visible favorite control, category/title/two-line description, five animated rating stars, current/crossed previous price and discount percent, plus wide cart CTA. Card lifts slightly and image zooms 105%; each star scales on parent hover with 40ms stagger.
- **Interaction and state:** Wishlist button toggles red filled heart; Add to Cart shows Added and cart icon pops for 400ms without mutating a cart. Timeout not cleaned on unmount.
- **Props, defaults and variants:** Props: className, title/category/description, price, previousPrice, image, rating, reviewCount, discount. Defaults Running Shoes/Footwear, $89.99 vs $129.99, rating 4/128 reviews/31%; discount is independent from price arithmetic. Stars use integer `star <= rating`, no half-star rendering.
- **Dependencies:** React useState; local cn; lucide Heart/ShoppingCart/Star; Tailwind/theme; lazy external Unsplash image.
- **Limits and Flozio fit:** Static/fictitious rating, price and discount; independent discount can contradict actual prices; fake cart. Favorite and cart controls do have labels/focus treatment; no reduced-motion. Flozio fit: polished product-card hierarchy after deriving/validating discount, using real data and connecting cart/favorite persistence.
- **Source evidence:** components/mvpblocks/cards/product/product-card-modern.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## product-card-premium (registry:block)

- **Appearance and motion:** Editorial luxury-watch card with restrained white/zinc surface, square corners, serif heading, fine uppercase tracking, slow 1.04 image zoom, thin underline widening on hover, and optional limited-edition badge. Reference number fades/slides into bottom of photo on mouse hover; border/shadow transition takes 700ms.
- **Interaction and state:** Mouse enter/leave state reveals reference number; Discover button has hover gap/icon movement but no click action. On touch/keyboard, reference is never made visible by this state.
- **Props, defaults and variants:** Props: className/title/reference/category/description/price/image/isPremium; defaults Heritage Chronograph, Ref 5172G-001, luxury watch description, $1,250, isPremium=true. Reference and badge content are fixed unless overridden.
- **Dependencies:** React useState; local cn; lucide ArrowUpRight; Tailwind; lazy external Unsplash image.
- **Limits and Flozio fit:** Fictional luxury specifications (Swiss automatic, sapphire, 100m) are product claims and cannot be reused as truth; Discover is inert, reference only appears via hover and no focus equivalent. Flozio fit: strong high-end editorial product treatment after replacing specs with verified facts and making details discoverable/actionable for all inputs.
- **Source evidence:** components/mvpblocks/cards/product/product-card-premium.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## progress-download-btn (registry:block)

- **Appearance and motion:** Wide 14rem rounded button with rose/pink/purple gradient, white download icon and label; after activation a narrow luminous white bar grows along the bottom while text reports percent; completion turns button green and swaps to check/Completed.
- **Interaction and state:** Click starts fake four-second timer updated every 100ms (increments by 2.5 percentage points); active/done blocks further clicks. On completion interval clears and terminal done state persists. No real download, reset, cancellation, timer cleanup on unmount, or progress aria/status; `animate-spin-slow` class is not defined in source/global CSS search, so claimed icon rotation is missing unless consumer supplies it.
- **Props, defaults and variants:** No props; 4s hardcoded duration, 100ms timer, terminal once-only state.
- **Dependencies:** React useState/setInterval; lucide Download/Check; Tailwind and undefined `animate-spin-slow` utility.
- **Limits and Flozio fit:** Fake progress misrepresents a download and cannot reset; interval leaks if unmounted; button lacks type=button and accessible progress semantics. Flozio fit: visual progress-button pattern only after connecting real transfer, cancel/retry/reset paths and progress announcements.
- **Source evidence:** components/mvpblocks/basics/buttons/progress-download-btn.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pulsating-loader (registry:block)

- **Appearance and motion:** Three 12px red circles in a centered horizontal row, each scaling 1→1.5→1 and fading 0.5→1→0.5 over one second with delays 0, 0.3 and 0.6 seconds for a rolling pulse.
- **Interaction and state:** Infinite Framer Motion loops; no interaction or state.
- **Props, defaults and variants:** No props; fixed red color, size, cadence and spacing.
- **Dependencies:** React; framer-motion.
- **Limits and Flozio fit:** No accessible loading text/role, reduced-motion handling, configurable color/size or pause. Flozio fit: compact pending indicator when accompanied by a semantic status label and reduced-motion behavior.
- **Source evidence:** components/mvpblocks/basics/loaders/pulsating-loader.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## quick-actions (registry:block)

- **Appearance and motion:** Admin dashboard panel with four stacked full-width outline buttons for Add New User, View Analytics, Export Data, System Settings; each has a colored icon, action label and right-aligned Ctrl shortcut. Motion wraps each button with slight scale 1.02 on hover/0.98 on press.
- **Interaction and state:** Props require onAddUser and onExport callbacks. Those two actions call the supplied callbacks; Analytics and Settings only console.log. Displayed keyboard shortcuts have no key listeners and do not activate anything.
- **Props, defaults and variants:** Required `onAddUser:()=>void`, `onExport:()=>void`; four action definitions fixed. `memo` wraps panel.
- **Dependencies:** React memo; framer-motion; local shadcn Button; lucide icons; Tailwind.
- **Limits and Flozio fit:** Dynamic interpolated Tailwind classes such as `hover:bg-${color}-500/10` and `text-${color}-500` may not be generated by Tailwind scanner; shortcut labels are false affordances; two actions are stubs. Flozio fit: useful compact action list after static safelisting/colors and wiring every action/shortcut.
- **Source evidence:** components/mvpblocks/dashboards/admin-dashboard-1/ui/quick-actions.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## recent-activity (registry:block)

- **Appearance and motion:** Compact admin panel listing four activities with colored icon tiles, action, account/user, and relative time. Each row fades in while rising 10px, staggered 0.1s; row background changes on hover.
- **Interaction and state:** No interactions; hover is visual only. Data is a fixed module-level array.
- **Props, defaults and variants:** No props; four hardcoded sample events and times, memoized component.
- **Dependencies:** React memo; framer-motion; lucide icons; Tailwind/theme.
- **Limits and Flozio fit:** Names, events and relative timestamps are fabricated/stale; no live activity source, empty/loading state or reduced-motion handling. Flozio fit: good audit-feed hierarchy after loading real event data and deriving timestamps.
- **Source evidence:** components/mvpblocks/dashboards/admin-dashboard-1/ui/recent-activity.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## recent-transactions (registry:block)

- **Appearance and motion:** Finance dashboard card with title/subtitle, Add New button and ten vertically scrollable transaction rows. Each row shows direction icon/color, description, merchant/date, signed amount, category badge, and vertical-ellipsis control; at md, merchant/date and amount/category align horizontally.
- **Interaction and state:** Entire table is static. Add New and per-row ellipsis have no handlers; ellipsis button has no accessible name. Scroll area maxes at 25rem.
- **Props, defaults and variants:** No props; ten hardcoded January 2024 transactions, mixed incomes/expenses and sample merchants. Categories, dates and sums are not derived.
- **Dependencies:** React; local shadcn Card/Badge/Button; lucide icons; Tailwind/theme.
- **Limits and Flozio fit:** Stale fabricated financial records, inactive controls and unlabeled overflow buttons; no sorting, pagination, actual data, loading or empty states. Flozio fit: responsive transaction feed pattern after connecting real, authorized data and actionable/accessible controls.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/ui/recent-transactions.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## retro-card (registry:block)

- **Appearance and motion:** Neo-brutalist editorial article card: heavy 4px black (white in dark mode) border, offset solid 8px shadow that grows to 12px on hover, red date/category tags, uppercase black headline, red left rule on summary and author/role. Fixed max-width 24rem.
- **Interaction and state:** No state; all category/headline/author anchors point to `#`. Hover changes card shadow and category background; headline hover class is malformed `hover:text-red-5-0` and will not set intended color.
- **Props, defaults and variants:** No props; fixed date May 12 2024, Design System tag, article/author copy; no image.
- **Dependencies:** React; Tailwind dark mode.
- **Limits and Flozio fit:** Placeholder article and links; malformed hover utility; overlay headline anchor has absolutely positioned span. Flozio fit: strong neo-brutalist editorial teaser style after correcting link targets/color utility and replacing demo article facts.
- **Source evidence:** components/mvpblocks/cards/basic/retro-card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## revenue-chart (registry:block)

- **Appearance and motion:** Admin revenue panel with six Jan–Jun columns scaled to a 180px maximum, colored per month, animating from zero height over one second with 0.1s stagger. Hovering a bar reveals revenue and growth tooltip; below is a three-column summary, header with chart icon and period button.
- **Interaction and state:** Chart is static module-level data. Period button does not change data; bars only expose tooltip on hover, no keyboard/focus alternative. No filtering or refresh.
- **Props, defaults and variants:** No props; values 4k,3k,5k,4.5k,6k,5.5k, with per-month growth; summary claims $27K total, +18%, $4.5K average, while the six values actually sum $28K. Memoized.
- **Dependencies:** React memo; framer-motion; local shadcn Button; lucide icons; Tailwind.
- **Limits and Flozio fit:** Sample metrics contradict total; period control inert; hover-only tooltip and decorative cursor; no semantic chart summary, axes/units context or reduced-motion. Flozio fit: simple bar-chart layout if real metric/date range and accessible values are supplied.
- **Source evidence:** components/mvpblocks/dashboards/admin-dashboard-1/ui/revenue-chart.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## ripple-loader (registry:block)

- **Appearance and motion:** Seven red vertical bars centered in a row pulse in a traveling wave: each scales vertically 0.5→1.5→0.5, compresses horizontally to 0.8, and shifts up 15%, one-second infinite cycle with 0.1s stagger.
- **Interaction and state:** Infinite Framer Motion animation; no interaction/state.
- **Props, defaults and variants:** No props; fixed seven bars, red, 8x32px, 1s duration and stagger.
- **Dependencies:** React; framer-motion.
- **Limits and Flozio fit:** No semantic loading/status label, reduced-motion override, configurable color/size or stop condition. Flozio fit: small wait indicator with accessible status and motion preference support.
- **Source evidence:** components/mvpblocks/basics/loaders/ripple-loader.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## savings-goals (registry:block)

- **Appearance and motion:** Scrollable finance card with three goal rows (Emergency Fund, New Car, Vacation): emoji icon, target/current savings, percentage, green progress bar, localized due date, and urgency pill colored red/yellow/green by months remaining. Each goal sits in a subtle gradient bordered panel; height capped at 30rem.
- **Interaction and state:** Data is static. Date labels format deadlines in en-GB once on mount; months remaining is calculated relative to current time at render and thresholds set the pill color. Add Goal button is inert. Progress computes current/target percentage.
- **Props, defaults and variants:** No props; fixed goals, dates/amounts/colors/emojis; 3 goals, percent-derived; date state initialized empty then filled post-mount.
- **Dependencies:** React useState/useEffect; local shadcn Card/Progress/Button; lucide Target/Calendar/Plus; Tailwind/theme.
- **Limits and Flozio fit:** Fictional sensitive financial data and stale deadlines (two 2025 dates are already past in current source context); no add/edit actions, current amount validation or explicit overdue label; due date causes brief blank hydration phase. Flozio fit: goal progress hierarchy after connecting actual data, handling past deadlines distinctly and wiring goal management.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/ui/savings-goals.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## scrollbasedvelocity-demo (registry:block)

- **Appearance and motion:** Centered 4xl→7xl responsive white/foreground velocity-scroll text band reading “Welcome to Mvpblocks”; motion implementation is delegated to the previously reviewed VelocityScroll primitive.
- **Interaction and state:** No wrapper state/controls; scrolling changes velocity through the shared primitive’s scroll listener.
- **Props, defaults and variants:** No props; fixed text, default_velocity=5, local className; repeated-band/scroll behavior comes from shared primitive.
- **Dependencies:** Local `@/components/ui/scrollbasedvelocity` source-reviewed primitive; Tailwind.
- **Limits and Flozio fit:** Demo copy only; continuous/scroll-reactive motion can distract if used as page body. Flozio fit: large marquee accent with very short original brand text and a reduced-motion alternative.
- **Source evidence:** components/mvpblocks/text-animations/scrollbasedvelocity-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## scroll-reveal-characters (registry:block)

- **Appearance and motion:** Centered 400px-minimum demo heading; characters in “Character by Character” reveal individually as the heading passes through the viewport, with 20ms per-character stagger and up to 8px blur. Uses the shared ScrollRevealText primitive.
- **Interaction and state:** No wrapper controls; scroll progress determines reveal; accessibility/animation mechanics inherit from primitive.
- **Props, defaults and variants:** Fixed string, `revealType=characters`, `staggerDelay=.02`, `blurAmount=8`, offset `start 0.9` to `start 0.2`.
- **Dependencies:** Local source-reviewed `@/components/ui/scroll-reveal-text`; Tailwind.
- **Limits and Flozio fit:** Character reveal is for brief display copy; do not apply to essential instructions or long text. Flozio fit: concise headline reveal with primitive’s screen-reader text path and reduced-motion accommodations reviewed.
- **Source evidence:** components/mvpblocks/text-animations/scroll-reveal-characters.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## scroll-reveal-demo (registry:block)

- **Appearance and motion:** Centered 400px-minimum heading “Scroll to Reveal”; shared primitive gradually resolves it from blur (12px) across scroll progress between offsets start 0.9 and start 0.3.
- **Interaction and state:** No local state or controls; behavior inherited from `ScrollRevealText` scroll progress.
- **Props, defaults and variants:** No props exposed by wrapper; text, `revealType=blur`, 12px blur and offsets fixed.
- **Dependencies:** Local source-reviewed `@/components/ui/scroll-reveal-text`; Tailwind.
- **Limits and Flozio fit:** Generic demo phrase; ensure scroll affordance and visible text if essential. Flozio fit: restrained heading treatment, avoiding body/CTA copy.
- **Source evidence:** components/mvpblocks/text-animations/scroll-reveal-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## scroll-reveal-slide (registry:block)

- **Appearance and motion:** Centered 400px-minimum heading “Slide Into View”; shared ScrollRevealText uses slide mode with 50px distance and scroll offsets start 0.9 to start 0.4.
- **Interaction and state:** No local interactions; page scroll progress drives reveal through primitive.
- **Props, defaults and variants:** No exposed props; fixed string, slide reveal mode, 50px distance and offset range.
- **Dependencies:** Local source-reviewed `@/components/ui/scroll-reveal-text`; Tailwind.
- **Limits and Flozio fit:** Motion is tied to scroll and should remain nonessential; no wrapper option for distance/progress. Flozio fit: short headline only, with reduced-motion support from shared primitive.
- **Source evidence:** components/mvpblocks/text-animations/scroll-reveal-slide.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## shiny-text-demo (registry:block)

- **Appearance and motion:** Bright white metallic shine sweeps across large “Premium Quality” text on black rounded panel, with broad light band, blur/glow and sharp highlight from shared ShinyText primitive.
- **Interaction and state:** Loop trigger continuously sweeps; no wrapper interaction.
- **Props, defaults and variants:** Fixed white shine, 3s duration, 200px shimmer width, `trigger=loop`; component API details are in primitive review.
- **Dependencies:** Local source-reviewed `@/components/ui/shiny-text`; Tailwind.
- **Limits and Flozio fit:** Fixed phrase is generic demo copy; bright highlight is decorative and can compete with text. Loop ignores hover/focus; reduced-motion considerations are documented in primitive. Flozio fit: one short emphasis word/label on a dark surface, not an entire long heading.
- **Source evidence:** components/mvpblocks/text-animations/shiny-text-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## shiny-text-gradient (registry:block)

- **Appearance and motion:** Large “Apple Vision Pro” white text on black rounded panel with looped diagonal metallic sheen at 110°, duration 4s, 250px band. Actual shine layers/animation behavior are supplied by shared ShinyText primitive.
- **Interaction and state:** Continuous loop; no local user action.
- **Props, defaults and variants:** Fixed text, white shine, 4s loop, 250px width, 110-degree angle.
- **Dependencies:** Local source-reviewed `@/components/ui/shiny-text`; Tailwind.
- **Limits and Flozio fit:** Apple Vision Pro phrase references a third-party product and is only a visual demo. Looping highlight is unsuitable for dense copy; requires dark contrast. Flozio fit: transfer only the diagonal shine treatment to original short text on dark surface.
- **Source evidence:** components/mvpblocks/text-animations/shiny-text-gradient.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## shiny-text-hover (registry:block)

- **Appearance and motion:** Large gold “Hover for Shine” heading on black panel; shine is configured on hover with a 2s sweep and 180px band via shared ShinyText.
- **Interaction and state:** Hover is the trigger; wrapper adds cursor-pointer but no click action. Primitive does not provide a wrapper-level keyboard trigger.
- **Props, defaults and variants:** Fixed gold rgba(255,215,0,1), 2s duration, 180px width, `trigger=hover`.
- **Dependencies:** Local source-reviewed `@/components/ui/shiny-text`; Tailwind.
- **Limits and Flozio fit:** Pointer-only trigger and false cursor affordance; primitive lacks equivalent keyboard trigger per its source review. Flozio fit: use on an actual interactive/focusable control or switch to mount/loop with reduced-motion support.
- **Source evidence:** components/mvpblocks/text-animations/shiny-text-hover.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## shuffle-text-demo (registry:block)

- **Appearance and motion:** Centered large “Decode the Future” text starts as randomized glyphs and resolves left-to-right on mount, using 50ms scramble speed and 150ms reveal delay per shared ShuffleText implementation.
- **Interaction and state:** One-shot mount trigger; no wrapper interaction.
- **Props, defaults and variants:** Fixed phrase; scrambleSpeed=50, revealDelay=150, trigger=mount.
- **Dependencies:** Local source-reviewed `@/components/ui/shuffle-text`; Tailwind.
- **Limits and Flozio fit:** Decorative text is not suitable for essential content; no reduced-motion preference in primitive review. Flozio fit: very short eyebrow/hero phrase only, with stable readable content exposed to assistive technology.
- **Source evidence:** components/mvpblocks/text-animations/shuffle-text-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## shuffle-text-hover (registry:block)

- **Appearance and motion:** Large “Hover to Decode” text uses a hover-triggered random-glyph-to-readable sequence; 40ms scramble speed and 120ms reveal delay. Cursor indicates hover affordance.
- **Interaction and state:** Pointer hover triggers sequence through shared primitive; no click behavior or keyboard-equivalent trigger configured.
- **Props, defaults and variants:** Fixed text; speed 40ms, delay 120ms, `trigger=hover`.
- **Dependencies:** Local source-reviewed `@/components/ui/shuffle-text`; Tailwind.
- **Limits and Flozio fit:** Cursor suggests an action but there is none; pointer-only trigger and no reduced-motion support in primitive. Flozio fit: apply only to an actual focusable interactive label or use non-hover trigger.
- **Source evidence:** components/mvpblocks/text-animations/shuffle-text-hover.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## shuffle-text-inview (registry:block)

- **Appearance and motion:** Centered large “Scroll to Reveal” inside a 300px-minimum wrapper; shared ShuffleText scrambles and resolves when scroll trigger enters view.
- **Interaction and state:** Trigger is `scroll`; state/observer behavior inherited from shared primitive; wrapper has no interaction controls.
- **Props, defaults and variants:** Fixed phrase, scrambleSpeed=50, trigger=scroll; revealDelay left to primitive default.
- **Dependencies:** Local source-reviewed `@/components/ui/shuffle-text`; Tailwind.
- **Limits and Flozio fit:** Essential heading is delayed until scroll and has no reduced-motion option in primitive review; keep brief and provide accessible stable text. Flozio fit: short scroll-in accent only.
- **Source evidence:** components/mvpblocks/text-animations/shuffle-text-inview.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## signin-modal (registry:block)

- **Appearance and motion:** A shadcn Dialog opened by a secondary Sign in button; centered modal content has a small logo, Welcome back heading/description, labeled email/password fields, remember checkbox, forgot link, full-width submit-looking button, separator and Google option.
- **Interaction and state:** Modal trigger/open/close, focus and dismissal behavior come from shared Dialog primitive. `useId` generates per-instance field IDs. Form has no onSubmit and main Sign in button is `type=button`, so neither native form validation nor login submission runs; Google button and forgot link are not OAuth/reset flows.
- **Props, defaults and variants:** No props; email/password required input types; remember checkbox; fixed MVPBlocks logo/copy and personal email placeholder.
- **Dependencies:** React useId; local shadcn Dialog, Button, Checkbox, Input, Label; external postimg logo.
- **Limits and Flozio fit:** Login, OAuth and reset are inert; personal-email placeholder should be replaced; no autocomplete/name settings. Dialog semantics depend on shared primitive. Flozio fit: clean modal composition after linking actual auth/reset/OAuth and correct field autocomplete.
- **Source evidence:** components/mvpblocks/basics/modals/signin-modal.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## signup-modal (registry:block)

- **Appearance and motion:** Centered shadcn modal opened by Sign up button, with circular library logo, heading/copy, labeled full-name/email/password fields, full-width signup button, Google option and terms sentence/link.
- **Interaction and state:** `useId` creates unique field labels; Dialog manages modal interaction. Form has no submit handler and action buttons are type=button/default, so no validation or signup runs; Google is inert; Terms points to `#`.
- **Props, defaults and variants:** No props; required text/email/password fields and fixed MVPBlocks copy/logo; no confirmation/password rules.
- **Dependencies:** React useId; local shadcn Dialog, Button, Input, Label; external postimg logo.
- **Limits and Flozio fit:** No actual account creation, validation/submission, OAuth, or working terms destination; a personal email appears as placeholder. Flozio fit: signup modal structure only after implementing secure auth, proper autocomplete/password guidance and real legal route.
- **Source evidence:** components/mvpblocks/basics/modals/signup-modal.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## simple-pricing (registry:block)

- **Appearance and motion:** Animated pricing section with a central heading/description, rounded monthly/yearly segmented tabs, three equal cards (Hobby, featured Pro, Enterprise), icon/title/copy/price/features and CTA. Radial glows, a pulsing Pricing Plans badge, heading/card entrance fades, slight card hover lift, and NumberFlow price interpolation; responsive cards stack to three columns at md.
- **Interaction and state:** Tab frequency state changes numeric prices and labels; cards enter with staggered delay. CTAs are plain buttons without action. Entire section returns null until mounted, producing a blank server/static render then rendering on client.
- **Props, defaults and variants:** No props; monthly/yearly default monthly; Hobby Free, Pro $90/$75, Enterprise contact; static five-feature lists. Annual badge says 20% off although $90→$75 is 16.7%; displays `$75/month, billed yearly`.
- **Dependencies:** React state/effect; Framer Motion; @number-flow/react; local shadcn Tabs/Badge/Button/Card/cn; lucide icons; Tailwind.
- **Limits and Flozio fit:** Enterprise feature copy is intentionally jokey/unprofessional (“DDOS our API”, “sit on your desk”); pricing values and plan claims are sample; 20% discount is mathematically inconsistent; CTA buttons inert; client-only render harms SSR/SEO. Flozio fit: good pricing toggle/card hierarchy after truthful copy, correct arithmetic, working CTAs and removing unnecessary mount gate.
- **Source evidence:** components/mvpblocks/mainsections/pricing/simple-pricing.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## skeleton-card-one (registry:block)

- **Appearance and motion:** Product-card loading placeholder: fixed 10rem image block, two title/rating bars, subtitle bar and configurable number of description lines, all gray pulse; image height grows at lg. Image placeholder region is aria-hidden; remaining visual bars are divs.
- **Interaction and state:** No state or interactions; caller controls placeholder geometry and can hide rating block.
- **Props, defaults and variants:** Props: descriptionLineCount=1, rating=true, className='', imageShimmerClassName='rounded'; line count feeds Array.from length.
- **Dependencies:** React; Tailwind animate-pulse and utility classes.
- **Limits and Flozio fit:** Fixed gray palette may not match themes; skeleton has no full-component aria-hidden, role=status or loading label; invalid line count not guarded. Flozio fit: generic product skeleton layout when paired with semantic loading state and theme-aware tokens.
- **Source evidence:** components/mvpblocks/shimmers/skeleton-card-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## skeleton-table-one (registry:block)

- **Appearance and motion:** Table shimmer with optional top toolbar placeholders and configurable 5x5 grid; horizontal overflow container, rounded/bordered rows, 40px row height and gray pulsing cell bars. Exports reusable ShimmerComponent, ErrorMessage, ShimmerTable and props interface.
- **Interaction and state:** Pure presentational skeleton. If columnWidthArray length mismatches columnCount, ShimmerTable replaces table body with validation error. Wrapper exposes showTableHeading/tableHeadings but never uses them or passes a header; showFilter/showColumnToggle only toggle decorative placeholders.
- **Props, defaults and variants:** Props: rowCount=5, columnCount=5, showTopBar=true, showFilter=true, showColumnToggle=true, bodyClassName='px-10', plus declared but unused showTableHeading/tableHeadings; columnWidthArray optional. Reusable ShimmerTable defaults 5x5.
- **Dependencies:** React; Tailwind animate-pulse; local utility components in same file.
- **Limits and Flozio fit:** No semantic status/table skeleton role; gray placeholders only; misleading filter/column control shapes are nonfunctional; unused heading props imply unsupported behavior. Flozio fit: basic table loading geometry after marking it as loading for assistive tech and removing unused API options.
- **Source evidence:** components/mvpblocks/shimmers/skeleton-table-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## skeleton-table-two (registry:block)

- **Appearance and motion:** Table loading layout with toolbar-like filter Input and Columns dropdown trigger, header row labels and pulsing body rows. Defaults to five fields Name/Email/Phone/Verified/Options with 5 width fractions; configurable headings/columns and topbar visibility.
- **Interaction and state:** Filter input has no value/onChange, and DropdownMenu has a trigger but no DropdownMenuContent/items, so neither control works; body rows are shimmer only. TableHeading reports errors for zero columns/width mismatch; ShimmerTable checks mismatched widths too.
- **Props, defaults and variants:** Props from SkeletonTableProps; defaults 5 rows/columns, topbar/filter/column toggle on, fixed five headings and widths. If `columnCount` changes but default width array remains, validation error appears.
- **Dependencies:** React; local shadcn Input/Button/DropdownMenu trigger; ShimmerTable/ErrorMessage from skeleton-table-one; Tailwind.
- **Limits and Flozio fit:** Controls are faux/inert; no aria loading status; heading border condition `idx !== headings.length` is true for every mapped index, adding left border to every heading. Flozio fit: realistic table loading shell if controls are disabled or implemented and column config validation is clearer.
- **Source evidence:** components/mvpblocks/shimmers/skeleton-table-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## sparkles-logo (registry:block)

- **Appearance and motion:** Dark full-screen logo cloud: centered white two-line endorsement-style headline, five fixed SVG brand wordmarks in a five-column row, then a large elliptical horizon with magenta edge glow and dense white particles visible through radial mask. SparklesCore drives particle field at density 300.
- **Interaction and state:** No wrapper state or user action; particle animation/rendering delegated to shared SparklesCore primitive. Logos/copy are static.
- **Props, defaults and variants:** No props; fixed title, five SVG logos, particle id `tsparticles`, density 300, dark backdrop.
- **Dependencies:** Local source-reviewed SparklesCore; inline SVG wordmarks; Tailwind mask/gradient utilities.
- **Limits and Flozio fit:** “Trusted by experts / Used by the leaders” and logos imply endorsements that must not be reused without permission/evidence. Fixed particle id may collide on multiple mounts; high density may be costly and motion lacks wrapper-level reduced-motion. Flozio fit: particle horizon mood only after replacing logos/proof with licensed and verified assets and checking particle cost/accessibility.
- **Source evidence:** components/mvpblocks/required/logo-cloud/sparkles-logo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## spiral-loader (registry:block)

- **Appearance and motion:** Eight 12px red dots arranged around a 20px radius inside a 4rem square; each scales 0→1→0 and fades over 1.5s, with evenly staggered 187.5ms delays to create a rotating/chasing pulse.
- **Interaction and state:** Infinite Framer Motion keyframe sequence; no controls/state.
- **Props, defaults and variants:** No props; fixed dot count/color/radius/duration/stagger.
- **Dependencies:** React; framer-motion.
- **Limits and Flozio fit:** No loading label/role, reduced-motion support, configurable size/color or stop condition. Flozio fit: compact decorative loader with accessible status and motion preference handling.
- **Source evidence:** components/mvpblocks/basics/loaders/spiral-loader.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## star-on-github (registry:block)

- **Appearance and motion:** Compact button with animated rainbow gradient border and blurred underglow, GitHub icon/label, fixed gold star and static 1.2k count; hover scales slightly and turns star yellow, focus ring and active press scale are styled.
- **Interaction and state:** Button has no onClick, href or GitHub target; displayed count is hardcoded and not live. `animate-rainbow` utility is required and may need consumer Tailwind configuration.
- **Props, defaults and variants:** No props; fixed Star on GitHub label and 1.2k count; button type=button.
- **Dependencies:** Local shadcn Button; lucide GithubIcon; inline star SVG; Tailwind/custom animate-rainbow utility.
- **Limits and Flozio fit:** False social proof and dead action; count must not be presented as real and button should link to actual repository or be removed. Flozio fit: animated repository CTA treatment only when destination and verified count are supplied.
- **Source evidence:** components/mvpblocks/basics/buttons/star-on-github.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## stats-cards (registry:block)

- **Appearance and motion:** Responsive four-card finance summary (one/two/four columns): Total Balance, Monthly Income, Expenses, Savings Rate; each uses a large static value, change badge, short period label and colored gradient icon tile. Hover scales each card to 105% over 500ms.
- **Interaction and state:** No state/data connection; values and changes are fixed. A `trend` field exists but is unused; all badges show TrendingUp even for negative Monthly Expenses (-3.1%).
- **Props, defaults and variants:** No props; four static values/changes/descriptions and fixed gradient colors; data is local.
- **Dependencies:** React; local shadcn Card/Badge; lucide icons; Tailwind/theme.
- **Limits and Flozio fit:** Fictional/stale financial values; trend direction not reflected by icon; hover motion excessive for a dense dashboard. Flozio fit: metric-card grid after deriving values from data and mapping trends accurately with accessible text.
- **Source evidence:** components/mvpblocks/dashboards/personal-finance-dashboard-1/ui/stats-cards.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## system-status (registry:block)

- **Appearance and motion:** Admin system-status panel with four rows (Server Online, Database Healthy, API Fast, Storage 85% Used), each paired with colored lucide icon and a horizontal progress meter. Rows fade/slide in by 20px with 0.1s stagger; meter fills from zero to supplied percent over one second.
- **Interaction and state:** No live polling or click handler despite cursor-pointer/hover row affordance; statuses/progress are fixed module constants.
- **Props, defaults and variants:** No props; fixed 100/95/98/85 percentages and status strings, memoized.
- **Dependencies:** React memo; framer-motion; lucide icons; Tailwind.
- **Limits and Flozio fit:** Fake uptime/health/latency claims; rows look actionable but do nothing; no accessible progress values/status semantics or reduced-motion. Flozio fit: useful operational status layout after connecting telemetry and exposing numeric accessible values.
- **Source evidence:** components/mvpblocks/dashboards/admin-dashboard-1/ui/system-status.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## target-cursor-demo (registry:block)

- **Appearance and motion:** A 400px-minimum demo area with heading and three varied cursor targets (shadcn Button, styled div, native button). Source-reviewed TargetCursor overlay renders a center dot and animated corner brackets that follow the pointer, expand to target bounds, rotate/spin and react to click; demo config uses 2s spin, hides browser cursor and enables parallax.
- **Interaction and state:** Behavior belongs to shared TargetCursor primitive; targets are marked `.cursor-target`. Interactive cursor is mouse-only and hides default cursor globally while active; the div target itself is not interactive, while button targets are.
- **Props, defaults and variants:** No props; fixed spinDuration=2, hideDefaultCursor=true, parallaxOn=true, three targets and fixed heading.
- **Dependencies:** Local `@/components/ui/target-cursor` (source reviewed; reads `window` during render, can fail SSR); local shadcn Button; Tailwind.
- **Limits and Flozio fit:** Source primitive has an SSR hazard and globally changes/restores body cursor; no keyboard equivalent or reduced-motion path; demo has no small-touch alternative. Flozio fit: desktop novelty only after fixing SSR and avoiding global cursor hiding; do not use to replace normal pointer affordances.
- **Source evidence:** components/mvpblocks/creative/target-cursor-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## team-1 (registry:block)

- **Appearance and motion:** Team section with centered title/subtitle, soft blurred primary orbs, and flexible fixed-width portrait cards. Each 420px card splits 200px image/220px copy with optional location, name/role/bio and icon-only social row; photo zooms to 105% and card fades to 75% on hover.
- **Interaction and state:** Props support custom title, subtitle, members and className; social links navigate to URLs in new tab. No filtering/state. Links have no aria-label, and hover lowers opacity of the whole card including text.
- **Props, defaults and variants:** `members` defaults to four fictional profiles; fields name/role/bio/imageUrl, optional location and typed socialLinks; each card fixed `w-96`/420px, so wrap adapts but not card width.
- **Dependencies:** React; Next Link; local cn; lucide social icons; Tailwind; external Unsplash portraits.
- **Limits and Flozio fit:** Fictional people/credentials and generic social-root destinations; icons lack accessible names; absolute glow elements live in a section without `relative` positioning, so they may anchor to an ancestor. Flozio fit: flexible people-card data model and portrait/copy structure after using real bios/links, adding labels and containing background effects.
- **Source evidence:** components/mvpblocks/mainsections/team/team-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## team-10 (registry:block)

- **Appearance and motion:** Support-team section with centered headline/copy, up to two CTA links, then horizontal strip of fixed 16rem portrait cards. Scroll-left/right buttons appear only when additional content exists; each button smoothly scrolls 80% of container width; scrollbar is hidden. Cards show 4:3 photo/name/role.
- **Interaction and state:** Tracks scroll position and viewport resize to show/hide labeled arrow controls. CTA items may supply href/icon/onClick; absent href defaults to `#`. Cards themselves are static.
- **Props, defaults and variants:** Props support title/subtitle/teamMembers/accentColor/secondaryColor/className/ctaButtons; default eight 3D avatar team entries. `backgroundColor` and `textColor` are declared in inherited type but unused; default CTA click targets are `#` and actions absent.
- **Dependencies:** React useState/useRef/useEffect; Next font? no; lucide Chevron/Phone; local cn; Tailwind; inline global hide-scrollbar CSS.
- **Limits and Flozio fit:** Fake 24/7 support claims and avatars; CTAs inert unless consumer supplies href or callback; callback-only CTA still uses anchor `#`; no focus-visible/accessibility behavior for card strip and no focus-scroll management. Flozio fit: horizontal team carousel pattern after honest copy, robust CTA semantics and touch/keyboard testing.
- **Source evidence:** components/mvpblocks/mainsections/team/team-10.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## team-2 (registry:block)

- **Appearance and motion:** Dark/light theme-compatible people section with radial primary glows, a centered gradient heading and responsive 1/2/3/4-column square portrait grid. Rows fade/rise into view once with 0.1s stagger by column index; photos zoom to 110%, overlay reveals round social icons on hover.
- **Interaction and state:** No data interactions; only social links activate and navigate to external URLs. Link icons are hover-only and have no accessible labels/focus-visible opacity state.
- **Props, defaults and variants:** Optional title/subtitle/members/className; eight fictional default people with name/role/image/socialLinks; all use same `https://i.pravatar.cc` endpoint with no per-person seed.
- **Dependencies:** React; framer-motion; Next Link; local cn; lucide social icons; Tailwind; remote avatar endpoint.
- **Limits and Flozio fit:** Default names/roles/social roots are placeholders; identical unseeded avatar URLs risk repeating the same image; hover-only icon links unavailable visually to keyboard. Flozio fit: clean responsive staff grid after stable licensed images and focus-visible labeled links.
- **Source evidence:** components/mvpblocks/mainsections/team/team-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## team-3 (registry:block)

- **Appearance and motion:** Four-column-on-desktop dark-indigo team section with eyebrow/headline and portrait cards (4:5 photos) whose bottom gradient overlay contains name, role and social icons. A `troubleMaker` member gets a top banner. Defaults use 3D avatars and placeholder `#` social links.
- **Interaction and state:** No state; social anchors use provided URLs but default values are all `#`; no external target or accessible labels.
- **Props, defaults and variants:** Props: title/headline/backgroundColor/teamMembers (declared required despite internal default) and default data of four fictional profiles with optional troubleMaker/socialMedia.
- **Dependencies:** React; Next Link; local cn; lucide Facebook/LinkedIn/Twitter; Tailwind; Freepik images.
- **Limits and Flozio fit:** Headline default is grammatically broken (“Partnered with most of the top people at each industry”); fake people/social links; troubleMaker badge is unexplained; icon links lack names. Flozio fit: dark portrait layout only after original copy, real data/links and accessible social controls.
- **Source evidence:** components/mvpblocks/mainsections/team/team-3.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## team-4 (registry:block)

- **Appearance and motion:** Elegant team section with serif headline (word “magic” italicized), subdued subtitle, department filter pills, then responsive one-to-four-column portrait grid. Photos are square; captions sit in overlapping white name/role panels.
- **Interaction and state:** Department pills update active filter; filters compare `department` lowercased or whether role contains department slug. Active state changes pill styling. No results message or aria-pressed state.
- **Props, defaults and variants:** Props include title/subtitle/teamMembers, background/text/secondary colors, className and departments; defaults eight fictional profiles and eight category labels. Component also defaults `teamMembers` although prop interface marks it required. `email`, bio, socialMedia, expertise are typed but unused.
- **Dependencies:** React useState; local cn; Tailwind; Freepik remote avatars.
- **Limits and Flozio fit:** Filter visibility is not announced; some filter slugs only work by department field and role substring; controls lack aria-pressed; default avatars/copy are fictional, and unused fields overstate API. Flozio fit: useful filterable directory if data model is simplified and filter/empty state made accessible.
- **Source evidence:** components/mvpblocks/mainsections/team/team-4.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## team-5 (registry:block)

- **Appearance and motion:** Editorial team grid with a large centered experience/values statement and four-column responsive rows of square photos followed by name and accent-color role; photo zooms 110% on hover. Poppins font gives rounded, friendly tone.
- **Interaction and state:** No state or social controls; image hover is visual only.
- **Props, defaults and variants:** Accepts teamMembers, defaults to first four of shared eight 3D avatar records; interface marks `teamMembers` required despite function default. No heading/brand customization props.
- **Dependencies:** React; next/font/google Poppins (Next build/font fetch/config); local cn; Tailwind; Freepik remote avatars.
- **Limits and Flozio fit:** Copy and 3D people are demo data; fixed statement cannot be customized; Poppins font dependency may require network/build integration. Flozio fit: minimal founder/team grid after adding truthful content and optional section copy.
- **Source evidence:** components/mvpblocks/mainsections/team/team-5.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## team-6 (registry:block)

- **Appearance and motion:** Creative dark team section with oversized low-opacity vertical “Meet”/“Team” words at edges, large heading and asymmetric image collage; cards have color-tinted gradient overlays and name/role labels on bottom. CSS grid gives the first four members a hand-set spanning mosaic, then additional cards occupy default grid cells; displays at most six.
- **Interaction and state:** No interaction/state; image and text are static.
- **Props, defaults and variants:** Props include title/subtitle/teamMembers, background/text/accent/secondary colors, gradientColor, verticalText, className; default eight profiles but renders only first six. `backgroundColor`/text/style are inline. Poppins loaded from next/font/google.
- **Dependencies:** React; next/font/google Poppins; local cn; Tailwind grid and dynamic gradient class; remote Freepik avatars.
- **Limits and Flozio fit:** On narrow viewports oversized vertical words can crowd the collage; mapping only first six silently hides further people; default props/copy are demo; dynamically composed gradient class may require safelisting. Flozio fit: art-directed team collage when only a small featured subset matters and mobile typography is adjusted.
- **Source evidence:** components/mvpblocks/mainsections/team/team-6.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## team-7 (registry:block)

- **Appearance and motion:** Dark team directory with customizable headline, subtitle and description; responsive portrait grid (1/2/4 columns) with per-member solid-color photo backplates, name, optional email and bio, and social icons below. Cabin Condensed typography and contrasting accent/secondary colors.
- **Interaction and state:** No local state; links activate when social URLs provided. Only facebook/instagram/twitter/website are mapped; declared LinkedIn/GitHub/Dribbble/email types return no icon. Icon-only links have no accessible labels.
- **Props, defaults and variants:** Props for title/subtitle/description/members, background/text/accent/secondary colors/className; defaults eight fictitious `@bukit.com` profiles, bios and `#` social destinations. Member backgroundColor optional.
- **Dependencies:** React; Next Link; next/font/google Cabin Condensed; local cn; lucide social icons; Tailwind; Freepik avatars.
- **Limits and Flozio fit:** Fake staff, emails and lorem ipsum bios; unsupported typed social platforms silently render nothing; links are unlabeled and placeholders; font requires build integration. Flozio fit: data-rich leadership cards if personal details are real/consented and link support/accessibility are corrected.
- **Source evidence:** components/mvpblocks/mainsections/team/team-7.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## team-8 (registry:block)

- **Appearance and motion:** BlockJoy-style “Who We Are” story split across two text columns, followed by up to four featured cards in first grid and remaining team in a second grid. First four get larger image/copy tiles, fourth is highlighted lime and rewritten as “Rambo” with a Michael Scott/Wayne Gretzky joke; cards show name/role and optional LinkedIn/GitHub icons.
- **Interaction and state:** No state; social icons navigate through supplied links. No filtering/other control.
- **Props, defaults and variants:** Props customize two title lines, two eyebrow fragments, two paragraphs and teamMembers; renders first four separately, then the rest; internal `id===4` special treatment is hardcoded. Default copy retains BlockJoy/Web3/VaaS product narrative and eight 3D avatar records.
- **Dependencies:** React; Next Link; local cn; lucide LinkedIn/GitHub; Tailwind; Freepik images.
- **Limits and Flozio fit:** Default story is BlockJoy-specific and claims product history; fourth-person Rambo joke/quote is arbitrary special-case data and should be generalized; default `teamMembers` interface required despite fallback; social links are `#` and unlabeled. Flozio fit: editorial origin-story plus team layout after replacing all brand-specific story and removing ID-based presentation logic.
- **Source evidence:** components/mvpblocks/mainsections/team/team-8.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## team-9 (registry:block)

- **Appearance and motion:** Four-person horizontal team showcase with fixed 16rem x 360px cards. The second card is expanded on initial render with richer color and a 3/5-height portrait plus up-to-three-line bio; inactive cards are darker with taller portraits and name/role only. Height proportions, color and content transition over 500ms.
- **Interaction and state:** Mouse enter selects the active member; no click, focus or keyboard equivalent. Only first four members render.
- **Props, defaults and variants:** Props include title/subtitle, teamMembers, background/text colors and className; default four records with `color`/`bio` optional; activeIndex starts at 1. `backgroundColor` default is empty string; card background uses member color only for active state.
- **Dependencies:** React useState; local cn; Tailwind; remote avatar/photo assets.
- **Limits and Flozio fit:** Hover-only expansion and fixed second-person default exclude keyboard/touch discovery; extra teamMembers silently omitted; card widths overflow on narrow viewport (no wrap/scroll wrapper). Flozio fit: interactive profile spotlight if keyboard/touch controls and responsive layout are added.
- **Source evidence:** components/mvpblocks/mainsections/team/team-9.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## technical-pricing (registry:block)

- **Appearance and motion:** Monospace black-and-white technical specification sheet on pale 20px grid: three outlined pricing cards, middle black recommended card scaled 105% at lg, dimension-line/bracket marks, configuration labels and all-caps features. Monthly/annual switch slides its thumb; prices transition as state updates. One global styled-jsx rule resets the entire document body margin, font and white background.
- **Interaction and state:** Toggle flips isAnnual; all three card prices and switch thumb update. CTA buttons have no action; no native selected state/`aria-pressed` on switch beyond aria-label.
- **Props, defaults and variants:** No props; annual is default and uses $15/$39/$159 vs monthly $19/$49/$199, all labeled /MONTH. Fixed 20% label is approximate (about 20–21%); fixed AI/token features, SLA, security and free-trial claims.
- **Dependencies:** React useState; styled-jsx global CSS; Tailwind; Font Awesome `<i>` rocket/bolt/building icons require a global Font Awesome stylesheet not imported here.
- **Limits and Flozio fit:** Global body styles leak from a reusable section and erase host typography/background; CTAs inert; unsubstantiated uptime/security/enterprise promises; Font Awesome dependency may be absent. Flozio fit: distinctive technical pricing-sheet art direction after scoping styles, replacing claims, and wiring plans.
- **Source evidence:** components/mvpblocks/mainsections/pricing/technical-pricing.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## testimonials-carousel (registry:block)

- **Appearance and motion:** Centered gradient title/subtitle with soft radial glow above a horizontally draggable Embla carousel. Each glassy quote card has large quotation mark, quote copy, portrait, name/handle/role; cards fade/scale in and nested quote/author elements stagger. Loop/center alignment and duplicated testimonial list provide continuous cycling.
- **Interaction and state:** Embla dragFree, loop true; setInterval advances next every `autoplaySpeed` (default 3000ms) and clears on effect cleanup. No hover/focus pause, user pause control or reduced-motion path.
- **Props, defaults and variants:** Props: testimonials list, title, subtitle, autoplaySpeed=3000, className; six hardcoded MVPBlocks endorsements; duplicate list doubles entries.
- **Dependencies:** React useEffect; embla-carousel-react; framer-motion; local cn/Avatar; lucide Quote; Tailwind; randomuser.me avatar URLs.
- **Limits and Flozio fit:** Testimonials and time-savings claims are demo endorsements; duplicate list repeats names in accessible content; constant autoplay can move while reading/focusing and has no pause; same unseeded pravatar endpoint reused in defaults. Flozio fit: social-proof carousel only with permissioned quotes, pause controls and accessible carousel semantics.
- **Source evidence:** components/mvpblocks/mainsections/testimonials/testimonials-carousel.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## testimonials-hanging-cards (registry:block)

- **Appearance and motion:** Large testimonial “Student Voices” section with ambient red/zinc glows, SVG parabolic wire, and four cards hanging from colored clips. Each 340–380px card has quote/highlight, photo, author and role; colors alternate white/red. Cards continuously travel horizontally and are assigned vertical position plus tangent rotation along a parabolic curve, creating a swinging hanging-note marquee.
- **Interaction and state:** Continuous requestAnimationFrame moves cards left at configurable pixels/sec and imperatively updates each transform; triple list duplication supports wrap; resize updates viewport center; RAF canceled on unmount. No pause on hover/focus/visibility and no reduced-motion handling.
- **Props, defaults and variants:** Props: title/subtitle/highlightSubtitle/badgeSymbol/testimonials/speed=80/className. Four default fake testimonials for a physical Libraria library; card width in physics hardcoded 450px while card rendered width is 340/380px; initial dimensions assume 1920 then update after mount.
- **Dependencies:** React refs/state/effects/memo; local cn; inline SVG; Tailwind; Unsplash avatars; direct browser `window`/performance/requestAnimationFrame.
- **Limits and Flozio fit:** Continuous main-thread animation updates every card with no accessibility/motion pause; fixed testimonial demo copy promises library offerings and fake endorsements; initial responsive geometry can shift after mount. Flozio fit: distinctive hanging motion for a few short proof cards only if static/reduced-motion fallback and user pause are added.
- **Source evidence:** components/mvpblocks/mainsections/testimonials/testimonials-hanging-cards.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## testimonials-marquee (registry:block)

- **Appearance and motion:** Vertical multi-column testimonial wall under an animated title/subtitle: ten quote cards with blue highlight spans, five blue stars, avatar, name and role; columns continuously scroll at varying speeds, with top/bottom fades and ambient blue glow. Four Marquee columns are formed from chunks of three; each inner card fades into view with randomized delay.
- **Interaction and state:** Movement inherits vertical/infinite behavior from source-reviewed Marquee primitive; no controls or pause in wrapper. Cards have `cursor-pointer` but no action.
- **Props, defaults and variants:** No props; ten fixed NexaUI testimonials including unsupported 47% and 28% growth claims; groups in threes; durations use defaults/60s/30s/70s by column.
- **Dependencies:** React; framer-motion; local cn and source-reviewed Marquee; lucide Star; Tailwind; randomuser.me portraits.
- **Limits and Flozio fit:** Fake endorsements, company names and numerical outcomes are presented as real; cursor creates false affordance; continuous marquees have no local pause and can make reading difficult. Flozio fit: visual testimonial wall after replacing all claims with consented verified quotes and adding pause/reduced-motion support.
- **Source evidence:** components/mvpblocks/mainsections/testimonials/testimonials-marquee.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## text-reveal-1 (registry:block)

- **Appearance and motion:** Large “Welcome to Mvpblocks!” line reveals from bottom, splitting into individual letter spans with the shared TextReveal primitive; text is primary-colored with foreground→rose gradient in dark mode and Geist typeface.
- **Interaction and state:** Scroll/in-view behavior, timing and per-span animation are provided by source-reviewed TextReveal primitive; no wrapper controls.
- **Props, defaults and variants:** Fixed phrase, `from=bottom`, `split=letter`; className sets 6xl/gradient and Geist; primitive timing defaults.
- **Dependencies:** Local source-reviewed `@/components/ui/text-reveal`; next/font/google Geist; local cn; Tailwind.
- **Limits and Flozio fit:** Library name is fixed demo copy; duplicate screen-reader text and visible spans may cause assistive repetition per primitive review; no reduced-motion. Flozio fit: short brand/header reveal only after ensuring one accessible text representation.
- **Source evidence:** components/mvpblocks/text-animations/text-reveal-1.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## text-reveal-2 (registry:block)

- **Appearance and motion:** Gradient blue-to-purple sentence appears word-by-word from above, with 3px blur, 0.2s start delay and 1.2s duration via TextReveal.
- **Interaction and state:** In-view/scroll trigger behavior inherited from shared TextReveal; no local interaction.
- **Props, defaults and variants:** Fixed phrase; `from=top`, `split=word`, `blur=3`, `delay=.2`, `duration=1.2`.
- **Dependencies:** Local source-reviewed `@/components/ui/text-reveal`; Tailwind.
- **Limits and Flozio fit:** “recent template we just launched” is placeholder copy; primitive has duplicate accessible text and no reduced-motion path. Flozio fit: brief decorative reveal, not lengthy or essential content.
- **Source evidence:** components/mvpblocks/text-animations/text-reveal-2.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## text-type-demo (registry:block)

- **Appearance and motion:** Centered typewriter heading in a 200px-minimum panel; cycles through “Text typing effect”, “for your websites”, and “Happy coding!” with a visible blinking pipe cursor. TextType primitive types/deletes phrases and animates cursor.
- **Interaction and state:** Shared TextType primitive handles type/delete phrase loop; wrapper has no controls.
- **Props, defaults and variants:** Fixed three-phrase array, typingSpeed=75ms, pauseDuration=1500ms, showCursor=true, cursor `|`; all other timing/loop settings default.
- **Dependencies:** Local source-reviewed `@/components/ui/text-type`; GSAP-based primitive; Tailwind.
- **Limits and Flozio fit:** Decorative cycling copy isn't stable and can be read repeatedly by screen readers; primitive has no reduced-motion and cursor tween cleanup issue. Flozio fit: short rotating tagline only if stable accessible text and reduced-motion fallback are supplied.
- **Source evidence:** components/mvpblocks/text-animations/text-type-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## toc-dialog (registry:block)

- **Appearance and motion:** Terms & Conditions outline button opens a scrollable Dialog: title bar, eight generic policy sections, bottom advisory until the reader reaches the end, Cancel and disabled/enabled I agree actions. Dialog details/focus mechanics come from the shared primitive.
- **Interaction and state:** Scroll computes ratio and enables agreement at ≥99%; Cancel/I agree close dialog via DialogClose. `hasReadToBottom` never resets on reopen. If content does not overflow, `0/0` yields NaN and agreement stays disabled; zero denominator is not handled.
- **Props, defaults and variants:** No props; fixed generic terms copy, 640px/80vh maximum, reader must scroll to bottom; no terms version or accept callback/state persistence.
- **Dependencies:** React useRef/useState; local shadcn Dialog/Button; Tailwind.
- **Limits and Flozio fit:** Generic sample terms are not legal copy; I agree only closes modal and does not record consent; scroll ratio can fail when no overflow; read state persists across reopen and no accepted version/timestamp. Flozio fit: modal/scroll-gate pattern only after legal review, overflow-safe logic and durable consent callback.
- **Source evidence:** components/mvpblocks/basics/modals/toc-dialog.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## trading (registry:block)

- **Appearance and motion:** Dark product hero with staggered opacity/rise entrance, small crypto-trading eyebrow, two-line animated text-generation headline, muted supporting copy, two pill-style CTAs and a wide dashboard screenshot framed by two counter-phased animated border beams (6s, second delayed 3s). Layout is centered max-width 6xl, text left aligned.
- **Interaction and state:** No local state; both CTA Buttons are inert. TextGenerateEffect animates each phrase; BorderBeam primitives trace two colored beams around screenshot.
- **Props, defaults and variants:** No props; fixed crypto security/analytics claims, image URL and CTA labels; beam size 400/duration 6s, second delay 3s.
- **Dependencies:** Framer Motion; local Button; lucide ArrowRight/Command; source-reviewed TextGenerateEffect and BorderBeam primitives; remote postimg dashboard screenshot; Tailwind.
- **Limits and Flozio fit:** Crypto claims (real-time analytics, institutional security) and trading dashboard are fictional and high-risk if treated as actual product; CTAs inert; screenshot alt labels demo; no reduced-motion. Flozio fit: strong high-contrast product hero staging after replacing finance-specific demo claims/art and linking valid actions.
- **Source evidence:** components/mvpblocks/mainsections/hero/trading.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## twittercard (registry:block)

- **Appearance and motion:** Wide glassy social-post card with author/avatar/verified badge/handle, multi-line post, timestamp, nested reply and gradient dark/light surfaces. Entire card is a link to X profile; hover adds inner sheen.
- **Interaction and state:** Outer Next Link navigates to fixed X profile in new tab; nested X icon button has no action and is invalid nested interactive content inside anchor. Author/handle styles imply separate links but are spans.
- **Props, defaults and variants:** Props define author/handle/image/content array/verified/timestamp/reply, with defaults for MVPBlocks and shadcn, fixed March 2025 post; card has `min-w-[400px]` and at md 500px.
- **Dependencies:** Next Link; React; local cn; lucide VerifiedIcon; remote Twitter/X avatar images; Tailwind.
- **Limits and Flozio fit:** Default post and reply are fabricated endorsements; click target is hardcoded rather than derived from authorHandle; nested button inside anchor invalid; min-width overflows narrow mobile; no social actions or external rel=noopener. Flozio fit: embedded post look only with real source/permission, safe link semantics and responsive width.
- **Source evidence:** components/mvpblocks/cards/twitter/twittercard.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## typewriter-demo (registry:block)

- **Appearance and motion:** Centered 6xl bold “Hello World!” reveals through the shared TextGenerateEffect, which animates character visibility from start to end; no cursor or additional layout.
- **Interaction and state:** One-shot mount reveal delegated to primitive; no wrapper controls.
- **Props, defaults and variants:** No props; fixed phrase and text size/class; primitive defaults for delay/blur are inherited.
- **Dependencies:** Local source-reviewed `@/components/ui/typewriter`; Framer Motion; Tailwind.
- **Limits and Flozio fit:** Generic demo string; primitive has no reduced-motion/accessibility live text support. Flozio fit: short decorative heading reveal only.
- **Source evidence:** components/mvpblocks/text-animations/typewriter-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## users-table (registry:block)

- **Appearance and motion:** Admin panel titled Recent Users with static +12% indicator and Add User callback button, then three responsive user rows containing portrait/status dot, role pill, email/location, localized join date and overflow icon. Rows fade/rise in with 50ms stagger; row background changes on hover.
- **Interaction and state:** Required `onAddUser` callback works; MoreHorizontal button has no handler/accessible label. Status only appears as colored dot, not text.
- **Props, defaults and variants:** Required `onAddUser:()=>void`; three fixed users, roles/status/dates/contact/location, same unseeded pravatar image URL; memoized.
- **Dependencies:** React memo; framer-motion; local shadcn Button; lucide icons; remote i.pravatar.cc.
- **Limits and Flozio fit:** Fake user records and +12%; contact info should not be mistaken for user data; same avatar URL may show identical portrait; status is not text-accessible; date output locale varies. Flozio fit: clean responsive user-list hierarchy after using live authorized records, named actions and explicit status text.
- **Source evidence:** components/mvpblocks/dashboards/admin-dashboard-1/ui/users-table.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## v0-chat (registry:block)

- **Appearance and motion:** Vercel v0-style prompt composer: centered headline, flexible 60–200px textarea in rounded bordered panel, Attach/Project buttons and send arrow; below are four full-width mobile or horizontal tablet action chips for screenshot, Figma, project upload and landing page.
- **Interaction and state:** Textarea auto-resizes; Enter without Shift prevents newline and clears nonblank input, Shift+Enter stays newline. It does not send/store prompt. Send icon, Attach, Project and quick action chips have no handlers; send button stays inert.
- **Props, defaults and variants:** No props; state is local string; prompt placeholder fixed; auto-resize min 60/max 200. `adjustHeight(true)` resets after Enter.
- **Dependencies:** React state; local shadcn Textarea/Button; source-reviewed useAutoResizeTextarea hook; lucide icons; Tailwind.
- **Limits and Flozio fit:** Looks like a functioning AI builder but discards input on Enter and implements no send/upload/project selection; buttons are misleading. Flozio fit: strong AI composer visual shell after wiring each action and preserving/sending prompt correctly.
- **Source evidence:** components/mvpblocks/chatbot-ui/v0-chat.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## variable-proximity-demo (registry:block)

- **Appearance and motion:** Centered responsive 4xl/6xl “Hover over me!” line; each glyph’s Roboto Flex weight and optical size vary with pointer distance, using linear falloff over a 100px radius from weight 400/opsz9 to 900/opsz40. Shared VariableProximityText owns glyph animation.
- **Interaction and state:** Pointer proximity maps per-letter variable-font axes in source-reviewed primitive; wrapper provides its container ref. No keyboard trigger.
- **Props, defaults and variants:** Fixed label/settings; radius 100, linear; font axis range 400/9 to 900/40; loads Roboto Flex via inline Google stylesheet link.
- **Dependencies:** Local source-reviewed VariableProximityText; React useRef; remote Google Fonts Roboto Flex; Tailwind.
- **Limits and Flozio fit:** Requires a loaded variable font with wght/opsz axes; inline link duplicates per instance; primitive keeps RAF/listeners active offscreen and lacks reduced-motion/keyboard equivalent. Flozio fit: tasteful pointer-responsive short display phrase if font axes and touch fallback are available.
- **Source evidence:** components/mvpblocks/text-animations/variable-proximity-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## variable-proximity-exponential (registry:block)

- **Appearance and motion:** Centered large text “Exponential Falloff” with stronger Roboto Flex weight/optical-size range (200/9→900/40), 120px proximity radius and exponential response curve; same shared per-glyph effect as demo.
- **Interaction and state:** Pointer proximity updates font axes through primitive; no wrapper state/keyboard activation.
- **Props, defaults and variants:** Fixed text, radius 120, `falloff=exponential`, axis endpoints; inline Google Fonts link.
- **Dependencies:** Local source-reviewed VariableProximityText; React useRef; Roboto Flex Google Fonts; Tailwind.
- **Limits and Flozio fit:** Same primitive costs/constraints: loaded variable font required, continuous listeners/RAF, no reduced motion or keyboard alternative; inline external stylesheet repeated. Flozio fit: compare exponential feel against linear for a very short display label only.
- **Source evidence:** components/mvpblocks/text-animations/variable-proximity-exponential.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## variable-proximity-gaussian (registry:block)

- **Appearance and motion:** Centered “Smooth Gaussian Falloff” display text with 150px cursor influence, Roboto Flex weight/optical size 300/9→1000/40 and Gaussian falloff, through shared VariableProximityText.
- **Interaction and state:** Pointer distance modulates each letter; no wrapper controls or keyboard path.
- **Props, defaults and variants:** Fixed phrase/settings; radius 150; gaussian; inline Google Fonts link.
- **Dependencies:** Local source-reviewed VariableProximityText; React useRef; Roboto Flex Google Fonts; Tailwind.
- **Limits and Flozio fit:** Large 150px response zone and weight swing can look exaggerated; requires variable font, keeps primitive RAF/listeners active, no reduced-motion/touch equivalent. Flozio fit: expressive heading treatment only where pointer effects improve rather than impede reading.
- **Source evidence:** components/mvpblocks/text-animations/variable-proximity-gaussian.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## waitlist (registry:block)

- **Appearance and motion:** Centered animated waitlist hero with ambient Spotlight and 100 particles, rotating-logo badge, large gradient heading, copy, three glass stat tiles, email field/gradient submit button, conditional thank-you message, and overlapping avatar social proof. Entrance elements stagger; tiny arrow oscillates; stars pulse; cursor/focus hover affordances.
- **Interaction and state:** Email input has native required/email validation; submit waits one second then always sets submitted=true; no request/network/storage, error never populated. Theme switches particle color based on resolvedTheme. Thank-you block is not an action despite cursor-pointer.
- **Props, defaults and variants:** No props; email/submission/error/theme color state local; particle quantity100/ease80; hardcoded “100+ Components”, BSD-3-Clause, 100+ joined and sample GitHub avatars. Uses inline global float keyframes though no element is assigned float class in component.
- **Dependencies:** React state/effects; Framer Motion/AnimatePresence; next-themes; next/font/google Bricolage Grotesque; source-reviewed Particles/Spotlight; local cn; lucide; external avatars/logo; Tailwind/glass CSS classes.
- **Limits and Flozio fit:** Signup is simulated and discards email; “100+ already joined”, quality, license and component counts are marketing claims not verified product facts; avatar/brand proof is demo; no reduced-motion. Flozio fit: high-impact waitlist composition only after real backend, privacy/consent, truthful proof and reduced-motion support.
- **Source evidence:** components/mvpblocks/pages/waitlist.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## wave-text-demo (registry:block)

- **Appearance and motion:** Large centered “Ride the Wave” heading with independent letters traveling in a continuous sine-like vertical wave, 15px amplitude, 0.4 frequency, 2s speed, using shared WaveText.
- **Interaction and state:** Trigger continuous loop; wrapper exposes no controls.
- **Props, defaults and variants:** Fixed text; amplitude15/frequency.4/speed2/trigger continuous, primitive direction default both.
- **Dependencies:** Local source-reviewed WaveText; Framer Motion; Tailwind.
- **Limits and Flozio fit:** Infinite motion with no reduced-motion preference; primitive animates each glyph and has no keyboard/accessibility alternate. Flozio fit: short playful heading accent sparingly.
- **Source evidence:** components/mvpblocks/text-animations/wave-text-demo.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## wave-text-hover (registry:block)

- **Appearance and motion:** Large “Hover to Wave” text: glyphs move with 25px amplitude, 0.5 frequency, 1.5s cycles and both-direction wave while pointer is over shared WaveText; cursor marks heading as interactive.
- **Interaction and state:** Mouse hover starts animation; leaving stops it; no keyboard focus equivalent and no click action.
- **Props, defaults and variants:** Fixed phrase; amplitude25/frequency.5/speed1.5/trigger hover/direction both.
- **Dependencies:** Local source-reviewed WaveText; Framer Motion; Tailwind.
- **Limits and Flozio fit:** Pointer-only trigger plus false cursor affordance; no reduced motion. Flozio fit: apply only to an actual focusable interactive label or use continuous/in-view behavior without cursor confusion.
- **Source evidence:** components/mvpblocks/text-animations/wave-text-hover.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## wave-text-subtle (registry:block)

- **Appearance and motion:** Large centered “Gentle Motion” text with low-amplitude (8px), low-frequency (.2), 3s upward-only continuous glyph wave from shared WaveText.
- **Interaction and state:** Infinite continuous animation; no interaction.
- **Props, defaults and variants:** Fixed phrase, amplitude8/frequency.2/speed3/trigger continuous/direction up.
- **Dependencies:** Local source-reviewed WaveText; Framer Motion; Tailwind.
- **Limits and Flozio fit:** Despite gentle sizing, repeats indefinitely and has no motion preference; short heading only. Flozio fit: subtle branded heading accent if disabled for reduced-motion.
- **Source evidence:** components/mvpblocks/text-animations/wave-text-subtle.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## web3-hero (registry:block)

- **Appearance and motion:** Dark crypto/Web3 landing hero with fixed full-screen animated canvas: up to 300 hue-shifting purple particles navigate an 8px grid, leaving trails over near-black background. A two-column (stacked on mobile) marketing hero combines animated blur/rise text and two CTAs with a glass crypto dashboard mockup, wallet floating animation, stats/actions and custom purple buttons. Sequential elements appear by `.animate-seq` class; CSS explicitly reverses to stacked/centered below 1024px and shrinks mockup below 500px.
- **Interaction and state:** Canvas loop evolves/draws particles every RAF; resize adjusts canvas and center. Entrance effect globally queries `.animate-seq` and schedules class toggles; buttons and dashboard controls are visual only. Cleanup removes resize listener but does not cancel RAF or clear timeouts, so loop continues after unmount.
- **Props, defaults and variants:** No props; canvas id `particle-bg`, fixed grid/lifespan1000/max300/birth frequency2, fixed CryptoX demo copy, balances/charts/token figures and buttons. Many styles/custom keyframes inline; fixed IDs/selectors and global CSS may collide.
- **Dependencies:** React useEffect; HTML canvas/RAF; Tailwind; inline component CSS; local theme styles; no external animation package for particle field.
- **Limits and Flozio fit:** Crypto/trading/security assertions, balances and dashboard data are fabricated; Start Building/Learn More inert. Uncancelled RAF leaks CPU after unmount; canvas/context unguarded; global `.animate-seq` targeting, no reduced motion or canvas accessible equivalent. Flozio fit: mood and card styling only after removing crypto claims, giving actions real routes, scoping selectors and correctly pausing/canceling canvas animation.
- **Source evidence:** components/mvpblocks/mainsections/hero/web3-hero.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## working-chatbot (registry:block)

- **Appearance and motion:** Full-height branded chat panel with empty-state MVPBlocks.AI logo/art, alternating user bubbles and Markdown assistant replies, streaming status chip, error notice, copy control and auto-growing 50–200px prompt box with 2,000-character count. Enter sends, Shift+Enter newline; send icon enables when nonblank.
- **Interaction and state:** Uses AI SDK `useChat` and `DefaultChatTransport` POST `/api/demo-chat`; route streams Groq Llama 4 Scout, smooths word chunks, max retries3/6 steps/maxDuration30. Tracks response time on finish; sends text and clears input; copy uses clipboard API and toast. Copy implementation filters text parts but joins objects directly, likely yielding `[object Object]`; fixed textarea id duplicates instances. 2,000 limit is visual only, not enforced.
- **Props, defaults and variants:** No props; fixed API endpoint/assistant identity/avatar/art; prompt min 50/max 200; character count. `responseTimes` keyed by message id; callback tracks one `startTimeRef` so overlapping sends can report inaccurate durations. API requires configured Groq credentials/dependencies.
- **Dependencies:** React hooks; @ai-sdk/react and `ai` DefaultChatTransport; Groq provider `@ai-sdk/groq`; react-markdown; sonner; source-reviewed useAutoResizeTextarea; local Textarea/cn; lucide; local `/api/demo-chat` route.
- **Limits and Flozio fit:** This one is wired to a real provider endpoint but depends on server route and Groq API key; errors are generic. Copy likely copies `[object Object]`; no enforcement for 2k prompt limit; fixed IDs duplicate; no request cancellation/clear conversation; demo output is not product-specific. Flozio fit: useful AI chat interaction pattern once backend is intentionally retained/configured, copy serialization and input limits are fixed, and data/retention behavior is defined.
- **Source evidence:** components/mvpblocks/chatbot-ui/working-chatbot.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## use-auto-resize-textarea (registry:hook)

- **Appearance and motion:** Client hook returning a textarea ref and `adjustHeight(reset?)`; on adjust it sets the element to configured minimum height, reads scrollHeight, clamps between min and optional max, then writes the resulting pixel height. `reset=true` writes min height. Window resize listener recalculates and is cleaned up.
- **Interaction and state:** Caller must attach returned ref and invoke adjustHeight after content updates; hook has no ResizeObserver and cannot notice width/font/layout changes unless caller or window resize triggers recalculation.
- **Props, defaults and variants:** Required `minHeight`; optional `maxHeight` defaults to Infinity; returns `{textareaRef, adjustHeight}`.
- **Dependencies:** React useEffect/useRef/useCallback; browser window/HTMLTextAreaElement.
- **Limits and Flozio fit:** Client-only DOM sizing; no built-in overflow policy, labels, or keyboard behavior; calling before ref mount is a no-op. Flozio fit: reusable composer/form field behavior; pair with controlled text and explicit overflow styling.
- **Source evidence:** hooks/use-auto-resize-textarea.ts; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## use-mobile (registry:hook)

- **Appearance and motion:** Hook returns a boolean mobile flag from `window.innerWidth < 768`; starts undefined internally and returns false until its effect runs, then checks current width and subscribes to `(max-width:767px)` media-query changes. Listener is removed on unmount.
- **Interaction and state:** Responsive viewport changes update state; no event-driven behavior beyond flag.
- **Props, defaults and variants:** No props; breakpoint constant 768px; return type boolean (undefined collapsed to false before mount).
- **Dependencies:** React useState/useEffect; `window.matchMedia` browser API.
- **Limits and Flozio fit:** Initial server/hydration render is always false even on narrow screens; can cause UI mismatch/flicker if used to choose materially different markup; modern matchMedia required. Flozio fit: conditional behavior at a fixed 768px breakpoint, while CSS should handle presentation.
- **Source evidence:** hooks/use-mobile.ts; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## use-toast (registry:hook)

- **Appearance and motion:** Module-level toast store with reducer/actions for add/update/dismiss/remove, monotonically generated string IDs, listener subscriptions, `toast()` helper returning id/update/dismiss, and hook exposing state/toast/dismiss. Only one toast is retained; dismissal sets `open=false`, then removes after 1,000,000ms (~16m40s), while repeated scheduled removal is deduplicated per ID.
- **Interaction and state:** Global dispatch updates in-memory state and notifies all active hook listeners. `useToast` registers listener in an effect whose dependency is the changing state object, so it unsubscribes/resubscribes after each update. Dismiss timers persist in module map until they fire; no reset/persistence across reload.
- **Props, defaults and variants:** No hook props; TOAST_LIMIT=1; TOAST_REMOVE_DELAY=1,000,000ms; toast fields typed from local ToastProps/ToastActionElement; IDs module-global.
- **Dependencies:** React; local `@/components/ui/toast` types; timers and module-scope mutable store.
- **Limits and Flozio fit:** Very long remove delay keeps dismissed IDs/timers in memory; listener effect churns on every state update; module-global store is shared across instances and does not survive reload; no queue beyond one visible toast. Flozio fit: toast state pattern after tuning removal duration and stabilizing subscription lifecycle.
- **Source evidence:** hooks/use-toast.ts; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## utils (registry:lib)

- **Appearance and motion:** Tiny shared utility `cn(...inputs)` flattens/filters class values with clsx, then passes combined class string through tailwind-merge so later conflicting Tailwind utilities override earlier classes.
- **Interaction and state:** Pure function; no state, DOM, or interaction.
- **Props, defaults and variants:** Variadic `ClassValue[]`; returns merged string; does not add project-specific style behavior.
- **Dependencies:** clsx and tailwind-merge packages.
- **Limits and Flozio fit:** Tailwind conflict semantics must match the consuming project's Tailwind version/custom class groups; non-Tailwind class merging is just clsx. Flozio fit: common conditional class helper if Flozio uses compatible Tailwind semantics and dependencies.
- **Source evidence:** lib/utils.ts; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## accordion (registry:ui)

- **Appearance and motion:** Disclosure rows with bottom borders; trigger is full-width, chevron rotates 180°, content animates Radix height variable.
- **Interaction and state:** Radix Accordion root/item/trigger/content; single/multiple is caller-selected; keyboard toggling and open state by Radix. No custom controlled API beyond forwarded Radix props.
- **Props, defaults and variants:** Radix props; no wrapper defaults beyond classes.
- **Dependencies:** @radix-ui/react-accordion; shared utils
- **Limits and Flozio fit:** No dedicated reduced-motion handling in component; opening uses animate-accordion-up/down Tailwind keyframes. Use for FAQ, filters or progressive task details; common baseline.
- **Source evidence:** components/ui/accordion.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## alert (registry:ui)

- **Appearance and motion:** Full-width bordered rounded panel with optional leading SVG; default neutral background/foreground, destructive border/text. Title and description subparts.
- **Interaction and state:** Static div with role=alert; no state/animation. Icon reserves text inset; caller supplies content.
- **Props, defaults and variants:** variant=default|destructive; no status=success/warning variants.
- **Dependencies:** class-variance-authority; shared utils
- **Limits and Flozio fit:** No live-role option, variant semantically narrow. Good inline error or system alert; do not use for tiny status labels.
- **Source evidence:** components/ui/alert.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## alert-dialog (registry:ui)

- **Appearance and motion:** Centered max-w-lg action dialog on black 80% overlay; open fade/zoom/slide from center; close reverses over 200ms.
- **Interaction and state:** Radix AlertDialog provides modal/focus behavior and cancel/action semantics; caller controls open/trigger; footer stacks reverse on narrow viewport.
- **Props, defaults and variants:** Full Radix composition; max-w-lg content; footer flex-col-reverse then row on sm.
- **Dependencies:** @radix-ui/react-alert-dialog; imports local buttonVariants
- **Limits and Flozio fit:** Not automatically reduced-motion aware. Destructive/irreversible confirmation, with title and description; avoid routine notices.
- **Source evidence:** components/ui/alert-dialog.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## aspect-ratio (registry:ui)

- **Appearance and motion:** Radix root constrains child media to caller-selected aspect ratio; this adapter adds no styling.
- **Interaction and state:** No interaction; layout constraint passed by Ratio primitive.
- **Props, defaults and variants:** Ratio/aspectRatio required by Radix; wrapper forwards component props.
- **Dependencies:** @radix-ui/react-aspect-ratio
- **Limits and Flozio fit:** Pure layout utility, not a visual component by itself; useful for screenshot/video preview consistency.
- **Source evidence:** components/ui/aspect-ratio.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## avatar (registry:ui)

- **Appearance and motion:** Circular size-8 clipped image; fallback fills circle with muted background, centered initials/icon. Root/image/fallback are separate primitives.
- **Interaction and state:** Radix Avatar handles image load/error and fallback. Caller supplies image alt and fallback content.
- **Props, defaults and variants:** Default size 8 via class; standard Root/Image/Fallback primitive props.
- **Dependencies:** @radix-ui/react-avatar; shared utils
- **Limits and Flozio fit:** No additional shape or size variants except className. Useful for collaborator/task assignees; provide meaningful image alt.
- **Source evidence:** components/ui/avatar.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## badge (registry:ui)

- **Appearance and motion:** Compact inline pill with border, 12px medium type and 4 variants; inline SVG fixed size; focus ring and invalid styling; `asChild` lets Slot render another element.
- **Interaction and state:** Static span by default; no state; anchor hover styling is conditional `[a&]`. `asChild=true` delegates element behavior to child.
- **Props, defaults and variants:** variant=default|secondary|destructive|outline; default=default; asChild=false.
- **Dependencies:** @radix-ui/react-slot; class-variance-authority; shared utils
- **Limits and Flozio fit:** No success/warning custom variants and no automatic semantics. Good compact status/category metadata; distinguish it from a clickable tag.
- **Source evidence:** components/ui/badge.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## blur-in-text (registry:ui)

- **Appearance and motion:** Text splits into letters by default; each starts blurred10px, transparent and 20px below then resolves to sharp/opaque. Supports whole words or one span; direction can reverse into blur/fade-out.
- **Interaction and state:** Mount, once-only 50%-in-view, or mouse hover; stagger .05 per letter and delay. Hover-out reverses to hidden state. `hasAnimated` makes mount/inView remain visible; props changing after mount are not tracked by its effect dependency.
- **Props, defaults and variants:** text required; blurAmount=10;duration=.8;delay=0;stagger=.05;direction=in;split=letter;trigger=mount;yOffset=20.
- **Dependencies:** framer-motion
- **Limits and Flozio fit:** No reduced-motion or keyboard hover trigger; letter splitting is UTF-16. Use short heading/brand reveal, not essential prose.
- **Source evidence:** components/ui/blur-in-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## border-beam (registry:ui)

- **Appearance and motion:** An absolute rounded transparent-border mask reveals a square gradient beam moving around the parent perimeter; from orange to purple by default.
- **Interaction and state:** Motion offsetPath loops linearly; duration 6s, no interaction trigger; requires parent to establish position and border radius.
- **Props, defaults and variants:** size=50px,duration=6s,delay=0,colorFrom=#ffaa40,colorTo=#9c40ff,reverse=false,initialOffset=0; transition/style/className override.
- **Dependencies:** motion/react; local cn
- **Limits and Flozio fit:** No reduced-motion handling; infinite animation. Decorative outline on a focused hero/card only; keep contrast and movement contained.
- **Source evidence:** components/ui/border-beam.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## breadcrumb (registry:ui)

- **Appearance and motion:** Nav labeled breadcrumb, wrapping ordered-list layout, chevron separator default, optional ellipsis, current page span has aria-current=page and aria-disabled.
- **Interaction and state:** Navigation links are anchors or Slot asChild; no state; separator is aria-hidden presentation.
- **Props, defaults and variants:** separator optional ReactNode; Link asChild=false; current page rendered span.
- **Dependencies:** @radix-ui/react-slot; lucide-react; shared utils
- **Limits and Flozio fit:** Caller assembles hierarchy and truncation; no automatic route state. Useful deep task/integration navigation.
- **Source evidence:** components/ui/breadcrumb.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## button (registry:ui)

- **Appearance and motion:** Compact rounded primary button; default/destructive/outline/secondary/ghost/link styles, four sizes, icon geometry; hover and focus rings, disabled opacity.
- **Interaction and state:** Native button or Radix Slot when asChild; standard click and form behavior; no internal state or loading.
- **Props, defaults and variants:** variant=default,size=default,asChild=false; sizes default/sm/lg/icon; no explicit type default so native form default applies.
- **Dependencies:** @radix-ui/react-slot; class-variance-authority; shared utils
- **Limits and Flozio fit:** Six visual variants and four sizes; no loading state or reduced-motion consideration. Strong reusable action primitive; set type=button in forms when not submitting.
- **Source evidence:** components/ui/button.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## calendar (registry:ui)

- **Appearance and motion:** Compact padded calendar styled from DayPicker; 7-column date grid, selected/today/outside/disabled/range states, previous/next outline icon buttons; flex months on wide view.
- **Interaction and state:** All date selection/navigation behavior delegated to react-day-picker; passes props through; showOutsideDays defaults true. Supports single/range/multiple per DayPicker props.
- **Props, defaults and variants:** Full DayPicker props; showOutsideDays=true; custom classNames can override defaults.
- **Dependencies:** react-day-picker 8.10.1; date-fns manifest; lucide-react imported; button variants; utils
- **Limits and Flozio fit:** Source is styling adapter, not a complete booking/calendar product. Useful date picker; locale/timezone constraints delegated to DayPicker.
- **Source evidence:** components/ui/calendar.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## card (registry:ui)

- **Appearance and motion:** Bordered rounded surface, vertical flex, shadow, six semantic wrappers for header/title/action/description/content/footer; padding split across parts.
- **Interaction and state:** Static layout; semantic pieces are divs except caller may override; no state/motion.
- **Props, defaults and variants:** All parts accept div props + className; base Card gap6/py6; content/header/footer horizontal px6.
- **Dependencies:** utils
- **Limits and Flozio fit:** CardTitle is a div, not heading. Useful container primitive; choose actual heading tags when hierarchy matters.
- **Source evidence:** components/ui/card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## carousel (registry:ui)

- **Appearance and motion:** Embla viewport with horizontal/vertical axis, previous/next controls, scroll state, role=region aria-roledescription=carousel; optional edge states.
- **Interaction and state:** Embla handles drag/swipe/snap. Context exports API, canScroll flags, scroll methods. Keyboard capture handles ArrowLeft/ArrowRight regardless orientation. Listener cleanup removes select but not reInit listener.
- **Props, defaults and variants:** orientation=horizontal; opts/plugins/setApi; compound CarouselContent/Item/Previous/Next; previous/next disable when unavailable.
- **Dependencies:** embla-carousel-react; lucide-react; Button; utils
- **Limits and Flozio fit:** Use for genuinely sequential media/cards; not needed for static grids. Source leaves reInit listener registered on cleanup and vertical keyboard mapping remains horizontal.
- **Source evidence:** components/ui/carousel.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## chart (registry:ui)

- **Appearance and motion:** Recharts styling/context wrapper; responsive chart defaults to 16:9, theme-aware config maps series labels/icons/colors to CSS vars; tooltip/legend helpers style labels, indicators and values.
- **Interaction and state:** ResponsiveContainer wraps supplied Recharts child; ChartTooltip/Legend are Recharts components with content adapters; no data semantics or selection state included.
- **Props, defaults and variants:** ChartContainer requires config + ResponsiveContainer children; id optional unique useId; config label/icon and color OR light/dark theme.
- **Dependencies:** recharts; utils
- **Limits and Flozio fit:** A rendering/styling adapter, not a chart type; choose Recharts chart and supply accessible label/summary and truthful data.
- **Source evidence:** components/ui/chart.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## checkbox (registry:ui)

- **Appearance and motion:** 16px square border, rounded-sm, checked primary fill and lucide check; focus ring and disabled opacity.
- **Interaction and state:** Radix Checkbox provides controlled/uncontrolled checked/indeterminate, keyboard and form behavior; indicator rendered conditionally by primitive.
- **Props, defaults and variants:** Standard Radix root props; className forwarded; no wrapper-specific defaults.
- **Dependencies:** @radix-ui/react-checkbox; lucide-react; utils
- **Limits and Flozio fit:** Good consent/preference toggles. Pair with visible Label and use indeterminate only for real partial selection.
- **Source evidence:** components/ui/checkbox.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## collapsible (registry:ui)

- **Appearance and motion:** Headless wrapper; adds data-slot markers but no visual classes or animation.
- **Interaction and state:** Radix root/trigger/content provide disclosure state and keyboard; open state controlled/default by Radix.
- **Props, defaults and variants:** Root, Trigger, Content forward Radix props; caller supplies all visual and motion styles.
- **Dependencies:** @radix-ui/react-collapsible
- **Limits and Flozio fit:** Behavior primitive only, not a finished visual component. Useful when custom disclosure visuals are needed.
- **Source evidence:** components/ui/collapsible.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## command (registry:ui)

- **Appearance and motion:** cmdk palette styling with search row/icon, grouped options, empty state, separators and max-height 300 list; optional Dialog shell for modal palette.
- **Interaction and state:** cmdk owns filtering, active item and keyboard navigation. CommandDialog composes local Dialog; caller supplies items and command callbacks.
- **Props, defaults and variants:** Forwarded cmdk props; separate Input/List/Empty/Group/Separator/Item; Dialog accepts Radix DialogProps.
- **Dependencies:** cmdk; lucide-react; local Dialog; utils
- **Limits and Flozio fit:** Useful global task/action search. Search matching and semantics depend on cmdk item values; modal includes same dialog animation with no automatic reduced-motion.
- **Source evidence:** components/ui/command.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## context-menu (registry:ui)

- **Appearance and motion:** Portaled contextual panel with separators, labels, inset rows, nested submenus and checkbox/radio checkmarks; opens with directional fade/zoom/slide.
- **Interaction and state:** Radix ContextMenu provides right-click/keyboard trigger, submenu and check/radio state; supports disabled items and groups; caller defines actions.
- **Props, defaults and variants:** Radix root/trigger/group/portal/sub/radio group; `inset=false` for item and submenu trigger; composition variants.
- **Dependencies:** @radix-ui/react-context-menu; lucide-react; utils
- **Limits and Flozio fit:** Good object-specific actions, not the only access path: key actions should also be visible elsewhere. Motion relies on Tailwind animation classes.
- **Source evidence:** components/ui/context-menu.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## dialog (registry:ui)

- **Appearance and motion:** Portal modal with fixed center max-w-lg, 80% black overlay, fade/zoom/slide; always-present X close, title/description/header/footer helpers.
- **Interaction and state:** Radix Dialog provides focus, Escape and outside interactions; controlled/uncontrolled root. Close button is inside content; footer stacks in mobile.
- **Props, defaults and variants:** Full Radix primitive composition; content max-w-lg; footer reverses actions below sm.
- **Dependencies:** @radix-ui/react-dialog; lucide-react; utils
- **Limits and Flozio fit:** General modal for details/settings; use AlertDialog for blocking confirmations. No prefers-reduced-motion branch in classes.
- **Source evidence:** components/ui/dialog.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## drawer (registry:ui)

- **Appearance and motion:** Bottom-anchored sheet with rounded top edge, border, dark scrim and centered 100px drag handle; content/header/footer/title/description parts.
- **Interaction and state:** Vaul Root provides drag, snap/dismiss and modal interactions; shouldScaleBackground defaults true; caller controls open, direction and snap points via Vaul.
- **Props, defaults and variants:** shouldScaleBackground=true; content fixed bottom, h-auto, mt24; standard Vaul props.
- **Dependencies:** vaul; shared utils
- **Limits and Flozio fit:** No reduced-motion branch in wrapper. Good mobile task/detail editor; tested behavior is delegated to Vaul and needs proper title/description.
- **Source evidence:** components/ui/drawer.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## dropdown-menu (registry:ui)

- **Appearance and motion:** Portaled compact surface with nested submenu chevrons, inset rows, check/radio indicators, separators and labels; fade/zoom/side-slide Tailwind transitions.
- **Interaction and state:** Radix DropdownMenu supplies trigger, keyboard navigation, groups, check/radio state, submenu and dismiss. Content sideOffset defaults4, max-height follows Radix available viewport height.
- **Props, defaults and variants:** Full Radix composition; inset=false for items/subtrigger; sideOffset=4.
- **Dependencies:** @radix-ui/react-dropdown-menu; lucide-react; utils
- **Limits and Flozio fit:** Strong secondary action menu; avoid hiding primary workflow actions. Tailwind enter/exit classes have no reduced-motion guard.
- **Source evidence:** components/ui/dropdown-menu.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## expandable (registry:ui)

- **Appearance and motion:** Context-controlled card animates explicit width/height between caller-provided sizes; content supports fade, blur-sm/md, slide-up/down; card header/content/footer padding helpers.
- **Interaction and state:** ExpandableTrigger native button toggles; card can declare hoverToExpand/delays; onExpandStart and onExpandEnd callbacks. Source currently does not use expandDirection/expandBehavior and `hoverToExpand` is destructured but not wired; onExpandEnd timeout runs after initialDelay, not after motion completion.
- **Props, defaults and variants:** collapsedSize/expandedSize required; hoverToExpand=false, expand/collapseDelay=0; Expandable direction=both, behavior=replace, initialDelay=0; content preset=fade, keepMounted=false, stagger options.
- **Dependencies:** motion/react; utils
- **Limits and Flozio fit:** Custom state is internal and no controlled root is exposed. Several apparent direction/hover options have no effect in source; no reduced motion. Use only after adapting behavior.
- **Source evidence:** components/ui/expandable.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## fade-in-up-text (registry:ui)

- **Appearance and motion:** Text split into words by default, each entering with opacity+directional translation and configurable stagger; supports letter or whole-span mode.
- **Interaction and state:** Animation starts on mount by default, or IntersectionObserver/useInView at 30% visibility; once=true means one entry; text is supplied as plain string.
- **Props, defaults and variants:** duration=.5s,delay=0,stagger=.03,distance=30,direction=up,split=word,trigger=mount,once=true.
- **Dependencies:** framer-motion
- **Limits and Flozio fit:** No reduced-motion branch; letter split is UTF-16 code unit based and text is one animated text run. Suitable short section headings, not long content.
- **Source evidence:** components/ui/fade-in-up-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## floating-dock (registry:ui)

- **Appearance and motion:** Desktop dock magnifies icon containers smoothly around cursor (40px to 80px, icons20px to40px) and shows a label tooltip; mobile breakpoint replaces it with round menu toggle and vertically stacked links.
- **Interaction and state:** Desktop mouse X drives spring widths; hover reveals tooltip. Mobile button toggles links with staggered enter/exit. Links are anchors; no route state.
- **Props, defaults and variants:** items [{title,icon,href}] required; separate desktopClassName/mobileClassName.
- **Dependencies:** motion/react; lucide-react; utils
- **Limits and Flozio fit:** Mobile trigger lacks aria-expanded/label and icon links lack accessible names; desktop links also lack explicit accessible labels. Pointer-only scaling/tooltip; no reduced-motion.
- **Source evidence:** components/ui/floating-dock.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## form (registry:ui)

- **Appearance and motion:** RHF provider/controller integration. FormItem useId creates IDs; FormLabel binds; FormControl Slot adds id, describedby, aria-invalid; description and error message layout.
- **Interaction and state:** react-hook-form controls validation/submission state; useFormField reads field state. FormMessage renders String(error.message) or caller children and returns null when empty.
- **Props, defaults and variants:** RHF FormProvider, Controller props; standard form item/label/control/description/message.
- **Dependencies:** react-hook-form; @hookform/resolvers; zod; Radix Label/Slot; utils
- **Limits and Flozio fit:** FormMessage stringifies non-string ReactNode messages; expected context must be present. Useful real forms; validation logic still belongs to application schema.
- **Source evidence:** components/ui/form.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## fuzzy-text (registry:ui)

- **Appearance and motion:** Bold text repeatedly swaps some characters to random ASCII symbols, overlaid with SVG fractal turbulence/displacement; hover reveals clean text and changes filter frequency.
- **Interaction and state:** setInterval every speed ms; each non-space char has noiseIntensity*.3 chance to scramble; enableHover=false keeps noise continuously, else mouse enter clears timer and reveals text. Mouse-only trigger.
- **Props, defaults and variants:** text required;fontSize=4rem;noiseIntensity=1;enableHover=true;baseColor/glowColor=#fff;speed=50ms.
- **Dependencies:** framer-motion imported but unused; browser SVG filter
- **Limits and Flozio fit:** No keyboard equivalent/reduced motion; random filter id generated during render can differ between server and client; 50ms interval forces frequent React state updates. Decorative short word only.
- **Source evidence:** components/ui/fuzzy-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## glitch-text (registry:ui)

- **Appearance and motion:** Main text jitters with x/y keyframes; red/cyan clipped duplicate layers and scanline flash appear during each glitch burst.
- **Interaction and state:** Trigger mount/continuous/inView/hover; continuous/inView interval default3s; duration=.2s; useInView threshold .5; mouse hover changes state. Each burst starts immediately. Timeout that ends a burst is not cleared on unmount.
- **Props, defaults and variants:** intensity=5; colors red/cyan; duration=.2; glitchInterval=3000ms; trigger=continuous.
- **Dependencies:** framer-motion
- **Limits and Flozio fit:** No reduced-motion or keyboard hover equivalent; continuous default repeatedly flashes/jitters. Restrict to short decorative accent.
- **Source evidence:** components/ui/glitch-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## globe (registry:ui)

- **Appearance and motion:** Cobe canvas 3D globe, blue map with light glow, slow axial spin; centered max-width350, devicePixelRatio2, mapSamples40,000; no markers configured.
- **Interaction and state:** Animation updates phi .003/frame; resize listener sets width only at initial mount and does not rebuild canvas; cleanup destroys globe. Effect depends only on `dark`, so changes to theta/scale/diffuse/colors/mapSamples won't update instance unless dark changes.
- **Props, defaults and variants:** theta=.25,dark=1,scale=1.1,diffuse=1.2,mapSamples=40000,mapBrightness=6; configurable base/marker/glow RGB; className.
- **Dependencies:** cobe; utils
- **Limits and Flozio fit:** No reduced-motion or visibility pause, resize handler does not resize drawing buffer, no marker prop despite color config. GPU-heavy ambient visual; isolate from critical UI.
- **Source evidence:** components/ui/globe.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## gradient-bars (registry:ui)

- **Appearance and motion:** Absolute full-bleed equal-width gradient bars; center bars start around .3 scaleY and edges at 1; magenta-to-transparent gradient.
- **Interaction and state:** 20 motion divs pulse scale/opacity on repeating 3s easeInOut cycles, each delay .5s more than previous; no user trigger.
- **Props, defaults and variants:** bars=20; colors=['#e60a64','transparent']; no className or reduced-motion option.
- **Dependencies:** motion/react
- **Limits and Flozio fit:** Requires positioned container and can cover content unless layering managed; 10-second delay on later default bars; infinite animation. Decorative hero background only.
- **Source evidence:** components/ui/gradient-bars.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## gradient-flow-text (registry:ui)

- **Appearance and motion:** Text clipped to a flowing multi-stop gradient (pink/purple loop by default); 200% background slides linearly.
- **Interaction and state:** Continuous by default; alternatively hover or 50%-in-view. Hover/in-view use no once gate; leaving resets position.
- **Props, defaults and variants:** text required; colors=[#ff0080,#7928ca,#ff0080]; speed=3s; angle=90; trigger=continuous.
- **Dependencies:** framer-motion
- **Limits and Flozio fit:** No reduced-motion. Use short headline accent, not long or essential text.
- **Source evidence:** components/ui/gradient-flow-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## hover-card (registry:ui)

- **Appearance and motion:** Portaled 16rem popover with rounded border/surface/shadow; fades, zooms and slides from collision-resolved side.
- **Interaction and state:** Radix opens after hover delay and supports focus/trigger semantics; align center, sideOffset4, collisionPadding12. Portal avoids clipping/containing block ancestors.
- **Props, defaults and variants:** Radix Root/Trigger/Content; align=center; sideOffset=4; collisionPadding hard-coded12; standard primitive props.
- **Dependencies:** @radix-ui/react-hover-card; utils
- **Limits and Flozio fit:** For supplementary preview such as assignee/resource details; hover intent makes it poor for essential touch-only content. Source differs from generated registry payload only in quote style.
- **Source evidence:** components/ui/hover-card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## input (registry:ui)

- **Appearance and motion:** Full-width 36px native input with neutral border, selection style, file-button styles, focus ring and invalid border.
- **Interaction and state:** Native input events/validation/disabled behavior; fully forwards HTML input props and lets type be set.
- **Props, defaults and variants:** All native input props; type forwarded; h9, width full, base text16 mobile (sm14).
- **Dependencies:** utils
- **Limits and Flozio fit:** Good basic fields. Add explicit Label and validation messaging; no custom formatting or state.
- **Source evidence:** components/ui/input.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## input-otp (registry:ui)

- **Appearance and motion:** Horizontal slot group, 40px cells with joined borders; active slot ring and blinking fake caret; optional dot separator.
- **Interaction and state:** Underlying input-otp handles one hidden input, selection/paste/keyboard; each slot reads char/active/caret from context.
- **Props, defaults and variants:** InputOTP forwards input-otp props incl maxLength/pattern; group/slot/separator wrappers; slot index required.
- **Dependencies:** input-otp; lucide-react; utils
- **Limits and Flozio fit:** Slots require being inside OTPInputContext; keep accessible label and real validation. Good for short verification codes, not general numeric entry.
- **Source evidence:** components/ui/input-otp.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## label (registry:ui)

- **Appearance and motion:** 14px medium Radix Label with tight line-height; peer-disabled cursor/opacity.
- **Interaction and state:** Radix label associates control and supports asChild/prop behavior; no animation/state.
- **Props, defaults and variants:** Full Radix Label props, className.
- **Dependencies:** @radix-ui/react-label; class-variance-authority; utils
- **Limits and Flozio fit:** Use with field IDs; label itself has no visual variants beyond class customization.
- **Source evidence:** components/ui/label.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## marquee (registry:ui)

- **Appearance and motion:** Flex clipping window duplicates children four times into equal nonshrinking tracks; configurable horizontal/vertical keyframe marquee and reverse direction.
- **Interaction and state:** CSS keyframes run perpetually; optionally pauses when pointer hovers; repeat controls clones. No interaction to start/stop.
- **Props, defaults and variants:** repeat=4; vertical=false; reverse=false; pauseOnHover=false; CSS duration40s/gap1rem; div props.
- **Dependencies:** utils; Tailwind animation definitions
- **Limits and Flozio fit:** Duplicates can also duplicate IDs and screen-reader content (no aria-hidden); continuous motion has no reduced-motion guard. Use low-density, nonessential ticker only.
- **Source evidence:** components/ui/marquee.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## menubar (registry:ui)

- **Appearance and motion:** Horizontal 40px bar with themed triggers; portaled menus/submenus and check/radio rows, hover/focus/open highlights; open content fade/zoom/slide.
- **Interaction and state:** Radix Menubar supplies desktop menu keyboard navigation, groups/submenus and selection; content defaults align=start, alignOffset=-4, sideOffset=8.
- **Props, defaults and variants:** Radix Root/Menu/Trigger/Content/Item/CheckboxItem/RadioGroup/Sub, inset=false.
- **Dependencies:** @radix-ui/react-menubar; lucide-react; utils
- **Limits and Flozio fit:** Desktop-oriented multi-menu navigation, not a mobile menu. No reduced-motion branch in Tailwind transitions.
- **Source evidence:** components/ui/menubar.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## multi-step-form (registry:ui)

- **Appearance and motion:** Single centered max-w-md panel with percentage progress bar, numbered/completed markers, step title/description and alternating form fields; current step slides horizontally, completion scales in.
- **Interaction and state:** Hard-coded three-step personal/address/account form with Zod per-step validation and react-hook-form; Next validates then stores values; previous returns; final waits1.5s, calls optional onSubmit and shows success regardless of backend response.
- **Props, defaults and variants:** className/onSubmit only; all copy, schemas, fields and step structure are hard-coded; no form-data/default-state props.
- **Dependencies:** framer-motion; react-hook-form; zod; @hookform/resolvers; local Button/Input/Label/Progress; lucide-react
- **Limits and Flozio fit:** This is a specific account-registration demo, not a generic stepper. Final success is simulated after 1.5s; no error/pending handling from async callback; no reduced-motion.
- **Source evidence:** components/ui/multi-step-form.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## navigation-menu (registry:ui)

- **Appearance and motion:** Radix site nav with horizontally centered list, menu triggers and rotating chevrons; viewport size animates/zooms with direction-based slide/fade; content becomes full width on small screens.
- **Interaction and state:** Radix supplies focus/keyboard/hover behaviors and viewport placement; root always appends Viewport. Trigger menu opens content; links are caller-provided.
- **Props, defaults and variants:** Full Radix root/list/item/content/link/indicator; trigger style utility; root max-w-max, content motion uses Tailwind classes.
- **Dependencies:** @radix-ui/react-navigation-menu; class-variance-authority; lucide-react; utils
- **Limits and Flozio fit:** Composed navigation system rather than finished responsive header; caller must handle destinations/mobile collapse. No reduced-motion guard.
- **Source evidence:** components/ui/navigation-menu.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pagination (registry:ui)

- **Appearance and motion:** Centered nav with ordered page-link row, active link outlined/current, icon previous/next with labels hidden below sm, ellipsis marked hidden.
- **Interaction and state:** Static anchors passed href; no current-page calculation or page state.
- **Props, defaults and variants:** PaginationLink isActive=false,size=icon; prev/next default accessible aria-labels; caller supplies href/page set.
- **Dependencies:** lucide-react; Button variants; utils
- **Limits and Flozio fit:** Pure display/composition utility; no pagination algorithm or disabled boundary management. Good for long tables/resources when driven by real data.
- **Source evidence:** components/ui/pagination.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## particles (registry:ui)

- **Appearance and motion:** Canvas-only background of dim glowing dots that drift with velocity, fade at edges and ease toward the pointer; aria-hidden. Default quantity100.
- **Interaction and state:** Global mousemove hook updates React state per event; one RAF loops particles continuously; resize recreates canvas, refresh reinitializes. Resize event debounced200ms. Defaults allow staticity/ease/size/color/vx/vy tuning.
- **Props, defaults and variants:** quantity=100,staticity=50,ease=50,size=.4,refresh=false,color=#fff,vx=0,vy=0; div props.
- **Dependencies:** Canvas2D; utils
- **Limits and Flozio fit:** No reduced-motion or visibility pause; global mouse creates rerenders; init path creates/draws particles twice, tracking about 2x quantity; animation option changes other than color may use stale closures. Background only, tune density.
- **Source evidence:** components/ui/particles.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## payment-modal (registry:ui)

- **Appearance and motion:** 500px centered dialog shows plan summary, three logo-backed methods (PayPal/Stripe/Razorpay), radio selection and full-width CTA.
- **Interaction and state:** Controlled open by parent; default selected Stripe; click CTA waits1.5s then closes and says processing; no payment API, no failure handling. Modal primitives supplied by local Dialog.
- **Props, defaults and variants:** isOpen,onClose,plan{name,price,period}; fixed three methods; selectedMethod starts stripe.
- **Dependencies:** local Dialog/Button/RadioGroup/Label; external postimg.cc logos
- **Limits and Flozio fit:** Payment is explicitly simulated. Hardcoded payment providers/Euro formatting/external image links make it unsuitable as real billing without replacement; useful only as a visual layout reference.
- **Source evidence:** components/ui/payment-modal.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## phone-mockup (registry:ui)

- **Appearance and motion:** 3D phone frame with camera notch/buttons, 9:16 screenshot, blurred colored glow, pointer-follow light, 3D tilt and gentle floating y loop; theme-aware shadows.
- **Interaction and state:** Image fades/scales in; desktop pointer tilts ±15deg and hover enlarges 1.03; a separate infinite 6s float and 4/8s glow continue. `next-themes` selects light/dark palette.
- **Props, defaults and variants:** imageUrl required; alt='Mobile screenshot'; glowColor rgba(229,62,62,.3); className.
- **Dependencies:** framer-motion; next-themes; utils
- **Limits and Flozio fit:** No reduced-motion and hover-only tilt; screenshot needs alt. Motion value `.get()` styles are refreshed by local mouse state; strong product screenshot presentation if toned to Flozio palette.
- **Source evidence:** components/ui/phone-mockup.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pointer-highlight (registry:ui)

- **Appearance and motion:** Inline-fit text receives an overlaid rectangular border that grows from top-left, plus an SVG pointer positioned past bottom-right; initial fade/scale.
- **Interaction and state:** ResizeObserver measures container; motion starts on viewport entry (rectangle1s and pointer1s); overlay pointer-events-none. Observer unobserves but does not disconnect.
- **Props, defaults and variants:** children required; rectangleClassName,pointerClassName,containerClassName.
- **Dependencies:** motion/react; ResizeObserver; utils
- **Limits and Flozio fit:** The box/cursor visual has no semantics or pointer input; animated highlight ignores reduced motion. Good one-off annotation around a short UI label.
- **Source evidence:** components/ui/pointer-highlight.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## popover (registry:ui)

- **Appearance and motion:** Portaled 18rem floating panel with border/shadow, fades/zooms and direction-specific slide; default centered placement.
- **Interaction and state:** Radix Popover supports controlled/uncontrolled open, trigger, dismiss and keyboard; content collision-managed by primitive.
- **Props, defaults and variants:** align=center; sideOffset=4; full Radix props.
- **Dependencies:** @radix-ui/react-popover; utils
- **Limits and Flozio fit:** General compact contextual content; avoid duplicating Dialog for large/intricate forms. Animation classes lack reduced-motion branch.
- **Source evidence:** components/ui/popover.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pricing-card (registry:ui)

- **Appearance and motion:** Rounded dark-bordered plan card, optional Featured pill, large Euro price/period, full-width CTA and checklisted features; opens local payment modal.
- **Interaction and state:** CTA opens modal; payment modal default Stripe, then fake 1.5s processing and closes regardless of provider response.
- **Props, defaults and variants:** name,price,period,features required; featured=false.
- **Dependencies:** local Button/PaymentModal; lucide-react
- **Limits and Flozio fit:** Visual sample only; hardcodes Euro currency and simulated billing, and dialog contains external logos. Adapt only the card structure to Flozio plans.
- **Source evidence:** components/ui/pricing-card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## progress (registry:ui)

- **Appearance and motion:** Full-width rounded secondary track with primary fill moving via translateX; transitions all changes.
- **Interaction and state:** Radix Progress exposes numeric value/label semantics and state; no internal timing/animation beyond CSS transition.
- **Props, defaults and variants:** Full Radix root props; value transforms fill; h4 default.
- **Dependencies:** @radix-ui/react-progress; utils
- **Limits and Flozio fit:** Good task/import progress when fed actual state. Keep accessible label and provide meaningful min/max/value.
- **Source evidence:** components/ui/progress.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## pulse-card (registry:ui)

- **Appearance and motion:** Glass-like light/dark card with icon/title/description, colored blurred shine and rotating conic border on hover; size sm/md/lg, five color variants.
- **Interaction and state:** Optional hover card scale and icon scale; moving-border spin animation only fades visible on group hover; no click action despite `interactive` name/cursor.
- **Props, defaults and variants:** variant=emerald,size=md,glowEffect=false,hoverScale=1.02,interactive=true,showGridLines=true.
- **Dependencies:** framer-motion; utils
- **Limits and Flozio fit:** Source defects: `showGridLines` unused, all variants' `color` stays rose, emerald config mixes rose accent with green shine, dynamic Tailwind glow class may not compile. `interactive` is hover only; no reduced-motion. Treat as a visual reference, not polished pick.
- **Source evidence:** components/ui/pulse-card.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## radio-group (registry:ui)

- **Appearance and motion:** Grid with 4px gaps; round 16px radio with primary border and centered dot; focus ring/disabled state.
- **Interaction and state:** Radix RadioGroup supplies controlled/uncontrolled selection, arrow-key roving, orientation and form semantics.
- **Props, defaults and variants:** Root grid gap2; full Radix props; item 16px.
- **Dependencies:** @radix-ui/react-radio-group; lucide-react; utils
- **Limits and Flozio fit:** Useful single-choice form group. Supply labels and only use radio when choices are mutually exclusive.
- **Source evidence:** components/ui/radio-group.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## resizable (registry:ui)

- **Appearance and motion:** Flex panel group with drag separator 1px line/4px hit area, optional centered grip icon; vertical groups become columns.
- **Interaction and state:** react-resizable-panels handles pointer/keyboard resizing, min/max constraints, layout persistence through props.
- **Props, defaults and variants:** Group fills parent h/w; withHandle=false; full PanelGroup/Panel/ResizeHandle props.
- **Dependencies:** react-resizable-panels; lucide-react; utils
- **Limits and Flozio fit:** For dense workspace panes that users really resize; requires explicit panel IDs/default sizes and enough room on mobile.
- **Source evidence:** components/ui/resizable.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## scroll-area (registry:ui)

- **Appearance and motion:** Radix scroll viewport with focus-visible ring and custom native-like 10px scrollbar/rounded thumb; corner joins horizontal/vertical bars.
- **Interaction and state:** Radix handles pointer/touch/keyboard scrolling; always renders vertical ScrollBar and Corner; caller may separately render horizontal bar.
- **Props, defaults and variants:** Root forwards Root props; ScrollBar orientation=vertical; shared ScrollBar props can set horizontal.
- **Dependencies:** @radix-ui/react-scroll-area; utils
- **Limits and Flozio fit:** Use for constrained panels, not whole-page scrolling; caller owns viewport height and may add horizontal scrollbar.
- **Source evidence:** components/ui/scroll-area.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## scrollbasedvelocity (registry:ui)

- **Appearance and motion:** Two text bands travel opposite directions continuously, while scroll speed boosts/reverses their drift; auto-calculates repeated copies to fill viewport.
- **Interaction and state:** useAnimationFrame advances baseX; global page scroll velocity spring changes direction factor and multiplier; resize recomputes repeats.
- **Props, defaults and variants:** text required; default_velocity=5; className.
- **Dependencies:** framer-motion; utils
- **Limits and Flozio fit:** Continuous RAF with no reduced-motion or pause; content duplication is decorative but not aria-hidden. Only use as a restrained ticker.
- **Source evidence:** components/ui/scrollbasedvelocity.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## scroll-reveal-text (registry:ui)

- **Appearance and motion:** Text reveals with scroll progress via blur, fade, slide, scale, or per-character stagger; character mode hides animation from AT and includes one screen-reader text copy.
- **Interaction and state:** Framer useScroll maps element progress from start0.9 to start0.3; scroll reverses effect. Character transform maps each char progress through staggered bands; no once behavior.
- **Props, defaults and variants:** revealType=blur; scrollOffset=['start 0.9','start 0.3']; staggerDelay=.03; blurAmount=10; slideDistance=30; text required.
- **Dependencies:** framer-motion
- **Limits and Flozio fit:** No reduced-motion path; chars are UTF-16 split. Avoid on essential paragraphs since scroll controls opacity/readability; best short section heading.
- **Source evidence:** components/ui/scroll-reveal-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## select (registry:ui)

- **Appearance and motion:** Radix dropdown select trigger (sm/default) opens a portaled scrollable list with selected check, group labels/separators and scroll arrows; side/size collision layout.
- **Interaction and state:** Radix supplies keyboard/typeahead, controlled/uncontrolled value, forms, disabled options, viewport flipping, dismissal.
- **Props, defaults and variants:** Trigger size=default; Content position=popper; full Radix compound API.
- **Dependencies:** @radix-ui/react-select; lucide-react; utils
- **Limits and Flozio fit:** Strong native-feeling short choice menu. Keep label and selected values clear; styles use modern Tailwind arbitrary CSS vars.
- **Source evidence:** components/ui/select.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## separator (registry:ui)

- **Appearance and motion:** One-pixel border-role line horizontal or vertical; shrink-0.
- **Interaction and state:** Radix exposes orientation; decorative defaults true (hidden from accessibility tree) or set false for separator semantics.
- **Props, defaults and variants:** orientation=horizontal; decorative=true; standard Root props.
- **Dependencies:** @radix-ui/react-separator; utils
- **Limits and Flozio fit:** Simple layout utility; use semantic separator only where grouping boundary matters.
- **Source evidence:** components/ui/separator.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## sheet (registry:ui)

- **Appearance and motion:** Radix Dialog becomes a portal drawer from right/left/top/bottom with black 50% overlay and 300-500ms directional slide; X close plus header/footer/title/description.
- **Interaction and state:** Dialog semantics/focus/Escape/outside close; side changes placement and motion; open controlled through Radix.
- **Props, defaults and variants:** side=right; side left/right width75%, max-sm; top/bottom auto-height; full Radix props.
- **Dependencies:** @radix-ui/react-dialog; lucide-react; utils
- **Limits and Flozio fit:** Good responsive task details/filters; right/left sheets are capped width, caller controls height for top/bottom. No reduced-motion branch.
- **Source evidence:** components/ui/sheet.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## shiny-text (registry:ui)

- **Appearance and motion:** Metallic text base with three overlaid shine passes: broad bright sweep, blurred glow and a sharp white center line; gradient range controls width/angle.
- **Interaction and state:** Loop repeats infinitely every duration3s with .5s delay; alternates hover, loop or inView at50%; disabled or prefers-reduced-motion freezes. Media query sampled in render, not subscribed for changes.
- **Props, defaults and variants:** text required; shineColor=white;duration=3;angle=120;shimmerWidth=200;trigger=loop;disabled=false.
- **Dependencies:** framer-motion; useInView
- **Limits and Flozio fit:** No interactive keyboard equivalent for hover; reduced-motion preference won't resync until rerender. Very bright white highlight may vanish on light text; short decorative emphasis only.
- **Source evidence:** components/ui/shiny-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## shuffle-text (registry:ui)

- **Appearance and motion:** Text appears as randomized character glyphs that resolve left-to-right, per-letter spans; mount/hover/scroll triggers.
- **Interaction and state:** Mount runs once; hover scrambles on enter and resets text on leave; scroll progress reveals count and invokes onComplete at end. scramble interval updates unrevealed characters; clear timers on unmount.
- **Props, defaults and variants:** text required; trigger=mount; default alphanumeric/punctuation charset; scrambleSpeed=50ms; revealDelay=100ms; onComplete.
- **Dependencies:** framer-motion
- **Limits and Flozio fit:** No reduced-motion; UTF-16 split and scroll effect resubscribes on every revealed-count state change; use on a short heading only, not interface copy.
- **Source evidence:** components/ui/shuffle-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## sidebar (registry:ui)

- **Appearance and motion:** Responsive workspace nav: desktop 16rem rail supports sidebar/floating/inset and offcanvas/icon/none collapse; mobile becomes 18rem Vaul Sheet; nested group/menu/action/badge/skeleton items.
- **Interaction and state:** Provider controlled/uncontrolled state, 7-day cookie persistence, Ctrl/Cmd+B shortcut; mobile open separate. SidebarTrigger toggles; Sheet and Radix Tooltip helpers. Width tokens CSS vars and 200ms desktop width/position changes.
- **Props, defaults and variants:** defaultOpen=true; width16rem/mobile18rem/icon3rem; side=left; variant=sidebar; collapsible=offcanvas; Cmd/Ctrl+B; provider `open` and `onOpenChange`.
- **Dependencies:** Radix Slot; cva; lucide-react; local use-mobile, Button/Input/Separator/Sheet/Skeleton/Tooltip; utils
- **Limits and Flozio fit:** Global shortcut does not ignore editable targets; cookie writes from state setter; mobile accessibility/focus comes from Sheet. Strong workspace shell pattern but extensive and coupling-heavy.
- **Source evidence:** components/ui/sidebar.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## skeleton (registry:ui)

- **Appearance and motion:** Muted rounded rectangle with Tailwind animate-pulse; dimensions entirely from caller classes/style.
- **Interaction and state:** Decorative loading placeholder; no state or animation control.
- **Props, defaults and variants:** Div props + className; pulse always on.
- **Dependencies:** utils
- **Limits and Flozio fit:** No reduced-motion override; mark aria-hidden or pair with accessible loading status. Generic utility, not polished content by itself.
- **Source evidence:** components/ui/skeleton.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## slider (registry:ui)

- **Appearance and motion:** Full-width thin secondary track with filled primary range and circular 20px thumb; touch-action disabled for drag; focus ring/disabled.
- **Interaction and state:** Radix Slider owns pointer/keyboard value changes, steps, min/max, range state and ARIA; wrapper renders a single thumb.
- **Props, defaults and variants:** Full Radix props; explicit hard-coded one Thumb; root h-auto; no value/default/step changes.
- **Dependencies:** @radix-ui/react-slider; utils
- **Limits and Flozio fit:** If using multiple values the wrapper still renders just one thumb; use one value. Supply accessible label and real min/max units.
- **Source evidence:** components/ui/slider.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## sonner (registry:ui)

- **Appearance and motion:** No visible UI itself; mounts Sonner toast stack styled with theme surface, foreground, border/shadow and action/cancel buttons.
- **Interaction and state:** Sonner manages toast lifecycle/queue/actions and announcements; reads next-themes current theme with fallback system.
- **Props, defaults and variants:** All Sonner props; theme forced from provider unless explicit prop spread overrides? `...props` after theme/toastOptions allows caller override.
- **Dependencies:** sonner; next-themes; class-variance-authority
- **Limits and Flozio fit:** Provider-dependent theme; generic notification infrastructure, not a component to place inline. Ensure actions and durations fit actual workflow.
- **Source evidence:** components/ui/sonner.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## sparkles (registry:ui)

- **Appearance and motion:** Canvas particle field with white default stars, slow movement, configurable size/density/speed and background; local opacity fades in after particlesLoaded.
- **Interaction and state:** Initializes tsparticles slim engine once on mount; click pushes four particles; configured hover repulse is disabled; `fpsLimit=120`, no viewport/reduced-motion pause.
- **Props, defaults and variants:** background=#0d47a1; color=#fff; density=120; sizes min1/max3; speed=4; `particleSize` is declared but unused; id uses useId fallback.
- **Dependencies:** @tsparticles/react, engine, slim; motion/react; utils
- **Limits and Flozio fit:** Continuous canvas and high frame cap, no prefers-reduced-motion; particle density/click behavior configurable. Decorative hero backdrop, avoid low-power/mobile constraints.
- **Source evidence:** components/ui/sparkles.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## spotlight (registry:ui)

- **Appearance and motion:** Two opposing animated bundles of large feathered radial gradients sweep behind hero content; pointer-events-none, full-screen layers.
- **Interaction and state:** Opacity fades in1.5s; each beam drifts horizontally in opposite direction and reverses every7s infinitely.
- **Props, defaults and variants:** gradientFirst/Second/Third,translateY=-350,width=560,height=1380,smallWidth=240,duration=7,xOffset=100.
- **Dependencies:** motion/react
- **Limits and Flozio fit:** Requires positioned parent and clipping/stack context; no reduced motion. Broad ambient lighting only, not product information.
- **Source evidence:** components/ui/spotlight.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## switch (registry:ui)

- **Appearance and motion:** Pill switch 44x24, thumb20px slides 20px between muted and primary surfaces, focus ring/disabled.
- **Interaction and state:** Radix Switch gives controlled/uncontrolled boolean, keyboard toggle and form semantics.
- **Props, defaults and variants:** Full Radix root props; no default value.
- **Dependencies:** @radix-ui/react-switch; utils
- **Limits and Flozio fit:** Good boolean preference setting; pair with an explicit associated label and state description.
- **Source evidence:** components/ui/switch.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## table (registry:ui)

- **Appearance and motion:** Native table within horizontal overflow wrapper; muted header, padded cells, hover row and selected-row state hooks; footer/caption.
- **Interaction and state:** Static native table structure; no sorting/pagination/filter logic.
- **Props, defaults and variants:** Table/header/body/footer/head/row/cell/caption each forwards native HTML props.
- **Dependencies:** utils
- **Limits and Flozio fit:** Good accessible data display when th scope/caption semantics are supplied. Wide tables scroll horizontally; no responsive alternate layout.
- **Source evidence:** components/ui/table.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## tabs (registry:ui)

- **Appearance and motion:** Radix tab list is muted 40px pill rail; active trigger surface/shadow; content has focus ring and top spacing.
- **Interaction and state:** Radix handles controlled/uncontrolled selection, keyboard roving and ARIA tab/panel relationships; orientation and activation props forwarded.
- **Props, defaults and variants:** Full Root/List/Trigger/Content props; list h10,p1; content mt2.
- **Dependencies:** @radix-ui/react-tabs; utils
- **Limits and Flozio fit:** Suitable for parallel resource/settings panels; ensure labels concise and panel content remains discoverable.
- **Source evidence:** components/ui/tabs.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## target-cursor (registry:ui)

- **Appearance and motion:** Fixed tiny dot plus four rotating primary corner brackets; when over `.cursor-target`, brackets expand to that element's bounds, spring track pointer, rotation pauses; click contracts dot/frame.
- **Interaction and state:** GSAP global mouseover/move/scroll/down/up listeners; hidden native cursor default; touch/mobile returns null. selector defaults `.cursor-target`; spin timeline loops; on leave corners retract and resume. `isMobile` computed during render with unguarded `window` access.
- **Props, defaults and variants:** targetSelector='.cursor-target'; spinDuration=2s; hideDefaultCursor=true; hoverDuration=.2s; parallaxOn=true.
- **Dependencies:** gsap
- **Limits and Flozio fit:** No keyboard equivalent/reduced motion. `useMemo` reads window during render, so server prerender can throw; hideDefaultCursor changes body style globally (restored on cleanup). Desktop novelty only after SSR issue fixed.
- **Source evidence:** components/ui/target-cursor.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## textarea (registry:ui)

- **Appearance and motion:** Full-width native multiline field with content-based height, min-height4rem, neutral border, focus and invalid state.
- **Interaction and state:** Native textarea behavior and events; CSS field-sizing-content grows with text.
- **Props, defaults and variants:** All native textarea props; no custom behavior.
- **Dependencies:** utils
- **Limits and Flozio fit:** Good for notes/assistant prompts; field-sizing-content browser support should match target browsers.
- **Source evidence:** components/ui/textarea.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## text-reveal (registry:ui)

- **Appearance and motion:** Individual word/character spans fade from 50% top/bottom with blur10 and sequential start offsets; screen-reader-only original string also included.
- **Interaction and state:** Every segment animates on mount with delay index*.1; no scroll/viewport trigger, no interaction.
- **Props, defaults and variants:** children string required; blur=10,delay=.1,duration=1,from=bottom,split=word|letter.
- **Dependencies:** motion/react; utils
- **Limits and Flozio fit:** Visual spans are not aria-hidden while duplicate sr-only text is present, so assistive reading may repeat. No reduced motion; short decorative heading only.
- **Source evidence:** components/ui/text-reveal.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## text-type (registry:ui)

- **Appearance and motion:** Typed text with blinking GSAP cursor; accepts one string or cycles phrases by typing then deleting; optional per-character random speed/colors, reverse mode, visibility start.
- **Interaction and state:** Initial delay then character timer; phrases wait2s then delete at30ms; type 50ms; after completion callback as it clears; startOnVisible uses IntersectionObserver. Loop true advances to next phrase.
- **Props, defaults and variants:** text required; as=div; typingSpeed=50ms; initialDelay=0; pauseDuration=2000; deletingSpeed=30; loop=true; cursor='|',blink=.5; startOnVisible=false; reverseMode=false; textColors[].
- **Dependencies:** gsap
- **Limits and Flozio fit:** No reduced-motion; cursor tween is never killed on effect cleanup; empty text array throws; single phrase with loop=true does not cycle. Good short hero accent, not live status or essential text.
- **Source evidence:** components/ui/text-type.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## toast (registry:ui)

- **Appearance and motion:** Radix toast stack fixed top on mobile, bottom-right up to420px desktop; card, destructive variant, swipe-to-dismiss, accessible title/description/action/close.
- **Interaction and state:** Provider controls queue/lifetime; Radix Toast uses gesture swipe and keyboard action; variants default/destructive.
- **Props, defaults and variants:** Toast variant=default; provider/viewport/title/description/action/close; viewport max420 desktop.
- **Dependencies:** @radix-ui/react-toast; class-variance-authority; lucide-react; utils
- **Limits and Flozio fit:** Inline toast system provides explicit variant, but Sonner wrapper is another competing notification primitive. Choose one consistent system; no custom reduced-motion.
- **Source evidence:** components/ui/toast.tsx, hooks/use-toast.ts, components/ui/toaster.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## toggle (registry:ui)

- **Appearance and motion:** Button-like pressed state with default transparent or outline border; sizes sm/default/lg; on state uses accent surface; focus/disabled and SVG sizing.
- **Interaction and state:** Radix Toggle supports controlled/uncontrolled pressed state and keyboard; no internal action.
- **Props, defaults and variants:** variant=default,size=default; Radix pressed props; variants default|outline; three sizes.
- **Dependencies:** @radix-ui/react-toggle; class-variance-authority; utils
- **Limits and Flozio fit:** Good persistent toolbar formatting or local view option; include visible on/off label/state meaning.
- **Source evidence:** components/ui/toggle.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## toggle-group (registry:ui)

- **Appearance and motion:** Horizontal aligned toggle buttons with group-level or per-item variant/size; selected buttons inherit accent fill and outline styles.
- **Interaction and state:** Radix ToggleGroup single or multiple selection, controlled/uncontrolled and keyboard behavior; context passes style defaults to each item.
- **Props, defaults and variants:** Root forwards Radix props; gap1; variants default/outline; sizes default/sm/lg.
- **Dependencies:** @radix-ui/react-toggle-group; cva via local toggle; utils
- **Limits and Flozio fit:** Use for mutually exclusive view modes or real multi-select filters; avoid treating it as tab navigation.
- **Source evidence:** components/ui/toggle-group.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## tooltip (registry:ui)

- **Appearance and motion:** Primary-color floating capsule with arrow, 12px text, fade/zoom/slide on open; portal.
- **Interaction and state:** Radix hover/focus; `Tooltip` wrapper creates its own Provider with delayDuration=0 (separate roots don't share warm-up unless caller uses Provider directly); content sideOffset0.
- **Props, defaults and variants:** Provider delayDuration=0; Content sideOffset=0; full Radix props.
- **Dependencies:** @radix-ui/react-tooltip; utils
- **Limits and Flozio fit:** Immediate hover tooltip can feel noisy; information must remain available on touch and outside tooltip. Tailwind motion not reduced-motion-aware.
- **Source evidence:** components/ui/tooltip.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## typewriter (registry:ui)

- **Appearance and motion:** Inline string reveals by animating a MotionValue from 0 to string length; no cursor or styling beyond supplied class.
- **Interaction and state:** One-shot mount animation 2.5s easeInOut; new `words` value restarts; full string visible after completion.
- **Props, defaults and variants:** words:string required; className optional; duration and trigger are not exposed.
- **Dependencies:** framer-motion
- **Limits and Flozio fit:** No reduced-motion or accessible live text; use short heading accent. Does not cycle phrases despite registry's Typewriter name.
- **Source evidence:** components/ui/typewriter.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## variable-proximity-text (registry:ui)

- **Appearance and motion:** Each glyph is a separate span; variable font weight/optical size interpolates by distance to pointer, with linear/exponential/Gaussian falloff.
- **Interaction and state:** Global mouse/touch coordinates feed an always-running RAF; on leave moves point away; per-letter fontVariationSettings are written directly.
- **Props, defaults and variants:** label; containerRef required; axes from/to settings default wght400/900 and opsz9/40; radius100; falloff=linear.
- **Dependencies:** Browser variable-font CSS; no added package
- **Limits and Flozio fit:** Requires loaded variable font supporting axes. Continuous RAF/global listeners even offscreen; no reduced-motion path, accessibility effect is visual only.
- **Source evidence:** components/ui/variable-proximity-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.

## wave-text (registry:ui)

- **Appearance and motion:** Each UTF-16 character is a separate inline span bobbing on sine-derived paths; direction up/down/both and per-index phase offsets.
- **Interaction and state:** Continuous by default; alternatively mount (still animates), inView at50%, or mouse hover; duration prop and hasTriggered state are unused; only speed controls loop.
- **Props, defaults and variants:** amplitude=20,frequency=.3,speed=2,direction=both,trigger=continuous,duration=3 (unused).
- **Dependencies:** framer-motion
- **Limits and Flozio fit:** No reduced-motion/keyboard hover; text is split by code units. Continuous default and misleading unused duration make it poor for essential copy.
- **Source evidence:** components/ui/wave-text.tsx; SHA-256/bytes and exact registry payload hashes are in catalog.json.
